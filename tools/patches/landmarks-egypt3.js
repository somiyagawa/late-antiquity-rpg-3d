// Egyptian landmarks, third batch (2026-12-06). Inserted into the 3D engine by patch_landmarks3.py.
// Measurements and where they come from; anything called "estimated" is named 推定 in the game.
const MH_LANDMARK_DIMS3 = {
  // Colossi of Memnon: 18 m high with their pedestals (about 4 m), about 15 m apart; the northern one is built up
  // above the waist in five courses of sandstone (the repair ascribed to Septimius Severus, about 199/200).
  memnon: {H: 18, pedestal: 4, gap: 15},
  // Hibis: the temple proper 44 x 19 m; before it the portico of Nectanebo, the gate of Darius, a Ptolemaic gate,
  // an avenue of sphinxes and the outer Roman gate with the Greek decrees. Heights and intervals: estimated.
  hibis: {L: 44, W: 19, H: 8.5},
  // Tomb of Petosiris: a front of four columns joined by screen walls, pronaos and chapel; the chapel about 6 x 7 m.
  // Width of the pronaos and heights: estimated from the published plan. A horned altar stands on the axis.
  petosiris: {pw: 9.4, pd: 3.8, nw: 6.25, nl: 7.15, H: 5.3},
  // Hermopolis, portico of the temple of Thoth as Denon saw it: 2 x 6 columns, diameter 8 ft 10 in (2.69 m), the
  // intervals the same, the middle one 12 ft (3.66 m), front 120 ft (36.6 m), height 60 ft (18.3 m).
  hermopolis: {d: 2.69, mid: 3.66, front: 36.6, H: 18.3}
};

