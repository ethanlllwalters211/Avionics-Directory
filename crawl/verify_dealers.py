#!/usr/bin/env python3
"""Phase 5 — Authorization moat: cross-reference shops against manufacturer dealer lists."""

import asyncio
import json
import os
import sys

import pandas as pd
from crawl4ai import AsyncWebCrawler, CrawlerRunConfig, CacheMode
from rapidfuzz import fuzz, process as rfprocess
from dotenv import load_dotenv

load_dotenv()

INPUT = "data/04_enriched.csv"
OUTPUT = "data/05_authorized.csv"
DEALER_SOURCES = "docs/dealer_sources.md"

CONCURRENCY = 3
TIMEOUT = 30000
MATCH_THRESHOLD = 85
REVIEW_BAND = (70, 85)

MANUFACTURER_URLS = {
    "garmin": [
        "https://buy.garmin.com/en-US/US/cInStore-p1.html",
    ],
    "avidyne": [
        "https://www.avidyne.com/dealers/",
    ],
    "dynon": [
        "https://dynon.com/dealers",
    ],
    "uavionix": [
        "https://uavionix.com/dealers/",
    ],
    "aspen": [
        "https://aspenavionics.com/dealers",
    ],
    "bendixking": [
        "https://www.bendixking.com/US/en/distributor-locator.html",
    ],
}


def normalize(s: str) -> str:
    return str(s).lower().strip()


async def scrape_dealer_list(crawler: AsyncWebCrawler, brand: str, urls: list) -> list[dict]:
    """Return list of {name, city, state, tier} dicts from manufacturer pages."""
    dealers = []
    for url in urls:
        try:
            cfg = CrawlerRunConfig(cache_mode=CacheMode.ENABLED, page_timeout=TIMEOUT)
            r = await crawler.arun(url=url, config=cfg)
            if not r.success:
                log_source(brand, url, "failed to crawl")
                continue
            text = r.markdown or r.extracted_content or ""
            # Extract dealer entries heuristically from structured text
            # This is brand-specific; log unscrapeable ones
            log_source(brand, url, f"crawled {len(text)} chars")
            dealers.append({"raw_text": text, "url": url, "brand": brand})
        except Exception as e:
            log_source(brand, url, f"error: {e}")
    return dealers


def log_source(brand: str, url: str, note: str):
    with open(DEALER_SOURCES, "a") as f:
        f.write(f"- **{brand}** [{url}]({url}): {note}\n")


def fuzzy_match_dealers(shop_name: str, shop_city: str, shop_state: str, dealer_names: list[str]) -> tuple[str, int]:
    """Return (best_match, score) against dealer_names."""
    query = f"{normalize(shop_name)} {normalize(shop_city)} {normalize(shop_state)}"
    if not dealer_names:
        return ("", 0)
    match = rfprocess.extractOne(query, dealer_names, scorer=fuzz.token_sort_ratio)
    if match:
        return (match[0], match[1])
    return ("", 0)


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    os.makedirs("docs", exist_ok=True)
    with open(DEALER_SOURCES, "w") as f:
        f.write("# Dealer Source Log\n\n")

    # Initialize verification columns
    for brand in ["garmin", "avidyne", "dynon", "uavionix", "aspen", "bendixking"]:
        df[f"{brand}_verified"] = False
    df["garmin_tier_verified"] = "unknown"
    df["needs_manual_review"] = False

    brand_dealer_texts = {}

    async with AsyncWebCrawler() as crawler:
        for brand, urls in MANUFACTURER_URLS.items():
            print(f"\nScraping {brand} dealer list...")
            raw = await scrape_dealer_list(crawler, brand, urls)
            brand_dealer_texts[brand] = raw

    # Match against each shop
    print("\nFuzzy-matching shops to dealer lists...")
    for brand, raw_list in brand_dealer_texts.items():
        if not raw_list:
            print(f"  {brand}: no dealer data scraped, flagging as unverified")
            continue

        # Build a flat list of dealer name+location strings from raw text
        # Since scraping is site-specific, we extract lines with location-like patterns
        dealer_entries = []
        for item in raw_list:
            text = item.get("raw_text", "")
            lines = [l.strip() for l in text.split("\n") if len(l.strip()) > 3]
            dealer_entries.extend(lines[:500])  # cap per brand

        if not dealer_entries:
            print(f"  {brand}: could not parse dealer entries, marking unverified")
            log_source(brand, "", "could not parse dealer entries — all shops unverified for this brand")
            continue

        for idx, row in df.iterrows():
            score_name = normalize(str(row.get("name", "")))
            score_city = normalize(str(row.get("city", "")))
            score_state = normalize(str(row.get("state", "")))

            # Only attempt match if shop claims this brand
            brands_claimed = json.loads(str(row.get("brands_claimed", "[]")))
            if brand not in brands_claimed:
                continue

            best_match, score = fuzzy_match_dealers(score_name, score_city, score_state, dealer_entries)
            if score >= MATCH_THRESHOLD:
                df.at[idx, f"{brand}_verified"] = True
                if brand == "garmin":
                    # Attempt to extract tier from the matched text
                    match_lower = best_match.lower()
                    if "platinum" in match_lower:
                        df.at[idx, "garmin_tier_verified"] = "platinum"
                    elif "gold" in match_lower:
                        df.at[idx, "garmin_tier_verified"] = "gold"
                    else:
                        df.at[idx, "garmin_tier_verified"] = df.at[idx, "garmin_tier_claimed"]
                print(f"  VERIFIED {brand}: {row['name']} (score={score})")
            elif REVIEW_BAND[0] <= score < REVIEW_BAND[1]:
                df.at[idx, "needs_manual_review"] = True
                print(f"  REVIEW   {brand}: {row['name']} (score={score}, match='{best_match[:50]}')")

    df.to_csv(OUTPUT, index=False)

    # Report
    print(f"\n→ {OUTPUT}")
    print("\n--- Verification match rates ---")
    for brand in ["garmin", "avidyne", "dynon", "uavionix", "aspen", "bendixking"]:
        col = f"{brand}_verified"
        if col in df.columns:
            total_claimed = df["brands_claimed"].apply(
                lambda x: brand in json.loads(str(x)) if isinstance(x, str) else False
            ).sum()
            verified = df[col].sum()
            print(f"  {brand}: {verified} verified / {total_claimed} claimed")

    any_verified = df[[f"{b}_verified" for b in MANUFACTURER_URLS if f"{b}_verified" in df.columns]].any(axis=1).sum()
    print(f"\nShops with at least one verified badge: {any_verified}/{len(df)}")
    if any_verified < len(df) * 0.1:
        print("WARNING: Badge coverage is low (<10%). Manufacturer pages may be gated or unscrapeable.")
    print(f"Needs manual review: {df['needs_manual_review'].sum()}")


if __name__ == "__main__":
    asyncio.run(run())
