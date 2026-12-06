// World-city landmarks, second batch (2026-12-06). Inserted into the 3D engine by patch_landmarks2.py.
// Each builder notes where its measurements come from. Anything called "estimated" is a reconstruction
// for the outline only and is named 推定 in the game. l() converts metres to world units; +z is south.
const MH_LANDMARK_DIMS2 = {
  // Kendall (NCAM mission): the mountain rises 104 m, the river cliff is 80–90 m high and about 250 m long,
  // the free-standing pinnacle at the south corner is 75 m; B 500 is 156 m long (300 cubits), UNESCO: 46 m wide.
  barkal: {H: 104, cliff: 85, cliffL: 250, depth: 190, pinnacle: 75, templeL: 156, templeW: 46},
  // Temenos about 440 x 320 m; the Great Iwans open to the east. Spans and heights of the iwans: estimated
  // from the standing facade (great iwans about 15 m wide; vaults "once rose to 30 m" with their walls).
  hatra: {great: 14.8, small: 5, H: 25},
  // Berlin reconstruction: 36.44 x 34.20 m, stair almost 20 m wide, frieze 2.30 m high, total height 9.66 m.
  pergamon: {W: 36.44, D: 34.2, stair: 20, frieze: 2.3, H: 9.66},
  // Turkish Ministry of Culture: stylobate 36 x 54.82 m, Corinthian pseudodipteros, 8 x 15 columns, podium about 2 m
  // with eight steps, four columns before the pronaos, two in antis behind. Column height: estimated.
  ankyra: {W: 36, L: 54.82, nx: 8, nz: 15, podium: 2, steps: 8, colH: 11},
  // Inner enclosure (temenos) 156 x 97 m with a tower at each corner, about 5 m above the outer court; the gate
  // with a central arch on the east. Heights and the temple building itself: estimated.
  damascus: {W: 156, D: 97, lift: 5, wallH: 11, towerH: 21},
  // Doric, 8 x 17 columns, about 70 x 32 m. The outer columns were thrown down outward in the revolt of 115
  // and never set up again; the hall (cella) was rebuilt later in the 2nd century. Column height: estimated.
  cyrene: {W: 32, L: 70, nx: 8, nz: 17, colH: 9},
  // Four-way arch (after 203) at the crossing of the main streets: eight Corinthian columns carrying broken
  // pediments, reliefs on the attic. All measurements estimated.
  leptis: {side: 13, H: 17},
  // Colonnaded main street: about 1.85 km long and 37.5 m wide in all, columns about 9 m; brackets on the shafts.
  apamea: {road: 20.8, portico: 6.2, colH: 9, bay: 3.4}
};

