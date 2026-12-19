# Production Roadmap

`Status: Draft` · `Updated: 2026-12-19`

> **Purpose:** The order we build SUBLEVEL in, how we know each step is done, and how a
> small hobby team stays organized while several "swarms" work in parallel.
>
> **Guiding rule:** *Playable beats pretty.* Every milestone ends with something friends can
> actually play, starting with dice and index cards.
>
> **Related docs:** [GameVision.md](../00_Vision/GameVision.md) ·
> [CoreLoop.md](../01_Design/CoreLoop.md) · [ClassSystem.md](../01_Design/ClassSystem.md) ·
> [ProjectStructure.md](../02_Tech/ProjectStructure.md) ·
> [Multiplayer.md](../02_Tech/Multiplayer.md) ·
> [ArtAndAudioPipeline.md](../03_Pipeline/ArtAndAudioPipeline.md) ·
> [Storyboard_Opening.md](../05_Storyboard/Storyboard_Opening.md)

---

## 1. Milestone Overview

> ⏱️ **All durations are rough estimates** for a hobby team of 1–4 people working part time
> (about 5–15 hours per person per week). They are planning guesses, not promises. Re-estimate
> at the end of each milestone.

| ID | Milestone | Estimated duration (hobby team) | Playable result |
|----|-----------|----------------------------------|-----------------|
| M0 | Paper prototype | 2–4 weeks | A tabletop game with dice and cards, played with friends |
| M1 | Grey-box single-player floor | 2–4 months | One floor in UE5, start to stairwell, solo |
| M2 | Co-op prototype (2 players) | 1–3 months | The same floor, two players online |
| M3 | Class system + roll simulator | 1–3 months | Deeds logged, Floor 3 booth rolls classes, simulator proves the odds |
| M4 | Vertical slice | 4–8 months | Floors 1–3 polished, Concierge voiced, the opening storyboard playable |
| M5 | Content expansion | 6–12+ months (ongoing) | A full 12-floor season, a large class list, floor randomizer |
| M6 | Friends-and-family release | 1–2 months | Private Steam Playtest or private keys |

**Estimated total to M4 (vertical slice):** roughly 9–20 months part time.
**Estimated total to M6:** roughly 1.5–3 years part time. Scope cuts shorten this; scope creep
lengthens it far more.

```
M0 ─▶ M1 ─▶ M2 ─▶ M3 ─▶ M4 ─▶ M5 ─▶ M6
paper  grey   co-op  class  slice  content release
             (M2 and M3 can overlap once M1 is done)
```

---

## 2. Milestones in Detail

### M0 — Paper Prototype

**Goal:** Find out if the core ideas are fun *before writing any code*. Specifically: does the
deed-based class roll feel earned and surprising, and does the floor generator create stories
worth telling?

**What to build (tabletop kit):**
- **Deed tracker sheet** per player: a grid of deed categories (Combat-Fire, Stealth, Support,
  Social-Insult-Concierge, Chaos, Cowardice…). Tally marks with a cap per row (simulates diminishing returns).
- **Floor generator deck:** three card decks (*Theme*, *Objective*, *Modifier*). Draw one of
  each per floor. Seed with 15–20 cards per deck from [FloorCompendium.md](../01_Design/FloorCompendium.md).
- **Encounter cards:** each encounter lists 2–4 ways to resolve it, and which deed each logs.
- **Class roll:** a printed table where each class has a tier and the deed rows it likes.
  Roll weighted dice (d100 per card, modified by tally counts), draw 3 class cards, choose one
  or reroll once. Include 1 "Unique" card that leaves the box forever once claimed.
- **The Concierge:** one player (or the designer) acts as the host with a list of prompts
  and a "Grudge" token pile. Optional: a d20 "Concierge Mood" table that changes a house rule.
- **Collapse timer:** a real kitchen timer per floor.

**Exit criteria:**
- [ ] At least **3 play sessions** with at least 3 players, playing Floors 1–3 including a class roll.
- [ ] At least 70% of players say their class "matched how I played" *and* at least one said
      "I didn't expect that."
