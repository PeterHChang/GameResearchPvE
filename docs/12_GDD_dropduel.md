# DROP DUEL: Game Design Document v1.0 (second title / viral front door)
Status: draft for Investor/Player review, round 5. All numbers are **design values**, not measured data.

## 0. One-line, role and pillars
**A 60-second split-screen race where every few seconds three crates drop: keep one, fling one at your rival, the third bursts.**

**Role in the portfolio:**
- It is the cheapest-to-acquire, most clippable title, and the front door to the studio's player base.
- It shares an account and wardrobe with Gauntlet (§11).
- **Fold-in rule (pre-agreed with the investor):** if D7 < 10% at soft-launch week 6, Drop Duel becomes Gauntlet's "Sabotage Race" PvP mode.

| Pillar | Meaning | Design test |
|---|---|---|
| 1. Readable sabotage | Who hit whom must be obvious with no text in 3 s | Crates arc in the sender's colour; the target shows a "!" panic bubble |
| 2. Every drop is a decision | Keep / fling / burn, plus where to aim | No auto-play; hesitation is punished |
| 3. Fair chaos | Randomness is shared, never one-sided | Mirror drops: both players get the identical 3 crates |
| 4. Rivals, not strangers | Friend H2H is the long-term reason to play | One-tap rematch, lifetime record per friend |

## 1. Match flow
| Phase | Time | Detail |
|---|---|---|
| Matchmaking | p50 < 6 s peak | Rating band ±100, widening +50 every 4 s; at 12 s offers a labelled GHOST match (§8) |
| Deck reveal | 3 s | Both players see each other's 6-item Chute Deck (bluff and counter-pick) |
| Countdown | 3 s | "3-2-1-DROP" |
| Race | ~60 s (timeout 80 s) | Track 3,600 m, base speed 60 m/s |
| Standard drops | t = 3, 8, 13 … 43 s | Every 5 s, 3.5 s decision window: 9 drops |
| **Frenzy** | t ≥ 45 s | Drops every 3 s, 2.8 s window: ~6 drops; music and camera shake ramp up |
| Result | 5 s | Win/lose, trophies, "KO cam" replay of the best hit, one-tap REMATCH (same opponent if both tap within 8 s) |

**Win condition:** first across 3,600 m. On timeout, the farther runner wins.

Total match about 75 s. Session target: 3-4 matches (about 5 min). Investor KPI: rematch rate ≥ 55%.

## 2. Controls and runner physics
| Input | Action |
|---|---|
| Drag crate from tray → own road (right) | KEEP: buffs apply instantly; hazards land on your own road and you must dodge them |
| Drag crate → rival road (left); release point picks lane | FLING: the hazard lands 2.0 s ahead of the rival in the aimed lane |
| Tap/swipe your road | Change lane (3 lanes per road) |
| Keyboard (web/test) | 1-3 select crate, ← fling, → keep, Space dodge |

| Runner stat (all runners identical; skins only) | Value |
|---|---|
| Base speed | 60 m/s |
| Lane switch | 0.15 s |
| Hitbox | 0.45 lane |
| Hazard landing distance | 2.0 s ahead (120 m at base speed) |

**Drop rules:**
- **Mirror:** both players receive the same 3 crates, seeded from the match seed.
- Each drop draws 3 crates without replacement from the combined pool of both players' Chute Decks (12 slots).
- **Anti-RNG:**
  - The first 2 drops are never all-hazard.
  - Max 2 all-hazard drops per match.
  - Never 2 all-hazard drops in a row.
- **Timeout:**
  - If you haven't kept a crate when the window closes, the chute auto-keeps a random remaining crate for you ("TOO SLOW!") and the rest burst.
  - If you kept a crate but didn't fling one, the rest burst and your rival gets nothing.

## 3. Item roster (launch 16)
Items have **no levels**. They unlock on the Trophy Road and are never sold. Skins change looks only.

