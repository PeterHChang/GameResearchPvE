# Round 3 re-test: Tester
Verdict: PASS WITH FIXES (no blocker; 1 broken feature, 1 pacing deviation from the agreed plan, rest minor).
Scripts and screenshots: /tmp/claude-0/s/736588147321/scratchpad/tester/ (r*.js, r3_*.png). Environment: headless Chromium via Playwright, local http server (python3 -m http.server on :8123). No game files edited.

## 1. Suite
`node tests/run.js` from repo root: 59/59 PASS (83 s). Side effect: it rewrites the tracked file tests/last-run.json on every run (git noise; consider .gitignore).

## 2. Bugs (new)
1. MAJOR. demos/shared/raider.js line ~146 (daily chest sheet, `data-ad` onclick).
   Repro: Quests overlay (either game) -> "Open daily chest" -> tap "Double it · watch a prototype ad (4/4 left today)".
   Actual: pageerror "useAd is not defined"; nothing happens, no ad_watch event, coins stay 50, ad counter stays 4/4. `useAd` is a method of the exported object R but is called as a bare identifier.
   Expected: 3 s prototype ad, coins doubled, ad_watch logged, counter 3/4. Fix: call `R.useAd()` (or declare a local function). The suite only checks the cap constant, so add a click test.
2. MAJOR. demos/dropduel.html stepRace offer-close (`placed>=2` ... `nextDrop=time+GAP`).
   Repro: race with a player who places both crates quickly (scripted, 350 ms polling): 78 drops in a 57 s race (mean cycle 0.73 s); result shows "Hazards you ate 68".
   Expected (agreed R9): drop cycle 4.0 s (3.4 s window + 0.6 s gap) independent of how fast the player acts. Actual: closing the offer early starts the next drop 0.6 s later, and the rival bot's gift is fired at close, so fast play is punished with a hazard flood. A human taking about 1.5 s per drop gets roughly a 2.1 s cycle (inferred, not measured). The 10/20 balance figure was tuned with a scripted player that likely waits out the window, so it does not describe real fast players.
   Fix: `nextDrop = dealTime + WINDOW + GAP` (frenzy: F_WINDOW + F_GAP); rerun the balance script with a fast-placing variant.
3. MINOR. dropduel.html done lock is time-only (500 ms). Continuous dodge-mashing for >0.5 s after the finish still hits REMATCH at (250,390) (log: done > race). Suggest also requiring all pointers released or a fresh pointerdown after the lock.
4. MINOR. dropduel.html ?clip=1 is not chrome-free: pause button, THEIRS/YOURS labels and the NEXT DROP ring are visible in the clip (r3_clip_dropduel_b.png). Gauntlet clip is clean. Also gauntlet ?clip=1 logs a console error "Blocked call to navigator.vibrate because user hasn't tapped" (shown as console.error, not a pageerror). Guard buzz with navigator.userActivation.hasBeenActive.
5. MINOR. dropduel.html first-drop tutorial at 412x915 and 915x412: the "◄ TAP / TAP YOUR ROAD TO DODGE" hint overlaps the "DRAG THE BOMB ONTO THEIR ROAD" pill (r3_d_offer_tut.png).
6. POLISH. Quests sheet says "reset at midnight" but the keys are UTC (say "00:00 UTC"). Lobby preview: VAULT/START labels collide with the thumbnail. Killcam end card text sits on top of traps. Edit-grid cells are 29 px tall (<44). A counted daily wipe-out still pays +20 coins (intended? confirm). Promise card: "Come back for last night's body count" while the countdown is 30 minutes. top2.html is still 39,535 px tall at 360 px (was 48,900). Pause-on-hide differs by mode (run stays paused with RESUME, killcam auto-resumes): acceptable, just inconsistent.

