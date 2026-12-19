// Axiom API build: classical quartz rotunda with oxidized copper dome.
// Uses Axiom's BlockBuffer + RegionHelper (history-recordable Axiom edits), not /setblock.
const phase = (mcp.args && mcp.args.phase) || 'all';
const Blocks = Java.type('net.minecraft.world.level.block.Blocks');
const BuiltInRegistries = Java.type('net.minecraft.core.registries.BuiltInRegistries');
const Identifier = Java.type('net.minecraft.resources.Identifier');
const BlockBuffer = Java.type('com.moulberry.axiom.world_modification.BlockBuffer');
const RegionHelper = Java.type('com.moulberry.axiom.utils.RegionHelper');
const BlockPos = Java.type('net.minecraft.core.BlockPos');
const Dispatcher = Java.type('com.moulberry.axiom.world_modification.Dispatcher');
const HE = Java.type('com.moulberry.axiom.world_modification.HistoryEntry');

const CX = 2356, CZ = 430;
const stateCache = {};
function st(name, props) {
  const key = name + '|' + (props ? JSON.stringify(props) : '');
  if (stateCache[key]) return stateCache[key];
  const b = BuiltInRegistries.BLOCK.getValue(Identifier.fromNamespaceAndPath('minecraft', name.toLowerCase()));
  if (!b || !b.defaultBlockState) throw new Error('missing block ' + name);
  let s = b.defaultBlockState();
  if (props) {
    const def = b.getStateDefinition();
    for (const k in props) {
      const p = def.getProperty(k);
      if (!p) throw new Error('missing prop ' + k + ' on ' + name);
      const ov = p.getValue(String(props[k]));
      if (!ov.isPresent()) throw new Error('bad value ' + props[k] + ' for ' + k + ' on ' + name);
      s = s.setValue(p, ov.get());
    }
  }
  stateCache[key] = s;
  return s;
}
function hsh(x, z) {
  let h = (x * 374761393 + z * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return Math.abs(h);
}
const buf = new BlockBuffer();
let n = 0;
function put(x, y, z, name, props) { buf.set(x, y, z, st(name, props)); n++; }

const COL_OFFS = [[7, 0], [5, 5], [0, 7], [-5, 5], [-7, 0], [-5, -5], [0, -7], [5, -5]];

// ---------- phase: site (podium, floor, path, flowers, lamp posts) ----------
function buildSite() {
  // podium step 1 (y=-42, r<=10) and step 2 / floor (y=-41, r<=8)
  for (let dx = -10; dx <= 10; dx++) for (let dz = -10; dz <= 10; dz++) {
    const r2 = dx * dx + dz * dz;
    if (r2 <= 100) {
      const x = CX + dx, z = CZ + dz;
      put(x, -42, z, (r2 > 81) ? 'QUARTZ_BRICKS' : 'SMOOTH_QUARTZ');
      if (r2 <= 64) {
        let id = 'SMOOTH_QUARTZ';
        if (dx === 0 && dz === 0) id = 'GOLD_BLOCK';
        else if (r2 <= 4) id = 'QUARTZ_BRICKS';
        else if (r2 >= 25 && r2 <= 36) id = 'QUARTZ_BRICKS';
        else if (r2 >= 50) id = 'QUARTZ_BRICKS';
        put(x, -41, z, id);
      }
    }
  }
  // ring path r 11.5..13.6 at ground layer y=-43 + 4 cardinal spokes
  for (let dx = -22; dx <= 22; dx++) for (let dz = -22; dz <= 22; dz++) {
    const r2 = dx * dx + dz * dz;
    const r = Math.sqrt(r2);
    const x = CX + dx, z = CZ + dz;
    let path = (r > 11.4 && r <= 13.6);
    if (!path) {
      if (Math.abs(dx) <= 1 && Math.abs(dz) >= 13 && Math.abs(dz) <= 20) path = true;
      if (Math.abs(dz) <= 1 && Math.abs(dx) >= 13 && Math.abs(dx) <= 20) path = true;
    }
    if (path) put(x, -43, z, 'POLISHED_ANDESITE');
  }
  // flower ring r 10.2..11.3 at y=-42
  for (let dx = -12; dx <= 12; dx++) for (let dz = -12; dz <= 12; dz++) {
    const r2 = dx * dx + dz * dz;
    if (r2 > 104 && r2 <= 128) {
      const x = CX + dx, z = CZ + dz;
      const h = hsh(x * 3 + 7, z * 5 + 11) % 100;
      let id = 'SHORT_GRASS';
      if (h < 28) id = 'CORNFLOWER';
      else if (h < 52) id = 'OXEYE_DAISY';
      else if (h < 64) id = 'AZURE_BLUET';
      put(x, -42, z, id);
    }
  }
  // 4 marble lamp posts at diagonals
  for (const [ox, oz] of [[12, 12], [-12, 12], [12, -12], [-12, -12]]) {
    const x = CX + ox, z = CZ + oz;
    put(x, -42, z, 'SMOOTH_QUARTZ');
    put(x, -41, z, 'QUARTZ_PILLAR', { axis: 'y' });
    put(x, -40, z, 'LANTERN', { hanging: 'false' });
  }
}

// ---------- phase: frame (columns, entablature, lanterns, benches) ----------
function buildFrame() {
  for (const [ox, oz] of COL_OFFS) {
    const x = CX + ox, z = CZ + oz;
    put(x, -40, z, 'QUARTZ_BRICKS', {});
    for (let y = -39; y <= -35; y++) put(x, y, z, 'QUARTZ_PILLAR', { axis: 'y' });
    put(x, -34, z, 'SMOOTH_QUARTZ', {});
  }
  // architrave y=-33 (r<=8), frieze y=-32 (r<=8), cornice y=-31 (r<=9)
  for (let dx = -9; dx <= 9; dx++) for (let dz = -9; dz <= 9; dz++) {
    const r2 = dx * dx + dz * dz;
    const x = CX + dx, z = CZ + dz;
    if (r2 <= 64) {
      put(x, -33, z, (r2 >= 50) ? 'QUARTZ_BRICKS' : 'SMOOTH_QUARTZ');
      put(x, -32, z, 'QUARTZ_BRICKS');
    }
    if (r2 <= 81) put(x, -31, z, 'SMOOTH_QUARTZ', {});
  }
  // hanging lanterns under ceiling (y=-34)
  put(CX, -34, CZ, 'LANTERN', { hanging: 'true' });
  for (const [ox, oz] of [[4, 0], [-4, 0], [0, 4], [0, -4]])
    put(CX + ox, -34, CZ + oz, 'LANTERN', { hanging: 'true' });
  // 4 low marble benches
  for (let d = -1; d <= 1; d++) {
    put(CX + d, -40, CZ - 4, 'SMOOTH_QUARTZ_SLAB', { type: 'bottom' });
    put(CX + d, -40, CZ + 4, 'SMOOTH_QUARTZ_SLAB', { type: 'bottom' });
    put(CX + 4, -40, CZ + d, 'SMOOTH_QUARTZ_SLAB', { type: 'bottom' });
    put(CX - 4, -40, CZ + d, 'SMOOTH_QUARTZ_SLAB', { type: 'bottom' });
  }
}

// ---------- phase: dome (oxidized copper dome, ribs, finial) ----------
function buildDome() {
  for (let dy = 0; dy <= 6; dy++) {
    const y = -30 + dy;
    const r = Math.sqrt(49 - dy * dy);
    for (let dx = -8; dx <= 8; dx++) for (let dz = -8; dz <= 8; dz++) {
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > r + 0.15) continue;
      const rib = (dx === 0 || dz === 0 || Math.abs(dx) === Math.abs(dz));
      put(CX + dx, y, CZ + dz, rib ? 'OXIDIZED_CUT_COPPER' : 'OXIDIZED_COPPER');
    }
  }
  put(CX, -23, CZ, 'OXIDIZED_CUT_COPPER');
  put(CX, -22, CZ, 'GOLD_BLOCK');
  put(CX, -21, CZ, 'LANTERN', { hanging: 'false' });
}

const startHist = Dispatcher.getHistoryDataCount();
if (phase === 'site' || phase === 'all') buildSite();
if (phase === 'frame' || phase === 'all') buildFrame();
if (phase === 'dome' || phase === 'all') buildDome();
const desc = 'Axiom rotunda: ' + phase;
mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(CX, -42, CZ), desc, HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(30);
console.log('phase=' + phase, 'queued=' + n, 'sections=' + buf.getSectionCount(),
  'histBefore=' + startHist, 'histNow=' + Dispatcher.getHistoryDataCount(), 'pos=' + Dispatcher.getHistoryPosition(false));
