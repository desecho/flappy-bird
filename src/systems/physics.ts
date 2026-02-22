import type { Bird, PhysicsConfig } from '../game/types';
import { clamp } from '../utils/clamp';

export function updateBirdPhysics(bird: Bird, deltaSeconds: number, config: PhysicsConfig): void {
  bird.vy += config.gravity * deltaSeconds;
  bird.vy = clamp(bird.vy, config.maxRiseSpeed, config.maxFallSpeed);
  bird.y += bird.vy * deltaSeconds;

  const normalized = (bird.vy - config.maxRiseSpeed) / (config.maxFallSpeed - config.maxRiseSpeed);
  bird.rotation = clamp(-0.65 + normalized * 1.65, -0.7, 0.95);
}
