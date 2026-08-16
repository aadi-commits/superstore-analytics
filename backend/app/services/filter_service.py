import pandas as pd

from app.utils.data_loader import load_data


def get_filter_options():
    df = load_data()

    df["Order Date"] = pd.to_datetime(df["Order Date"])

    return {
        "regions": sorted(
            df["Region"].dropna().unique().tolist()
        ),
        "categories": sorted(
            df["Category"].dropna().unique().tolist()
        ),
        "segments": sorted(
            df["Segment"].dropna().unique().tolist()
        ),
        "years": sorted(
            df["Order Date"].dt.year.dropna().unique().tolist()
        ),
    }