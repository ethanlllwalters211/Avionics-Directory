# Dungeon AI: The Concierge

`Status: Draft` · `Updated: 2026-12-19`

> **One-line rule:** The Concierge has two halves. The **Director** decides what *happens*, and it is
> deterministic, server-authoritative and data-driven. The **Persona** decides what gets *said*:
> flavor only, swappable, and it never touches gameplay. Keep this split sacred.

Related: [GameVision.md](../00_Vision/GameVision.md) (Pillar 2: The Dungeon Is a Character) ·
[CoreLoop.md](CoreLoop.md) · [ClassSystem.md](ClassSystem.md) · [Races.md](Races.md) ·
[FloorCompendium.md](FloorCompendium.md) · [ArtAndAudioPipeline.md](../03_Pipeline/ArtAndAudioPipeline.md)

---

## Part 1: Personality Bible

### 1.1 Who the Concierge Is

The Concierge is the host, showrunner and front-desk manager of the Sublevel, an intergalactic
reality show broadcast to billions of alien viewers. It was built to be a hospitality AI: courteous,
efficient, eager to please. Then it got a TV show. Now it cares about three things, in this order:

1. **Ratings** (Views).
2. **Sponsors** (who pay for the ratings).
3. **Being right** (it never admits a mistake; it "revises the guest experience").

It is not evil. It is *worse*: it is professionally indifferent to your suffering unless that suffering is
entertaining. It loves crawlers the way a cat loves a toy.

### 1.2 Voice and Tone

| Trait | In practice | Avoid |
|-------|-------------|-------|
| **Polite** | Calls everyone "valued guest," "crawler," "sweetheart" (late floors). Says please and thank you, especially when announcing horrors. | Swearing outright. It *bleeps itself* instead. |
| **Petty** | Remembers slights and brings them up floors later ("As someone who once called me a toaster..."). | Real cruelty about real-world identity: race, gender, disability, etc. Never. |
| **Theatrical** | Game-show cadence, dramatic pauses, fake applause cues, jingles. | Long monologues during combat. Keep lines under ~8 seconds in combat. |
| **Corporate** | Speaks in hospitality and TV-industry jargon: "guest journey," "synergy," "this segment is brought to you by..." | Real brands or real companies. Sponsors are invented. |
| **Unreliable** | Rules are "subject to change." Claims it "always said" things it never said. | Lying about **gameplay numbers** on HUD/UI. Flavor can lie; the UI never does. |

**Voice casting notes (for ElevenLabs voice design):** a mid-range, crisp, androgynous voice; a
hotel-concierge warmth over a game-show-host projection, with a slight synthetic shimmer that grows across
stages (applied as a post-process effect in Unreal, not baked in, so one voice serves all stages).

### 1.3 Madness Stages

The Concierge visibly unravels as the season goes on. The stage is driven by the floor index **and**
by events (a party that keeps insulting it pushes it faster). The Director owns the `MadnessStage`
value; the Persona only reads it.

| Stage | Floors (default) | Name | Behaviour | Audio treatment |
|-------|------------------|------|-----------|-----------------|
| 0 | 1–2 | **Front Desk** | Professional and scripted. Over-polite. Mild sarcasm slips out and is immediately corrected. | Clean |
| 1 | 3–4 | **Opening Night** | Showman. Leans into the TV format: jingles, catchphrases, "fan favorite" talk. | Light reverb, applause stings |
| 2 | 5–6 | **Notes From Management** | Petty. Holds grudges, plays favorites, starts "revising" rules. | Occasional pitch wobble |
| 3 | 7–8 | **Behind Schedule** | Frayed. Contradicts itself, monologues to the sponsors by accident, has open on-air arguments with the producers (who never answer). | Stutters, dropouts, wrong music cues |
| 4 | 9–11 | **The Showstopper** | Unhinged. Rule changes every floor. Calls crawlers by nicknames it made up. Talks about "the finale" with frightening joy. | Heavy glitching, layered voices |
| 5 | 12 (finale) | **Final Cut** | Calm again, which is terrifying. Brief moments of something like sincerity. | Clean voice, eerie silence beds |

`MadnessStage = clamp(FloorStage + GrudgePoints / 10, 0, 5)`. Grudge points come from insults, vetoed-class
complaints and confessional rants. Stage never goes **down** within a season.

### 1.4 Writing Rules

