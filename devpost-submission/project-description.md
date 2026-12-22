# The 9 AM Survival Challenge — Devpost Project Details

## Inspiration

Every college student knows the exact panic of waking up at **8:00 AM**, hearing an alarm echo across the bedroom, and realizing that **9:00 AM attendance closes in one hour**. What seems like a simple morning commute quickly turns into a high-stakes balancing act: Do you spend 5 minutes on coffee or rush straight out? Take the cheap bus or pay ₹80 for an auto-rickshaw? Gamble on the narrow Old Market Shortcut or cruise calmly down Parkside Boulevard?

We built **The 9 AM Survival Challenge** to turn that universally relatable student struggle into a bright, fast-paced, replayable **3D browser game** featuring original **Roblox-inspired blocky 3D student characters**.

---

## What It Does

**The 9 AM Survival Challenge** is a playable 3D browser survival runner and decision game where players must guide a student from their **8:00 AM bedroom** to **Room 204 at Apex Engineering College** before **9:00 AM sharp**:

1. **Title Screen**: Live orbiting 3D showcase featuring our waving blocky student protagonist, **How to Play** dialog, and persistent audio toggle.
2. **Bedroom & Alarm Clock (08:00 AM)**: Shake off the ringing red retro alarm clock (with synthesized Web Audio beeps) inside a sunlit bedroom with a digital wall clock, desk, laptop, books, and wardrobe.
3. **Morning Preparation**: Choose optional prep actions before leaving — *Quick Shower & Uniform*, *Breakfast & Filter Coffee*, *Pack Notes & College ID*, or risk *Snooze 10 More Minutes* — each visibly modifying your departure time, energy, budget (₹), and stress.
4. **Transportation Selection**: Inspect a live rotating 3D showcase pad and pick between **4 distinct rides**:
   - **Walk / Sprint** (Free — maximum agility, high energy drain)
   - **Campus Bicycle** (Free — balanced speed and weaving)
   - **City Bus #42** (₹20 — low energy drain, heavier steering)
   - **Auto-Rickshaw** (₹80 — fastest rush-hour dash!)
5. **Route Selection**: Compare **3 distinct routes** with inline SVG route maps and unique 3D scenery:
   - **Main Avenue** (980m — wide 3-lane city road, balanced traffic)
   - **Old Market Shortcut** (780m — shortest distance, tight awnings & stalls, high obstacle risk)
   - **Parkside Boulevard** (1,120m — scenic tree-lined road, low stress, extra pickups)
6. **Real-Time 3D Commute**: Steer smoothly across 3 lanes (`A/D` or `←/→`), boost (`W/↑`), brake (`S/↓`), and jump (`Space`) over barricades and puddles while dodging moving cars, vans, and market carts — and grabbing floating chai cups, ₹25 coins, and calm orbs.
7. **College Entrance & Classroom Arrival**: Sprint past the **Apex Engineering College** arch gate alongside rushing NPC classmates, then enter **Room 204** where the whiteboard updates to your exact check-in time!
8. **Outcome & Final Score Breakdown**: View your **Arrival Summary** (`PRESENT ✓` or fail state: `LATE`, `BURNOUT`, or `EXHAUSTED`), letter grade (`S`–`F`), and an itemized **Final Score Breakdown** plus a full **Road Event Log**.

---

## Our Twist: Four-Resource Survival Strategy

Instead of a simple endless runner, every second and decision balances **four live interconnected resources**:

- **Time (`08:00 AM → 09:00 AM`)**: Advances dynamically based on prep actions, vehicle cruise speed, boosting/braking, collisions, and event decisions.
- **Energy (`0–100%`)**: Drained by walking/cycling, boosting, rain, and bumps; restored by morning coffee, chai pickups, and stops.
- **Budget (`₹150` start)**: Spent on breakfast, bus/auto fares, rain ponchos, or roadside chai; boosted by floating ₹25 coin pickups.
- **Stress (`0–100%`)**: Rises from snoozing, collisions, rushing, and risky shortcuts; lowered by showering, packing ID, calm orbs, and smart event choices.

If **Time passes 9:00 AM**, **Stress hits 100%**, or **Energy hits 0%**, you fail the run with a specific ending reason!

---

## AI Mode / Event System (Honest Disclosure)

**This project does NOT integrate any generative AI model, LLM, or external AI API.**

Instead, unexpected mid-commute encounters run on a transparent, deterministic **Rule-Based + Weighted Random Event Engine** implemented in `js/events.js`:

