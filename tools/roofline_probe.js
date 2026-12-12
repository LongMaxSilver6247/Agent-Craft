// Diagnose where a building's roof actually starts: count + bounding box per layer.
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get(a_dir());
function a_dir() { return 'D:\\Modrinth App\\profiles\\Olivia\\schematics'; }

const file = (mcp.args && mcp.args.file) || '曲奇店.litematic';
let loaded = false;
mcp.mainThread(function () {
  try { globalThis.__sch = LS.createFromFile(dir, file); loaded = true; }
  catch (e) { console.log('LOAD ERR ' + e); }
});
Client.waitTick(40);
if (!loaded) { console.log('abort'); } else {
  const sch = globalThis.__sch;
  const it = sch.getAreaPositions().keySet().iterator();
  const cont = sch.getSubRegionContainer(String(it.next()));
  const sz = cont.getSize();
  const lay = {};
  for (let x = 0; x < sz.getX(); x++) for (let y = 0; y < sz.getY(); y++) for (let z = 0; z < sz.getZ(); z++) {
    const st = cont.get(x, y, z);
    if (!st || st.isAir()) continue;
    const nm = BSP.serialize(st).replace('minecraft:', '').replace(/\[.*/, '');
    (lay[y] = lay[y] || []).push([x, z, nm]);
  }
  const ys = Object.keys(lay).map(Number).sort((a, b) => b - a);
  console.log('y   n    bbox      top-materials');
  for (const y of ys) {
    const L = lay[y];
    const xs = L.map(p => p[0]), zs = L.map(p => p[1]);
    const w = Math.max.apply(null, xs) - Math.min.apply(null, xs) + 1;
    const d = Math.max.apply(null, zs) - Math.min.apply(null, zs) + 1;
    const c = {};
    L.forEach(p => c[p[2]] = (c[p[2]] || 0) + 1);
    const top = Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 3).map(k => k + ':' + c[k]).join(' ');
    console.log(y + '  ' + L.length + '  ' + w + 'x' + d + '  ' + top);
  }
}