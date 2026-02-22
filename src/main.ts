import './style.css';
import { Game } from './game/Game';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing #app root element');
}

const shell = document.createElement('main');
shell.className = 'game-shell';

const canvas = document.createElement('canvas');
canvas.className = 'game-canvas';
canvas.setAttribute('role', 'img');
canvas.setAttribute('aria-label', 'Flappy bird clone game area');

shell.appendChild(canvas);
app.appendChild(shell);

const game = new Game(canvas);
game.start();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    game.destroy();
  });
}
