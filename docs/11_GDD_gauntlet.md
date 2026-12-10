# GAUNTLET: Game Design Document v1.2 (Lead title)
Status: v1.2, APPROVED WITH CONDITIONS by Investor + Player (round 6, doc 16). Reviews in docs 14, 15. All numbers are **design values** (tunable), not measured data. Market benchmarks are cited in doc 13.

## 0. One-line and pillars
**Build a one-screen trap run that defends while you sleep; raid everyone else's with one thumb.**

| Pillar | Meaning | Design test |
|---|---|---|
| 1. Mine | Your gauntlet is a persistent, public thing with a record | Players can name, theme and show off their gauntlet and its victim count |
| 2. Mean & clever | The joy is a trap you placed getting a real person | Every login shows who died to what, with replays |
| 3. Fair | Skill and creativity win; money never does | Nothing purchasable changes a raid or defense outcome |
| 4. Snack, then binge | 8-12 s runs, 3 min sessions, deep weekly goals | First PvP result < 90 s; 3-task daily < 3 min |

**Fair Play Promise (published in-game and on the store page, a player condition):**
- Retries, build slots and Draft rerolls stay free or coin-only forever.
- Nothing bought changes a raid or defense outcome.
- Bots are always labelled before the fight.
- Exclusive cosmetics are never removed retroactively.
- Scope (investor condition): this promise covers retries, build slots, rerolls and power. It is not a ban on future cosmetic or convenience SKUs that leave outcomes untouched.

### v1.1 change log (from round-5 review)
| Change | From → To | Asked by |
|---|---|---|
| Bot validation bar | clear with ≥2 hearts → ≥1 heart; target human clear rate 45-60% on EVEN | Investor |
| Victims gate | none → median ≥4 victims/gauntlet/day + near-miss lines | Investor |
| Trophy rule | first ATTEMPT per target/day counts → first CLEAR counts; only the first fail costs trophies | Player |
| Loot cap | hard stop at 25 clears → full coins for clears 1-15, 50% for 16-40, 20% after; never a stop | Player + Investor compromise |
| Serve cap / band | 25/day, ±150 → 40/day, ±250 while DAU < 20K; demand planned at ≤12 raids/DAU | Investor |
| Rookie report seeding | none → new gauntlets served +50% for 7 days | Player |
| Unlocks | Trophy Road only → Trophy Road (peak trophies) OR Discovery Track (player level); all traps by L20 ≈ D28 | Investor + Player |
| Level curve | 200·L^1.35 → 80·L^1.1 | consequence of the above |
| Premium pass gems | 600 → 300 | Investor |
| Bundles | $9.99 ≈ 2,400 gem value → $9.99 ≈ 1,500 value + $14.99 Full Set | Investor (+ player wants full sets) |
| Free gems | uncapped → account-wide cap 800/month across both titles | Investor |
| Bazaar rotation | 24 h → 72 h with a published schedule | Player |
| K model | clip 1.5 installs/export → 0.3; total 0.24 → 0.18 | Investor |
| LTV | gross → net of 30% store fee | Investor |
| **v1.2:** clear after a prior fail | full trophies → 75% trophies; victims = unique raiders' first fails only; badge = first-attempt clear rate | Investor (round 6) |
| **v1.2:** weeks 1-4 | each week ships a new trap, runner or event | Player (round 6) |
| **v1.2:** gem cap UI | hidden → visible monthly free-gem meter | Player (round 6) |
| **v1.2:** $49.99/$99.99 packs | kept; no countdowns, published bonus ladder, opt-in monthly spend limit in settings | Investor vs Player compromise |

## 1. Core loop and timings
```
RAID (8-12 s run) ──► LOOT + TROPHIES ──► BUILD/PATCH (30-60 s) ──► DEFEND offline
      ▲                                                                   │
      └──────── REVENGE queue / DEFENSE REPORT / FRIEND CHALLENGE ◄────────┘
```
| Loop | Length | Frequency |
|---|---|---|
| Micro: one raid run | 8-12 s (12-18 rows at 2.0 rows/s + approach) | 5-8 per session |
| Session: raids + report + patch | 2.5-4 min | 4-5 sessions/day target (Clash Royale benchmark ~4/day) |
| Daily: quests, Daily Gauntlet, chest, revenge | ~12-25 min total | daily |
| Weekly: micro-season, clan boss | 7 days | weekly reset Monday 00:00 local server region |
| Monthly: pass + theme "Era" | 30 days | monthly |