| # | Item | Type | Effect | Duration / numbers | Counter | Unlock |
|---|---|---|---|---|---|---|
| 1 | Bomb | Hazard | Stun (full stop) | 1.4 s; 0.6 s visible fuse; 1-lane blast | Switch lane during fuse | Start |
| 2 | Boulder | Hazard | Rolls toward target at 1.2x base speed; stun | 1.0 s | Switch lane | Start |
| 3 | Banana | Hazard | Spin, 45% speed | 1.1 s | Switch lane | Start |
| 4 | Boost | Buff | +75% speed | 2.6 s | n/a | Start |
| 5 | Shield | Buff | Blocks next hazard | lasts 6 s | Rival waits it out | Start |
| 6 | Rocket | Double-edged | +160% speed, steering locked, hazards still hit | 1.7 s | Rival flings into your locked lane | Start |
| 7 | Glue | Hazard | 2 lanes wide; 60% slow | 2.0 s | Find the free lane | Pebble 100 |
| 8 | Wall | Hazard | Blocks a lane; impact = 0.6 s stop | until passed | Switch lane | Puddle |
| 9 | Jump Pad | Buff | Auto-hops the next hazard | within 4 s | Fling 2 hazards in a row | Puddle 500 |
| 10 | **Mirror** | Buff | Reflects the next hazard back to the sender's road, same lane | within 5 s | Don't fling while the rival's mirror is up (it glows) | Meadow |
| 11 | Fog | Hazard | Target's road visibility 35%, no damage | 2.5 s | Memorise the lanes | Meadow 1,000 |
| 12 | Mole | Hazard | Pops up 3 times in random lanes | 3 s total, 0.6 s stun each | Watch the dirt mounds | Canyon |
| 13 | Slipstream | Buff | If within 10% distance of the rival: +40% | 3 s | Stay far ahead | Volcano |
| 14 | Thief | Wild | Steals the rival's active buff | instant | Burn it | Sky |
| 15 | Mystery "?" | Wild | Contents hidden until it lands (any item, equal odds) | varies | Gamble | Storm |
| 16 | Swarm | Hazard | 3 mini-bananas on a diagonal across all lanes | 0.5 s spin each | Jump-timing weave | Legend |

**Balance targets:**
- Each item's pick rate stays between 15% and 60% of decks.
- When fling-hit rate is below 35%, the item is buffed.
- An item is never "always burn". Player red line: "if the best strategy is always burn the same item I'm out."
- Weekly balance patch.

**Chute Deck:**
- 6 slots, chosen from unlocked items before queueing.
- Your deck feeds half the drops for BOTH players, so you're picking what you'll face as well.
- Decks are revealed pre-match, which is where the bluff and counter-pick play happens.

## 4. Modes
| Mode | Format | Trophies | Launch |
|---|---|---|---|
| Ranked Duel | 1v1 real-time | Yes | Launch |
| Friend Duel | Link / QR / in-app friends; playable via App Clip / Instant App | H2H record | Launch |
| **Daily Sabotage** | PvE puzzle: scripted rival and drops, 3-star goal; share card (`Sabotage #88 ★★☆ 2 bombs landed`) | Daily board | Launch |
| Practice Rival | vs labelled bot | No | Launch |
| **Party Chute** | 4-player free-for-all, fling at ANY rival, 90 s | Separate | M2 (biggest viral bet) |
| Clubs | 20 members; weekly club wins total → club chest | Club board | M2 |
| Tag Team 2v2 | Partner shares buffs | Separate | M4 |

## 5. Progression
**Trophy formula**
- Win: `+clamp(25 + (T_opp - T_me)/20, 10, 40)`.
- Loss: `-clamp(15 - (T_opp - T_me)/40, 5, 25)`.
- Ghost matches give 50% of both.

| League | Trophies | Notable unlock |
|---|---|---|
| Pebble | 0-299 | Glue |
| Puddle | 300-699 | Wall, Jump Pad |
| Meadow | 700-1,199 | Mirror, Fog |
| Canyon | 1,200-1,799 | Mole |
| Volcano | 1,800-2,599 | Slipstream |
| Sky | 2,600-3,499 | Thief |
| Storm | 3,500-4,499 | Mystery |
| Legend | 4,500+ | Swarm, global top-1,000 board |

**Trophy Road (0 → 5,000):** 50 milestones. Rewards are:
- 10 items
- 400 gems total
- 2,000 coins
- 14 cosmetics

**Season:** 7 days. Monday soft reset: above 800 becomes `800 + 0.6 x excess`. Peak-league rewards range from 10 to 120 gems.

**Player level:** XP 15 per match, +15 per win, 100 per quest; level cap 50 in year 1.

