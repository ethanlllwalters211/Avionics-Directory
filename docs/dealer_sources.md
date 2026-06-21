# Dealer Source Log

Tracks which manufacturer dealer locators were successfully scraped and which are gated.
Populated automatically by `crawl/verify_dealers.py`.

## Status key
- ✅ Scraped successfully
- ⚠️ Partially scraped / requires manual review
- ❌ Gated / unscrapeable — falls back to self-reported (labeled "unverified")

## Sources

| Brand | URL | Status | Notes |
|-------|-----|--------|-------|
| Garmin | https://buy.garmin.com/en-US/US/cInStore-p1.html | Pending | May require state-by-state query |
| Avidyne | https://www.avidyne.com/dealers/ | Pending | |
| Dynon | https://dynon.com/dealers | Pending | |
| uAvionix | https://uavionix.com/dealers/ | Pending | |
| Aspen | https://aspenavionics.com/dealers | Pending | |
| BendixKing | https://www.bendixking.com/US/en/distributor-locator.html | Pending | |
| Genesys/S-TEC | TBD | Pending | |
| PS Engineering | TBD | Pending | |
| JPI | TBD | Pending | |
| Electronics International | TBD | Pending | |
| Appareo | TBD | Pending | |

<!-- Updated automatically by verify_dealers.py -->
