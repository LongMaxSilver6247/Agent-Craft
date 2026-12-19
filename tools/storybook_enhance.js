// Storybook house enhancement (after player edits):
// 1) finish roof weathering (same-shape swaps only, preserve player accents)
// 2) furnish interior (ground + upper + tower/oriel nooks)
// 3) finish rear/south facade and garden
const phase = (mcp.args && mcp.args.phase) || 'all';
const OX = 2268, OZ = 430;
const BuiltInRegistries = Java.type('net.minecraft.core.registries.BuiltInRegistries');
const Identifier = Java.type('net.minecraft.resources.Identifier');
const BlockBuffer = Java.type('com.moulberry.axiom.world_modification.BlockBuffer');
const RegionHelper = Java.type('com.moulberry.axiom.utils.RegionHelper');
const BlockPos = Java.type('net.minecraft.core.BlockPos');
const Dispatcher = Java.type('com.moulberry.axiom.world_modification.Dispatcher');
const HE = Java.type('com.moulberry.axiom.world_modification.HistoryEntry');

const stateCache = {};
function st(id, props) {
  const key = id + '|' + (props ? JSON.stringify(props) : '');
  if (stateCache[key]) return stateCache[key];
  const b = BuiltInRegistries.BLOCK.getValue(Identifier.fromNamespaceAndPath('minecraft', id));
  if (!b || !b.defaultBlockState) throw new Error('missing block ' + id);
  let s = b.defaultBlockState();
  if (props) {
    const def = b.getStateDefinition();
    for (const k in props) {
      const p = def.getProperty(k);
      if (!p) throw new Error('missing prop ' + k + ' on ' + id);
      const ov = p.getValue(String(props[k]));
      if (!ov.isPresent()) throw new Error('bad value ' + props[k] + ' for ' + k + ' on ' + id);
      s = s.setValue(p, ov.get());
    }
  }
  stateCache[key] = s;
  return s;
}
const buf = new BlockBuffer();
let n = 0;
const occ = new Set();
function key(u, y, v) { return u + ',' + y + ',' + v; }
function curId(u, y, v) {
  const b = World.getBlock(OX + u, y, OZ + v);
  return b ? b.getId().replace('minecraft:', '') : 'null';
}
function curState(u, y, v) {
  const b = World.getBlock(OX + u, y, OZ + v);
  return b ? b.getRaw().toString() : '';
}
function rawSet(u, y, v, id, props) { buf.set(OX + u, y, OZ + v, st(id, props)); n++; occ.add(key(u, y, v)); }
function putAir(u, y, v, id, props) {
  const k = key(u, y, v);
  if (occ.has(k)) return false;
  if (curId(u, y, v) !== 'air') return false;
  rawSet(u, y, v, id, props);
  return true;
}
function isAir(u, y, v) {
  const k = key(u, y, v);
  return !occ.has(k) && curId(u, y, v) === 'air';
}

// deterministic value noise
function h2(ix, iz, seed) {
  let h = Math.imul(ix * 374761393 + iz * 668265263 + seed * 144665, 1274126177);
  h = h ^ (h >>> 13);
  h = Math.imul(h, 1274126177);
  return ((h >>> 0) % 10000) / 10000;
}
function vnoise(x, z, seed, scale) {
  const fx = x / scale, fz = z / scale;
  const ix = Math.floor(fx), iz = Math.floor(fz);
  const tx = fx - ix, tz = fz - iz;
  const sx = tx * tx * (3 - 2 * tx), sz = tz * tz * (3 - 2 * tz);
  const a = h2(ix, iz, seed), b = h2(ix + 1, iz, seed);
  const c = h2(ix, iz + 1, seed), d = h2(ix + 1, iz + 1, seed);
  return (a + (b - a) * sx) * (1 - sz) + (c + (d - c) * sx) * sz;
}

// ---------------------------------------------------------------------------
// 1) ROOF WEATHERING
// ---------------------------------------------------------------------------
const ROOF_ROWS = [
  null,
  { kind: 'full', y: -14 },
  { kind: 'full', y: -15 },
  { kind: 'slab', type: 'bottom', y: -15 },
  { kind: 'stair', y: -16 },
  { kind: 'stair', y: -17 },
  { kind: 'full', y: -18 },
  { kind: 'full', y: -19 },
  { kind: 'slab', type: 'bottom', y: -19 },
  { kind: 'full', y: -20 },
  { kind: 'slab', type: 'bottom', y: -20 },
  { kind: 'full', y: -21 },
  { kind: 'slab', type: 'bottom', y: -21 }
];
const TOWER = { cu: 2, cv: 2, R: 5.0 };
const ORIEL = { cu: 14, cv: 0, R: 4.7 };
const TOWER_CAP_R = [7.2, 7.0, 6.3, 5.5, 4.7, 3.9, 3.1, 2.4, 1.8, 1.3, 0.8, 0.4];
const ORIEL_CAP_R = [5.9, 5.6, 4.8, 4.0, 3.2, 2.4, 1.6, 0.9, 0.4];

