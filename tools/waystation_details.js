// Phase 4: gable framing, porch, stable lean-to, small details.
const F = -42;
const GY = -43;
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

// --- gable framing on both ends ---
for (const gx of [2158, 2142]) {
  for (let z = 113; z <= 119; z++) put(gx, -29, z, 'minecraft:dark_oak_log[axis=z]');
  for (let y = -30; y <= -25; y++) put(gx, y, 116, 'minecraft:dark_oak_log[axis=y]');
  put(gx, -28, 114, 'minecraft:glass_pane');
  put(gx, -28, 118, 'minecraft:glass_pane');
  put(gx, -26, 116, 'minecraft:glass_pane');
}

// --- porch floor ---
for (let x = 2147; x <= 2153; x++) for (let z = 122; z <= 125; z++)
  put(x, F, z, ((x + z) % 4 === 0) ? 'minecraft:polished_andesite' : 'minecraft:stone_bricks');
// posts
for (const px of [2148, 2152]) for (let y = F + 1; y <= -33; y++)
  put(px, y, 125, 'minecraft:spruce_log[axis=y]');
// canopy
for (let x = 2147; x <= 2153; x++) for (let z = 123; z <= 125; z++)
  put(x, -32, z, 'minecraft:spruce_planks');
for (let x = 2147; x <= 2153; x++) {
  put(x, -32, 126, 'minecraft:spruce_slab[type=bottom]');
  put(x, -33, 125, 'minecraft:spruce_trapdoor[facing=south,half=top,open=false]');
}
// lanterns under the canopy
for (const lx of [2148, 2152]) put(lx, -33, 124, 'minecraft:lantern[hanging=true]');
// bench
put(2149, F + 1, 122, 'minecraft:spruce_stairs[facing=south,half=bottom,shape=straight]');
put(2150, F + 1, 122, 'minecraft:spruce_stairs[facing=south,half=bottom,shape=straight]');

// --- stable lean-to on the west ---
for (let x = 2135; x <= 2141; x++) for (let z = 114; z <= 120; z++)
  put(x, F, z, 'minecraft:dirt');
for (const [px, pz] of [[2135, 114], [2135, 120], [2141, 114], [2141, 120]])
  for (let y = F + 1; y <= -37; y++) put(px, y, pz, 'minecraft:spruce_log[axis=y]');
for (let x = 2134; x <= 2142; x++) for (let z = 113; z <= 121; z++)
  put(x, -36, z, 'minecraft:spruce_planks');
// rails
for (let z = 114; z <= 120; z++) {
  if (z === 117) continue;
  put(2134, F + 1, z, 'minecraft:spruce_fence');
  put(2134, F + 2, z, 'minecraft:spruce_fence');
  put(2141, F + 1, z, 'minecraft:spruce_fence');
}
for (let x = 2135; x <= 2141; x++) {
  put(x, F + 1, 121, 'minecraft:spruce_fence');
  put(x, F + 2, 121, 'minecraft:spruce_fence');
}
// hay + trough
put(2137, F + 1, 116, 'minecraft:hay_block[axis=y]');
put(2138, F + 1, 116, 'minecraft:hay_block[axis=y]');
put(2137, F + 2, 116, 'minecraft:hay_block[axis=y]');
put(2139, F + 1, 119, 'minecraft:water_cauldron[level=3]');

// --- details ---
// firewood along the east wall
for (let z = 118; z <= 120; z++) {
  put(2158, F + 1, z, 'minecraft:spruce_log[axis=z]');
  put(2158, F + 2, z, 'minecraft:spruce_log[axis=z]');
}
// barrels on the porch
put(2146, F + 1, 123, 'minecraft:barrel[facing=up]');
put(2145, F + 1, 124, 'minecraft:barrel[facing=up]');
// path lantern post
put(2147, F + 1, 130, 'minecraft:spruce_fence');
put(2147, F + 2, 130, 'minecraft:spruce_fence');
put(2147, F + 3, 130, 'minecraft:lantern[hanging=false]');
// a low stone edge along the path
for (let z = 127; z <= 145; z += 3) {
  put(2147, GY + 1, z, 'minecraft:cobblestone_wall[up=true]');
}

flush();
console.log('details=' + n);