// A wall running along x with round-arched openings; z is the middle of its thickness T (metres).
// openings: [offset of the centre from cx (m), span (m), height of the springing (m)].
function mhArchWall(i, cx, y, z, W, H, T, openings, col, mat = U.ashlar, col2) {
  const w = l(W), h = l(H), t = l(T), soffit = col.map(v => v * .7);
  const ops = openings.map(o => ({c: cx + l(o[0]), r: l(o[1]) / 2, sp: l(o[2])}));
  let cuts = [cx - w / 2, cx + w / 2];
  for (const o of ops) { const n = Math.max(10, Math.round(o.r * 2 / l(.6))); for (let k = 0; k <= n; k++) cuts.push(o.c - o.r * Math.cos(Math.PI * k / n)); }
  cuts = cuts.sort((a, b) => a - b).filter((v, k, a) => !k || v - a[k - 1] > 1e-4);
  for (let k = 0; k < cuts.length - 1; k++) {
    const a = cuts[k], b = cuts[k + 1], m = (a + b) / 2, o = ops.find(q => Math.abs(m - q.c) < q.r);
    const y0 = o ? y + o.sp + Math.sqrt(Math.max(0, o.r * o.r - (m - o.c) ** 2)) : y;
    if (y + h - y0 < .01) continue;
    i.box(m, y0, z, b - a + .004, t, y + h - y0, col, mat, col2);
    if (o) i.under(m, y0, z, b - a + .004, t, soffit, mat);
  }
}
// A row of small blocks round an arch (archivolt); zf = plane of the wall face looking toward +z.
function mhArchRim(i, cx, y, zf, span, sp, col, size = .5) {
  const s = l(size), r = l(span) / 2 + s * .55, n = Math.max(9, Math.round(Math.PI * r / (s * 1.5)));
  for (let k = 0; k <= n; k++) { const a = Math.PI * k / n; i.box(cx + Math.cos(a) * r, y + l(sp) + Math.sin(a) * r - s / 2, zf, s, s * .8, s, col, U.ashlar); }
}
// A dark round-headed recess painted on a wall face looking toward +z (window or niche).
function mhArchPatch(i, cx, y, zf, span, base, sp, col) {
  const r = l(span) / 2, yb = y + l(base), ys = y + l(sp), ref = [cx, ys, zf - 3];
  i.quad([cx - r, yb, zf], [cx + r, yb, zf], [cx + r, ys, zf], [cx - r, ys, zf], col, ref, U.dark);
  for (let k = 0; k < 8; k++) { const a0 = Math.PI * k / 8, a1 = Math.PI * (k + 1) / 8;
    i.tri([cx, ys, zf], [cx + Math.cos(a0) * r, ys + Math.sin(a0) * r, zf], [cx + Math.cos(a1) * r, ys + Math.sin(a1) * r, zf], col, ref, U.dark); }
}
// Pitched roof with a gable at each end; w across (x), L along the ridge (z), in world units.
function mhGable(i, cx, y, cz, w, L, rise, roofCol, wallCol) {
  for (const s of [-1, 1]) i.quad([cx + s * w / 2, y, cz - L / 2], [cx + s * w / 2, y, cz + L / 2], [cx, y + rise, cz + L / 2], [cx, y + rise, cz - L / 2], roofCol, [cx, y - 1, cz], U.brick);
  for (const s of [-1, 1]) i.tri([cx - w / 2, y, cz + s * L / 2], [cx + w / 2, y, cz + s * L / 2], [cx, y + rise, cz + s * L / 2], wallCol, [cx, y, cz], U.ashlar);
}
// A column of one of the Greek orders, H world units high; returns the lower radius.
function mhOrderColumn(i, x, y, z, H, order, shaft, cap, sides = 12) {
  const r = H / (order === 'doric' ? 10.5 : order === 'ionic' ? 18 : 19.5);
  const capH = order === 'doric' ? r * .95 : order === 'ionic' ? r * .9 : r * 2.3, baseH = order === 'doric' ? 0 : r * .7;
  if (baseH) i.cylinder(x, y, z, r * 1.35, r * 1.18, baseH, sides, cap, 0, U.ashlar);
  i.cylinder(x, y + baseH, z, r, r * .84, H - baseH - capH, sides, shaft, 0, U.ashlar);
  if (order === 'doric') { i.cylinder(x, y + H - capH, z, r * .86, r * 1.32, capH * .58, sides, cap, 0, U.ashlar); i.box(x, y + H - capH * .42, z, r * 2.75, r * 2.75, capH * .42, cap, U.ashlar); }
  else if (order === 'ionic') i.box(x, y + H - capH, z, r * 3.1, r * 2.1, capH, cap, U.ashlar);
  else { i.cylinder(x, y + H - capH, z, r * .86, r * 1.38, capH * .86, sides, cap, 0, U.ashlar); i.box(x, y + H - capH * .14, z, r * 3, r * 3, capH * .14, cap, U.ashlar); }
  return r;
}
// A column drum lying on its side: axis from (x, z) along (dx, dz), length len, radius r (world units).
function mhLyingDrum(i, x, y, z, dx, dz, len, r, col, sides = 8) {
  const px = -dz, pz = dx, c = [x + dx * len / 2, y + r, z + dz * len / 2];
  const P = (s, a) => [x + dx * s + px * Math.cos(a) * r, y + r + Math.sin(a) * r, z + dz * s + pz * Math.cos(a) * r];
  for (let k = 0; k < sides; k++) {
    const a0 = Math.PI * 2 * k / sides, a1 = Math.PI * 2 * (k + 1) / sides;
    i.quad(P(0, a0), P(0, a1), P(len, a1), P(len, a0), col.map(v => v * (.86 + .14 * Math.sin(a0 + .4))), c, U.ashlar);
    i.tri([x, y + r, z], P(0, a0), P(0, a1), col, c, U.ashlar);
    i.tri([x + dx * len, y + r, z + dz * len], P(len, a0), P(len, a1), col, c, U.ashlar);
  }
}
// A temple with columns all round (or, with o.fallen, only its hall standing). Front toward +z.
// o: W, L (stylobate, m), colH, nx, nz, order, podium (m, Roman podium with a stair in front) or steps,
// cella {W, L, dz (shift of its middle from the temple's middle, m), porch (m), front (columns of the porch)}.
function mhPeripteral(i, cx, t, cz, o) {
  const W = l(o.W), L = l(o.L), ch = l(o.colH), order = o.order || 'corinthian';
  const stone = Ee(o.col || '#e6dfcf'), stone2 = Ee(o.col || '#e6dfcf', .9), roof = Ee(o.roof || '#a76a4c'), dark = Ee('#2a241f');
  const zf = cz + L / 2;
  let y = t;
  if (o.podium) {
    const ph = l(o.podium), n = o.steps || 8, run = l(.42) * n;
    i.box(cx, t - .04, cz, W, L, ph + .04, stone2, U.ashlar, stone);
    for (let k = 0; k < n; k++) i.box(cx, t - .04, zf + run * (k + .5) / n, W * (o.stairW || .72), run / n + .01, ph * (n - k) / n + .04, k % 2 ? stone : stone2, U.ashlar);
    y = t + ph;
  } else {
    const n = o.steps || 3, sh = l(o.stepH || .45), st = l(o.stepT || .5);
    for (let k = 0; k < n; k++) i.box(cx, t + k * sh - (k ? 0 : .04), cz, W + 2 * st * (n - 1 - k), L + 2 * st * (n - 1 - k), sh + (k ? 0 : .04), k % 2 ? stone : stone2, U.ashlar);
    y = t + n * sh;
  }
  const r0 = ch / (order === 'doric' ? 10.5 : 19.5), inset = r0 * 1.6, cols = [];
  for (let a = 0; a < o.nx; a++) for (let b = 0; b < o.nz; b++) {
    if (a > 0 && a < o.nx - 1 && b > 0 && b < o.nz - 1) continue;
    cols.push([cx - W / 2 + inset + a * (W - 2 * inset) / (o.nx - 1), cz - L / 2 + inset + b * (L - 2 * inset) / (o.nz - 1), a === 0 ? -1 : a === o.nx - 1 ? 1 : 0, b === 0 ? -1 : b === o.nz - 1 ? 1 : 0]);
  }
  if (!o.fallen) for (const [x, z] of cols) mhOrderColumn(i, x, y, z, ch, order, stone, stone2);
  const c = o.cella, cw = l(c.W), cl = l(c.L), cc = cz + l(c.dz || 0), pd = l(c.porch || 0), cf = cc + cl / 2;
  i.box(cx, y, cc, cw, cl, ch, stone, U.ashlar, stone2);
  Fh(i, cx, y + .01, cf + .02, cw * .3, ch * .74, dark);
  if (pd) {
    for (const s of [-1, 1]) i.box(cx + s * (cw / 2 - l(.6)), y, cf + pd / 2, l(1.2), pd, ch, stone, U.ashlar, stone2); // antae
    const n = c.front || 2;
    for (let k = 0; k < n; k++) mhOrderColumn(i, cx - cw / 2 + (k + 1) * cw / (n + 1), y, cf + pd - r0, ch, order, stone, stone2);
  }
  const eh = ch * (order === 'doric' ? .32 : .24), rw = o.fallen ? cw + l(1.2) : W, rl = o.fallen ? cl + pd + l(1.2) : L, rz = o.fallen ? cc + pd / 2 : cz;
  i.box(cx, y + ch, rz, rw, rl, eh, stone, U.ashlar, stone2);
  i.under(cx, y + ch, rz, rw, rl, stone2.map(v => v * .85), U.ashlar);
  i.box(cx, y + ch + eh, rz, rw + l(.7), rl + l(.7), l(.35), stone2, U.ashlar);
  const rise = rw / 2 * Math.tan((o.pitch || 14) * Math.PI / 180);
  mhGable(i, cx, y + ch + eh + l(.35), rz, rw + l(.7), rl + l(.7), rise, roof, stone);
  return {top: y + ch + eh + l(.35) + rise, floor: y, cols, cella: {x: cx, z: cc, w: cw, l: cl, front: cf, porch: pd}, r0};
}

