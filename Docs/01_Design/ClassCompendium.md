# Class Compendium

`Status: Draft` · `Updated: 2026-12-19`

> Seed list of **base classes**, **subclasses**, **cross-class subclasses** and **ascension
> classes** for SUBLEVEL. The roll rules live in [ClassSystem.md](ClassSystem.md); this file
> is only the *content*. Every name here is an original placeholder (see the IP Guardrails in
> [GameVision.md](../00_Vision/GameVision.md)).

---

## 1. How to Read This Document

| Column | Meaning |
|--------|---------|
| **ID** | Permanent row name in `DT_Classes` (`CLS_*`), `DT_Subclasses` (`SUB_*`) or the ascension table (`ASC_*`). Never rename or reuse an ID; change the display name instead. |
| **Display Name** | What the player sees. Free to change at any time. |
| **Tier** | Rarity tier from ClassSystem.md §3.1: Common · Uncommon · Rare · Epic · Legendary · Unique. |
| **Key Affinity Deed Tags** | The `Deed.*` gameplay tags that feed `Affinity(C, DeedProfile)`. A plain list means *any of these* raise the weight. **ALL:** means a **combination gate** (every tag must have a non-trivial score before the class can appear at all). **Hidden:** marks prerequisites the player is never told. |
| **Fantasy** | One line that pitches the class. If you can't write it in one line, the class isn't ready. |
| **Subclasses** | The three `SUB_*` rows in this class's `SubclassPool`, rolled on Floor 6. |

**ID conventions**

- Class: `CLS_<Name>` (e.g. `CLS_Pyromancer`).
- Subclass: `SUB_<ClassShort>_<Name>` (e.g. `SUB_Pyro_Ashwalker`). `<ClassShort>` is fixed per class and listed implicitly by its subclasses.
- Cross-class subclass: `SUB_Cross_<Name>`.
- Ascension class: `ASC_<Name>` (proposed prefix; see Open Questions).

### 1.1 Adding a New Class or Subclass

1. Pick a family (§2). If it fits none, put it in **Oddball** rather than making a new family.
2. Pick the tier. Check the tier spread table (§3) so the pool doesn't drift toward rare-heavy.
3. Choose **2–4 affinity tags** from ClassSystem.md §2 or from §7 below. If you need a new tag, add it to §7 *and* to `DT_DeedTuning` in the same commit.
4. Add a row here, then add the matching row to `DT_Classes` (and three rows to `DT_Subclasses`). The row name must equal the ID exactly.
5. Run the **Roll Simulator** (ClassSystem.md §5) against at least the matching profile and one unrelated profile.
6. Write the Concierge's one-line reaction for the Selection Booth (goes in the class's `DA_Class_*` asset, not here).

**Rules of thumb by tier**

| Tier | Affinity rule |
|------|---------------|
| Common / Uncommon | 1–3 tags, any of them help. Must be reachable by "normal" play. |
| Rare | Usually 2+ matching tags with meaningful scores. |
| Epic | **ALL:** combination of 3–4 tags from at least 2 different top-level categories. |
| Legendary | **ALL:** combination + at least one **Hidden** prerequisite. |
| Unique | Legendary rules + one per world. Leaves the pool when claimed. Usually a "story" class tied to the setting. |

---

## 2. Families at a Glance

| # | Family | Theme | Classes |
|---|--------|-------|---------|
| 2.1 | Elemental | Fire, frost, shock, earth, water | 8 |
| 2.2 | Martial | Weapons, fists, shields | 8 |
| 2.3 | Shadow | Stealth, theft, traps, lies | 8 |
| 2.4 | Support / Faith | Healing, shielding, shrines | 8 |
| 2.5 | Arcane | Spells, runes, portals, curses | 8 |
| 2.6 | Tinker / Craft | Building, cooking, brewing, explosives | 8 |
| 2.7 | Beast / Pet | Taming and commanding creatures | 8 |
| 2.8 | Death / Blood | Corpses, undead, HP-as-currency | 8 |
| 2.9 | Social / Showman | Performing, haggling, insulting, fame | 8 |
| 2.10 | Chaos / Comedic | Improvised violence, pranks, accidents | 8 |
| 2.11 | Nature | Plants, foraging, weather, fungus | 8 |
| 2.12 | Oddball | Classes that are a joke the dungeon is telling | 8 |

---

### 2.1 Elemental

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Frostwright` | Frostwright | Common | `Deed.Combat.Kill.Element.Frost`, `Deed.Combat.Control.Slowed` | Freezes enemies, floors, and the mood. | `SUB_Frost_Glacierback` Glacierback · `SUB_Frost_Rimeknife` Rimeknife · `SUB_Frost_Icemonger` Icemonger (sells ice to the dying) |
| `CLS_Sparkjack` | Sparkjack | Common | `Deed.Combat.Kill.Element.Shock`, `Deed.Explore.Speed.Sprint` | Lightning-fast and slightly conductive. | `SUB_Spark_Arcline` Arcline · `SUB_Spark_Overcharger` Overcharger · `SUB_Spark_StaticCling` Static Cling |
| `CLS_Pyromancer` | Pyromancer | Uncommon | `Deed.Combat.Kill.Element.Fire`, `Deed.Chaos.Environmental.Kill` | Sets things on fire, mostly on purpose. | `SUB_Pyro_Ashwalker` Ashwalker · `SUB_Pyro_Kilnheart` Kilnheart · `SUB_Pyro_Arsonist` Arsonist |
| `CLS_Mudslinger` | Mudslinger | Uncommon | `Deed.Combat.Kill.Element.Earth`, `Deed.Social.Insult.Enemy` | Throws dirt, literally and verbally. | `SUB_Mud_Bogtrotter` Bogtrotter · `SUB_Mud_Smearcaster` Smearcaster · `SUB_Mud_Tabloid` Tabloid Hurler |
| `CLS_Tidecaller` | Tidecaller | Rare | `Deed.Combat.Kill.Element.Water`, `Deed.Support.Cleanse.Ally`, `Deed.Explore.Water.Swum` | Pulls floods out of nowhere, then mops up. | `SUB_Tide_Undertow` Undertow · `SUB_Tide_Wellspring` Wellspring · `SUB_Tide_PlumbingSaint` Plumbing Saint |
| `CLS_StormBroker` | Storm Broker | Epic | **ALL:** `Deed.Combat.Kill.Element.Shock`, `Deed.Combat.Kill.Element.Water`, `Deed.Social.Trade.Profit` | Sells weather futures. The forecast is you, dying. | `SUB_Storm_Futures` Futures Trader · `SUB_Storm_Eyewall` Eyewall · `SUB_Storm_Hailmonger` Hailmonger |
| `CLS_CinderSovereign` | Cinder Sovereign | Legendary | **ALL:** `Deed.Combat.Kill.Element.Fire`, `Deed.Combat.Kill.Boss`, `Deed.Social.Perform.Audience` · **Hidden:** a boss killed by fire while the floor's Views were in the top 10% | A walking forest fire with a fan club. | `SUB_Cinder_Suncrown` Suncrown · `SUB_Cinder_Ashthrone` Ashthrone · `SUB_Cinder_Wildfire` Wildfire |
| `CLS_LastWeatherman` | The Last Weatherman | Unique | **ALL:** `Deed.Combat.Kill.Element.Fire`, `Deed.Combat.Kill.Element.Frost`, `Deed.Combat.Kill.Element.Shock`, `Deed.Combat.Kill.Element.Water` · **Hidden:** `Deed.Nature.Weather.Exposed` on 3 different floors | The only forecaster left on Earth. Finally, always right. | `SUB_Weather_SevereAlert` Severe Weather Alert · `SUB_Weather_Doppler` Doppler · `SUB_Weather_ClearSkies` Clear Skies |

### 2.2 Martial

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Brawler` | Brawler | Common | `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Combat.Damage.Taken` | Fists first, questions never. | `SUB_Brawl_Pitfighter` Pitfighter · `SUB_Brawl_Bouncer` Bouncer · `SUB_Brawl_Haymaker` Haymaker |
| `CLS_Bladehand` | Bladehand | Common | `Deed.Combat.Kill.Melee.Blade`, `Deed.Combat.Parry.Success` | Clean cuts, clean form, clean conscience (optional). | `SUB_Blade_Duelist` Duelist · `SUB_Blade_Reaver` Reaver · `SUB_Blade_WhetstoneMonk` Whetstone Monk |
| `CLS_Bulwark` | Bulwark | Uncommon | `Deed.Combat.Block.Success`, `Deed.Support.Shield.Ally`, `Deed.Combat.Damage.Taken` | A door that walks. | `SUB_Bulwark_Gatehouse` Gatehouse · `SUB_Bulwark_Spikewall` Spikewall · `SUB_Bulwark_HumanShield` Human Shield |
| `CLS_Lancer` | Lancer | Uncommon | `Deed.Combat.Kill.Melee.Polearm`, `Deed.Explore.Speed.Sprint` | Charges first. Brakes are optional. | `SUB_Lance_Skewer` Skewer · `SUB_Lance_Vaulter` Vaulter · `SUB_Lance_Jouster` Jouster |
| `CLS_Marksman` | Marksman | Rare | `Deed.Combat.Kill.Ranged.Bow`, `Deed.Combat.Kill.Ranged.Precision` | Never misses. Never shuts up about it. | `SUB_Marks_Longshot` Longshot · `SUB_Marks_Trickshot` Trickshot · `SUB_Marks_Spotter` Spotter |
| `CLS_Grappler` | Grappler | Rare | `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Combat.Throw.Enemy` | Picks up things that should not be picked up. | `SUB_Grapple_Suplexer` Suplexer · `SUB_Grapple_Chokehold` Chokehold · `SUB_Grapple_TagTeam` Tag Team |
| `CLS_Warlord` | Warlord | Epic | **ALL:** `Deed.Combat.Kill.Melee.Blade`, `Deed.Support.Buff.Ally`, `Deed.Combat.Kill.Boss` | Leads from the front. Takes credit from the back. | `SUB_Warlord_Banner` Bannerlord · `SUB_Warlord_Conqueror` Conqueror · `SUB_Warlord_MiddleManager` Middle Manager |
| `CLS_HundredHanded` | The Hundred-Handed | Legendary | **ALL:** `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Combat.Kill.Melee.Blade`, `Deed.Combat.Kill.Melee.Polearm`, `Deed.Combat.Kill.Ranged.Thrown` · **Hidden:** a kill with an enemy's own weapon | Mastered every weapon. Prefers yours. | `SUB_Hundred_Thousandcut` Thousand Cuts · `SUB_Hundred_Armory` Walking Armory · `SUB_Hundred_EmptyHand` Empty Hand |

