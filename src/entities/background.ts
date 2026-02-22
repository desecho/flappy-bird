import type { BackgroundState } from '../game/types';

export function createBackgroundState(): BackgroundState {
  return {
    skyTop: '#8ad5ff',
    skyBottom: '#bceaff',
    layers: [
      { speed: 14, offset: 0, y: 355, height: 86, color: '#9ddc90' },
      { speed: 28, offset: 0, y: 395, height: 102, color: '#7bc46f' },
      { speed: 44, offset: 0, y: 430, height: 118, color: '#62b95f' }
    ],
    cloudOffset: 0
  };
}
