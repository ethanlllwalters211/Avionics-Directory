# Races

`Status: Draft` · `Updated: 2026-12-19`

> **Goal:** Race is the first thing the dungeon *gives* you, and you don't fully get to pick it.
> It shapes your silhouette, your starting stats and the kinds of Deeds you tend to rack up.
> It nudges your class roll on Floor 3 but never decides it.

Related: [ClassSystem.md](ClassSystem.md) (Deeds, rarity tiers, weighted roll) ·
[CoreLoop.md](CoreLoop.md) (floor bands) · [DungeonAI.md](DungeonAI.md) (the Concierge hosts the Casting Call).

---

## 1. How Race Is Chosen: "The Casting Call"

### 1.1 Player View

1. Everyone starts Floor 1 as a plain **Human**, still in what they were wearing when the world ended.
2. The first **Safe Room** on Floor 1 holds the **Casting Call** booth. The Concierge says the audience
   "can't tell any of you apart," so the dungeon offers each crawler **4 random race cards**, plus a
   5th card that is always **Human (Stay As You Are)**.
3. You pick one, or **re-roll once**: all 4 random cards are thrown away and 4 new ones drawn. Human is still there.
4. A crawler who walks out without choosing can come back to the Casting Call booth in the **first Safe Room of Floor 2**,
   but the offer is re-rolled and they lose the re-roll. After Floor 2, race is **locked** for the season.
5. Changing race later is only possible with a very rare consumable (**"Recast Contract"**, Legendary loot), which rolls a brand-new offer. You can't choose a specific race.

### 1.2 The Roll (Designer View)

This uses the same machinery as the class roll ([ClassSystem.md §3](ClassSystem.md)), on purpose, so there is only one roll system to build and test.

| Tier | Base weight | Rough odds per card* | Notes |
|------|-------------|----------------------|-------|
| Common | 500 | ~51% | Bread and butter |
| Uncommon | 300 | ~31% | |
| Rare | 120 | ~12% | |
| Epic | 45 | ~4.6% | |
| Legendary | 8 | ~0.8% | Has a hidden prerequisite (see race entry) |
| **Unique** | 1 | ~0.1% | **One crawler per world.** Leaves the pool once claimed. |

\* Before modifiers. Human is never part of the weighted draw; it is always the extra card.

```
Weight(R) = BaseWeight(Tier)
          × Floor1Nudge(R, DeedProfile)   // 1.0 – 1.5, a light nudge from tutorial-floor deeds
          × WorldMood(R)                  // 0.5 – 1.5, hidden, per world seed (shared with class WorldMood)
          × LuckModifier(Tier)            // Luck nudges Rare+ only
          × Jitter                        // 0.75 – 1.25
```

- **Seed:** `WorldSeed + CrawlerID + "Race" + RerollCount`. The server rolls it; clients only see the cards.
- **Draw without replacement:** you can't get the same race twice in one hand.
- **Party duplicates are allowed** (two Brickling friends is funny), except for Unique.
- **Floor1Nudge is deliberately weak (max ×1.5).** Floor 1 is a tutorial, and we don't want "do X on Floor 1 to farm race Y" guides.
- **Fairness guardrail:** each hand has at least one Common or Uncommon card, so nobody gets a hand made only of weird picks.

### 1.3 Why This Fits the Anti-Min-Max Pillar

- No race is guaranteed, so "Best race for Pyromancer" guides can only say "if you're lucky enough to see it."
- Race affinity **adds to** deed tags but obeys the same diminishing-returns cap. A race gives you a head start, not a shortcut.
- Hidden World Mood also biases races, so one YouTuber's lucky offer doesn't repeat in your world.

### 1.4 Race and Class Interaction

- Each race has **Deed Affinity**: a multiplier (usually ×1.15–×1.35) on how much raw count certain deed tags earn. It feeds into the same `EffectiveScore` formula.
- Some classes list races in `ExcludedRaces` (see `DT_Classes`), and a few rare classes may be **race-locked** (e.g. a Sporeling-only subclass). Keep race locks rare: under 5% of the class pool.
- Racial abilities stay with you after the class roll. Racial actives use their own cooldown slot (`InputTag.Ability.Racial`).

---

## 2. Stat Leanings Key

