import { describe, expect, it } from 'vitest';
import { updateScore } from '../src/systems/scoring';
import type { Bird, PipePair } from '../src/game/types';

const bird: Bird = {
  x: 200,
  y: 250,
  vy: 0,
  radius: 12,
  rotation: 0
};

const makePipe = (passed = false): PipePair => ({
  id: 1,
  x: 150,
  gapY: 220,
  gapHeight: 160,
  width: 60,
  passed
});

describe('updateScore', () => {
  it('increments score when bird passes a pipe center', () => {
    const pipes = [makePipe(false)];

    const next = updateScore(0, bird, pipes);

    expect(next).toBe(1);
    expect(pipes[0]?.passed).toBe(true);
  });

  it('does not increment before crossing scoring line', () => {
    const pipes = [makePipe(false)];
    const beforeBird: Bird = { ...bird, x: 165 };

    const next = updateScore(0, beforeBird, pipes);

    expect(next).toBe(0);
    expect(pipes[0]?.passed).toBe(false);
  });

  it('never increments the same pipe twice', () => {
    const pipes = [makePipe(true)];

    const next = updateScore(3, bird, pipes);

    expect(next).toBe(3);
  });
});
