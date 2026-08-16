from fastapi import APIRouter

from app.services.filter_service import get_filter_options


router = APIRouter(
    prefix="/api/filters",
    tags=["Filters"],
)


@router.get("")
def filter_options():
    return get_filter_options()