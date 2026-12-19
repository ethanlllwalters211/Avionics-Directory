# Art and Audio Pipeline

`Status: Draft` · `Updated: 2026-12-19`

> **Goal:** A pipeline a hobbyist lead and a few friends can actually run. It has to produce
> dozens of races, hundreds of class looks, about 40 floor themes and thousands of voiced
> Concierge lines, without needing a AAA art department.
>
> **Ground rule:** Anything about **pricing, tiers or licensing** in this doc is marked
> **(verify current terms)**. Vendors change these often. Check the vendor's own pricing page
> and license text before you pay for anything or ship anything.
>
> **Related docs:** [ProjectStructure.md](../02_Tech/ProjectStructure.md) (naming and folders:
> **if it conflicts with this doc, ProjectStructure wins**), [Races.md](../01_Design/Races.md),
> [DungeonAI.md](../01_Design/DungeonAI.md), [FloorCompendium.md](../01_Design/FloorCompendium.md),
> [Roadmap.md](../04_Production/Roadmap.md).

---

## 1. Art Direction

### 1.1 Options Compared

| Criterion | **A. Stylized / painterly (toon-shaded)** | **B. Semi-realistic** | **C. Low-poly chunky** |
|-----------|-------------------------------------------|-----------------------|------------------------|
| Reference feel | Hand-painted fantasy, bold silhouettes, cel or soft-ramp shading | Grounded PBR, photo-sourced textures, realistic proportions | Faceted shapes, flat colors, toy-like |
| Cost per character | Medium. Exaggerated forms hide imperfections | **High.** Realism shows every flaw in anatomy, skin and cloth | **Low** |
| Scales to dozens of races | **Excellent.** Exaggeration makes very different races still look like one family | Poor. Non-human races in realism need top-tier sculpting | Good, but races can blur together |
| Shows class and loot at a glance | **Excellent.** Silhouette and color read well in chaotic co-op fights | Weak. Gear reads as "brown and grey" | Good |
| Ages well | **Very well.** Stylized games still look fine years later | Poorly. Looks dated when engine tech moves on | Well, but feels limited |
| Fits dark comedy | **Strong.** Can be cute and horrifying in the same frame | Leans grim. Jokes land less well | Leans cute. Real stakes land less well |
| Uses Megascans / MetaHuman | Partly (needs a shader pass to match) | Fully | Hardly at all |
| Help from AI/asset stores | Good (many stylized packs on Fab) | Good | Very good |

### 1.2 Recommendation: **A. Stylized**

Stylized wins on the three things that matter most for this project:

1. **Scale.** Huge numbers of races, classes and gear pieces must look like they belong in one game. Strong stylization supplies that "one family" look for free.
2. **Readability in co-op.** Four players, spell effects and a talking host on screen at once. Silhouette and color have to carry the information.
3. **Cost and longevity.** A small team can hit "good stylized" years before it could hit "good realistic", and the result won't age as fast.

**How we do it in UE5:** a custom **toon/soft-ramp master material** (`M_Character_Master`,
`M_Env_Master`) plus a post-process material for outlines and color grading. Megascans and
other realistic assets go through the environment master material, which simplifies normals,
flattens albedo into painted ramps and adds a slight edge highlight, so they fit the look.
Decide early whether to use **Lumen** or a cheaper baked or ambient setup. Toon ramps and Lumen
can fight each other, so prototype this in the grey-box phase (see Open Questions).

### 1.3 Mood and Reference Keywords

Use these for mood boards (PureRef), concept prompts and art reviews.

