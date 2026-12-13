// Surface v3: grass slopes, coherent rock only at the summit and two outcrops.
const GY = -43;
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
const rand01 = (x, z) => (hsh(x, z) % 1000) / 1000;
function vnoise(x, z, scale) {
  const fx = x / scale, fz = z / scale;
  const x0 = Math.floor(fx), z0 = Math.floor(fz);
  const tx = fx - x0, tz = fz - z0;
  const a = rand01(x0, z0) * (1 - tx) + rand01(x0 + 1, z0) * tx;
  const b = rand01(x0, z0 + 1) * (1 - tx) + rand01(x0 + 1, z0 + 1) * tx;
  return a * (1 - tz) + b * tz;
}

// read the current surface height from the world, then repaint only the top
for (let x = 2132; x <= 2194; x++) {
  for (let z = 84; z <= 112; z++) {
    let top = null;
    for (let y = 10; y >= GY; y--) {
      const b = World.getBlock(x, y, z);
      if (!b) continue;
      const id = b.getId();
      if (id !== 'minecraft:air' && id !== 'minecraft:cave_air' && id !== 'minecraft:void_air' && id !== 'unloaded') { top = y; break; }
    }
    if (top === null || top <= GY) continue;
    const h = top - GY;
    const rock = h >= 15 || (vnoise(x, z, 20) > 0.86 && h >= 9);
    const id = rock
      ? (hsh(Math.floor(x / 4), Math.floor(z / 4)) % 5 === 0 ? 'minecraft:mossy_cobblestone' : 'minecraft:andesite')
      : 'minecraft:grass_block';
    put(x, top, z, id);
  }
}

flush();
console.log('surface v3=' + n);
