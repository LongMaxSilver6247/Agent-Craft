// Phase 3: gable roof in deepslate tiles + stone chimney.
// Eave y=-30, ridge y=-24 at z=116; slopes use stairs (facing = high side).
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

function roofH(z) {
  if (z >= 117) return -30 + (123 - z);
  if (z <= 115) return -30 + (z - 109);
  return -24;
}

// solid roof mass (interior width), then stairs across the full span
for (let x = 2143; x <= 2157; x++) {
  for (let z = 109; z <= 123; z++) {
    const h = roofH(z);
    for (let y = -30; y <= h - 1; y++) put(x, y, z, 'minecraft:deepslate_tiles');
  }
}
// gable ends: spruce planks triangle at the jetty edges
for (const gx of [2142, 2158]) {
  for (let z = 109; z <= 123; z++) {
    const h = roofH(z);
    for (let y = -30; y <= h - 1; y++) put(gx, y, z, 'minecraft:spruce_planks');
  }
}
// stair slopes
for (let z = 117; z <= 123; z++) {
  const y = roofH(z);
  for (let x = 2141; x <= 2159; x++)
    put(x, y, z, 'minecraft:deepslate_tile_stairs[facing=north,half=bottom,shape=straight]');
}
for (let z = 109; z <= 115; z++) {
  const y = roofH(z);
  for (let x = 2141; x <= 2159; x++)
    put(x, y, z, 'minecraft:deepslate_tile_stairs[facing=south,half=bottom,shape=straight]');
}
// ridge
for (let x = 2141; x <= 2159; x++) {
  put(x, -24, 116, 'minecraft:deepslate_tiles');
  put(x, -23, 116, 'minecraft:deepslate_tile_slab[type=bottom]');
}

// --- chimney: 2x2 below the roof, 1x1 above, campfire at the top ---
for (let y = F + 1; y <= -27; y++) {
  for (let x = 2154; x <= 2155; x++) for (let z = 112; z <= 113; z++)
    put(x, y, z, 'minecraft:stone_bricks');
}
for (let y = -26; y <= -22; y++) put(2154, y, 112, 'minecraft:stone_bricks');
put(2154, -21, 112, 'minecraft:campfire[lit=true]');

flush();
console.log('roof=' + n);
