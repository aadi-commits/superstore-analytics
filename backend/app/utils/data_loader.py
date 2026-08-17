import pandas as pd
from functools import lru_cache
from pathlib import Path


DATA_PATH = (
    Path(__file__).resolve()
    .parents[3]
    / "data"
    / "sample_-_superstore.xls"
)


@lru_cache(maxsize=1)
def load_data() -> pd.DataFrame:
    print("🔥 LOADING EXCEL FILE — CACHE MISS")
    """
    Load and prepare the Superstore dataset once.

    The result is cached in memory so subsequent API requests
    reuse the same DataFrame instead of reading the Excel file again.
    """

    df = pd.read_excel(
        DATA_PATH,
        sheet_name="Orders",
    )

    df["Order Date"] = pd.to_datetime(df["Order Date"])

    # Precompute year once instead of calculating it on every request.
    df["Order Year"] = df["Order Date"].dt.year

    return df