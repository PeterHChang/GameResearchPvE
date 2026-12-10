# Panel round 1: QA Tester
No page/console errors on any page or viewport (fonts blocked offline; text fits judged with fallback font). Frame time steady 16.7 ms at DPR 2.6.

| # | Sev | Where | Bug | Fix |
|---|---|---|---|---|
| 1 | BLOCKER | gauntlet runDefense/patchRow/buildTap | Patch softlock: remove all cells, put a row trap in every row, open for raids → patchRow -1 → no glow, no REVENGE, only reload escapes | If no patchable row, allow any row or skip to REVENGE; limit removals |
| 2 | MAJOR | gauntlet buildTap | After picks hit 0, removing a trap says "1 pick left" but tray empty (deal() not called); remove+place exceeds 3-pick budget | deal() when picks goes 0→>0; budget only for own placements |
| 3 | MAJOR | gauntlet button hit-test | Double tap (60 ms) on OPEN FOR RAIDS skips defense report; on SESSION SUMMARY hits PLAY AGAIN | ~300 ms input lock after mode change |
| 4 | MAJOR | dropduel pointerdown | Dodge taps at race end instantly hit REMATCH (result shown < 1 frame) | 400-600 ms lock on done; buttons on pointerup |
| 5 | MINOR | gauntlet retry | "RETRY (always free)" but every fail costs -6 trophies (GDD: only first fail) | Implement GDD rule |
| 6 | MINOR | all #back link | Overlaps HUD at 360x640, hides hearts / RIVAL chip, 31 px tall, a tap navigates away mid-run | Move out of stage / confirm |
| 7 | MINOR | gauntlet say() toast | Full URL overflows toast when clipboard blocked; covers VAULT and rows; leaks across screens | Short text, move, clear on mode change |
| 8 | MINOR | dropduel banner | "ALREADY KEPT ONE" fills banner edge to edge | Smaller size / fit text |
| 9 | MINOR | gauntlet/dropduel input | Mouse swipe lost when released outside canvas (no capture); dropduel no pointercancel → ghost crate | Pointer capture + pointercancel |
| 10 | MINOR | all | No visibilitychange/blur handling; Echo keys stick after blur; Echo diagonal 1.41x; dropduel setTimeouts survive rematch | Pause on hide, clear keys, normalise, game-time timers |
| 11 | MINOR | dropduel/echo | Footer "Ranked: rival is a real player's recorded race" contradicts "PRACTICE RIVAL · bot" | Honest single label |
| 12 | POLISH | gauntlet | Patch copy hard-codes Kai; first-result counts idle title time and persists after PLAY AGAIN; tap after patch says "pick a trap"; no replay skip; landscape stage 232 px wide | Copy + skip button |
| 13 | COMPAT | all games | ctx.roundRect without fallback → blank dead canvas on Android WebView < Chrome 99 / Safari < 16 (verified by deleting API). index.html light-dark() needs Chrome 123+ | Polyfill; CSS fallback |
| 14 | POLISH | top2.html | 48,900 px tall at 360 px; tall table rows; nav links 20-38 px | Tighter tables, 44 px links |
Passed: all gauntlet paths incl. deterministic replay; dropduel keep/gift/TOO SLOW/finish/REMATCH/keyboard; echo full match; hub links; no horizontal scroll.
Untestable here: real fonts, real Android WebView/iOS, multi-touch & system pointercancel, real tab throttling, device feel/latency, human fairness of Mika's gauntlet, https clipboard.
