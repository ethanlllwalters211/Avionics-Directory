# HANDOFF — GA Avionics Directory Build
# Give this file to Claude Code in VS Code to continue the build.
# Say: "Read this file and continue the build from where it left off."

---

## What this project is

A niche online directory of U.S. general-aviation avionics upgrade & installation shops.
Repo: https://github.com/ethanlllwalters211/Avionics-Directory
Branch: claude/build-token-limit-recovery-915f8r

The full original build spec is in the repo root as a reference (it was a PDF —
all scripts and structure have already been built from it).

---

## Current state

**Phase 0 — DONE.** Everything is built and committed:
- `scripts/scrape.py` — Outscraper Google Maps scraper
- `scripts/clean.py` — cleaning pass
- `scripts/schema.sql` — Supabase schema
- `scripts/load.py` — CSV → Supabase loader
- `crawl/verify.py` — niche-fit classifier (Crawl4AI + Claude)
- `crawl/enrich_4a_capabilities.py` through `crawl/enrich_4f_contact.py`
- `crawl/verify_dealers.py` — manufacturer dealer authorization verifier
- `web/` — full Next.js App Router site (1,083 static pages build clean)
- `PROGRESS.md` — phase tracker

**Phase 1 — BLOCKED** on running `scripts/scrape.py AZ` locally
(the cloud container can't reach api.app.outscraper.com).

---

## What you need to do next

### Step 1 — Fill in .env (project root)

Create a `.env` file in the repo root with:

```
OUTSCRAPER_API_KEY=ad505eb1259b43ab8a5e59c33e9e5a25|0f26b8cc82
ANTHROPIC_API_KEY=<get from anthropic.com>
SUPABASE_URL=<get from supabase.com project settings → API>
SUPABASE_ANON_KEY=<get from supabase.com project settings → API>
SUPABASE_SERVICE_KEY=<get from supabase.com project settings → API>
```

Also create `web/.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=<same as SUPABASE_URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<same as SUPABASE_ANON_KEY>
SUPABASE_SERVICE_KEY=<same as SUPABASE_SERVICE_KEY>
```

### Step 2 — Python env setup

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install crawl4ai pandas python-dotenv httpx anthropic outscraper rapidfuzz
crawl4ai-setup
```

### Step 3 — Run Phase 1 (Arizona scrape)

```bash
python scripts/scrape.py AZ
```

Expected output: `data/01_raw.csv` with a few hundred rows.
Report row count, then continue to Phase 2.

### Step 4 — Phase 2 (clean)

```bash
python scripts/clean.py
```

Output: `data/02_cleaned.csv` + `data/02_removed.csv`
Show 10 sample removed rows to confirm filter isn't too aggressive.

### Step 5 — Phase 3 (verify niche fit)

Requires ANTHROPIC_API_KEY.

```bash
python crawl/verify.py
```

Output: `data/03_verified.csv` + `data/03_rejected.csv`
Report verified count and confidence histogram.

### Step 6 — Phase 4 enrichment (one script at a time, inspect between each)

```bash
python crawl/enrich_4a_capabilities.py   # → data/04a_capabilities.csv
python crawl/enrich_4b_aircraft.py        # → data/04b_aircraft.csv
python crawl/enrich_4c_brands.py          # → data/04c_brands.csv
python crawl/enrich_4d_service_area.py    # → data/04d_service_area.csv
python crawl/enrich_4f_contact.py         # → data/04_enriched.csv (final merge)
```

After each script: check % non-null per column, log any edge cases to `data/edge_cases.md`.

### Step 7 — Phase 5 (authorization moat)

```bash
python crawl/verify_dealers.py
```

Output: `data/05_authorized.csv` with `brand_verified` columns.
Report match rate per brand. If coverage is low (<10%), manufacturer pages may be gated —
log in `docs/dealer_sources.md` and fall back to self-reported (labeled unverified).

### Step 8 — Phase 6 (load into Supabase)

Requires Supabase credentials. First run the schema:
- Go to Supabase → SQL Editor → paste contents of `scripts/schema.sql` → Run

Then load data:
```bash
python scripts/load.py
```

Report row counts per table.

### Step 9 — Phase 7 (website)

```bash
cd web
npm install
npm run dev   # verify locally
npm run build # confirm 1,083+ pages generate
```

Deploy to Vercel:
- Connect the GitHub repo on vercel.com
- Set environment variables (the web/.env.local values) in Vercel project settings
- Deploy

### Step 10 — Phase 10 launch checklist

- [ ] AZ sample validated end-to-end (data → DB → site renders)
- [ ] Nationwide pipeline run (ask user for go-ahead first)
- [ ] Authorization badges spot-checked (verify random 20)
- [ ] All page types generating; sitemap submitted to Google Search Console
- [ ] Lead form tested end-to-end
- [ ] Structured data validated (Google Rich Results test)
- [ ] Deployed to Vercel with custom domain

---

## Architecture summary

```
data/
  01_raw.csv          ← Outscraper output
  02_cleaned.csv      ← metadata filter pass
  03_verified.csv     ← crawled + Claude classified as avionics shops
  04_enriched.csv     ← all enrichment passes merged
  05_authorized.csv   ← dealer verification added
  edge_cases.md       ← log problems here as found

scripts/
  scrape.py           ← Phase 1
  clean.py            ← Phase 2
  schema.sql          ← Supabase DDL
  load.py             ← Phase 6

crawl/
  verify.py           ← Phase 3
  enrich_4a–4f_*.py  ← Phase 4 (one field per pass)
  verify_dealers.py   ← Phase 5

web/                  ← Next.js 16 App Router + TypeScript + Tailwind
  app/
    page.tsx                          ← homepage
    shops/[slug]/page.tsx             ← shop detail (money page)
    [state]/page.tsx                  ← state index
    [state]/[city]/page.tsx           ← city index
    brand/[brand]/page.tsx            ← brand page
    brand/[brand]/[state]/page.tsx    ← brand × state
    services/[capability]/page.tsx    ← capability page
    services/[capability]/[state]/    ← capability × state
    guides/[slug]/page.tsx            ← 6 SEO guides
    api/leads/route.ts                ← lead form API
    sitemap.ts                        ← auto-generated sitemap
    robots.ts
  lib/
    supabase.ts   ← lazy Supabase client
    db.ts         ← all data access functions
  types/index.ts  ← Shop, Brand, Capability types + label maps
  components/
    ShopCard.tsx       ← listing card
    FilterSidebar.tsx  ← filter UI
    LeadForm.tsx       ← quote request form
```

## Key rules from the original spec (must follow)

1. Validate before scaling — AZ sample first, then nationwide only after go-ahead
2. Enrich one field at a time — one script per pass, inspect before next
3. Checkpoint before expensive steps — summarize plan + estimated cost before nationwide crawls
4. Track everything as versioned CSVs in /data
5. Log edge cases to data/edge_cases.md
6. All enrichment tags are CLOSED VOCABULARIES — use exact strings from types/index.ts
7. Phase 4.5 (images) requires user approval before running
8. Do NOT republish manufacturer dealer lists wholesale

## Filter taxonomy (exact tag strings — do not deviate)

Brands: garmin, avidyne, dynon, bendixking, uavionix, genesys_stec, aspen,
        electronics_international, appareo, ps_engineering, jpi

Garmin tiers: platinum, gold, authorized, none, unknown

Capabilities: panel_upgrade, autopilot_install, autopilot_service, ads_b_install,
              pitot_static_cert, custom_panel_fab, engine_monitor_install,
              part_145, mobile_service

Aircraft types: single_piston, twin_piston, turboprop, jet,
                experimental_lsa, helicopter, warbird_vintage