- **Overall tone:** *game-show glamour over a slaughterhouse*; *cheerful signage, deadly floors*; *corporate hospitality meets cosmic horror*.
- **Shape language:** chunky hands and weapons, oversized heads on small races, exaggerated silhouettes, readable at 30 m.
- **Color:** saturated accents (neon magenta, broadcast teal, sponsor gold) on muted, grimy bases. Each floor theme gets a **2-color key + 1 accent**.
- **Lighting:** stage lighting, spotlights, rim light, harsh "studio" key light in Safe Rooms, flickering emergency light in dungeons.
- **Surfaces:** hand-painted textures, stylized wear, visible brush strokes on big props, simple PBR on metals.
- **The Concierge's visual identity:** a floating broadcast UI, a hotel-lobby aesthetic, gloved hands, lens flares, "applause" signs, fake smiles in CRT scanlines.
- **UI:** retro TV overlays, lower-thirds, stat sheets as "contestant cards", loot boxes as glossy prize packages.
- **Keyword list:** stylized PBR, toon ramp, painterly, hand-painted, chunky, readable silhouettes, broadcast overlay, game show, hotel lobby, neon signage, grimy dungeon, cosmic horror, dark comedy, rim light, saturated accents, sponsor branding, prize packaging.
- **Avoid:** copying any specific game's or book's visual identity; photoreal faces; muddy palettes where class colors get lost.

---

## 2. Tool Recommendations

Costs change. **Every cost below needs checking (verify current terms).**

| Job | Recommended | Alternatives | Cost (verify current terms) | Notes |
|-----|-------------|--------------|-----------------------------|-------|
| **Modeling, sculpting, rigging, UVs** | **Blender** | Maya, ZBrush (paid) | Free (GPL) | The industry has adopted it widely. Big tutorial ecosystem. Rigify for quick rigs; match the UE skeleton (see §3). |
| **Texture painting** | **Substance 3D Painter** | **Blender texture painting** (free, basic); **ArmorPaint** (very cheap or build-it-yourself, open source); **Quixel Mixer**: **discontinued**, so don't adopt it | Painter: Steam perpetual license or Adobe subscription (verify) | Painter is the standard and has smart materials. If the budget is zero, use ArmorPaint or Blender plus hand-painting, which also suits stylized. |
| **Environment scans** | **Fab (Megascans library)** | Poly Haven (CC0), stylized packs on Fab | Megascans terms changed when it moved to Fab; some content is free, some paid (verify current terms) | Push them through the stylization master material. Use for rocks, ground and debris, not hero props. |
| **Human faces** | **Not MetaHuman** (see note) | Stylized heads made in Blender | MetaHuman: free for use in UE (verify) | MetaHuman targets photorealism. Its faces clash with a toon look, its rigs and meshes are heavy, and it covers only humans. That doesn't help a game with dozens of non-human races. Maybe use it only for cutscene reference or a "too-real" joke NPC. |
| **Modular characters** | **UE skeletal mesh merging + Leader Pose / Copy Pose**; Mutable (Customizable Object) plugin to evaluate | Hand-built Blueprint assembly | Engine-included (verify plugin status for your UE version) | See §3. |
| **Starter animations** | **Mixamo** + **UE5 IK Retargeter** | Fab animation packs, UE **Game Animation Sample** project | Mixamo: free with an Adobe account (verify license) | Good for grey-box and prototyping. Retarget onto the SL base skeletons. |
| **Locomotion** | **Motion Matching** (Pose Search) | Classic blend spaces + state machine | Engine-included | Start from Epic's Game Animation Sample. Fall back to blend spaces if it gets complicated. |
| **Procedural / in-engine animation** | **Control Rig** (foot IK, aim, look-at, procedural hit reactions) | — | Engine-included | Also lets you author simple animations inside UE. |
| **Hand-keyed animation** | **Blender** | **Cascadeur** (physics-assisted keyframing, AI posing) | Cascadeur has a free tier and paid tiers; check its commercial-use limits (verify current terms) | Use Cascadeur for attacks, jumps and big ability animations. |
| **AI motion capture (video to animation)** | **Move.ai** or **Rokoko Video** to try out | Plask, DeepMotion; Rokoko suits if a friend owns one | Freemium, credit-based (verify current terms) | Film a friend on a phone, then clean it up in Blender or Cascadeur. Great for emotes and "confessional booth" gestures. |
| **VFX** | **Niagara** | — | Engine-included | Stylized flipbooks; keep a shared library of ability VFX by element. |
| **Concept and mood boards** | **PureRef**, Krita | Photoshop, Procreate | PureRef pay-what-you-want; Krita free (verify) | Any AI-generated concept art is *reference only* and never shipped (licensing is unclear). |
| **Voice** | **ElevenLabs** | — | Paid tier needed for commercial use (verify current terms) | See §5. |
| **Audio editing** | **Audacity** or **Reaper** | Adobe Audition | Audacity free; Reaper has a cheap personal license (verify) | Loudness normalization, trimming, batch processing. |
| **Source control for binary assets** | Whatever [ProjectStructure.md](../02_Tech/ProjectStructure.md) chooses (Perforce, or Git LFS / Diversion) | — | Varies (verify) | Source files (`.blend`, `.spp`) are stored outside `Content/` (see §4.4). |

