// Storybook house rework: continuous shading, layered windows, curved bell-cast eaves,
// recessed door with canopy/supports/lights, wall relief, natural path touch-up.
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

// --- shading model (same as storybook_house.js) ---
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
function gableT(nx, nz, y) {
  const base = normalT(nx, nz);
  const h = Math.max(0, Math.min(1, (y + 20) / 9));
  return base * (0.98 - 0.14 * h) - 0.04 * h;
}

const GY0 = -40, GY1 = -31, BELT = -30, UY0 = -29, UY1 = -21;
const TOWER = { cu: 2, cv: 2, R: 5.0 };
const ORIEL = { cu: 14, cv: 0, R: 4.7 };
function distC(u, v, c) { return Math.hypot(u - c.cu, v - c.cv); }
function inTower(u, v, extra) { return distC(u, v, TOWER) <= TOWER.R + (extra || 0); }
function isOrielCell(u, v) {
  if (v > 0) return false;
  return Math.abs(distC(u, v, ORIEL) - ORIEL.R) <= 0.62;
}

// main wall shading at face plane
function faceT(face, a, y) {
  let base;
  if (face === 'N') base = normalT(0, -1) * (1.16 - 0.34 * (a / 31));
  else if (face === 'S') base = normalT(0, 1) * (1.05 - 0.15 * (a / 31));
  else if (face === 'W') base = normalT(-1, 0) * (1.08 - 0.12 * (a / 16));
  else base = normalT(1, 0) * (1.15 - 0.10 * (a / 16));
  const ground = (y >= GY0 && y <= GY1);
  return ground ? vertT(base, y, GY0, GY1) : vertT(base, y, UY0, UY1);
}
function faceWood(face, a, y, plane, seed) {
  const t = faceT(face, a, y);
  if (face === 'N') return wood(t, a, y, 0, seed || 3);
  if (face === 'S') return wood(t, a, y, 16, seed || 3);
  if (face === 'W') return wood(t, 0, y, a, seed || 3);
  return wood(t, 31, y, a, seed || 3);
}
function cornerWood(u, v, y) {
  const ts = [];
  if (v === 0) ts.push(faceT('N', u, y));
  if (v === 16) ts.push(faceT('S', u, y));
  if (u === 0) ts.push(faceT('W', v, y));
  if (u === 31) ts.push(faceT('E', v, y));
  const t = ts.reduce((a, b) => a + b, 0) / ts.length;
  return wood(t, u, y, v, 3);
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

// ---------------------------------------------------------------------------
// 1) roof curve: clear old straight eave rows, add bell-cast flared skirt
// ---------------------------------------------------------------------------
function roofCurve() {
  // clear old eave rows (rows v=-2,-1 and 17,18) + old bargeboard tails
  for (const v of [-2, -1, 17, 18]) {
    for (let u = -2; u <= 33; u++) for (let y = -22; y <= -19; y++) put(u, y, v, 'air');
  }
  const flare = [
    { dy: 0, t: 'bottom', y: -19 },
    { dy: 1, t: 'top', y: -20 },
    { dy: 2, t: 'bottom', y: -20 },
    { dy: 3, t: 'top', y: -21 },
    { dy: 4, t: 'bottom', y: -21 },
    { dy: 5, t: 'top', y: -22 }
  ];
  for (const L of flare) {
    const vN = -1 - L.dy;
    const vS = 17 + L.dy;
    for (let u = -2; u <= 33; u++) {
      const edge = (u === -2 || u === 33);
      const id = edge ? 'dark_oak_slab' : 'oxidized_cut_copper_slab';
      put(u, L.y, vN, id, { type: L.t });
      put(u, L.y, vS, id, { type: L.t });
    }
  }
  // curved bracket supports under the flared eaves
  // south side: every 4 blocks
  for (let u = 3; u <= 31; u += 4) {
    put(u, -20, 17, 'spruce_stairs', { facing: 'north', half: 'bottom', shape: 'straight' });
  }
  // north side: only over open right-hand facade (avoid tower/oriel caps)
  for (const u of [23, 27, 31]) {
    put(u, -20, -1, 'oak_stairs', { facing: 'south', half: 'bottom', shape: 'straight' });
  }
  // gable oculus rings: copper instead of dark oak
  for (const gu of [0, 31]) {
    const ocV = 8, ocY = -16, ocR = 2.35;
    for (let v = 0; v <= 16; v++) {
      const top = (-11 - Math.abs(v - 8)) - 2;
      for (let y = -20; y <= top; y++) {
        const d = Math.hypot(v - ocV, y - ocY);
        if (d > ocR && d <= ocR + 0.95) put(gu, y, v, 'oxidized_cut_copper');
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 2) caps (same as original, replays over cleared eave cells)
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
function caps() {
  const towerR = [7.2, 7.0, 6.3, 5.5, 4.7, 3.9, 3.1, 2.4, 1.8, 1.3, 0.8, 0.4];
  copperCap(TOWER.cu, TOWER.cv, towerR.map((r, i) => ({ y: -17 + i, r: r })));
  put(TOWER.cu, -5, TOWER.cv, 'gold_block');
  put(TOWER.cu, -4, TOWER.cv, 'lantern', { hanging: 'false' });
  const orielR = [5.9, 5.6, 4.8, 4.0, 3.2, 2.4, 1.6, 0.9, 0.4];
  copperCap(ORIEL.cu, ORIEL.cv, orielR.map((r, i) => ({ y: -20 + i, r: r })));
  put(ORIEL.cu, -11, ORIEL.cv, 'gold_block');
  put(ORIEL.cu, -10, ORIEL.cv, 'lantern', { hanging: 'false' });
}

// ---------------------------------------------------------------------------
// 3) wall fixes: remove dark oak log frames / dark oak planks on curved walls
// ---------------------------------------------------------------------------
function clearDarkFrames() {
  // window frame logs -> continuous wall shading
  for (let y = -40; y <= -21; y++) {
    for (const [u, v] of [[31, 0], [31, 16], [0, 16]]) put(u, y, v, cornerWood(u, v, y));
  }
  // door frame logs/planks at wall plane -> wall shading (old wide opening)
  for (let y = -40; y <= -31; y++) { put(21, y, 0, faceWood('N', 21, y, 0)); put(27, y, 0, faceWood('N', 27, y, 0)); }
  for (let u = 22; u <= 26; u++) put(u, -32, 0, faceWood('N', u, -32, 0));
  put(22, -33, 0, faceWood('N', 22, -33, 0)); put(26, -33, 0, faceWood('N', 26, -33, 0));

  function restoreRect(face, a0, a1, y0, y1) {
    for (let a = a0; a <= a1; a++) for (let y = y0; y <= y1; y++) {
      // skip corners handled separately
      if (face === 'N' && (a === 0 || a === 31)) continue;
      if (face === 'S' && (a === 0 || a === 31)) continue;
      if (face === 'W' && (a === 0 || a === 16)) continue;
      if (face === 'E' && (a === 0 || a === 16)) continue;
      const id = faceWood(face, a, y, 0);
      if (face === 'N') put(a, y, 0, id);
      else if (face === 'S') put(a, y, 16, id);
      else if (face === 'W') put(0, y, a, id);
      else put(31, y, a, id);
    }
  }
  for (const o of WIN_N) {
    restoreRect('N', o.u[0] - 1, o.u[1] + 1, o.y[0], o.y[1]);
    restoreRect('N', o.u[0], o.u[1], o.y[0] - 1, o.y[0] - 1);
    restoreRect('N', o.u[0], o.u[1], o.y[1] + 1, o.y[1] + 1);
  }
  for (const o of WIN_S) {
    restoreRect('S', o.u[0] - 1, o.u[1] + 1, o.y[0], o.y[1]);
    restoreRect('S', o.u[0], o.u[1], o.y[0] - 1, o.y[0] - 1);
    restoreRect('S', o.u[0], o.u[1], o.y[1] + 1, o.y[1] + 1);
  }
  for (const o of WIN_E) {
    restoreRect('E', o.v[0] - 1, o.v[1] + 1, o.y[0], o.y[1]);
    restoreRect('E', o.v[0], o.v[1], o.y[0] - 1, o.y[0] - 1);
    restoreRect('E', o.v[0], o.v[1], o.y[1] + 1, o.y[1] + 1);
  }
  for (const o of WIN_W) {
    restoreRect('W', o.v[0] - 1, o.v[1] + 1, o.y[0], o.y[1]);
    restoreRect('W', o.v[0], o.v[1], o.y[0] - 1, o.y[0] - 1);
    restoreRect('W', o.v[0], o.v[1], o.y[1] + 1, o.y[1] + 1);
  }
  // re-assert corners after frame restore
  for (let y = GY0; y <= UY1; y++) {
    for (const [u, v] of [[31, 0], [31, 16], [0, 16]]) put(u, y, v, cornerWood(u, v, y));
  }

  // tower shell: dark oak planks -> shading wood; window redesign
  for (let y = -33; y <= -18; y++) {
    for (let u = -5; u <= 9; u++) for (let v = -5; v <= 9; v++) {
      const dx = u - TOWER.cu, dz = v - TOWER.cv, d = Math.hypot(dx, dz);
      if (Math.abs(d - TOWER.R) > 0.68) continue;
      const nx = dx / d, nz = dz / d;
      const t = vertT(normalT(nx, nz), y, -33, -18);
      if (y === BELT) { put(u, y, v, wood(t, u, y, v, 5)); continue; }
      const inWinCol = (v === -3 && u >= 1 && u <= 3);
      const isFrameCol = (v === -3 && (u === 0 || u === 4));
      if (inWinCol && y >= -27 && y <= -20) {
        if (u === 2) put(u, y, v, 'oak_fence');
        else put(u, y, v, 'glass_pane');
        continue;
      }
      if (inWinCol && (y === -28 || y === -19)) { put(u, y, v, wood(t, u, y, v, 5)); continue; }
      if (isFrameCol && y >= -28 && y <= -19) { put(u, y, v, wood(t, u, y, v, 5)); continue; }
      // leave existing glass? only inWinCol above had glass; rest unchanged
    }
  }

  // oriel shell: dark oak planks mullions/belt -> shaded wood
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
      if (ground && y >= -38 && y <= -32 && isMull) {
        const t = vertT(normalT(nx, nz), y, GY0, GY1);
        put(u, y, v, wood(t, u, y, v, 7));
      } else if (upper && y >= -28 && y <= -23 && isMull) {
        const t = vertT(normalT(nx, nz), y, UY0, UY1);
        put(u, y, v, wood(t, u, y, v, 9));
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 4) blueprint-inspired layered windows (glass panes + mullion + sill + shutters + copper hood)
// ---------------------------------------------------------------------------
function extPos(face, a, out) {
  // out = 1 means one block outside the wall plane
  if (face === 'N') return { u: a, v: -out };
  if (face === 'S') return { u: a, v: 16 + out };
  if (face === 'W') return { u: -out, v: a };
  return { u: 31 + out, v: a };
}
function extPut(face, a, y, out, id, props) {
  const p = extPos(face, a, out);
  put(p.u, y, p.v, id, props);
}
function dressWindow(face, a0, a1, y0, y1) {
  const lit = (face === 'N' || face === 'W');
  const pane = 'glass_pane';
  const fence = lit ? 'oak_fence' : 'spruce_fence';
  const shutter = lit ? 'oak_trapdoor' : 'spruce_trapdoor';
  const sill = lit ? 'oak_slab' : 'spruce_slab';
  // wall opening: panes + centre fence mullion
  const am = Math.floor((a0 + a1) / 2);
  for (let a = a0; a <= a1; a++) {
    for (let y = y0; y <= y1; y++) {
      const id = (a === am) ? fence : pane;
      const p = extPos(face, a, 0); // wall plane
      put(p.u, y, p.v, id);
    }
  }
  // hood facing directions (stairs ascend toward wall)
  const hoodFacing = face === 'N' ? 'south' : face === 'S' ? 'north' : face === 'E' ? 'west' : 'east';
  // shutter open trapdoor facing puts panel against the wall
  const shutterFacing = face === 'N' ? 'north' : face === 'S' ? 'south' : face === 'E' ? 'west' : 'east';

  // copper eyebrow hood row above opening (width + 2)
  for (let a = a0 - 1; a <= a1 + 1; a++) {
    extPut(face, a, y1 + 1, 1, 'oxidized_cut_copper_stairs', { facing: hoodFacing, half: 'bottom', shape: 'straight' });
  }
  // second smaller hood tier at centre for a curved profile
  if (a1 - a0 >= 2) {
    for (let a = a0; a <= a1; a++) {
      extPut(face, a, y1 + 1, 2, 'oxidized_cut_copper_slab', { type: 'top' });
    }
  }
  // sill ledge (width + 2)
  for (let a = a0 - 1; a <= a1 + 1; a++) {
    extPut(face, a, y0 - 1, 1, sill, { type: 'top' });
  }
  // side shutters (vertical trapdoor panels against wall)
  for (const a of [a0 - 1, a1 + 1]) {
    for (let y = y0; y <= y1; y++) {
      extPut(face, a, y, 1, shutter, { open: 'true', facing: shutterFacing, half: 'bottom' });
    }
  }
}
function dressWindows() {
  for (const o of WIN_N) dressWindow('N', o.u[0], o.u[1], o.y[0], o.y[1]);
  for (const o of WIN_S) dressWindow('S', o.u[0], o.u[1], o.y[0], o.y[1]);
  for (const o of WIN_E) dressWindow('E', o.v[0], o.v[1], o.y[0], o.y[1]);
  for (const o of WIN_W) dressWindow('W', o.v[0], o.v[1], o.y[0], o.y[1]);
}

// ---------------------------------------------------------------------------
// 5) recessed entrance: narrow 4-wide arch, deep alcove, paneled double doors,
//    stone columns, copper canopy, brackets, lanterns
// ---------------------------------------------------------------------------
function newDoorShape(u, y) {
  if (y >= -40 && y <= -34) return u >= 22 && u <= 25;
  if (y === -33) return u >= 23 && u <= 24;
  return false;
}
function oldDoorShape(u, y) {
  if (y >= -40 && y <= -34) return u >= 22 && u <= 26;
  if (y === -33) return u >= 23 && u <= 25;
  return false;
}
function doorRework() {
  // fill wall plane cells that belonged to old wider opening but not new opening
  for (let y = -40; y <= -33; y++) {
    for (let u = 22; u <= 26; u++) {
      if (oldDoorShape(u, y) && !newDoorShape(u, y)) put(u, y, 0, faceWood('N', u, y, 0));
    }
  }
  // clear old recessed door panels at v=1
  for (let y = -40; y <= -33; y++) {
    for (let u = 22; u <= 26; u++) {
      if (oldDoorShape(u, y)) put(u, y, 1, 'air');
    }
  }
  // clear old awning slabs (will be replaced by canopy)
  for (let u = 21; u <= 26; u++) put(u, -31, -1, 'air');
  for (let u = 22; u <= 26; u++) put(u, -31, -2, 'air');
  // clear any old lanterns / blocks in new recess volume
  for (const v of [1, 2]) {
    for (let u = 22; u <= 25; u++) for (let y = -40; y <= -34; y++) {
      if (v === 1) put(u, y, v, 'air');
    }
  }
  for (const v of [1, 2]) {
    for (const u of [23, 24]) put(u, -33, v, 'air');
  }

  // recess shell: stone reveal side walls and ceiling
  for (const v of [1, 2]) {
    for (let y = -40; y <= -32; y++) {
      put(21, y, v, 'stone_bricks');
      put(26, y, v, 'stone_bricks');
    }
    for (let u = 22; u <= 25; u++) put(u, -32, v, 'stone_bricks');
    put(22, -33, v, 'stone_bricks');
    put(25, -33, v, 'stone_bricks');
  }
  // threshold floor
  for (const v of [1, 2]) for (let u = 22; u <= 25; u++) put(u, -41, v, 'stone_bricks');
  // also floor row y=-40? no; alcove floor is y=-41 top -40.

  // door plane at v=2: paneled double doors (oak frame, spruce panels)
  for (let y = -40; y <= -33; y++) {
    for (let u = 22; u <= 25; u++) {
      if (!newDoorShape(u, y)) continue;
      let id = 'spruce_planks';
      const outerStile = (u === 22 || u === 25);
      const rail = (y === -40 || y === -36 || y === -33);
      if (outerStile || rail) id = 'oak_planks';
      // subtle inset panels: rows -39..-37 and -35..-34 at u=23,24 stay spruce
      put(u, y, 2, id);
    }
  }

  // stone portal columns at exterior layer v=-1 (supports for canopy)
  for (const u of [21, 26]) {
    for (let y = -40; y <= -33; y++) put(u, y, -1, 'stone_bricks');
    put(u, -32, -1, 'chiseled_stone_bricks');
  }
  // copper canopy over door: stairs against wall at y=-31, curved outer slabs
  for (let u = 21; u <= 26; u++) {
    put(u, -31, -1, 'oxidized_cut_copper_stairs', { facing: 'south', half: 'bottom', shape: 'straight' });
  }
  for (let u = 22; u <= 25; u++) put(u, -32, -2, 'oxidized_cut_copper_slab', { type: 'top' });
  for (let u = 23; u <= 24; u++) put(u, -32, -3, 'oxidized_cut_copper_slab', { type: 'bottom' });

  // wooden corbel brackets under canopy + hanging lanterns
  for (const u of [22, 25]) {
    put(u, -32, -1, 'oak_stairs', { facing: 'south', half: 'top', shape: 'straight' });
  }
  for (const u of [23, 24]) {
    put(u, -32, -1, 'lantern', { hanging: 'true' });
  }
}

// ---------------------------------------------------------------------------
// 6) wall relief: protruding shaded pilasters + stone plinth band + eave corbels
// ---------------------------------------------------------------------------
function relief() {
  // stone plinth band at exterior y=-41
  for (let u = 0; u <= 31; u++) {
    // N side
    if (distC(u, -1, TOWER) > 6.6 && distC(u, -1, ORIEL) > 5.4) put(u, -41, -1, 'stone_bricks');
    put(u, -41, 17, 'stone_bricks');
  }
  for (let v = 0; v <= 16; v++) {
    put(32, -41, v, 'stone_bricks');
    if (distC(-1, v, TOWER) > 6.6) put(-1, -41, v, 'stone_bricks');
  }
  // pilasters (protruding 1 block, continuous shaded wood)
  // east wall: v=8,9
  for (const v of [8, 9]) {
    for (let y = -40; y <= -21; y++) put(32, y, v, faceWood('E', v, y, 0));
  }
  // south wall: u=11,20
  for (const u of [11, 20]) {
    for (let y = -40; y <= -21; y++) put(u, y, 17, faceWood('S', u, y, 0));
  }
  // west wall: v=14
  for (let y = -40; y <= -21; y++) put(-1, y, 14, faceWood('W', 14, y, 0));
}

// ---------------------------------------------------------------------------
// 7) natural path touch-up: replace two leftover polished_andesite cells only
// ---------------------------------------------------------------------------
function pathTouch() {
  putW(2292, -43, 422, 'gravel');
  putW(2294, -43, 419, 'moss_block');
}

// dispatch (order matters: roof clears eaves before window hoods are added)
if (phase === 'all' || phase === 'roof') roofCurve();
if (phase === 'all' || phase === 'caps') caps();
if (phase === 'all' || phase === 'walls') {
  clearDarkFrames();
  dressWindows();
  doorRework();
  relief();
}
if (phase === 'all' || phase === 'path') pathTouch();

const h0 = Dispatcher.getHistoryDataCount();
mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(OX, -42, OZ), 'Storybook house fix: ' + phase, HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(40);
console.log('fix phase=' + phase, 'queued=' + n, 'sections=' + buf.getSectionCount(), 'hist=' + Dispatcher.getHistoryDataCount(), 'pos=' + Dispatcher.getHistoryPosition(false));
