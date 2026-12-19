// Modern house "Timber Cantilever" — phase 4: interior furniture, stairs, lights.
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
const AIR = 'minecraft:air';
const WC = 'minecraft:white_concrete';
const LG = 'light_gray';

// --- kitchen window sits above counter: restore row y=-40 under south window ---
for (let x = 2411; x <= 2414; x++) put(x, -40, 444, WC);

// --- living room (pavilion x2403..2409, z438..443) ---
// rug 4x3 + blue centre
for (let x = 2404; x <= 2407; x++) for (let z = 439; z <= 441; z++) put(x, -41, z, 'minecraft:light_gray_carpet');
for (let x = 2405; x <= 2406; x++) put(x, -41, 440, 'minecraft:blue_carpet');
// sofa against south wall: x2403..2407, z442..443
for (let x = 2403; x <= 2407; x++) {
  put(x, -41, 443, 'minecraft:white_wool');
  put(x, -40, 443, 'minecraft:white_wool');
}
for (const ax of [2403, 2407]) { put(ax, -41, 442, 'minecraft:white_wool'); put(ax, -40, 442, 'minecraft:white_wool'); }
for (let x = 2404; x <= 2406; x++) put(x, -41, 442, 'minecraft:light_gray_wool');  // seat cushions
// low coffee table near glass
for (let x = 2405; x <= 2406; x++) put(x, -41, 438, 'minecraft:dark_oak_slab[type=bottom]');
// plant in corner
put(2408, -41, 443, 'minecraft:potted_azalea_bush');
put(2408, -40, 443, AIR);
put(2403, -41, 438, 'minecraft:potted_fern');
// ceiling lights
put(2406, -38, 440, 'minecraft:lantern[hanging=true]');

// --- dining (main x2411..2418, z435..443) ---
// table x2412..2414 z439..440
for (const lx of [2412, 2414]) for (const lz of [439, 440]) put(lx, -41, lz, 'minecraft:dark_oak_fence');
for (let x = 2412; x <= 2414; x++) for (let z = 439; z <= 440; z++) put(x, -40, z, 'minecraft:dark_oak_slab[type=bottom]');
// chairs: facing = backrest direction
put(2413, -41, 438, 'minecraft:dark_oak_stairs[facing=north,half=bottom,shape=straight]');
put(2413, -41, 441, 'minecraft:dark_oak_stairs[facing=south,half=bottom,shape=straight]');
put(2411, -41, 440, 'minecraft:dark_oak_stairs[facing=west,half=bottom,shape=straight]');
put(2415, -41, 439, 'minecraft:dark_oak_stairs[facing=east,half=bottom,shape=straight]');
put(2413, -38, 439, 'minecraft:lantern[hanging=true]');

// --- kitchen along south wall z=443, x2411..2418 ---
for (let x = 2411; x <= 2418; x++) {
  put(x, -41, 443, x === 2416 ? 'minecraft:smoker[facing=north]' : 'minecraft:polished_deepslate');
  if (x !== 2416) put(x, -40, 443, 'minecraft:smooth_quartz_slab[type=bottom]');
}
// upper cabinets above right half (x2416..2418)
for (let x = 2416; x <= 2418; x++) put(x, -38, 443, 'minecraft:dark_oak_planks');
put(2415, -38, 442, 'minecraft:lantern[hanging=true]');
// entry mat + potted plant
put(2415, -41, 435, 'minecraft:gray_carpet');
put(2415, -41, 436, 'minecraft:gray_carpet');
put(2417, -41, 436, 'minecraft:potted_azalea_bush');
put(2415, -38, 436, 'minecraft:lantern[hanging=true]');
put(2413, -41, 435, 'minecraft:potted_fern');

// --- stairs to upper floor along east wall x=2421, z443->439 ---
for (let i = 0; i < 5; i++) {
  const z = 443 - i, y = -41 + i;
  put(2421, y, z, 'minecraft:dark_oak_stairs[facing=north,half=bottom,shape=straight]');
}
// open the stairwell in the upper slab
for (let z = 440; z <= 443; z++) put(2421, -37, z, AIR);

// --- upper bedroom (main block x2411..2418 z435..443 + x2419..2420 z438..443) ---
// rug
for (let x = 2412; x <= 2415; x++) for (let z = 439; z <= 441; z++) put(x, -36, z, 'minecraft:light_gray_carpet');
put(2413, -36, 440, 'minecraft:blue_carpet');
put(2414, -36, 440, 'minecraft:blue_carpet');
// bed: head against south wall z=443, foot z=442
put(2414, -36, 442, 'minecraft:white_bed[part=foot,facing=south]');
put(2414, -36, 443, 'minecraft:white_bed[part=head,facing=south]');
// nightstands + items
put(2413, -36, 443, 'minecraft:dark_oak_planks');
put(2415, -36, 443, 'minecraft:dark_oak_planks');
put(2413, -35, 443, 'minecraft:potted_fern');
put(2415, -35, 443, 'minecraft:lantern[hanging=false]');
// wardrobe x2417..2418 z443, 2 high
for (const wx of [2417, 2418]) for (const wy of [-36, -35]) put(wx, wy, 443, 'minecraft:dark_oak_planks');
// bookshelves on east wall near stair top
put(2420, -36, 438, 'minecraft:bookshelf');
put(2421, -36, 438, 'minecraft:bookshelf');
// reading chair + plant
put(2418, -36, 440, 'minecraft:dark_oak_stairs[facing=south,half=bottom,shape=straight]');
put(2411, -36, 441, 'minecraft:potted_azalea_bush');
// ceiling lights
put(2414, -33, 439, 'minecraft:lantern[hanging=true]');
// railing around stairwell edge
for (let z = 440; z <= 442; z++) put(2420, -36, z, 'minecraft:dark_oak_fence');

// --- studio in timber box (x2399..2408, z437..444) ---
// rug
for (let x = 2402; x <= 2405; x++) for (let z = 438; z <= 440; z++) put(x, -36, z, 'minecraft:light_gray_carpet');
put(2403, -36, 439, 'minecraft:blue_carpet');
// bookshelf wall on south side z=444, x2400..2406, 2 high
for (let x = 2400; x <= 2406; x++) { put(x, -36, 444, 'minecraft:bookshelf'); put(x, -35, 444, 'minecraft:bookshelf'); }
// desk x2403..2404 z441
put(2403, -36, 441, 'minecraft:dark_oak_fence');
put(2404, -36, 441, 'minecraft:dark_oak_fence');
put(2403, -35, 441, 'minecraft:dark_oak_slab[type=bottom]');
put(2404, -35, 441, 'minecraft:dark_oak_slab[type=bottom]');
// desk chair north side facing north (backrest north, faces table south)
put(2403, -36, 440, 'minecraft:dark_oak_stairs[facing=north,half=bottom,shape=straight]');
// reading chair + plant
put(2407, -36, 442, 'minecraft:dark_oak_stairs[facing=south,half=bottom,shape=straight]');
put(2399, -36, 444, 'minecraft:potted_azalea_bush');
put(2407, -36, 437, 'minecraft:potted_fern');
put(2404, -33, 440, 'minecraft:lantern[hanging=true]');

flush();
console.log('interior blocks=' + n);
