import { describe, expect, it } from 'vitest';
import { transitionState } from '../src/game/state';
import type { GameState } from '../src/game/types';

describe('transitionState', () => {
  it('supports ready -> playing -> gameOver -> ready', () => {
    let state: GameState = 'ready';

    state = transitionState(state, 'start');
    expect(state).toBe('playing');

    state = transitionState(state, 'die');
    expect(state).toBe('gameOver');

    state = transitionState(state, 'reset');
    expect(state).toBe('ready');
  });

  it('ignores invalid transitions', () => {
    expect(transitionState('ready', 'reset')).toBe('ready');
    expect(transitionState('playing', 'start')).toBe('playing');
    expect(transitionState('gameOver', 'die')).toBe('gameOver');
  });
});
