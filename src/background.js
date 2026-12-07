// 8-bit multi-layer parallax city background renderer (logical 320x180).

const SKY_BANDS = [
  { y: 0, h: 20, color: '#1b3b82' },
  { y: 20, h: 20, color: '#2858a8' },
  { y: 40, h: 20, color: '#3b7dd8' },
  { y: 60, h: 18, color: '#5ca3e6' },
  { y: 78, h: 16, color: '#8ac5ef' },
  { y: 94, h: 14, color: '#f3c68f' },
  { y: 108, h: 16, color: '#f29a63' },
];

const CLOUDS = [
  { x: 24, y: 16, w: 34, h: 10 },
  { x: 112, y: 28, w: 46, h: 12 },
  { x: 214, y: 14, w: 38, h: 10 },
  { x: 302, y: 34, w: 28, h: 9 },
];

const CLOUD_PERIOD = 384;

// Far skyline (0.15x parallax), tile width = 320
const FAR_BUILDINGS = [
  { x: 0, w: 28, h: 52, antenna: true, style: 0 },
  { x: 26, w: 22, h: 68, antenna: false, style: 1 },
  { x: 46, w: 34, h: 46, antenna: false, style: 2 },
  { x: 78, w: 26, h: 76, antenna: true, style: 0 },
  { x: 102, w: 30, h: 58, antenna: false, style: 1 },
  { x: 130, w: 20, h: 42, antenna: false, style: 2 },
  { x: 148, w: 38, h: 64, antenna: false, style: 0 },
  { x: 184, w: 24, h: 82, antenna: true, style: 1 },
  { x: 206, w: 32, h: 50, antenna: false, style: 2 },
  { x: 236, w: 26, h: 66, antenna: false, style: 0 },
  { x: 260, w: 34, h: 72, antenna: true, style: 1 },
  { x: 292, w: 30, h: 48, antenna: false, style: 2 },
];
const FAR_PERIOD = 320;

// Midground city buildings (0.4x parallax), tile width = 384
const MID_BUILDINGS = [
  {
    x: 0,
    w: 58,
    h: 74,
    body: '#b84a39',
    shade: '#8c3328',
    trim: '#d97a54',
    awningA: '#d93838',
    awningB: '#f4ecd8',
    roof: 'watertower',
    cols: 4,
    rows: 4,
  },
  {
    x: 60,
    w: 48,
    h: 56,
    body: '#3e6f73',
    shade: '#2b5054',
    trim: '#629a9e',
    awningA: '#2f9e5b',
    awningB: '#f4ecd8',
    roof: 'ac',
    cols: 3,
    rows: 3,
  },
  {
    x: 110,
    w: 66,
    h: 84,
    body: '#c78c40',
    shade: '#99672a',
    trim: '#e5b265',
    awningA: '#2d6cdf',
    awningB: '#f4ecd8',
    roof: 'billboard',
    cols: 5,
    rows: 5,
  },
  {
    x: 178,
    w: 52,
    h: 62,
    body: '#5c5470',
    shade: '#403952',
    trim: '#83799c',
    awningA: '#d93838',
    awningB: '#f4d35e',
    roof: 'vents',
    cols: 3,
    rows: 3,
  },
  {
    x: 232,
    w: 64,
    h: 78,
    body: '#8e5a44',
    shade: '#693f2e',
    trim: '#b87d63',
    awningA: '#e07a22',
    awningB: '#f4ecd8',
    roof: 'watertower',
    cols: 4,
    rows: 4,
  },
  {
    x: 298,
    w: 44,
    h: 52,
    body: '#48769c',
    shade: '#325673',
    trim: '#6fa0c7',
    awningA: '#2f9e5b',
    awningB: '#f4ecd8',
    roof: 'ac',
    cols: 3,
    rows: 2,
  },
  {
    x: 344,
    w: 38,
    h: 68,
    body: '#a65c6e',
    shade: '#7c4050',
    trim: '#cc8193',
    awningA: '#2d6cdf',
    awningB: '#f4ecd8',
    roof: 'vents',
    cols: 2,
    rows: 4,
  },
];
const MID_PERIOD = 384;

