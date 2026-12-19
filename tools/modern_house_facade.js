// Modern house "Timber Cantilever" — phase 2: openings, glazing, door, louvers,
// timber frame, tower slits/firebox, and continuous white-stucco shading field.
const F = -42, C = -37, U = -36, R = -32;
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
const AIR = 'minecraft:air';
const GL = 'minecraft:glass';
const WC = 'minecraft:white_concrete';
const QZ = 'minecraft/smooth_quartz'.replace('/', ':');
const SS = 'minecraft:smooth_stone';
const SB = 'minecraft:stone_bricks';
const PD = 'minecraft:polished_deepslate';
const PDSL = 'minecraft:polished_deepslate_slab[type=bottom]';
const DOLY = 'minecraft:dark_oak_log[axis=y]';
const DOLX = 'minecraft:dark_oak_log[axis=x]';
const DOLZ = 'minecraft:dark_oak_log[axis=z]';
const DOTN = 'minecraft:dark_oak_trapdoor[facing=north,half=bottom,open=true]';
const DOTE = 'minecraft:dark_oak_trapdoor[facing=east,half=bottom,open=true]';

// ---------- openings ----------
// north ground window x2411..2413, y -40..-38
for (let x = 2411; x <= 2413; x++) for (let y = -40; y <= -38; y++) put(x, y, 434, GL);
// door x2415, north wall
put(2415, -41, 434, 'minecraft:dark_oak_door[facing=north,half=lower,hinge=left,open=false]');
put(2415, -40, 434, 'minecraft:dark_oak_door[facing=north,half=upper,hinge=left,open=false]');
// sidelight x2416
for (let y = -40; y <= -38; y++) put(2416, y, 434, GL);
// north upper ribbon window x2411..2415, y -35..-34
for (let x = 2411; x <= 2415; x++) for (let y = -35; y <= -34; y++) put(x, y, 434, GL);

// east ground window z440..442, y -39..-38
for (let z = 440; z <= 442; z++) for (let y = -39; y <= -38; y++) put(2422, y, z, GL);
// east upper window z439..442, y -35..-34
for (let z = 439; z <= 442; z++) for (let y = -35; y <= -34; y++) put(2422, y, z, GL);

// south ground window x2411..2414, y -40..-38
for (let x = 2411; x <= 2414; x++) for (let y = -40; y <= -38; y++) put(x, y, 444, GL);
// south upper window x2413..2418, y -35..-34
for (let x = 2413; x <= 2418; x++) for (let y = -35; y <= -34; y++) put(x, y, 444, GL);

// opening pavilion <-> main ground (x2410, z439..442, full height)
for (let z = 439; z <= 442; z++) for (let y = -41; y <= -38; y++) put(2410, y, z, AIR);

// entry step + floating canopy
for (let x = 2414; x <= 2416; x++) put(x, -42, 433, 'minecraft:polished_andesite_slab[type=bottom]');
for (let x = 2413; x <= 2418; x++) put(x, -39, 433, PDSL);
for (let x = 2414; x <= 2417; x++) put(x, -39, 432, PDSL);
for (const lx of [2414, 2417]) put(lx, -40, 433, 'minecraft:lantern[hanging=true]');

// ---------- timber box: frame + cladding + windows + fins ----------
// corner posts
for (const [px, pz] of [[2398, 436], [2398, 445], [2409, 436], [2409, 445]])
  for (let y = -36; y <= -33; y++) put(px, y, pz, DOLY);
// top beam y=-33 around box
for (let x = 2398; x <= 2409; x++) { put(x, -33, 436, DOLX); put(x, -33, 445, DOLX); }
for (let z = 436; z <= 445; z++) { put(2398, -33, z, DOLZ); put(2409, -33, z, DOLZ); }
// north ribbon window x2401..2406 y -35..-34
for (let x = 2401; x <= 2406; x++) for (let y = -35; y <= -34; y++) put(x, y, 436, GL);
// north fins (vertical trapdoors 1 block in front, every other column)
for (const fx of [2401, 2403, 2405]) for (let y = -36; y <= -33; y++) put(fx, y, 435, DOTN);
// west window z439..443 y -35..-34 + fins at x=2397
for (let z = 439; z <= 443; z++) for (let y = -35; y <= -34; y++) put(2398, y, z, GL);
for (const fz of [439, 441, 443]) for (let y = -36; y <= -33; y++) put(2397, y, fz, DOTE);
// south window x2402..2405 y -35..-34
for (let x = 2402; x <= 2405; x++) for (let y = -35; y <= -34; y++) put(x, y, 445, GL);
// opening upper box <-> main (x2409 & x2410, z439..442, y -36..-34)
for (let z = 439; z <= 442; z++) for (let y = -36; y <= -34; y++) { put(2409, y, z, AIR); put(2410, y, z, AIR); }
// dark oak posts on the west wall at window edges? keep clean

