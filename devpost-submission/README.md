# The 9 AM Survival Challenge

A browser-based 3D survival and decision game built with **Three.js**, **WebGL**, **HTML5**, **CSS3**, and **JavaScript**, featuring original Roblox-inspired blocky 3D student characters.

> **Mission:** Wake up at **8:00 AM**, manage your **time, energy, money (₹), and stress**, dodge morning traffic, handle unexpected events, and reach **Room 204 at Apex Engineering College** before attendance closes at **9:00 AM**!

---

## Live Links

- **GitHub Repository:** https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge
- **Live Playable Game URL:** *Not yet deployed.* See [Deployment](#deployment-github-pages--vercel) below to publish via GitHub Pages or Vercel.

---

## Problem Statement

College students face daily time pressure trying to beat strict 9:00 AM attendance deadlines. **The 9 AM Survival Challenge** turns that everyday struggle into a playable 3D strategy runner balancing **time, energy, budget, and stress**.

---

## Game Objectives

Arrive in **Room 204** while keeping:
1. **Clock ≤ 09:00 AM** (`PRESENT ✓`)
2. **Energy > 0%**
3. **Stress < 100%**

---

## Features

- Original Roblox-inspired blocky 3D student character, professor, and classmate NPCs.
- Complete morning-to-classroom gameplay loop: Title → Bedroom (`08:00 AM` alarm) → Morning Prep → 4 Transports → 3 Routes → 3D City Commute → Unexpected Events → Campus Gate → Room 204 → Victory/Defeat & Final Score Breakdown.
- Real-time resource management HUD (`CLOCK`, `ENERGY`, `BUDGET ₹`, `STRESS`, speed & route progress).
- Synthesized **Web Audio API** SFX with persistent mute toggle.
- Native accessible `<dialog>` modals and on-screen touch controls.
- Zero-build static architecture with self-hosted Three.js `r170`.

---

## Gameplay Instructions

- `Space` / `E`: Stop alarm clock in the bedroom
- `A` / `D` or `←` / `→`: Steer across lanes
- `W` / `↑`: Boost (faster, higher energy/stress drain)
- `S` / `↓`: Brake / slow down
- `Space`: Jump over puddles and barricades
- `P` / `Esc`: Pause / Resume

---

## Technologies Used

HTML5, CSS3, JavaScript (ES Modules), Three.js (`0.170.0`), WebGL, HTML5 Canvas 2D API, Web Audio API, `localStorage`, GitHub, and Google Antigravity.

*(No Blender, GLTF/GLB assets, backend server, or external AI/LLM APIs are used.)*

---

## AI Implementation Details

**No AI model or external API is used.** Unexpected road events are driven by a transparent **rule-based + weighted random scheduler** (`js/events.js`) using route progress checkpoints, route risk biases, and player context rules (such as Energy < 55%, < 24 minutes left, and whether College ID was packed during Morning Prep).

---

## Puzzle & Event Validation

- At least one of the three road lanes is always left clear when spawning obstacles.
- Puddles and barricades support vertical jumping (`playerY >= min(0.75, height)`).
- Headless Chrome QA verified zero console/page/404 errors, all controls, transport/route switching, pause/resume/restart, and both win (`ON_TIME`, `08:38 AM`, `1805 pts`, Grade `S`) and lose (`BURNOUT`) conditions.

---

## Installation & How to Run

```bash
git clone https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge.git
cd The-9AM-survival-challenge
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser.

---

## Deployment (GitHub Pages / Vercel)

- **GitHub Pages:** Settings → Pages → Deploy from branch `main` / `/ (root)` → Save.
- **Vercel:** Import the GitHub repo at `https://vercel.com/new` with Framework Preset **Other** → Deploy.

---

## Screenshots

All 15 genuine screenshots are located in [`./screenshots/`](./screenshots/):
- `01-title-screen.png` through `15-final-score-screen.png`.

---

## Known Limitations

- Single default character skin/outfit.
- Live URL and public demo video URL need to be added after deployment/upload.
- No persistent cross-run leaderboard yet.

---

## Future Improvements

- Character customization, 3D rain particles, golden-hour lighting shift, `localStorage` leaderboard, and swipe gestures.