- [ ] Two players who made similar choices ended up with different classes at least once.
- [ ] A written list of what was fun, what was boring, and what to cut, added to the Decision Logs.
- [ ] The deed list and tier weights are updated in ClassSystem.md based on what was learned.

**Risks:** paper hides real-time combat feel; it's easy to skip this step out of excitement
(don't: it's the cheapest milestone and catches the biggest design mistakes).

### M1 — Grey-Box Single-Player Floor

**Goal:** One floor in Unreal Engine 5, playable solo from arrival to stairwell, with no art
(grey boxes and the UE mannequin).

**Scope:**
- UE5 project set up exactly as in [ProjectStructure.md](../02_Tech/ProjectStructure.md)
  (folders, naming, source control with Git LFS or Perforce, C++ module layout).
- Third-person movement and camera; GAS set up with 3–4 basic abilities (light attack,
  heavy attack, dodge, one ranged).
- One enemy type (grey-box Stagehand) with simple AI (Behavior Tree or State Tree).
- Collapse timer, one objective, two stairwells (one trap), one Safe Room with a loot box pedestal.
- Deed logging stubbed: events are fired and printed to a debug log (no class roll yet).
- Placeholder Concierge: text-to-screen lines with temp ElevenLabs VO for 10–20 lines.

**Exit criteria:**
- [ ] A new tester can play the floor start to finish in 20–40 minutes without help.
- [ ] Collapse timer kills a player who stays too long.
- [ ] At least 10 different deed tags fire correctly (verified in the debug log).
- [ ] Project passes a naming-convention check (manual review or a simple validator script).
- [ ] Packaged build (not just Play-in-Editor) runs on a second PC.

**Risks:** over-polishing movement or combat; tutorial-hell on UE5 learning; choosing
source control late (decide on day 1).

### M2 — Co-op Prototype (2 Players)

**Goal:** Prove that the M1 floor works with two players online, because retrofitting
networking late is one of the most expensive mistakes in game development.

**Scope:**
- Listen-server co-op (one player hosts) as recommended in [Multiplayer.md](../02_Tech/Multiplayer.md).
- Online sessions via Steam (Online Subsystem Steam) or Epic Online Services; invite a friend.
- Replicated movement, abilities (GAS), enemies, loot, timer and deed logging (deeds tracked per crawler, server-authoritative).
- Downed state and 30-second revive; the two-lever "Two-Hander" co-op door from the storyboard.
- Party frames UI.

**Exit criteria:**
- [ ] Two players on different home networks finish the floor together.
- [ ] No game-breaking desync over 3 full sessions (minor visual jitter is fine).
- [ ] Host leaving is handled without crashing the client (returns to menu with a message).
- [ ] Revive works both ways; deeds are logged to the right player.
- [ ] Playable at about 150 ms latency (test with network emulation in UE).

**Risks:** replication bugs; NAT/connection problems; scope creep toward 4 players or
dedicated servers too early (stay at 2 players until this milestone passes).

### M3 — Class System + Roll Simulator

**Goal:** The heart of Pillar 1 and Pillar 3 working in engine, with tools to prove the odds
are fair and unsolvable.

**Scope:**
- Deed Profile component with diminishing returns (ClassSystem §2).
- Data-driven classes: `DT_Classes`, `DT_DeedTuning`, `CT_RarityWeights`, with **20–30 seed
  classes** (from [ClassCompendium.md](../01_Design/ClassCompendium.md)) across all tiers.
- Weighted roll with world mood, jitter, pity counter, guaranteed match card, Unique claims, Concierge veto.
- **Roll Simulator** Editor Utility Widget: load a fake deed profile, roll 100,000 times, show distributions.
- Automated tests (the 3% Legendary and 1% Common rules from ClassSystem §5).
- Grey-box Selection Booth (storyboard CB01–CB15, without polish). Both reroll costs built behind a setting.

**Exit criteria:**
- [ ] Designers can add a new class with **no code changes** (DataTable row + abilities).
- [ ] The simulator runs 100,000 rolls in under a minute and exports a CSV.
- [ ] Automated balance tests pass in CI or a one-click local script.
- [ ] Two players with identical scripted play in **different world seeds** get different hands most of the time (target: hands differ in at least 60% of trials).
- [ ] Playtesters can't explain how to guarantee a Rare+ class after 3 sessions (Pillar 3 check).

