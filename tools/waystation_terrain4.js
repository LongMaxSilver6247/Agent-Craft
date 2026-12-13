// Terrain v4: coherent rock patches, a sharper summit, and pines for scale.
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

const conn0 = Player.getPlayer().getRaw().connection;
conn0.sendCommand('fill 2130 5 82 2196 -42 113 minecraft:air replace');
Client.waitTick(3);

const H = {};
for (let x = 2130; x <= 2196; x++) {
  for (let z = 82; z <= 113; z++) {
    let h = gauss(x, z, 2158, 95, 8, 5, 18)
          + gauss(x, z, 2171, 100, 6, 4, 9)
          + gauss(x, z, 2147, 99, 7, 5, 7);
    h += (vnoise(x, z, 10) - 0.5) * 2.2;
    H[x + ',' + z] = Math.max(0, Math.min(19, Math.round(h)));
  }
}
const hAt = (x, z) => H[x + ',' + z] || 0;

for (let x = 2130; x <= 2196; x++) {
  for (let z = 82; z <= 113; z++) {
    const h = hAt(x, z);
    if (h <= 0) continue;
    const rock = h >= 11 || vnoise(x, z, 12) > 0.64;
    const rockId = pick(hsh(Math.floor(x / 7), Math.floor(z / 7)),
                        ['minecraft:andesite', 'minecraft:andesite', 'minecraft:tuff', 'minecraft:cobblestone', 'minecraft:stone']);
    for (let y = GY + 1; y <= GY + h; y++) {
      let id;
      if (y === GY + h) id = rock ? rockId : 'minecraft:grass_block';
      else if (GY + h - y < 2) id = rock ? rockId : 'minecraft:dirt';
      else id = pick(hsh(x + y, z), ['minecraft:andesite', 'minecraft:stone', 'minecraft:tuff']);
      put(x, y, z, id);
    }
  }
}

// --- pines on the slopes ---
const trees = [[2140, 104], [2178, 106], [2166, 89], [2149, 90], [2186, 100], [2136, 98]];
for (const [tx, tz] of trees) {
  const base = GY + hAt(tx, tz);
  if (base <= GY + 1) continue;
  const tall = 5 + (hsh(tx, tz) % 3);
  for (let i = 1; i <= tall; i++) put(tx, base + i, tz, 'minecraft:spruce_log[axis=y]');
  const top = base + tall;
  const layers = [[2, 3], [2, 2], [1, 1], [1, 1], [0, 0]];
  let y = top - 4;
  for (const [r, drop] of layers) {
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      if (Math.abs(dx) + Math.abs(dz) > r + 1) continue;
      if (dx === 0 && dz === 0 && y < top) continue;
      put(tx + dx, y, tz + dz, 'minecraft:spruce_leaves[persistent=true]');
    }
    y++;
  }
}

// --- retaining wall + soil behind ---
for (let x = 2141; x <= 2159; x++) {
  for (let y = GY + 1; y <= GY + 5; y++)
    put(x, y, 110, pick(hsh(x, y), ['minecraft:mossy_cobblestone', 'minecraft:cobblestone', 'minecraft:andesite']));
  put(x, GY + 6, 110, 'minecraft:cobblestone_slab[type=top]');
  for (let y = GY + 1; y <= GY + 4; y++) put(x, y, 109, 'minecraft:dirt');
  put(x, GY + 5, 109, 'minecraft:grass_block');
}

// --- path flush with the ground ---
for (let z = 124; z <= 145; z++) {
  for (let x = 2148; x <= 2152; x++) {
    const edge = (x === 2148 || x === 2152);
    put(x, GY, z, edge ? 'minecraft:andesite' : pick(hsh(x, z), ['minecraft:gravel', 'minecraft:gravel', 'minecraft:cobblestone']));
  }
}

flush();
console.log('terrain v4=' + n);
