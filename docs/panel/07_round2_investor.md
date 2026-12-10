# Round 2: Investor confirmation of plan v2

R1 CONFIRM. Full schema stored, thin UI; streak never buyable.
R2 CONFIRM. Beacon only with ?collect=, consent sheet only then. Condition (non-blocking): the beta URL handed to the 500 players must include ?collect=, otherwise there is no data; README (D3) must say so in bold. Also `sim`, `opp_type`, `session_index`, `day_index` stay mandatory.
R3 CONFIRM.
R4 CONFIRM. One placement (daily chest, once a day) is within Fair Play (PvE/reward only, skip pays base, never on result/defense/revenge). The 4/day cap must be a tested constant in code, not a comment. The chest must open from the lobby, not as an auto-popup after a raid result.
R5 CONFIRM. Keeping the title on first launch and straight into raid is right for D0.
R6 CONFIRM.
R7 CONFIRM. Three cosmetics is what I asked for.
R8 CONFIRM. The fake-door "Remind me" with `notify_intent` is the push-opt-in evidence I wanted; no mock notification is fine.
R9 CONFIRM.
R10 CONFIRM (defer).
R11 CONFIRM (defer).
R12 CONFIRM. Friend link is a K gate and ships; Daily Sabotage conditional with no stub is exactly right.
R13 CONFIRM. One shop, no pass banner on result screens (Fair Play: nothing sold around PvP outcomes).
R14 CONFIRM. No service worker.
R15 CONFIRM. Bug fixes only.
R16 CONFIRM.

## Real-device paragraph
ACCEPTABLE for sign-off of THIS round (prototype changes), on these terms:
- The delivery must label the Android run UNTESTED, not "passed".
- Mitigation inside this environment: run the Playwright suite with a mobile context (Pixel viewport, touch emulation, DPR 2.6) and one run with `CanvasRenderingContext2D.prototype.roundRect` deleted to prove the polyfill.
- The real-device run stays a hard gate for BETA sign-off (and before any ad spend on the creative test), and the README has the exact steps and what to record (first-open time, frame rate feel, audio unlock, link open from a messenger).
