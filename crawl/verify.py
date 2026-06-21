#!/usr/bin/env python3
"""Phase 3 — Verify niche fit by crawling each shop website and classifying with Claude."""

import asyncio
import json
import os
import re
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

INPUT = "data/02_cleaned.csv"
OUTPUT_VERIFIED = "data/03_verified.csv"
OUTPUT_REJECTED = "data/03_rejected.csv"
EDGE_CASES = "data/edge_cases.md"

CONCURRENCY = 5
PAGE_LIMIT = 5
TIMEOUT = 20000

RELEVANT_ANCHORS = re.compile(
    r"avionics|panel|upgrade|install|autopilot|ads.?b|instrument|garmin|glass",
    re.IGNORECASE,
)

CLASSIFY_PROMPT = """You are classifying whether a business is a general-aviation avionics installation/upgrade shop.
Based on the crawled text below, return ONLY valid JSON (no markdown, no explanation):
{"is_avionics_shop": true|false, "confidence": 0-100, "evidence": "<short quote or phrase>", "signals": ["garmin dealer","autopilot"]}

Look for: avionics installation, panel/glass-cockpit upgrades, autopilot work, ADS-B, instrument repair, named avionics brands, Part 145 / FAA repair station language.
Mark false for: pure flight schools, FBOs with only fuel/hangar, parts-only retailers, auto/marine electronics shops.

Crawled text (truncated to 4000 chars):
{text}"""

client = anthropic.Anthropic(api_key=ANTHROPIC_KEY)


def log_edge_case(name: str, url: str, issue: str):
    with open(EDGE_CASES, "a") as f:
        f.write(f"- **{name}** ({url}): {issue}\n")


async def crawl_site(crawler: AsyncWebCrawler, url: str, name: str) -> str:
    """Crawl homepage + avionics-relevant linked pages. Return combined text."""
    if not url or not url.startswith("http"):
        url = f"https://{url}"

    pages_crawled = 0
    texts = []
    try:
        cfg = CrawlerRunConfig(cache_mode=CacheMode.ENABLED, page_timeout=TIMEOUT)
        result = await crawler.arun(url=url, config=cfg)
        if not result.success:
            return ""
        texts.append(result.markdown or result.extracted_content or "")
        pages_crawled += 1

        # Follow relevant internal links
        if result.links and pages_crawled < PAGE_LIMIT:
            internal = result.links.get("internal", [])
            for link in internal:
                href = link.get("href", "")
                text = link.get("text", "")
                if RELEVANT_ANCHORS.search(href) or RELEVANT_ANCHORS.search(text):
                    try:
                        r2 = await crawler.arun(url=href, config=cfg)
                        if r2.success:
                            texts.append(r2.markdown or r2.extracted_content or "")
                            pages_crawled += 1
                            if pages_crawled >= PAGE_LIMIT:
                                break
                    except Exception:
                        pass
    except Exception as e:
        log_edge_case(name, url, f"crawl error: {e}")
        return ""

    return "\n\n".join(texts)[:6000]


def classify(text: str) -> dict:
    if not text.strip():
        return {"is_avionics_shop": False, "confidence": 0, "evidence": "no text crawled", "signals": []}
    prompt = CLASSIFY_PROMPT.format(text=text[:4000])
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=256,
            messages=[{"role": "user", "content": prompt}],
        )
        raw = msg.content[0].text.strip()
        return json.loads(raw)
    except Exception as e:
        return {"is_avionics_shop": False, "confidence": 0, "evidence": f"classify error: {e}", "signals": []}


async def run_verify():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    # Rows with no website — keep but mark site_dead
    no_site = df["site"].isna() | (df["site"].str.strip() == "")
    df["site_dead"] = False
    df.loc[no_site, "site_dead"] = True
    df.loc[no_site, "is_avionics_shop"] = None
    df.loc[no_site, "fit_confidence"] = 0
    df.loc[no_site, "fit_evidence"] = "no_website"
    df.loc[no_site, "fit_signals"] = "[]"

    rows_to_crawl = df[~no_site].index.tolist()
    print(f"Rows to crawl: {len(rows_to_crawl)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        async with sem:
            text = await crawl_site(crawler, row["site"], row["name"])
        result = classify(text)
        df.at[idx, "is_avionics_shop"] = result.get("is_avionics_shop")
        df.at[idx, "fit_confidence"] = result.get("confidence", 0)
        df.at[idx, "fit_evidence"] = result.get("evidence", "")
        df.at[idx, "fit_signals"] = json.dumps(result.get("signals", []))
        if not text:
            df.at[idx, "site_dead"] = True
        print(f"  [{idx}] {row['name'][:40]} → {result.get('is_avionics_shop')} ({result.get('confidence')}%)")

    async with AsyncWebCrawler() as crawler:
        tasks = [process(idx) for idx in rows_to_crawl]
        await asyncio.gather(*tasks)

    verified = df[df["is_avionics_shop"] == True].copy()
    rejected = df[df["is_avionics_shop"] != True].copy()
    # Phone-only shops (no site) go to verified bucket for manual review
    phone_only = df[df["site_dead"] == True].copy()

    verified_all = pd.concat([verified, phone_only]).drop_duplicates()
    verified_all.to_csv(OUTPUT_VERIFIED, index=False)
    rejected.to_csv(OUTPUT_REJECTED, index=False)

    print(f"\nVerified: {len(verified_all)} → {OUTPUT_VERIFIED}")
    print(f"Rejected: {len(rejected)} → {OUTPUT_REJECTED}")

    # Confidence histogram
    conf_buckets = pd.cut(
        df[df["is_avionics_shop"] == True]["fit_confidence"],
        bins=[0, 50, 70, 85, 100],
        labels=["0-50", "51-70", "71-85", "86-100"],
    )
    print("\nConfidence distribution (verified shops):")
    print(conf_buckets.value_counts().sort_index())


if __name__ == "__main__":
    asyncio.run(run_verify())