## 2. Controls and runner physics
| Input | Action |
|---|---|
| Swipe left/right | Change lane (3 lanes) |
| Tap or swipe up | Jump |
| Double-tap | Runner ability (if the equipped runner has one) |

| Stat (default runner "Pip") | Value |
|---|---|
| Forward speed | 2.0 rows/s (auto-run, never stops voluntarily) |
| Lane switch time | 0.12 s |
| Jump airtime | 0.55 s (clears 1.1 rows) |
| Hearts | 3 |
| Post-hit invulnerability | 0.8 s, with 45% speed for the first 0.3 s |
| Hitbox | 0.4 lane wide, 0.25 row deep |
| Determinism | Fixed 60 Hz simulation; the input log fully reproduces a run (replays, anti-cheat, clip export) |

## 3. Raid rules
- **Raid Board:** always 5 slots, with a free refresh at any time and no energy:
  - EASIER (-150 trophy band, rewards x0.8)
  - EVEN
  - HARDER (+150, rewards x1.3)
  - REVENGE (top of queue)
  - FRIEND (a friend's gauntlet, unranked unless both opt in)
- **Opponent label:** every target shows `RECORDED · <name> · built <age> ago · clear rate <x>%`.
- **Stars:** clear with 3/2/1 hearts = 3/2/1 stars. Failing = 0.
- **Retry:** free and unlimited.
  - Only your FIRST FAIL on a target costs trophies.
  - Your first CLEAR of that target that day earns full trophies and coins on a first attempt, or 75% trophies if you failed it earlier that day.
  - Victims count only each raider's FIRST fail, so retry-grinding can't inflate a defender's counter. The public "clear rate" badge is the first-attempt clear rate.
  - After that the target retires from your board for 24 h.

| Outcome | Attacker trophies | Defender trophies |
|---|---|---|
| Clear | `clamp(20 + (Td - Ta)/20, 8, 40)` x star factor (1★ 0.8, 2★ 0.9, 3★ 1.0) | `-0.5 x attacker gain` |
| Fail | `-clamp(12 - (Td - Ta)/40, 4, 20)` | `+clamp(4 + (Ta - Td)/50, 2, 8)` |

**Defender protections**
- Daily defense trophy loss is capped at -60.
- 3 breaches within 8 h gives an 8 h shield. Raiding others does NOT break the shield; raiding is the core loop.
- Each gauntlet is served to at most 40 raiders/day, which stops farming.
- New gauntlets are served +50% for their first 7 days so a rookie's defense report is never empty.
- New players get a 48 h rookie shield against raiders 300+ trophies above them.

**Coins**
- Per clear: `40 x league multiplier (1.0 Sand … 3.0 Champion) x (0.6 + 0.2 x stars)`.
- Coins taper instead of a hard stop: full coins for clears 1-15, 50% for 16-40, 20% after. Trophies always count; there is never a stop.
- Defenders lose no coins, only trophies. There is no feel-bad resource loss.

**Victim bounty:** 6 coins per raider your gauntlet kills, banked in your Vault (cap 300/day), collected on next login. This is the daily-open hook.

## 4. Building a gauntlet
| League | Trophies | Grid rows | Build Points (BP) | Max row-traps |
|---|---|---|---|---|
| Sand | 0-399 | 12 | 10 | 3 |
| Clay | 400-799 | 13 | 12 | 3 |
| Stone | 800-1,199 | 14 | 14 | 4 |
| Bronze | 1,200-1,799 | 15 | 16 | 4 |
| Silver | 1,800-2,499 | 16 | 18 | 5 |
| Gold | 2,500-3,299 | 16 | 20 | 5 |
| Obsidian | 3,300-4,199 | 17 | 22 | 6 |
| Crystal | 4,200-5,199 | 17 | 24 | 6 |
| Champion | 5,200+ | 18 | 26 | 7 |
| Legend | top 1,000 global | 18 | 26 | 7 |

**Validity rules** (checked live while building):
1. No row may be fully blocked; three walls in one row is impossible.
2. At most 2 row-traps in adjacent rows.
3. A trap may cover at most 70% of rows.
4. **Bot clear check:** a perfect-input bot must clear the gauntlet with at least 1 heart. Failing placements are rejected with "Bot couldn't clear that. Unfair, so blocked."
   - The builder shows a predicted human clear rate.
   - The design target is 45-60% on EVEN targets, which yields a median of 4+ victims per gauntlet per day.
5. After publishing, if the human clear rate is under 2% across 200+ raids, the gauntlet is auto-flagged and served less (troll filter). It is never deleted.

**First gauntlet:**
- Auto-built from 1 of 6 curated templates, which the player can tweak in 60 s.
- The player never has to clear it themselves.
- It is published immediately so the D1 defense report exists.

## 5. Trap roster (launch 13 + 1 boss trap)
Traps have **no levels** and are never sold. Mastery adds cosmetic frames only.

Each trap unlocks at its Trophy Road league (keyed to PEAK trophies, so a weekly reset never takes one away) OR on the **Discovery Track** (one trap every player level from L4 to L20), whichever comes first. Every player has all 13 traps by about day 28, whatever their skill.

| # | Trap | Footprint | BP | Effect on hit | Counter | Timing | Unlocks |
|---|---|---|---|---|---|---|---|
| 1 | Spikes | cell | 1 | -1 heart | Jump | static | Sand (start) |
| 2 | Wall | cell | 1 | -1 heart | Switch lane | static | Sand (start) |
| 3 | Crusher | cell | 2 | -1 heart | Time it / switch | 1.25 s cycle, 35% down | Sand (start) |
| 4 | Laser | row | 3 | -1 heart | Jump when lit | 1.67 s cycle, 50% on | Sand 150 |
| 5 | Saw | row | 3 | -1 heart | Read the sweep | 2.4 s period, sweeps all 3 lanes | Clay |
| 6 | Arrow Turret | cell (fires down lane) | 2 | -1 heart | Switch lane when it glows | bolt every 1.5 s, 0.3 s tell | Stone |
| 7 | Pit | cell | 2 | -1 heart, respawn 1 row back | Jump (no landing inside) | static | Stone 1,000 |
| 8 | Oil Slick | cell | 1 | No damage; swipes inverted 1.0 s | Jump or avoid | static | Bronze |
| 9 | Spring Pad | cell | 1 | Launches +2 rows (can bounce you into traps) | Avoid or use | static | Bronze 1,500 |
| 10 | Flame Jet | cell | 2 | -1 heart; jump does NOT avoid | Time it | 0.6 s burn / 2.0 s | Silver |
| 11 | Magnet | row | 2 | Pulls toward centre lane at 0.8 lanes/s | Fight with swipes | constant | Gold |
| 12 | Mirror Gate | row | 3 | Swaps left/right lane on pass | Pre-position | static | Obsidian |
| 13 | Ghost Doors | cell group (row) | 2 | 2 of 3 lanes closed, cycles | Time it | 1.2 s cycle | Crystal |
| B | Guardian (boss) | 2 rows | 5 | Chases your lane at 0.6 lanes/s; -1 heart | Feint and switch late | 1 per gauntlet | Champion |

**Cadence:** a new trap or a new runner every 2 weeks, alternating. Each new trap forces a rebuild, which the player confirmed is a retention driver.

## 6. Runner roster (sidegrades, earned only)
Each runner has strengths and weaknesses. All are unlocked on the Trophy Road and none are for sale; only skins are sold.

| Runner | Hearts | Speed | Lane switch | Jump | Ability (double-tap) | Unlock |
|---|---|---|---|---|---|---|
| Pip | 3 | 100% | 0.12 s | 0.55 s | none | start |
| Bruno | 4 | 92% | 0.14 s | 0.50 s | none | Clay |
| Zip | 3 | 108% | 0.08 s | 0.50 s | none | Stone |
| Hop | 3 | 100% | 0.15 s | 0.70 s | none | Bronze |
| Wisp | 2 | 100% | 0.12 s | 0.55 s | Phase through 1 trap, 0.4 s, once per run | Silver |
| Gadget | 3 | 96% | 0.12 s | 0.55 s | Hazard timing tells show 0.2 s earlier (passive) | Gold |
| Echo (M5) | 3 | 100% | 0.12 s | 0.55 s | Echo Runner mode only (§9) | M5 event |

Balance target: each runner's ranked clear rate within ±3 points of Pip's at every league. Rebalanced every 2 weeks.

## 7. Modes
| Mode | Type | Length | Ladder? | Launch |
|---|---|---|---|---|
| Ranked Raid | async PvP vs recorded gauntlets | 8-12 s run | Trophies | Launch |
| Revenge | Raid the gauntlet that beat you | 8-12 s | Trophies, 2x on Revenge Weekend | Launch |
| Friend Challenge | Deep-link run of a friend's gauntlet; no install needed via App Clip / Instant App | 8-12 s | H2H record | Launch |
| **Daily Gauntlet** | One global layout per day; one counted attempt, unlimited practice; shareable result card (`Gauntlet #142 ♥♥♡ 7.4s`) | 10 s | Daily board | Launch |
| Campaign (PvE) | 8 temples x 15 designed gauntlets = 120 levels, 3 stars each | 10-20 s | Stars | Launch |
| Clan Boss Gauntlet | Weekly co-op: 3-stage, 40-row mega gauntlet; each member's distance = damage | 30-60 s | Clan tiers | M2 |
| Draft Gauntlet event | Wed-Thu: build from a random trap draft (3 offers, keep 1, x6), separate ladder | 3 min | Event board | M1 |
| Echo Runner | 3 attempts on one gauntlet; earlier attempts replay as ghosts that hold plates/doors | 30 s | Event | M5 (Echo Arena tech) |
| Clan Wars | Clan vs clan, each member's gauntlet defends | 48 h | Clan ladder | M3 |
| Live Ranked Race | 2 players race the same gauntlet in real time | 12 s | Separate | M4 |

## 8. Progression
**Player level**
- XP: 10 per raid, 25 per clear, 5 per victim, 100 per quest.
- Level curve: `XP_to_next = 80 x level^1.1`.
  - An active player earns about 725 XP/day, reaching L20 around day 28 and L60 (year-1 cap) around day 285.
  - Discovery Track: traps L4-L20, runners at L6/L10/L14/L18.
- Unlocks: friends at L2, clans at L5, Draft event at L8, creator profile at L10.

**Trophy Road (0 → 6,000):** keyed to peak trophies, so it is never lost on a reset. 60 milestones, one every 100 trophies. Rewards are:
- 13 traps
- 5 runners
- 2,400 coins total
- 600 gems total
- 18 cosmetics

There is no paid track on the Trophy Road.

**Micro-season (7 days)**
- Monday soft reset: trophies above 1,000 become `1,000 + 0.6 x (excess)`.
- Season rewards by peak league: Sand 10 gems … Champion 150 gems + animated season badge.

**Creator profile:**
- lifetime victims
- best trap (most kills)
- hall of fame (top 5 replays)
- gauntlet "clear rate"
- featured-shelf badges

## 9. Social and viral systems
| System | How it works | Retention / viral role |
|---|---|---|
| Defense report | On login: victims, near-misses ("3 raiders died one row short"), who cleared, replays of each, bounty collect | Daily open hook (investor KPI: ≥45% of D1+ open it next day) |
| Revenge queue | Push: "Dex beat your gauntlet. Take revenge." Opens straight into Dex's gauntlet | Re-engagement push with a real reason |
| Patch | After any breach: replay + weakest row highlighted + free re-place | Turns losses into play, not frustration |
| Friend H2H | Lifetime record vs each friend, one-tap rematch | Brawl Stars-style friend glue |
| Challenge links | "Beat my gauntlet in under 20 s": playable without installing (App Clip / Instant App), install to save | Main K driver |
| Clip export | Auto 9:16 replay of best kill/clear with victim counter overlay, one tap to TikTok/Shorts/Reels | Organic UA |
| Daily Gauntlet card | Text grid share, Wordle-style | Low-friction daily share |
| Clans (30) | Clan boss, clan chest, donations of cosmetic shards, clan wars | D30+ retention (Kingdom Clash: PvP + bosses hold month+ players) |
| Featured shelf | Weekly "most victims" builds, curated by staff | Status, creator retention |

**Moderation:**
- UGC is served 70% curated/featured and 30% rating-matched.
- Friend links bypass the queue for friends only.
- Gauntlet names come from a preset word bank, so there is no free text in public.

**K-factor model** (installs per install within 30 days) [Guessing; to be measured in closed beta ≥500 players]
| Channel | Sharers | Shares each | Installs per share | K |
|---|---|---|---|---|
| Challenge links | 25% | 3.0 | 0.12 | 0.090 |
| Daily Gauntlet card | 10% | 2.0 | 0.15 | 0.030 |
| Clip export to social | 5% | 1.0 | 0.3 (views to installs) | 0.015 |
| Invite reward (both get a skin) | 8% | 1.0 | 0.6 | 0.048 |
| **Total** | | | | **≈ 0.18** |

This is below the investor's 0.25 scale gate. On conservative assumptions, Gauntlet reaches 0.25 only if a creator clip breaks out or link conversion beats 0.12. That is the single biggest unknown, so it is measured in the closed beta of 500+ players before any scale spend.

## 10. Retention design mapped to the curve
Targets come from the investor gate; the market median is D1 22% / D7 <4% / D30 <1%.

| Day | Target | What the player meets |
|---|---|---|
| D0 | n/a | First raid result < 90 s; auto-built gauntlet published; first Daily Gauntlet; push opt-in asked after the first victim, never before |
| D1 | ≥38% | Defense report with victims + bounty; revenge queue; daily chest; Bruno visible 3 wins away |
| D3 | ~24% | Clay league (≈20 clears); clan prompt at L5; first friend challenge reward |
| D7 | ≥14% | First season reset + rewards; Draft event; weekly clan boss |
| D14 | ~9% | New trap drop forces rebuild; pass halfway |
| D30 | ≥5% | Pass complete; Silver league; creator profile; theme ownership |
| D90 | ~2.5% | Gold/Obsidian; featured shelf; Clan Wars; Echo mode |

Anti-churn rules:
- No energy.
- No timers on core play.
- No defense coin loss.
- A shield after 3 breaches.
- A loss streak of 3 or more serves an EASIER target first.
- Lapsed 3+ days: a "Welcome back" report summarises the victims you collected while away.

## 11. Economy
| Currency | Earned by | Spent on | Purchasable |
|---|---|---|---|
| Coins (soft) | Clears, bounty, Trophy Road, pass free track | Bazaar cosmetics (rotating), trap-skin crafting, Draft rerolls (event only) | No |
| Gems (hard) | Trophy Road (600 total), free pass (300/mo), seasons (~160/mo), weekly quests (200/mo) ≈ **650/month free**, with an account-wide cap of 800/month across both titles | Cosmetics, themes, finishers, emotes, name change | Yes |
| Pass XP | Quests, raids, victims, weekly missions | Pass tiers only | No (no tier skips) |
| Clan Marks | Clan boss damage, clan wars | Clan banners, clan themes | No |

Coins faucet: ≈ 1,500-3,000/day for an active player. Sink: Bazaar items cost 2,000-8,000 coins and rotate every 72 h on a published schedule (no surprise FOMO).

Gem value check: a free player earns about one Epic skin (900 gems) every 6 weeks. That keeps F2P goodwill without killing the reason to pay.

## 12. Monetization (no power, ever)
| SKU | Price | Contents | Est. monthly buyers (% of MAU) [Guessing] |
|---|---|---|---|
| Starter Pack | $1.99, once, first 72 h | Rare runner skin, 300 gems, 2,000 coins | 1.5% of new installs |
| Season Pass | $4.99 / 30 days | 40 premium tiers: 8 cosmetics (runner skin, trap set, theme, finisher, emotes), 300 gems, animated badge | 4.0% |
| Pass Deluxe | $9.99 / 30 days | Pass + exclusive animated theme + profile frame (no tier skips) | 0.6% |
| Gem packs | $0.99 / 4.99 / 9.99 / 19.99 / 49.99 / 99.99 → 80 / 450 / 950 / 2,000 / 5,300 / 11,000 gems; published bonus ladder, no countdown discounts, opt-in monthly spend limit | Hard currency | 1.8% (avg $11) |
| Theme bundle (calendar) | $9.99 | Gauntlet theme + matching Rare runner skin (~1,500 gem value) | 0.8% |
| Full Set (calendar) | $14.99 | Theme + Epic runner + full trap set + finisher (~2,600 gem value) | 0.3% |
| No-Ads Pass | $2.99 / month | Removes rewarded-ad prompts and grants their rewards as coins/cosmetic currency | 1.0% |
| Rewarded video | free | 4 placements, cap 4/day total: double daily chest, double bounty, campaign revive, campaign star chest. Never in or around PvP | 25% of DAU watch ~2.5/day |

**Cosmetic catalogue and prices (gems)**
- Runner skins: Rare 300 / Epic 900 / Legendary 1,800 (animated, custom victory sting).
- Trap skin sets: 250 per trap.
- Gauntlet themes (floor, walls, vault, music): 1,200.
- **Finishers** (how raiders die in YOUR gauntlet, seen by everyone who fails it): 600.
- Victim-counter flair: 400.
- Emotes: 150.
- Profile banners: 200.

**Pass XP math**
- 40 tiers x 1,000 XP = 40,000 XP.
- Daily earn: quests 750 + raids 20 each (cap 600) + victims 5 each (cap 150) ≈ 1,500/day, plus weekly missions 2,000 x 4.
- About 25 min/day completes the pass around day 24. A 90-min/day player finishes with no purchase (player condition).

**Revenue model per MAU-month** [Guessing, replace with soft-launch data]
| Line | Calc | $ / MAU / month |
|---|---|---|
| Season Pass | 4.0% x $4.99 | 0.200 |
| Pass Deluxe | 0.6% x $9.99 | 0.060 |
| Gems | 1.8% x $11 | 0.198 |
| Theme bundles | 0.8% x $9.99 + 0.3% x $14.99 | 0.125 |
| No-Ads | 1.0% x $2.99 | 0.030 |
| Starter | ~0.5% of MAU x $1.99 | 0.010 |
| Rewarded video | 0.625 views/DAU x $10 eCPM x 7.5 DAU-days | 0.047 |
| **Total (gross)** | | **≈ $0.67** |
| **Total (net of 30% store fee on IAP)** | 0.623 x 0.7 + 0.047 | **≈ $0.48** |

At DAU/MAU 0.25:
- **Gross ARPDAU ≈ $0.089**. The investor target is ≥ $0.08.
- **Net ARPDAU ≈ $0.064.**
- Revenue mix: pass 39%, gems/cosmetics 30%, bundles 19%, ads 7%, no-ads 4%, starter 1%.
- Early cohorts run lower, because pass revenue builds from week 2.

**LTV** (power-law fit to D1 38% / D30 5%, exponent -0.596)
- About 7.9 active days per install by D180 → **LTV180 ≈ $0.70 gross / $0.51 net**.
- About 10.4 active days by D365 → **LTV365 ≈ $0.92 gross / $0.67 net**.
- Implication: the investor's rule (net LTV180 ≥ 1.5x CPI) caps paid CPI at **≈ $0.34**, which means tier-2/3 geos or a breakout creative. Tier-1 paid UA does not pay back. Organic and viral installs are the business.

## 13. Matchmaking, anti-cheat, tech
- **Async serving:** targets from ±150 trophies (±250 while DAU < 20K), preferring gauntlets edited within 72 h; 40 serves/day cap per gauntlet.
- **Pool math at 5K DAU:** about 3.5K published gauntlets and demand planned at ≤12 raids/DAU = about 60K raids/day → about 17 raids per gauntlet/day. At a 45-60% fail rate that is a **median of 5-8 victims/day**, which meets the ≥4 gate. The pool is never thin; bots appear only at band extremes, labelled `PRACTICE RIVAL`, give 50% trophies, and make up under 15% of serves.
- **Anti-cheat:** the server re-simulates every submitted input log (deterministic 60 Hz sim) before awarding trophies; invalid logs are void.
- **Tech:**
  - Client: Unity or Godot.
  - Backend: serverless async; real-time only from M4 (Live Race).
  - Size: < 150 MB download; challenge-link instant experience under the platform's App Clip / Instant App size cap.

## 14. FTUE (first 5 minutes)
| Time | Beat |
|---|---|
| 0:00-0:10 | Logo, then straight into a run (no menus): "Swipe to dodge, tap to jump" over Mika's easy gauntlet (labelled RECORDED, sample) |
| 0:10-0:45 | Raid 1 clear (tuned to ~85% clear rate) → vault cracks, +28 trophies |
| 0:45-1:30 | "Your gauntlet": auto-built; place 1 trap from 3 offers; bot-validated; published |
| 1:30-2:30 | Raid 2 + 3 (EVEN targets); first fail shows the free retry |
| 2:30-3:30 | Simulated "first night" preview: 3 practice raiders run your gauntlet, one dies to your trap → "YOUR SAW GOT A RAIDER!" (labelled practice) |
| 3:30-5:00 | Daily Gauntlet intro, name your gauntlet, push opt-in ("We'll tell you who dies in it"), session ends with a reason to return |

## 15. Live-ops calendar (first 12 weeks)
| Week | Content | Event |
|---|---|---|
| 1 | Launch Era "Sandstone": pass #1 | Launch Streak (7-day Daily Gauntlet streak → exclusive badge) + Revenge Weekend |
| 2 | New trap: Arrow Turret moves earlier for launch cohort | Draft Gauntlet + Trap Spotlight (free ladder with the new trap) |
| 3 | New runner: Hop | Speedrun Week (fastest clears of featured gauntlets) |
| 4 | New trap: Oil Slick | Creator Cup (featured shelf) |
| 5 | Era 2 "Frostforge" pass + theme | Revenge Weekend |
| 6 | Runner rebalance + new trap: Spring Pad | Draft Gauntlet |
| 7 | Clans + Clan Boss weekly | Clan launch event |
| 8 | New trap: Flame Jet | Creator Cup |
| 9 | Era 3 "Neon Vault" | Revenge Weekend |
| 10 | New runner: Wisp | Draft Gauntlet |
| 11 | Clan Wars beta | Clan Wars |
| 12 | New trap: Magnet | Season of Champions (4-week ladder) |

## 16. KPIs and analytics events
- **KPIs:**
  - D1/D3/D7/D14/D30
  - sessions/DAU (target 4)
  - min/DAU (target 18)
  - % opening defense report next day (≥45%)
  - gauntlet ownership at D3 (≥60%)
  - raids/session
  - first-result time (p50 < 75 s)
  - K by channel
  - payer conversion (≥2.5% by D30)
  - ARPDAU (≥$0.08)
  - pass completion rate
  - % raids vs bots (<15%)
- **Events:**
  - `raid_start/raid_end` (target_id, stars, hearts, duration, label_type)
  - `build_place` (trap, row, lane, bot_valid)
  - `report_open`
  - `revenge_tap`
  - `challenge_link_create/open/install`
  - `clip_export`
  - `daily_share`
  - `pass_tier`
  - `iap_view/iap_purchase` (sku)
  - `rv_offer/rv_complete` (placement)
  - `shield_on`
  - `churn_signal` (3-loss streak)

## 17. Risks
| Risk | Likelihood | Mitigation |
|---|---|---|
| Raid fatigue (players feel farmed) | Medium | Loss cap -60/day, shield, 40 serves/day, no coin loss, patch tool, loss-streak → EASIER target, EVEN clear rate never below 45% |
| Empty defense report for new players | Medium | 1-heart bot bar, 45-60% clear target, rookie serve boost, near-miss lines |
| UGC goes stale/trolly | Medium | 70/30 curated mix, bot validation, <2% clear-rate flag, featured shelf |
| Cosmetic-only revenue too thin | Medium-High | Finishers & themes are visible to OTHER players (flex sells); pass; bundle calendar; review at week 6 |
| Meta solves (one dominant build) | Medium | 2-week trap cadence, Build Point caps, rebalance |
| Async feels fake | Low-Medium | Real recorded gauntlets, explicit labels, live race at M4 |
| LTV ≈ CPI on paid | High | Organic and viral channels are the plan; paid only where net LTV180 ≥ 1.5x CPI (≈ $0.34 cap) |
| K below 0.25 (model says ~0.18) | High | Closed-beta measurement before scale; App Clip challenge links; creator program |
