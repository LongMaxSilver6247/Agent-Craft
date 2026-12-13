// Hamlet phase 2: smithy, well, gate, garden, pines, and asymmetric attachments.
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

// --- smithy x2126..2134, z137..145, open east ---
(function smithy() {
  const x0 = 2126, z0 = 137, w = 9, d = 9, x1 = x0 + w - 1, z1 = z0 + d - 1;
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++)
    put(x, F, z, pick(hsh(x, z), [CO, CO, AN, 'minecraft:stone']));
  // walls N/W/S
  for (let y = F + 1; y <= F + 6; y++) {
    for (let x = x0; x <= x1; x++) { put(x, y, z0, pick(hsh(x, y), [CO, AN, TU, SB])); put(x, y, z1, pick(hsh(x, y + 1), [CO, AN, TU, SB])); }
    for (let z = z0 + 1; z <= z1 - 1; z++) put(x0, y, z, pick(hsh(z, y), [CO, AN, TU, SB]));
  }
  // open east: posts
  for (const pz of [z0, z0 + 4, z1]) for (let y = F + 1; y <= F + 5; y++) put(x1, y, pz, DL + '[axis=y]');
  for (let z = z0; z <= z1; z++) put(x1, F + 6, z, DL + '[axis=z]');
  // forge + chimney on the west wall
  for (let x = x0; x <= x0 + 2; x++) for (let z = 141; z <= 142; z++) put(x, F + 1, z, SB);
  for (let y = F + 2; y <= -28; y++) put(x0, y, 141, SB);
  put(x0, -27, 141, 'minecraft:campfire[lit=true]');
  // anvil, barrels, grindstone
  put(x0 + 3, F + 1, 143, 'minecraft:anvil[facing=south]');
  put(x0 + 1, F + 1, 139, 'minecraft:barrel[facing=up]');
  put(x0 + 2, F + 1, 139, 'minecraft:barrel[facing=up]');
  put(x0 + 1, F + 1, 144, 'minecraft:grindstone[face=floor,facing=south]');
  put(x0 + 5, F + 1, 138, 'minecraft:smithing_table');
  // roof: eave -35, run 5
  gable(x0, z0, w, d, F + 7, 5, SP);
  // gable frame
  for (const gx of [x0, x1]) {
    for (let z = z0 + 3; z <= z0 + 5; z++) put(gx, -33, z, DL + '[axis=z]');
    for (let y = -35; y <= -31; y++) put(gx, y, z0 + 4, DL + '[axis=y]');
  }
})();

// --- well at x2144..2146, z136..138 ---
(function well() {
  for (let x = 2144; x <= 2146; x++) for (let z = 136; z <= 138; z++) {
    const edge = (x !== 2145 || z !== 137);
    put(x, F, z, edge ? SB : 'minecraft:water');
  }
  for (const [px, pz] of [[2144, 136], [2146, 136], [2144, 138], [2146, 138]])
    for (let y = F + 1; y <= -37; y++) put(px, y, pz, 'minecraft:spruce_log[axis=y]');
  for (let x = 2143; x <= 2147; x++) for (let z = 135; z <= 139; z++)
    put(x, -36, z, 'minecraft:spruce_slab[type=bottom]');
  put(2145, -37, 137, 'minecraft:lantern[hanging=true]');
})();

// --- gate at z=152, x2146..2154 ---
(function gate() {
  for (const px of [2146, 2154]) for (let y = F + 1; y <= -36; y++) put(px, y, 152, DL + '[axis=y]');
  for (let x = 2146; x <= 2154; x++) put(x, -35, 152, DL + '[axis=x]');
  for (let x = 2145; x <= 2155; x++) for (let z = 151; z <= 153; z++)
    put(x, -34, z, 'minecraft:spruce_slab[type=bottom]');
  for (let x = 2145; x <= 2155; x++) {
    put(x, -34, 154, 'minecraft:spruce_stairs[facing=south,half=top,shape=straight]');
  }
  for (const lx of [2148, 2152]) put(lx, -36, 152, 'minecraft:lantern[hanging=true]');
  // low walls flanking the gate
  for (let x = 2140; x <= 2145; x++) for (let y = F + 1; y <= F + 2; y++)
    put(x, y, 152, pick(hsh(x, y), [MCO, CO, AN]));
  for (let x = 2155; x <= 2160; x++) for (let y = F + 1; y <= F + 2; y++)
    put(x, y, 152, pick(hsh(x, y), [MCO, CO, AN]));
})();

// --- garden x2138..2144, z146..151 ---
(function garden() {
  for (let x = 2138; x <= 2144; x++) for (let z = 146; z <= 151; z++) {
    const edge = (x === 2138 || x === 2144 || z === 146 || z === 151);
    if (edge) put(x, GY, z, 'minecraft:dirt_path');
    else {
      put(x, GY, z, 'minecraft:water');
      put(x, F, z, 'minecraft:farmland[moisture=7]');
    }
  }
  // fence with a gap on the lane side
  for (let x = 2138; x <= 2144; x++) for (const z of [146, 151]) {
    if (x === 2144 && z === 149) continue;
    put(x, F, z, 'minecraft:spruce_fence');
  }
  for (let z = 146; z <= 151; z++) for (const x of [2138, 2144]) {
    if (x === 2144 && z === 149) continue;
    put(x, F, z, 'minecraft:spruce_fence');
  }
  for (let x = 2139; x <= 2143; x++) for (let z = 147; z <= 150; z++) {
    if (x === 2141) continue;
    put(x, F + 1, z, 'minecraft:wheat[age=7]');
  }
  for (let x = 2138; x <= 2144; x++) put(x, GY, 149, 'minecraft:dirt_path');
})();

// --- House A lean-to woodshed on its south wall ---
(function woodshed() {
  for (let x = 2127; x <= 2131; x++) for (let z = 132; z <= 135; z++) put(x, F, z, CO);
  for (const [px, pz] of [[2127, 135], [2131, 135]]) for (let y = F + 1; y <= -37; y++) put(px, y, pz, 'minecraft:spruce_log[axis=y]');
  for (let x = 2126; x <= 2132; x++) for (let z = 132; z <= 135; z++)
    put(x, -36, z, 'minecraft:spruce_slab[type=bottom]');
  for (let x = 2127; x <= 2131; x++) for (let z = 134; z <= 135; z++) {
    put(x, F + 1, z, 'minecraft:spruce_log[axis=x]');
    put(x, F + 2, z, 'minecraft:spruce_log[axis=x]');
  }
})();

// --- House B porch over the west door ---
(function porch() {
  for (const pz of [126, 130]) for (let y = F + 1; y <= -38; y++) put(2163, y, pz, 'minecraft:spruce_log[axis=y]');
  for (let x = 2161; x <= 2164; x++) for (let z = 126; z <= 130; z++)
    put(x, -37, z, 'minecraft:spruce_slab[type=bottom]');
  put(2163, -38, 128, 'minecraft:lantern[hanging=true]');
})();

// --- pines ---
(function pines() {
  for (const [tx, tz] of [[2118, 120], [2180, 122], [2118, 150], [2182, 148]]) {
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

// --- path south of the gate ---
for (let z = 153; z <= 162; z++) for (let x = 2148; x <= 2152; x++)
  put(x, GY, z, pick(hsh(x, z), ['minecraft:gravel', 'minecraft:gravel', 'minecraft:cobblestone']));

flush();
console.log('phase2=' + n);