// Near sidewalk props (1.0x parallax), tile width = 256
const SIDEWALK_PROPS = [
  { x: 22, type: 'lamp' },
  { x: 78, type: 'hydrant' },
  { x: 146, type: 'lamp' },
  { x: 194, type: 'trashcan' },
  { x: 232, type: 'box' },
];
const NEAR_PROP_PERIOD = 256;

function posMod(value, period) {
  return ((value % period) + period) % period;
}

function drawSkyAndSun(ctx, width, horizonY) {
  for (let i = 0; i < SKY_BANDS.length; i++) {
    const band = SKY_BANDS[i];
    if (band.y >= horizonY) break;
    const h = Math.min(band.h, horizonY - band.y);
    ctx.fillStyle = band.color;
    ctx.fillRect(0, band.y, width, h);
  }

  // Subtle retro dither pixels between top warm bands
  ctx.fillStyle = '#f29a63';
  for (let x = 0; x < width; x += 4) {
    ctx.fillRect(x, 107, 2, 1);
  }
  ctx.fillStyle = '#f3c68f';
  for (let x = 2; x < width; x += 4) {
    ctx.fillRect(x, 93, 2, 1);
  }

  // Crisp 8-bit low afternoon sun on the right
  const sunX = Math.floor(width * 0.78);
  const sunY = 86;
  ctx.fillStyle = '#ffd97d';
  ctx.fillRect(sunX - 9, sunY - 5, 18, 10);
  ctx.fillRect(sunX - 7, sunY - 7, 14, 14);
  ctx.fillRect(sunX - 5, sunY - 9, 10, 18);
  ctx.fillStyle = '#fff3b0';
  ctx.fillRect(sunX - 6, sunY - 4, 12, 8);
  ctx.fillRect(sunX - 4, sunY - 6, 8, 12);
}

function drawClouds(ctx, cameraX, frameTime, width) {
  const drift = (frameTime || 0) * 3.5;
  const scroll = Math.floor(cameraX * 0.05 + drift);

  for (let i = 0; i < CLOUDS.length; i++) {
    const c = CLOUDS[i];
    let x = Math.floor(posMod(c.x - scroll, CLOUD_PERIOD)) - 48;
    while (x < width) {
      if (x + c.w >= 0) {
        // Cloud underside shadow
        ctx.fillStyle = '#c8dff5';
        ctx.fillRect(x + 2, c.y + c.h - 3, c.w - 4, 3);
        // Main fluffy cloud body
        ctx.fillStyle = '#f4f7fc';
        ctx.fillRect(x + 4, c.y + 2, c.w - 8, c.h - 4);
        ctx.fillRect(x, c.y + 4, c.w, c.h - 6);
        ctx.fillRect(x + 8, c.y, Math.floor(c.w * 0.45), 3);
        ctx.fillRect(x + Math.floor(c.w * 0.48), c.y + 1, Math.floor(c.w * 0.28), 3);
      }
      x += CLOUD_PERIOD;
    }
  }
}

