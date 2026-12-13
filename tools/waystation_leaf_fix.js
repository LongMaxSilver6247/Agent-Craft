// Sweep stray grass caps off the tree canopies (surface repaint leftovers).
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
function id(x, y, z) { const b = World.getBlock(x, y, z); return b ? b.getId() : 'none'; }

for (const [tx, tz] of [[2140, 104], [2178, 106], [2166, 89], [2149, 90], [2186, 100], [2136, 98]]) {
  let topLog = null;
  for (let y = -20; y >= -45; y--) {
    if (id(tx, y, tz) === 'minecraft:spruce_log') { topLog = y; break; }
  }
  if (topLog === null) continue;
  for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
    if (Math.abs(dx) + Math.abs(dz) > 3) continue;
    for (let y = topLog + 1; y <= topLog + 4; y++) {
      if (id(tx + dx, y, tz + dz) === 'minecraft:grass_block') put(tx + dx, y, tz + dz, 'minecraft:spruce_leaves[persistent=true]');
    }
  }
}

flush();
console.log('leaf sweep=' + n);
