from collections import OrderedDict
from threading import RLock
from typing import Any

from app.services.dashboard_service import (
    get_category_performance,
    get_insights,
    get_overview_sections,
    get_region_performance,
    get_sales_trend,
    get_summary,
)
from app.services.filter_service import get_filter_options

_default_cache: dict[str, Any] = {}
_param_cache: OrderedDict[tuple[Any, ...], dict[str, Any]] = OrderedDict()
_CACHE_LOCK = RLock()
_MAX_PARAM_CACHE = 64


def warm_minimal_cache() -> None:
    """Warm only data needed immediately after a cold start."""
    with _CACHE_LOCK:
        if "filter_options" not in _default_cache:
            _default_cache["filter_options"] = get_filter_options()
        if "summary" not in _default_cache:
            _default_cache["summary"] = get_summary()


def warm_legacy_default_cache() -> None:
    """Populate legacy endpoint caches on demand, not during startup."""
    with _CACHE_LOCK:
        _default_cache.setdefault("sales_trend", get_sales_trend())
        _default_cache.setdefault("category_performance", get_category_performance())
        _default_cache.setdefault("region_performance", get_region_performance())
        _default_cache.setdefault("insights", get_insights())


def get_cached_default(key: str) -> Any | None:
    with _CACHE_LOCK:
        return _default_cache.get(key)


def _make_filter_key(
    region: str | None,
    category: str | None,
    segment: str | None,
    start_year: int | None,
    end_year: int | None,
) -> tuple[Any, ...]:
    return (region or "", category or "", segment or "", start_year, end_year)


def get_cached_overview(
    region: str | None,
    category: str | None,
    segment: str | None,
    start_year: int | None,
    end_year: int | None,
) -> dict[str, Any] | None:
    key = _make_filter_key(region, category, segment, start_year, end_year)
    with _CACHE_LOCK:
        value = _param_cache.get(key)
        if value is not None:
            _param_cache.move_to_end(key)
        return value


def get_or_compute_overview(
    region: str | None,
    category: str | None,
    segment: str | None,
    start_year: int | None,
    end_year: int | None,
) -> dict[str, Any]:
    key = _make_filter_key(region, category, segment, start_year, end_year)
    with _CACHE_LOCK:
        value = _param_cache.get(key)
        if value is not None:
            _param_cache.move_to_end(key)
            return value

    # Never hold the cache lock while pandas performs analytics. That would
    # serialize concurrent requests during a cold/uncached filter combination.
    value = get_overview_sections(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    with _CACHE_LOCK:
        existing = _param_cache.get(key)
        if existing is not None:
            _param_cache.move_to_end(key)
            return existing
        _param_cache[key] = value
        _param_cache.move_to_end(key)
        if len(_param_cache) > _MAX_PARAM_CACHE:
            _param_cache.popitem(last=False)
    return value
