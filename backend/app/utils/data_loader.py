import pandas as pd
from pathlib import Path


DATA_PATH = (
    Path(__file__).resolve()
    .parents[3]
    / "data"
    / "sample_-_superstore.xls"
)


def load_data() -> pd.DataFrame:
    return pd.read_excel(DATA_PATH, sheet_name="Orders")