// Decompose a blueprint with an auto-detected eave line. No manual wallTop.
// args: { file, x, z, wallTop? }
const W = World, conn = Player.getPlayer().getRaw().connection;
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get('D:\\Modrinth App\\profiles\\Olivia\\schematics');
const GY = -43;
const A = mcp.args || {};
const X0 = A.x || 1610, Z0 = A.z || 170;

function role(n) {
  const b = n.replace('minecraft:', '');
  if (/(grass_block|dirt|podzol|gravel|sand$|red_sand|short_grass|tall_grass|fern|poppy|dandelion|leaf_litter)/.test(b)) return 'terrain';
  if (/(glass|pane)/.test(b)) return 'glass';
  if (/(chest|barrel|bed$|campfire|lantern|torch|wall_sign|_sign|flower_pot|bookshelf|crafting_table|furnace|redstone)/.test(b)) return 'props';
  if (/(brick|stone|cobble|andesite|diorite|granite|deepslate|tuff|calcite|sandstone|terracotta|clay|mud|copper|concrete|quartz)/.test(b)) return 'stone';
  return 'timber';
}

let loaded = false;
mcp.mainThread(function () {
  try { globalThis.__sch = LS.createFromFile(dir, A.file); loaded = true; }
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

  // ---- auto eave: the widest layer in the upper 60% of the building ----
  const cnt = {};
  cells.forEach(c => { cnt[c.y] = (cnt[c.y] || 0) + 1; });
  let lo = 1e9, hi = -1e9;
  Object.keys(cnt).forEach(y => { if (+y >= 2) { lo = Math.min(lo, +y); hi = Math.max(hi, +y); } });
  let eave = lo, best = -1;
  Object.keys(cnt).forEach(y => {
    const yy = +y;
    if (yy < 2 || yy < lo + (hi - lo) * 0.4) return;
    if (cnt[yy] > best) { best = cnt[yy]; eave = yy; }
  });
  const wallTop = (A.wallTop !== undefined) ? A.wallTop : eave - 1;
  console.log('file=' + A.file + ' top=' + hi + ' autoEave=' + eave + ' wallTop=' + wallTop);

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

  function components(list) {
    const key = c => c.x + ',' + c.y + ',' + c.z;
    const have = {}; list.forEach(c => have[key(c)] = c);
    const seen = {}; let n = 0; const sizes = [];
    for (const c of list) {
      if (seen[key(c)]) continue;
      n++; let s = 0; const st = [c]; seen[key(c)] = 1;
      while (st.length) {
        const q = st.pop(); s++;
        const nb = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
        for (const d of nb) {
          const k2 = (q.x+d[0]) + ',' + (q.y+d[1]) + ',' + (q.z+d[2]);
          if (have[k2] && !seen[k2]) { seen[k2] = 1; st.push(have[k2]); }
        }
      }
      sizes.push(s);
    }
    sizes.sort((a, b) => b - a);
    return { n: n, sizes: sizes };
  }

  const ORDER = ['terrain', 'base', 'timber', 'glass', 'furniture', 'roof', 'chimney'];
  const SLOTS = [[X0, Z0], [X0 + 40, Z0], [X0 + 80, Z0], [X0 + 120, Z0],
                 [X0, Z0 + 50], [X0 + 40, Z0 + 50], [X0 + 80, Z0 + 50]];
  const q = [];
  for (let i = 0; i < ORDER.length; i++) {
    const key = ORDER[i], tx = SLOTS[i][0], tz = SLOTS[i][1];
    const list = bucket[key] || [];
    if (!list.length) { console.log(key + ' EMPTY'); continue; }
    const cc = components(list);
    const ymin = Math.min.apply(null, list.map(c => c.y));
    const xmin = Math.min.apply(null, list.map(c => c.x));
    const zmin = Math.min.apply(null, list.map(c => c.z));
    console.log(key + ' blocks=' + list.length + ' cc=' + cc.n + ' main=' + cc.sizes[0] + ' @' + tx + ',' + tz);
    for (const c of list) q.push('setblock ' + (tx + c.x - xmin) + ' ' + (GY + c.y - ymin) + ' ' + (tz + c.z - zmin) + ' ' + c.s + ' replace');
  }
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  console.log('emitted=' + q.length);
}