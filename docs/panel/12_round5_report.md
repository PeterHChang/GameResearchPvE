# Round 5 report: tester polish items and final full panel review

## Verdicts (commit 72c1ec3, then fixes below)

| Panelist | Verdict | File |
|---|---|---|
| Tester | SIGN-OFF, no blockers | 11_retest_tester.md |
| Customer | SIGN-OFF, no blockers | 11_retest_customer.md |
| Investor | SIGN-OFF for a free closed beta, conditional on the real-Android run. NO for a paid soft-launch | 11_retest_investor.md |

The real-Android device run is still **untested**. It is the gate before any beta invite.

## The three tester polish items

| Item | Fix | Evidence |
|---|---|---|
| Edit-grid cells 29 px tall | The cells stay 29 px, because 12 × 44 px rows do not fit on 640 px with the tray. Traps are now dragged from the tray, with the tile drawn 44 px above the finger. The target cell is highlighted green or red, and a ghost trap shows on the cell. Removing a trap takes two taps. | A strict drag test does real pointer events and checks that the grid changes and exactly one pick is spent. A screenshot was checked. |
| top2.html 39.5k px on phones | Every section except the direction is collapsed in `<details>`. The page has Expand all, deep links open their section, and print expands everything. | 6,457 px at 360 wide, 4,548 px at 1280, no horizontal scroll |
| Killcam auto-resumes after the tab is hidden | The killcam and replay stay paused, with a RESUME / SKIP overlay. | A test hides and shows the tab, checks that the tick is frozen, and checks that RESUME continues. |

## Round-5 panel findings acted on

| Source | Finding | Action |
|---|---|---|
| Tester 1 | A second finger strands the drag, leaving a ghost stuck on the grid | Fixed. While a drag is active, other pointers are ignored. The drag ends on its own pointer's release whatever happened to `down`. pointercancel is matched by id. A two-pointer test was added. |
| Tester 2 | After a rejected drop, the trap stays armed for a stray tap | Fixed. A failed drop clears `sel`. The test checks that a later stray tap places nothing. |
| Tester (minor) | `paused` stays true after SKIP | Fixed. Every screen except run, killcam and replay clears it. |
| Customer 2 | Raiders look samey | Partly wrong: raiders already had 4 colours across 6, but names were hashed onto 8 colours, so two pairs collided. Now colour comes from crew index, so the first night shows 6 distinct colours. Tested. |
| Customer 2 | The tray deals three identical traps | Fixed. A deal is a shuffle without replacement when 3 or more traps are unlocked. Tested over 200 deals. |
| Customer 3 | A blocked placement gives no cell feedback | Fixed. The cell flashes red with a haptic buzz. |
| Customer polish | The drag tile hides the target cell | Fixed. Over the grid the tile fades to 40%, so the highlight and ghost read through. |
| Investor | Small analytics gaps | Fixed. `build_place` now carries the column. `resume`, `replay_skip` and the killcam `pause` are logged. Earlier commit: `build_remove`, `build_reject{why}`, `build_hint`. |

## Findings not acted on, with reasons

- **Customer 1: "the first Drop Duel is a crushing loss".** Rejected. The customer's script (customer5/e1.js) gifted bombs and kept boosts but never dodged. The result line it saw said so: "You ate 13 hazards to their 1." Earlier balance runs with sensible play won 9–10 of 20 at a median of about 56 s. Retuning on a no-dodge script would make the game trivial for real players. Re-check this with `build_hint`-style data from human beta players, not a script.
- **Tester: refund a pick when removing a trap placed this session.** Deferred. B2 is a panel-agreed rule: removal never refunds and never re-shows the tray. A refund would let players reroll the tray. Drag is now the primary path and the tap fallback needs a tray tap first, so mis-placement takes two deliberate actions.
- **Investor S1 (link_id/self on link_open).** Already shipped in round 3. Test "A2 link_open carries link_id and self flag" passes.
- **Investor S2–S5 and paid-launch items:** these are a verified https collect endpoint, no fake-door shop or ads in store builds, a privacy policy and age gate, measured K and D1/D7, real async matchmaking, real payments and an ad SDK. They are out of scope for a prototype and block a paid launch only.

## Tests

69 Playwright checks (`npm test`). Round 5 added:
- the strict drag test
- the killcam pause/resume test with its events
- the deal and colour test
- the two-pointer and failed-drop test