---

## 3. Modular Character Pipeline

The aim: **dozens of races share a handful of skeletons, so one animation works for many races.**

### 3.1 Base Skeletons (Body Types)

We make **about 5 base skeletons**, not one per race. Every race maps onto one of them.

| Skeleton ID | Asset | Body plan | Example races (placeholders) |
|-------------|-------|-----------|------------------------------|
| `BT_Biped_Standard` | `SK_Biped_Standard_Skeleton` | Humanoid, medium height. **Bone names match the UE5 Mannequin**, so Epic/Mixamo/Fab animations retarget easily | Humans, elves, orc-likes, most humanoids |
| `BT_Biped_Small` | `SK_Biped_Small_Skeleton` | Short, big head, short limbs | Gnome/goblin-style small races |
| `BT_Biped_Large` | `SK_Biped_Large_Skeleton` | Bulky, heavy, slower timing | Ogre/troll-style big races |
| `BT_Digitigrade` | `SK_Digitigrade_Skeleton` | Biped with reverse-knee legs + tail chain | Beast-folk, lizard-folk |
| `BT_Quadruped` / `BT_Special` | per case | Non-humanoid | Pets, monsters, a rare joke playable race |

**Rules:**

- Every biped skeleton uses the **same bone names and hierarchy as the core**. Extra bones (tail, ears, wings, extra arms) are **added on the end** and are optional chains.
- Proportions vary through **bone scaling and retargeting**, not new hierarchies.
- **IK Rigs + IK Retargeters** go from `BT_Biped_Standard` to every other biped, so an animation authored once can play on all bipeds (at runtime or baked).
- Extra parts (tails, ears, wings) get **physics or Control Rig secondary motion**, not hand-keyed animation per race.

### 3.2 Race-to-Skeleton Mapping

Each row in the race DataTable (`DT_Races`, defined by [Races.md](../01_Design/Races.md)) has
art columns that point to its body type:

| Column | Example | Purpose |
|--------|---------|---------|
| `RaceID` | `RACE_Placeholder_A` | Permanent ID |
| `BodyType` | `BT_Biped_Small` | Which base skeleton |
| `BaseBodyMesh` | `SK_Race_PlaceholderA_Body` | Body skeletal mesh |
| `HeadMeshOptions` | array of `SK_` | Face variants |
| `ScaleRange` | 0.9–1.1 | Height variation per crawler |
| `ExtraChains` | `Tail`, `Ears` | Optional bones to drive with physics |
| `AnimOverrideSet` | `DA_AnimSet_Small` | Data asset of montage swaps (e.g. a heavier landing) |
| `GearFitProfile` | `Small` | Which gear mesh variant to load |

**Strategy for adding a new race:** first pick an existing body type. Make a new skeleton only
if a body plan really can't be retargeted (that needs lead sign-off and a Decision Log entry).

### 3.3 Gear and Cosmetics as Modular Skeletal Meshes

- A character is **several skeletal meshes on one skeleton**: `Body`, `Head`, `Hair`, `Torso`, `Legs`, `Hands`, `Feet`, `Back` (capes, wings), `Helmet`, `WeaponL/R` (static meshes on sockets).
- Gear pieces are skinned to the **base skeleton of their body type**. Each gear item has **up to one variant per body type** (`Standard`, `Small`, `Large`, `Digitigrade`). If a variant is missing, fall back to the nearest one with a morph or scale fix, or hide the slot.
- **Runtime:** child meshes follow the body with **Leader Pose** (cheap). Use **Skeletal Mesh Merge** for distant or crowd characters to cut draw calls. Evaluate **Mutable** if customization grows big.
- **Hiding body parts under gear:** use material masks or separate body sections (e.g. hide forearms when gauntlets are worn) to stop skin poking through.
- **Color and class identity:** gear uses **Material Instances** with exposed parameters (primary, secondary, accent, emissive). Class and sponsor colors are applied **as data**, which multiplies variety without new textures.
- Weapons are **static meshes** (`SM_`) attached to sockets (`hand_r_weapon`, `back_weapon`), all with the same socket names across body types.

