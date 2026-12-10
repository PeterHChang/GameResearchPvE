# DROP DUEL: Game Design Document v1.2 (second title / viral front door)
Status: v1.2, APPROVED WITH CONDITIONS by Investor + Player (round 6, doc 16). Funded only to $100K (creative test + closed beta) until K is measured. All numbers are **design values**, not measured data.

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

**Fair Play Promise:** same as Gauntlet (nothing bought changes a match; bots and ghosts always labelled).

### v1.1 change log (from round-5 review)
| Change | From → To | Asked by |
|---|---|---|
| Ghost offer | 12 s → 8 s; bands widen +100 every 3 s; queues pooled across soft-launch markets | Player + Investor |
| Loss-streak match | silent -100 rating ghost → explicitly labelled "WARM-UP GHOST" | Player |
| Drop pace | every 5 s (9 standard drops) → every 4 s (11 standard drops), 3.2 s window | Player |
| Deck clarity | abstract rule → each crate has a stripe in its deck owner's colour; tutorial card at D3 | Player |
| Unlocks | Trophy league only → league (peak trophies) OR Discovery Track (player level); all 16 by ~D30 | Investor |
| Party Chute | M2 → friends-only lobbies at launch; public matchmaking at M2 | Player vs Investor liquidity compromise |
| Pass | undefined XP → 30 tiers x 800 XP; + $0.99 Week Pass | Investor |
| Hero SKUs | crate skins → KO-cam frames + fling trails (visible in every clip) | Investor |
| Gems revenue | $0.135/MAU → $0.07/MAU haircut | Investor |
| K model | clip 1.5 → 0.3 installs/export; 0.22 → 0.16 at launch | Investor |
| Cross-promo value | +$0.08 → about +$0.01 per install | Investor |
| LTV | gross → net | Investor |
| **v1.2:** Week Pass underwriting | 1.5% → 0.7% weekly attach until measured | Investor (round 6) |
| **v1.2:** Week Pass UI | shown side by side with the 30-day pass at honest per-day prices; no "you'd have saved" nags | Player (round 6) |
| **v1.2:** gem cap UI | visible monthly free-gem meter | Player (round 6) |

## 1. Match flow
| Phase | Time | Detail |
|---|---|---|
| Matchmaking | p50 < 6 s peak | Rating band ±100, widening +100 every 3 s; at 8 s offers a labelled GHOST match (§8) |
| Deck reveal | 3 s | Both players see each other's 6-item Chute Deck (bluff and counter-pick) |
| Countdown | 3 s | "3-2-1-DROP" |
| Race | ~60 s (timeout 80 s) | Track 3,600 m, base speed 60 m/s |
| Standard drops | t = 3, 7, 11 … 43 s | Every 4 s, 3.2 s decision window: 11 drops |
| **Frenzy** | t ≥ 45 s | Drops every 3 s, 2.8 s window: ~6 drops (~17 per match); music and camera shake ramp up |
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
- **Clarity:** every crate carries a stripe in its deck owner's colour (blue = from your deck, orange = theirs), and a one-time card at D3 explains "The chute mixes both decks."
- **Anti-RNG:**
  - The first 2 drops are never all-hazard.
  - Max 2 all-hazard drops per match.
  - Never 2 all-hazard drops in a row.
- **Timeout:**
  - If you haven't kept a crate when the window closes, the chute auto-keeps a random remaining crate for you ("TOO SLOW!") and the rest burst.
  - If you kept a crate but didn't fling one, the rest burst and your rival gets nothing.

## 3. Item roster (launch 16)
Items have **no levels** and are never sold. Skins change looks only.

Each item unlocks at its league (keyed to PEAK trophies) OR on the **Discovery Track** (one item every 2 player levels, L4-L22), whichever comes first. Every player has all 16 by about day 30-33.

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
| **Party Chute** | 4-player free-for-all, fling at ANY rival, 90 s | Separate | Friends-only lobbies at launch (no liquidity needed); public matchmaking at M2 |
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

**Trophy Road (0 → 5,000):** keyed to peak trophies. 50 milestones. Rewards are:
- 10 items
- 400 gems total
- 2,000 coins
- 14 cosmetics

**Season:** 7 days. Monday soft reset: above 800 becomes `800 + 0.6 x excess`. Peak-league rewards range from 10 to 120 gems.

**Player level:**
- XP: 15 per match, +15 per win, 100 per quest (about 570 XP/day active).
- Curve: `XP_to_next = 60 x level^1.1`; L22 at about day 33; level cap 50 in year 1.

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
| KO-cam clips to social | 8% | 1.0 | 0.3 | 0.024 |
| Daily Sabotage card | 10% | 2.0 | 0.12 | 0.024 |
| Party Chute friend lobbies | 10% | 2.0 | 0.20 | 0.040 |
| **Launch total** | | | | **≈ 0.16** |

On conservative assumptions Drop Duel misses the investor's 0.20 bar. Only a breakout KO-cam clip closes the gap, which is exactly what the $100K creative test measures.

## 7. Retention design
Investor gates: D1 ≥40%, D7 ≥12%, D30 ≥3.5%.

