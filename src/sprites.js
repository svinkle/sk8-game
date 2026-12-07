// Authentic 8-bit pixel-art sprites for SK8 GAME (logical 320x180, GROUND_Y = 148)
// Zero external dependencies; palette-indexed pixel grids cached onto offscreen canvases.

export const GROUND_Y = 148;

export const SPRITE_SIZES = {
  skater: { width: 20, height: 28 },
  crack: { width: 24, height: 8 },
  box: { width: 18, height: 18 },
  stairs: { width: 32, height: 24 },
  puddle: { width: 28, height: 8 },
  dog: { width: 22, height: 16 },
  rail: { width: 64, height: 14 },
  heart: { width: 9, height: 8 },
};

const PALETTE = {
  K: '#141013', // near-black outline
  W: '#f8f8f8', // crisp white
  S: '#f8b878', // skin
  s: '#d88848', // skin shade
  R: '#e43b44', // red (cap, sneakers, heart, collar)
  r: '#a01c28', // dark red shade
  B: '#2880f8', // bright blue (hoodie, puddle)
  b: '#1848a8', // dark blue (hoodie shade, jeans)
  C: '#58d8f8', // cyan highlight (puddle shimmer, cap trim)
  Y: '#f8d830', // yellow (stars, deck stripe, gold)
  O: '#f08020', // orange (wheels, dog fur, tape)
  o: '#b05010', // dark orange / rust
  N: '#c88a48', // tan (cardboard, dog belly, wood)
  n: '#784820', // dark brown (deck, wood slats, hair)
  G: '#9aa2aa', // light concrete gray
  g: '#5c646e', // mid concrete gray
  d: '#2c3038', // dark asphalt / crack / empty heart
  P: '#ff77a8', // pink (band-aid, tongue)
  L: '#38b764', // green accent
};

const spriteCache = new Map();

function getCachedCanvas(key, grid) {
  let canvas = spriteCache.get(key);
  if (canvas) return canvas;

  const h = grid.length;
  const w = grid[0].length;

  if (typeof document !== 'undefined') {
    canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const cctx = canvas.getContext('2d');
    cctx.imageSmoothingEnabled = false;
    for (let y = 0; y < h; y++) {
      const row = grid[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.') continue;
        const color = PALETTE[ch];
        if (!color) continue;
        cctx.fillStyle = color;
        cctx.fillRect(x, y, 1, 1);
      }
    }
    spriteCache.set(key, canvas);
    return canvas;
  }
  return null;
}

function drawGrid(ctx, key, grid, dx, dy) {
  const rx = Math.round(dx);
  const ry = Math.round(dy);
  const cached = getCachedCanvas(key, grid);
  if (cached) {
    ctx.drawImage(cached, rx, ry);
    return;
  }
  // Fallback for non-DOM environments
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      const color = PALETTE[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(rx + x, ry + y, 1, 1);
    }
  }
}

// ============================================================================
// SKATER SPRITES
// ============================================================================

// Riding Frame 0: Cruising (20 x 28)
const SKATER_RIDING_0 = [
  '.......KKKKKK.......',
  '......KRRRRRRK......',
  '....KKRRRRRRRRK.....',
  '...KrrKKKKKKKKKK....',
  '......KnnSSSSSK.....',
  '......KnSSSKSSK.....',
  '......KnnSSSSSK.....',
  '.......KSSSSsK......',
  '........KKKKK.......',
  '......KKBBBBKK......',
  '.....KBBWBBBBBK.....',
  '....KBBBWBBBBBBK....',
  '...KSSKBBBBBBKSSK...',
  '...KKK.KBBBBK.KKK...',
  '.......KbbbBK.......',
  '......KbbbbbK.......',
  '......KbbKbbK.......',
  '.....KbbK.KbbK......',
  '.....KbbK..KbbK.....',
  '....KRRWK..KRRWK....',
  '....KKKKK..KKKKK....',
  '....................',
  '..KK............KK..',
  '.KnnKKKKKKKKKKKKnnK.',
  '..KYYYYYYYYYYYYYYK..',
  '...KKKOOKKKKOOKKK...',
  '.....KOWK..KOWK.....',
  '......KK....KK......',
];

// Riding Frame 1: Kick / push (20 x 28)
const SKATER_RIDING_1 = [
  '........KKKKKK......',
  '.......KRRRRRRK.....',
  '.....KKRRRRRRRRK....',
  '....KrrKKKKKKKKKK...',
  '.......KnnSSSSSK....',
  '.......KnSSSKSSK....',
  '.......KnnSSSSSK....',
  '........KSSSSsK.....',
  '.........KKKKK......',
  '.......KKBBBBKK.....',
  '......KBBWBBBBBK....',
  '....KKBBWBBBBBBBK...',
  '...KSSKBBBBBBBKSSK..',
  '...KKK.KBBBBK..KKK..',
  '.......KbbbBK.......',
  '......KbbbbbK.......',
  '.....KbbK.KbbK......',
  '....KbbK...KbbK.....',
  '...KbbK....KbbK.....',
  '..KRRWK....KRRWK....',
  '..KKKKK....KKKKK....',
  '....................',
  '..KK............KK..',
  '.KnnKKKKKKKKKKKKnnK.',
  '..KYYYYYYYYYYYYYYK..',
  '...KKKOWKKKKOWKKK...',
  '.....KOOK..KOOK.....',
  '......KK....KK......',
];

