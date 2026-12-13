// Waystation phase 2: stone ground floor + timber upper floor with a jetty.
// Footprint X 2143..2157, Z 111..121; upper floor X 2142..2158, Z 111..122.
const F = -42;
const X0 = 2143, X1 = 2157, Z0 = 111, Z1 = 121;
const UX0 = 2142, UX1 = 2158, UZ1 = 122;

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

// --- floor ---
for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
  put(x, F, z, ((x + z) % 5 === 0) ? 'minecraft:polished_andesite' : 'minecraft:stone_bricks');
}

// --- ground walls, stone ---
function gStone(x, y, z) {
  if ((x === X0 || x === X1) && (z === Z0 || z === Z1)) return 'minecraft:stone_bricks';
  if (y === F + 1) return pick(hsh(x, z), ['minecraft:mossy_cobblestone', 'minecraft:cobblestone', 'minecraft:cobblestone', 'minecraft:andesite']);
  if (y === F + 5) return 'minecraft:stone_bricks';
  return pick(hsh(x + y, z), ['minecraft:cobblestone', 'minecraft:cobblestone', 'minecraft:andesite', 'minecraft:andesite', 'minecraft:tuff', 'minecraft:stone_bricks']);
}
for (let y = F + 1; y <= F + 5; y++) {
  for (let x = X0; x <= X1; x++) { put(x, y, Z0, gStone(x, y, Z0)); put(x, y, Z1, gStone(x, y, Z1)); }
  for (let z = Z0 + 1; z <= Z1 - 1; z++) { put(X0, y, z, gStone(X0, y, z)); put(X1, y, z, gStone(X1, y, z)); }
}

// door
put(2150, F + 1, Z1, 'minecraft:dark_oak_door[facing=south,half=lower,hinge=left,open=false]');
put(2150, F + 2, Z1, 'minecraft:dark_oak_door[facing=south,half=upper,hinge=left,open=false]');
// stone lintel over the door
put(2150, F + 3, Z1, 'minecraft:stone_bricks');

// ground windows + shutters
for (const wx of [2146, 2154]) {
  for (let y = F + 2; y <= F + 3; y++) put(wx, y, Z1, 'minecraft:glass_pane');
  for (const sx of [wx - 1, wx + 1]) for (let y = F + 2; y <= F + 3; y++)
    put(sx, y, Z1 + 1, 'minecraft:spruce_trapdoor[facing=south,half=bottom,open=true]');
}
for (const wz of [114, 118]) {
  for (let y = F + 2; y <= F + 3; y++) {
    put(X0, y, wz, 'minecraft:glass_pane');
    put(X1, y, wz, 'minecraft:glass_pane');
  }
}

// --- jetty floor ---
for (let x = UX0; x <= UX1; x++) for (let z = Z0; z <= UZ1; z++) put(x, F + 6, z, 'minecraft:spruce_planks');

// jetty brackets
for (let x = 2144; x <= 2156; x += 3) put(x, F + 5, Z1 + 1, 'minecraft:spruce_stairs[facing=south,half=top,shape=straight]');
for (let z = 112; z <= 120; z += 3) {
  put(UX0, F + 5, z, 'minecraft:spruce_stairs[facing=west,half=top,shape=straight]');
  put(UX1, F + 5, z, 'minecraft:spruce_stairs[facing=east,half=top,shape=straight]');
}

// --- upper walls: dark oak frame + spruce planks ---
const LO = F + 7, HI = F + 11;   // -35..-31
function uWall(x, y, z, alongX) {
  if (y === LO || y === HI) return 'minecraft:dark_oak_log[axis=' + (alongX ? 'x' : 'z') + ']';
  return 'minecraft:spruce_planks';
}
// south wall
for (let x = UX0; x <= UX1; x++)
  for (let y = LO; y <= HI; y++) put(x, y, UZ1, uWall(x, y, UZ1, true));
// north wall
for (let x = UX0; x <= UX1; x++)
  for (let y = LO; y <= HI; y++) put(x, y, Z0, uWall(x, y, Z0, true));
// east / west walls
for (let z = Z0 + 1; z <= UZ1 - 1; z++)
  for (let y = LO; y <= HI; y++) {
    put(UX0, y, z, uWall(UX0, y, z, false));
    put(UX1, y, z, uWall(UX1, y, z, false));
  }
// corner posts and intermediate posts
for (const [px, pz] of [[UX0, Z0], [UX1, Z0], [UX0, UZ1], [UX1, UZ1],
                        [2146, UZ1], [2150, UZ1], [2154, UZ1], [2150, Z0],
                        [UX0, 116], [UX1, 116]]) {
  for (let y = LO; y <= HI; y++) put(px, y, pz, 'minecraft:dark_oak_log[axis=y]');
}
// windows
for (const wx of [2144, 2148, 2152, 2156]) for (let y = F + 8; y <= F + 9; y++) {
  put(wx, y, UZ1, 'minecraft:glass_pane');
  for (const sx of [wx - 1, wx + 1]) put(sx, y, UZ1 + 1, 'minecraft:spruce_trapdoor[facing=south,half=bottom,open=true]');
}
for (const wz of [114, 118]) for (let y = F + 8; y <= F + 9; y++) {
  put(UX0, y, wz, 'minecraft:glass_pane');
  put(UX1, y, wz, 'minecraft:glass_pane');
}
put(2150, F + 8, Z0, 'minecraft:glass_pane');
put(2150, F + 9, Z0, 'minecraft:glass_pane');

flush();
console.log('body=' + n);
