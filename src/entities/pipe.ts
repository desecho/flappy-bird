import type { PipeConfig, PipePair } from '../game/types';

export function createPipePair(id: number, gapY: number, config: PipeConfig): PipePair {
  return {
    id,
    x: config.startX,
    gapY,
    gapHeight: config.gapHeight,
    width: config.width,
    passed: false
  };
}
