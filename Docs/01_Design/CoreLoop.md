# Core Loop

`Status: Draft` · `Updated: 2026-12-19`

## Three Nested Loops

```
┌──────────────────────── SEASON LOOP (20–40 h) ────────────────────────┐
│  Floor 1 → Floor 2 → … → Floor N   (floor order and themes randomized)  │
│  ┌──────────────────── FLOOR LOOP (60–120 min) ────────────────────┐   │
│  │ Arrive → Concierge briefing → Explore → Objectives → Boss/Event │   │
│  │ → Find a Stairwell → Safe Room → Loot Boxes → Descend           │   │
│  │  ┌──────────── MOMENT LOOP (30 s – 3 min) ────────────┐         │   │
│  │  │ Encounter → Choose how to act → Act → Deeds logged │         │   │
│  │  │ → Reward / Concierge reaction → Encounter …        │         │   │
│  │  └────────────────────────────────────────────────────┘         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
```

## Floor Rules (System-Wide)

| Rule | Description |
|------|-------------|
| **Collapse Timer** | Every floor has a visible countdown. When it hits zero, the floor collapses and anyone still on it dies. |
| **Stairwells** | Several exits per floor. Some are hidden, some are locked behind objectives, and some are traps. |
| **Safe Rooms** | Neutral zones: no combat, shops, NPCs, crafting, rest, a "confessional" camera booth (see below). |
| **Floor Objective** | Each floor rolls a main objective and 0–3 side objectives from the [FloorCompendium](FloorCompendium.md). |
| **Floor Modifier** | Each floor rolls 1–2 "rules of the house" (e.g. *gravity flips every 5 minutes*). |
| **Viewership** | The alien audience watches. Spectacle (style, risk, comedy) earns **Views**, which unlock sponsor gifts. |

## Key Systems Touched by the Loop

1. **Deeds** – every meaningful action is logged as a tagged event (see [ClassSystem.md](ClassSystem.md)).
2. **Achievements** – instant, often sarcastic; each grants a **Loot Box** with a rarity tier.
3. **Loot Boxes** – opened only in Safe Rooms. Tiers: Tin → Bronze → Silver → Gold → Platinum → Celestial.
4. **Sponsors** – alien factions who like certain play styles and send gifts when you play their way.
5. **Class Selection Event** – happens on **Floor 3** (after enough deeds are logged). Subclass unlocks on **Floor 6**. Prestige or "Ascension" classes appear on **Floor 9+**.
6. **The Confessional** – a booth in each Safe Room. Players can record short in-character clips; the Concierge sometimes airs them, which can change sponsor opinion.

## Death and Failure

- Downed state → teammates have 30 s to revive.
- Death on a floor: the crawler is out for the rest of the season, unless the party has a **Revival Token** (rare loot) or a specific class ability.
- Solo players get one free "Second Billing" revive per season so solo play is not brutal.

## Progression Summary

| Floor band | New unlocks |
|------------|-------------|
| 1–2 | Base stats, race abilities, basic gear, deeds start accumulating |
| 3 | **Class roll** |
| 4–5 | Sponsors, crafting, pets/companions |
| 6 | **Subclass roll** |
| 7–8 | Party synergies, guild-like "Crew" perks |
| 9+ | Ascension classes, Concierge "rule changes" escalate |

## Open Questions

- How many floors per season? Suggest 12 for the first version (one of which is a mid-season "intermission" floor).
- Should collapse timers pause while everyone is in a Safe Room? (Suggest: no, but Safe Rooms slow the timer to 25% speed.)