// Hatra: the Great Iwans in the western court of the sanctuary of the Sun god. Built at the origin with the
// facade along x and looking toward +z; the caller turns it to look east. From the south: the southern unit
// (great iwan between two small two-storeyed ones), the northern unit, and the later pair of iwans beside it.
// The square temple behind the south iwan is the one usually given to Shamash/Maran. Heights estimated.
function mhHatraIwans(i, t) {
  const D = MH_LANDMARK_DIMS2.hatra, st = Ee('#d8c08f'), st2 = Ee('#c6ab7a'), lite = Ee('#e7d4aa'), dark = Ee('#2b241d'), shade = Ee('#8d7a5c');
  const G = D.great, S = D.small, H = D.H, gs = H - 4.4 - G / 2, ss = 4.6, mc = l(-15.25), nc = l(41.05), H2 = 18.5;
  const main = [[-32.55, S, ss], [-19.15, G, gs], [-5.75, S, ss], [7.25, S, ss], [20.65, G, gs], [34.05, S, ss]];
  const north = [[-7.75, 9, 8.6], [4.75, 9, 8.6]];
  i.box(l(-.05), t - .04, l(4), l(116), l(8), l(.5) + .04, st2, U.ashlar, lite);                       // paved terrace before the facade
  const y = t + l(.5);
  mhArchWall(i, mc, y, l(-15), 82.1, H, 30, main, st, U.ashlar, st2);
  mhArchWall(i, nc, y, l(-11), 30.5, H2, 22, north, st, U.ashlar, st2);
  for (const [off, span, sp] of main) {                                                                // the back walls of the halls
    const deep = span > 10 ? 28.5 : 11;
    i.box(mc + l(off), y, l(-deep), l(span) + .05, l(1.5), l(sp + span / 2), shade, U.ashlar);
    if (span > 10) Fh(i, mc + l(off), y + .01, l(-deep + .76), l(2.6), l(5.2), dark);
    mhArchRim(i, mc + l(off), y, l(.12), span, sp, lite, span > 10 ? .62 : .4);
    if (span < 10) { mhArchPatch(i, mc + l(off), y, l(.03), 3.4, H * .46, H * .56, dark); mhArchRim(i, mc + l(off), y, l(.1), 3.4, H * .56, lite, .32); }
  }
  for (const [off, span, sp] of north) { i.box(nc + l(off), y, l(-20), l(span) + .05, l(1.5), l(sp + span / 2), shade, U.ashlar); mhArchRim(i, nc + l(off), y, l(.12), span, sp, lite, .5); }
  // engaged columns in two storeys on the piers
  for (const off of [-38.05, -28.3, -10, -1.25, 2.75, 11.5, 29.8, 38.8]) {
    const x = mc + l(off), h1 = l(H * .47), h2 = l(H * .36);
    i.box(x, y, l(.2), l(2.0), l(1.3), l(1.3), st2, U.ashlar);
    i.cylinder(x, y + l(1.3), l(.1), l(.72), l(.64), h1 - l(1.3), 12, st, 0, U.ashlar);
    i.box(x, y + h1, l(.25), l(1.9), l(1.3), l(.7), lite, U.ashlar);
    i.cylinder(x, y + h1 + l(.7), l(.05), l(.58), l(.5), h2, 12, st, 0, U.ashlar);
    i.box(x, y + h1 + l(.7) + h2, l(.2), l(1.6), l(1.2), l(.6), lite, U.ashlar);
  }
  for (const off of [-12.6, -1.5, 9.6]) { i.cylinder(nc + l(off), y, l(.1), l(.6), l(.52), l(H2 * .72), 12, st, 0, U.ashlar); i.box(nc + l(off), y + l(H2 * .72), l(.2), l(1.6), l(1.2), l(.6), lite, U.ashlar); }
  i.box(mc, y + l(H), l(-14.6), l(83.3), l(31.4), l(.9), lite, U.ashlar, st2);                            // cornices
  i.box(nc, y + l(H2), l(-10.6), l(31.7), l(23.2), l(.8), lite, U.ashlar, st2);
  // the square temple behind the southern great iwan, with its surrounding corridor
  const sx = mc + l(-19.15);
  i.box(sx, y, l(-30 - 15.5), l(31), l(31), l(11), st2, U.ashlar, st);
  i.box(sx, y + l(11), l(-30 - 15.5), l(17), l(17), l(7.5), st, U.ashlar, st2);
  i.box(sx, y + l(18.5), l(-30 - 15.5), l(18), l(18), l(.7), lite, U.ashlar);
  return {height: l(H + 1.4)};
}

