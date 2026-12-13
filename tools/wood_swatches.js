// Six wood swatches, same module in each species, ordered dark -> light.
// Field plane z=222, viewer to the south. Each module: 5-wide plank field,
// log lintel, inverted-stair cornice, plus a 1-wide detail column showing
// door / fence / open trapdoor / closed trapdoor / slab / stair.
const CX = [1990, 1997, 2004, 2011, 2018, 2025];
const WOODS = [
  ['dark_oak', 'dark oak'],
  ['spruce', 'spruce'],
  ['acacia', 'acacia'],
  ['jungle', 'jungle'],
  ['oak', 'oak'],
  ['birch', 'birch'],
];
const Z = 280, BASE = -42;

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
    for (let j = i; j < Math.min(i + 160, q.length); j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  q = [];
}

for (let i = 0; i < CX.length; i++) {
  const cx = CX[i], w = WOODS[i][0];
  for (let dx = -3; dx <= 2; dx++) {
    const x = cx + dx;
    // base
    put(x, BASE, Z, 'minecraft:stone_bricks');
    if (dx <= 2) {
      // plank field, 5 wide x 5 tall
      for (let y = BASE + 1; y <= BASE + 5; y++) put(x, y, Z, 'minecraft:' + w + '_planks');
    }
    // log lintel along x
    if (dx <= 2) put(x, BASE + 6, Z, 'minecraft:' + w + '_log[axis=x]');
    // inverted-stair cornice projecting south
    if (dx <= 2) put(x, BASE + 7, Z, 'minecraft:' + w + '_stairs[facing=south,half=top,shape=straight]');
  }
  const dx = cx + 3;
  // detail column: door (2), fence, open trapdoor (vertical), closed trapdoor
  put(dx, BASE + 1, Z, 'minecraft:' + w + '_door[facing=south,half=lower,hinge=left,open=false]');
  put(dx, BASE + 2, Z, 'minecraft:' + w + '_door[facing=south,half=upper,hinge=left,open=false]');
  put(dx, BASE + 3, Z, 'minecraft:' + w + '_fence');
  put(dx, BASE + 4, Z, 'minecraft:' + w + '_trapdoor[facing=south,half=bottom,open=true]');
  put(dx, BASE + 5, Z, 'minecraft:' + w + '_trapdoor[facing=south,half=top,open=false]');
  put(dx, BASE + 6, Z, 'minecraft:' + w + '_slab[type=bottom]');
  put(dx, BASE + 7, Z, 'minecraft:' + w + '_stairs[facing=south,half=bottom,shape=straight]');
}

flush();
console.log('wood swatches=' + n + ' modules=' + CX.length);
