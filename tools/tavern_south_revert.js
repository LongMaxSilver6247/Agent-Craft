// Revert the south wall experiment: restore the quartz panels.
// Only cells that I changed (white_terracotta / white_concrete / calcite /
// diorite / polished_diorite) are put back to quartz_bricks.
const Z0 = 338, Z1 = 350;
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
const CHANGED = new Set(['minecraft:white_terracotta', 'minecraft:white_concrete',
                         'minecraft:calcite', 'minecraft:diorite', 'minecraft:polished_diorite']);
for (let x = 2383; x <= 2444; x++) {
  for (let y = -40; y <= -6; y++) {
    for (let z = Z1; z >= Z0; z--) {
      const b = World.getBlock(x, y, z);
      if (!b) continue;
      const id = b.getId();
      if (id === 'minecraft:air' || id === 'minecraft:cave_air') continue;
      if (CHANGED.has(id)) put(x, y, z, 'minecraft:quartz_bricks');
      break;
    }
  }
}
flush();
console.log('south reverted=' + n);
