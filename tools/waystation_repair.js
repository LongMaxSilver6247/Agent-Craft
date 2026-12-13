// Repair: the surface repaint ate the roof north slope, chimney top and tree tops.
const F = -42;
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

// 1) roof north slope z=109..112 (skip the chimney columns)
function roofH(z) {
  if (z >= 117) return -30 + (123 - z);
  if (z <= 115) return -30 + (z - 109);
  return -24;
}
for (let z = 109; z <= 112; z++) {
  const y = roofH(z);
  for (let x = 2141; x <= 2159; x++) {
    if (z === 112 && (x === 2154 || x === 2155)) continue;
    put(x, y, z, 'minecraft:deepslate_tile_stairs[facing=south,half=bottom,shape=straight]');
  }
}

// 2) chimney top
put(2154, -21, 112, 'minecraft:campfire[lit=true]');
put(2154, -27, 112, 'minecraft:stone_bricks');
put(2155, -27, 112, 'minecraft:stone_bricks');

// 3) tree canopies
for (const [tx, tz] of [[2140, 104], [2178, 106], [2166, 89], [2149, 90], [2186, 100], [2136, 98]]) {
  let top = null;
  for (let y = 10; y >= -45; y--) {
    const b = World.getBlock(tx, y, tz);
    if (b && b.getId() === 'minecraft:spruce_log') { top = y; break; }
  }
  if (top === null) continue;
  let y = top - 4;
  for (const r of [2, 2, 1, 1, 0]) {
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      if (Math.abs(dx) + Math.abs(dz) > r + 1) continue;
      if (dx === 0 && dz === 0 && y < top) continue;
      put(tx + dx, y, tz + dz, 'minecraft:spruce_leaves[persistent=true]');
    }
    y++;
  }
}

flush();
console.log('repair=' + n);
