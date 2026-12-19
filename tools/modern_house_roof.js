// Modern house "Timber Cantilever" — phase 3: roof pergola, green roof strip, pots.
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
const DOLY = 'minecraft:dark_oak_log[axis=y]';
const DOLX = 'minecraft:dark_oak_log[axis=x]';
const DOSL = 'minecraft:dark_oak_slab[type=bottom]';

// pergola on main roof (deck top y=-31): posts y=-31..-30, beams y=-29, rafters y=-28
for (const [px, pz] of [[2414, 438], [2421, 438], [2414, 443], [2421, 443]]) {
  put(px, -31, pz, DOLY); put(px, -30, pz, DOLY);
}
for (const bz of [438, 443]) for (let x = 2413; x <= 2422; x++) put(x, -29, bz, DOLX);
for (const rx of [2414, 2416, 2418, 2420, 2422]) for (let z = 437; z <= 444; z++) put(rx, -28, z, DOSL);

// green roof strip on timber box roof (deck top -31, full deck x2398..2409 z436..445)
for (let x = 2399; x <= 2408; x++) {
  put(x, -31, 444, 'minecraft:moss_block');
  if (x % 2 === 0) put(x, -31, 443, 'minecraft:moss_block');
}
for (const x of [2399, 2400, 2402, 2404, 2406, 2407]) put(x, -30, 444, 'minecraft:short_grass');
for (const x of [2400, 2404, 2408]) put(x, -31, 441, 'minecraft:flowering_azalea_leaves');
for (const x of [2401, 2403, 2405, 2407]) put(x, -31, 439, 'minecraft:oak_leaves');

// pots on main roof
put(2413, -31, 441, 'minecraft:potted_azalea_bush');
put(2413, -31, 443, 'minecraft:potted_fern');
put(2422, -31, 440, 'minecraft:potted_fern');

flush();
console.log('roof blocks=' + n);