const weatherStats = { deepslate_bricks: 0, deepslate_brick_slab: 0, deepslate_brick_stairs: 0, polished_deepslate: 0, polished_deepslate_slab: 0, polished_deepslate_stairs: 0, cracked_deepslate_bricks: 0, mossy_stone_bricks: 0, mossy_stone_brick_slab: 0, mossy_stone_brick_stairs: 0, moss_carpet: 0 };

function pickWeather(u, v, y, kind, opts) {
  // exposure: NW = 1, SE = 0
  const ns = Math.max(0, Math.min(1, (8 - v) / 8));
  const ws = Math.max(0, Math.min(1, (31 - u) / 31));
  const sun = 0.5 * ns + 0.5 * ws;
  const damp = 1 - sun;
  const lower = opts.lower !== undefined ? opts.lower : Math.abs(v - 8);
  const nAged = vnoise(u + 0.3 * y, v * 1.2 + y * 0.7, 31, 6.3);
  const nWorn = vnoise(u * 1.4 + y, v + 0.2 * y, 57, 3.4);
  const nCrack = vnoise(u * 1.1, v * 1.3 + y * 0.5, 71, 2.2);
  const nMoss = vnoise(u * 1.2 + 4, v * 1.5 + y * 0.9, 93, 4.6);
  const thAged = 0.59 - 0.06 * sun + (opts.agedBias || 0);
  const thWorn = 0.76 - 0.03 * sun + (opts.wornBias || 0);
  const thCrack = 0.74 + (opts.crackBias || 0);
  const thMoss = 0.62 - 0.06 * damp - (lower >= 7 ? 0.035 : 0) + (opts.mossBias || 0);

  let res = null;
  // NOTE: mossy_stone_bricks is far lighter than deepslate tile (L119 rgb~115,121,105)
  // -> use only dark deepslate-family variants for surface swaps; moss handled by moss_carpet films.
  if (nWorn > thWorn) {
    if (kind === 'full') res = 'polished_deepslate';
    else if (kind === 'slab') res = 'polished_deepslate_slab';
    else res = 'polished_deepslate_stairs';
  } else if (nCrack > thCrack && kind === 'full') {
    res = 'cracked_deepslate_bricks';
  } else if (nAged > thAged) {
    if (kind === 'full') res = 'deepslate_bricks';
    else if (kind === 'slab') res = 'deepslate_brick_slab';
    else res = 'deepslate_brick_stairs';
  }
  if (res) weatherStats[res] = (weatherStats[res] || 0) + 1;
  return res;
}

