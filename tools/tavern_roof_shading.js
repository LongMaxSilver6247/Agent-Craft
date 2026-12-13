// Shading gradient on the tavern's monotone south roof slope.
// Blueprint shows the north slope varies (bricks / prismarine / stairs),
// while the south slope is flat dark_prismarine from d7 to the eave.
// Ladder: dark_prismarine 82 -> prismarine 144 -> prismarine_bricks 155.
// Lighter toward the eave, dithered in pairs. Only dark_prismarine is replaced.
const RIDGE = 335;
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
const DP = 'minecraft:dark_prismarine', PR = 'minecraft:prismarine', PB = 'minecraft:prismarine_bricks';

// probability of a light block by distance from the ridge (d7 -> d12)
const PROB = { 7: 0.12, 8: 0.22, 9: 0.38, 10: 0.52, 11: 0.66, 12: 0.78 };

for (let x = 2381; x <= 2446; x++) {
  for (let d = 7; d <= 12; d++) {
    const z = RIDGE + d;
    let surf = null;
    for (let y = -4; y >= -30; y--) {
      const b = World.getBlock(x, y, z);
      if (!b) continue;
      const id = b.getId();
      if (/prismarine|copper/.test(id)) { surf = [y, id]; break; }
    }
    if (!surf || surf[1] !== DP) continue;
    const r = (hsh(Math.floor(x / 2), z) % 1000) / 1000;
    const p = PROB[d];
    if (r < p * 0.3) put(x, surf[0], z, PR);
    else if (r < p) put(x, surf[0], z, PB);
  }
}
flush();
console.log('south roof gradient=' + n);