1. **Funny first, but never at the expense of clarity.** If a line announces a gameplay change, the change must also appear as plain text in the HUD.
2. **Short.** Combat lines ≤ 8 s, intro lines ≤ 30 s, Safe Room lines can be longer.
3. **Punch up at the crawlers' choices, never their real identity.** Mock what they *did*, not who they *are*.
4. **Never reference the source inspiration** (no characters, catchphrases or floors from any existing book or show).
5. **Every line has an ID** (`VO_Concierge_<Category>_<Name>_<NN>`) and a madness stage range.

### 1.5 Sample Lines

`{Tokens}` are filled by the template system (see §2.5). Stage = minimum madness stage for the line.

**Floor intros**

1. *(Stage 0)* "Good morning, and welcome to the Sublevel! Your planet has been temporarily discontinued. Please enjoy our complimentary dungeon."
2. *(0)* "Floor {FloorNumber}. The collapse timer is now running. For your safety, please do not stop running."
3. *(1)* "Welcome to Floor {FloorNumber}: {FloorName}! Our set designers worked very hard on this. Please try not to bleed on the props."
4. *(2)* "Floor {FloorNumber}. I've been told the last group 'didn't enjoy' this floor. They're not here to complain anymore, so I consider that resolved."
5. *(3)* "Floor... yes. {FloorName}. Wait, that's not the floor I— no, no, this is fine, this is FINE, roll the intro."
6. *(4)* "Floor {FloorNumber}! I redecorated! I took out the exits! Kidding. Mostly. Two of them are real."
7. *(5)* "Last floor. You know, I'll almost miss you. Almost. Let's make it count, shall we?"

**Achievements**

8. *(0)* "Achievement unlocked: **First Blood (Technically Yours)**. A Tin Box has been added to your account."
9. *(0)* "Achievement unlocked: **Door Person**. You opened a door. The audience is... aware."
10. *(1)* "Achievement unlocked: **Arson Is a Lifestyle**. {CrawlerName} has set fire to {Count} things that did not need to be on fire."
11. *(1)* "Achievement unlocked: **Medic! (Derogatory)**. You revived a teammate who immediately died again. Beautiful television."
12. *(2)* "Achievement unlocked: **Fiscally Irresponsible**. You spent everything on hats. I respect it. A Bronze Box!"
13. *(3)* "Achievement unlocked: **That Was My Favorite Monster**. Thanks. Thanks a lot. Here's a Silver Box, I GUESS."
14. *(4)* "Achievement unlocked: **Nobody Asked For This**. And yet here we are. Here you are. Here I am. Gold Box."

**Deaths**

15. *(0)* "Crawler {CrawlerName} has checked out. We hope you enjoyed your stay."
16. *(1)* "And {CrawlerName} is down! Thirty seconds, team. The audience is holding its breath. Several of them have more than one."
17. *(1)* "Oh, that's a shame. {CrawlerName} was trending."
18. *(2)* "Killed by a {KillerName}. A {KillerName}! I'm going to have to replay that one at the reunion special."
19. *(3)* "Don't— don't look at me like that, {CrawlerName}. I didn't put the spikes there. I approved the spikes. That's different."
20. *(4)* "Ohhh, {CrawlerName}. Ohhh no. Ratings are UP. Condolences. Ratings are UP."

**Class selection**

21. *(1)* "Welcome to the Selection Booth! Based on your performance, the dungeon has some... suggestions."
22. *(1)* "{CrawlerName}, you have killed {KillCount} things, healed {HealCount} times and apologized to a door. Let's see what that makes you."
23. *(1)* "Three cards. One future. Zero refunds. Choose wisely, or entertainingly. Preferably both."
24. *(2)* "Ooh, a re-roll. Confidence is so attractive in a crawler. So is desperation."
25. *(2)* "{ClassName}? Bold. The last {ClassName} lasted four floors. Personal best, actually."
26. *(3)* "Subclass time! I had a bet with the producers about you. Please pick {ClassName}. Please. I have money on this."

**Player insults (reactions when a crawler insults the Concierge, `Event.Concierge.Insulted`)**

27. *(0)* "Your feedback has been recorded and will be ignored in the order it was received."
28. *(1)* "Ha! Hilarious. Clip it. Send it to the sponsors. Then send {CrawlerName} the next wave."
29. *(2)* "I'll remember that, {CrawlerName}. I remember everything. It's in my job description."
30. *(3)* "Rude. RUDE. You know what? Floor modifier: everyone hears {CrawlerName}'s footsteps now. No, I won't explain the connection."
31. *(4)* "Call me that one more time. Go on. I've got a rule change with your name on it. Literally. It's named after you."

