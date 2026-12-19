// Impressionist recolour v2 of the modern house: warm NW sunlight / cool violet shadows.
// Dominant base colour + minority broken-colour dabs (1x2 vertical strokes on walls,
// 2x2 dabs on horizontal surfaces) to avoid a checkerboard quilt.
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
function hp(x, y, z, seed) {
  const r = hsh(Math.floor(x / 2) * 31 + Math.floor(y / 2) * 17 + seed * 101,
                Math.floor(z / 2) * 43 + Math.floor(y / 2) * 13 + seed * 53);
  return (r % 1000) / 1000;
}
function pickW(r, ramp, t) {
  let tot = 0; const ws = [];
  for (const e of ramp) { const w = Math.max(0.02, e[1] + e[2] * t); ws.push(w); tot += w; }
  let acc = 0;
  for (let i = 0; i < ramp.length; i++) { acc += ws[i] / tot; if (r < acc) return ramp[i][0]; }
  return ramp[0][0];
}
// horizontal surfaces: 2x2 dabs
function rp(x, y, z, seed, ramp, t) { return pickW(hp(x, y, z, seed), ramp, t); }
// vertical walls: 1 wide x 2 high vertical brush stroke, axis = horizontal coordinate name
function rps(x, y, z, seed, ramp, t, axis) {
  const a = (axis === 'x') ? x : z;
  const r = (hsh(a * 37 + seed * 101, Math.floor(y / 2) * 17 + seed * 53) % 1000) / 1000;
  return pickW(r, ramp, t);
}

const QZ = 'minecraft:smooth_quartz', WC = 'minecraft:white_concrete', SS = 'minecraft:smooth_stone';
const RD_STUCCO = [QZ, WC, SS];
const RD_BASE = ['minecraft:tuff', 'minecraft:andesite', 'minecraft:cobblestone', 'minecraft:stone_bricks'];
const RD_PLINTH = ['minecraft:stone_bricks', 'minecraft:polished_andesite', 'minecraft:stone'];
const RD_PAVER = ['minecraft:polished_andesite', 'minecraft:stone_bricks', 'minecraft:smooth_stone'];
const inSet = (id, a) => a.indexOf(id) >= 0;

// ---------- ramps (dominant base + minority accents) ----------
const R_STUCCO_SUN = [[QZ, 30, 12], ['minecraft:smooth_sandstone', 26, 8], ['minecraft:bone_block', 18, 6],
  ['minecraft:white_terracotta', 16, 0], ['minecraft:sandstone', 8, 0], ['minecraft:yellow_terracotta', 2, 0]];
const R_STUCCO_COOL = [['minecraft:clay', 22, 4], ['minecraft:blue_ice', 18, 10],
  ['minecraft:purpur_block', 22, 6], ['minecraft:light_blue_terracotta', 20, 0], [QZ, 4, 8],
  ['minecraft:light_blue_concrete', 4, 0], ['minecraft:blue_terracotta', 4, -3],
  ['minecraft:purple_terracotta', 4, -2], ['minecraft:white_terracotta', 2, 0]];
const R_STONE_SUN = [['minecraft:smooth_sandstone', 30, 10], ['minecraft:sandstone', 22, 4],
  ['minecraft:cut_sandstone', 12, 2], ['minecraft:bone_block', 14, 6],
  ['minecraft:white_terracotta', 14, 2], ['minecraft:light_gray_terracotta', 6, 0],
  ['minecraft:terracotta', 2, -1]];
const R_STONE_COOL = [['minecraft:tuff', 18, 0], ['minecraft:polished_tuff', 14, 0],
  ['minecraft:tuff_bricks', 10, 0], ['minecraft:light_blue_terracotta', 24, 4],
  ['minecraft:purpur_block', 14, 6], ['minecraft:clay', 8, 4], ['minecraft:blue_ice', 4, 6],
  ['minecraft:blue_terracotta', 4, -2], ['minecraft:cyan_terracotta', 4, 0]];
const R_BASE_SUN = [['minecraft:granite', 12, 0], ['minecraft:terracotta', 12, 0],
  ['minecraft:sandstone', 28, 0], ['minecraft:white_terracotta', 18, 0],
  ['minecraft:smooth_sandstone', 14, 0], ['minecraft:smooth_red_sandstone', 4, 0],
  ['minecraft:red_sandstone', 4, 0], ['minecraft:light_gray_terracotta', 8, 0]];
