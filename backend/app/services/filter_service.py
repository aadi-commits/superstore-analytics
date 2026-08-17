from app.utils.data_loader import get_prepared_data
from app.utils.timing import timed


@timed("filters.options")
def get_filter_options():
    df = get_prepared_data()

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
