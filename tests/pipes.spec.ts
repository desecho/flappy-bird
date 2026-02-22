import { describe, expect, it } from 'vitest';
import { createPipeSystemState, updatePipes } from '../src/systems/pipes';
import { createSeededRng } from '../src/utils/random';
import type { PipeConfig } from '../src/game/types';

const pipeConfig: PipeConfig = {
  speed: 120,
  spawnInterval: 1,
  gapHeight: 150,
  width: 60,
  startX: 420,
  minGapY: 170,
  maxGapY: 330
};

describe('updatePipes', () => {
  it('spawns pipe pairs on interval', () => {
    const state = createPipeSystemState();

    updatePipes(state, 0.9, pipeConfig, () => 0.5);
    expect(state.pipes).toHaveLength(0);

    updatePipes(state, 0.2, pipeConfig, () => 0.5);
    expect(state.pipes).toHaveLength(1);
    expect(state.pipes[0]?.x).toBe(pipeConfig.startX);
  });

  it('always spawns gap centers within configured bounds', () => {
    const state = createPipeSystemState();
    const rng = createSeededRng(42);

    for (let i = 0; i < 30; i += 1) {
      updatePipes(state, 1, pipeConfig, rng);
    }

    expect(state.pipes.length).toBeGreaterThan(0);
    for (const pipe of state.pipes) {
      expect(pipe.gapY).toBeGreaterThanOrEqual(pipeConfig.minGapY);
      expect(pipe.gapY).toBeLessThanOrEqual(pipeConfig.maxGapY);
    }
  });

  it('is deterministic with the same seeded rng', () => {
    const first = createPipeSystemState();
    const second = createPipeSystemState();

    const rngA = createSeededRng(777);
    const rngB = createSeededRng(777);

    for (let i = 0; i < 8; i += 1) {
      updatePipes(first, 1, pipeConfig, rngA);
      updatePipes(second, 1, pipeConfig, rngB);
    }

    const firstGapSeries = first.pipes.map((pipe) => pipe.gapY.toFixed(2));
    const secondGapSeries = second.pipes.map((pipe) => pipe.gapY.toFixed(2));

    expect(firstGapSeries).toEqual(secondGapSeries);
  });
});