## 6. Social and viral systems
| System | Detail | Role |
|---|---|---|
| Friend H2H | Lifetime W-L per friend, "nemesis" pin, rematch push ("Kai is up 7-5. Even it?") | Long-term retention (player: "the real reason I'd keep it") |
| One-tap rematch | Same opponent if both tap within 8 s; rematch streak counter | Investor KPI ≥ 55% |
| KO cam | Auto-cuts the best hit (crate arc → panic → stun) into a 6 s 9:16 clip with an opponent-name overlay (opt-out, initials only by default) | Organic UA; this IS the ad |
| Daily Sabotage card | Text share | Low-friction daily share |
| Party Chute invites (M2) | 4-player lobbies via link | Group virality |
| Taunts | 6 preset emotes, mutable, no free text | Expression without toxicity |

**K-factor model** [Guessing; measure in closed beta]
| Channel | Sharers | Shares each | Installs/share | K |
|---|---|---|---|---|
| Friend duel / rematch links | 25% | 2.0 | 0.15 | 0.075 |
| KO-cam clips to social | 8% | 1.0 | 1.5 | 0.120 |
| Daily Sabotage card | 10% | 2.0 | 0.12 | 0.024 |
| **Launch total** | | | | **≈ 0.22** |
| Party Chute invites (from M2) | 10% | 2.0 | 0.20 | +0.040 → ≈ 0.26 |

## 7. Retention design
Investor gates: D1 ≥40%, D7 ≥12%, D30 ≥3.5%.

| Day | Hook |
|---|---|
| D0 | First match inside 60 s of opening (vs Practice Rival, labelled), then a ranked match; KO cam shown; Daily Sabotage |
| D1 | Daily chest, 3 quests, first friend-duel reward, Glue unlocked within ~4 wins |
| D3 | Puddle league; deck building unlocks (6 slots); club prompt |
| D7 | Season reset + rewards; Mirror within reach (Meadow) |
| D14 | New item drop (every 2 weeks); Party Chute (M2) |
| D30 | Pass complete, nemesis rivalries, club chest streak |

Anti-churn rules:
- A loss streak of 3 or more matches you against a GHOST at -100 rating, with full trophies only if you win.
- No energy.
- Ads never appear around matches.

## 8. Real-time netcode and liquidity
**Why real-time (a change from async):** the player said "an async rival that obviously doesn't react to my drops = fake opponent." Drop Duel's tension needs the rival to react.

**Netcode**
- Inputs are discrete events (keep, fling, lane change).
- Server-authoritative at 20 Hz.
- Runner positions are deterministic from inputs.
- 150 ms latency is tolerated (crates take 0.45 s to fly), so it works on 3G.

**Liquidity at 5K DAU** [Likely]
- 5,000 DAU x 18 min/day ÷ 1,440 ≈ 62 average concurrent players, about 155 at peak.
- 75 s matches → about 0.8 queue arrivals/s on average.
- p50 queue: under 6 s at peak, about 15-20 s off-peak.

**Fallback at 12 s: GHOST of <player>**
- A behaviour model built from that real player's last 50 matches: drop choices and dodge reaction times.
- Labelled `GHOST · plays like Mika · not live`.
- Gives 50% trophies and is capped at 15% of ranked matches.
- Honest, and it still reacts.

## 9. Economy
| Currency | Earned | Spent | Buyable |
|---|---|---|---|
| Coins | Wins (30-60), quests, Trophy Road | Rotating cosmetic Bazaar | No |
| Gems | Trophy Road 400, free pass 250/mo, seasons ~120/mo, quests 150/mo ≈ **520/month free** | Cosmetics | Yes |
| Pass XP | Matches, quests | Pass tiers | No (no skips) |

## 10. Monetization (no power, ever)
| SKU | Price | Contents | Est. monthly buyers (% MAU) [Guessing] |
|---|---|---|---|
| Starter | $1.99 once | Epic runner skin + 250 gems | ~0.4% of MAU |
| Season Pass | $4.99 / 30 days | 30 premium tiers: crate skin set, road theme, fling trail, KO-cam frame, taunt, 450 gems | 3.0% |
| Gem packs | same ladder as Gauntlet (shared wallet, §11) | Hard currency | 1.5% (avg $9) |
| Crate-skin bundle | $4.99 | 6 crate skins (your flings look different to the rival = visible flex) | 0.4% |
| No-Ads Pass | $2.99 / month | Removes reward prompts, grants their rewards | 0.8% |
| Rewarded video | free | Double daily chest, quest reroll, club chest boost; cap 3/day; **never before or after a match** | 20% of DAU x 2 |

