# Pitch v1 — three directions for a viral PvP/PvE mobile game
Target: 2M+ downloads within 7 months of global launch. Retention is the top priority.

## Market facts this pitch rests on (researched Dec 2026)
- Base rate: of ~190,000 mobile games released in 2025, only ~2,500 passed 500K downloads (Sensor Tower via PocketGamer.biz). 2M in 7 months is a top ~0.3% outcome.
- Market-wide retention medians (GameAnalytics 2026): D1 ~22%, D7 ~4%, D30 ~0.7%. Top 10%: D1 ~40%, D7 ~11-12%, D30 ~4%. Benchmarks fell again in 2025.
- New-game downloads fell ~12% YoY in H1 2026 while IAP stayed flat; hybrid-casual is the growth lane.
- US iOS CPI (AppsFlyer Q3 2026): Strategy ~$18.45, Puzzle iOS ~$9.48, Hypercasual ~$1.96. Global blended CPI ~$0.56 (Adjust). Buying 2M midcore-strategy installs in the US is financially impossible for a new studio; the game must be cheap to acquire (hybrid-casual readable ads) AND carry an organic multiplier.
- Squad Busters (Supercell): 40M pre-regs, 75M installs, then shut down. Beta D1/D3/D7 61/44/38% did not survive global launch; 1-month soft launch was too short. Lesson: installs are not the goal; validated long-tail retention is.
- Draft Showdown (Voodoo): "3 draws, 3 picks" draft auto-battler, 4-card loadout. Top complaint in reviews: opponents are not real players. Lesson: async is fine, fake is not — label ghosts honestly and make them real player builds.
- Backpack Battles mobile: async PvP vs real players' saved builds, no wait time. Proves async PvP feels like PvP if the build came from a human.
- Kingdom Clash (Azur): players who stay past a month almost always do PvP ladders; adding boss fights significantly lifted long-term retention and monetization.
- Brawl Stars / Clash Royale revenue is volatile month to month and event-driven (Clash Royale -49% Dec->Jan 2026): live-ops cadence drives both revenue and retention.

## Design constraints derived from the facts
1. Session <= 3 minutes, one-thumb portrait play (hybrid-casual CPI, commute play).
2. The core twist must be understood from a 3-second video clip with no text (ad creative + TikTok/Shorts).
3. Async-first PvP (real player recordings/builds) so match time is 0 seconds in any region at any DAU; real-time PvP as a later mode.
4. A built-in reason to share a link (UGC challenge / friend duel), so K-factor > 0.
5. No pay-to-win in ranked: power sold only in PvE; ranked uses normalized levels. Cosmetics, pass, convenience.
6. 3-month soft launch minimum, gates: D1>=40%, D7>=18%, D30>=7%, before any scale spend.

---

## Direction A — ECHO ARENA (real-time skill PvP, time-loop twist)
Pitch: a 45-second top-down duel in 3 rounds. Every round, your previous rounds replay as "echoes" fighting on your side — and your opponent's echoes fight on theirs. Round 3 is you + 2 past selves vs them + 2 past selves.
- The new way of playing: you are playing against your opponent AND planning for your future self. A round you "waste" setting up a flank pays off when your echo walks that flank next round.
- PvE: Echo Trials — solo puzzle-arena levels where you must use echoes to solve (hold a switch with echo 1, etc.). Teaches the mechanic and gives content-driven progression.
- PvP: async by default (you fight the recorded inputs of a real player's 3 rounds — since echoes are recordings anyway, async is native to the fantasy, not a compromise). Real-time ranked later.
- Clip moment: "I got killed by myself from 20 seconds ago."
- Risks: skill ceiling may scare casual players; netcode for real-time; readability with 6 characters on a phone screen.

## Direction B — GAUNTLET (build a trap run in PvE, raid other people's in PvP)
Pitch: draft traps, build a 1-screen gauntlet, then send a tiny hero running through other players' gauntlets with one-thumb lane swipes. Clear it = steal their trophies. Fail = they earn yours.
- The new way of playing: your PvE build session IS your PvP defense; every player is both level designer and speedrunner. "Mario Maker x Clash of Clans raids x Subway Surfers controls."
- Viral loop: every gauntlet has a share link "beat my gauntlet in under 20s" — deep link opens the game straight into that run. Failed attempts count on the creator's "victims" counter (status flex).
- PvE: campaign of designed gauntlets + weekly boss gauntlet.
- Clip moment: rage-fail compilations; "only 0.3% of players beat this."
- Risks: UGC quality floor (unbeatable/griefing layouts — must validate solvability by requiring the creator to clear it); creation is a high-friction activity for casual players.

## Direction C — SPLIT DRAFT (I-cut-you-choose auto-battler)
Pitch: each draft round you are shown 3 units. You KEEP one, GIVE one to your opponent, BURN one. Opponent does the same to you, simultaneously. After 5 rounds, both armies auto-battle across 3 lanes. 90 seconds per match.
- The new way of playing: drafting becomes a bluffing/mind game — you shape the enemy's army, not just yours. "Do I give them the dragon, or burn it and give them a weak goblin they'll put in the lane I'm strong in?"
- Fixes Draft Showdown's #1 complaint: opponents' picks are real players' recorded draft decisions (async) and clearly labelled; live real-time is the ranked mode.
- PvE: Gauntlet of 10 AI "Duelists" each with a personality (always gifts poison, always burns dragons) — teaches reading opponents.
- Clip moment: "I gave him a bomb and placed it next to his king."
- Risks: decisions are cerebral, less flashy visually; balance across give/keep tension.

---

## Shared meta & monetization (to be stress-tested)
- Retention spine: daily 3-match quest, weekly ladder season (7-day micro-seasons, not 30), friend rivalries (head-to-head record vs each friend), collection of units/skins, clan co-op PvE boss (Kingdom Clash data).
- Monetization: season pass ($4.99, 30-day), cosmetics (skins, emotes, arena themes, echo trails), starter pack ($1.99 day-1 offer), rewarded ads in PvE only (revive, double chest), no-ads + 2x PvE pass ($2.99/mo), creator codes (5% to streamers).
- Explicitly NOT doing: loot boxes in ranked progression, energy timers on PvP, power purchases that affect ranked.
