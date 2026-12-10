# GameResearchPvE: Gauntlet & Drop Duel

Research, a reviewed pitch, two game design documents and playable HTML5 prototypes for phones.

| Game | What it is | File |
|---|---|---|
| **Gauntlet** (lead) | Build a 3-lane trap run, raid other gauntlets, come back to a defense report of who died on your traps | `demos/gauntlet.html` |
| **Drop Duel** (front door) | Split-screen sabotage race: keep one crate, fling one at your rival | `demos/dropduel.html` |
| Echo Arena (lab, cut) | Time-loop duel; kept only as a lab page with bug fixes | `demos/echo.html` |

Everything is plain HTML + JavaScript. There is no build step and nothing to compile.

---

## 1. Run it on your computer

### Option A: double-click (quickest, but some features are limited)
1. Download or clone this repository.
2. Open the `demos` folder.
3. Double-click `index.html`. It opens in your browser.

The games play fine this way. Some browsers block saving your profile from `file://` pages; the game then keeps it in memory for that tab. Install to home screen needs Option B.

### Option B: local web server (recommended)
You need **one** of these installed: Python 3 (most Macs and Linux have it) **or** Node.js 18+.

1. Open a terminal (macOS: Terminal; Windows: PowerShell; Linux: any terminal).
2. Go to the repository folder:
   ```
   cd path/to/GameResearchPvE
   ```
3. Start a server. Pick one:
   ```
   python3 -m http.server 8000 --directory demos
   ```
   or (Windows often names it `python` or `py`):
   ```
   py -m http.server 8000 --directory demos
   ```
   or with Node.js (prints the addresses for your phone too):
   ```
   node tests/serve.js 8000
   ```
4. Open **http://localhost:8000/** in Chrome, Edge, Firefox or Safari.
5. Pick a game on the launcher. Press `Ctrl+C` in the terminal to stop the server.

**Controls on a computer**
- Gauntlet: arrow keys ← → to switch lanes, ↑ or Space to jump, Enter for the highlighted button, Esc to pause. A mouse drag works like a swipe.
- Drop Duel: drag a crate with the mouse (left road = fling at rival, right road = keep). Keyboard: press 1, 2 or 3 to pick a crate, then ← to fling it or → to keep it. Space or click on your road to dodge.
- Tip: in Chrome press `F12`, then the phone icon (device toolbar), to see the game at phone size.

---

## 2. Run it on your Android phone

The phone loads the game from the server on your computer. Start the server first (section 1, Option B).

### Option A: same Wi-Fi (no cable)
1. Connect the computer and the phone to the **same Wi-Fi network**.
2. Find the computer's local IP address:
   - `node tests/serve.js 8000` prints it on the "Phone (same Wi-Fi)" line, **or**
   - Windows: run `ipconfig` and read "IPv4 Address" (e.g. `192.168.1.23`)
   - macOS: System Settings → Wi-Fi → Details → IP address, or run `ipconfig getifaddr en0`
   - Linux: `hostname -I`
3. If you used Python, restart it bound to all interfaces:
   ```
   python3 -m http.server 8000 --bind 0.0.0.0 --directory demos
   ```
4. On the phone open Chrome and type `http://<that-IP>:8000/`, for example `http://192.168.1.23:8000/`.
5. If the page doesn't load, allow the connection in the computer's firewall. Windows asks the first time; choose "Private networks". On macOS, allow incoming connections for Python/Node. Also try turning off any VPN.

Limits of this option: browsers treat `http://192.168.x.x` as insecure, so "Install app" may be missing, and copy-to-clipboard may fall back to a text box you copy by hand. Everything else works.

### Option B: USB cable with `adb reverse` (best: phone sees it as localhost)
1. Install Android platform-tools (contains `adb`): https://developer.android.com/tools/releases/platform-tools. Unzip it and add the folder to your PATH, or run `adb` from inside it.
2. On the phone enable Developer options: Settings → About phone → tap **Build number** 7 times.
3. Settings → System → Developer options → turn on **USB debugging**.
4. Plug the phone in with USB and accept the "Allow USB debugging?" prompt on the phone.
5. Check it is connected:
   ```
   adb devices
   ```
   You should see one device marked `device` (not `unauthorized`).
6. Forward the phone's port 8000 to the computer's port 8000:
   ```
   adb reverse tcp:8000 tcp:8000
   ```
7. On the phone open Chrome and go to **http://localhost:8000/**.
8. To debug on the phone, open `chrome://inspect` on the computer's Chrome. It shows the phone's console.