Proposed core stats (to be confirmed in a future `Stats.md`): **STR** Strength · **AGI** Agility ·
**CON** Constitution · **INT** Intellect · **CHA** Charisma (also boosts Views) · **LCK** Luck.

`▲▲` strong lean · `▲` lean · `▼` weak. Unlisted stats are baseline. Every race totals the same stat budget; the leanings only shuffle it around.

---

## 3. Race Compendium

Format for each entry: **Rarity** · **Look/Silhouette** (artist notes) · **Stats** · **Passive** · **Active** ·
**Quirk/Downside** · **Deed Affinity** (tags it generates more of).

> Silhouette rule for artists: in co-op, a player should be able to tell **which friend is which from 30 m
> away, in shadow**. Each race needs one unmistakable shape: a big head, a tail, a glow, a weird gait.

### Baseline

#### RACE_Human: Human
- **Rarity:** Always offered (not rolled)
- **Look:** Whatever you were wearing at the end of the world. Customization comes from cosmetics and scars.
- **Stats:** Flat across the board.
- **Passive: Jack of All Deeds:** deed `Softness` is +20% for every tag, so deeds hit their cap more slowly. Humans reward varied play the most.
- **Active: Second Wind:** once per floor, recover 40% HP and clear one debuff.
- **Quirk:** No standout strength, and the Concierge sometimes calls you "the control group."
- **Deed Affinity:** None. Instead, Humans get **+1 class card on Floor 3** 25% of the time.

### Common

#### RACE_Brickling: Brickling
- **Rarity:** Common
- **Look:** Knee-high living masonry: a stack of mismatched bricks with mortar "eyebrows." Waddles. Leaves dust.
- **Stats:** CON ▲▲, STR ▲, AGI ▼
- **Passive: Load-Bearing:** cannot be knocked back by anything smaller than a large enemy.
- **Active: Wall Up:** become an immovable block of cover for 6 s. Allies can shoot over you.
- **Quirk:** Sinks in water and walks along the bottom. Can't swim, can't drown.
- **Deed Affinity:** `Deed.Support.*` (body-blocking counts as protecting), `Deed.Combat.Kill.Melee.Unarmed`

#### RACE_Murkfolk: Murkfolk
- **Rarity:** Common
- **Look:** Squat amphibians with wide mouths, throat sacs and sticky toe pads. Shiny, damp skin.
- **Stats:** CON ▲, AGI ▲, CHA ▼
- **Passive: Bog Lungs:** breathe underwater, and poison clouds deal 50% less damage.
- **Active: Tongue Snag:** pull a small item, lever or small enemy to you from 10 m away.
- **Quirk:** Dries out: lose 1% max HP per minute in Arid floor themes until you get wet.
- **Deed Affinity:** `Deed.Explore.Secret.Found`, `Deed.Economy.Hoard.Junk`

#### RACE_Thornback: Thornback
- **Rarity:** Common
- **Look:** Hunched beastfolk with a mantle of quills that bristles when angry. Small eyes, big nose.
- **Stats:** CON ▲, STR ▲, INT ▼
- **Passive: Prickly:** melee attackers take small retaliation damage.
- **Active: Quill Burst:** a ring of quills deals damage and Bleed. You're bald for 20 s afterward (cosmetic, and funny).
- **Quirk:** Can't use most cloaks or backpacks; needs special "quill-safe" gear.
- **Deed Affinity:** `Deed.Combat.Kill.Melee.*`, `Deed.Social.Insult.Concierge`