// ---------- tower slits, firebox, lantern ----------
for (let y = -30; y <= -28; y++) {
  put(2420, y, 434, GL);  // north slit (faces player)
  put(2420, y, 437, GL);  // south slit
  put(2422, y, 435, GL);  // east slit
  put(2419, y, 435, GL);  // west slit
}
put(2420, -29, 435, 'minecraft:sea_lantern');
// firebox opening on tower west wall x=2419, z435..436, y=-41..-40
for (const fz of [435, 436]) for (const fy of [-41, -40]) put(2419, fy, fz, AIR);
put(2420, -41, 435, 'minecraft:campfire[lit=true,signal_fire=false]');
put(2420, -41, 436, 'minecraft:campfire[lit=true,signal_fire=false]');
// hearth stone in front
for (const fz of [435, 436]) put(2418, -41, fz, PDSL);

// ---------- white stucco shading field ----------
function stucco(t, x, y, seed) {
  // t: 0 (shadow) .. 1 (light). 3-step material ladder + pair dither.
  const r = (hsh(Math.floor(x / 2) * 13 + seed, Math.floor(y / 2) * 7 + seed * 3) % 1000) / 1000;
  const pQ = Math.max(0, Math.min(1, (t - 0.70) / 0.14));   // quartz share
  const pS = Math.max(0, Math.min(1, (0.34 - t) / 0.14));   // smooth_stone share
  if (r < pQ) return QZ;
  if (r > 1 - pS) return SS;
  return WC;
}
// face lists: [x,y,z,t]
const cells = [];
// North ground (z434): white cols x 2410,2414,2417,2418 ; y -40..-38
for (const x of [2410, 2414, 2417, 2418]) for (let y = -40; y <= -38; y++) {
  const yn = (y + 40) / 2, xn = (2418 - x) / 8;
  cells.push([x, y, 434, 0.12 + 0.58 * yn + 0.22 * xn, 11]);
}
// North upper: white cells x2410..2418 y -36..-33 minus window x2411..2415 y -35..-34
for (let x = 2410; x <= 2418; x++) for (let y = -36; y <= -33; y++) {
  if (x >= 2411 && x <= 2415 && (y === -35 || y === -34)) continue;
  const yn = (y + 36) / 3, xn = (2418 - x) / 8;
  cells.push([x, y, 434, 0.12 + 0.58 * yn + 0.22 * xn, 12]);
}
// East ground (x2422): z438..444 y -40..-38 minus window z440..442 y -39..-38
for (let z = 438; z <= 444; z++) for (let y = -40; y <= -38; y++) {
  if (z >= 440 && z <= 442 && (y === -39 || y === -38)) continue;
  const yn = (y + 40) / 2, zn = (z - 438) / 6;
  cells.push([2422, y, z, 0.12 + 0.58 * yn + 0.22 * zn, 21]);
}
// East upper: z438..444 y -36..-33 minus window z439..442 y -35..-34
for (let z = 438; z <= 444; z++) for (let y = -36; y <= -33; y++) {
  if (z >= 439 && z <= 442 && (y === -35 || y === -34)) continue;
  const yn = (y + 36) / 3, zn = (z - 438) / 6;
  cells.push([2422, y, z, 0.12 + 0.58 * yn + 0.22 * zn, 22]);
}
// South ground (z444): x2410..2422 y -40..-38 minus window x2411..2414
for (let x = 2410; x <= 2422; x++) for (let y = -40; y <= -38; y++) {
  if (x >= 2411 && x <= 2414) continue;
  const yn = (y + 40) / 2, xn = (x - 2410) / 12;
  cells.push([x, y, 444, 0.12 + 0.58 * yn + 0.22 * xn, 31]);
}
// South upper: x2410..2422 y -36..-33 minus window x2413..2418 y -35..-34
for (let x = 2410; x <= 2422; x++) for (let y = -36; y <= -33; y++) {
  if (x >= 2413 && x <= 2418 && (y === -35 || y === -34)) continue;
  const yn = (y + 36) / 3, xn = (x - 2410) / 12;
  cells.push([x, y, 444, 0.12 + 0.58 * yn + 0.22 * xn, 32]);
}
// West main exposed strip x=2410, z434..436 ground; z434..435 upper
for (let z = 434; z <= 436; z++) for (let y = -40; y <= -38; y++) {
  const yn = (y + 40) / 2, zn = (436 - z) / 2;
  cells.push([2410, y, z, 0.12 + 0.58 * yn + 0.22 * zn, 41]);
}
for (let z = 434; z <= 435; z++) for (let y = -36; y <= -33; y++) {
  const yn = (y + 36) / 3, zn = (435 - z);
  cells.push([2410, y, z, 0.12 + 0.58 * yn + 0.22 * zn, 42]);
}
let cnt = { Q: 0, W: 0, S: 0 };
for (const [x, y, z, t, seed] of cells) {
  const id = stucco(t, x, y, seed);
  if (id === QZ) cnt.Q++; else if (id === SS) cnt.S++; else cnt.W++;
  put(x, y, z, id);
}

flush();
console.log('facade blocks=' + n + ' stucco Q/W/S=' + cnt.Q + '/' + cnt.W + '/' + cnt.S);
