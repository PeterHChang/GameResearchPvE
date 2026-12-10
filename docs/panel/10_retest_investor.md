# Round 3 retest: Investor
Method: code read (raider.js, gauntlet.html, dropduel.html, README) + `node tests/run.js` against tests/serve.js on 8124: 59/59 passed.

## 1. Gating items
MET
- A1 profile: raider.js fresh() (uid, first_seen_date, streak, quests, adsToday, per-game d{}), memory fallback in `store`.
- A2 analytics: raider.js log() adds uid, sid, si, day, build, ref, sim, game; ring buffer; sendBeacon only if `session.collect && p.collectOk`; consent sheet only with ?collect= (consentOnce). Tests assert https/localhost-only collect and consent once.
- A4 fake door: openShop banner "Preview only. Nothing is sold or charged"; sku_tap logs sku, price, src, session_index; $49.99 pack inside "Gems" list, $1.99 plain tile; fakeDoor sheet says "no purchase, nothing charged"; no payment fields.
- A6 honest labels (test PASS "no real player claims").
- A7 ad: AD_CAP=4 enforced in useAd(); ad_prompt_shown / ad_watch / ad_skip / ad_reward logged; only place is daily_chest, opened from the lobby QUESTS icon (not auto-popup).
- B1 trophy rule, B3 defense_ready/defense_view/defense_collect (hours, n, victims, bounty), B6 link_open/play/complete/install_intent, B8 ?clip=1, C1, C2, C8 (rematch_offer/rematch_tap ms), C9 friend link with labelled ghost, C10, D1, D3 (bold ?collect= note, README line 112).
- Sim-time guard: fastForward sets sim=1 and a TEST CLOCK badge.
NOT MET: real Android device run. README line 134 labels it UNTESTED. Accepted for this round (round-2 terms); still the hard gate for beta and ad spend.

## 2. Can the schema compute the metrics?
- D1/D7/D30: yes. `uid`, `day` (days since first_seen_date), `si`, `sim`; filter sim=0, D1 = uids with any event on day 1 / uids with a session_start on day 0.
- K proxy: yes. Recipient link_open{ref=inviter uid}, link_play, link_complete, link_install_intent. Inviter side: share_open / share_copy. Caveat (non-blocking): no per-link id, so one inviter's several links are merged; and a creator opening their own link logs link_open too, so filter ref==uid in analysis (Dropduel already skips ghost for own uid; gauntlet does not).
- Rematch rate: rematch_offer / rematch_tap{ms}, and match_start{rematch:true}. Yes.
- Ghost exposure: raid_start.opp_type and match_start.opp_type. Yes. Defense-report raiders are all SIMULATED and carry sim:1 on defense_ready/collect; analysts must not count them as human PvP.
- Ad watch rate: ad_watch / ad_prompt_shown. Yes.
- SKU interest: sku_tap by uid and sku, price, src. Yes (unique-uid rate needs dedupe at analysis).
- Missing fields (all minor, none block): `link_id`/`code` on link_open for dedupe; `first_open` flag on session_start (derivable from si=1); app-version for the collector exists as `build`.
- Beta hazard: sim is sticky for the whole profile after one fast-forward (offsetMs persists), so testers' profiles never re-enter D1/D7. That is conservative and fine.

## 3. Fair Play / store-policy risks
- Shop/pass: no power, retries, slots or rerolls; "No tier skips sold"; Week Pass shown beside the 30-day at per-day prices. OK. Caveat: `$0.17/day` vs `$0.14/day` is correct; keep it.
- "No Ads $2.99": described as removing an optional chest prompt, rewards stay. OK; it is the GDD SKU.
- Chest ad: PvE reward screen only, skip pays base, labelled "prototype ad". OK. Real ad SDK later must not auto-show.
- Streak: 7-day loop, a gap resets to 1, never buyable. This is mild loss aversion but no monetization; acceptable. Ensure copy never says "you will lose".
- Store policy: shop with prices and a fake-door "Prototype: no purchase" in a sideloaded/web beta is fine; do NOT ship the same fake door in a Play/App Store build (advertising unavailable purchases is a policy and consumer-law risk). Gem packs sell hard currency that only buys looks: disclose odds-free, no loot boxes, which holds today.
- Data: beacon is opt-in with host shown; uid random; no PII. OK for a closed beta, but a privacy line and minors gating are needed before a public build.

## Verdict: SIGN OFF WITH FIXES (for this round)
Fixes before beta, none large: (1) real Android run per README checklist; (2) add `link_id` and an own-link filter flag (`self:1`) to link_open; (3) beta host must receive ?collect= with a working endpoint test; (4) remove/disable fake-door shop before any store build.
