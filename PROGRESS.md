# Build Progress — GA Avionics Directory

## How to resume after a token limit
1. Read this file first
2. Check the last completed phase
3. Continue from "NEXT STEP"
4. All data is versioned in /data — nothing is lost

---

## Current Status

**COMPLETED:** Phase 0 — Environment Setup
**NEXT STEP:** Phase 1 — Scrape Arizona (need OUTSCRAPER_API_KEY in .env)

---

## Phase Log

### Phase 0 — Environment Setup ✅
- Directories: data/ scripts/ crawl/ web/ docs/
- Python venv: .venv/
- Deps: crawl4ai, pandas, python-dotenv, httpx, anthropic, outscraper, rapidfuzz
- .env template created (keys needed: OUTSCRAPER_API_KEY, ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_KEY)
- .gitignore in place

### Phase 1 — Scrape Raw Data (Outscraper) ⬜
- Script: scripts/scrape.py
- Output: data/01_raw.csv
- Scope: Arizona only first
- REQUIRES: OUTSCRAPER_API_KEY

### Phase 2 — First Cleaning Pass ⬜
- Script: scripts/clean.py
- Input: data/01_raw.csv
- Output: data/02_cleaned.csv + data/02_removed.csv

### Phase 3 — Verify Niche Fit ⬜
- Script: crawl/verify.py
- Input: data/02_cleaned.csv
- Output: data/03_verified.csv + data/03_rejected.csv
- REQUIRES: crawl4ai, ANTHROPIC_API_KEY

### Phase 4 — Enrichment ⬜
- Scripts: crawl/enrich_4a_capabilities.py, crawl/enrich_4b_aircraft.py, crawl/enrich_4c_brands.py, crawl/enrich_4d_service_area.py, crawl/enrich_4f_contact.py
- Output: data/04a_*.csv through data/04_enriched.csv
- REQUIRES: ANTHROPIC_API_KEY

### Phase 5 — Authorization Moat ⬜
- Script: crawl/verify_dealers.py
- Output: verification columns in data/05_authorized.csv
- REQUIRES: crawl4ai

### Phase 6 — Database ⬜
- Script: scripts/schema.sql + scripts/load.py
- REQUIRES: SUPABASE_URL, SUPABASE_SERVICE_KEY

### Phase 7 — Website ⬜
- Location: web/ (Next.js App Router + TypeScript + Tailwind)
- REQUIRES: Supabase connection

### Phase 8 — SEO Content ⬜
- Guides in web/src/app/guides/

### Phase 9 — Monetization Wiring ⬜
- Hooks already in DB schema (featured, leads table, claim flow)

---

## Keys Status
- OUTSCRAPER_API_KEY: NOT SET
- ANTHROPIC_API_KEY: NOT SET
- SUPABASE_URL: NOT SET
- SUPABASE_ANON_KEY: NOT SET
- SUPABASE_SERVICE_KEY: NOT SET