// Jumping / Ollie (22 x 28) - knees tucked, arms out, board tilted upward at nose
const SKATER_JUMPING_0 = [
  '........KKKKKK........',
  '.......KRRRRRRK.......',
  '.....KKRRRRRRRRK......',
  '....KrrKKKKKKKKKK.....',
  '.......KnnSSSSSK......',
  '.......KnSSSKSSK......',
  '.......KnnSSSSSK......',
  '........KSSSSsK.......',
  '....KK...KKKKK...KK...',
  '...KSSKKKBBBBKKKSSK...',
  '...KKKKBBWBBBBKKKK....',
  '.......KBBBBBBK.......',
  '.......KbbbbbK........',
  '......KbbbKbbbK.......',
  '.....KbbK..KbbbK......',
  '.....KbbK...KRRWK.....',
  '....KRRWK...KKKKK..KK.',
  '....KKKKK........KKnnK',
  '...............KKnnYYK',
  '.............KKnnYYKK.',
  '...........KKnnYYKK...',
  '.........KKnnYYKK.KOWK',
  '.......KKnnYYKK....KK.',
  '.....KKnnYYKK.........',
  '...KKnnYYKK...........',
  '..KnnYYKK.KOWK........',
  '...KKKK....KK.........',
  '......................',
];

// Hurt skater on ground (22 x 18) - sprawled/sitting, grimacing, band-aid on cheek
const SKATER_HURT = [
  '......................',
  '......KKKKKK..........',
  '.....KRRRRRRKK........',
  '....KRRRRRRRRrK.......',
  '....KKKKKKKKKKK.......',
  '.....KnnSSSKSSK.......',
  '.....KnSKSSPKsK.......',
  '.....KnnSssSSSK.......',
  '......KSSSSsKK........',
  '.....KKBBBBKK.........',
  '....KBBWBBBBBK........',
  '...KSSKBBBBBBKSSK.....',
  '...KKKKbbbbbKKKKK.....',
  '.....KbbbbbbbKK.......',
  '....KbbKKKKbbbKKK.....',
  '...KRRWK...KbbbRRWK...',
  '...KKKKK....KKKKKKK...',
  '......................',
];

// Victory jump skater (20 x 24) - leaping off board with both arms raised
const SKATER_VICTORY_JUMP = [
  '..KK............KK..',
  '.KSSK..KKKKKK..KSSK.',
  '..KBBKKRRRRRRKKBBK..',
  '...KBBKRRRRRRKBBK...',
  '....KBKKKKKKKKBK....',
  '.....KKSSSSSSKK.....',
  '.....KSSKSSKSSK.....',
  '.....KSSSSSSSSK.....',
  '......KSSWWSSK......',
  '.......KKKKKK.......',
  '......KBBBBBBK......',
  '......KBBWWBBK......',
  '......KBBBBBBK......',
  '......KbbbbbbK......',
  '.....KbbbKKbbbK.....',
  '....KbbbK..KbbbK....',
  '...KbbbK....KbbbK...',
  '..KRRWK......KWRRK..',
  '..KKKKK......KKKKK..',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
];

// Victory pose Frame 0: Standing, arms raised high (20 x 25)
const SKATER_VICTORY_POSE_0 = [
  '..KK............KK..',
  '.KSSK..KKKKKK..KSSK.',
  '..KBBKKRRRRRRKKBBK..',
  '...KBBKRRRRRRKBBK...',
  '....KBKKKKKKKKBK....',
  '.....KKSSSSSSKK.....',
  '.....KSSKSSKSSK.....',
  '.....KSSSSSSSSK.....',
  '......KSSWWSSK......',
  '.......KKKKKK.......',
  '......KBBBBBBK......',
  '......KBBWWBBK......',
  '......KBBBBBBK......',
  '......KbbbbbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '.....KbbK..KbbK.....',
  '.....KbbK..KbbK.....',
  '....KRRWK..KWRRK....',
  '....KKKKK..KKKKK....',
  '....................',
  '....................',
];

// Victory pose Frame 1: Bouncing cheer, arms slightly wider (20 x 25)
const SKATER_VICTORY_POSE_1 = [
  '....................',
  '.KK..............KK.',
  'KSSK...KKKKKK...KSSK',
  '.KBBKKKRRRRRRKKKBBK.',
  '..KBBBKRRRRRRKBBBK..',
  '...KKBKKKKKKKKBKK...',
  '.....KKSSSSSSKK.....',
  '.....KSSKSSKSSK.....',
  '.....KSSSSSSSSK.....',
  '......KSSWWSSK......',
  '.......KKKKKK.......',
  '......KBBBBBBK......',
  '......KBBWWBBK......',
  '......KBBBBBBK......',
  '......KbbbbbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '......KbbKKbbK......',
  '.....KbbK..KbbK.....',
  '.....KbbK..KbbK.....',
  '.....KbbK..KbbK.....',
  '....KRRWK..KWRRK....',
  '....KKKKK..KKKKK....',
  '....................',
  '....................',
];

// Upright standalone skateboard (18 x 6)
const SKATEBOARD_UPRIGHT = [
  '.KK............KK.',
  'KnnKKKKKKKKKKKKnnK',
  '.KYYYYYYYYYYYYYYK.',
  '..KKKOOKKKKOOKKK..',
  '....KOWK..KOWK....',
  '.....KK....KK.....',
];

