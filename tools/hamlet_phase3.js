// Phase 3: windmill, farmhouse barn front, lower gate, framing pines.
const F = -42, GY = -43;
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
const CO = 'minecraft:cobblestone', AN = 'minecraft:andesite', TU = 'minecraft:tuff';
const SB = 'minecraft:stone_bricks', MCO = 'minecraft:mossy_cobblestone';
const DT = 'minecraft:deepslate_tiles', DTSL = 'minecraft:deepslate_tile_slab';

// --- windmill at (2170, 144) ---
(function windmill() {
  const cx = 2170, cz = 144;
  for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
    if (Math.hypot(dx, dz) > 3.3) continue;
    for (let y = F; y <= -31; y++)
      put(cx + dx, y, cz + dz, y === -38 ? 'minecraft:polished_andesite'
        : pick(hsh(cx + dx + y, cz + dz), [SB, SB, CO, AN, TU]));
  }
  // cap
  for (let y = -30; y <= -27; y++) {
    const r = 3.3 - (y + 30) * 1.1;
    for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++)
      if (Math.hypot(dx, dz) <= r) put(cx + dx, y, cz + dz, DT);
  }
  put(cx, -26, cz, DTSL + '[type=bottom]');
  // door
  put(cx, F + 1, cz + 3, 'minecraft:dark_oak_door[facing=south,half=lower,hinge=left,open=false]');
  put(cx, F + 2, cz + 3, 'minecraft:dark_oak_door[facing=south,half=upper,hinge=left,open=false]');
  // sails: cross of fences with wool blades, facing south
  const hz = cz + 4;
  for (let y = -33; y <= -21; y++) put(cx, y, hz, 'minecraft:spruce_fence');
  for (let x = cx - 6; x <= cx + 6; x++) put(x, -27, hz, 'minecraft:spruce_fence');
  put(cx, -27, hz, 'minecraft:dark_oak_log[axis=z]');
  for (let y = -33; y <= -31; y++) put(cx, y, hz, 'minecraft:white_wool');
  for (let y = -23; y <= -21; y++) put(cx, y, hz, 'minecraft:white_wool');
  for (let x = cx - 6; x <= cx - 4; x++) put(x, -27, hz, 'minecraft:white_wool');
  for (let x = cx + 4; x <= cx + 6; x++) put(x, -27, hz, 'minecraft:white_wool');
})();

// --- farmhouse barn front on House A west gable ---
(function barnfront() {
  const gx = 2127;
  for (let z = 126; z <= 128; z++) for (let y = F + 1; y <= F + 3; y++) put(gx, y, z, 'minecraft:dark_oak_planks');
  for (const fz of [125, 129]) for (let y = F + 1; y <= F + 3; y++) put(gx, y, fz, 'minecraft:dark_oak_log[axis=y]');
  put(gx, F + 1, 127, 'minecraft:dark_oak_door[facing=west,half=lower,hinge=left,open=false]');
  put(gx, F + 2, 127, 'minecraft:dark_oak_door[facing=west,half=upper,hinge=left,open=false]');
  // hayloft panel
  for (let z = 126; z <= 127; z++) for (let y = F + 5; y <= F + 6; y++) put(gx, y, z, 'minecraft:dark_oak_planks');
  for (let z = 125; z <= 128; z++) put(gx, F + 4, z, 'minecraft:dark_oak_log[axis=z]');
})();

// --- lower the gate ---
const conn0 = Player.getPlayer().getRaw().connection;
conn0.sendCommand('fill 2145 -42 150 2155 -33 155 minecraft:air replace');
Client.waitTick(3);
(function gate() {
  for (const px of [2147, 2153]) for (let y = F + 1; y <= -39; y++) put(px, y, 152, 'minecraft:dark_oak_log[axis=y]');
  for (let x = 2147; x <= 2153; x++) put(x, -38, 152, 'minecraft:dark_oak_log[axis=x]');
  for (let x = 2146; x <= 2154; x++) for (let z = 151; z <= 153; z++)
    put(x, -37, z, 'minecraft:spruce_slab[type=bottom]');
  for (const lx of [2149, 2151]) put(lx, -39, 152, 'minecraft:lantern[hanging=true]');
  for (let x = 2140; x <= 2146; x++) for (let y = F + 1; y <= F + 2; y++)
    put(x, y, 152, pick(hsh(x, y), [MCO, CO, AN]));
  for (let x = 2154; x <= 2160; x++) for (let y = F + 1; y <= F + 2; y++)
    put(x, y, 152, pick(hsh(x, y), [MCO, CO, AN]));
})();

// --- framing pines ---
(function pines() {
  for (const [tx, tz] of [[2105, 140], [2195, 140], [2115, 162], [2185, 162]]) {
    const tall = 6 + (hsh(tx, tz) % 3);
    for (let i = 1; i <= tall; i++) put(tx, GY + i, tz, 'minecraft:spruce_log[axis=y]');
    let y = GY + tall - 4;
    for (const r of [2, 2, 1, 1, 0]) {
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
        if (Math.abs(dx) + Math.abs(dz) > r + 1) continue;
        if (dx === 0 && dz === 0 && y < GY + tall) continue;
        put(tx + dx, y, tz + dz, 'minecraft:spruce_leaves[persistent=true]');
      }
      y++;
    }
  }
})();

flush();
console.log('phase3=' + n);
