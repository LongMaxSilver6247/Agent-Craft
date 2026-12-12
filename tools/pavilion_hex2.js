// Two-tier hexagonal pavilion: 9-tall columns, 26 block types with distinct roles.
const W = World, conn = Player.getPlayer().getRaw().connection;
// --- roles ---
const SB = 'minecraft:stone_bricks', CSB = 'minecraft:cracked_stone_bricks', MSB = 'minecraft:mossy_stone_bricks';
const CHS = 'minecraft:chiseled_stone_bricks', PASS = 'minecraft:polished_andesite', AN = 'minecraft:andesite';
const SBSL = 'minecraft:stone_brick_slab', SBST = 'minecraft:stone_brick_stairs', PASL = 'minecraft:polished_andesite_slab';
const SL = 'minecraft:stripped_spruce_log', SP = 'minecraft:spruce_planks', SPSL = 'minecraft:spruce_slab', SPST = 'minecraft:spruce_stairs';
const TD = 'minecraft:spruce_trapdoor', SF = 'minecraft:spruce_fence';
const DS = 'minecraft:deepslate_tile_slab', DST = 'minecraft:deepslate_tile_stairs', DT = 'minecraft:deepslate_tiles';
const CDS = 'minecraft:cobbled_deepslate_slab';
const COPPER = 'minecraft:waxed_oxidized_copper', COPSL = 'minecraft:oxidized_cut_copper_slab';
const LAN = 'minecraft:lantern', CHAIN = 'minecraft:chain';
const AZ = 'minecraft:azalea', FAZ = 'minecraft:flowering_azalea', SG = 'minecraft:short_grass';

const CX = 1910, CZ = 200, GY = -43;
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
function edgeStairs(y, R, id) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(dx, dz);
    if (v > R || v <= R - 1) continue;
    const face = Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 'east' : 'west') : (dz > 0 ? 'south' : 'north');
    put(CX + dx, y, CZ + dz, id + '[facing=' + face + ',half=bottom]');
  }
}

// ---- platform: stone with weathering at the base and a chiselled edge band ----
const limP = 13;
for (let dx = -limP; dx <= limP; dx++) for (let dz = -limP; dz <= limP; dz++) {
  const v = hexd(dx, dz);
  if (v > 10.5) continue;
  for (let y = GY - 1; y <= GY; y++) {
    const p = h(Math.floor(dx / 3), Math.floor(dz / 3), 5);
    const lo = h(Math.floor(dx / 2), Math.floor(dz / 2), 9);
    let id = SB;
    if (y === GY - 1 && lo > 0.66) id = MSB;          // moss on the buried course
    else if (p > 0.84) id = CSB;                       // cracked in 3x3 patches
    else if (v > 9.6) id = v > 10.2 ? CHS : SB;        // chiselled band at the rim
    if (y === GY && v <= 9.6) id = (p > 0.78 ? PASS : AN); // paving inside
    put(CX + dx, y, CZ + dz, id);
  }
}
ring(GY + 1, 9.9, 1.0, SBSL);
ring(GY + 1, 8.4, 0.8, PASL);

// ---- nine-tall columns ----
for (let k = 0; k < 6; k++) {
  const a = (30 + 60 * k) * Math.PI / 180;
  const px = Math.round(CX + 7.2 * Math.cos(a)), pz = Math.round(CZ + 7.2 * Math.sin(a));
  for (let y = GY + 1; y <= GY + 9; y++) put(px, y, pz, SL);
  put(px - 0, GY + 10, pz, CHS);                       // capital
}
// brackets between columns, and a railing on three sides
for (let k = 0; k < 6; k++) {
  const a1 = (30 + 60 * k) * Math.PI / 180, a2 = (30 + 60 * (k + 1)) * Math.PI / 180;
  for (let t = 0.25; t <= 0.75; t += 0.25) {
    const px = Math.round(CX + 7.2 * ((1 - t) * Math.cos(a1) + t * Math.cos(a2)));
    const pz = Math.round(CZ + 7.2 * ((1 - t) * Math.sin(a1) + t * Math.sin(a2)));
    put(px, GY + 8, pz, SPST + '[facing=north,half=top]');
    put(px, GY + 9, pz, SP);
  }
}
// beam ring + panel band
ring(GY + 10, 7.6, 1.2, SP);
for (let k = 0; k < 6; k++) {
  const a = (30 + 60 * k) * Math.PI / 180;
  for (let t = 0.35; t <= 0.65; t += 0.15) {
    const px = Math.round(CX + 7.0 * Math.cos(a + t * 0.6));
    const pz = Math.round(CZ + 7.0 * Math.sin(a + t * 0.6));
    put(px, GY + 9, pz, TD + '[facing=south,half=top,open=true]');
  }
}
ring(GY + 10, 8.8, 1.0, COPPER);                       // copper band
ring(GY + 9, 9.2, 0.8, COPSL);                         // copper drip

// ---- lower roof: five courses, apothem 11 -> 6 ----
edgeStairs(GY + 11, 11, DST);
ring(GY + 11, 11, 2.4, DS);
for (let k = 1; k <= 4; k++) {
  const R = 11 - k * 1.25;
  ring(GY + 11 + k, R, 2, DS);
  if (k === 4) edgeStairs(GY + 11 + k, R, CDS);
}

// ---- deck, lantern gallery, upper roof ----
disc(GY + 16, 6, CDS);
for (let k = 0; k < 6; k++) {                          // gallery posts
  const a = (30 + 60 * k) * Math.PI / 180;
  put(Math.round(CX + 5.2 * Math.cos(a)), GY + 17, CZ + Math.round(5.2 * Math.sin(a)), SP);
  put(Math.round(CX + 5.2 * Math.cos(a)), GY + 18, CZ + Math.round(5.2 * Math.sin(a)), SP);
}
ring(GY + 18, 5.4, 1.2, SP);
ring(GY + 18, 6.0, 0.8, COPSL);
edgeStairs(GY + 19, 7.4, DST);
ring(GY + 19, 7.4, 2.2, DS);
for (let k = 1; k <= 4; k++) ring(GY + 19 + k, 7.4 - k * 1.4, 2, DS);

// ---- finial ----
disc(GY + 24, 1.4, DT);
put(CX, GY + 25, CZ, DT); put(CX, GY + 26, CZ, DT);
put(CX, GY + 27, CZ, COPPER);

// ---- lighting and planting ----
for (let k = 0; k < 6; k++) {
  const a = (30 + 60 * k) * Math.PI / 180;
  const px = Math.round(CX + 5.6 * Math.cos(a)), pz = Math.round(CZ + 5.6 * Math.sin(a));
  put(px, GY + 10, pz, CHAIN);
  put(px, GY + 9, pz, LAN + '[hanging=true]');
}
for (let dx = -12; dx <= 12; dx++) for (let dz = -12; dz <= 12; dz++) {
  const v = hexd(dx, dz);
  if (v < 11.2 || v > 12.4) continue;
  const p = h(Math.floor(dx / 2), Math.floor(dz / 2), 21);
  if (p > 0.72) put(CX + dx, GY, CZ + dz, p > 0.86 ? FAZ : AZ);
  else if (p > 0.55) put(CX + dx, GY, CZ + dz, SG);
  else if (p > 0.45) put(CX + dx, GY, CZ + dz, 'minecraft:grass_block');
}

flush();
console.log('pavilion2 sets=' + n);