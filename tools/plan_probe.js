// Print plans at requested layers so cross-shaped roofs are visible.
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get('D:\\Modrinth App\\profiles\\Olivia\\schematics');
const file = (mcp.args && mcp.args.file) || '曲奇店.litematic';
const want = (mcp.args && mcp.args.ys) || [-1];

function sym(n) {
  n = n.replace('minecraft:', '');
  if (/snow/.test(n)) return '*';
  if (/stairs/.test(n)) return 's';
  if (/slab/.test(n)) return 'l';
  if (/planks|wood|log/.test(n)) return 'p';
  if (/glass|pane/.test(n)) return 'G';
  if (/brick|stone|granite|terracotta|mud|sand/.test(n)) return 'S';
  return 'o';
}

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
  for (const y of want) {
    if (y < 0 || y >= sz.getY()) continue;
    let out = 'plan y=' + y + '\n';
    for (let z = 0; z < sz.getZ(); z++) {
      let row = '';
      for (let x = 0; x < sz.getX(); x++) {
        const st = cont.get(x, y, z);
        row += (!st || st.isAir()) ? '.' : sym(BSP.serialize(st));
      }
      out += row + '\n';
    }
    console.log(out);
  }
}