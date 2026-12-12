// Solidify both pavilion roofs: every course becomes a full-block ring.
// Slabs/stairs survive only as the eave edge, where a slope is wanted.
const W = World, conn = Player.getPlayer().getRaw().connection;
const DT = 'minecraft:deepslate_tiles';
const DST = 'minecraft:deepslate_tile_stairs', CDS = 'minecraft:cobbled_deepslate_slab';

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
function hexd(cx, cz, dx, dz) {
  const th = Math.atan2(dz, dx) * 180 / Math.PI;
  const d = ((th + 30) % 60 + 60) % 60 - 30;
  return Math.sqrt(dx * dx + dz * dz) * Math.cos(d * Math.PI / 180);
}
function ringAt(cx, cz, y, R, T, id) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(cx, cz, dx, dz);
    if (v > R || v <= R - T) continue;
    put(cx + dx, y, cz + dz, id);
  }
}
function stairsAt(cx, cz, y, R, id) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(cx, cz, dx, dz);
    if (v > R || v <= R - 1) continue;
    const face = Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 'east' : 'west') : (dz > 0 ? 'south' : 'north');
    put(cx + dx, y, cz + dz, id + '[facing=' + face + ',half=bottom]');
  }
}

// ---- pavilion 1 (1850,200) ----
const A = 1850, B = 200, GA = -43;
stairsAt(A, B, GA + 8, 10, DST);
ringAt(A, B, GA + 8, 10, 2.4, DT);
for (let k = 1; k <= 6; k++) ringAt(A, B, GA + 8 + k, 10 - k, 2.4, DT);

// ---- pavilion 2 (1910,200) ----
const C = 1910, D = 200, GB = -43;
stairsAt(C, D, GB + 11, 11, DST);
ringAt(C, D, GB + 11, 11, 2.4, DT);
for (let k = 1; k <= 4; k++) ringAt(C, D, GB + 11 + k, 11 - k * 1.25, 2.4, DT);
ringAt(C, D, GB + 16, 6, 2.0, DT);              // deck under the gallery
ringAt(C, D, GB + 16, 6, 2.0, DT);
stairsAt(C, D, GB + 19, 7.4, DST);
ringAt(C, D, GB + 19, 7.4, 2.4, DT);
for (let k = 1; k <= 4; k++) ringAt(C, D, GB + 19 + k, 7.4 - k * 1.4, 2.4, DT);

flush();
console.log('solid roofs sets=' + n);