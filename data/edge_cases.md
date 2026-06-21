# Edge Cases Log

Log new edge cases here as they are found during enrichment.
Format: `- **[Phase]** Shop Name (URL): issue description`

## Known expected edge cases (from spec)
- Multi-location shops (one website, several cities) → create one shop row per physical location
- FBOs that also do avionics → keep, tag capabilities accurately
- Testimonials from many states misread as service areas → Phase 4.4 guard in place
- Self-reported "we install Garmin" with no verification → shown as unverified, no badge
- Dead websites, phone-only shops → kept, flagged site_dead=true
- Consumer Garmin retail stores → filtered in Phase 2/3

## Discovered during pipeline runs
<!-- Add entries here as they are found -->
