# Pitch v2 (post-review) — "Sabotage & Build" direction
Synthesized from pitch v1 + 2 rounds of Investor x Player cross-review (docs 02-05).

## Uncomfortable truth first
- Even the lead concept is a ~15-20% shot at 2M installs in 7 months (investor estimate; base rate is ~0.3% of 2025 releases passing 500K).
- The investor's $400-600K UA budget does NOT reach 2M on its own. Model: Total = Paid x (1 + store/organic uplift m) / (1 - K).
  | K (share virality) | m (organic uplift) | Paid installs needed | UA at $0.70 blended CPI |
  |---|---|---|---|
  | 0.15 | 0.3 | 1.31M | ~$915K |
  | 0.15 | 0.5 | 1.13M | ~$790K |
  | 0.25 | 1.0 | 0.75M | ~$525K |
  | 0.35 | 1.5 | 0.52M | ~$364K |
  So $400-600K only works if K >= 0.25 and organic uplift ~1x paid (creator clips, store featuring). If soft launch shows K ~0.15, either raise UA to ~$0.8-0.9M or accept ~1M installs. (Numbers [Guessing]-grade assumptions; replace with soft-launch data.)

## Portfolio decision
- LEAD: **GAUNTLET** (both reviewers' #1 pick).
- BACKUP: **ECHO ARENA**, only with the phone-readability fix below.
- THIRD (replaces Split Draft, per both reviewers): **DROP DUEL** — keep/gift/burn bluff turned into a physical, one-screen sabotage race.
- All three get a playable demo; only GAUNTLET gets production funding unless a demo's clip CPI test beats it.

## Non-negotiables agreed by Investor + Player
1. No interstitials anywhere. No ads in or between PvP. No energy timers. No loot boxes. No PvE power in ranked. No paywall on creating or retrying.
2. Rewarded video: PvE + post-result "double reward" only, player-initiated, max 4/day.
3. Honest opponents: every opponent tagged before the fight — LIVE / RECORDED (player name + age of recording) / PRACTICE RIVAL (bot). Bots < 15% of ranked fights, reduced or zero trophies, built as labelled "ghost remixes" of real runs.
4. Sharing is pull, not push: no share pop-ups after wins; a share button on replays, revenge links, and "beat my gauntlet" links only.
5. First PvP result < 90 seconds from install.
6. Predictable offers: published bundle calendar, no reappearing countdowns, no fake-scarcity re-discounts.

---

## GAME 1 (LEAD) — GAUNTLET
**One line:** Build a one-screen trap run; raid other people's with one-thumb lane swipes; every gauntlet is a shareable challenge link.

### Core loop (sessions of 2-3 min)
1. RAID: your runner auto-sprints up a 3-lane, 1-screen gauntlet; swipe left/right to change lane, tap to jump. Clear in time = steal trophies + loot; fail = defender earns.
2. BUILD: draft traps (3 offers per pick, 1 keep) onto your gauntlet grid. First gauntlet auto-built from a curated template, tweakable in 60s; never needs a human clear (bot validates solvability).
3. DEFEND (offline): others raid you. You get a replay of every raid, a "victims" counter, and a one-tap PATCH action after a loss. Shield after 3 losses in 8h.
4. REVENGE: push "Mike beat your gauntlet — take revenge" opens straight into Mike's gauntlet.

### Content diet
- Day 0-3: curated campaign (bot-validated, designed).
- Day 4+: 70% curated + featured creator builds / 30% rating-matched UGC. Friends' links bypass moderation for friends only. Troll filter = bot clear-rate + report flags.
- Weekly Boss Gauntlet (clan co-op damage race) — Kingdom Clash data says bosses lift long-term retention.

### Matching math at 5K DAU [Likely]
~70% own a gauntlet → ~3.5K live defenses/day. ~8 raids/DAU/day → ~40K raids/day → ~11 raids per gauntlet/day; 10 rating bands → ~350 defenses per band. Async pool is never thin; bots only at band extremes.

### Viral surface
"Beat my gauntlet in < 20s" deep link; auto-exported 9:16 replay of best fail/clear; "0.3% clear rate" badges; weekly "most victims" featured build.

## GAME 2 (BACKUP) — ECHO ARENA
**One line:** 3 rounds x 12 seconds; each round your previous rounds replay as ghost allies — fight your opponent and your opponent's past selves.
- Readability fix (investor/player blocker): YOU = solid, large, glow ring, camera-centred; YOUR echoes = translucent, numbered "1/2", same colour; ENEMY = opposite colour; enemy echoes translucent. Max 2 echoes each. Single drag-to-move, auto-aim fire.
- Async is native: the opponent IS a recording of a real player's three rounds, tagged RECORDED.
- PvE: Echo Trials puzzles (hold switch with echo 1, run door with you).
- Kill risk: if 5-second silent clips don't read in creative tests, it stays a mode inside GAUNTLET ("echo runner") instead of a game.

## GAME 3 — DROP DUEL (replaces Split Draft)
**One line:** Split-screen sabotage race. Every few seconds 3 crates drop: drag one onto YOUR lane, fling one onto THEIRS, the third bursts.
- Keeps Split Draft's keep/gift/burn mind game, loses the card menus (player: "show a problem, a one-thumb action, a payoff in 3 seconds").
- Items: Boost, Shield, Magnet-coin (keep-worthy); Bomb, Boulder, Banana (gift-worthy); but some are double-edged (Rocket: huge speed, crashes into walls).
- Ad beat: "I dropped a bomb on his lane — he panicked."
- Async: rival is a recorded real race (drops + dodges) or a labelled Practice Rival.

---

## Shared retention spine (all three)
| Horizon | Hook |
|---|---|
| Session | 60-180s matches, instant rematch, replay + share |
| Daily | 3-task daily quest (< 3 min), daily chest, revenge queue, defense report ("your gauntlet stopped 41 runners overnight") |
| Weekly | 7-day micro-season with real reset + reward track; Weekly Boss (clan); Friday "Revenge Weekend" double trophies |
| Bi-weekly | New trap/item/hero drop (content every 2 weeks minimum) |
| Monthly | 30-day pass + new arena theme |
| Social | Friend H2H records + one-tap rematch; clans of 30; friend-link challenges |
| Mastery | Rating bands, leaderboards per country/friends/clan, creator profile with victims count |

## Monetization (agreed)
| Product | Price | Notes |
|---|---|---|
| Starter pack | $1.99 | Day-1 cosmetic hero + coins, once |
| Mini pack | $0.99 | Coins/gems |
| Season Pass | $4.99 / 30 days | Real progression track; strong free track; finishable in ~25 min/day; NO buy-tier button |
| Cosmetic bundles | $9.99 | Gauntlet themes, trap skins, runner skins, echo trails, victims-counter flair; on a published calendar |
| No-ads pass | $2.99 / month | Removes RV prompts, auto-grants their reward, never sells power |
| Rewarded video | — | PvE + post-result double reward, max 4/day |
| Creator codes | 5% | Capped until organic proven |
| ~~PvE convenience~~ | removed | Per player sign-off: retries free & unlimited, build slots free for all. Trap unlocks that affect ranked are earned only, never bought. |
No-ads pass auto-grants RV rewards only as cosmetic currency, so nothing leaks into ranked.
Target: ARPDAU $0.08-0.12 [Guessing], payer conversion 2-3%, D180 LTV > blended CPI.

## Soft-launch & funding gates (investor)
- Prototype gate: playable FTUE, first PvP result < 90s; 15+ silent 6s clips tested, CPI < $1.50 in test geos.
- Soft launch: 3 months, 2 tier-2 markets, 10K+ install cohorts. Scale at D1 >= 38%, D7 >= 14%, D30 >= 5%, flat across 3 weekly cohorts; share-link K >= 0.15 (stretch 0.25). Kill: D7 < 9% at week 6.
- Tranches: prototype → soft launch → scale. No scale UA before gates (no Squad Busters tourist flood).

## 6-month live-ops sketch
M1 launch season + Boss #1 · M2 clans + Revenge Weekend · M3 creator featured shelf + first collab theme · M4 real-time ranked beta · M5 Echo mode (from Game 2 tech) · M6 world championship ladder. Team ~12-16 [Guessing].

## Sign-off status (round 3)
- Investor: APPROVE WITH CONDITIONS — see 08_signoff_investor.md ($150K now, $500K scale at K>=0.25, $900K ceiling).
- Player: APPROVE WITH CONDITIONS — see 07_signoff_player.md (applied to monetization table above).