## 3. Exploratory results (no bug)
Gauntlet FTUE title>run>result>build>defense>patch>revenge>summary>promise>lobby OK, victim tally animates up to the true count. Triple-tap at 60 ms on every primary button: no screen skipped; mashing at run end stays on result. Second session: Settings > Fast-forward +8h gives sim=1, TEST CLOCK badge, a 6-raider report with seeded names, collect OK, killcam plays and shows SHARE/BACK, revenge from a row works, Daily is one counted try + free practice, Share sheet opens with copy fallback, Edit works. Hidden mid-run pauses (RESUME card); hidden mid-killcam freezes and resumes. Resize 915x412 / 1280x800 / 412x915 / 360x640 mid-run: canvas refits, swipes still map correctly. Overlays: Esc closes, backdrop click closes, Enter behind an open sheet does not start a raid, Shop/Pass/Quests/Settings fit 360x640 and scroll. localStorage throwing + roundRect deleted: full FTUE to lobby, shop and fake door work, no errors. Drop Duel: title>pre>race>pause/resume/quit>done>rematch (double tap 50 ms ok)>home; friend link #f-sam-r-abc123 shows the labelled GHOST card and tutorial; garbage hashes fall back to title; ref clamped. Echo diagonal speed normalised (54.8 px per axis in 0.5 s vs 77 straight). Index: 44 px links, no overflow. Frame time p95 passes in the suite.

## 4. Round-2 conditions
R1 sim persists after reload and badge shown: MET. "Clear test clock" present: MET.
R2 https/localhost only, host named in consent, ref clamped: MET (http://evil and javascript: rejected; consent shows example.com).
R3 Esc/backdrop close, keyboard ignored behind overlay: MET.
R9 Frenzy 2.4 s window + 0.6 s gap constants: MET in constants, but see bug 2 (cycle not enforced).
R16 link arrival skips title, keeps prompts: MET (gauntlet link card + training hints, friend link tutorial).
UTC helper: MET (Raider.today() equals the UTC date under Kiritimati and Los Angeles).
Pause resumes on focus: MET (suite + manual).
A7/R4 ad cap constant 4: MET, but the ad button itself is broken (bug 1). Chest is opened from the lobby/quests only: MET.

## 5. README dry run (everything except adb)
`python3 -m http.server 8123 --directory demos`: / 200 text/html, manifest.webmanifest 200 application/manifest+json. `node tests/serve.js <port>`: prints localhost and LAN IP line as documented. `node tests/run.js`: works. Not run: `npm install` / `npx playwright install` (not allowed here). Risk (unverified): the manifest has only one SVG icon declared "any maskable"; Chrome's "Install app" may require 192/512 PNGs, while plain Add to Home screen works. README honestly marks the real-device run UNTESTED.

## Verdict
PASS WITH FIXES. Fix bugs 1 and 2 before sign-off; 3-5 are quick; re-test needs the ad click test, a fast-placer balance run, and the clip chrome check.

## Round 4 (sign-off check)
Suite: `node tests/run.js` 64/64 PASS.
1 Chest ad: FIXED. Click on "Double it" opens "Prototype ad", counter 4/4 -> 3/4, no page error (r15.js).
2 Drop cycle: FIXED. Same instant-placing script as before now deals 18 drops in 62.6 s (was 78 in 57 s); hazards eaten 21 (was 68) (r7.js).
3 Lock on release: FIXED in Drop Duel (mash then REMATCH requires a fresh press; double-tap rematch OK; pause/quit OK, r16.js). Gauntlet covered by the suite test; not re-mashed by hand.
4 Clip: FIXED. dropduel ?clip=1 shows only the race (r4_clip_d.png); gauntlet ?clip=1 has no console errors.
5 Tutorial pill: FIXED, no overlap (r4_tut.png).
6 Quests copy / lobby labels / untracked last-run / PNG icons: accepted from the diff and suite; I did not re-install-test the PWA (needs a real device).
Not-fixed items (edit cells 29 px, top2 height, killcam auto-resume): none is a blocker.
VERDICT: SIGN OFF for this prototype round. Beta sign-off remains gated on the real Android device run (UNTESTED).
