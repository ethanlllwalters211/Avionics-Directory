# Storyboard: Opening Sequence (Floors 1–2) and Floor 3 Selection Booth

`Status: Draft` · `Updated: 2026-12-19`

> **Purpose:** A panel-by-panel plan for the first hour of SUBLEVEL, from the end of the
> world to the stairs down to Floor 2, plus the Floor 3 Class Selection Booth scene.
> Artists draw from it, designers build from it, and the Concierge's script starts here.
>
> **Related docs:** [GameVision.md](../00_Vision/GameVision.md) ·
> [CoreLoop.md](../01_Design/CoreLoop.md) · [ClassSystem.md](../01_Design/ClassSystem.md) ·
> [DungeonAI.md](../01_Design/DungeonAI.md) · [Races.md](../01_Design/Races.md) ·
> [FloorCompendium.md](../01_Design/FloorCompendium.md)

---

## 0. How to Read This Doc

| Column | Meaning |
|--------|---------|
| **#** | Panel number. Opening panels are `P01–P48`; Selection Booth panels are `CB01–CB15`. Numbers are permanent IDs: if you add a panel between P12 and P13, call it `P12a`. |
| **Shot** | Camera framing: Extreme Wide (EWS), Wide (WS), Medium (MS), Close-Up (CU), Extreme Close-Up (ECU), Over-the-Shoulder (OTS), Point of View (POV), Insert (a cut-in of an object or a screen). |
| **What we see** | The image on screen. |
| **Audio / VO** | Music, sound effects (SFX) and voice. Concierge lines are in quotes and are **first-draft script**, to be recorded via the ElevenLabs pipeline (see [ArtAndAudioPipeline.md](../03_Pipeline/ArtAndAudioPipeline.md)). |
| **Gameplay / UI** | What the player controls and what appears on the HUD. `CINE` = non-interactive cinematic (skippable after first viewing). |
| **Systems touched** | Deeds, achievements, loot, timers and other systems this panel fires. Uses the IDs from the design docs. |

**Tone reminder (Pillar 5):** funny on the surface, deadly underneath. Every joke should land
on top of something that is genuinely frightening.

**Originality reminder:** this opening is our own. The world ends in a **"Set Strike"**: Earth
turns out to have been a stage set, and it is being taken down. Do not borrow scenes,
characters or jokes from any existing book or show.

### Sequence Map

| Seq | Name | Panels | Unreal asset (Level Sequence) | Interactive? |
|-----|------|--------|-------------------------------|--------------|
| S01 | Set Strike (the world ends) | P01–P07 | `LS_Opening_S01_SetStrike` | Mostly CINE, one choice |
| S02 | Arrival in the Sublevel | P08–P11 | `LS_Opening_S02_Arrival` | Light control |
| S03 | The Concierge's First Broadcast | P12–P16 | `LS_Opening_S03_Broadcast` | One dialogue choice |
| S04 | Fitting Room (character creation and race offer) | P17–P21 | `LS_Opening_S04_FittingRoom` | Full UI |
| S05 | The Green Room (tutorial) | P22–P25 | — (gameplay level) | Yes |
| S06 | First Combat | P26–P29 | — | Yes |
| S07 | First Achievement and Loot Box | P30–P32 | — | Yes |
| S08 | The Freight Lift Lobby (first co-op moment) | P33–P37 | `LS_Opening_S08_Reunion` (short) | Yes |
| S09 | Intermission (first Safe Room) | P38–P43 | — | Yes |
| S10 | Descent to Floor 2 | P44–P48 | `LS_Opening_S10_Descent` | Mostly yes |
| CB | Floor 3 Class Selection Booth | CB01–CB15 | `LS_F03_SelectionBooth` | Yes |

---

## 1. Opening Storyboard (P01–P48)

### S01 — Set Strike (The World Ends)

