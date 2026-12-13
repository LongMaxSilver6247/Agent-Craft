// Reposition the smithy west so it stops hiding the farmhouse; add a barn front.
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
const SP = 'minecraft:spruce_planks', DL = 'minecraft:dark_oak_log';
const DT = 'minecraft:deepslate_tiles', DTS = 'minecraft:deepslate_tile_stairs';
const DTSL = 'minecraft:deepslate_tile_slab';

function gable(x0, z0, w, d, eave, run, gableId) {
  const x1 = x0 + w - 1, z1 = z0 + d - 1, cz = z0 + Math.floor(d / 2);
  for (let i = 0; i < run; i++) {
    const y = eave + i, zS = z1 + 1 - i, zN = z0 - 1 + i;
    for (let x = x0; x <= x1; x++) for (let yy = eave; yy <= y - 1; yy++) { put(x, yy, zS, DT); put(x, yy, zN, DT); }
    for (let x = x0 - 1; x <= x1 + 1; x++) {
      put(x, y, zS, DTS + '[facing=north,half=bottom,shape=straight]');
      put(x, y, zN, DTS + '[facing=south,half=bottom,shape=straight]');
    }
  }
  const ry = eave + run;
  for (let x = x0 - 1; x <= x1 + 1; x++) {
    for (let yy = eave; yy <= ry - 1; yy++) put(x, yy, cz, DT);
    put(x, ry, cz, DT); put(x, ry + 1, cz, DTSL + '[type=bottom]');
  }
  for (const gx of [x0, x1]) {
    for (let z = z0 - 1; z <= z1 + 1; z++) {
      const h = z >= cz ? eave + (z1 + 1 - z) : eave + (z - (z0 - 1));
      for (let y = eave; y <= h - 1; y++) put(gx, y, z, gableId);
    }
  }
}

// clear the old smithy (it stood in front of the farmhouse)
const conn0 = Player.getPlayer().getRaw().connection;
conn0.sendCommand('fill 2124 -42 136 2136 -22 146 minecraft:air replace');
Client.waitTick(3);

// --- smithy relocated to x2112..2120, z137..145 ---
(function smithy() {
  const x0 = 2112, z0 = 137, w = 9, d = 9, x1 = x0 + w - 1, z1 = z0 + d - 1;
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++)
    put(x, F, z, pick(hsh(x, z), [CO, CO, AN, 'minecraft:stone']));
  for (let y = F + 1; y <= F + 6; y++) {
    for (let x = x0; x <= x1; x++) {
      put(x, y, z0, pick(hsh(x, y), [CO, AN, TU, SB]));
      put(x, y, z1, pick(hsh(x, y + 1), [CO, AN, TU, SB]));
    }
    for (let z = z0 + 1; z <= z1 - 1; z++) put(x0, y, z, pick(hsh(z, y), [CO, AN, TU, SB]));
  }
  for (const pz of [z0, z0 + 4, z1]) for (let y = F + 1; y <= F + 5; y++) put(x1, y, pz, DL + '[axis=y]');
  for (let z = z0; z <= z1; z++) put(x1, F + 6, z, DL + '[axis=z]');
  for (let x = x0; x <= x0 + 2; x++) for (let z = 141; z <= 142; z++) put(x, F + 1, z, SB);
  for (let y = F + 2; y <= -28; y++) put(x0, y, 141, SB);
  put(x0, -27, 141, 'minecraft:campfire[lit=true]');
  put(x0 + 3, F + 1, 143, 'minecraft:anvil[facing=south]');
  put(x0 + 1, F + 1, 139, 'minecraft:barrel[facing=up]');
  put(x0 + 2, F + 1, 139, 'minecraft:barrel[facing=up]');
  put(x0 + 1, F + 1, 144, 'minecraft:grindstone[face=floor,facing=south]');
  put(x0 + 5, F + 1, 138, 'minecraft:smithing_table');
  gable(x0, z0, w, d, F + 7, 5, SP);
  for (const gx of [x0, x1]) {
    for (let z = z0 + 3; z <= z0 + 5; z++) put(gx, -33, z, DL + '[axis=z]');
    for (let y = -35; y <= -31; y++) put(gx, y, z0 + 4, DL + '[axis=y]');
  }
})();

// path connecting the relocated smithy to the lane
for (let x = 2121; x <= 2147; x++)
  put(x, GY, 141, pick(hsh(x, 141), ['minecraft:gravel', 'minecraft:gravel', 'minecraft:cobblestone']));

// --- farmhouse barn front on the south wall (x2132..2134) ---
(function barnfront() {
  for (let x = 2132; x <= 2134; x++) for (let y = F + 1; y <= F + 3; y++) put(x, y, 132, 'minecraft:dark_oak_planks');
  put(2133, F + 1, 132, 'minecraft:dark_oak_door[facing=south,half=lower,hinge=left,open=false]');
  put(2133, F + 2, 132, 'minecraft:dark_oak_door[facing=south,half=upper,hinge=left,open=false]');
  for (let x = 2132; x <= 2133; x++) for (let y = F + 5; y <= F + 6; y++) put(x, y, 132, 'minecraft:dark_oak_planks');
  put(2131, F + 4, 132, 'minecraft:dark_oak_log[axis=x]');
  put(2135, F + 4, 132, 'minecraft:dark_oak_log[axis=x]');
  // remove the old shutters flanking that window
  for (const sx of [2133, 2135]) for (let y = F + 2; y <= F + 3; y++)
    put(sx, y, 133, 'minecraft:air');
})();

flush();
console.log('smithy move=' + n);