function weatherRoof() {
  // cleanup from earlier overly-bright moss variants / moss films
  const restoreMossy = (u, y, v, kind, facing) => {
    const id = curId(u, y, v);
    if (!/^mossy_stone_brick/.test(id)) return;
    if (kind === 'full') rawSet(u, y, v, 'deepslate_tiles');
    else if (kind === 'slab') rawSet(u, y, v, 'deepslate_tile_slab', { type: 'bottom' });
    else rawSet(u, y, v, 'deepslate_tile_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
  };
  for (let u = -2; u <= 33; u++) {
    restoreMossy(u, -13, 8, 'full');
    if (curId(u, -12, 8) === 'moss_carpet') rawSet(u, -12, 8, 'air');
  }
  for (let t = 1; t <= 12; t++) {
    const spec = ROOF_ROWS[t];
    for (const [v, facing] of [[8 - t, 'south'], [8 + t, 'north']]) {
      for (let u = -2; u <= 33; u++) {
        if (spec.kind === 'full') {
          restoreMossy(u, spec.y, v, 'full');
          if (curId(u, spec.y + 1, v) === 'moss_carpet') rawSet(u, spec.y + 1, v, 'air');
        } else if (spec.kind === 'slab') restoreMossy(u, spec.y, v, 'slab');
        else restoreMossy(u, spec.y, v, 'stair', facing);
      }
    }
  }
  // caps: clear mossy & roof moss carpet in cap area
  for (const [cu, cv, startY, radii] of [[TOWER.cu, TOWER.cv, -17, TOWER_CAP_R], [ORIEL.cu, ORIEL.cv, -20, ORIEL_CAP_R]]) {
    for (let i = 0; i < radii.length; i++) {
      const r = radii[i], y = startY + i, rr = Math.ceil(r + 1);
      for (let u = cu - rr; u <= cu + rr; u++) for (let v = cv - rr; v <= cv + rr; v++) {
        const dx = u - cu, dz = v - cv, d = Math.hypot(dx, dz);
        if (d > r + 0.05) continue;
        const id = curId(u, y, v);
        if (/^mossy_stone_brick/.test(id)) {
          let boundary = false;
          for (const [ex, ez] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.hypot(dx + ex, dz + ez) > r + 0.05) { boundary = true; break; }
          if (boundary && r > 1.0) {
            const ax = cu - u, az = cv - v;
            let facing;
            if (Math.abs(ax) >= Math.abs(az)) facing = (ax >= 0) ? 'east' : 'west';
            else facing = (az >= 0) ? 'south' : 'north';
            rawSet(u, y, v, 'deepslate_tile_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
          } else rawSet(u, y, v, 'deepslate_tiles');
        }
      }
    }
  }
  for (let y = -23; y <= -4; y++) {
    for (let u = -6; u <= 35; u++) for (let v = -8; v <= 24; v++) {
      if (curId(u, y, v) === 'moss_carpet') rawSet(u, y, v, 'air');
    }
  }
  // main roof rows
  for (let u = -2; u <= 33; u++) {
    // ridge
    if (curId(u, -13, 8) === 'deepslate_tiles') {
      const w = pickWeather(u, 8, -13, 'full', { lower: 0 });
      if (w) rawSet(u, -13, 8, w);
    }
    // ridge crest slab (a few aged pieces, same shape)
    if (curId(u, -12, 8) === 'deepslate_tile_slab') {
      const st0 = curState(u, -12, 8);
      if (/type=bottom/.test(st0)) {
        const w = pickWeather(u, 8, -12, 'slab', { lower: 0, agedBias: -0.12, mossBias: 0.15 });
        if (w && (w === 'deepslate_brick_slab' || w === 'polished_deepslate_slab' || w === 'mossy_stone_brick_slab'))
          rawSet(u, -12, 8, w, { type: 'bottom' });
      }
    }
  }
  for (let t = 1; t <= 12; t++) {
    const spec = ROOF_ROWS[t];
    for (const [v, facing] of [[8 - t, 'south'], [8 + t, 'north']]) {
      for (let u = -2; u <= 33; u++) {
        if (spec.kind === 'full') {
          if (curId(u, spec.y, v) !== 'deepslate_tiles') continue;
          const w = pickWeather(u, v, spec.y, 'full', { lower: t });
          if (w) rawSet(u, spec.y, v, w);
          // sparse moss film on flat full-block rows near damp lower eaves
          if (t >= 8 && isAir(u, spec.y + 1, v)) {
            const ns = Math.max(0, Math.min(1, (8 - v) / 8));
            const ws = Math.max(0, Math.min(1, (31 - u) / 31));
            const damp = 1 - (0.5 * ns + 0.5 * ws);
            const nm = vnoise(u * 1.2 + 4, v * 1.5 + spec.y * 0.9, 93, 4.2);
            const nm2 = vnoise(u * 1.9, v * 1.3, 137, 2.2);
            if (nm > 0.70 - 0.05 * damp && nm2 > 0.62) {
              rawSet(u, spec.y + 1, v, 'moss_carpet');
              weatherStats.moss_carpet++;
            }
          }
        } else if (spec.kind === 'slab') {
          if (curId(u, spec.y, v) !== 'deepslate_tile_slab') continue;
          const ss = curState(u, spec.y, v);
          if (!/type=bottom/.test(ss)) continue;
          const w = pickWeather(u, v, spec.y, 'slab', { lower: t });
          if (w) rawSet(u, spec.y, v, w, { type: 'bottom' });
        } else {
          if (curId(u, spec.y, v) !== 'deepslate_tile_stairs') continue;
          const w = pickWeather(u, v, spec.y, 'stair', { lower: t });
          if (w) rawSet(u, spec.y, v, w, { facing: facing, half: 'bottom', shape: 'straight' });
        }
      }
    }
  }
  // caps: exposed ring tiles + boundary stairs
  function weatherCap(cu, cv, startY, radii) {
    for (let i = 0; i < radii.length; i++) {
      const r = radii[i], y = startY + i, rr = Math.ceil(r + 1);
      const nextR = (i + 1 < radii.length) ? radii[i + 1] : 0;
      for (let u = cu - rr; u <= cu + rr; u++) for (let v = cv - rr; v <= cv + rr; v++) {
        const dx = u - cu, dz = v - cv, d = Math.hypot(dx, dz);
        if (d > r + 0.05) continue;
        let boundary = false;
        for (const [ex, ez] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (Math.hypot(dx + ex, dz + ez) > r + 0.05) { boundary = true; break; }
        }
        const lower = radii.length - 1 - i;
        const opts = { lower: 6 + (radii.length - 1 - i) * 0.25, agedBias: 0.05, mossBias: 0.03, wornBias: 0.04 };
        if (boundary && r > 1.0) {
          if (curId(u, y, v) !== 'deepslate_tile_stairs') continue;
          // preserve player placed brick/polished stairs (curId check already does)
          // determine facing
          const ax = cu - u, az = cv - v;
          let facing;
          if (Math.abs(ax) >= Math.abs(az)) facing = (ax >= 0) ? 'east' : 'west';
          else facing = (az >= 0) ? 'south' : 'north';
          const w = pickWeather(u, v, y, 'stair', { lower: 8, agedBias: 0.06, mossBias: 0.04, wornBias: 0.02 });
          if (w) rawSet(u, y, v, w, { facing: facing, half: 'bottom', shape: 'straight' });
        } else {
          if (curId(u, y, v) !== 'deepslate_tiles') continue;
          // only exposed tops (outside next layer) or outer shell tiles
          const exposedTop = Math.hypot(dx, dz) > nextR + 0.05;
          if (!exposedTop) continue;
          const w = pickWeather(u, v, y, 'full', { lower: 8, agedBias: 0.04, mossBias: 0.02, wornBias: 0.02 });
          if (w) rawSet(u, y, v, w);
        }
      }
    }
  }
  weatherCap(TOWER.cu, TOWER.cv, -17, TOWER_CAP_R);
  weatherCap(ORIEL.cu, ORIEL.cv, -20, ORIEL_CAP_R);
}

if (phase === 'all' || phase === 'roof') weatherRoof();

// ---------------------------------------------------------------------------
// 2) INTERIOR FURNISHING (ground + upper + tower/oriel nooks)
// ---------------------------------------------------------------------------
function beamX(u0, u1, y, v, id) {
  for (let u = u0; u <= u1; u++) putAir(u, y, v, id, { axis: 'x' });
}
function slabTop(u, y, v, id) { return putAir(u, y, v, id, { type: 'top' }); }
function slabBottom(u, y, v, id) { return putAir(u, y, v, id, { type: 'bottom' }); }
function stair(u, y, v, id, facing, half) {
  return putAir(u, y, v, id, { facing: facing, half: half || 'bottom', shape: 'straight' });
}
function fence(u, y, v, id) { return putAir(u, y, v, id); }

function rug(u0, u1, v0, v1, y, border, field, inner) {
  for (let u = u0; u <= u1; u++) for (let v = v0; v <= v1; v++) {
    const edge = (u === u0 || u === u1 || v === v0 || v === v1);
    let id = edge ? border : field;
    if (!edge && inner && u > u0 + 1 && u < u1 - 1 && v > v0 + 1 && v < v1 - 1) id = inner;
    putAir(u, y, v, id);
  }
}
function chairGround(u, v, facing) {
  putAir(u, -40, v, 'spruce_planks');
  stair(u, -39, v, 'spruce_stairs', facing, 'bottom');
}
function chairUpper(u, v, facing) {
  putAir(u, -29, v, 'spruce_planks');
  stair(u, -28, v, 'spruce_stairs', facing, 'bottom');
}

function buildInteriorGround() {
  // ---- fireplace / chimney breast at u26..28, v5..7 ----
  for (let u = 26; u <= 28; u++) for (let v = 5; v <= 7; v++) {
    for (let y = -40; y <= -31; y++) {
      // firebox opening: south-facing recess (v6..7, bottom 2 rows)
      if (v >= 6 && (y === -40 || y === -39)) continue;
      let id;
      if (y <= -38) id = 'stone_bricks';
      else if (y <= -35) id = 'tuff_bricks';
      else id = 'deepslate_bricks';
      putAir(u, y, v, id);
    }
  }
  // firebox back wall soot course
  for (let u = 26; u <= 28; u++) for (let y = -40; y <= -39; y++) putAir(u, y, 5, y === -40 ? 'deepslate_bricks' : 'deepslate_bricks');
  // hearth fire: three lit campfires
  for (let u = 26; u <= 28; u++) putAir(u, -40, 6, 'campfire', { facing: 'south', lit: 'true', signal_fire: 'false' });
  // hearth pad in front
  for (let u = 25; u <= 29; u++) putAir(u, -40, 8, 'stone_bricks');
  // mantel beam + decor
  for (let u = 25; u <= 29; u++) putAir(u, -37, 8, 'stripped_dark_oak_wood', { axis: 'x' });
  putAir(25, -36, 8, 'candle', { candles: '3', lit: 'true' });
  putAir(27, -36, 8, 'potted_blue_orchid');
  putAir(29, -36, 8, 'lantern', { hanging: 'false' });

  // ---- beams ----
  beamX(1, 30, -31, 5, 'stripped_dark_oak_wood');
  beamX(1, 30, -31, 11, 'stripped_dark_oak_wood');

  // ---- dining table (u12..15, v8..9) ----
  for (let u = 12; u <= 15; u++) for (let v = 8; v <= 9; v++) {
    fence(u, -40, v, 'dark_oak_fence');
    slabTop(u, -39, v, 'spruce_slab');
  }
  // runner + tabletop items
  for (let u = 13; u <= 14; u++) for (let v = 8; v <= 9; v++) putAir(u, -38, v, 'red_carpet');
  putAir(12, -38, 8, 'potted_blue_orchid');
  putAir(15, -38, 8, 'cake', { bites: '0' });
  putAir(12, -38, 9, 'candle', { candles: '2', lit: 'true' });
  putAir(15, -38, 9, 'lantern', { hanging: 'false' });
  // chairs around table
  chairGround(13, 7, 'north'); chairGround(14, 7, 'north');
  chairGround(13, 10, 'south'); chairGround(14, 10, 'south');
  chairGround(11, 8, 'west'); chairGround(16, 9, 'east');

  // ---- kitchen counters ----
  // west run u=1, v8..15
  const westBase = { 8: 'spruce_planks', 9: 'barrel', 10: 'crafting_table', 11: 'furnace', 12: 'smoker', 13: 'spruce_planks', 14: 'barrel', 15: 'spruce_planks' };
  for (let v = 8; v <= 15; v++) {
    let props = null;
    if (v === 11 || v === 12) props = { facing: 'east' };
    putAir(1, -40, v, westBase[v], props);
    putAir(1, -39, v, 'oak_planks');
  }
  putAir(1, -38, 9, 'potted_blue_orchid');
  putAir(1, -38, 11, 'lantern', { hanging: 'false' });
  putAir(1, -38, 13, 'cauldron');
  putAir(1, -38, 15, 'potted_fern');
  // south run v=15, u2..9
  const southBase = { 2: 'spruce_planks', 3: 'barrel', 4: 'spruce_planks', 5: 'spruce_planks', 6: 'furnace', 7: 'barrel', 8: 'spruce_planks', 9: 'spruce_planks' };
  for (let u = 2; u <= 9; u++) {
    let props = (u === 6) ? { facing: 'north' } : null;
    putAir(u, -40, 15, southBase[u], props);
    putAir(u, -39, 15, 'oak_planks');
  }
  putAir(4, -38, 15, 'potted_fern');
  putAir(6, -38, 15, 'lantern', { hanging: 'false' });
  putAir(8, -38, 15, 'potted_red_tulip');

  // ---- NE writing desk under north window (u27..30, v1) ----
  for (let u = 27; u <= 30; u++) {
    fence(u, -40, 1, 'dark_oak_fence');
    slabTop(u, -39, 1, 'spruce_slab');
  }
  putAir(27, -38, 1, 'candle', { candles: '2', lit: 'true' });
  putAir(28, -38, 1, 'potted_blue_orchid');
  putAir(29, -38, 1, 'lectern', { facing: 'south', has_book: 'true' });
  putAir(30, -38, 1, 'lantern', { hanging: 'false' });
  chairGround(29, 2, 'south');
  // east wall bookcase
  for (let v = 8; v <= 10; v++) for (let y = -40; y <= -37; y++) {
    putAir(30, y, v, ((v + y) % 2 === 0) ? 'bookshelf' : 'chiseled_bookshelf');
  }
  putAir(30, -36, 9, 'potted_fern');

  // ---- living area (south-east): sofa, coffee table ----
  // sofa facing north toward fireplace
  for (let u = 25; u <= 28; u++) {
    putAir(u, -40, 12, 'dark_oak_planks');
    putAir(u, -40, 13, 'dark_oak_planks');
    putAir(u, -39, 12, 'red_wool');
    putAir(u, -39, 13, 'red_wool');
    putAir(u, -38, 13, 'red_wool');
  }
  // coffee table u26..27, v10
  fence(26, -40, 10, 'dark_oak_fence'); fence(27, -40, 10, 'dark_oak_fence');
  slabTop(26, -39, 10, 'spruce_slab'); slabTop(27, -39, 10, 'spruce_slab');
  putAir(26, -38, 10, 'potted_fern');
  putAir(27, -38, 10, 'candle', { candles: '3', lit: 'true' });

  // ---- oriel ground bay: window seat + plants + hanging lantern ----
  for (let u = 12; u <= 16; u++) {
    putAir(u, -40, -2, 'spruce_planks');
    const cush = (u % 2 === 0) ? 'blue_wool' : 'white_wool';
    putAir(u, -39, -2, cush);
  }
  putAir(11, -40, -2, 'potted_fern');
  putAir(17, -40, -2, 'potted_blue_orchid');
  putAir(14, -31, -1, 'lantern', { hanging: 'true' });
  putAir(18, -40, 2, 'potted_flowering_azalea_bush');

  // ---- rugs / mats ----
  rug(10, 17, 6, 11, -40, 'brown_carpet', 'red_carpet');
  rug(24, 29, 9, 13, -40, 'brown_carpet', 'blue_carpet');
  rug(12, 16, 2, 4, -40, 'brown_carpet', 'white_carpet');
  for (let u = 23; u <= 24; u++) for (let v = 3; v <= 4; v++) putAir(u, -40, v, 'brown_carpet');
}

function buildInteriorUpper() {
  // beams under upper ceiling
  beamX(1, 30, -22, 5, 'stripped_dark_oak_wood');
  beamX(1, 30, -22, 11, 'stripped_dark_oak_wood');

  // ---- east bedroom: bed u23..25, v12..14 head south v14 ----
  for (let u = 23; u <= 25; u++) for (let v = 12; v <= 14; v++) putAir(u, -29, v, 'spruce_planks');
  for (let u = 23; u <= 25; u++) {
    putAir(u, -28, 14, 'white_wool');  // pillows
    putAir(u, -28, 13, 'blue_wool');
    putAir(u, -28, 12, 'blue_wool');
  }
  // headboard at v15
  for (let u = 23; u <= 25; u++) { putAir(u, -29, 15, 'dark_oak_planks'); putAir(u, -28, 15, 'dark_oak_planks'); }
  // nightstands
  putAir(22, -29, 14, 'dark_oak_planks'); putAir(22, -28, 14, 'lantern', { hanging: 'false' });
  putAir(26, -29, 14, 'dark_oak_planks'); putAir(26, -28, 14, 'potted_blue_orchid');

  // bedroom desk under N upper window (u27..30, v1)
  for (let u = 27; u <= 30; u++) { fence(u, -29, 1, 'dark_oak_fence'); slabTop(u, -28, 1, 'dark_oak_slab'); }
  putAir(27, -27, 1, 'potted_fern');
  putAir(28, -27, 1, 'candle', { candles: '2', lit: 'true' });
  putAir(29, -27, 1, 'potted_blue_orchid');
  putAir(30, -27, 1, 'lantern', { hanging: 'false' });
  chairUpper(29, 2, 'south');

  // wardrobe/bookcase along east wall u30, v8..10 (3 high)
  for (let v = 8; v <= 10; v++) for (let y = -29; y <= -27; y++) {
    putAir(30, y, v, ((v + y) % 2 === 0) ? 'bookshelf' : 'chiseled_bookshelf');
  }
  putAir(30, -26, 9, 'potted_fern');

  // ---- west study desk along W upper window (u1, v10..12) ----
  for (let v = 10; v <= 12; v++) { fence(1, -29, v, 'dark_oak_fence'); slabTop(1, -28, v, 'spruce_slab'); }
  putAir(1, -27, 10, 'potted_blue_orchid');
  putAir(1, -27, 11, 'lectern', { facing: 'east', has_book: 'true' });
  putAir(1, -27, 12, 'lantern', { hanging: 'false' });
  chairUpper(2, 11, 'east');

  // bookcase along south wall between windows (u9..13, v15)
  for (let u = 9; u <= 13; u++) for (let y = -29; y <= -27; y++) {
    putAir(u, y, 15, ((u + y) % 2 === 0) ? 'bookshelf' : 'chiseled_bookshelf');
  }
  putAir(11, -26, 15, 'potted_fern');
  putAir(9, -26, 15, 'candle', { candles: '4', lit: 'true' });

  // ---- oriel upper bay: window seat ----
  for (let u = 12; u <= 16; u++) {
    putAir(u, -29, -2, 'spruce_planks');
    putAir(u, -28, -2, (u % 2 === 0) ? 'blue_wool' : 'white_wool');
  }
  putAir(11, -29, -2, 'potted_fern');
  putAir(17, -29, -2, 'potted_blue_orchid');

  // ---- tower upper chamber nook (center 2,2), on upper floor v>=1 ----
  // desk at v1 facing tower front window
  for (let u = 1; u <= 3; u++) { fence(u, -29, 1, 'dark_oak_fence'); slabTop(u, -28, 1, 'spruce_slab'); }
  putAir(1, -27, 1, 'potted_blue_orchid');
  putAir(2, -27, 1, 'lantern', { hanging: 'false' });
  putAir(3, -27, 1, 'candle', { candles: '2', lit: 'true' });
  chairUpper(2, 2, 'south');
  putAir(2, -22, 1, 'lantern', { hanging: 'true' });
  putAir(4, -29, 1, 'potted_flowering_azalea_bush');

  // ---- upper rugs ----
  rug(22, 27, 9, 11, -29, 'brown_carpet', 'blue_carpet');
  rug(12, 17, 4, 8, -29, 'brown_carpet', 'light_blue_carpet');
}

if (phase === 'all' || phase === 'interior') {
  buildInteriorGround();
  buildInteriorUpper();
}



// ---------------------------------------------------------------------------
// 3) REAR / SOUTH FACADE + GARDEN
// ---------------------------------------------------------------------------
const WIN_S_ALL = [
  { u: [5, 8], y: [-37, -32], ground: true },
  { u: [14, 17], y: [-37, -32], ground: true },
  { u: [23, 26], y: [-37, -32], ground: true },
  { u: [5, 8], y: [-27, -23], ground: false },
  { u: [14, 17], y: [-27, -23], ground: false },
  { u: [23, 26], y: [-27, -23], ground: false }
];
function buildBack() {
  // ---- rear window shelf frames (matching player's front technique) ----
  for (const o of WIN_S_ALL) {
    const u0 = o.u[0], u1 = o.u[1], u3 = u1, y0 = o.y[0], y1 = o.y[1];
    // vertical edges: replace open trapdoor shutters with opaque spruce shelf thin walls
    for (const [u, facing] of [[u0 - 1, 'west'], [u1 + 1, 'east']]) {
      for (let y = y0; y <= y1; y++) {
        const cid = curId(u, y, 17);
        if (cid === 'spruce_trapdoor' || cid === 'oak_trapdoor' || cid === 'air') {
          rawSet(u, y, 17, 'spruce_shelf', { facing: facing });
        }
      }
    }
    // curved top arch: outer corner shelves + thin closed trapdoor lintel + inner step
    // row y1 (top row of opening, exterior)
    putAir(u0, y1, 17, 'oak_shelf', { facing: 'east' });
    putAir(u3, y1, 17, 'oak_shelf', { facing: 'west' });
    for (let u = u0 + 1; u <= u1 - 1; u++) {
      putAir(u, y1, 17, 'spruce_trapdoor', { open: 'false', half: 'top', facing: 'south' });
    }
    // row y1-1 inner curve shelves
    putAir(u0, y1 - 1, 17, 'spruce_shelf', { facing: 'east' });
    putAir(u3, y1 - 1, 17, 'spruce_shelf', { facing: 'west' });
    // upper windows: flower box leaves + hanging vines
    if (!o.ground) {
      for (let u = u0; u <= u1; u++) {
        const id = (u === u0 || u === u1) ? 'azalea_leaves' : 'flowering_azalea_leaves';
        putAir(u, y0, 17, id);
      }
      // vines hanging outside (v=18, attach north to leaves/sill)
      const vx1 = u0 + 1, vx2 = u0 + 2;
      putAir(vx1, y0, 18, 'vine', { north: 'true' });
      putAir(vx2, y0, 18, 'vine', { north: 'true' });
      putAir(vx1, y0 - 1, 18, 'vine', { north: 'true' });
      putAir(vx1, y0 - 2, 18, 'vine', { north: 'true' });
      putAir(vx2, y0 - 1, 18, 'vine', { north: 'true' });
    }
  }

  // ---- south timber corner posts ----
  for (const cu of [0, 31]) {
    for (let y = -39; y <= -21; y++) rawSet(cu, y, 16, 'stripped_dark_oak_wood', { axis: 'y' });
  }

  // ---- rear sitting patio / garden ----
  const patio = new Set();
  function onPatio(u, v) { return patio.has(u + ',' + v); }
  // irregular flagstone pad around u12..20, v19..22
  for (let u = 11; u <= 21; u++) for (let v = 19; v <= 22; v++) {
    const dx = (u - 16) / 5.2, dz = (v - 20.5) / 2.4;
    const edgeNoise = (vnoise(u, v, 211, 2.1) - 0.5) * 0.45;
    if (dx * dx + dz * dz > 1 + edgeNoise) continue;
    if (curId(u, -43, v) !== 'grass_block') continue;
    if (curId(u, -42, v) !== 'air') continue;
    const n1 = vnoise(u, v, 223, 1.6);
    let id;
    if (n1 < 0.22) id = 'gravel';
    else if (n1 < 0.42) id = 'cobblestone';
    else if (n1 < 0.60) id = 'stone';
    else if (n1 < 0.72) id = 'tuff';
    else if (n1 < 0.82) id = 'mossy_stone_bricks';
    else if (n1 < 0.90) id = 'stone_bricks';
    else if (n1 < 0.95) id = 'moss_block';
    else id = 'dirt_path';
    rawSet(u, -43, v, id);
    patio.add(u + ',' + v);
  }
  // pebble buttons on patio
  for (const k of Array.from(patio)) {
    const [u, v] = k.split(',').map(Number);
    const h = h2(u, v, 241);
    if (h < 0.13 && curId(u, -42, v) === 'air') rawSet(u, -42, v, 'stone_button', { face: 'floor', facing: 'north', powered: 'false' });
  }
  // bench against raised plinth: u14..17, v18, seats face south (high back north)
  for (let u = 14; u <= 17; u++) stair(u, -42, 18, 'spruce_stairs', 'north', 'bottom');
  // side barrel with lantern
  putAir(18, -42, 18, 'barrel', { facing: 'up' });
  putAir(18, -41, 18, 'lantern', { hanging: 'false' });
  putAir(13, -42, 18, 'potted_flowering_azalea_bush');

  // west utility corner: barrels, composter, rain cauldron
  putAir(8, -42, 18, 'barrel', { facing: 'up' });
  putAir(9, -42, 18, 'barrel', { facing: 'up' });
  putAir(10, -42, 18, 'composter', { level: '4' });
  putAir(11, -42, 18, 'water_cauldron', { level: '3' });

  // east woodpile under south wall segment
  const logs = [
    [27, -42, 18, 'spruce_log'], [28, -42, 18, 'spruce_log'], [29, -42, 18, 'dark_oak_log'],
    [27, -41, 18, 'spruce_log'], [28, -41, 18, 'spruce_log'],
    [28, -40, 18, 'oak_log']
  ];
  for (const [u, y, v, id] of logs) putAir(u, y, v, id, { axis: 'x' });
  // small stone lantern posts flanking patio
  for (const [u, v] of [[12, 20], [20, 20]]) {
    putAir(u, -42, v, 'stone_brick_wall', { up: 'true' });
    putAir(u, -41, v, 'stone_brick_wall', { up: 'true' });
    putAir(u, -40, v, 'lantern', { hanging: 'false' });
  }

  // rear herb/flower scatter + beds (only on grass)
  const flowers = ['dandelion', 'poppy', 'azure_bluet', 'oxeye_daisy', 'cornflower'];
  for (let u = 2; u <= 30; u++) for (let v = 18; v <= 26; v++) {
    if (u >= 13 && u <= 21 && v >= 17 && v <= 22) continue; // keep bench/patio clear
    if (u >= 7 && u <= 12 && v === 18) continue; // utility props
    if (u >= 26 && u <= 30 && v === 18) continue; // woodpile
    if (u >= 27 && u <= 30 && v === 17) continue;
    if (onPatio(u, v)) continue;
    if (curId(u, -42, v) !== 'air') continue;
    if (curId(u, -43, v) !== 'grass_block') continue;
    const n1 = vnoise(u * 1.3, v * 1.3, 307, 3.2);
    const h = h2(u, v, 311);
    // garden bed south-west: denser ferns/flowers
    const bed = (u >= 3 && u <= 7 && v >= 19 && v <= 22);
    let threshold = bed ? 0.42 : 0.20;
    if (n1 > threshold && h < 0.85) {
      let id;
      const r = h2(u, v, 317);
      if (bed && r < 0.35) id = 'fern';
      else if (r < 0.35) id = 'short_grass';
      else if (r < 0.45) id = 'fern';
      else id = flowers[Math.floor(r * 7) % flowers.length];
      putAir(u, -42, v, id);
    }
  }
  // ivy strands on exposed south wall (v=17, attach north to wall v=16)
  const ivy = [
    [2, -39], [2, -38], [2, -37], [2, -36], [2, -35], [2, -34], [2, -33],
    [3, -36], [3, -35], [3, -34],
    [11, -39], [11, -38], [11, -37], [11, -36],
    [10, -36], [10, -35],
    [29, -38], [29, -37], [29, -36], [29, -35], [29, -34], [29, -33], [29, -32],
    [28, -35], [28, -34], [28, -33]
  ];
  for (const [u, y] of ivy) {
    if (curId(u, y, 17) === 'air') {
      const behind = curId(u, y, 16);
      if (behind !== 'air') rawSet(u, y, 17, 'vine', { north: 'true' });
    }
  }
}

if (phase === 'all' || phase === 'back') buildBack();

mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(OX, -42, OZ), 'Storybook enhance: ' + phase, HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(45);
console.log('enhance phase=' + phase, 'queued=' + n, 'stats=' + JSON.stringify(weatherStats), 'hist=' + Dispatcher.getHistoryDataCount(), 'pos=' + Dispatcher.getHistoryPosition(false));