**Cosmetics (gems):**
- Runner skins 300 / 900 / 1,800 (shared with Gauntlet).
- Crate skins 250.
- Road themes 1,000.
- Fling trails 300.
- KO-cam frames 400.
- Taunts 150.

**Revenue per MAU-month:**
| Line | $ |
|---|---|
| Pass (3% x 4.99) | 0.150 |
| Gems (1.5% x 9) | 0.135 |
| Crate bundles | 0.020 |
| No-ads | 0.024 |
| Starter | 0.008 |
| Rewarded video (0.4 views/DAU x $10 eCPM x 6.6) | 0.026 |
| **Total** | **≈ $0.36** |

**ARPDAU ≈ $0.055** at DAU/MAU 0.22. This is **below the investor's $0.06 bar**; flagged honestly.

**LTV:** fit to D1 40% / D30 3.5% gives about 5.95 active days by D180, so **LTV180 ≈ $0.33**.

The uncomfortable implication: Drop Duel cannot profitably buy tier-1 paid installs on its own. Paid UA goes to tier-2/3 geos (CPI < $0.30) and creative testing. Its value is cheap reach plus cross-promotion into Gauntlet (§11).

## 11. Cross-title direction: one Raider ID, one wardrobe
- **Shared wallet and characters:**
  - One account across both games.
  - Gems and runner skins carry over: buy a skin once, wear it in both.
  - This raises the perceived value of every purchase.
- **Cross-promo:**
  - At D3 in Drop Duel (≥10 matches): "Your runner has a gauntlet waiting", with an exclusive skin for linking.
  - Target: 12% of Drop Duel D7 actives install Gauntlet.
- **Effective LTV of a Drop Duel install:** $0.33 + (12% cross-install x Gauntlet LTV180 $0.69 ≈ $0.08) ≈ **$0.41** [Guessing].

## 12. FTUE
| Time | Beat |
|---|---|
| 0:00-0:05 | Straight into a race vs PRACTICE RIVAL (labelled); first drop = [Bomb, Boost, Banana] with hand-pointer: "Fling the bomb at them" |
| 0:05-0:40 | Scripted panic beat: the rival hits your bomb, "!", stun stars → the hook moment in the first 15 s |
| 0:40-1:10 | Win (tuned), KO cam replay, "Share?" button (never a popup) |
| 1:10-2:30 | First ranked match (bands seeded low) |
| 2:30-4:00 | Daily Sabotage, add friends / copy duel link, push opt-in ("Tell me when someone challenges me") |

## 13. Live-ops (first 12 weeks)
| Weeks | Drop |
|---|---|
| 1 | Launch season, pass #1 |
| 3 | New item: Glue → earlier for launch cohort |
| 5 | Pass #2, Party Chute beta weekend |
| 7 | Clubs; new item |
| 9 | Pass #3; Party Chute permanent |
| 11 | New item; Tag Team beta |

Weekly events rotate: "All Mystery" weekend, "Mirror Madness", "Double Frenzy", and Friend Duel x2 trophies.

## 14. KPIs and events
- **KPIs:**
  - D1/D7/D30
  - rematch rate (≥55%)
  - matches/session
  - queue time p50/p90
  - ghost-match share (<15%)
  - KO-cam export rate
  - K by channel
  - item pick/burn/fling-hit rates
  - payer conversion (≥2%)
  - ARPDAU
  - cross-install rate to Gauntlet
- **Events:**
  - `match_start/end` (mode, opp_type live/ghost/bot, result, trophies)
  - `drop_offer` (items)
  - `drop_choice` (keep/fling/burn/timeout, lane, latency)
  - `hazard_hit` (sender, item)
  - `rematch_tap`
  - `kocam_export`
  - `duel_link_create/open/install`
  - `deck_save`
  - `iap_*`
  - `rv_*`
  - `crosspromo_view/link`

## 15. Risks
| Risk | Mitigation |
|---|---|
| Shallow after a week (player's top fear) | Chute Deck, 16 items, Mirror/Thief counterplay, Party Chute, nemesis H2H |
| RNG decides matches | Mirror drops, anti-RNG rules, Frenzy only at the end |
| Real-time liquidity in new geos | Labelled GHOST policy-bots at 12 s, 50% trophies |
| ARPDAU below bar ($0.055 vs $0.06) | Shared wardrobe, crate skins visible to rival, Party Chute cosmetics; fold-in rule if D7 < 10% |
| Toxic taunting | Preset taunts, mute, no free text |