### 2.3 Shadow

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Cutpurse` | Cutpurse | Common | `Deed.Stealth.Theft.Success`, `Deed.Economy.Gold.Hoarded` | Your pockets are a suggestion. | `SUB_Cutpurse_Pickpocket` Pickpocket · `SUB_Cutpurse_Fence` Fence · `SUB_Cutpurse_Kleptomaniac` Kleptomaniac |
| `CLS_Lurker` | Lurker | Common | `Deed.Stealth.Avoided.Encounter`, `Deed.Cowardice.Hide.Success` | Professionally not there. | `SUB_Lurk_Wallflower` Wallflower · `SUB_Lurk_Ceilingdweller` Ceiling Dweller · `SUB_Lurk_Ambusher` Ambusher |
| `CLS_Backstabber` | Backstabber | Uncommon | `Deed.Combat.Kill.Backstab`, `Deed.Stealth.Avoided.Encounter` | Treats every back as an invitation. | `SUB_Stab_Shiv` Shiv · `SUB_Stab_Assassin` Assassin · `SUB_Stab_OfficePolitician` Office Politician |
| `CLS_Trapwright` | Trapwright | Uncommon | `Deed.Stealth.Trap.Set`, `Deed.Stealth.Trap.Disarmed` | Leaves every floor more dangerous than they found it. | `SUB_Trap_Snareweaver` Snareweaver · `SUB_Trap_Minelayer` Minelayer · `SUB_Trap_Prankster` Prankster |
| `CLS_Nightveil` | Nightveil | Rare | `Deed.Stealth.Avoided.Encounter`, `Deed.Arcane.Spell.Cast`, `Deed.Explore.Dark.Navigated` | Wears darkness like a comfy hoodie. | `SUB_Veil_Umbral` Umbral · `SUB_Veil_Eclipse` Eclipse · `SUB_Veil_Blackout` Blackout |
| `CLS_DoubleAgent` | Double Agent | Rare | `Deed.Social.Lie.Success`, `Deed.Stealth.Disguise.Worn` | Works for everyone. Loyal to nobody. | `SUB_Spy_Mole` Mole · `SUB_Spy_Turncoat` Turncoat · `SUB_Spy_TripleAgent` Triple Agent |
| `CLS_Ghostwalker` | Ghostwalker | Epic | **ALL:** `Deed.Stealth.Avoided.Encounter`, `Deed.Morality.Pacifist.Floor`, `Deed.Explore.Secret.Found` | Cleared a floor and nobody noticed they were on it. | `SUB_Ghost_Phantom` Phantom · `SUB_Ghost_Rumor` Rumor · `SUB_Ghost_Unseen` The Unseen |
| `CLS_Severance` | The Severance | Legendary | **ALL:** `Deed.Combat.Kill.Backstab`, `Deed.Stealth.Theft.Success`, `Deed.Combat.Kill.Boss` · **Hidden:** a boss killed from stealth | Steals the boss's last breath, then their wallet. | `SUB_Sever_Kingslayer` Kingslayer · `SUB_Sever_Erasure` Erasure · `SUB_Sever_FinalNotice` Final Notice |

### 2.4 Support / Faith

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_FieldMedic` | Field Medic | Common | `Deed.Support.Heal.Ally`, `Deed.Support.Revive.Ally` | Bandages, pep talks, mild threats. | `SUB_Medic_Triage` Triage · `SUB_Medic_Combat` Combat Medic · `SUB_Medic_Malpractice` Malpractice |
| `CLS_Acolyte` | Acolyte | Common | `Deed.Faith.Shrine.Prayed`, `Deed.Support.Buff.Ally` | Prays to whatever is listening down here. | `SUB_Acolyte_Votary` Votary · `SUB_Acolyte_Zealot` Zealot · `SUB_Acolyte_Agnostic` Agnostic (prays to everything, just in case) |
| `CLS_Warden` | Warden | Common | `Deed.Support.Shield.Ally`, `Deed.Combat.Block.Success` | Stands between friends and teeth. | `SUB_Warden_Aegis` Aegis · `SUB_Warden_Lighthouse` Lighthouse · `SUB_Warden_Bodyguard` Bodyguard |
| `CLS_Chaplain` | Safe Room Chaplain | Uncommon | `Deed.Support.Cleanse.Ally`, `Deed.Faith.Shrine.Prayed`, `Deed.Social.Confessional.Aired` | Hears confessions. Airs the good ones. | `SUB_Chap_Confessor` Confessor · `SUB_Chap_Exorcist` Exorcist · `SUB_Chap_Televangelist` Televangelist |
| `CLS_Martyr` | Martyr | Uncommon | `Deed.Combat.Damage.Taken`, `Deed.Support.Revive.Ally`, `Deed.Death.Near.Survived` | Takes the hit so you don't have to. Will mention it. | `SUB_Martyr_Scapegoat` Scapegoat · `SUB_Martyr_Lightbearer` Lightbearer · `SUB_Martyr_Guilttrip` Guilt Trip |
| `CLS_Oathsworn` | Oathsworn | Rare | `Deed.Morality.Spare.Enemy`, `Deed.Morality.Rescue.NPC`, `Deed.Combat.Kill.Melee.Blade` | A knight who keeps promises in a world that breaks them. | `SUB_Oath_Mercy` Oath of Mercy · `SUB_Oath_Vengeance` Oath of Vengeance · `SUB_Oath_FinePrint` Oath of Fine Print |
| `CLS_Heretic` | Heretic | Epic | **ALL:** `Deed.Faith.Shrine.Desecrated`, `Deed.Support.Heal.Ally`, `Deed.Social.Insult.Concierge` | Heals with stolen miracles while heckling the host. | `SUB_Heretic_Blasphemer` Blasphemer · `SUB_Heretic_Schism` Schism · `SUB_Heretic_Iconoclast` Iconoclast |
| `CLS_UnbilledSaint` | The Unbilled Saint | Legendary | **ALL:** `Deed.Support.Revive.Ally`, `Deed.Morality.Pacifist.Floor`, `Deed.Morality.Rescue.NPC` · **Hidden:** zero `Deed.Morality.Betray.Ally` all season | So genuinely good the Concierge can't monetize it. | `SUB_Saint_Halo` Halo · `SUB_Saint_Miracle` Miracle Worker · `SUB_Saint_Patron` Patron of the Lost |