const R_BASE_COOL = [['minecraft:tuff', 24, 0], ['minecraft:tuff_bricks', 16, 0],
  ['minecraft:cyan_terracotta', 14, 0], ['minecraft:light_blue_terracotta', 20, 0],
  ['minecraft:blue_terracotta', 6, 0], ['minecraft:deepslate_tiles', 4, 0],
  ['minecraft:clay', 10, 0], ['minecraft:purpur_block', 6, 0]];
const R_WOOD_SUN = [['minecraft:acacia_planks', 6, -4], ['minecraft:jungle_planks', 10, -2],
  ['minecraft:oak_planks', 26, 2], ['minecraft:bamboo_planks', 20, 8],
  ['minecraft:birch_planks', 12, 6], ['minecraft:cherry_planks', 10, 4]];
const R_WOOD_SHADOW = [['minecraft:dark_oak_planks', 12, -2], ['minecraft:crimson_planks', 26, 0],
  ['minecraft:mangrove_planks', 22, -1], ['minecraft:warped_planks', 12, 8],
  ['minecraft:spruce_planks', 14, 2]];
const R_SOFFIT = [['minecraft:crimson_planks', 34, 0], ['minecraft:mangrove_planks', 20, 0],
  ['minecraft:warped_planks', 14, 0], ['minecraft:spruce_planks', 12, 0],
  ['minecraft:cherry_planks', 10, 0], ['minecraft:dark_oak_planks', 10, 0]];
const R_BAND = [['minecraft:deepslate_tiles', 20, 0], ['minecraft:blue_terracotta', 32, 0],
  ['minecraft:purple_terracotta', 22, 2], ['minecraft:light_blue_terracotta', 12, 6],
  ['minecraft:purpur_block', 6, 6], ['minecraft:blue_ice', 2, 4]];
const R_ROOF_SUN = [['minecraft:smooth_quartz', 34, 6], ['minecraft:smooth_sandstone', 28, 4],
  ['minecraft:bone_block', 18, 2], ['minecraft:white_terracotta', 14, 0], ['minecraft:sandstone', 6, 0]];
const R_ROOF_COOL = [['minecraft:clay', 22, 4], ['minecraft:blue_ice', 20, 6],
  ['minecraft:purpur_block', 22, 4], ['minecraft:light_blue_terracotta', 22, 0],
  [QZ, 10, 4], ['minecraft:blue_terracotta', 4, -2]];
const SB_SUN = '[type=bottom]';
const R_SLAB_WARM = [['minecraft:smooth_sandstone_slab' + SB_SUN, 36, 0],
  ['minecraft:quartz_slab' + SB_SUN, 28, 0], ['minecraft:cherry_slab' + SB_SUN, 14, 0],
  ['minecraft:sandstone_slab' + SB_SUN, 12, 0], ['minecraft:bamboo_slab' + SB_SUN, 6, 0],
  ['minecraft:smooth_red_sandstone_slab' + SB_SUN, 4, 0]];
const R_SLAB_COOL = [['minecraft:purpur_slab' + SB_SUN, 42, 0],
  ['minecraft:quartz_slab' + SB_SUN, 26, 0], ['minecraft:warped_slab' + SB_SUN, 14, 0],
  ['minecraft:crimson_slab' + SB_SUN, 8, 0], ['minecraft:cherry_slab' + SB_SUN, 10, 0]];
const R_SLAB_MIX = [['minecraft:cherry_slab' + SB_SUN, 24, 0], ['minecraft:purpur_slab' + SB_SUN, 26, 0],
  ['minecraft:smooth_sandstone_slab' + SB_SUN, 22, 0], ['minecraft:quartz_slab' + SB_SUN, 22, 0],
  ['minecraft:bamboo_slab' + SB_SUN, 6, 0]];
const R_GROUND_SUN = [['minecraft:white_terracotta', 26, 0], ['minecraft:smooth_sandstone', 24, 0],
  ['minecraft:sandstone', 18, 0], ['minecraft:bone_block', 14, 0],
  ['minecraft:light_gray_terracotta', 8, 0], ['minecraft:smooth_quartz', 6, 0],
  ['minecraft:smooth_red_sandstone', 2, 0], ['minecraft:yellow_terracotta', 2, 0]];