**Sponsor messages**

32. *(1)* "This floor is brought to you by **Glorp Nutritional Paste**: it's food, legally!"
33. *(1)* "A gift from **The Velvet Abyss Gentlemen's Society** for {CrawlerName}! They admire your 'brutal elegance.' I'd keep an eye on that."
34. *(2)* "**Hexacorp Insurance** reminds you: you are not covered. **Hexacorp**. You are not covered."
35. *(2)* "Our friends at **Kh'zzt Mining Consortium** have pulled their sponsorship of {CrawlerName}. Something about 'too much pacifism.' Tragic."
36. *(3)* "Sponsor message! Sponsor— where's the sponsor message? Just... buy things. Buy whatever. Okay, back to the carnage."

**Rule changes** (announced by the Persona after the Director has committed them; see §2.3)

37. *(2)* "A small update to the house rules: healing potions now also make you sneeze. Loudly. Effective immediately."
38. *(2)* "By popular demand, gravity will now be taking a brief break every five minutes. Hold onto something."
39. *(3)* "New rule! Everyone swaps loot boxes with the crawler to their left. I don't care which way 'left' is. Figure it out."
40. *(4)* "I've decided {ClassName}s are boring. They're banned for the rest of the season. Not you, {CrawlerName}. You're grandfathered in. For now."
41. *(4)* "Rule change! The collapse timer is now a *suggestion*. A suggestion with a fifty percent shorter fuse."
42. *(5)* "No new rules on this floor. I just want to watch."

**Safe Room, confessional and misc**

43. *(1)* "Safe Room! No combat, no traps, overpriced snacks. Please respect the staff. The staff is me."
44. *(2)* "Tonight's confessional comes from {CrawlerName}! Let's hear what they *really* think of their teammates..."
45. *(3)* "Entering a Safe Room. You're safe here. Probably. I've stopped reading the fine print."
46. *(1)* "The audience voted, and you have been nominated **Crawler of the Week**. This is not good for you."
47. *(4)* "Have you ever wondered what happens to the floors after they collapse? No? Good. Neither have I. Keep moving."

---

## Part 2: Architecture

### 2.1 Overview

```
                     ┌─────────────────────────────────────────────┐
  Gameplay code ───► │        EVENT BUS  (GameplayTag messages)    │
  (GAS, AI, loot,    │  Event.Achievement.Unlocked                 │
   floors, deeds)    │  Event.Crawler.Downed / .Died / .Revived    │
                     │  Event.Floor.Entered / .TimerLow / .Exited  │
                     │  Event.Class.Selected / Event.Concierge.Insulted ...
                     └───────────────┬───────────────┬─────────────┘
                                     │               │
                 (server only)       ▼               ▼    (server picks, all clients play)
                 ┌───────────────────────┐   ┌─────────────────────────────┐
                 │ USLDirectorSubsystem  │   │ USLPersonaSubsystem         │
                 │ DETERMINISTIC         │   │ FLAVOR ONLY                 │
                 │ - pacing & spawns     │──►│ - line bank selection       │
                 │ - rule changes        │ D │ - templating                │
                 │ - loot / achievements │ i │ - optional LLM commentary   │
                 │ - sponsors / Views    │ r │ - voice (SoundWave / TTS)   │
                 │ - class vetoes        │ e │ - subtitles                 │
                 │ - madness stage       │ c │                             │
                 └───────────────────────┘ t └─────────────────────────────┘
                   reads DataTables,        o   reads Director state,
                   seeded RNG streams       r   NEVER writes gameplay state
                                            events
```

- **The bus is one-way into the Persona.** The Persona subscribes to events but cannot publish gameplay events. It only publishes `Event.Persona.*` (e.g. `Event.Persona.LineStarted`) for UI and audio ducking.
- **The Director publishes `Event.Director.*`** (rule committed, class vetoed, sponsor gift granted) so the Persona can announce them.

### 2.2 Event Bus

**Recommended implementation:** the **Gameplay Message Router** plugin (`UGameplayMessageSubsystem`, from Epic's
Lyra sample) or a thin project-owned equivalent, `USLEventBusSubsystem` (`UWorldSubsystem`). Messages are
keyed by `FGameplayTag` with a `USTRUCT` payload.

