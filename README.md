# The 9 AM Survival Challenge

A browser-based 3D survival and decision game built with **Three.js**, **WebGL**, **HTML5**, **CSS3**, and **JavaScript**, featuring original Roblox-inspired blocky 3D student characters.

> **Mission:** Wake up at **8:00 AM**, manage your **time, energy, money (₹), and stress**, dodge morning traffic, handle unexpected events, and reach **Room 204 at Apex Engineering College** before attendance closes at **9:00 AM**!

---

## Live Links

- **GitHub Repository:** https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge
- **Live Playable Game URL:** *Not yet deployed.* See [How to Deploy](#deployment-github-pages--vercel) below to publish via GitHub Pages or Vercel in under 2 minutes.

---

## Problem Statement

College students regularly face the stressful morning rush to beat strict 9:00 AM attendance cutoffs. **The 9 AM Survival Challenge** gamifies that real-world juggling act — showing how small morning choices (snoozing, coffee, packing an ID card, budget vs. speed, route risk) compound into success or failure.

---

## Game Objectives

Reach **Room 204** while meeting all three win conditions:
1. Arrive **on or before 09:00 AM** (`PRESENT ✓`).
2. Keep **Energy above 0%** (avoid exhaustion).
3. Keep **Stress below 100%** (avoid burnout).

---

## Features

- **Original Blocky 3D Characters & World:** Expressive student protagonist (with dynamic `happy`, `sleepy`, and `panic` procedural faces), professor, and NPC classmates rendered in Three.js/WebGL.
- **8-Stage Complete Gameplay Loop:**
  1. Live orbiting **Title Screen**
  2. Cozy **Bedroom & Ringing Alarm Clock** (`08:00 AM`)
  3. **Morning Preparation** (4 interactive toggles affecting stats & security check)
  4. **Transportation Showcase** (`Walk / Sprint`, `Campus Bicycle`, `City Bus #42`, `Auto-Rickshaw`)
  5. **Route Selection** (`Main Avenue`, `Old Market Shortcut`, `Parkside Boulevard` with SVG mini-maps)
  6. **3D City Commute** (moving traffic, barricades, puddles, market carts, floating pickups)
  7. **Unexpected Road Events** (6 interactive decision cards)
  8. **College Entrance Gate → Room 204 Classroom → Victory/Defeat & Final Score Breakdown**
- **Four-Resource HUD:** Live digital clock (turns amber/red when urgent), energy bar, ₹ budget counter, stress meter, speed readout, and route progress bar.
- **Procedural Web Audio SFX:** Synthesized alarm clock, chimes, jump, bump, event alert, victory fanfare, and defeat buzzer — zero copyrighted external audio files.
- **Accessible Native Modals:** Built with native HTML5 `<dialog>` elements (`How to Play`, `Pause`), keyboard focus rings, and on-screen touch steering controls.
- **Zero-Build Self-Contained Bundle:** Three.js `r170` is vendored locally in `vendor/three/` — no bundler, no API keys, no CDN dependency required.

---

## Gameplay Instructions & Controls

| Action | Keyboard | On-Screen / Touch |
| :--- | :--- | :--- |
| Stop Alarm (Bedroom) | `Space` or `E` | Click **Stop Alarm & Get Up** |
| Switch Lanes Left / Right | `A` / `D` or `←` / `→` | `◀` / `▶` buttons |
| Boost / Sprint | `W` or `↑` | `W↑` button |
| Brake / Slow Down | `S` or `↓` | `S↓` button |
| Jump Over Puddles / Barricades | `Space` | `JUMP` button |
| Pause / Resume | `P` or `Esc` | `⏸` HUD button |
| Mute / Unmute Audio | — | `🔊` / `🔇` button |

---

## Technologies Used

- **HTML5** (semantic markup, `<canvas>`, native `<dialog>`, inline SVG route maps & favicon)
- **CSS3** (responsive layout, glassmorphism, Flexbox/Grid, animations, `prefers-reduced-motion`)
- **JavaScript (ES2022 Modules)** (state machine, physics, AABB collisions, UI controller)
- **Three.js `0.170.0`** (self-hosted ES module in `vendor/three/`)
- **WebGL** (real-time 3D rendering, soft shadows, tone mapping)
- **HTML5 Canvas 2D API** (procedural character face, road, building, clock, banner & whiteboard textures)
- **Web Audio API** (procedural sound effects)
- **localStorage** (audio mute persistence)
- **GitHub & Google Antigravity** (version control, development workflow)

*(Note: No Blender, GLTF/GLB assets, backend server, or external AI/LLM APIs are used.)*

---

## AI Implementation Details (Rule-Based System)

**No external AI model, LLM, or AI API is integrated into this game.**

Unexpected events are orchestrated by a transparent **Rule-Based + Weighted Random Scheduler** (`js/events.js`):
- Fixed progress checkpoints per route (`Main Avenue`: 2, `Old Market Shortcut`: 3, `Parkside Boulevard`: 1).
- Deterministic context multipliers:
  - `Campus Security ID Check`: higher probability after 60% progress, and **automatically passes with 0 delay** if you packed your College ID during Morning Prep.
  - `Corner Chai & Samosa Stall`: higher probability when Energy < 55%.
  - `Classmate Waves From Scooter!`: higher probability when < 24 minutes remain.
- Route-specific probability biases with no duplicate events in a single run.

---

## Puzzle & Event Validation

- **Guaranteed Navigable Path:** Obstacle spawning never blocks all three lanes at once.
- **Jump Clearance Validation:** Puddles and barricades support vertical jumping (`playerY >= min(0.75, height)`).
- **Verified QA Results (Headless Chrome via Playwright Core):**
  - `0` console errors, `0` uncaught page errors, `0` failed network/asset requests.
  - Verified all stages, 4 transport switches, 3 routes, pause/resume, `Esc` dialog dismissal, mute toggle, and full restart reset.
  - Verified both fail (`BURNOUT`) and win (`ON_TIME`, `08:38 AM`, `1805 pts`, Grade `S`) outcomes.

---

## Installation & How to Run Locally

Because the game uses ES Modules (`<script type="module">`), serve it over a local HTTP server (opening `index.html` via `file://` may be blocked by browser CORS policies):

```bash
git clone https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge.git
cd The-9AM-survival-challenge
```

Start any static HTTP server:

```bash
# Option 1: Python 3
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open **http://localhost:8000** in a modern browser (Chrome, Edge, Firefox, or Safari).

---

## Deployment (GitHub Pages / Vercel)

### GitHub Pages
1. Open **Settings → Pages** in the GitHub repository.
2. Under **Source**, choose **Deploy from a branch** → Branch `main` → Folder `/ (root)` → **Save**.
3. Your live site will appear at `https://radhakrishnan30071975-dotcom.github.io/The-9AM-survival-challenge/`.

### Vercel
1. Go to **https://vercel.com/new** and import this repository.
2. Select Framework Preset **Other** (no build command needed) → **Deploy**.

---

## Screenshots

All 15 screenshots in `devpost-submission/screenshots/` were captured directly from the running game in headless Chrome (`1280×720`):

| Title Screen | Bedroom & Alarm | Morning Prep |
| :---: | :---: | :---: |
| ![Title Screen](devpost-submission/screenshots/01-title-screen.png) | ![Bedroom](devpost-submission/screenshots/03-bedroom-alarm-clock.png) | ![Morning Prep](devpost-submission/screenshots/04-morning-preparation.png) |

| Transport Selection | Route Selection | City Commute |
| :---: | :---: | :---: |
| ![Transport](devpost-submission/screenshots/05-transportation-selection.png) | ![Routes](devpost-submission/screenshots/06-route-selection.png) | ![City](devpost-submission/screenshots/07-city-environment.png) |

| Unexpected Event | College Gate | Classroom Arrival |
| :---: | :---: | :---: |
| ![Event](devpost-submission/screenshots/09-unexpected-events.png) | ![Gate](devpost-submission/screenshots/11-college-entrance.png) | ![Classroom](devpost-submission/screenshots/12-classroom-environment.png) |

| Victory Screen | Final Score Breakdown |
| :---: | :---: |
| ![Victory](devpost-submission/screenshots/14-victory-screen.png) | ![Score](devpost-submission/screenshots/15-final-score-screen.png) |

---

## Known Limitations

- Single protagonist appearance (no character skin/hair selector yet).
- Dynamic city obstacles are basic blocky primitives without skeletal NPC animations on pedestrians.
- Live deployment URL and public demo video link must be added after GitHub Pages/Vercel activation and video upload.
- High scores are shown per run and not yet persisted in a leaderboard.

---

## Future Improvements

- Character customization (hoodies, hairstyles, backpack colors).
- 3D rain particles and dynamic golden-hour lighting shift as 9:00 AM approaches.
- Persistent `localStorage` leaderboard ranked by route and vehicle.
- Swipe gestures for mobile play and additional event scenarios.
