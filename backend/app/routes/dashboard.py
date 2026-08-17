from fastapi import APIRouter

from app.services.analytics_cache import get_cached_default, get_or_compute_overview
from app.services.dashboard_service import (
    get_category_performance,
    get_insights,
    get_region_performance,
    get_sales_trend,
    get_summary,
)

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


def _no_filters(region, category, segment, start_year, end_year) -> bool:
    return not any(value not in (None, "") for value in (region, category, segment, start_year, end_year))


@router.get("/summary")
def dashboard_summary(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    if _no_filters(region, category, segment, start_year, end_year):
        cached = get_cached_default("summary")
        if cached is not None:
            return cached
    return get_summary(region, category, segment, start_year, end_year)


@router.get("/overview")
def dashboard_overview(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    """One lightweight endpoint for the four secondary Overview sections."""
    return get_or_compute_overview(region, category, segment, start_year, end_year)


@router.get("/sales-trend")
def sales_trend(region: str | None = None, category: str | None = None, segment: str | None = None, start_year: int | None = None, end_year: int | None = None):
    return get_sales_trend(region, category, segment, start_year, end_year)


@router.get("/category-performance")
def category_performance(region: str | None = None, category: str | None = None, segment: str | None = None, start_year: int | None = None, end_year: int | None = None):
    return get_category_performance(region, category, segment, start_year, end_year)


@router.get("/region-performance")
def region_performance(region: str | None = None, category: str | None = None, segment: str | None = None, start_year: int | None = None, end_year: int | None = None):
    return get_region_performance(region, category, segment, start_year, end_year)


@router.get("/insights")
def insights(region: str | None = None, category: str | None = None, segment: str | None = None, start_year: int | None = None, end_year: int | None = None):
    return get_insights(region, category, segment, start_year, end_year)
