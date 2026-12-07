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
});

// Hand-tuned Level 1 obstacle layout between x = 340 and x = 3580.
// Dogs receive extra lead-in spacing because they run left at -36 px/s once activated.
const LEVEL_1_LAYOUT = Object.freeze([
  // Opening stretch: gentle introduction to jumps
  { type: 'crack', x: 340 },
  { type: 'puddle', x: 550 },
  { type: 'box', x: 760 },
  { type: 'crack', x: 980 },
  { type: 'stairs', x: 1200 },

  // Mid-city stretch: introduces running dogs and mixes heights
  { type: 'dog', x: 1460 },
  { type: 'puddle', x: 1660 },
  { type: 'box', x: 1840 },
  { type: 'stairs', x: 2030 },
  { type: 'crack', x: 2210 },
  { type: 'dog', x: 2460 },
  { type: 'box', x: 2640 },

  // Final sprint: brisker rhythm leading up to the finish line at x = 3800
  { type: 'puddle', x: 2805 },
  { type: 'stairs', x: 2965 },
  { type: 'crack', x: 3120 },
  { type: 'dog', x: 3360 },
  { type: 'stairs', x: 3540 },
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
      vx: entry.type === 'dog' ? -36 : 0,
      active: false,
      hit: false,
      animOffset: i * 0.37,
    };
  });
}
