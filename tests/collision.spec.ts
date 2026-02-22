import { describe, expect, it } from 'vitest';
import { checkCollisions } from '../src/systems/collision';
import type { Bird, PipePair, WorldConfig } from '../src/game/types';

const world: WorldConfig = {
  width: 360,
  height: 640,
  groundHeight: 110,
  topBoundary: 0
};

const createBird = (y: number): Bird => ({
  x: 120,
  y,
  vy: 0,
  radius: 12,
  rotation: 0
});

const centeredPipe = (): PipePair => ({
  id: 1,
  x: 100,
  gapY: 270,
  gapHeight: 170,
  width: 65,
  passed: false
});

describe('checkCollisions', () => {
  it('returns false when bird is safely inside pipe gap', () => {
    const bird = createBird(270);

    expect(checkCollisions(bird, [centeredPipe()], world)).toBe(false);
  });

  it('detects top boundary collision', () => {
    const bird = createBird(10);

    expect(checkCollisions(bird, [], world)).toBe(true);
  });

  it('detects ground collision', () => {
    const bird = createBird(world.height - world.groundHeight - 8);

    expect(checkCollisions(bird, [], world)).toBe(true);
  });

  it('detects collision with top pipe segment', () => {
    const bird = createBird(170);

    expect(checkCollisions(bird, [centeredPipe()], world)).toBe(true);
  });

  it('detects collision with bottom pipe segment', () => {
    const bird = createBird(370);

    expect(checkCollisions(bird, [centeredPipe()], world)).toBe(true);
  });
});
