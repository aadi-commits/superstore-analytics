import logging
import time
from pathlib import Path

import pandas as pd

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parents[3]
CSV_DATA_PATH = BASE_DIR / "data" / "sample_-_superstore.csv"
XLS_DATA_PATH = BASE_DIR / "data" / "sample_-_superstore.xls"

# Only columns used by the current backend analytics are loaded. This keeps
# Render's resident memory and startup work small without changing responses.
REQUIRED_COLUMNS = [
    "Order Date",
    "Region",
    "Category",
    "Segment",
    "Sales",
    "Profit",
]

_prepared_df: pd.DataFrame | None = None


def initialize_data() -> pd.DataFrame:
    """Load and prepare the static dataset exactly once per process."""
    global _prepared_df

    if _prepared_df is not None:
        return _prepared_df

    started = time.perf_counter()

    if CSV_DATA_PATH.exists():
        raw_df = pd.read_csv(CSV_DATA_PATH, usecols=REQUIRED_COLUMNS)
        source = CSV_DATA_PATH.name
    elif XLS_DATA_PATH.exists():
        # Backward-compatible fallback for local copies that do not have the
        # generated CSV beside the source workbook.
        raw_df = pd.read_excel(
            XLS_DATA_PATH,
            sheet_name="Orders",
            usecols=REQUIRED_COLUMNS,
        )
        source = XLS_DATA_PATH.name
    else:
        raise FileNotFoundError(
            f"Superstore dataset not found at {CSV_DATA_PATH} or {XLS_DATA_PATH}"
        )

    load_ms = (time.perf_counter() - started) * 1000

    preprocess_started = time.perf_counter()
    raw_df["Order Date"] = pd.to_datetime(raw_df["Order Date"], errors="coerce")
    raw_df = raw_df.dropna(subset=["Order Date"]).copy()
    raw_df["Order Year"] = raw_df["Order Date"].dt.year.astype("int16")
    raw_df["Order Month"] = raw_df["Order Date"].dt.to_period("M")

    # Stable numeric dtypes reduce memory and make aggregations cheaper.
    raw_df["Sales"] = pd.to_numeric(raw_df["Sales"], errors="coerce").fillna(0.0)
    raw_df["Profit"] = pd.to_numeric(raw_df["Profit"], errors="coerce").fillna(0.0)

    for column in ("Region", "Category", "Segment"):
        raw_df[column] = raw_df[column].astype("category")

    preprocess_ms = (time.perf_counter() - preprocess_started) * 1000

    _prepared_df = raw_df

    logger.info(
        "Dataset ready source=%s rows=%s load_ms=%.1f preprocess_ms=%.1f total_ms=%.1f memory_mb=%.2f",
        source,
        len(_prepared_df),
        load_ms,
        preprocess_ms,
        load_ms + preprocess_ms,
        _prepared_df.memory_usage(deep=True).sum() / (1024 * 1024),
    )

    return _prepared_df


def get_prepared_data() -> pd.DataFrame:
    """Return the in-memory prepared dataframe."""
    if _prepared_df is None:
        raise RuntimeError(
            "Dataset is not initialized. Call initialize_data() during startup."
        )

    return _prepared_df


def load_data() -> pd.DataFrame:
    """Backward-compatible accessor used by services."""
    return get_prepared_data()