---

## 4. Asset Pipeline Steps

### 4.1 Blender → Unreal

1. **Scene setup in Blender:** units in metric with scale 1.0 (or 0.01 with the matching export setting; pick one and record it in the Decision Log). **Z-up, −Y forward** to match UE's defaults. Apply all transforms before export.
2. **Model:** keep to the poly budget (§4.3). Use clean UVs: UV0 for textures, and UV1 for lightmaps only if not using Lumen.
3. **Rig:** use the body type's base skeleton (Blender template file `SL_BaseRig_<BodyType>.blend`). **Never rename core bones.**
4. **Texture:** export Painter/ArmorPaint maps per the naming in §4.2. Pack **ORM** (R = Ambient Occlusion, G = Roughness, B = Metallic).
5. **Export:**
   - **FBX** (default, most reliable for skeletal meshes and animation): selected objects only, no leaf bones, "Apply Transform" checked, animation baked if needed.
   - **USD** (optional): good for big environment layouts and set dressing; check how mature UE's USD import is for skeletal meshes before relying on it.
6. **Import into UE:**
   - Skeletal mesh: pick the **existing skeleton** (`SK_<BodyType>_Skeleton`); don't create a new one. Import normals and tangents. Don't import materials (assign the SL master material instances instead).
   - Textures: `_N` maps → Normal compression; `_ORM` → Masks compression with **sRGB off**; `_D` → Default with **sRGB on**.
   - Animation: import onto the correct skeleton and turn on root motion only where the design needs it.
7. **Hook up:** create a `MI_` from the master material, assign it, add to the race or gear DataTable, then check it in.
8. **Validation:** run the **Data Validation** / naming checker (an Editor Utility, see [ProjectStructure.md](../02_Tech/ProjectStructure.md)) before submitting.

### 4.2 Naming

Format: `Prefix_BaseName_Variant_Suffix`. All asset names are in **PascalCase** with no spaces.

| Prefix | Asset type | Example |
|--------|------------|---------|
| `SK_` | Skeletal mesh / skeleton | `SK_Race_PlaceholderA_Body`, `SK_Biped_Standard_Skeleton` |
| `SM_` | Static mesh | `SM_FLR_012_Pillar_A` |
| `T_` + suffix | Texture | `T_Gear_Plate_Torso_D` (diffuse/base color), `_N` (normal), `_ORM` (packed AO/Roughness/Metallic), `_E` (emissive), `_M` (mask) |
| `M_` | Master material | `M_Character_Master` |
| `MI_` | Material instance | `MI_Gear_Plate_Torso_Rust` |
| `ABP_` | Animation Blueprint | `ABP_Biped_Standard` |
| `AM_` | Animation montage | `AM_Ability_Fireball_Cast` |
| `AS_` | Animation sequence | `AS_Biped_Run_Fwd` |
| `BS_` | Blend space | `BS_Biped_Locomotion` |
| `PHYS_` | Physics asset | `PHYS_Biped_Standard` |
| `NS_` | Niagara system | `NS_Element_Fire_Burst` |
| `DA_` / `DT_` | Data asset / DataTable | `DA_AnimSet_Small`, `DT_VO_Concierge` |
| `MS_` / `SC_` / `SCL_` / `SMX_` | MetaSound source / Sound Cue / Sound Class / Submix | `MS_Footstep_Stone`, `SCL_Dialogue`, `SMX_Music` |

Floor-specific assets carry the floor ID from [FloorCompendium.md](../01_Design/FloorCompendium.md) (`FLR_012`).

### 4.3 Budgets, LODs and Nanite

