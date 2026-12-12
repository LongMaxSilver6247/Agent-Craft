// Banded-roof pavilion: verifies the bottom/double/top course pattern measured
// from 六角亭. Site (1970, 200), ground top y=-43.
const CX = 1970, CZ = 200, GY = -43, FLOOR = GY + 1;

let q = [], n = 0;
const want = {};

function put(x, y, z, id) {
  const k = x + ',' + y + ',' + z;
  let cur;
  if (k in want) cur = want[k];
  else { const b = World.getBlock(x, y, z); cur = b ? b.getId() : 'none'; }
  if (cur === id) return;
  want[k] = id;
  q.push('setblock ' + x + ' ' + y + ' ' + z + ' ' + id + ' replace');
  n++;
}

function flush() {
  const conn = Player.getPlayer().getRaw().connection;
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  q = [];
}

const cheb = (dx, dz) => Math.max(Math.abs(dx), Math.abs(dz));

// --- platform: 13x13 floor + one outer step ring ---
for (let dx = -6; dx <= 6; dx++) {
  for (let dz = -6; dz <= 6; dz++) {
    const d = cheb(dx, dz);
    const edge = (d === 6 || (Math.abs(dx) === 2 && Math.abs(dz) <= 2) || (Math.abs(dz) === 2 && Math.abs(dx) <= 2));
    put(CX + dx, FLOOR, CZ + dz, edge ? 'minecraft:polished_andesite' : 'minecraft:stone_bricks');
  }
}
for (let dx = -7; dx <= 7; dx++) {
  for (let dz = -7; dz <= 7; dz++) {
    if (cheb(dx, dz) !== 7) continue;
    put(CX + dx, FLOOR, CZ + dz, 'minecraft:stone_brick_slab[type=bottom]');
  }
}

// --- four columns, 8 tall ---
for (const [dx, dz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) {
  for (let y = FLOOR + 1; y <= FLOOR + 8; y++) {
    put(CX + dx, y, CZ + dz, 'minecraft:spruce_log[axis=y]');
  }
}

// --- eave soffit at beam level ---
const BEAM = FLOOR + 8;              // -34
for (let dx = -7; dx <= 7; dx++) {
  for (let dz = -7; dz <= 7; dz++) {
    const d = cheb(dx, dz);
    if (d === 4) put(CX + dx, BEAM, CZ + dz, 'minecraft:spruce_planks');
    else if (d === 5) put(CX + dx, BEAM, CZ + dz, 'minecraft:green_wool');
    else if (d === 6) put(CX + dx, BEAM, CZ + dz, 'minecraft:spruce_planks');
    else if (d === 7) {
      const facing = Math.abs(dx) >= Math.abs(dz) ? (dx > 0 ? 'east' : 'west') : (dz > 0 ? 'south' : 'north');
      put(CX + dx, BEAM, CZ + dz, 'minecraft:spruce_stairs[facing=' + facing + ',half=bottom]');
    }
  }
}

// --- roof: four courses, outer->inner band = bottom / double / top ---
// The inner `top` cell of one course and the outer `bottom` cell of the
// next share the same column, so they meet exactly on the layer boundary.
const EAVE = BEAM + 1;               // -33
const courses = [[7, EAVE], [5, EAVE + 1], [3, EAVE + 2], [1, EAVE + 3]];
function band(d, w) {
  if (d === w) return 'bottom';
  if (d === w - 1) return 'double';
  return 'top';
}
for (const [w, y] of courses) {
  for (let dx = -w; dx <= w; dx++) {
    for (let dz = -w; dz <= w; dz++) {
      const d = cheb(dx, dz);
      if (d < w - 2 || d > w) continue;
      put(CX + dx, y, CZ + dz, 'minecraft:stone_brick_slab[type=' + band(d, w) + ']');
    }
  }
}

// --- finial ---
put(CX, EAVE + 4, CZ, 'minecraft:waxed_oxidized_copper');
put(CX, EAVE + 5, CZ, 'minecraft:waxed_oxidized_copper_slab[type=bottom]');

// --- hanging lanterns under the eave ---
for (const [dx, dz] of [[6, 0], [-6, 0], [0, 6], [0, -6]]) {
  put(CX + dx, BEAM - 1, CZ + dz, 'minecraft:lantern[hanging=true]');
}

// --- low rail between columns, entrance on the north side ---
for (let dx = -4; dx <= 4; dx++) {
  for (let dz = -4; dz <= 4; dz++) {
    if (cheb(dx, dz) !== 4) continue;
    if (Math.abs(dx) === 4 && Math.abs(dz) === 4) continue;   // columns
    if (dz === -4 && Math.abs(dx) <= 1) continue;             // entrance
    put(CX + dx, FLOOR + 1, CZ + dz, 'minecraft:dark_oak_fence');
    put(CX + dx, FLOOR + 2, CZ + dz, 'minecraft:dark_oak_fence');
  }
}

flush();
console.log('placed=' + n);
