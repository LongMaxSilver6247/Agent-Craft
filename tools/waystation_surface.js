// Terrain polish: smooth the rock/grass mask so the hillside stops speckling.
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
const gauss = (x, z, px, pz, sx, sz, a) =>
  a * Math.exp(-(((x - px) * (x - px)) / (2 * sx * sx) + ((z - pz) * (z - pz)) / (2 * sz * sz)));

const H = {}, R = {};
for (let x = 2130; x <= 2196; x++) for (let z = 82; z <= 113; z++) {
  let h = gauss(x, z, 2158, 95, 8, 5, 18) + gauss(x, z, 2171, 100, 6, 4, 9) + gauss(x, z, 2147, 99, 7, 5, 7);
  h += (vnoise(x, z, 10) - 0.5) * 2.2;
  H[x + ',' + z] = Math.max(0, Math.min(19, Math.round(h)));
  R[x + ',' + z] = (H[x + ',' + z] >= 11 || vnoise(x, z, 12) > 0.64) ? 1 : 0;
}
// two majority passes
for (let pass = 0; pass < 2; pass++) {
  const R2 = {};
  for (let x = 2130; x <= 2196; x++) for (let z = 82; z <= 113; z++) {
    let sum = 0, cnt = 0;
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const v = R[(x + dx) + ',' + (z + dz)];
      if (v !== undefined) { sum += v; cnt++; }
    }
    R2[x + ',' + z] = (sum * 2 >= cnt) ? 1 : 0;
  }
  for (const k in R2) R[k] = R2[k];
}

for (let x = 2130; x <= 2196; x++) for (let z = 82; z <= 113; z++) {
  const h = H[x + ',' + z];
  if (h <= 0) continue;
  const y = GY + h;
  if (R[x + ',' + z]) {
    const cell = hsh(Math.floor(x / 5), Math.floor(z / 5));
    let id = pick(cell, ['minecraft:andesite', 'minecraft:andesite', 'minecraft:cobblestone', 'minecraft:tuff', 'minecraft:stone']);
    if (cell % 9 === 0) id = 'minecraft:moss_block';
    put(x, y, z, id);
  } else {
    put(x, y, z, 'minecraft:grass_block');
  }
}

flush();
console.log('surface polish=' + n);