### 2.5 Arcane

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_HedgeMage` | Hedge Mage | Common | `Deed.Arcane.Spell.Cast`, `Deed.Arcane.Scroll.Read` | Self-taught from scrolls of questionable origin. | `SUB_Hedge_Generalist` Generalist · `SUB_Hedge_Wildcaster` Wildcaster · `SUB_Hedge_Plagiarist` Plagiarist |
| `CLS_Runescribe` | Runescribe | Common | `Deed.Arcane.Rune.Inscribed`, `Deed.Craft.Item.Created` | Writes on the walls. The walls write back. | `SUB_Rune_Glyphwarden` Glyphwarden · `SUB_Rune_Graffitist` Graffitist · `SUB_Rune_Calligrapher` Calligrapher |
| `CLS_Blinker` | Blinker | Uncommon | `Deed.Arcane.Portal.Used`, `Deed.Cowardice.Fled.Combat` | Teleports out of problems, sometimes into walls. | `SUB_Blink_Phasestep` Phasestep · `SUB_Blink_Displacer` Displacer · `SUB_Blink_Misplacer` Misplacer |
| `CLS_Hexer` | Hexer | Uncommon | `Deed.Arcane.Curse.Applied`, `Deed.Social.Insult.Enemy` | Petty magic for petty people. | `SUB_Hex_Jinx` Jinx · `SUB_Hex_Malison` Malison · `SUB_Hex_Grudgekeeper` Grudgekeeper |
| `CLS_Chronoclerk` | Chronoclerk | Rare | `Deed.Arcane.Spell.Cast`, `Deed.Explore.Speed.Clear` | Files time in triplicate. | `SUB_Chrono_Rewind` Rewind · `SUB_Chrono_Overtime` Overtime · `SUB_Chrono_LateFee` Late Fee |
| `CLS_Illusionist` | Illusionist | Rare | `Deed.Arcane.Spell.Cast`, `Deed.Social.Lie.Success` | Nothing they show you is real. The damage is. | `SUB_Illus_Mirage` Mirage · `SUB_Illus_Doppel` Doppel · `SUB_Illus_Catfish` Catfish |
| `CLS_VoidScholar` | Void Scholar | Epic | **ALL:** `Deed.Arcane.Scroll.Read`, `Deed.Explore.Secret.Found`, `Deed.Chaos.Random.Consumed` | Read the forbidden book. Then ate it. | `SUB_Void_Abyssal` Abyssal · `SUB_Void_Footnote` Footnote · `SUB_Void_Unspeaker` Unspeaker |
| `CLS_BasementArchmage` | Archmage of the Basement | Legendary | **ALL:** `Deed.Arcane.Spell.Cast`, `Deed.Arcane.Rune.Inscribed`, `Deed.Arcane.Portal.Used`, `Deed.Arcane.Curse.Applied` · **Hidden:** read a scroll in a language the party doesn't know | The strongest wizard alive, technically by default. | `SUB_Arch_Grandmaster` Grandmaster · `SUB_Arch_Spellwright` Spellwright · `SUB_Arch_Tenured` Tenured |

### 2.6 Tinker / Craft

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Scrapper` | Scrapper | Common | `Deed.Craft.Item.Created`, `Deed.Economy.Hoard.Junk` | Turns garbage into slightly better garbage. | `SUB_Scrap_JunkKnight` Junk Knight · `SUB_Scrap_Salvager` Salvager · `SUB_Scrap_Dumpsterlord` Dumpsterlord |
| `CLS_LineCook` | Line Cook | Common | `Deed.Craft.Food.Cooked`, `Deed.Support.Buff.Ally` | Cooks the monsters. The party eats well. | `SUB_Cook_Grillmaster` Grillmaster · `SUB_Cook_Saucier` Saucier · `SUB_Cook_FoodPoisoner` Food Poisoner |
| `CLS_Brewer` | Brewer | Common | `Deed.Craft.Potion.Brewed`, `Deed.Chaos.Random.Consumed` | Mixes potions. Tastes all of them. | `SUB_Brew_Apothecary` Apothecary · `SUB_Brew_Moonshiner` Moonshiner · `SUB_Brew_Taster` Professional Taster |
| `CLS_Demolitionist` | Demolitionist | Uncommon | `Deed.Craft.Explosive.Created`, `Deed.Chaos.Environmental.Kill` | Builds things that unbuild things. | `SUB_Demo_Sapper` Sapper · `SUB_Demo_Breacher` Breacher · `SUB_Demo_ShortFuse` Short Fuse |
| `CLS_Gunsmith` | Gunsmith | Uncommon | `Deed.Craft.Item.Created`, `Deed.Combat.Kill.Ranged.Firearm` | Every gun is a prototype. Some are recalls. | `SUB_Gun_Pistolero` Pistolero · `SUB_Gun_Artillerist` Artillerist · `SUB_Gun_Blunderbuss` Blunderbuss Enthusiast |
| `CLS_Golemwright` | Golemwright | Rare | `Deed.Craft.Item.Created`, `Deed.Pet.Command.Success`, `Deed.Craft.Item.Repaired` | Builds friends out of doors and stubbornness. | `SUB_Golem_Ironsmith` Ironsmith · `SUB_Golem_Swarmforge` Swarmforge · `SUB_Golem_Flatpack` Flatpack (some assembly required) |
| `CLS_JuryRigProphet` | Jury-Rig Prophet | Epic | **ALL:** `Deed.Craft.Explosive.Created`, `Deed.Craft.Item.Repaired`, `Deed.Chaos.Item.Misused` | Duct tape is a sacrament. | `SUB_Jury_DuctTape` Duct Tape Disciple · `SUB_Jury_Overclock` Overclock · `SUB_Jury_VoidWarranty` Void Warranty |
| `CLS_Forgeheart` | Forgeheart | Legendary | **ALL:** `Deed.Craft.Item.Created`, `Deed.Craft.Item.Repaired`, `Deed.Craft.Potion.Brewed`, `Deed.Craft.Food.Cooked` · **Hidden:** an item you crafted landed the killing blow on a boss | The dungeon's last real craftsman. What they make remembers them. | `SUB_Forge_Masterwork` Masterwork · `SUB_Forge_Soulsmith` Soulsmith · `SUB_Forge_Heirloom` Heirloom |