| Day | Hook |
|---|---|
| D0 | First match inside 60 s of opening (vs Practice Rival, labelled), then a ranked match; KO cam shown; Daily Sabotage |
| D1 | Daily chest, 3 quests, first friend-duel reward, Glue unlocked within ~4 wins |
| D3 | Puddle league; deck building unlocks (6 slots); club prompt |
| D7 | Season reset + rewards; Mirror within reach (Meadow) |
| D14 | New item drop (every 2 weeks); Party Chute friend lobbies already live; public Party Chute at M2 |
| D30 | Pass complete, nemesis rivalries, club chest streak |

Anti-churn rules:
- A loss streak of 3 or more offers a **WARM-UP GHOST** (labelled as such, rated -100). A win gives full trophies; a loss costs none.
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

**Soft-launch reality** (investor): 10K installs across 2 tier-2 markets is about 1.5K DAU, about 19 concurrent and about 45 at peak.
- Queues are pooled across both markets.
- Bands widen +100 every 3 s.
- The D7 fold-in test is measured only on cohorts with ghost exposure < 25%.

**Fallback at 8 s: GHOST of <player>**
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
| Season Pass | $4.99 / 30 days | 30 tiers x 800 XP = 24,000 XP. Daily earn about 1,000 (quests 600 + 25/match, cap 400), so it completes around day 24 with no skips. Premium track: 2 KO-cam frames, 2 fling trails, road theme, runner skin, taunt, 250 gems | 3.0% |
| **Week Pass** | $0.99 / 7 days | Tied to the weekly season: 1 fling trail + 1 KO-cam frame + 2x season-reward cosmetics; shown side by side with the 30-day pass | 0.7% of MAU each week (underwritten) |
| Gem packs | same ladder as Gauntlet (shared wallet, §11) | Hard currency | haircut to ≈ $0.07/MAU |
| Clip bundle (hero SKU) | $4.99 | 3 KO-cam frames + 2 fling trails: seen in every clip you share | 0.4% |
| No-Ads Pass | $2.99 / month | Removes reward prompts, grants their rewards | 0.8% |
| Rewarded video | free | Double daily chest, quest reroll, club chest boost; cap 3/day; **never before or after a match** | 20% of DAU x 2 |

**Cosmetics (gems):**
- Runner skins 300 / 900 / 1,800 (shared with Gauntlet).
- Crate skins 250.
- **Hero SKUs:** KO-cam frames 400 and fling trails 300, because these show in every shared clip.
- Road themes 1,000.
- Fling trails 300.
- KO-cam frames 400.
- Taunts 150.

**Revenue per MAU-month:**
| Line | $ |
|---|---|
| Pass (3% x 4.99) | 0.150 |
| Week Pass (0.7% x $0.99 x 4.3 weeks) | 0.030 |
| Gems (haircut) | 0.070 |
| Clip bundles (0.4% x 4.99) | 0.020 |
| No-ads | 0.024 |
| Starter | 0.008 |
| Rewarded video (0.4 views/DAU x $10 eCPM x 6.6) | 0.026 |
| **Total (gross)** | **≈ $0.33** |
| **Total (net: 0.302 IAP x 0.7 + 0.026 ads)** | **≈ $0.24** |

- **Gross ARPDAU ≈ $0.050, net ≈ $0.036** at DAU/MAU 0.22.
- This is **still below the investor's $0.06 gross bar**; flagged honestly.

**LTV:** fit to D1 40% / D30 3.5% gives about 5.95 active days by D180, so **LTV180 ≈ $0.30 gross / $0.21 net**.
- The investor's 1.5x rule caps paid CPI at **≈ $0.14**.

The uncomfortable implication: Drop Duel cannot profitably buy tier-1 paid installs on its own. Paid UA goes to tier-2/3 geos (CPI < $0.30) and creative testing. Its value is cheap reach plus cross-promotion into Gauntlet (§11).

## 11. Cross-title direction: one Raider ID, one wardrobe
- **Shared wallet and characters:**
  - One account across both games.
  - Gems and runner skins carry over: buy a skin once, wear it in both.
  - This raises the perceived value of every purchase.
- **Cross-promo:**
  - At D3 in Drop Duel (≥10 matches): "Your runner has a gauntlet waiting", with an exclusive skin for linking.
  - Target: 12% of Drop Duel D7 actives install Gauntlet.
- **Effective LTV of a Drop Duel install (corrected by the investor):**
  - 12% of D7 actives ≈ 1.4% of installs.
  - The player estimates about 60% of card-viewers would install. A realistic stretch is 25% of D7 actives, about 3% of installs.
  - At Gauntlet net LTV180 $0.51 that adds **about $0.01-0.02 per install**.
  - Cross-promo is a retention and brand lever, not an LTV lever.
- **Free gems:** capped account-wide at 800/month across both titles (stops the shared wallet doubling F2P gems).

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
| ARPDAU below bar ($0.050 gross vs $0.06) | Shared wardrobe, crate skins visible to rival, Party Chute cosmetics; fold-in rule if D7 < 10% |
| Toxic taunting | Preset taunts, mute, no free text |
