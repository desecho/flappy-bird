import type { Bird, PipePair, WorldConfig } from '../game/types';

export function checkCollisions(bird: Bird, pipes: PipePair[], world: WorldConfig): boolean {
  const birdLeft = bird.x - bird.radius;
  const birdRight = bird.x + bird.radius;
  const birdTop = bird.y - bird.radius;
  const birdBottom = bird.y + bird.radius;

  if (birdTop <= world.topBoundary) {
    return true;
  }

  if (birdBottom >= world.height - world.groundHeight) {
    return true;
  }

  for (const pipe of pipes) {
    if (birdRight < pipe.x || birdLeft > pipe.x + pipe.width) {
      continue;
    }

    const gapTop = pipe.gapY - pipe.gapHeight / 2;
    const gapBottom = pipe.gapY + pipe.gapHeight / 2;

    if (birdTop <= gapTop || birdBottom >= gapBottom) {
      return true;
    }
  }

  return false;
}
