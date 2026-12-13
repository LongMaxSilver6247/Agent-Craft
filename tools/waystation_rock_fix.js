// Darken the exposed rock: surface andesite -> tuff (with a few mossy cells).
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
function id(x, y, z) { const b = World.getBlock(x, y, z); return b ? b.getId() : 'none'; }
function hsh(x, z) {
  let h = (x * 374761393 + z * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return Math.abs(h);
}
for (let x = 2132; x <= 2194; x++) {
  for (let z = 84; z <= 112; z++) {
    let t = null;
    for (let y = 10; y >= -60; y--) {
      const b = World.getBlock(x, y, z);
      if (!b) continue;
      const v = b.getId();
      if (v !== 'minecraft:air' && v !== 'minecraft:cave_air' && v !== 'minecraft:void_air' && v !== 'unloaded') { t = y; break; }
    }
    if (t === null || t <= -43) continue;
    if (id(x, t, z) === 'minecraft:andesite') {
      put(x, t, z, hsh(Math.floor(x / 5), Math.floor(z / 5)) % 6 === 0 ? 'minecraft:mossy_cobblestone' : 'minecraft:tuff');
    }
  }
}
flush();
console.log('rock darken=' + n);
