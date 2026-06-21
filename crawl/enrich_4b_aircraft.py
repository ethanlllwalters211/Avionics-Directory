#!/usr/bin/env python3
"""Phase 4b — Enrich: aircraft types accepted."""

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

INPUT = "data/04a_capabilities.csv"
OUTPUT = "data/04b_aircraft.csv"

CONCURRENCY = 5
TIMEOUT = 20000

VALID_TAGS = {
    "single_piston", "twin_piston", "turboprop", "jet",
    "experimental_lsa", "helicopter", "warbird_vintage",
}

PROMPT = """From the shop website text below, identify which aircraft categories this avionics shop services.
Return ONLY a JSON array using EXACTLY these tag strings:
["single_piston","twin_piston","turboprop","jet","experimental_lsa","helicopter","warbird_vintage"]
Infer conservatively:
- "Cessna 172 / Piper Cherokee / Beechcraft Bonanza" → single_piston
- "Piper Seneca / Beechcraft Baron / Cessna 310" → twin_piston
- "King Air / PC-12 / TBM" → turboprop
- "Citation / Hawker / Falcon / Learjet" → jet
- "experimental / RV / LSA / homebuilt / Kitfox" → experimental_lsa
- "helicopter / rotorcraft" → helicopter
- "warbird / vintage / antique / WWII" → warbird_vintage
If unstated, return ["unknown"] — do not guess.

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
    if not text.strip():
        return ["unknown"]
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=128,
            messages=[{"role": "user", "content": PROMPT.format(text=text[:4000])}],
        )
        raw = msg.content[0].text.strip()
        tags = json.loads(raw)
        valid = [t for t in tags if t in VALID_TAGS or t == "unknown"]
        return valid if valid else ["unknown"]
    except Exception:
        return ["unknown"]


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        if pd.isna(row.get("site")) or str(row.get("site", "")).strip() == "" or row.get("site_dead"):
            df.at[idx, "aircraft_types"] = '["unknown"]'
            return
        async with sem:
            text = await crawl(crawler, row["site"], row["name"])
        types = extract(text)
        df.at[idx, "aircraft_types"] = json.dumps(types)
        print(f"  [{idx}] {row['name'][:40]} → {types}")

    async with AsyncWebCrawler() as crawler:
        await asyncio.gather(*[process(i) for i in df.index])

    df.to_csv(OUTPUT, index=False)
    known = df["aircraft_types"].apply(lambda x: x != '["unknown"]' if isinstance(x, str) else False).sum()
    print(f"\nAircraft types enriched: {known}/{len(df)} non-unknown → {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(run())