const R_GROUND_COOL = [['minecraft:clay', 22, 0], ['minecraft:blue_ice', 20, 0],
  ['minecraft:purpur_block', 22, 0], ['minecraft:light_blue_terracotta', 24, 0],
  ['minecraft:tuff', 6, 0], ['minecraft:blue_terracotta', 3, 0], ['minecraft:cyan_terracotta', 3, 0]];
const R_POOL_RIM = [['minecraft:smooth_sandstone', 24, 0], ['minecraft:sandstone', 18, 0],
  ['minecraft:white_terracotta', 18, 0], ['minecraft:bone_block', 10, 0],
  ['minecraft:prismarine_bricks', 12, 0], ['minecraft:oxidized_copper', 6, 0],
  ['minecraft:smooth_quartz', 6, 0], ['minecraft:blue_ice', 4, 0], ['minecraft:prismarine', 2, 0]];
const R_PLINTH_WARM = [['minecraft:smooth_sandstone', 34, 0], ['minecraft:white_terracotta', 26, 0],
  ['minecraft:sandstone', 22, 0], ['minecraft:bone_block', 12, 0], ['minecraft:light_gray_terracotta', 6, 0]];
const R_PLINTH_COOL = [['minecraft:clay', 24, 0], ['minecraft:purpur_block', 24, 0],
  ['minecraft:blue_ice', 18, 0], ['minecraft:light_blue_terracotta', 22, 0], ['minecraft:tuff', 8, 0],
  ['minecraft:blue_terracotta', 4, 0]];

// ---------- A. main block + pavilion stucco & base (vertical strokes) ----------
// Sunlit north wall z=434
for (let x = 2410; x <= 2418; x++) {
  const xn = (x - 2410) / 8;
  for (let y = -36; y <= -33; y++) if (inSet(cur(x, y, 434), RD_STUCCO)) {
    const yn = (y + 36) / 3;
    put(x, y, 434, rps(x, y, 434, 1, R_STUCCO_SUN, 0.55 + 0.40 * yn - 0.15 * xn, 'x'));
  }
  for (let y = -40; y <= -38; y++) if (inSet(cur(x, y, 434), RD_STUCCO)) {
    const yn = (y + 40) / 2;
    put(x, y, 434, rps(x, y, 434, 2, R_STUCCO_SUN, 0.45 + 0.40 * yn - 0.10 * xn, 'x'));
  }
  if (inSet(cur(x, -41, 434), RD_BASE)) put(x, -41, 434, rps(x, -41, 434, 3, R_BASE_SUN, 0.6, 'x'));
}
// West exposed strip x=2410
for (let z = 434; z <= 436; z++) {
  for (let y = -40; y <= -38; y++) if (inSet(cur(2410, y, z), RD_STUCCO))
    put(2410, y, z, rps(2410, y, z, 4, R_STUCCO_SUN, 0.7 + 0.1 * ((y + 40) / 2), 'z'));
  if (inSet(cur(2410, -41, z), RD_BASE)) put(2410, -41, z, rps(2410, -41, z, 5, R_BASE_SUN, 0.7, 'z'));
}
for (let z = 434; z <= 435; z++) for (let y = -36; y <= -33; y++)
  if (inSet(cur(2410, y, z), RD_STUCCO))
    put(2410, y, z, rps(2410, y, z, 6, R_STUCCO_SUN, 0.7 + 0.1 * ((y + 36) / 3), 'z'));