### 2.7 Beast / Pet

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_BeastHandler` | Beast Handler | Common | `Deed.Pet.Command.Success`, `Deed.Pet.Fed` | Has a pet. The pet has opinions. | `SUB_Handler_Packleader` Packleader · `SUB_Handler_Groomer` Groomer · `SUB_Handler_Petsitter` Petsitter |
| `CLS_RatWrangler` | Rat Wrangler | Common | `Deed.Pet.Tamed`, `Deed.Economy.Hoard.Junk` | Collects rats. Is collected by rats. | `SUB_Rat_Plaguepiper` Plaguepiper · `SUB_Rat_Swarmlord` Swarmlord · `SUB_Rat_Mischief` Mischief (a group of rats; also a lifestyle) |
| `CLS_Falconer` | Falconer | Uncommon | `Deed.Pet.Command.Success`, `Deed.Combat.Kill.Ranged.Precision` | Eyes in the sky, talons on call. | `SUB_Falcon_Skyeye` Skyeye · `SUB_Falcon_Raptor` Raptor · `SUB_Falcon_Messenger` Messenger |
| `CLS_Shapeshifter` | Shapeshifter | Uncommon | `Deed.Pet.Tamed`, `Deed.Combat.Kill.Melee.Unarmed`, `Deed.Nature.Forage.Success` | Eats a monster, borrows its shape for a while. | `SUB_Shift_Wolfskin` Wolfskin · `SUB_Shift_Bearhide` Bearhide · `SUB_Shift_Moth` Moth (drawn to the light; very bad at this) |
| `CLS_MonsterWhisperer` | Monster Whisperer | Rare | `Deed.Pet.Tamed`, `Deed.Morality.Spare.Enemy`, `Deed.Social.Persuade.Success` | Talks monsters out of eating you and into joining you. | `SUB_Whisper_Tamer` Tamer · `SUB_Whisper_Diplomat` Diplomat · `SUB_Whisper_Therapist` Monster Therapist |
| `CLS_Hivekeeper` | Hivekeeper | Rare | `Deed.Pet.Tamed`, `Deed.Pet.Command.Success`, `Deed.Nature.Plant.Grown` | Owns ten thousand bees. The bees own the room. | `SUB_Hive_Queenguard` Queenguard · `SUB_Hive_Honeymonger` Honeymonger · `SUB_Hive_Swarmcloud` Swarmcloud |
| `CLS_Chimerist` | Chimerist | Epic | **ALL:** `Deed.Pet.Tamed`, `Deed.Craft.Potion.Brewed`, `Deed.Death.Corpse.Looted` | Stitches pets together. They're happy. Probably. | `SUB_Chimera_Grafter` Grafter · `SUB_Chimera_Menagerie` Menagerie · `SUB_Chimera_Abomination` Proud Parent of an Abomination |
| `CLS_MenagerieMonarch` | The Menagerie Monarch | Legendary | **ALL:** `Deed.Pet.Tamed`, `Deed.Pet.Fed`, `Deed.Morality.Spare.Enemy` · **Hidden:** `Deed.Pet.Boss.Tamed` | Tamed a floor boss. The other floor bosses are nervous. | `SUB_Monarch_Beastcrown` Beastcrown · `SUB_Monarch_Ark` The Ark · `SUB_Monarch_Zookeeper` Zookeeper |

### 2.8 Death / Blood

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Gravedigger` | Gravedigger | Common | `Deed.Death.Corpse.Looted`, `Deed.Explore.Secret.Found` | Digs up loot, buries feelings. | `SUB_Grave_Robber` Grave Robber · `SUB_Grave_Undertaker` Undertaker · `SUB_Grave_Coroner` Coroner |
| `CLS_Bloodletter` | Bloodletter | Common | `Deed.Death.Blood.Spent`, `Deed.Combat.Kill.Melee.Blade` | Pays for power in hit points. | `SUB_Blood_Hemomancer` Hemomancer · `SUB_Blood_Leech` Leech · `SUB_Blood_Donor` Universal Donor |
| `CLS_Necromancer` | Necromancer | Uncommon | `Deed.Death.Undead.Raised`, `Deed.Death.Corpse.Looted` | Raises the dead. They are not grateful. | `SUB_Necro_Bonecaller` Bonecaller · `SUB_Necro_Lichling` Lichling · `SUB_Necro_TempAgency` Temp Agency (rents out zombies) |
| `CLS_Plaguebearer` | Plaguebearer | Uncommon | `Deed.Combat.Kill.Element.Poison`, `Deed.Chaos.Ally.FriendlyFire` | Contagious in every sense. | `SUB_Plague_Miasma` Miasma · `SUB_Plague_Rotdoctor` Rot Doctor · `SUB_Plague_Superspreader` Superspreader |
| `CLS_Revenant` | Revenant | Rare | `Deed.Death.Near.Survived`, `Deed.Combat.Kill.Melee.Blade`, `Deed.Combat.Damage.Taken` | Should have died three floors ago. Refuses. | `SUB_Rev_Unkillable` Unkillable · `SUB_Rev_Grudge` Grudge · `SUB_Rev_Lazarus` Lazarus Shift |
| `CLS_ReaperIntern` | Reaper Intern | Rare | `Deed.Combat.Kill.Overkill`, `Deed.Death.Corpse.Looted`, `Deed.Combat.Kill.Melee.Polearm` | Collects souls on commission. Behind on quota. | `SUB_Reaper_Scythe` Scythe · `SUB_Reaper_Quota` Quota Crusher · `SUB_Reaper_Soulbroker` Soulbroker |
| `CLS_Sanguinarch` | Sanguinarch | Epic | **ALL:** `Deed.Death.Blood.Spent`, `Deed.Combat.Lifesteal`, `Deed.Social.Persuade.Success` | An aristocratic bloodsucker with impeccable manners. | `SUB_Sangu_Countess` Countess · `SUB_Sangu_Nightcourt` Nightcourt · `SUB_Sangu_Bloodbank` Blood Bank |
| `CLS_DeathlessAuditor` | The Deathless Auditor | Legendary | **ALL:** `Deed.Death.Near.Survived`, `Deed.Death.Undead.Raised`, `Deed.Support.Revive.Ally` · **Hidden:** `Deed.Death.Self.Revived` | Died, filed an appeal, won. | `SUB_Auditor_Appeal` Appeal · `SUB_Auditor_Ledger` Ledger of the Dead · `SUB_Auditor_Reaperbane` Reaperbane |