- **Checkpoint Rules**: Events trigger deterministically along route progress (2 checkpoints on Main Avenue, 3 on Old Market Shortcut, 1 on Parkside Boulevard).
- **Context-Aware Weighting**:
  - `Campus Security ID Check` receives a `2.4×` weight bias past 60% route progress — and dynamically **passes instantly with 0 min delay and −6 Stress** if the player packed their ID during Morning Prep!
  - `Corner Chai & Samosa Stall` boosts to `2.2×` weight when player energy drops below 55%.
  - `Classmate Waves From Scooter!` boosts to `2.2×` weight when fewer than 24 minutes remain before 9:00 AM.
  - Each route biases event probabilities (`routeBias`) without repeating the same event in a single run.
- **Event Catalog**: 6 playable decision cards (*Red Signal at Clock Tower*, *Campus Security ID Check*, *Unexpected Morning Drizzle*, *Corner Chai & Samosa Stall*, *Delivery Truck Blocking Lane*, *Classmate Waves From Scooter!*).

Keeping this logic rule-based ensures **zero API latency, zero external keys, 100% offline playability, and reproducible testing**.

---

## Puzzle Creation & Validation

Every gameplay decision acts as a mini risk-reward puzzle:

- **Fair Lane Guarantee**: When populating traffic obstacles in `js/game.js`, at most two lanes can be blocked in a row, guaranteeing **at least one navigable lane** at all times.
- **Jumpable vs. Solid Hazards**: Road barricades and puddles allow vertical clearance (`Space` jump check: `playerY >= min(0.75, height)`), rewarding timing alongside lane dodging.
- **Cross-Stage Dependency Testing**: Packing the College ID in Morning Prep links directly to a mid-commute event outcome, rewarding foresight.
- **Automated Browser QA**: We verified the live running build in headless Google Chrome via `playwright-core`:
  - Confirmed **0 console errors, 0 page errors, and 0 failed requests** (after adding an inline SVG favicon to eliminate favicon 404s).
  - Tested every stage (`TITLE` → `BEDROOM` → `PREP` → `TRANSPORT` → `ROUTE` → `COMMUTE` → `EVENT` → `CAMPUS_GATE` → `CLASSROOM` → `RESULT`).
  - Verified native `<dialog>` open/close (`Esc`), audio mute toggle, all 4 transports, all 3 routes, pause/resume (`P`), clean restart state reset (`08:00 AM`, `78%` energy, `₹150`, `22%` stress).
  - Verified both a **fail condition** (`BURNOUT` when colliding repeatedly without dodging) and a **victory condition** (`ON_TIME`, `08:38 AM`, `1805 pts`, Grade `S`).

---

## Challenges We Faced & How We Solved Them

1. **3D Character Orientation & Articulation**: Building expressive, original Roblox-inspired blocky characters purely from Three.js primitives required careful face-normal indexing (`-Z` facing during commute, rotated `Math.PI` for front-facing scenes), articulated shoulder/hip pivot groups for smooth limb swings, and dynamic mood texture swaps (`happy`, `sleepy`, `panic`).
2. **Vehicle Framing & Canopy Clipping**: Our first render of the Auto-Rickshaw caused the yellow canopy to clip the student's head. We raised the canopy pillars and applied per-vehicle `riderScale` (`0.72` in auto, `0.88` on bike, `1.0` on foot) so every ride frames the student cleanly.
3. **Scene Camera Transitions**: Switching instantaneously from the end of a 980m city road (`z = -980`) back into the Room 204 classroom caused a slow camera lerp through empty sky. Snapping camera position, `lookAt`, and shadow-casting `sunLight` targets immediately on every phase transition fixed it completely.
4. **Collision Detection & Visibility**: Using AABB checks (`halfX`, `halfZ`, plus vertical `playerY` jump clearance) kept hitboxes crisp across differently sized vehicles. During early QA, invulnerability visibility-blinking hid the player in some frames; switching to a subtle wobble tilt keeps the character always visible.
5. **HUD State & Native Accessibility**: CSS `display: flex` initially overrode the HTML `hidden` attribute on the top HUD during the Title screen. Adding `[hidden] { display: none !important; }`, semantic native `<dialog>` modals, visible `:focus-visible` outlines, and `prefers-reduced-motion` rules kept the interface clean and accessible.
6. **Performance Optimization**: Initially, each city building generated its own `256×512` `CanvasTexture` (~80 textures per route!). Pre-caching a small reusable facade material array per route theme and optimizing shadow maps from `2048×2048` to `1024×1024` dramatically reduced GPU memory and sped up route switching on standard browsers and laptops.

---

## What's Next for The 9 AM Survival Challenge

- Additional student character outfits, hair styles, and customizable backpack colors.
- Weather effects (3D rain particles during the Morning Drizzle event) and day-to-morning golden sun lighting progression as the clock nears 9:00 AM.
- Local leaderboard (`localStorage`) tracking best scores per route and vehicle.
- Additional playable routes (Metro Train Station dash, Rainy Monsoon Challenge) and mobile swipe gesture support.