#### RACE_Lanternkin: Lanternkin
- **Rarity:** Common
- **Look:** Slender moth-people with dusty, fur-edged wings (they can't really fly) and feathery antennae. Big dark eyes.
- **Stats:** AGI ▲, INT ▲, STR ▼
- **Passive: Dustwing Glide:** fall slowly, and take no fall damage.
- **Active: Scale Puff:** a cloud of wing dust that blinds enemies in a cone.
- **Quirk:** **Drawn to light.** Bright light sources tug gently on your camera and movement. Fire floors are a bit of a problem.
- **Deed Affinity:** `Deed.Stealth.Avoided.Encounter`, `Deed.Explore.Secret.Found`

#### RACE_Hulkrin: Hulkrin
- **Rarity:** Common
- **Look:** Huge, slab-shouldered brutes with tiny heads, small tusks and knuckle-walking arms. They fill a doorway.
- **Stats:** STR ▲▲, CON ▲, INT ▼, AGI ▼
- **Passive: Big Swing:** heavy attacks cleave through one extra target.
- **Active: Doorbuster:** charge forward and break weak walls and doors (opens shortcuts).
- **Quirk:** Too big for vents and crawlspaces, and gets stuck in small Safe Room chairs (a cosmetic gag).
- **Deed Affinity:** `Deed.Combat.Kill.Melee.*`, `Deed.Chaos.Environmental.Kill`

#### RACE_Sporeling: Sporeling
- **Rarity:** Common
- **Look:** Walking mushrooms. Cap shapes vary per player (bell, shelf, puffball). Glowing gills, root-feet.
- **Stats:** CON ▲, INT ▲, AGI ▼
- **Passive: Mycelial Mend:** standing still for 3 s regenerates HP, and it spreads to adjacent allies.
- **Active: Spore Cloud:** a cloud that makes enemies drowsy (slow), or confused at higher levels.
- **Quirk:** Fire damage taken +25%. And you smell. Sponsors with refined tastes like you less.
- **Deed Affinity:** `Deed.Support.Heal.Ally`, `Deed.Craft.Item.Created`

#### RACE_Snatchling: Snatchling
- **Rarity:** Common
- **Look:** Wiry little scavengers with huge ears, long fingers and a bandolier of stolen stuff. They look like they bite.
- **Stats:** AGI ▲▲, LCK ▲, STR ▼, CON ▼
- **Passive: Sticky Fingers:** a small chance to loot an extra item from any container or kill.
- **Active: Pocket It:** steal a held item or buff from an enemy (some bosses are immune).
- **Quirk:** Shopkeepers in Safe Rooms charge you 10% more. They know.
- **Deed Affinity:** `Deed.Economy.Hoard.Junk`, `Deed.Cowardice.Fled.Combat`

#### RACE_Quarrykin: Quarrykin
- **Rarity:** Common
- **Look:** Stocky, broad people with skin like veined granite, beards or crests of crystal shards, and heavy brows.
- **Stats:** CON ▲, STR ▲, AGI ▼
- **Passive: Ore Sense:** ore nodes, hidden doors and loose floor tiles show up within 8 m.
- **Active: Rock Shell:** -50% damage for 5 s, but you can't move.
- **Quirk:** Gains no benefit from potions that are "drinkable." You need "chewable" versions.
- **Deed Affinity:** `Deed.Craft.Item.Created`, `Deed.Explore.Secret.Found`

### Uncommon

#### RACE_Clatterbone: Clatterbone
- **Rarity:** Uncommon
- **Look:** A skeleton held together by stubbornness and bits of tape. Jaw falls off when surprised. Loud.
- **Stats:** AGI ▲, INT ▲, CON ▼
- **Passive: Already Dead-ish:** immune to Bleed and Poison, and healing is 30% less effective on you.
- **Active: Pull Yourself Together:** collapse into a pile of bones (enemies stop targeting you), then reassemble 4 s later.
- **Quirk:** You rattle. Stealth noise is +50%.
- **Deed Affinity:** `Deed.Cowardice.Fled.Combat`, `Deed.Morality.Spare.Enemy`

#### RACE_Voltari: Voltari
- **Rarity:** Uncommon
- **Look:** Tall and lean, with glowing circuit-like veins under translucent blue-grey skin. Hair stands up from static.
- **Stats:** AGI ▲, INT ▲▲, CON ▼
- **Passive: Live Wire:** electronic doors and terminals can be operated by touch, no keycard needed.
- **Active: Arc Jump:** dash 8 m through enemies, shocking each one.
- **Quirk:** Water conducts. Standing in water stuns you briefly every 10 s.
- **Deed Affinity:** `Deed.Chaos.Environmental.Kill`, `Deed.Explore.Secret.Found`

#### RACE_Chromeshell: Chromeshell
- **Rarity:** Uncommon
- **Look:** A refurbished human. Half the body has been replaced with mismatched brand-name prosthetics covered in sponsor decals.
- **Stats:** STR ▲, INT ▲, CHA ▼
- **Passive: Modular:** one extra gear slot ("Implant").
- **Active: Overclock:** +30% attack speed for 8 s, then 4 s of "rebooting" (slowed).
- **Quirk:** EMP and electric traps deal double damage, and you need an update in every Safe Room ("Do not turn off your crawler").
- **Deed Affinity:** `Deed.Craft.Item.Created`, `Deed.Combat.Kill.Ranged.*`

#### RACE_Tallowman: Tallowman
- **Rarity:** Uncommon
- **Look:** People made of candle wax, with a lit wick on the head that flickers with mood. They drip.
- **Stats:** CHA ▲, INT ▲, CON ▼
- **Passive: Personal Light:** you're a walking light source, and dark-area penalties don't apply to you or nearby allies.
- **Active: Flare Up:** your wick erupts and sets nearby enemies on fire. Costs a little HP (you melt).
- **Quirk:** Melts in heat (Fire floors drain HP slowly) and goes out in rain (no light, -CHA).
- **Deed Affinity:** `Deed.Combat.Kill.Element.Fire`, `Deed.Support.*`

#### RACE_Shellback: Shellback
- **Rarity:** Uncommon
- **Look:** Sideways-walking crab people with one oversized claw (left or right, rolled per crawler) and eyes on stalks.
- **Stats:** CON ▲▲, STR ▲, AGI ▼ (forward only; strafing is fast)
- **Passive: Hardshell:** frontal damage reduced by 20%.
- **Active: Big Claw Grip:** grab and hold one enemy for 3 s; allies deal bonus damage to it.
- **Quirk:** Molts once per floor: 30 s of soft shell (+30% damage taken), then +5% armor for the rest of the floor.
- **Deed Affinity:** `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Support.Revive.Ally`

#### RACE_Rookborn: Rookborn
- **Rarity:** Uncommon
- **Look:** Crow-headed people with ragged feather cloaks for arms and shiny trinkets braided in. Head-tilts constantly.
- **Stats:** INT ▲, LCK ▲, CON ▼
- **Passive: Mimic Call:** can play back any voice line or sound you've heard to lure enemies.
- **Active: Murder Signal:** summon 3 crows that peck one target and reveal hidden enemies.
- **Quirk:** Compulsively picks up shiny things. Gold and gems auto-loot even when your bag is full (dropping something random).
- **Deed Affinity:** `Deed.Economy.Hoard.Junk`, `Deed.Social.Persuade.Success`

#### RACE_Gelloid: Gelloid
- **Rarity:** Uncommon
- **Look:** Translucent, wobbly jelly people. You can see whatever they last ate floating inside. Color is picked by the player.
- **Stats:** CON ▲, AGI ▲, STR ▼
- **Passive: Squeeze:** fit through grates and pipes no one else can use.
- **Active: Engulf:** absorb a small enemy or item for 5 s (enemies take damage, items get identified).
- **Quirk:** Can't wear rigid armor (chest pieces become "floating inside you" cosmetic).
- **Deed Affinity:** `Deed.Stealth.Avoided.Encounter`, `Deed.Explore.Secret.Found`

#### RACE_Brushtail: Brushtail
- **Rarity:** Uncommon
- **Look:** Lean fox-like beastfolk with a huge bushy tail (a key silhouette element) and big, expressive ears.
- **Stats:** AGI ▲▲, CHA ▲, CON ▼
- **Passive: Silver Tongue:** persuasion checks get a bonus, and NPC prices drop 5%.
- **Active: Decoy Tail:** leave an illusory copy of yourself that draws aggro for 4 s.
- **Quirk:** Tail gets caught in doors and traps (+chance to trigger pressure plates).
- **Deed Affinity:** `Deed.Social.Persuade.Success`, `Deed.Stealth.Avoided.Encounter`

#### RACE_Barkhide: Barkhide
- **Rarity:** Uncommon
- **Look:** Slow, tall tree-people with mossy shoulders and twig fingers, sometimes a bird's nest on the head (with a judgmental bird).
- **Stats:** CON ▲▲, INT ▲, AGI ▼▼
- **Passive: Rooted:** when stationary, you can't be moved and you regenerate slowly.
- **Active: Bramble Patch:** create an area of thorns that slows enemies and grows over 6 s.
- **Quirk:** Fire weakness (+30%), and the nest bird scolds you out loud when you do something stupid.
- **Deed Affinity:** `Deed.Support.Heal.Ally`, `Deed.Morality.Spare.Enemy`

### Rare

#### RACE_Driftling: Driftling
- **Rarity:** Rare
- **Look:** A semi-transparent, ghost-like person with a faint trailing "smear" behind every movement. Feet don't touch the floor.
- **Stats:** AGI ▲, INT ▲, CON ▼▼
- **Passive: Thin Veil:** 20% chance to take no damage from a physical hit.
- **Active: Phase:** walk through one wall or door (up to 2 m thick) per 60 s.
- **Quirk:** Can't pick up heavy items, and you fail to open physical chests 10% of the time ("your hand went through").
- **Deed Affinity:** `Deed.Stealth.Avoided.Encounter`, `Deed.Explore.Secret.Found`

#### RACE_Chitterkin: Chitterkin
- **Rarity:** Rare
- **Look:** Four-armed insectoids with glossy carapaces, compound eyes and clicking mandibles. Many small, quick motions.
- **Stats:** AGI ▲, STR ▲, CHA ▼
- **Passive: Extra Arms:** can hold a shield or torch in your extra hands without giving up a two-handed weapon.
- **Active: Hive Call:** summon a small swarm that harasses one enemy for 8 s.
- **Quirk:** NPCs flinch. Persuasion is harder, and some shopkeepers refuse to serve you on the first visit.
- **Deed Affinity:** `Deed.Pet.Command.Success`, `Deed.Combat.Kill.Melee.*`

#### RACE_Lidkin: Lidkin
- **Rarity:** Rare
- **Look:** Animate furniture: a treasure-chest body with stubby legs, a tongue and teeth in the lid. Variants include wardrobe, mailbox and fridge.
- **Stats:** CON ▲▲, LCK ▲, AGI ▼
- **Passive: Hollow Body:** +6 inventory slots, inside you.
- **Active: Play Dead:** become an ordinary chest. Enemies ignore you; greedy enemies walk up and you bite them.
- **Quirk:** Other crawlers can open you and take stuff. Friends will do this.
- **Deed Affinity:** `Deed.Economy.Hoard.Junk`, `Deed.Chaos.Environmental.Kill`

#### RACE_Starstray: Starstray
- **Rarity:** Rare
- **Look:** A lost little grey alien in a too-big jumpsuit. Huge black eyes, a bulbous head and a small hovering scanner drone.
- **Stats:** INT ▲▲, LCK ▲, STR ▼▼
- **Passive: Scanner Drone:** your drone reveals enemy HP, weaknesses and trap locations to your whole party.
- **Active: Tractor Beam:** lift an enemy or object and drop it from height.
- **Quirk:** The alien audience treats you as "one of theirs." Views gain is +15%, but some sponsors find you off-brand.
- **Deed Affinity:** `Deed.Chaos.Environmental.Kill`, `Deed.Explore.Secret.Found`

#### RACE_Posable: Posable
- **Rarity:** Rare
- **Look:** A shop mannequin come to life: smooth, faceless and jointed, with a sale tag still dangling. Moves in creepy, jerky frames when unobserved.
- **Stats:** AGI ▲, CHA ▲, CON ▼
- **Passive: Mannequin Challenge:** freezing completely makes you invisible to most enemies.
- **Active: Strike a Pose:** a stylish pose that grants a burst of Views and taunts nearby enemies.
- **Quirk:** Limbs pop off on heavy hits (a temporary debuff until you pick them back up).
- **Deed Affinity:** `Deed.Stealth.Avoided.Encounter`, `Deed.Social.Insult.Concierge`

#### RACE_Hellhire: Hellhire
- **Rarity:** Rare
- **Look:** A minor demon from an infernal temp agency. Small horns, a forked tail, office lanyard and clipboard. Smells of sulfur and coffee.
- **Stats:** STR ▲, CHA ▲, CON ▼
- **Passive: Contractual Fine Print:** after a successful persuasion, the target owes you a favor (a buff or one free item).
- **Active: Hellfire Memo:** throw a burning sheet of paper that applies Burn and "Paperwork" (a slow).
- **Quirk:** Holy or blessed items burn you, and Celestial-tier loot boxes need two keys for you.
- **Deed Affinity:** `Deed.Social.Persuade.Success`, `Deed.Combat.Kill.Element.Fire`, `Deed.Morality.Betray.Ally`

#### RACE_Tidewalker: Tidewalker
- **Rarity:** Rare
- **Look:** A finned, scaled ocean dweller in a clunky brass water-tank helmet with a little pump. Gills flare.
- **Stats:** AGI ▲, INT ▲, CON ▼ (on land)
- **Passive: Hydro Rig:** the helmet tank holds water you can spray to put out fires and push enemies.
- **Active: Riptide:** create a water current that drags enemies in a line.
- **Quirk:** The tank must be refilled at water sources. Empty tank = suffocation debuff.
- **Deed Affinity:** `Deed.Support.*`, `Deed.Chaos.Environmental.Kill`

#### RACE_Balloonian: Balloonian
- **Rarity:** Rare (comedy tier)
- **Look:** An inflatable person, like a novelty pool toy with a painted face, squeaky footsteps and a visible valve.
- **Stats:** AGI ▲, CHA ▲▲, CON ▼▼
- **Passive: Buoyant:** float on water and over short gaps, and take no fall damage.
- **Active: Deflate:** release air to rocket forward erratically, knocking enemies down. You end small and weak for 5 s.
- **Quirk:** Sharp things pop you (an instant down, not death). The audience *loves* it: +Views on every pop.
- **Deed Affinity:** `Deed.Chaos.Environmental.Kill`, `Deed.Cowardice.Fled.Combat`

### Epic

#### RACE_Duskborn: Duskborn
- **Rarity:** Epic
- **Look:** Elegant, pale, sharp-featured nocturnals with silvery eyes that reflect light like a cat's, high collars and very old manners.
- **Stats:** AGI ▲, CHA ▲▲, CON ▼
- **Passive: Sanguine Draw:** 5% of melee damage dealt heals you.
- **Active: Shroud Step:** dissolve into mist and reappear 10 m away, untargetable briefly.
- **Quirk:** Bright light floors (Sunlit themes) give -20% to all stats. Mirrors in floors don't show you, which confuses some puzzles.
- **Deed Affinity:** `Deed.Combat.Kill.Melee.*`, `Deed.Social.Persuade.Success`

#### RACE_Moonsplit: Moonsplit
- **Rarity:** Epic
- **Look:** Two forms: a scruffy, normal-looking person, and a hulking beast form. The change is gradual and visible (claws, then ears, then the rest).
- **Stats:** Person: CHA ▲, LCK ▲ · Beast: STR ▲▲, AGI ▲, INT ▼▼
- **Passive: Rising Tide:** a hidden "Feral" meter fills from taking damage. At full, you transform for 30 s.
- **Active: Let It Out:** force the transformation early at half the duration.
- **Quirk:** In beast form you can't use items, talk to NPCs or open loot boxes.
- **Deed Affinity:** `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Chaos.*`

#### RACE_Tickwright: Tickwright
- **Rarity:** Epic
- **Look:** A clockwork automaton with a brass body, a visible gear train in the chest and a big winding key in the back.
- **Stats:** INT ▲▲, CON ▲, CHA ▼
- **Passive: Precise Timing:** perfect-timed dodges and blocks slow time for 1 s.
- **Active: Rewind:** return to where you were 4 s ago, with that HP.
- **Quirk:** Needs winding: an ally has to interact with your key once per floor, or you slow down progressively.
- **Deed Affinity:** `Deed.Craft.Item.Created`, `Deed.Support.Revive.Ally`

#### RACE_Committee: The Committee
- **Rarity:** Epic (comedy tier)
- **Look:** Five rats in a long trench coat and a hat, pretending to be one person. Occasionally a tail pokes out. They argue in squeaks.
- **Stats:** AGI ▲, INT ▲, LCK ▲, CON ▼
- **Passive: Majority Vote:** when downed, you split into 5 rats that can each crawl to safety. Any rat reaching an ally revives you.
- **Active: Disperse:** split into rats to scout through tiny holes for 10 s.
- **Quirk:** Each ability use has a 5% chance the rats "disagree" and it fizzles with a squeaky argument.
- **Deed Affinity:** `Deed.Pet.Command.Success`, `Deed.Stealth.Avoided.Encounter`, `Deed.Economy.Hoard.Junk`

#### RACE_Choirling: Choirling
- **Rarity:** Epic
- **Look:** A demoted celestial intern with a slightly crooked, flickering halo, small grubby wings and a robe with a name tag.
- **Stats:** CHA ▲, INT ▲, STR ▼
- **Passive: Off-Key Hymn:** allies near you regenerate slowly, and undead near you take minor damage.
- **Active: Hallelujah (Probably):** a party-wide heal that has a 10% chance to be *loud* and pull aggro from the entire room.
- **Quirk:** Can't knowingly betray allies; betrayal deeds fail and the Concierge mocks you.
- **Deed Affinity:** `Deed.Support.Heal.Ally`, `Deed.Support.Revive.Ally`, `Deed.Morality.Spare.Enemy`

### Legendary

Legendary races have a **hidden prerequisite** checked before they enter the pool (shown here for designers only; never shown to players).

#### RACE_Umbral: Umbral
- **Rarity:** Legendary
- **Prerequisite (hidden):** Spent most of Floor 1 in darkness or unseen (`Deed.Stealth.*` ≥ threshold).
- **Look:** A living shadow. A flat black silhouette with two white pinpoint eyes and edges that smear like smoke. It casts light instead of shadow.
- **Stats:** AGI ▲▲, INT ▲, CON ▼▼
- **Passive: One With Dark:** invisible in darkness unless attacking.
- **Active: Shadow Hop:** teleport into any shadow within 20 m.
- **Quirk:** In bright light you take damage over time and become fully visible.
- **Deed Affinity:** `Deed.Stealth.*` (very strong), `Deed.Combat.Kill.Melee.*`

#### RACE_Cindermote: Cindermote
- **Rarity:** Legendary
- **Prerequisite (hidden):** Died and was revived on Floor 1, or survived a fire hazard at under 10% HP.
- **Look:** A walking ember core in a cage of cracked obsidian. Heat shimmer around it, glowing seams, sparks from footsteps.
- **Stats:** INT ▲▲, STR ▲, CON ▼
- **Passive: Living Ember:** immune to Burn, and fire damage heals you.
- **Active: Flashover:** detonate your heat, dealing big fire damage around you. You dim (weaker) for 10 s.
- **Quirk:** Water and ice deal double damage. You set wooden floors and furniture on fire just by standing there.
- **Deed Affinity:** `Deed.Combat.Kill.Element.Fire` (very strong), `Deed.Chaos.Environmental.Kill`

#### RACE_Hollowborn: Hollowborn
- **Rarity:** Legendary
- **Prerequisite (hidden):** Insulted the Concierge at least 3 times on Floor 1 *and* found a secret.
- **Look:** A figure with a perfect hole through its chest that shows a starfield. Eyes are the same starfield. Clothes float slightly.
- **Stats:** INT ▲▲, LCK ▲▲, STR ▼, CON ▼
- **Passive: Void Pocket:** once per floor, store an incoming projectile or spell and fire it back later.
- **Active: Event Horizon:** a small black hole that pulls enemies in for 3 s.
- **Quirk:** The Concierge **can't read you properly**. Your class roll gets an extra +25% Jitter (wilder results, both ways).
- **Deed Affinity:** `Deed.Explore.Secret.Found`, `Deed.Social.Insult.Concierge`

### Unique (one per world)

#### RACE_Glitchborn: Glitchborn
- **Rarity:** Unique, and leaves the pool forever once claimed in this world.
- **Prerequisite (hidden):** None beyond the 0.1% roll, plus World Mood.
- **Look:** A crawler whose model is visibly *corrupted*: a flickering, low-poly patch, a missing-texture checkerboard on one arm, out-of-sync idle animations.
- **Stats:** All stats re-roll randomly (within budget) at the start of every floor.
- **Passive: Out of Bounds:** once per floor, clip through any wall or floor for 3 s.
- **Active: Desync:** rewind one enemy's last 3 s of actions (including its HP), or your own. Long cooldown.
- **Quirk:** **The Concierge hates you personally.** You're targeted by rule changes more often, but your achievements are worth double Views.
- **Deed Affinity:** `Deed.Chaos.*`, `Deed.Social.Insult.Concierge`. Unlocks hidden "Error" subclasses.

**Count:** 1 baseline + 8 Common + 8 Uncommon + 8 Rare + 5 Epic + 3 Legendary + 1 Unique = **34 races**.

---

## 4. Data Layout (Unreal)

| Asset | Type | Name example |
|-------|------|--------------|
| Race table (bulk edit) | DataTable from `FSLRaceRow` | `DT_Races` |
| Race definition (per race, for meshes and anims) | `UPrimaryDataAsset` subclass `USLRaceDefinition` | `DA_Race_Brickling` |
| Racial abilities | Gameplay Ability Blueprints | `GA_Race_Brickling_WallUp` |
| Racial passives | Gameplay Effects | `GE_Race_Brickling_LoadBearing` |
| Rarity weights | Curve table (shared with classes) | `CT_RarityWeights` |
| Character meshes | Skeletal Mesh | `SK_Race_Brickling` |

Example `DT_Races` row (exported as JSON):

```json
{
  "Name": "RACE_Lanternkin",
  "DisplayName": "Lanternkin",
  "Tier": "Common",
  "RaceDefinition": "/Game/Characters/Races/Lanternkin/DA_Race_Lanternkin.DA_Race_Lanternkin",
  "StatBias": { "STR": -1, "AGI": 1, "CON": 0, "INT": 1, "CHA": 0, "LCK": 0 },
  "PassiveEffect": "GE_Race_Lanternkin_DustwingGlide",
  "ActiveAbility": "GA_Race_Lanternkin_ScalePuff",
  "QuirkEffects": ["GE_Race_Lanternkin_DrawnToLight"],
  "DeedAffinity": [
    { "Tag": "Deed.Stealth.Avoided.Encounter", "Multiplier": 1.25 },
    { "Tag": "Deed.Explore.Secret.Found", "Multiplier": 1.15 }
  ],
  "Floor1NudgeTags": ["Deed.Stealth.Avoided.Encounter"],
  "HiddenPrerequisiteTags": [],
  "bIsUniquePerWorld": false,
  "SkeletonFamily": "Biped_Slender",
  "ConciergeIntroLineIDs": ["VO_Concierge_Race_Lanternkin_01", "VO_Concierge_Race_Lanternkin_02"]
}
```

**Engineering notes**

- `SkeletonFamily` limits animation cost: races share a handful of skeletons (`Biped_Standard`, `Biped_Slender`, `Biped_Small`, `Biped_Large`, `Quadruped_Hybrid`, `Special`) and use IK retargeting. Races that need a `Special` skeleton (Committee, Lidkin, Shellback) cost the most, so budget them as late-milestone content.
- The race roll lives in the same code path as the class roll (`USLRollSubsystem`, server only) with a `RollContext = Race`.
- Unique claims are stored in the world save (`FSLWorldSaveData.ClaimedUniques`) and shared with Unique classes.

---

## 5. Production Priority (Suggested)

For the vertical slice, build **Human + 3 Commons + 1 Uncommon** (e.g. Brickling, Lanternkin, Hulkrin, Clatterbone). They cover the four main skeleton sizes and test the whole pipeline. Add the rest in batches of 4–6 per milestone.

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Race comes from a weighted 4-card offer + Human, re-rollable once | Matches the class roll and anti-min-max pillar |
| 2026-12-19 | Floor 1 deed nudge capped at ×1.5 | Keeps the tutorial floor from being farmed |
| 2026-12-19 | Shared skeleton families | Keeps animation cost under control |

## Open Questions

- **Where the race pick happens (unresolved):** Races.md puts the Casting Call in Floor 1's first Safe Room (so Floor 1 deeds can nudge the roll); the opening storyboard puts it in the Fitting Room before the tutorial (panels P19–P20). Pick one.
- Final stat list: are the six proposed stats (STR/AGI/CON/INT/CHA/LCK) the right set? Needs a `Stats.md`.
- Should Human really always be offered, or only after a re-roll? (Always offered is friendlier.)
- Should a party's race offers be visible to each other before picking (so friends can coordinate), or hidden until everyone locks in (more drama)?
- Should comedy-tier races (Balloonian, Committee) have their own toggle for players who want a "serious" run?
- How visible should hidden Legendary prerequisites be? Maybe a cryptic Concierge hint in the Casting Call.
- Do races level up (racial perks at Floors 4/8), or stay static all season?
- Are race-locked subclasses fun or frustrating? Cap them at under 5% of the pool until playtested.