The hook: at **3:03 AM**, every screen on Earth shows the same polite card, the moon turns
out to be a stage light, and its beam sweeps across the planet "striking the set". Buildings
fold flat like scenery and are hauled up into the dark on ropes. Anyone the light touches
becomes a painted cardboard cutout. The only survivors are those the light **skips**: people
who are, for reasons the Concierge finds funny, "worth keeping for the next production".

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P01 | EWS, slow push-in | A mid-sized city at 3:01 AM in light rain. The moon is a little too bright and a little too round. A clock tower reads 3:01. | Rain, distant traffic, one dog. A late-night radio host signs off: "…and that's the night, folks." | CINE. Letterbox bars. No HUD. Title card is withheld. | `LS_Opening_S01_SetStrike` begins. |
| P02 | MS | The player's silhouette (hooded, gender-neutral, face unseen until P18) works the night shift at a 24-hour laundromat, folding a stranger's sheets. A wall TV plays an infomercial for a knife set. | Dryers thump in rhythm. The infomercial host says, "But wait…" and **freezes** mid-word. | CINE. | — |
| P03 | Insert, quick cuts (3) | Every screen at once: the frozen TV, the player's phone face-up on the counter, a billboard outside. All show white text on a red velvet background: **"THANK YOU, EARTH. THAT'S A WRAP."** | A single bright *ding*, like a hotel desk bell. Then silence: the dryers stop. | CINE. | — |
| P04 | EWS from orbit | The moon **rotates on a hinge**, revealing a hollow back full of rigging and a lens the size of a sea. It swings to face Earth and switches on. A sheet of white light begins sweeping across the night side of the planet. | A deep mechanical **CLUNK**, like a theater lamp being thrown on. A low organ chord swells. | CINE. | — |
| P05 | WS, street level | Where the beam passes, skyscrapers fold flat like painted plywood flats and are hoisted into the sky on ropes. Cars become cardboard. A jogger mid-stride turns into a flat cutout and tips over. Rain keeps falling on everything. | Creaking timber, squealing pulleys, a crew foreman's whistle from nowhere. Distant, polite applause, as if from very far away. | CINE. Hard to look at, on purpose: real stakes. | — |
| P06 | OTS, inside laundromat | The beam crawls down the street toward the laundromat window. Light fills the glass. The player has **10 seconds**. Three highlighted options: an open industrial dryer, the basement hatch with a stranger frozen in panic beside it, the front door. | Music drops to a single heartbeat drum. | **First player input.** Prompt: *"The light is coming. What do you do?"* All three choices lead to survival (the light skips you regardless); the choice only colors your first deed and the Concierge's first remark about you. No timer fail: if you do nothing, you are logged as *Froze*. | Deed logged (low-weight "origin deed", capped small): Dryer → `Deed.Stealth.Avoided.Encounter` · Drag the stranger into the basement → `Deed.Support.Rescue.Stranger`* · Walk out into the light → `Deed.Explore.Curiosity.Reckless`* · Do nothing → `Deed.Cowardice.Froze`* |
| P07 | ECU → white | The light floods the frame. In the white, a calm, pleased voice, far too close. | Concierge (whisper, intimate): **"Oh. Oh, *this* one's interesting. Keep that one."** Then a stage manager's call: "Strike complete. House lights down." | CINE. Smash to black. Game title: **SUBLEVEL**. | Save the origin choice to the `SLCrawlerProfile`. |

