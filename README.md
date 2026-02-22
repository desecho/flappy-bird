# Flappy Bird (TypeScript + Canvas)

A Flappy Bird game built with TypeScript, HTML5 Canvas, and Vite.

## Features

- Fixed-timestep game loop for stable gameplay
- Bird physics (gravity + flap impulse)
- Procedural pipe spawning with collision detection
- Scoring + best score persistence via `localStorage`
- Parallax-style background and scrolling ground
- Keyboard + pointer/touch input
- Web Audio sound effects (generated tones)
- Logic-focused unit tests with Vitest

## Requirements

- Node.js 18+
- npm

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite (typically `http://localhost:5173`).

## Controls

- `Space` / `ArrowUp` / `W` / `Enter`: flap
- Click or tap game canvas: flap
- On game over, any action restarts

## Scripts

- `npm run dev` - start dev server
- `npm run build` - type-check + production build
- `npm run preview` - preview production build
- `npm test` - run unit tests once
- `npm run test:watch` - run tests in watch mode

## Project Structure

```text
src/
  config/      # game constants/config
  entities/    # bird/pipe/background/ground creation
  game/        # main game orchestrator + state/types
  systems/     # physics, pipes, collision, scoring, render, input, audio
  utils/       # helpers (rng, clamp, storage, timing)
tests/         # gameplay logic tests
```

## Validation

```bash
npm test
npm run build
```

## Notes

- Best score key: `flappy.ts.v1.bestScore`
- Visuals are primitive canvas drawings (no sprite assets)
