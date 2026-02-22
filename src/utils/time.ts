export function toSeconds(milliseconds: number): number {
  return milliseconds / 1000;
}

export function clampDeltaSeconds(deltaSeconds: number, maxDelta: number): number {
  return deltaSeconds > maxDelta ? maxDelta : deltaSeconds;
}
