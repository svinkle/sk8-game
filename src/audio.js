// Pure Web Audio API 8-bit chiptune sound effects for SK8 GAME.
// Zero external dependencies; safely handles uninitialized or suspended AudioContext.

let audioCtx = null;
let masterGain = null;
let noiseBuffer = null;
let muted = false;

const MASTER_VOLUME = 0.25;

function getAudioContextClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

function ensureNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.5);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // 8-bit LFSR-style stepped noise feel (sample & hold every 2 samples)
  let val = 0;
  for (let i = 0; i < length; i++) {
    if (i % 2 === 0) {
      val = Math.random() * 2 - 1;
    }
    data[i] = val;
  }
  noiseBuffer = buffer;
  return buffer;
}

/**
 * Initialize or resume the Web Audio API context. Safe to call repeatedly.
 */
export function initAudio() {
  try {
    if (!audioCtx) {
      const AudioCtx = getAudioContextClass();
      if (!AudioCtx) return false;
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(muted ? 0 : MASTER_VOLUME, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      const p = audioCtx.resume();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
    return true;
  } catch {
    return false;
  }
}

function getReadyContext() {
  if (muted) return null;
  if (!audioCtx) {
    initAudio();
  }
  if (!audioCtx || !masterGain) return null;
  try {
    if (audioCtx.state === 'suspended') {
      const p = audioCtx.resume();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
    if (audioCtx.state === 'closed') return null;
    return audioCtx;
  } catch {
    return null;
  }
}

function scheduleTone(ctx, { type = 'square', freq, endFreq = null, start, duration, gain = 0.5 }) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
  }

  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(env);
  env.connect(masterGain);

  osc.start(start);
  osc.stop(start + duration + 0.01);
}

function scheduleNoise(ctx, { start, duration, gain = 0.45, filterFreq = 1800 }) {
  const src = ctx.createBufferSource();
  src.buffer = ensureNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(filterFreq, start);
  filter.Q.setValueAtTime(1.2, start);

  const env = ctx.createGain();
  env.gain.setValueAtTime(gain, start);
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  src.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  src.start(start);
  src.stop(start + duration + 0.01);
}

/**
 * Play upbeat 8-bit start jingle.
 */
export function playStart() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      scheduleTone(ctx, {
        type: 'square',
        freq,
        start: now + i * 0.065,
        duration: i === notes.length - 1 ? 0.18 : 0.06,
        gain: 0.42,
      });
    });
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play classic 8-bit ollie / jump upward sweep.
 */
export function playJump() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    scheduleTone(ctx, {
      type: 'square',
      freq: 210,
      endFreq: 680,
      start: now,
      duration: 0.14,
      gain: 0.45,
    });
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play 8-bit wipeout / hurt crash + descending buzz.
 */
export function playHurt() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    scheduleNoise(ctx, {
      start: now,
      duration: 0.16,
      gain: 0.55,
      filterFreq: 1400,
    });
    scheduleTone(ctx, {
      type: 'sawtooth',
      freq: 310,
      endFreq: 85,
      start: now,
      duration: 0.22,
      gain: 0.45,
    });
    scheduleTone(ctx, {
      type: 'square',
      freq: 185,
      endFreq: 65,
      start: now + 0.05,
      duration: 0.19,
      gain: 0.35,
    });
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play classic 8-bit descending game-over melody.
 */
export function playGameOver() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const lead = [
      { freq: 493.88, t: 0.0, d: 0.16 },   // B4
      { freq: 466.16, t: 0.17, d: 0.16 },  // Bb4
      { freq: 440.0, t: 0.34, d: 0.16 },   // A4
      { freq: 415.3, t: 0.51, d: 0.16 },   // Ab4
      { freq: 392.0, t: 0.68, d: 0.48 },   // G4
    ];
    for (const n of lead) {
      scheduleTone(ctx, {
        type: 'square',
        freq: n.freq,
        endFreq: n.d > 0.3 ? n.freq * 0.96 : null,
        start: now + n.t,
        duration: n.d,
        gain: 0.4,
      });
      scheduleTone(ctx, {
        type: 'triangle',
        freq: n.freq * 0.5,
        start: now + n.t,
        duration: n.d,
        gain: 0.45,
      });
    }
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play upbeat 8-bit victory fanfare!
 */
