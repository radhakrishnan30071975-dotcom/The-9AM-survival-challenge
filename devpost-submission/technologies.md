# Built With — The 9 AM Survival Challenge

Only technologies **actually used** in this repository are listed below. No external AI models, LLM APIs, backend servers, or third-party 3D asset tools (such as Blender) were used.

## Core Technologies

| Technology | Version / Spec | How It Is Used in the Project |
| :--- | :--- | :--- |
| **HTML5** | Living Standard | Semantic page shell, HUD layout, `<canvas>` viewport, native `<dialog>` modals (`pause-dialog`, `help-dialog`), inline SVG route mini-maps, and inline SVG favicon. |
| **CSS3** | Modern CSS | Responsive layout, glassmorphic dark-slate HUD cards, `backdrop-filter`, CSS Grid/Flexbox, keyframe warning pulse animation, `:focus-visible` rings, and `prefers-reduced-motion` support. |
| **JavaScript (ES Modules)** | ES2022+ | Zero-build modular architecture (`config.js`, `audio.js`, `textures.js`, `models.js`, `world.js`, `events.js`, `game.js`, `main.js`) handling state machine, physics, AABB collision detection, scoring, and UI binding. |
| **Three.js** | `r170` (`0.170.0`) | Self-hosted locally at `vendor/three/three.module.min.js` (zero CDN dependency). Drives 3D scenes, lighting, shadows, cameras, geometry, materials, and `requestAnimationFrame` render loop. |
| **WebGL** | WebGL 2 / 1 via Three.js | Hardware-accelerated real-time 3D rendering in modern browsers (`PCFSoftShadowMap`, `ACESFilmicToneMapping`, `SRGBColorSpace`). |
| **HTML5 Canvas 2D API** | Procedural Textures | Generates crisp runtime textures in `js/textures.js` for character faces (`happy`, `sleepy`, `panic`), hoodie emblem, road asphalt, building windows, digital clocks, campus gate banner, and classroom whiteboard. |
| **Web Audio API** | Procedural Audio | Zero-dependency synthesized SFX in `js/audio.js` (alarm clock ring, UI clicks, jump, pickup chime, collision bump, event alert, victory fanfare, defeat buzzer). |
| **localStorage API** | Browser Storage | Persists the player's audio mute preference across sessions. |

## Development, Testing & Hosting Tools

| Tool | Purpose |
| :--- | :--- |
| **GitHub** | Source control and repository hosting (`https://github.com/radhakrishnan30071975-dotcom/The-9AM-survival-challenge`). Suitable for zero-config static deployment via GitHub Pages or Vercel. |
| **Google Antigravity** | AI-assisted development environment used to architect, implement, test, capture screenshots, and prepare submission documentation. |
| **Node.js & Playwright Core** *(QA only, not bundled in game)* | Used outside the repository purely for syntax verification (`node --check`), automated headless Chrome E2E testing, console-error auditing, and capturing genuine gameplay screenshots. |

## Explicitly NOT Used

To keep this hackathon submission 100% accurate:
- **No AI / LLM APIs** (no Gemini/OpenAI/Anthropic API calls; unexpected events use a transparent rule-based + weighted random engine in `js/events.js`).
- **No GLTF / GLB models or Blender** (all characters, vehicles, bedroom furniture, city buildings, campus gate, and classroom objects are procedurally constructed from Three.js geometry primitives).
- **No external audio files** (all sounds are synthesized procedurally via Web Audio API).
- **No backend database or build bundler** (100% static client-side web app).
