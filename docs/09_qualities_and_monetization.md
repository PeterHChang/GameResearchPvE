# Qualities & monetization: all three demos
Approved direction: **Sabotage & Build**. Investor and Player both signed APPROVE WITH CONDITIONS (docs 07, 08).

## Shared qualities (all three games)
| Quality | Spec |
|---|---|
| Session length | 60-180 s; free instant retry; nothing gates a retry |
| Controls | One thumb, portrait. Swipe/tap (Gauntlet), drag-anywhere stick (Echo), drag-and-fling + tap (Drop Duel) |
| PvP model | Async-first: opponent is a real player's recording, tagged RECORDED with name + age. Live real-time ranked arrives later (M4) |
| Honesty | Bots tagged PRACTICE RIVAL before the fight, < 15% of ranked, reduced/zero trophies, built from labelled "ghost remixes" |
| PvE | Curated campaign (main diet to day 3), weekly clan Boss, Echo Trials / practice duelists |
| FTUE | First PvP result < 90 s from first open (the Gauntlet demo measures and shows it) |
| Viral surface | Challenge deep links ("beat my gauntlet"), auto 9:16 replay export, revenge links, "0.3% clear rate" badges. Share is pull, never a popup after wins |
| Retention: daily | 3-task quest < 3 min, defense report, revenge queue, daily chest |
| Retention: weekly | 7-day micro-season with a real reset, clan boss, Revenge Weekend (2x trophies) |
| Retention: content | New trap/item/hero every 2 weeks; new arena theme + pass monthly |
| Social | Friend H2H records, one-tap rematch, clans of 30, friend links bypass moderation for friends only |
| Mastery | Rating bands, country/friends/clan boards, creator profile with victims counter |
| Fairness | Ranked is normalized; nothing purchasable changes ranked outcomes |

## Game 1: GAUNTLET (LEAD), demos/gauntlet.html
- Core loop: RAID (3-lane runner, swipe lanes, tap jump; clear = steal trophies) → BUILD (draft 3 offers, keep 1, place on grid) → DEFEND offline (simulated/recorded raiders) → PATCH → REVENGE.
- Traps: spikes (jump), wall (switch lane), crusher (timing), laser (row-wide, jump when lit), saw (row-wide, read its sweep).
- Anti-troll: every placement is cleared by a perfect bot before it is accepted; a row of 3 walls is impossible.
- Owned identity: your gauntlet, its victims counter, its themes.
- Retention hooks shown in the demo: defense report, victim replays ("YOUR SAW GOT DEX!"), patch the leak, revenge raid, session summary, challenge link.
- Content mix from day 4: 70% curated + featured creator builds / 30% rating-matched UGC.
- Matching at 5K DAU: ~3.5K live defenses, ~40K raids/day, ~350 defenses per rating band, so the pool is never thin.

## Game 2: ECHO ARENA (BACKUP), demos/echo.html
- Core loop: 3 rounds x 10 s. Each round your earlier rounds replay as echo allies; the rival's do too. Best of 3.
- Readability fix (reviewer blocker): solid you with gold ring + "YOU" marker; translucent, dashed, numbered echoes; opposite team colour; dotted line previews each echo's future path so you can plan crossfires.
- Payoff stat: "Past you did X% of your damage" on the result screen.
- Fallback: if clip CPI fails, it becomes "Echo mode" inside Gauntlet (M5 roadmap).

## Game 3: DROP DUEL (THIRD; replaces Split Draft), demos/dropduel.html
- Core loop: split-screen race; every ~4 s three crates drop; drag one to YOUR road (keep), fling one to THEIR road (gift), third bursts. Indecision = chute auto-keeps one for you.
- Items: Bomb, Boulder, Banana (hazards); Boost, Shield, Rocket (buffs; Rocket locks steering). 25% of drops are all-hazard, forcing you to keep one.
- Readability: crates arc across in the sender's colour, the target shows a "!" panic bubble, stun stars, shake.
- Tap your road to dodge.

## Monetization (identical rules for all three)
| Product | Price | Rule |
|---|---|---|
| Starter pack | $1.99 | Once; cosmetic hero + coins |
| Mini pack | $0.99 | Coins/gems; nothing that changes ranked |
| Season pass | $4.99 / 30 days | Strong free track; finishable ~25 min/day; NO buy-tier button |
| Cosmetic bundles | $9.99 | Gauntlet themes, trap & runner skins, echo trails, crate skins, victims-counter flair; published calendar; no fake re-discounts |
| No-ads pass | $2.99 / month | Removes rewarded-ad prompts; grants cosmetic currency only |
| Rewarded video | free | PvE + post-result double reward only; player-started; max 4/day; never in or between PvP |
| Creator codes | 5% | Capped until organic is proven |
| NEVER sold | n/a | Retries, build slots, ranked-affecting trap unlocks, loot boxes, energy, interstitials |
Planning targets [Guessing]: ARPDAU $0.08-0.12, payer conversion 2-3%, D180 LTV > blended CPI.

## Gates
Prototype: < 90 s to first PvP result; 15+ silent 6 s clips at CPI < $1.50 → Closed beta: measured K from 500+ players → Soft launch: 3 months, 2 tier-2 markets, 10K+ cohorts → Scale: D1 38 / D7 14 / D30 5, flat 3 weekly cohorts, K >= 0.25 → Kill: D7 < 9% at week 6.
Funding (investor): $150K now; $500K scale at K >= 0.25; up to $800K at K 0.15-0.24 with target rebased to 1.3-1.5M; ceiling $900K.
