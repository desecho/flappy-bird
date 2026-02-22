import type { Bird, PipePair } from '../game/types';

export function updateScore(currentScore: number, bird: Bird, pipes: PipePair[]): number {
  let nextScore = currentScore;

  for (const pipe of pipes) {
    const scoringLine = pipe.x + pipe.width / 2;

    if (!pipe.passed && bird.x > scoringLine) {
      pipe.passed = true;
      nextScore += 1;
    }
  }

  return nextScore;
}
