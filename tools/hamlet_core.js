// Hamlet around the waystation: two cottages, a smithy, plaza, well, gate,
// garden and pines. Shared vocabulary: stone base, dark oak frame, wool
// plaster, deepslate tile roofs, spruce trapdoor shutters.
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
const DTSL = 'minecraft:deepslate_tile_slab', GP = 'minecraft:glass_pane';
const TR = 'minecraft:spruce_trapdoor';

function stoneAt(x, y, z) {
  if (y === F + 1) return pick(hsh(x, z), [MCO, CO, CO, AN]);
  if (y === F + 4) return SB;
  return pick(hsh(x + y, z), [CO, CO, AN, AN, TU, SB]);
}

function cottage(x0, z0, w, d, doorSide, plaster) {
  const x1 = x0 + w - 1, z1 = z0 + d - 1, cz = z0 + Math.floor(d / 2);
  // floor
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++)
    put(x, F, z, ((x + z) % 5 === 0) ? 'minecraft:polished_andesite' : SB);
  // stone base -41..-39
  for (let y = F + 1; y <= F + 3; y++) {
    for (let x = x0; x <= x1; x++) {
      put(x, y, z0, (x === x0 || x === x1) ? SB : stoneAt(x, y, z0));
      put(x, y, z1, (x === x0 || x === x1) ? SB : stoneAt(x, y, z1));
    }
    for (let z = z0 + 1; z <= z1 - 1; z++) {
      put(x0, y, z, stoneAt(x0, y, z));
      put(x1, y, z, stoneAt(x1, y, z));
    }
  }
  // timber level -38..-36
  for (let y = F + 4; y <= F + 6; y++) {
    for (let x = x0; x <= x1; x++) {
      const corner = (x === x0 || x === x1);
      const id = corner ? DL + '[axis=y]' : (y === F + 4 || y === F + 6 ? DL + '[axis=x]' : plaster);
      put(x, y, z0, id); put(x, y, z1, id);
    }
    for (let z = z0 + 1; z <= z1 - 1; z++) {
      const id0 = (y === F + 4 || y === F + 6) ? DL + '[axis=z]' : plaster;
      put(x0, y, z, id0); put(x1, y, z, id0);
    }
  }
  // door
  const dx = doorSide === 'east' ? x1 : x0;
  const facing = doorSide === 'east' ? 'east' : 'west';
  put(dx, F + 1, cz, 'minecraft:dark_oak_door[facing=' + facing + ',half=lower,hinge=left,open=false]');
  put(dx, F + 2, cz, 'minecraft:dark_oak_door[facing=' + facing + ',half=upper,hinge=left,open=false]');
  put(dx, F + 3, cz, SB); // lintel
  // stoop outside the door
  const ox = doorSide === 'east' ? x1 + 1 : x0 - 1;
  put(ox, F, cz, SB);
  put(ox, F + 1, cz, 'minecraft:lantern[hanging=false]');
  // windows + shutters on the long walls
  for (const wx of [x0 + 2, x1 - 2]) for (let y = F + 2; y <= F + 3; y++) {
    put(wx, y, z1, GP); put(wx, y, z0, GP);
    put(wx, y, z1 + 1, TR + '[facing=south,half=bottom,open=true]');
    put(wx, y, z0 - 1, TR + '[facing=north,half=bottom,open=true]');
  }
  // roof: eave -35, run 5
  const eave = F + 7, run = Math.ceil((d + 1) / 2);   // -35, 5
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
    put(x, ry, cz, DT);
    put(x, ry + 1, cz, DTSL + '[type=bottom]');
  }
  // gables + frame
  for (const gx of [x0, x1]) {
    for (let z = z0 - 1; z <= z1 + 1; z++) {
      const h = z >= cz ? eave + (z1 + 1 - z) : eave + (z - (z0 - 1));
      for (let y = eave; y <= h - 1; y++) put(gx, y, z, plaster);
    }
    for (let z = cz - 2; z <= cz + 2; z++) put(gx, eave + 2, z, DL + '[axis=z]');
    for (let y = eave; y <= ry - 1; y++) put(gx, y, cz, DL + '[axis=y]');
    for (const wz of [cz - 2, cz + 2]) put(gx, eave + 1, wz, GP);
  }
  // chimney at the back-west corner
  const chx = x0 + 1, chz = z0 + 1;
  for (let y = F + 1; y <= ry + 1; y++) put(chx, y, chz, SB);
  put(chx, ry + 2, chz, 'minecraft:campfire[lit=true]');
}

function pathLine(x0, z0, x1, z1) {
  const dx = Math.sign(x1 - x0), dz = Math.sign(z1 - z0);
  let x = x0, z = z0;
  while (true) {
    put(x, GY, z, pick(hsh(x, z), ['minecraft:gravel', 'minecraft:gravel', 'minecraft:cobblestone']));
    if (x === x1 && z === z1) break;
    if (x !== x1) x += dx;
    if (z !== z1) z += dz;
  }
}

// --- House A (west, plaster light gray) ---
cottage(2127, 124, 10, 9, 'east', 'minecraft:light_gray_wool');
// --- House B (east, plaster white) ---
cottage(2164, 124, 10, 9, 'west', 'minecraft:white_wool');

// --- lane + plaza ---
for (let z = 122; z <= 152; z++) for (let x = 2148; x <= 2152; x++)
  put(x, GY, z, pick(hsh(x, z), ['minecraft:gravel', 'minecraft:gravel', 'minecraft:cobblestone']));
for (let x = 2143; x <= 2157; x++) for (let z = 133; z <= 141; z++)
  put(x, GY, z, ((x + z) % 3 === 0) ? AN : CO);
// branch paths
for (let x = 2137; x <= 2147; x++) pathLine(x, 128, x, 128);
for (let x = 2153; x <= 2163; x++) pathLine(x, 128, x, 128);
for (let x = 2135; x <= 2147; x++) pathLine(x, 141, x, 141);

flush();
console.log('block so far=' + n);
