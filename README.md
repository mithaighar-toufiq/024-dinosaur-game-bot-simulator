<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=024%20DINOSAUR%20GAME%20BOT%20SIMULATOR%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Canvas%20endless-runner%20with%20simulation%20bot%20mode&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Manual%20play%3A%20Space%2FUp%20arrow%20or%20tap%20to%20jump%2C%20Down%20arrow%20to%20du;Speed%20rises%20with%20score%3B%20cacti%20and%20%28after%20250%20points%29%20birds%3B%20;Stats%3A%20score%2C%20persistent%20high%20score%2C%20speed%20multiplier%2C%20bot%20j)](https://github.com/mithaighar-toufiq/024-dinosaur-game-bot-simulator)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/024-dinosaur-game-bot-simulator?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Canvas endless-runner with simulation bot mode

## Features

| Feature | Details |
|---|---|
| **Manual play** | Manual play: Space/Up arrow or tap to jump, Down arrow to duck/fast-fall, P to pause; on-screen buttons for touch. |
| **Feature** | Speed rises with score; cacti and (after 250 points) birds; collision detection, obstacles-cleared counter, game-over state. |
| **Stats** | Stats: score, persistent high score, speed multiplier, bot jumps, bot best score, runs and crashes. High scores persist in localStorage. |
| **Feature** | Pause/resume and reset (clears high scores). Error message if you pause before starting. |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[024 Dinosaur Game Bot Simulator — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