// Jebel Barkal: the flat-topped mountain with its sheer river cliff and free-standing pinnacle, the great
// temple of Amun (B 500) at its foot, and the pyramids to the west. ax = x of the temple axis; z0 = its front.
function mhJebelBarkal(i, t, ax, z0) {
  const D = MH_LANDMARK_DIMS2.barkal, rock = Ee('#b48659'), rock2 = Ee('#9f764e'), scree = Ee('#c59d6f'), cap = Ee('#a67d54');
  const H = l(D.H), ch = l(D.cliff), W = l(D.cliffL), dep = l(D.depth), zc = z0 - l(D.templeL) - l(14), mx = ax - l(35), mz = zc - dep / 2;
  // outline of the mountain top (sheer and nearly straight on the river side, +z)
  const n = 16, top = [], foot = [], skirt = [];
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), j = .9 + Jt(k, 5) * .18;
    const sq = Math.pow(Math.abs(c), .45) * Math.sign(c), sz = Math.pow(Math.abs(s), .45) * Math.sign(s);   // squarish plan
    const x = sq * W / 2 * j, z = sz * dep / 2 * (s > 0 ? 1 : j);
    const out = s > .5 ? l(5) : l(26) + Jt(k, 9) * l(22);                                                   // little scree under the river cliff
    top.push([x, z]); foot.push([x + c * out * .35, z + s * out * .35]); skirt.push([x + c * (out * 2.6 + l(18)), z + s * (out * 2.2 + l(10))]);
  }
  i.ring(mx, t - .3, mz, skirt, foot, H - ch + .3, scree, {mat: U.rubble, cap: false, center: [mx, t, mz]});
  i.ring(mx, t + H - ch - l(1), mz, foot, top, ch + l(1), rock, {mat: U.bedrock, capCol: cap, capMat: U.rubble, shade: k => .9 + Jt(k, 3) * .16, center: [mx, t + H / 2, mz]});
  for (let k = 0; k < 10; k++) {                                                                            // buttresses and clefts of the river face
    const x = mx - W * .43 + k * W * .095 + (Jt(k, 2) - .5) * l(16), w = l(8 + Jt(k, 4) * 24), h = ch * (.3 + Jt(k, 6) * .68);
    i.frustum(x, t + H - ch - l(2), zc + l(.5) + Jt(k, 8) * l(2.5), w, l(7 + Jt(k, 3) * 5), w * (.5 + Jt(k, 5) * .4), l(2.5), h, k % 3 ? rock : rock2, U.bedrock);
  }
  i.frustum(mx, t - .2, zc + l(4), W * .96, l(34), W * .9, l(6), H - ch + l(3), scree, U.rubble);            // fallen rock along the foot of the cliff
  // the pinnacle at the south corner: a free column of rock whose head recalls a rearing cobra with a tall crown
  const px = mx - W / 2 + l(10), pz = zc + l(13), ph = l(D.pinnacle), poly = (rx, rz, tw = 0) => Array.from({length: 7}, (_, k) => [Math.cos(k / 7 * 6.283 + tw) * l(rx), Math.sin(k / 7 * 6.283 + tw) * l(rz)]);
  i.ring(px, t - .2, pz, poly(22, 17), poly(11, 9), ph * .22 + .2, scree, {mat: U.rubble, cap: false});
  i.ring(px, t + ph * .18, pz, poly(11, 9), poly(7.5, 6.5, .2), ph * .5, rock, {mat: U.bedrock, cap: false});
  i.ring(px, t + ph * .68, pz, poly(7.5, 6.5, .2), poly(5.2, 4.8, .3), ph * .1, rock2, {mat: U.bedrock, cap: false});
  i.ring(px, t + ph * .78, pz + l(1.2), poly(6.6, 5.6, .3), poly(5.4, 4.6, .4), ph * .12, rock, {mat: U.bedrock});
  i.ring(px, t + ph * .9, pz + l(.6), poly(4.2, 3.6, .4), poly(1.6, 1.4, .5), ph * .1, rock, {mat: U.bedrock});
  // the great temple of Amun: two pylons and courts, the hypostyle hall and the sanctuaries against the mountain
  const model = {name: 'ジェベル・バルカルのアメン大神殿', stone: '#c9a67c', stone2: '#b28d64', capital: '#d6b88e',
    pylon: {w: D.templeW, h: 15, t: 7, gate: 6.5, batter: 3},
    court: {L: 46, W: 40, cols: 9, colH: 8.5, colR: 1.0, kind: 'bud', wallH: 8},
    pylon2: {w: 40, h: 13, t: 6, gate: 5.5},
    hall: {W: 36, D: 42, H: 11, nx: 8, nz: 8, colH: 9, colR: 1.1, kind: 'bud'},
    inner: [{W: 32, D: 22, H: 9}, {W: 26, D: 33, H: 8}]};
  mhXf(i, ax, z0, 0, q => Jy(q, 0, t, 0, model));
  // rams of Amun before the first pylon (brought from Soleb)
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = ax + s * l(5), z = z0 + l(5 + k * 5);
    i.box(x, t, z, l(1.3), l(2.8), l(.9), rock2, U.ashlar); i.box(x, t + l(.9), z, l(.95), l(2.2), l(.9), Ee('#6b6660'), U.dark); i.box(x, t + l(1.6), z + l(.9), l(.8), l(.8), l(.7), Ee('#6b6660'), U.dark); }
  // the royal pyramids west of the mountain (3rd–1st century BC)
  const wx = mx - W / 2 - l(150);
  mhMeroePyramids(i, t, [[wx, zc - l(40), 12.5], [wx - l(22), zc - l(52), 11], [wx + l(4), zc - l(70), 12], [wx - l(30), zc - l(82), 10.5], [wx - l(8), zc - l(100), 11.5], [wx - l(46), zc - l(64), 9], [wx - l(60), zc - l(96), 9.5], [wx + l(20), zc - l(112), 8.5]]);
  return {height: H};
}

