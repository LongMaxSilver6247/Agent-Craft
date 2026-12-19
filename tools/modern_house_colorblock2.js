// Colour-blocking v4: RGB/Lab-checked ramps in ONE material family (terracotta, flat run16 edge0).
// Ground floor (3 rows): blue_terracotta #4a3c5b -> 50/50 red? no: blue/light_blue blend (perceived #5e5472) -> light_blue_terracotta #716d8a
//   effective Lab dE steps: 10.1, 10.0.
// Upper floor (4 rows): red_terracotta #8f3d2f -> blend w/ pink_terracotta (#98463f) -> pink_terracotta #a24e4f -> blend w/ magenta_terracotta (#9c535e)
//   effective Lab dE steps: 6.1, 6.1, 9.2.
// Roof, floor bands, tower cap, canopy, mullions: deepslate_tiles / deepslate_tile_slab (one slate family).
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
const STUCCO = ['minecraft:smooth_quartz', 'minecraft:white_concrete', 'minecraft:smooth_stone'];
const isStucco = (id) => STUCCO.indexOf(id) >= 0;
const BT = 'minecraft:blue_terracotta', LBT = 'minecraft:light_blue_terracotta';
const RT = 'minecraft:red_terracotta', PT = 'minecraft:pink_terracotta', MT = 'minecraft:magenta_terracotta';

// ---------- ground floor: blue terracotta ladder ----------
function paintBlue(x, y, z) {
  if (!isStucco(cur(x, y, z))) return;
  let id;
  if (y === -40) id = BT;
  else if (y === -39) id = (dab(x, y, z, 1) < 0.5) ? BT : LBT;   // 2-wide blend -> perceived #5e5472
  else id = LBT;
  put(x, y, z, id);
}
for (let y = -40; y <= -38; y++) {
  for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
    if (x === 2410 || x === 2422 || z === 434 || z === 444) paintBlue(x, y, z);
  }
  for (let x = 2402; x <= 2409; x++) paintBlue(x, y, 444);
}

// ---------- upper floor: red terracotta ladder ----------
function paintRed(x, y, z) {
  if (!isStucco(cur(x, y, z))) return;
  let id;
  if (y === -36) id = RT;
  else if (y === -35) id = (dab(x, y, z, 2) < 0.5) ? RT : PT;   // blend -> perceived #98463f
  else if (y === -34) id = PT;
  else id = (dab(x, y, z, 3) < 0.5) ? PT : MT;                   // blend -> perceived #9c535e
  put(x, y, z, id);
}
for (let y = -36; y <= -33; y++) {
  for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
    if (x === 2410 || x === 2422 || z === 434 || z === 444) paintRed(x, y, z);
  }
}

// ---------- roof + slate trim family ----------
for (let x = 2397; x <= 2423; x++) for (let z = 433; z <= 446; z++) {
  const o = cur(x, -32, z);
  if (o === 'minecraft:smooth_quartz') put(x, -32, z, 'minecraft:deepslate_tiles');
  else if (o === 'minecraft:smooth_quartz_slab') put(x, -32, z, 'minecraft:deepslate_tile_slab[type=bottom]');
}
for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
  if (!(x === 2410 || x === 2422 || z === 434 || z === 444)) continue;
  if (cur(x, -37, z) === 'minecraft:polished_deepslate') put(x, -37, z, 'minecraft:deepslate_tiles');
}
for (let x = 2398; x <= 2409; x++) for (let z = 436; z <= 445; z++) {
  if (!(x === 2398 || x === 2409 || z === 436 || z === 445)) continue;
  if (cur(x, -37, z) === 'minecraft:polished_deepslate') put(x, -37, z, 'minecraft:deepslate_tiles');
}
const T = { x0: 2419, x1: 2422, z0: 434, z1: 437 };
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
console.log('colorblock v4 blocks=' + n);
