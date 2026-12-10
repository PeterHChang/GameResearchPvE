# Round 5 re-test: Tester (commit 72c1ec3)
Suite: `node tests/run.js` 66/66 PASS. Scripts and screenshots: /tmp/claude-0/s/736588147321/scratchpad/tester/ (r20-r27.js, r5_*.png). No game or test code edited.

## Findings
1. SHOULD-FIX. gauntlet.html pointerdown/pointerup (bdrag vs `down`), touch only. A second finger leaves the drag stuck.
   Repro (CDP touch, 412x915, build screen): finger A presses a tray trap and drags onto the grid; finger B touches anywhere; lift B, then lift A (or lift A first, then B).
   Actual: `__g.bdrag` stays non-null after all fingers are up, a gold ghost trap hangs on the grid until the screen changes (r5_stuck.png), and later taps do not clear it. Cause: B's pointerdown overwrites `down`, so A's pointerup exits early on `down.id !== pointerId` before bdrag is cleared.
   Expected: drag ends when its own pointer lifts; extra pointers ignored while bdrag is active.
   Fix: clear bdrag on any pointerup/pointercancel whose pointerId equals bdrag.id (before the `down` check) and ignore pointerdown from other ids while bdrag exists.
2. SHOULD-FIX (low). Lingering selection and the tap fallback (your question).
   a) After a REJECTED drop (taken / bot / cap) `sel` stays set to that trap, so the next stray tap on any empty grid cell places it (repro r26.js: drop on an occupied cell, then tap an empty cell: build_place happened). Clear `sel` after a failed drag drop.
   b) Tap-to-place fallback judgment: ACCEPTABLE as a second path (desktop, accessibility, no-regret for people who do not discover drag), not a bug in itself, because every placement is bot-validated and the target cell is only 29 px tall but the player has chosen it deliberately. The remaining risk is the cost of a mis-tap: removal never refunds, so a mis-placed trap burns a pick permanently (verified: place then two-tap remove leaves picks at 1 of 3). Recommend one of: refund the pick when removing a trap placed in this same build session (track a per-session placed set; keeps the anti-gaming rule for original traps), or make the tap path show the same ghost + green/red highlight and require a second tap on the same cell to commit. Not a blocker.
3. POLISH. `paused` stays true after SKIP from the killcam/replay overlay while in defense/result (harmless: startRaid resets it, verified a retry runs normally).

## Verified OK
Drag: off-grid drop, drop on the tray, drop on an occupied cell, picks=0 drag, patch drag outside the glowing row, flick under 12 px (selects only), pointercancel/touchCancel mid-drag (state cleared, no pick spent), tap-select then grid tap, touch drags placing 3 traps. Reachability: with DRAG_OFF 44 the TOP row (finger at y~170) and the BOTTOM row (finger y~490, tray starts at 500) both accept drags at 360x640. Analytics: build_open, build_reject {off_grid, taken}, build_hint (tap with no selection), build_remove {k, r}, build_place all logged with reasons.
Killcam/replay pause: hide/return early, late and after the end card; tick frozen while hidden; PAUSED overlay shows RESUME + SKIP; RESUME resumes with no click-through (only the SKIP button remains, no stray action); SKIP returns to defense/result; works in both dreplay and replay; a retry after SKIP runs. After the end card, hide/return leaves the SHARE / BACK buttons working.
top2.html: 360 px = 6,457 px tall (1280 px = 4,548), no horizontal scroll, 36 collapsed details, summaries focus and toggle with Enter and Space, nav links 44-48 px, deep links to every id open the enclosing section, hashchange opens and scrolls, Expand all opens 36/36, beforeprint expands all and a PDF renders.
Economy sanity: ad cap 4/day enforced (useAd true x4 then false); free gems capped at 800/month. Browser console clean in every run.

## Verdict
SIGN-OFF. No blockers. Should-fix before beta: finding 1 (stuck drag with a second finger) and finding 2 (clear sel after a rejected drop; mis-tap cost on the tap fallback). Beta sign-off remains gated on the real Android device run (UNTESTED).