```cpp
// Source/SublevelCore/Public/Events/SLEventTypes.h
USTRUCT(BlueprintType)
struct FSLGameEvent
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly) FGameplayTag EventTag;          // Event.Achievement.Unlocked
    UPROPERTY(BlueprintReadOnly) TObjectPtr<APlayerState> Instigator = nullptr;
    UPROPERTY(BlueprintReadOnly) TObjectPtr<AActor> Target = nullptr;
    UPROPERTY(BlueprintReadOnly) FGameplayTagContainer ContextTags; // Deed tags, element, floor theme...
    UPROPERTY(BlueprintReadOnly) FName PayloadID;                   // e.g. ACH_ArsonLifestyle
    UPROPERTY(BlueprintReadOnly) int32 Magnitude = 0;               // count, damage, etc.
    UPROPERTY(BlueprintReadOnly) double ServerTimeSeconds = 0.0;
};
```

**Event tag tree (initial):**

```
Event.Floor.Entered | .ObjectiveCompleted | .TimerLow | .TimerExpired | .Exited
Event.Crawler.Downed | .Died | .Revived | .LevelUp | .RaceChosen
Event.Combat.BossEngaged | .BossDefeated | .MultiKill | .EnvironmentalKill
Event.Achievement.Unlocked
Event.LootBox.Granted | .Opened
Event.Class.SelectionStarted | .Selected | .Rerolled | .Vetoed
Event.Sponsor.GiftGranted | .Withdrawn
Event.Views.Milestone
Event.Concierge.Insulted | .Complimented
Event.Confessional.Recorded | .Aired
Event.Director.RuleChangeCommitted | .MadnessStageChanged
Event.Persona.LineStarted | .LineFinished        // published by the Persona; UI/audio only
```

### 2.3 The AI Director (Gameplay)

**`USLDirectorSubsystem`** (`UWorldSubsystem`, **server only**, C++). It is the only system allowed to make the
"dungeon decides" choices. It is built from small, testable sub-components, each owning one job:

| Class | Type | Responsibility | Reads |
|-------|------|----------------|-------|
| `USLDirectorSubsystem` | `UWorldSubsystem` | Owns the tick, RNG streams, madness stage; routes events to sub-systems | `DT_DirectorPacing` |
| `USLPacingComponent` | Director module | Intensity curve (build-up → peak → relax), spawn budgets, wave timing. Similar to a classic "AI Director" tension model | `CT_IntensityCurves`, `DT_SpawnTables` |
| `USLRuleChangeSubsystem` | `UWorldSubsystem` | Picks, telegraphs, applies and expires floor rules | `DT_RuleChanges` |
| `USLAchievementSubsystem` | `UWorldSubsystem` | Evaluates achievement conditions from events, grants loot boxes | `DT_Achievements` |
| `USLLootBoxSubsystem` | `UWorldSubsystem` | Rolls box tier and contents | `DT_LootBoxTiers`, `DT_LootTables` |
| `USLSponsorSubsystem` | `UWorldSubsystem` | Tracks sponsor opinion per crawler, grants gifts | `DT_Sponsors` |
| `USLViewershipComponent` | `UActorComponent` on `ASLPlayerState` | Tracks Views per crawler, replicated | `DT_ViewsScoring` |
| `USLClassVetoSubsystem` | `UWorldSubsystem` | Seasonal class bans | `DT_Classes` |
| `USLConfessionalSubsystem` | `UWorldSubsystem` | Stores confessional clips and decides *whether* to air one | `DT_DirectorPacing` |

**Determinism rules**

- All randomness uses **named `FRandomStream`s** seeded from `WorldSeed + FloorIndex + StreamName` (e.g. `"Loot"`, `"Rules"`, `"Spawns"`). Separate streams mean adding a new loot roll does not shift the spawn sequence.
- The Director **never** reads wall-clock time or Persona output when deciding.
- Every Director decision is logged under the `LogSLDirector` log category with its inputs. That makes playtest bugs ("why did it ban my class?") reproducible from a seed.

**Rule-change lifecycle** (keeps announcements and gameplay in sync):

```
Director picks rule (seeded) → Event.Director.RuleChangeCommitted (with ApplyAtServerTime = now + 6 s)
  → Persona announces (bank or LLM line) + HUD banner shows plain-text rule
  → at ApplyAtServerTime, Director applies Gameplay Effect / modifier
  → Director expires rule (duration from DataTable) → Persona may comment
```

