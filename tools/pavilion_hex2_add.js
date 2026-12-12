// Pavilion 2 addendum: entrance gap + steps, railing, benches (uses the three unused types).
const W = World, conn = Player.getPlayer().getRaw().connection;
const SBST = 'minecraft:stone_brick_stairs', SF = 'minecraft:spruce_fence', SPSL = 'minecraft:spruce_slab';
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

// ---- entrance on the south face: open the kerb, add three steps ----
for (let z = 207; z <= 212; z++) {
  put(CX - 1, GY + 1, z, 'minecraft:air');
  put(CX, GY + 1, z, 'minecraft:air');
  put(CX + 1, GY + 1, z, 'minecraft:air');
}
for (let x = CX - 2; x <= CX + 2; x++) {
  put(x, GY, 210, SBST + '[facing=north,half=bottom]');
  put(x, GY - 1, 211, SBST + '[facing=north,half=bottom]');
  put(x, GY - 2, 212, SBST + '[facing=north,half=bottom]');
}

// ---- railing on the three rear faces, between the columns ----
for (let k = 1; k <= 3; k++) {
  const a1 = (30 + 60 * k) * Math.PI / 180, a2 = (30 + 60 * (k + 1)) * Math.PI / 180;
  for (let t = 0.12; t <= 0.88; t += 0.12) {
    const px = Math.round(CX + 7.2 * ((1 - t) * Math.cos(a1) + t * Math.cos(a2)));
    const pz = Math.round(CZ + 7.2 * ((1 - t) * Math.sin(a1) + t * Math.sin(a2)));
    put(px, GY + 1, pz, SF);
    put(px, GY + 2, pz, SF);
  }
}

// ---- benches inside, facing the centre ----
for (let k = 0; k < 6; k += 2) {
  const a = (30 + 60 * k) * Math.PI / 180;
  for (let r = 3.2; r <= 5.2; r += 1) {
    put(Math.round(CX + r * Math.cos(a)), GY + 1, Math.round(CZ + r * Math.sin(a)), SPSL);
  }
}

flush();
console.log('addendum sets=' + n);