import { Sk8Game } from './game.js';

function boot() {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) {
    throw new Error('Missing #game-canvas element');
  }

  const game = new Sk8Game(canvas);
  game.mount();

  window.__SK8_GAME__ = game.getDebugApi();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
