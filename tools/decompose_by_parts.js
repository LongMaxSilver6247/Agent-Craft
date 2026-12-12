// Exploded decomposition of 中世纪钟楼: read the schematic, split by height,
// place each part on its own patch of ground, side by side.
const W = World, conn = Player.getPlayer().getRaw().connection;
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const dir = Paths.get('D:\\Modrinth App\\profiles\\Olivia\\schematics');

// part = [label, yMin, yMax, targetX, targetZ]
const PARTS = [
  ['terrain  y0-1',   0,  1, 1300, 220],
  ['shaft    y2-10',  2, 10, 1322, 220],
  ['windows  y11-17', 11, 17, 1344, 220],
  ['shaft    y18-24', 18, 24, 1300, 248],
  ['belfry   y25-28', 25, 28, 1322, 248],
  ['spire    y29-34', 29, 34, 1344, 248]
];
const GY = -43;

let loaded = false;
mcp.mainThread(function () {
  try { globalThis.__sch = LS.createFromFile(dir, '中世纪钟楼.litematic'); loaded = true; }
  catch (e) { console.log('LOAD ERR ' + e); }
});
Client.waitTick(30);
if (!loaded) { console.log('abort'); } else {
  const sch = globalThis.__sch;
  const it = sch.getAreaPositions().keySet().iterator();
  const rname = String(it.next());
  const cont = sch.getSubRegionContainer(rname);
  const sz = cont.getSize();

  const cells = [];
  for (let x = 0; x < sz.getX(); x++) for (let y = 0; y < sz.getY(); y++) for (let z = 0; z < sz.getZ(); z++) {
    const st = cont.get(x, y, z);
    if (!st || st.isAir()) continue;
    cells.push([x, y, z, BSP.serialize(st)]);
  }
  console.log('total=' + cells.length);

  const q = [];
  for (const [label, y0, y1, tx, tz] of PARTS) {
    const part = cells.filter(c => c[1] >= y0 && c[1] <= y1);
    console.log(label + ' blocks=' + part.length);
    for (const [x, y, z, s] of part) {
      q.push('setblock ' + (tx + x) + ' ' + (GY + (y - y0)) + ' ' + (tz + z) + ' ' + s + ' replace');
    }
  }
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  console.log('emitted=' + q.length);
}