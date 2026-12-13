// Remove the duplicate east cottage, then raise a small chapel with a bell tower.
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
const DT = 'minecraft:deepslate_tiles', DTS = 'minecraft:deepslate_tile_stairs';
const DTSL = 'minecraft:deepslate_tile_slab', GP = 'minecraft:glass_pane';

// 1) clear the duplicate cottage
const conn0 = Player.getPlayer().getRaw().connection;
conn0.sendCommand('fill 2161 -42 122 2176 -22 136 minecraft:air replace');
Client.waitTick(3);

// 2) chapel: nave x2164..2172 z124..130, tower x2164..2168 z131..135
(function chapel() {
  const x0 = 2164, x1 = 2172, z0 = 124, z1 = 130;
  // floor
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++)
    put(x, F, z, ((x + z) % 4 === 0) ? 'minecraft:polished_andesite' : SB);
  // nave walls
  for (let y = F + 1; y <= F + 5; y++) {
    for (let x = x0; x <= x1; x++) {
      const corner = (x === x0 || x === x1);
      put(x, y, z0, corner ? SB : pick(hsh(x, y), [SB, SB, CO, AN, TU]));
      put(x, y, z1, corner ? SB : pick(hsh(x, y + 1), [SB, SB, CO, AN, TU]));
    }
    for (let z = z0 + 1; z <= z1 - 1; z++) {
      put(x0, y, z, pick(hsh(z, y), [SB, SB, CO, AN]));
      put(x1, y, z, pick(hsh(z, y + 1), [SB, SB, CO, AN]));
    }
  }
  // buttresses on the east wall
  for (const bz of [z0 + 1, z1 - 1]) for (let y = F + 1; y <= F + 4; y++) put(x1 + 1, y, bz, SB);
  // nave windows (tall, narrow)
  for (const wz of [z0 + 2, z1 - 2]) for (let y = F + 2; y <= F + 4; y++) put(x1, y, wz, GP);
  for (const wx of [x0 + 3, x0 + 6]) for (let y = F + 2; y <= F + 4; y++) put(wx, y, z0, GP);
  // rose window on the east gable
  put(x1, -34, 127, GP); put(x1, -33, 127, GP); put(x1, -34, 128, GP); put(x1, -33, 128, GP);
  // west side door where the branch path arrives
  put(x0, F + 1, 128, 'minecraft:dark_oak_door[facing=west,half=lower,hinge=left,open=false]');
  put(x0, F + 2, 128, 'minecraft:dark_oak_door[facing=west,half=upper,hinge=left,open=false]');
  put(x0, F + 3, 128, SB);
  put(x0 - 1, F, 128, SB);

  // nave gable roof: eave -36, run 4
  const eave = F + 6, run = 4, cz = z0 + 3;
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
  // stone gables
  for (const gx of [x0, x1]) {
    for (let z = z0 - 1; z <= z1 + 1; z++) {
      const h = z >= cz ? eave + (z1 + 1 - z) : eave + (z - (z0 - 1));
      for (let y = eave; y <= h - 1; y++) put(gx, y, z, SB);
    }
  }

  // tower: x2164..2168, z131..135
  const tx0 = 2164, tx1 = 2168, tz0 = 131, tz1 = 135;
  for (let x = tx0; x <= tx1; x++) for (let z = tz0; z <= tz1; z++) put(x, F, z, SB);
  for (let y = F + 1; y <= -29; y++) {
    for (let x = tx0; x <= tx1; x++) { put(x, y, tz0, SB); put(x, y, tz1, SB); }
    for (let z = tz0 + 1; z <= tz1 - 1; z++) { put(tx0, y, z, SB); put(tx1, y, z, SB); }
  }
  // door on the south face
  put(2166, F + 1, tz1, 'minecraft:dark_oak_door[facing=south,half=lower,hinge=left,open=false]');
  put(2166, F + 2, tz1, 'minecraft:dark_oak_door[facing=south,half=upper,hinge=left,open=false]');
  put(2166, F + 3, tz1, SB);
  // tower windows
  for (const [wx, wz] of [[2166, tz1], [2166, tz0], [tx0, 133], [tx1, 133]]) put(wx, -33, wz, GP);
  // spire: 5x5 -> 3x3 -> 1x1, then a cross
  for (let x = tx0; x <= tx1; x++) for (let z = tz0; z <= tz1; z++) put(x, -28, z, DT);
  for (let x = tx0 + 1; x <= tx1 - 1; x++) for (let z = tz0 + 1; z <= tz1 - 1; z++) put(x, -27, z, DT);
  put(2166, -26, 133, DT);
  put(2166, -25, 133, 'minecraft:end_rod[facing=up]');
})();

flush();
console.log('chapel=' + n);