// Pergamon: the Great Altar. Built at the origin with the stair toward +z; the caller turns it to the west.
function mhPergamonAltar(i, t) {
  const D = MH_LANDMARK_DIMS2.pergamon, m = Ee('#ece6d8'), m2 = Ee('#d9d1bf'), band = Ee('#cdc5b3'), dark = Ee('#2b2520');
  const W = l(D.W), Dz = l(D.D), sw = l(D.stair), sh = l(.24), st = l(.4);
  for (let k = 0; k < 5; k++) i.box(0, t + k * sh - (k ? 0 : .04), 0, W - 2 * st * k, Dz - 2 * st * k, sh + (k ? 0 : .04), k % 2 ? m : m2, U.ashlar);
  const y0 = t + 5 * sh, W1 = W - 2 * st * 4 - l(.6), D1 = Dz - 2 * st * 4 - l(.6), sd = l(9), wing = (W1 - sw) / 2;
  const socle = l(1.0), fr = l(D.frieze), corn = l(.45), ph = socle + fr + corn, y1 = y0 + ph;
  const parts = [[0, -sd / 2, W1, D1 - sd], [-(sw + wing) / 2, D1 / 2 - sd / 2, wing, sd], [(sw + wing) / 2, D1 / 2 - sd / 2, wing, sd]];
  for (const [x, z, w, d] of parts) {
    i.box(x, y0, z, w, d, socle, m2, U.ashlar);
    i.box(x, y0 + socle, z, w - l(.3), d - l(.3), fr, band, U.ashlar);
    i.box(x, y0 + socle + fr, z, w + l(.3), d + l(.3), corn, m, U.ashlar, m2);
  }
  for (let k = 0; k < 24; k++) i.box(0, y0 - .01, D1 / 2 - sd * (k + .5) / 24, sw, sd / 24 + .01, ph * (k + 1) / 24 + .01, k % 2 ? m : m2, U.ashlar);
  // the frieze of gods and giants round the base (2.30 m high), in high relief
  const yf = y0 + socle, fo = {raised: true, wear: .5, depth: .03};
  mhReliefFace(i, 'battle', 0, yf, -D1 / 2 + l(.14), -D1 / 2 + l(.14), W1 - l(.5), W1 - l(.5), fr, {...fo, seed: 11}, -1, 'z', [0, .02, 1, .98]);
  for (const s of [-1, 1]) {
    mhReliefFace(i, 'battle', 0, yf, s * (W1 / 2 - l(.14)), s * (W1 / 2 - l(.14)), D1 - l(.5), D1 - l(.5), fr, {...fo, seed: 13 + s}, s, 'x', [0, .02, 1, .98]);
    mhReliefFace(i, 'battle', s * (sw + wing) / 2, yf, D1 / 2 - l(.14), D1 / 2 - l(.14), wing - l(.5), wing - l(.5), fr, {...fo, seed: 17 + s}, 1, 'z', [0, .02, 1, .98]);
  }
  // the Ionic colonnade round the court of the altar
  const e = l(.55), ch = l(2.9), bay = l(1.408), eh = l(.85), cols = [];
  const run = (x0, z0, x1, z1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / bay)); for (let k = 0; k <= n; k++) cols.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n]); };
  run(-W1 / 2 + e, -D1 / 2 + e, W1 / 2 - e, -D1 / 2 + e);
  for (const s of [-1, 1]) { run(s * (W1 / 2 - e), -D1 / 2 + e + bay, s * (W1 / 2 - e), D1 / 2 - e); run(s * (sw / 2 + e), D1 / 2 - e, s * (W1 / 2 - e - bay), D1 / 2 - e); run(s * (sw / 2 + e), D1 / 2 - e - bay, s * (sw / 2 + e), D1 / 2 - sd); }
  run(-sw / 2 + e + bay, D1 / 2 - sd - l(.4), sw / 2 - e - bay, D1 / 2 - sd - l(.4));
  for (const [x, z] of cols) mhOrderColumn(i, x, y1, z, ch, 'ionic', m, m2, 8);
  const wallIn = l(2.7), roofs = [[0, -D1 / 2 + wallIn / 2, W1, wallIn], [-(W1 - wallIn) / 2, 0, wallIn, D1], [(W1 - wallIn) / 2, 0, wallIn, D1],
    [-(sw + wing) / 2, D1 / 2 - sd / 2, wing, sd], [(sw + wing) / 2, D1 / 2 - sd / 2, wing, sd], [0, D1 / 2 - sd - l(1.2), sw, l(2.4)]];
  for (const [x, z, w, d] of roofs) { i.box(x, y1 + ch, z, w + l(.3), d + l(.3), eh, m, U.ashlar, m2); i.under(x, y1 + ch, z, w, d, m2.map(v => v * .82), U.ashlar); }
  i.box(0, y1, -D1 / 2 + wallIn, W1 - 2 * wallIn, l(.6), ch, m2, U.ashlar);                                  // walls of the court (inner frieze of Telephos)
  for (const s of [-1, 1]) i.box(s * (W1 / 2 - wallIn), y1, -sd / 2, l(.6), D1 - sd - 2 * wallIn + l(4), ch, m2, U.ashlar);
  i.box(0, y1, -l(5), l(8), l(4), l(1.9), m, U.ashlar, m2);                                                  // the altar of sacrifice
  return {height: l(D.H)};
}

