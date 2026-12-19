# Multiplayer: Co-op vs Dedicated vs MMO

`Status: Draft` · `Updated: 2026-12-19`

> **Bottom line:** Build **(A) listen-server co-op for 1–4 friends** first (the Baldur's Gate 3 /
> Valheim / Deep Rock Galactic model). Architect it so **(B) small dedicated servers** can be added
> later without a rewrite. **Do not build an MMO (C)** now.
>
> All costs, team sizes and timelines below are **rough estimates** for planning, not quotes.
> They assume a hobby/indie team and 2026-era pricing; check current vendor pricing before committing.

Related: [GameVision.md](../00_Vision/GameVision.md) (Pillar 4: Better With Friends),
[ProjectStructure.md](ProjectStructure.md) (modules, `SublevelOnline`, CI),
[ClassSystem.md](../01_Design/ClassSystem.md) (seeded rolls), [DungeonAI.md](../01_Design/DungeonAI.md) (the Director).

---

## 1. The Three Options

### (A) Listen-Server Co-op, 1–4 Players

One player's game **is** the server ("host"). Friends join through Steam or Epic invites. No servers to run.
Examples: Baldur's Gate 3, Valheim (also has dedicated), It Takes Two, Lethal Company, Deep Rock Galactic.

### (B) Dedicated Server, Small Groups (up to ~16)

A headless server build (`SublevelServer` target) runs the world. Either players rent/host it themselves
(Valheim, Palworld, Satisfactory) or you host it on a cloud fleet (AWS GameLift, Edgegap, Hathora, etc.).
Allows persistent worlds that keep running without the host, bigger groups, and stronger anti-cheat.

### (C) MMO (Sword Art Online style)

Hundreds to thousands of players in a shared, persistent world, with accounts, a backend database,
economy, sharded/zoned servers, moderation, and continuous live operations.
Examples: World of Warcraft, Final Fantasy XIV, Albion Online.

---

## 2. Comparison

| Factor | (A) Listen-server co-op | (B) Dedicated small groups | (C) MMO |
|--------|-------------------------|----------------------------|---------|
| **Players per world** | 1–4 (could stretch to 6–8) | 4–16 | 100s–1000s |
| **Fits "friends-first"?** | ✅ Perfect fit | ✅ Good (persistent friend world) | ❌ Built for strangers |
| **Infrastructure** | Steam Sockets / EOS P2P + relay; sessions & invites via Steam or EOS (both free) | Option 1: players self-host (free to you). Option 2: hosted fleet (GameLift, Edgegap, Hathora, Multiplay) + matchmaking + backend | Custom server architecture, sharding/zoning, databases, auth, payments, CDN, monitoring, 24/7 ops |
| **Server cost to you (est.)** | **~$0/month** (Steam/EOS relays are free) | Self-host: ~$0. Hosted: **~$0.03–$0.15 per server-hour**; e.g. 20 always-on servers ≈ **$500–$2,000/month** | **$10k–$100k+/month** at modest scale, before staff |
| **Platform/storefront** | Steam Direct fee ~$100 one-time (if released) | Same + hosting | Same + payment processing, legal |
| **Core team size (est.)** | 1–4 people | 3–8 people | 30–200+ people |
| **Time to first playable online (est.)** | **1–3 months** of netcode work on top of the game | +3–6 months over (A) | 3–7+ years |
| **Anti-cheat** | Mostly unnecessary among friends; host is trusted. Optional EOS Easy Anti-Cheat (free) if public | Server-authoritative helps a lot; EAC recommended for public servers | Mandatory and continuous: server validation, EAC/BattlEye, economy fraud detection, bans, GM tools |
| **Live ops** | None required; patch when you want | Light: server updates, version matching | Heavy, permanent: events, balancing, support, moderation, outages, GDPR/data requests |
| **Persistence** | Save file on host's PC (+ Steam Cloud) | Save on server; can keep world running | Central database; every item and character is permanent and must never be lost |
| **Main risks** | Host leaves = session ends (mitigated, see §6.6); host's upload speed | Hosting bill; ops burden | Cost, scope, failure to reach a population; most indie MMOs fail |
| **UE5 support** | Built-in: replication, Online Subsystem Steam / EOS, Lyra patterns | Built-in server target (requires engine **source build** to compile dedicated servers) | UE gives you the client and basics only; everything else is custom or middleware |

### 2.1 Rough Effort Breakdown for (A) (Estimates)