// Flipped / tumbled skateboard (18 x 7) - wheels up in the air
const SKATEBOARD_FLIPPED = [
  '.....KK....KK.....',
  '....KOWK..KOWK....',
  '..KKKOOKKKKOOKKK..',
  '.KYYYYYYYYYYYYYYK.',
  'KnnKKKKKKKKKKKKnnK',
  '.KK............KK.',
  '..................',
];

// Grinding Frame 0 (24 x 28) - crouched sideways 50-50 / boardslide balance pose, arms wide
const SKATER_GRINDING_0 = [
  '........................',
  '........................',
  '.........KKKKKK.........',
  '........KRRRRRRK........',
  '......KKRRRRRRRRK.......',
  '.....KrrKKKKKKKKKK......',
  '........KnnSSSSSK.......',
  '........KnSSSKSSK.......',
  '........KnnSSSSSK.......',
  '.........KSSSSsK........',
  '..KK......KKKKK......KK.',
  '.KSSKKKKKKBBBBKKKKKKSSK.',
  '..KKKKBBBBWBBBBBBBKKKK..',
  '......KKBBBBBBBBKK......',
  '........KBBBBBBK........',
  '.......KbbbbbbbbK.......',
  '......KbbbKKKKbbbK......',
  '.....KbbbK....KbbbK.....',
  '.....KbbK......KbbK.....',
  '....KRRWK......KRRWK....',
  '....KKKKK......KKKKK....',
  '........................',
  '....KK............KK....',
  '...KnnKKKKKKKKKKKKnnK...',
  '....KYYYYYYYYYYYYYYK....',
  '.....KKKOOKKKKOOKKK.....',
  '.......KOWK..KOWK.......',
  '........KK....KK........',
];

// Grinding Frame 1 (24 x 28) - slight arm balance shift + wheel spin
const SKATER_GRINDING_1 = [
  '........................',
  '........................',
  '.........KKKKKK.........',
  '........KRRRRRRK........',
  '......KKRRRRRRRRK.......',
  '.....KrrKKKKKKKKKK......',
  '........KnnSSSSSK.......',
  '........KnSSSKSSK.......',
  '........KnnSSSSSK.......',
  '..KK.....KSSSSsK........',
  '.KSSK.....KKKKK.........',
  '..KBBKKKKKBBBBKKKKKK....',
  '...KKKBBBBWBBBBBBBBKKK..',
  '......KKBBBBBBBBKKKSSK..',
  '........KBBBBBBK...KK...',
  '.......KbbbbbbbbK.......',
  '......KbbbKKKKbbbK......',
  '.....KbbbK....KbbbK.....',
  '.....KbbK......KbbK.....',
  '....KRRWK......KRRWK....',
  '....KKKKK......KKKKK....',
  '........................',
  '....KK............KK....',
  '...KnnKKKKKKKKKKKKnnK...',
  '....KYYYYYYYYYYYYYYK....',
  '.....KKKOWKKKKOWKKK.....',
  '.......KOOK..KOOK.......',
  '........KK....KK........',
];

// Mid-air tucked skater body for kickflip (22 x 19) - knees tucked high, arms up for style
const SKATER_KICKFLIP_BODY = [
  '........KKKKKK........',
  '.......KRRRRRRK.......',
  '.....KKRRRRRRRRK......',
  '....KrrKKKKKKKKKK.....',
  '.......KnnSSSSSK......',
  '.......KnSSSKSSK......',
  '.......KnnSSSSSK......',
  '..KK....KSSSSsK....KK.',
  '.KSSKK...KKKKK...KKSSK',
  '..KBBBKKKBBBBKKKBBBK..',
  '...KKKBBWBBBBBBBBKK...',
  '.......KBBBBBBK.......',
  '......KbbbbbbbbK......',
  '.....KbbbKKKKbbbK.....',
  '....KbbbK....KbbbK....',
  '....KRRWK....KRRWK....',
  '....KKKKK....KKKKK....',
  '......................',
  '......................',
];

// Mid-air hovering skater body for pop shove-it (22 x 19) - hovering above spinning board
const SKATER_SHOVE_BODY = [
  '........KKKKKK........',
  '.......KRRRRRRK.......',
  '.....KKRRRRRRRRK......',
  '....KrrKKKKKKKKKK.....',
  '.......KnnSSSSSK......',
  '.......KnSSSKSSK......',
  '.......KnnSSSSSK......',
  '........KSSSSsK.......',
  '...KK....KKKKK....KK..',
  '..KSSKKKKBBBBKKKKSSK..',
  '...KKKBBWBBBBBBBKKK...',
  '.......KBBBBBBK.......',
  '.......KbbbbbbK.......',
  '......KbbKKKKbbK......',
  '.....KbbK....KbbK.....',
  '.....KbbK....KbbK.....',
  '....KRRWK....KRRWK....',
  '....KKKKK....KKKKK....',
  '......................',
];

// Kickflip Phase 1 (18 x 5): thin lengthwise edge rolling 90 deg (wheels peeking up/back)
const BOARD_KICKFLIP_EDGE_1 = [
  '....KK......KK....',
  '.KKKOGKKKKKKOGKKK.',
  'KnnYYYYYYYYYYYYnnK',
  '.KKKKKKKKKKKKKKKK.',
  '..................',
];

// Kickflip Phase 2 (18 x 6): underside & metallic trucks clearly showing (180 deg inverted)
const BOARD_KICKFLIP_UPSIDE_DOWN = [
  '....KK......KK....',
  '...KOWK....KOWK...',
  '..KKGGKKKKKKGGKK..',
  '.KnnRYYYYYYYYRnnK.',
  'KYYYYBBBBBBBBYYYYK',
  '.KKKKKKKKKKKKKKKK.',
];