| Asset | Triangle target (LOD0) | LODs | Nanite? |
|-------|------------------------|------|---------|
| Player character (all parts combined) | 30k–60k | 3–4 (auto-generated, then checked) | Skeletal Nanite is new; **test on your UE version before relying on it** |
| Enemy (common) | 10k–25k | 3 | Same as above |
| Hero prop | 5k–20k | Nanite instead | **Yes** |
| Environment kit pieces, rocks | Any (Nanite) | — | **Yes** |
| Foliage | Low | — | Nanite foliage is supported in recent UE5; test performance |
| Translucent / masked VFX meshes | Low | — | Usually **no**; check Nanite's material limits |

- Turn on Nanite for **static environment meshes by default**.
- Skeletal meshes use **auto LODs** with a screen-size check. Co-op fights with many enemies need strong LOD2/LOD3.
- **Target hardware:** a mid-range gaming PC from about 5 years ago, at 60 fps and 1080p. Profile the grey-box early.

### 4.4 Folder Location by Feature

Organize assets **by feature, not by asset type** (the modern-UE convention), so a whole
feature can be found, moved or cut in one place. If this differs from
[ProjectStructure.md](../02_Tech/ProjectStructure.md), that doc wins.

```
Content/SL/
├── Characters/
│   ├── Shared/Skeletons/          SK_*_Skeleton, PHYS_, IK rigs, retargeters
│   ├── Shared/Animations/<BodyType>/   AS_, BS_, AM_, ABP_
│   ├── Races/<RaceID>/            body, heads, MIs, textures
│   └── Gear/<Slot>/<GearSet>/     modular gear per body type
├── Classes/<ClassID>/             ability VFX, montages, icons
├── Floors/<FLR_xxx>/              floor-specific meshes, materials, audio
├── Environment/Kits/<Kit>/        shared modular kits (dungeon, hotel, sewer…)
├── Concierge/                     host visuals, UI overlays, VO data
├── Audio/
│   ├── VO/<Speaker>/<Category>/   imported VO .wav assets
│   ├── SFX/<Category>/
│   ├── Music/
│   └── Mix/                       Sound Classes, Submixes, attenuation, concurrency
├── Materials/Master/              M_* masters, material functions
├── VFX/Shared/
└── UI/
SourceArt/  (outside Content/, in LFS/Perforce)  .blend, .spp, .psd, raw VO takes
```

---

## 5. Audio Pipeline

### 5.1 ElevenLabs: What We Use It For

| Use | ElevenLabs feature | Notes |
|-----|--------------------|-------|
| **The Concierge** (main host, thousands of lines) | **Voice Design** (describe a voice in a prompt → an original synthetic voice) | Designing an original voice avoids any likeness or consent problems. Lock the voice ID and settings once approved. |
| **NPCs** (shopkeepers, sponsors, bosses) | Voice Design + **Voice Library** (community voices) | Check each Voice Library voice's own terms and usage rules (verify current terms). |
| **Announcer / "Network" voice** | Voice Design | Distinct from the Concierge. A deep, fake-cheerful broadcast voice. |
| **Sponsor ads** (fake alien commercials) | Text-to-speech + multi-speaker dialogue features, if available | Short, very scripted, fun to do in bulk. |
| **Friends' own voices** (optional) | **Voice cloning** | **Only with that friend's explicit written consent**, stored in the repo's `Legal/` folder. |
| **Sound effects** | **ElevenLabs Sound Effects** (text-to-SFX) | Good for odd one-offs (alien crowd gasps, slime noises). Still layer it with library SFX. |
| **Music** | ElevenLabs music generation, if your tier includes it, **or** a composer friend / licensed library | Check commercial terms for generated music in particular (verify current terms). |

**Do not:** clone or imitate **any real person's voice** (celebrities, voice actors, streamers,
audiobook narrators) without their consent. That includes "sound-alikes" of characters from
the source books or their audiobooks. This is both a legal risk and against ElevenLabs' rules.

### 5.2 Line Bank: Pre-Generate, Don't Hand-Click

All scripted VO lives in **DataTables** (exported to CSV for writing and generation):

`DT_VO_Concierge`, `DT_VO_NPC`, `DT_VO_Announcer`, `DT_VO_Sponsor`

