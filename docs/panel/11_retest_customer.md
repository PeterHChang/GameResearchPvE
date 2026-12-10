# Round 5 retest: Customer (commit 72c1ec3, Chromium 360x640 DPR 1; screenshots /tmp/claude-0/s/736588147321/scratchpad/customer5/)
No page errors in any run (gauntlet build/remove/killcam-pause; Drop Duel full match; hub).

## Build screen (drag-to-place)
- Discoverable without a tutorial: YES, mostly. The line under the grid says "3 picks left · drag a trap onto the grid" and the subtitle "drag in traps". The tray cards look like draggable cards. Dragging from a tray card shows a gold tile floating above the finger, a teal (legal) box on the target cell, a dotted line to the finger, and the tray card dims. Dropping fires "Placed. Bot can still clear it." and the tray re-deals. It felt natural: the tile floats clear of the thumb, which is the whole point on 29 px rows.
- Floating tile size (52x44) is bigger than the cell (80x29), so the teal/red box peeks out only at the sides. It is fine for rows, but I could not always see which of two neighbouring cells was targeted. Polish: shrink the floating tile or outline the target cell thicker.
- Two-tap removal: clear enough. First tap draws a red dashed box + x on the trap and the toast says "Tap again to remove it"; second tap says "Trap removed (picks are not refunded)". Nobody will think it is broken. Cost: the toast sits on top of the subtitle and header text; readable but ugly.
- Rescue path (tap a tray card, then tap a grid cell): GOOD, not confusing. Tapping a tray card gives a gold highlight only briefly in my screenshot (I could not see a lasting selected state), then tapping a cell places or says "Bot could not clear it, so it is blocked". That blocked toast is the one confusing moment: nothing tells me why or where I can place. Should-fix: show a red flash on the cell and "Bot could not clear it" along with a hint "try another tile".
- Slower or more annoying than tapping? Drag is a bit slower per trap but placement is far more accurate, so net better. One annoyance: the three offers are often identical (I saw 3x Crusher, 3x Spikes), which makes the "draft" feel pointless.

## Killcam pause
Feels right. After I hid the tab and came back, the killcam stayed on a dimmed frame with "PAUSED", a big yellow RESUME and a white SKIP. It did not play on silently. Good.

## Full first-session loop (hub -> Drop Duel -> Gauntlet -> report -> killcam -> chest/quests)
Hub launcher is clean. Drop Duel: DUEL, pre-match (bot label), RACE!, tutorial finger, tracker, countdown ring all work; result now says "You ate 13 hazards to their 1. Tap your road early to dodge." in yellow, which fixes my round-3 complaint. Gauntlet loop (title, training, build, first night, killcam, share sheet, patch, revenge, summary, promise, lobby, +8h report, quests/chest) unchanged from round 3 and still strong.

## Findings
Blockers: none.

Should-fix:
1. [Drop Duel] A new player loses the first duel against the bot (my scripted play lost by 123 m, 13 ate vs 1) and the result reads as "you lost by a lot". First match should be tuned so a human who does the tutorial can win or lose narrowly; a crushing first loss kills the urge to rematch.
2. [Gauntlet] Raiders in the defense report are still all the same lavender egg and the offers in the build tray are often 3 identical traps; both make the "who I got" and the draft feel samey.
3. [Gauntlet] Blocked-placement feedback ("Bot could not clear it, so it is blocked") needs a visible cell flash plus a hint, since it is the only failure state in the tap rescue path.

Polish:
4. Toasts (removal, placed, blocked) cover the build subtitle; move them above the tray.
5. Floating drag tile hides the target cell's centre.
6. Result-screen star/VAULT overlap from round 3 should be re-checked (not re-verified this round).

## Return tomorrow
Yes: promise card + countdown, defense report banner, daily gauntlet, 3 quests, 7-day chest, victims counter.

VERDICT: SIGN-OFF (no blockers; items 1-3 are should-fix and worth doing before beta but do not block the prototype).
