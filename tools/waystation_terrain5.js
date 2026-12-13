// Terrain v5: low-amplitude noise + smoothed height field, less exposed rock.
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

const X0 = 2130, X1 = 2196, Z0 = 82, Z1 = 113;
const conn0 = Player.getPlayer().getRaw().connection;
conn0.sendCommand('fill ' + X0 + ' 5 ' + Z0 + ' ' + X1 + ' -42 ' + Z1 + ' minecraft:air replace');
Client.waitTick(3);

let H = {};
for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
  let h = gauss(x, z, 2158, 95, 8, 5, 18)
        + gauss(x, z, 2171, 100, 6, 4, 9)
        + gauss(x, z, 2147, 99, 7, 5, 7);
  h += (vnoise(x, z, 14) - 0.5) * 0.8;
  H[x + ',' + z] = Math.max(0, Math.min(19, Math.round(h)));
}
// blur the height field twice to kill single-block spikes
for (let pass = 0; pass < 2; pass++) {
  const H2 = {};
  for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
    let sum = 0, cnt = 0;
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const v = H[(x + dx) + ',' + (z + dz)];
      if (v !== undefined) { sum += v; cnt++; }
    }
    H2[x + ',' + z] = Math.round(sum / cnt);
  }
  H = H2;
}
const hAt = (x, z) => H[x + ',' + z] || 0;

// rock mask: only the summit and a few large patches
let R = {};
for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
  const h = hAt(x, z);
  R[x + ',' + z] = (h >= 13 || (h >= 4 && vnoise(x, z, 15) > 0.70)) ? 1 : 0;
}
for (let pass = 0; pass < 2; pass++) {
  const R2 = {};
  for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
    let sum = 0, cnt = 0;
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const v = R[(x + dx) + ',' + (z + dz)];
      if (v !== undefined) { sum += v; cnt++; }
    }
    R2[x + ',' + z] = (sum * 2 >= cnt) ? 1 : 0;
  }
  R = R2;
}

for (let x = X0; x <= X1; x++) for (let z = Z0; z <= Z1; z++) {
  const h = hAt(x, z);
  if (h <= 0) continue;
  const rock = R[x + ',' + z] === 1;
  const rockId = pick(hsh(Math.floor(x / 6), Math.floor(z / 6)),
                      ['minecraft:andesite', 'minecraft:andesite', 'minecraft:cobblestone', 'minecraft:tuff', 'minecraft:stone']);
  for (let y = GY + 1; y <= GY + h; y++) {
    let id;
    if (y === GY + h) id = rock ? rockId : 'minecraft:grass_block';
    else if (GY + h - y < 2) id = rock ? rockId : 'minecraft:dirt';
    else id = pick(hsh(x + y, z), ['minecraft:andesite', 'minecraft:stone', 'minecraft:tuff']);
    put(x, y, z, id);
  }
}

// pines
for (const [tx, tz] of [[2140, 104], [2178, 106], [2166, 89], [2149, 90], [2186, 100], [2136, 98]]) {
  const base = GY + hAt(tx, tz);
  if (base <= GY + 1) continue;
  const tall = 5 + (hsh(tx, tz) % 3);
  for (let i = 1; i <= tall; i++) put(tx, base + i, tz, 'minecraft:spruce_log[axis=y]');
  const top = base + tall;
  let y = top - 4;
  for (const [r, drop] of [[2, 0], [2, 0], [1, 0], [1, 0], [0, 0]]) {
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      if (Math.abs(dx) + Math.abs(dz) > r + 1) continue;
      if (dx === 0 && dz === 0 && y < top) continue;
      put(tx + dx, y, tz + dz, 'minecraft:spruce_leaves[persistent=true]');
    }
    y++;
  }
}

// retaining wall + soil behind
for (let x = 2141; x <= 2159; x++) {
  for (let y = GY + 1; y <= GY + 5; y++)
    put(x, y, 110, pick(hsh(x, y), ['minecraft:mossy_cobblestone', 'minecraft:cobblestone', 'minecraft:andesite']));
  put(x, GY + 6, 110, 'minecraft:cobblestone_slab[type=top]');
  for (let y = GY + 1; y <= GY + 4; y++) put(x, y, 109, 'minecraft:dirt');
  put(x, GY + 5, 109, 'minecraft:grass_block');
}

flush();
console.log('terrain v5=' + n);