// Kickflip Phase 3 (18 x 5): thin lengthwise edge rolling 270 deg (wheels peeking down)
const BOARD_KICKFLIP_EDGE_2 = [
  '..................',
  '.KKKKKKKKKKKKKKKK.',
  'KnnYYYYYYYYYYYYnnK',
  '.KKKOGKKKKKKOGKKK.',
  '....KK......KK....',
];

// Pop Shove-It Phase 1 (12 x 7): foreshortened angled 45 deg horizontal spin
const BOARD_SHOVE_ANGLE_1 = [
  '........KK..',
  '.....KKKnnK.',
  '..KKKnnKYYK.',
  '.KnnKYYKKGK.',
  '..KYYKKOWKK.',
  '...KOWKK....',
  '....KK......',
];

// Pop Shove-It Phase 2 (8 x 7): short end-on 90 deg horizontal spin (nose facing viewer)
const BOARD_SHOVE_ENDON = [
  '..KKKK..',
  '.KnnnnK.',
  'KnnKKnnK',
  'KYYYYYYK',
  'KOGKKGOK',
  'KOWKKWOK',
  '.KK..KK.',
];

// Pop Shove-It Phase 3 (12 x 7): foreshortened angled 135 deg horizontal spin
const BOARD_SHOVE_ANGLE_2 = [
  '..KK........',
  '.KnnKKK.....',
  '.KYYKnnKKK..',
  '.KGKKYYKnnK.',
  '.KKWOKKYYK..',
  '....KKWOK...',
  '......KK....',
];

// ============================================================================
// OBSTACLE SPRITES
// ============================================================================

// 1. Crack / pothole (24 x 8)
const OBSTACLE_CRACK = [
  '....KKKKKK..............',
  '..KKddddddKK....KKKK....',
  '.KddKKKKKKddKKKKddddKK..',
  'KddKggddggKddddKKdddddK.',
  '.KddKddddKKdddKggKddddK.',
  '..KKddKKddKddKddddKKdK..',
  '....KK..KKKddKddKKKK....',
  '..........KKKKKK........',
];

// 2. Wooden / cardboard box crate (18 x 18)
const OBSTACLE_BOX = [
  'KKKKKKKKKKKKKKKKKK',
  'KNNNNNNNOONNNNNNNK',
  'KNKKKKKKOOKKKKKKNK',
  'KNKNNNNNOONNNNNKNK',
  'KNKNnnNNOONNNnNKNK',
  'KNKNNnNNOONNnNNKNK',
  'KNKNNNnNOONnNNNKNK',
  'KNKNNNNnOOnNNNNKNK',
  'KNKKKKKKOOKKKKKKNK',
  'KNKNNNNnOOnNNNNKNK',
  'KNKNNNnNOONnNNNKNK',
  'KNKNNnNNOONNnNNKNK',
  'KNKNnnNNOONNNnNKNK',
  'KNKNNNNNOONNNNNKNK',
  'KNKKKKKKKKKKKKKKNK',
  'KNNNNNNNNNNNNNNNNK',
  'KooooooooooooooooK',
  'KKKKKKKKKKKKKKKKKK',
];

