import { createPipePair } from '../entities/pipe';
import type { PipeConfig, PipeSystemState } from '../game/types';
import { randomInRange, type Rng } from '../utils/random';

export function createPipeSystemState(): PipeSystemState {
  return {
    pipes: [],
    spawnTimer: 0,
    nextId: 1
  };
}

export function resetPipeSystemState(state: PipeSystemState): void {
  state.pipes = [];
  state.spawnTimer = 0;
  state.nextId = 1;
}

export function updatePipes(
  state: PipeSystemState,
  deltaSeconds: number,
  config: PipeConfig,
  rng: Rng = Math.random
): void {
  const distance = config.speed * deltaSeconds;

  for (const pipe of state.pipes) {
    pipe.x -= distance;
  }

  state.pipes = state.pipes.filter((pipe) => pipe.x + pipe.width >= 0);
  state.spawnTimer += deltaSeconds;

  while (state.spawnTimer >= config.spawnInterval) {
    state.spawnTimer -= config.spawnInterval;

    const gapY = randomInRange(rng, config.minGapY, config.maxGapY);
    state.pipes.push(createPipePair(state.nextId, gapY, config));
    state.nextId += 1;
  }
}
