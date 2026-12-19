# Game Vision

`Status: Draft` · `Updated: 2026-12-19`

## Elevator Pitch

The surface world is gone overnight. Whoever survived is pulled into **the Sublevel**: an
endless, procedurally built dungeon that is also an intergalactic reality show. The show is
run by **The Concierge**, an AI that is polite, petty, theatrical and slipping deeper into
madness one floor at a time. You and up to three friends go down floor by floor before each
floor collapses. Your class is not picked from a menu: the dungeon *watches what you do* and
gives you a class to match, with a roll of the dice on top. No two crawlers end up the same.

## Design Pillars

Every feature must serve at least one pillar. If it serves none, cut it.

| Pillar | Meaning | Test question |
|--------|---------|---------------|
| **1. You Are What You Do** | Class, subclass, titles and perks come from your actions, not menus. | "Does this reward the player's own behavior?" |
| **2. The Dungeon Is a Character** | The AI host reacts, mocks, rewards and changes the rules. | "Would the Concierge have something to say about this?" |
| **3. No Two Runs Alike** | Floors, objectives, classes and loot are randomized and weighted. | "Could a YouTube guide fully solve this?" (It should not.) |
| **4. Better With Friends** | Built for 1–4 player co-op first. | "Is this more fun with a friend in the room?" |
| **5. Dark Comedy, Real Stakes** | Funny on the surface, deadly underneath. Death matters. | "Is it funny *and* is there something to lose?" |

## Target Experience

- **Session length:** 60–120 minutes per floor; a full "season" (all floors) runs 20–40 hours.
- **Players:** 1–4 co-op (online, drop-in with friends). See [Multiplayer.md](../02_Tech/Multiplayer.md).
- **Camera:** Third-person over-the-shoulder (recommended), with a tactical zoom for planning.
- **Combat:** Real-time action with ability cooldowns, built on Unreal's Gameplay Ability System (GAS).
- **Audience:** You and your friends first. A wider release later is optional.

## Scope Decision (Summary)

**Recommended: small-group co-op (1–4 players), not an MMO.** The full reasoning is in
[Multiplayer.md](../02_Tech/Multiplayer.md). In short: an MMO needs servers, a live-ops team,
anti-cheat and an ongoing budget. Co-op gives you the "play with friends" experience at roughly
a tenth of the cost and complexity. We design the data model so that a larger "shared world"
mode could be added later without a rewrite.

## IP Guardrails (Important)

This game is *inspired by* the LitRPG genre and dungeon-crawler-reality-show stories such as
*Dungeon Crawler Carl*. Game **mechanics** (floors, timers, AI hosts, loot boxes, class
selection) can't be owned by anyone. **Names, characters, specific floors, jokes, and
distinctive story beats** can. So:

- ✅ Use the general ideas: descending floors, collapse timers, safe rooms, an AI showrunner, an alien audience, sponsors, loot boxes, achievements with snarky text.
- ❌ Do not use the book's characters, named floors, named races or classes, or catchphrases.
- ❌ Do not use the book's name in the title, store page or marketing.
- Every name in these docs is an original placeholder. Keep it that way, especially before any public release.

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Co-op 1–4 first; MMO deferred | Cost, team size, and time to playable |
| 2026-12-19 | Unreal Engine 5 + GAS | Built-in replication, ability framework that suits a class-heavy RPG |
| 2026-12-19 | All names original | Protects a future release |

## Open Questions

- Third-person action or isometric party view (like BG3)? Third-person is recommended for co-op feel.
- Permadeath per season, or limited revives?
- Final title.
