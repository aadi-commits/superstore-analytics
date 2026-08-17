from fastapi import APIRouter

from app.services.analytics_cache import get_cached_default
from app.services.filter_service import get_filter_options


router = APIRouter(
    prefix="/api/filters",
    tags=["Filters"],
)


@router.get("")
def filter_options():
    cached = get_cached_default("filter_options")
    if cached is not None:
        return cached

    return get_filter_options()
