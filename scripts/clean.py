#!/usr/bin/env python3
"""Phase 2 — First cleaning pass on raw Outscraper data (metadata-only, no crawling)."""

import pandas as pd
import re

INPUT = "data/01_raw.csv"
OUTPUT_CLEAN = "data/02_cleaned.csv"
OUTPUT_REMOVED = "data/02_removed.csv"

JUNK_NAME_PATTERNS = [
    r"\bauto\s*(electronics|stereo|audio)\b",
    r"\bcar\s*(stereo|audio|electronics)\b",
    r"\bdrone\b",
    r"\bflight\s*school\b",
    r"\bfbo\b",
    r"\bfuel\b",
    r"\bmuseum\b",
    r"\bairline\b",
    r"\bconsumer\s*electronics\b",
    r"\bbest\s*buy\b",
    r"\bcostco\b",
    r"\bwalmarts?\b",
    r"\belectrician\b",
    r"\bsecurity\s*system\b",
    r"\bhome\s*theater\b",
    r"\bcar\s*wash\b",
]

JUNK_CATEGORY_PATTERNS = [
    r"auto",
    r"car audio",
    r"drone",
    r"consumer electronics",
    r"electrician",
    r"security alarm",
    r"home theater",
]

OFF_NICHE_EXACT = {
    "electronics",
    "general aviation",  # too vague without avionics signal
}


def is_junk_name(name: str) -> bool:
    if not isinstance(name, str):
        return True
    name_lower = name.lower()
    return any(re.search(p, name_lower) for p in JUNK_NAME_PATTERNS)


def is_junk_category(cat: str) -> bool:
    if not isinstance(cat, str):
        return False
    cat_lower = cat.lower()
    return any(re.search(p, cat_lower) for p in JUNK_CATEGORY_PATTERNS)


def normalize_name_city(row) -> str:
    name = str(row.get("name", "")).strip().lower()
    city = str(row.get("city", "")).strip().lower()
    return f"{name}|{city}"


def run_clean():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    removed_rows = []

    def remove(mask, reason):
        nonlocal df
        flagged = df[mask].copy()
        flagged["removed_reason"] = reason
        removed_rows.append(flagged)
        df = df[~mask]

    # No name
    remove(df["name"].isna() | (df["name"].str.strip() == ""), "no_name")

    # No website AND no phone
    no_contact = (
        df["site"].isna() | (df["site"].str.strip() == "")
    ) & (
        df["phone"].isna() | (df["phone"].str.strip() == "")
    )
    remove(no_contact, "no_website_no_phone")

    # Permanently closed (Outscraper sometimes provides a status field)
    if "business_status" in df.columns:
        remove(
            df["business_status"].str.upper().str.contains("CLOSED", na=False),
            "permanently_closed",
        )

    # Off-niche by name
    remove(df["name"].apply(is_junk_name), "off_niche_name")

    # Off-niche by category
    remove(df["category"].apply(is_junk_category), "off_niche_category")

    # Deduplicate on place_id
    before = len(df)
    df = df.drop_duplicates(subset=["place_id"], keep="first")
    dupes_place = before - len(df)

    # Deduplicate on normalized name + city
    df["_dedup_key"] = df.apply(normalize_name_city, axis=1)
    before = len(df)
    df = df.drop_duplicates(subset=["_dedup_key"], keep="first")
    dupes_name = before - len(df)
    df.drop(columns=["_dedup_key"], inplace=True)

    print(f"Removed dupes by place_id: {dupes_place}, by name+city: {dupes_name}")

    df.to_csv(OUTPUT_CLEAN, index=False)
    print(f"Clean rows: {len(df)} → {OUTPUT_CLEAN}")

    if removed_rows:
        removed_df = pd.concat(removed_rows, ignore_index=True)
        removed_df.to_csv(OUTPUT_REMOVED, index=False)
        print(f"Removed rows: {len(removed_df)} → {OUTPUT_REMOVED}")
        print("\n--- 10 sample removed rows ---")
        print(removed_df[["name", "city", "category", "removed_reason"]].head(10).to_string())
    else:
        print("No rows removed.")

    return df


if __name__ == "__main__":
    run_clean()
