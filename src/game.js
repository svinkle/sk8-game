import {
  drawSkater,
  drawObstacle,
  drawFinishLine,
  drawHudHeart,
} from './sprites.js';
import {
  initAudio,
  playJump,
  playHurt,
  playGameOver,
  playVictory,
  playStart,
  playGrindTick,
  playTrickStart,
  playTrickLand,
  toggleMute,
  isMuted,
} from './audio.js';
import { drawCityBackground } from './background.js';
import {
  LOGICAL_WIDTH,
  LOGICAL_HEIGHT,
  GROUND_Y,
  FINISH_X,
  LEVEL_LENGTH,
  createLevelObstacles,
} from './level.js';

export const STATES = Object.freeze({
  TITLE: 'TITLE',
  PLAYING: 'PLAYING',
  HURT: 'HURT',
  VICTORY: 'VICTORY',
  GAME_OVER: 'GAME_OVER',
});

export const PHYSICS = Object.freeze({
  BASE_SPEED: 78,
  FAST_SPEED: 114,
  SLOW_SPEED: 46,
  JUMP_VEL: -205,
  GRAVITY: 560,
  COYOTE_TIME: 0.08,
  JUMP_BUFFER_TIME: 0.1,
  HURT_DURATION: 1.1,
  INVULN_DURATION: 1.5,
  MAX_LIVES: 3,
  SKATER_SCREEN_X: 72,
  DOG_ACTIVATE_MARGIN: 40,
});

