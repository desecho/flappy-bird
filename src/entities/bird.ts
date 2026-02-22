import type { Bird, BirdConfig } from '../game/types';

export function createBird(config: BirdConfig): Bird {
  return {
    x: config.startX,
    y: config.startY,
    vy: 0,
    radius: config.radius,
    rotation: 0
  };
}

export function resetBird(bird: Bird, config: BirdConfig): void {
  bird.x = config.startX;
  bird.y = config.startY;
  bird.vy = 0;
  bird.rotation = 0;
}

export function flapBird(bird: Bird, flapVelocity: number): void {
  bird.vy = flapVelocity;
  bird.rotation = -0.55;
}
