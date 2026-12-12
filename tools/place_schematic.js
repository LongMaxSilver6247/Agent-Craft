// Read a .litematic through Litematica's parser and place it with setblock.
// args: { file, x, y, z, dir? }
const LS = Java.type('fi.dy.masa.litematica.schematic.LitematicaSchematic');
const Paths = Java.type('java.nio.file.Paths');
const BSP = Java.type('net.minecraft.commands.arguments.blocks.BlockStateParser');
const conn = Player.getPlayer().getRaw().connection;

const a = mcp.args || {};
const fileName = a.file;
const ox = a.x | 0, oy = a.y | 0, oz = a.z | 0;
const dir = Paths.get(a.dir || 'D:\\Modrinth App\\profiles\\Olivia\\schematics');

// load on the client thread (the parser touches block models)
let loaded = false;
mcp.mainThread(function () {
  try {
    globalThis.__sch = LS.createFromFile(dir, fileName);
    loaded = true;
  } catch (e) { console.log('LOAD ERR ' + e); }
});
Client.waitTick(30);
if (!loaded) { console.log('abort'); } else {
  const sch = globalThis.__sch;
  const aps = sch.getAreaPositions();
  const names = [];
  const it = aps.keySet().iterator();
  while (it.hasNext()) names.push(String(it.next()));

  const q = [];
  let total = 0, air = 0;
  for (let r = 0; r < names.length; r++) {
    const rp = aps.get(names[r]);
    const cont = sch.getSubRegionContainer(names[r]);
    const sz = cont.getSize();
    for (let x = 0; x < sz.getX(); x++)
      for (let y = 0; y < sz.getY(); y++)
        for (let z = 0; z < sz.getZ(); z++) {
          const st = cont.get(x, y, z);
          if (st === null) continue;
          if (st.isAir()) { air++; continue; }
          q.push('setblock ' + (ox + rp.getX() + x) + ' ' + (oy + rp.getY() + y) + ' ' + (oz + rp.getZ() + z) +
                 ' ' + BSP.serialize(st) + ' replace');
          total++;
        }
  }
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  console.log('regions=' + names.length + ' blocks=' + total + ' air=' + air + ' origin=' + ox + ',' + oy + ',' + oz);
}