# The 9 AM Survival Challenge

A playable 2D animated HTML5 Canvas arcade game inspired by Subway Surfers, built with HTML5, CSS3, Vanilla JavaScript, Web Audio API, `requestAnimationFrame`, and `localStorage`.

## How to Play

Open `index.html` directly in your browser, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- **Left Arrow / A** (or swipe left): Move left lane
- **Right Arrow / D** (or swipe right): Move right lane
- **Up Arrow / W / Space** (or swipe up): Jump
- **Down Arrow / S** (or swipe down): Slide
- **Q / E** (or on-screen buttons): Slow down / Speed up
- **P / Esc**: Pause / Resume

## Features

- Minimal animated morning start screen with a single `START` button
- Bedroom wake-up scene with continuously ringing twin-bell alarm clock
- Separate animated Indian house rooms (`Restroom`, `Bathroom`, `Bedroom Cupboard & Mirror`, `Kitchen & Dining`) with permanent side activity panel, interactive progress, and `SKIP` options
- Three transport options (`Bicycle`, `Bus`, `Auto`) with animated boarding sequences and active 3-lane Subway Surfers–style city gameplay
- Three selectable city routes (`Main Road`, `Back Road`, `Market Road`) on an interactive top-down map
- Two-chance life system (`❤️❤️`) with flashing arcade `GAME OVER` screen and `PLAY AGAIN`
- School gate arrival → classroom entry → sitting at desk before revealing **`MISSION COMPLETED!`** (before 9:00 AM) or late-arrival outcome with calculated reward points
- Procedural Web Audio sound engine with mute control

## Project Structure

- `index.html` — Game layout & scene layers
- `style.css` — Cartoon arcade styling & animations
- `game.js` — Main game loop, state machine, physics, collisions & rewards
- `assets/backgrounds/` — Morning panorama, bedroom, route map, city runner world, separate house rooms, boarding scenes, school gate & classroom
- `assets/characters/` — Student (front, side, seated, sleeping, runner), drivers, security guard, teacher & pedestrians
- `assets/vehicles/` — Auto-rickshaw, city bus, cars, motorcycle & bicycle
- `assets/obstacles/` — Construction barricades, cones, potholes, puddles & traffic signals
- `assets/objects/` — Coins, energy drinks, time bonus & shield pickups
- `assets/sounds/` — Procedural Web Audio synthesizer