// Shadow east wall x=2422
for (let z = 438; z <= 444; z++) {
  const zn = (z - 438) / 6;
  for (let y = -40; y <= -38; y++) if (inSet(cur(2422, y, z), RD_STUCCO)) {
    const yn = (y + 40) / 2;
    put(2422, y, z, rps(2422, y, z, 11, R_STUCCO_COOL, 0.30 + 0.45 * yn + 0.15 * zn, 'z'));
  }
  for (let y = -36; y <= -33; y++) if (inSet(cur(2422, y, z), RD_STUCCO)) {
    const yn = (y + 36) / 3;
    put(2422, y, z, rps(2422, y, z, 12, R_STUCCO_COOL, 0.38 + 0.45 * yn + 0.15 * zn, 'z'));
  }
  if (inSet(cur(2422, -41, z), RD_BASE)) put(2422, -41, z, rps(2422, -41, z, 13, R_BASE_COOL, 0.5, 'z'));
}
// Shadow south wall z=444
for (let x = 2402; x <= 2422; x++) {
  const xn = (x - 2402) / 20;
  for (let y = -40; y <= -38; y++) if (inSet(cur(x, y, 444), RD_STUCCO)) {
    const yn = (y + 40) / 2;
    put(x, y, 444, rps(x, y, 444, 21, R_STUCCO_COOL, 0.32 + 0.45 * yn + 0.1 * xn, 'x'));
  }
  if (x >= 2410) for (let y = -36; y <= -33; y++) if (inSet(cur(x, y, 444), RD_STUCCO)) {
    const yn = (y + 36) / 3;
    put(x, y, 444, rps(x, y, 444, 22, R_STUCCO_COOL, 0.38 + 0.45 * yn + 0.12 * xn, 'x'));
  }
  if (inSet(cur(x, -41, 444), RD_BASE)) put(x, -41, 444, rps(x, -41, 444, 23, R_BASE_COOL, 0.5, 'x'));
}

// ---------- B. floor plinth edges y=-42 ----------
for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
  if (!((x === 2410 || x === 2422 || z === 434 || z === 444))) continue;
  if (!inSet(cur(x, -42, z), RD_PLINTH)) continue;
  const litN = (z === 434), litW = (x === 2410 && z <= 436);
  const coolE = (x === 2422), coolS = (z === 444);
  let id;
  if ((litN || litW) && !(coolE || coolS)) id = rp(x, -42, z, 31, R_PLINTH_WARM, 0.6);
  else if ((coolE || coolS) && !(litN || litW)) id = rp(x, -42, z, 32, R_PLINTH_COOL, 0.4);
  else id = (hp(x, -42, z, 33) < 0.5) ? rp(x, -42, z, 34, R_PLINTH_WARM, 0.6) : rp(x, -42, z, 35, R_PLINTH_COOL, 0.4);
  put(x, -42, z, id);
}
for (let x = 2402; x <= 2410; x++) for (let z = 437; z <= 444; z++) {
  if (!((x === 2402 || x === 2410 || z === 437 || z === 444))) continue;
  if (!inSet(cur(x, -42, z), RD_PLINTH)) continue;
  put(x, -42, z, rp(x, -42, z, 36, R_PLINTH_COOL, 0.4));
}

// ---------- C. tower x2419..2422 z434..437 y=-41..-27 + cap ----------
const T = { x0: 2419, x1: 2422, z0: 434, z1: 437 };
for (let y = -41; y <= -27; y++) {
  for (let x = T.x0; x <= T.x1; x++) for (let z = T.z0; z <= T.z1; z++) {
    const per = (x === T.x0 || x === T.x1 || z === T.z0 || z === T.z1);
    if (!per) continue;
    const o = cur(x, y, z);
    if (o === 'minecraft:glass' || o === 'minecraft:air') continue;
    const score = (z === T.z0 ? 1 : 0) + (x === T.x0 ? 1 : 0) - (x === T.x1 ? 1 : 0) - (z === T.z1 ? 1 : 0);
    const yn = (y + 41) / 13;
    const isBase = (y === -41 || y === -40);
    const isBand = (y === -37 || y === -27);
    const axis = (z === T.z0 || z === T.z1) ? 'x' : 'z';
    let mode = score > 0 ? 'sun' : (score < 0 ? 'cool' : 'half');
    if (isBand) {
      const tBand = score > 0 ? 0.75 : (score < 0 ? 0.35 : 0.55);
      put(x, y, z, rp(x, y, z, 40, R_BAND, tBand));
      continue;
    }
    if (mode === 'half') mode = (hp(x, y, z, 41) < 0.5) ? 'sun' : 'cool';
    if (isBase) {
      put(x, y, z, rp(x, y, z, 42, mode === 'sun' ? R_BASE_SUN : R_BASE_COOL, mode === 'sun' ? 0.6 : 0.5));
    } else {
      const t = mode === 'sun' ? 0.5 + 0.35 * yn : 0.35 + 0.4 * yn;
      put(x, y, z, rps(x, y, z, 43, mode === 'sun' ? R_STONE_SUN : R_STONE_COOL, t, axis));
    }
  }
}
// tower cap slabs y=-26
for (let x = 2418; x <= 2423; x++) for (let z = 433; z <= 438; z++) {
  if (cur(x, -26, z).indexOf('polished_deepslate_slab') < 0) continue;
  const dx = x <= 2418 ? -1 : (x >= 2423 ? 1 : 0);
  const dz = z <= 433 ? -1 : (z >= 438 ? 1 : 0);
  const lit = (dx < 0 || dz < 0), cool = (dx > 0 || dz > 0);
  let id;
  if (lit && !cool) id = rp(x, -26, z, 44, R_SLAB_WARM, 0.6);
  else if (cool && !lit) id = rp(x, -26, z, 45, R_SLAB_COOL, 0.4);
  else if (lit && cool) id = rp(x, -26, z, 46, R_SLAB_MIX, 0.5);
  else id = rp(x, -26, z, 47, (x + z <= 2419 + 434) ? R_SLAB_WARM : R_SLAB_COOL, 0.5);
  put(x, -26, z, id);
}

