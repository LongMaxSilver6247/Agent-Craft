// Fix: plants were placed at ground level (in the soil). Soil at GY, plants one block up.
const W = World, conn = Player.getPlayer().getRaw().connection;
const GB = 'minecraft:grass_block', AZ = 'minecraft:azalea', FAZ = 'minecraft:flowering_azalea', SG = 'minecraft:short_grass';
const CX = 1910, CZ = 200, GY = -43;

let q = [], n = 0;
const want = {};
function put(x, y, z, id) {
  const k = x + ',' + y + ',' + z;
  let cur;
  if (k in want) cur = want[k];
  else { const b = W.getBlock(x, y, z); cur = b ? b.getId() : 'none'; }
  if (cur === id) return;
  want[k] = id;
  q.push('setblock ' + x + ' ' + y + ' ' + z + ' ' + id + ' replace'); n++;
}
function flush() {
  for (let i = 0; i < q.length; i += 160) {
    const e = Math.min(i + 160, q.length);
    for (let j = i; j < e; j++) conn.sendCommand(q[j]);
    Client.waitTick(1);
  }
  q = [];
}
function h(a, b, s) { const v = Math.sin(a * 12.9898 + b * 78.233 + s * 37.719) * 43758.5453; return v - Math.floor(v); }
function hexd(dx, dz) {
  const th = Math.atan2(dz, dx) * 180 / Math.PI;
  const d = ((th + 30) % 60 + 60) % 60 - 30;
  return Math.sqrt(dx * dx + dz * dz) * Math.cos(d * Math.PI / 180);
}

for (let dx = -13; dx <= 13; dx++) for (let dz = -13; dz <= 13; dz++) {
  const v = hexd(dx, dz);
  if (v < 11.2 || v > 12.6) continue;
  const p = h(Math.floor(dx / 2), Math.floor(dz / 2), 21);
  put(CX + dx, GY, CZ + dz, GB);                       // soil at ground level
  if (p > 0.72) put(CX + dx, GY + 1, CZ + dz, p > 0.86 ? FAZ : AZ);
  else if (p > 0.55) put(CX + dx, GY + 1, CZ + dz, SG);
  else put(CX + dx, GY + 1, CZ + dz, 'minecraft:air');  // clear plants left inside the soil
}
flush();
console.log('planting fixed=' + n);