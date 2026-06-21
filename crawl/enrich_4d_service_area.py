#!/usr/bin/env python3
"""Phase 4d — Enrich: service area / radius."""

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

INPUT = "data/04c_brands.csv"
OUTPUT = "data/04d_service_area.csv"

CONCURRENCY = 5
TIMEOUT = 20000

PROMPT = """From the shop website text below, find the shop's service area.
Return ONLY valid JSON (no markdown):
{{"home_city": "", "home_state": "", "serves_regions": [], "mobile_radius_miles": null}}

Rules:
- Only use explicit "we serve / we travel to / based at / we fly to" language.
- Testimonials from customers in various states are NOT service areas — ignore them.
- mobile_radius_miles: integer if stated, null if not.
- serves_regions: list of state abbreviations or region names explicitly mentioned as service areas.
- If nothing is clear, return empty strings and empty arrays.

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
    empty = {"home_city": "", "home_state": "", "serves_regions": [], "mobile_radius_miles": None}
    if not text.strip():
        return empty
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=128,
            messages=[{"role": "user", "content": PROMPT.format(text=text[:4000])}],
        )
        raw = msg.content[0].text.strip()
        return json.loads(raw)
    except Exception:
        return empty


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        if pd.isna(row.get("site")) or str(row.get("site", "")).strip() == "" or row.get("site_dead"):
            df.at[idx, "service_home_city"] = row.get("city", "")
            df.at[idx, "service_home_state"] = row.get("state", "")
            df.at[idx, "serves_regions"] = "[]"
            df.at[idx, "mobile_radius_miles"] = None
            return
        async with sem:
            text = await crawl(crawler, row["site"], row["name"])
        result = extract(text)
        df.at[idx, "service_home_city"] = result.get("home_city") or row.get("city", "")
        df.at[idx, "service_home_state"] = result.get("home_state") or row.get("state", "")
        df.at[idx, "serves_regions"] = json.dumps(result.get("serves_regions", []))
        df.at[idx, "mobile_radius_miles"] = result.get("mobile_radius_miles")
        print(f"  [{idx}] {row['name'][:40]} → {result}")

    async with AsyncWebCrawler() as crawler:
        await asyncio.gather(*[process(i) for i in df.index])

    df.to_csv(OUTPUT, index=False)
    print(f"\nService area enriched → {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(run())
