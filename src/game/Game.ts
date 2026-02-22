import { BEST_SCORE_KEY, FIXED_TIME_STEP, GAME_CONFIG, MAX_FRAME_DELTA } from '../config/constants';
import { createBackgroundState } from '../entities/background';
import { createBird, flapBird, resetBird } from '../entities/bird';
import { createGroundState } from '../entities/ground';
import { transitionState } from './state';
import type { GameConfig, GameState, RenderSnapshot } from './types';
import { AudioSystem } from '../systems/audio';
import { checkCollisions } from '../systems/collision';
import { InputSystem } from '../systems/input';
import { updateBirdPhysics } from '../systems/physics';
import { createPipeSystemState, resetPipeSystemState, updatePipes } from '../systems/pipes';
import { renderGame, updateVisualLayers } from '../systems/render';
import { updateScore } from '../systems/scoring';
import { readNumberFromStorage, writeNumberToStorage } from '../utils/storage';
import { clampDeltaSeconds, toSeconds } from '../utils/time';

export class Game {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly config: GameConfig;
  private readonly input: InputSystem;
  private readonly audio: AudioSystem;

  private state: GameState = 'ready';
  private score = 0;
  private bestScore = 0;

  private readonly bird;
  private readonly pipeState;
  private readonly background;
  private readonly ground;

  private running = false;
  private rafId: number | null = null;
  private lastTimestamp: number | null = null;
  private accumulator = 0;
  private elapsedSeconds = 0;

  constructor(canvas: HTMLCanvasElement, config: GameConfig = GAME_CONFIG) {
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Unable to get 2D rendering context');
    }

    this.canvas = canvas;
    this.context = context;
    this.config = config;

    this.canvas.width = this.config.world.width;
    this.canvas.height = this.config.world.height;

    this.bird = createBird(this.config.bird);
    this.pipeState = createPipeSystemState();
    this.background = createBackgroundState();
    this.ground = createGroundState();

    this.bestScore = readNumberFromStorage(BEST_SCORE_KEY, 0);

    this.audio = new AudioSystem();
    this.input = new InputSystem(this.canvas, {
      onAction: this.handleAction,
      onFirstInteraction: () => this.audio.unlock()
    });

    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    this.handleResize();
    this.render();
  }

  start(): void {
    if (this.running) {
      return;
    }

    this.running = true;
    this.lastTimestamp = null;
    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy(): void {
    this.running = false;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    this.input.destroy();

    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
  }

  private handleAction = (): void => {
    if (this.state === 'ready') {
      this.state = transitionState(this.state, 'start');
      flapBird(this.bird, this.config.physics.flapVelocity);
      return;
    }

    if (this.state === 'playing') {
      flapBird(this.bird, this.config.physics.flapVelocity);
      return;
    }

    if (this.state === 'gameOver') {
      this.resetToReady();
    }
  };

  private resetToReady(): void {
    this.state = transitionState(this.state, 'reset');
    this.score = 0;
    this.elapsedSeconds = 0;
    resetBird(this.bird, this.config.bird);
    resetPipeSystemState(this.pipeState);
  }

  private handleResize = (): void => {
    const viewportWidth = window.innerWidth - 20;
    const viewportHeight = window.innerHeight - 20;

    const scale = Math.max(
      0.1,
      Math.min(viewportWidth / this.config.world.width, viewportHeight / this.config.world.height)
    );

    this.canvas.style.width = `${Math.floor(this.config.world.width * scale)}px`;
    this.canvas.style.height = `${Math.floor(this.config.world.height * scale)}px`;
  };

  private handleVisibilityChange = (): void => {
    if (document.visibilityState === 'hidden') {
      this.lastTimestamp = null;
    }
  };

  private tick = (timestampMs: number): void => {
    if (!this.running) {
      return;
    }

    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestampMs;
    }

    const rawDelta = toSeconds(timestampMs - this.lastTimestamp);
    const delta = clampDeltaSeconds(rawDelta, MAX_FRAME_DELTA);

    this.lastTimestamp = timestampMs;
    this.accumulator += delta;

    while (this.accumulator >= FIXED_TIME_STEP) {
      this.update(FIXED_TIME_STEP);
      this.accumulator -= FIXED_TIME_STEP;
    }

    this.render();
    this.rafId = requestAnimationFrame(this.tick);
  };

  private update(deltaSeconds: number): void {
    this.elapsedSeconds += deltaSeconds;

    const shouldScroll = this.state === 'ready' || this.state === 'playing';
    updateVisualLayers(
      this.background,
      this.ground,
      deltaSeconds,
      this.config.world,
      this.config.ground,
      shouldScroll
    );

    if (this.state === 'ready') {
      const { startY, readyBobAmplitude, readyBobFrequency } = this.config.bird;
      const wave = Math.sin(this.elapsedSeconds * readyBobFrequency * Math.PI * 2);

      this.bird.y = startY + wave * readyBobAmplitude;
      this.bird.vy = 0;
      this.bird.rotation = wave * 0.05;
      return;
    }

    if (this.state !== 'playing') {
      return;
    }

    updateBirdPhysics(this.bird, deltaSeconds, this.config.physics);
    updatePipes(this.pipeState, deltaSeconds, this.config.pipes);

    const previousScore = this.score;
    this.score = updateScore(this.score, this.bird, this.pipeState.pipes);

    if (this.score > previousScore) {
      this.audio.playScore();
    }

    const collided = checkCollisions(this.bird, this.pipeState.pipes, this.config.world);
    if (!collided) {
      return;
    }

    this.state = transitionState(this.state, 'die');
    this.audio.playHit();
    this.audio.playDie();

    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      writeNumberToStorage(BEST_SCORE_KEY, this.bestScore);
    }
  }

  private render(): void {
    const snapshot: RenderSnapshot = {
      state: this.state,
      score: this.score,
      bestScore: this.bestScore,
      bird: this.bird,
      pipes: this.pipeState.pipes,
      background: this.background,
      ground: this.ground,
      world: this.config.world
    };

    renderGame(this.context, snapshot, this.config.ground);
  }
}