// ---------- D. floor bands y=-37 ----------
for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) {
  if (!((x === 2410 || x === 2422 || z === 434 || z === 444))) continue;
  if (x >= T.x0 && x <= T.x1 && z >= T.z0 && z <= T.z1) continue;
  if (cur(x, -37, z) !== 'minecraft:polished_deepslate') continue;
  const lit = (z === 434), cool = (z === 444 || x === 2422);
  const t = lit && !cool ? 0.8 : (cool ? 0.32 : 0.6);
  put(x, -37, z, rp(x, -37, z, 51, R_BAND, t));
}
for (let x = 2398; x <= 2409; x++) for (let z = 436; z <= 445; z++) {
  if (!((x === 2398 || x === 2409 || z === 436 || z === 445))) continue;
  if (cur(x, -37, z) !== 'minecraft:polished_deepslate') continue;
  const lit = (z === 436 || x === 2398), cool = (z === 445);
  const t = lit && !cool ? 0.8 : (cool ? 0.32 : 0.6);
  put(x, -37, z, rp(x, -37, z, 52, R_BAND, t));
}

// ---------- E. roof deck + overhang ring ----------
const full = {};
for (let x = 2410; x <= 2422; x++) for (let z = 434; z <= 444; z++) full[x + ',' + z] = 1;
for (let x = 2398; x <= 2409; x++) for (let z = 436; z <= 445; z++) full[x + ',' + z] = 1;
for (let x = 2397; x <= 2423; x++) for (let z = 433; z <= 446; z++) {
  const o = cur(x, -32, z);
  if (o === 'minecraft:smooth_quartz') {
    const dx = x - 2422, dz = z - 437;
    let id;
    if (dx >= 0 && dz >= 0 && dx + dz <= 5) id = rp(x, -32, z, 61, R_ROOF_COOL, 0.45);
    else id = rp(x, -32, z, 62, R_ROOF_SUN, 0.62 + 0.2 * ((445 - z) / 12) + 0.1 * ((2422 - x) / 12));
    put(x, -32, z, id);
  } else if (o === 'minecraft:smooth_quartz_slab') {
    const nN = full[x + ',' + (z - 1)], nS = full[x + ',' + (z + 1)];
    const nW = full[(x - 1) + ',' + z], nE = full[(x + 1) + ',' + z];
    const lit = !!(nN || nW), cool = !!(nS || nE);
    let id;
    if (lit && !cool) id = rp(x, -32, z, 63, R_SLAB_WARM, 0.6);
    else if (cool && !lit) id = rp(x, -32, z, 64, R_SLAB_COOL, 0.4);
    else id = rp(x, -32, z, 65, R_SLAB_MIX, 0.5);
    put(x, -32, z, id);
  }
}