| Work item | Effort (1 experienced dev) |
|-----------|----------------------------|
| Session create / find / join / invite (Steam or EOS) | 1–2 weeks |
| Replicating character, GAS abilities, attributes | 2–4 weeks (much is free with GAS) |
| Replicated floor generation from seed | 1–2 weeks |
| Director, objectives, collapse timer replication | 1–2 weeks |
| Drop-in / late join, reconnect | 1–2 weeks |
| Save/load across host sessions | 1–2 weeks |
| Network testing, lag simulation, bug fixing | ongoing, ~25% of all feature time |

---

## 3. Recommendation

**Choose (A) listen-server co-op now. Architect for (B) later.**

Why:

1. **It is exactly the goal:** "something I can play with friends and release to play with friends."
2. **Near-zero running cost.** No server bills; Steam/EOS handle sessions, invites and relays.
3. **Small team can ship it.** UE5's replication + GAS already does most of the hard parts.
4. **Not a dead end.** If every rule below is followed, a dedicated server is mostly a new build target plus hosting, not a rewrite.

### 3.1 The "Ready for B" Rules

These make the listen-server game structurally identical to a dedicated-server game:

| Rule | Meaning |
|------|---------|
| **Server-authoritative everything** | Damage, loot, deeds, class rolls, Director choices, floor gen and timers are decided by the authority (`HasAuthority()`), never the client. The host's client is treated like any other client in code. |
| **No "local player is the host" assumptions** | Never use `GetPlayerController(0)` for game logic. Always go through the owning PlayerController / PlayerState. |
| **Game logic never depends on rendering or UI** | Required for a headless server (`-nullrhi`). Matches module rule R3 in ProjectStructure.md. |
| **Test with a dedicated server in PIE from day one** | PIE *Net Mode: Play As Client* spins up a dedicated server. Run CI tests in both modes. |
| **Keep server-only code in its own path** | `if (HasAuthority())`, `#if UE_SERVER` where needed; nothing cosmetic on the server. |
| **Data and saves store IDs** | Saves contain stable IDs (ProjectStructure.md §9), so a save can move from a host PC to a server. |

---

## 4. Architecture

### 4.1 Authority Map

| System | Runs on | Replicated to clients via | Notes |
|--------|---------|---------------------------|-------|
| **GAS** (abilities, effects, attributes) | Server-authoritative; clients **predict** local abilities | ASC replication mode **Mixed** for player characters, **Minimal** for AI | ASC lives on `ASLPlayerState` (Lyra pattern) so it survives respawns |
| **Deeds** (`SLDeeds`) | Server only | Owner-only replicated summary (vague bars, per ClassSystem.md) | Deeds come from server-side events (kills, heals), never client claims |
| **Class roll** (`SLClasses`) | Server only | Cards sent to the owning client via `Client_` RPC; choice returned via `Server_` RPC with validation | Seeded: `WorldSeed + CrawlerID + FloorIndex + RollCount` |
| **Floor generation** (`SLFloors`) | Server picks the seed + floor recipe | Seed + recipe IDs replicated in `ASLGameState`; **each client generates the same layout locally** | Saves bandwidth; only dynamic actors (doors, loot, enemies) replicate |
| **Director / Concierge** (`SLDirector`) | Server only | `ASLDirectorState` actor (always relevant): current mood, active rule tags, announcements; VO lines triggered by `Multicast_` with a line ID | Clients never run Director logic, so it cannot desync or be cheated |
| **Collapse timer** | Server | Replicated **end time** in server world time; clients count down locally | Avoids replicating every tick |
| **Loot** | Server rolls | Replicated pickups; per-player instanced loot optional | Loot boxes opened in Safe Rooms by `Server_` request |
| **Enemies / AI** | Server | Standard actor replication + movement | Use net relevancy and dormancy to save bandwidth |
| **Cosmetic** (VFX, SFX, UI) | Clients | Gameplay Cues, OnRep, local events | Never affects gameplay |

### 4.2 Deterministic Seeds

```
SeasonSeed      (set when a new season/save is created; shown in a menu for bug reports)
 ├─ FloorSeed(n)   = Hash(SeasonSeed, "Floor", n)          → theme, layout, objectives, modifiers
 ├─ LootSeed(n,k)  = Hash(SeasonSeed, "Loot", n, k)         → loot box k on floor n
 ├─ RollSeed(c,n,r)= Hash(SeasonSeed, CrawlerID c, n, r)    → class/subclass cards
 └─ WorldMood      = Hash(SeasonSeed, "Mood")               → hidden class favor (ClassSystem.md §3.3)
```

- Use a single project RNG wrapper in `SublevelCore` (`FSLRandomStream`), never `FMath::Rand()` for gameplay.
- Generation must be **platform-deterministic**: integer math or fixed-order iteration; avoid relying on `TMap`/`TSet` iteration order.
- CI test: generate floors 1–12 for 50 seeds on two machines/configs and compare hashes.
- Seeds can only be read by the host and in debug builds, so they cannot be shared as "god seeds" too easily (supports Pillar 3). They can still be logged for bug reports.