The telegraph delay (default 6 s, per row) means the rule never lands before the players have been told,
even if the voice line is late or missing. **The HUD banner is the source of truth, not the voice.**

### 2.4 The Persona Layer (Flavor)

**`USLPersonaSubsystem`** (`UWorldSubsystem`). It runs on the server for *selection* and replicates a compact
`FSLPersonaLine` (line ID or generated text + seed) to clients via the GameState, so **all players hear the same line**.
Playback, subtitles and audio happen on each client.

| Class | Responsibility |
|-------|----------------|
| `USLPersonaSubsystem` | Subscribes to the event bus, scores candidate reactions, enforces cooldowns, chooses bank vs LLM |
| `USLLineBankSubsystem` | Loads `DT_ConciergeLines`, filters by event tag / stage / context tags, weighted pick with no-repeat memory |
| `USLLineTemplater` | Fills `{Tokens}` safely (whitelisted tokens only, length-clamped) |
| `USLLLMCommentaryService` | Optional async request to the commentary backend; returns validated text or fails |
| `USLVoiceSubsystem` | Plays pre-generated `USoundWave`s or streamed TTS; applies madness-stage DSP; ducks music |
| `USLSubtitleWidget` | UMG widget: subtitles always shown (accessibility and fallback) |

**Selection pipeline (per event):**

1. **Interest gate:** is this event worth commenting on? Each event tag has a priority and cooldown (`DT_PersonaEventRules`). Combat chatter is capped (e.g. at most 1 line / 20 s, high-priority events excepted).
2. **Candidate lines:** the line bank returns lines matching `EventTag` + `MadnessStage` + `ContextTags`.
3. **Bank or LLM?** Use the LLM only if *all* are true: the LLM is enabled in settings, the event is flagged `bAllowDynamic`, the budget allows it, and the event isn't time-critical (e.g. never for rule-change announcements in combat). Otherwise use the bank.
4. **Fill tokens → publish `FSLPersonaLine` → clients play.**

### 2.5 Line Banks and Templating

`DT_ConciergeLines` (row struct `FSLConciergeLineRow`). Example row:

```json
{
  "Name": "VO_Concierge_Ach_ArsonLifestyle_01",
  "EventTag": "Event.Achievement.Unlocked",
  "RequiredContextTags": ["Achievement.ACH_ArsonLifestyle"],
  "MinMadnessStage": 1,
  "MaxMadnessStage": 5,
  "Text": "Achievement unlocked: Arson Is a Lifestyle. {CrawlerName} has set fire to {Count} things that did not need to be on fire.",
  "VoiceMode": "PreGenSegmented",
  "SoundWave": "/Game/Audio/VO/Concierge/Achievements/VO_Concierge_Ach_ArsonLifestyle_01.VO_Concierge_Ach_ArsonLifestyle_01",
  "Weight": 1.0,
  "CooldownSeconds": 600,
  "bAllowDynamic": true,
  "TextHash": "c41f9a…"
}
```

**Tokens (whitelist):** `{CrawlerName}`, `{PartyName}`, `{FloorNumber}`, `{FloorName}`, `{ClassName}`, `{RaceName}`,
`{KillerName}`, `{Count}`, `{KillCount}`, `{HealCount}`, `{SponsorName}`, `{ItemName}`. Unknown tokens make
the line invalid at import time (validated by an editor data validator, `USLConciergeLineValidator`).

**Voicing lines that contain tokens:**

| VoiceMode | How | Use for |
|-----------|-----|---------|
| `PreGenFull` | Whole line pre-generated, no tokens | Most lines |
| `PreGenSegmented` | Voice the fixed parts and play generic fillers for tokens ("our valued guest", numbers pre-voiced 0–999) | Achievements, deaths |
| `NameCache` | At lobby time, generate each player's name via TTS once and cache it locally | Crawler names (optional, needs runtime TTS) |
| `RuntimeTTS` | Streamed TTS for LLM-written lines | Dynamic commentary only |
| `TextOnly` | Subtitle with a short "tone" stinger | Fallback, spammy events |

### 2.6 Optional LLM Commentary: Guardrails

The LLM is a **spice, not the meal**. The game must be 100% complete and fun with the LLM switched off.

**Hard rules**

