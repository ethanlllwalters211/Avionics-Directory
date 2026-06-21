#!/usr/bin/env python3
"""Phase 4a — Enrich: capabilities per shop."""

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

INPUT = "data/03_verified.csv"
OUTPUT = "data/04a_capabilities.csv"
EDGE_CASES = "data/edge_cases.md"

CONCURRENCY = 5
TIMEOUT = 20000

VALID_TAGS = {
    "panel_upgrade", "autopilot_install", "autopilot_service",
    "ads_b_install", "pitot_static_cert", "custom_panel_fab",
    "engine_monitor_install", "part_145", "mobile_service",
}

PROMPT = """From the shop website text below, identify which capabilities this avionics shop offers.
Return ONLY a JSON array using EXACTLY these tag strings (no others):
["panel_upgrade","autopilot_install","autopilot_service","ads_b_install","pitot_static_cert","custom_panel_fab","engine_monitor_install","part_145","mobile_service"]
Only include a tag if there is clear textual evidence. Do not invent capabilities.
Return [] if nothing is clear.

Website text (truncated):
{text}"""

client = anthropic.Anthropic(api_key=ANTHROPIC_KEY)


def log_edge(name, url, issue):
    with open(EDGE_CASES, "a") as f:
        f.write(f"- **[4a]** {name} ({url}): {issue}\n")


async def crawl(crawler, url, name):
    if not url or not str(url).startswith("http"):
        url = f"https://{url}"
    try:
        cfg = CrawlerRunConfig(cache_mode=CacheMode.ENABLED, page_timeout=TIMEOUT)
        r = await crawler.arun(url=url, config=cfg)
        return (r.markdown or r.extracted_content or "")[:5000] if r.success else ""
    except Exception as e:
        log_edge(name, url, f"crawl error: {e}")
        return ""


def extract(text):
    if not text.strip():
        return []
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=128,
            messages=[{"role": "user", "content": PROMPT.format(text=text[:4000])}],
        )
        raw = msg.content[0].text.strip()
        tags = json.loads(raw)
        return [t for t in tags if t in VALID_TAGS]
    except Exception as e:
        return []


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        if pd.isna(row.get("site")) or str(row.get("site", "")).strip() == "" or row.get("site_dead"):
            df.at[idx, "capabilities"] = "[]"
            return
        async with sem:
            text = await crawl(crawler, row["site"], row["name"])
        caps = extract(text)
        df.at[idx, "capabilities"] = json.dumps(caps)
        print(f"  [{idx}] {row['name'][:40]} → {caps}")

    async with AsyncWebCrawler() as crawler:
        await asyncio.gather(*[process(i) for i in df.index])

    df.to_csv(OUTPUT, index=False)
    filled = df["capabilities"].apply(lambda x: x != "[]" if isinstance(x, str) else False).sum()
    print(f"\nCapabilities enriched: {filled}/{len(df)} non-empty → {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(run())
