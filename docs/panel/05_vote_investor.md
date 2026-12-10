# Panel round 1 vote: Investor

Lens: does it produce D1/D7/K/conversion evidence, or lift retention/monetization within the Fair Play Promise and store policy? Does it waste build time?

## A. Shared foundation
- A1 AGREE. Persistent profile is the precondition for any D1/D7 number. MODIFY (wording): add `first_seen_date` and a `day_index` field; the streak must never be restorable for money (no paid streak freeze), and streak loss must not cost anything but the streak.
- A2 MODIFY. "Local only" cannot yield beta data from 500 players: nobody will paste logs. Exact wording: "Ring buffer plus an optional `navigator.sendBeacon` POST to a configurable `?collect=<url>` endpoint (off by default, consent line on first launch, anonymous uid only); Copy log stays as the fallback. Every event carries `sim` (1 if the +8 h tester fast-forward was used in that session) and `opp_type` (bot/ghost/human) so ghost exposure (<25%) is checkable. Pass-through of `ref` from URL on first open is stored permanently as `referrer_uid`."
- A3 AGREE, with a time box. Sound/juice is where the clip and the first-impression value live, and the bug fixes ride along. Cap it: synthesised SFX only, no asset pipeline.
- A4 AGREE. Fake-door shop, pass preview, quests, settings. MODIFY: log `sku_tap` with price, source screen and `session_index`; modal must say nothing is charged before any button is pressed; no email/payment fields. Put the $49.99 pack deep in the shop only (not on home) so whale intent is measured without the customer's complaint; $1.99 starter is a plain shop tile, no pop-up.
- A5 AGREE. Cheap, fixes tester bug 6.
- A6 AGREE. Honest labels are Fair Play and also keep the ghost-exposure data clean.
- A7 AGREE. Placeholder only, max 4/day, PvE/reward screens only. Log `ad_prompt_shown` and `ad_watch` separately (watch rate is the evidence).

## B. Gauntlet
- B1 AGREE. Softlock and trophy rule are credibility bugs; B1 also makes the "retry always free" claim true.
- B2 AGREE. Lobby is where D1 gets decided. Keep the $ items as small tiles.
- B3 AGREE, top priority. Must be tied to real elapsed time, with the simulated raiders proportional to hours away and capped. Named, distinct raiders plus a victim tally by trap (the customer's best moment). Mark them SIMULATED.
- B4 AGREE. Naming the gauntlet is the ownership hook; the rest is cheap.
- B5 AGREE (shares work with A3, do not duplicate).
- B6 AGREE, must-have. Add `link_open`, `link_play`, `link_complete`, and `link_install_intent` (a "Save my progress / get the app" tap) as the K proxy.
- B7 AGREE. Daily return reason and share channel. Date-seeded, so no server.
- B8 AGREE. Needed for the creative test.
- B9 MODIFY. Keep peak-trophy keyed Road, but skip the cosmetic runner-skin milestones beyond 2-3 examples; build time is better spent on B3/B6.

## C. Drop Duel
- C1 AGREE.
- C2 AGREE. First 5 s understanding decides both CPI and D1.
- C3 AGREE. Cheap, high clarity.
- C4 AGREE. Matches GDD v1.2.
- C5 AGREE, shared with A3.
- C6 MODIFY: DEFER. 3 lanes plus aim is a real engine change with no retention or conversion evidence attached; the clip reads fine with the current road. Do it only if A/B/C2/C8/C10 are done.
- C7 DISAGREE (defer). Two more items add testing surface and zero evidence for D1/D7/K; Deck/Chute Deck is already in "not doing". Keep 6 items.
- C8 AGREE, must-have. Rematch rate is the signature KPI (>=55%); persist H2H and log `rematch_offer`/`rematch_tap` with ms to tap.
- C9 AGREE but split: friend link with ref is must-have (K); Daily Sabotage is nice-to-have, cut first if time runs out.
- C10 AGREE. Needed for the <$1.00 CPI test.
- C11 MODIFY. Ladder strip and quests yes; shop/pass reuse A4 (do not build a second shop). Week Pass beside 30-day pass at honest per-day price, no "you'd have saved" copy.

## D. Hub, docs, tests
- D1 AGREE. Launcher with one profile; Echo as a small lab link.
- D2 MODIFY: PWA manifest only plus CSS fallback; service worker only if it takes under ~1 h. A beta over https can use "Add to Home screen" without offline caching, and a stale service worker will poison build updates in a beta.
- D3 AGREE. Needed for the closed beta onboarding; add how to deploy to a static host over https with the `?collect=` endpoint.
- D4 AGREE. Keep it to smoke plus bug regressions; not an end-to-end sim of every path.

## Round-1 asks the plan dropped
1. Collection of data from real beta players (beacon): not in the plan, NOT accepted (added to A2).
2. `sim`/ghost exposure fields: absent; added to A2.
3. Install-intent / "save my progress" tap on link landing: dropped; I want a tap counter in B6/C9 (cheap).
4. Mocked push opt-in after the first victim: dropped. Accept the drop; add only a "Notify me tomorrow" tap counter on the defense report if trivial.
5. Rewarded ad ordering and cap: kept.
6. Clans, Trophy Road full depth, pass economy: dropped, accepted.

## Responses to customer / tester
- Customer wants a "$1.99 starter" and an "RV double coins after a raid": I accept the starter as a fake-door tile only. Double-coins after a raid is in the raid/PvP window, so NO; it is allowed only on the daily chest (A7).
- Customer's "mocked push preview": skip.
- Customer's win-streak and history for Drop Duel: only if it falls out of C8's persisted H2H.
- Tester asks for a +8 h fast-forward: fine, but those sessions are tagged `sim=1` and excluded from D1/D7.
- Tester's "no real WebView/iOS": must be verified on one real Android device before the beta; I will not sign without that.

## Minimum set to sign off
A1, A2 (with beacon and `sim`/`opp_type`), A4 (fake-door shop plus Fair Play text), A6, A7, B1, B2, B3, B6, B8, C1, C2, C8, C9 (friend link part), C10, D1, D3, plus one real-device run. Everything else is value but not a gate.

## Build-time waste to cut first
C7, C6, Daily Sabotage in C9, B9 skins, D2 service worker.
