import pandas as pd
from functools import lru_cache

from app.utils.data_loader import load_data


def apply_filters(
    df: pd.DataFrame,
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
) -> pd.DataFrame:

    filtered_df = df.copy()

    if region:
        filtered_df = filtered_df[
            filtered_df["Region"] == region
        ]

    if category:
        filtered_df = filtered_df[
            filtered_df["Category"] == category
        ]

    if segment:
        filtered_df = filtered_df[
            filtered_df["Segment"] == segment
        ]

    if start_year is not None:
        filtered_df = filtered_df[
            filtered_df["Order Date"].dt.year >= start_year
        ]

    if end_year is not None:
        filtered_df = filtered_df[
            filtered_df["Order Date"].dt.year <= end_year
        ]

    return filtered_df


def prepare_data() -> pd.DataFrame:
    df = load_data()

    df["Order Date"] = pd.to_datetime(df["Order Date"])

    return df

@lru_cache(maxsize=128)
def get_summary(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = prepare_data()

    df = apply_filters(
        df,
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    total_sales = df["Sales"].sum()
    total_profit = df["Profit"].sum()

    profit_margin = (
        total_profit / total_sales * 100
        if total_sales != 0
        else 0
    )

    return {
        "total_sales": round(float(total_sales), 2),
        "total_profit": round(float(total_profit), 2),
        "profit_margin": round(float(profit_margin), 2),
    }

@lru_cache(maxsize=128)
def get_sales_trend(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = prepare_data()

    df = apply_filters(
        df,
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    monthly_sales = (
        df.groupby(df["Order Date"].dt.to_period("M"))
        .agg(
            sales=("Sales", "sum"),
            profit=("Profit", "sum"),
        )
        .reset_index()
    )

    monthly_sales["period"] = (
        monthly_sales["Order Date"].astype(str)
    )

    monthly_sales = monthly_sales.drop(
        columns=["Order Date"]
    )

    monthly_sales["sales"] = monthly_sales["sales"].round(2)
    monthly_sales["profit"] = monthly_sales["profit"].round(2)

    return monthly_sales.to_dict(orient="records")

@lru_cache(maxsize=128)
def get_category_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = prepare_data()

    df = apply_filters(
        df,
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    category_performance = (
        df.groupby("Category")
        .agg(
            sales=("Sales", "sum"),
            profit=("Profit", "sum"),
        )
        .reset_index()
    )

    category_performance["profit_margin"] = (
        category_performance["profit"]
        / category_performance["sales"]
        * 100
    )

    category_performance["sales"] = (
        category_performance["sales"].round(2)
    )

    category_performance["profit"] = (
        category_performance["profit"].round(2)
    )

    category_performance["profit_margin"] = (
        category_performance["profit_margin"].round(2)
    )

    return category_performance.to_dict(orient="records")

@lru_cache(maxsize=128)
def get_region_performance(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = prepare_data()

    df = apply_filters(
        df,
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    region_performance = (
        df.groupby("Region")
        .agg(
            sales=("Sales", "sum"),
            profit=("Profit", "sum"),
        )
        .reset_index()
    )

    region_performance["profit_margin"] = (
        region_performance["profit"]
        / region_performance["sales"]
        * 100
    )

    region_performance["sales"] = (
        region_performance["sales"].round(2)
    )

    region_performance["profit"] = (
        region_performance["profit"].round(2)
    )

    region_performance["profit_margin"] = (
        region_performance["profit_margin"].round(2)
    )

    return region_performance.to_dict(orient="records")

@lru_cache(maxsize=128)
def get_insights(
    region: str | None = None,
    category: str | None = None,
    segment: str | None = None,
    start_year: int | None = None,
    end_year: int | None = None,
):
    df = prepare_data()

    df = apply_filters(
        df,
        region=region,
        category=category,
        segment=segment,
        start_year=start_year,
        end_year=end_year,
    )

    if df.empty:
        return {
            "insights": [],
            "message": "No data available for the selected filters.",
        }

    insights = []

    # --------------------------------------------------
    # 1. Top Region
    # Only show this when Region is NOT already selected
    # --------------------------------------------------

    if not region:

        region_data = (
            df.groupby("Region")
            .agg(
                sales=("Sales", "sum"),
                profit=("Profit", "sum"),
            )
            .reset_index()
        )

        if not region_data.empty:

            best_region = region_data.loc[
                region_data["profit"].idxmax()
            ]

            insights.append({
                "type": "region",
                "title": "Top Region",
                "message": (
                    f"{best_region['Region']} generated the "
                    f"highest profit of "
                    f"${best_region['profit']:,.2f}."
                ),
            })


    # --------------------------------------------------
    # 2. Top Category
    # Only show when Category is NOT selected
    # --------------------------------------------------

    if not category:

        category_data = (
            df.groupby("Category")
            .agg(
                sales=("Sales", "sum"),
                profit=("Profit", "sum"),
            )
            .reset_index()
        )

        if not category_data.empty:

            best_category = category_data.loc[
                category_data["profit"].idxmax()
            ]

            insights.append({
                "type": "category",
                "title": "Top Category",
                "message": (
                    f"{best_category['Category']} generated "
                    f"${best_category['profit']:,.2f} "
                    f"in profit."
                ),
            })


    # --------------------------------------------------
    # 3. Lowest Margin Category
    # Only useful when multiple categories remain
    # --------------------------------------------------

    if not category:

        category_margin = (
            df.groupby("Category")
            .agg(
                sales=("Sales", "sum"),
                profit=("Profit", "sum"),
            )
            .reset_index()
        )

        if len(category_margin) > 1:

            category_margin["profit_margin"] = (
                category_margin["profit"]
                / category_margin["sales"]
                * 100
            )

            lowest_margin = category_margin.loc[
                category_margin["profit_margin"].idxmin()
            ]

            insights.append({
                "type": "margin",
                "title": "Lowest Margin",
                "message": (
                    f"{lowest_margin['Category']} has the "
                    f"lowest profit margin at "
                    f"{lowest_margin['profit_margin']:.2f}%."
                ),
            })


    # --------------------------------------------------
    # 4. Top Segment
    # Only show when Segment is NOT selected
    # --------------------------------------------------

    if not segment:

        segment_data = (
            df.groupby("Segment")
            .agg(
                sales=("Sales", "sum"),
                profit=("Profit", "sum"),
            )
            .reset_index()
        )

        if not segment_data.empty:

            top_segment = segment_data.loc[
                segment_data["profit"].idxmax()
            ]

            insights.append({
                "type": "segment",
                "title": "Top Segment",
                "message": (
                    f"{top_segment['Segment']} generated "
                    f"${top_segment['profit']:,.2f} "
                    f"in profit."
                ),
            })


    # --------------------------------------------------
    # 5. Best Sales Month
    # Always relevant
    # --------------------------------------------------

    monthly_data = (
        df.groupby(df["Order Date"].dt.to_period("M"))
        .agg(
            sales=("Sales", "sum"),
            profit=("Profit", "sum"),
        )
        .reset_index()
    )

    if not monthly_data.empty:

        best_month = monthly_data.loc[
            monthly_data["sales"].idxmax()
        ]

        insights.append({
            "type": "sales",
            "title": "Best Sales Month",
            "message": (
                f"{best_month['Order Date']} recorded "
                f"the highest sales of "
                f"${best_month['sales']:,.2f}."
            ),
        })


    # --------------------------------------------------
    # 6. Overall Profitability
    # Useful when Category is selected
    # --------------------------------------------------

    if category:

        total_sales = df["Sales"].sum()
        total_profit = df["Profit"].sum()

        margin = (
            total_profit / total_sales * 100
            if total_sales != 0
            else 0
        )

        insights.append({
            "type": "profitability",
            "title": "Profitability",
            "message": (
                f"The selected data has a profit margin "
                f"of {margin:.2f}%."
            ),
        })


    return {
        "insights": insights,
        "message": None,
    }