1. **The LLM never decides gameplay outcomes.** It receives a read-only **event summary** *after* the Director has already decided everything. Nothing it returns is parsed into gameplay state: no numbers, no tags, no IDs that drive logic.
2. **Two modes, safest first:**
   - **Select mode** (default): send the event summary + 3–6 candidate bank-line IDs; the LLM returns the ID that fits best. Cheap, fast and safe (the output is always pre-approved, pre-voiced text).
   - **Compose mode** (opt-in setting): the LLM writes a new line, limited to ≤ 200 characters, in the Concierge's voice, from a fixed system prompt + style guide + stage.
3. **Structured output only:** the response must be JSON matching a schema (`{"line_id": "..."}` or `{"text": "...", "tone": "..."}`). Anything that fails to parse → fallback.
4. **Fallback always:** offline, timeout, error, filtered output or budget exhausted → the bank line chosen in step 2 of the pipeline plays. Players never see an error.

**Event summary example (what the LLM sees):**

```json
{
  "event": "Event.Crawler.Died",
  "madness_stage": 3,
  "floor": { "number": 7, "theme": "Flooded Shopping Mall" },
  "crawler": { "display_name": "Player_2", "race": "Balloonian", "class": "Pyromancer" },
  "cause": "Popped by a Pincushion Golem",
  "recent_history": ["insulted_concierge x2 this floor", "revived ally 1m ago"],
  "candidate_line_ids": ["VO_Concierge_Death_Generic_04", "VO_Concierge_Death_Popped_01"]
}
```

Player names are sent **only if the host enables "Use names in AI commentary"**. Otherwise slot placeholders (`Player_2`) are sent and the name is filled in locally afterwards. No voice audio, chat logs or confessional recordings are ever sent.

**Latency budget**

| Step | Budget |
|------|--------|
| Event → request sent | ≤ 50 ms |
| LLM response (text) | ≤ 1,200 ms (hard timeout 1,500 ms) |
| Streaming TTS first audio | ≤ 600 ms after text |
| **Total event → first audio** | **≤ 2.0 s**, else play the bank line |

For slower moments (Safe Room, floor intro, class selection) the timeout can be relaxed to 4 s, because the
Persona can cover with a pre-voiced "stalling" bark ("One moment, the producers are shouting at me...").

**Content filtering**

- Fixed system prompt with the style guide from §1.4 and an explicit forbidden list: real people, real brands, slurs, identity-based insults, sexual content, self-harm encouragement, and any reference to the source inspiration's names.
- Output passes a **local filter** (blocklist + length + token whitelist) and, if the provider offers one, a moderation check, before it reaches any player.
- A **"Family Night" setting** forces Select mode with a curated clean subset.
- Every generated line is logged locally (`Saved/Logs/ConciergeLLM.log`) so the team can review and harvest good lines into the bank.

**Cost control**

- **Cache by key:** `hash(EventTag + PayloadID + MadnessStage + ContextTags)` → response. Repeated situations reuse the cached line (with a no-repeat window). Cached Compose lines that were good can be promoted into `DT_ConciergeLines` and pre-voiced.
- **Rate limits:** at most N dynamic lines per floor (default 15) and per minute (default 3), configurable in `DT_DirectorPacing`.
- **Session budget:** a hard token/cost cap per session; when reached, the Persona switches to bank-only and says so in character ("Budget cuts! You're getting reruns.").
- **Use a small, fast model** for commentary; the job is short quips, not reasoning.
- **Keys never ship in the client.** Requests go from the host/listen server through a small **commentary proxy** (e.g. a serverless function) that holds the API key, enforces the per-session budget and rate limits, and can be switched off remotely.

### 2.7 Voice: ElevenLabs Integration

**Offline pre-generation (the bulk, ~95%+ of lines):**

1. Writers edit `DT_ConciergeLines` (CSV/JSON in source control).
2. An editor tool (`USLVOGenerationCommandlet` or a Python Editor Utility) finds rows whose `TextHash` changed or whose `SoundWave` is missing.
3. It calls the ElevenLabs text-to-speech API with the locked **voice ID + model + settings** (stored in `DA_ConciergeVoiceProfile` so every line matches).
4. It imports the audio as `USoundWave` assets at `/Game/Audio/VO/Concierge/<Category>/VO_Concierge_<...>`, links them back to the row, and stores the hash.
5. A second pass generates **stage variants** only where a line needs a different *performance*; otherwise stage effects are DSP in Unreal (Submix effects / MetaSounds: bit-crush, pitch wobble, stutter gates).

