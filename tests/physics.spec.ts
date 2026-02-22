import { describe, expect, it } from 'vitest';
import { flapBird } from '../src/entities/bird';
import { updateBirdPhysics } from '../src/systems/physics';
import type { Bird, PhysicsConfig } from '../src/game/types';

const baseBird = (): Bird => ({
  x: 100,
  y: 220,
  vy: 0,
  radius: 12,
  rotation: 0
});

const physicsConfig: PhysicsConfig = {
  gravity: 1000,
  flapVelocity: -350,
  maxFallSpeed: 500,
  maxRiseSpeed: -400
};

describe('updateBirdPhysics', () => {
  it('applies gravity over time and updates position', () => {
    const bird = baseBird();

    updateBirdPhysics(bird, 0.2, physicsConfig);

    expect(bird.vy).toBe(200);
    expect(bird.y).toBeCloseTo(260);
  });

  it('clamps velocity at max fall speed', () => {
    const bird = baseBird();
    bird.vy = 480;

    updateBirdPhysics(bird, 0.2, physicsConfig);

    expect(bird.vy).toBe(500);
  });

  it('respects max rise speed clamp', () => {
    const bird = baseBird();
    bird.vy = -500;

    updateBirdPhysics(bird, 0.016, physicsConfig);

    expect(bird.vy).toBe(-400);
  });
});

describe('flapBird', () => {
  it('sets upward impulse immediately', () => {
    const bird = baseBird();

    flapBird(bird, physicsConfig.flapVelocity);

    expect(bird.vy).toBe(-350);
    expect(bird.rotation).toBeLessThan(0);
  });
});