### Put it on the home screen (full screen, like an app)
1. Open the launcher (`/` or `index.html`) in Chrome on the phone (Option B is best).
2. Tap Chrome's **⋮** menu → **Add to Home screen** (or **Install app**).
3. Start it from the new home-screen icon. It opens full screen in portrait.

This round has no offline mode: the server must be running. The panel agreed to skip a service worker so beta testers never get a stale cached build.

### Sound and vibration
Sound starts after your first tap (browsers require that). Vibration works on Android Chrome only. Both can be switched off in **Settings** (gear icon in either game's lobby).

---

## 3. Useful URLs and test tools
| URL | What it does |
|---|---|
| `gauntlet.html?clip=1` | Ad-creative capture mode: no UI, a scripted run, then an end card |
| `dropduel.html?clip=1` | Same for Drop Duel: a scripted bomb fling and BOOM |
| `gauntlet.html#c-<code>-r-<id>` | Challenge link (created by SHARE / SEND CHALLENGE LINK in the game) |
| `dropduel.html#f-<name>-r-<id>` | Friend-duel link (labelled ghost rival) |
| `...?collect=https://your-endpoint` | Playtest data: asks the player once, then sends anonymous events by `sendBeacon` |

**Playtest/beta builds: a beta URL must include `?collect=https://<your-collector>`, or no data leaves the phone.** Without it, events stay in a local log that testers copy via Settings → "Copy event log". Only `https://` (or localhost) collectors are accepted.

In-game **Settings → Test tools → Fast-forward +8 hours** jumps the clock to trigger a defense report. A red "TEST CLOCK" badge shows while it's active. Every session after that is tagged `sim=1`, so these sessions must be excluded from D1/D7 numbers. "Clear test clock" turns it off. "Reset profile" wipes everything.

---

## 4. Run the automated tests
```
npm install                      # installs Playwright (once)
npx playwright install chromium  # downloads the test browser (once)
npm test                         # runs tests/run.js
```
`npm test` starts its own server, runs 59 checks and writes `tests/last-run.json`. The checks include:
- 6 pages × 4 viewports, including a touch phone at DPR 2.6
- a regression test for every bug in `docs/panel/03_tester_review.md`
- link fuzzing, overlay tap-through, the ad cap, analytics fields and frame time

Run a subset with `node tests/run.js Drop`.

---

## 5. Real-device checklist (not yet done: required before beta)
This build has been tested only in headless Chromium, including a mobile touch emulation at DPR 2.6 and a run with `roundRect` removed. **A real Android device run is still UNTESTED.** It is the gate for the beta and for any ad spend. On one mid-range Android phone (Chrome, Option B above), record:
1. Time from tapping the home-screen icon to the first raid result (target ≤ 60 s).
2. Frame feel during a Gauntlet run and a Drop Duel Frenzy (any stutter?). `chrome://inspect` → Performance.
3. Audio unlock: is sound heard after the first tap? Does vibration fire on a hit?
4. Open a challenge link sent through a messenger app (WhatsApp/Telegram/Discord). Does it land on the "You've been challenged" card?
5. Rotate the phone, lock and unlock the screen mid-run: the game should pause, and nothing should get stuck.

---

## 6. Repository map
- `demos/index.html`: game launcher (shared profile)
- `demos/gauntlet.html`, `demos/dropduel.html`, `demos/echo.html`: games
- `demos/shared/juice.js`: sound (WebAudio synth), vibration, shake, particles, input lock, pause-on-hide, `roundRect` polyfill
- `demos/shared/raider.js`: shared Raider ID profile, streak, quests, daily chest, analytics, Shop / Pass / Settings overlays
- `demos/pitch.html`: the pitch with its numbers; `demos/top2.html`: both GDDs as a web page (`python3 tools/build_top2.py`)
- `demos/manifest.webmanifest`, `demos/icon.svg`: Add-to-Home-screen
- `tests/`: `serve.js` (zero-dependency server) and `run.js` (test suite)
- `docs/01`–`16`: research, pitch, reviews, GDDs (`11`, `12`), direction (`13`)
- `docs/panel/`: this round's panel (Tester, Customer, Investor + Opus):
  - `01`–`03`: reviews
  - `04`–`06`: plans and votes
  - `07`: confirmations
  - `08_agreed_plan.md`: the unanimous plan
  - `09`: implementation and verification report

## 7. Fair Play Promise (built into the code)
Money only buys looks. Nothing sells power, retries, slots, rerolls, tier skips or streak saves. Every gauntlet must be cleared by a bot before anyone can raid it. Bots, sample layouts, simulated raiders and ghosts are always labelled. The shop and pass are previews: nothing is sold or charged.