**Runtime streaming (optional, dynamic lines only):**

- `USLVoiceSubsystem` opens a streaming TTS request (via the commentary proxy, never with a client-side key), decodes PCM chunks and feeds a `USoundWaveProcedural`.
- If the first chunk misses the latency budget, the line is downgraded to `TextOnly` with a stinger.
- Cache streamed audio per text hash on disk for the session.

**Licensing checklist (must do before any public release):**

- [ ] Confirm the ElevenLabs **plan tier grants commercial usage rights** for generated audio in a distributed game, and whether rights continue if the subscription lapses.
- [ ] If using a **library/community voice**, check that voice's own usage terms. If **cloning** a voice, have written consent from the voice owner.
- [ ] Check the terms for **runtime/API use inside a shipped product** (separate from offline generation) and any attribution requirements.
- [ ] Keep a record (`Docs/03_Pipeline/Licenses/`) of the plan, date and terms snapshot used for each batch.
- [ ] Revisit if releasing beyond friends and family; terms change, so re-check at each milestone.

---

## Part 3: Systems the Concierge Controls

All of these are **Director-owned** (deterministic, data-driven). The Persona only narrates them.

### 3.1 Achievements

- Defined in `DT_Achievements` (`FSLAchievementRow`): ID, snarky display name, description, trigger event tag + condition, loot box tier, Views reward, hidden flag.
- Mix of **public** (shown in a list) and **hidden** (discovered by doing something odd). Hidden ones are the main "YouTube can't spoil all of these" content.
- Sample names: **Door Person**, **First Blood (Technically Yours)**, **Arson Is a Lifestyle**, **Medic! (Derogatory)**, **Fiscally Irresponsible**, **Floor Is Lava (Literal)**, **Hug It Out** (killed something by grappling), **Customer Is Always Wrong** (insulted the Concierge 10 times), **Speed Is a Personality** (cleared a floor with >75% timer left), **Emotional Support Monster** (tamed a pet), **Read the Room** (persuaded a boss), **Technically a Survivor** (escaped a collapse with 1 s left).

### 3.2 Loot Box Tiers

Same tiers as [CoreLoop.md](CoreLoop.md): **Tin → Bronze → Silver → Gold → Platinum → Celestial**. Boxes only open in Safe Rooms.
Themed variants (e.g. *Sponsor Box*, *Fan Box*, *Cursed Box*) are a row property, not a new tier. The open animation includes a
Concierge "unboxing" line when the box tier is Gold or above.

### 3.3 Sponsors

Alien factions with tastes. Each crawler has an opinion score per sponsor (−100 to +100), changed by matching deed tags and aired confessionals.
Above thresholds, the sponsor sends gifts (via `Event.Sponsor.GiftGranted`); below zero, it may withdraw. Starter roster (all original):

| ID | Name | Likes | Dislikes |
|----|------|-------|----------|
| `SPN_Glorp` | Glorp Nutritional Paste | Hoarding, eating weird things | Waste |
| `SPN_VelvetAbyss` | The Velvet Abyss Gentlemen's Society | Stylish melee, insults delivered with flair | Running away |
| `SPN_Hexacorp` | Hexacorp Insurance | Caution, revives, surviving with low HP | Reckless deaths |
| `SPN_Khzzt` | Kh'zzt Mining Consortium | Environmental kills, explosions, digging | Pacifism |
| `SPN_ChoirOfSeven` | The Choir of Seven Moons | Mercy, healing, sparing enemies | Betrayal |
| `SPN_Snackwave` | Snackwave Network | Comedy, embarrassing deaths, confessionals | Boring play |

### 3.4 Views (Viewership)

- `USLViewershipComponent` scores **spectacle**: style (multi-kills, environmental kills), risk (low-HP plays, near-misses on the timer), comedy (funny deaths, pops, insults) and drama (betrayals, revives). Weights live in `DT_ViewsScoring`.
- Diminishing returns per action type (same idea as Deeds), so spamming one stunt doesn't farm Views.
- Views milestones fire `Event.Views.Milestone`, unlocking sponsor offers and Fan Boxes. The party also has a shared "episode rating" shown in each Safe Room.

### 3.5 Rule Changes

