// Cookie shop, decomposition v2: material roles + connected components.
const W = World, conn = Player.getPlayer().getRaw().connection;
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get('D:\\Modrinth App\\profiles\\Olivia\\schematics');
const GY = -43;

function role(n) {
  const b = n.replace('minecraft:', '');
  if (/(grass_block|dirt|podzol|gravel|sand$|red_sand|short_grass|tall_grass|fern|poppy|dandelion|leaf_litter)/.test(b)) return 'terrain';
  if (/(glass|pane)/.test(b)) return 'glass';
  if (/(chest|barrel|bed$|campfire|lantern|torch|wall_sign|_sign|flower_pot|bookshelf|crafting_table|furnace|redstone)/.test(b)) return 'props';
  if (/(brick|stone|cobble|andesite|diorite|granite|deepslate|tuff|calcite|sandstone|terracotta|clay|mud|copper|concrete|quartz)/.test(b)) return 'stone';
  return 'timber';
}

// clear the previous five-part layout
const SLOTS = [[1290,295],[1332,295],[1374,295],[1416,295],[1290,345],[1332,345],[1374,345]];
for (const [sx, sz2] of SLOTS) {
  for (const [ya, yb] of [[-46, -26], [-25, -2]]) {
    conn.sendCommand('fill ' + sx + ' ' + ya + ' ' + sz2 + ' ' + (sx + 34) + ' ' + yb + ' ' + (sz2 + 45) + ' minecraft:air');
    Client.waitTick(1);
  }
}
Client.waitTick(4);

let loaded = false;
mcp.mainThread(function () {
  try { globalThis.__sch = LS.createFromFile(dir, '曲奇店.litematic'); loaded = true; }
  catch (e) { console.log('LOAD ERR ' + e); }
});
Client.waitTick(40);
if (!loaded) { console.log('abort'); } else {
  const sch = globalThis.__sch;
  const it = sch.getAreaPositions().keySet().iterator();
  const cont = sch.getSubRegionContainer(String(it.next()));
  const sz = cont.getSize();

  const cells = [];
  for (let x = 0; x < sz.getX(); x++) for (let y = 0; y < sz.getY(); y++) for (let z = 0; z < sz.getZ(); z++) {
    const st = cont.get(x, y, z);
    if (!st || st.isAir()) continue;
    const nm = BSP.serialize(st);
    cells.push({ x: x, y: y, z: z, s: nm, r: role(nm) });
  }

  // ---- wall line: highest layer still carrying >=40% of the peak block count ----
  const cnt = {};
  cells.forEach(c => { cnt[c.y] = (cnt[c.y] || 0) + 1; });
  let peak = 0;
  Object.keys(cnt).forEach(y => { if (+y >= 2 && cnt[y] > peak) peak = cnt[y]; });
  let wallTop = 0;
  Object.keys(cnt).forEach(y => { if (+y >= 2 && cnt[y] >= peak * 0.4) wallTop = Math.max(wallTop, +y); });
  console.log('peak layer=' + peak + ' wallTop=' + wallTop);

  // ---- assign parts ----
  const bucket = {};
  cells.forEach(c => {
    let p;
    if (c.r === 'terrain') p = 'terrain';
    else if (c.y > wallTop) p = (c.r === 'stone' || c.r === 'props') ? 'chimney' : 'roof';
    else if (c.r === 'glass') p = 'glass';
    else if (c.r === 'props') p = 'furniture';
    else if (c.r === 'stone') p = 'base';
    else p = 'timber';
    c.p = p;
    (bucket[p] = bucket[p] || []).push(c);
  });

  // ---- connected components inside each part (6-neighbour) ----
  function components(list) {
    const key = c => c.x + ',' + c.y + ',' + c.z;
    const have = {}; list.forEach(c => have[key(c)] = c);
    const seen = {}; let n = 0; const sizes = [];
    for (const c of list) {
      if (seen[key(c)]) continue;
      n++; let size = 0; const stack = [c]; seen[key(c)] = 1;
      while (stack.length) {
        const q = stack.pop(); size++;
        const nb = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
        for (const d of nb) {
          const k2 = (q.x+d[0]) + ',' + (q.y+d[1]) + ',' + (q.z+d[2]);
          if (have[k2] && !seen[k2]) { seen[k2] = 1; stack.push(have[k2]); }
        }
      }
      sizes.push(size);
    }
    sizes.sort((a, b) => b - a);
    return { n: n, sizes: sizes };
  }

  const ORDER = [
    ['terrain  y<=1',   1290, 295],
    ['base',            1332, 295],
    ['timber',          1374, 295],
    ['glass',           1416, 295],
    ['furniture',       1290, 345],
    ['roof',            1332, 345],
    ['chimney',         1374, 345]
  ];
  const q = [];
  for (const [label, tx, tz] of ORDER) {
    const key = label.split(' ')[0];
    const list = bucket[key] || [];
    const cc = components(list);
    const ymin = list.length ? Math.min.apply(null, list.map(c => c.y)) : 0;
    const xmin = list.length ? Math.min.apply(null, list.map(c => c.x)) : 0;
    const zmin = list.length ? Math.min.apply(null, list.map(c => c.z)) : 0;
    console.log(label + ' blocks=' + list.length + ' components=' + cc.n + ' sizes=' + cc.sizes.slice(0, 6).join('/'));
    for (const c of list) q.push('setblock ' + (tx + c.x - xmin) + ' ' + (GY + c.y - ymin) + ' ' + (tz + c.z - zmin) + ' ' + c.s + ' replace');
  }
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  console.log('emitted=' + q.length);
}