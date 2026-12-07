// Mecca before Islam: the valley at real scale (2026-12-07).
// Nothing here rests on excavation. The sanctuary follows al-Azraqi (9th century) as summarised by K. A. C. Creswell,
// "The Ka'ba in A.D. 608", Archaeologia 94 (1951): before the Quraysh rebuilt it, a roofless enclosure of rough stone laid
// dry, 9 cubits high (about 4.5 m; Ibn Hisham says "a little higher than a man"), its sides NE 32, NW 22, SW 31, SE 20
// cubits (a cubit taken as 0.5 m, as Creswell does). Estimates of the game: the thickness and batter of the wall, the
// doorway (placed in the north-east side near the east corner, where the door is later) with its lintel, the dark stone
// in the east corner and its height, the bearing of the long axis (as the later building: north-west to south-east), the
// unworked standing stones, the tents of goat hair, the camp. The hills are a sketch of the real relief, not a survey:
// Abu Qubays east of the sanctuary, Qu'ayqi'an to the west and north-west, lower hills closing the valley.
const MH_MECCA = {cubit: .5, ne: 32, nw: 22, sw: 31, se: 20, high: 9, rot: 57 * Math.PI / 180, wall0: 1.3, wall1: .9,
  door: {fromCorner: 2.2, w: 1.4, h: 2.0}, stoneY: 1.1, south: 52};
