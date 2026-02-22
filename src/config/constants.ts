import type { GameConfig } from '../game/types';

export const BEST_SCORE_KEY = 'flappy.ts.v1.bestScore';

export const FIXED_TIME_STEP = 1 / 60;
export const MAX_FRAME_DELTA = 0.1;

export const GAME_CONFIG: GameConfig = {
  world: {
    width: 360,
    height: 640,
    groundHeight: 112,
    topBoundary: 0
  },
  physics: {
    gravity: 1550,
    flapVelocity: -420,
    maxFallSpeed: 680,
    maxRiseSpeed: -560
  },
  pipes: {
    speed: 155,
    spawnInterval: 1.38,
    gapHeight: 168,
    width: 72,
    startX: 420,
    minGapY: 170,
    maxGapY: 420
  },
  ground: {
    speed: 155,
    stripeWidth: 36
  },
  bird: {
    startX: 112,
    startY: 300,
    radius: 14,
    readyBobAmplitude: 9,
    readyBobFrequency: 2.8
  }
};
