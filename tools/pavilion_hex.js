// Hexagonal pavilion v2: shallower roof, two eaves, lower mass.
const W = World, conn = Player.getPlayer().getRaw().connection;
const SB = 'minecraft:stone_bricks', PA = 'minecraft:polished_andesite', SBSL = 'minecraft:stone_brick_slab';
const PASL = 'minecraft:polished_andesite_slab', SL = 'minecraft:stripped_spruce_log', SP = 'minecraft:spruce_planks';
const DS = 'minecraft:deepslate_tile_slab', DST = 'minecraft:deepslate_tile_stairs', DT = 'minecraft:deepslate_tiles';
const CU = 'minecraft:waxed_oxidized_copper', LAN = 'minecraft:lantern', SF = 'minecraft:spruce_fence';

const CX = 1850, CZ = 200, GY = -43;
let q = [], n = 0;
const want = {};
function put(x, y, z, id) {
  const k = x + ',' + y + ',' + z;
  let cur;
  if (k in want) cur = want[k];
  else { const b = W.getBlock(x, y, z); cur = b ? b.getId() : 'none'; }
  if (cur === id) return;
  want[k] = id;
  q.push('setblock ' + x + ' ' + y + ' ' + z + ' ' + id + ' replace'); n++;
}
function flush() {
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  q = [];
}
function h(a, b, s) { const v = Math.sin(a * 12.9898 + b * 78.233 + s * 37.719) * 43758.5453; return v - Math.floor(v); }
function hexd(dx, dz) {
  const th = Math.atan2(dz, dx) * 180 / Math.PI;
  const d = ((th + 30) % 60 + 60) % 60 - 30;
  return Math.sqrt(dx * dx + dz * dz) * Math.cos(d * Math.PI / 180);
}
function ring(y, R, T, id) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(dx, dz);
    if (v > R || v <= R - T) continue;
    put(CX + dx, y, CZ + dz, id);
  }
}
function disc(y, R, id) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    if (hexd(dx, dz) > R) continue;
    put(CX + dx, y, CZ + dz, id);
  }
}

// clear the previous version
conn.sendCommand('fill 1836 -46 186 1864 -16 214 minecraft:air');
Client.waitTick(4);

// ---- platform: one stone course, slab kerb, no thick slab of mass ----
for (let dx = -13; dx <= 13; dx++) for (let dz = -13; dz <= 13; dz++) {
  if (hexd(dx, dz) > 10) continue;
  const p = h(Math.floor(dx / 3), Math.floor(dz / 3), 5);
  put(CX + dx, GY, CZ + dz, p > 0.72 ? PA : SB);
}
ring(GY + 1, 10, 1.6, SBSL);           // kerb
ring(GY + 1, 8.6, 0.8, PASL);          // inner step, so the platform reads as two levels

// ---- six columns ----
for (let k = 0; k < 6; k++) {
  const a = (30 + 60 * k) * Math.PI / 180;
  const px = Math.round(CX + 6.5 * Math.cos(a));
  const pz = Math.round(CZ + 6.5 * Math.sin(a));
  for (let y = GY + 1; y <= GY + 6; y++) put(px, y, pz, SL);
}
ring(GY + 7, 6.8, 1.0, SP);            // beam ring
ring(GY + 7, 8.0, 1.0, CU);            // copper band under the lower eave

// ---- lower eave: a wide flat course, no rise ----
ring(GY + 8, 10, 2.4, DS);
{
  const lim = 13;
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(dx, dz);
    if (v > 10 || v <= 9.2) continue;
    const face = Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 'east' : 'west') : (dz > 0 ? 'south' : 'north');
    put(CX + dx, GY + 8, CZ + dz, DST + '[facing=' + face + ',half=bottom]');
  }
}

// ---- upper roof: seven courses, apothem 8 -> 2 ----
for (let k = 0; k <= 6; k++) {
  const y = GY + 9 + k, R = 8 - k;
  if (R < 2) break;
  ring(y, R, 2, DS);
}

// ---- finial ----
disc(GY + 16, 1.6, DT);
put(CX, GY + 17, CZ, DT); put(CX, GY + 18, CZ, DT);
put(CX, GY + 19, CZ, CU);

// ---- lanterns ----
for (let k = 0; k < 6; k++) {
  const a = (30 + 60 * k) * Math.PI / 180;
  const px = Math.round(CX + 5.0 * Math.cos(a)), pz = Math.round(CZ + 5.0 * Math.sin(a));
  put(px, GY + 7, pz, SF);
  put(px, GY + 6, pz, LAN + '[hanging=true]');
}

flush();
console.log('pavilion2 sets=' + n);