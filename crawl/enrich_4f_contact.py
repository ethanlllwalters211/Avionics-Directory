#!/usr/bin/env python3
"""Phase 4f — Enrich: contact + lead routing fields."""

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

INPUT = "data/04d_service_area.csv"
OUTPUT = "data/04_enriched.csv"

CONCURRENCY = 5
TIMEOUT = 20000

PROMPT = """From the shop website text below, extract the best contact information.
Return ONLY valid JSON (no markdown):
{{"phone": "", "email": "", "contact_form_url": "", "booking_url": ""}}

- phone: main business phone number (E.164 or US format)
- email: main contact email (not personal, prefer info@/contact@/service@)
- contact_form_url: direct URL to a contact/quote form if present
- booking_url: direct URL to schedule/book service if present
- Leave fields as empty string if not found.

Website text:
{text}"""

EMAIL_RE = re.compile(r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}")
PHONE_RE = re.compile(r"(\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}")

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


def extract(text, existing_phone=""):
    empty = {"phone": existing_phone or "", "email": "", "contact_form_url": "", "booking_url": ""}
    if not text.strip():
        return empty
    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=128,
            messages=[{"role": "user", "content": PROMPT.format(text=text[:4000])}],
        )
        raw = msg.content[0].text.strip()
        result = json.loads(raw)
        # Fallback regex for email if missed
        if not result.get("email"):
            emails = EMAIL_RE.findall(text)
            if emails:
                result["email"] = emails[0]
        # Fallback phone from existing data
        if not result.get("phone") and existing_phone:
            result["phone"] = existing_phone
        return result
    except Exception:
        return empty


async def run():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    sem = asyncio.Semaphore(CONCURRENCY)

    async def process(idx):
        row = df.loc[idx]
        existing_phone = str(row.get("phone", "")) if not pd.isna(row.get("phone")) else ""
        if pd.isna(row.get("site")) or str(row.get("site", "")).strip() == "" or row.get("site_dead"):
            df.at[idx, "contact_phone"] = existing_phone
            df.at[idx, "contact_email"] = ""
            df.at[idx, "contact_form_url"] = ""
            df.at[idx, "booking_url"] = ""
            return
        async with sem:
            text = await crawl(crawler, row["site"], row["name"])
        result = extract(text, existing_phone)
        df.at[idx, "contact_phone"] = result.get("phone", "")
        df.at[idx, "contact_email"] = result.get("email", "")
        df.at[idx, "contact_form_url"] = result.get("contact_form_url", "")
        df.at[idx, "booking_url"] = result.get("booking_url", "")
        print(f"  [{idx}] {row['name'][:40]} → email={result.get('email', '')[:30]}")

    async with AsyncWebCrawler() as crawler:
        await asyncio.gather(*[process(i) for i in df.index])

    df.to_csv(OUTPUT, index=False)
    has_email = df["contact_email"].apply(lambda x: bool(x) if isinstance(x, str) else False).sum()
    has_phone = df["contact_phone"].apply(lambda x: bool(x) if isinstance(x, str) else False).sum()
    print(f"\nContact enriched → {OUTPUT}")
    print(f"  Has phone: {has_phone}/{len(df)}")
    print(f"  Has email: {has_email}/{len(df)}")
    print(f"\n--- Column completeness ---")
    for col in df.columns:
        pct = df[col].notna().mean() * 100
        if pct < 100:
            print(f"  {col}: {pct:.0f}% non-null")


if __name__ == "__main__":
    asyncio.run(run())