// Crisp 5x7 8-bit bitmap font (each row is 5 bits, MSB on left)
const FONT_5X7 = {
  A: [0x0e, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  B: [0x1e, 0x11, 0x11, 0x1e, 0x11, 0x11, 0x1e],
  C: [0x0e, 0x11, 0x10, 0x10, 0x10, 0x11, 0x0e],
  D: [0x1c, 0x12, 0x11, 0x11, 0x11, 0x12, 0x1c],
  E: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x1f],
  F: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x10],
  G: [0x0e, 0x11, 0x10, 0x17, 0x11, 0x11, 0x0f],
  H: [0x11, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  I: [0x0e, 0x04, 0x04, 0x04, 0x04, 0x04, 0x0e],
  J: [0x07, 0x02, 0x02, 0x02, 0x12, 0x12, 0x0c],
  K: [0x11, 0x12, 0x14, 0x18, 0x14, 0x12, 0x11],
  L: [0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x1f],
  M: [0x11, 0x1b, 0x15, 0x15, 0x11, 0x11, 0x11],
  N: [0x11, 0x19, 0x15, 0x13, 0x11, 0x11, 0x11],
  O: [0x0e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  P: [0x1e, 0x11, 0x11, 0x1e, 0x10, 0x10, 0x10],
  Q: [0x0e, 0x11, 0x11, 0x11, 0x15, 0x12, 0x0d],
  R: [0x1e, 0x11, 0x11, 0x1e, 0x14, 0x12, 0x11],
  S: [0x0f, 0x10, 0x10, 0x0e, 0x01, 0x01, 0x1e],
  T: [0x1f, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  U: [0x11, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  V: [0x11, 0x11, 0x11, 0x11, 0x11, 0x0a, 0x04],
  W: [0x11, 0x11, 0x11, 0x15, 0x15, 0x1b, 0x11],
  X: [0x11, 0x11, 0x0a, 0x04, 0x0a, 0x11, 0x11],
  Y: [0x11, 0x11, 0x0a, 0x04, 0x04, 0x04, 0x04],
  Z: [0x1f, 0x01, 0x02, 0x04, 0x08, 0x10, 0x1f],
  0: [0x0e, 0x11, 0x13, 0x15, 0x19, 0x11, 0x0e],
  1: [0x04, 0x0c, 0x04, 0x04, 0x04, 0x04, 0x0e],
  2: [0x0e, 0x11, 0x01, 0x06, 0x08, 0x10, 0x1f],
  3: [0x1e, 0x01, 0x01, 0x0e, 0x01, 0x01, 0x1e],
  4: [0x02, 0x06, 0x0a, 0x12, 0x1f, 0x02, 0x02],
  5: [0x1f, 0x10, 0x1e, 0x01, 0x01, 0x11, 0x0e],
  6: [0x0e, 0x10, 0x1e, 0x11, 0x11, 0x11, 0x0e],
  7: [0x1f, 0x01, 0x02, 0x04, 0x08, 0x08, 0x08],
  8: [0x0e, 0x11, 0x11, 0x0e, 0x11, 0x11, 0x0e],
  9: [0x0e, 0x11, 0x11, 0x0f, 0x01, 0x02, 0x1c],
  '!': [0x04, 0x04, 0x04, 0x04, 0x04, 0x00, 0x04],
  '?': [0x0e, 0x11, 0x01, 0x06, 0x04, 0x00, 0x04],
  '/': [0x01, 0x02, 0x02, 0x04, 0x08, 0x08, 0x10],
  ':': [0x00, 0x04, 0x04, 0x00, 0x04, 0x04, 0x00],
  '-': [0x00, 0x00, 0x00, 0x1f, 0x00, 0x00, 0x00],
  '%': [0x19, 0x19, 0x02, 0x04, 0x08, 0x13, 0x13],
  '.': [0x00, 0x00, 0x00, 0x00, 0x00, 0x0c, 0x0c],
  '>': [0x10, 0x08, 0x04, 0x02, 0x04, 0x08, 0x10],
  '<': [0x02, 0x04, 0x08, 0x10, 0x08, 0x04, 0x02],
  '(': [0x02, 0x04, 0x08, 0x08, 0x08, 0x04, 0x02],
  ')': [0x08, 0x04, 0x02, 0x02, 0x02, 0x04, 0x08],
  '+': [0x00, 0x04, 0x04, 0x1f, 0x04, 0x04, 0x00],
  ' ': [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
};

function measurePixelText(text, scale = 1) {
  if (!text) return 0;
  return (text.length * 6 - 1) * scale;
}

function drawPixelText(ctx, text, x, y, opts = {}) {
  const {
    color = '#ffffff',
    shadow = null,
    scale = 1,
    align = 'left',
  } = opts;
  const upper = String(text).toUpperCase();
  const totalWidth = measurePixelText(upper, scale);

  let startX = Math.round(x);
  if (align === 'center') {
    startX = Math.round(x - totalWidth / 2);
  } else if (align === 'right') {
    startX = Math.round(x - totalWidth);
  }
  const startY = Math.round(y);

  const renderGlyphs = (fill, ox, oy) => {
    ctx.fillStyle = fill;
    for (let i = 0; i < upper.length; i++) {
      const glyph = FONT_5X7[upper[i]] || FONT_5X7[' '];
      const gx = startX + i * 6 * scale + ox;
      for (let row = 0; row < 7; row++) {
        const bits = glyph[row];
        if (!bits) continue;
        for (let col = 0; col < 5; col++) {
          if (bits & (1 << (4 - col))) {
            ctx.fillRect(gx + col * scale, startY + row * scale + oy, scale, scale);
          }
        }
      }
    }
  };

  if (shadow) {
    renderGlyphs(shadow, scale, scale);
  }
  renderGlyphs(color, 0, 0);
}

const CONFETTI_COLORS = [
  '#ff4d6d',
  '#ffe270',
  '#5ee7ff',
  '#7bff7b',
  '#ff9f43',
  '#d28cff',
];

const SPARK_COLORS = ['#ffffff', '#fff066', '#ff9922', '#ff4422'];

export class Sk8Game {
  constructor(displayCanvas) {
    this.displayCanvas = displayCanvas;
    this.displayCtx = displayCanvas.getContext('2d');

    // Offscreen 320x180 logical pixel buffer for crisp 4x integer scaling
    this.bufferCanvas = document.createElement('canvas');
    this.bufferCanvas.width = LOGICAL_WIDTH;
    this.bufferCanvas.height = LOGICAL_HEIGHT;
    this.ctx = this.bufferCanvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.displayCtx.imageSmoothingEnabled = false;

    this.state = STATES.TITLE;
    this.frameTime = 0;
    this.lastTimestamp = 0;
    this.rafId = null;

    this.keys = {
      left: false,
      right: false,
      jump: false,
    };

    // World / player state
    this.cameraX = 0;
    this.titleScrollX = 0;
    this.playerX = PHYSICS.SKATER_SCREEN_X;
    this.playerY = GROUND_Y;
    this.playerVy = 0;
    this.onGround = true;
    this.onRail = null;
    this.speed = PHYSICS.BASE_SPEED;
    this.lives = PHYSICS.MAX_LIVES;
    this.invulnTimer = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    // Rail grinding & mid-air trick state
    this.sparks = [];
    this.grindSoundTimer = 0;
    this.activeTrick = null;
    this.trickTimer = 0;
    this.TRICK_DURATION = 0.34;
    this.lastTrick = null;
    this.callouts = [];

    // Scoring state
    this.score = 0;
    this.grindScoreAccum = 0;
    this.heartBonus = 0;

    // Hurt / victory animation state
    this.hurtTimer = 0;
    this.hurtElapsed = 0;
    this.boardOffsetX = 0;
    this.boardOffsetY = 0;
    this.boardVx = 0;
    this.screenShake = 0;

    this.victoryPhase = 'jump';
    this.victoryTimer = 0;
    this.confetti = [];
    this.dust = [];

    this.obstacles = createLevelObstacles();

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onBlur = this._handleBlur.bind(this);
    this._loop = this._tick.bind(this);
  }

  mount() {
    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this.displayCanvas.addEventListener('pointerdown', this._onPointerDown);

    this.lastTimestamp = performance.now();
    this.render();
    this.rafId = requestAnimationFrame(this._loop);
  }

  unmount() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    this.displayCanvas.removeEventListener('pointerdown', this._onPointerDown);
  }

  startGame() {
    initAudio();
    playStart();

    this.state = STATES.PLAYING;
    this.playerX = PHYSICS.SKATER_SCREEN_X;
    this.playerY = GROUND_Y;
    this.playerVy = 0;
    this.onGround = true;
    this.onRail = null;
    this.speed = PHYSICS.BASE_SPEED;
    this.cameraX = 0;
    this.lives = PHYSICS.MAX_LIVES;
    this.invulnTimer = 0;
    this.coyoteTimer = PHYSICS.COYOTE_TIME;
    this.jumpBufferTimer = 0;

    this.sparks = [];
    this.grindSoundTimer = 0;
    this.activeTrick = null;
    this.trickTimer = 0;
    this.lastTrick = null;
    this.callouts = [];

    this.score = 0;
    this.grindScoreAccum = 0;
    this.heartBonus = 0;

    this.hurtTimer = 0;
    this.hurtElapsed = 0;
    this.boardOffsetX = 0;
    this.boardOffsetY = 0;
    this.boardVx = 0;
    this.screenShake = 0;

    this.victoryPhase = 'jump';
    this.victoryTimer = 0;
    this.confetti = [];
    this.dust = [];

    this.obstacles = createLevelObstacles();
  }

  _handleBlur() {
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
  }

  _handlePointerDown() {
    initAudio();
    if (
      this.state === STATES.TITLE ||
      this.state === STATES.GAME_OVER ||
      this.state === STATES.VICTORY
    ) {
      this.startGame();
      return;
    }
    if (this.state === STATES.PLAYING) {
      this.jumpBufferTimer = PHYSICS.JUMP_BUFFER_TIME;
    }
  }

  _handleKeyDown(e) {
    const code = e.code;
    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space'
    ) {
      e.preventDefault();
    }

    initAudio();

    if (code === 'KeyM' && !e.repeat) {
      toggleMute();
      return;
    }

    if (code === 'ArrowLeft' || code === 'KeyA') {
      this.keys.left = true;
    }
    if (code === 'ArrowRight' || code === 'KeyD') {
      this.keys.right = true;
    }

    const isJumpKey = code === 'ArrowUp' || code === 'Space' || code === 'KeyW';
    const isConfirmKey = code === 'Enter' || code === 'Space';

    if (this.state === STATES.TITLE) {
      if ((isConfirmKey || isJumpKey) && !e.repeat) {
        this.startGame();
      }
      return;
    }

    if (this.state === STATES.GAME_OVER || this.state === STATES.VICTORY) {
      if (isConfirmKey && !e.repeat) {
        this.startGame();
      }
      return;
    }

    if (isJumpKey) {
      if (!e.repeat) {
        this.jumpBufferTimer = PHYSICS.JUMP_BUFFER_TIME;
      }
      this.keys.jump = true;
    }

    if (
      (code === 'ArrowDown' || code === 'KeyS') &&
      !e.repeat &&
      this.state === STATES.PLAYING &&
      !this.onGround &&
      !this.onRail &&
      !this.activeTrick
    ) {
      this.activeTrick = Math.random() < 0.5 ? 'kickflip' : 'pop_shove_it';
      this.trickTimer = this.TRICK_DURATION;
      playTrickStart();
    }
  }

  _handleKeyUp(e) {
    const code = e.code;
    if (code === 'ArrowLeft' || code === 'KeyA') {
      this.keys.left = false;
    }
    if (code === 'ArrowRight' || code === 'KeyD') {
      this.keys.right = false;
    }
    if (code === 'ArrowUp' || code === 'Space' || code === 'KeyW') {
      this.keys.jump = false;
    }
  }

  _tick(timestamp) {
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;
    const dt = Math.max(0, Math.min(rawDt, 0.05));

    this.update(dt);
    this.render();

    this.rafId = requestAnimationFrame(this._loop);
  }

  update(dt) {
    this.frameTime += dt;

    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - dt);
    }

    this._updateDust(dt);
    this._updateSparks(dt);
    this._updateCallouts(dt);

    switch (this.state) {
      case STATES.TITLE:
        this.titleScrollX += 26 * dt;
        break;
      case STATES.PLAYING:
        this._updatePlaying(dt);
        break;
      case STATES.HURT:
        this._updateHurt(dt);
        break;
      case STATES.VICTORY:
        this._updateVictory(dt);
        break;
      case STATES.GAME_OVER:
        // Keep fallen skater visible on screen
        break;
    }
  }

  _updatePlaying(dt) {
    const prevPlayerY = this.playerY;

    let targetSpeed = PHYSICS.BASE_SPEED;
    if (this.keys.right && !this.keys.left) {
      targetSpeed = PHYSICS.FAST_SPEED;
    } else if (this.keys.left && !this.keys.right) {
      targetSpeed = PHYSICS.SLOW_SPEED;
    }

    const blend = Math.min(1, 14 * dt);
    this.speed += (targetSpeed - this.speed) * blend;

    this.playerX += this.speed * dt;
    this.cameraX = Math.max(
      0,
      Math.min(LEVEL_LENGTH - LOGICAL_WIDTH, this.playerX - PHYSICS.SKATER_SCREEN_X)
    );

    // Maintain or exit active rail grind
    if (this.onRail !== null) {
      if (this.playerX - 6 > this.onRail.x + this.onRail.width) {
        this.onRail = null;
        this.onGround = false;
        this.coyoteTimer = PHYSICS.COYOTE_TIME;
      } else {
        this.playerY = this.onRail.y;
        this.playerVy = 0;
        this.grindScoreAccum += 10 * dt;
        if (this.grindScoreAccum >= 1) {
          const pts = Math.floor(this.grindScoreAccum);
          this.score += pts;
          this.grindScoreAccum -= pts;
        }
        const playerScreenX = this.playerX - this.cameraX;
        this._spawnSparks(playerScreenX, this.playerY - 1, 2);
        this.grindSoundTimer -= dt;
        if (this.grindSoundTimer <= 0) {
          playGrindTick();
          this.grindSoundTimer = 0.08;
        }
      }
    }

    // Coyote time & jump buffer
    if (this.onGround || this.onRail) {
      this.coyoteTimer = PHYSICS.COYOTE_TIME;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      const wasOnRail = this.onRail !== null;
      this.playerVy = PHYSICS.JUMP_VEL;
      this.onGround = false;
      this.onRail = null;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      playJump();
      if (wasOnRail) {
        this._spawnSparks(this.playerX - this.cameraX, this.playerY - 1, 6);
      } else {
        this._spawnDust(this.playerX - this.cameraX, GROUND_Y, 5);
      }
    }

    // Update active mid-air trick
    if (this.activeTrick !== null && !this.onGround && !this.onRail) {
      this.trickTimer -= dt;
      if (this.trickTimer <= 0) {
        const completedTrick = this.activeTrick;
        this.lastTrick = completedTrick;
        this.activeTrick = null;
        this.trickTimer = 0;
        this.score += 25;
        playTrickLand();
        this._spawnCallout(
          completedTrick === 'kickflip' ? 'KICKFLIP! +25' : 'POP SHOVE-IT! +25',
          this.playerX - this.cameraX,
          this.playerY - 28,
          '#ffe270'
        );
      }
    }

    // Vertical physics & landing (rail top or street ground)
    if (!this.onRail && (!this.onGround || this.playerVy !== 0)) {
      this.playerVy += PHYSICS.GRAVITY * dt;
      this.playerY += this.playerVy * dt;

      // Landing on top of a low rail to grind
      if (this.playerVy >= 0) {
        for (let i = 0; i < this.obstacles.length; i++) {
          const obs = this.obstacles[i];
          if (obs.type !== 'rail' || obs.hit) continue;
          const railTopY = obs.y;
          const overlapsRailX =
            this.playerX + 6 >= obs.x && this.playerX - 6 <= obs.x + obs.width;
          if (overlapsRailX && prevPlayerY <= railTopY + 7 && this.playerY >= railTopY) {
            this.playerY = railTopY;
            this.playerVy = 0;

            if (this.activeTrick !== null && this.trickTimer > 0) {
              this.activeTrick = null;
              this.trickTimer = 0;
              this._spawnCallout(
                'BAILED!',
                this.playerX - this.cameraX,
                railTopY - 26,
                '#ff4d6d'
              );
              this.triggerHurt(obs);
              return;
            }

            this.onRail = obs;
            this.onGround = false;
            this.coyoteTimer = PHYSICS.COYOTE_TIME;
            playGrindTick();
            this.grindSoundTimer = 0.08;
            this._spawnSparks(this.playerX - this.cameraX, railTopY - 1, 6);
            this._spawnCallout(
              'GRIND!',
              this.playerX - this.cameraX,
              railTopY - 28,
              '#5ee7ff'
            );
            break;
          }
        }
      }

      if (!this.onRail && this.playerY >= GROUND_Y) {
        this.playerY = GROUND_Y;
        this.playerVy = 0;
        const wasAirborne = !this.onGround;
        this.onGround = true;

        if (this.activeTrick !== null && this.trickTimer > 0) {
          this.activeTrick = null;
          this.trickTimer = 0;
          this._spawnCallout(
            'BAILED!',
            this.playerX - this.cameraX,
            GROUND_Y - 26,
            '#ff4d6d'
          );
          this.triggerHurt(null);
          return;
        }

        if (wasAirborne) {
          this._spawnDust(this.playerX - this.cameraX, GROUND_Y, 4);
        }
      }
    }

    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    }

    // Update running dogs & other active obstacles
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.type === 'dog' && !obs.active) {
        if (obs.x - this.cameraX < LOGICAL_WIDTH + PHYSICS.DOG_ACTIVATE_MARGIN) {
          obs.active = true;
        }
      }
      if (obs.active && obs.vx !== 0) {
        obs.x += obs.vx * dt;
      }
    }

    // Collision check (forgiving hitbox around skater feet & lower body)
    if (this.invulnTimer <= 0) {
      const px1 = this.playerX - 5;
      const px2 = this.playerX + 5;
      const py1 = this.playerY - 20;
      const py2 = this.playerY - 1;

      for (let i = 0; i < this.obstacles.length; i++) {
        const obs = this.obstacles[i];
        if (obs.hit) continue;

        if (obs.type === 'rail') {
          if (this.onRail === obs) continue;
          // Only trigger rail side collision when hitting from below the top bar
          if (prevPlayerY <= obs.y + 6) continue;
        }

        const hb = obs.hitbox || { ox: 2, oy: 2, w: obs.width - 4, h: obs.height - 2 };
        const ox1 = obs.x + hb.ox;
        const oy1 = obs.y + hb.oy;
        const ox2 = ox1 + hb.w;
        const oy2 = oy1 + hb.h;

        if (px1 < ox2 && px2 > ox1 && py1 < oy2 && py2 > oy1) {
          this.triggerHurt(obs);
          return;
        }
      }
    }

    // Obstacle cleared cleanly (+15 points)
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.hit && !obs.scored && this.playerX > obs.x + obs.width) {
        obs.scored = true;
        this.score += 15;
        this._spawnCallout(
          '+15',
          this.playerX - this.cameraX,
          this.playerY - 36,
          '#7bff7b'
        );
      }
    }

    // Check finish line crossing
    if (this.playerX >= FINISH_X) {
      this._enterVictory();
    }
  }

  triggerHurt(obstacle = null) {
    if (obstacle) {
      obstacle.hit = true;
    }
    this.lives = Math.max(0, this.lives - 1);
    playHurt();

    this.state = STATES.HURT;
    this.onRail = null;
    this.activeTrick = null;
    this.trickTimer = 0;
    this.hurtTimer = PHYSICS.HURT_DURATION;
    this.hurtElapsed = 0;
    this.boardOffsetX = 5;
    this.boardOffsetY = 0;
    this.boardVx = Math.max(58, this.speed * 0.85);
    this.screenShake = 0.22;
    this.jumpBufferTimer = 0;
    this._spawnDust(this.playerX - this.cameraX, GROUND_Y, 7);
  }

  triggerObstacleHit(obstacle = null) {
    this.triggerHurt(obstacle);
  }

  _updateHurt(dt) {
    this.hurtTimer -= dt;
    this.hurtElapsed += dt;

    // Decelerate scroll smoothly to a stop
    this.speed = Math.max(0, this.speed - 190 * dt);
    this.playerX += this.speed * 0.35 * dt;
    this.cameraX = Math.max(
      0,
      Math.min(LEVEL_LENGTH - LOGICAL_WIDTH, this.playerX - PHYSICS.SKATER_SCREEN_X)
    );

    // Bring skater down onto the street if hit mid-air
    if (this.playerY < GROUND_Y) {
      this.playerVy = Math.max(this.playerVy, 40) + PHYSICS.GRAVITY * dt;
      this.playerY = Math.min(GROUND_Y, this.playerY + this.playerVy * dt);
    }

    // Skateboard tumbles forward away from skater
    this.boardOffsetX += this.boardVx * dt;
    this.boardVx = Math.max(0, this.boardVx - 95 * dt);
    const bounceDecay = Math.max(0, 1 - this.hurtElapsed * 1.4);
    this.boardOffsetY = -Math.round(Math.abs(Math.sin(this.hurtElapsed * 14)) * 5 * bounceDecay);

    if (this.hurtTimer <= 0) {
      if (this.lives <= 0) {
        this.state = STATES.GAME_OVER;
        this.playerY = GROUND_Y;
        this.boardOffsetY = 0;
        playGameOver();
      } else {
        this.state = STATES.PLAYING;
        this.invulnTimer = PHYSICS.INVULN_DURATION;
        this.playerY = GROUND_Y;
        this.playerVy = 0;
        this.onGround = true;
        this.onRail = null;
        this.activeTrick = null;
        this.trickTimer = 0;
        this.speed = PHYSICS.BASE_SPEED * 0.75;
        this.boardOffsetX = 0;
        this.boardOffsetY = 0;
        this.boardVx = 0;
      }
    }
  }

  _enterVictory() {
    playVictory();
    this.state = STATES.VICTORY;
    this.onRail = null;
    this.activeTrick = null;
    this.trickTimer = 0;

    if (this.lives >= 3) {
      this.heartBonus = 50;
    } else if (this.lives === 2) {
      this.heartBonus = 25;
    } else if (this.lives === 1) {
      this.heartBonus = 10;
    } else {
      this.heartBonus = 0;
    }
    this.score += this.heartBonus;

    this.victoryPhase = 'jump';
    this.victoryTimer = 0;
    this.playerY = GROUND_Y;
    this.playerVy = -195;
    this.onGround = false;
    this.boardOffsetX = 0;
    this.boardOffsetY = 0;
    this.boardVx = Math.max(62, this.speed * 0.72);
    this._spawnConfetti();
  }

  _updateVictory(dt) {
    this.victoryTimer += dt;

    // Skateboard coasts forward to a stop near the skater
    if (this.boardVx > 0 && this.boardOffsetX < 38) {
      this.boardOffsetX = Math.min(38, this.boardOffsetX + this.boardVx * dt);
      this.boardVx = Math.max(0, this.boardVx - 95 * dt);
    }

    if (this.victoryPhase === 'jump') {
      this.playerVy += PHYSICS.GRAVITY * 0.85 * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerY >= GROUND_Y) {
        this.playerY = GROUND_Y;
        this.playerVy = 0;
        this.onGround = true;
        this.victoryPhase = 'pose';
        this._spawnDust(this.playerX - this.cameraX, GROUND_Y, 6);
      }
    }

    // Update confetti
    for (let i = 0; i < this.confetti.length; i++) {
      const p = this.confetti[i];
      p.x += (p.vx + Math.sin(this.victoryTimer * 4 + p.phase) * 14) * dt;
      p.y += p.vy * dt;
      if (p.y > LOGICAL_HEIGHT + 6) {
        p.y = -4 - (i % 12);
        p.x = (p.x + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      }
    }
  }

  _spawnConfetti() {
    this.confetti = [];
    for (let i = 0; i < 48; i++) {
      this.confetti.push({
        x: (i * 23 + 11) % LOGICAL_WIDTH,
        y: -((i * 17) % 110),
        vx: ((i % 5) - 2) * 8,
        vy: 28 + (i % 6) * 8,
        size: i % 3 === 0 ? 3 : 2,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        phase: i * 0.7,
      });
    }
  }

  _spawnDust(screenX, y, count) {
    for (let i = 0; i < count; i++) {
      this.dust.push({
        x: screenX + (i - count / 2) * 2,
        y: y - 1 - (i % 2),
        vx: -18 - (i % 4) * 10,
        vy: -14 - (i % 3) * 9,
        life: 0.28 + (i % 3) * 0.06,
        maxLife: 0.34,
      });
    }
  }

  _updateDust(dt) {
    for (let i = this.dust.length - 1; i >= 0; i--) {
      const p = this.dust[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.dust.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 65 * dt;
    }
  }

  _spawnSparks(screenX, y, count) {
    for (let i = 0; i < count; i++) {
      const life = 0.18 + Math.random() * 0.2;
      this.sparks.push({
        x: screenX + (Math.random() * 8 - 4),
        y: y + (Math.random() * 2 - 1),
        vx: -(36 + Math.random() * 64),
        vy: -(24 + Math.random() * 48),
        life,
        maxLife: life,
        size: Math.random() < 0.45 ? 2 : 1,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      });
    }
  }

  _updateSparks(dt) {
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 170 * dt;
    }
  }

  _spawnCallout(text, screenX, y, color = '#ffe270') {
    const halfW = Math.max(36, Math.ceil(measurePixelText(text, 1) / 2) + 4);
    const clampedX = Math.max(halfW, Math.min(LOGICAL_WIDTH - halfW, screenX));
    this.callouts.push({
      text,
      x: clampedX,
      y: Math.max(26, y),
      vy: -22,
      life: 0.78,
      maxLife: 0.78,
      color,
    });
  }

  _updateCallouts(dt) {
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      if (c.life <= 0) {
        this.callouts.splice(i, 1);
        continue;
      }
      c.y += c.vy * dt;
      c.vy *= Math.max(0, 1 - 1.8 * dt);
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.save();

    // Subtle impact screen shake during early hurt state
    if (this.screenShake > 0) {
      const mag = Math.ceil((this.screenShake / 0.22) * 2);
      const sx = Math.round(Math.sin(this.frameTime * 75) * mag);
      const sy = Math.round(Math.cos(this.frameTime * 60) * mag);
      ctx.translate(sx, sy);
    }

    const activeCameraX = this.state === STATES.TITLE ? this.titleScrollX : this.cameraX;

    // 1. Multi-layer parallax 8-bit city backdrop
    drawCityBackground(
      ctx,
      activeCameraX,
      this.frameTime,
      LOGICAL_WIDTH,
      LOGICAL_HEIGHT,
      GROUND_Y
    );

    if (this.state === STATES.TITLE) {
      // Attract mode skater cruising along the street
      drawSkater(ctx, 'riding', PHYSICS.SKATER_SCREEN_X, GROUND_Y, this.frameTime);
      this._renderTitleOverlay(ctx);
    } else {
      // 2. Finish line
      const finishScreenX = FINISH_X - this.cameraX;
      if (finishScreenX > -48 && finishScreenX < LOGICAL_WIDTH + 48) {
        drawFinishLine(ctx, finishScreenX, GROUND_Y, this.frameTime);
      }

      // 3. Obstacles
      for (let i = 0; i < this.obstacles.length; i++) {
        const obs = this.obstacles[i];
        const screenX = obs.x - this.cameraX;
        if (screenX + obs.width < -24 || screenX > LOGICAL_WIDTH + 24) continue;
        drawObstacle(ctx, obs, screenX, this.frameTime);
      }

      // 4. Dust puffs
      for (let i = 0; i < this.dust.length; i++) {
        const p = this.dust[i];
        ctx.fillStyle = p.life > 0.14 ? '#f2ece1' : '#b7b2a8';
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
      }

      // 5. Skater
      this._renderSkater(ctx);

      // 5b. Rail grind sparks
      for (let i = 0; i < this.sparks.length; i++) {
        const s = this.sparks[i];
        ctx.fillStyle = s.life > s.maxLife * 0.55 ? s.color : '#ff7722';
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
      }

      // 5c. Floating 8-bit trick / grind / bail callouts
      for (let i = 0; i < this.callouts.length; i++) {
        const c = this.callouts[i];
        if (c.life < 0.16 && Math.floor(c.life * 28) % 2 === 0) continue;
        drawPixelText(ctx, c.text, c.x, c.y, {
          align: 'center',
          color: c.color,
          shadow: '#090d1a',
        });
      }

      // 6. Victory confetti
      if (this.state === STATES.VICTORY) {
        for (let i = 0; i < this.confetti.length; i++) {
          const p = this.confetti[i];
          ctx.fillStyle = p.color;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }
      }

      // 7. HUD
      this._renderHud(ctx);

      // 8. State overlays
      if (this.state === STATES.GAME_OVER) {
        this._renderGameOverOverlay(ctx);
      } else if (this.state === STATES.VICTORY) {
        this._renderVictoryOverlay(ctx);
      }
    }

    ctx.restore();

    // Blit 320x180 logical buffer to 1280x720 display canvas at exact 4x nearest-neighbor
    this.displayCtx.imageSmoothingEnabled = false;
    this.displayCtx.clearRect(0, 0, this.displayCanvas.width, this.displayCanvas.height);
    this.displayCtx.drawImage(
      this.bufferCanvas,
      0,
      0,
      LOGICAL_WIDTH,
      LOGICAL_HEIGHT,
      0,
      0,
      this.displayCanvas.width,
      this.displayCanvas.height
    );
  }

  _renderSkater(ctx) {
    const screenX = Math.round(this.playerX - this.cameraX);
    const screenY = Math.round(this.playerY);

    if (this.state === STATES.HURT || this.state === STATES.GAME_OVER) {
      drawSkater(ctx, 'hurt', screenX, screenY, this.frameTime, {
        boardOffsetX: Math.round(this.boardOffsetX),
        boardOffsetY: Math.round(this.boardOffsetY),
      });
      return;
    }

    if (this.state === STATES.VICTORY) {
      const spriteState = this.victoryPhase === 'jump' ? 'victory_jump' : 'victory_pose';
      drawSkater(ctx, spriteState, screenX, screenY, this.frameTime, {
        boardOffsetX: Math.round(this.boardOffsetX),
        boardY: GROUND_Y,
      });
      return;
    }

    if (this.onRail !== null) {
      drawSkater(ctx, 'grinding', screenX, screenY, this.frameTime, {
        flash: this.invulnTimer > 0,
      });
      return;
    }

    if (this.activeTrick !== null) {
      const trickProgress = Math.max(
        0,
        Math.min(1, 1 - this.trickTimer / this.TRICK_DURATION)
      );
      drawSkater(ctx, this.activeTrick, screenX, screenY, this.frameTime, {
        flash: this.invulnTimer > 0,
        trickProgress,
      });
      return;
    }

    const spriteState = this.onGround ? 'riding' : 'jumping';
    drawSkater(ctx, spriteState, screenX, screenY, this.frameTime, {
      flash: this.invulnTimer > 0,
    });
  }

  _renderHud(ctx) {
    // Subtle dark translucent top strip so HUD is always readable against bright sky
    ctx.fillStyle = 'rgba(11, 15, 29, 0.72)';
    ctx.fillRect(0, 0, LOGICAL_WIDTH, 20);
    ctx.fillStyle = '#29355c';
    ctx.fillRect(0, 20, LOGICAL_WIDTH, 1);

    // Top-left: 3 hearts (x = 7..37)
    for (let i = 0; i < PHYSICS.MAX_LIVES; i++) {
      drawHudHeart(ctx, 7 + i * 11, 6, i < this.lives);
    }

    // Top-left-center: Score readout (x = 48..92 for 4 digits)
    drawPixelText(ctx, 'PTS', 48, 7, { color: '#9ab0e6' });
    const scoreText = String(this.score).padStart(4, '0');
    drawPixelText(ctx, scoreText, 69, 7, {
      color: '#ffe270',
      shadow: '#090d1a',
    });

    // Top-center-right: Level progress bar with skater dot & checkered flag (x = 107..231)
    const barX = 108;
    const barY = 7;
    const barW = 116;
    const barH = 6;

    const progress = Math.max(
      0,
      Math.min(
        1,
        (this.playerX - PHYSICS.SKATER_SCREEN_X) / (FINISH_X - PHYSICS.SKATER_SCREEN_X)
      )
    );

    ctx.fillStyle = '#090d1a';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = '#202b4a';
    ctx.fillRect(barX, barY, barW, barH);

    const fillW = Math.round(barW * progress);
    if (fillW > 0) {
      ctx.fillStyle = '#3ad6ff';
      ctx.fillRect(barX, barY, fillW, barH);
      ctx.fillStyle = '#9bf0ff';
      ctx.fillRect(barX, barY, fillW, 2);
    }

    // Skater dot on progress bar
    const dotX = Math.round(barX + fillW);
    ctx.fillStyle = '#ffe270';
    ctx.fillRect(Math.max(barX, Math.min(barX + barW - 2, dotX - 1)), barY - 1, 3, barH + 2);

    // Tiny checkered finish flag at right end of bar
    const flagX = barX + barW + 3;
    ctx.fillStyle = '#d8e1ff';
    ctx.fillRect(flagX, barY - 2, 1, 9);
    for (let fy = 0; fy < 4; fy++) {
      for (let fx = 0; fx < 4; fx++) {
        ctx.fillStyle = (fx + fy) % 2 === 0 ? '#ffffff' : '#111626';
        ctx.fillRect(flagX + 1 + fx, barY - 2 + fy, 1, 1);
      }
    }

    // Top-right: Speed chevron gauge + Mute indicator
    let speedBars = 2;
    let speedColor = '#5ee7ff';
    if (this.speed > PHYSICS.BASE_SPEED + 12) {
      speedBars = 3;
      speedColor = '#7bff7b';
    } else if (this.speed < PHYSICS.BASE_SPEED - 12) {
      speedBars = 1;
      speedColor = '#ffe270';
    }

    const gaugeX = 244;
    drawPixelText(ctx, 'SPD', gaugeX, 7, { color: '#9ab0e6' });
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < speedBars ? speedColor : '#283354';
      ctx.fillRect(gaugeX + 20 + i * 4, 11 - i * 2, 3, 3 + i * 2);
    }

    // Mute badge
    const muted = isMuted();
    const muteX = 282;
    ctx.fillStyle = muted ? '#4b2333' : '#1d2d4a';
    ctx.fillRect(muteX, 5, 32, 11);
    ctx.fillStyle = muted ? '#ff6b8b' : '#5ee7ff';
    ctx.fillRect(muteX, 5, 32, 1);
    drawPixelText(ctx, muted ? 'MUTE' : 'M:ON', muteX + 16, 7, {
      align: 'center',
      color: muted ? '#ff8fa8' : '#d8f6ff',
    });
  }

  _renderTitleOverlay(ctx) {
    // Retro arcade title panel
    ctx.fillStyle = 'rgba(10, 14, 28, 0.78)';
    ctx.fillRect(42, 20, 236, 94);
    ctx.fillStyle = '#5ee7ff';
    ctx.fillRect(42, 20, 236, 2);
    ctx.fillRect(42, 112, 236, 2);
    ctx.fillRect(42, 20, 2, 94);
    ctx.fillRect(276, 20, 2, 94);

    drawPixelText(ctx, 'SK8 CITY', LOGICAL_WIDTH / 2, 30, {
      align: 'center',
      scale: 2,
      color: '#ffe270',
      shadow: '#c93b5b',
    });

    drawPixelText(ctx, '8-BIT STREET SKATEBOARDING', LOGICAL_WIDTH / 2, 50, {
      align: 'center',
      color: '#5ee7ff',
      shadow: '#0c1328',
    });

    // Blinking start prompt
    if (Math.floor(this.frameTime * 2.4) % 2 === 0) {
      drawPixelText(ctx, 'PRESS ENTER / SPACE OR CLICK', LOGICAL_WIDTH / 2, 68, {
        align: 'center',
        color: '#ffffff',
        shadow: '#111626',
      });
    }

    drawPixelText(ctx, 'UP:JUMP  DN:TRICK  L/R:SPEED  M:MUTE', LOGICAL_WIDTH / 2, 86, {
      align: 'center',
      color: '#b5c4f0',
    });
    drawPixelText(ctx, 'GRIND RAILS! 3 FALLS = OUT!', LOGICAL_WIDTH / 2, 98, {
      align: 'center',
      color: '#ff9f6b',
    });
  }

  _renderGameOverOverlay(ctx) {
    ctx.fillStyle = 'rgba(10, 8, 18, 0.72)';
    ctx.fillRect(46, 30, 228, 88);
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(46, 30, 228, 2);
    ctx.fillRect(46, 116, 228, 2);
    ctx.fillRect(46, 30, 2, 88);
    ctx.fillRect(272, 30, 2, 88);

    drawPixelText(ctx, 'GAME OVER', LOGICAL_WIDTH / 2, 38, {
      align: 'center',
      scale: 2,
      color: '#ff4d6d',
      shadow: '#2b0915',
    });

    drawPixelText(ctx, `FINAL SCORE: ${this.score}`, LOGICAL_WIDTH / 2, 59, {
      align: 'center',
      color: '#ffe270',
      shadow: '#090d1a',
    });

    const pct = Math.min(
      99,
      Math.max(
        0,
        Math.round(
          ((this.playerX - PHYSICS.SKATER_SCREEN_X) / (FINISH_X - PHYSICS.SKATER_SCREEN_X)) * 100
        )
      )
    );
    drawPixelText(ctx, `DISTANCE: ${pct}%`, LOGICAL_WIDTH / 2, 71, {
      align: 'center',
      color: '#b5c4f0',
    });

    if (Math.floor(this.frameTime * 2.5) % 2 === 0) {
      drawPixelText(ctx, 'PRESS ENTER / SPACE OR CLICK', LOGICAL_WIDTH / 2, 88, {
        align: 'center',
        color: '#ffffff',
      });
      drawPixelText(ctx, 'TO RETRY', LOGICAL_WIDTH / 2, 99, {
        align: 'center',
        color: '#5ee7ff',
      });
    }
  }

  _renderVictoryOverlay(ctx) {
    ctx.fillStyle = 'rgba(10, 18, 32, 0.74)';
    ctx.fillRect(42, 26, 236, 92);
    ctx.fillStyle = '#7bff7b';
    ctx.fillRect(42, 26, 236, 2);
    ctx.fillRect(42, 116, 236, 2);
    ctx.fillRect(42, 26, 2, 92);
    ctx.fillRect(276, 26, 2, 92);

    drawPixelText(ctx, 'LEVEL COMPLETE!', LOGICAL_WIDTH / 2, 34, {
      align: 'center',
      scale: 2,
      color: '#ffe270',
      shadow: '#1e5e32',
    });

    drawPixelText(ctx, 'YOU WIN! RADICAL RUN!', LOGICAL_WIDTH / 2, 53, {
      align: 'center',
      color: '#7bff7b',
      shadow: '#0d2415',
    });

    drawPixelText(ctx, `HEART BONUS +${this.heartBonus}`, LOGICAL_WIDTH / 2, 65, {
      align: 'center',
      color: '#ff8fa8',
      shadow: '#090d1a',
    });

    drawPixelText(ctx, `FINAL SCORE: ${this.score}`, LOGICAL_WIDTH / 2, 77, {
      align: 'center',
      color: '#ffe270',
      shadow: '#090d1a',
    });

    if (Math.floor(this.frameTime * 2.5) % 2 === 0) {
      drawPixelText(ctx, 'PRESS ENTER / SPACE OR CLICK', LOGICAL_WIDTH / 2, 92, {
        align: 'center',
        color: '#ffffff',
      });
      drawPixelText(ctx, 'TO PLAY AGAIN', LOGICAL_WIDTH / 2, 103, {
        align: 'center',
        color: '#5ee7ff',
      });
    }
  }

  getDebugApi() {
    return {
      getState: () => ({
        state: this.state,
        lives: this.lives,
        score: this.score,
        heartBonus: this.heartBonus,
        playerX: this.playerX,
        playerY: this.playerY,
        playerVy: this.playerVy,
        speed: this.speed,
        onGround: this.onGround,
        grinding: Boolean(this.onRail),
        activeTrick: this.activeTrick,
        trickTimer: this.trickTimer,
        lastTrick: this.lastTrick,
        sparkCount: this.sparks.length,
        cameraX: this.cameraX,
        invulnTimer: this.invulnTimer,
        hurtTimer: this.hurtTimer,
        boardOffsetX: this.boardOffsetX,
        victoryPhase: this.victoryPhase,
        finishX: FINISH_X,
        levelLength: LEVEL_LENGTH,
        obstacleCount: this.obstacles.length,
        activeDogs: this.obstacles.filter((o) => o.type === 'dog' && o.active).length,
        muted: isMuted(),
      }),
      getObstacles: () => this.obstacles,
      start: () => this.startGame(),
      restart: () => this.startGame(),
      step: (dt) => {
        this.update(dt);
        this.render();
      },
      setPlayerX: (x) => {
        this.playerX = x;
        for (let i = 0; i < this.obstacles.length; i++) {
          const obs = this.obstacles[i];
          if (x > obs.x + obs.width) {
            obs.scored = true;
          }
        }
        this.cameraX = Math.max(
          0,
          Math.min(LEVEL_LENGTH - LOGICAL_WIDTH, this.playerX - PHYSICS.SKATER_SCREEN_X)
        );
      },
      triggerHit: () => this.triggerObstacleHit(),
      game: this,
    };
  }
}
