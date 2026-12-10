# AGREED PLAN (unanimous: Tester, Customer, Investor, Opus) — round 2
Source: 06_change_plan_v2.md, confirmed R1–R16 with no objections (07_round2_*.md). Conditions attached in round 2 are binding and listed here.

Ships: A1 A2 A3 A4 A5 A6 A7 · B1–B10 · C1–C5 C8 C9(friend link; Daily Sabotage only if all else green) C10 C11(folded into A4) · D1 D2(manifest + CSS fallback, no SW) D3 D4 · E1.
Deferred: C6 (3 lanes + aim), C7 (extra items), service worker.

## Round-2 conditions
- Tester R1: once the +8 h test clock is used, every later session stays sim=1 while the clock offset is non-zero; a visible "TEST CLOCK" indicator shows.
- Tester R2: `?collect=` accepted only for https (or localhost); consent sheet names the host; `ref` clamped to [a-z0-9]{1,16}.
- Tester R3: overlays close on Esc and on backdrop click (not pointerdown); games ignore keyboard/canvas input while an overlay is open.
- Tester R9 wording: Frenzy = 2.4 s choice window + 0.6 s gap after 40 s.
- Tester R16: link arrivals skip the title but still get the swipe/tap/drag prompts.
- Tester: UTC date helper for daily/streak keys; pause resumes on focus/pageshow.
- Customer R8: "Remind me" fake door says "Preview, no notification will be sent".
- Investor R2: README states in bold that a beta URL needs `?collect=`; events carry sim, opp_type, session_index, day_index.
- Investor R4: ad cap is a tested constant (4/day); daily chest opens from the lobby only, never auto-popped after a result.
- Investor: Android real-device run marked UNTESTED; mitigation = Playwright mobile touch context at DPR 2.6 + a run with roundRect deleted; README lists device steps and what to record (first-open time, frame feel, audio unlock, link open from a messenger). Device run is the hard gate for beta and ad spend.

## Draft-module defects found by Tester (fix before wiring)
BLOCKER raider.js TDZ on load; MAJOR blur pause never clears on focus; MAJOR local-time dates vs UTC; MAJOR nested sheets fire onClose; MINOR audio unlock on pointerup/touchend, log write debounce, storage fallback staleness, test-clock indicator, reset rewrites log, pass math vs xpNext.