| Column | Example |
|--------|---------|
| `LineID` (row name, permanent) | `VO_Concierge_FloorIntro_FLR_012_01` |
| `Speaker` | `Concierge` |
| `Category` | `FloorIntro` |
| `ContextTag` | `VO.Concierge.FloorIntro` (GameplayTag) |
| `FloorID` / `ClassID` / `DeedTag` | `FLR_012` |
| `Text` | "Welcome to the Drowned Ballroom. Please keep your lungs inside the vehicle." |
| `DeliveryNotes` | `smug, slightly too fast, fake warmth` |
| `MadnessStage` | `0–3` (the Concierge gets less stable deeper down; see [DungeonAI.md](../01_Design/DungeonAI.md)) |
| `Weight` | `1.0` (chance of being picked among variants) |
| `VoiceVersion` | `v2` |
| `TakeStatus` | `Todo / Generated / Approved / Rejected` |
| `SoundAsset` | soft reference to the imported `SoundWave` |

**Generation script** (`Tools/Audio/generate_vo.py`, run outside the editor):

1. Read the CSV exported from the DataTable.
2. For every row with `TakeStatus = Todo` (or a changed `Text` hash), call the ElevenLabs **Text-to-Speech API** with the speaker's locked `voice_id`, model and voice settings. **The API key comes from an environment variable, never from the repo.**
3. Optionally generate **2–3 takes**, saved as `_t1`, `_t2`, `_t3`, for the reviewer to choose from.
4. Save as WAV (or high-quality output converted to 48 kHz WAV), normalized to the loudness target (e.g. −16 LUFS for dialogue; record the target in the Decision Log).
5. Write a **manifest** (`vo_manifest.json`: LineID, text hash, voice ID, model, settings, date, take chosen). If the text hash hasn't changed, don't regenerate. This saves credits.
6. Use the UE **Python editor scripting** to bulk-import the files into `Content/SL/Audio/VO/<Speaker>/<Category>/` and fill in `SoundAsset`.

### 5.3 File Naming and Versioning

```
VO_<Speaker>_<Category>_<Context>_<Variant>[_t<Take>].wav

VO_Concierge_FloorIntro_FLR_012_01.wav
VO_Concierge_DeedReact_Deed.Chaos.Environmental.Kill_03.wav   ← dots → underscores in file names
VO_Announcer_BossIntro_FLR_020_01.wav
VO_Sponsor_AdBreak_SPN_Placeholder_02.wav
```

- The **file name equals the LineID**. One line, one file.
- **Versioning:** the source of truth is the DataTable + manifest, not the file name. Raw takes go in `SourceArt/Audio/VO/<LineID>/`, timestamped. Only the **approved take** gets imported into `Content/`.
- If the Concierge's voice is redesigned, bump `VoiceVersion` and regenerate everything in a batch. That's why the manifest stores the voice ID and settings.
- **Localization (later):** same LineIDs, language folders (`VO/en/`, `VO/es/`…); UE's localization dashboard handles the text.

### 5.4 Optional: Runtime Streaming TTS

For **truly dynamic** Concierge lines (e.g. reading out a player's name, a weird custom stat or
an unusual deed combo):

- Use ElevenLabs' **streaming TTS API** (low-latency models) from a **small backend proxy**, **never** from the game client. Otherwise the API key ships to every player.
- **Cache** every generated line to disk by text hash.
- **Always have a fallback:** a pre-generated generic line plays if the request fails or takes longer than about 1.5 s.
- Costs scale with players and lines; set a monthly cap (verify current terms).
- **Recommendation:** don't build this until after the vertical slice. Pre-generated banks with template-style variety ("Ah, Contestant Number <number>…") give 90% of the feel for 0% of the runtime risk.
- If an LLM writes the dynamic lines, see [DungeonAI.md](../01_Design/DungeonAI.md) for content filters and guardrails.

### 5.5 In-Engine Audio (UE5)