// The ground of the Hijaz: pale gravel in the valley, dark rock on the hills, no fields, no palms, thorn bushes and boulders.
function mhHijazBiome(base, tone) {
  const e = {...base, label: 'hijaz', key: 'cataract', sand: '#cbb38d', soil: '#a38c69', rock: '#6b5d53', greens: ['#7d7a55'], relief: .8, dunes: !1, ridge: 0,
    fertile: 0, fields: 0, palms: 0, houses: 0, reeds: 0, shrubs: .3, rocks: 1, boulders: .45, haze: .8, cloud: .05};
  return {...e, sandL: tone(e.sand), soilL: tone(e.soil), rockL: tone(e.rock), greensL: e.greens.map(tone), wheatL: tone(e.wheat), fallowL: tone(e.fallow), shallowL: tone(e.shallow), deepL: tone(e.deep)};
}
// The hills as lifts of the ground; metres from the sanctuary, x east, z south: [x, z, rx, rz, height, slope width].
function mhMeccaHills(kx, kz) {
  const out = [], hill = (x, z, rx, rz, h, soft) => out.push({kind: 'ellipse', x: kx + l(x), z: kz + l(z), rx: l(rx), rz: l(rz), lift: l(h), soft: l(soft)});
  const main = [
    [420, 30, 190, 320, 55, 120], [455, 20, 130, 220, 40, 90], [475, 0, 70, 120, 28, 60],            // Abu Qubays, east
    [650, 330, 240, 260, 80, 140], [690, 350, 150, 160, 55, 100],                                    // Khandama, behind it to the south-east
    [-440, -110, 200, 360, 55, 115], [-480, -130, 135, 250, 45, 90], [-505, -150, 70, 125, 30, 60],  // Qu'ayqi'an, west and north-west
    [-360, 330, 190, 190, 50, 110], [-390, 350, 110, 110, 30, 70],                                   // the hill to the south-west (Jabal 'Umar)
    [-120, -640, 230, 170, 55, 110], [-140, -670, 130, 100, 30, 70],                                 // the head of the valley, north (al-Hajun)
    [430, -420, 190, 210, 60, 110], [460, -440, 110, 120, 35, 70],                                   // north-east
    [120, 790, 250, 170, 65, 120]];                                                                  // the lower valley turns away south-west
  for (const m of main) hill(m[0], m[1], m[2], m[3], m[4] * .85, m[5]);
  for (let k = 0; k < 64; k++) {                                                                     // spurs and knolls on their flanks
    const m = main[Math.floor(Jt(k, 31) * main.length)], a = Jt(k, 33) * 6.2832, d = .25 + Jt(k, 35) * .75, r = 18 + Jt(k, 37) * 34;
    hill(m[0] + Math.cos(a) * m[2] * d, m[1] + Math.sin(a) * m[3] * d, r, r * (.7 + Jt(k, 39) * .7), 4 + Jt(k, 41) * 9, 14 + Jt(k, 43) * 16);
  }
  return out;
}
// A wall of rough stones laid dry, along +x from 0 to len, its outer face on z = 0 and its body toward +z.
// t0, t1 = thickness below and above; door = {a, b, h}: a doorway from a to b, h high, under one long slab.
function mhDryStoneWall(i, len, y, h, t0, t1, seed, door) {
  const cols = ['#9a8b78', '#8a7c6b', '#a39480', '#7c6f61', '#93846f'].map(c => Ee(c)), core = Ee('#3a332d'), zc = t0 / 2, e0 = l(.05), e1 = len - l(.05), c0 = l(.4), c1 = len - l(.4);
  for (const [a, b, y0, hh] of door ? [[c0, door.a, y, h], [door.b, c1, y, h], [door.a, door.b, y + door.h, h - door.h]] : [[c0, c1, y, h]])
    if (b > a && hh > 0) i.box((a + b) / 2, y0, zc, b - a, t1 * .7, hh * .93, core, U.dark);                 // the dark heart seen in the joints
  let yy = y, row = 0, n = 0;
  while (yy < y + h - l(.08)) {
    let ch = l(.22 + .26 * Jt(row, seed)); const last = yy + ch > y + h - l(.2); if (last) ch = y + h - yy;
    const t = t0 + (t1 - t0) * (yy - y) / h, cut = door && yy < y + door.h;
    let x = e0 - l(.5 * Jt(row * 7, seed + 1));
    while (x < e1) {
      const r = Jt(n, seed + 2), w = l(.3 + .85 * r * r); n++;
      let a = Math.max(x, e0), b = Math.min(x + w, e1); x += w;
      if (cut && b > door.a && a < door.b) { if (a < door.a) b = door.a; else if (b > door.b) a = door.b; else continue; }
      if (b - a < l(.1)) continue;
      for (const s of [-1, 1]) {
        if (last && Jt(n, seed + 16 + s) < .12) continue;                                                   // the top is ragged: a stone missing here and there
        const d = t * (.42 + .14 * Jt(n, seed + 4 + s)), proud = l(.07) * (Jt(n, seed + 6 + s) - .4), hh = ch * (last ? .45 + .55 * Jt(n, seed + 8 + s) : .82 + .16 * Jt(n, seed + 8 + s));
        const tone = .9 + .18 * Jt(n, seed + 12 + s), col = cols[Math.floor(Jt(n, seed + 10 + s) * cols.length)].map(v => v * tone);
        i.frustum((a + b) / 2, yy, zc + s * (t / 2 - d / 2 + proud), (b - a) * .98, d, (b - a) * (.76 + .18 * Jt(n, seed + 14 + s)), d * .88, hh, col, U.rubble, col.map(v => v * 1.05));
      }
    }
    yy += ch; row++;
  }
  if (door) i.box((door.a + door.b) / 2, y + door.h - l(.03), zc, door.b - door.a + l(1), t0 + l(.06), l(.36), cols[3], U.rubble, cols[1]);
}
// An unworked stone set upright.
function mhStandingStone(i, x, y, z, h, w, seed) {
  const d = w * (.45 + .3 * Jt(seed, 5)), col = Ee(['#8a7c6b', '#93846f', '#7c6f61'][seed % 3]), lean = (Jt(seed, 3) - .5) * .14 * h;
  mhXf(i, x, z, Jt(seed, 9) * 3.14, b => {
    b.frustum(0, y - l(.15), 0, w * 1.06, d * 1.06, w, d * .96, h * .45 + l(.15), col, U.rubble, col);
    b.frustum(lean * .4, y + h * .45, 0, w, d * .96, w * .82, d * .8, h * .35, col.map(v => v * .96), U.rubble, col);
    b.frustum(lean, y + h * .8, 0, w * .82, d * .8, w * .42, d * .46, h * .2, col.map(v => v * 1.03), U.rubble, col.map(v => v * 1.07));
  });
}
// The sanctuary, its centre at (cx, cz), standing on y.
function mhMeccaSanctuary(i, y, cx, cz) {
  const D = MH_MECCA, q = D.cubit, ne = l(D.ne * q), nw = l(D.nw * q), sw = l(D.sw * q), se = l(D.se * q), h = l(D.high * q), t0 = l(D.wall0), t1 = l(D.wall1);
  // corners in the frame of the building: x along the long axis toward the south-east, -z toward the north-east
  const N = [-ne / 2, -nw / 2], E = [ne / 2, -se / 2], S = [sw / 2, se / 2], W = [-sw / 2, nw / 2];
  mhXf(i, cx, cz, D.rot, b => {
    [[N, E, 11, true], [E, S, 23, false], [S, W, 37, false], [W, N, 51, false]].forEach(([A, B, seed, doorHere]) => {
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      mhXf(b, A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]), w => mhDryStoneWall(w, len, y, h, t0, t1, seed,
        doorHere ? {a: len - l(D.door.fromCorner + D.door.w), b: len - l(D.door.fromCorner), h: l(D.door.h)} : null));
    });
    // the dark stone in the east corner
    b.cylinder(E[0] - l(.04), y + l(D.stoneY - .13), E[1] + l(.04), l(.17), l(.15), l(.26), 9, Ee('#15110f'), .3, U.dark, Ee('#1c1714'));
  });
  // standing stones before the north-east side (estimate)
  const c = Math.cos(D.rot), s = Math.sin(D.rot), at = (u, v) => [cx + u * c - v * s, cz + u * s + v * c];
  [[-3, -13, 1.5, .62], [1.5, -15.5, 1.1, .5], [5.5, -12.5, 1.7, .66], [8.5, -16, .9, .48], [-7, -15.5, 1.2, .55], [11.5, -11, 1.0, .46], [3, -19.5, 1.3, .6]]
    .forEach(([u, v, hh, w], k) => { const [x, z] = at(l(u), l(v)); mhStandingStone(i, x, y + .03, z, l(hh), l(w), k + 3); });
  return {height: h, prim: null};
}
// A tent of black goat-hair cloth (its form is an estimate): three centre poles, the roof cloth in long strips sagging
// between them, a back wall and two end walls hanging to the ground, the front open. L along x, D across; s = 1 opens toward +z.
function mhGoatHairTent(i, R, cx, y, cz, L, D, s, seed) {
  const hc = l(2.05), hf = l(1.6), hb = l(1.25), nx = 12, nz = 6, grid = [], dark = Ee('#16120f'), wood = Ee('#5b4632'), rope = Ee('#8a7556');
  const strip = [Ee('#2b2521'), Ee('#211c19'), Ee('#352d27'), Ee('#4d4337')];
  const H = (u, v) => y + (v < .5 ? hb + (hc - hb) * v * 2 : hc + (hf - hc) * (v - .5) * 2) - l(.15) * Math.sin(u * Math.PI * 2) ** 2 * (1 - Math.abs(v - .5)) - l(.08) * Math.sin(v * Math.PI * 2) ** 2 - l(.28) * Math.abs(u * 2 - 1) ** 3;
  const P = (u, v) => [cx + (u - .5) * L, H(u, v), cz + s * (v - .5) * D];
  for (let j = 0; j <= nz; j++) { const row = []; for (let k = 0; k <= nx; k++) row.push(P(k / nx, j / nz)); grid.push(row); }
  const lighter = Math.floor(Jt(seed, 3) * nz);
  R.skin(grid, strip[0], {open: true, inside: [cx, y - 30, cz], cell: j => strip[j === lighter ? 3 : (j + seed) % 3], rough: l(.02), grain: 4});
  R.skin(grid.map(r => r.map(p => [p[0], p[1] - l(.03), p[2]])), dark, {open: true, inside: [cx, y + 30, cz]});
  const both = (a, b, c, d, col, n) => { i.quad(a, b, c, d, col, [a[0] - n[0], a[1], a[2] - n[2]], U.dark); i.quad(a, b, c, d, col.map(v => v * .6), [a[0] + n[0], a[1], a[2] + n[2]], U.dark); };
  for (let k = 0; k < nx; k++) { const a = grid[0][k], b = grid[0][k + 1]; both(a, b, [b[0], y, b[2] - s * l(.12)], [a[0], y, a[2] - s * l(.12)], strip[(k + seed) % 2 ? 0 : 1], [0, 0, -s]); }   // the back wall
  for (const e of [0, nx]) for (let j = 0; j < nz; j++) { const a = grid[j][e], b = grid[j + 1][e], o = (e ? 1 : -1) * l(.1); both(a, b, [b[0] + o, y, b[2]], [a[0] + o, y, a[2]], strip[j % 2], [e ? 1 : -1, 0, 0]); }   // the end walls
  const pole = (u, v) => { const p = P(u, v); i.cylinder(p[0], y, p[2], l(.045), l(.035), p[1] - y + l(.06), 6, wood, 0, U.dark); };
  for (const u of [.17, .5, .83]) pole(u, .5);
  for (const u of [.04, .5, .96]) pole(u, .97);
  const line = (a, b) => { const w = l(.018), o = [[w, 0], [-w * .5, w * .87], [-w * .5, -w * .87]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    for (let k = 0; k < 3; k++) { const p = o[k], q = o[(k + 1) % 3]; i.quad([a[0] + p[0], a[1], a[2] + p[1]], [a[0] + q[0], a[1], a[2] + q[1]], [b[0] + q[0], b[1], b[2] + q[1]], [b[0] + p[0], b[1], b[2] + p[1]], rope, m, U.dark); } };
  for (const u of [0, .25, .5, .75, 1]) { const p = P(u, 1); line(p, [p[0] + (u - .5) * l(.8), y, p[2] + s * l(1.5)]); }
  for (const e of [0, 1]) for (const v of [0, .5, 1]) { const p = P(e, v); line(p, [p[0] + (e ? 1 : -1) * l(1.5), y, p[2] + s * (v - .5) * l(.8)]); }
  i.box(cx, y + .004, cz - s * D * .08, L * .78, D * .55, l(.025), Ee('#5f3329'), U.dark, Ee('#6f3d30'));                                     // a woven rug (estimate)
  const fx = cx + (Jt(seed, 9) - .5) * L * .4, fz = cz + s * (D / 2 + l(1.7));                                                             // the three hearth stones
  i.cylinder(fx, y + .002, fz, l(.42), l(.4), l(.02), 9, Ee('#262321'), 0, U.dark);
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + seed; i.frustum(fx + Math.cos(a) * l(.24), y, fz + Math.sin(a) * l(.24), l(.24), l(.2), l(.16), l(.14), l(.2), Ee('#3f3833'), U.rubble, Ee('#2e2926')); }
}
// The camp on the walkable ground (three tents on the blocked squares of the map) and tents farther off at the foot of the hills.
function mhMeccaCamp(i, ground, kx, kz) {
  const R = mhSculptor(i, p => p, U.dark), L = l(6.6), D = l(3.2);
  const track = Ee('#bba078');                                                                        // the trodden track along the valley, and the path to the well
  for (let z = 0; z <= 10; z++) i.box(7 + .12 * Math.sin(z * 1.7), .012, z, .86 + .22 * Jt(z, 61), 1.04, .006, track.map(v => v * (.96 + .07 * Jt(z, 63))), U.rubble);
  for (let x = 8; x <= 11; x++) i.box(x, .012, 5 + .1 * Math.sin(x * 2.1), 1.04, .74 + .12 * Jt(x, 65), .006, track.map(v => v * (.97 + .05 * Jt(x, 67))), U.rubble);
  mhGoatHairTent(i, R, 3.5, .02, 2.5, L, D, 1, 1); mhGoatHairTent(i, R, 11.5, .02, 2.5, L, D, 1, 2); mhGoatHairTent(i, R, 3.5, .02, 7.5, L, D, -1, 3);
  [[-95, -150, .3], [-88, -128, 2.9], [105, -175, .2], [118, -205, 1.4], [-110, 40, 1.9], [96, 95, .5], [-70, 150, 2.4], [130, -60, 1.1]].forEach(([x, z, rot], k) => {
    const X = kx + l(x), Z = kz + l(z), y = Math.min(ground(X, Z), ground(X + 1.5, Z), ground(X - 1.5, Z), ground(X, Z + 1), ground(X, Z - 1)) - .03;
    mhXf(i, X, Z, rot, b => mhGoatHairTent(b, mhSculptor(b, p => p, U.dark), 0, y, 0, L * (.85 + .3 * Jt(k, 5)), D, 1, k + 5));
  });
  return {height: l(2.1), prim: null};
}
// end of the valley of Mecca