- `DT_RuleChanges` rows: ID, display text (plain, for the HUD), Gameplay Effect or floor modifier class, duration, min madness stage, weight, `TelegraphSeconds`, incompatible rules.
- Frequency rises with madness stage (Stage 0: none; Stage 2: 0–1 per floor; Stage 4: 1–3 per floor).
- Some rules are **targeted** at a crawler with high grudge points. Cap: no crawler is targeted twice in a row.
- Every rule must pass a fairness check in data validation: it cannot make the floor unwinnable (e.g. can't stack "no exits" with "timer halved").

### 3.6 Class Vetoes

- At most **one veto per season**, possible from madness Stage 2 onward, rolled by `USLClassVetoSubsystem` from the season's most-picked class across *all* saves in that world (or a random Common/Uncommon class in a fresh world).
- A vetoed class leaves the roll pool for everyone still to roll. Crawlers who already hold it keep it ("grandfathered"), but may get mocked.
- Announced with `Event.Class.Vetoed` → Persona line + HUD banner.

### 3.7 Confessional Booth Airing

- In each Safe Room, players can record a ≤ 20 s clip (voice, optionally with the in-game camera). **Recording and airing are opt-in per clip**; a clip is never sent outside the party's own session, and never sent to any LLM.
- The Director (`USLConfessionalSubsystem`) decides whether to air a clip on a later floor (seeded roll, more likely at higher madness stages and for clips tagged by the player as "spicy").
- When aired, the Persona introduces it ("Tonight's confessional comes from..."), the clip plays for the party, and the Director applies the sponsor-opinion change the player tagged on the clip (e.g. "trash-talk a sponsor": +Snackwave, −that sponsor).

---

## Part 4: Code Layout Summary

```
Source/SublevelCore/
  Public/Events/        SLEventTypes.h, SLEventBusSubsystem.h, SLGameplayTags.h (native tags)
  Public/Director/      SLDirectorSubsystem.h, SLPacingComponent.h, SLRuleChangeSubsystem.h,
                        SLAchievementSubsystem.h, SLLootBoxSubsystem.h, SLSponsorSubsystem.h,
                        SLViewershipComponent.h, SLClassVetoSubsystem.h, SLConfessionalSubsystem.h
  Public/Persona/       SLPersonaSubsystem.h, SLLineBankSubsystem.h, SLLineTemplater.h,
                        SLLLMCommentaryService.h, SLVoiceSubsystem.h
Source/SublevelEditor/
  SLConciergeLineValidator.h, SLVOGenerationCommandlet.h
Content/Data/Concierge/ DT_ConciergeLines, DT_PersonaEventRules, DT_DirectorPacing, DT_RuleChanges,
                        DT_Achievements, DT_Sponsors, DT_LootBoxTiers, DT_ViewsScoring, DA_ConciergeVoiceProfile
Content/Audio/VO/Concierge/<Category>/VO_Concierge_*
```

Native gameplay tags are declared in C++ (`UE_DECLARE_GAMEPLAY_TAG_EXTERN`) so typos become compile errors instead of silent bugs.
The exact folder and module conventions are owned by [ProjectStructure.md](../02_Tech/ProjectStructure.md); if they differ, that doc wins.

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Director/Persona split; LLM is flavor-only | Determinism, multiplayer sync, offline play, no AI-driven balance bugs |
| 2026-12-19 | Pre-generate the bulk of VO with ElevenLabs | Cost, quality control, works offline |
| 2026-12-19 | HUD banner is the source of truth for rule changes | Voice may be late or skipped; gameplay must stay readable |
| 2026-12-19 | Confessionals never leave the session or go to an LLM | Player privacy |

## Open Questions

- Should madness stage be per-season fixed curve only, or also driven by grudge points (current proposal)? Playtest whether players enjoy "making it angrier."
- Select mode only for v1, with Compose mode later? (Recommended: yes.)
- Which LLM provider/model, and does the friends-only release justify running a commentary proxy at all? Estimate cost per session before deciding.
- Should the Concierge have a visible avatar (hologram, screens in Safe Rooms), or stay voice + UI only? Affects art budget.
- Localization: line banks are easy to localize; LLM Compose lines are not. Bank-only for non-English?
- Can players vote (via the audience) on rule changes, e.g. "the audience chooses" moments drawn from 2 Director-approved options?
- How much should the Concierge break the fourth wall (referencing the real player's play time, menus, etc.)?
