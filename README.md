# SK8 CITY

An 8-bit side-scrolling street skateboarding arcade game built with zero-dependency Vanilla JavaScript, HTML5 Canvas, and procedural Web Audio chiptune sound effects.

![SK8-GAME Gameplay](assets/screenshot.png)

## How to Play

Cruise down a vibrant, auto-scrolling 8-bit city street and time your ollies to clear every hazard on your way to the finish line.

- **Auto-Scrolling City Course**: Your skater rolls forward automatically through a parallax city backdrop. Hold right to pick up speed or hold left to slow down and line up tricky jumps.
- **5 Obstacle Types**:
  - **Cracks** — wide breaks in the asphalt
  - **Boxes** — wooden street crates
  - **Staircases** — tall, wide stair sets requiring clean timing
  - **Puddles** — slick blue water hazards on the road
  - **Running Dogs** — fast-moving street dogs that sprint toward you once they enter view
- **3-Fall Rule**: You begin each run with **3 hearts** shown in the top-left HUD. Clipping an obstacle causes a wipeout and costs 1 heart, followed by a brief invulnerability window as you get back on your board. After **3 falls**, it's **Game Over**.
- **Cross the Finish Line**: Track your run on the top-center progress bar and clear the final stretch to cross the checkered finish line for a victory jump, confetti shower, and 8-bit fanfare.

## Keyboard Mappings

| Key(s) | Action |
| --- | --- |
| `↑` / `Space` / `W` | Jump (Ollie) — also starts from the title screen |
| `→` / `D` | Speed Up (hold) |
| `←` / `A` | Slow Down (hold) |
| `M` | Toggle Mute (8-bit SFX on/off) |
| `Enter` / `Space` | Start Game / Retry / Play Again |
| Mouse Click / Tap (on canvas) | Start Game, Jump, or Retry |

## Tech Stack

- **Vanilla JavaScript (ES Modules)** — modular architecture (`src/main.js`, `src/game.js`, `src/level.js`, `src/sprites.js`, `src/background.js`, `src/audio.js`) with **zero dependencies** and no build step.
- **HTML5 Canvas (`320×180` → `1280×720`)** — renders to an offscreen `320×180` logical pixel buffer and blits at an exact `4×` nearest-neighbor integer scale to a fixed `1280×720` display canvas for razor-sharp 8-bit pixel art.
- **Web Audio API** — synthesized 8-bit chiptune sound effects (start jingle, jump sweep, wipeout crash, game-over melody, and victory fanfare) using square, triangle, sawtooth, and stepped-noise oscillators.
- **GitHub Actions → GitHub Pages** — automatically deploys the static site on every push to `main` via `.github/workflows/deploy.yml`.

## Running Locally

Because the game uses native ES Modules (`<script type="module">`), serve the directory over a local HTTP server rather than opening `index.html` directly from disk:

```bash
# Option 1: Python 3
python3 -m http.server 8000

# Option 2: Node.js (npx)
npx serve .
```

Then open [http://localhost:8000](http://localhost:8000) (or the port printed by `serve`) in your browser and press `Enter` to skate.