| System | Use |
|--------|-----|
| **MetaSounds** (`MS_`) | All procedural SFX: footsteps by surface, randomized weapon impacts, the collapse-timer drone that gets more intense, crowd reactions driven by **Views**. Replaces most old Sound Cues. |
| **Sound Classes** (`SCL_`) | `Master` → `Dialogue`, `SFX`, `Music`, `UI`, `Ambience`. Feed the player's volume sliders. |
| **Submixes** (`SMX_`) | Group effects: reverb per floor theme, radio/PA filter for the Concierge's "speaker" voice in the world, a low-pass filter when downed. |
| **Sound Mixes / ducking** | Music and SFX duck when the Concierge speaks (the host always wins). |
| **Concurrency** | Limits on simultaneous VO and on duplicate impacts, so four-player chaos doesn't clip. |
| **Attenuation** | 3D for NPCs and the world PA; 2D ("in your head") for the Concierge's direct comments. |
| **Dialogue management** | **Recommended: a custom DataTable + `USLDialogueSubsystem`** that picks lines by `ContextTag` + `Weight` + cooldown + `MadnessStage`, avoids repeats, and replicates the chosen `LineID` (not the audio) so all co-op players hear the same line. **Dialogue Wave** assets are an alternative: good for localization and per-listener context, but heavy to author for thousands of lines. Revisit at localization time. |
| **Subtitles** | Every VO line shows subtitles from `Text`. Required for accessibility and for noisy co-op sessions. |

**Multiplayer note:** the server decides *which* line plays and sends the `LineID`. Each client
plays it locally. Audio is never streamed between players for VO.

### 5.6 Licensing Checklist (all: verify current terms)

- [ ] **ElevenLabs:** commercial use generally needs a **paid tier**. Free-tier output has historically been non-commercial and needed attribution. Check the tier and terms in effect **when the audio is generated**, and keep the invoice or receipt in `Legal/`.
- [ ] Voice Library voices: confirm each voice's sharing and commercial terms; log the voice ID and its terms.
- [ ] Voice clones: **written consent** from the person, saved in `Legal/`. No clones of real people otherwise.
- [ ] Generated SFX and music: confirm commercial rights on your tier.
- [ ] Fab/Megascans, Mixamo, Fab packs, Cascadeur, Move.ai/Rokoko: record each source and license in `Legal/AssetLicenses.csv` (asset, source, license, date, who downloaded it).
- [ ] AI concept images: reference only; don't ship them.
- [ ] Before any public release, re-check every row in `AssetLicenses.csv`.

---

## 6. Roles and Workflow for Friends

### 6.1 Roles (one person can hold several)

| Role | Owns | Good fit for |
|------|------|--------------|
| **Art Director** (usually the lead) | Art bible, final say on style, review gate approvals | Whoever has the clearest vision |
| **Character Artist** | Races, heads, gear; follows base skeletons | A friend learning Blender sculpting |
| **Environment Artist** | Floor kits, set dressing, Megascans stylization | A friend who likes level design |
| **Animator / Tech Animator** | Retargeting, ABPs, montages, Control Rig, mocap cleanup | Someone technical and patient |
| **VFX Artist** | Niagara ability effects, element library | Someone who likes shaders and particles |
| **Audio Lead** | ElevenLabs generation, MetaSounds, the mix | Someone with good ears and Python basics |
| **Writer / Voice Director** | Concierge lines, delivery notes, review of takes | The funniest friend |
| **Asset Wrangler** | Naming checks, licenses log, imports, DataTables | Someone organized (this matters most) |

### 6.2 Workflow and Review Gates

Each asset is tracked as a task (Trello, GitHub Projects or Notion) with these states:

```
Brief → Concept/Blockout → [Gate 1: Style] → Production → [Gate 2: Tech] → In-Engine → [Gate 3: In-Game] → Done
```

| Gate | Who reviews | Pass criteria |
|------|-------------|---------------|
| **Gate 1: Style** | Art Director | Silhouette reads at distance; palette fits the floor or class; matches the art bible |
| **Gate 2: Tech** | Asset Wrangler / Tech Animator | Naming, poly budget, correct skeleton, textures packed, licenses logged, validator passes |
| **Gate 3: In-Game** | Whole team at a weekly playtest | Looks right under game lighting, readable in combat, no clipping, performance OK |
| **VO Gate** | Writer + Audio Lead | Take is approved in the manifest, loudness is in range, the subtitle matches the audio |

**Weekly rhythm:** a 30-minute art and audio review call, plus a group playtest. Nothing merges
to `main` without Gate 2.

### 6.3 Art Bible Checklist

The art bible is its own short visual doc (later: `Docs/03_Pipeline/ArtBible.md` + a PureRef
board). Before production starts it must have:

