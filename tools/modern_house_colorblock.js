// Colour-blocking recolor (v3, corrected): one colour family + one texture family per
// structural component. Ground floor walls = blue concrete ladder (deep bottom -> sky top);
// upper floor walls = red concrete ladder (deep red bottom -> rose top); roof, floor
// bands, tower cap and canopy = one dark-slate family (deepslate_tiles + deepslate_tile_slab).
// Everything else keeps the original material scheme (stone base/tower, timber box, glass).
let q = [], n = 0;
const want = {};
function cur(x, y, z) {
  const k = x + ',' + y + ',' + z;
  if (k in want) return want[k];
  const b = World.getBlock(x, y, z);
  return b ? b.getId() : 'none';
}
function put(x, y, z, id) {
  const k = x + ',' + y + ',' + z;
  if (cur(x, y, z) === id) return;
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
// 2-wide x 1-high dabs inside a row (pair columns -> no isolated single blocks)
function dab(x, y, z, seed) {
  const r = hsh(Math.floor(x / 2) * 31 + y * 7 + seed * 101,
                Math.floor(z / 2) * 43 + y * 13 + seed * 53);
  return (r % 1000) / 1000;
}
function pick(r, ramp) {
  let tot = 0; for (const e of ramp) tot += e[1];
  let acc = 0;
  for (const e of ramp) { acc += e[1] / tot; if (r < acc) return e[0]; }
  return ramp[0][0];
}
const STUCCO = ['minecraft:smooth_quartz', 'minecraft:white_concrete', 'minecraft:smooth_stone'];
const isStucco = (id) => STUCCO.indexOf(id) >= 0;

// ---------- ground floor: blue concrete family, deep bottom -> sky blue top ----------
function paintBlue(x, y, z) {
  if (!isStucco(cur(x, y, z))) return;
  let ramp;
  if (y === -40) ramp = [['minecraft:blue_concrete', 90], ['minecraft:light_blue_concrete', 10]];
  else if (y === -39) ramp = [['minecraft:blue_concrete', 60], ['minecraft:light_blue_concrete', 40]];
  else ramp = [['minecraft:blue_concrete', 25], ['minecraft:light_blue_concrete', 75]];
  put(x, y, z, pick(dab(x, y, z, 1), ramp));
}
for (let y = -40; y <= -38; y++) {
  for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
    if (x === 2410 || x === 2422 || z === 434 || z === 444) paintBlue(x, y, z);
  }
  // pavilion south wall (ground floor, z=444, x2402..2409)
  for (let x = 2402; x <= 2409; x++) paintBlue(x, y, 444);
}

// ---------- upper floor main block: red concrete family, deep red bottom -> rose top ----------
function paintRed(x, y, z) {
  if (!isStucco(cur(x, y, z))) return;
  let ramp;
  if (y === -36) ramp = [['minecraft:red_concrete', 85], ['minecraft:magenta_concrete', 10], ['minecraft:pink_concrete', 5]];
  else if (y === -35) ramp = [['minecraft:red_concrete', 65], ['minecraft:magenta_concrete', 15], ['minecraft:pink_concrete', 20]];
  else if (y === -34) ramp = [['minecraft:red_concrete', 45], ['minecraft:magenta_concrete', 15], ['minecraft:pink_concrete', 40]];
  else ramp = [['minecraft:red_concrete', 25], ['minecraft:magenta_concrete', 15], ['minecraft:pink_concrete', 60]];
  put(x, y, z, pick(dab(x, y, z, 2), ramp));
}
for (let y = -36; y <= -33; y++) {
  for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
    if (x === 2410 || x === 2422 || z === 434 || z === 444) paintRed(x, y, z);
  }
}

// ---------- roof: one slate-tile family ----------
// full deck
for (let x = 2397; x <= 2423; x++) for (let z = 433; z <= 446; z++) {
  const o = cur(x, -32, z);
  if (o === 'minecraft:smooth_quartz') put(x, -32, z, 'minecraft:deepslate_tiles');
  else if (o === 'minecraft:smooth_quartz_slab') put(x, -32, z, 'minecraft:deepslate_tile_slab[type=bottom]');
}

// ---------- slate family trims: floor bands, tower band/cap, canopy, mullions ----------
const T = { x0: 2419, x1: 2422, z0: 434, z1: 437 };
for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
  if (!(x === 2410 || x === 2422 || z === 434 || z === 444)) continue;
  if (cur(x, -37, z) === 'minecraft:polished_deepslate') put(x, -37, z, 'minecraft:deepslate_tiles');
}
for (let x = 2398; x <= 2409; x++) for (let z = 436; z <= 445; z++) {
  if (!(x === 2398 || x === 2409 || z === 436 || z === 445)) continue;
  if (cur(x, -37, z) === 'minecraft:polished_deepslate') put(x, -37, z, 'minecraft:deepslate_tiles');
}
for (let y = -41; y <= -27; y++) {
  for (let x = T.x0; x <= T.x1; x++) for (let z = T.z0; z <= T.z1; z++) {
    if (!(x === T.x0 || x === T.x1 || z === T.z0 || z === T.z1)) continue;
    if (cur(x, y, z) === 'minecraft:polished_deepslate') put(x, y, z, 'minecraft:deepslate_tiles');
  }
}
for (let x = 2418; x <= 2423; x++) for (let z = 433; z <= 438; z++) {
  if (cur(x, -26, z) === 'minecraft:polished_deepslate_slab') put(x, -26, z, 'minecraft:deepslate_tile_slab[type=bottom]');
}
for (let x = 2413; x <= 2418; x++) if (cur(x, -39, 433) === 'minecraft:polished_deepslate_slab') put(x, -39, 433, 'minecraft:deepslate_tile_slab[type=bottom]');
for (let x = 2414; x <= 2417; x++) if (cur(x, -39, 432) === 'minecraft:polished_deepslate_slab') put(x, -39, 432, 'minecraft:deepslate_tile_slab[type=bottom]');
for (let y = -41; y <= -38; y++) {
  if (cur(2406, y, 437) === 'minecraft:polished_deepslate') put(2406, y, 437, 'minecraft:deepslate_tiles');
  if (cur(2402, y, 440) === 'minecraft:polished_deepslate') put(2402, y, 440, 'minecraft:deepslate_tiles');
}

flush();
console.log('colorblock blocks=' + n);