export function playVictory() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    // Energetic NES stage-clear fanfare: C5 E5 G5 C6 - G5 - C6!
    const melody = [
      { freq: 523.25, t: 0.0, d: 0.1 },    // C5
      { freq: 659.25, t: 0.1, d: 0.1 },    // E5
      { freq: 783.99, t: 0.2, d: 0.1 },    // G5
      { freq: 1046.5, t: 0.3, d: 0.22 },   // C6
      { freq: 783.99, t: 0.54, d: 0.11 },  // G5
      { freq: 1046.5, t: 0.66, d: 0.46 },  // C6 (hold)
    ];
    const bass = [
      { freq: 261.63, t: 0.0, d: 0.28 },   // C4
      { freq: 329.63, t: 0.3, d: 0.22 },   // E4
      { freq: 392.0, t: 0.54, d: 0.11 },   // G4
      { freq: 261.63, t: 0.66, d: 0.46 },  // C4
    ];
    for (const n of melody) {
      scheduleTone(ctx, {
        type: 'square',
        freq: n.freq,
        start: now + n.t,
        duration: n.d,
        gain: 0.42,
      });
    }
    for (const b of bass) {
      scheduleTone(ctx, {
        type: 'triangle',
        freq: b.freq,
        start: now + b.t,
        duration: b.d,
        gain: 0.5,
      });
    }
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play short crisp metallic scrape/spark burst for rail grinding (~0.07s tick interval).
 */
export function playGrindTick() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const jitter = Math.random();
    scheduleNoise(ctx, {
      start: now,
      duration: 0.05,
      gain: 0.24,
      filterFreq: 3200 + jitter * 900,
    });
    scheduleTone(ctx, {
      type: 'square',
      freq: 1480 + jitter * 320,
      endFreq: 980,
      start: now,
      duration: 0.04,
      gain: 0.12,
    });
    scheduleTone(ctx, {
      type: 'triangle',
      freq: 2200 + jitter * 400,
      start: now + 0.005,
      duration: 0.035,
      gain: 0.1,
    });
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play snappy 8-bit board pop + upward pitch chirp when starting a mid-air trick.
 */
export function playTrickStart() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    scheduleNoise(ctx, {
      start: now,
      duration: 0.04,
      gain: 0.38,
      filterFreq: 2100,
    });
    scheduleTone(ctx, {
      type: 'triangle',
      freq: 190,
      endFreq: 95,
      start: now,
      duration: 0.045,
      gain: 0.35,
    });
    scheduleTone(ctx, {
      type: 'square',
      freq: 420,
      endFreq: 980,
      start: now + 0.02,
      duration: 0.09,
      gain: 0.32,
    });
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Play cheerful 2-note 8-bit success chime when landing a trick.
 */
export function playTrickLand() {
  const ctx = getReadyContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 783.99, t: 0.0, d: 0.065 },  // G5
      { freq: 1046.5, t: 0.07, d: 0.13 },  // C6
    ];
    for (const n of notes) {
      scheduleTone(ctx, {
        type: 'square',
        freq: n.freq,
        start: now + n.t,
        duration: n.d,
        gain: 0.36,
      });
      scheduleTone(ctx, {
        type: 'triangle',
        freq: n.freq * 0.5,
        start: now + n.t,
        duration: n.d,
        gain: 0.22,
      });
    }
  } catch {
    // Ignore audio scheduling errors
  }
}

/**
 * Toggle mute on/off and return the new muted state.
 * @returns {boolean}
 */
export function toggleMute() {
  muted = !muted;
  if (audioCtx && masterGain) {
    try {
      masterGain.gain.setValueAtTime(muted ? 0 : MASTER_VOLUME, audioCtx.currentTime);
    } catch {
      // Ignore gain update errors
    }
  }
  return muted;
}

/**
 * Return current mute state.
 * @returns {boolean}
 */
export function isMuted() {
  return muted;
}