// Ankyra: temple of Augustus and Rome on its podium; front toward +z (the caller turns it to the south-west).
// The Greek version of the deeds of Augustus runs along the outer face of the south-east wall (21 m x 1.38 m,
// nineteen columns); the Latin stands on both walls inside the porch (about 4 m x 2.70 m each).
function mhAnkyraTemple(i, t) {
  const D = MH_LANDMARK_DIMS2.ankyra;
  const r = mhPeripteral(i, 0, t, 0, {W: D.W, L: D.L, colH: D.colH, nx: D.nx, nz: D.nz, order: 'corinthian', podium: D.podium, steps: D.steps,
    col: '#e7e0d0', pitch: 15, cella: {W: 12.8, L: 30, dz: -2.5, porch: 6.5, front: 4}});
  const c = r.cella, y = r.floor + l(2.6);
  mhReliefFace(i, 'inscription', c.z - l(1), y, c.x + c.w / 2 + .03, c.x + c.w / 2 + .03, l(21), l(21), l(1.38), {text: 'resgestaeGreek', columns: 19, wear: .3, seed: 5, ppm: 150}, 1, 'x', [0, 0, 1, 1]);
  for (const s of [-1, 1]) mhReliefFace(i, 'inscription', c.front + c.porch / 2, r.floor + l(2.2), c.x - s * (c.w / 2 - l(1.23)), c.x - s * (c.w / 2 - l(1.23)), l(4), l(4), l(2.7), {text: s < 0 ? 'resgestaeLatin1' : 'resgestaeLatin2', columns: 3, wear: .3, seed: 7 + s, ppm: 190}, s, 'x', [0, 0, 1, 1]);
  return {height: r.top - t};
}

