# #024 Dinosaur Game Bot Simulator — Intermediate

A canvas endless-runner (jump cacti, duck birds) with a clearly labelled **SIMULATION** bot mode. The bot plays only inside this page — it does not automate Chrome's dinosaur game or any other real game.

## Features
- Manual play: Space/Up arrow or tap to jump, Down arrow to duck/fast-fall, P to pause; on-screen buttons for touch.
- Speed rises with score; cacti and (after 250 points) birds; collision detection, obstacles-cleared counter, game-over state.
- Bot simulation: auto-jumps cacti and ducks birds using an adjustable reaction distance (40–320 px, validated) — set it badly and the bot really crashes, which is the point of the simulator.
- Stats: score, persistent high score, speed multiplier, bot jumps, bot best score, runs and crashes. High scores persist in `localStorage`.
- Pause/resume and reset (clears high scores). Error message if you pause before starting.

## How to run
Open `index.html` in any browser (works from `file://`). No server or internet needed.

## Tech
Three files (index.html, style.css, script.js): vanilla JavaScript, canvas rendering, inline SVG logo, `localStorage` only. No CDN, external assets, APIs, or network calls.

## Honest limits
- The bot is a simple distance-threshold rule inside this page, not computer vision and not an automation tool for other software.
- Physics is a fixed-step approximation (gravity + jump velocity), tuned for feel, not realism.
- High scores live only in this browser's `localStorage`.

Built by MITHAIGHAR TOUFIQ