// 3. 3-step concrete/brick stairs (32 x 24) - ascending left-to-right
const OBSTACLE_STAIRS = [
  '.....................KKKKKKKKKKK',
  '.....................KGGGGGGGGGK',
  '.....................KGGGGGGGGGK',
  '.....................KgggggggggK',
  '.....................KggKgggKggK',
  '.....................KgggggggggK',
  '.....................KKKKgggKggK',
  '.....................KgggggggggK',
  '...........KKKKKKKKKKKggKgggKggK',
  '...........KGGGGGGGGGKgggggggggK',
  '...........KGGGGGGGGGKggggggKggK',
  '...........KgggggggggKgggggggggK',
  '...........KggKgggKggKggKgggKggK',
  '...........KgggggggggKgggggggggK',
  '...........KKKKgggKggKKKKgggKggK',
  '...........KgggggggggKgggggggggK',
  'KKKKKKKKKKKKggKgggKggKggKgggKggK',
  'KGGGGGGGGGGKgggggggggKgggggggggK',
  'KGGGGGGGGGGKggggggKggKggggggKggK',
  'KggggggggggKgggggggggKgggggggggK',
  'KggKgggKgggKggKgggKggKggKgggKggK',
  'KggggggggggKgggggggggKgggggggggK',
  'KddddddddddKdddddddddKdddddddddK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];

// 4. Water puddle (28 x 8) - 2-frame shimmer
const OBSTACLE_PUDDLE_0 = [
  '......KKKKKKKKKKKKKKKK......',
  '...KKKBBBBBBBBBBBBBBBBKKK...',
  '.KKBBBBBWWWWBBBBBBCCBBBBBK..',
  'KBBBBBBCCCCCCBBBBBBBBBBBBCK.',
  'KBBBCCBBBBBBBBBBBBWWWBBBBBK.',
  '.KBBBBBBBBBBBBBBBCCCCCCBBK..',
  '..KKbbbbbbbbbbbbbbbbbbbbK...',
  '....KKKKKKKKKKKKKKKKKKKK....',
];

const OBSTACLE_PUDDLE_1 = [
  '......KKKKKKKKKKKKKKKK......',
  '...KKKBBBBBBBBBBBBBBBBKKK...',
  '.KKBBBBBBCCBBBBBBWWWWBBBBK..',
  'KBBBWWWBBBBBBBBBBCCCCCCBBCK.',
  'KBBCCCCCCBBBBBBBBBBBBCCBBBK.',
  '.KBBBBBBBBBBWWWBBBBBBBBBBK..',
  '..KKbbbbbbbbbbbbbbbbbbbbK...',
  '....KKKKKKKKKKKKKKKKKKKK....',
];

// 5. Running dog facing LEFT (22 x 16) - 3-frame leg animation
const OBSTACLE_DOG_0 = [
  '....KK................',
  '...KooK............KK.',
  '..KOOOOOK.........KOOK',
  'KKOKOOOOOK.......KOOOK',
  'KOOOOOOOOOKKKKKKKOOOK.',
  '.KKKOOOOOOORROOOOOOK..',
  '...KPPKOOORROOOOOOK...',
  '....KK.KOOOOOOOOOOK...',
  '.......KONNNNNNNOOK...',
  '......KOOKNNNNNKOOK...',
  '.....KOOK.......KOOK..',
  '....KOOK.........KOOK.',
  '...KWWK...........KWWK',
  '...KKK.............KKK',
  '......................',
  '......................',
];

const OBSTACLE_DOG_1 = [
  '......................',
  '....KK.............KK.',
  '...KooK...........KOOK',
  '..KOOOOOK........KOOOK',
  'KKOKOOOOOKKKKKKKKOOOK.',
  'KOOOOOOOOORROOOOOOOK..',
  '.KKKOOOOOORROOOOOOK...',
  '...KPPKOOOOOOOOOOOK...',
  '....KK.KONNNNNNNOOK...',
  '.......KOOOKKKKOOOK...',
  '........KOOK..KOOK....',
  '........KOOK..KOOK....',
  '........KWWK..KWWK....',
  '........KKK....KKK....',
  '......................',
  '......................',
];

const OBSTACLE_DOG_2 = [
  '....KK................',
  '...KooK...............',
  '..KOOOOOK..........KK.',
  'KKOKOOOOOK........KOOK',
  'KOOOOOOOOOKKKKKKKKOOOK',
  '.KKKOOOOOOORROOOOOOOK.',
  '...KPPKOOORROOOOOOOK..',
  '....KK.KOOOOOOOOOOOK..',
  '.......KONNNNNNNNOOK..',
  '........KOOOKKKOOOK...',
  '.........KOOK.KOOK....',
  '........KOOK...KOOK...',
  '.......KWWK.....KWWK..',
  '.......KKK.......KKK..',
  '......................',
  '......................',
];

// 6. Metallic low street grind rail (64 x 14) - top bar at y = GROUND_Y - 14 = 134
const OBSTACLE_RAIL = [
  '.KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.',
  'KWWWWWWWWWWWWWGWWWWWWWWWWWWWWWWWWWWWWWWWWWGWWWWWWWWWWWWWWWWWWWWK',
  'KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK',
  'KggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggK',
  '.KKKKKKKKKddddKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKddddKKKKKKKKK.',
  '..........KGGK....................................KGGK..........',
  '..........KGgK....................................KGgK..........',
  '..........KGgK....................................KGgK..........',
  '..........KGgK....................................KGgK..........',
  '..........KGgK....................................KGgK..........',
  '.........KKGgKK..................................KKGgKK.........',
  '.......KKGggggGKK..............................KKGggggGKK.......',
  '......KGGGGGGGGGGK............................KGGGGGGGGGGK......',
  '......KKKKKKKKKKKK............................KKKKKKKKKKKK......',
];

// ============================================================================
// HUD HEART SPRITES (9 x 8)
// ============================================================================

const HEART_FILLED = [
  '.KK...KK.',
  'KRRK.KRRK',
  'KRWRKRRRK',
  'KRRRRRRRK',
  '.KRRRRrK.',
  '..KRRrK..',
  '...KrK...',
  '....K....',
];

const HEART_EMPTY = [
  '.KK...KK.',
  'KddK.KddK',
  'KdddKdddK',
  'KdddddddK',
  '.KdddddK.',
  '..KdddK..',
  '...KdK...',
  '....K....',
];

// ============================================================================
// HELPER: DIZZY STAR (3 x 3)
// ============================================================================

function drawDizzyStar(ctx, cx, cy, bright) {
  const x = Math.round(cx);
  const y = Math.round(cy);
  ctx.fillStyle = bright ? PALETTE.Y : PALETTE.W;
  ctx.fillRect(x, y - 1, 1, 3);
  ctx.fillRect(x - 1, y, 3, 1);
  ctx.fillStyle = bright ? PALETTE.W : PALETTE.Y;
  ctx.fillRect(x, y, 1, 1);
}

function drawGrindSparks(ctx, rx, ry, t) {
  const phase = Math.floor(t * 24) % 4;
  // Spark cluster right under back and front trucks, flickering and trailing slightly left
  const patterns = [
    [
      { dx: -5, dy: -1, w: 2, h: 1, c: PALETTE.W },
      { dx: -8, dy: -2, w: 1, h: 1, c: PALETTE.Y },
      { dx: -10, dy: 0, w: 1, h: 1, c: PALETTE.O },
      { dx: 3, dy: -1, w: 2, h: 1, c: PALETTE.Y },
      { dx: 1, dy: -2, w: 1, h: 1, c: PALETTE.W },
    ],
    [
      { dx: -6, dy: -1, w: 2, h: 1, c: PALETTE.Y },
      { dx: -9, dy: -3, w: 1, h: 1, c: PALETTE.W },
      { dx: -12, dy: -1, w: 1, h: 1, c: PALETTE.O },
      { dx: 4, dy: -1, w: 1, h: 1, c: PALETTE.W },
      { dx: 0, dy: 0, w: 2, h: 1, c: PALETTE.O },
    ],
    [
      { dx: -4, dy: -1, w: 2, h: 1, c: PALETTE.W },
      { dx: -7, dy: 0, w: 2, h: 1, c: PALETTE.Y },
      { dx: -11, dy: -2, w: 1, h: 1, c: PALETTE.Y },
      { dx: 2, dy: -1, w: 2, h: 1, c: PALETTE.O },
      { dx: -1, dy: -2, w: 1, h: 1, c: PALETTE.W },
    ],
    [
      { dx: -5, dy: 0, w: 2, h: 1, c: PALETTE.O },
      { dx: -8, dy: -1, w: 2, h: 1, c: PALETTE.W },
      { dx: -13, dy: -1, w: 1, h: 1, c: PALETTE.O },
      { dx: 3, dy: -2, w: 1, h: 1, c: PALETTE.Y },
      { dx: 4, dy: 0, w: 1, h: 1, c: PALETTE.W },
    ],
  ];
  for (const s of patterns[phase]) {
    ctx.fillStyle = s.c;
    ctx.fillRect(rx + s.dx, ry + s.dy, s.w, s.h);
  }
}

// ============================================================================
// PUBLIC EXPORTS
// ============================================================================

/**
 * Draw the skater at bottom-center (x, y).
 * @param {CanvasRenderingContext2D} ctx
 * @param {'riding'|'jumping'|'grinding'|'kickflip'|'pop_shove_it'|'hurt'|'victory_jump'|'victory_pose'} state
 * @param {number} x - horizontal center
 * @param {number} y - bottom edge (GROUND_Y = 148 when on ground)
 * @param {number} frameTime - elapsed time in seconds
 * @param {object} [opts]
 * @param {boolean} [opts.flash] - invulnerability blink
 * @param {number} [opts.trickProgress] - normalized trick progress 0..1 for kickflip / pop_shove_it
 * @param {number} [opts.boardOffsetX] - separate board X offset for hurt/victory states
 * @param {number} [opts.boardOffsetY] - separate board Y offset for hurt state
 * @param {number} [opts.boardY] - separate board Y position for victory states (defaults to GROUND_Y)
 */
export function drawSkater(ctx, state, x, y, frameTime = 0, opts = {}) {
  const t = Number.isFinite(frameTime) ? frameTime : 0;

  if (opts && opts.flash && Math.floor(t * 16) % 2 === 1) {
    return;
  }

  const rx = Math.round(x);
  const ry = Math.round(y);

  switch (state) {
    case 'jumping': {
      // 22 x 28, bottom-center at (rx, ry)
      drawGrid(ctx, 'skater_jumping_0', SKATER_JUMPING_0, rx - 11, ry - 28);
      break;
    }

    case 'grinding': {
      // 24 x 28 crouched grind balance pose, bottom-center at (rx, ry) + subtle truck sparks
      const frame = Math.floor(t * 8) % 2;
      drawGrid(
        ctx,
        frame === 0 ? 'skater_grinding_0' : 'skater_grinding_1',
        frame === 0 ? SKATER_GRINDING_0 : SKATER_GRINDING_1,
        rx - 12,
        ry - 28
      );
      drawGrindSparks(ctx, rx, ry, t);
      break;
    }

    case 'kickflip': {
      // Mid-air kickflip: tucked skater above board flipping around its lengthwise axis
      const rawP =
        opts && typeof opts.trickProgress === 'number' && Number.isFinite(opts.trickProgress)
          ? opts.trickProgress
          : (t * 2.2) % 1;
      const p = Math.max(0, Math.min(1, rawP));
      const tuckLift = p >= 0.15 && p < 0.85 ? -2 : 0;

      // Draw tucked skater body (22 x 19)
      drawGrid(ctx, 'skater_kickflip_body', SKATER_KICKFLIP_BODY, rx - 11, ry - 27 + tuckLift);

      // Draw 4-phase rolling skateboard beneath feet
      if (p < 0.15 || p >= 0.85) {
        drawGrid(ctx, 'board_upright', SKATEBOARD_UPRIGHT, rx - 9, ry - 7);
      } else if (p < 0.35) {
        drawGrid(ctx, 'board_kickflip_edge_1', BOARD_KICKFLIP_EDGE_1, rx - 9, ry - 6);
      } else if (p < 0.65) {
        drawGrid(ctx, 'board_kickflip_upside_down', BOARD_KICKFLIP_UPSIDE_DOWN, rx - 9, ry - 7);
      } else {
        drawGrid(ctx, 'board_kickflip_edge_2', BOARD_KICKFLIP_EDGE_2, rx - 9, ry - 6);
      }
      break;
    }

    case 'pop_shove_it': {
      // Mid-air pop shove-it: hovering skater above board spinning 180 deg horizontally
      const rawP =
        opts && typeof opts.trickProgress === 'number' && Number.isFinite(opts.trickProgress)
          ? opts.trickProgress
          : (t * 2.2) % 1;
      const p = Math.max(0, Math.min(1, rawP));
      const hoverLift = p >= 0.15 && p < 0.85 ? -2 : 0;

      // Draw hovering skater body (22 x 19)
      drawGrid(ctx, 'skater_shove_body', SKATER_SHOVE_BODY, rx - 11, ry - 27 + hoverLift);

      // Draw 4-phase horizontally spinning skateboard beneath feet
      if (p < 0.15 || p >= 0.85) {
        drawGrid(ctx, 'board_upright', SKATEBOARD_UPRIGHT, rx - 9, ry - 7);
      } else if (p < 0.35) {
        drawGrid(ctx, 'board_shove_angle_1', BOARD_SHOVE_ANGLE_1, rx - 6, ry - 7);
      } else if (p < 0.65) {
        drawGrid(ctx, 'board_shove_endon', BOARD_SHOVE_ENDON, rx - 4, ry - 7);
      } else {
        drawGrid(ctx, 'board_shove_angle_2', BOARD_SHOVE_ANGLE_2, rx - 6, ry - 7);
      }
      break;
    }

    case 'hurt': {
      // Draw tumbled/flipped skateboard separately
      const bOffX = typeof opts.boardOffsetX === 'number' ? opts.boardOffsetX : 18;
      const bOffY = typeof opts.boardOffsetY === 'number' ? opts.boardOffsetY : 0;
      drawGrid(ctx, 'board_flipped', SKATEBOARD_FLIPPED, rx + bOffX - 9, ry + bOffY - 7);

      // Draw sprawled hurt skater (22 x 18)
      drawGrid(ctx, 'skater_hurt', SKATER_HURT, rx - 11, ry - 18);

      // Orbiting 8-bit dizzy stars above head
      const headX = rx - 2;
      const headY = ry - 20;
      for (let i = 0; i < 3; i++) {
        const angle = t * 6.5 + (i * Math.PI * 2) / 3;
        const sx = headX + Math.cos(angle) * 7;
        const sy = headY + Math.sin(angle) * 2.2;
        drawDizzyStar(ctx, sx, sy, i % 2 === 0);
      }
      break;
    }

    case 'victory_jump': {
      // Skateboard remains on ground
      const bOffX = typeof opts.boardOffsetX === 'number' ? opts.boardOffsetX : 0;
      const bY = typeof opts.boardY === 'number' ? opts.boardY : GROUND_Y;
      drawGrid(ctx, 'board_upright', SKATEBOARD_UPRIGHT, rx + bOffX - 9, bY - 6);

      // Skater leaping off the board (20 x 24, bottom-center at rx, ry)
      drawGrid(ctx, 'skater_victory_jump', SKATER_VICTORY_JUMP, rx - 10, ry - 24);
      break;
    }

    case 'victory_pose': {
      // Skateboard resting nearby on ground
      const bOffX = typeof opts.boardOffsetX === 'number' ? opts.boardOffsetX : 26;
      const bY = typeof opts.boardY === 'number' ? opts.boardY : GROUND_Y;
      drawGrid(ctx, 'board_upright', SKATEBOARD_UPRIGHT, rx + bOffX - 9, bY - 6);

      // Animated cheering skater (20 x 25)
      const frame = Math.floor(t * 5) % 2;
      const bounce = frame === 0 ? -1 : 0;
      drawGrid(
        ctx,
        frame === 0 ? 'skater_victory_pose_0' : 'skater_victory_pose_1',
        frame === 0 ? SKATER_VICTORY_POSE_0 : SKATER_VICTORY_POSE_1,
        rx - 10,
        ry - 25 + bounce
      );
      break;
    }

    case 'riding':
    default: {
      const frame = Math.floor(t * 6) % 2;
      drawGrid(
        ctx,
        frame === 0 ? 'skater_riding_0' : 'skater_riding_1',
        frame === 0 ? SKATER_RIDING_0 : SKATER_RIDING_1,
        rx - 10,
        ry - 28
      );
      break;
    }
  }
}

/**
 * Draw an obstacle with left edge at Math.round(screenX) and bottom edge resting on GROUND_Y
 * (or obstacle.y + obstacle.height if provided).
 * @param {CanvasRenderingContext2D} ctx
 * @param {object} obstacle - { type, y?, height? }
 * @param {number} screenX
 * @param {number} frameTime - elapsed time in seconds
 */
export function drawObstacle(ctx, obstacle, screenX, frameTime = 0) {
  if (!obstacle) return;
  const t = Number.isFinite(frameTime) ? frameTime : 0;
  const rx = Math.round(screenX);
  const bottomY =
    typeof obstacle.y === 'number' && typeof obstacle.height === 'number'
      ? Math.round(obstacle.y + obstacle.height)
      : GROUND_Y;

  switch (obstacle.type) {
    case 'crack': {
      drawGrid(ctx, 'obstacle_crack', OBSTACLE_CRACK, rx, bottomY - 8);
      break;
    }
    case 'box': {
      drawGrid(ctx, 'obstacle_box', OBSTACLE_BOX, rx, bottomY - 18);
      break;
    }
    case 'stairs': {
      drawGrid(ctx, 'obstacle_stairs', OBSTACLE_STAIRS, rx, bottomY - 24);
      break;
    }
    case 'puddle': {
      const frame = Math.floor(t * 4) % 2;
      drawGrid(
        ctx,
        frame === 0 ? 'obstacle_puddle_0' : 'obstacle_puddle_1',
        frame === 0 ? OBSTACLE_PUDDLE_0 : OBSTACLE_PUDDLE_1,
        rx,
        bottomY - 8
      );
      break;
    }
    case 'dog': {
      const frame = Math.floor(t * 10) % 3;
      const key = `obstacle_dog_${frame}`;
      const grid =
        frame === 0 ? OBSTACLE_DOG_0 : frame === 1 ? OBSTACLE_DOG_1 : OBSTACLE_DOG_2;
      drawGrid(ctx, key, grid, rx, bottomY - 16);
      break;
    }
    case 'rail': {
      drawGrid(ctx, 'obstacle_rail', OBSTACLE_RAIL, rx, bottomY - 14);
      break;
    }
    default:
      break;
  }
}

/**
 * Draw the checkered finish line arch, posts, road stripe, and waving pennants.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} screenX - horizontal position of finish line center
 * @param {number} groundY - ground Y coordinate (default GROUND_Y = 148)
 * @param {number} frameTime - elapsed time in seconds
 */
export function drawFinishLine(ctx, screenX, groundY = GROUND_Y, frameTime = 0) {
  const t = Number.isFinite(frameTime) ? frameTime : 0;
  const gx = Math.round(screenX);
  const gy = Math.round(groundY);
  const wave = Math.floor(t * 5) % 2;

  const postHeight = 58;
  const leftPostX = gx - 16;
  const rightPostX = gx + 14;
  const topY = gy - postHeight;

  // 1. Checkered road stripe on the street surface
  const stripeX = gx - 4;
  const stripeY = gy;
  const cell = 2;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? PALETTE.W : PALETTE.K;
      ctx.fillRect(stripeX + col * cell, stripeY + row * cell, cell, cell);
    }
  }

  // 2. Vertical arch posts (red & white striped poles with dark outlines)
  for (const px of [leftPostX, rightPostX]) {
    ctx.fillStyle = PALETTE.K;
    ctx.fillRect(px - 1, topY - 2, 5, postHeight + 2);
    for (let py = topY; py < gy; py += 4) {
      const stripeColor = ((py - topY) / 4) % 2 === 0 ? PALETTE.W : PALETTE.R;
      ctx.fillStyle = stripeColor;
      ctx.fillRect(px, py, 3, Math.min(4, gy - py));
    }
    // Gold pole finial ball on top
    ctx.fillStyle = PALETTE.K;
    ctx.fillRect(px - 1, topY - 5, 5, 4);
    ctx.fillStyle = PALETTE.Y;
    ctx.fillRect(px, topY - 4, 3, 2);
  }

  // 3. Overhead checkered finish banner spanning between posts
  const bannerX = leftPostX - 2;
  const bannerY = topY + 2;
  const bannerW = rightPostX - leftPostX + 7;
  const bannerH = 12;

  // Banner border
  ctx.fillStyle = PALETTE.K;
  ctx.fillRect(bannerX - 1, bannerY - 1, bannerW + 2, bannerH + 2);
  // Red top & bottom trim
  ctx.fillStyle = PALETTE.R;
  ctx.fillRect(bannerX, bannerY, bannerW, 2);
  ctx.fillRect(bannerX, bannerY + bannerH - 2, bannerW, 2);

  // Checkered interior (2x2 checks)
  const innerY = bannerY + 2;
  const innerH = bannerH - 4;
  for (let row = 0; row < innerH; row += 2) {
    for (let col = 0; col < bannerW; col += 2) {
      const isWhite = (Math.floor(row / 2) + Math.floor(col / 2)) % 2 === 0;
      ctx.fillStyle = isWhite ? PALETTE.W : PALETTE.K;
      ctx.fillRect(bannerX + col, innerY + row, Math.min(2, bannerW - col), 2);
    }
  }

  // 4. Waving little pennants on top of both posts and along the top of the banner
  const drawPennant = (px, py, color, flipPhase) => {
    const dy = (wave ^ flipPhase) ? 1 : 0;
    ctx.fillStyle = PALETTE.K;
    ctx.fillRect(px, py - 1, 7, 5);
    ctx.fillStyle = color;
    ctx.fillRect(px, py, 3, 3);
    ctx.fillRect(px + 3, py + dy, 3, 2);
    ctx.fillRect(px + 6, py + dy, 2, 1);
  };

  drawPennant(leftPostX + 3, topY - 4, PALETTE.R, 0);
  drawPennant(rightPostX + 3, topY - 4, PALETTE.Y, 1);

  // Mini triangular bunting pennants under the banner
  const buntingColors = [PALETTE.Y, PALETTE.C, PALETTE.L, PALETTE.R, PALETTE.Y];
  for (let i = 0; i < buntingColors.length; i++) {
    const bx = bannerX + 3 + i * 7;
    const by = bannerY + bannerH + 1;
    const sway = (wave + i) % 2 === 0 ? 0 : 1;
    ctx.fillStyle = buntingColors[i];
    ctx.fillRect(bx, by, 5, 2);
    ctx.fillRect(bx + 1 + sway, by + 2, 3, 1);
    ctx.fillRect(bx + 2 + sway, by + 3, 1, 1);
  }
}

/**
 * Draw a crisp 8-bit heart icon (9x8 px) for the lives HUD.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x
 * @param {number} y
 * @param {boolean} filled
 */
export function drawHudHeart(ctx, x, y, filled) {
  drawGrid(
    ctx,
    filled ? 'hud_heart_filled' : 'hud_heart_empty',
    filled ? HEART_FILLED : HEART_EMPTY,
    x,
    y
  );
}
