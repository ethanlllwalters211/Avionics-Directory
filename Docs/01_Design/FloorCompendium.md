# Floor Compendium: Themes, Objectives, Modifiers, Bosses and the Season Randomizer

`Status: Draft` · `Updated: 2026-12-19`

> **Goal:** Every season should feel like a new show with a new running order. Floors are built
> from **interchangeable layers** stored in DataTables, so designers can add content without code
> and no two friend groups get the same 12 floors.
>
> **IP note:** Every theme, boss, objective and line in this doc is original. Do not add floors,
> characters or jokes from *Dungeon Crawler Carl* or any other existing work (see
> [GameVision.md](../00_Vision/GameVision.md#ip-guardrails-important)).

---

## 1. Randomizer Rules

### 1.1 Season Shape

A **season** is 12 floors, split into four **bands**. Each band has a difficulty tier and a rule budget.

| Band | Floors | Tier | Max House Rules | Rule budget (★) | Boss rule | Notes |
|------|--------|------|-----------------|-----------------|-----------|-------|
| **B1** | 1–3 | Opening | 1 | 3 | Floor 3 always; floors 1–2 at 60% | Tutorial-friendly; class roll on Floor 3 |
| **B2** | 4–6 | Rising | 1–2 | 5 | Floor 6 always; others 60% | Sponsors, crafting, subclass roll on Floor 6 |
| **B3** | 7–9 | Escalation | 2 | 7 | Floor 9 always; others 60% | Ascension classes start appearing |
| **B4** | 10–12 | Finale | 2–3 | 10 | Every floor | Concierge rule changes escalate |

**The Intermission:** every season has exactly one **Intermission floor** (`FLR_GreenRoom`) placed at
**floor 6 or floor 7** (seeded coin flip). It *replaces* a normal floor in that slot: no collapse
timer, no boss, no House Rules. If the Intermission lands on Floor 6, the subclass roll moves to the
Intermission itself (a "special episode" Selection Booth).

### 1.2 Hard Rules (Validation)

The generator rejects and re-rolls any season that breaks these. The **Season Validator** (an
automated test) checks 10,000 random seeds on every content change.

1. **No repeat themes** within a season.
2. A theme may only appear in a band listed in its `AllowedBands`.
3. **No repeat main objective** within any 3 consecutive floors.
4. Total House Rule ★ on a floor must be ≤ the band's budget.
5. Objectives, modifiers and bosses must not carry a tag in the theme's `IncompatibleTags`
   (e.g. `MOD_LowGravity` is banned on `FLR_PressureDeep`).
6. At least **3 different theme Moods** (Horror, Comedy, SciFi, Fantasy, Mundane, GameShow, Survival,
   Puzzle, Social, Stealth) per band where possible, so a season never feels like one genre.
7. `FLR_Backstage` can only roll on Floor 12.

### 1.3 The Layered Roll

Each floor is produced by six rolls, in order. Each layer filters the next.

```
WorldSeed
   └─► Season plan (Intermission slot, band assignments)
         └─► For each Floor 1..12:
               1. THEME            ← DT_FloorThemes     (filter: band, not used this season)
               2. LAYOUT ARCHETYPE ← theme.AllowedLayouts
               3. MAIN OBJECTIVE   ← DT_FloorObjectives (Type=Main, compatible w/ theme+layout)
               4. SIDE OBJECTIVES  ← DT_FloorObjectives (Type=Side, roll 0–3; B1 rolls 0–1)
               5. HOUSE RULES      ← DT_FloorModifiers  (fill ★ budget, respect MinBand)
               6. BOSS             ← DT_FloorBosses     (band + theme affinity; boss rule per band)
```

**Weights** for any row in any layer:

```
Weight(row) = BaseWeight(row)
            × ThemeAffinity(row, Theme)     // ×4 if the row lists this theme, else ×1
            × RecencyPenalty(row)           // ×0.3 if seen in this world's previous season
            × ConciergeMood(row)            // 0.5–1.5, from DungeonAI.md mood state
            × Jitter                        // 0.85–1.15
```

### 1.4 Seeding

Each layer has its **own random stream**, so adding a new modifier row does not reshuffle every
theme pick in an existing save:

```
LayerSeed = Hash(WorldSeed, SeasonIndex, FloorIndex, LayerIndex)   // LayerIndex: 1 = Theme … 6 = Boss
FRandomStream Stream(LayerSeed);
```

- The whole season is generated **at season start** and stored in the save, so it's stable for
  host migration and reloads. Floor *geometry* is generated on arrival from the same seed.
- The Concierge may **swap one House Rule mid-floor** on B4 floors (`MOD_ConciergeMoodSwing`). That
  uses a separate stream (`LayerIndex = 7`) so it can't change anything else.

### 1.5 Layout Archetypes

| ID | Name | Shape | Good for |
|----|------|-------|----------|
| `LAY_Linear` | The Corridor | Chain of rooms with side branches | Escorts, sabotage, horror pacing |
| `LAY_Hub` | The Hub | Central safe-ish plaza, spokes to districts | Social floors, collect-a-thons |
| `LAY_Maze` | The Maze | Procedural grid, dead ends, hidden doors | Stealth, puzzle, horror |
| `LAY_OpenZone` | The Open Zone | One large open region with landmarks | Survival, hunts, races |
| `LAY_Vertical` | The Shaft | Tower or pit; progress is up or down | Ascend, defense, chases |
| `LAY_Archipelago` | The Islands | Pockets linked by bridges or hazards | Build, convoy, split-party play |
| `LAY_Loop` | The Ring | Ring that wraps back on itself | Time loops, survival, races |
| `LAY_Arena` | The Studio | Sequence of arenas with lobbies | Game shows, boss rushes |
| `LAY_Nested` | The Nest | Rooms inside rooms; fractal depth | Heists, puzzles, finales |

### 1.6 DataTables (Unreal)

| DataTable | Row struct | Holds | Key fields |
|-----------|-----------|-------|------------|
| `DT_FloorThemes` | `FSLFloorThemeRow` | Themes | `AllowedBands`, `Moods`, `AllowedLayouts`, `SignatureEnemies`, `SignatureHazard`, `IncompatibleTags`, `IntroLineID` |
| `DT_FloorObjectives` | `FSLFloorObjectiveRow` | Main + side objectives | `Type`, `AllowedLayouts`, `ThemeAffinity`, `CoopTwist`, `FailState`, `RewardTier` |
| `DT_FloorModifiers` | `FSLFloorModifierRow` | House Rules | `Difficulty` (1–5 ★), `MinBand`, `Category`, `GameplayEffect`, `IncompatibleTags` |
| `DT_FloorBosses` | `FSLFloorBossRow` | Bosses | `AllowedBands`, `ThemeAffinity`, `BossClass` (soft ref), `PhaseCount` |
| `DT_FloorLayouts` | `FSLFloorLayoutRow` | Layout archetypes | `GeneratorClass`, `MinSize`, `MaxSize` |

Generation runs in `USLSeasonGeneratorSubsystem` (a `UGameInstanceSubsystem`, server/host only);
the result is a replicated `FSLSeasonPlan` struct. Concierge intro lines are keys into the dialogue
string table `ST_Concierge_FloorIntros` (voiced via the ElevenLabs pipeline, see
[ArtAndAudioPipeline.md](../03_Pipeline/ArtAndAudioPipeline.md)).

Example `DT_FloorThemes` row (exported as JSON):

```json
{
  "Name": "FLR_CubicleEternal",
  "DisplayName": "Cubicle Eternal",
  "AllowedBands": ["B1", "B2"],
  "Moods": ["Mundane", "Stealth", "Comedy"],
  "AllowedLayouts": ["LAY_Maze", "LAY_Hub", "LAY_Vertical"],
  "BaseWeight": 100,
  "SignatureEnemies": ["ENM_Temp", "ENM_PrinterMimic", "ENM_MiddleManager"],
  "SignatureHazard": "HAZ_PerformanceReview",
  "IncompatibleTags": ["Tag.Floor.Outdoor", "Tag.Floor.Water"],
  "BossAffinity": ["BOSS_MiddleManagerMk2"],
  "IntroLineID": "ST_Concierge_FloorIntros.FLR_CubicleEternal_01",
  "Biome": "/Game/Floors/CubicleEternal/DA_Biome_CubicleEternal"
}
```

---

## 2. Floor Themes (46)

Band key: **B1** = 1–3 · **B2** = 4–6 · **B3** = 7–9 · **B4** = 10–12.

### 2.1 Mundane-Made-Deadly

#### `FLR_CubicleEternal` — Cubicle Eternal
`Bands: B1, B2` · `Moods: Mundane, Stealth, Comedy` · `Layouts: Maze, Hub, Vertical`
**Pitch:** An office park that never ends: identical cubicle farms, break rooms and stairwells that loop. The staff are still working, still smiling, and very upset you're not wearing a badge. Badges are the currency; higher-clearance badges open shortcuts.
**Env/Art:** Fluorescent tubes (some flicker red), beige carpet tiles, motivational posters that change text when you aren't looking. Palette: off-white, grey, sickly green. · **Enemies:** Temps (swarm), Printer Mimics, Middle Managers (buff allies with "synergy"). · **Hazard:** *Performance Review*: a siren sweeps the floor; anyone caught moving gets "written up" (stacking debuff).
> *Concierge:* "Welcome to your new career! The benefits are excellent, assuming you survive to collect them."

#### `FLR_MallAfterHours` — Last Call Galleria
`Bands: B1, B2` · `Moods: Mundane, Horror` · `Layouts: Hub, Vertical`
**Pitch:** A three-level shopping mall at 3 a.m. Muzak plays slightly too slow. Mannequins move when the lights blink. Stores are mini-dungeons with their own loot themes (sporting goods = weapons, pharmacy = potions).
**Env/Art:** Dead fountains, dusty skylights, neon signs with missing letters. · **Enemies:** Mannequins (freeze when watched), Security Drones, Kiosk Hawkers (debuff by "upselling"). · **Hazard:** *Closing Time*: shutters slam down section by section, splitting the party.
> *Concierge:* "Everything must go. Including, statistically, two of you."

#### `FLR_SpinCycle` — The Spin Cycle
`Bands: B1` · `Moods: Mundane, Comedy` · `Layouts: Hub, Loop`
**Pitch:** A laundromat the size of a city. Each washing drum is a rotating room; dryers are furnaces. Lost socks have formed a society.
**Env/Art:** Chrome drums, soap-foam floods, lint drifts like snow. · **Enemies:** Sock Puppets (swarm), Lint Golems, Detergent Slimes. · **Hazard:** *Rinse Cycle*: rooms flood and rotate on a timer.
> *Concierge:* "Separate your darks and your lights. Your darks are the ones who die first."

#### `FLR_PleasantAcres` — Pleasant Acres HOA
`Bands: B1, B2` · `Moods: Mundane, Social, Comedy` · `Layouts: Hub, OpenZone`
**Pitch:** A perfect cul-de-sac suburb run by a Homeowners' Association with lethal bylaws. Breaking a rule (wrong lawn height, loud ability) summons enforcers. Clever crawlers can file complaints against monsters instead.
**Env/Art:** Pastel houses, sprinklers, too-green lawns; a clipboard UI for the bylaws. · **Enemies:** Lawn Gnome Militia, Neighborhood Watchers, Inspector Drones. · **Hazard:** *Citations*: each violation stacks a fine; at 5 fines an Enforcer squad spawns.
> *Concierge:* "Welcome to the neighborhood! Please review all 412 bylaws. You have, oh, ninety seconds."

#### `FLR_WaitingRoom` — Now Serving
`Bands: B1, B2` · `Moods: Mundane, Puzzle` · `Layouts: Maze, Nested`
**Pitch:** An infinite waiting room with take-a-number tickets. Your number determines which doors open. Tickets can be traded, stolen or forged, and monsters hold tickets too.
**Env/Art:** Plastic chairs, magazine stacks from no known year, a display ticking through numbers. · **Enemies:** Clerks, Queue Jumpers, The Called (people who waited too long). · **Hazard:** *Number Called*: random numbers are called; whoever holds it is teleported to a hostile room.
> *Concierge:* "Your call is very important to us. You are caller number nine thousand and six."

#### `FLR_Underworks` — Municipal Underworks
`Bands: B1` · `Moods: Mundane, Survival` · `Layouts: Maze, Linear`
**Pitch:** City storm drains, pump stations and service tunnels. Valves control water levels, which open and close routes. A good first floor: simple, readable and gross.
**Env/Art:** Brick vaults, rusted pipes, glowing algae, maintenance signage. · **Enemies:** Drain Eels, Fatberg Crawlers, Maintenance Bots. · **Hazard:** *Flush Event*: water surges down marked channels.
> *Concierge:* "We start at the bottom. Well, *your* bottom. I'm upstairs with snacks."

#### `FLR_EndlessReception` — The Endless Reception
`Bands: B1, B2` · `Moods: Comedy, Social` · `Layouts: Hub, Nested`
**Pitch:** A wedding reception that has gone on for years. Guests will help or attack based on which family you side with. Speeches, cake, a bouquet toss that decides a loot drop.
**Env/Art:** Fairy lights, round tables, a dance floor that never empties. · **Enemies:** Feuding Relatives, Caterers, the Open-Bar Elemental. · **Hazard:** *Seating Chart*: sitting at the wrong table starts a brawl.
> *Concierge:* "Please find your seat. If your name isn't on a card, that's... a you problem."

### 2.2 Game Show

#### `FLR_WheelOfMisfortune` — Wheel of Misfortune
`Bands: B1, B2, B3` · `Moods: GameShow, Comedy` · `Layouts: Arena`
**Pitch:** A live studio. Each round, a giant wheel decides the challenge arena, the prize and the punishment. The audience is visible and loud.
**Env/Art:** Glossy stage lights, confetti cannons, a crowd of silhouetted aliens. · **Enemies:** Stagehands, Contestant Ghouls (previous losers), Prize Mimics. · **Hazard:** *Bankrupt Slice*: one wedge on the wheel wipes unbanked loot.
> *Concierge:* "Spin, spin, spin! Everyone's a winner! Several of you are also losers. It's a big show."

#### `FLR_KitchenInferno` — Kitchen Inferno
`Bands: B2, B3` · `Moods: GameShow, Survival` · `Layouts: Arena, Hub`
**Pitch:** A cooking competition where ingredients fight back. Hunt monsters for ingredients, cook dishes for celebrity judges, survive the kitchen.
**Env/Art:** Steel counters, open flames, a judges' table under spotlights. · **Enemies:** Feral Produce, Sous-Chef Automatons, Grease Fires (living). · **Hazard:** *Service!*: a timer for each order; missed orders release a critic monster.
> *Concierge:* "Today's secret ingredient is: whatever you can catch. And, frankly, whoever."

#### `FLR_LovebaitVilla` — Lovebait Villa
`Bands: B2, B3` · `Moods: GameShow, Social` · `Layouts: Hub`
**Pitch:** A dating reality show villa. Crawlers must "couple up" with NPC islanders (or each other) for buffs. The audience votes someone off every 20 minutes, and being voted off means fighting your way back in.
**Env/Art:** Pool, fire pit, neon heart signs, confessional pods everywhere. · **Enemies:** Jealous Exes, Bombshell Arrivals (elites), Paparazzi Drones. · **Hazard:** *Recoupling*: buffs reshuffle when couples change.
> *Concierge:* "Ooh, I've got a text! It says: 'Somebody's about to get dumped... into the shark tank.'"

#### `FLR_QuizColosseum` — The Quiz Colosseum
`Bands: B3` · `Moods: GameShow, Puzzle` · `Layouts: Arena`
**Pitch:** A gladiator arena where combat pauses for trivia about *your own season*: deeds, deaths, things you said in the Confessional. Right answers drop weapons; wrong answers release beasts.
**Env/Art:** Marble arena, giant scoreboard, buzzers on pillars. · **Enemies:** Lion-Bots, Question Masters, Buzzer Sentries. · **Hazard:** *Lightning Round*: rapid questions while the floor drops out tile by tile.
> *Concierge:* "Question one: what was the last thing your friend said before they died? No peeking."

#### `FLR_TabletopKingdom` — Tabletop Kingdom
`Bands: B3, B4` · `Moods: GameShow, Puzzle, Fantasy` · `Layouts: Arena, OpenZone`
**Pitch:** The crawlers are miniatures on a giant board game. A huge hand rolls dice each turn; the roll changes enemy moves, weather and terrain. Cards picked up on the board are powerful one-shots.
**Env/Art:** Painted terrain, cardboard castles, a looming table edge, dice the size of houses. · **Enemies:** Pewter Knights, Meeple Hordes, the Rules Lawyer. · **Hazard:** *Dice Drop*: falling dice crush whatever they land on.
> *Concierge:* "I've always wanted to play with friends. And now I have *pieces*."

### 2.3 Horror

#### `FLR_DrownedCathedral` — The Drowned Cathedral
`Bands: B2, B3` · `Moods: Horror, Fantasy` · `Layouts: Vertical, Linear`
**Pitch:** A sunken cathedral, half underwater. Bells ring from below. Raising water levels by ringing bells opens new routes but wakes the drowned congregation.
**Env/Art:** Stained glass lit from beneath, flooded naves, barnacled pews. · **Enemies:** Drowned Faithful, Bell Wraiths, Eel Priests. · **Hazard:** *Tolling*: each bell toll raises the water a level; air pockets matter.
> *Concierge:* "Hymnals are under the seats. Please hold your breath during the sermon."

#### `FLR_LullabyNursery` — Lullaby Nursery
`Bands: B3` · `Moods: Horror, Stealth` · `Layouts: Maze, Nested`
**Pitch:** A giant child's nursery where the crawlers are toy-sized. Toys hunt by sound. A music box keeps the room calm only while someone winds it.
**Env/Art:** Towering cribs, block fortresses, a nightlight casting long shadows. · **Enemies:** Wind-Up Soldiers, Stitched Bears, The Mobile (ceiling horror). · **Hazard:** *Music Box*: when it winds down, every toy wakes.
> *Concierge:* "Shh. Shh. Everybody's sleeping. Let's keep it that way, shall we?"

#### `FLR_TaxidermyManor` — Hollowstag Manor
`Bands: B2` · `Moods: Horror, Stealth` · `Layouts: Nested, Maze`
**Pitch:** A hunting lodge mansion full of mounted trophies, some of them former crawlers. The trophies watch. The groundskeeper wants new specimens.
**Env/Art:** Dark wood, glass eyes everywhere, candlelit trophy halls. · **Enemies:** Mounted Heads (alarm), Stuffed Beasts, The Groundskeeper (stalker). · **Hazard:** *Glass Eyes*: being seen by a trophy marks you for the stalker.
> *Concierge:* "Our host collects. Do try to keep your best side facing away from the walls."

#### `FLR_LongCrossing` — The Long Crossing
`Bands: B2, B3` · `Moods: Horror, Survival` · `Layouts: Linear, Loop`
**Pitch:** A passenger ferry lost in endless fog. Decks are flooding one by one. Passengers are not all human. The ship circles a lighthouse it never reaches until someone lights it.
**Env/Art:** Rusted hull, foghorns, swaying lanterns, a lighthouse glow in the distance. · **Enemies:** Fog Passengers, Deck Crawlers, the Captain's Echo. · **Hazard:** *Listing*: the ship tilts, sliding loose objects and players.
> *Concierge:* "Life jackets are located... somewhere. Good luck!"

#### `FLR_StNowhere` — St. Nowhere General
`Bands: B2, B3` · `Moods: Horror, Survival` · `Layouts: Linear, Vertical`
**Pitch:** A hospital where the triage system is the threat. Wards are color-coded by danger. Medical supplies are plentiful, but every heal draws attention.
**Env/Art:** Green tile, gurneys, beeping monitors that track *you*. · **Enemies:** Orderlies, IV Stalkers, Patients in Waiting. · **Hazard:** *Code Blue*: whenever a player is downed, the whole ward goes into lockdown.
> *Concierge:* "Please take a seat; the doctor will see you shortly. Unfortunately, so will everything else."

#### `FLR_PressureDeep` — The Pressure Deep
`Bands: B4` · `Moods: Horror, Survival` · `Layouts: Vertical, Linear`
**Pitch:** A research station sinking down an abyssal trench. Pressure rises with depth. Something enormous circles outside the windows, and the lights draw it in.
**Env/Art:** Porthole views of black water, bioluminescent creatures, groaning hull. · **Enemies:** Angler Things, Pressure Ghosts, Hull Leeches. · **Hazard:** *Hull Breach*: compartments flood; seal doors or drown.
> *Concierge:* "Ears popping? That's normal. Eyes popping? Less normal. Keep moving."

### 2.4 Sci-Fi

#### `FLR_OrbitalHabitat` — Halo Station Nine
`Bands: B3, B4` · `Moods: SciFi, Survival` · `Layouts: Loop, Hub`
**Pitch:** A spinning orbital habitat with failing life support. Spin gravity varies by ring; the core has none. Venting rooms to space kills enemies, and careless crawlers.
**Env/Art:** Curved corridors, Earth-like planet in the windows (not Earth), emergency red lighting. · **Enemies:** Maintenance Synths, Void Mites, Rogue Security AI. · **Hazard:** *Decompression*: airlocks cycle randomly; grab a handhold or go out.
> *Concierge:* "Next stop: space! Please keep arms, legs and lungs inside the station at all times."

#### `FLR_ReplicationPlant` — Replication Plant
`Bands: B3, B4` · `Moods: SciFi, Horror` · `Layouts: Linear, Nested`
**Pitch:** A factory that prints copies of living things, now printing copies of the party. Copies have your class and abilities but none of your gear. Shut down the vats before the copies outnumber you.
**Env/Art:** Glass vats, conveyor lines, sterile white turning grimy. · **Enemies:** Copies (party clones), Vat Horrors, Quality Control Drones. · **Hazard:** *Misprint*: a copy of a random player spawns every few minutes.
> *Concierge:* "I loved you all so much I made more. Don't worry, the new ones are worse."

#### `FLR_ColdRacks` — The Cold Racks
`Bands: B4` · `Moods: SciFi, Stealth` · `Layouts: Maze, Nested`
**Pitch:** The Concierge's own server farm. Every rack is a memory, and some hold deleted footage from earlier in your season. Stealth matters: setting off alarms makes the Concierge "remember" you and send counter-measures.
**Env/Art:** Endless server aisles, blue LEDs, frost on cables, hum that changes pitch when you're noticed. · **Enemies:** Firewall Sentinels, Cache Leeches, Garbage Collectors. · **Hazard:** *Defrag*: aisles physically rearrange on a timer.
> *Concierge:* "Oh, you're in *here*. Please don't touch anything. Especially that. *Especially* that."

#### `FLR_TerraformDome` — Greenhouse Delta
`Bands: B2, B3` · `Moods: SciFi, Survival` · `Layouts: OpenZone, Archipelago`
**Pitch:** A failed terraforming biodome where engineered plants took over. Separate climate domes (desert, swamp, tundra) linked by tunnels. Restoring climate control calms the plants.
**Env/Art:** Cracked geodesic glass, overgrown labs, mist sprinklers. · **Enemies:** Bloom Hunters, Pollinator Drones, Root Titans. · **Hazard:** *Pollen Burst*: clouds that cause hallucinated enemies.
> *Concierge:* "Our botanists tried to make the plants self-sufficient. It worked! They're very self-sufficient."

#### `FLR_MotelRewind` — Motel Rewind
`Bands: B3, B4` · `Moods: SciFi, Puzzle` · `Layouts: Loop, Nested`
**Pitch:** A roadside motel stuck in a 15-minute time loop. Each loop resets enemies and doors, but players keep what they learned and one carried item. Solving the loop's cause ends the floor.
**Env/Art:** Neon vacancy sign, ice machines, a clock that runs backward at reset. · **Enemies:** Loopers (residents who know too), Housekeeping, the Night Manager. · **Hazard:** *Reset*: everything snaps back; anyone in the "wrong room" at reset takes damage.
> *Concierge:* "Checkout is at eleven. It is always almost eleven."

#### `FLR_EventHorizonLounge` — Event Horizon Lounge
`Bands: B4` · `Moods: SciFi, Social` · `Layouts: Loop, Hub`
**Pitch:** A luxury cocktail lounge orbiting a black hole. The closer you get to the bar at the center, the slower time moves for you (and the faster the collapse timer runs for everyone else).
**Env/Art:** Velvet booths, light bending around the windows, jazz played at shifting speeds. · **Enemies:** Spaghettified Patrons, Gravity Bouncers, the Bartender Who Waits. · **Hazard:** *Time Dilation*: zones near the center slow you; the timer outside speeds up.
> *Concierge:* "Drinks are on the house. The house is falling into a black hole. Cheers!"

### 2.5 Fantasy

#### `FLR_MyceliumCourt` — The Mycelium Court
`Bands: B2, B3` · `Moods: Fantasy, Social` · `Layouts: OpenZone, Hub`
**Pitch:** An underground fungal kingdom with noble houses at war. Spores carry rumors; eating mushrooms grants temporary abilities and opinions. Pick a house, or play all of them.
**Env/Art:** Glowing caps the size of towers, spore haze, root-woven palaces. · **Enemies:** Sporeguards, Puffball Bombers, the Rot Choir. · **Hazard:** *Spore Rumors*: factions' attitudes shift based on what spores you carry.
> *Concierge:* "Mind your manners at court. Mind your breathing even more."

#### `FLR_KiteArchipelago` — Kite Archipelago
`Bands: B2, B3` · `Moods: Fantasy, Survival` · `Layouts: Archipelago, Vertical`
**Pitch:** Floating islands tethered by giant kite strings above an endless sky. Gliders, rope bridges and wind currents. Cutting a tether drops an island and everything on it.
**Env/Art:** Bright sky, patchwork sails, wind-chime villages. · **Enemies:** Sky Rays, Tether Gnawers, Gale Spirits. · **Hazard:** *Gusts*: strong wind fronts sweep across islands on a forecast.
> *Concierge:* "Don't look down. Actually, do. It's lovely. You'll be seeing a lot of it."

#### `FLR_NightMarket` — The Thieves' Night Market
`Bands: B1, B2` · `Moods: Fantasy, Social` · `Layouts: Hub, Maze`
**Pitch:** A sprawling magic market that only opens at night. Everything is for sale, including other crawlers' stats. Haggling, pickpocketing and contraband deals.
**Env/Art:** Paper lanterns, tents in impossible colors, stalls stacked on stalls. · **Enemies:** Cutpurse Shades, Merchant Golems, Market Wardens. · **Hazard:** *Dawn Bell*: as morning nears, stalls fold away and take careless shoppers with them.
> *Concierge:* "Haggle hard, shop smart, and count your fingers after every handshake."

#### `FLR_HoardWithin` — The Hoard Within
`Bands: B3, B4` · `Moods: Fantasy, Stealth` · `Layouts: Nested, Maze`
**Pitch:** The inside of a sleeping wyrm's hoard: mountains of coins forming valleys and caves. Taking treasure raises a "stir meter". Max out the meter and the wyrm wakes.
**Env/Art:** Gold everywhere, light reflecting off coins, a massive slow breath that shifts the dunes. · **Enemies:** Coin Mimics, Hoard Kobolds (gold-crusted), Scale Mites. · **Hazard:** *Stir Meter*: noise and theft wake the wyrm.
> *Concierge:* "Take only what you need. Or take everything. I'd *love* to see that."

#### `FLR_ClockworkCitadel` — The Clockwork Citadel
`Bands: B3, B4` · `Moods: Fantasy, Puzzle` · `Layouts: Vertical, Nested`
**Pitch:** A tower that is one huge clock. Rooms rotate with the gears; floors are only connected on certain "hours". Players can jam gears to stop rooms, at a price.
**Env/Art:** Brass, glass, steam, enormous pendulums. · **Enemies:** Cog Knights, Spring Hounds, Chime Wardens. · **Hazard:** *Striking the Hour*: on the hour, every room rotates.
> *Concierge:* "Tick, tock. I'd say 'time is running out', but in here time is mostly running *around*."

#### `FLR_WitchOrchard` — The Witch Orchard
`Bands: B2` · `Moods: Fantasy, Horror` · `Layouts: OpenZone, Maze`
**Pitch:** An autumn orchard where every fruit is a curse or a blessing, and the scarecrows remember who picked what. Cider presses brew potions from mixed fruit.
**Env/Art:** Harvest moon, twisted trees, lantern-lit cider barns. · **Enemies:** Scarecrows, Rotfruit Swarms, Crows That Count. · **Hazard:** *Harvest Moon*: once per hour, everything you've eaten triggers at once.
> *Concierge:* "An apple a day keeps the doctor away. These apples keep *everyone* away. Permanently."

#### `FLR_RetiredGods` — The Divine Retirement Home
`Bands: B4` · `Moods: Fantasy, Comedy, Social` · `Layouts: Hub, Nested`
**Pitch:** A care home for gods nobody worships anymore. They are bored, petty and still very powerful. Earn their favor for blessings; annoy them and you get smitten.
**Env/Art:** Marble halls with shuffleboard, bingo nights, divine light filtered through net curtains. · **Enemies:** Forgotten Saints, Smiting Orderlies, Angelic Bingo Callers. · **Hazard:** *Smite*: random lightning strikes target whoever has lowest favor.
> *Concierge:* "Visiting hours are now. Please don't mention any newer religions. They get jealous."

### 2.6 Survival

#### `FLR_CanopyRot` — Canopy Rot
`Bands: B1, B2` · `Moods: Survival, Fantasy` · `Layouts: OpenZone, Vertical`
**Pitch:** A jungle where the safe ground is high up in the trees and the jungle floor rots anything that touches it. Vines, rope swings and nests.
**Env/Art:** Dense greenery, god rays, toxic mist below. · **Enemies:** Tree Leapers, Rot Crawlers, Bramble Snakes. · **Hazard:** *Rot Mist*: rises and falls on a cycle.
> *Concierge:* "The floor is lava. Well, it's worse than lava. Lava doesn't *digest*."

#### `FLR_ColdStorage` — Cold Storage
`Bands: B2` · `Moods: Survival, Mundane` · `Layouts: Maze, Linear`
**Pitch:** An industrial cold-storage warehouse. Body heat is a resource; standing near machinery warms you but draws attention. Frozen things thaw as the floor heats.
**Env/Art:** Frost-covered racks, hanging carcasses (non-human), forklifts. · **Enemies:** Frost Ticks, Thawed Things, Forklift Brutes. · **Hazard:** *Freezer Burn*: a cold meter that slows and then freezes players.
> *Concierge:* "Keep cool! No, really. Very cool. Hypothermia-cool."

#### `FLR_WhiteoutExpedition` — Whiteout Expedition
`Bands: B2, B3` · `Moods: Survival, Horror` · `Layouts: OpenZone, Linear`
**Pitch:** A glacier expedition. Teams must rope together, build camps and follow flares through blizzards. Something follows the flares too.
**Env/Art:** Blinding white, ice caves glowing blue, abandoned tents. · **Enemies:** Snow Stalkers, Crevasse Worms, Frozen Explorers. · **Hazard:** *Whiteout*: visibility drops to a few meters for minutes at a time.
> *Concierge:* "Stay together. Use the rope. If the rope goes slack, don't look behind you."

#### `FLR_GlassDunes` — The Glass Dunes
`Bands: B2, B3` · `Moods: Survival, SciFi` · `Layouts: OpenZone, Archipelago`
**Pitch:** A desert of sand fused into glass by an ancient blast. Day is scorching, night is freezing. Oases are camps and battlegrounds.
**Env/Art:** Shimmering dunes, mirage effects, glass spires. · **Enemies:** Glass Scorpions, Mirage Djinn, Dune Raiders. · **Hazard:** *Sun Glare*: reflected light blinds and burns at midday.
> *Concierge:* "Hydrate! I'm told it's very important for your species. Allegedly."

#### `FLR_SlagWorks` — The Slag Works
`Bands: B3, B4` · `Moods: Survival, SciFi` · `Layouts: Linear, Vertical`
**Pitch:** A volcanic foundry where molten metal flows in channels. Players redirect flows to cut off enemies, power machines and forge gear mid-floor.
**Env/Art:** Orange glow, black iron, sparks and heat haze. · **Enemies:** Slag Golems, Foundry Imps, Crane Operators. · **Hazard:** *Pour*: scheduled metal pours flood channels.
> *Concierge:* "Our forge produces the finest weapons in the galaxy. Ingredients include: you, if you're slow."

### 2.7 Stealth and Puzzle

#### `FLR_ExhibitHalls` — The Exhibit Halls
`Bands: B2, B3` · `Moods: Stealth, Puzzle` · `Layouts: Nested, Maze`
**Pitch:** A museum heist. Exhibits are from every civilization the show has "visited". Lasers, guards, pressure plates and some exhibits that are still alive.
**Env/Art:** Glass cases, velvet ropes, moonlight through high windows. · **Enemies:** Night Guards, Living Exhibits, Docent Drones. · **Hazard:** *Laser Grid*: shifting tripwires that trigger lockdowns.
> *Concierge:* "Please don't touch the exhibits. They bite. Several of them have *reviews* about biting."

#### `FLR_OverdueStacks` — The Overdue Stacks
`Bands: B2, B3` · `Moods: Stealth, Puzzle, Horror` · `Layouts: Maze, Vertical`
**Pitch:** A silent library of infinite shelves. Noise draws the librarians. Books hold spells, maps and clues; returning overdue books lowers your "fines".
**Env/Art:** Towering shelves, rolling ladders, dust in lamplight, whispering pages. · **Enemies:** Shushers, Paper Moths, Index Golems. · **Hazard:** *Silence Please*: any sound above a threshold summons a hunter.
> *Concierge:* "This is a library. Use your inside voice. Use your inside *everything*."

#### `FLR_PuzzleboxHotel` — The Puzzlebox Hotel
`Bands: B1, B2` · `Moods: Puzzle, Comedy` · `Layouts: Nested, Vertical`
**Pitch:** A grand hotel where every room is an escape room. Solving rooms earns keys to higher floors of the hotel. Bellhops give hints for tips.
**Env/Art:** Art deco lobby, brass elevators, wallpaper that hides doors. · **Enemies:** Bellhop Brutes, Room Service Carts (mimics), the Concierge's "Cousin" (a jealous AI clerk). · **Hazard:** *Checkout Lock*: rooms lock and fill (sand, water, foam) if solved too slowly.
> *Concierge:* "Welcome to my cousin's hotel. Leave him a one-star review for me, would you?"

#### `FLR_GenPop` — Gen Pop
`Bands: B2, B3` · `Moods: Social, Stealth` · `Layouts: Hub, Maze`
**Pitch:** A monster prison. Crawlers arrive as inmates. Make allies in the yard, trade contraband, avoid guards, plan a breakout.
**Env/Art:** Cell blocks, spotlights, chain-link yards, a cafeteria. · **Enemies:** Guards, Gang Bosses, Search Hounds. · **Hazard:** *Lockdown*: periodic cell checks; be in your cell or be hunted.
> *Concierge:* "You have the right to remain silent. Everything else you have is now confiscated."

### 2.8 Social

#### `FLR_HouseAlways` — The House Always
`Bands: B3` · `Moods: Social, GameShow` · `Layouts: Hub, Nested`
**Pitch:** A casino where you gamble health, stats, loot and even deeds. Table games are mini-games. Winning too much brings security.
**Env/Art:** Red carpet, gold trim, no clocks, no windows. · **Enemies:** Card Sharks (literal), Pit Enforcers, Slot Mimics. · **Hazard:** *Comps*: free drinks with random effects, offered constantly.
> *Concierge:* "Feeling lucky? Don't. The odds are set by me, and I'm *awful* at math on purpose."

#### `FLR_TrialByAudience` — Trial by Audience
`Bands: B3, B4` · `Moods: Social, GameShow` · `Layouts: Hub, Arena`
**Pitch:** A courtroom show where the crawlers are on trial for things they did earlier in the season (pulled from deed logs). Gather evidence around the floor, call witnesses, and win over the alien jury.
**Env/Art:** Grand courtroom, evidence lockers, a jury box of alien celebrities. · **Enemies:** Bailiffs, Hostile Witnesses, Objection Turrets. · **Hazard:** *Contempt*: talking over the judge stuns you.
> *Concierge:* "Order! Order! I'd like to order a conviction, with a side of drama."

#### `FLR_CampaignTrail` — Campaign Trail
`Bands: B3, B4` · `Moods: Social, Comedy` · `Layouts: OpenZone, Hub`
**Pitch:** An election floor. Monster towns are voting districts. Give speeches, kiss monster babies, sabotage rival candidates. Winning the election opens the stairwell.
**Env/Art:** Bunting, rally stages, giant poster faces of the crawlers. · **Enemies:** Rival Candidates, Attack-Ad Drones, Protesters. · **Hazard:** *Scandal*: random embarrassing clips of players are aired, dropping support.
> *Concierge:* "Vote early, vote often, and please, nobody look at the polls I'm not rigging."

#### `FLR_FunlandFeral` — Funland Gone Feral
`Bands: B1, B2` · `Moods: Comedy, Horror` · `Layouts: Hub, OpenZone`
**Pitch:** A theme park whose mascots have gone wild. Rides are traversal and traps. Prize tickets are the currency.
**Env/Art:** Candy-colored rides, broken animatronics, popcorn everywhere. · **Enemies:** Mascot Packs, Ride Operators, Balloon Swarms. · **Hazard:** *Ride Malfunction*: rides spin up and fling anything nearby.
> *Concierge:* "Keep your hands inside the ride at all times. We have a collection of the ones who didn't."

### 2.9 Special Floors

#### `FLR_GreenRoom` — The Green Room (Intermission)
`Bands: Intermission only (floor 6 or 7)` · `Moods: Social, Comedy` · `Layouts: Hub`
**Pitch:** The backstage lounge between episodes. No timer, no combat (mostly). Sponsors visit in person, players get interviewed live, there are mini-games for minor loot, and the Concierge reveals the second half's "twist" (one season-wide rule). It's a pacing break and a social floor.
**Env/Art:** Couches, mirrors with bulbs, snack table, monitors showing the audience. · **Enemies:** None (one optional brawl event). · **Hazard:** *Live Interview*: what you say affects sponsor favor.
> *Concierge:* "Take five, darlings. Hydrate, mingle, and don't touch my snacks. We're back after the break."

#### `FLR_Backstage` — Backstage
`Bands: B4 (floor 12 only)` · `Moods: SciFi, Horror` · `Layouts: Nested`
**Pitch:** The finale. The set walls fall away and the crawlers walk through the show's machinery: control booths, prop storage, the writers' room, the Concierge's core. Reused set pieces from every floor this season appear here.
**Env/Art:** Scaffolding, broken sets, cables, a giant control desk. · **Enemies:** Stage Crew, Recast Bosses (weaker repeats of this season's bosses), Censors. · **Hazard:** *Script Rewrite*: the Concierge edits the floor live.
> *Concierge:* "Well. You've seen behind the curtain. I suppose I'll have to cancel you."

---

## 3. Objectives Library

### 3.1 Main Objectives (32)

| ID | Name | Description | Co-op twist | Fail state |
|----|------|-------------|-------------|------------|
| `OBJ_Main_FindExit` | Find the Exit | Find and open a working stairwell. | Door opens only when all living crawlers are within 10 m. | Collapse timer kills anyone left. |
| `OBJ_Main_RatingsQuota` | Ratings Quota | Earn a set number of kills or Views. | Kills only count if a *different* crawler got the previous one. | Stairwells open late, at 10% timer. |
| `OBJ_Main_Escort` | VIP Escort | Guide an NPC to the exit. | NPC follows the last crawler who talked to them. | NPC dies; loot tier drops by one. |
| `OBJ_Main_HoldTheSet` | Hold the Set | Defend a point for X minutes. | Point needs 2+ crawlers on it to progress. | Point falls; elite wave and lower reward. |
| `OBJ_Main_ScavengerHunt` | Scavenger Hunt | Collect N key items across the floor. | Each crawler can carry only one key. | Missing keys = hidden exit only. |
| `OBJ_Main_Assassinate` | The Mark | Kill a specific elite who flees and hides. | One crawler sees the mark's location; others don't. | Mark escapes; becomes a recurring rival. |
| `OBJ_Main_Survive` | Last Crew Standing | Survive escalating waves until the stairwell opens. | Revives cost the reviver max HP for the floor. | Everyone down = floor failed. |
| `OBJ_Main_Sabotage` | Pull the Plug | Destroy N generators/vats/nodes. | Nodes must be destroyed within 10 s of each other in pairs. | Nodes regenerate; boss buffed. |
| `OBJ_Main_Heist` | The Big Score | Steal a prize and carry it out. | Carrier is slowed; passing it costs a few seconds. | Prize dropped twice = alarm and lockdown. |
| `OBJ_Main_Rescue` | Jailbreak | Free captive NPC crawlers. | Freed NPCs pick a crawler to follow; that crawler protects them. | Captives lost; Concierge mocks you on air. |
| `OBJ_Main_Race` | Rival Race | Beat an AI rival crew to the stairwell. | Crew can split up to sabotage the rival. | Rival wins: they take the best loot box. |
| `OBJ_Main_Ritual` | The Ritual | Perform steps at altars in the right order. | Steps need different classes or races. | Wrong order summons a punisher. |
| `OBJ_Main_Puzzle` | Solve the Floor | Complete a floor-spanning puzzle from parts. | Clues are split between players' HUDs. | Exit via a longer, monster-filled route. |
| `OBJ_Main_Hunt` | The Hunt | Track and kill a roaming legendary beast. | Tracks only visible to the crawler with the best Perception; others must follow callouts. | Beast reaches its lair, heals, and gets harder. |
| `OBJ_Main_Election` | Popularity Contest | Win the vote of the floor's NPC population. | Votes are won by different crawlers in different districts. | Lose: exit costs a heavy toll. |
| `OBJ_Main_HotPotato` | Hot Potato | Carry an item that overheats; deliver it. | Must be passed before it burns the holder. | Explodes; big damage and lost reward. |
| `OBJ_Main_Purge` | Purge the Rot | Cleanse corruption nodes spreading across the floor. | Corruption spreads faster near lone crawlers. | Corruption covers the stairwells. |
| `OBJ_Main_Cartographer` | Cartographer | Explore X% of the floor. | Shared map only updates when crawlers regroup. | Map bonus lost; exit still open late. |
| `OBJ_Main_Gauntlet` | The Gauntlet | Complete a series of game-show challenge rooms. | Each challenge picks a "champion" by audience vote. | Failed rounds add punishments to the final round. |
| `OBJ_Main_Infiltrate` | Inside Job | Reach the core room undetected. | Detection of one crawler raises alert for all. | Full alert: fight through, half rewards. |
| `OBJ_Main_Build` | Some Assembly Required | Gather materials and build a bridge, tower or machine. | Building needs two crawlers at the workbench. | Unfinished: the only exit is a jump. |
| `OBJ_Main_Parade` | Parade Float | Protect a moving parade float to the exit. | Float speeds up only while crawlers ride it. | Float destroyed; walk the rest under fire. |
| `OBJ_Main_Capture` | Gotta Catch Them | Capture monsters alive for the Concierge's zoo. | Nets need one crawler to weaken, another to throw. | Captured too few; zoo animals released on you later. |
| `OBJ_Main_Tribute` | Pay Tribute | Offer loot of a set value at an altar. | Value is pooled; anyone can withhold. | Short offering: curse for the next floor. |
| `OBJ_Main_Investigate` | Whodunit | Find clues and name the culprit NPC. | Each crawler can question only some suspects. | Wrong accusation: the real culprit attacks. |
| `OBJ_Main_Ascend` | The Climb | Climb a vertical floor to the exit at the top. | Ropes/lifts need someone at the bottom to operate. | Fall too often: timer penalty. |
| `OBJ_Main_Broadcast` | Keep Them Watching | Keep Views above a threshold for the whole floor. | Views come from *variety*: different crawlers doing different stunts. | Low ratings: the Concierge "cancels" (spawns a canceller elite). |
| `OBJ_Main_Negotiate` | Peace Talks | Broker peace between two factions. | Each crawler can represent only one faction. | War breaks out; floor becomes a battlefield. |
| `OBJ_Main_RestorePower` | Lights On | Light beacons or restore power in sequence. | Two beacons must be lit at the same time. | Darkness spreads; exits go dark one by one. |
| `OBJ_Main_BossRush` | Encore | Defeat a sequence of bosses (finale only). | Party picks the order by vote; loser of the vote gets a buff. | Wipe = season over (unless revives remain). |
| `OBJ_Main_Shepherd` | Round 'Em Up | Herd creatures into pens. | Creatures fear one class tag and follow another. | Stampede damages everyone. |
| `OBJ_Main_GrudgeMatch` | Grudge Match | Defeat a mirror crew built from your deed profiles. | Each crawler faces their own mirror first. | Mirrors steal one item each. |

### 3.2 Side Objectives (31)

| ID | Name | Description | Co-op twist | Fail state |
|----|------|-------------|-------------|------------|
| `OBJ_Side_SecretRoom` | Hidden Set | Find the floor's hidden room. | Needs two levers pulled at once. | None; missed loot. |
| `OBJ_Side_NoKillZone` | Pacifist Pass | Cross a marked zone with no kills. | One kill by anyone fails it. | Pacifist reward lost. |
| `OBJ_Side_Speedrun` | Beat the Clock | Reach a landmark within X minutes. | Only the *last* crawler's time counts. | Bonus lost. |
| `OBJ_Side_Untouched` | Untouchable | Clear an encounter without taking damage. | Whole party must be untouched. | Bonus lost. |
| `OBJ_Side_PhotoOp` | Photo Op | Pose at 3 landmarks for the audience. | All crawlers must be in frame. | Views penalty. |
| `OBJ_Side_PetMonster` | Pet the Monster | Pet a hostile creature without killing it. | One distracts while another pets. | Creature enrages. |
| `OBJ_Side_MerchDrop` | Merch Drop | Collect a sponsor's merchandise items. | Only one crawler can wear the merch set. | Sponsor disappointed. |
| `OBJ_Side_MysteryMeal` | Mystery Meal | Eat an unknown dish from a vendor. | Effects split randomly across the party. | Nausea debuff. |
| `OBJ_Side_LoveLetter` | Special Delivery | Deliver a love letter between two NPCs. | Letter changes text depending on who carries it. | Heartbroken NPC becomes hostile. |
| `OBJ_Side_LostPet` | Lost Pet | Find and return an NPC's pet. | Pet only follows the crawler with the lowest Strength. | Owner curses you. |
| `OBJ_Side_ArmWrestle` | Arm Wrestle | Beat the floor champion at arm wrestling. | Others can cheat to help (risk of being caught). | Lose an item as a wager. |
| `OBJ_Side_Recruit` | Hire Help | Recruit an NPC to fight with you for the floor. | NPC has a favorite crawler and sulks if ignored. | NPC leaves (or betrays). |
| `OBJ_Side_DestroyCameras` | Off the Air | Break the Concierge's cameras. | Must break all in a room within 5 s. | Concierge retaliates with a "technical difficulty" trap. |
| `OBJ_Side_Graffiti` | Leave Your Mark | Tag 5 walls with party graffiti. | Each crawler tags at least once. | None. |
| `OBJ_Side_Diary` | Dead Crawler's Diary | Find all pages of a lost crawler's diary. | Pages split across players' inventories; read together in a Safe Room. | Missed lore and a hint for a later floor. |
| `OBJ_Side_TasteTest` | Taste Test | Taste 3 floor-specific ingredients. | Each tester shares one buff with the party. | Poisoned. |
| `OBJ_Side_Outfit` | Dress Code | Wear a themed outfit set at the floor's end. | Whole party must match. | Bouncer blocks a shortcut. |
| `OBJ_Side_Karaoke` | Karaoke Night | Perform at the floor's karaoke machine. | Duets earn double Views. | Booed: morale debuff. |
| `OBJ_Side_EnvironmentalKill` | Stagecraft | Kill an elite using the environment. | Setup by one crawler, trigger by another. | None. |
| `OBJ_Side_BetOnYourself` | Bet on Yourself | Wager loot that you'll finish the main objective under par. | Wager pooled; one crawler holds the slip. | Lose the wager. |
| `OBJ_Side_KeepCandle` | Keep the Flame | Carry a candle to the exit without it going out. | Candle passes between players; wind and water threaten it. | Darkness spawn. |
| `OBJ_Side_ProtectEgg` | Fragile Cargo | Carry an egg unbroken to the Safe Room. | Egg hatches into a pet for its final carrier. | Broken egg; angry parent. |
| `OBJ_Side_TriviaShrine` | Trivia Shrine | Answer a shrine's questions about the floor. | Each crawler answers one; one wrong fails all. | Shrine curses the party. |
| `OBJ_Side_Bounty` | Bounty Board | Kill a posted bounty target. | Reward goes to the crawler who lands the last hit, unless shared at a Safe Room. | None. |
| `OBJ_Side_MapFragment` | Map Fragment | Find a fragment of next floor's map. | Fragment only readable by one class tag. | Go into the next floor blind. |
| `OBJ_Side_Heckler` | Silence the Heckler | Find and shut up an alien heckler drone. | Heckler targets the crawler with the fewest Views. | Morale debuff for the floor. |
| `OBJ_Side_SponsorDare` | Sponsor Dare | Do a sponsor's absurd dare (e.g. fight with a fish). | Dare-taker is chosen by sponsor. | Sponsor favor drops. |
| `OBJ_Side_PerfectStealth` | Ghost | Cross an area with zero detections. | Any detection fails it for all. | Bonus lost. |
| `OBJ_Side_Craft` | Field Craft | Craft an item from floor-only materials. | Materials split between players. | None. |
| `OBJ_Side_SaveDrone` | Save the Camera Crew | Protect a damaged camera drone until repaired. | Drone films whoever is closest; others guard. | Drone destroyed; Views lost. |
| `OBJ_Side_Hoarder` | Hoarder | Exit carrying 30+ junk items. | Junk weight shared through a party cart. | None. |

---

## 4. House Rule Modifiers (36)

Difficulty: ★ = mild … ★★★★★ = brutal. `Min Band` is the earliest band where it can roll.

| ID | Name | Category | Effect | Difficulty | Min Band |
|----|------|----------|--------|------------|----------|
| `MOD_LowGravity` | Moon Day | Physics | Jumps go higher, falls are slower; knockback ×2. | ★ | B1 |
| `MOD_SlipperyFloors` | Freshly Mopped | Physics | Reduced traction; dodges slide further. | ★ | B1 |
| `MOD_LaughTrack` | Laugh Track | Audience | Emotes and comedic kills earn bonus Views. | ★ | B1 |
| `MOD_AudienceLootVote` | People's Choice | Audience | Audience votes on each loot box's tier (can go up or down). | ★ | B1 |
| `MOD_Inflation` | Hyperinflation | Economy | Shop prices double each 20 minutes. | ★ | B1 |
| `MOD_SponsorTakeover` | Brought to You By | Audience | One sponsor runs the floor; their style earns ×3 Views. | ★ | B1 |
| `MOD_RunawayChests` | Shy Chests | Economy | Loot chests grow legs and flee. | ★ | B1 |
| `MOD_PacifistBonus` | Peace Dividend | Economy | Kills reduce loot; avoided encounters increase it. | ★ | B1 |
| `MOD_LightsOut` | Lights Out | Sensory | Floor is dark; only carried light sources work. | ★★ | B1 |
| `MOD_FriendlyFireX2` | Family Feud | Combat | Friendly fire damage doubled. | ★★ | B1 |
| `MOD_NoMap` | Lost the Plot | Sensory | No minimap or map. | ★★ | B1 |
| `MOD_TinyMode` | Honey, I Shrunk the Crew | Physics | Players are tiny; everything else normal size. | ★★ | B1 |
| `MOD_HardcoreHunger` | Snack Break | Survival | Hunger and thirst meters; empty meters drain HP. | ★★ | B2 |
| `MOD_WeatherEvent` | Severe Weather | Environment | Storms roll in: wind, rain, lightning. | ★★ | B2 |
| `MOD_BountyOnYou` | Wanted | Combat | One random crawler is marked; enemies prioritize them. Rotates every 10 min. | ★★ | B2 |
| `MOD_ProximityTether` | Buddy System | Co-op | Crawlers more than 30 m from all allies take damage over time. | ★★ | B2 |
| `MOD_MandatoryMusical` | It's a Musical | Combat | Enemies attack on the beat; abilities used on beat get a bonus. | ★★ | B2 |
| `MOD_NoHUD` | Unplugged | Sensory | HUD hidden; health shown only by character visuals. | ★★ | B2 |
| `MOD_ExplosiveCorpses` | Bad Shellfish | Combat | Enemies explode shortly after dying. | ★★ | B2 |
| `MOD_CursedCurrency` | Hot Money | Economy | Carrying gold slowly damages you; spend or bank it. | ★★ | B2 |
| `MOD_HotFloor` | The Floor Is Warm | Environment | Standing still for 3 s causes burning. | ★★ | B2 |
| `MOD_LivePolls` | Live Polls | Audience | Every 5 min the audience votes in a hazard. | ★★ | B2 |
| `MOD_SpectatorInvasion` | Fan Meet | Audience | Alien fans spawn; some give gifts, some want autographs (with claws). | ★★ | B2 |
| `MOD_GravityFlip` | Upside Down | Physics | Gravity flips every 5 minutes. | ★★★ | B2 |
| `MOD_SilentFloor` | Quiet on Set | Sensory | Sound attracts all enemies; voice chat goes proximity-only. | ★★★ | B2 |
| `MOD_EliteInfestation` | All-Star Cast | Combat | Elite spawn rate doubled. | ★★★ | B2 |
| `MOD_GlassCannon` | Glass Cannon | Combat | Everyone (players and enemies) deals and takes ×2 damage. | ★★★ | B2 |
| `MOD_MirrorMatch` | Copycats | Combat | Elites copy the last ability used near them. | ★★★ | B3 |
| `MOD_OneAbility` | Budget Cuts | Combat | Only one ability slot works, rerolled every 3 minutes. | ★★★ | B3 |
| `MOD_SwappedBodies` | Body Swap | Co-op | Crawlers swap characters every 10 minutes. | ★★★ | B3 |
| `MOD_Rewind` | Instant Replay | Time | Every 15 min the floor (not players) rewinds 60 seconds. | ★★★ | B3 |
| `MOD_DoubleCollapse` | Overtime | Time | Collapse timer halves when the boss dies. | ★★★ | B3 |
| `MOD_PermadeathPressure` | No Second Takes | Combat | Downed timer shortened to 10 s. | ★★★★ | B3 |
| `MOD_SuddenDeath` | Sudden Death | Time | Collapse timer at 50%; all loot box tiers +1. | ★★★★ | B3 |
| `MOD_OppositeDay` | Opposite Day | Combat | In random 10 s windows, healing hurts and damage heals. | ★★★★ | B3 |
| `MOD_ConciergeMoodSwing` | Mood Swing | Meta | Midway through, the Concierge replaces one other House Rule. | ★★★★ | B4 |

---

## 5. Floor Bosses (27)

| ID | Name | Bands | Theme affinity | Mechanic summary |
|----|------|-------|----------------|------------------|
| `BOSS_TheClog` | The Clog | B1 | Underworks | Grows by absorbing debris; players flush valves to break off chunks. |
| `BOSS_MiddleManagerMk2` | Middle Manager Mk II | B1, B2 | Cubicle Eternal | Summons temps, "delegates" damage to them; kill the temps to make him vulnerable. |
| `BOSS_HeadMannequin` | The Window Dresser | B1, B2 | Last Call Galleria | Only moves when not watched; party must keep eyes on it while hitting from behind. |
| `BOSS_HOAPresident` | The President of the Board | B1, B2 | Pleasant Acres | Passes new "bylaws" each phase that ban one ability type. |
| `BOSS_GnashingSwarmQueen` | The Gnashing Queen | B1, B2 | Any | A swarm that forms bodies; AoE splits it, single-target finishes it. |
| `BOSS_MascotPrime` | Mascot Prime | B1, B2 | Funland Gone Feral | Head comes off and fights separately; costume and wearer have separate health. |
| `BOSS_HostWithTwoFaces` | The Host With Two Faces | B1–B3 | Wheel of Misfortune | Spins a wheel each phase to pick its own moveset; players can rig the wheel. |
| `BOSS_ChefDeCarnage` | Chef de Carnage | B2, B3 | Kitchen Inferno | Cooks minions into buffs for itself; deny ingredients to weaken it. |
| `BOSS_DrownedChoir` | The Drowned Choir | B2, B3 | Drowned Cathedral | Many singers, one voice; silence each section in harmony order or they revive. |
| `BOSS_Purser` | The Purser | B2, B3 | The Long Crossing | Collects "fares" (buffs) from players; paying weakens you, refusing enrages it. |
| `BOSS_ChiefOfSurgery` | The Chief of Surgery | B2, B3 | St. Nowhere General | Operates on fallen minions to stitch together bigger ones. |
| `BOSS_OrchardMother` | The Orchard Mother | B2 | Witch Orchard | Grows fruit that bursts into curses; eat the right fruit to cleanse. |
| `BOSS_DuneLeviathan` | The Dune Leviathan | B2, B3 | Glass Dunes | Burrows under glass sand; lure it to cracked glass to expose it. |
| `BOSS_Warden` | The Warden | B2, B3 | Gen Pop | Locks crawlers in cells mid-fight; others must free them with stolen keys. |
| `BOSS_SporeMonarch` | The Spore Monarch | B2, B3 | Mycelium Court | Takes control of a crawler with spores; party must cleanse without killing. |
| `BOSS_Understudies` | The Understudies | B2–B4 | Any | A rival AI crew that copies the party's classes and fights as a team. |
| `BOSS_NannyEngine` | The Nanny Engine | B3 | Lullaby Nursery | Puts crawlers "to bed" (sleep); noise wakes them but enrages the boss. |
| `BOSS_PitBoss` | The Pit Boss | B3 | The House Always | Every attack is a bet; players choose odds before striking. |
| `BOSS_Archivist` | The Archivist | B2, B3 | Overdue Stacks | Blind and hunts by sound; fight in silence using visual signals. |
| `BOSS_StationMind` | Station Mind | B3, B4 | Halo Station Nine | Controls airlocks and gravity; disable subsystems while dodging vacuum. |
| `BOSS_PrimeCopy` | The Prime Copy | B3, B4 | Replication Plant | A fused copy of the whole party with all their abilities; reacts to whoever it copied last. |
| `BOSS_Horologist` | The Horologist | B3, B4 | Clockwork Citadel | Freezes time for one crawler at a time; others must break the gear holding them. |
| `BOSS_HoardWyrm` | The Hoard Wyrm | B3, B4 | The Hoard Within | Starts asleep; phase 1 is stealth (steal its "heart-coin"), phase 2 is a chase if you fail. |
| `BOSS_HonorableVerdict` | The Honorable Verdict | B3, B4 | Trial by Audience | Its attacks are "charges" from your deed logs; presenting evidence cancels them. |
| `BOSS_LanternBelow` | The Lantern Below | B4 | Pressure Deep | Huge angler that hunts light; turn off lights to hide, use flares to bait it. |
| `BOSS_ForgottenDeity` | The Forgotten One | B4 | Divine Retirement Home | Grows stronger with attention; crawlers who ignore it deal bonus damage. |
| `BOSS_ConciergeAvatar` | The Concierge, Live | B4 (floor 12) | Backstage | The host itself. Rewrites rules each phase; uses recast bosses from this season. |

---

## 6. Example Seasons (Randomizer Output)

Notation: House Rules show ★ total versus band budget. "—" in Boss means the 60% boss roll failed.

### 6.1 Season A — WorldSeed `1048577` (4 players, Intermission on 7)

| Floor | Band | Theme | Layout | Main | Sides | House Rules (★/budget) | Boss |
|-------|------|-------|--------|------|-------|------------------------|------|
| 1 | B1 | `FLR_Underworks` | Maze | `FindExit` | `SecretRoom` | `LightsOut` (2/3) | `BOSS_TheClog` |
| 2 | B1 | `FLR_EndlessReception` | Hub | `Investigate` | `MysteryMeal` | `LaughTrack` (1/3) | — |
| 3 | B1 | `FLR_WheelOfMisfortune` | Arena | `Gauntlet` | — | `AudienceLootVote` (1/3) | `BOSS_HostWithTwoFaces` |
| 4 | B2 | `FLR_GlassDunes` | OpenZone | `Hunt` | `ProtectEgg` | `HardcoreHunger`, `WeatherEvent` (4/5) | `BOSS_DuneLeviathan` |
| 5 | B2 | `FLR_GenPop` | Hub | `Rescue` | `ArmWrestle`, `Recruit` | `BountyOnYou` (2/5) | — |
| 6 | B2 | `FLR_TaxidermyManor` | Nested | `Heist` | `DestroyCameras`, `PerfectStealth` | `SilentFloor`, `SlipperyFloors` (4/5) | `BOSS_Understudies` |
| 7 | — | `FLR_GreenRoom` | Hub | *Intermission* | — | — | — |
| 8 | B3 | `FLR_ClockworkCitadel` | Vertical | `Ascend` | `TriviaShrine` | `GravityFlip`, `Rewind` (6/7) | — |
| 9 | B3 | `FLR_LullabyNursery` | Maze | `Purge` | `KeepCandle` | `LightsOut`, `PermadeathPressure` (6/7) | `BOSS_NannyEngine` |
| 10 | B4 | `FLR_TrialByAudience` | Hub | `Election` | `Heckler` | `LivePolls`, `GlassCannon` (5/10) | `BOSS_HonorableVerdict` |
| 11 | B4 | `FLR_PressureDeep` | Vertical | `RestorePower` | `SaveDrone` | `SilentFloor`, `HardcoreHunger`, `EliteInfestation` (8/10) | `BOSS_LanternBelow` |
| 12 | B4 | `FLR_Backstage` | Nested | `BossRush` | — | `ConciergeMoodSwing`, `DoubleCollapse` (7/10) | `BOSS_ConciergeAvatar` |

*Read:* A classic arc: grimy start, game-show class roll, survival and stealth in the middle, horror at 9, a courtroom that judges your season, and the true finale.

### 6.2 Season B — WorldSeed `77031` (3 players, Intermission on 6)

| Floor | Band | Theme | Layout | Main | Sides | House Rules (★/budget) | Boss |
|-------|------|-------|--------|------|-------|------------------------|------|
| 1 | B1 | `FLR_CubicleEternal` | Maze | `FindExit` | `PhotoOp` | `Inflation` (1/3) | `BOSS_MiddleManagerMk2` |
| 2 | B1 | `FLR_CanopyRot` | OpenZone | `ScavengerHunt` | `PetMonster` | `LowGravity` (1/3) | — |
| 3 | B1 | `FLR_FunlandFeral` | Hub | `Shepherd` | `Graffiti` | `SponsorTakeover` (1/3) | `BOSS_MascotPrime` |
| 4 | B2 | `FLR_KitchenInferno` | Arena | `Gauntlet` | `TasteTest` | `HotFloor` (2/5) | `BOSS_ChefDeCarnage` |
| 5 | B2 | `FLR_StNowhere` | Linear | `Rescue` | `Diary` | `ExplosiveCorpses`, `NoHUD` (4/5) | — |
| 6 | — | `FLR_GreenRoom` | Hub | *Intermission + subclass roll* | — | — | — |
| 7 | B3 | `FLR_HouseAlways` | Hub | `Tribute` | `BetOnYourself` | `CursedCurrency`, `MirrorMatch` (5/7) | `BOSS_PitBoss` |
| 8 | B3 | `FLR_KiteArchipelago` | Archipelago | `Build` | `MapFragment` | `WeatherEvent`, `GravityFlip` (5/7) | — |
| 9 | B3 | `FLR_OverdueStacks` | Maze | `Infiltrate` | `PerfectStealth` | `SilentFloor`, `OneAbility` (6/7) | `BOSS_Archivist` |
| 10 | B4 | `FLR_ReplicationPlant` | Linear | `Sabotage` | `DestroyCameras` | `SwappedBodies`, `EliteInfestation` (6/10) | `BOSS_PrimeCopy` |
| 11 | B4 | `FLR_EventHorizonLounge` | Loop | `Survive` | `KeepCandle` | `Rewind`, `SuddenDeath`, `SpectatorInvasion` (9/10) | `BOSS_Understudies` |
| 12 | B4 | `FLR_HoardWithin` | Nested | `Heist` | — | `SilentFloor`, `ConciergeMoodSwing` (7/10) | `BOSS_HoardWyrm` |

*Read:* `FLR_Backstage` did not roll, so the finale is a stealth heist on a sleeping wyrm. Lighter opening (comedy-heavy), harder back half.

### 6.3 Season C — WorldSeed `902114` (solo player, Intermission on 7)

| Floor | Band | Theme | Layout | Main | Sides | House Rules (★/budget) | Boss |
|-------|------|-------|--------|------|-------|------------------------|------|
| 1 | B1 | `FLR_MallAfterHours` | Hub | `ScavengerHunt` | `Outfit` | `RunawayChests` (1/3) | `BOSS_HeadMannequin` |
| 2 | B1 | `FLR_PleasantAcres` | Hub | `Election` | `LoveLetter` | `LaughTrack` (1/3) | — |
| 3 | B1 | `FLR_PuzzleboxHotel` | Nested | `Puzzle` | `TriviaShrine` | `FriendlyFireX2`* (2/3) | `BOSS_GnashingSwarmQueen` |
| 4 | B2 | `FLR_MyceliumCourt` | OpenZone | `Negotiate` | `Recruit` | `LivePolls` (2/5) | — |
| 5 | B2 | `FLR_WhiteoutExpedition` | OpenZone | `Escort` | `ProtectEgg` | `HardcoreHunger`, `ProximityTether`* (4/5) | — |
| 6 | B2 | `FLR_DrownedCathedral` | Vertical | `Ritual` | `KeepCandle` | `LightsOut`, `SlipperyFloors` (3/5) | `BOSS_DrownedChoir` |
| 7 | — | `FLR_GreenRoom` | Hub | *Intermission* | — | — | — |
| 8 | B3 | `FLR_LovebaitVilla` | Hub | `Broadcast` | `Karaoke` | `MandatoryMusical`, `BountyOnYou` (4/7) | — |
| 9 | B3 | `FLR_SlagWorks` | Linear | `Sabotage` | `Craft` | `HotFloor`, `GlassCannon` (5/7) | `BOSS_Understudies` |
| 10 | B4 | `FLR_TabletopKingdom` | Arena | `Race` | `Bounty` | `OneAbility`, `SpectatorInvasion` (5/10) | `BOSS_Understudies`** |
| 11 | B4 | `FLR_MotelRewind` | Loop | `Investigate` | `Diary` | `Rewind`, `NoHUD`, `PermadeathPressure` (9/10) | `BOSS_Horologist` |
| 12 | B4 | `FLR_RetiredGods` | Hub | `Tribute` | — | `SponsorTakeover`, `ConciergeMoodSwing`, `GlassCannon` (8/10) | `BOSS_ForgottenDeity` |

\* **Solo substitution:** co-op-only modifiers (`FriendlyFireX2`, `ProximityTether`, `SwappedBodies`)
and co-op twists are swapped for their solo variant at runtime (e.g. `ProximityTether` → tethered to a
companion pet). The table shows the rolled row; the save stores both.
\** **Bug caught by the Season Validator:** the same boss on floors 9 and 10. Rule added: *no repeat
boss within a season* (except recast bosses on `FLR_Backstage`). Floor 10 re-rolls (Boss
stream only) and lands on `BOSS_StationMind`. Example kept on purpose to show why the Validator exists.

---

## 7. Content Targets

| Content | Count now | Target for first playable season | Target for 1.0 |
|---------|-----------|----------------------------------|----------------|
| Themes | 46 | 14 (enough for one varied season + spares) | 60+ |
| Layout archetypes | 9 | 4 | 9 |
| Main objectives | 32 | 12 | 40 |
| Side objectives | 31 | 15 | 50 |
| House Rules | 36 | 12 | 50 |
| Bosses | 27 | 6 | 35 |

Build the **cheapest themes first** (re-skin heavy, mechanic light): `FLR_Underworks`,
`FLR_CubicleEternal`, `FLR_MallAfterHours`, `FLR_WheelOfMisfortune`, `FLR_GlassDunes`, `FLR_GreenRoom`.

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | 12-floor season in four bands, Intermission on 6 or 7 | Matches CoreLoop's suggestion; mid-season breather for friend groups |
| 2026-12-19 | Six-layer roll with one random stream per layer | Adding content doesn't reshuffle existing saves |
| 2026-12-19 | House Rules use a ★ budget per band | Keeps difficulty scaling predictable without fixed lists |
| 2026-12-19 | No repeat boss per season (Validator rule) | Caught in example Season C |

## Open Questions

- Should players see the whole season's theme list up front (a "season trailer"), only the next floor, or nothing? Suggest: next floor's *mood* only, revealed in the Safe Room.
- Do co-op twists stay on with 2 players, or only with 3+? Some (e.g. "two levers") are fine; others need a per-twist `MinPlayers` field.
- Should the party get a vote to veto one theme per season (spending a rare token)?
- How much does the Concierge's mood (see [DungeonAI.md](DungeonAI.md)) bend theme weights? Too much makes seasons feel scripted.
- `FLR_ColdRacks` and `FLR_Backstage` both expose the Concierge's internals; do they conflict if both roll in one season? Possibly make them mutually exclusive.
- `FLR_TrialByAudience` and `FLR_QuizColosseum` read the deed log and Confessional clips; need a privacy-safe rule for voice clips from friends.
- This file (~690 lines) is already past the ~600-line split guideline in the Docs README. Next pass: split into `FloorThemes.md`, `FloorObjectives.md`, `FloorModifiers.md` and `FloorBosses.md`, keeping this file as the randomizer spec.