// One of the Colossi of Memnon, front toward +z. north = the statue that "sang": its upper half is of sandstone blocks.
function mhMemnonColossus(mesh, cx, floor, cz, north) {
  const D = MH_LANDMARK_DIMS3.memnon, u = .049, H = l(D.H - D.pedestal) / (15.15 * u), base = l(D.pedestal) / H;
  const rose = Ee('#a8805f'), warm = Ee('#b58d6a'), dark = Ee('#8e6a50'), sand = Ee('#cdb388'), sand2 = Ee('#bda27a');
  const project = ([x, y, z]) => [cx + x * H, floor + y * H, cz + z * H];
  const mono = templeStoneCarver(mesh, true, project, U.dark), built = templeStoneCarver(mesh, true, project, U.ashlar);
  const ring = (axis, [t, a, b, ra0, rb], sides, sq) => Array.from({length: sides}, (_, j) => {
    const g = j * 2 * Math.PI / sides, f = v => Math.sign(v) * Math.pow(Math.abs(v), sq), p = a + ra0 * f(Math.cos(g)), w = b + rb * f(Math.sin(g));
    return axis === 'y' ? [p, t, w] : [p, w, t]; });
  const tubeOf = shape => (axis, stations, color, sides = 14, sq = .8) => shape.join(stations.map(s => ring(axis, s, sides, sq)), color, stations.map(([t, a, b]) => axis === 'y' ? [a, t, b] : [a, b, t]));
  const tube = tubeOf(mono), top = north ? tubeOf(built) : tube, Y = n => base + n * u;
  const [tr, tw, td] = north ? [sand, sand, sand2] : [rose, warm, dark];
  mono.brick(0, 0, .03, .40, base, .58, dark);                                             // the pedestal
  mono.brick(0, base, -.07, .33, Y(5.3) - base, .3, dark);                                 // the block throne
  mono.brick(0, Y(5.3), -.2, .33, u * 2.2, .04, dark);
  mono.brick(0, base, .0, .335, u * .5, .44, rose);
  for (const s of [-1, 1]) {
    const x = s * u * 1.25;
    tube('z', [[.055, x, base + u * .55, u * .75, u * .55], [.12, x, base + u * .55, u * .92, u * .55], [.2, x, base + u * .4, u * .98, u * .4], [.245, x, base + u * .25, u * .9, u * .22]], warm, 10, .7);
    tube('y', [[Y(.9), x, .095, u * .66, u * .8], [Y(2.6), x, .088, u * .86, u * 1.02], [Y(4.2), x, .09, u * .98, u * 1.14], [Y(5.3), x, .1, u * .84, u * .98], [Y(6.0), x, .108, u * .95, u * 1.02], [Y(6.5), x, .1, u * .9, u * .85]], rose, 14, .85);
    tube('z', [[-.05, x, Y(5.75), u * 1.4, u * 1.05], [.02, x, Y(5.75), u * 1.3, u * 1.0], [.08, x, Y(5.72), u * 1.1, u * .92], [.125, x, Y(5.6), u * .95, u * .85]], dark, 14, .8);
    top('y', [[Y(8.6), s * u * 3.25, -.018, u * .66, u * .78], [Y(9.8), s * u * 3.35, -.03, u * .76, u * .95], [Y(10.8), s * u * 3.4, -.038, u * .88, u * 1.08], [Y(11.6), s * u * 3.3, -.04, u * .92, u * 1.02], [Y(12.0), s * u * 2.95, -.04, u * .6, u * .8]], tw, 12, .85);
    tube('z', [[-.03, s * u * 3.2, Y(8.5), u * .72, u * .78], [.03, s * u * 2.85, Y(7.9), u * .66, u * .66], [.08, s * u * 2.3, Y(7.3), u * .6, u * .52], [.1, s * u * 2.0, Y(7.05), u * .56, u * .4]], warm, 12, .85);
    tube('z', [[.09, s * u * 1.9, Y(6.92), u * .62, u * .24], [.14, s * u * 1.7, Y(6.86), u * .64, u * .2], [.175, s * u * 1.55, Y(6.78), u * .5, u * .13]], warm, 10, .7);
    // the king's mother (south side) and the queen (north side), standing beside his legs
    const qx = s * u * 3.1, qz = .14;
    tube('y', [[base + u * .5, qx, qz, u * .5, u * .45], [Y(2.4), qx, qz, u * .46, u * .42], [Y(3.6), qx, qz, u * .56, u * .46], [Y(4.2), qx, qz, u * .36, u * .34], [Y(4.5), qx, qz, u * .44, u * .44], [Y(5.1), qx, qz, u * .36, u * .38], [Y(6.2), qx, qz, u * .2, u * .2]], warm, 10, .9);
    // the union of the Two Lands on each side of the throne
    mhReliefFace(mesh, 'sematawy', cz - .07 * H, floor + (base + u * .3) * H, cx + s * .1665 * H, cx + s * .1665 * H, .27 * H, .27 * H, (Y(5.2) - base - u * .3) * H, {seed: 61 + s, wear: .7}, s, 'x', [.02, .02, .98, .98]);
    // the visitors' inscriptions on the legs of the northern statue (too small to draw: ruled lines)
    if (north) mhReliefFace(mesh, 'inscription', cx + x * H, floor + Y(1.4) * H, cz + .1395 * H, cz + .1395 * H, u * 1.5 * H, u * 1.5 * H, u * 3.4 * H, {columns: 1, lines: 30, seed: 71 + s, wear: .2}, 1, 'z', [0, 0, 1, 1]);
  }
  tube('y', [[Y(5.4), 0, -.045, u * 2.75, u * 2.0], [Y(6.6), 0, -.05, u * 2.45, u * 1.75], [Y(7.4), 0, -.05, u * 2.2, u * 1.5]], dark, 16, .78);
  top('y', [[Y(7.3), 0, -.05, u * 2.1, u * 1.4], [Y(8.8), 0, -.046, u * 2.3, u * 1.5], [Y(10.2), 0, -.042, u * 2.75, u * 1.7], [Y(11.3), 0, -.044, u * 3.05, u * 1.7], [Y(12.0), 0, -.048, u * 2.9, u * 1.45], [Y(12.4), 0, -.052, u * 1.6, u * 1.1]], tr, 18, .9);
  // head and head-cloth (the crowns are lost; the rebuilt head has no features)
  const cy = Y(12.35), zc = -.06;
  top('y', [[cy - u * .9, 0, zc - u * .1, u * .95, u * .9], [cy + u * .2, 0, zc - u * .05, u * .9, u * .88]], tw, 12, .9);
  top('y', [[cy - u * .05, 0, zc + u * .42, u * .5, u * .55], [cy + u * .45, 0, zc + u * .34, u * .92, u * .98], [cy + u * 1.0, 0, zc + u * .26, u * 1.08, u * 1.12], [cy + u * 1.6, 0, zc + u * .2, u * 1.08, u * 1.12], [cy + u * 2.2, 0, zc + u * .12, u * .98, u * 1.05]], tw, 16, .92);
  if (!north) {
    tube('y', [[cy + u * .78, 0, zc + u * 1.36, u * .2, u * .1], [cy + u * .95, 0, zc + u * 1.42, u * .24, u * .22], [cy + u * 1.38, 0, zc + u * 1.3, u * .13, u * .14]], rose, 8, 1);
    tube('y', [[cy + u * .42, 0, zc + u * 1.27, u * .26, u * .05], [cy + u * .5, 0, zc + u * 1.28, u * .34, u * .06], [cy + u * .58, 0, zc + u * 1.26, u * .26, u * .04]], dark, 8, 1);
    for (const s of [-1, 1]) tube('y', [[cy + u * 1.2, s * u * .5, zc + u * 1.22, u * .24, u * .05], [cy + u * 1.29, s * u * .5, zc + u * 1.23, u * .3, u * .06], [cy + u * 1.37, s * u * .5, zc + u * 1.2, u * .24, u * .04]], dark, 8, 1);
  }
  for (const s of [-1, 1]) top('y', [[cy - u * 1.9, s * u * 1.25, zc + u * .95, u * .55, u * .22], [cy - u * .8, s * u * 1.35, zc + u * .7, u * .58, u * .3], [cy + u * .3, s * u * 1.5, zc + u * .2, u * .5, u * .55]], td, 10, .7);
  top('y', [[cy + u * .1, 0, zc - u * .35, u * 2.2, u * .75], [cy + u * .9, 0, zc - u * .3, u * 2.15, u * .95], [cy + u * 1.9, 0, zc - u * .2, u * 1.75, u * 1.15], [cy + u * 2.5, 0, zc - u * .1, u * 1.3, u * 1.2], [cy + u * 2.8, 0, zc, u * 1.0, u * 1.05]], td, 16, .72);
  return floor + (cy + u * 2.8) * H;
}
// The two colossi before the vanished temple of Amenhotep III; built at the origin looking toward +z.
// After turning to the east, +x here is north: the northern statue is the rebuilt one.
function mhMemnonSite(i, t) {
  const D = MH_LANDMARK_DIMS3.memnon, half = l(D.gap) / 2 + l(3.5), rub = Ee('#b89f79'), rub2 = Ee('#a58b66');
  mhMemnonColossus(i, -half, t - .03, 0, false);
  mhMemnonColossus(i, half, t - .03, 0, true);
  // what was left of the temple behind them: fallen blocks and stumps of brick (estimated)
  for (let k = 0; k < 14; k++) { const x = (Jt(k, 3) - .5) * l(70), z = -l(26) - Jt(k, 7) * l(90), w = l(2 + Jt(k, 5) * 5);
    i.box(x, t - .05, z, w, l(1.5 + Jt(k, 9) * 3), l(.6 + Jt(k, 2) * 1.6), k % 3 ? rub : rub2, k % 3 ? U.ashlar : U.brick); }
  i.box(l(4), t - .05, -l(60), l(3.4), l(1.1), l(8.6), Ee('#a8805f'), U.dark);                                 // a great stela of the temple still standing
  return {height: l(D.H)};
}
// The western mountain of Thebes with the peak of el-Qurn, and the bay of Deir el-Bahari with its terraces.
// The face looks east (+x); x0 = foot of the slope, the ridge runs north–south through z = zc.
function mhThebanHills(i, t, x0, zc) {
  const rock = Ee('#d9c49c'), rock2 = Ee('#cdb78e'), scree = Ee('#dbc9a3'), lime = Ee('#e3d7bd'), dark = Ee('#2a221b');
  const n = 30, seg = l(100);
  const high = k => 185 + 55 * Math.sin(k * .43 + 1) + 35 * Math.sin(k * 1.07) + 25 * Math.exp(-((k - 17) ** 2) / 8);   // crest (m)
  const out = k => 45 * Math.sin(k * .31) + 25 * Math.sin(k * .9 + 2) - 150 * Math.exp(-((k - 8.5) ** 2) / 3.2);        // the line of the cliff foot; the bay of Deir el-Bahari
  for (let k = 0; k < n; k++) {
    const z = zc + (k - n / 2 + .5) * seg, H = l(high(k)), x = x0 + l(out(k)), tone = .96 + Jt(k, 5) * .07;
    i.frustum(x - l(150), t - 2, z, l(420), seg * 1.5, l(130), seg * 1.15, H * .42 + 2, scree, U.rubble, scree);                    // the long slope of fallen rock
    i.frustum(x - l(230), t + H * .38, z, l(290), seg * 1.2, l(262), seg * 1.12, H * .36, rock.map(v => v * tone), U.bedrock, rock2);  // the band of cliff
    i.frustum(x - l(340), t + H * .72, z, l(330), seg * 1.3, l(150), seg * .95, H * .28, rock2.map(v => v * tone), U.rubble, rock2);  // the upper slope to the plateau
  }
  for (let q = 0; q < 46; q++) {                                                                                              // spurs and gullies of the face
    const k = Jt(q, 11) * (n - 1), z = zc + (k - n / 2 + .5) * seg, H = l(high(Math.round(k))), x = x0 + l(out(Math.round(k))) - l(78 + Jt(q, 2) * 22);
    i.frustum(x, t + H * (.2 + Jt(q, 4) * .14), z, l(26 + Jt(q, 6) * 46), l(22 + Jt(q, 8) * 50), l(8 + Jt(q, 3) * 16), l(8 + Jt(q, 5) * 14), H * (.3 + Jt(q, 7) * .28), (q % 3 ? rock : rock2).map(v => v * (.95 + Jt(q, 9) * .08)), U.bedrock, rock2);
  }
  // el-Qurn, the pointed summit above the royal valley
  const qz = zc + (17 - n / 2 + .5) * seg, qx = x0 - l(430);
  i.frustum(qx, t + l(215), qz, l(360), l(400), l(26), l(30), l(125), rock2, U.rubble, rock2);
  // Deir el-Bahari: the terraces and ramps of the temple of Hatshepsut in the bay (in Roman times a healing shrine)
  const bz = zc + (8.5 - n / 2 + .5) * seg, bx = x0 - l(165);
  for (const [k, w, d, h] of [[0, 110, 60, 5], [1, 96, 44, 11], [2, 80, 30, 17]]) {
    const x = bx - k * l(34) - l(d) / 2;
    i.box(x, t - .05, bz, l(d), l(w), l(h) + .05, lime, U.ashlar, Ee('#d6c8aa'));
    for (let q = 0; q < 11; q++) { if (q === 5) continue; const z = bz - l(w) * .46 + q * l(w) * .092;
      i.quad([x + l(d) / 2 + .02, t + l(h) - l(4.2), z - l(w) * .028], [x + l(d) / 2 + .02, t + l(h) - l(4.2), z + l(w) * .028], [x + l(d) / 2 + .02, t + l(h) - l(.6), z + l(w) * .028], [x + l(d) / 2 + .02, t + l(h) - l(.6), z - l(w) * .028], dark, [x, t, z], U.dark); }
    i.frustum(x + l(d) / 2 + l(14), t - .05, bz, l(30), l(9), l(4), l(9), l(h) - (k ? l([0, 5, 11][k]) : 0) + .05, lime, U.ashlar);   // ramp
  }
  return {height: l(340)};
}
// A stone gateway of an Egyptian temple: two jambs, lintel and cavetto; passage along z, front toward +z.
function mhEgyptGate(i, x, t, z, w, h, th, dw, dh, col, col2, carve = true) {
  const W = l(w), H = l(h), T = l(th), DW = l(dw), DH = l(dh), jw = (W - DW) / 2;
  for (const s of [-1, 1]) {
    i.box(x + s * (DW / 2 + jw / 2), t, z, jw, T, H, col, U.ashlar, col2);
    if (carve) mhReliefFace(i, 'jamb', x + s * (DW / 2 + jw / 2), t, z + T / 2 + .02, z + T / 2 + .02, jw, jw, DH, {seed: 3 + s + Math.abs(Math.round(z * 7))}, 1, 'z', [.06, .02, .94, .98]);
  }
  i.box(x, t + DH, z, DW + .02, T, H - DH, col, U.ashlar, col2);
  i.under(x, t + DH, z, DW, T, col2.map(v => v * .8), U.ashlar);
  if (carve) mhReliefFace(i, 'wingdisk', x, t + DH, z + T / 2 + .02, z + T / 2 + .02, W * .9, W * .9, H - DH, {paint: .4, wear: .4}, 1, 'z', [.04, .12, .96, .9]);
  ks(i, x, t + H, z, W, T, col2);
}
// Hibis: the temple of Amun with its portico, gates and avenue; built at the origin, front toward +z.
function mhHibisTemple(i, t) {
  const D = MH_LANDMARK_DIMS3.hibis, st = Ee('#d2b98c'), st2 = Ee('#bfa377'), cap = Ee('#dcc79d'), dark = Ee('#2a221b'), pave = Ee('#c9b48c');
  const W = l(D.W), L = l(D.L), H = l(D.H), pd = l(9.5), zc = -pd - L / 2;
  mhMudEnclosure(i, 0, t, zc + l(4), 46, 70, 2.6, 3, [{side: 's', at: .5, w: 12}]);                               // the brick enclosure of Nectanebo, worn down (estimated)
  i.box(0, t, zc, W, L, H, st, U.ashlar, st2); ks(i, 0, t + H, zc, W, L, st2);
  i.box(0, t + H, -pd - l(7.5), W - l(1.2), l(13.5), l(1.5), st, U.ashlar, st2);                                   // the columned hall across the front stands a little higher (estimated)
  Fh(i, 0, t + .01, -pd + .03, l(2.6), l(5.4), dark);
  for (const s of [-1, 1]) mhReliefFace(i, 'registers', zc, t, s * (W / 2 + .02), s * (W / 2 + .02), L * .96, L * .96, H * .92, {n: 2, seed: 41 + s}, s, 'x');
  mhReliefFace(i, 'registers', 0, t, -pd - L - .02, -pd - L - .02, W * .94, W * .94, H * .92, {n: 2, seed: 44}, -1, 'z');
  for (const s of [-1, 1]) mhReliefFace(i, 'registers', s * (W / 4 + l(.7)), t, -pd + .03, -pd + .03, W / 2 - l(1.8), W / 2 - l(1.8), H * .9, {n: 2, seed: 47 + s}, 1, 'z');
  // the portico of Nectanebo: eight columns, the outer ones joined by screen walls
  const ch = l(6.9), R = l(.72), xs = [-6.3, -2.3, 2.3, 6.3].map(v => l(v)), zf = -l(1.3), zb = -l(6.3), sh = l(3.1);
  for (const x of xs) for (const z of [zf, zb]) ra(i, x, t, z, R, ch, st, cap, 'open');
  for (const s of [-1, 1]) {
    const mx = s * (xs[2] + xs[3]) / 2, sw = xs[3] - xs[2] - R * 1.6;
    i.box(mx, t, zf, sw, l(.55), sh, st, U.ashlar, st2); ks(i, mx, t + sh, zf, sw - l(1.2), l(.2), st2);
    mhReliefFace(i, 'registers', mx, t, zf + l(.29), zf + l(.29), sw, sw, sh, {n: 1, seed: 51 + s}, 1, 'z', [.03, .03, .97, .97]);
    i.box(s * xs[3], t, (zf + zb) / 2, l(.55), zf - zb - R * 1.6, sh, st, U.ashlar, st2);
    i.box(s * xs[3], t, (zb - pd) / 2, l(.55), zb + pd - R, sh, st, U.ashlar, st2);
  }
  i.box(0, t + ch, (zf + zb) / 2 - l(.6), l(15.2), l(8.6), l(1.2), st, U.ashlar, st2);
  i.under(0, t + ch, (zf + zb) / 2 - l(.6), l(15.2), l(8.6), st2.map(v => v * .8), U.ashlar);
  ks(i, 0, t + ch + l(1.2), (zf + zb) / 2 - l(.6), l(15.2), l(8.6), st2);
  // the way in from the east: gate of Darius, Ptolemaic gate, sphinxes, the outer Roman gate
  i.box(0, t - .02, l(34), l(5.4), l(68), .09, pave, U.ashlar);
  mhEgyptGate(i, 0, t, l(11), 7.6, 8.4, 3.2, 3.0, 5.6, st, st2);
  mhEgyptGate(i, 0, t, l(27), 8.2, 9.2, 3.6, 3.2, 6.2, st, st2);
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) mhSphinx(i, s * l(4.6), t, l(33.5 + k * 4.4), 2.6, -s, false, '#cdb184');
  mhEgyptGate(i, 0, t, l(64), 9.0, 10.4, 4.0, 3.6, 7.0, st, st2, false);
  // the governors' decrees cut in Greek on the outer gate (too small to draw: ruled lines)
  for (const s of [-1, 1]) mhReliefFace(i, 'inscription', s * l(3.15), t + l(1.3), l(66.02), l(66.02), l(2.3), l(2.3), l(4.6), {columns: 1, lines: 58, seed: 81 + s, wear: .25}, 1, 'z', [0, 0, 1, 1]);
  return {height: H + l(3)};
}
// Tuna el-Gebel: the tomb of Petosiris, built like a small temple; front toward +z. Around it later tomb-houses.
function mhPetosirisTomb(i, t) {
  const D = MH_LANDMARK_DIMS3.petosiris, lime = Ee('#e2d6ba'), lime2 = Ee('#cfc19f'), cap = Ee('#d8c9a2'), dark = Ee('#2a221b'), pave = Ee('#cdbf9f'), mud = Ee('#b39b78');
  const pw = l(D.pw), pd = l(D.pd), nw = l(D.nw), nl = l(D.nl), H = l(D.H);
  i.box(0, t, -pd - nl / 2, nw, nl, H, lime, U.ashlar, lime2); ks(i, 0, t + H, -pd - nl / 2, nw, nl, lime2);       // the chapel
  for (const s of [-1, 1]) i.box(s * (pw / 2 - l(.4)), t, -pd / 2 - l(.2), l(.8), pd - l(.4), H, lime, U.ashlar, lime2);
  i.box(0, t, -pd + l(.3), pw, l(.6), H, lime, U.ashlar, lime2);
  Fh(i, 0, t + .01, -pd + l(.62), l(1.3), l(2.9), dark);
  const xs = [-3.25, -1.15, 1.15, 3.25].map(v => l(v)), ch = H - l(.75), R = l(.36), zf = -l(.5), sh = l(2.7);
  for (const x of xs) ra(i, x, t, zf, R, ch, lime, cap, 'open');
  for (const [a, b] of [[-pw / 2 + l(.8), xs[0]], [xs[0], xs[1]], [xs[2], xs[3]], [xs[3], pw / 2 - l(.8)]]) {       // screen walls with their scenes
    const mx = (a + b) / 2, sw = b - a - R * 1.2;
    i.box(mx, t, zf, sw, l(.45), sh, lime, U.ashlar, lime2);
    mhReliefFace(i, 'registers', mx, t, zf + l(.24), zf + l(.24), sw, sw, sh, {n: 1, seed: 91 + Math.round(mx * 5), paint: .5}, 1, 'z', [.03, .03, .97, .97]);
  }
  for (const s of [-1, 1]) { i.box(s * l(.82), t, zf, l(.34), l(.5), l(3.3), lime, U.ashlar); i.box(s * l(.62), t + l(3.3), zf, l(.74), l(.5), l(.4), lime2, U.ashlar); }   // door with a broken lintel
  i.box(0, t + ch, -pd / 2, pw, pd, l(.75), lime, U.ashlar, lime2); i.under(0, t + ch, -pd / 2, pw, pd, lime2.map(v => v * .8), U.ashlar);
  ks(i, 0, t + H, -pd / 2, pw, pd, lime2);
  // the horned altar before the tomb, and the paved way
  i.box(0, t - .02, l(12), l(3.4), l(24), .09, pave, U.ashlar);
  const az = l(9.6);
  i.box(0, t, az, l(2.3), l(2.3), l(.5), lime2, U.ashlar); i.box(0, t + l(.5), az, l(1.8), l(1.8), l(1.9), lime, U.ashlar, lime2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) i.frustum(sx * l(.68), t + l(2.4), az + sz * l(.68), l(.46), l(.46), l(.1), l(.1), l(.62), lime, U.ashlar);
  // tomb-houses of the Roman period nearby (their places are estimated)
  for (const [x, z, w, d, h] of [[-13, -6, 5.5, 6.5, 4.6], [13.5, -4, 6, 5.5, 4.0], [-15.5, 9, 5, 5.5, 5.2], [15, 13, 5.5, 5, 3.4]]) {
    i.box(l(x), t - .03, l(z), l(w), l(d), l(h), Ee('#d2c3a2'), U.brick, Ee('#ddd0b2')); Fh(i, l(x), t + .01, l(z) + l(d) / 2 + .02, l(1.1), l(2.2), dark);
    Fh(i, l(x) - l(w) * .25, t + l(h) * .6, l(z) + l(d) / 2 + .02, l(.7), l(.9), dark); }
  return {height: H + l(1.8)};
}
// Lycopolis: the face of the western mountain with its rows of rock tombs, looking east (+x). x0 = foot of the face.
function mhAsyutCliff(i, t, x0, zc) {
  const rock = Ee('#d8c49c'), rock2 = Ee('#c6b087'), scree = Ee('#d9c7a2'), dark = Ee('#2a221b');
  const L = l(560), H = l(200), n = 12, seg = L / n;
  i.frustum(x0 - l(40), t - 1, zc, l(190), L * 1.1, l(36), L * 1.04, H * .115 + 1, scree, U.rubble, scree);       // the talus stops below the lowest row of tombs
  for (const [lvl, back, a, b] of [[0, 30, .12, .4], [1, 62, .4, .7], [2, 104, .7, 1]]) for (let k = 0; k < n; k++) {
    const z = zc - L / 2 + (k + .5) * seg, j = Jt(k * 3 + lvl, 7), fx = x0 - l(back) - j * l(9), h = H * (b - a) * (.94 + Jt(k, lvl + 2) * .12);
    i.box(fx - l(90), t + H * a, z, l(180), seg + .05, h, rock.map(v => v * (.96 + Jt(k, lvl + 5) * .06)), U.bedrock, scree);
    const doors = lvl === 2 ? 2 : lvl ? 5 : 6;                                                          // doorways of the tombs
    for (let q = 0; q < doors; q++) { const big = lvl === 0 && k % 3 === 0 && q === 2, dw = l(big ? 7.5 : 2.6 + Jt(k + q, 4) * 2.6), dh = l(big ? 11 : 3.6 + Jt(k, q + 5) * 3.4), dz = z + (q - (doors - 1) / 2) * seg * (.9 / doors) + (Jt(k, 9 + q) - .5) * seg * .06, y = t + H * a + l(1 + Jt(k + q * 2, 6) * 6);
      i.quad([fx + .03, y, dz - dw / 2], [fx + .03, y, dz + dw / 2], [fx + .03, y + dh, dz + dw / 2], [fx + .03, y + dh, dz - dw / 2], dark, [fx - 3, y, dz], U.dark); }
  }
  return {height: H};
}
// The memorial temples of the west bank that still stood in the 3rd century, as distant views (no carving):
// first pylons about 68 m (Medinet Habu) and 67 m (Ramesseum) wide; everything else estimated from the plans.
const MH_WEST_TEMPLES = {
  habu: {name: 'メディネト・ハブ', stone: '#d3bb90', stone2: '#bfa678', capital: '#dcc79d', reliefs: false,
    enclosure: {W: 205, L: 300, H: 16, t: 9, front: 70, gate: 16},
    pylon: {w: 68, h: 24, t: 11, gate: 9, batter: 4.5}, court: {L: 34, W: 42, cols: 8, colH: 9, colR: 1.1, kind: 'bud', wallH: 11},
    pylon2: {w: 58, h: 19, t: 9, gate: 7}, hall: {W: 48, D: 60, H: 12, nx: 6, nz: 6, colH: 10, colR: 1.2, kind: 'bud'}, inner: [{W: 44, D: 36, H: 9}]},
  ramesseum: {name: 'ラメセウム', stone: '#d3bb90', stone2: '#bfa678', capital: '#dcc79d', reliefs: false,
    pylon: {w: 67, h: 22, t: 10, gate: 9, batter: 4.5}, court: {L: 52, W: 56, cols: 0, wallH: 9}, pylon2: {w: 56, h: 18, t: 8, gate: 7},
    hall: {W: 41, D: 40, H: 13, nx: 8, nz: 5, colH: 10.5, colR: 1.1, kind: 'bud', nave: {w: 7, n: 5, adj: 5, colH: 15, colR: 1.5, H: 17}}, inner: [{W: 36, D: 50, H: 9}]}
};
