# Panel round 1: Investor (demo review)
Basis: read docs + demo source. Finding: no localStorage, analytics, profile, quests, streak, shop or real share; Gauntlet resets on PLAY AGAIN; defense report simulated in-session; Drop Duel has REMATCH but no record/card/share. As built, the demo cannot produce D1, D7 or K data.

## 1. Retention systems that must be visible
Must build (local):
- Persistent anonymous profile (uid, name, trophies, coins, own gauntlet) in localStorage.
- [Gauntlet] Cross-session defense report: gauntlet raided by async ghosts while away; on return show victims, near-misses, bounty, then Patch + Revenge; time-gated (real time or a tester "+8h" button). KPI ≥45% open.
- [Gauntlet] Real challenge link: layout/seed in URL hash, opens straight into the run, with `ref` and received/opened/played counters (only way to measure K).
- [Drop Duel] Friend rematch link (hash + ref); lifetime H2H record vs the same opponent; rematch counter (KPI ≥55%).
- Daily Gauntlet / Daily Sabotage seeded per date, one counted attempt, Wordle-style card.
- 3 daily quests + "come back tomorrow" chest.
- Visible Trophy Road strip (peak-trophy keyed) with next milestone.
Fake-door only: pass track preview, clan teaser.
Not worth building: clans, full 60-tier road, real servers, Discovery Track, themes/finishers, clip export rendering, App Clip, push, Echo mode, Party Chute, tag team, real pass economy.

## 2. Monetization UI
Show: cosmetics-only Shop with real prices; $4.99 pass + $0.99 Week Pass side by side at honest per-day prices; pass track preview (free + premium lanes, no tier skips); gem meter with 800/month free cap; tap = fake door ("Prototype, no purchase. Thanks, we're counting."), log sku/price/source, no payment info; Fair Play Promise word for word in Settings and shop; rewarded-ad placeholder only in PvE/reward screens, max 4/day.
Must NOT appear: paid retry/slot/reroll/trap/runner/power; countdowns/fake scarcity; interstitials; RV around PvP; gem packs buying outcomes; fake win-rate nudges; unlabelled bots.

## 3. First 6 seconds
Both: skip title into live play; `?clip=1` capture mode without UI chrome; 9:16 safe area, strong contrast, one caption, clean end card.
- Drop Duel: 0-1 s both racers moving; 1-3 s crate arc in sender colour + "!" panic; 3-5 s hit, stun, hit-stop, shake, "FLING!" caption; 6 s REMATCH hook.
- Gauntlet: 0-2 s runner dodging + victim counter ticking; 2-4 s near-miss; 4-6 s "3 raiders died on YOUR traps" + "Beat my gauntlet in under 20 s". Focus on identity flex.

## 4. Minimum analytics (local JSON log, "Copy log")
Common: uid, session_id, ts, build, ref, mode. Events: install_first_open, session_start/end, first_result_ms, tutorial_step, run_start/end, defense_report_open, revenge_start/end, rematch_offer/tap, challenge_link_copy, share_tap, link_open/play/complete, daily_open, quest_complete, chest_claim, shop_open, sku_tap, pass_view, ad_prompt_shown/ad_watch, warmup_ghost_shown, bot_or_ghost per opponent.

## 5. Top 10
1. [Hub] Persistent profile + event log with Copy log and stable uid.
2. [Gauntlet] Real cross-session defense report with banked bounty + revenge queue (+8h fast-forward for testers).
3. [Both] Hash-encoded challenge/rematch link with ref tracking + link events.
4. [Drop Duel] Skip title, `?clip=1`, hit-stop + caption on first fling.
5. [Gauntlet] `?clip=1` victim-counter clip with "3 raiders died on YOUR traps".
6. [Drop Duel] One-tap REMATCH + lifetime H2H + rematch counter.
7. [Both] Fake-door shop with real prices + pass preview + tap counter + "prototype, no purchase".
8. [Both] Daily Gauntlet/Sabotage + Wordle card + 3 daily quests.
9. [Both] Trophy Road strip + gem-cap meter + Fair Play Promise text.
10. [Hub] Label every ghost/bot, log ghost exposure, RV placeholder PvE-only max 4/day.
Caveat: sku_tap is stated intent, roughly 5-10% of real conversion.
