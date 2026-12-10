# Round 5: Investor final review (commit 72c1ec3)
Method: code read of demos/gauntlet.html plus `node tests/run.js` (66/66 passed). No game files edited.

## Funnel effect of the three polish items
- Drag-to-place (helps, net): the old 29 px tap targets were the biggest friction in the single step that creates the asset driving D1 return (own gauntlet, open for raids, report tomorrow). Two-tap removal and no pick refund are fine: the 3-pick budget makes build about 3 placements, so a first build should stay under about 60 s. Risk: discoverability (a player who taps the grid, not drags). That is exactly what `build_hint` now measures.
- Killcam stays paused on return (helps): it protects the emotional hook into rematch/rebuild; RESUME/SKIP buttons are `always:true` so they cannot be input-locked away.
- Collapsible top2 (neutral for the funnel, good for partner decks).
- Friction before shares/ads/shop: none added. Share sheet, shop and chest ad are all behind lobby icons or the killcam SHARE, which are unaffected by build input. The one cost is the 350 ms input lock on every `setMode`, which is acceptable.

## Analytics: can build friction be measured?
Present and sufficient: `build_open{ftue}`, `build_place{m,k,r}`, `build_remove{m,k,r}`, `build_reject{m,k,why: bot|cap|patch_row|taken|off_grid}`, `build_hint{m}`, `screen{s}` with `ts` (so build duration = `screen:defense` ts minus `build_open` ts; time to first place = first `build_place` ts minus `build_open` ts), `killcam_view`, `killcam_ko`, `pause`, `link_open/play/complete/install_intent`, `sku_tap`, `ad_prompt_shown/ad_watch/ad_skip`.
Derived friction rates: hint rate (builds with >=1 build_hint / builds), reject rate by reason, removes per build, abandon (build_open without defense screen).
Small gaps, none blocking:
1. `build_place` has no lane `l` (column), only row. Harmless for friction; useful for trap-layout analysis.
2. No event for a drag that is released as a tap (select toggle), or `drag_start`; hint plus reject cover most of it.
3. No `resume` event: pause is logged, resume is not, so killcam abandonment must be inferred (pause then no later `killcam_ko`/`screen`). Add `resume`/`killcam_skip` if cheap.
4. `build_place` for `patch`/`edit` shares the event name (distinguish by `m`): fine.
Nothing needed for the gate metrics is unmeasurable.

## Findings
Blocker (beta gate, unchanged)
- B1. Real Android device run is UNTESTED (README labels it so). Pointer capture, drag offset on real fingers (44 px above touch), audio unlock, haptics, and messenger link-open all need the real run. Drag-to-place raises this risk because it is touch-geometry that headless Chromium cannot validate.
Should-fix (before a paid soft-launch, not before a closed beta)
- S1. Add `link_id` and `self` flag on `link_open` (from round 3).
- S2. Add `resume` and `killcam_skip` events.
- S3. A hosted https endpoint for `?collect=` verified end to end with 500-player load assumptions.
- S4. Remove the fake-door shop and the "prototype ad" from any store build; privacy policy and age gating.
- S5. A measured K and D1/D7 from the closed beta itself: nothing is measured yet, so no spend decision can be made.
Polish
- P1. `build_place` column; `drag_start`.
- P2. Defense-report raiders remain simulated, so human-PvP D1 effects (revenge pull) are not proven by this build.

## Paid soft-launch vs closed beta
A free closed beta needs only B1 (device run) plus a working collector URL. A paid soft-launch additionally needs S1-S5, real async matchmaking (not simulated raiders), real payments with a store-compliant shop, a real ad SDK with the 4/day PvE-only cap, and the measured gates (D1/D7/D30 38/14/5% Gauntlet; K >= 0.25; payer conversion >= 2.5%; ARPDAU >= $0.08).

## Verdict
SIGN-OFF (for free closed beta), conditional on the real-Android run being done and passed before invites go out. NO paid soft-launch until S1-S5 are met.
