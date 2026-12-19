# Class System: Deeds and the Weighted Roll

`Status: Draft` · `Updated: 2026-12-19`

> **Goal:** Every crawler's class and subclass should feel *earned by how they played*, yet
> stay **unpredictable enough that no guide can promise a specific rare result**.

---

## 1. How It Works (Player View)

1. From Floor 1 the dungeon quietly logs your **Deeds**: things like setting enemies on fire, sneaking past fights, healing allies, hoarding junk, talking your way out of trouble, or running away.
2. On Floor 3 you enter the **Selection Booth**. The Concierge reads out a sarcastic summary of how you've played.
3. You're offered **3 class cards** (sometimes 4, with high Luck or a sponsor's favor). The cards are drawn from a weighted pool shaped by your deeds, and then *rolled*.
4. You choose one, or **reroll once** at a cost (lose your Floor 3 loot box, or take a curse).
5. Subclasses work the same way on Floor 6, drawing from the subclass pool of the class you chose, plus any **cross-class** subclasses your deeds unlocked.

## 2. Deeds (Data Model)

A deed is a **tagged event**. Tags use Unreal's `GameplayTag` hierarchy so they stay organized:

```
Deed.Combat.Kill.Element.Fire
Deed.Combat.Kill.Melee.Unarmed
Deed.Combat.Kill.Ranged.Thrown
Deed.Stealth.Avoided.Encounter
Deed.Social.Persuade.Success
Deed.Social.Insult.Concierge
Deed.Support.Heal.Ally
Deed.Support.Revive.Ally
Deed.Craft.Item.Created
Deed.Explore.Secret.Found
Deed.Economy.Hoard.Junk
Deed.Morality.Spare.Enemy
Deed.Morality.Betray.Ally
Deed.Chaos.Environmental.Kill      (e.g. dropping a chandelier on something)
Deed.Cowardice.Fled.Combat
Deed.Pet.Command.Success
```

Each crawler keeps a **Deed Profile**: a running score per tag. Scores use **diminishing returns**:

```
EffectiveScore(tag) = Cap × (1 − e^(−RawCount / Softness))
```

- `Cap` and `Softness` are set per tag in a DataTable.
- **Why:** killing 10,000 rats with fire does *not* make you 1,000× more likely to be a Pyromancer than killing 10. Grinding hits a wall quickly. **Variety** of play is what opens up rare results.

## 3. The Roll (Designer View)

### 3.1 Rarity Tiers

| Tier | Base weight | Rough odds per card* | Notes |
|------|-------------|----------------------|-------|
| Common | 600 | ~60% | Always available |
| Uncommon | 250 | ~25% | |
| Rare | 100 | ~10% | Usually needs 2+ matching deed tags |
| Epic | 40 | ~4% | Needs a specific *combination* of deeds |
| Legendary | 9 | ~0.9% | Hidden prerequisites + combination |
| **Unique** | 1 | ~0.1% | **Only one crawler per world/save can ever hold it.** Once claimed, it leaves the pool. |

\* Before deed affinity is applied. Affinity changes these odds a lot for *matching* classes.

### 3.2 Weight Formula

For every class `C` the crawler is eligible for:

```
Weight(C) = BaseWeight(Tier)
          × Affinity(C, DeedProfile)        // 0.0 – ~5.0, from matching deed tags
          × WorldMood(C)                    // 0.5 – 1.5, hidden, rolled per world seed
          × SponsorFavor(C)                 // 1.0 – 1.5
          × LuckModifier(Tier)              // Luck stat nudges higher tiers only
          × Jitter                          // random 0.75 – 1.25 per roll
```

Then draw 3 cards **without replacement**, using a seed made from
`WorldSeed + CrawlerID + FloorIndex + RollCount`.

### 3.3 Anti-Min-Max Levers (Why Guides Won't Solve It)

| Lever | Effect |
|-------|--------|
| **Diminishing returns** | Grinding one action stops helping fast. |
| **Hidden World Mood** | Every world/save secretly favors and disfavors some classes. What worked for a YouTuber's world won't line up with yours. |
| **Combination gates** | Epic and above need *mixes* of deeds (e.g. Healing + Fire + Insulting the Concierge), some of them secret. |
| **Jitter** | Each roll has ±25% noise. |
| **Unique classes** | First-come, first-served per world. Nobody can guarantee you one. |
| **Deed decay (optional)** | Older deeds count less, so you can't front-load and coast. |
| **Concierge vetoes** | The AI can, rarely, *ban* a class for this season ("I'm bored of Necromancers"). Announced on stream. |

### 3.4 Fairness Guardrails (So It Doesn't Feel Bad)

- **Always at least one card that matches your top deed tag**, so you never get a hand that has nothing to do with how you played.
- **Pity counter:** each roll without a Rare+ card raises Rare+ weight by 10% for that crawler's *next* roll (subclass roll, ascension roll).
- **Transparency without solvability:** after selection, players see *which* of their deeds influenced each card ("Influenced by: Fire Kills, Spared Enemies"), but **never the numbers**.

## 4. Data Layout (Unreal)

Everything is **data-driven**. Designers add classes without touching code.

| Asset | Type | Name example |
|-------|------|--------------|
| Class definitions | `UPrimaryDataAsset` subclass `USLClassDefinition` | `DA_Class_Pyromancer` |
| Class table (bulk edit) | DataTable from `FSLClassRow` | `DT_Classes` |
| Subclass table | DataTable from `FSLSubclassRow` | `DT_Subclasses` |
| Deed tuning | DataTable from `FSLDeedTuningRow` | `DT_DeedTuning` |
| Rarity tuning | Curve table | `CT_RarityWeights` |

Example `DT_Classes` row (exported as JSON):

```json
{
  "Name": "CLS_Pyromancer",
  "DisplayName": "Pyromancer",
  "Tier": "Uncommon",
  "AffinityTags": [
    { "Tag": "Deed.Combat.Kill.Element.Fire", "Weight": 3.0 },
    { "Tag": "Deed.Chaos.Environmental.Kill", "Weight": 1.0 }
  ],
  "RequiredTags": [],
  "ExcludedRaces": [],
  "SubclassPool": ["SUB_Pyro_Ashwalker", "SUB_Pyro_Kilnheart", "SUB_Pyro_Arsonist"],
  "StartingAbilities": ["GA_Pyro_Firebolt", "GA_Pyro_HeatShimmer"]
}
```

## 5. Testing the Roll

Build a **Roll Simulator** editor tool early (an Editor Utility Widget):

- Load a fake deed profile, roll 100,000 times, and show the distribution per class and tier.
- Fail an automated test if any Legendary goes above 3% for *any* realistic profile, or if any Common goes below 1% for its matching profile.
- This keeps balance honest as the class list grows into the hundreds.

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Diminishing-returns deeds + hidden world mood + jitter | Pushes back on deterministic min-maxing |
| 2026-12-19 | Unique tier, one per world | Makes rare results feel legendary among friends |
| 2026-12-19 | One shared `USLRollSubsystem` (in the SublevelGame module) runs class, subclass **and race** rolls; it also owns the per-world registry of claimed Uniques. `USLClassRollSubsystem` in the SLClasses plugin is a thin wrapper around it. | Same formula everywhere; keeps Game Feature plugins from depending on each other (ProjectStructure rule) |

## Open Questions

- Core stat list: Races.md proposes STR/AGI/CON/INT/CHA/LCK. Lock it in a future `Stats.md`.
- Should the reroll cost be a loot box or a curse? Playtest both.
- Should players be able to *see* their deed profile at all before Floor 3? (Suggest: vague bars only, no numbers.)