- [ ] Style statement (one paragraph) + 3 "north star" paintings or paintovers
- [ ] Shape language rules (proportions per body type, silhouette tests)
- [ ] Master color palette + per-floor 2+1 color keys + class/element color codes (fire = orange, etc.)
- [ ] Material rules: master materials, texel density (e.g. 512 px/m characters, 256 px/m environment), allowed texture sizes
- [ ] Lighting rules: Safe Room lighting, dungeon lighting, Concierge "broadcast" lighting
- [ ] Character sheet template: front/side/back turnaround, scale lineup against `BT_Biped_Standard`
- [ ] Gear rules: slots, body-type variants, how much skin shows, MI color parameters
- [ ] VFX rules: element color codes, max screen coverage, friendly vs enemy readability
- [ ] UI rules: broadcast-overlay style, fonts, rarity colors (Tin → Celestial)
- [ ] Concierge visual identity sheet
- [ ] Do / Don't page (including the IP guardrails from [GameVision.md](../00_Vision/GameVision.md))

---

## 7. Phased Plan

Lines up with [Roadmap.md](../04_Production/Roadmap.md).

| Phase | Art goal | Audio goal | Exit criteria |
|-------|----------|------------|---------------|
| **0. Grey-box** | UE Mannequin + Mixamo/Game Animation Sample animations, grey BSP/modeling-tool blockouts, placeholder Fab packs | Concierge **temp voice** (ElevenLabs free/cheap tier, internal only) or text-only; temp SFX | Core loop playable with friends; toon-vs-Lumen look test done; base skeleton list locked |
| **1. Vertical Slice** | **1 floor** fully art-passed, **2–3 races** on 2 body types, **3 classes'** ability VFX, the Safe Room, the Concierge's visual identity, art bible v1 | Concierge voice **designed and locked**, ~200-line bank generated by script, MetaSounds footsteps/impacts, mix bus setup, subtitles | "Would we show this to strangers?" Pipeline proven end to end, budgets measured, all licenses logged |
| **2. Full Production Pass** | Scale out: floor kits for all ~40 themes (shared kits + floor dressing), all races, gear sets by tier, class VFX library | Full line banks (thousands of lines), NPC/sponsor voices, music, per-floor ambience and reverb | Every floor and race has art; VO coverage report shows no missing `ContextTag`s |
| **3. Polish** | LOD and performance pass, lighting polish, animation polish (mocap/Cascadeur for hero moments) | Loudness pass, repetition audit, optional runtime TTS | Friends-and-family release candidate |

**Rule:** don't produce final art for a feature until its design doc is at `Status: Review` or
higher. Grey-box is cheap; redoing final art is not.

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Stylized (toon/painterly) art direction recommended | Scales across many races and classes, reads well in co-op, cheaper, ages well |
| 2026-12-19 | Blender as the main DCC tool | Free, capable, widely taught |
| 2026-12-19 | Shared base skeletons per body type (~5), Mannequin-compatible bone names | One animation set serves many races; easy retargeting from Epic/Mixamo/Fab |
| 2026-12-19 | ElevenLabs VO is pre-generated by script from DataTables | Cheap, reviewable, versioned; no API key in the client |
| 2026-12-19 | No MetaHuman for player characters | Photoreal, human-only; clashes with the stylized look |

## Open Questions

- **Lumen or not?** Toon shading and Lumen's GI can fight. Test both in grey-box: Lumen with a toon post-process vs a cheaper baked/ambient setup.
- **Substance Painter or free tools?** It depends on budget and on whether the character artist already knows Painter.
- **How many base skeletons exactly?** 4 or 5? Does a winged race need its own?
- **Mutable plugin** vs a custom modular system: evaluate when gear count passes about 100 pieces.
- **Music:** ElevenLabs-generated, a composer friend, or a licensed library? Check commercial terms first.
- **Runtime TTS:** worth the backend cost and risk after the vertical slice?
- **The Concierge's on-screen form:** pure UI/voice, a floating object, or a full animated character? (This affects animation scope a lot.)
- **Who owns which role** among the friends? Fill in §6.1 with names.
- **USD vs FBX:** stay FBX-only until the skeletal USD workflow is proven on our UE version?
