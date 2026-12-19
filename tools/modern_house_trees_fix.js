// Modern house — fix birches: fuller, rounder, shorter-trunk canopies.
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
const AIR = 'minecraft:air', LOG = 'minecraft:birch_log[axis=y]', LV = 'minecraft:birch_leaves';
const TREES = [[2392, 420, 9], [2428, 447, 7], [2396, 412, 6]];
// clear old trees
for (const [cx, cz] of TREES) {
  for (let x = cx - 5; x <= cx + 5; x++) for (let z = cz - 5; z <= cz + 5; z++)
    for (let y = -42; y <= -28; y++) {
      const b = World.getBlock(x, y, z); const id = b ? b.getId() : '';
      if (id === 'minecraft:birch_leaves' || id === 'minecraft:birch_log') put(x, y, z, AIR);
    }
}
// rebuild fuller birches
function birch(cx, cz, trunkH, seed) {
  for (let i = 0; i < trunkH; i++) put(cx, -42 + i, cz, LOG);
  const top = -42 + trunkH - 1;
  const layers = [[-2, 2], [-1, 3], [0, 3], [1, 2], [2, 1]];
  for (const [dy, r] of layers) {
    const y = top + dy;
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > r + 0.45) continue;
      if (dx === 0 && dz === 0 && dy < 0) continue; // trunk visible in lower canopy
      const h = hsh(cx + dx * 13 + seed * 7 + dy * 3, cz + dz * 17 + seed * 5);
      if (d > r - 0.3 && (h % 10) < 3) continue;   // ragged edge
      if (dy === 2 && Math.abs(dx) + Math.abs(dz) > 1) continue;
      put(cx + dx, y, cz + dz, LV);
    }
  }
  put(cx, top + 3, cz, LV);
  // two side tufts for asymmetry
  put(cx + 2, top - 1, cz + 1, LV);
  put(cx - 2, top, cz - 1, LV);
  put(cx + 1, top + 1, cz - 2, LV);
}
birch(2393, 420, 7, 1);
birch(2428, 447, 6, 2);
birch(2395, 411, 5, 3);

flush();
console.log('tree fix blocks=' + n);
