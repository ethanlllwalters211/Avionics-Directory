# Project Structure, Naming and Engineering Standards

`Status: Draft` · `Updated: 2026-12-19`

> **This document is the project's highest-priority standard.** If a file, asset, tag, ID, branch or
> commit does not follow these rules, the change is not done. When in doubt, ask: *"Could someone
> who has never seen this project find this file, guess what it does from its name, and know who
> changed it and why?"*

It is based on the practices most professional Unreal Engine 5 teams use:

| Source | What we take from it |
|--------|----------------------|
| **Epic C++ Coding Standard** | C++ naming prefixes, formatting, `UPROPERTY` and `UFUNCTION` usage, include order |
| **Allar UE5 Style Guide** (widely adopted community standard) | Asset prefixes and suffixes, folder rules, "no spaces, no Unicode" |
| **Lyra Starter Game** (Epic's sample) | Modular Game Feature plugins, Experiences, GAS setup, Common UI, Enhanced Input |
| **Game Features / Modular Gameplay plugins** | Each big feature lives in its own plugin that can be switched on or off |
| **Gameplay Ability System (GAS)** | Abilities, effects, attributes, cues; server-authoritative and replicated |
| **World Partition, Level Instances, Data Layers** | Floor building blocks and streaming |
| **Iris / Replication Graph** | Scalable replication if we later move to dedicated servers ([Multiplayer.md](Multiplayer.md)) |

---

## Table of Contents

1. [Golden Rules](#1-golden-rules)
2. [Repository Layout](#2-repository-layout)
3. [C++ Modules and Dependency Rules](#3-c-modules-and-dependency-rules)
4. [Game Feature Plugins](#4-game-feature-plugins)
5. [Content Folder Tree](#5-content-folder-tree)
6. [Asset Naming](#6-asset-naming)
7. [C++ Naming, File Headers and Comments](#7-c-naming-file-headers-and-comments)
8. [GameplayTag Taxonomy](#8-gameplaytag-taxonomy)
9. [Data-Driven Design and Stable IDs](#9-data-driven-design-and-stable-ids)
10. [Config Files](#10-config-files)
11. [Source Control](#11-source-control)
12. [Versioning, Changelog and Code Review](#12-versioning-changelog-and-code-review)
13. [Automation, Tests and CI](#13-automation-tests-and-ci)
14. [Definition of Done](#14-definition-of-done)
15. [Decision Log](#decision-log)
16. [Open Questions](#open-questions)

---

## 1. Golden Rules

1. **Organize by feature, not by asset type.** Everything for the Pyromancer lives under `Classes/Pyromancer/`, not scattered across `Textures/`, `Materials/` and `Blueprints/`.
2. **Every asset has a type prefix** (`BP_`, `DA_`, `T_`, …). No exceptions, no "temp" names.
3. **No spaces, no Unicode, no special characters** in any file, folder, asset, tag or ID. Use `PascalCase` and `_` as the separator.
4. **IDs never change.** Display names can change any time; IDs (`CLS_Pyromancer`, `FLR_Aquarium`, `DEED_…`) are forever. See [§9](#9-data-driven-design-and-stable-ids).
5. **Designers add content through data, not code.** New class, floor, item or deed = new data row or Data Asset, not a new C++ class.
6. **The server decides.** All gameplay outcomes (damage, loot, class rolls, Director choices) are decided on the server or host. Clients ask, the server answers.
7. **Docs change in the same commit as the thing they describe.**
8. **Nothing goes into `main` without passing the build, the tests and a review.**
9. **One owner per folder.** The `CODEOWNERS` file names who reviews each area.
10. **Delete dead things.** Unused assets, commented-out code and old test maps are removed, not left "just in case". Git remembers.

---

## 2. Repository Layout

```
Sublevel/                               ← repo root (Git)
├── .github/
│   ├── workflows/                      ← CI pipelines (build, test, package)
│   ├── ISSUE_TEMPLATE/                 ← bug.md, feature.md, content-request.md
│   ├── PULL_REQUEST_TEMPLATE.md        ← includes Definition of Done checklist
│   └── CODEOWNERS                      ← who reviews which folder
├── .gitattributes                      ← LFS rules (see §11)
├── .gitignore                          ← Binaries/, Intermediate/, Saved/, DerivedDataCache/
├── .editorconfig                       ← tabs/spaces, line endings per file type
├── .clang-format                       ← C++ formatting (Epic style)
├── Sublevel.uproject
├── README.md                           ← how to clone, build, run in 5 steps
├── CHANGELOG.md                        ← Keep a Changelog format (see §12)
├── CONTRIBUTING.md                     ← short version of this document
│
├── Build/                              ← packaging & platform build settings
│   ├── BuildGraph/                     ← BuildGraph XML scripts for CI
│   ├── Scripts/                        ← build.bat / build.sh / package.ps1
│   └── Windows/                        ← icons, platform overrides
│
├── Config/                             ← project-wide .ini (see §10)
│   ├── DefaultEngine.ini
│   ├── DefaultGame.ini
│   ├── DefaultInput.ini
│   ├── DefaultGameplayTags.ini
│   ├── DefaultEditor.ini
│   └── Tags/                           ← extra tag .ini files, one per domain
│       ├── SLTags_Deed.ini
│       ├── SLTags_Floor.ini
│       └── SLTags_Director.ini
│
├── Content/                            ← core shared assets only (see §5)
│   └── Sublevel/
│
├── Docs/                               ← THIS design bible (Markdown)
│   ├── 00_Vision/ 01_Design/ 02_Tech/ 03_Pipeline/ 04_Production/ 05_Storyboard/
│   └── ADR/                            ← Architecture Decision Records: ADR-0001-UseGAS.md …
│
├── Plugins/
│   ├── GameFeatures/                   ← one plugin per major gameplay feature (see §4)
│   │   ├── SLClasses/
│   │   ├── SLDeeds/
│   │   ├── SLFloors/
│   │   ├── SLDirector/
│   │   ├── SLLoot/
│   │   ├── SLSponsors/
│   │   ├── SLSafeRoom/
│   │   └── SLRaces/
│   └── Shared/                         ← non-feature plugins (tools, third-party wrappers)
│       ├── SLAudioVO/                  ← ElevenLabs import pipeline wrapper (editor-only)
│       └── SLOnlineServices/           ← Steam / EOS session helpers
│
├── Source/                             ← C++ modules (see §3)
│   ├── Sublevel.Target.cs
│   ├── SublevelEditor.Target.cs
│   ├── SublevelServer.Target.cs        ← dedicated server target (future, see Multiplayer.md)
│   ├── SublevelCore/
│   ├── SublevelGame/
│   ├── SublevelUI/
│   ├── SublevelOnline/
│   ├── SublevelEditor/
│   └── SublevelTests/
│
├── Tools/                              ← anything that runs OUTSIDE the editor
│   ├── DataPipeline/                   ← CSV/JSON ↔ DataTable import/export, ID linter
│   ├── RollSimulator/                  ← headless class-roll simulator (Python mirror for quick checks)
│   ├── AudioPipeline/                  ← ElevenLabs batch scripts, loudness normalizer
│   └── Scripts/                        ← git hooks, setup scripts
│
└── SourceArt/                          ← raw source files (.blend, .psd, .wav masters) – LFS or separate store
    ├── Characters/ Environments/ Props/ VFX/ Audio/
    └── README.md                       ← export rules, units (1 uu = 1 cm), scale
```

**Never committed:** `Binaries/`, `Intermediate/`, `Saved/`, `DerivedDataCache/`, `*.sln`, `.vs/`, `.idea/`.

**`SourceArt/` vs `Content/`:** `SourceArt` holds the editable originals (Blender, Photoshop, WAV masters);
`Content` holds only what the engine imports. Each imported asset's *Asset Import Data* should
point to a relative `SourceArt/` path so anyone can re-import.

---

## 3. C++ Modules and Dependency Rules

### 3.1 Module List

| Module | Type | Loading phase | Responsibility |
|--------|------|---------------|----------------|
| **SublevelCore** | Runtime | `PreDefault` | Pure foundations: native GameplayTags, logging categories, stable-ID types (`FSLId`), seeded RNG (`FSLRandomStream` wrapper), math helpers, interfaces. No gameplay actors. |
| **SublevelGame** | Runtime (primary game module) | `Default` | Game framework: GameMode, GameState, PlayerState, Character, AbilitySystemComponent, AttributeSets, Experience loading, save game, Asset Manager subclass. |
| **SublevelUI** | Runtime | `Default` | Common UI base widgets, HUD framework, UI subsystems, view models (MVVM). |
| **SublevelOnline** | Runtime | `Default` | Session create/find/join, invites, presence; wraps Online Subsystem (Steam) and/or EOS. |
| **SublevelEditor** | Editor | `PostEngineInit` | Editor tools: Roll Simulator, data validators, asset naming linter, custom details panels. Never shipped. |
| **SublevelTests** | Editor / DeveloperTool | `Default` | Automation tests (unit, functional, Gauntlet controllers). Never shipped. |

Each **Game Feature plugin** (§4) has its own runtime module (e.g. `SLClassesRuntime`) and, if needed,
an editor module (`SLClassesEditor`).

### 3.2 Dependency Rules (Allowed Direction)

```
          ┌──────────────────┐
          │  SublevelEditor  │   SublevelTests
          └────────┬─────────┘        │
                   ▼                  ▼
   ┌──────────── Game Feature plugins (SLClasses, SLFloors, SLDirector, …) ────────────┐
   │                 (may depend on Game, UI, Online, Core; NOT on each other*)        │
   └────────┬────────────────────┬─────────────────────┬──────────────────────────────┘
            ▼                    ▼                     ▼
      SublevelUI ───────► SublevelGame ◄──────── SublevelOnline
            │                    │                     │
            └────────────────────┴──────────┬──────────┘
                                            ▼
                                      SublevelCore  ──► Engine modules only
```

| Rule | Detail |
|------|--------|
| **R1** | `SublevelCore` depends only on engine modules (`Core`, `CoreUObject`, `Engine`, `GameplayTags`). |
| **R2** | `SublevelGame` may depend on `SublevelCore` and engine/plugin modules (GAS, Enhanced Input, Common User). |
| **R3** | `SublevelUI` may depend on `SublevelGame` and `SublevelCore`. **Game never depends on UI.** Game broadcasts events / tags; UI listens (via GameplayMessageSubsystem or delegates). |
| **R4** | `SublevelOnline` may depend on `SublevelCore` only, plus `SublevelGame` interfaces where unavoidable. |
| **R5** | **Game Feature plugins never depend on each other directly.\*** They talk through GameplayTags, the Gameplay Message Subsystem, and interfaces declared in `SublevelCore`. *Exception:* a plugin may declare a hard dependency only when listed in an ADR (e.g. `SLClasses` → `SLDeeds` because the roll needs the Deed Profile). |
| **R6** | Editor and Test modules may depend on anything; **nothing runtime may depend on them.** Wrap editor-only code in `#if WITH_EDITOR`. |
| **R7** | No circular dependencies. Enforced by review and by CI (a script parses `*.Build.cs` and fails on cycles or forbidden edges). |
| **R8** | Public headers go in `Public/`, implementation in `Private/`. Only what other modules need goes in `Public/`. |

### 3.3 Module Folder Layout (Example)

```
Source/SublevelGame/
├── SublevelGame.Build.cs
├── Public/
│   ├── Character/        SLCharacter.h, SLCharacterMovementComponent.h
│   ├── AbilitySystem/    SLAbilitySystemComponent.h, SLAttributeSet_Core.h, SLGameplayAbility.h
│   ├── GameModes/        SLGameMode.h, SLGameState.h, SLExperienceDefinition.h
│   ├── Player/           SLPlayerController.h, SLPlayerState.h
│   ├── Save/             SLSaveGame_Season.h, SLSaveSubsystem.h
│   └── System/           SLAssetManager.h, SLGameInstance.h
└── Private/              (mirrors Public/ with .cpp files)
```

---

## 4. Game Feature Plugins

Following Lyra, each large feature is a **Game Feature plugin** under `Plugins/GameFeatures/`. A Game
Feature can be activated per *Experience* (e.g. a "Sandbox" test experience might load only
`SLClasses` and `SLDeeds`). This keeps features isolated, testable, and easy to cut.

| Plugin | Owns | Key types | Key data |
|--------|------|-----------|----------|
| **SLDeeds** | Deed logging, Deed Profile, diminishing returns | `USLDeedSubsystem`, `FSLDeedProfile` | `DT_DeedTuning` |
| **SLClasses** | Classes, subclasses, the weighted roll, Selection Booth | `USLClassDefinition`, `USLClassRollSubsystem` | `DA_Class_*`, `DT_Classes`, `DT_Subclasses`, `CT_RarityWeights` |
| **SLRaces** | Playable races, race abilities | `USLRaceDefinition` | `DA_Race_*`, `DT_Races` |
| **SLFloors** | Floor generation, objectives, modifiers, collapse timer, stairwells | `USLFloorDefinition`, `USLFloorGenSubsystem`, `ASLStairwell` | `DA_Floor_*`, `DT_FloorObjectives`, `DT_FloorModifiers`, `LI_*` room kits |
| **SLDirector** | The Concierge AI: pacing, events, commentary, rule changes | `USLDirectorSubsystem`, `USLDirectorEventDefinition` | `DA_DirEvent_*`, `DT_ConciergeLines` |
| **SLLoot** | Loot tables, loot boxes, items, achievements | `USLItemDefinition`, `USLLootBoxDefinition` | `DT_LootTables`, `DA_Item_*`, `DT_Achievements` |
| **SLSponsors** | Sponsor factions, favor, gifts, Views | `USLSponsorDefinition` | `DA_Sponsor_*` |
| **SLSafeRoom** | Shops, crafting, rest, Confessional booth | `ASLSafeRoom`, `USLShopDefinition` | `DT_ShopInventory`, `DT_Recipes` |

### 4.1 Plugin Folder Layout

```
Plugins/GameFeatures/SLClasses/
├── SLClasses.uplugin
├── Content/                       ← this feature's assets (mounted as /SLClasses/)
│   ├── Data/                      DT_Classes, DT_Subclasses, CT_RarityWeights
│   ├── Classes/
│   │   ├── Pyromancer/            DA_Class_Pyromancer, GA_Pyro_Firebolt, GE_Pyro_Burn, NS_Pyro_Firebolt, …
│   │   └── …
│   ├── SelectionBooth/            BP_SelectionBooth, WBP_ClassCard, L_SelectionBooth_Test
│   └── GameFeatureData_SLClasses  ← UGameFeatureData asset (actions: add abilities, add components, add tags)
├── Source/
│   ├── SLClassesRuntime/          Public/ Private/ SLClassesRuntime.Build.cs
│   └── SLClassesEditor/           (Roll Simulator widget backend lives here or in SublevelEditor)
└── Config/
    └── Tags/SLClassesTags.ini     ← plugin-local tags
```

---

## 5. Content Folder Tree

Core `Content/` holds **only** things shared by every feature. Feature content lives in its plugin.

```
Content/
└── Sublevel/                          ← single top-level project folder (Allar rule: never loose in Content/)
    ├── Core/
    │   ├── GameModes/                 BP_SLGameMode_Crawl, BP_SLGameState
    │   ├── Experiences/               DA_Exp_Crawl, DA_Exp_Sandbox, DA_Exp_MainMenu
    │   ├── Player/                    BP_SLCharacter_Crawler, BP_SLPlayerController
    │   ├── Input/                     IMC_Default, IMC_Combat, IA_Move, IA_Look, IA_Ability_1 …
    │   └── AbilitySystem/             GE_Core_Damage, GE_Core_Heal, GA_Core_Revive, GC_Core_Hit
    ├── Characters/
    │   ├── Mannequin/                 SK_Mannequin, ABP_Crawler, AM_Crawler_Dodge, AS_ / BS_ …
    │   └── Shared/                    Skeleton, physics assets, shared anim layers (ALI_)
    ├── Environment/
    │   ├── Shared/                    Master materials, trim sheets, decals
    │   └── Props/                     Generic props shared across floor themes
    ├── UI/
    │   ├── Foundation/                Common UI styles (button/text styles), fonts, icons
    │   ├── HUD/                       WBP_HUD_Crawl, WBP_CollapseTimer, WBP_Healthbar
    │   ├── Menus/                     WBP_MainMenu, WBP_Lobby, WBP_Settings
    │   └── Notifications/             WBP_AchievementToast, WBP_ConciergeSubtitle
    ├── Audio/
    │   ├── Mix/                       Submixes, sound classes, concurrency, attenuation
    │   ├── Music/
    │   ├── SFX/
    │   └── VO/Concierge/              SW_VO_Concierge_* (ElevenLabs imports, see ArtAndAudioPipeline.md)
    ├── VFX/Shared/                    NS_Shared_*, shared Niagara modules/emitters
    ├── Maps/
    │   ├── Frontend/                  L_MainMenu
    │   ├── Gameplay/                  L_Floor_Shell (persistent level the generator fills)
    │   └── Test/                      L_Test_Abilities, L_Test_Networking (prefix L_Test_)
    ├── Data/                          DT_ / CT_ shared across features (e.g. DT_Attributes)
    └── Developers/                    ← personal sandboxes, never referenced by real content
```

Rules:

- **Developers folder:** each person has `Developers/<Name>/`. CI fails if a non-Developers asset references anything in `Developers/`.
- **Max depth:** try to stay within 6 folders below `Content/Sublevel/`.
- **Redirectors:** after moving assets, run *Fix Up Redirectors* before committing.
- **Variants** go in the same folder as the base, distinguished by suffix (`_Red`, `_Damaged`, `_01`).

---

## 6. Asset Naming

**Pattern:** `Prefix_BaseName_Variant_Suffix`

- `BaseName` = the feature or object, in PascalCase (`Pyromancer`, `Aquarium`, `Crawler`).
- `Variant` = optional descriptor or two-digit number (`Damaged`, `01`).
- `Suffix` = optional, for texture types and a few others.

Examples: `SM_Aquarium_Tank_Large_01`, `T_Crawler_Jacket_N`, `GA_Pyro_Firebolt`, `MI_Aquarium_Glass_Cracked`.

### 6.1 Prefix Table

| Category | Asset type | Prefix | Example |
|----------|-----------|--------|---------|
| **Blueprints** | Blueprint (Actor/Object) | `BP_` | `BP_Stairwell_Locked` |
| | Blueprint Component | `BPC_` | `BPC_Interactable` |
| | Blueprint Interface | `BPI_` | `BPI_Lootable` |
| | Blueprint Function Library | `BPFL_` | `BPFL_DeedHelpers` |
| | Blueprint Macro Library | `BPML_` | `BPML_Common` |
| | Enumeration (BP) | `E_` | `E_LootTier` |
| | Structure (BP) | `F_` | `F_FloorSpawnEntry` |
| | Game Feature Data | `GameFeatureData_` (engine convention) | `GameFeatureData_SLFloors` |
| **Data** | Primary Data Asset / Data Asset | `DA_` | `DA_Class_Pyromancer` |
| | Data Table | `DT_` | `DT_Classes` |
| | Curve Table | `CT_` | `CT_RarityWeights` |
| | Curve (Float/Vector/Color) | `Curve_` | `Curve_CollapseTimer_Speed` |
| | String Table | `ST_` | `ST_ConciergeLines_EN` |
| **GAS** | Gameplay Ability | `GA_` | `GA_Pyro_Firebolt` |
| | Gameplay Effect | `GE_` | `GE_Pyro_Burn` |
| | Gameplay Cue (Notify) | `GC_` | `GC_Pyro_Burn` |
| | Attribute Set (BP data) | `AS_Attr_` *(rare, usually C++)* | — |
| **AI** | Behavior Tree | `BT_` | `BT_Goblin_Melee` |
| | Blackboard | `BB_` | `BB_Enemy` |
| | BT Task / Decorator / Service | `BTT_` / `BTD_` / `BTS_` | `BTT_FindCover` |
| | EQS Query | `EQS_` | `EQS_FindFlank` |
| | State Tree | `STT_` | `STT_Director_Pacing` |
| **Input** | Input Action | `IA_` | `IA_Dodge` |
| | Input Mapping Context | `IMC_` | `IMC_Combat` |
| **Levels** | Level / Map | `L_` | `L_Floor_Shell` |
| | Level Instance / Packed Level Actor | `LI_` / `PLA_` | `LI_Aquarium_Room_Tank_01` |
| | Level Sequence (cinematic) | `LS_` | `LS_Intro_Collapse` |
| | Data Layer | `DL_` | `DL_Aquarium_Flooded` |
| **Meshes** | Static Mesh | `SM_` | `SM_Aquarium_Coral_03` |
| | Skeletal Mesh | `SK_` | `SK_Crawler_Base` |
| | Skeleton | `SKEL_` | `SKEL_Humanoid` |
| | Physics Asset | `PHYS_` | `PHYS_Crawler_Base` |
| **Animation** | Animation Sequence | `A_` | `A_Crawler_Run_Fwd` |
| | Animation Blueprint | `ABP_` | `ABP_Crawler` |
| | Anim Layer Interface | `ALI_` | `ALI_ClassLayers` |
| | Animation Montage | `AM_` | `AM_Pyro_Cast` |
| | Blend Space | `BS_` | `BS_Crawler_Locomotion` |
| | Aim Offset | `AO_` | `AO_Crawler_Rifle` |
| | Pose Asset | `PA_` | `PA_Face_Visemes` |
| | Control Rig | `CR_` | `CR_Crawler` |
| | IK Rig / Retargeter | `IK_` / `RTG_` | `RTG_Mannequin_To_Goblin` |
| **Materials** | Material | `M_` | `M_Master_Surface` |
| | Material Instance | `MI_` | `MI_Aquarium_Glass` |
| | Material Function | `MF_` | `MF_Triplanar` |
| | Material Parameter Collection | `MPC_` | `MPC_FloorCollapse` |
| | Post Process Material | `PP_` | `PP_Concierge_Glitch` |
| **Textures** | Texture | `T_` + suffix | `T_Crawler_Jacket_D` |
| | Render Target | `RT_` | `RT_Minimap` |
| | Texture Cube | `TC_` | `TC_SafeRoom_Sky` |
| **VFX** | Niagara System | `NS_` | `NS_Pyro_Firebolt` |
| | Niagara Emitter | `NE_` | `NE_Sparks_Small` |
| | Niagara Module Script | `NMS_` | `NMS_FloorCollapseDust` |
| **Audio** | Sound Wave | `SW_` | `SW_VO_Concierge_Intro_001` |
| | Sound Cue | `SC_` | `SC_Footstep_Stone` |
| | MetaSound Source / Patch | `MS_` / `MSP_` | `MS_Music_Combat` |
| | Sound Attenuation | `ATT_` | `ATT_Concierge_PA` |
| | Sound Class / Submix / Mix | `SCL_` / `SMX_` / `MIX_` | `SMX_VO` |
| | Sound Concurrency | `SCON_` | `SCON_Footsteps` |
| **UI** | Widget Blueprint | `WBP_` | `WBP_ClassCard` |
| | Common UI style | `UIS_` (Button `UIS_Btn_`, Text `UIS_Txt_`) | `UIS_Btn_Primary` |
| | Font / Font Face | `Font_` / `FontFace_` | `Font_Concierge` |
| | Slate Brush | `Brush_` | `Brush_Panel_Rounded` |
| **Misc** | Media / Video | `MP_` / `MED_` | `MED_SponsorAd_01` |
| | Physical Material | `PM_` | `PM_Stone` |
| | Camera Shake | `CS_` | `CS_FloorCollapse` |
| | Editor Utility Widget | `EUW_` | `EUW_RollSimulator` |
| | Editor Utility Blueprint | `EUB_` | `EUB_RenameValidator` |

### 6.2 Texture Suffixes

| Suffix | Meaning | Compression / sRGB |
|--------|---------|--------------------|
| `_D` | Diffuse / Base Color | Default, sRGB on |
| `_N` | Normal (DirectX / green-down, UE default) | Normalmap, sRGB off |
| `_ORM` | Packed: R = Ambient **O**cclusion, G = **R**oughness, B = **M**etallic | Masks, sRGB off |
| `_E` | Emissive | Default, sRGB on |
| `_M` | Single mask | Masks / Grayscale, sRGB off |
| `_A` / `_O` | Alpha / Opacity | Grayscale, sRGB off |
| `_H` | Height / Displacement | Grayscale, sRGB off |
| `_UI` | UI texture | UserInterface2D, no mips |

### 6.3 Data Asset Name Pattern

`DA_<Kind>_<Name>` where `<Kind>` matches the Primary Asset Type: `DA_Class_`, `DA_Subclass_`,
`DA_Race_`, `DA_Floor_`, `DA_Objective_`, `DA_Modifier_`, `DA_Item_`, `DA_LootBox_`, `DA_Sponsor_`,
`DA_DirEvent_`, `DA_Exp_` (Experience).

### 6.4 Enforcement

- **Asset naming validator** (`UEditorValidatorBase` subclass in `SublevelEditor`) runs on save and in CI (`-run=DataValidation`). It checks prefix vs class, forbidden characters, and Developers-folder references.
- Optional: a free plugin such as Linter (based on the Allar guide) for one-off audits.

---

## 7. C++ Naming, File Headers and Comments

### 7.1 Type Prefixes (Epic) + Project Prefix `SL`

| Epic prefix | Used for | Sublevel example |
|-------------|----------|------------------|
| `U` | Classes deriving from `UObject` | `USLClassRollSubsystem`, `USLClassDefinition` |
| `A` | Classes deriving from `AActor` | `ASLCharacter`, `ASLStairwell` |
| `F` | Structs and plain classes | `FSLDeedProfile`, `FSLClassRow` |
| `E` | Enums (use `enum class`, `uint8`) | `ESLRarityTier` |
| `I` | Interfaces | `ISLInteractable` (`USLInteractable` is the UInterface) |
| `T` | Templates | `TSLWeightedPool<T>` |
| `S` | Slate widgets | `SSLRollHistogram` |
| `b` | Boolean variables | `bIsDowned`, `bCanReroll` |

### 7.2 Other C++ Rules

| Element | Convention | Example |
|---------|-----------|---------|
| Files | Type name without prefix letter | `SLClassRollSubsystem.h/.cpp` |
| Functions | PascalCase, verb first | `RollClassCards()`, `GetEffectiveScore()` |
| Variables | PascalCase | `CollapseTimeRemaining` |
| Booleans | `b` prefix, question form | `bHasClaimedUnique` |
| Out params | `Out` prefix | `TArray<FSLClassCard>& OutCards` |
| Server RPCs | `Server_` prefix | `Server_RequestReroll()` |
| Client RPCs | `Client_` prefix | `Client_ShowSelectionBooth()` |
| Multicast | `Multicast_` prefix | `Multicast_PlayConciergeLine()` |
| RepNotify | `OnRep_` + property | `OnRep_CollapseTimeRemaining()` |
| Delegates | `F<Name>Signature` / `On<Event>` | `FSLOnClassChosenSignature OnClassChosen` |
| Log categories | `LogSL<Area>` | `LogSLClasses`, `LogSLDirector` |
| Console vars | `sl.<area>.<name>` | `sl.director.ForceEvent`, `sl.floors.Seed` |
| Stats | `STATGROUP_SL<Area>` | `STATGROUP_SLFloorGen` |
| Constants | PascalCase in a namespace | `SL::Classes::MaxCardsOffered` |

- Always `UPROPERTY()` on `UObject*` members (or use `TObjectPtr<>`) so GC can see them.
- Expose to Blueprint deliberately: `BlueprintReadOnly` by default, `BlueprintReadWrite` only with a reason.
- Every `UPROPERTY`/`UFUNCTION` visible in the editor has `Category = "Sublevel|<Area>"` and a tooltip comment.
- Include order: own header first, then engine, then project. Use forward declarations in headers.
- `check()` for programmer errors, `ensure()` for recoverable surprises, `UE_LOG` for data errors.
- Formatting by `.clang-format` (Epic style: tabs, braces on new lines). Run before committing.

### 7.3 File Header

Every C++ file starts with:

```cpp
// Copyright (c) 2026 <Studio Name>. All rights reserved.
//
// SLClassRollSubsystem.h
// Module : SLClassesRuntime
// Purpose: Builds weighted class/subclass pools from a crawler's Deed Profile and draws cards.
// Design : Docs/01_Design/ClassSystem.md §3
```

Keep it to these lines. Authorship and history come from Git, not the header.

### 7.4 Comments and Documentation

- **Doxygen-style** `/** … */` on every public class, function and `UPROPERTY` (this text shows as the editor tooltip).
- Comment **why**, not what. `// Jitter is applied after affinity so it cannot zero out matching classes.`
- Link to design docs with section numbers: `// See ClassSystem.md §3.4 (pity counter).`
- `TODO(name): …` and `FIXME(name): …` must name an owner and, ideally, an issue number: `TODO(alex, #142)`.
- Blueprints: every graph larger than one screen uses **comment boxes** with colors by purpose (blue = input, green = logic, red = network/authority, yellow = debug). Collapse repeated logic into functions. No "spaghetti" over 20 nodes per function.
- Big decisions go into an **ADR** (`Docs/ADR/ADR-NNNN-Title.md`): context, decision, consequences.

---

## 8. GameplayTag Taxonomy

GameplayTags are the project's shared vocabulary. They are declared in **two places**:

1. **Native tags (C++)** for anything code references, in `SublevelCore/Public/SLGameplayTags.h/.cpp` using `UE_DECLARE_GAMEPLAY_TAG_EXTERN` / `UE_DEFINE_GAMEPLAY_TAG_COMMENT`. Code never uses string literals for tags.
2. **.ini tags** for designer-only tags, in `Config/Tags/SLTags_<Domain>.ini` (and plugin-local `Config/Tags/`). Each tag has a `DevComment`.

```cpp
// SLGameplayTags.h
namespace SLTags
{
	SUBLEVELCORE_API UE_DECLARE_GAMEPLAY_TAG_EXTERN(State_Downed);
	SUBLEVELCORE_API UE_DECLARE_GAMEPLAY_TAG_EXTERN(Event_Floor_CollapseWarning);
}
// SLGameplayTags.cpp
UE_DEFINE_GAMEPLAY_TAG_COMMENT(SLTags::State_Downed, "State.Downed", "Crawler is downed and can be revived.");
```

```ini
; Config/Tags/SLTags_Deed.ini
[/Script/GameplayTags.GameplayTagsList]
GameplayTagList=(Tag="Deed.Combat.Kill.Element.Fire",DevComment="Killed an enemy with fire damage as the final blow")
```

### 8.1 Root Categories

| Root | Purpose | Examples |
|------|---------|----------|
| `Ability.` | Identifies abilities and ability types | `Ability.Class.Pyro.Firebolt`, `Ability.Type.Movement.Dodge` |
| `Ability.Cooldown.` | Cooldown tags granted by GEs | `Ability.Cooldown.Pyro.Firebolt` |
| `InputTag.` | Binds Enhanced Input actions to abilities (Lyra pattern) | `InputTag.Ability.Primary`, `InputTag.Interact` |
| `State.` | Current conditions on an actor | `State.Downed`, `State.Dead`, `State.InSafeRoom`, `State.Stealthed` |
| `Status.` | Buffs/debuffs (from GEs) | `Status.Debuff.Burning`, `Status.Buff.Hasted` |
| `Damage.` | Damage type | `Damage.Element.Fire`, `Damage.Physical.Blunt` |
| `Deed.` | Logged player actions (see [ClassSystem.md](../01_Design/ClassSystem.md)) | `Deed.Social.Insult.Concierge` |
| `Event.` | One-off gameplay events / messages | `Event.Floor.CollapseWarning`, `Event.Achievement.Unlocked` |
| `Floor.` | Floor themes, objectives, modifiers | `Floor.Theme.Aquarium`, `Floor.Objective.Escort`, `Floor.Modifier.GravityFlip` |
| `Director.` | Concierge moods, event types, rule changes | `Director.Mood.Bored`, `Director.Event.Ambush`, `Director.Rule.NoHealing` |
| `Class.` / `Race.` | Class, subclass and race identity | `Class.Pyromancer`, `Class.Sub.Pyro.Ashwalker`, `Race.Gnollkin` |
| `Item.` / `Loot.` | Item categories, rarity | `Item.Type.Weapon.Blade`, `Loot.Tier.Gold` |
| `Sponsor.` | Sponsor factions | `Sponsor.Faction.Glimmerco` |
| `GameplayCue.` | Required root for GAS cues | `GameplayCue.Pyro.Burn` |
| `UI.` | UI layers and actions (Common UI) | `UI.Layer.Modal`, `UI.Action.Back` |
| `Cheat.` / `Debug.` | Dev-only, stripped from shipping | `Cheat.GodMode` |

Rules: PascalCase segments; most general → most specific; no plural/singular mixing (`Kill`, not `Kills`);
tags are **never deleted while referenced** — use *Tag Redirects* in `DefaultGameplayTags.ini` when a tag must move.

---

## 9. Data-Driven Design and Stable IDs

### 9.1 Philosophy

| Layer | Holds | Edited by |
|-------|-------|-----------|
| **C++** | Systems: *how* rolls, floors, abilities and the Director work | Programmers |
| **Primary Data Assets** | Rich, per-thing definitions (a class, a floor theme, a Director event) with asset references | Designers |
| **DataTables / CurveTables** | Bulk numeric tuning and long lists (deed tuning, loot tables, rarity weights) | Designers, often via CSV/JSON in a spreadsheet |
| **Blueprints** | Glue, presentation, one-off behavior | Designers / tech designers |

### 9.2 Primary Data Assets + Asset Manager

- Definitions subclass `UPrimaryDataAsset` and override `GetPrimaryAssetId()` to return `{Type, ID}` (e.g. `{SLClass, CLS_Pyromancer}`).
- `USLAssetManager` (subclass of `UAssetManager`) is set in `DefaultEngine.ini`. Primary Asset Types are registered in `DefaultGame.ini` → *Asset Manager* settings, with scan directories per plugin.
- Use **soft references** (`TSoftObjectPtr`, `TSoftClassPtr`) in definitions so the hundreds of classes are not all loaded at once. Load async through the Asset Manager with **bundles** (`UI` bundle for icons and card art, `Game` bundle for abilities and meshes).
- Game Feature plugins register their own Primary Asset Types in their `GameFeatureData` asset.

### 9.3 Stable IDs — the "Never Rename IDs" Rule

| Thing | ID format | Example |
|-------|-----------|---------|
| Class | `CLS_<Name>` | `CLS_Pyromancer` |
| Subclass | `SUB_<ClassShort>_<Name>` | `SUB_Pyro_Ashwalker` |
| Race | `RACE_<Name>` | `RACE_Gnollkin` |
| Floor theme | `FLR_<Name>` | `FLR_Aquarium` |
| Objective | `OBJ_<Name>` | `OBJ_EscortVIP` |
| Modifier | `MOD_<Name>` | `MOD_GravityFlip` |
| Deed (tuning row) | `DEED_<Path>` mirrors tag | `DEED_Combat_Kill_Element_Fire` |
| Item | `ITM_<Category>_<Name>` | `ITM_Weapon_RustyCleaver` |
| Achievement | `ACH_<Name>` | `ACH_FirstBlood` |
| Director event | `DEV_<Name>` | `DEV_SurpriseAmbush` |
| Concierge line | `VO_CON_<Context>_<NNN>` | `VO_CON_ClassReveal_014` |
| Sponsor | `SPN_<Name>` | `SPN_Glimmerco` |

1. **The ID is the DataTable row name and the Primary Asset ID.** It is set once at creation.
2. **IDs are never renamed, never reused.** Change `DisplayName` (an `FText`, localizable) instead.
3. **Retiring** content: set `bDeprecated = true`. The row stays so old save files still load. The roll and generators skip deprecated entries.
4. **Save files store IDs, never asset paths or array indices.**
5. **ID registry:** `Tools/DataPipeline/id_lint.py` (and an editor validator) fails CI on duplicate IDs, IDs that break the pattern, or IDs that disappear between commits without a deprecation flag.
6. **All player-facing text** lives in `FText` / String Tables (`ST_`) for future localization. No hard-coded strings in UI.

---

## 10. Config Files

| File | Contents |
|------|----------|
| `DefaultEngine.ini` | Asset Manager class, net driver (Steam/EOS), Iris toggle, renderer, GameInstance class |
| `DefaultGame.ini` | Project version (`ProjectVersion=`), Primary Asset Types, packaging rules, maps to cook |
| `DefaultInput.ini` | Enhanced Input default classes |
| `DefaultGameplayTags.ini` | Tag settings, tag redirects, `ImportTagsFromConfig=True` |
| `Config/Tags/*.ini` | Domain tag lists |
| `DefaultEditor.ini` / `DefaultEditorPerProjectUserSettings.ini` | Shared editor settings (validator on save, etc.) |

Personal overrides go in `Saved/Config/` (never committed). Platform overrides go in `Config/<Platform>/`.

---

## 11. Source Control

### 11.1 Git + LFS vs Perforce

| | **Git + Git LFS** | **Perforce (Helix Core)** |
|---|---|---|
| Cost (small team) | Free–low (GitHub/GitLab LFS storage packs, or self-host) | Free for up to 5 users / 20 workspaces; paid beyond |
| Large binaries | OK with LFS; repo clones get heavy over years | Built for it; industry standard at big studios |
| File locking | LFS locking works (`git lfs lock`) but is opt-in | Native exclusive checkout, integrated in UE editor |
| UE editor integration | Git plugin (beta-quality but usable); many use external clients | First-class, very mature |
| Familiarity / tooling | Most people already know it; GitHub PRs, Actions | Learning curve; needs a server you maintain |
| Branching | Cheap and familiar | Streams; powerful but heavier |

**Recommendation for a small friend team: Git + Git LFS on GitHub** (private repo), with LFS
file locking turned on for `.uasset` and `.umap`. It is free/cheap, familiar, and pairs with GitHub
Actions and PR reviews. **Revisit Perforce** if the team grows past ~6 people, the repo passes
~100 GB of LFS data, or binary merge conflicts become frequent. (Alternative worth a look: Unity's
Plastic/"Unity Version Control" or Diversion — both handle binaries better than Git but are less common for UE.)

### 11.2 `.gitattributes` Example

```gitattributes
# --- Text normalisation ---
* text=auto eol=lf
*.bat  text eol=crlf
*.ps1  text eol=crlf
*.sln  text eol=crlf

# --- Unreal assets (locked: binary, unmergeable) ---
*.uasset   filter=lfs diff=lfs merge=lfs -text lockable
*.umap     filter=lfs diff=lfs merge=lfs -text lockable

# --- Source art ---
*.blend    filter=lfs diff=lfs merge=lfs -text lockable
*.fbx      filter=lfs diff=lfs merge=lfs -text
*.psd      filter=lfs diff=lfs merge=lfs -text lockable
*.spp      filter=lfs diff=lfs merge=lfs -text lockable
*.png      filter=lfs diff=lfs merge=lfs -text
*.tga      filter=lfs diff=lfs merge=lfs -text
*.exr      filter=lfs diff=lfs merge=lfs -text

# --- Audio / video ---
*.wav      filter=lfs diff=lfs merge=lfs -text
*.mp3      filter=lfs diff=lfs merge=lfs -text
*.ogg      filter=lfs diff=lfs merge=lfs -text
*.mp4      filter=lfs diff=lfs merge=lfs -text

# --- Binaries / third party ---
*.dll      filter=lfs diff=lfs merge=lfs -text
*.lib      filter=lfs diff=lfs merge=lfs -text
*.so       filter=lfs diff=lfs merge=lfs -text
*.zip      filter=lfs diff=lfs merge=lfs -text

# --- Data kept as text on purpose (diffable) ---
*.csv      text
*.json     text
*.ini      text
```

Also: enable **One File Per Actor** (World Partition) so two people can edit the same level without
locking the whole `.umap`.

### 11.3 Branching: Trunk-Based with Short Feature Branches

```
main ──●────●────●──────●────●────●──── (always builds, always playable)
        \       /        \       /
         feat/classes-roll-sim  fix/floors-stairwell-spawn
                                       \
release/0.3 ───────────────────────●────●── (cut for a playtest; only fixes cherry-picked)
```

| Branch | Rule |
|--------|------|
| `main` | Protected. Merge only by PR with green CI and 1 approval. Always playable. |
| `feat/<scope>-<short-desc>` | New work. Lives **≤ 3 days**; merge small and often. Hide unfinished work behind a Game Feature toggle or CVar. |
| `fix/<scope>-<short-desc>` | Bug fixes. |
| `chore/`, `docs/`, `art/`, `audio/` | Non-code work, same rules. |
| `release/<major>.<minor>` | Cut for a playtest build. Only fixes; fixes go to `main` first, then cherry-pick. |
| Tags | `v0.3.0` on each release build. |

**Binary assets:** lock before editing (`git lfs lock Content/…/BP_Stairwell.uasset`), unlock after merge.
Big map work: claim it in the team channel first.

### 11.4 Commit Messages: Conventional Commits

```
<type>(<scope>): <short summary, imperative, ≤ 72 chars>

<optional body: what and why>

<optional footer: Refs #123, BREAKING CHANGE: …>
```

| Types | `feat`, `fix`, `perf`, `refactor`, `test`, `docs`, `art`, `audio`, `build`, `ci`, `chore`, `revert` |
|-------|-----|
| **Scopes** | `core`, `game`, `ui`, `online`, `editor`, `classes`, `deeds`, `races`, `floors`, `director`, `loot`, `sponsors`, `saferoom`, `audio`, `vfx`, `anim`, `data`, `tools`, `docs` |

Examples:

```
feat(classes): add pity counter to subclass roll
fix(floors): stop stairwells spawning inside walls on seed 0x5EED
chore(loot): rebalance Gold loot box weights in DT_LootTables
docs(tech): add Multiplayer session flow diagram
```

A `commit-msg` git hook in `Tools/Scripts/` (or commitlint in CI) enforces the format.

---

## 12. Versioning, Changelog and Code Review

### 12.1 Versioning

- **Semantic Versioning** `MAJOR.MINOR.PATCH` for player-facing builds, plus a CI **build number**: `0.3.1+build.457` (shown in the main menu corner and in every bug report).
  - `0.x` = pre-release. `MINOR` = new playtest milestone, `PATCH` = fixes only. `1.0.0` = friends-and-family release.
- Stored in `DefaultGame.ini` (`ProjectVersion`) and stamped by CI.
- **Network version check:** clients and hosts must match `MAJOR.MINOR` and the network compatibility checksum, or joining is refused with a clear message.
- **Save version:** the save game has its own integer `SaveVersion` with upgrade functions per step (see [Multiplayer.md](Multiplayer.md) §5).

### 12.2 Changelog

`CHANGELOG.md` uses the **Keep a Changelog** format (`Added`, `Changed`, `Fixed`, `Removed`, `Deprecated`)
under an `## [Unreleased]` section. Generate a draft from Conventional Commits at release time, then
edit it into player-friendly language for patch notes.

### 12.3 Code and Content Review

- Every PR uses the template with the **Definition of Done** checklist (§14).
- **1 approval** required (2 for `SublevelCore`, networking, or save format changes).
- PRs stay small: aim for under ~400 changed lines of code, or one feature's assets.
- Reviewers check: naming, folder location, authority/replication, data IDs, tests, docs updated.
- **Blueprint review:** attach screenshots or use the editor's Blueprint *Diff* tool; for data tables, commit a CSV/JSON export alongside so diffs are readable.
- `CODEOWNERS` routes PRs automatically (e.g. `/Plugins/GameFeatures/SLClasses/ @classes-owner`).

---

## 13. Automation, Tests and CI

### 13.1 Test Types

| Level | Tool | Examples |
|-------|------|----------|
| **Unit** | UE Automation (`IMPLEMENT_SIMPLE_AUTOMATION_TEST`) or the Catch2-based *Low Level Tests* | Diminishing-returns formula; seeded RNG gives the same output on every platform; ID parser |
| **Spec** | Automation Spec (`BEGIN_DEFINE_SPEC`) | `USLClassRollSubsystem` behaves per ClassSystem.md §3.4 guardrails |
| **Functional** | Functional Test actors in `L_Test_*` maps | Stairwell unlocks after objective; Safe Room blocks damage |
| **Data validation** | `UEditorValidatorBase` + `-run=DataValidation` commandlet | Prefixes, IDs, missing references, deprecated rows still referenced |
| **Multiplayer / soak** | **Gauntlet** (UE's test framework that launches server + clients) | 4 bots join a listen server, clear a generated floor, nobody desyncs, no crash for 60 min |
| **Performance** | Gauntlet + CSV profiler / Insights traces | Floor generation < 3 s; 60 FPS target on min-spec in L_Perf_Floor |

Test naming: `Sublevel.<Module>.<Area>.<Case>` e.g. `Sublevel.Classes.Roll.LegendaryCapUnder3Percent`.

### 13.2 The Class-Roll Simulator Test (Required)

Mirrors [ClassSystem.md §5](../01_Design/ClassSystem.md):

1. A set of **reference deed profiles** lives in `DT_TestDeedProfiles` (e.g. "Pure Pyro", "Healer-Coward", "Chaos Gremlin", "Balanced", "Empty").
2. For each profile × several world seeds, roll **100,000** times headless.
3. **Fail** if: any Legendary > 3% for any profile; any Common < 1% for its matching profile; any profile gets a hand with no card matching its top deed; Unique-tier logic ever grants a claimed Unique twice; results differ for the same seed (determinism).
4. Output a CSV + histogram artifact to CI so balance changes are visible in the PR.

Run in the editor via `EUW_RollSimulator`, and in CI via
`UnrealEditor-Cmd Sublevel.uproject -ExecCmds="Automation RunTests Sublevel.Classes.Roll" -unattended -nullrhi`.

### 13.3 CI with GitHub Actions + Self-Hosted Runner

UE builds need ~100–300 GB of disk and a strong CPU, so GitHub's hosted runners are not practical.
Use a **self-hosted runner** (a spare gaming PC or a cloud VM you start on demand) with UE installed
and a **shared Derived Data Cache** (DDC) to speed up cooking.

| Pipeline | Trigger | Steps | Target time |
|----------|---------|-------|-------------|
| **PR Check** | Every PR | Lint (commit msg, clang-format, ID lint, module-cycle check) → Compile Editor (Development) → Unit + Spec tests → Data validation → Roll Simulator | < 30 min |
| **Nightly** | 03:00 daily on `main` | Full cook + package Win64 Development → Functional tests → Gauntlet 4-player soak → upload build | < 3 h |
| **Release** | Tag `v*` | Shipping build → symbols archived → changelog → upload to Steam (branch `playtest`) via SteamCMD | — |

Tips: use **BuildGraph** scripts so CI and local builds run the same steps; post results to a Discord
webhook; keep the last 10 nightly builds; store crash dumps + symbols (e.g. Sentry or BugSplat free tier).

---

## 14. Definition of Done

A feature, asset batch or fix is **Done** only when **every** applicable box is checked. The PR template contains this list.

**Organization & naming**
- [ ] All assets use the correct prefix/suffix (§6) and live in the feature's folder or plugin (§4–5).
- [ ] No references to `Developers/` folders; redirectors fixed up.
- [ ] C++ follows Epic + `SL` naming, has file headers and Doxygen comments on public API (§7).
- [ ] New GameplayTags are declared natively (if used in code) or in the right `SLTags_*.ini`, with DevComments (§8).
- [ ] New data has stable IDs in the right format; no IDs renamed or removed (§9).

**Quality**
- [ ] Compiles with zero new warnings in Editor and Game targets.
- [ ] Automated tests added or updated; all tests and data validation pass in CI.
- [ ] Works in **multiplayer**: tested with a listen server + at least 1 client (PIE with 2 players minimum); authority checks in place.
- [ ] Works for **late joiners** and survives **save/load** where relevant.
- [ ] No obvious performance regression (stat unit / Insights spot-check for heavy features).
- [ ] Player-facing text uses `FText`/String Tables.

**Process**
- [ ] Design doc updated in the same PR (status, decision log, numbers).
- [ ] Conventional Commit messages; PR linked to its issue.
- [ ] Reviewed and approved per §12.3; LFS locks released.
- [ ] `CHANGELOG.md` `[Unreleased]` updated if player-visible.
- [ ] Debug/cheat code is behind `Cheat.`/`Debug.` tags or `#if !UE_BUILD_SHIPPING`.

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | Lyra-style Game Feature plugins per major system | Isolation, testability, can toggle features per Experience |
| 2026-12-19 | Allar style guide prefixes + feature-first folders | Industry-recognized; anyone joining knows it |
| 2026-12-19 | Project code prefix `SL` | Short, avoids collisions with engine/Lyra types |
| 2026-12-19 | Git + LFS (with locking) on GitHub | Free/cheap, familiar to a small friend team; revisit Perforce at ~6+ people |
| 2026-12-19 | Trunk-based, Conventional Commits, SemVer + build number | Keeps `main` playable and history readable |
| 2026-12-19 | IDs are permanent; deprecate, never delete | Save compatibility and data integrity across hundreds of classes |

## Open Questions

- Start from the **Lyra** sample as a base (fast, but large and opinionated) or a clean project borrowing Lyra patterns? (Suggest: clean project, copy Lyra's Experience/GAS/Common UI patterns deliberately.)
- Which UE5 version to lock to for pre-production? (Pick the latest stable at project start and only upgrade between milestones.)
- Self-hosted CI on a home PC vs on-demand cloud VM — who owns the machine?
- Use the UE Git plugin in-editor or an external client (GitHub Desktop / Fork) as the team default?
- Do we want MVVM (UMG ViewModel plugin) for all UI from day one?
