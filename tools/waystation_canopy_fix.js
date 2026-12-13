// Fix: lower the porch canopy from -32 to -36 and clean up the old pieces.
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

// old canopy top
for (let x = 2147; x <= 2153; x++) {
  for (let z = 123; z <= 126; z++) put(x, -32, z, 'minecraft:air');
  put(x, -33, 125, 'minecraft:air');
  put(x, -33, 124, 'minecraft:air');
}
// trim old posts (they now stop under the new canopy)
for (const px of [2148, 2152]) for (let y = -35; y <= -33; y++) put(px, y, 125, 'minecraft:air');

// new canopy at -36
for (let x = 2147; x <= 2153; x++) {
  for (let z = 123; z <= 125; z++) put(x, -36, z, 'minecraft:spruce_planks');
  put(x, -36, 126, 'minecraft:spruce_slab[type=bottom]');
}
for (const lx of [2148, 2152]) put(lx, -37, 124, 'minecraft:lantern[hanging=true]');

flush();
console.log('canopy fix=' + n);