// Damascus: the inner enclosure of Jupiter Damascenus, raised above the outer court, with a tower at each
// corner and the columned gate with a central arch on the east. cx, cz = its middle; long axis east–west.
function mhDamascusJupiter(i, t, cx, cz) {
  const D = MH_LANDMARK_DIMS2.damascus, st = Ee('#ddd0b4'), st2 = Ee('#c9ba9a'), lite = Ee('#ece3cd'), dark = Ee('#2a241f');
  const W = l(D.W), Dz = l(D.D), lift = l(D.lift), wh = l(D.wallH), th = l(2.2), y = t + lift;
  i.box(cx, t - .05, cz, W + l(1), Dz + l(1), lift + .05, st2, U.ashlar, Ee('#d2c6aa'));
  for (const s of [-1, 1]) { i.box(cx, y, cz + s * (Dz / 2 - th / 2), W, th, wh, st, U.ashlar, st2); i.box(cx + s * (W / 2 - th / 2), y, cz, th, Dz, wh, st, U.ashlar, st2); }
  for (const s of [-1, 1]) {                                                                                  // pilasters and cornice of the long walls
    for (let k = 1; k < 26; k++) i.box(cx - W / 2 + k * W / 26, t, cz + s * (Dz / 2 + l(.55)), l(1.3), l(.5), lift + wh, lite, U.ashlar);
    i.box(cx, y + wh, cz + s * (Dz / 2 - th / 2), W + l(.8), th + l(1.4), l(.8), lite, U.ashlar, st2);
    i.box(cx + s * (W / 2 - th / 2), y + wh, cz, th + l(1.4), Dz + l(.8), l(.8), lite, U.ashlar, st2);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {                                                       // corner towers
    const x = cx + sx * (W / 2 - l(5.5)), z = cz + sz * (Dz / 2 - l(5.5)), h = lift + l(D.towerH);
    i.box(x, t - .05, z, l(13), l(13), h + .05, st, U.ashlar, st2); i.box(x, t + h, z, l(13.8), l(13.8), l(.9), lite, U.ashlar, st2);
    i.quad([x + sx * l(6.52), y + l(13), z - l(.7)], [x + sx * l(6.52), y + l(13), z + l(.7)], [x + sx * l(6.52), y + l(15.4), z + l(.7)], [x + sx * l(6.52), y + l(15.4), z - l(.7)], dark, [x, y, z], U.dark);
    i.quad([x - l(.7), y + l(13), z + sz * l(6.52)], [x + l(.7), y + l(13), z + sz * l(6.52)], [x + l(.7), y + l(15.4), z + sz * l(6.52)], [x - l(.7), y + l(15.4), z + sz * l(6.52)], dark, [x, y, z], U.dark);
  }
  // the gate: three doors, six columns before them carrying an entablature that rises in an arch over the middle
  const gate = (q, colH, wide) => {
    const w = l(wide), run = l(9), pd = l(7.5), xs = [-.45, -.28, -.115, .115, .28, .45].map(v => v * w);
    q.box(0, t - .05, pd / 2, w + l(2), pd, lift + .05, st2, U.ashlar, lite);
    for (let k = 0; k < 15; k++) q.box(0, t - .05, pd + run * (k + .5) / 15, w, run / 15 + .01, lift * (15 - k) / 15 + .05, k % 2 ? st : st2, U.ashlar);
    q.box(0, y, l(-.6), w * .86, l(3.4), wh + l(3), st, U.ashlar, st2);
    Fh(q, 0, y + .01, l(1.12), l(5.2), l(9.5), dark); for (const s of [-1, 1]) Fh(q, s * w * .28, y + .01, l(1.12), l(3), l(6.2), dark);
    for (const x of xs) mhOrderColumn(q, x, y, pd - l(1.2), l(colH), 'corinthian', lite, st2);
    const span = (xs[3] - xs[2]) / l(1);
    mhArchWall(q, 0, y + l(colH), pd - l(1.2), wide * .96, span / 2 + 2.6, 1.7, [[0, span, 0]], lite, U.ashlar, st2);
    mhArchRim(q, 0, y + l(colH), pd - l(.3), span, 0, st2, .5);
    const top = y + l(colH + span / 2 + 2.6);
    q.box(0, top, pd / 2 - l(.3), w * .96 + l(.8), pd + l(.6), l(.5), lite, U.ashlar);
    mhGable(q, 0, top + l(.5), pd / 2 - l(.3), w * .96 + l(.8), pd + l(.6), w * .48 * Math.tan(20 * Math.PI / 180), Ee('#a8573d'), lite);
  };
  mhXf(i, cx + W / 2, cz, -Math.PI / 2, q => gate(q, 12.5, 32));
  mhXf(i, cx - W / 2, cz, Math.PI / 2, q => gate(q, 11, 26));
  for (const dx of [-1, 0, 1]) Fh(i, cx + dx * l(7), y + .01, cz + Dz / 2 + .03, l(dx ? 2.6 : 4.2), l(dx ? 5 : 7.5), dark);   // the triple door of the south wall
  for (let k = 0; k < 12; k++) i.box(cx, t - .05, cz + Dz / 2 + l(.5) + l(6) * (k + .5) / 12, l(24), l(.5) + .01, lift * (12 - k) / 12 + .05, k % 2 ? st : st2, U.ashlar);
  // the temple in the middle of the court, facing east (its form is not preserved: estimated)
  mhXf(i, cx - l(10), cz, -Math.PI / 2, q => mhPeripteral(q, 0, y, 0, {W: 24, L: 42, colH: 13.5, nx: 6, nz: 11, order: 'corinthian', podium: 3, steps: 10, col: '#e6dcc4', cella: {W: 14, L: 27, dz: -3, porch: 5.5, front: 2}}));
  i.box(cx + l(34), y, cz, l(7), l(7), l(2.4), st2, U.ashlar, lite);                                           // altar before the temple
  return {height: lift + l(D.towerH)};
}

// Cyrene: the temple of Zeus as it stood after 115 — the hall rebuilt, the outer columns lying where they
// fell, each outward from its place. Built at the origin with the front toward +z (the caller turns it east).
function mhCyreneZeus(i, t) {
  const D = MH_LANDMARK_DIMS2.cyrene, col = '#d8c9a4', st = Ee(col, .94);
  const r = mhPeripteral(i, 0, t, 0, {W: D.W, L: D.L, colH: D.colH, nx: D.nx, nz: D.nz, order: 'doric', steps: 3, stepH: .5, fallen: true, col, pitch: 13,
    cella: {W: 17.5, L: 44, dz: -3, porch: 6, front: 2}});
  const R = l(D.colH) / 10.5, drum = l(D.colH) / 5;
  r.cols.forEach(([x, z, sx, sz], k) => {
    let dx = sx, dz = sz; if (dx && dz) { if (k % 2) dx = 0; else dz = 0; }
    const a = Math.atan2(dz, dx) + (Jt(k, 7) - .5) * .28, ux = Math.cos(a), uz = Math.sin(a);
    let s = (dx ? l(D.W) / 2 - Math.abs(x) : l(D.L) / 2 - Math.abs(z)) + l(1.7);
    for (let q = 0; q < 5; q++) { const side = (Jt(k + q * 3, 11) - .5) * l(.7);
      mhLyingDrum(i, x + ux * s - uz * side, t - .03, z + uz * s + ux * side, ux, uz, drum * .95, R * (1 - q * .035), st); s += drum + l(.12) + Jt(k * 5 + q, 3) * l(.55); }
    i.box(x + ux * (s + R * 1.2), t - .03, z + uz * (s + R * 1.2), R * 2.7, R * 2.7, R * .8, st, U.ashlar);
  });
  return {height: r.top - t};
}

// Lepcis Magna: the four-way arch of Septimius Severus at the crossing of the main streets (estimated measurements).
function mhLeptisArch(i, t) {
  const D = MH_LANDMARK_DIMS2.leptis, m = Ee('#e8e0cf'), m2 = Ee('#d6ccb6'), lime = Ee('#d9c9a4'), S = D.side, span = 5.6, sp = 5.6, body = 11.4, pier = (S - span) / 2;
  const face = q => {
    mhArchWall(q, 0, t, l(S / 2 - pier / 2), S, body, pier, [[0, span, sp]], m, U.ashlar, m2);
    mhArchRim(q, 0, t, l(S / 2 + .1), span, sp, m2, .45);
    for (const s of [-1, 1]) {
      const x = s * l(span / 2 + 1.7), z = l(S / 2 + 1.0), top = t + l(2.2 + 6.6);
      q.box(x, t - .03, z, l(1.7), l(1.7), l(2.2) + .03, m2, U.ashlar, m);                                    // pedestal
      q.cylinder(x, t + l(2.2), z, l(.5), l(.46), l(.35), 10, m, 0, U.ashlar);
      q.cylinder(x, t + l(2.55), z, l(.4), l(.34), l(5.45), 10, lime, 0, U.ashlar);
      q.cylinder(x, t + l(8.0), z, l(.34), l(.56), l(.7), 10, m, 0, U.ashlar); q.box(x, t + l(8.7), z, l(1.2), l(1.2), l(.1), m, U.ashlar);
      q.box(x, top, z - l(.35), l(2.1), l(2.6), l(1.1), m, U.ashlar, m2);                                      // the entablature block that juts out over the column
      const xo = x + s * l(1.05), xi = x - s * l(1.05), yb = top + l(1.1), h = l(3.0), zf = z + l(.95), zb = z - l(1.65), ref = [x, yb, (zf + zb) / 2];
      q.tri([xo, yb, zf], [xi, yb, zf], [xi, yb + h, zf], m, ref, U.ashlar); q.tri([xo, yb, zb], [xi, yb, zb], [xi, yb + h, zb], m, ref, U.ashlar);
      q.quad([xo, yb, zf], [xi, yb + h, zf], [xi, yb + h, zb], [xo, yb, zb], m2, ref, U.ashlar); q.quad([xi, yb, zf], [xi, yb + h, zf], [xi, yb + h, zb], [xi, yb, zb], m, ref, U.ashlar);
    }
    q.box(0, t + l(body + 1.2), l(S / 2 - .25), l(S - 3.4), l(.3), l(D.H - body - 2.4), lime, U.ashlar);       // relief panel of the attic
  };
  for (let k = 0; k < 4; k++) mhXf(i, 0, 0, k * Math.PI / 2, face);
  i.box(0, t + l(body - .6), 0, l(span + .6), l(span + .6), l(.6), m2, U.ashlar); i.under(0, t + l(body - .6), 0, l(span + .6), l(span + .6), m2.map(v => v * .8), U.ashlar);
  i.box(0, t + l(body), 0, l(S + 1), l(S + 1), l(.7), m, U.ashlar, m2);
  i.box(0, t + l(body + .7), 0, l(S - .5), l(S - .5), l(D.H - body - 1.3), m, U.ashlar, m2);
  i.box(0, t + l(D.H - .6), 0, l(S + .4), l(S + .4), l(.6), m, U.ashlar, m2);
  return {height: l(D.H)};
}

// Apamea: the colonnaded main street running north from z0 to z1; cx = middle of the roadway.
function mhApameaCardo(i, t, cx, z0, z1) {
  const D = MH_LANDMARK_DIMS2.apamea, st = Ee('#d9cdb4'), st2 = Ee('#c6b99c'), roof = Ee('#a8573d'), wall = Ee('#cfbf9f'), dark = Ee('#2f2822'), pave = Ee('#c9bea6');
  const hw = l(D.road) / 2, pw = l(D.portico), ch = l(D.colH), bay = l(D.bay), n = Math.floor((z0 - z1) / bay), L = n * bay, zm = z0 - L / 2;
  i.box(cx, t - .02, zm, 2 * hw + 2 * pw, L, .1, pave, U.ashlar);
  for (const s of [-1, 1]) {
    const x = cx + s * hw, xb = x + s * pw;
    for (let k = 0; k <= n; k++) { const z = z0 - k * bay, R = mhOrderColumn(i, x, t + .08, z, ch, 'corinthian', st, st2, 8);
      i.box(x - s * R * 1.25, t + ch * .6, z, R * 1.3, R * 1.5, R * .9, st2, U.ashlar); }                      // bracket for a statue, toward the street
    i.box(x, t + .08 + ch, zm, l(1.1), L + l(1.2), l(1.5), st, U.ashlar, st2);
    i.under(x, t + .08 + ch, zm, l(1.1), L + l(1.2), st2.map(v => v * .85), U.ashlar);
    i.quad([x, t + ch + l(1.55), z0 + .3], [x, t + ch + l(1.55), z0 - L - .3], [xb, t + ch + l(2.9), z0 - L - .3], [xb, t + ch + l(2.9), z0 + .3], roof, [x + s * pw / 2, t, zm], U.brick);
    i.box(xb + s * l(.6), t - .05, zm, l(1.2), L + l(1.2), ch + l(2.9), wall, U.ashlar, st2);
    for (let k = 0; k < n; k += 2) { const z = z0 - (k + .5) * bay;
      i.quad([xb - s * .02, t + .08, z - l(.9)], [xb - s * .02, t + .08, z + l(.9)], [xb - s * .02, t + l(3.2), z + l(.9)], [xb - s * .02, t + l(3.2), z - l(.9)], dark, [xb + s * 3, t, z], U.dark); }
  }
  return {height: ch + l(2.9)};
}

// Changes the colours of everything added to the mesh since "from" (an index into its colour list).
function mhTint(b, from, fn) { for (let j = from; j < b.c.length; j += 3) { const c = fn(b.c[j], b.c[j + 1], b.c[j + 2]); b.c[j] = c[0]; b.c[j + 1] = c[1]; b.c[j + 2] = c[2]; } }
// Bostra: the theatre, built of the black basalt of the Hauran; its stage columns stay pale.
function mhBostraTheatre(i, t) {
  const from = i.c.length, r = Xy(i, 0, t, 0), keep = [Ee('#ece6da'), Ee('#9b8a86'), Ee('#2f2a24')];
  mhTint(i, from, (r0, g, b) => keep.some(k => Math.abs(k[0] - r0) + Math.abs(k[1] - g) + Math.abs(k[2] - b) < .004) ? [r0, g, b] : [r0 * .5 + .02, g * .51 + .02, b * .56 + .025]);
  return r;
}
