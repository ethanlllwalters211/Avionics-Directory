# SUBLEVEL — Design Bible (Pre-Production)

> **Working title:** SUBLEVEL (placeholder, rename any time)
> **Genre:** Co-op LitRPG dungeon crawler hosted by an unhinged AI
> **Engine:** Unreal Engine 5
> **Status:** Pre-production / storyboarding
> **Doc owner:** Project lead

This folder is the **single source of truth** for game design before (and during) production.
Code, assets and data must match what is written here; when they diverge, update the doc in the same commit.

---

## Document Index

| # | Area | Document | Purpose |
|---|------|----------|---------|
| 00 | Vision | [GameVision.md](00_Vision/GameVision.md) | Pitch, design pillars, scope, IP guardrails |
| 01 | Design | [CoreLoop.md](01_Design/CoreLoop.md) | Moment-to-moment, floor-to-floor, and run-to-run loops |
| 01 | Design | [ClassSystem.md](01_Design/ClassSystem.md) | Deed tracking + weighted class/subclass roll (anti-min-max) |
| 01 | Design | [ClassCompendium.md](01_Design/ClassCompendium.md) | Seed list of classes and subclasses |
| 01 | Design | [Races.md](01_Design/Races.md) | Playable races and how race is chosen |
| 01 | Design | [FloorCompendium.md](01_Design/FloorCompendium.md) | Floor themes, objectives, modifiers, randomizer rules |
| 01 | Design | [DungeonAI.md](01_Design/DungeonAI.md) | "The Concierge": the AI that runs the dungeon |
| 02 | Tech | [ProjectStructure.md](02_Tech/ProjectStructure.md) | UE5 folders, naming conventions, modules, source control |
| 02 | Tech | [Multiplayer.md](02_Tech/Multiplayer.md) | Co-op (BG3-style) vs MMO: analysis and recommendation |
| 03 | Pipeline | [ArtAndAudioPipeline.md](03_Pipeline/ArtAndAudioPipeline.md) | Blender, animation, ElevenLabs |
| 04 | Production | [Roadmap.md](04_Production/Roadmap.md) | Milestones from paper prototype to friends-and-family release |
| 05 | Storyboard | [Storyboard_Opening.md](05_Storyboard/Storyboard_Opening.md) | Opening sequence, panel by panel |

---

## Documentation Conventions

1. **One topic per file.** If a doc passes about 600 lines, split it.
2. **File names** use `PascalCase.md`. Folders are numbered (`00_`, `01_`…) so they sort in reading order.
3. **Every doc starts with a status block:** `Status: Draft | Review | Locked`, plus the last-updated date.
4. **Decisions go in a Decision Log** at the bottom of the relevant doc: date, decision, why.
5. **IDs are permanent.** Once a class, race, floor or deed has an ID (e.g. `CLS_Pyromancer`), never reuse or rename the ID. Rename the *display name* instead.
6. **Open Questions** sections are where unresolved ideas live. Nothing in Open Questions gets built.

---

## Doc Maintenance Backlog

- [ ] Split `01_Design/FloorCompendium.md` (~690 lines) into FloorThemes / FloorObjectives / FloorModifiers / FloorBosses; keep randomizer rules in the original file.
- [ ] Split `02_Tech/ProjectStructure.md` (~800 lines), e.g. move Source Control + CI into `02_Tech/SourceControlAndCI.md`.
- [ ] Merge new Deed tags from ClassCompendium §7 and the storyboard's proposed IDs into a single `01_Design/DeedTags.md` registry.
- [ ] Create `01_Design/Stats.md` (core stat list proposed in Races.md).
- [ ] Decide where the race pick happens (see Open Questions in Races.md).
