#!/usr/bin/env python3
"""Phase 4c — Enrich: brand authorization (self-reported from shop site)."""

import asyncio
import json
import os
import sys

import anthropic
import pandas as pd
from crawl4ai import AsyncWebCrawler, CrawlerRunConfig, CacheMode
from dotenv import load_dotenv

load_dotenv()

ANTHROPIC_KEY = os.environ.get("ANTHROPIC_API_KEY")
if not ANTHROPIC_KEY:
    print("ERROR: ANTHROPIC_API_KEY not set in .env")
    sys.exit(1)

INPUT = "data/04b_aircraft.csv"
OUTPUT = "data/04c_brands.csv"

CONCURRENCY = 5
TIMEOUT = 20000

VALID_BRANDS = {
    "garmin", "avidyne", "dynon", "bendixking", "uavionix",
    "genesys_stec", "aspen", "electronics_international",
    "appareo", "ps_engineering", "jpi",
}

GARMIN_TIERS = {"platinum", "gold", "authorized", "none", "unknown"}

PROMPT = """From the shop website text below, identify which avionics brands this shop claims to be a dealer or installer for.
Return ONLY valid JSON (no markdown):
{{"brands": [...], "garmin_tier": "platinum|gold|authorized|none|unknown", "raw_claims": "<direct quote>"}}

Allowed brand tags (use EXACTLY these strings):
garmin, avidyne, dynon, bendixking, uavionix, genesys_stec, aspen, electronics_international, appareo, ps_engineering, jpi

For garmin_tier:
- "platinum" if explicitly says "Garmin Platinum dealer"
- "gold" if explicitly says "Garmin Gold dealer"
- "authorized" if says "authorized Garmin dealer" without tier
- "none" if Garmin is not mentioned
- "unknown" if mentioned but tier is unclear

This is self-reported — do not verify, just extract the claim.

Website text:
{text}"""

client = anthropic.Anthropic(api_key=ANTHROPIC_KEY)


async def crawl(crawler, url, name):
    if not url or not str(url).startswith("http"):
        url = f"https://{url}"
    try:
        cfg = CrawlerRunConfig(cache_mode=CacheMode.ENABLED, page_timeout=TIMEOUT)
        r = await crawler.arun(url=url, config=cfg)
        return (r.markdown or r.extracted_content or "")[:5000] if r.success else ""
    except Exception:
        return ""


def extract(text):
    empty = {"brands": [], "garmin_tier": "unknown", "raw_claims": ""}
    if not text.strip():
        return empty
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=256,
            messages=[{"role": "user", "content": PROMPT.format(text=text[:4000])}],
        )
        raw = msg.content[0].text.strip()
        result = json.loads(raw)
        result["brands"] = [b for b in result.get("brands", []) if b in VALID_BRANDS]
        if result.get("garmin_tier") not in GARMIN_TIERS:
            result["garmin_tier"] = "unknown"
        return result
    except Exception:
        return empty


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        if pd.isna(row.get("site")) or str(row.get("site", "")).strip() == "" or row.get("site_dead"):
            df.at[idx, "brands_claimed"] = "[]"
            df.at[idx, "garmin_tier_claimed"] = "unknown"
            df.at[idx, "brand_raw_claims"] = ""
            return
        async with sem:
            text = await crawl(crawler, row["site"], row["name"])
        result = extract(text)
        df.at[idx, "brands_claimed"] = json.dumps(result["brands"])
        df.at[idx, "garmin_tier_claimed"] = result["garmin_tier"]
        df.at[idx, "brand_raw_claims"] = result["raw_claims"]
        print(f"  [{idx}] {row['name'][:40]} → brands={result['brands']} tier={result['garmin_tier']}")

    async with AsyncWebCrawler() as crawler:
        await asyncio.gather(*[process(i) for i in df.index])

    df.to_csv(OUTPUT, index=False)
    has_brands = df["brands_claimed"].apply(lambda x: x != "[]" if isinstance(x, str) else False).sum()
    print(f"\nBrands enriched: {has_brands}/{len(df)} with at least one brand → {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(run())
