export type GameState = 'ready' | 'playing' | 'gameOver';

export interface Bird {
  x: number;
  y: number;
  vy: number;
  radius: number;
  rotation: number;
}

export interface PipePair {
  id: number;
  x: number;
  gapY: number;
  gapHeight: number;
  width: number;
  passed: boolean;
}

export interface ParallaxLayer {
  speed: number;
  offset: number;
  y: number;
  height: number;
  color: string;
}

export interface BackgroundState {
  skyTop: string;
  skyBottom: string;
  layers: ParallaxLayer[];
  cloudOffset: number;
}

export interface GroundState {
  offset: number;
}

export interface WorldConfig {
  width: number;
  height: number;
  groundHeight: number;
  topBoundary: number;
}

export interface PhysicsConfig {
  gravity: number;
  flapVelocity: number;
  maxFallSpeed: number;
  maxRiseSpeed: number;
}

export interface PipeConfig {
  speed: number;
  spawnInterval: number;
  gapHeight: number;
  width: number;
  startX: number;
  minGapY: number;
  maxGapY: number;
}

export interface GroundConfig {
  speed: number;
  stripeWidth: number;
}

export interface BirdConfig {
  startX: number;
  startY: number;
  radius: number;
  readyBobAmplitude: number;
  readyBobFrequency: number;
}

export interface GameConfig {
  world: WorldConfig;
  physics: PhysicsConfig;
  pipes: PipeConfig;
  ground: GroundConfig;
  bird: BirdConfig;
}

export interface PipeSystemState {
  pipes: PipePair[];
  spawnTimer: number;
  nextId: number;
}

export interface RenderSnapshot {
  state: GameState;
  score: number;
  bestScore: number;
  bird: Bird;
  pipes: PipePair[];
  background: BackgroundState;
  ground: GroundState;
  world: WorldConfig;
}