### 4.3 Network Stack Choice

| Layer | Choice | Why |
|-------|--------|-----|
| Net driver | **Steam Sockets** (if Steam-only) or **EOS P2P (NetDriverEOS)** | Both handle NAT traversal + relays for free |
| Sessions / invites / presence | **Online Subsystem Steam** *or* **EOS (Online Services / EOS SDK)** via `SublevelOnline`, using **Common User / Common Session** subsystems as in Lyra | Abstracted so we can swap or support both |
| Cross-platform (Steam + Epic) | EOS with Steam as an identity provider | Only if releasing on both stores; adds work |
| Replication system | Default replication now; evaluate **Iris** (UE5's newer replication system) when it is production-ready for our engine version, or the **Replication Graph** if we move to 16-player dedicated servers | Not needed at 4 players |
| Voice | Steam/EOS voice, or players use Discord | Discord is fine for friends; built-in voice is a nice-to-have |

**Recommendation:** start **Steam-only** (Online Subsystem Steam + Steam Sockets); the friend group almost
certainly uses Steam. Keep it behind the `SublevelOnline` interface so EOS can be added later.

---

## 5. Save and Persistence Model

| Data | Owner | Stored where | When saved |
|------|-------|--------------|------------|
| **Season save** (world): season seed, floor index, claimed Unique classes, Director memory, world mood, sponsor states, party roster | Host | Host PC `Saved/SaveGames/Season_<GUID>.sav` + Steam Cloud | Auto in every Safe Room + on floor descend |
| **Crawler save** (character): CrawlerID, race, class/subclass IDs, deed profile, inventory item IDs, achievements | **Host copy is authoritative** for that season; each player keeps a mirrored copy | Host's season save; player's local copy for reference/UI | With season save |
| **Profile** (meta): settings, cosmetics, "Hall of Fame" of past crawlers | Each player | Local + Steam Cloud | On change |

Rules:

1. **Season data belongs to the season, not the player.** Your crawler is tied to that friend group's save. This prevents players from bringing a cheated character into someone else's world.
2. Saves contain **IDs + versions only** (`SaveVersion` integer, upgrade step per version).
3. Saves are written by the server only, in Safe Rooms or at floor transitions, never mid-combat (simpler and fits the "Safe Room" fiction).
4. **Future (B):** the same `USLSaveGame_Season` serializes to a server disk or a cloud blob (e.g. S3) instead of the host PC; nothing else changes.
5. Any player can become host of the season later if the original host **exports/shares the season file** (or, later, via cloud saves). See host migration below.

---

## 6. Session Flow

```
Main Menu ──► "Host Season" ──► Lobby (pick/create crawler, ready up) ──► Floor (listen server)
    │                                ▲
    └──► "Join Friend" (Steam overlay invite / friends list) ──┘
```

### 6.1 Host
1. Host picks **New Season** (new seed) or **Continue Season** (loads season save).
2. `SublevelOnline` creates a session (Steam/EOS) with settings: version, season name, max players 4, *Friends only / Invite only*.
3. Host travels to the lobby map as a listen server (`?listen`).

### 6.2 Invite and Join
- Invite via Steam overlay, or "Join Game" from the Steam friends list (rich presence shows "Floor 4 — The Aquarium").
- On join: **version check** (`MAJOR.MINOR` + network checksum) → if mismatched, a clear "Host is on v0.4, you are on v0.3" message.
- Returning players are matched to their existing crawler by Steam ID → CrawlerID in the season save.

### 6.3 Drop-in (During a Floor)
- Allowed by default. New player spawns at the **last Safe Room** or next to a teammate, with a short Concierge line ("Look who finally showed up.").
- Optional host setting: *Join only in Safe Rooms* (simplest and safest; recommended for early builds).

### 6.4 Late Join (After the Season Started)
- A brand-new crawler joining on Floor 5 gets a **catch-up package**: level and gear scaled to the party's average, and a **Class roll on arrival** using a starter deed profile seeded from their first floor of play (or delayed until the next Safe Room). Keeps them viable without breaking the deed system.

### 6.5 Drop-out and Reconnect
- Disconnected crawler stays in the world as **"Signal Lost"** (invulnerable, frozen) for 120 s, then is removed and saved.
- Reconnecting within the window restores them in place. After it, they return at the next Safe Room.

### 6.6 Host Migration (Notes)
UE has **no built-in host migration**. Options, in order of effort:

1. **Do nothing clever (recommended for v1):** if the host leaves, the session ends **gracefully**; the season is auto-saved in the last Safe Room. Anyone with the season file can host next time.
2. **Season handoff:** host can transfer the season save to another player through the game (file sent over Steam P2P or a Steam Workshop/Cloud trick). Next session, that player hosts.
3. **Real host migration:** snapshot replicated state continuously to all clients, elect a new host, reload. **Weeks to months of work** and fragile. Not recommended.
4. **Move to (B):** a dedicated server removes the problem entirely.

### 6.7 Testing Multiplayer
- PIE with 2–4 players, *Play As Listen Server* and *Play As Client* (dedicated).
- Network emulation (`Net PktLag=150`, `PktLoss=2`) in a saved PIE profile "BadWiFi".
- Gauntlet nightly soak with 4 bot clients (see ProjectStructure.md §13).

---

## 7. Why Not an MMO (Now)

| Reason | Detail |
|--------|--------|
| **Cost** | Ongoing server, database and bandwidth bills even with few players (est. **$10k+/month** at small scale), plus staff. |
| **Team size** | MMOs need dedicated backend, ops, community, customer support and security people. Even the leanest indie MMOs have 10–30+ developers over many years. |
| **Time** | Years before anything playable at scale; the game would not be fun with friends for a long time. |
| **Design conflict** | The game's best ideas — a party of friends, a Director reacting to *your* group, one-per-world Unique classes, collapse timers — are built for small groups. An MMO dilutes all of them. |
| **Population risk** | An MMO with a small population feels empty. A co-op game with 4 friends always feels full. |
| **IP exposure** | A large public launch draws attention to similarities with the inspiration source ([GameVision.md](../00_Vision/GameVision.md) IP guardrails). Friends-first keeps risk low while names are being finalized. |

### 7.1 What Would Have to Be True to Revisit

All of these, not just one:

1. The co-op game is **released and loved**: strong reviews and an active player base asking for a shared world.
2. **Funding** for 2–3 years of a much larger team and server costs (publisher, investors, or sustained revenue).
3. A **team** with backend/online-services and live-ops experience.
4. A **design** for what a shared world adds (e.g. a shared "hub" city between floors where many parties meet, a seasonal leaderboard or a "spectator network" of other parties' runs) that keeps the small-group core intact.
5. The **(B) dedicated-server path is already working**, which proves the architecture.

**Middle steps before any MMO:** (1) asynchronous social features — leaderboards, "the Concierge's highlight reel" of other groups, ghost messages; (2) a shared **hub/Safe Room** with 16–32 players on a dedicated server; (3) only then, think about persistent shared floors.

---

## 8. Phased Plan

| Phase | Mode | Milestone link | Exit criteria |
|-------|------|----------------|---------------|
| **P0** | Single player, but built server-authoritative, tested in PIE 2-player | Prototype | Abilities, deeds and class roll replicate correctly |
| **P1** | **(A)** Steam listen-server, 1–4, join in Safe Rooms only | First friends playtest | 4 friends finish 3 floors without desync or crash |
| **P2** | (A) + drop-in anywhere, reconnect, season handoff, Steam Cloud | Friends-and-family release | Two-hour sessions stable on average home internet |
| **P3** *(optional)* | **(B)** dedicated server build that players self-host | Post-release | Same season save runs on a server; up to 8 players |
| **P4** *(optional)* | (B) hosted fleet, shared hub | Only if demand | See §7.1 |

---

## Decision Log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-19 | (A) listen-server co-op first; architect for (B) | Matches friends-first goal at near-zero running cost |
| 2026-12-19 | Server-authoritative GAS, Director and rolls | Prevents desync and cheating; required for a future (B) |
| 2026-12-19 | Floors generated locally from a replicated seed | Low bandwidth, deterministic, easy bug reproduction |
| 2026-12-19 | Steam-first behind a `SublevelOnline` abstraction | Friends are on Steam; EOS can be added later |
| 2026-12-19 | No real host migration in v1; graceful end + season handoff | Real host migration is costly and fragile in UE |
| 2026-12-19 | MMO deferred indefinitely | Cost, team size, design conflict (see §7) |

## Open Questions

- Max party size: hard cap at 4, or allow 6 with a difficulty scale?
- Should drop-in be allowed mid-floor in v1, or only in Safe Rooms? (Suggest Safe Rooms only for P1.)
- Can a crawler leave one season and join another friend's season? (Suggest no: crawlers belong to their season.)
- Steam-only vs Steam + Epic (EOS cross-play) for the friends-and-family release?
- Do we need built-in voice chat, or is Discord enough?
- Late-join class roll: immediate with a seeded starter profile, or delayed one floor?
- Should the Concierge treat the host differently (e.g. "the producer's favorite")? Fun, but risks feeling unfair.
