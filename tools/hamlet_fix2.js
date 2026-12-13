// Fix: move the windmill east (it blocked the chapel), raise the spire,
// and clear the pine that stood in front of the new windmill.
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
const SB = 'minecraft:stone_bricks';
const DT = 'minecraft:deepslate_tiles', DTSL = 'minecraft:deepslate_tile_slab';

const conn0 = Player.getPlayer().getRaw().connection;
// old windmill volume and the pine in front of the new site
conn0.sendCommand('fill 2163 -42 137 2177 -20 152 minecraft:air replace');
conn0.sendCommand('fill 2180 -42 157 2190 -28 167 minecraft:air replace');
Client.waitTick(3);

// --- windmill at (2185, 145) ---
(function windmill() {
  const cx = 2185, cz = 145;
  for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
    if (Math.hypot(dx, dz) > 3.3) continue;
    for (let y = F; y <= -31; y++)
      put(cx + dx, y, cz + dz, y === -38 ? 'minecraft:polished_andesite'
        : pick(hsh(cx + dx + y, cz + dz), [SB, SB, CO, AN, TU]));
  }
  for (let y = -30; y <= -27; y++) {
    const r = 3.3 - (y + 30) * 1.1;
    for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++)
      if (Math.hypot(dx, dz) <= r) put(cx + dx, y, cz + dz, DT);
  }
  put(cx, -26, cz, DTSL + '[type=bottom]');
  put(cx, F + 1, cz + 3, 'minecraft:dark_oak_door[facing=south,half=lower,hinge=left,open=false]');
  put(cx, F + 2, cz + 3, 'minecraft:dark_oak_door[facing=south,half=upper,hinge=left,open=false]');
  const hz = cz + 4;
  for (let y = -33; y <= -21; y++) put(cx, y, hz, 'minecraft:spruce_fence');
  for (let x = cx - 6; x <= cx + 6; x++) put(x, -27, hz, 'minecraft:spruce_fence');
  put(cx, -27, hz, 'minecraft:dark_oak_log[axis=z]');
  for (let y = -33; y <= -31; y++) put(cx, y, hz, 'minecraft:white_wool');
  for (let y = -23; y <= -21; y++) put(cx, y, hz, 'minecraft:white_wool');
  for (let x = cx - 6; x <= cx - 4; x++) put(x, -27, hz, 'minecraft:white_wool');
  for (let x = cx + 4; x <= cx + 6; x++) put(x, -27, hz, 'minecraft:white_wool');
})();

// --- taller chapel spire ---
(function spire() {
  const tx0 = 2164, tx1 = 2168, tz0 = 131, tz1 = 135;
  for (let x = tx0; x <= tx1; x++) for (let z = tz0; z <= tz1; z++) put(x, -28, z, DT);
  for (let x = tx0 + 1; x <= tx1 - 1; x++) for (let z = tz0 + 1; z <= tz1 - 1; z++) {
    put(x, -27, z, DT); put(x, -26, z, DT);
  }
  put(2166, -25, 133, DT); put(2166, -24, 133, DT);
  put(2166, -23, 133, 'minecraft:end_rod[facing=up]');
})();

flush();
console.log('fix=' + n);
