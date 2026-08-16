from fastapi import APIRouter

from app.services.dashboard_service import (
    get_summary,
    get_sales_trend,
    get_category_performance,
    get_region_performance,
    get_insights
)


router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
)


@router.get("/summary")
def dashboard_summary(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    return get_summary(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )


@router.get("/sales-trend")
def sales_trend(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    return get_sales_trend(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )


@router.get("/category-performance")
def category_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    return get_category_performance(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )


@router.get("/region-performance")
def region_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    return get_region_performance(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

@router.get("/insights")
def insights(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    return get_insights(
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )