import type { GameState } from './types';

export type GameEvent = 'start' | 'die' | 'reset';

const transitions: Record<GameState, Partial<Record<GameEvent, GameState>>> = {
  ready: {
    start: 'playing'
  },
  playing: {
    die: 'gameOver'
  },
  gameOver: {
    reset: 'ready'
  }
};

export function transitionState(current: GameState, event: GameEvent): GameState {
  return transitions[current][event] ?? current;
}
