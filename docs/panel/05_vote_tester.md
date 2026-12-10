# Panel vote round 1: Tester
Lens: testability, regression risk, single-file scope. Tester findings numbered as in 03_tester_review.md (bugs 1-14).

## Cross-cutting risks (apply to many items)
- localStorage throws SecurityError in sandboxed iframes, some file:// contexts and private modes. Every access must be wrapped, and a memory fallback must work (acceptance: run each game with localStorage getter overridden to throw).
- WebAudio: create/resume the AudioContext only inside a pointerup/keydown handler; never at load. Audio failure must never throw into the frame loop.
- Service worker is unavailable on file:// and on http LAN IPs other than localhost. Feature-detect, never block load. A stale SW cache can make testers see old builds (cache version + "?nosw").
- Determinism: replay/defense replay depend on fixed-step sim and seeded rng. Do not add Math.random, setTimeout or wall-clock reads inside step(). Visual juice (hit-stop, slow-mo) must scale render/accumulator only or be applied identically in replay, else replay desyncs.
- Single-file: shared/*.js breaks the "one file per demo" property. Acceptable only if every page still loads from file:// (script tags work; ES modules/fetch do NOT on file://). Use classic scripts, no modules.
- Scope: this is ~40 items. I want a staged order: bug fixes (A3 subset, A5, A6, B1, C1) first and frozen with tests before features.

## A
- A1 MODIFY: agree, but classic script, try/catch around every get/set, schema version + reset, and a memory fallback. "Level/XP, H2H, 7-day streak" cut to a minimum (uid, name, trophies, coins, lifetime victims, settings) for round 2; rest after the loop works. Test: throw-on-access localStorage, corrupt JSON in storage, two tabs.
- A2 AGREE: ring buffer capped (e.g. 500), Copy log needs a textarea fallback when clipboard is blocked (same as B6). Test: events present and ordered for a scripted session; no PII beyond uid; cap holds.
- A3 MODIFY: split. KEEP as must-do: roundRect polyfill, visibility/blur pause + clear keys, 350 ms lock, buttons on pointerup, pointer capture/pointercancel. Lock must be applied to mode change, not per-frame, and must not swallow in-run gestures. Pause must freeze sim AND setTimeout-driven effects. Audio/haptics/shake/hit-stop OK but behind toggles, vibrate feature-detected (iOS/desktop lack it), shake respects prefers-reduced-motion. Test: delete roundRect and load; dispatch hidden then visible and assert sim time does not advance; double tap tests for bugs 3/4; blur with key held.
- A4 MODIFY: DOM overlays are fine but must trap focus/pointer (canvas must not receive taps through an open overlay), be closable with Esc/back, and fit 360x640 with 44 px targets. Fake-door modal copy exactly as in the investor review. Test: open each overlay, tap-through check, overflow check at 360x640 and 915x412.
- A5 MODIFY: "hidden during a run" is good, but there must be an explicit in-run Pause/Quit (otherwise a player cannot leave and I cannot test it). Home button >= 44 px, inside the safe area, not over HUD. Test: elementFromPoint over HUD at 360x640 is the canvas; link height >= 44.
- A6 AGREE: remove footers in dropduel and echo; every opponent chip says bot/ghost/simulated. Test: grep rendered strings for "Ranked"/"real player"; screenshot each opponent screen.
- A7 AGREE with condition: reward-ad counter persisted per date, not shown anywhere in or adjacent to a raid/duel result flow (including the 350 ms-lock window). Test: reach each result screen, assert no ad button; cap at 4 enforced after reload.

## B
- B1 AGREE (must-do, highest priority). Add: cap total picks at start+3 counting removals, and re-deal on refund. Replay SKIP must not skip log determinism. Test: bug 1 softlock repro (all-laser build) reaches REVENGE; bug 2 repro shows tray; fail retries cost trophies only on first fail; toast width vs 300 px; patch copy names a raider whose report row is a win.
- B2 MODIFY: agree on lobby, but cut Daily/quests/shop/pass tiles to stubs until B7/A4 exist; no dead buttons. Test: every lobby button navigates and returns; Enter/Space still hit the intended primary.
- B3 MODIFY: agree; elapsed time clamp (negative or huge deltas when clock changed), cap raiders, and the "+8 h" button should only advance the stored last-visit timestamp so results stay deterministic from a seed (uid+timestamp). Killcam slow-mo = render-time scaling of a replayed deterministic sim. Test: set clock +1 h, +30 d, -1 h; same seed gives same victims; killcam replays the same KO.
- B4 AGREE: naming from a word bank only (no free text, avoids moderation and layout overflow). Test: longest name fits nameplate; HUD chip leaves VAULT visible.
- B5 AGREE: sound/shake/hit-stop; ensure hit-stop doesn't alter sim ticks/log. Test: replay of a run with juice on and off reaches identical end state (hearts, tick count).
- B6 MODIFY: hash must contain only layout + ref, validated and clamped on parse (malformed hash must fall back to normal title, never throw); layout re-validated by botValid on load (a hand-edited link can otherwise be an unwinnable or oversized grid). Test: garbage hash, truncated hash, all-wall grid link, round-trip copy/open.
- B7 AGREE: date key from local date with explicit TZ choice (UTC) so it is testable; mock Date in tests. Test: same date same layout, passes botValid; second attempt not counted.
- B8 AGREE (low priority): needs a fixed seed and no randomness; it is pure presentation. Test: ?clip=1 shows no #back or buttons, near-miss occurs at the same tick every load.
- B9 AGREE: keyed to peak. Test: lowering trophies never relocks.

## C
- C1 AGREE (must-do). Replace setTimeout with sim-time queue; also reset drag, selKey, ai on start(). Test: bug 4 mash test (result stays visible >=350 ms); rematch within 100 ms of finish leaves no stray flyers; pointercancel clears ghost crate.
- C2 AGREE: only first 3 matches (persisted); must be skippable by a real drag. Test: fresh profile shows finger; after 3 matches it doesn't; a drag during it still works.
- C3 AGREE: layout must not collide with the existing midline progress bar; remove the bar or move. Test: screenshot at 360x640 no overlap with the 31->44 px home button.
- C4 MODIFY: 4 s drop cadence changes the AI/offer timing and the match length (currently ~31-40 s); add a documented target match length, and keep the old tunables in one constants block. Frenzy from 45 s is irrelevant if matches end at ~35 s; drop it or lengthen the track. Test: median match duration with scripted input within 40-60 s.
- C5 AGREE with the A3 caveats (slow-mo scales dt only after sim; no setTimeout). Test: finish time identical with juice toggled.
- C6 DISAGREE for round 1 (highest regression risk in the plan). 3 lanes changes lanesX, dodge (currently a 2-lane toggle), hazard lane matching, the AI, tap dodge semantics and every screenshot/test. Aim-by-release-point is also new input. Defer to a post-validation round; ship 2 lanes. If kept: MODIFY to dodge = tap left/right half of your road, with its own test matrix.
- C7 MODIFY: add ONE item (Glue), skip Mirror (reflect logic needs sender attribution, interacts with shield/rocket and the stats counters). Test: each item vs each item with shield/rocket/boost in a deterministic seeded drop.
- C8 AGREE: one-tap rematch must not conflict with the input lock; H2H via A1. Test: rematch resets stats; H2H increments once per match.
- C9 MODIFY: same hash-validation rules as B6; ghost must be a seeded AI parameter set (no recorded real data). Test: garbage hash falls back; same hash gives same drop sequence.
- C10 AGREE (low priority); same test as B8.
- C11 MODIFY: depends on A1/A4; fold into A4 so there is one shop implementation (no duplicate in Drop Duel); Week Pass $0.99 next to $4.99 needs honest per-day prices (already in plan). Test: price strings match docs/09; sku_tap logged.

## D
- D1 AGREE: keep all old URLs working (index.html must still reach every game; moving pitch to pitch.html means update top2.html "← Demos hub" and any inbound links). Test: link crawler: every href resolves 200 on a local server and file://.
- D2 MODIFY: PWA is the highest "works on my machine" risk (SW only on https/localhost; cache staleness; icon files add binary assets). Make it optional: manifest + SW registered only when location.protocol is https: or localhost, versioned cache, network-first for HTML. light-dark() fallback is cheap and is a must-do (bug 13). Test: file:// loads with no console error; localhost registers SW; edit a file and verify the update is picked up after reload.
- D3 AGREE: must say that the Add-to-home needs https or localhost, that http://LAN-IP will not install the PWA, and give adb reverse as the supported path. Test: another person follows it literally (I will dry-run the commands).
- D4 AGREE (must-do): I will own it. Suite must run headless with `npm test` or `node tests/run.js` with no extra install (playwright is present), fonts blocked via route, fixed seeds, no sleeps longer than needed. Every bug in my report gets a named regression test.

## 1. Bugs in my report NOT covered by the plan
- Bug 2's cousin: infinite picks via remove/re-place (covered only if B1 caps total budget; I asked for that).
- Bug 9 gauntlet part (swipe only evaluated on pointerup, mouse release outside canvas): A3 covers capture/cancel, but swipe-on-move (react at 26 px during the drag) is not planned. Suggest adding.
- Bug 12 items: "First raid result Ns after opening" idle-time bug and its persistence across PLAY AGAIN; "Pick a trap from the tray first" after patched. Only partially absorbed by B1/B4.
- Bug 14: top2.html 48,900 px tall with sparse tall table rows at 360 px; plan only mentions 44 px nav links. Needs a mobile layout pass or accept as design doc.
- Bug 10 echo keyboard diagonal speed (1.41x) and Echo hit-test on pointerdown (bug 4 analogue): "Echo bug fixes only" has no item; add E1 for Echo (lock on final, normalise diagonal, polyfill via A3).
- Bug 8 banner fit in Echo/Gauntlet (only Drop Duel covered by C1).
- New: gauntlet "swipe down triggers jump"; low severity.

## 2. Responses to the other reviews
- Investor "skip title into live play" for both games: DISAGREE as a default. Skipping the title removes the only place a first-time player can read controls and breaks the ?clip= / normal split; keep it as ?clip=1 / ?skip=1 only. Also the existing title screen has the only primary-button path for Enter/Space.
- Investor "sku_tap is intent": AGREE, but also log a "fake-door shown" count so the tap rate has a denominator.
- Investor "log ghost exposure": AGREE; needs the ghost/bot label string and event to share one source of truth (test greps both).
- Customer "five identical eggs" in defense report: AGREE; distinct skins must not change hit boxes.
- Customer "trophies/coins go nowhere": AGREE; implement via A1, display must clamp negative trophies (currently shows e.g. -18 in summary).
- Customer wants a "mocked push preview": DISAGREE for this phase (plan already excludes push); it adds a fake notification surface.
- Customer "losing felt neither my fault nor funny" (Drop Duel): partly a balance issue in my run (14 hazards eaten under a naive keyboard script, which kept bombs on my own road). Recommend a hint: dropping a hazard on YOUR road should show a warning ring, and the AI keep/gift split should be tuned; add as C-item with a metric (win rate of scripted sensible policy 40-60%).

## 3. Acceptance tests (summary for AGREE/MODIFY items)
Playwright `tests/`: (1) smoke: 5 pages x 4 viewports, zero page errors, no horizontal scroll; (2) storage-throws variant of smoke; (3) no-roundRect variant; (4) one regression test per bug 1-14 (repros in 03_tester_review.md); (5) double-tap and mash tests with 60 ms gaps; (6) hash fuzz (garbage/truncated/oversized); (7) clock-shift tests for B3/B7; (8) determinism: replay with juice on/off, same seed same result; (9) timer leak: rematch within 100 ms; (10) overlay tap-through and 44 px target scan; (11) hidden/visible pause; (12) link crawler; (13) perf: p95 frame <= 20 ms at DPR 2.6 with juice on.

## Summary vote
AGREE: A2, A6, A7, B1, B4, B5, B7, B8, B9, C1, C2, C3, C5, C8, C10, D1, D3, D4.
MODIFY: A1, A3, A4, A5, B2, B3, B6, C4, C7, C9, C11, D2.
DISAGREE: C6 (3 lanes: defer).
Order: fixes + tests first (A3 subset, A5, A6, B1, C1, E1, D4), then A1/A2, then features.
