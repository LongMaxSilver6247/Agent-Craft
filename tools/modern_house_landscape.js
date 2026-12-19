// Modern house "Timber Cantilever" — phase 5: terrace paving, pool, path, planting.
// All ground-level blocks replace grass at y=-43; objects sit at y=-42.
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
const PA = 'minecraft:polished_andesite', SB = 'minecraft:stone_bricks', SS = 'minecraft:smooth_stone';
const GY = -43;
function paver(x, z) {
  const h = hsh(Math.floor(x / 2) * 31 + 7, Math.floor(z / 2) * 17 + 3);
  return pick(h, [PA, PA, PA, SB, PA, SS, SB, PA]);
}
// terrace / forecourt
for (let x = 2398; x <= 2421; x++) for (let z = 430; z <= 436; z++) put(x, GY, z, paver(x, z));
// porch ground under cantilever (west strip + north row + south row)
for (let x = 2398; x <= 2401; x++) for (let z = 436; z <= 445; z++) put(x, GY, z, paver(x, z));
for (let x = 2402; x <= 2409; x++) { put(x, GY, 436, paver(x, 436)); put(x, GY, 445, paver(x, 445)); }
// back patio
for (let x = 2400; x <= 2410; x++) for (let z = 446; z <= 449; z++) put(x, GY, z, paver(x, z));
// entry path
for (let z = 408; z <= 433; z++) for (let x = 2415; x <= 2416; x++) put(x, GY, z, paver(x, z));

// reflecting pool x2400..2410 z421..428
for (let x = 2400; x <= 2410; x++) for (let z = 421; z <= 428; z++) {
  const ring = (x === 2400 || x === 2410 || z === 421 || z === 428);
  const corner = ((x === 2400 || x === 2410) && (z === 421 || z === 428));
  if (ring) put(x, GY, z, corner || ((x + z) % 5 === 0) ? SB : PA);
  else put(x, GY, z, 'minecraft:water');
}
put(2402, -44, 424, 'minecraft:sea_lantern');
put(2405, -44, 425, 'minecraft:sea_lantern');
put(2408, -44, 425, 'minecraft:sea_lantern');
put(2403, -42, 423, 'minecraft:lily_pad');
put(2407, -42, 426, 'minecraft:lily_pad');
put(2405, -42, 423, 'minecraft:lily_pad');

// flower bed between pool and path: x2412..2413, z422..427
const bed = ['minecraft:poppy', 'minecraft:poppy', 'minecraft:cornflower', 'minecraft:oxeye_daisy', 'minecraft:allium', 'minecraft:lily_of_the_valley'];
for (let z = 422; z <= 427; z++) {
  const f = bed[z - 422];
  put(2412, -42, z, f);
  put(2413, -42, z, (z % 2 === 0) ? f : 'minecraft:short_grass');
}
// scattered flowers near path / bushes
const extra = [
  [2418, 419, 'minecraft:oxeye_daisy'], [2419, 420, 'minecraft:short_grass'], [2418, 421, 'minecraft:allium'],
  [2413, 429, 'minecraft:short_grass'], [2418, 429, 'minecraft:poppy'],
  [2424, 434, 'minecraft:short_grass'], [2425, 433, 'minecraft:cornflower'],
  [2396, 428, 'minecraft:lily_of_the_valley'], [2397, 427, 'minecraft:short_grass']
];
for (const [x, z, id] of extra) put(x, -42, z, id);

// bushes
function bush(cx, cz, mats, tall) {
  const [a, b] = mats;
  put(cx, -42, cz, a); if (tall) put(cx, -41, cz, a);
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(cx + dx, -42, cz + dz, b);
  for (const [dx, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) if ((cx + cz + dx * dz) % 2 === 0) put(cx + dx, -42, cz + dz, a);
}
bush(2397, 424, ['minecraft:azalea_leaves', 'minecraft:flowering_azalea_leaves'], true);
bush(2424, 431, ['minecraft:oak_leaves', 'minecraft:azalea_leaves'], true);
bush(2396, 446, ['minecraft:azalea_leaves', 'minecraft:oak_leaves'], true);
bush(2424, 419, ['minecraft:flowering_azalea_leaves', 'minecraft:azalea_leaves'], false);

// birch trees
function birch(cx, cz, trunkH, rads) {
  // trunk from ground y=-42 upward
  for (let i = 0; i < trunkH; i++) put(cx, -42 + i, cz, 'minecraft:birch_log[axis=y]');
  const baseY = -42 + trunkH - 3; // canopy starts 2 below trunk top
  for (let li = 0; li < rads.length; li++) {
    const y = baseY + li + 2, r = rads[li];
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      const d = Math.abs(dx) + Math.abs(dz);
      if (d > r + 1) continue;
      if (d === r + 1 && (dx === 0 || dz === 0)) continue;
      if (dx === 0 && dz === 0 && y < baseY + trunkH - 1) continue; // keep trunk visible? allow leaves
      const rr = (hsh(cx + dx * 7 + li, cz + dz * 11 + li * 3) % 10);
      if (d >= r && rr < 3) continue;
      put(cx + dx, y, cz + dz, 'minecraft:birch_leaves');
    }
  }
  put(cx, baseY + rads.length + 2, cz, 'minecraft:birch_leaves');
}
// tall birch NW of pool (west side; appears right of frame from player)
birch(2392, 420, 9, [2, 3, 2, 1]);
// smaller birch behind the house SE
birch(2428, 447, 7, [2, 2, 1]);
// small birch far west front
birch(2396, 412, 6, [1, 2, 1]);

// bollard lights along path
for (const [bx, bz] of [[2414, 431], [2417, 431], [2414, 417], [2417, 417]]) {
  put(bx, -42, bz, 'minecraft:polished_deepslate_wall[up=true]');
  put(bx, -41, bz, 'minecraft:polished_deepslate_wall[up=true]');
  put(bx, -40, bz, 'minecraft:lantern[hanging=false]');
}

flush();
console.log('landscape blocks=' + n);
