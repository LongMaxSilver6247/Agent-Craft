// Storybook timber house — oversized scale (~2.5x player), built through Axiom API.
// Local grid: u east 0..31, v south 0..16; world x = OX+u, z = OZ+v.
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
function putW(x, y, z, id, props) { buf.set(x, y, z, st(id, props)); n++; }

// ---------------------------------------------------------------------------
// Shading model
// Sun from north-west, high. Face factor: west & north lit, east & south shadow.
// ---------------------------------------------------------------------------
const LX = -0.7071, LZ = -0.7071;
function normalT(nx, nz) {
  const d = nx * LX + nz * LZ;          // -1..1
  return 0.17 + 0.83 * Math.max(0, d);
}
function vertT(base, y, yLow, yHigh) {
  const h = (y - yLow) / Math.max(1, yHigh - yLow);
  let t = base + 0.14 * (h - 0.45);
  if (y === yLow) t -= 0.06;
  if (y === yHigh) t -= 0.28;           // shadow under belt / eave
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
function gableT(nx, nz, y) {
  const base = normalT(nx, nz);
  const h = Math.max(0, Math.min(1, (y + 20) / 9));
  return base * (0.98 - 0.14 * h) - 0.04 * h;
}

// ---------------------------------------------------------------------------
// Geometry constants
// ---------------------------------------------------------------------------
const U0 = 0, U1 = 31, V0 = 0, V1 = 16;
const GY0 = -40, GY1 = -31;   // ground wall rows
const BELT = -30;
const UY0 = -29, UY1 = -21;   // upper wall rows
const TOWER = { cu: 2, cv: 2, R: 5.0 };
const ORIEL = { cu: 14, cv: 0, R: 4.7 };
function distC(u, v, c) { return Math.hypot(u - c.cu, v - c.cv); }
function inTower(u, v, extra) { return distC(u, v, TOWER) <= TOWER.R + (extra || 0); }

// openings -------------------------------------------------------------------
function doorCell(u, y, v) {
  if (v !== 0) return false;
  if (y >= -40 && y <= -34) return u >= 22 && u <= 26;
  if (y === -33) return u >= 23 && u <= 25;
  return false;
}
const WIN_N = [
  { u: [28, 30], y: [-38, -32] },
  { u: [28, 30], y: [-27, -23] }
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
function inList(val, list, key, y) {
  for (const o of list) {
    if (val >= o[key][0] && val <= o[key][1] && y >= o.y[0] && y <= o.y[1]) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Phase: site (foundation, floors, ceilings, front steps, path)
// ---------------------------------------------------------------------------
function buildSite() {
  // main foundation bottom y=-42 (expanded by 1) and floor/plinth y=-41
  for (let u = -1; u <= 32; u++) for (let v = -1; v <= 17; v++) {
    if (u === -1 || u === 32 || v === -1 || v === 17) put(u, -42, v, 'stone_bricks');
    else put(u, -42, v, (u === 0 || u === 31 || v === 0 || v === 16) ? 'stone_bricks' : 'stone_bricks');
  }
  for (let u = 0; u <= 31; u++) for (let v = 0; v <= 16; v++) {
    const per = (u === 0 || u === 31 || v === 0 || v === 16);
    put(u, -41, v, per ? 'stone_bricks' : 'oak_planks');
  }
  // tower round base discs
  for (let u = -5; u <= 9; u++) for (let v = -5; v <= 9; v++) {
    const d = distC(u, v, TOWER);
    if (d <= 6.5) put(u, -42, v, 'stone_bricks');
    if (d <= 6.0) put(u, -41, v, 'stone_bricks');
  }
  // oriel foundation (front half disc)
  for (let u = 8; u <= 20; u++) for (let v = -6; v <= 0; v++) {
    const d = distC(u, v, ORIEL);
    if (d <= 5.6) put(u, -42, v, 'stone_bricks');
    if (d <= 5.2) put(u, -41, v, 'oak_planks');
  }
  // upper floor (y=-30) and ceiling (y=-21)
  for (let u = 1; u <= 30; u++) for (let v = 1; v <= 15; v++) {
    put(u, BELT, v, 'spruce_planks');
    put(u, UY1, v, 'spruce_planks');
  }
  // front entrance landing/step
  for (let u = 21; u <= 27; u++) {
    put(u, -41, -1, 'stone_bricks');
    put(u, -42, -2, 'stone_bricks');
    put(u, -42, -1, 'stone_bricks');
  }
  // stone path north from steps
  for (let v = -14; v <= -3; v++) for (let u = 22; u <= 26; u++) put(u, -43, v, 'polished_andesite');
}

// ---------------------------------------------------------------------------
// Phase: walls (main box cladding, belt, glass, frames, tower, oriel)
// ---------------------------------------------------------------------------
function buildWalls() {
  // --- main box perimeter walls ---
  for (let y = GY0; y <= UY1; y++) {
    if (y === BELT) continue;
    for (let u = U0; u <= U1; u++) for (let v = V0; v <= V1; v++) {
      const onN = (v === V0), onS = (v === V1), onW = (u === U0), onE = (u === U1);
      if (!(onN || onS || onW || onE)) continue;
      // corners -> dark oak corner posts handled below
      if ((onN || onS) && (onW || onE)) continue;
      if (inTower(u, v, 0.5)) continue;
      if (onN && u >= 10 && u <= 18) continue;          // bay opening
      const ground = (y >= GY0 && y <= GY1);
      const upper = (y >= UY0 && y <= UY1);
      if (!ground && !upper) continue;
      // openings
      if (onN && doorCell(u, y, v)) continue;
      if (onN && inList(u, WIN_N, 'u', y)) continue;
      if (onS && inList(u, WIN_S, 'u', y)) continue;
      if (onE && inList(v, WIN_E, 'v', y)) continue;
      if (onW && inList(v, WIN_W, 'v', y)) continue;
      // shading
      let base, nx = 0, nz = 0;
      if (onN) { nx = 0; nz = -1; base = normalT(0, -1) * (1.16 - 0.34 * (u / 31)); }
      else if (onS) { nx = 0; nz = 1; base = normalT(0, 1) * (1.05 - 0.15 * (u / 31)); }
      else if (onW) { nx = -1; nz = 0; base = normalT(-1, 0) * (1.08 - 0.12 * (v / 16)); }
      else { nx = 1; nz = 0; base = normalT(1, 0) * (1.15 - 0.10 * (v / 16)); }
      const t = ground ? vertT(base, y, GY0, GY1) : vertT(base, y, UY0, UY1);
      put(u, y, v, wood(t, u, y, v, 3));
    }
  }
  // glass in window openings
  for (const o of WIN_N) for (let u = o.u[0]; u <= o.u[1]; u++) for (let y = o.y[0]; y <= o.y[1]; y++) put(u, y, 0, 'glass');
  for (const o of WIN_S) for (let u = o.u[0]; u <= o.u[1]; u++) for (let y = o.y[0]; y <= o.y[1]; y++) put(u, y, 16, 'glass');
  for (const o of WIN_E) for (let v = o.v[0]; v <= o.v[1]; v++) for (let y = o.y[0]; y <= o.y[1]; y++) put(31, y, v, 'glass');
  for (const o of WIN_W) for (let v = o.v[0]; v <= o.v[1]; v++) for (let y = o.y[0]; y <= o.y[1]; y++) put(0, y, v, 'glass');

  // --- belt course y=-30 (dark oak logs, horizontal along wall) ---
  for (let u = U0; u <= U1; u++) {
    if (!inTower(u, 0, 0.5) && !(u >= 10 && u <= 18)) put(u, BELT, 0, 'dark_oak_log', { axis: 'x' });
    if (!inTower(u, 16, 0.5)) put(u, BELT, 16, 'dark_oak_log', { axis: 'x' });
  }
  for (let v = 1; v <= 15; v++) {
    if (!inTower(0, v, 0.5)) put(0, BELT, v, 'dark_oak_log', { axis: 'z' });
    put(31, BELT, v, 'dark_oak_log', { axis: 'z' });
  }
  // corner posts (dark oak logs) from ground to upper wall top
  for (const [cu, cv] of [[31, 0], [31, 16], [0, 16]]) {
    for (let y = GY0; y <= UY1; y++) put(cu, y, cv, 'dark_oak_log', { axis: 'y' });
  }
  // corner cell at (0,0) is inside tower; tower ring covers it.

  // --- window frames (dark oak log jamb/lintel ring) ---
  function frameN(o) {
    const u0 = o.u[0], u1 = o.u[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(u0 - 1, y, 0, 'dark_oak_log', { axis: 'y' }); put(u1 + 1, y, 0, 'dark_oak_log', { axis: 'y' }); }
    for (let u = u0; u <= u1; u++) { put(u, y1 + 1, 0, 'dark_oak_log', { axis: 'x' }); put(u, y0 - 1, 0, 'dark_oak_log', { axis: 'x' }); }
  }
  function frameS(o) {
    const u0 = o.u[0], u1 = o.u[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(u0 - 1, y, 16, 'dark_oak_log', { axis: 'y' }); put(u1 + 1, y, 16, 'dark_oak_log', { axis: 'y' }); }
    for (let u = u0; u <= u1; u++) { put(u, y1 + 1, 16, 'dark_oak_log', { axis: 'x' }); put(u, y0 - 1, 16, 'dark_oak_log', { axis: 'x' }); }
  }
  function frameE(o) {
    const v0 = o.v[0], v1 = o.v[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(31, y, v0 - 1, 'dark_oak_log', { axis: 'z' }); put(31, y, v1 + 1, 'dark_oak_log', { axis: 'z' }); }
    for (let v = v0; v <= v1; v++) { put(31, y1 + 1, v, 'dark_oak_log', { axis: 'y' }); put(31, y0 - 1, v, 'dark_oak_log', { axis: 'y' }); }
  }
  function frameW(o) {
    const v0 = o.v[0], v1 = o.v[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(0, y, v0 - 1, 'dark_oak_log', { axis: 'z' }); put(0, y, v1 + 1, 'dark_oak_log', { axis: 'z' }); }
    for (let v = v0; v <= v1; v++) { put(0, y1 + 1, v, 'dark_oak_log', { axis: 'y' }); put(0, y0 - 1, v, 'dark_oak_log', { axis: 'y' }); }
  }
  // note: top/bottom frame horizontal logs on E/W walls need axis=z; fix in frameE/W:
  frameN.__ok = true;
  // simpler correct implementations for E/W top-bottom:
  function frameE2(o) {
    const v0 = o.v[0], v1 = o.v[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(31, y, v0 - 1, 'dark_oak_log', { axis: 'y' }); put(31, y, v1 + 1, 'dark_oak_log', { axis: 'y' }); }
    for (let v = v0; v <= v1; v++) { put(31, y1 + 1, v, 'dark_oak_log', { axis: 'z' }); put(31, y0 - 1, v, 'dark_oak_log', { axis: 'z' }); }
  }
  function frameW2(o) {
    const v0 = o.v[0], v1 = o.v[1], y0 = o.y[0], y1 = o.y[1];
    for (let y = y0; y <= y1; y++) { put(0, y, v0 - 1, 'dark_oak_log', { axis: 'y' }); put(0, y, v1 + 1, 'dark_oak_log', { axis: 'y' }); }
    for (let v = v0; v <= v1; v++) { put(0, y1 + 1, v, 'dark_oak_log', { axis: 'z' }); put(0, y0 - 1, v, 'dark_oak_log', { axis: 'z' }); }
  }
  for (const o of WIN_N) frameN(o);
  for (const o of WIN_S) frameS(o);
  for (const o of WIN_E) frameE2(o);
  for (const o of WIN_W) frameW2(o);

  // --- entrance door (recessed panels at v=1 + dark oak arch frame at v=0) ---
  for (let y = -40; y <= -33; y++) {
    const uSpan = (y <= -34) ? [22, 26] : [23, 25];
    for (let u = uSpan[0]; u <= uSpan[1]; u++) put(u, y, 1, 'dark_oak_planks');
  }
  // jambs & lintel frame
  for (let y = -40; y <= -31; y++) { put(21, y, 0, 'dark_oak_log', { axis: 'y' }); put(27, y, 0, 'dark_oak_log', { axis: 'y' }); }
  for (let u = 22; u <= 26; u++) put(u, -32, 0, 'dark_oak_log', { axis: 'x' });
  put(22, -33, 0, 'dark_oak_planks'); put(26, -33, 0, 'dark_oak_planks');
  // door handles
  put(24, -36, 1, 'dark_oak_planks');

  // --- round tower shell ---
  for (let y = -40; y <= -18; y++) {
    for (let u = -5; u <= 9; u++) for (let v = -5; v <= 9; v++) {
      const dx = u - TOWER.cu, dz = v - TOWER.cv, d = Math.hypot(dx, dz);
      if (Math.abs(d - TOWER.R) > 0.68) continue;
      let nx = dx / d, nz = dz / d;
      if (y >= -40 && y <= -34) {
        put(u, y, v, (y === -34) ? 'chiseled_stone_bricks' : 'stone_bricks');
        continue;
      }
      if (y >= -33 && y <= -18) {
        // north window on front arc: cells (1..3, -3)
        const inWinCol = (v === -3 && u >= 1 && u <= 3);
        const isFrameCol = (v === -3 && (u === 0 || u === 4));
        if (y === BELT) { put(u, y, v, 'dark_oak_planks'); continue; }
        if (inWinCol && y >= -27 && y <= -20) { put(u, y, v, 'glass'); continue; }
        if (inWinCol && (y === -28 || y === -19)) { put(u, y, v, 'dark_oak_planks'); continue; }
        if (isFrameCol && y >= -28 && y <= -19) { put(u, y, v, 'dark_oak_planks'); continue; }
        let t = vertT(normalT(nx, nz), y, -33, -18);
        put(u, y, v, wood(t, u, y, v, 5));
      }
    }
  }

  // --- two-storey oriel bay shell (front half cylinder) ---
  for (let y = GY0; y <= UY1; y++) {
    for (let u = 8; u <= 20; u++) for (let v = -6; v <= 0; v++) {
      const dx = u - ORIEL.cu, dz = v - ORIEL.cv, d = Math.hypot(dx, dz);
      if (dz > 0) continue;
      if (Math.abs(d - ORIEL.R) > 0.62) continue;
      const nx = dx / d, nz = dz / d;
      const ang = Math.atan2(dz, dx) * 180 / Math.PI; // -180..0
      let isMull = false;
      for (const m of [-150, -120, -90, -60, -30]) if (Math.abs(ang - m) < 9) isMull = true;
      const ground = (y >= GY0 && y <= GY1), upper = (y >= UY0 && y <= UY1);
      if (y === BELT) { put(u, y, v, 'dark_oak_planks'); continue; }
      if (!ground && !upper) continue;
      if (ground) {
        if (y >= -38 && y <= -32) {
          if (isMull) put(u, y, v, 'dark_oak_planks');
          else put(u, y, v, 'glass');
        } else {
          let t = vertT(normalT(nx, nz), y, GY0, GY1);
          put(u, y, v, wood(t, u, y, v, 7));
        }
      } else {
        if (y >= -28 && y <= -23) {
          if (isMull) put(u, y, v, 'dark_oak_planks');
          else put(u, y, v, 'glass');
        } else {
          let t = vertT(normalT(nx, nz), y, UY0, UY1);
          put(u, y, v, wood(t, u, y, v, 9));
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Phase: roof (copper shell, ridge, gable walls, oculus windows)
// ---------------------------------------------------------------------------
function roofYS(v) { return -11 - Math.abs(v - 8); }
function buildRoof() {
  // roof shell: stairs + backing block, spans u=-2..33, v=-2..18
  for (let v = -2; v <= 18; v++) {
    const ys = roofYS(v);
    if (v === 8) {
      for (let u = -2; u <= 33; u++) put(u, ys, v, 'oxidized_cut_copper');
      // raised ridge crest
      for (let u = -2; u <= 33; u++) {
        if (u === -2 || u === 33) put(u, ys + 1, v, 'gold_block');
        else put(u, ys + 1, v, 'oxidized_cut_copper_slab', { type: 'bottom' });
      }
      continue;
    }
    const facing = (v < 8) ? 'south' : 'north';
    for (let u = -2; u <= 33; u++) {
      put(u, ys, v, 'oxidized_cut_copper_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
      if (ys > -21) put(u, ys - 1, v, 'oxidized_cut_copper');
    }
  }
  // gable walls above y=-20 at u=0 and u=31, with round oculus windows
  for (const gu of [0, 31]) {
    const nx = (gu === 0) ? -1 : 1, nz = 0;
    const ocV = 8, ocY = -16, ocR = 2.35;
    for (let v = 0; v <= 16; v++) {
      const ys = roofYS(v);
      const top = ys - 2;
      for (let y = -20; y <= top; y++) {
        const d = Math.hypot(v - ocV, y - ocY);
        if (d <= ocR) put(gu, y, v, 'glass');
        else if (d <= ocR + 0.95) put(gu, y, v, 'dark_oak_planks');
        else put(gu, y, v, wood(gableT(nx, nz, y), gu, y, v, 11 + gu));
      }
    }
  }
  // chimney (stone brick) on right roof slope
  for (let u = 26; u <= 28; u++) for (let v = 5; v <= 7; v++) {
    const d = Math.hypot(u - 27, v - 6);
    for (let y = -19; y <= -5; y++) {
      let id = (y === -19 || y === -5) ? 'chiseled_stone_bricks' : 'stone_bricks';
      if (d > 1.5) { // only 3x3 footprint, top band stays full
        if (y === -19 || y === -5) continue;
      }
      put(u, y, v, id);
    }
  }
  // chimney cap ring: overhanging slabs around a small central flue
  for (let u = 25; u <= 29; u++) for (let v = 4; v <= 8; v++) {
    const inSquare = (u >= 26 && u <= 28 && v >= 5 && v <= 7);
    if (!inSquare && !(u === 25 || u === 29 || v === 4 || v === 8)) continue;
    if (u === 25 || u === 29 || v === 4 || v === 8) put(u, -4, v, 'stone_brick_slab', { type: 'bottom' });
  }
  put(27, -4, 6, 'stone_bricks');
  put(27, -3, 6, 'stone_brick_slab', { type: 'bottom' });
}

// ---------------------------------------------------------------------------
// Phase: caps (bell-cast copper tower cap + smaller oriel cap)
// ---------------------------------------------------------------------------
function copperCap(cu, cv, layers) {
  for (const L of layers) {
    const r = L.r, y = L.y;
    const rr = Math.ceil(r + 1);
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
        put(u, y, v, 'oxidized_cut_copper_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
      } else {
        put(u, y, v, 'oxidized_cut_copper');
      }
    }
  }
}
function buildCaps() {
  // tower bell-cast cap: wide flared eave then concave taper
  const towerR = [7.2, 7.0, 6.3, 5.5, 4.7, 3.9, 3.1, 2.4, 1.8, 1.3, 0.8, 0.4];
  const towerLayers = towerR.map((r, i) => ({ y: -17 + i, r: r }));
  copperCap(TOWER.cu, TOWER.cv, towerLayers);
  put(TOWER.cu, -5, TOWER.cv, 'gold_block');
  put(TOWER.cu, -4, TOWER.cv, 'lantern', { hanging: 'false' });
  // oriel cap
  const orielR = [5.9, 5.6, 4.8, 4.0, 3.2, 2.4, 1.6, 0.9, 0.4];
  const orielLayers = orielR.map((r, i) => ({ y: -20 + i, r: r }));
  copperCap(ORIEL.cu, ORIEL.cv, orielLayers);
  put(ORIEL.cu, -11, ORIEL.cv, 'gold_block');
  put(ORIEL.cu, -10, ORIEL.cv, 'lantern', { hanging: 'false' });
}

// ---------------------------------------------------------------------------
// Phase: details (bargeboards, oriel floor, awning, lanterns, piers, flowers)
// ---------------------------------------------------------------------------
function flowerAt(u, v, seed) {
  const h = hsh((OX + u) * 7 + seed * 101, (OZ + v) * 13 + seed * 53) % 100;
  if (h < 30) return 'cornflower';
  if (h < 55) return 'oxeye_daisy';
  if (h < 68) return 'azure_bluet';
  return 'short_grass';
}
function buildDetails() {
  // dark oak bargeboards on both gable roof edges (u=-2 and u=33)
  for (let v = -2; v <= 18; v++) {
    if (v === 8) continue;
    const ys = roofYS(v);
    const facing = (v < 8) ? 'south' : 'north';
    for (const gu of [-2, 33]) {
      putW(OX + gu, ys, OZ + v, 'dark_oak_stairs', { facing: facing, half: 'bottom', shape: 'straight' });
      if (ys > -21) putW(OX + gu, ys - 1, OZ + v, 'dark_oak_planks');
    }
  }
  // oriel upper floor (y=-30) to close the bay interior
  for (let u = 8; u <= 20; u++) for (let v = -6; v <= 0; v++) {
    const d = distC(u, v, ORIEL);
    if (v <= 0 && d <= ORIEL.R - 0.65) put(u, BELT, v, 'spruce_planks');
  }
  // copper slab awning over the entrance (under belt course)
  for (let u = 21; u <= 27; u++) put(u, -31, -1, 'oxidized_cut_copper_slab', { type: 'bottom' });
  for (let u = 22; u <= 26; u++) put(u, -31, -2, 'oxidized_cut_copper_slab', { type: 'bottom' });
  // hanging lanterns under ceilings (ground ceiling y=-30 bottom; upper ceiling y=-21 bottom)
  for (const [u, v] of [[8, 8], [16, 8], [24, 8], [12, 12], [20, 12], [8, 12]]) {
    put(u, -31, v, 'lantern', { hanging: 'true' });
    put(u, -22, v, 'lantern', { hanging: 'true' });
  }
  // entrance cheek piers with lanterns
  for (const u of [20, 28]) {
    put(u, -42, -2, 'stone_brick_wall', { up: 'true' });
    put(u, -41, -2, 'stone_brick_wall', { up: 'true' });
    put(u, -40, -2, 'lantern', { hanging: 'false' });
  }
  // flower strips flanking the approach path
  for (let v = -13; v <= -4; v++) {
    put(21, -42, v, flowerAt(21, v, 1));
    put(27, -42, v, flowerAt(27, v, 2));
  }
  // two stone lantern posts at path entrance
  for (const u of [20, 28]) {
    for (let y = -42; y <= -41; y++) put(u, y, -12, 'stone_brick_wall', { up: 'true' });
    put(u, -40, -12, 'lantern', { hanging: 'false' });
  }
  // flower ring around the round tower foundation
  for (let u = -10; u <= 14; u++) for (let v = -10; v <= 14; v++) {
    const d = distC(u, v, TOWER);
    if (d >= 7.1 && d <= 8.4) put(u, -42, v, flowerAt(u, v, 3));
  }
}

// ---------------------------------------------------------------------------
// main dispatch
// ---------------------------------------------------------------------------
if (phase === 'site' || phase === 'all') buildSite();
if (phase === 'walls' || phase === 'all') buildWalls();
if (phase === 'roof' || phase === 'all') buildRoof();
if (phase === 'caps' || phase === 'all') buildCaps();
if (phase === 'details' || phase === 'all') buildDetails();
const h0 = Dispatcher.getHistoryDataCount();
mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(OX, -42, OZ), 'Storybook house: ' + phase, HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(35);
console.log('phase=' + phase, 'queued=' + n, 'sections=' + buf.getSectionCount(), 'hist=' + Dispatcher.getHistoryDataCount(), 'pos=' + Dispatcher.getHistoryPosition(false));