### 2.9 Social / Showman

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Busker` | Busker | Common | `Deed.Social.Perform.Audience`, `Deed.Support.Buff.Ally` | Plays for tips in a death maze. | `SUB_Busk_Balladeer` Balladeer · `SUB_Busk_Drummer` War Drummer · `SUB_Busk_Kazooist` Kazooist |
| `CLS_Haggler` | Haggler | Common | `Deed.Social.Trade.Profit`, `Deed.Social.Bribe.Success` | Has never paid full price for anything, including mercy. | `SUB_Haggle_Merchant` Merchant · `SUB_Haggle_Loanshark` Loan Shark · `SUB_Haggle_Couponer` Extreme Couponer |
| `CLS_Influencer` | Influencer | Uncommon | `Deed.Social.Fame.Views`, `Deed.Social.Confessional.Aired` | Like, subscribe, survive. | `SUB_Influ_Streamer` Streamer · `SUB_Influ_Unboxer` Unboxer · `SUB_Influ_Cancelled` Cancelled (gets stronger the more the audience hates them) |
| `CLS_Silvertongue` | Silvertongue | Uncommon | `Deed.Social.Persuade.Success`, `Deed.Social.Lie.Success` | Talks enemies into bad decisions. | `SUB_Silver_Negotiator` Negotiator · `SUB_Silver_Conman` Con Artist · `SUB_Silver_Lawyer` Dungeon Lawyer |
| `CLS_Heckler` | Heckler | Uncommon | `Deed.Social.Insult.Concierge`, `Deed.Social.Insult.Enemy` | Words hurt. Theirs do damage. | `SUB_Heckle_Roastmaster` Roastmaster · `SUB_Heckle_Troll` Troll (the online kind) · `SUB_Heckle_Critic` Critic |
| `CLS_Ringmaster` | Ringmaster | Rare | `Deed.Social.Perform.Audience`, `Deed.Social.Fame.Views`, `Deed.Pet.Command.Success` | Turns every fight into a three-ring circus. | `SUB_Ring_Showrunner` Showrunner · `SUB_Ring_Liontamer` Lion Tamer · `SUB_Ring_Clowncar` Clown Car |
| `CLS_BrandAmbassador` | Brand Ambassador | Epic | **ALL:** `Deed.Social.Sponsor.Pleased`, `Deed.Social.Fame.Views`, `Deed.Economy.Gold.Spent` | Wears six sponsors' logos at once and is somehow loyal to all of them. | `SUB_Brand_Spokesmodel` Spokesmodel · `SUB_Brand_Sellout` Sellout · `SUB_Brand_Exclusive` Exclusive Partner |
| `CLS_Primetime` | Primetime | Unique | **ALL:** `Deed.Social.Fame.Views`, `Deed.Social.Insult.Concierge`, `Deed.Social.Perform.Audience`, `Deed.Social.Confessional.Aired` · **Hidden:** season's #1 Views total at the Floor 3 booth | The show's breakout star. The Concierge is jealous. | `SUB_Prime_Headliner` Headliner · `SUB_Prime_Spinoff` Spin-Off · `SUB_Prime_Finale` Season Finale |

### 2.10 Chaos / Comedic

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_FurnitureFighter` | Furniture Fighter | Common | `Deed.Combat.Kill.Improvised`, `Deed.Chaos.Environmental.Kill` | A chair is a weapon if you believe. | `SUB_Furn_Chairmaster` Chairmaster · `SUB_Furn_Tablesmith` Tablesmith · `SUB_Furn_Loveseat` Loveseat Brawler (two-handed) |
| `CLS_DoorKicker` | Door Kicker | Common | `Deed.Explore.Door.Kicked`, `Deed.Combat.Kill.Melee.Unarmed` | Has never once opened a door the normal way. | `SUB_Door_BatteringRam` Battering Ram · `SUB_Door_Knocker` Polite Knocker (knocks once, very hard) · `SUB_Door_Landlord` Landlord |
| `CLS_Gambler` | Gambler | Uncommon | `Deed.Economy.LootBox.Opened`, `Deed.Chaos.Random.Consumed` | Every action is a coin flip they love. | `SUB_Gamble_Highroller` High Roller · `SUB_Gamble_Cardsharp` Cardsharp · `SUB_Gamble_Rerollist` Rerollist |
| `CLS_Jester` | Jester | Uncommon | `Deed.Chaos.Concierge.Pranked`, `Deed.Social.Perform.Audience` | Pranks the host and lives (so far). | `SUB_Jest_Trickster` Trickster · `SUB_Jest_Mime` Mime (invisible walls are real here) · `SUB_Jest_CourtFool` Court Fool |
| `CLS_Glitch` | Glitch | Rare | `Deed.Chaos.Modifier.Exploited`, `Deed.Explore.Fall.Survived`, `Deed.Arcane.Portal.Used` | Clips through walls and through the rules. | `SUB_Glitch_Clipper` Clipper · `SUB_Glitch_Desync` Desync · `SUB_Glitch_Speedrunner` Speedrunner |
| `CLS_WalkingAccident` | Walking Accident | Rare | `Deed.Chaos.Explosion.Self`, `Deed.Chaos.Ally.FriendlyFire`, `Deed.Death.Near.Survived` | Every injury is self-inflicted, and somehow it helps. | `SUB_Accident_Clumsy` Clumsy · `SUB_Accident_Insurance` Insurance Fraud · `SUB_Accident_Domino` Domino Effect |
| `CLS_PandemoniumArtist` | Pandemonium Artist | Epic | **ALL:** `Deed.Chaos.Environmental.Kill`, `Deed.Chaos.Item.Misused`, `Deed.Chaos.Explosion.Self`, `Deed.Chaos.Concierge.Pranked` | Chaos as fine art. The critics are dead. | `SUB_Pandem_Contraption` Contraption · `SUB_Pandem_Riot` Riot · `SUB_Pandem_Masterpiece` Masterpiece |
| `CLS_Unscripted` | The Unscripted | Unique | **ALL:** `Deed.Chaos.Concierge.Pranked`, `Deed.Chaos.Modifier.Exploited`, `Deed.Social.Insult.Concierge` · **Hidden:** caused a Concierge "technical difficulties" event | Broke the show's format so badly the Concierge wrote a class just to contain them. | `SUB_Unscr_Blooper` Blooper Reel · `SUB_Unscr_Adlib` Ad-Lib · `SUB_Unscr_DeadAir` Dead Air |

