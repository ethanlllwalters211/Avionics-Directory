#!/usr/bin/env python3
"""Phase 1 — Scrape Arizona avionics shops from Google Maps via Outscraper."""

import os
import sys
import pandas as pd
from outscraper import ApiClient
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.environ.get("OUTSCRAPER_API_KEY")
if not API_KEY:
    print("ERROR: OUTSCRAPER_API_KEY not set in .env")
    sys.exit(1)

SEARCH_TERMS = [
    "avionics shop",
    "avionics installation",
    "aircraft avionics",
    "aircraft instrument repair",
    "aircraft panel upgrade",
    "avionics installer",
]

AZ_GEOS = [
    "Arizona",
    "Phoenix AZ",
    "Tucson AZ",
    "Prescott AZ",
    "Scottsdale AZ",
    "Mesa AZ",
    "Chandler AZ",
]

COLUMNS = [
    "name", "full_address", "city", "state", "postal_code",
    "phone", "site", "latitude", "longitude",
    "google_id", "place_id", "rating", "reviews",
    "category", "working_hours",
]


def run_scrape(state_scope: str = "AZ"):
    client = ApiClient(api_key=API_KEY)
    geos = AZ_GEOS if state_scope == "AZ" else [state_scope]

    all_rows = []
    for term in SEARCH_TERMS:
        for geo in geos:
            query = f"{term} {geo}"
            print(f"  Querying: {query}")
            try:
                results = client.google_maps_search(
                    [query],
                    limit=100,
                    language="en",
                    region="us",
                )
                for result_set in results:
                    if isinstance(result_set, list):
                        all_rows.extend(result_set)
                    elif isinstance(result_set, dict):
                        all_rows.append(result_set)
            except Exception as e:
                print(f"    ERROR on '{query}': {e}")

    if not all_rows:
        print("No results returned. Check API key and quota.")
        sys.exit(1)

    df = pd.DataFrame(all_rows)

    # Normalize column names to expected set
    rename_map = {
        "website": "site",
        "reviews_count": "reviews",
        "address": "full_address",
    }
    df.rename(columns=rename_map, inplace=True)

    # Keep only columns we care about (add missing ones as empty)
    for col in COLUMNS:
        if col not in df.columns:
            df[col] = None
    df = df[COLUMNS]

    out = "data/01_raw.csv"
    df.to_csv(out, index=False)
    print(f"\nPhase 1 complete: {len(df)} raw rows → {out}")
    return df


if __name__ == "__main__":
    scope = sys.argv[1] if len(sys.argv) > 1 else "AZ"
    run_scrape(scope)