function drawFarSkyline(ctx, cameraX, width, baseLineY) {
  const scroll = Math.floor(cameraX * 0.15);
  const offset = posMod(scroll, FAR_PERIOD);

  for (let tileStart = -offset; tileStart < width; tileStart += FAR_PERIOD) {
    for (let i = 0; i < FAR_BUILDINGS.length; i++) {
      const b = FAR_BUILDINGS[i];
      const bx = Math.floor(tileStart + b.x);
      if (bx + b.w < 0 || bx >= width) continue;

      const by = baseLineY - b.h;

      // Silhouette body
      ctx.fillStyle = b.style === 1 ? '#3b4a78' : '#4a5687';
      ctx.fillRect(bx, by, b.w, b.h);

      // Right-edge shadow
      ctx.fillStyle = '#2d375e';
      ctx.fillRect(bx + b.w - 3, by, 3, b.h);

      // Rooftop ledge / antenna
      ctx.fillStyle = '#5e6b9c';
      ctx.fillRect(bx, by, b.w, 2);
      if (b.antenna) {
        const ax = bx + Math.floor(b.w / 2);
        ctx.fillStyle = '#3b4a78';
        ctx.fillRect(ax, by - 10, 1, 10);
        ctx.fillRect(ax - 2, by - 5, 5, 1);
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(ax, by - 11, 1, 1);
      }

      // Tiny distant pixel windows
      for (let wy = by + 5; wy < baseLineY - 12; wy += 6) {
        for (let wx = bx + 3; wx < bx + b.w - 5; wx += 5) {
          const lit = ((i * 7 + wx * 3 + wy) % 5) === 0;
          ctx.fillStyle = lit ? '#ffd97d' : '#6575a8';
          ctx.fillRect(wx, wy, 2, 3);
        }
      }
    }
  }
}

function drawWaterTower(ctx, x, roofY) {
  // Legs
  ctx.fillStyle = '#3b2c26';
  ctx.fillRect(x + 2, roofY - 7, 1, 7);
  ctx.fillRect(x + 11, roofY - 7, 1, 7);
  ctx.fillRect(x + 6, roofY - 7, 2, 7);
  ctx.fillRect(x + 2, roofY - 4, 10, 1);

  // Wooden tank
  ctx.fillStyle = '#7c5338';
  ctx.fillRect(x + 1, roofY - 16, 12, 9);
  ctx.fillStyle = '#5c3c27';
  ctx.fillRect(x + 10, roofY - 16, 3, 9);
  // Metal bands
  ctx.fillStyle = '#2f2b33';
  ctx.fillRect(x + 1, roofY - 14, 12, 1);
  ctx.fillRect(x + 1, roofY - 10, 12, 1);

  // Conical roof
  ctx.fillStyle = '#47424d';
  ctx.fillRect(x, roofY - 17, 14, 1);
  ctx.fillRect(x + 2, roofY - 19, 10, 2);
  ctx.fillRect(x + 4, roofY - 21, 6, 2);
  ctx.fillRect(x + 6, roofY - 22, 2, 1);
}