**Risks:** the roll feels random rather than earned (lean on the guaranteed match card and
the deed recap); class count explodes before the system works (cap at 30 until M4).

### M4 — Vertical Slice

**Goal:** A short, polished, representative piece of the final game: **Floors 1–3**, playable
co-op, with the opening storyboard implemented and the Concierge fully voiced. This is the
build you'd show anyone to explain the game.

**Scope:**
- Opening sequence P01–P48 and the Selection Booth CB01–CB15 from [Storyboard_Opening.md](../05_Storyboard/Storyboard_Opening.md).
- Final-quality art for one environment set (Floor 1 "backstage" plus two rolled themes), 4–6 enemy types, 1 boss.
- 3–6 playable races with character creator; 4-player co-op support.
- Concierge voiced via the ElevenLabs pipeline (200–400 lines), reactive line selection, Grudge system.
- Achievements, loot boxes (Tin to Gold), Views, one Safe Room shop, the Confessional (local only).
- Settings menu, subtitles, key rebinding, save/load between floors.

**Exit criteria:**
- [ ] 4 friends play Floors 1–3 in one sitting (about 3–5 hours) and want to play Floor 4.
- [ ] No crash in 3 full playthroughs; frame rate target met on the agreed minimum-spec PC.
- [ ] All Concierge lines in the slice are voiced, subtitled and logged in the VO tracking sheet.
- [ ] Every asset passes the naming convention; every doc touched is updated (README rule).
- [ ] ElevenLabs and any other tool licenses are checked for the intended release (see Risk 8).

**Risks:** the slice becomes a forever-polish trap (time-box it); art pipeline bottlenecks;
voice line count balloons (set a line budget per floor).

### M5 — Content Expansion

**Goal:** Grow the slice into a full season: about **12 floors** (CoreLoop suggestion), a
floor randomizer, subclasses (Floor 6) and ascension classes (Floor 9+).

**Scope (prioritized):**
1. Floor randomizer pulling Theme + Objective + Modifier from the FloorCompendium with seeding.
2. Subclass roll; grow to 60–100 classes and 150+ subclasses in batches of 10–20, each batch simulator-tested.
3. Sponsors, crafting, pets/companions (Floors 4–5 unlocks).
4. Concierge escalation across the season (rule changes, vetoes, madness arc).
5. More races, enemies, bosses, and Safe Room NPCs.

**Exit criteria:**
- [ ] A full season (12 floors) can be played start to finish in co-op.
- [ ] Two seasons with different seeds feel meaningfully different (playtest survey).
- [ ] Content added in batches with simulator runs and doc updates per batch.
- [ ] A content freeze date is set before M6.

**Risks:** endless content creep; class balance drift as the list grows; burnout
(this is the longest phase; plan breaks and celebrate batch releases internally).

### M6 — Friends-and-Family Release

**Goal:** Get the game into the hands of friends and invited players outside the dev team,
safely and privately.

**Scope:**
- Distribution: **Steam Playtest** (a free, separate app under your Steam store page) or
  **private Steam keys**; itch.io restricted pages are an alternative. *Verify current Steam
  requirements and fees before committing.*
- Crash reporting, a feedback form, a Discord server or similar for testers.
- Patch process: versioned builds, a changelog, a rollback plan.
- IP review: all names, art and audio original (GameVision IP Guardrails), licenses confirmed.

**Exit criteria:**
- [ ] 10–30 external testers complete at least Floor 3.
- [ ] Top 10 bugs from testers fixed; known-issues list published to testers.
- [ ] A decision is logged: stay private, expand the playtest, or plan a public release.

