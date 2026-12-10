# Round 2: Tester confirmation of 06_change_plan_v2.md

## Resolutions
R1 CONFIRM. Add: when p.offsetMs != 0 the session must stay sim=1 in every later session (draft only sets sim for the session where +8 h was pressed, so later events look real).
R2 CONFIRM. Conditions: collect URL must be https (or localhost) and its host shown on the consent sheet; clamp ?ref= to [a-z0-9]{1,16}.
R3 CONFIRM. Draft gaps: no Esc handler yet; backdrop closes on pointerdown so the release lands on the canvas button underneath (close on pointerup/click instead); keydown (Enter/Space/arrows) still reaches the games while a sheet is open, so games must check Raider.open.
R4 CONFIRM. Test: no ad control on result/defense/revenge screens; cap persists across reload.
R5 CONFIRM. Test: every lobby icon opens and closes; no dead tile.
R6 CONFIRM. Test: clock +30 d gives 6 raiders max, -1 h gives 1; same uid+time gives same victims.
R7 CONFIRM. Test: peak never relocks; unlock thresholds 20/60/60/160/320.
R8 CONFIRM. Test: no notification preview; Remind me logs notify_intent only.
R9 CONFIRM with wording change: "Frenzy (3.0 s cycle)" conflicts with a 3.4 s choice window. Write "Frenzy: 2.4 s choice window + 0.6 s gap after 40 s". Test: scripted policy (keep non-hazard, fling hazard) median match 50-60 s over 10 seeds; constants in one block.
R10 CONFIRM (2 lanes). R11 CONFIRM (6 items).
R12 CONFIRM. Test: garbage hash -> title; same hash -> same drop sequence; GHOST label on pre-match card and in-race chip.
R13 CONFIRM. Test: one shop implementation, no pass banner on result.
R14 CONFIRM. Test: file:// loads with zero console errors; manifest parses; no serviceWorker registration.
R15 CONFIRM. Test: Echo with roundRect deleted, mash on final, blur with key held, diagonal speed equals axis speed.
R16 CONFIRM, condition: a first-time visitor arriving by challenge/friend link skips the title but gets the in-run control prompts (swipe/tap, drag) that the title otherwise teaches.

## Ship list absorption
All my MODIFY wording is absorbed, with two additions needed: (a) B7 says UTC date key, but shared/raider.js today() uses local time (see below) and quests reset at local midnight; one UTC helper must serve Daily Gauntlet/Sabotage and quests; (b) A3 pause must also RESUME on focus (see juice.js).

## Draft module review (classic scripts: both are IIFEs, no modules, file:// compatible)
BLOCKER raider.js load: `let p=load()` calls fresh() -> today() -> R_offset() which reads `p` while it is in its temporal dead zone. Verified: every load throws "Cannot access 'p' before initialization" and window.Raider is undefined (also with localStorage throwing, and on second load since nothing was saved). Fix: declare `let p=null` first and make R_offset use `p&&p.offsetMs`, or compute the date in fresh() without R_offset.
MAJOR juice.js: blur and pagehide pause, but only visibilitychange can unpause. Verified: blur then focus leaves Juice.paused=true (a click into the address bar or devtools freezes the game). Add focus -> setPaused(document.hidden) and pageshow.
MAJOR raider.js: today()/dayNum use local time; plan says UTC (B7). Friends in different zones get different daily layouts and share cards. Add utcDay().
MAJOR raider.js sheet(): close() fires R.onClose and Juice.lock on every nested sheet() call (shop -> fake door -> shop), so a game resuming in onClose resumes under an open sheet. Only fire onClose when the last sheet closes.
MINOR juice.js: AudioContext is created in pointerdown/keydown/touchstart, but touch activation in Chrome comes from pointerup/touchend, so the very first tap may leave it suspended (later taps recover through resume()). Add pointerup/touchend to the unlock list. Audio errors are already swallowed (good).
MINOR raider.js log(): serialises up to 800 events into localStorage on every call; per-event JSON.stringify of ~100-200 KB can cause frame hitches if called in gameplay. Debounce writes (on pagehide/pause or every few seconds).
MINOR raider.js store: get() prefers localStorage over mem after a setItem failure (quota), so a stale value can shadow the newer in-memory one; also log buffer is only read once. Low impact, but make mem authoritative once a set fails.
MINOR raider.js: fastForward persists offsetMs forever, so streak/dates stay shifted after a reload with no visible indicator; show "TEST CLOCK +Nh" in Settings and make Reset clear it. Quest "Claim" and Shop pass tiers use level math that disagrees with xpNext(); cosmetic.
MINOR: Reset profile calls location.reload but pagehide/visibilitychange handlers may re-write the log after deletion.
OK: localStorage failures are try/caught with memory fallback; Juice reads settings defensively; haptics feature-detected; roundRect polyfill present (negative width not handled, irrelevant here); esc() applied to user-facing strings; Fair Play and fake-door text match the plan.

Add these as test cases in tests/: load-with-throwing-storage, first-load-no-errors, blur/focus resume, UTC date key under TZ=Pacific/Kiritimati and TZ=America/Los_Angeles, nested-sheet onClose count, Esc closes, backdrop tap-through.