function drawMidBuildings(ctx, cameraX, width, sidewalkTopY) {
  const scroll = Math.floor(cameraX * 0.4);
  const offset = posMod(scroll, MID_PERIOD);

  for (let tileStart = -offset; tileStart < width; tileStart += MID_PERIOD) {
    for (let i = 0; i < MID_BUILDINGS.length; i++) {
      const b = MID_BUILDINGS[i];
      const bx = Math.floor(tileStart + b.x);
      if (bx + b.w < 0 || bx >= width) continue;

      const by = sidewalkTopY - b.h;

      // Building main facade
      ctx.fillStyle = b.body;
      ctx.fillRect(bx, by, b.w, b.h);

      // Right-side depth shade & left highlight
      ctx.fillStyle = b.shade;
      ctx.fillRect(bx + b.w - 4, by, 4, b.h);
      ctx.fillStyle = b.trim;
      ctx.fillRect(bx, by, 1, b.h);

      // Roof cornice
      ctx.fillStyle = b.trim;
      ctx.fillRect(bx - 1, by, b.w + 2, 3);
      ctx.fillStyle = b.shade;
      ctx.fillRect(bx, by + 3, b.w, 1);

      // Rooftop details
      if (b.roof === 'watertower') {
        drawWaterTower(ctx, bx + 8, by);
      } else if (b.roof === 'billboard') {
        ctx.fillStyle = '#2e2b36';
        ctx.fillRect(bx + 12, by - 4, 2, 4);
        ctx.fillRect(bx + 44, by - 4, 2, 4);
        ctx.fillStyle = '#f4ecd8';
        ctx.fillRect(bx + 8, by - 16, 42, 12);
        ctx.fillStyle = '#e03e52';
        ctx.fillRect(bx + 10, by - 14, 38, 8);
        // Retro pixel lettering blocks ("SK8")
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(bx + 14, by - 12, 6, 4);
        ctx.fillRect(bx + 23, by - 12, 8, 4);
        ctx.fillRect(bx + 34, by - 12, 10, 4);
      } else if (b.roof === 'ac') {
        ctx.fillStyle = '#8b95a3';
        ctx.fillRect(bx + 8, by - 6, 12, 6);
        ctx.fillStyle = '#5c6573';
        ctx.fillRect(bx + 10, by - 4, 6, 3);
        ctx.fillRect(bx + 26, by - 4, 8, 4);
      } else if (b.roof === 'vents') {
        ctx.fillStyle = '#6c7582';
        ctx.fillRect(bx + 6, by - 5, 7, 5);
        ctx.fillRect(bx + 16, by - 7, 6, 7);
        ctx.fillStyle = '#434a54';
        ctx.fillRect(bx + 17, by - 6, 4, 2);
      }

      // Upper-floor windows
      const storeTop = sidewalkTopY - 18;
      const winAreaW = b.w - 10;
      const colStep = Math.floor(winAreaW / b.cols);
      const winW = Math.min(6, Math.max(4, colStep - 4));
      const winH = 7;

      for (let r = 0; r < b.rows; r++) {
        const wy = by + 7 + r * 11;
        if (wy + winH >= storeTop - 2) break;
        for (let c = 0; c < b.cols; c++) {
          const wx = bx + 5 + c * colStep;
          // Sill & frame
          ctx.fillStyle = '#252836';
          ctx.fillRect(wx, wy, winW, winH);
          // Glass (warm lit or cool sky reflection)
          const isLit = ((i + r * 3 + c * 5) % 4) === 0;
          ctx.fillStyle = isLit ? '#ffd97d' : '#7cb8de';
          ctx.fillRect(wx + 1, wy + 1, winW - 2, winH - 2);
          // Glass shine pixel
          ctx.fillStyle = isLit ? '#fff5c2' : '#d6effc';
          ctx.fillRect(wx + 1, wy + 1, 1, 2);
          // Window sill
          ctx.fillStyle = b.trim;
          ctx.fillRect(wx - 1, wy + winH, winW + 2, 1);
        }
      }

      // Ground-floor storefront
      ctx.fillStyle = '#2b2833';
      ctx.fillRect(bx + 3, storeTop, b.w - 8, 18);

      // Shop display window
      const doorW = 10;
      const shopWinW = Math.max(10, b.w - 24);
      ctx.fillStyle = '#6eb8d4';
      ctx.fillRect(bx + 5, storeTop + 5, shopWinW, 10);
      ctx.fillStyle = '#bce6f5';
      ctx.fillRect(bx + 6, storeTop + 6, 3, 2);
      ctx.fillRect(bx + 6, storeTop + 8, 2, 2);

      // Shop door
      const doorX = bx + b.w - 15;
      ctx.fillStyle = '#4c3832';
      ctx.fillRect(doorX, storeTop + 4, doorW - 2, 14);
      ctx.fillStyle = '#f4d35e';
      ctx.fillRect(doorX + 1, storeTop + 11, 1, 1);

      // Striped awning above storefront
      const awningY = storeTop - 1;
      const awningW = b.w - 6;
      for (let sx = 0; sx < awningW; sx += 4) {
        const sw = Math.min(4, awningW - sx);
        ctx.fillStyle = (Math.floor(sx / 4) % 2 === 0) ? b.awningA : b.awningB;
        ctx.fillRect(bx + 2 + sx, awningY, sw, 4);
      }
      ctx.fillStyle = '#1f1d26';
      ctx.fillRect(bx + 2, awningY + 4, awningW, 1);
    }
  }
}