**Risks:** legal/IP concerns from the inspiration source (keep all names original; avoid the
book's name in any marketing); support load; a public leak of a private build.

---

## 3. Work Streams ("Swarms")

Each swarm is a work stream that can run **in parallel** with the others. On a tiny team,
one person may lead several swarms; that's fine. The point is that every task belongs to
exactly one swarm and has an owner.

| Swarm | Owns | Main docs | Early focus (M0–M2) | Later focus (M3–M6) |
|-------|------|-----------|---------------------|---------------------|
| **Design** | Rules, systems, balance, floors, classes, races | `01_Design/*` | Paper prototype, deed list, floor decks | Class/floor batches, balance, simulator reviews |
| **Tech** | UE5 project, C++/Blueprint, GAS, networking, tools, builds | `02_Tech/*` | Project setup, grey-box floor, co-op | Roll simulator, randomizer, save system, packaging |
| **Art** | Characters, environments, animation, VFX, UI art | `03_Pipeline/ArtAndAudioPipeline.md` | Style tests, mannequin animations, storyboard thumbnails | Vertical slice art, race models, enemy sets |
| **Audio** | Music, SFX, Concierge VO (ElevenLabs), mix | `03_Pipeline/ArtAndAudioPipeline.md` | Concierge voice tests, temp VO, SFX library | Full VO recording, music, final mix |
| **Narrative / AI** | The Concierge's personality and script, NPCs, achievement text, storyboards | `01_Design/DungeonAI.md`, `05_Storyboard/*` | Opening storyboard, Concierge voice bible | Line pools per deed, season arc, reactive AI logic |

### RACI-Lite

**R** = Responsible (does the work) · **A** = Accountable (final say, one per row) ·
**C** = Consulted · **I** = Informed. "Lead" is the project lead.

| Deliverable | Design | Tech | Art | Audio | Narrative/AI | Lead |
|-------------|--------|------|-----|-------|--------------|------|
| Paper prototype (M0) | R/A | I | C | I | C | C |
| Deed tags and class data | R/A | C | I | I | C | I |
| Roll formula and simulator | C | R | I | I | I | A |
| UE5 project structure and naming | C | R/A | C | C | I | I |
| Co-op networking | I | R/A | I | I | I | C |
| Floor compendium and randomizer rules | R/A | C | C | I | C | I |
| Character, enemy and environment art | C | C | R/A | I | C | I |
| Concierge script and personality | C | I | I | C | R/A | C |
| Concierge voice (ElevenLabs) | I | C | I | R/A | C | I |
| Storyboards | C | I | C | C | R/A | I |
| Milestone sign-off | C | C | C | C | C | R/A |
| IP and license review | C | I | C | C | C | R/A |

---

## 4. Task Tracking Setup

**Recommended:** **GitHub Projects** (free, lives next to the code and docs). Alternatives:
Trello, Notion, Linear, or HacknPlan (built for game dev). Pick one and use only one.

### Board Columns

`Backlog` → `Ready` → `In Progress` → `In Review` → `Done` (plus `Blocked` as a label, not a column).

### Ticket Naming Convention

- Every ticket has an ID: **`SL-123`** (SL = SUBLEVEL, then a running number that's never reused).
  On GitHub, the issue number can serve as the number; write `SL-` in titles for clarity.
- Title format: **`SL-123 [Area] Verb + object`**
  - `SL-104 [Design] Add 10 Stealth-line classes to DT_Classes`
  - `SL-211 [Tech] Replicate Collapse Timer to clients`
  - `SL-318 [Audio] Record Concierge Floor 1 welcome lines (VO_Concierge_F01_*)`
- Branch names: `sl-123-short-description`. Commit messages start with the ticket: `SL-211: replicate timer`.
- Reference permanent IDs (`CLS_`, `FLR_`, `Deed.*`, panel `P16`) in the ticket body so search works.

### Labels (match the doc areas)

| Label group | Labels |
|-------------|--------|
| Area (matches `Docs/` folders) | `area:vision`, `area:design`, `area:tech`, `area:pipeline`, `area:production`, `area:storyboard` |
| Swarm | `swarm:design`, `swarm:tech`, `swarm:art`, `swarm:audio`, `swarm:narrative-ai` |
| Milestone | Use GitHub Milestones: `M0`…`M6` |
| Type | `type:feature`, `type:bug`, `type:content`, `type:doc`, `type:spike` (research), `type:chore` |
| Priority | `P0` (blocks milestone), `P1` (this milestone), `P2` (nice to have), `P3` (someday) |
| Status flags | `blocked`, `needs-design`, `needs-playtest`, `good-first-task` |

### Definition of Done (every ticket)

- [ ] Works in a packaged or PIE build as described.
- [ ] Follows naming conventions in ProjectStructure.md.
- [ ] Related doc updated in the same commit or PR (README rule).
- [ ] Reviewed by one other person (or self-reviewed with a checklist if solo).

### Weekly Cadence

| When | What | Time |
|------|------|------|
| Start of week | **Planning:** each swarm picks its tickets from `Ready` for the week. | 20–30 min |
| Mid-week | **Async check-in** (chat thread): done / doing / blocked. | 5 min each |
| End of week | **Playtest night:** play the latest build (or paper prototype) together. | 1–2 h |
| After playtest | **Retro + triage:** new bugs and ideas into Backlog; ideas go to *Open Questions*, not straight into Ready. | 15–20 min |
| End of milestone | **Milestone review:** check exit criteria, re-estimate, update this roadmap and Decision Log. | 1 h |

---

## 5. Top 10 Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|------|------------|--------|------------|
| 1 | **Scope creep** (hundreds of classes, MMO dreams, extra systems before the core works) | Very high | Very high | Every feature must serve a pillar. New ideas go to Open Questions, never straight into work. Cap content per milestone (30 classes until M4). Time-box milestones and cut, don't extend. |
| 2 | **Networking retrofitted too late** | Medium | Very high | Co-op is M2, immediately after the first grey-box floor. Every system after M2 is built replicated from day one. |
| 3 | **Class roll feels random, not earned** | Medium | High | Paper-test in M0. Guaranteed top-deed card, deed recap, "Influenced by" lines. Survey testers each milestone. |
| 4 | **Rare classes get solved anyway** (guides, data-mining) | Medium | Medium | World mood, jitter, combination gates, Unique-per-world, seeded rolls. Accept that some will be found; the goal is "can't be guaranteed", not "can't be known". |
| 5 | **Burnout / losing momentum** on a long hobby project | High | Very high | Small weekly goals, playtest night every week, celebrate milestones, allow breaks. Keep milestones playable so progress is visible. |
| 6 | **UE5 learning curve and performance** | High | High | Use Epic's samples and learning resources (e.g. Lyra sample project) as references. Grey-box first. Set a minimum-spec PC early and profile at every milestone. |
| 7 | **IP / legal issues** with the inspiration source | Medium | High | Follow GameVision IP Guardrails strictly. Original names, story beats and jokes only. IP review before M6. Never use the book's name in the title or marketing. |
| 8 | **Third-party tool licensing** (ElevenLabs voice rights, asset store licenses, AI-generated content rules on Steam) | Medium | High | Record which plan/license each asset was made under. Verify commercial-use rights and Steam's current AI-content disclosure rules before M6. Keep source files to regenerate if needed. |
| 9 | **Art pipeline bottleneck** (characters, animations for many races) | High | Medium | Shared base skeleton for all races, modular parts, marketplace/free animation packs where licenses allow, stylized look over realism. |
| 10 | **Content balance drift** as classes/floors grow into the hundreds | High | Medium | Roll simulator plus automated tests in M3; content added in batches, each batch tested and logged. |

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Paper prototype (M0) before any engine work | Cheapest way to test the class roll and floor generator for fun |
| 2026-12-19 | Co-op prototype directly after the first grey-box floor | Networking is expensive to retrofit |
| 2026-12-19 | Class count capped at 30 until the vertical slice | Prevents scope creep before the system is proven |
| 2026-12-19 | Friends-and-family release via Steam Playtest or private keys | Matches the "play with friends" goal without public-launch overhead |

## Open Questions

- Who is on the team, and who leads each swarm? (Until decided, the project lead owns all swarms.)
- GitHub Projects or another tracker? (Recommended: GitHub Projects, unless the team already uses something.)
- Source control: Git + LFS or Perforce? (Decide in M1 week 1; see ProjectStructure.md.)
- Steam or Epic Online Services for co-op sessions?
- Minimum-spec PC target for the vertical slice?
- How many Concierge voice lines per floor is the budget? (Suggest: 60–120 for the slice floors.)
- Should M2 and M3 run in parallel if the team has two programmers?
- When (if ever) to revisit a public release, and what would need to change first?
