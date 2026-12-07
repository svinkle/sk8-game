// Level 1 constants, obstacle specifications, and layout generator.

export const LOGICAL_WIDTH = 320;
export const LOGICAL_HEIGHT = 180;
export const GROUND_Y = 148;
export const FINISH_X = 3800;
export const LEVEL_LENGTH = 4100;

export const OBSTACLE_SPECS = Object.freeze({
  crack: Object.freeze({
    width: 24,
    height: 8,
    hitbox: Object.freeze({ ox: 4, oy: 2, w: 16, h: 6 }),
  }),
  box: Object.freeze({
    width: 18,
    height: 18,
    hitbox: Object.freeze({ ox: 3, oy: 3, w: 12, h: 15 }),
  }),
  stairs: Object.freeze({
    width: 32,
    height: 24,
    hitbox: Object.freeze({ ox: 4, oy: 5, w: 24, h: 19 }),
  }),
  puddle: Object.freeze({
    width: 28,
    height: 8,
    hitbox: Object.freeze({ ox: 4, oy: 2, w: 20, h: 6 }),
  }),
  dog: Object.freeze({
    width: 22,
    height: 16,
    hitbox: Object.freeze({ ox: 3, oy: 3, w: 16, h: 13 }),
  }),
  rail: Object.freeze({
    width: 64,
    height: 14,
    hitbox: Object.freeze({ ox: 2, oy: 2, w: 60, h: 12 }),
    isRail: true,
  }),
});

// Hand-tuned Level 1 obstacle layout between x = 320 and x = 3554.
// Dogs receive extra lead-in spacing (>= 240 px edge-to-edge) because they run left at -36 px/s once activated.
// Low rails (64 px wide) have >= 180 px edge-to-edge spacing before and after for clean jump-ons and landings.
const LEVEL_1_LAYOUT = Object.freeze([
  // Opening stretch: gentle introduction to jumps and first grind rail
  { type: 'crack', x: 320 },
  { type: 'puddle', x: 510 },
  { type: 'rail', x: 720 },
  { type: 'box', x: 970 },
  { type: 'stairs', x: 1160 },

  // Mid-city stretch: introduces running dogs, mixed heights, and mid-level rails
  { type: 'dog', x: 1440 },
  { type: 'rail', x: 1650 },
  { type: 'puddle', x: 1900 },
  { type: 'stairs', x: 2090 },
  { type: 'dog', x: 2370 },
  { type: 'rail', x: 2580 },

  // Final sprint: brisker rhythm and final rail leading up to the finish line at x = 3800
  { type: 'box', x: 2830 },
  { type: 'crack', x: 3010 },
  { type: 'dog', x: 3280 },
  { type: 'rail', x: 3490 },
]);

/**
 * Returns a fresh array of Level 1 obstacle instances.
 */
export function createLevelObstacles() {
  return LEVEL_1_LAYOUT.map((entry, i) => {
    const spec = OBSTACLE_SPECS[entry.type];
    return {
      id: i + 1,
      type: entry.type,
      x: entry.x,
      y: GROUND_Y - spec.height,
      width: spec.width,
      height: spec.height,
      hitbox: {
        ox: spec.hitbox.ox,
        oy: spec.hitbox.oy,
        w: spec.hitbox.w,
        h: spec.hitbox.h,
      },
      isRail: Boolean(spec.isRail),
      vx: entry.type === 'dog' ? -36 : 0,
      active: false,
      hit: false,
      animOffset: i * 0.37,
    };
  });
}
