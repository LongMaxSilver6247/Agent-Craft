// Modern house "Timber Cantilever" — phase 1: floors, walls, slabs, roofs, tower.
// Ground top y=-43 (grass). F=-42 floor/plinth. C=-37 upper slab. U=-36 upper air. R=-32 roof.
const F = -42, C = -37, U = -36, R = -32;
let q = [], n = 0;
const want = {};
function put(x, y, z, id) {
  const k = x + ',' + y + ',' + z;
  let cur;
  if (k in want) cur = want[k];
  else { const b = World.getBlock(x, y, z); cur = b ? b.getId() : 'none'; }
  if (cur === id) return;
  want[k] = id; q.push('setblock ' + x + ' ' + y + ' ' + z + ' ' + id + ' replace'); n++;
}
function flush() {
  const conn = Player.getPlayer().getRaw().connection;
  for (let i = 0; i < q.length; i += 160) {
    for (let j = i; j < Math.min(i + 160, q.length); j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  q = [];
}
function hsh(x, z) {
  let h = (x * 374761393 + z * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return Math.abs(h);
}
const pick = (h, arr) => arr[h % arr.length];

const WC = 'minecraft:white_concrete';       // white stucco base
const SQ = 'minecraft:smooth_quartz';        // white roof deck
const SQSL = 'minecraft:smooth_quartz_slab[type=bottom]';
const SB = 'minecraft:stone_bricks';
const PA = 'minecraft:polished_andesite';
const PD = 'minecraft:polished_deepslate';
const PDSL = 'minecraft:polished_deepslate_slab[type=bottom]';
const SP = 'minecraft:spruce_planks';
const DOL = 'minecraft:dark_oak_log[axis=y]';
const GL = 'minecraft:glass';
const TU = 'minecraft:tuff', AN = 'minecraft:andesite', CO = 'minecraft:cobblestone';

function stoneBase(x, z) {
  const h = hsh(Math.floor(x / 2) * 7 + 3, Math.floor(z / 2) * 5 + 11);
  return pick(h, [TU, TU, AN, AN, CO, SB]);
}

// ---------- footprints ----------
const M = { x0: 2410, x1: 2422, z0: 434, z1: 444 };   // main white block (2 storeys)
const B = { x0: 2398, x1: 2409, z0: 436, z1: 445 };   // timber upper box
const P = { x0: 2402, x1: 2410, z0: 437, z1: 444 };   // glazed pavilion under box (shares x2410 wall)
const T = { x0: 2419, x1: 2422, z0: 434, z1: 437 };   // tower / chimney, NE corner
function onRing(r, x, z) { return (x === r.x0 || x === r.x1 || z === r.z0 || z === r.z1) && x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1; }
function inRect(r, x, z) { return x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1; }

// ---------- floor layer F=-42 ----------
// main block: stone plinth ring, spruce floor inside (tower shaft deepslate)
for (let x = M.x0; x <= M.x1; x++) for (let z = M.z0; z <= M.z1; z++) {
  const ring = onRing(M, x, z);
  let id = ring ? pick(hsh(x, z), [SB, PA, SB, 'minecraft:stone']) : SP;
  if (inRect(T, x, z) && (x === 2420 || x === 2421) && (z === 435 || z === 436)) id = PD; // hearth floor
  put(x, F, z, id);
}
// pavilion: stone plinth ring, polished andesite floor
for (let x = P.x0; x <= P.x1; x++) for (let z = P.z0; z <= P.z1; z++) {
  const ring = onRing(P, x, z);
  put(x, F, z, ring ? pick(hsh(x + 1, z), [SB, PA, SB, 'minecraft:stone']) : PA);
}

// ---------- ground storey walls y=-41..-38 ----------
// main block exterior
for (let y = F + 1; y <= F + 4; y++) {
  for (let x = M.x0; x <= M.x1; x++) {
    for (const z of [M.z0, M.z1]) {
      const base = (y === F + 1);
      let id = base ? stoneBase(x, z) : WC;
      put(x, y, z, id);
    }
  }
  for (let z = M.z0 + 1; z <= M.z1 - 1; z++) {
    for (const x of [M.x0, M.x1]) {
      const base = (y === F + 1);
      let id = base ? stoneBase(x, z) : WC;
      put(x, y, z, id);
    }
  }
}
// pavilion walls y=-41..-38
for (let y = F + 1; y <= F + 4; y++) {
  // north wall z=437: glass with mullions
  for (let x = P.x0; x <= 2409; x++) {
    let id = GL;
    if (x === P.x0) id = DOL;                 // NW corner post
    else if (x === 2406) id = PD;             // mullion
    put(x, y, P.z0, id);
  }
  // west wall x=2402: corner posts + mullion + glass
  for (let z = P.z0; z <= P.z1; z++) {
    let id = GL;
    if (z === P.z0 || z === P.z1) id = DOL;
    else if (z === 440) id = PD;
    put(P.x0, y, z, id);
  }
  // south wall z=444: white back wall with stone base
  for (let x = P.x0; x <= 2409; x++) put(x, y, P.z1, y === F + 1 ? stoneBase(x, P.z1) : WC);
  // east wall x=2410 (shared with main block) ground: white
  for (let z = P.z0; z <= P.z1; z++) put(P.x1, y, z, y === F + 1 ? stoneBase(P.x1, z) : WC);
}

// ---------- upper slab / ground ceiling C=-37 ----------
for (let x = M.x0; x <= M.x1; x++) for (let z = M.z0; z <= M.z1; z++) {
  const ring = onRing(M, x, z);
  const shaft = inRect(T, x, z) && (x === 2420 || x === 2421) && (z === 435 || z === 436);
  if (shaft) continue;                        // flue stays open
  put(x, C, z, ring ? PD : SP);
}
for (let x = B.x0; x <= B.x1; x++) for (let z = B.z0; z <= B.z1; z++) {
  const ring = onRing(B, x, z);
  put(x, C, z, ring ? PD : SP);
}

// ---------- upper storey walls y=-36..-33 ----------
// main block: white stucco
for (let y = U; y <= U + 3; y++) {
  for (let x = M.x0; x <= M.x1; x++) for (const z of [M.z0, M.z1]) put(x, y, z, WC);
  for (let z = M.z0 + 1; z <= M.z1 - 1; z++) for (const x of [M.x0, M.x1]) put(x, y, z, WC);
}
// timber box: spruce planks
for (let y = U; y <= U + 3; y++) {
  for (let x = B.x0; x <= B.x1; x++) for (const z of [B.z0, B.z1]) put(x, y, z, SP);
  for (let z = B.z0 + 1; z <= B.z1 - 1; z++) for (const x of [B.x0, B.x1]) put(x, y, z, SP);
}

// ---------- roof layer R=-32 ----------
const full = {};   // full deck cells
for (let x = M.x0; x <= M.x1; x++) for (let z = M.z0; z <= M.z1; z++) full[x + ',' + z] = 1;
for (let x = B.x0; x <= B.x1; x++) for (let z = B.z0; z <= B.z1; z++) full[x + ',' + z] = 1;
for (const k in full) { const p = k.split(','); put(+p[0], R, +p[1], SQ); }
// overhang ring: all cells in expanded bboxes not in full deck
const ringSet = {};
function addRing(x0, x1, z0, z1) {
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    if (full[x + ',' + z]) continue;
    const k = x + ',' + z; if (ringSet[k]) continue; ringSet[k] = 1;
    put(x, R, z, SQSL);
  }
}
addRing(M.x0 - 1, M.x1 + 1, M.z0 - 1, M.z1 + 1);
addRing(B.x0 - 1, B.x1 + 1, B.z0 - 1, B.z1 + 1);

// ---------- tower x2419..2422, z434..437, y=-41..-27 + cap ----------
function towerMat(y, x, z) {
  if (y === F + 1 || y === F + 2) return stoneBase(x + 9, z + 4);
  if (y === C) return PD;        // dark floor band continues through tower
  if (y === -27) return PD;      // top band under cap
  return SB;
}
for (let y = F + 1; y <= -27; y++) {
  for (let x = T.x0; x <= T.x1; x++) for (let z = T.z0; z <= T.z1; z++) {
    const per = (x === T.x0 || x === T.x1 || z === T.z0 || z === T.z1);
    if (per) put(x, y, z, towerMat(y, x, z));
    else if (y === C || y === R) put(x, y, z, 'minecraft:air');  // clear flue through slab and roof
  }
}
// cap: 6x6 overhang slab at y=-26
for (let x = T.x0 - 1; x <= T.x1 + 1; x++) for (let z = T.z0 - 1; z <= T.z1 + 1; z++) {
  put(x, -26, z, PDSL);
}

flush();
console.log('shell blocks=' + n);
