import type {
  BackgroundState,
  Bird,
  GroundConfig,
  GroundState,
  PipePair,
  RenderSnapshot,
  WorldConfig
} from '../game/types';

function drawSky(ctx: CanvasRenderingContext2D, background: BackgroundState, world: WorldConfig): void {
  const gradient = ctx.createLinearGradient(0, 0, 0, world.height);
  gradient.addColorStop(0, background.skyTop);
  gradient.addColorStop(1, background.skyBottom);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, world.width, world.height);
}

function drawClouds(ctx: CanvasRenderingContext2D, background: BackgroundState, world: WorldConfig): void {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';

  const cloudSpacing = 140;
  const start = -cloudSpacing + (background.cloudOffset % cloudSpacing);

  for (let x = start; x < world.width + cloudSpacing; x += cloudSpacing) {
    const y = 88 + ((x / 29) % 3) * 16;

    ctx.beginPath();
    ctx.arc(x, y, 19, 0, Math.PI * 2);
    ctx.arc(x + 22, y + 4, 14, 0, Math.PI * 2);
    ctx.arc(x - 20, y + 6, 12, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawParallax(ctx: CanvasRenderingContext2D, background: BackgroundState, world: WorldConfig): void {
  for (const layer of background.layers) {
    const start = -(layer.offset % world.width);
    ctx.fillStyle = layer.color;

    for (let x = start - world.width; x < world.width * 2; x += world.width) {
      ctx.beginPath();
      ctx.moveTo(x, world.height - world.groundHeight);
      ctx.quadraticCurveTo(x + world.width * 0.25, layer.y, x + world.width * 0.5, world.height - world.groundHeight);
      ctx.quadraticCurveTo(x + world.width * 0.75, layer.y - layer.height, x + world.width, world.height - world.groundHeight);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawPipes(ctx: CanvasRenderingContext2D, pipes: PipePair[], world: WorldConfig): void {
  ctx.fillStyle = '#67c45f';
  ctx.strokeStyle = '#388a34';
  ctx.lineWidth = 2;

  for (const pipe of pipes) {
    const gapTop = pipe.gapY - pipe.gapHeight / 2;
    const gapBottom = pipe.gapY + pipe.gapHeight / 2;

    const capHeight = 18;

    ctx.fillRect(pipe.x, 0, pipe.width, gapTop);
    ctx.strokeRect(pipe.x, 0, pipe.width, gapTop);

    ctx.fillRect(pipe.x - 4, gapTop - capHeight, pipe.width + 8, capHeight);
    ctx.strokeRect(pipe.x - 4, gapTop - capHeight, pipe.width + 8, capHeight);

    const bottomHeight = world.height - world.groundHeight - gapBottom;
    ctx.fillRect(pipe.x, gapBottom, pipe.width, bottomHeight);
    ctx.strokeRect(pipe.x, gapBottom, pipe.width, bottomHeight);

    ctx.fillRect(pipe.x - 4, gapBottom, pipe.width + 8, capHeight);
    ctx.strokeRect(pipe.x - 4, gapBottom, pipe.width + 8, capHeight);
  }
}

function drawGround(ctx: CanvasRenderingContext2D, world: WorldConfig, ground: GroundState, config: GroundConfig): void {
  const y = world.height - world.groundHeight;

  ctx.fillStyle = '#dcbc62';
  ctx.fillRect(0, y, world.width, world.groundHeight);

  ctx.fillStyle = '#c7a94f';
  const start = -(ground.offset % config.stripeWidth);
  for (let x = start; x < world.width + config.stripeWidth; x += config.stripeWidth) {
    ctx.fillRect(x, y + 10, config.stripeWidth / 2, world.groundHeight - 10);
  }

  ctx.fillStyle = '#8a6732';
  ctx.fillRect(0, y, world.width, 12);
}

function drawBird(ctx: CanvasRenderingContext2D, bird: Bird): void {
  ctx.save();
  ctx.translate(bird.x, bird.y);
  ctx.rotate(bird.rotation);

  ctx.fillStyle = '#ffd23f';
  ctx.beginPath();
  ctx.arc(0, 0, bird.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f49a24';
  ctx.beginPath();
  ctx.moveTo(bird.radius - 1, 0);
  ctx.lineTo(bird.radius + 11, -4);
  ctx.lineTo(bird.radius + 11, 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8b725';
  ctx.beginPath();
  ctx.ellipse(-4, 4, 8, 5, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1b1b1b';
  ctx.beginPath();
  ctx.arc(4, -4, 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawScore(ctx: CanvasRenderingContext2D, score: number, world: WorldConfig): void {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '700 48px Trebuchet MS';
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 5;

  const label = String(score);
  ctx.strokeText(label, world.width / 2, 22);
  ctx.fillText(label, world.width / 2, 22);
}

function drawReadyOverlay(ctx: CanvasRenderingContext2D, bestScore: number, world: WorldConfig): void {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.fillRect(0, 0, world.width, world.height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px Trebuchet MS';
  ctx.fillText('Flappy bird', world.width / 2, 164);

  ctx.font = '700 20px Trebuchet MS';
  ctx.fillText('Tap, Click, or Space', world.width / 2, 232);
  ctx.fillText('to flap', world.width / 2, 260);

  ctx.font = '700 18px Trebuchet MS';
  ctx.fillText(`Best: ${bestScore}`, world.width / 2, 298);
}

function drawGameOverOverlay(ctx: CanvasRenderingContext2D, score: number, bestScore: number, world: WorldConfig): void {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
  ctx.fillRect(0, 0, world.width, world.height);

  const boxWidth = 264;
  const boxHeight = 192;
  const x = (world.width - boxWidth) / 2;
  const y = 146;

  ctx.fillStyle = '#f7f2e3';
  ctx.strokeStyle = '#4a3a1b';
  ctx.lineWidth = 3;
  ctx.fillRect(x, y, boxWidth, boxHeight);
  ctx.strokeRect(x, y, boxWidth, boxHeight);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#4a3a1b';
  ctx.font = '700 30px Trebuchet MS';
  ctx.fillText('Game Over', world.width / 2, y + 26);

  ctx.font = '700 22px Trebuchet MS';
  ctx.fillText(`Score: ${score}`, world.width / 2, y + 88);
  ctx.fillText(`Best: ${bestScore}`, world.width / 2, y + 122);

  ctx.font = '700 18px Trebuchet MS';
  ctx.fillText('Tap / Space to restart', world.width / 2, y + 162);
}

export function updateVisualLayers(
  background: BackgroundState,
  ground: GroundState,
  deltaSeconds: number,
  world: WorldConfig,
  groundConfig: GroundConfig,
  shouldScroll: boolean
): void {
  if (!shouldScroll) {
    return;
  }

  for (const layer of background.layers) {
    layer.offset = (layer.offset + layer.speed * deltaSeconds) % world.width;
  }

  background.cloudOffset = (background.cloudOffset + 8 * deltaSeconds) % world.width;
  ground.offset = (ground.offset + groundConfig.speed * deltaSeconds) % groundConfig.stripeWidth;
}

export function renderGame(ctx: CanvasRenderingContext2D, snapshot: RenderSnapshot, groundConfig: GroundConfig): void {
  drawSky(ctx, snapshot.background, snapshot.world);
  drawClouds(ctx, snapshot.background, snapshot.world);
  drawParallax(ctx, snapshot.background, snapshot.world);
  drawPipes(ctx, snapshot.pipes, snapshot.world);
  drawGround(ctx, snapshot.world, snapshot.ground, groundConfig);
  drawBird(ctx, snapshot.bird);

  if (snapshot.state === 'playing' || snapshot.state === 'gameOver') {
    drawScore(ctx, snapshot.score, snapshot.world);
  }

  if (snapshot.state === 'ready') {
    drawReadyOverlay(ctx, snapshot.bestScore, snapshot.world);
  }

  if (snapshot.state === 'gameOver') {
    drawGameOverOverlay(ctx, snapshot.score, snapshot.bestScore, snapshot.world);
  }
}
