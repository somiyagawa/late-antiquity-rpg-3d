// Regional building traditions, trees and ground (2026-12-08). The table is window.MH_REGION (regional-env.js): for a
// zone it gives the class of its region — how houses were built and roofed, which trees grew there, the colour and
// cover of the ground — with the sources. Here the country that the engine scatters round a town is made from it:
// the ground (mhRegBiome), the trees (mhRegTrees: olive, cypress, pines, oak, plane, poplar, cedar, juniper, fig,
// acacia, tamarisk, doum palm, candelabra spurge) and the houses (mhRegHouse: tiled gable roofs, the tall blocks of
// Rome, the basalt houses of the Hauran with stone-slab roofs, Aksumite walls with timber courses and thatched round
// houses, the South Arabian tower house on its stone podium). Forms follow the traditions named in the table; sizes,
// numbers and colours are estimates by eye. A zone without a class keeps everything as it was.
function mhRegion(zone) { const R = typeof window < 'u' && window.MH_REGION; return R ? R.of(zone) : null; }
const MH_REG_BIOMES = {};
function mhRegBiome(zone, prof, base0, tone) {
  const c = mhRegion(zone); if (!c || !c.ground) return null;
  const base = base0(zone, prof), id = c.key + '|' + base.key + '|' + (base.label || '');
  if (MH_REG_BIOMES[id]) return MH_REG_BIOMES[id];
  const e = {...base, dunes: !1, plateau: !1, ...c.ground, palms: c.palms ?? base.palms, label: 'region-' + c.key};
  return MH_REG_BIOMES[id] = {...e, sandL: tone(e.sand), soilL: tone(e.soil), rockL: tone(e.rock), greensL: e.greens.map(tone), wheatL: tone(e.wheat), fallowL: tone(e.fallow), shallowL: tone(e.shallow), deepL: tone(e.deep)};
}
function mhRegStack(zone, p) { const c = mhRegion(zone); return c && (c.stack === 0 || ['tile', 'insula', 'basalt', 'tower', 'aksum', 'hut'].includes(c.house)) ? 0 : p; }
// ---- Trees. Height 1 (the engine sets the size). form: the outline of the crown; R: its radius; base: where it begins.
const MH_REG_TREES = {
  olive: {form: 'round', R: .42, base: .3, girth: .05, n: 320, card: .085, leaf: ['#7d8a63', '#8a9670', '#a3ad8a', '#6c7a56'], bark: '#6f6656'},
  cypress: {form: 'column', R: .11, base: .06, girth: .022, n: 260, card: .07, leaf: ['#2f4a30', '#375236', '#2a422c', '#3d5a3a'], bark: '#6a5a4a'},
  pine: {form: 'round', R: .3, base: .45, girth: .035, n: 320, card: .075, leaf: ['#4a6238', '#55703f', '#40583a'], bark: '#7a5c48'},
  stonepine: {form: 'umbrella', R: .36, base: .72, girth: .03, n: 340, card: .07, leaf: ['#3f5a34', '#4a663a', '#375030'], bark: '#8a5f48'},
  oak: {form: 'round', R: .42, base: .28, girth: .055, n: 360, card: .09, leaf: ['#48623a', '#547040', '#3f5834', '#5d7846'], bark: '#5e5346'},
  plane: {form: 'round', R: .38, base: .3, girth: .05, n: 360, card: .09, leaf: ['#6f8f4a', '#7d9a52', '#628244'], bark: '#b3ab98'},
  poplar: {form: 'column', R: .2, base: .22, girth: .03, n: 240, card: .09, leaf: ['#8a9a5c', '#9aa86a', '#7d9052'], bark: '#b9b3a2'},
  fruit: {form: 'round', R: .45, base: .3, girth: .045, n: 240, card: .1, leaf: ['#5f8040', '#6d8c48', '#587a3c'], bark: '#6c5a48'},
  cedar: {form: 'layer', R: .42, base: .18, girth: .04, n: 300, card: .09, leaf: ['#3a5238', '#44603f', '#324a34'], bark: '#6a584a'},
  fig: {form: 'round', R: .5, base: .25, girth: .07, n: 380, card: .1, leaf: ['#4f6b3a', '#5f7a46', '#6b8650', '#44603a'], bark: '#8a7a63'},
  juniper: {form: 'cone', R: .26, base: .15, girth: .04, n: 240, card: .09, leaf: ['#44583a', '#4d6140', '#3c5034'], bark: '#7a6a58'},
  acacia: {form: 'umbrella', R: .55, base: .62, girth: .035, n: 300, card: .08, leaf: ['#66784a', '#73844f', '#5b6c43'], bark: '#5e5142'},
  tamarisk: {form: 'round', R: .4, base: .2, girth: .04, n: 280, card: .1, leaf: ['#7b8460', '#8a936d', '#6d7755', '#96a07c'], bark: '#6a5a44'}
};
function mhRegMesh() {
  const P = [], C = [], S = [], TAU = Math.PI * 2;
  const tri = (a, b, c, col, s0, s1 = s0, s2 = s1) => { P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); for (let k = 0; k < 3; k++) C.push(col[0], col[1], col[2]); S.push(s0, s1, s2); };
  // a tapering stem from a to b
  const seg = (a, b, r0, r1, col, s0 = 0, s1 = s0, n = 5) => { let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]; const L = Math.hypot(ux, uy, uz) || 1; ux /= L; uy /= L; uz /= L;
    let px = Math.abs(uy) > .9 ? 1 : 0, py = Math.abs(uy) > .9 ? 0 : 1, pz = 0, qx = uy * pz - uz * py, qy = uz * px - ux * pz, qz = ux * py - uy * px; const lq = Math.hypot(qx, qy, qz) || 1; qx /= lq; qy /= lq; qz /= lq;
    px = qy * uz - qz * uy; py = qz * ux - qx * uz; pz = qx * uy - qy * ux;
    const at = (c, r, k) => { const w = k / n * TAU, x = Math.cos(w) * r, y = Math.sin(w) * r; return [c[0] + px * x + qx * y, c[1] + py * x + qy * y, c[2] + pz * x + qz * y]; };
    for (let k = 0; k < n; k++) { const sh = .8 + .22 * (k % 2), cc = [col[0] * sh, col[1] * sh, col[2] * sh], A = at(a, r0, k), B = at(a, r0, k + 1), D = at(b, r1, k), E = at(b, r1, k + 1); tri(A, E, B, cc, s0, s1, s0); tri(A, D, E, cc, s0, s1, s1); } };
  return {P, C, S, tri, seg, TAU, geo: () => Hc(P, C, S)};
}
function mhRegTree(kind, seed) {
  if (kind === 'doum') return mhRegDoum(seed);
  if (kind === 'euphorbia') return mhRegSpurge(seed);
  const T = MH_REG_TREES[kind] || MH_REG_TREES.oak, e = hs(seed), M = mhRegMesh(), {tri, seg, TAU} = M, bark = Nt(T.bark), leaf = T.leaf.map(Nt);
  const tall = T.form === 'column' || T.form === 'cone' || T.form === 'layer', H = 1 - T.base, lean = (e() - .5) * .05, top = tall ? .92 : T.base + H * .5;
  seg([0, 0, 0], [lean * .3, T.base * .55, 0], T.girth * 1.35, T.girth, bark); seg([lean * .3, T.base * .55, 0], [lean, top, 0], T.girth, T.girth * .25, bark, 0, .1);
  if (!tall) for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + e(), r = T.R * (.45 + .25 * e()); seg([lean * .6, T.base * .9, 0], [lean + Math.cos(a) * r, T.base + H * (T.form === 'umbrella' ? .45 : .35 + .3 * e()), Math.sin(a) * r], T.girth * .5, T.girth * .14, bark, .02, .12, 4); }
  const env = t => T.form === 'column' ? Math.pow(Math.sin(Math.PI * Math.min(1, t * .93 + .07)), .55) : T.form === 'cone' ? (1 - t) * .96 + .04 : ((1 - t) * .9 + .06) * (.55 + .45 * Math.abs(Math.sin(t * Math.PI * 3.5)));
  for (let i = 0; i < T.n; i++) {
    let p, n;
    if (tall) { const t = T.form === 'column' ? e() : Math.pow(e(), 1.45), a = e() * TAU, r = T.R * env(t) * (.55 + .45 * Math.sqrt(e())); n = [Math.cos(a), 0, Math.sin(a)]; p = [lean * t + n[0] * r, T.base + H * t, n[2] * r]; }
    else { const a = e() * TAU, cy = T.form === 'umbrella' ? e() * 1.1 - .3 : 1 - 2 * Math.pow(e(), 1.25), sr = Math.sqrt(Math.max(0, 1 - Math.min(1, cy * cy))), k = (.6 + .4 * Math.cbrt(e())) * (.7 + .6 * or(Math.cos(a) * sr * 2.6 + seed % 13, Math.sin(a) * sr * 2.6 + cy * 1.9)); n = [Math.cos(a) * sr, Math.max(-1, Math.min(1, cy)), Math.sin(a) * sr]; p = [lean + n[0] * T.R * k, T.base + H * .5 + n[1] * H * .5 * k, n[2] * T.R * k]; }
    const c = T.card * (.7 + .6 * e()); let t1 = [-n[2], 0, n[0]]; const l1 = Math.hypot(t1[0], t1[2]) || 1; t1 = l1 < .01 ? [1, 0, 0] : [t1[0] / l1, 0, t1[2] / l1];
    const t2 = T.form === 'column' ? [n[0] * .15, 1.3, n[2] * .15] : T.form === 'cone' || T.form === 'layer' ? [n[0] * .95, -.28, n[2] * .95] : [n[1] * t1[2], n[2] * t1[0] - n[0] * t1[2], -n[1] * t1[0]];
    const g0 = leaf[i % leaf.length], sh = (.7 + .42 * e()) * (.82 + .25 * Math.max(0, n[1])), g = [g0[0] * sh, g0[1] * sh, g0[2] * sh], sw = .06 + .5 * Math.pow(p[1], 1.5);
    const A = [p[0] - t1[0] * c * .5, p[1], p[2] - t1[2] * c * .5], B = [p[0] + t1[0] * c * .5, p[1] + (e() - .5) * c * .3, p[2] + t1[2] * c * .5], D = [p[0] + t2[0] * c, p[1] + t2[1] * c, p[2] + t2[2] * c], E = [p[0] - t2[0] * c * .45, p[1] - t2[1] * c * .45, p[2] - t2[2] * c * .45];
    tri(A, B, D, g, sw); tri(B, A, E, [g[0] * .88, g[1] * .88, g[2] * .88], sw);
  }
  return M.geo();
}
// Doum palm (Hyphaene thebaica): the stem forks, and forks again; each head carries stiff fan leaves.
function mhRegDoum(seed) {
  const e = hs(seed), M = mhRegMesh(), {tri, seg, TAU} = M, bark = Nt('#7a6a55'), greens = ['#6b7c4c', '#77885a', '#5f7046'].map(Nt), dry = Nt('#a39366');
  const heads = [], a0 = e() * TAU, fork = (p, dir, len, r, level) => { const q = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len]; seg(p, q, r, r * .8, bark, p[1] * .1, q[1] * .14);
    if (level === 0) { heads.push([q, dir]); return; }
    const a = a0 + level * 1.3 + e() * .5; for (const s of [-1, 1]) { const d = [dir[0] + Math.cos(a) * s * .5, dir[1], dir[2] + Math.sin(a) * s * .5], L = Math.hypot(d[0], d[1], d[2]); fork(q, [d[0] / L, d[1] / L, d[2] / L], len * .72, r * .78, level - 1); } };
  fork([0, 0, 0], [0, 1, 0], .36, .045, 2);
  for (const [h, d] of heads) for (let i = 0; i < 11; i++) {
    const dead = i > 8, az = i * 2.4 + e(), el = dead ? -.9 - .3 * e() : 1.25 - 1.5 * (i / 9) + (e() - .5) * .2, ca = Math.cos(az), sa = Math.sin(az), L = .1 + .04 * e();
    const f = [ca * Math.cos(el), Math.sin(el), sa * Math.cos(el)], c = [h[0] + f[0] * L, h[1] + f[1] * L + .01, h[2] + f[2] * L], g0 = dead ? dry : greens[i % 3], sw = .2 + h[1] * .5;
    tri([h[0] - sa * .006, h[1], h[2] + ca * .006], [h[0] + sa * .006, h[1], h[2] - ca * .006], c, [g0[0] * .7, g0[1] * .7, g0[2] * .7], sw);
    const side = [-sa, 0, ca], R = .085 + .03 * e(); let prev = null;
    for (let k = 0; k <= 5; k++) { const w = (k / 5 - .5) * 2.5, x = Math.sin(w), y = Math.cos(w), q = [c[0] + (side[0] * x + f[0] * y) * R, c[1] + f[1] * y * R - Math.abs(x) * R * .25, c[2] + (side[2] * x + f[2] * y) * R];
      if (prev) { const sh = .8 + .3 * e(); tri(c, prev, q, [g0[0] * sh, g0[1] * sh, g0[2] * sh], sw, sw + .25, sw + .25); } prev = q; }
  }
  return M.geo();
}
// Candelabra spurge of the Ethiopian highlands: a short trunk and many arms that turn upward.
function mhRegSpurge(seed) {
  const e = hs(seed), M = mhRegMesh(), {seg, TAU} = M, bark = Nt('#6a6152'), green = ['#5f7a4e', '#6a8556', '#567048'].map(Nt);
  seg([0, 0, 0], [0, .34, 0], .06, .05, bark);
  for (let i = 0; i < 13; i++) { const a = i * 2.39996 + e() * .4, ca = Math.cos(a), sa = Math.sin(a), r = .1 + .3 * Math.sqrt((i + 1) / 13), y0 = .26 + .1 * e(), top = .78 + .22 * e() - r * .4, g = green[i % 3];
    const p0 = [0, y0, 0], p1 = [ca * r * .75, y0 + .08, sa * r * .75], p2 = [ca * r, y0 + .24, sa * r], p3 = [ca * r * 1.04, top, sa * r * 1.04];
    seg(p0, p1, .022, .02, g, 0, .02, 4); seg(p1, p2, .02, .02, g, .02, .05, 4); seg(p2, p3, .02, .012, g, .05, .12, 4);
    if (i % 2) { const b = a + .5, q = [p2[0] + Math.cos(b) * .06, p2[1] + .1, p2[2] + Math.sin(b) * .06]; seg(p2, q, .016, .015, g, .05, .08, 4); seg(q, [q[0], top - .06, q[2]], .015, .01, g, .08, .12, 4); } }
  return M.geo();
}
// Scatter the trees of the region over the country round the town. c: the helpers of the engine's own scatter.
function mhRegTrees(c) {
  const R = mhRegion(c.zone); if (!R || !R.trees || c.biome.key === 'sea') return;
  const total = Math.round((R.treeN || 200) * c.q), sum = R.trees.reduce((a, t) => a + t[1], 0), lists = R.trees.map(() => []);
  let placed = 0;
  for (let k = 0; k < total * 14 && placed < total; k++) {
    const [x, z] = c.pick(92, 1.25); if (c.taken(x, z, 2.6)) continue;
    const s = c.sample(x, z); if (s.water || s.dw < .7 || c.slope(x, z) > .62) continue;
    let w = c.rnd() * sum, i = 0; while (i < R.trees.length - 1 && (w -= R.trees[i][1]) > 0) i++;
    const T = R.trees[i]; if (T[4] && c.info.hasWater && s.dw > 9) continue;               // trees of the waterside
    if (c.rnd() > .12 + .88 * wt(.36, .66, or(x * .075 + 11.3 + i * 3.1, z * .075 - 4.1))) continue; // in groves, with open ground between
    let hit = !1; for (const h of c.houses) if (Math.abs(h.x - x) < h.sx * .5 + .5 && Math.abs(h.z - z) < h.sz * .5 + .5) { hit = !0; break; } if (hit) continue;
    const size = T[2] + (T[3] - T[2]) * c.rnd(), wide = size * (.88 + .24 * c.rnd());
    lists[i].push({x, y: c.heightAt(x, z, s) - .04, z, s: size, sx: wide, sz: wide, rot: c.rnd() * Xt, tiltX: (c.rnd() - .5) * .06, tiltZ: (c.rnd() - .5) * .06}); placed++;
  }
  R.trees.forEach((T, i) => { if (lists[i].length) c.inst(mhRegTree(T[0], c.seed + 17 + i * 7), c.mats.scatterDouble, lists[i]); });
}
// ---- Houses. A unit of 1 x 1 on the ground with its door to +z, as the engine's own house; it is stretched to the
// plot and tinted with the colour of the wall, so every colour here is given relative to that colour.
function mhRegHouse(zone, prof, v) {
  const c = mhRegion(zone), st = c && c.house; if (!st || st === 'mud' || st === 'stone' || (st === 'hut' && v !== 2)) return null;
  const k = Nt(prof?.wall || '#b9a283'), P = [], C = [], S = [], TAU = Math.PI * 2;
  const rel = h => { const q = Nt(h); return [q[0] / k[0], q[1] / k[1], q[2] / k[2]]; }, mul = (q, f) => [q[0] * f, q[1] * f, q[2] * f];
  const push = (pts, col) => { for (const p of pts) { P.push(p[0], p[1], p[2]); C.push(col[0], col[1], col[2]); S.push(0); } };
  const quad = (a, b, d, e, col) => push([a, b, d, a, d, e], col);
  const box = (x, y, z, w, h, d, col, topc) => { const p = x - w / 2, q = x + w / 2, b = z - d / 2, s = z + d / 2, A = y + h;
    quad([p, A, s], [q, A, s], [q, A, b], [p, A, b], topc || col); quad([p, y, s], [q, y, s], [q, A, s], [p, A, s], mul(col, .97)); quad([q, y, b], [p, y, b], [p, A, b], [q, A, b], mul(col, .9));
    quad([q, y, s], [q, y, b], [q, A, b], [q, A, s], mul(col, .94)); quad([p, y, b], [p, y, s], [p, A, s], [p, A, b], mul(col, .92)); };
  // an opening on a wall: f 0 front (+z), 1 back, 2 right (+x), 3 left; u along the wall, at distance o from the middle
  const open = (f, u, y, w, h, col, o = .504) => { const a = u - w / 2, b = u + w / 2, B = y + h;
    f === 0 ? quad([a, y, o], [b, y, o], [b, B, o], [a, B, o], col) : f === 1 ? quad([b, y, -o], [a, y, -o], [a, B, -o], [b, B, -o], col) : f === 2 ? quad([o, y, b], [o, y, a], [o, B, a], [o, B, b], col) : quad([-o, y, a], [-o, y, b], [-o, B, b], [-o, B, a], col); };
  const W = [.97, .96, .94], dark = [.11, .09, .07], wood = rel('#5a4634'), stone = rel('#9a917f');
  // a gable roof of tiles over a block: ridge along x, the courses of cover tiles as stripes
  const gable = (x, z, w, d, y, rise, tile, wall, over = .06) => { const a = x - w / 2 - over, b = x + w / 2 + over, n = 9, t2 = mul(tile, .86), ridge = y + rise, s = z + d / 2 + over, nn = z - d / 2 - over, ey = y - .02;
    for (let i = 0; i < n; i++) { const x0 = a + (b - a) * i / n, x1 = a + (b - a) * (i + 1) / n, col = i % 2 ? t2 : tile; quad([x0, ey, s], [x1, ey, s], [x1, ridge, z], [x0, ridge, z], col); quad([x1, ey, nn], [x0, ey, nn], [x0, ridge, z], [x1, ridge, z], mul(col, .92)); }
    push([[x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x + w / 2, ridge - .01, z]], mul(wall, .94)); push([[x - w / 2, y, z - d / 2], [x - w / 2, y, z + d / 2], [x - w / 2, ridge - .01, z]], mul(wall, .92));
    box(x, ridge - .012, z, w + over * 2, .03, .05, mul(tile, 1.08)); };
  if (st === 'tile') {
    const tile = rel(c.tile || '#b0694a'), two = v === 1, yard = v === 2, H = two ? 1.72 : 1, d = yard ? .62 : 1, z0 = yard ? -.19 : 0, f = z0 + d / 2 + .004;
    box(0, 0, z0, 1, H, d, W); box(0, 0, z0, 1.02, .16, d + .02, stone);
    open(0, -.2, 0, .13, .5, dark, f); box(-.2, .5, f, .2, .04, .03, wood); box(-.285, 0, f, .03, .5, .03, wood); box(-.115, 0, f, .03, .5, .03, wood);
    for (const u of [.12, .34]) { open(0, u, .58, .09, .16, dark, f); box(u, .55, f, .13, .025, .03, wood); }
    open(2, 0, .6, .1, .16, dark); open(3, .1, .6, .1, .16, dark); open(1, .2, .6, .1, .16, dark, -z0 + d / 2 + .004);
    if (two) { box(0, .98, z0, 1.015, .035, d + .015, mul(W, .9)); for (const u of [-.3, 0, .3]) { open(0, u, 1.22, .1, .2, dark, f); box(u, 1.19, f, .14, .025, .03, wood); } open(2, .15, 1.24, .1, .18, dark); open(3, -.15, 1.24, .1, .18, dark); }
    gable(0, z0, 1, d, H, .33, tile, W);
    if (yard) { for (const [x, z, w, dd] of [[-.485, .31, .03, .38], [.485, .31, .03, .38], [-.3, .485, .4, .03], [.33, .485, .34, .03]]) box(x, 0, z, w, .5, dd, mul(W, .95), stone);
      box(.3, 0, .24, .34, .5, .22, W); quad([.12, .52, .37], [.48, .52, .37], [.48, .66, .12], [.12, .66, .12], tile); }
  } else if (st === 'insula') {
    const tile = rel(c.tile || '#a8603f'), H = [1.9, 2.4, 2.9][v], floors = [3, 4, 5][v], fh = (H - .5) / (floors - 1), trav = rel('#cfc6b0');
    box(0, 0, 0, 1, H, 1, W); box(0, 0, 0, 1.015, .06, 1.015, trav);
    for (const u of [-.32, 0, .32]) { open(0, u, .03, .22, .33, dark); box(u, .36, .505, .26, .03, .03, wood); open(0, u, .4, .1, .07, dark); open(1, u, .03, .2, .33, dark); }
    for (let i = 1; i < floors; i++) { const y = .5 + (i - 1) * fh; box(0, y - .03, 0, 1.012, .025, 1.012, trav);
      for (const u of [-.36, -.12, .12, .36]) { open(0, u, y + fh * .28, .085, fh * .44, dark); open(1, u, y + fh * .28, .085, fh * .44, dark); }
      for (const u of [-.3, 0, .3]) { open(2, u, y + fh * .28, .085, fh * .44, dark); open(3, u, y + fh * .28, .085, fh * .44, dark); } }
    if (v === 2) { box(0, .5 - .03, .535, .9, .025, .07, trav); for (const u of [-.42, -.14, .14, .42]) box(u, .5 - .1, .53, .03, .07, .06, wood); }
    box(0, H - .03, 0, 1.03, .035, 1.03, trav); gable(0, 0, 1, 1, H, .17, tile, W, .04);
  } else if (st === 'basalt') {
    const slab = rel('#63605b'), lint = rel('#6d6964'), leaf = rel('#3b3936');
    const body = (x, z, w, d, y, h) => { box(x, y, z, w, h, d, W, slab); box(x, y + h - .05, z, w + .06, .05, d + .06, slab); for (let i = 1; i < 5; i++) box(x, y + h * i / 5 - .004, z, w + .004, .008, d + .004, mul(W, .78)); };
    if (v === 2) { body(-.2, -.2, .56, .56, 0, 1.9); open(0, -.2, 0, .13, .5, leaf, .084); box(-.2, .5, .09, .22, .07, .03, lint); open(0, -.2, 1.25, .1, .16, dark, .084); open(2, -.2, 1.3, .1, .16, dark, .084);
      for (const [x, z, w, dd] of [[.2, .485, .6, .03], [.485, .15, .03, .7], [-.485, .3, .03, .4]]) box(x, 0, z, w, .55, dd, W, slab); }
    else { body(0, 0, 1, 1, 0, 1); open(0, -.18, 0, .14, .52, leaf); box(-.18, .52, .505, .24, .08, .03, lint); for (const u of [.14, .36]) open(0, u, .6, .08, .13, dark); open(3, 0, .62, .09, .13, dark); open(1, .2, .62, .09, .13, dark);
      for (let i = 0; i < 6; i++) box(.55, 0, .4 - i * .13, .1, (i + 1) * .165, .13, mul(W, .95), slab);                      // the outer stair of stone
      if (v === 1) { body(.12, -.2, .74, .58, 1, .82); open(0, .12, 1, .12, .44, leaf, .094); box(.12, 1.44, .1, .2, .06, .03, lint); open(0, .36, 1.5, .08, .12, dark, .094); open(2, -.2, 1.45, .09, .13, dark, .494); } }
  } else if (st === 'aksum') {
    if (v === 2) mhRegHuts(box, push, rel, dark, TAU, '#8f8474');
    else { const H = v === 1 ? 1.5 : 1, beam = rel('#4a3a2c'), st2 = rel('#7a746c');
      box(0, 0, 0, 1.1, .08, 1.1, st2); box(0, .08, 0, 1.04, .08, 1.04, st2); box(0, .16, 0, .96, H - .16, .96, W);
      for (let y = .46; y < H - .1; y += .34) { box(0, y, 0, .975, .035, .975, beam);
        for (let i = 0; i < 8; i++) { const u = -.42 + i * .12; box(u, y + .04, .49, .028, .028, .03, beam); box(.49, y + .04, u, .03, .028, .028, beam); } }
      box(0, H - .03, 0, .99, .06, .99, mul(W, .93), rel('#9a8c72')); for (const [x, z, w, d] of [[0, .47, .96, .04], [0, -.47, .96, .04], [.47, 0, .04, .9], [-.47, 0, .04, .9]]) box(x, H + .03, z, w, .07, d, W);
      open(0, 0, .16, .14, .5, dark, .484); box(0, .66, .485, .22, .04, .03, beam); box(-.09, .16, .485, .03, .5, .03, beam); box(.09, .16, .485, .03, .5, .03, beam);
      for (const u of [-.3, .3]) { open(0, u, .56, .08, .12, dark, .484); box(u, .54, .485, .12, .02, .03, beam); box(u, .68, .485, .12, .02, .03, beam); }
      open(2, 0, .56, .08, .12, dark, .484); open(3, 0, .56, .08, .12, dark, .484);
      if (v === 1) for (const u of [-.3, 0, .3]) { open(0, u, 1.02, .08, .14, dark, .484); box(u, 1, .485, .12, .02, .03, beam); } }
  } else if (st === 'hut') mhRegHuts(box, push, rel, dark, TAU, '#a58d68');
  else if (st === 'tower') {
    const w = [.56, .5, .64][v], up = [1.25, 1.75, 1.45][v], base = rel('#84776a'), frame = rel('#4c3b2c'), fill = rel('#ab926e'), H1 = 1.05, H = H1 + up, o = w / 2 + .004;
    box(0, 0, 0, w + .04, H1, w + .04, base); box(0, H1, 0, w, up, w, fill);
    for (let i = 0; i <= 4; i++) { const u = -w / 2 + .02 + i * (w - .04) / 4; for (const s of [-1, 1]) { box(u, H1, s * (w / 2), .022, up, .022, frame); box(s * (w / 2), H1, u, .022, up, .022, frame); } }
    for (let y = H1; y <= H + .001; y += up / 3) box(0, y - .012, 0, w + .02, .024, w + .02, frame);
    for (let i = 0; i < 3; i++) { const y = H1 + up * (i + .35) / 3; for (const u of [-w * .22, w * .22]) { open(0, u, y, .055, up * .12, dark, o + .012); open(2, u, y, .055, up * .12, dark, o + .012); open(1, u, y, .055, up * .12, dark, o + .012); open(3, u, y, .055, up * .12, dark, o + .012); } }
    open(0, 0, 0, .12, .46, dark, o + .02); open(0, 0, .62, .05, .2, dark, o + .02);
    for (const [x, z, ww, d] of [[0, w / 2, w, .03], [0, -w / 2, w, .03], [w / 2, 0, .03, w], [-w / 2, 0, .03, w]]) box(x, H, z, ww, .09, d, fill);
    for (const [x, z, ww, d] of [[.1, .485, .76, .03], [.485, 0, .03, .97], [-.485, .1, .03, .76], [0, -.485, .97, .03]]) box(x, 0, z, ww, .42, d, base);
  }
  return Hc(P, C, S);
}
// A homestead of two round houses with thatched cones and a fence: stone and mud walls in Aksum, mud in the Sudan.
function mhRegHuts(box, push, rel, dark, TAU, wallHex) {
  const wall = rel(wallHex), straw = rel('#b39a62'), n = 10;
  for (const [cx, cz, r, h] of [[-.2, -.14, .25, .5], [.22, .2, .19, .42]]) {
    for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, sh = .86 + .14 * Math.cos(a - .8), col = [wall[0] * sh, wall[1] * sh, wall[2] * sh];
      const A = [cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r], B = [cx + Math.cos(b) * r, 0, cz + Math.sin(b) * r];
      push([B, A, [A[0], h, A[2]], B, [A[0], h, A[2]], [B[0], h, B[2]]], col);
      const ro = r * 1.28, E = [cx + Math.cos(a) * ro, h - .06, cz + Math.sin(a) * ro], F = [cx + Math.cos(b) * ro, h - .06, cz + Math.sin(b) * ro], s2 = (.82 + .2 * (i % 2)) * (.9 + .12 * Math.cos(a - .8));
      push([F, E, [cx, h + r * 1.5, cz]], [straw[0] * s2, straw[1] * s2, straw[2] * s2]); }
    push([[cx - .05, 0, cz + r * 1.01], [cx + .05, 0, cz + r * 1.01], [cx + .05, h * .72, cz + r * 1.01], [cx - .05, 0, cz + r * 1.01], [cx + .05, h * .72, cz + r * 1.01], [cx - .05, h * .72, cz + r * 1.01]], dark);
  }
  const fence = rel('#8a7a5c'); for (const [x, z, w, d] of [[0, -.485, .97, .025], [-.485, 0, .025, .97], [.485, -.1, .025, .77], [.2, .485, .57, .025]]) box(x, 0, z, w, .2, d, fence);
}
// end of the regional traditions
