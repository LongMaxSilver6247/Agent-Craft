// Storybook house rework 2:
// - remove ALL copper + gold/lantern finials
// - rebuild roof from scratch (curved deepslate-tile profile, solid stairs/slabs)
// - rebuild tower/oriel caps in deepslate tile, no finials
// - shade tower stone ground wall (stone_bricks -> tuff_bricks -> deepslate_bricks)
// - refine window trim (deepslate hoods, thin trapdoor sills) + slate door canopy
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
function hsh(x, z) {
  let h = (x * 374761393 + z * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return Math.abs(h);
}
function dither(x, y, z, seed) {
  const h = hsh(Math.floor(x / 2) * 31 + Math.floor(y / 2) * 7 + seed * 101,
                Math.floor(z / 2) * 43 + Math.floor(y / 2) * 13 + seed * 53);
  return (h % 1000) / 1000;
}
const buf = new BlockBuffer();
let n = 0;
function put(u, y, v, id, props) { buf.set(OX + u, y, OZ + v, st(id, props)); n++; }

// --- shading model ---
const LX = -0.7071, LZ = -0.7071;
function normalT(nx, nz) {
  const d = nx * LX + nz * LZ;
  return 0.17 + 0.83 * Math.max(0, d);
}
function vertT(base, y, yLow, yHigh) {
  const h = (y - yLow) / Math.max(1, yHigh - yLow);
  let t = base + 0.14 * (h - 0.45);
  if (y === yLow) t -= 0.06;
  if (y === yHigh) t -= 0.28;
  else if (y === yHigh - 1) t -= 0.12;
  return Math.max(0, Math.min(1, t));
}
const PLANKS = ['dark_oak_planks', 'spruce_planks', 'jungle_planks', 'oak_planks', 'birch_planks'];
function wood(t, u, y, v, seed) {
  t = Math.max(0, Math.min(1, t));
  const f = t * (PLANKS.length - 1);
  const k = Math.min(PLANKS.length - 1, Math.floor(f));
  const frac = f - k;
  let idx = k;
  if (k < PLANKS.length - 1 && frac >= 0.40) {
    if (frac > 0.60) idx = k + 1;
    else idx = (dither(OX + u, y, OZ + v, seed) < (frac - 0.40) / 0.20) ? k + 1 : k;
  }
  return PLANKS[idx];
}
const STONES = ['deepslate_bricks', 'tuff_bricks', 'stone_bricks'];
function stoneShade(t, u, y, v, seed) {
  t = Math.max(0, Math.min(1, t));
  const f = t * (STONES.length - 1);
  const k = Math.min(STONES.length - 1, Math.floor(f));
  const frac = f - k;
  let idx = k;
  if (k < STONES.length - 1 && frac >= 0.38) {
    if (frac > 0.62) idx = k + 1;
    else idx = (dither(OX + u, y, OZ + v, seed || 13) < (frac - 0.38) / 0.24) ? k + 1 : k;
  }
  return STONES[idx];
}
function gableT(nx, nz, y) {
  const base = normalT(nx, nz);
  const h = Math.max(0, Math.min(1, (y + 20) / 9));
  return base * (0.98 - 0.14 * h) - 0.04 * h;
}

const GY0 = -40, GY1 = -31, BELT = -30, UY0 = -29, UY1 = -21;
const TOWER = { cu: 2, cv: 2, R: 5.0 };
const ORIEL = { cu: 14, cv: 0, R: 4.7 };
function distC(u, v, c) { return Math.hypot(u - c.cu, v - c.cv); }

const WIN_N = [
  { u: [28, 30], y: [-38, -32] }, { u: [28, 30], y: [-27, -23] }
];
const WIN_S = [
  { u: [5, 8], y: [-37, -32] }, { u: [14, 17], y: [-37, -32] }, { u: [23, 26], y: [-37, -32] },
  { u: [5, 8], y: [-27, -23] }, { u: [14, 17], y: [-27, -23] }, { u: [23, 26], y: [-27, -23] }
];
const WIN_E = [
  { v: [4, 6], y: [-37, -32] }, { v: [11, 13], y: [-37, -32] },
  { v: [4, 6], y: [-27, -23] }, { v: [11, 13], y: [-27, -23] }
];
const WIN_W = [
  { v: [10, 12], y: [-37, -32] }, { v: [10, 12], y: [-27, -23] }
];
const TOWER_CAP_R = [7.2, 7.0, 6.3, 5.5, 4.7, 3.9, 3.1, 2.4, 1.8, 1.3, 0.8, 0.4];
const ORIEL_CAP_R = [5.9, 5.6, 4.8, 4.0, 3.2, 2.4, 1.6, 0.9, 0.4];

// ---------------------------------------------------------------------------
// clear old roof / gables / caps (copper + dark oak tails)
// ---------------------------------------------------------------------------
function clearOldRoof() {
  // old flare rows (north v=-6..-1, south 17..22) full strip
  for (const v of [-6, -5, -4, -3, -2, -1, 17, 18, 19, 20, 21, 22]) {
    for (let u = -2; u <= 33; u++) for (let y = -23; y <= -18; y++) put(u, y, v, 'air');
  }
  // old main roof rows + bargeboards (u=-2..33), v=-2..18
  for (let v = -2; v <= 18; v++) {
    if (v === 8) {
      for (let u = -2; u <= 33; u++) for (let y = -11; y <= -9; y++) put(u, y, v, 'air');
      continue;
    }
    const ys = -11 - Math.abs(v - 8);
    for (let u = -2; u <= 33; u++) for (let y = ys - 1; y <= ys + 1; y++) put(u, y, v, 'air');
  }
  // old gable walls / oculus at u=0 and u=31
  for (const gu of [0, 31]) {
    for (let v = 0; v <= 16; v++) for (let y = -20; y <= -8; y++) put(gu, y, v, 'air');
  }
  // old copper caps + gold/lantern finials
  for (let i = 0; i < TOWER_CAP_R.length; i++) {
    const r = TOWER_CAP_R[i], y = -17 + i, rr = Math.ceil(r + 1);
    for (let u = TOWER.cu - rr; u <= TOWER.cu + rr; u++) for (let v = TOWER.cv - rr; v <= TOWER.cv + rr; v++) {
      if (Math.hypot(u - TOWER.cu, v - TOWER.cv) <= r + 0.05) put(u, y, v, 'air');
    }
  }
  put(TOWER.cu, -5, TOWER.cv, 'air');
  put(TOWER.cu, -4, TOWER.cv, 'air');
  for (let i = 0; i < ORIEL_CAP_R.length; i++) {
    const r = ORIEL_CAP_R[i], y = -20 + i, rr = Math.ceil(r + 1);
    for (let u = ORIEL.cu - rr; u <= ORIEL.cu + rr; u++) for (let v = ORIEL.cv - rr; v <= ORIEL.cv + rr; v++) {
      if (Math.hypot(u - ORIEL.cu, v - ORIEL.cv) <= r + 0.05) put(u, y, v, 'air');
    }
  }
  put(ORIEL.cu, -11, ORIEL.cv, 'air');
  put(ORIEL.cu, -10, ORIEL.cv, 'air');
}

// ---------------------------------------------------------------------------
// new curved deepslate-tile roof
// profile from ridge v=8 outward, t=1..12:
//   top slab, top slab, bottom slab, stair, stair, top slab, top slab,
//   bottom slab, top slab, bottom slab, top slab, bottom slab
// (heights -13..-13.5.. etc; concave bell-cast curve, solid stair rows)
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
function roofRowAtV(v) {
  if (v === 8) return { kind: 'ridge', y: -13 };
  const t = Math.abs(v - 8);
  if (t < 1 || t > 12) return null;
  return ROOF_ROWS[t];
}
function buildNewRoof() {
  // ridge + low crest slab (no gold ends)
  for (let u = -2; u <= 33; u++) put(u, -13, 8, 'deepslate_tiles');
  for (let u = -2; u <= 33; u++) put(u, -12, 8, 'deepslate_tile_slab', { type: 'bottom' });
  for (let t = 1; t <= 12; t++) {
    const spec = ROOF_ROWS[t];
    for (const [v, facing] of [[8 - t, 'south'], [8 + t, 'north']]) {
      for (let u = -2; u <= 33; u++) {
        if (spec.kind === 'stair') {
          put(u, spec.y, v, 'deepslate_tile_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
          put(u, spec.y - 1, v, 'deepslate_tiles');
        } else if (spec.kind === 'full') {
          put(u, spec.y, v, 'deepslate_tiles');
        } else {
          put(u, spec.y, v, 'deepslate_tile_slab', { type: spec.type });
        }
      }
    }
  }
  // gable walls rebuilt to new roof underside, with small round oculus (slate ring)
  for (const gu of [0, 31]) {
    const nx = (gu === 0) ? -1 : 1;
    for (let v = 0; v <= 16; v++) {
      const spec = roofRowAtV(v);
      const topWood = spec.y - 1;
      for (let y = -20; y <= topWood; y++) {
        const d = Math.hypot(v - 8, y + 17);
        if (d <= 1.9) put(gu, y, v, 'glass');
        else if (d <= 2.65) put(gu, y, v, 'deepslate_tiles');
        else put(gu, y, v, wood(gableT(nx, 0, y), gu, y, v, 11 + gu));
      }
    }
  }
  // slate cornice course closing roof-wall junction (main wall segments)
  for (let u = 20; u <= 31; u++) put(u, -20, 0, 'deepslate_tiles');
  for (let u = 0; u <= 31; u++) put(u, -20, 16, 'deepslate_tiles');
  for (let v = 0; v <= 16; v++) put(31, -20, v, 'deepslate_tiles');
  for (let v = 8; v <= 16; v++) put(0, -20, v, 'deepslate_tiles');
  // rebuild chimney column + cap (stone, unchanged family)
  for (let u = 26; u <= 28; u++) for (let v = 5; v <= 7; v++) {
    const d = Math.hypot(u - 27, v - 6);
    for (let y = -19; y <= -5; y++) {
      let id = (y === -19 || y === -5) ? 'chiseled_stone_bricks' : 'stone_bricks';
      if (d > 1.5) { if (y === -19 || y === -5) continue; }
      put(u, y, v, id);
    }
  }
  for (let u = 25; u <= 29; u++) for (let v = 4; v <= 8; v++) {
    const inSquare = (u >= 26 && u <= 28 && v >= 5 && v <= 7);
    if (!inSquare && !(u === 25 || u === 29 || v === 4 || v === 8)) continue;
    if (u === 25 || u === 29 || v === 4 || v === 8) put(u, -4, v, 'stone_brick_slab', { type: 'bottom' });
  }
  put(27, -4, 6, 'stone_bricks');
  put(27, -3, 6, 'stone_brick_slab', { type: 'bottom' });
  // new caps in deepslate tile (same silhouette, no gold/lantern finial)
  const capLayer = (cu, cv, layers) => {
    for (const L of layers) {
      const r = L.r, y = L.y, rr = Math.ceil(r + 1);
      for (let u = cu - rr; u <= cu + rr; u++) for (let v = cv - rr; v <= cv + rr; v++) {
        const dx = u - cu, dz = v - cv, d = Math.hypot(dx, dz);
        if (d > r + 0.05) continue;
        let boundary = false;
        for (const [ex, ez] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (Math.hypot(dx + ex, dz + ez) > r + 0.05) { boundary = true; break; }
        }
        if (boundary && r > 1.0) {
          const ax = cu - u, az = cv - v;
          let facing;
          if (Math.abs(ax) >= Math.abs(az)) facing = (ax >= 0) ? 'east' : 'west';
          else facing = (az >= 0) ? 'south' : 'north';
          put(u, y, v, 'deepslate_tile_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
        } else {
          put(u, y, v, 'deepslate_tiles');
        }
      }
    }
  };
  capLayer(TOWER.cu, TOWER.cv, TOWER_CAP_R.map((r, i) => ({ y: -17 + i, r: r })));
  put(TOWER.cu, -5, TOWER.cv, 'deepslate_tile_slab', { type: 'bottom' });
  capLayer(ORIEL.cu, ORIEL.cv, ORIEL_CAP_R.map((r, i) => ({ y: -20 + i, r: r })));
  put(ORIEL.cu, -11, ORIEL.cv, 'deepslate_tile_slab', { type: 'bottom' });
}

// ---------------------------------------------------------------------------
// rebuild tower shell: stone-shaded ground floor + shaded wood upper + window
// ---------------------------------------------------------------------------
function buildTowerShell() {
  for (let y = -40; y <= -18; y++) {
    for (let u = -5; u <= 9; u++) for (let v = -5; v <= 9; v++) {
      const dx = u - TOWER.cu, dz = v - TOWER.cv, d = Math.hypot(dx, dz);
      if (Math.abs(d - TOWER.R) > 0.68) continue;
      const nx = dx / d, nz = dz / d;
      if (y >= -40 && y <= -35) {
        const t = vertT(normalT(nx, nz), y, -40, -35);
        put(u, y, v, stoneShade(t, u, y, v, 13));
        continue;
      }
      if (y === -34) { put(u, y, v, 'chiseled_stone_bricks'); continue; }
      const inWinCol = (v === -3 && u >= 1 && u <= 3);
      const isFrameCol = (v === -3 && (u === 0 || u === 4));
      if (y === BELT) {
        const t = vertT(normalT(nx, nz), y, -33, -18);
        put(u, y, v, wood(t, u, y, v, 5));
        continue;
      }
      if (inWinCol && y >= -27 && y <= -20) {
        if (u === 2) put(u, y, v, 'oak_fence');
        else put(u, y, v, 'glass_pane');
        continue;
      }
      if (inWinCol && (y === -28 || y === -19)) {
        const t = vertT(normalT(nx, nz), y, -33, -18);
        put(u, y, v, wood(t, u, y, v, 5));
        continue;
      }
      if (isFrameCol && y >= -28 && y <= -19) {
        const t = vertT(normalT(nx, nz), y, -33, -18);
        put(u, y, v, wood(t, u, y, v, 5));
        continue;
      }
      const t = vertT(normalT(nx, nz), y, -33, -18);
      put(u, y, v, wood(t, u, y, v, 5));
    }
  }
}

// ---------------------------------------------------------------------------
// rebuild two-storey oriel shell (continuous shading, no dark oak planks)
// ---------------------------------------------------------------------------
function buildOrielShell() {
  for (let y = GY0; y <= UY1; y++) {
    for (let u = 8; u <= 20; u++) for (let v = -6; v <= 0; v++) {
      const dx = u - ORIEL.cu, dz = v - ORIEL.cv, d = Math.hypot(dx, dz);
      if (dz > 0) continue;
      if (Math.abs(d - ORIEL.R) > 0.62) continue;
      const nx = dx / d, nz = dz / d;
      const ang = Math.atan2(dz, dx) * 180 / Math.PI;
      let isMull = false;
      for (const m of [-150, -120, -90, -60, -30]) if (Math.abs(ang - m) < 9) isMull = true;
      const ground = (y >= GY0 && y <= GY1), upper = (y >= UY0 && y <= UY1);
      if (y === BELT) {
        const t = vertT(normalT(nx, nz), y, UY0, UY1);
        put(u, y, v, wood(t, u, y, v, 9));
        continue;
      }
      if (!ground && !upper) continue;
      if (ground) {
        if (y >= -38 && y <= -32) {
          if (isMull) {
            const t = vertT(normalT(nx, nz), y, GY0, GY1);
            put(u, y, v, wood(t, u, y, v, 7));
          } else put(u, y, v, 'glass');
        } else {
          const t = vertT(normalT(nx, nz), y, GY0, GY1);
          put(u, y, v, wood(t, u, y, v, 7));
        }
      } else {
        if (y >= -28 && y <= -23) {
          if (isMull) {
            const t = vertT(normalT(nx, nz), y, UY0, UY1);
            put(u, y, v, wood(t, u, y, v, 9));
          } else put(u, y, v, 'glass');
        } else {
          const t = vertT(normalT(nx, nz), y, UY0, UY1);
          put(u, y, v, wood(t, u, y, v, 9));
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// replace window copper hoods -> deepslate tile hoods; slab sills -> thin closed trapdoor sills
// ---------------------------------------------------------------------------
function extPos(face, a, out) {
  if (face === 'N') return { u: a, v: -out };
  if (face === 'S') return { u: a, v: 16 + out };
  if (face === 'W') return { u: -out, v: a };
  return { u: 31 + out, v: a };
}
function extPut(face, a, y, out, id, props) {
  const p = extPos(face, a, out);
  put(p.u, y, p.v, id, props);
}
function redoWindowTrim(face, a0, a1, y0, y1) {
  const lit = (face === 'N' || face === 'W');
  const hoodFacing = face === 'N' ? 'south' : face === 'S' ? 'north' : face === 'E' ? 'west' : 'east';
  const sillTrap = lit ? 'oak_trapdoor' : 'spruce_trapdoor';
  for (let a = a0 - 1; a <= a1 + 1; a++) {
    extPut(face, a, y1 + 1, 1, 'deepslate_tile_stairs', { facing: hoodFacing, half: 'bottom', shape: 'straight' });
  }
  if (a1 - a0 >= 2) {
    for (let a = a0; a <= a1; a++) {
      extPut(face, a, y1 + 1, 2, 'deepslate_tile_slab', { type: 'top' });
    }
  }
  // thin horizontal trapdoor sill (3/16) instead of half slab
  for (let a = a0 - 1; a <= a1 + 1; a++) {
    extPut(face, a, y0 - 1, 1, sillTrap, { open: 'false', half: 'top', facing: 'north' });
  }
}
function redoAllWindowTrim() {
  for (const o of WIN_N) redoWindowTrim('N', o.u[0], o.u[1], o.y[0], o.y[1]);
  for (const o of WIN_S) redoWindowTrim('S', o.u[0], o.u[1], o.y[0], o.y[1]);
  for (const o of WIN_E) redoWindowTrim('E', o.v[0], o.v[1], o.y[0], o.y[1]);
  for (const o of WIN_W) redoWindowTrim('W', o.v[0], o.v[1], o.y[0], o.y[1]);
}

// ---------------------------------------------------------------------------
// replace door canopy copper with deepslate tile
// ---------------------------------------------------------------------------
function redoDoorCanopy() {
  for (let u = 21; u <= 26; u++) {
    put(u, -31, -1, 'deepslate_tile_stairs', { facing: 'south', half: 'bottom', shape: 'straight' });
  }
  for (let u = 22; u <= 25; u++) put(u, -32, -2, 'deepslate_tile_slab', { type: 'top' });
  for (let u = 23; u <= 24; u++) put(u, -32, -3, 'deepslate_tile_slab', { type: 'bottom' });
}

if (phase === 'all' || phase === 'clear') clearOldRoof();
if (phase === 'all' || phase === 'roof') buildNewRoof();
if (phase === 'all' || phase === 'walls') {
  buildTowerShell();
  buildOrielShell();
  redoAllWindowTrim();
  redoDoorCanopy();
}

const h0 = Dispatcher.getHistoryDataCount();
mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(OX, -42, OZ), 'Storybook rework2: ' + phase, HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(45);
console.log('rework2 phase=' + phase, 'queued=' + n, 'sections=' + buf.getSectionCount(), 'hist=' + Dispatcher.getHistoryDataCount(), 'pos=' + Dispatcher.getHistoryPosition(false));
