# Joint change plan v1 (Opus draft for panel vote)
Scope: the two approved games (Gauntlet lead, Drop Duel second) + hub. Echo Arena (cut) gets bug fixes only.
Principle: every item must serve retention, monetization evidence, or fix a bug. Fair Play Promise is binding.

## A. Shared foundation (both games + hub)
A1. `shared/raider.js` persistent Raider ID (localStorage, safe fallback): uid, name, level/XP, per-game trophies + peak, coins, gems with visible 800/month free-gem meter, lifetime victims, 7-day streak, 3 daily quests per game, owned/equipped cosmetics, H2H records, settings (sound, haptics). One profile across both games (shared wardrobe per GDD §11).
A2. Local analytics log (ring buffer) with investor's event list + common fields (uid, session_id, ts, build, ref, mode); "Copy log" in Settings; `?ref=`/hash ref capture.
A3. `shared/juice.js`: WebAudio-synthesised SFX (no audio files), haptics via navigator.vibrate (Android), screen shake, hit-stop, particles, number pops; sound/haptics toggles; roundRect polyfill (bug 13); pause on visibilitychange/blur and clear held keys (bug 10); 350 ms input lock after every screen change (bugs 3, 4); buttons fire on pointerup; pointer capture + pointercancel (bug 9).
A4. Shared DOM overlays (not canvas) for meta screens: Shop (cosmetics only, real prices, fake-door modal "Prototype: no purchase, nothing charged; interest counted", sku_tap logged, no payment fields), Pass preview (free + premium lanes, "no tier skips sold"), Quests + streak, Settings (sound, haptics, Fair Play Promise word for word, Copy log, reset profile, tester "+8 h" fast-forward).
A5. Back link moved off the play area: a small home button inside the HUD on menus only, hidden during a run/race (bug 6).
A6. Honest labels everywhere: TRAINING / PRACTICE RIVAL · bot / GHOST · simulated; remove the contradictory "Ranked: real player" footers (bug 11).
A7. Rewarded-ad placeholder only on PvE/reward screens (daily chest double), max 4/day, labelled "prototype ad"; never before/after a raid or duel.

## B. Gauntlet
B1. Bug fixes 1, 2, 5, 7, 12: patch fallback (any row, or skip to REVENGE); picks budget only for your own placements + re-deal on refund; GDD trophy rule (only first fail costs trophies; clear after a fail pays 75%); short toasts at the bottom, cleared on screen change; replay SKIP; dynamic patch copy (names the raider who actually cleared).
B2. Home lobby after the FTUE: profile bar (level, trophies + Trophy Road strip with next unlock, coins, gems), big RAID button, gauntlet nameplate with lifetime victims, defense-report badge, Daily Gauntlet, quests/streak, shop, pass.
B3. Cross-session defense report: real elapsed time since last visit (or "+8 h" test button) → simulated raiders (named, distinct skins, labelled SIMULATED in prototype) proportional to hours away (cap), victims tally by trap, near-misses, bounty banked and collected; KILLCAM: best KO auto-plays in slow-mo with a SHARE button; revenge queue badge on home.
B4. Ownership: name your gauntlet from a word bank at first build; equip a runner skin; hearts explained on the pre-raid card ("3 hearts · each hit -1 · stars = hearts left"); HUD chip moved so the VAULT is visible; first raid honestly labelled TRAINING with swipe/tap prompts at the first wall and spikes.
B5. Juice: 3-2-1-GO, lane whoosh, jump boing, hit thump + shake + hit-stop + sparks, near-miss "CLOSE CALL!" (+quest), vault cha-ching + coin burst flying to the wallet, KO crunch in defense replays, victim tally ticking up with sound.
B6. Real challenge link: gauntlet layout + ref encoded in the URL hash (`#c-<code>-r-<uid>`); opening it plays that gauntlet directly; copy with a selectable-text fallback when clipboard is blocked; link_open/play/complete logged.
B7. Daily Gauntlet: one layout per date (seeded, bot-validated), one counted attempt + unlimited practice, Wordle-style share card.
B8. `?clip=1` capture mode: no chrome, starts mid-run with a scripted near-miss, ends on "3 raiders died on YOUR traps" end card.
B9. Trophy Road (demo pacing): laser/saw unlock early, plus runner skins as cosmetic milestones; keyed to peak trophies.

## C. Drop Duel
C1. Bug fixes 4, 8, 9, 10, 11: input lock on result; game-time timers instead of setTimeout; pointercancel; fitted banner text; honest rival label.
C2. First-5-seconds tutorial: animated finger dragging the bomb onto THEIR road on the first drop (first 3 matches), giant translucent "THEIRS ←" / "→ YOURS" road labels during the first drops.
C3. Race tracker: top bar with both runners' heads, distance lead "+42 m", and FINAL STRETCH callout.
C4. Pace: drops every 4 s (GDD v1.2) with a countdown ring in the tray so there's no dead air; Frenzy from 45 s.
C5. Juice: fling whoosh, crate impact explosion/splash, BOOM/FLING! captions, hit-stop + slow-mo 0.5 s on a landed bomb (KO-cam moment), shake, haptics, panic bubble bigger, boost speed lines.
C6. 3 lanes per road (GDD v1.2) + aim: release point over the rival road picks the lane.
C7. Items: add Mirror (reflects next hazard to sender) and Glue (2-lane slow) to the 6 existing → 8.
C8. Rematch: one tap, rematch streak, lifetime H2H vs this rival persisted, result card with SHARE (text + link).
C9. Friend duel link with ref (opens a duel vs a labelled "GHOST · plays like <name> · simulated" rival) + Daily Sabotage (date-seeded drops, one counted attempt, share card).
C10. `?clip=1` mode: skip title, scripted bomb fling → panic → BOOM in the first 4 s, end card "REMATCH?".
C11. Trophies + ladder strip, quests, shop/pass (Pass $4.99 and Week Pass $0.99 side by side at honest per-day prices).

## D. Hub, docs, run instructions, tests
D1. Hub becomes a game launcher: profile header, two big game cards with "next reward", Echo as a small "lab (cut)" link; pitch/design content moved to `pitch.html` + `top2.html` (bug 14 polish: 44 px nav links).
D2. PWA: manifest + icons + service worker so Android "Add to Home screen" runs fullscreen/offline when served over localhost or https; CSS fallback for light-dark() (bug 13).
D3. README: step-by-step run on a local computer and on a local Android phone (same Wi-Fi via LAN IP; USB via adb reverse), plus troubleshooting.
D4. Automated Playwright test suite in `tests/` (smoke + a regression test for every bug above), with run instructions.

## Explicitly NOT doing (prototype)
Clans, real servers/matchmaking, Party Chute, Chute Deck, clip video rendering, push notifications, real purchases, Echo improvements beyond bug fixes.