### 2.11 Nature

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Forager` | Forager | Common | `Deed.Nature.Forage.Success`, `Deed.Chaos.Random.Consumed` | Eats mushrooms. Most are fine. | `SUB_Forage_Herbalist` Herbalist · `SUB_Forage_Mycophile` Mycophile · `SUB_Forage_Survivalist` Survivalist |
| `CLS_Thornward` | Thornward | Common | `Deed.Nature.Plant.Grown`, `Deed.Combat.Block.Success` | Grows hedges that bite. | `SUB_Thorn_Briarwall` Briarwall · `SUB_Thorn_Rosewhip` Rosewhip · `SUB_Thorn_Topiarist` Topiarist |
| `CLS_Ranger` | Ranger | Uncommon | `Deed.Combat.Kill.Ranged.Bow`, `Deed.Stealth.Avoided.Encounter`, `Deed.Nature.Forage.Success` | Tracks prey through concrete. | `SUB_Ranger_Pathfinder` Pathfinder · `SUB_Ranger_Hunter` Hunter · `SUB_Ranger_Poacher` Poacher |
| `CLS_Sporecaller` | Sporecaller | Uncommon | `Deed.Nature.Plant.Grown`, `Deed.Combat.Kill.Element.Poison` | Spreads spores, fungus and anxiety. | `SUB_Spore_Mycelial` Mycelial · `SUB_Spore_Puffball` Puffball · `SUB_Spore_FairyRing` Fairy Ring |
| `CLS_DungeonGardener` | Dungeon Gardener | Uncommon | `Deed.Nature.Plant.Grown`, `Deed.Morality.Pacifist.Floor`, `Deed.Craft.Food.Cooked` | Planting tomatoes in a war zone. | `SUB_Garden_Greenthumb` Green Thumb · `SUB_Garden_Compost` Compost Lord · `SUB_Garden_Scarecrow` Scarecrow |
| `CLS_Rewilder` | Rewilder | Rare | `Deed.Nature.Plant.Grown`, `Deed.Pet.Tamed`, `Deed.Nature.Weather.Exposed` | Turns concrete back into jungle. | `SUB_Rewild_Overgrowth` Overgrowth · `SUB_Rewild_Grovekeeper` Grovekeeper · `SUB_Rewild_Kudzu` Kudzu (unstoppable, unwanted) |
| `CLS_OldGrowth` | Old Growth | Epic | **ALL:** `Deed.Nature.Plant.Grown`, `Deed.Combat.Damage.Taken`, `Deed.Death.Near.Survived` | Stood still long enough to become a tree. | `SUB_Growth_Heartwood` Heartwood · `SUB_Growth_Sap` Sap · `SUB_Growth_Deadwood` Deadwood |
| `CLS_LastGardener` | The Last Gardener | Unique | **ALL:** `Deed.Nature.Plant.Grown`, `Deed.Morality.Pacifist.Floor`, `Deed.Morality.Rescue.NPC`, `Deed.Nature.Forage.Success` · **Hidden:** planted a seed on 5 different floors | Carries the final seeds of the surface world. | `SUB_Gardener_Seedvault` Seed Vault · `SUB_Gardener_Bloom` Bloom · `SUB_Gardener_Springtime` Springtime |

### 2.12 Oddball

| ID | Display Name | Tier | Key Affinity Deed Tags | Fantasy | Subclasses |
|----|--------------|------|------------------------|---------|------------|
| `CLS_Janitor` | Janitor | Common | `Deed.Explore.Map.Completed`, `Deed.Economy.Hoard.Junk` | Cleans the dungeon. The dungeon fears the mop. | `SUB_Jan_Mopknight` Mop Knight · `SUB_Jan_Custodian` Head Custodian · `SUB_Jan_Hazmat` Hazmat |
| `CLS_Intern` | Intern | Common | `Deed.Support.Buff.Ally`, `Deed.Cowardice.Fled.Combat` | Unpaid, overworked, eerily adaptable. | `SUB_Intern_Coffee` Coffee Runner · `SUB_Intern_Shadow` Job Shadow (copies an ally's last ability) · `SUB_Intern_Promoted` Promoted Without Training |
| `CLS_Tourist` | Tourist | Common | `Deed.Explore.Landmark.Visited`, `Deed.Explore.Secret.Found` | Here for the photos. | `SUB_Tour_Photographer` Photographer · `SUB_Tour_Souvenir` Souvenir Hunter · `SUB_Tour_Lost` Hopelessly Lost |
| `CLS_ProfessionalCorpse` | Professional Corpse | Uncommon | `Deed.Cowardice.PlayDead`, `Deed.Death.Near.Survived` | Plays dead so well the dead get confused. | `SUB_Possum_Method` Method Actor · `SUB_Possum_Understudy` Understudy Corpse · `SUB_Possum_Jumpscare` Jumpscare |
| `CLS_Accountant` | Accountant | Uncommon | `Deed.Economy.Gold.Hoarded`, `Deed.Social.Trade.Profit` | Calculates damage. Literally. | `SUB_Acct_Actuary` Actuary · `SUB_Acct_TaxCollector` Tax Collector · `SUB_Acct_Embezzler` Embezzler |
| `CLS_Mimic` | Mimic | Rare | `Deed.Stealth.Disguise.Worn`, `Deed.Combat.Kill.Backstab`, `Deed.Economy.LootBox.Opened` | Pretends to be a treasure chest. Fully commits. | `SUB_Mimic_Chest` Chest · `SUB_Mimic_Doorframe` Doorframe · `SUB_Mimic_Furniture` Ottoman |
| `CLS_BackgroundExtra` | The Background Extra | Epic | **ALL:** `Deed.Stealth.Avoided.Encounter`, `Deed.Cowardice.Hide.Success` · **Hidden:** no single deed tag above 15% of the profile (did a tiny bit of everything) | Did so little the dungeon had to invent a class for it. | `SUB_Extra_Crowd` Crowd Shot · `SUB_Extra_Unnamed` Unnamed Survivor · `SUB_Extra_LastOneStanding` Last One Standing |
| `CLS_Understudy` | The Understudy | Unique | **ALL:** `Deed.Social.Insult.Concierge`, `Deed.Chaos.Concierge.Pranked`, `Deed.Explore.Secret.Found` · **Hidden:** `Deed.Explore.Concierge.Backstage` | Found the backstage. Is quietly being groomed as the next host. | `SUB_Under_Heir` Heir Apparent · `SUB_Under_Saboteur` Saboteur · `SUB_Under_Stagehand` Stagehand |

---

## 3. Tier Spread (Base Classes)

| Tier | Count | Share | Target |
|------|-------|-------|--------|
| Common | 27 | 28% | Largest group |
| Uncommon | 26 | 27% | |
| Rare | 18 | 19% | |
| Epic | 12 | 12.5% | One per family |
| Legendary | 8 | 8% | ~8 |
| Unique | 5 | 5% | ~5, one per world each |
| **Total** | **96** | | 96 base classes × 3 = **288 subclasses** |

Common + Uncommon together are over half the pool by count; by *roll weight* (600 / 250 base)
they dominate even more, which matches ClassSystem.md §3.1.

**Per-family spread**

| Family | C | U | R | E | L | Uq |
|--------|---|---|---|---|---|----|
| Elemental | 2 | 2 | 1 | 1 | 1 | 1 |
| Martial | 2 | 2 | 2 | 1 | 1 | – |
| Shadow | 2 | 2 | 2 | 1 | 1 | – |
| Support / Faith | 3 | 2 | 1 | 1 | 1 | – |
| Arcane | 2 | 2 | 2 | 1 | 1 | – |
| Tinker / Craft | 3 | 2 | 1 | 1 | 1 | – |
| Beast / Pet | 2 | 2 | 2 | 1 | 1 | – |
| Death / Blood | 2 | 2 | 2 | 1 | 1 | – |
| Social / Showman | 2 | 3 | 1 | 1 | – | 1 |
| Chaos / Comedic | 2 | 2 | 2 | 1 | – | 1 |
| Nature | 2 | 3 | 1 | 1 | – | 1 |
| Oddball | 3 | 2 | 1 | 1 | – | 1 |

---

## 4. Cross-Class Subclasses

Cross-class subclasses are added to the Floor 6 subclass roll **on top of** the chosen class's
own pool, but only when the crawler's deed profile passes the **combination gate**. Every tag
in the gate must have a non-trivial score. Base class does not matter, unless an exclusion is
listed. They use the normal subclass rarity weights.

| ID | Display Name | Tier | Combination Gate (ALL of) | Fantasy |
|----|--------------|------|---------------------------|---------|
| `SUB_Cross_Cauterizer` | Cauterizer | Rare | `Deed.Combat.Kill.Element.Fire` + `Deed.Support.Heal.Ally` | Heals wounds by setting them on fire. It works. It hurts. |
| `SUB_Cross_BattleChef` | Battle Chef | Rare | `Deed.Craft.Food.Cooked` + `Deed.Combat.Kill.Melee.Blade` | Preps ingredients mid-fight, while they're still fighting back. |
| `SUB_Cross_ConscientiousObjector` | Conscientious Objector | Epic | `Deed.Morality.Pacifist.Floor` + `Deed.Combat.Damage.Taken` + `Deed.Combat.Block.Success` | Refuses to throw a punch. Absorbs all of them. |
| `SUB_Cross_GetawayDriver` | Getaway Driver | Uncommon | `Deed.Cowardice.Fled.Combat` + `Deed.Support.Revive.Ally` | Runs away, but always takes the downed friend with them. |
| `SUB_Cross_HostageNegotiator` | Hostage Negotiator | Rare | `Deed.Social.Persuade.Success` + `Deed.Morality.Spare.Enemy` + `Deed.Morality.Rescue.NPC` | Nobody has to die today. Probably. |
| `SUB_Cross_RatingsArsonist` | Ratings Arsonist | Epic | `Deed.Combat.Kill.Element.Fire` + `Deed.Social.Insult.Concierge` + `Deed.Social.Fame.Views` | Burns the set down live, and the numbers have never been better. |
| `SUB_Cross_TrashPanda` | Trash Panda | Uncommon | `Deed.Economy.Hoard.Junk` + `Deed.Stealth.Theft.Success` + `Deed.Pet.Tamed` | Steals junk with a raccoon crew. Excellent dental plan. |
| `SUB_Cross_WorkplaceHazard` | Workplace Hazard | Rare | `Deed.Chaos.Environmental.Kill` + `Deed.Craft.Explosive.Created` + `Deed.Chaos.Ally.FriendlyFire` | A safety poster's worst nightmare, with a body count. |
| `SUB_Cross_FuneralCaterer` | Funeral Caterer | Rare | `Deed.Death.Corpse.Looted` + `Deed.Craft.Food.Cooked` | Does the wake and the menu. Don't ask about the menu. |
| `SUB_Cross_Snitch` | Snitch | Epic | `Deed.Morality.Betray.Ally` + `Deed.Social.Lie.Success` + `Deed.Social.Sponsor.Pleased` | Sells out the party to sponsors for perks. The party will find out. |
| `SUB_Cross_CeilingSpecialist` | Ceiling Specialist | Rare | `Deed.Chaos.Environmental.Kill` + `Deed.Explore.Fall.Survived` + `Deed.Cowardice.Hide.Success` | Lives in the rafters and drops things (including themselves) on people. |
| `SUB_Cross_PoisonSommelier` | Poison Sommelier | Epic | `Deed.Craft.Potion.Brewed` + `Deed.Combat.Kill.Element.Poison` + `Deed.Chaos.Random.Consumed` | Has built up an immunity. Pairs a nice hemlock with fish. |
| `SUB_Cross_SearchAndRescue` | Search and Rescue | Rare | `Deed.Pet.Command.Success` + `Deed.Morality.Rescue.NPC` + `Deed.Explore.Map.Completed` | Crawler-and-dog team that finds everyone. Literally everyone. |
| `SUB_Cross_InsultDuelist` | Insult Duelist | Uncommon | `Deed.Social.Insult.Enemy` + `Deed.Combat.Parry.Success` | Every parry comes with a burn. |
| `SUB_Cross_LuckyIdiot` | Lucky Idiot | Epic | `Deed.Chaos.Random.Consumed` + `Deed.Death.Near.Survived` + `Deed.Economy.LootBox.Opened` | Has no plan and keeps winning. Statistically offensive. |
| `SUB_Cross_NecroActuary` | Necro-Actuary | Rare | `Deed.Death.Undead.Raised` + `Deed.Economy.Gold.Hoarded` | Calculates the resale value of every corpse in the room. |
| `SUB_Cross_PettyVengeance` | Petty Vengeance | Uncommon | `Deed.Combat.Kill.Avenger` + `Deed.Arcane.Curse.Applied` | Remembers who downed their friend. Curses their whole bloodline. |
| `SUB_Cross_SetDresser` | Set Dresser | Rare | `Deed.Stealth.Trap.Set` + `Deed.Social.Perform.Audience` + `Deed.Craft.Item.Created` | Builds the trap *and* makes it look good on camera. |
| `SUB_Cross_ReluctantHero` | Reluctant Hero | Legendary | `Deed.Cowardice.Fled.Combat` + `Deed.Combat.Kill.Boss` · **Hidden:** fled the same boss earlier that floor | Ran away three times. Came back the fourth and won. |
| `SUB_Cross_PipeDream` | Pipe Dream | Uncommon | `Deed.Combat.Kill.Element.Water` + `Deed.Craft.Item.Repaired` + `Deed.Explore.Map.Completed` | The dungeon's plumber. Knows every pipe. Uses them as weapons. |

**Exclusions:** `SUB_Cross_Snitch` cannot roll for `CLS_UnbilledSaint` (its hidden gate forbids betrayal anyway). `SUB_Cross_ConscientiousObjector` cannot roll for any class whose top affinity tag is a kill tag.

---

## 5. Ascension Classes (Floor 9+)

Ascension classes are rolled on **Floor 9 or deeper**. They **replace the class name** but keep the
crawler's subclass and abilities, and add a capstone ability set. Each ascension class is
eligible only from certain families or classes and needs a fresh gate earned *after* Floor 6
(so early deeds can't carry a crawler through). They use Epic and Legendary weights only;
the ascension pool has its own pity counter.

| ID | Display Name | Tier | Eligible From | Ascension Gate (earned on Floor 7+) | Fantasy |
|----|--------------|------|---------------|-------------------------------------|---------|
| `ASC_Sunbreaker` | Sunbreaker | Epic | Any Elemental | `Deed.Combat.Kill.Boss` with 2+ different elements | Cracked the floor's fake sun and drank the light. |
| `ASC_ArenaEternal` | Arena Eternal | Epic | Any Martial | `Deed.Combat.Kill.Boss` + `Deed.Combat.Parry.Success` (high) | Every floor is their arena. The crowd chants their name in 40 languages. |
| `ASC_Unlisted` | The Unlisted | Legendary | Any Shadow | `Deed.Stealth.Avoided.Encounter` + `Deed.Explore.Concierge.Backstage` | Removed from the show's camera feed. The Concierge can't find them either. |
| `ASC_LowerChoirHierophant` | Hierophant of the Lower Choir | Epic | Any Support / Faith | `Deed.Support.Revive.Ally` + `Deed.Faith.Shrine.Prayed` on 3 floors | The shrines of the Sublevel answer them, specifically. |
| `ASC_Rulewright` | Rulewright | Legendary | Any Arcane | `Deed.Chaos.Modifier.Exploited` + `Deed.Arcane.Rune.Inscribed` | Can rewrite one Floor Modifier per floor. The Concierge files a complaint every time. |
| `ASC_LivingFoundry` | Living Foundry | Epic | Any Tinker / Craft | `Deed.Craft.Item.Created` (high) + `Deed.Craft.Item.Repaired` | Their body is now 40% workshop. |
| `ASC_ApexShepherd` | Apex Shepherd | Epic | Any Beast / Pet | `Deed.Pet.Tamed` + `Deed.Pet.Boss.Tamed` or 3 pets alive at once | Leads a herd of monsters the floors themselves fear. |
| `ASC_PaleRegistrar` | Pale Registrar | Legendary | Any Death / Blood | `Deed.Death.Undead.Raised` + `Deed.Death.Self.Revived` | Keeps the official list of who is allowed to stay dead. |
| `ASC_Showstopper` | Showstopper | Epic | Any Social / Showman | `Deed.Social.Fame.Views` (season top 3) + `Deed.Social.Sponsor.Pleased` | When they walk on, the show cuts to them. Always. |
| `ASC_EntropyClown` | Entropy Clown | Legendary | Any Chaos / Comedic | `Deed.Chaos.Concierge.Pranked` + `Deed.Chaos.Explosion.Self` + `Deed.Death.Near.Survived` | The universe is a joke, and they're the punchline that explodes. |
| `ASC_Worldroot` | Worldroot | Epic | Any Nature | `Deed.Nature.Plant.Grown` on every floor since Floor 6 | Their roots reach back up to the surface. Something up there is growing. |
| `ASC_StatisticalAnomaly` | Statistical Anomaly | Legendary | Any Oddball, or any class with no tag above 20% of the profile | **Hidden:** 10+ different deed categories logged after Floor 6 | Breaks the roll formula. The Concierge's actuaries are crying. |
| `ASC_ShowrunnersBane` | Showrunner's Bane | Legendary | Any class (one per world, like Unique) | `Deed.Social.Insult.Concierge` (high) + `Deed.Chaos.Concierge.Pranked` + `Deed.Explore.Concierge.Backstage` | The Concierge's personal nemesis. Every rule change targets them, and they like it. |

---

## 6. Dark-Comedy Checklist

When adding classes, keep roughly **1 in 3** classes openly funny (e.g. *Furniture Fighter*,
*Reaper Intern*, *Professional Corpse*), and give **every** class at least one funny subclass
(e.g. *Middle Manager*, *Malpractice*, *Temp Agency*). Funny classes still need real power:
"funny *and* something to lose" (Pillar 5).

---

## 7. New Deed Tags Introduced

These tags are **not** in ClassSystem.md §2. Each needs a `DT_DeedTuning` row (`Cap`, `Softness`)
and a code or Blueprint hook that fires it before the classes that use it can roll.

| Tag | Fires when… |
|-----|-------------|
| **Combat** | |
| `Deed.Combat.Kill.Element.Frost` | An enemy dies to frost / cold damage. |
| `Deed.Combat.Kill.Element.Shock` | An enemy dies to lightning / electric damage. |
| `Deed.Combat.Kill.Element.Earth` | An enemy dies to earth, stone or mud damage. |
| `Deed.Combat.Kill.Element.Water` | An enemy dies to water damage or drowning. |
| `Deed.Combat.Kill.Element.Poison` | An enemy dies to poison, disease or spores. |
| `Deed.Combat.Kill.Melee.Blade` | Killing blow with a bladed weapon. |
| `Deed.Combat.Kill.Melee.Polearm` | Killing blow with a spear, lance, scythe or other polearm. |
| `Deed.Combat.Kill.Ranged.Bow` | Killing blow with a bow or crossbow. |
| `Deed.Combat.Kill.Ranged.Firearm` | Killing blow with a gun. |
| `Deed.Combat.Kill.Ranged.Precision` | Ranged kill from long range or on a weak point. |
| `Deed.Combat.Kill.Backstab` | Kill from behind or from stealth. |
| `Deed.Combat.Kill.Boss` | Crawler deals the killing blow, or a top-2 damage share, on a floor boss. |
| `Deed.Combat.Kill.Improvised` | Kill with a non-weapon object (chair, bucket, toilet lid). |
| `Deed.Combat.Kill.Overkill` | Killing blow exceeds the target's remaining HP by 200%+. |
| `Deed.Combat.Kill.Avenger` | Kill the enemy that downed an ally within the last 60 s. |
| `Deed.Combat.Block.Success` | Blocks a hit with a shield or block ability. |
| `Deed.Combat.Parry.Success` | Times a parry correctly. |
| `Deed.Combat.Damage.Taken` | Absorbs a large amount of damage (per 100 HP taken) and survives the fight. |
| `Deed.Combat.Control.Slowed` | Applies a slow, root or freeze to an enemy. |
| `Deed.Combat.Throw.Enemy` | Picks up and throws, slams or suplexes an enemy. |
| `Deed.Combat.Lifesteal` | Heals self through damage dealt. |
| **Stealth** | |
| `Deed.Stealth.Theft.Success` | Steals from an NPC, enemy or shop without being caught. |
| `Deed.Stealth.Trap.Set` | Places a trap that later triggers on an enemy. |
| `Deed.Stealth.Trap.Disarmed` | Disarms a dungeon trap. |
| `Deed.Stealth.Disguise.Worn` | Passes an NPC or enemy check while disguised. |
| **Support / Faith** | |
| `Deed.Support.Buff.Ally` | Applies a beneficial effect to another crawler. |
| `Deed.Support.Shield.Ally` | Blocks or absorbs damage meant for an ally. |
| `Deed.Support.Cleanse.Ally` | Removes a debuff, poison or curse from an ally. |
| `Deed.Faith.Shrine.Prayed` | Uses a shrine respectfully. |
| `Deed.Faith.Shrine.Desecrated` | Loots, breaks or defiles a shrine. |
| **Arcane** | |
| `Deed.Arcane.Spell.Cast` | Casts a spell (counted per meaningful cast, not per tick). |
| `Deed.Arcane.Scroll.Read` | Reads a scroll or tome. |
| `Deed.Arcane.Rune.Inscribed` | Draws a rune or glyph in the world. |
| `Deed.Arcane.Portal.Used` | Teleports or uses a portal / blink. |
| `Deed.Arcane.Curse.Applied` | Applies a curse or hex to an enemy. |
| **Craft** | |
| `Deed.Craft.Item.Repaired` | Repairs gear or a broken world object. |
| `Deed.Craft.Food.Cooked` | Cooks a meal (bonus if it's made from a monster). |
| `Deed.Craft.Potion.Brewed` | Brews a potion or poison. |
| `Deed.Craft.Explosive.Created` | Crafts a bomb, mine or explosive. |
| **Pet** | |
| `Deed.Pet.Tamed` | Tames or befriends a creature. |
| `Deed.Pet.Fed` | Feeds or cares for a companion. |
| `Deed.Pet.Boss.Tamed` | Tames a floor boss instead of killing it (very rare; hidden). |
| **Death / Blood** | |
| `Deed.Death.Corpse.Looted` | Loots or harvests a corpse. |
| `Deed.Death.Blood.Spent` | Pays HP as an ability or item cost. |
| `Deed.Death.Undead.Raised` | Raises a corpse as an undead minion. |
| `Deed.Death.Near.Survived` | Survives a fight that dropped them below 5% HP. |
| `Deed.Death.Self.Revived` | Comes back from death or downed state without an ally's help (hidden). |
| **Social** | |
| `Deed.Social.Insult.Enemy` | Uses a taunt or insult that changes an enemy's behavior. |
| `Deed.Social.Lie.Success` | A dialogue lie or bluff succeeds. |
| `Deed.Social.Bribe.Success` | Pays an NPC or enemy to change outcome. |
| `Deed.Social.Trade.Profit` | Sells or trades for more than an item's base value. |
| `Deed.Social.Perform.Audience` | Performs (emote, song, stunt) while the audience is watching and Views rise. |
| `Deed.Social.Fame.Views` | Crawler's Views pass a floor threshold. |
| `Deed.Social.Confessional.Aired` | The Concierge airs one of their Confessional clips. |
| `Deed.Social.Sponsor.Pleased` | A sponsor sends a gift or raises its opinion. |
| **Economy** | |
| `Deed.Economy.Gold.Hoarded` | Ends a floor holding gold above the party average. |
| `Deed.Economy.Gold.Spent` | Spends gold in shops (per threshold). |
| `Deed.Economy.LootBox.Opened` | Opens a loot box. |
| **Morality** | |
| `Deed.Morality.Rescue.NPC` | Escorts or frees an NPC to safety. |
| `Deed.Morality.Pacifist.Floor` | Clears a floor with zero kills by this crawler. |
| **Cowardice** | |
| `Deed.Cowardice.Hide.Success` | Breaks line of sight and hides while enemies search. |
| `Deed.Cowardice.PlayDead` | Uses a play-dead action and an enemy loses interest. |
| **Explore** | |
| `Deed.Explore.Speed.Sprint` | Covers long distances at full sprint (per threshold). |
| `Deed.Explore.Speed.Clear` | Reaches a stairwell in the top 25% of floor-clear times. |
| `Deed.Explore.Water.Swum` | Swims through a flooded or underwater section. |
| `Deed.Explore.Dark.Navigated` | Crosses an unlit zone without a light source. |
| `Deed.Explore.Fall.Survived` | Survives a fall that should have been lethal. |
| `Deed.Explore.Door.Kicked` | Opens a door by kicking or breaking it. |
| `Deed.Explore.Map.Completed` | Reveals 90%+ of a floor's map. |
| `Deed.Explore.Landmark.Visited` | Visits a named landmark / photo spot on a floor. |
| `Deed.Explore.Concierge.Backstage` | Finds a hidden "backstage" area of the show (very rare; hidden). |
| **Chaos** | |
| `Deed.Chaos.Ally.FriendlyFire` | Damages an ally (counted, not encouraged). |
| `Deed.Chaos.Explosion.Self` | Caught in their own explosion and survives. |
| `Deed.Chaos.Item.Misused` | Uses an item in a way it wasn't designed for, and it works. |
| `Deed.Chaos.Random.Consumed` | Eats or drinks an unidentified item. |
| `Deed.Chaos.Modifier.Exploited` | Turns a Floor Modifier to their advantage (e.g. kills during a gravity flip). |
| `Deed.Chaos.Concierge.Pranked` | Pulls a prank the Concierge reacts to on air. |
| **Nature** | |
| `Deed.Nature.Forage.Success` | Gathers an edible or useful plant / fungus. |
| `Deed.Nature.Plant.Grown` | Plants something that grows. |
| `Deed.Nature.Weather.Exposed` | Endures a weather-based floor event outdoors. |

**New top-level categories:** `Deed.Faith`, `Deed.Arcane`, `Deed.Death`, `Deed.Nature`. Every other new tag extends an existing category from ClassSystem.md.

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | 12 families × 8 classes = 96 seed classes | Big enough to feel endless; small enough to balance before hundreds more are added |
| 2026-12-19 | Exactly 3 subclasses per class in the seed list | Keeps the Floor 6 card count predictable; cross-class subclasses add variety on top |
| 2026-12-19 | Every Epic+ class uses a combination gate | Matches the anti-min-max levers in ClassSystem.md §3.3 |

## Open Questions

- **Ascension ID prefix:** `ASC_` (separate DataTable) or keep `CLS_` with a `bIsAscension` flag in `DT_Classes`? `ASC_` reads more clearly; a flag keeps one table.
- Should ascension classes **replace** the base class, or **stack** as a third title ("Pyromancer · Sunbreaker")?
- How "non-trivial" must a tag score be for a combination gate? Suggest `EffectiveScore ≥ 15% of Cap` as a starting point, tuned in the Roll Simulator.
- Some tags can't be detected cleanly yet (`Deed.Social.Lie.Success`, `Deed.Morality.Pacifist.Floor`, `Deed.Chaos.Item.Misused`). Each needs a precise trigger definition before it ships.
- Should the **Background Extra**'s "low everything" gate count as a real path, or will players farm it by doing nothing? Consider requiring a minimum total deed count.
- Unique classes: when the holder dies, does the class return to the pool (a new "season" of the role) or stay retired for that world?
- Do Legendary and Unique classes get a **race restriction** list (`ExcludedRaces`)? Wait for [Races.md](Races.md).
- Should more cross-class subclasses be gated on **party composition** (e.g. "two Necromancers in one crew") to reward co-op (Pillar 4)?
- The Concierge's "class veto" (ClassSystem.md §3.3): can it veto Unique classes, or are those protected?
