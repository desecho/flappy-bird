export type Rng = () => number;

export function randomInRange(rng: Rng, min: number, max: number): number {
  return min + rng() * (max - min);
}

export function createSeededRng(seed: number): Rng {
  let state = seed >>> 0;

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