// ---------- F. timber box (vertical strokes) ----------
// North wall z=436 (sun)
for (let x = 2398; x <= 2409; x++) {
  const xn = (x - 2398) / 11;
  for (let y = -36; y <= -33; y++) {
    const o = cur(x, y, 436);
    if (o === 'minecraft:glass' || o === 'minecraft:air') continue;
    if (o === 'minecraft:dark_oak_log') put(x, y, 436, 'minecraft:stripped_acacia_log[axis=' + ((y === -33) ? 'x' : 'y') + ']');
    else if (o === 'minecraft:spruce_planks') {
      const yn = (y + 36) / 3;
      put(x, y, 436, rps(x, y, 436, 71, R_WOOD_SUN, 0.55 + 0.35 * yn - 0.12 * xn, 'x'));
    }
  }
}
// West wall x=2398 (sun)
for (let z = 436; z <= 445; z++) {
  const zn = (445 - z) / 9;
  for (let y = -36; y <= -33; y++) {
    const o = cur(2398, y, z);
    if (o === 'minecraft:glass' || o === 'minecraft:air') continue;
    if (o === 'minecraft:dark_oak_log') put(2398, y, z, 'minecraft:stripped_acacia_log[axis=' + ((y === -33) ? 'z' : 'y') + ']');
    else if (o === 'minecraft:spruce_planks') {
      const yn = (y + 36) / 3;
      put(2398, y, z, rps(2398, y, z, 72, R_WOOD_SUN, 0.5 + 0.35 * yn + 0.12 * zn, 'z'));
    }
  }
}
// South wall z=445 (shadow)
for (let x = 2398; x <= 2409; x++) for (let y = -36; y <= -33; y++) {
  const o = cur(x, y, 445);
  if (o === 'minecraft:glass' || o === 'minecraft:air') continue;
  if (o === 'minecraft:dark_oak_log') put(x, y, 445, 'minecraft:stripped_crimson_stem[axis=' + ((y === -33) ? 'x' : 'y') + ']');
  else if (o === 'minecraft:spruce_planks') put(x, y, 445, rps(x, y, 445, 73, R_WOOD_SHADOW, 0.4 + 0.3 * ((y + 36) / 3), 'x'));
}
// East wall x=2409 (hidden; shadow)
for (let z = 436; z <= 445; z++) for (let y = -36; y <= -33; y++) {
  const o = cur(2409, y, z);
  if (o === 'minecraft:glass' || o === 'minecraft:air') continue;
  if (o === 'minecraft:dark_oak_log') put(2409, y, z, 'minecraft:stripped_crimson_stem[axis=' + ((y === -33) ? 'z' : 'y') + ']');
  else if (o === 'minecraft:spruce_planks') put(2409, y, z, rps(2409, y, z, 74, R_WOOD_SHADOW, 0.4, 'z'));
}
// fins
const FIN_N = { 2401: 'acacia', 2403: 'bamboo', 2405: 'cherry' };
for (const fx in FIN_N) for (let y = -36; y <= -33; y++)
  put(+fx, y, 435, 'minecraft:' + FIN_N[fx] + '_trapdoor[facing=north,half=bottom,open=true]');
const FIN_W = { 439: 'oak', 441: 'acacia', 443: 'cherry' };
for (const fz in FIN_W) for (let y = -36; y <= -33; y++)
  put(2397, y, +fz, 'minecraft:' + FIN_W[fz] + '_trapdoor[facing=east,half=bottom,open=true]');
// box soffit over west porch y=-37 x2399..2401 z437..444
for (let x = 2399; x <= 2401; x++) for (let z = 437; z <= 444; z++)
  if (cur(x, -37, z) === 'minecraft:spruce_planks') put(x, -37, z, rp(x, -37, z, 75, R_SOFFIT, 0.5));

// ---------- G. pavilion posts, mullions, canopy, step ----------
for (let y = -41; y <= -38; y++) {
  put(2402, y, 437, 'minecraft:stripped_acacia_log[axis=y]');
  put(2402, y, 444, 'minecraft:stripped_crimson_stem[axis=y]');
  put(2406, y, 437, 'minecraft:stripped_acacia_log[axis=y]');
  put(2402, y, 440, 'minecraft:stripped_acacia_log[axis=y]');
}
for (let x = 2413; x <= 2418; x++) put(x, -39, 433, rp(x, -39, 433, 81, R_SLAB_COOL, 0.5));
for (let x = 2414; x <= 2417; x++) put(x, -39, 432, rp(x, -39, 432, 82, R_SLAB_COOL, 0.5));
for (let x = 2414; x <= 2416; x++) put(x, -42, 433, 'minecraft:smooth_sandstone_slab[type=bottom]');

