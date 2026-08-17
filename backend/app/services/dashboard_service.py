import pandas as pd

from app.utils.data_loader import get_prepared_data
from app.utils.timing import timed


def _has_filters(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
) -> bool:
    return any(
        value not in (None, "")
        for value in (region, category, segment, start_year, end_year)
    )


def apply_filters(
    df: pd.DataFrame,
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
) -> pd.DataFrame:
    if not _has_filters(region, category, segment, start_year, end_year):
        return df

    mask = pd.Series(True, index=df.index)

    if region:
        mask &= df["Region"] == region
    if category:
        mask &= df["Category"] == category
    if segment:
        mask &= df["Segment"] == segment
    if start_year is not None:
        mask &= df["Order Year"] >= start_year
    if end_year is not None:
        mask &= df["Order Year"] <= end_year

    return df.loc[mask]


def _aggregate_sales_profit(df: pd.DataFrame, group_key) -> pd.DataFrame:
    return (
        df.groupby(group_key, observed=True, sort=False)
        .agg(sales=("Sales", "sum"), profit=("Profit", "sum"))
        .reset_index()
    )


def _summary_from_df(df: pd.DataFrame) -> dict:
    total_sales = df["Sales"].sum()
    total_profit = df["Profit"].sum()
    profit_margin = total_profit / total_sales * 100 if total_sales != 0 else 0

    return {
        "total_sales": round(float(total_sales), 2),
        "total_profit": round(float(total_profit), 2),
        "profit_margin": round(float(profit_margin), 2),
    }


def _sales_trend_from_df(df: pd.DataFrame) -> list[dict]:
    monthly_sales = _aggregate_sales_profit(df, "Order Month")
    monthly_sales["period"] = monthly_sales["Order Month"].astype(str)
    monthly_sales = monthly_sales.drop(columns=["Order Month"])
    monthly_sales["sales"] = monthly_sales["sales"].round(2)
    monthly_sales["profit"] = monthly_sales["profit"].round(2)
    return monthly_sales.to_dict(orient="records")


def _category_performance_from_df(df: pd.DataFrame) -> list[dict]:
    result = _aggregate_sales_profit(df, "Category")
    result["profit_margin"] = result["profit"].div(result["sales"].replace(0, pd.NA)).fillna(0) * 100
    result["sales"] = result["sales"].round(2)
    result["profit"] = result["profit"].round(2)
    result["profit_margin"] = result["profit_margin"].round(2)
    return result.to_dict(orient="records")


def _region_performance_from_df(df: pd.DataFrame) -> list[dict]:
    result = _aggregate_sales_profit(df, "Region")
    result["profit_margin"] = result["profit"].div(result["sales"].replace(0, pd.NA)).fillna(0) * 100
    result["sales"] = result["sales"].round(2)
    result["profit"] = result["profit"].round(2)
    result["profit_margin"] = result["profit_margin"].round(2)
    return result.to_dict(orient="records")


def _insights_from_df(
    df: pd.DataFrame,
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
) -> dict:
    if df.empty:
        return {"insights": [], "message": "No data available for the selected filters."}

    insights = []

    if not region:
        region_data = _aggregate_sales_profit(df, "Region")
        if not region_data.empty:
            best_region = region_data.loc[region_data["profit"].idxmax()]
            insights.append({
                "type": "region",
                "title": "Top Region",
                "message": f"{best_region['Region']} generated the highest profit of ${best_region['profit']:,.2f}.",
            })

    category_data = None
    if not category:
        category_data = _aggregate_sales_profit(df, "Category")
        if not category_data.empty:
            best_category = category_data.loc[category_data["profit"].idxmax()]
            insights.append({
                "type": "category",
                "title": "Top Category",
                "message": f"{best_category['Category']} generated ${best_category['profit']:,.2f} in profit.",
            })

        if len(category_data) > 1:
            category_margin = category_data.copy()
            category_margin["profit_margin"] = (
                category_margin["profit"].div(category_margin["sales"].replace(0, pd.NA)).fillna(0)
                * 100
            )
            lowest_margin = category_margin.loc[category_margin["profit_margin"].idxmin()]
            insights.append({
                "type": "margin",
                "title": "Lowest Margin",
                "message": f"{lowest_margin['Category']} has the lowest profit margin at {lowest_margin['profit_margin']:.2f}%.",
            })

    if not segment:
        segment_data = _aggregate_sales_profit(df, "Segment")
        if not segment_data.empty:
            top_segment = segment_data.loc[segment_data["profit"].idxmax()]
            insights.append({
                "type": "segment",
                "title": "Top Segment",
                "message": f"{top_segment['Segment']} generated ${top_segment['profit']:,.2f} in profit.",
            })

    monthly_data = _aggregate_sales_profit(df, "Order Month")
    if not monthly_data.empty:
        best_month = monthly_data.loc[monthly_data["sales"].idxmax()]
        insights.append({
            "type": "sales",
            "title": "Best Sales Month",
            "message": f"{best_month['Order Month']} recorded the highest sales of ${best_month['sales']:,.2f}.",
        })

    if category:
        total_sales = df["Sales"].sum()
        total_profit = df["Profit"].sum()
        margin = total_profit / total_sales * 100 if total_sales != 0 else 0
        insights.append({
            "type": "profitability",
            "title": "Profitability",
            "message": f"The selected data has a profit margin of {margin:.2f}%.",
        })

    return {"insights": insights, "message": None}


@timed("dashboard.summary")
def get_summary(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return _summary_from_df(df)


@timed("dashboard.sales_trend")
def get_sales_trend(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return _sales_trend_from_df(df)


@timed("dashboard.category_performance")
def get_category_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return _category_performance_from_df(df)


@timed("dashboard.region_performance")
def get_region_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return _region_performance_from_df(df)


@timed("dashboard.insights")
def get_insights(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return _insights_from_df(df, region, category, segment)


@timed("dashboard.overview_sections")
def get_overview_sections(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
) -> dict:
    """Compute the secondary Overview sections from one filtered dataframe."""
    df = apply_filters(get_prepared_data(), region, category, segment, start_year, end_year)
    return {
        "summary": _summary_from_df(df),
        "sales_trend": _sales_trend_from_df(df),
        "category_performance": _category_performance_from_df(df),
        "region_performance": _region_performance_from_df(df),
        **_insights_from_df(df, region, category, segment),
    }
