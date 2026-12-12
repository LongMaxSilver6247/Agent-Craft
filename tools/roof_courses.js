// Rebuild both pavilion roofs the way the reference does it:
// outer band = bottom slab (0.5 step), inner band = double slab (full block, closes the gap).
const W = World, conn = Player.getPlayer().getRaw().connection;
const DS = 'minecraft:deepslate_tile_slab';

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
function hexd(dx, dz) {
  const th = Math.atan2(dz, dx) * 180 / Math.PI;
  const d = ((th + 30) % 60 + 60) % 60 - 30;
  return Math.sqrt(dx * dx + dz * dz) * Math.cos(d * Math.PI / 180);
}
// course: outer 1 = bottom slab, next 1 = double slab
function course(cx, cz, y, R) {
  const lim = Math.ceil(R * 1.3);
  for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
    const v = hexd(dx, dz);
    if (v > R || v <= R - 2) continue;
    put(cx + dx, y, cz + dz, DS + (v > R - 1 ? '[type=bottom]' : '[type=double]'));
  }
}

// pavilion 1: courses at -35..-29, apothem 10 down
const A = 1850, B = 200, GA = -43;
for (let k = 0; k <= 6; k++) course(A, B, GA + 8 + k, 10 - k);

// pavilion 2: lower roof -32..-28, gallery deck, upper roof -24..-20
const C = 1910, D = 200, GB = -43;
for (let k = 0; k <= 4; k++) course(C, D, GB + 11 + k, 11 - k * 1.25);
for (let k = 0; k <= 4; k++) course(C, D, GB + 19 + k, 7.4 - k * 1.4);

flush();
console.log('courses sets=' + n);