// ---------- H. pergola ----------
for (const [px, pz] of [[2414, 438], [2421, 438], [2414, 443], [2421, 443]])
  for (const py of [-31, -30]) put(px, py, pz, 'minecraft:stripped_acacia_log[axis=y]');
for (const bz of [438, 443]) for (let x = 2413; x <= 2422; x++) put(x, -29, bz, 'minecraft:stripped_acacia_log[axis=x]');
for (const rx of [2414, 2416, 2418, 2420, 2422]) for (let z = 437; z <= 444; z++)
  put(rx, -28, z, rp(rx, -28, z, 83, R_SLAB_WARM, 0.5));

// ---------- I. living floor paint ----------
for (let x = 2403; x <= 2409; x++) for (let z = 438; z <= 443; z++) {
  if (cur(x, -42, z) !== 'minecraft:polished_andesite') continue;
  const sunPatch = (x >= 2406 && z <= 441);
  put(x, -42, z, rp(x, -42, z, 84, sunPatch ? R_GROUND_SUN : R_GROUND_COOL, sunPatch ? 0.65 : 0.35));
}

// ---------- J. landscape pavers, pool rim, bollards ----------
for (let x = 2400; x <= 2410; x++) for (let z = 421; z <= 428; z++) {
  if (!(x === 2400 || x === 2410 || z === 421 || z === 428)) continue;
  if (!inSet(cur(x, -43, z), RD_PAVER)) continue;
  put(x, -43, z, rp(x, -43, z, 91, R_POOL_RIM, 0.5));
}
for (let x = 2398; x <= 2401; x++) for (let z = 436; z <= 445; z++)
  if (inSet(cur(x, -43, z), RD_PAVER)) put(x, -43, z, rp(x, -43, z, 92, R_GROUND_COOL, 0.45));
for (let x = 2402; x <= 2409; x++) {
  if (inSet(cur(x, -43, 436), RD_PAVER)) put(x, -43, 436, rp(x, -43, 436, 93, R_GROUND_COOL, 0.45));
  if (inSet(cur(x, -43, 445), RD_PAVER)) put(x, -43, 445, rp(x, -43, 445, 94, R_GROUND_COOL, 0.4));
}
for (let x = 2400; x <= 2410; x++) for (let z = 446; z <= 449; z++)
  if (inSet(cur(x, -43, z), RD_PAVER)) put(x, -43, z, rp(x, -43, z, 95, R_GROUND_COOL, 0.42));
for (let x = 2398; x <= 2421; x++) for (let z = 430; z <= 436; z++) {
  if (!inSet(cur(x, -43, z), RD_PAVER)) continue;
  if (x <= 2401 && z >= 436) continue;
  if (x >= 2402 && x <= 2409 && z === 436) continue;
  const dd = Math.hypot((x - 2402) / 4.5, (z - 430.5) / 2.2);
  const dap = dd < 1 && hp(x, -43, z, 96) < 0.45;
  put(x, -43, z, rp(x, -43, z, dap ? 97 : 98, dap ? R_GROUND_COOL : R_GROUND_SUN, dap ? 0.55 : 0.55 + 0.15 * ((436 - z) / 6)));
}
for (let z = 408; z <= 433; z++) for (let x = 2415; x <= 2416; x++) {
  if (!inSet(cur(x, -43, z), RD_PAVER)) continue;
  put(x, -43, z, rp(x, -43, z, 99, R_GROUND_SUN, 0.6 + 0.2 * ((433 - z) / 25)));
}
for (const [bx, bz] of [[2414, 431], [2417, 431], [2414, 417], [2417, 417]])
  for (const by of [-42, -41])
    if (cur(bx, by, bz).indexOf('wall') >= 0) put(bx, by, bz, 'minecraft:red_sandstone_wall[up=true]');

flush();
console.log('recolor v2 blocks=' + n);