function drawStreetLamp(ctx, x, sidewalkY) {
  // Base and pole
  ctx.fillStyle = '#333945';
  ctx.fillRect(x - 1, sidewalkY - 3, 4, 3);
  ctx.fillRect(x, sidewalkY - 34, 2, 31);
  // Highlight on pole
  ctx.fillStyle = '#5c6678';
  ctx.fillRect(x, sidewalkY - 33, 1, 29);
  // Curved arm & lamp housing
  ctx.fillStyle = '#333945';
  ctx.fillRect(x, sidewalkY - 35, 9, 2);
  ctx.fillRect(x + 7, sidewalkY - 33, 4, 2);
  // Warm lamp glow
  ctx.fillStyle = '#ffe066';
  ctx.fillRect(x + 8, sidewalkY - 31, 2, 2);
}

function drawFireHydrant(ctx, x, sidewalkY) {
  ctx.fillStyle = '#b8252a';
  ctx.fillRect(x, sidewalkY - 10, 6, 10);
  ctx.fillStyle = '#e63946';
  ctx.fillRect(x + 1, sidewalkY - 11, 4, 10);
  // Side nozzles & cap
  ctx.fillStyle = '#d9d9d9';
  ctx.fillRect(x - 1, sidewalkY - 8, 1, 3);
  ctx.fillRect(x + 6, sidewalkY - 8, 1, 3);
  ctx.fillRect(x + 2, sidewalkY - 12, 2, 1);
  // Base flange
  ctx.fillStyle = '#7d191d';
  ctx.fillRect(x - 1, sidewalkY - 2, 8, 2);
}

function drawTrashCan(ctx, x, sidewalkY) {
  ctx.fillStyle = '#3d6347';
  ctx.fillRect(x, sidewalkY - 12, 9, 12);
  ctx.fillStyle = '#52805e';
  ctx.fillRect(x + 1, sidewalkY - 11, 6, 10);
  // Vertical ribs
  ctx.fillStyle = '#294531';
  ctx.fillRect(x + 2, sidewalkY - 10, 1, 8);
  ctx.fillRect(x + 5, sidewalkY - 10, 1, 8);
  // Rim
  ctx.fillStyle = '#73a380';
  ctx.fillRect(x - 1, sidewalkY - 13, 11, 2);
}

function drawNewspaperBox(ctx, x, sidewalkY) {
  ctx.fillStyle = '#2b59a1';
  ctx.fillRect(x, sidewalkY - 13, 9, 11);
  ctx.fillStyle = '#477cd1';
  ctx.fillRect(x + 1, sidewalkY - 12, 6, 9);
  ctx.fillStyle = '#f0ece1';
  ctx.fillRect(x + 2, sidewalkY - 11, 5, 4);
  ctx.fillStyle = '#252836';
  ctx.fillRect(x + 1, sidewalkY - 2, 2, 2);
  ctx.fillRect(x + 6, sidewalkY - 2, 2, 2);
}

