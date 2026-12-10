# Joint change plan v2: reconciliation of round-1 votes (Opus)
Votes: 05_vote_tester.md, 05_vote_customer.md, 05_vote_investor.md.
Rule: an item ships only if all three panelists + Opus agree. Unanimous AGREE items ship as written in v1 (plus any MODIFY wording no one objected to). Contested items are resolved below; each resolution must be CONFIRMED by all three in round 2.

## Unanimous or uncontested-modify (ship): 
A3 (tester's must-do subset + juice behind toggles, AudioContext created inside a gesture, reduced-motion respected), A5 (+ in-run PAUSE button with Resume/Quit, home button 44 px), A6, B1 (+ tester additions: total pick cap counting removals, firstResult measured from first RAID tap and reset on PLAY AGAIN, no stale toast after patch, swipe recognised on move at 26 px), B4 (word-bank names only, auto-name default), B5, B6 (+ hash validation, clamp, botValid on load, garbage → title, `link_open/link_play/link_complete/link_install_intent`), B7 (UTC date key), B8, C1 (+ sim-time queue, reset drag/selKey/ai on start, warning ring when a hazard is dropped on YOUR road), C2, C3 (midline bar replaced by top tracker), C5 (slow-mo/hit-stop scale render/accumulator only; finish state identical with juice off), C8 (+ `rematch_offer/rematch_tap` with ms), C10, D1, D3, D4.

## Resolutions of contested items (CONFIRM or OBJECT)
R1. A1 profile — tester wanted a minimal field set; customer: show only trophies/victims/coins up front; investor: add first_seen_date/day_index, streak never buyable.
 → Full schema stored (versioned, memory fallback, corrupt-JSON reset), but UI surfaces only trophies, victims, coins on game screens; level/streak/quests live behind icons. Streak is never restorable for money; missing a day only resets it.
R2. A2 analytics — investor requires optional beacon; customer: no consent wall at first launch.
 → Ring buffer (800) + Copy log (textarea fallback). Beacon ONLY when the page was opened with `?collect=<url>` (playtest builds); only then a one-time consent sheet appears; normal players never see it. Every event carries uid, sid, session_index, day_index, build, ref, sim, game; match events carry `opp_type` (bot/ghost). Referrer stored permanently on first open.
R3. A4 overlays — all agree with modifiers → "Preview only. Nothing is sold or charged" shown at the top of the shop before any price; sku_tap logs price, src, session_index; $49.99 pack at the bottom of the gem list only; $1.99 starter a plain tile, never a pop-up; overlays block tap-through, close on Esc/backdrop, 44 px targets; "+8 h" lives in Settings → Test tools and sets sim=1.
R4. A7 rewarded ad — customer: max 2/day, skip still pays base; investor: 4/day (GDD).
 → The ONLY placement in the prototype is the daily chest (once a day), so real exposure is ≤1/day; the GDD cap of 4/day is enforced in code for the full game's other PvE placements. Skip pays the base reward. Never on result/defense/revenge screens, never within the input-lock window. Log `ad_prompt_shown` and `ad_watch` separately.
R5. B2 lobby — customer: minimal face; investor: $ as small tiles; tester: no dead tiles.
 → Face: RAID button, gauntlet nameplate + lifetime victims, defense-report badge, Daily Gauntlet button, Trophy Road strip. Bottom row of 4 icons: Quests (badge), Shop, Pass, Settings — all functional. First-ever launch keeps the title (it teaches controls) and goes straight into the first raid; the lobby appears after the FTUE ends.
R6. B3 defense report — all agree; tester: clamp, seed, +8 h only moves the clock.
 → elapsed = clamp(now − lastReport, 0, 24 h); raiders = clamp(round(hours × 1.2), 1, 6), each SIMULATED, seeded by uid+report time; victims tallied by trap; killcam = deterministic replay at 0.5× render speed with SHARE.
R7. B9 Trophy Road — customer: unlocks inside the first 2 sessions; investor: only 2–3 cosmetic milestones.
 → Road: Laser at 20 peak trophies, Saw at 60, Cobalt skin at 60, Plum skin at 160, Lime skin at 320 (3 cosmetics). Thin strip on the lobby; never relocks.
R8. NEW B10 end-of-session promise card (customer's D1 ask; investor's "notify me" counter; tester cut the mocked push).
 → After the session summary: "Your gauntlet is open. Raiders are running it now." + live countdown to the next defense report + "Remind me" button that is a labelled fake door (logs `notify_intent`). No mocked notification preview.
R9. C4 drop cadence — tester: define target match length.
 → Target median match 50–60 s with scripted input (track lengthened accordingly). Drop cycle 4.0 s = 3.4 s choice window + 0.6 s gap, countdown ring during the gap; Frenzy (3.0 s cycle) after 40 s. Tunables in one constants block.
R10. C6 3 lanes + aim — tester DISAGREE, investor DEFER, customer MODIFY (staged).
 → DEFER. Ships 2 lanes. (Customer's staged unlock is moot when the feature is deferred.)
R11. C7 extra items — investor DISAGREE, tester Glue only, customer AGREE-low.
 → DEFER. Keep 6 items.
R12. C9 friend link + Daily Sabotage — investor: Daily Sabotage nice-to-have; customer: GHOST label on pre-match screen; tester: validate hash, seeded ghost.
 → Ship friend link (ref, validated hash, seeded ghost labelled "GHOST · plays like <name> · simulated" on the pre-match card AND in-race chip). Daily Sabotage ships only if C1–C10 are done and green; otherwise cut (no stub).
R13. C11 — all agree to fold into A4 → Drop Duel gets trophies + ladder strip + quests and opens the SAME shop/pass overlays; no pass banner on result screens.
R14. D2 PWA — investor: manifest only (SW only if < 1 h); tester: SW only on https/localhost, versioned, network-first.
 → Manifest + SVG icon + light-dark() CSS fallback. NO service worker in this round (stale-cache risk outweighs offline value for a beta). Add-to-Home-screen still works from Chrome's menu.
R15. NEW E1 Echo bug fixes (tester): polyfill via A3, input lock on final screen, normalised keyboard diagonal, clear keys on blur, banner fit, honest label. No features.
R16. Tester: skip-title only with ?clip=1 (vs investor's earlier "skip title") → title is skipped only in ?clip=1 and in challenge/friend links (the link IS the call to action).

## Not doing (confirmed by votes)
C6, C7, clans, servers, Party Chute, Chute Deck, real purchases, push, video rendering, service worker, Echo features.

## Real-device run
Investor requires one real Android run before beta sign-off. This environment has no Android device; README will give exact steps and the run is marked UNTESTED in the delivery. Sign-off for THIS round = prototype changes; beta sign-off remains gated on the device run.

## Build order (tester)
1 bug fixes + A3 subset + A5/A6 + E1 → tests. 2 A1/A2/A4. 3 Gauntlet features B2–B10. 4 Drop Duel C2–C13. 5 D1–D3. 6 full re-test by all three panelists.
