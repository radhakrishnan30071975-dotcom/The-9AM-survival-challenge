# Devpost Submission Checklist — The 9 AM Survival Challenge

Use this checklist right before clicking **Submit to LARPATHON** on Devpost.

## ✅ Completed & Verified Locally

- [x] **Playable 3D Browser Game Built & Tested**
  - Original Roblox-inspired blocky 3D student character, professor, and classmate NPCs.
  - Complete playable loop: Title → Bedroom (08:00 AM alarm) → Morning Prep → 4 Transports → 3 Routes → 3D City Commute → Rule-Based Events → College Gate → Room 204 Classroom → Victory/Defeat & Final Score Breakdown.
  - Real-time resource management (**Time, Energy, Money ₹, Stress**).
  - Keyboard (`A/D`, `←/→`, `W/↑`, `S/↓`, `Space`, `P/Esc`) + on-screen touch controls.
  - Procedural Web Audio API sound effects + mute toggle (`localStorage`).
- [x] **Final Quality Check (Headless Chrome + Playwright Core)**
  - [x] Zero console errors (`0`), zero uncaught page errors (`0`), zero 404 errors (`0`).
  - [x] All buttons and native `<dialog>` modals (`How to Play`, `Pause`) tested including `Esc` dismissal.
  - [x] All 4 transportation options tested (`walk`, `bike`, `bus`, `auto`).
  - [x] All 3 routes tested (`main`, `market`, `park`).
  - [x] Pause, resume, and full restart state reset verified (`08:00 AM`, `78%` energy, `₹150`, `22%` stress).
  - [x] Both **lose condition** (`BURNOUT`) and **win condition** (`ON_TIME`, `08:38 AM`, `1805 pts`, Grade `S`) verified.
  - [x] Building facade texture caching + `1024×1024` shadow map optimization applied.
- [x] **15 Genuine Gameplay Screenshots Captured** (`devpost-submission/screenshots/`)
  1. `01-title-screen.png` — Game title screen
  2. `02-main-student-character.png` — Main student character showcase
  3. `03-bedroom-alarm-clock.png` — Bedroom and ringing alarm clock
  4. `04-morning-preparation.png` — Morning preparation choices & live HUD
  5. `05-transportation-selection.png` — Transportation selection (Auto-Rickshaw)
  6. `06-route-selection.png` — Route selection with SVG mini-maps
  7. `07-city-environment.png` — City environment commute start
  8. `08-traffic-obstacles.png` — Rush-hour speed & traffic corridor
  9. `09-unexpected-events.png` — Unexpected rule-based event card
  10. `10-resource-hud.png` — Resource management HUD & pickup bonus toast
  11. `11-college-entrance.png` — Apex Engineering College entrance gate
  12. `12-classroom-environment.png` — Room 204 classroom & updated whiteboard
  13. `13-final-arrival.png` — Final arrival crossing campus arch
  14. `14-victory-screen.png` — Victory arrival summary screen
  15. `15-final-score-screen.png` — Final itemized score breakdown & event log
- [x] **Submission Documents Created** (`devpost-submission/`)
  - [x] `project-description.md`
  - [x] `README.md` (also mirrored at repository root `README.md`)
  - [x] `technologies.md`
  - [x] `video-script.md`
  - [x] `submission-checklist.md`
- [x] **Honest Accuracy Audit**
  - [x] Zero fabricated AI claims (rule-based + weighted random event engine documented accurately).
  - [x] Zero fabricated screenshots (all 15 captured from the live running app).
  - [x] Zero fake live URLs or fake video URLs.

---

## ⏳ Manual Actions Required From You Before Final Devpost Submit

1. **Enable Live Playable URL (GitHub Pages or Vercel)**
   - **GitHub Pages (Easiest — Free, Zero Build Step):**
     1. Go to `https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge/settings/pages`
     2. Under **Build and deployment → Source**, choose **Deploy from a branch** → select `main` / `/ (root)` → click **Save**.
     3. Wait 1–2 minutes; your live URL will be: `https://radhakrishnan30071975-dotcom.github.io/The-9AM-survival-challenge/`
     4. Open that URL in a browser to confirm the game loads cleanly, then paste it into Devpost **"Try it out"**.
   - **Vercel (Alternative):**
     1. Import the GitHub repository at `https://vercel.com/new`
     2. Keep Framework Preset as **Other** (no build command, output directory `.`) → click **Deploy**.
2. **Record & Upload Your ≤90-Second Demo Video**
   - Follow [`video-script.md`](./video-script.md) to record live gameplay (1080p/720p MP4), trim to ≤90 seconds, upload **Publicly** to YouTube or Vimeo, and paste the link into Devpost.
3. **Copy Project Details into Devpost Form**
   - Paste sections from [`project-description.md`](./project-description.md) into **About the project**.
   - Enter tags from [`technologies.md`](./technologies.md) into **Built with** (`HTML5`, `CSS3`, `JavaScript`, `Three.js`, `WebGL`, `Web Audio API`, `GitHub`, `Google Antigravity`).
   - Upload all 15 PNGs from `devpost-submission/screenshots/` into the **Image Gallery**.
   - Confirm team member names and click **Submit**!
4. **Update Known Live URL Placeholders**
   - Once GitHub Pages or Vercel finishes deploying, verify the URL works and add it to both Devpost and the root `README.md` if desired.