function drawSidewalkAndStreet(ctx, cameraX, width, height, groundY) {
  const streetTop = 136;
  const curbTop = 134;
  const sidewalkTop = 124;

  // Sidewalk concrete slab
  ctx.fillStyle = '#a8adb8';
  ctx.fillRect(0, sidewalkTop, width, curbTop - sidewalkTop);
  // Subtle top shadow where buildings meet sidewalk
  ctx.fillStyle = '#7e8491';
  ctx.fillRect(0, sidewalkTop, width, 2);
  // Sidewalk slab seam lines (1.0x)
  const slabPeriod = 24;
  const slabOffset = posMod(Math.floor(cameraX), slabPeriod);
  ctx.fillStyle = '#8b919e';
  for (let x = -slabOffset; x < width; x += slabPeriod) {
    ctx.fillRect(Math.floor(x), sidewalkTop + 2, 1, curbTop - sidewalkTop - 2);
  }

  // Curb highlight and drop bevel
  ctx.fillStyle = '#cfd4de';
  ctx.fillRect(0, curbTop, width, 1);
  ctx.fillStyle = '#6f7582';
  ctx.fillRect(0, curbTop + 1, width, 1);

  // Sidewalk props (1.0x) positioned behind the curb so they never obstruct the street lane
  const propOffset = posMod(Math.floor(cameraX), NEAR_PROP_PERIOD);
  for (let tileStart = -propOffset; tileStart < width; tileStart += NEAR_PROP_PERIOD) {
    for (let i = 0; i < SIDEWALK_PROPS.length; i++) {
      const p = SIDEWALK_PROPS[i];
      const px = Math.floor(tileStart + p.x);
      if (px < -16 || px > width + 16) continue;
      if (p.type === 'lamp') {
        drawStreetLamp(ctx, px, curbTop - 1);
      } else if (p.type === 'hydrant') {
        drawFireHydrant(ctx, px, curbTop - 1);
      } else if (p.type === 'trashcan') {
        drawTrashCan(ctx, px, curbTop - 1);
      } else if (p.type === 'box') {
        drawNewspaperBox(ctx, px, curbTop - 1);
      }
    }
  }

  // Asphalt street (y = 136 to height)
  ctx.fillStyle = '#333642';
  ctx.fillRect(0, streetTop, width, height - streetTop);

  // Curb gutter shadow along top of asphalt
  ctx.fillStyle = '#23252e';
  ctx.fillRect(0, streetTop, width, 2);

  // Subtle top road edge line
  ctx.fillStyle = '#4e5366';
  ctx.fillRect(0, streetTop + 3, width, 1);

  // Asphalt pixel speckles scrolling at 1.0x for tactile motion
  const gritPeriod = 64;
  const gritOffset = posMod(Math.floor(cameraX), gritPeriod);
  ctx.fillStyle = '#3f4352';
  for (let gx = -gritOffset; gx < width; gx += gritPeriod) {
    const base = Math.floor(gx);
    ctx.fillRect(base + 5, 141, 2, 1);
    ctx.fillRect(base + 22, 145, 2, 1);
    ctx.fillRect(base + 39, 152, 3, 1);
    ctx.fillRect(base + 14, 169, 2, 1);
    ctx.fillRect(base + 51, 173, 3, 1);
  }

  // Dashed yellow center road markings (placed cleanly below skater groundY = 148)
  const dashPeriod = 36;
  const dashW = 18;
  const dashY = Math.max(groundY + 12, 160);
  const dashOffset = posMod(Math.floor(cameraX), dashPeriod);
  ctx.fillStyle = '#f2c14e';
  for (let dx = -dashOffset; dx < width; dx += dashPeriod) {
    ctx.fillRect(Math.floor(dx), dashY, dashW, 3);
  }
  // Crisp highlight on top edge of road dashes
  ctx.fillStyle = '#ffe599';
  for (let dx = -dashOffset; dx < width; dx += dashPeriod) {
    ctx.fillRect(Math.floor(dx), dashY, dashW, 1);
  }

  // Bottom road shoulder stripe
  ctx.fillStyle = '#262833';
  ctx.fillRect(0, height - 4, width, 4);
  ctx.fillStyle = '#d4d8e3';
  ctx.fillRect(0, height - 5, width, 1);
}

/**
 * Draws the multi-layer 8-bit city background onto a 320x180 logical canvas.
 */
export function drawCityBackground(
  ctx,
  cameraX = 0,
  frameTime = 0,
  width = 320,
  height = 180,
  groundY = 148
) {
  const camX = Number.isFinite(cameraX) ? cameraX : 0;
  const w = Math.floor(width);
  const h = Math.floor(height);
  const gY = Math.floor(groundY);

  drawSkyAndSun(ctx, w, 124);
  drawClouds(ctx, camX, frameTime, w);
  drawFarSkyline(ctx, camX, w, 124);
  drawMidBuildings(ctx, camX, w, 124);
  drawSidewalkAndStreet(ctx, camX, w, h, gY);
}
