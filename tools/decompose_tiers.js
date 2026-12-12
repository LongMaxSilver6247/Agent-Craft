// Multi-tier decomposition: detect every eave (local max of layer area),
// use them as tier boundaries, place one part per tier.
// args: { file, x, z }
const W = World, conn = Player.getPlayer().getRaw().connection;
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get('D:\\Modrinth App\\profiles\\Olivia\\schematics');
const GY = -43;
const A = mcp.args || {};
const X0 = A.x || 1610, Z0 = A.z || 300;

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

  // ---- areas per layer, then every local maximum is an eave ----
  const area = {};
  cells.forEach(c => { area[c.y] = (area[c.y] || 0) + 1; });
  const ys = Object.keys(area).map(Number).sort((a, b) => a - b);
  const eaves = [];
  for (let i = 1; i < ys.length - 1; i++) {
    const y = ys[i], yp = ys[i - 1], yn = ys[i + 1];
    if (y < 2) continue;
    if (yn - y > 1 || y - yp > 1) continue;
    if (area[y] >= 20 && area[y] > area[yp] + 2 && area[y] > area[yn] + 2) eaves.push(y);
  }

  // ---- tiers between eaves ----
  const lo = ys[0] + 1, hi = ys[ys.length - 1];
  const bounds = [lo].concat(eaves).concat([hi]);
  const tiers = [];
  for (let i = 1; i < bounds.length; i++) tiers.push([bounds[i - 1] + 1, bounds[i]]);
  if (tiers.length && tiers[tiers.length - 1][0] > hi) tiers.pop();
  console.log('file=' + A.file + ' eaves=[' + eaves.join(',') + ']');
  console.log('tiers=' + tiers.map(t => t[0] + '-' + t[1]).join(' | '));

  const bucket = {};
  cells.forEach(c => {
    let p;
    if (c.r === 'glass') p = 'glass';
    else if (c.r === 'props') p = 'furniture';
    else if (c.r === 'terrain') p = 'terrain';
    else {
      p = 'terrain';
      for (let i = 0; i < tiers.length; i++) if (c.y >= tiers[i][0] && c.y <= tiers[i][1]) { p = 'tier' + (i + 1); break; }
    }
    c.p = p;
    (bucket[p] = bucket[p] || []).push(c);
  });

  function comps(list) {
    const key = c => c.x + ',' + c.y + ',' + c.z;
    const have = {}; list.forEach(c => have[key(c)] = c);
    const seen = {}; let n = 0; let big = 0;
    for (const c of list) {
      if (seen[key(c)]) continue;
      n++; let s = 0; const st = [c]; seen[key(c)] = 1;
      while (st.length) {
        const q = st.pop(); s++;
        for (const d of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) {
          const k2 = (q.x+d[0]) + ',' + (q.y+d[1]) + ',' + (q.z+d[2]);
          if (have[k2] && !seen[k2]) { seen[k2] = 1; st.push(have[k2]); }
        }
      }
      if (s > big) big = s;
    }
    return n + '/' + big;
  }

  const names = ['terrain'].concat(tiers.map((t, i) => 'tier' + (i + 1))).concat(['glass', 'furniture']);
  const q = [];
  for (let i = 0; i < names.length; i++) {
    const key = names[i], list = bucket[key] || [];
    if (!list.length) { console.log(key + ' EMPTY'); continue; }
    const tx = X0 + (i % 4) * 22, tz = Z0 + Math.floor(i / 4) * 22;
    const ymin = Math.min.apply(null, list.map(c => c.y));
    const xmin = Math.min.apply(null, list.map(c => c.x));
    const zmin = Math.min.apply(null, list.map(c => c.z));
    console.log(key + ' blocks=' + list.length + ' cc=' + comps(list) + ' @' + tx + ',' + tz);
    for (const c of list) q.push('setblock ' + (tx + c.x - xmin) + ' ' + (GY + c.y - ymin) + ' ' + (tz + c.z - zmin) + ' ' + c.s + ' replace');
  }
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  console.log('emitted=' + q.length);
}