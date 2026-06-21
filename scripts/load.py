#!/usr/bin/env python3
"""Phase 6 — Load enriched + authorized CSV into Supabase."""

import json
import os
import re
import sys

import httpx
import pandas as pd
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    print("ERROR: SUPABASE_URL and SUPABASE_SERVICE_KEY required in .env")
    sys.exit(1)

INPUT = "data/05_authorized.csv"

HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json",
    "Prefer": "resolution=merge-duplicates",
}

BRANDS_LIST = [
    "garmin", "avidyne", "dynon", "bendixking", "uavionix",
    "genesys_stec", "aspen", "electronics_international",
    "appareo", "ps_engineering", "jpi",
]


def slugify(name: str, city: str, state: str) -> str:
    combined = f"{name} {city} {state}"
    slug = combined.lower()
    slug = re.sub(r"[^\w\s-]", "", slug)
    slug = re.sub(r"[\s_]+", "-", slug)
    slug = re.sub(r"-+", "-", slug).strip("-")
    return slug[:80]


def post(client: httpx.Client, table: str, rows: list[dict]) -> int:
    if not rows:
        return 0
    url = f"{SUPABASE_URL}/rest/v1/{table}"
    r = client.post(url, json=rows, headers=HEADERS)
    if r.status_code not in (200, 201):
        print(f"  ERROR on {table}: {r.status_code} {r.text[:200]}")
        return 0
    return len(rows)


def safe_json(val, default="[]"):
    if pd.isna(val) or not isinstance(val, str):
        return json.loads(default)
    try:
        return json.loads(val)
    except Exception:
        return json.loads(default)


def run_load():
    df = pd.read_csv(INPUT)
    print(f"Input rows: {len(df)}")

    with httpx.Client(timeout=30) as client:
        shop_ids = {}
        shops_loaded = 0
        brands_loaded = 0
        caps_loaded = 0
        aircraft_loaded = 0

        for _, row in df.iterrows():
            slug = slugify(
                str(row.get("name", "")),
                str(row.get("city", "")),
                str(row.get("state", "")),
            )

            shop_row = {
                "slug": slug,
                "name": str(row.get("name", "")),
                "street": str(row.get("full_address", "")).split(",")[0] if not pd.isna(row.get("full_address")) else None,
                "city": str(row.get("city", "")),
                "state": str(row.get("state", "")),
                "postal_code": str(row.get("postal_code", "")) if not pd.isna(row.get("postal_code")) else None,
                "latitude": float(row["latitude"]) if not pd.isna(row.get("latitude")) else None,
                "longitude": float(row["longitude"]) if not pd.isna(row.get("longitude")) else None,
                "phone": str(row.get("contact_phone", "") or row.get("phone", "")) or None,
                "email": str(row.get("contact_email", "")) if not pd.isna(row.get("contact_email")) else None,
                "website": str(row.get("site", "")) if not pd.isna(row.get("site")) else None,
                "contact_form_url": str(row.get("contact_form_url", "")) if not pd.isna(row.get("contact_form_url")) else None,
                "booking_url": str(row.get("booking_url", "")) if not pd.isna(row.get("booking_url")) else None,
                "rating": float(row["rating"]) if not pd.isna(row.get("rating")) else None,
                "reviews_count": int(row["reviews"]) if not pd.isna(row.get("reviews")) else None,
                "fit_confidence": int(row["fit_confidence"]) if not pd.isna(row.get("fit_confidence")) else None,
                "garmin_tier_verified": str(row.get("garmin_tier_verified", "unknown")),
                "site_dead": bool(row.get("site_dead", False)),
                "featured": False,
                "claimed": False,
            }

            r = client.post(
                f"{SUPABASE_URL}/rest/v1/shops",
                json=[shop_row],
                headers={**HEADERS, "Prefer": "resolution=merge-duplicates,return=representation"},
            )
            if r.status_code in (200, 201):
                data = r.json()
                if data:
                    shop_ids[slug] = data[0]["id"]
                    shops_loaded += 1
            else:
                print(f"  shop error: {slug} → {r.status_code} {r.text[:100]}")
                continue

            shop_id = shop_ids.get(slug)
            if not shop_id:
                continue

            # Brands
            brands_claimed = safe_json(row.get("brands_claimed"))
            brand_rows = []
            for brand in brands_claimed:
                verified_col = f"{brand}_verified"
                brand_rows.append({
                    "shop_id": shop_id,
                    "brand": brand,
                    "verified": bool(row.get(verified_col, False)),
                })
            brands_loaded += post(client, "shop_brands", brand_rows)

            # Capabilities
            caps = safe_json(row.get("capabilities"))
            cap_rows = [{"shop_id": shop_id, "capability": c} for c in caps]
            caps_loaded += post(client, "shop_capabilities", cap_rows)

            # Aircraft types
            aircraft = safe_json(row.get("aircraft_types"))
            ac_rows = [{"shop_id": shop_id, "aircraft_type": t} for t in aircraft if t != "unknown"]
            aircraft_loaded += post(client, "shop_aircraft_types", ac_rows)

        print(f"\n--- Load complete ---")
        print(f"  shops:             {shops_loaded}")
        print(f"  shop_brands:       {brands_loaded}")
        print(f"  shop_capabilities: {caps_loaded}")
        print(f"  shop_aircraft:     {aircraft_loaded}")


if __name__ == "__main__":
    run_load()