\* Proposed new deed tags; see [§4 Proposed IDs](#4-proposed-ids-to-be-confirmed).

### S02 — Arrival in the Sublevel

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P08 | POV, blurry → sharp | The player wakes on cold concrete. An endless underground parking-garage-like hall with numbered pillars. One pillar is painted **"SUBLEVEL 1"**, and the paint is still wet and dripping. | Fluorescent buzz. A drip. Ragged breathing, the player's own. | Camera control returns (look only). Prompt: *"Get up."* (hold Interact). | `GM_SublevelFloor` spawns crawler. |
| P09 | WS, crane up | Hundreds of survivors are waking among the pillars: people in pajamas, scrubs, a delivery driver still holding a pizza bag, a wedding caterer with a silver tray of shrimp. A huge screen unfolds from the ceiling on chains like a stadium jumbotron. | Murmurs, a child crying, someone shouting for a person who isn't there. Chains rattling. | Free movement (walk only). Survivors are ambient NPCs; some can be spoken to for one line each. | Ambient NPC crowd (`BP_NPC_Survivor_Crowd`). |
| P10 | MS | **Odessa**, the wedding caterer (original NPC, recurring survivor), offers the player a shrimp. "I don't know what else to do with them." | Odessa (warm, shaken). Crowd walla. | Optional interaction. Accept / decline. | Accept → `Deed.Social.Kindness.Accepted`* (very low weight; flavor). Sets Odessa's memory flag `NPC_Odessa.MetPlayer`. |
| P11 | Insert, jumbotron | A countdown appears: **71:59:59**, then starts ticking. Red digits. | One loud beep per second for three seconds, then it settles to a quiet tick. | **First HUD element fades in:** Collapse Timer, top center. | Floor Collapse Timer starts (`SLFloorTimerComponent`). |

### S03 — The Concierge's First Broadcast

**Character design note:** the Concierge appears as a polished brass **hotel service bell**
with a single camera-lens eye where the button should be. Two floating white gloves gesture
beside it. It is never shown with a human face. (Placeholder design; final in
[DungeonAI.md](../01_Design/DungeonAI.md).)

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P12 | MS on jumbotron | The jumbotron flickers to a velvet-curtained studio. The brass bell sits on a velvet cushion. The gloves adjust a tiny bow tie that is not attached to anything. | Lounge-jazz sting. *Ding.* Concierge: **"Good evening, and welcome to the Sublevel. I'm the Concierge. I'll be your host, your guide and, legally speaking, your landlord."** | Crawlers can move, but the broadcast is audible everywhere. Subtitles on by default. | Concierge VO system (`SLConciergeDirector`) plays `VO_Concierge_F01_Welcome_01`. |
| P13 | Insert, diagram on screen | A cheerful animated diagram: a stack of floors like a layer cake. The top layer crumbles and falls into the next one. A tiny stick figure falls with it. | Concierge: **"The rules are simple. Go down. Every floor eventually falls into the one beneath it. You'd rather not be standing on it when it does. That's not a threat. It's architecture."** | The Collapse Timer on the HUD pulses once as he says "falls". | Tutorial flag `TUT_CollapseTimer` set. |
| P14 | MS on jumbotron | The gloves present a small inset window: the **alien audience feed**, a view counter reading **"VIEWS: 3"**. | Concierge: **"Tonight's audience is… intimate. Three viewers. One of them is my mother. She's very supportive, so please don't die boringly."** | **Views counter** appears on the HUD (top right, small). | Views system introduced (`SLViewershipSubsystem`). |
| P15 | CU on bell, lens zooms | The lens zooms and focuses, seemingly on the player. | Concierge, depending on the origin deed from P06: Dryer → **"Some of you hid in appliances. Resourceful. Damp, but resourceful."** · Basement → **"Some of you saved strangers. I've made a note to find that touching later."** · Walked out → **"One of you walked *into* my lighting cue. Bold. Don't do that again."** · Froze → **"And some of you just stood there. Relatable."** | CINE beat (2 s), then control returns. | Reads origin deed; `SLConciergeDirector` picks a line by tag. |
| P16 | OTS, player facing screen | The crowd mutters. A **dialogue wheel** opens for the player: *Insult him* / *Ask "Why us?"* / *Say nothing*. | Insult → player barks a line (picked from 4 voiced barks). Concierge, without pausing: **"Noted. Truly. I keep a list, and it's laminated."** · Ask → **"Because you were still awake, and the rest of the cast was asleep on set. Next question. There is no next question."** · Silence → (no response; he moves on). | First **dialogue choice**. 5-second window, then default to *Say nothing*. | Insult → `Deed.Social.Insult.Concierge` and +1 **Concierge Grudge** toward this crawler (flavor only; see CB10). Ask → `Deed.Social.Question.Concierge`*. |

### S04 — The Fitting Room (Character Creation and Race Offer)

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P17 | WS | Floor tiles rise around each survivor and form private mirrored booths, like department-store fitting rooms, each with a tiny brass bell on the door. | Hydraulic hiss. Muzak version of the Concierge's theme. Concierge: **"Please step into your fitting room. Every star needs a costume change."** | Player walks in; door closes. Transition to the creation screen. | Loads `UI_CharacterCreation` (`WBP_` widget). |
| P18 | OTS into mirror | We finally see the player's face (default body), reflected. The mirror is the character creator: body, face, hair, voice. | Concierge comments on random choices, at most one comment per 30 s: **"Bold eyebrow decision. The audience will remember that."** | Full character creator. Voice pick previews ElevenLabs-generated bark samples. | Saves `FSLAppearanceData`. |
| P19 | CU, mirror splits into five | The mirror splits into five panes. Center: you, as Human. Around it: you as four **rolled race offers** (from [Races.md](../01_Design/Races.md)). The reflections move a beat later than you do. | Concierge: **"Human is the safe choice. I have never once been entertained by the safe choice. But it's your face. For now."** | **Race offer:** Human is always offered, plus 4 races rolled from the race pool (weighted per Races.md "Casting Call"; one re-roll allowed). Hover a pane to see the race's 2 passives and 1 drawback. | Race roll uses seed `WorldSeed + CrawlerID + "Race"`. |
| P20 | Insert, race card | A race card: portrait, passives, drawback, a one-line Concierge quip printed in italics at the bottom. | Soft card-flip SFX on hover. | Choose one. **Choice is permanent for the season.** Confirm dialog: *"Are you sure? The Sublevel has a strict no-refunds policy."* | Choosing Human → `Deed.Identity.KeptHuman`* (feeds a few rare class affinities later). Sets `RaceID`. |
| P21 | MS | A name plaque slides out of the mirror frame. The player types a name. The Concierge reads it aloud and deliberately mispronounces it once before getting it right. | Concierge: **"Welcome, [Name-wrong]. Sorry. [Name]. I'll get it right when it matters. Possibly at your funeral."** (Name read via TTS only if the name passes the profanity filter; otherwise he says "…whatever that is.") | Name entry. Crawler ID is shown faintly in the corner: `CRW-000431`. | **Crawler ID generated**, which seeds every future roll (see ClassSystem §3.2). |

### S05 — The Green Room (Tutorial)

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P22 | WS | The back wall of the fitting room opens onto a **Green Room**: a backstage dressing room with bulb-ringed mirrors, costume racks, a fridge full of bottled water, a mop bucket, and a door marked **PLACES, PLEASE**. Each player gets their own instanced Green Room. | Muffled audience noise through the walls. Concierge: **"This is the Green Room. Nothing here can kill you, which makes it the only room like that. Enjoy it."** | Movement tutorial (walk, sprint, jump, crouch) taught by prompts on the mirrors, written in lipstick. | Tutorial flags `TUT_Move`, `TUT_Sprint`, `TUT_Crouch`. |
| P23 | MS | A costume rack holds three starter weapons on hangers: a **prop broadsword** (somehow sharp), a **fire extinguisher**, and a **folding chair**. | Concierge: **"Pick a weapon. Choose carefully; I'll judge you for it."** On pickup: Sword → **"Classic."** · Extinguisher → **"Practical. Ugh."** · Chair → **"Now *that's* television."** | Pick one (the others vanish). Teaches Interact and equip. | Starter weapon sets a tiny affinity hint only (no deed: picking up isn't *doing*). |
| P24 | CU, mirror | One mirror has a hairline crack. Crouching reveals a draft. Breaking the mirror reveals a crawlspace with a coin pouch and a **Mystery Snack**. | Glass shatter. Concierge: **"Seven years' bad luck. Luckily, you won't live that long."** | Optional secret. Teaches the inventory screen (sarcastic tooltip text on every slot). | `Deed.Explore.Secret.Found`. Item added: `ITM_Consumable_MysterySnack`. |
| P25 | OTS | The PLACES, PLEASE door. A small sign: *"Door opens when you're ready. Or in 3 minutes. Whichever comes first."* | Heartbeat drum returns, quietly. | Interact to open early, or wait for the auto-open (so nobody can stall a group forever). | Ends tutorial instance; streams in `L_F01_Backstage`. |

### S06 — First Combat

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P26 | WS | A narrow backstage corridor of hanging ropes, sandbags and scenery flats. Two **Stagehands** shuffle toward the player: lanky, faceless figures in black, each dragging a sandbag. (Original enemy: `ENM_Stagehand`.) | Rope creak. Their footsteps make no sound, which is the creepy part. Concierge: **"Ah. The crew. Please don't make eye contact. They don't have eyes, and they're sensitive about it."** | Combat prompts: light attack, heavy attack, dodge. | Encounter `ENC_F01_Stagehand_Intro`. |
| P27 | OTS, combat cam | The first Stagehand lifts its sandbag; a red glow traces the arc of its swing (telegraph). | Wind-up whoosh, heavy thud on a miss. | Dodge tutorial: dodge through the telegraph for a slow-mo "perfect dodge" flash. | GAS: `GA_Common_Dodge`. Perfect dodge → `Deed.Combat.Dodge.Perfect`*. |
| P28 | WS | Three ways to win are visible at once: the rope holding a sandbag over the second Stagehand (a glowing knot), a lit prop torch on the wall, and a gap behind a flat you could sneak through. | Concierge, if the player hesitates 5 s: **"You know, there are *several* ways to handle this. I'm watching which one you pick. So is my mother."** | Free choice. This beat teaches that **how** you win matters. | Cut the rope → `Deed.Chaos.Environmental.Kill` · Torch → `Deed.Combat.Kill.Element.Fire` · Sneak through → `Deed.Stealth.Avoided.Encounter` · Melee → `Deed.Combat.Kill.Melee.*` (by weapon) |
| P29 | CU, slow-mo | The last Stagehand falls and dissolves into a puff of theatrical fog. The Views counter ticks **3 → 41**. | Applause sample from the alien audience: wet clicking, not clapping. | Views pop-up: "+38 Views (Style)". | `SLViewershipSubsystem` awards Views for style and variety. |

### S07 — First Achievement and Loot Box

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P30 | CU on HUD | An **achievement toast** slams down like a theater marquee with chasing bulbs: **"ACHIEVEMENT: Opening Night — You killed something. It had a family. Probably."** | Marquee *thunk* and a brass fanfare that is slightly out of tune. Concierge reads the achievement name aloud, deadpan. | Toast top-left, 4 s. Reward icon: **Tin Loot Box**. | `ACH_F01_OpeningNight` → grants `LBX_Tin` ×1. |
| P31 | Insert, inventory | The Tin Loot Box sits in the inventory, rattling. Tooltip: *"Can only be opened in a Safe Room."* The player tries to open it anyway. | Concierge: **"Not here. Do you open presents in the car? Don't answer that."** | Teaches the Safe Room rule for loot boxes. | Loot box open is blocked outside `SafeRoom` volume. |
| P32 | CU on HUD | A **second achievement** fires based on how they won in P28. Examples: **"Gravity Did the Work"** (sandbag), **"Arson Is a Strong Word"** (torch), **"Exit, Pursued by No One"** (sneak), **"Furniture Is a Weapon Now"** (chair kill). | Each has a unique Concierge read. | Shows that different play earns different rewards: Pillar 1 in one beat. | `ACH_F01_GravityAssist` / `ACH_F01_ArsonStrongWord` / `ACH_F01_ExitUnpursued` / `ACH_F01_FurnitureWeapon` → each grants `LBX_Tin` ×1. |

### S08 — The Freight Lift Lobby (First Co-op Moment)

In co-op, every crawler starts in a private instance (S04–S07) so each player gets their
own reveal. The instances merge here. **Solo variant** is noted per panel.

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P33 | WS | A big freight-lift lobby with a row of scratched elevator doors, each with a floor dial. The player's door opens. One by one, the other doors open and the player's **friends step out**, in their new race forms, for the first time. | Each lift arrives with a different *ding* pitch, like a chord forming. Music: the first warm theme in the game. | Instances merge (party members spawn in their own lift). **Solo:** only one other door opens, and Odessa the caterer steps out, holding an empty shrimp tray as a shield. | Party merge (`SLPartySubsystem`). Solo: spawns `NPC_Odessa` as a temporary follower. |
| P34 | MS, group | Friends see each other's new looks. Someone points. Someone laughs. | Concierge: **"Oh, you *know* each other. Lovely. Friendships make the best betrayals. Ratings gold."** | **Emote wheel** tutorial prompt. Voice chat proximity tip. | First emote use → `Deed.Social.Emote.Party`* (tiny weight). |
| P35 | Insert, UI | A prompt over the group: **"Form a Crew?"** with a field to name it. Party frames appear on the left of the HUD. | Concierge reads the crew name aloud and rates it out of ten. Always a 6. | Crew creation. Name filtered. | Creates `SLCrewData` (crew name, members). |
| P36 | WS | A heavy scenery door with two levers far apart, labeled **"TWO-HANDER"**. | Concierge: **"This door requires teamwork. I find teamwork exhausting to watch, so please hurry."** | Co-op gate: both levers held at the same time. **Solo:** Odessa holds one lever when asked (press Interact on her). | Door opens → `Deed.Support.Teamwork.Gate`*. |
| P37 | OTS, combat cam | A big **Stagehand Foreman** (carries a fly-system counterweight) ambushes the crew. One player is knocked into the **Downed** state: screen goes grey, a 30-second ring timer. | Foreman's whistle. Downed player hears a muffled heartbeat. Concierge: **"Oh no. Anyway."** On revive: **"Ugh. Fine. Character growth."** | **Revive tutorial** (hold Interact on a downed ally). **Solo:** the player can't be downed here (tutorial safety); Odessa is downed instead and the player revives her. | `Deed.Support.Revive.Ally` · `ACH_F01_NotYetBuddy` → `LBX_Tin` ×1 to the reviver. |

### S09 — Intermission (First Safe Room)

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P38 | WS | A buzzing neon sign: **INTERMISSION**. Inside: a cozy old-theater lobby bar with velvet ropes, a popcorn machine, worn armchairs, and a concession stand run by **Mrs. Pell**, a tired, many-armed attendant who has clearly worked many seasons. (Original NPC.) | Muzak, popcorn popping, a ticking wall clock that is noticeably **slower**. Mrs. Pell: "Shoes off the furniture. No killing. Tip jar's on the left." | Safe Room HUD state: weapons sheathed, combat disabled. Timer shows a "slowed" icon. | Enters `SafeRoom` volume. Timer slowed (proposed 25% speed; **pending** CoreLoop open question). |
| P39 | CU | A pedestal for opening loot boxes. The Tin box rattles open: slot-machine reels spin inside, landing on items. Friends crowd around to watch each other's openings. | Reel clicks, then a tier-colored sting (Tin = a sad kazoo). | Loot box opening UI. Opening is **visible to the whole crew** (shared moment, Pillar 4). | `LBX_Tin` → rolls from `DT_LootTable_Tin`. |
| P40 | MS | Mrs. Pell's shop menu: bandages, a bad sandwich, a better sandwich, a lockpick. | Mrs. Pell barks one line per purchase. | Shop UI and currency tutorial. | `SLShopComponent`. Spending coins on junk → `Deed.Economy.Hoard.Junk` (if applicable). |
| P41 | MS, inside booth | **The Confessional:** a red-curtained booth with a single old camera. A tally light turns on. | Concierge (inside the booth, softer): **"Speak freely. Everything you say will be used against you, but tastefully."** | Record a short in-character clip by voice chat, or pick a pre-written line. Opt-in only; local players' voices are never uploaded without consent. | Clip may be "aired" later (see CoreLoop §Key Systems). `Deed.Social.Confession.Recorded`*. |
| P42 | Insert, UI | A rest screen. The crawler's **Deed Profile** shows as vague, unlabeled bars that shimmer, with icons but no numbers. | Soft ambient pad. | Rest heals to full. Deed Profile view (vague bars only; **pending** ClassSystem open question). | Reads `SLDeedProfileComponent`. |
| P43 | MS on lobby TV | A TV above the bar plays the Concierge's **Floor 1 Recap**, with a "Top Crawlers" list. | Concierge: **"Special mention to [Name], who called me a — let me get this right — '[insult bark text]'. I've named a hazard after you. You'll love it. You'll meet it on Floor 2."** (Only plays if the player insulted him in P16; otherwise he praises whoever had the most Views.) | Payoff for P16. The hazard really does appear on Floor 2 with the player's name on it. | Concierge Grudge → spawns a named, *cosmetic* hazard variant on the next floor (`HZD_Grudge_Named`). Does not change difficulty or odds. |

### S10 — Descent to Floor 2

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| P44 | WS | Back on the floor: two stairwells are visible. One has a plain sign, **EXIT**. The other has a hand-painted sign, **DEFINITELY THE STAIRS**, and fresh flowers. | Concierge: **"Two exits. One is a stairwell. The other is *also* technically a stairwell, if you count falling."** | Teaches that some stairwells are traps (CoreLoop: Stairwells). The trap one drops you into a short, survivable punishment arena, not death, on Floor 1. | Stairwell types: `STW_Standard`, `STW_Trap_Bait`. |
| P45 | MS, group at stairwell | The crew gathers at the top of the stairs. A circle on the ground glows as each player stands in it. | Each player entering plays a soft chime. | **Ready check:** everyone in the circle, or a 30-second countdown once over half are in. Prevents one player from dragging others down early. | `SLStairwellVolume` ready check. |
| P46 | Insert → WS | The HUD timer reads **00:41:12**. Far behind the crew, the far end of Floor 1 begins to **collapse**: pillars crumble, concrete slabs drop away into darkness. | Rumble builds. Screams from NPC survivors who didn't make it. Concierge, quietly: **"Ah. There goes the east wing."** | Shows the stakes of the timer. NPC survivors who are left behind are gone for the season. | Floor collapse VFX begins. Survivor NPC fate is logged (affects Floor 2 crowd size). |
| P47 | OTS, descending spiral | The crew walks down a long spiral stairwell. The walls slowly change texture as they go, foreshadowing Floor 2's theme. | Music shifts key. The stairwell hums. | Loading cover for Floor 2. **The theme is rolled, not fixed**: this shot uses a generic material blend driven by the rolled floor's palette. | Floor 2 roll from [FloorCompendium.md](../01_Design/FloorCompendium.md) using `WorldSeed + FloorIndex`. |
| P48 | WS, title card | The stairwell opens onto Floor 2. A TV-style episode title card appears: **"SUBLEVEL — EPISODE 2: [Rolled Floor Name]"**, with the floor's objective listed below. | Show theme sting. Concierge: **"Previously, on the Sublevel: most of you died. Let's see if the rest of you can keep up."** | New Collapse Timer starts. Objective tracker appears. End of the opening. | `SLFloorDirector` loads Floor 2 objective and modifiers. Autosave. |

---

## 2. Floor 3 Class Selection Booth (CB01–CB15)

Context: Floor 3's Safe Room contains the **Selection Booth**, a game-show stage. Each crew
member goes up one at a time while the others watch from a gallery. Rules come from
[ClassSystem.md](../01_Design/ClassSystem.md): 3 cards (4 with high Luck or sponsor favor),
always at least one card matching your top deed, one reroll at a cost, Unique classes are
one per world.

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| CB01 | WS | A velvet curtain in the Floor 3 Safe Room pulls back to reveal a **game-show set**: a podium on a rotating stage, card rigging overhead, and a gallery of shadowy alien silhouettes. A queue line with stanchions. | Big band fanfare. Concierge: **"Ladies, gentlemen, and things that are both: it's *Selection Night*!"** | Booth is entered one crawler at a time; the rest of the crew watch from the gallery (spectator camera). | `LS_F03_SelectionBooth` starts. `SLClassSelectionSubsystem` locks the deed snapshot for this crawler. |
| CB02 | MS, spotlight | The player steps onto the podium. A spotlight finds them. The Concierge's bell now wears a tiny top hat. | Spotlight *chunk*. Concierge: **"Our next contestant! Please, tell the audience nothing. I already know everything."** | Control locked to the podium; camera on rails. | — |
| CB03 | CU on bell | The **Deed Recap**: the Concierge reads a sarcastic summary of the crawler's top three deed tags. | Concierge lines are assembled from a pool keyed by deed tag. Examples: Fire → **"You set things on fire. A lot of things. Some of them were already dead."** · Stealth → **"You avoided almost every fight. I almost forgot you were here. So did your friends."** · Revives → **"You kept picking people up. Very sweet. Very slow."** · Insult → **"And you insulted me. Repeatedly. I remember every word, and I've had them framed."** | 3 lines, about 15 s. Skippable after first season. | Reads top 3 tags from `SLDeedProfileComponent`. VO keys: `VO_Concierge_Recap_<Tag>_##`. |
| CB04 | Insert, UI | A screen behind the podium shows the crawler's **vague deed bars**, with icons for each influence. Still no numbers. | Soft data-crunch SFX. | Transparency without solvability (ClassSystem §3.4). | — |
| CB05 | WS | **Three face-down cards** descend on wires from the rigging. If the crawler has high Luck or sponsor favor, a **fourth card** descends with a sponsor's logo stamped on the back. | Pulley creaks, a drumroll. If a fourth card: a sponsor jingle. | Number of cards is shown before flipping. | Roll: `Weight(C)` formula, draw without replacement, seed `WorldSeed + CrawlerID + FloorIndex + RollCount`. |
| CB06 | CU, card flips | Cards flip one at a time. The **frame color and audio sting reveal the tier**: Common (plain), Uncommon (green), Rare (blue), Epic (purple), Legendary (gold), Unique (black and gold). | Tier stings rise from a soft chime (Common) to a full choir (Legendary). | The guaranteed top-deed card has a subtle shimmer. | Fairness guardrail: at least one card matches the top deed tag. |
| CB07 | CU, card in hand | The player inspects a card: class name, tier, 2 starting abilities, and the line **"Influenced by: Fire Kills, Spared Enemies"**. | Card hover SFX. Concierge has one quip per class, read on first inspect. | Inspect each card (rotate, read). Abilities have short preview clips. | Shows influencing deed tags, never weights. |
| CB08 | OTS from gallery | Friends in the gallery react. They can **Cheer** or **Heckle** with buttons. | Cheer → alien clicking applause. Heckle → a slide whistle. Concierge: **"Your friends are heckling. I've never been prouder of them."** | Gallery input: cosmetic and Views only. **Cannot change the roll.** | Views +small for the contestant per cheer. `Deed.Social.Heckle.Ally`* for hecklers (tiny weight). |
| CB09 | MS, podium | The choice: **Accept** a card, or **Reroll once**. The reroll cost is shown plainly on a lit sign: *lose your Floor 3 loot box* **or** *take a curse*. | Ticking clock SFX. Concierge: **"You *could* spin again. Gamblers are my favorite people. They tend to end so dramatically."** | Choose. **Reroll cost is pending playtest** (ClassSystem open question); both versions should be built for M3. | `RollCount` +1 on reroll. Curse or loot-box loss applied. Pity counter updated. |
| CB10 | CU on wheel | On reroll, the Concierge spins a huge prize wheel himself, with exaggerated pettiness. If he holds a grudge against this player he sighs loudly and spins it *very* slowly. | Concierge (grudge version): **"Oh, it's *you*. Let me take my time."** | **Design rule:** Grudge changes only the *performance*, never the odds. The roll is already seeded before the wheel stops. | New draw with the incremented seed. |
| CB11 | WS, lights out *(rare)* | **Unique card event:** the whole set goes dark. A single gold spotlight hits one card. Every screen in the Sublevel cuts to this booth. | Silence, then a single held choir note. Concierge, sincere for once: **"This one has never been worn before. And in this world, it never will be again."** | If accepted, a world-wide announcement is shown to all crawlers in the save. | Unique class removed from the world pool (`SLWorldState.ClaimedUniques`). `ACH_ClaimedUnique`. |
| CB12 | CU *(rare)* | **Concierge Veto:** before one card flips, a big red **CANCELLED** stamp slams onto it, and it burns away. A replacement card descends. | Concierge: **"Not *another* one of those. I'm bored of them. Cancelled for the season."** | The vetoed class is banned for this season for everyone. The replacement keeps the guaranteed match rule. | Concierge Veto (ClassSystem §3.3). `SLWorldState.SeasonBans`. |
| CB13 | ECU, hand | The player grabs the chosen card. It burns into their palm and leaves a glowing sigil that fades into the skin. | A sizzle, then the class's own musical motif plays for the first time. | Ability bar expands; new abilities slot in. | GAS: grant class `StartingAbilities`. Sets `ClassID` on the crawler. |
| CB14 | CU on HUD | Achievement toast: **"Typecast — The dungeon has decided what you are. Try to live up to it."** | Marquee *thunk*, slightly *more* in tune than on Floor 1. | Reward: **Bronze Loot Box** (opened in this Safe Room). | `ACH_F03_Typecast` → `LBX_Bronze` ×1. |
| CB15 | WS | The player steps down into the gallery. The spotlight swings to the next crew member in the queue. | Concierge: **"Next contestant! Try to be more interesting than the last one. The bar is on the floor. Literally; we're underground."** | Next crawler's turn; previous contestant joins the gallery with Cheer/Heckle controls. | Loop CB02–CB15 for each crew member. |

---

## 3. Storyboard Template (Copy for Future Floors)

Copy everything in the block below into a new file named
`Storyboard_F##_<FloorName>.md` (example: `Storyboard_F04_FlooredMall.md`) in this folder,
and add it to the README index.

```markdown
# Storyboard: Floor ## — <Floor Display Name>

`Status: Draft` · `Updated: YYYY-MM-DD`

> **Floor ID:** FLR_<Name>   (from FloorCompendium.md; IDs are permanent)
> **Objective(s):** OBJ_<Name> (main), OBJ_<Name> (side)
> **Modifier(s):** MOD_<Name>
> **Target length:** ## minutes   **Players:** 1–4 (note solo variants)
> **Pillars served:** 1 / 2 / 3 / 4 / 5
> **Panel prefix:** F##-P  (e.g. F04-P01)

## Sequence Map

| Seq | Name | Panels | Unreal asset | Interactive? |
|-----|------|--------|--------------|--------------|
| S01 | <Arrival / briefing> | F##-P01–P0# | LS_F##_S01_<Name> | CINE / Yes |

## Panels

| # | Shot | What we see | Audio / VO | Gameplay / UI | Systems touched |
|---|------|-------------|------------|---------------|-----------------|
| F##-P01 | WS | | Concierge: **"…"** | | Deed: `Deed.<...>` · Ach: `ACH_F##_<Name>` · Loot: `LBX_<Tier>` |

## Concierge Lines Introduced
| VO key | Line | Trigger |
|--------|------|---------|
| VO_Concierge_F##_<Context>_01 | "…" | |

## New IDs Proposed (need sign-off before use)
| ID | Type | Notes |
|----|------|-------|

## Checklist
- [ ] Every panel serves at least one pillar
- [ ] Solo variant noted for every co-op beat
- [ ] Every deed/achievement/loot ID exists or is listed as proposed
- [ ] No names, jokes or beats borrowed from existing IP
- [ ] Concierge lines tagged with VO keys for the audio pipeline
- [ ] Thumbnails or previs linked (tool + file path)

## Open Questions
-
```

**Shot shorthand:** EWS · WS · MS · CU · ECU · OTS · POV · Insert · Crane · Dolly · Handheld.
**Thumbnail rule:** one thumbnail image per panel, saved as
`Storyboard/Thumbs/F##/F##-P##.png` (outside this Docs folder, in the art repo), so panel IDs
and image files always match.

---

## 4. Proposed IDs (To Be Confirmed)

These tags and IDs appear above but are **not yet** in the master lists. Per the README rule
"IDs are permanent", they must be approved and added to their owning doc before anyone uses
them in Unreal.

| Proposed ID | Type | Used in | Owning doc |
|-------------|------|---------|------------|
| `Deed.Support.Rescue.Stranger` | Deed tag | P06 | ClassSystem.md |
| `Deed.Explore.Curiosity.Reckless` | Deed tag | P06 | ClassSystem.md |
| `Deed.Cowardice.Froze` | Deed tag | P06 | ClassSystem.md |
| `Deed.Social.Kindness.Accepted` | Deed tag | P10 | ClassSystem.md |
| `Deed.Social.Question.Concierge` | Deed tag | P16 | ClassSystem.md |
| `Deed.Identity.KeptHuman` | Deed tag | P20 | ClassSystem.md / Races.md |
| `Deed.Combat.Dodge.Perfect` | Deed tag | P27 | ClassSystem.md |
| `Deed.Social.Emote.Party` | Deed tag | P34 | ClassSystem.md |
| `Deed.Support.Teamwork.Gate` | Deed tag | P36 | ClassSystem.md |
| `Deed.Social.Confession.Recorded` | Deed tag | P41 | ClassSystem.md |
| `Deed.Social.Heckle.Ally` | Deed tag | CB08 | ClassSystem.md |
| `ENM_Stagehand`, `ENM_StagehandForeman` | Enemy | P26, P37 | FloorCompendium.md |
| `NPC_Odessa`, `NPC_MrsPell` | NPC | P10, P33, P38 | DungeonAI.md (cast list) |
| `ACH_F01_*`, `ACH_F03_Typecast`, `ACH_ClaimedUnique` | Achievement | S07, S08, CB | (new) Achievements list |
| `LBX_Tin`, `LBX_Bronze` | Loot box tier | S07, CB14 | CoreLoop.md |
| `HZD_Grudge_Named` | Hazard | P43 | DungeonAI.md |
| `STW_Standard`, `STW_Trap_Bait` | Stairwell type | P44 | FloorCompendium.md |

---

## 5. Recommended Free Storyboarding Tools

> ⚠️ **Verify before relying on any of these.** Availability, licensing and maintenance
> status change. Check each tool's official site before the team standardizes on it.

| Tool | Cost | Best for | Notes |
|------|------|----------|-------|
| **Storyboarder** (Wonder Unit) | Free, open source | Fast panel sketching with shot/dialogue fields; exports PDFs and animatics | Purpose-built for storyboards. Development has been slow in recent years; check it still runs on your OS. |
| **Krita** | Free, open source | Higher-quality painted thumbnails and key art; has an animation timeline | Great if one person on the team likes to draw. |
| **Excalidraw** | Free (web) | Rough "stick-figure" boards, flow diagrams, quick team sketches in a browser | Zero install; good for remote co-design calls. |
| **Blender Grease Pencil** | Free, open source | 2D drawing inside a 3D scene; easy step to 3D layout | Fits the Blender art pipeline (see ArtAndAudioPipeline.md). |
| **Unreal Engine Sequencer + Cine Camera** | Free with UE5 | **Previs**: blocking real shots with mannequins in grey-box levels | Best for in-engine cinematics (`LS_` assets). Boards here become Level Sequences later. |
| **Google Slides / any slide tool** | Free | Simple animatic: one panel per slide, timed with temp VO | Good enough for a first timing pass. |

**Recommended workflow:**
1. Write panels in this Markdown table first (fast, version-controlled, diffable).
2. Sketch thumbnails in Storyboarder or Excalidraw (one per panel ID).
3. Cut a rough **animatic** with temp ElevenLabs Concierge VO to check timing.
4. For cinematics, rebuild key panels as **UE Sequencer previs** in the grey-box level.
5. When a panel changes, update this doc in the same commit (README rule).

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | World ends via an original "Set Strike" (Earth was a stage set being struck) | Memorable, fits the reality-show theme, and is our own |
| 2026-12-19 | Each player has a private instance through S07, merging at the Freight Lift Lobby | Every player gets their own reveal moment; friends reunite as a payoff |
| 2026-12-19 | Concierge Grudge affects performance and cosmetics only, never roll odds | Keeps the class roll fair and trusted |
| 2026-12-19 | Every co-op beat has a solo variant (Odessa as temporary follower) | Solo must stay playable (CoreLoop: Death and Failure) |

## Open Questions

- **Where the race pick happens (unresolved):** Races.md puts the Casting Call in Floor 1's first Safe Room (so Floor 1 deeds can nudge the roll); the opening storyboard puts it in the Fitting Room before the tutorial (panels P19–P20). Pick one.
- Should the origin choice in P06 offer more than 4 options (e.g. one per "background")?
- Is Odessa a recurring survivor across floors, or does she stay on Floor 1/2? (Suggest: recurring, with a chance to die, which gives Floor-to-Floor stakes.)
- Should crawlers be able to skip the Selection Booth spectating and go up simultaneously in large crews?
- Final Concierge visual design: is the brass service bell readable enough at jumbotron distance?
- Does the Set Strike cinematic need a shorter "returning player" cut for new seasons?
