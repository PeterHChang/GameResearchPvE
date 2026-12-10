# Implementation and verification report (Opus)
Plan: `08_agreed_plan.md` (unanimous). Re-tests: `10_retest_*.md`. Automated suite: `tests/run.js`, 64 checks, all passing.

## What shipped
| Item | Where | Status |
|---|---|---|
| A1 Raider ID profile (UTC days, memory fallback, corrupt-JSON reset) | `demos/shared/raider.js` | done, tested |
| A2 analytics ring buffer, Copy log, `?collect=` beacon (https/localhost, consent once, host shown), `sim`, `opp_type`, `link_id`, `self` | raider.js, games | done, beacon tested end to end with an intercepted endpoint |
| A3 juice: WebAudio SFX, haptics (after first gesture), shake, hit-stop, particles, pops; roundRect polyfill; pause on hide/blur, resume on focus; input lock; pointer capture/cancel; buttons need a fresh pointerdown | `demos/shared/juice.js`, games | done, tested |
| A4 Shop / Pass / Quests / Settings overlays, "nothing sold" shown before prices, `sku_tap` fields, Esc/backdrop close, 44 px targets, `STORE_BUILD` switch | raider.js | done, tested |
| A5 home button inside the canvas on menus only; in-run PAUSE (Resume/Quit) | games | done |
| A6 honest labels (TRAINING, SAMPLE, SIMULATED, PRACTICE RIVAL · bot, GHOST · simulated) | games | done, grep-tested |
| A7 daily chest with prototype ad (4/day constant, skip pays base, lobby only) | raider.js | done, click-tested |
| B1 bug fixes (patch fallback, no pick refunds, GDD trophy rule, toasts, replay SKIP, dynamic patch copy, swipe on move) | gauntlet.html | done, tested |
| B2 lobby · B3 timed defense reports + killcam slow-mo + SHARE · B4 naming/skins/hearts/TRAINING · B5 juice · B6 challenge links · B7 Daily Gauntlet + share card · B8 `?clip=1` · B9 Trophy Road · B10 promise card | gauntlet.html | done |
| C1 bug fixes (sim-time queue, fixed 4 s cycle, warning ring) · C2 tutorial finger · C3 tracker · C4 cadence + Frenzy · C5 juice + slow-mo · C8 rematch streak/H2H/share · C9 friend ghost link · C10 `?clip=1` · C11 trophies/ladder/quests via shared shop | dropduel.html | done |
| E1 Echo fixes (polyfill, lock, diagonal, blur keys, banner fit, honest footer) | echo.html | done, tested |
| D1 launcher hub (pitch moved to `pitch.html`) · D2 manifest + SVG/PNG icons + light-dark fallback (no service worker) · D3 README run guide · D4 test suite | demos/, README.md, tests/ | done |
| Deferred by vote | C6 3 lanes + aim, C7 extra items, Daily Sabotage (conditional, cut), service worker | not built |

## Drop Duel balance (scripted "sensible player": keep best, gift worst, 75% dodge)
| Build | Player placing speed | Wins /20 | Median match |
|---|---|---|---|
| GOAL 6400, bot dodge 0.6 | 1.2–2.4 s | 15 | 41 s |
| GOAL 8400, bot dodge 0.88 | 1.2–2.4 s | 8 | 53 s |
| GOAL 8400, bot dodge 0.82 (shipped), fixed 4 s cycle | 1.2–2.4 s | 9 | 56 s |
| same | 0.4–0.8 s | 10 | 59 s |
Target 40–60% and 50–60 s: met. First three matches use a softer tutorial bot. n=20 per row, so ±11 points of noise.

## Bugs found after the plan, by whom, and fixed
- Tester (round 2): raider.js TDZ blocker, blur never cleared, local-time dates, nested sheets firing onClose, plus 6 minors: all fixed before wiring.
- Tester (round 3): chest ad `useAd` ReferenceError, drop cycle not 4 s under fast play, time-only result lock, clip chrome, vibrate before gesture, quest copy, lobby labels. All fixed, with regression tests for the first three.
- Customer (round 3): identical raider colours, squashed previews, result overlaps, two taps before a duel, no loss reason. All fixed.
- Investor (round 3): `link_id`/`self` missing, beacon untested, store-build risk. All fixed.

## Not verified here (honest list)
- Real Android device: UNTESTED. Gate for beta and ad spend (README §5).
- Sound and haptics feel: code paths run without errors; nobody has heard or felt them.
- iOS Safari: not tested.
- Known polish left: edit-grid cells 29 px tall; top2.html ~39.5k px on phones; killcam auto-resumes after a hidden tab.
