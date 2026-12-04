// Temple of Seti I at Abydos (the "Memnonium" of Strabo 17.1.42), front toward +z.
// Documented: L-shaped plan; pylon and two courts in front (pylon destroyed today, not shown); ramp to a pillared
// portico; seven doorways (all but the central one closed by Ramesses II); first hypostyle 24 columns,
// 11 m deep; second hypostyle 36 columns, 15.5 m deep; seven chapels; the Osiris halls behind; the
// southern wing with the Gallery of the King List. Heights, court sizes and the pylon are estimated.
// Behind the temple lies the Osireion, buried under a planted mound (tree pits with conifer and tamarisk).
function mhSetiTemple(i, e, t, n, s) {
  const lime = Ee(s.stone || '#ddd0b3'), lime2 = Ee(s.stone2 || '#c9b996'), cap = Ee(s.capital || '#e4d8bd'), dark = Ee('#2a221b');
  const earth = Ee('#8f7a5a'), earth2 = Ee('#7d6a4c'), leaf = Ee('#5f6d3d'), leaf2 = Ee('#6f7a44'), bark = Ee('#6b4a2c');
  const seed = mhSeedOf('seti-abydos');
  let g = n; const W = l(56);
  // the walkable forecourt is the second court: its side walls run past the visitor (heights estimated);
  // the pylon and the first court behind it are lost and not shown
  const wallH = l(6.5), cL = l(46);
  for (const k of [-1, 1]) {
    i.box(e + k * (W / 2 + l(1)), t, g + cL / 2 - l(10), l(2), cL, wallH, lime2, U.ashlar, lime);
    mhReliefFace(i, 'registers', g + cL / 2 - l(10), t, e + k * (W / 2 + l(2)), e + k * (W / 2 + l(2)), cL, cL, wallH, {n: 2, seed: seed + 10 + k}, k, 'x');
  }
  g -= l(10);
  // raised terrace, central ramp, portico of square pillars
  const terr = l(2.2), port = l(7);
  i.box(e, t, g - port / 2 - l(1), W, port + l(2), terr, lime2, U.ashlar, lime);
  i.quad([e - l(5), t, g + l(9)], [e + l(5), t, g + l(9)], [e + l(5), t + terr, g], [e - l(5), t + terr, g], lime2, [e, t - 3, g], U.ashlar);
  for (const k of [-1, 1]) i.tri([e + k * l(5), t, g + l(9)], [e + k * l(5), t + terr, g], [e + k * l(5), t, g], lime2, [e, t + 1, g + 2], U.ashlar);
  const pillarX = k => e - W / 2 + l(2.8) + k * (W - l(5.6)) / 11, ph2 = l(9);
  for (let k = 0; k < 12; k++) {
    const x = pillarX(k), z = g - l(1.4);
    i.box(x, t + terr, z, l(1.7), l(1.7), ph2, lime, U.ashlar, cap);
    mhReliefFace(i, 'jamb', x, t + terr, z + l(.85) + .002, z + l(.85) + .002, l(1.7), l(1.7), ph2, {seed: seed + 20 + (k % 3), paint: .3}, 1, 'z', [.06, .03, .94, .97]);
  }
  i.box(e, t + terr + ph2, g - port / 2, W, port, l(1.2), lime2, U.ashlar, lime); ks(i, e, t + terr + ph2 + l(1.2), g - port / 2, W, port, lime);
  // the facade wall with seven doorways; only the central one is open
  const gf = g - port, hallD = l(11 + 15.5), hallH = l(12);
  i.box(e, t, gf - hallD / 2, W, hallD, hallH, lime, U.ashlar, lime2); ks(i, e, t + hallH, gf - hallD / 2, W, hallD, lime2);
  const doorX = k => e + (k - 3) * l(7.4), dw = l(2.6), dh = l(6);
  for (let k = 0; k < 7; k++) {
    const x = doorX(k), z = gf + .01;
    i.box(x, t + terr, z + l(.15), dw + l(1), l(.3), dh + l(.8), cap, U.ashlar); // door frame
    if (k === 3) Fh(i, x, t + terr + .01, z + l(.31), dw, dh, dark);
    else i.quad([x - dw / 2, t + terr, z + l(.31)], [x + dw / 2, t + terr, z + l(.31)], [x + dw / 2, t + terr + dh, z + l(.31)], [x - dw / 2, t + terr + dh, z + l(.31)], lime2.map(v => v * .93), [x, t + 1, z - 2], U.ashlar);
    if (k < 6) { const a = x + dw / 2 + l(.6), b = doorX(k + 1) - dw / 2 - l(.6);
      mhReliefFace(i, 'registers', (a + b) / 2, t + terr, gf + .004, gf + .004, b - a, b - a, hallH - terr - l(1), {n: 3, seed: seed + 30 + (k % 2), paint: .25}, 1, 'z', [.02, .02, .98, .98]); }
  }
  for (const k of [-1, 1]) mhReliefFace(i, 'registers', gf - hallD / 2, t, e + k * W / 2, e + k * W / 2, hallD, hallD, hallH, {n: 3, seed: seed + 40 + k}, k, 'x');
  g = gf - hallD;
  // seven chapels with the Osiris halls behind them
  const chD = l(20), chH = l(10), osD = l(16), osH = l(9);
  i.box(e, t, g - chD / 2, W, chD, chH, lime, U.ashlar, lime2); ks(i, e, t + chH, g - chD / 2, W, chD, lime2);
  i.box(e, t, g - chD - osD / 2, W, osD, osH, lime2, U.ashlar, lime); ks(i, e, t + osH, g - chD - osD / 2, W, osD, lime);
  for (const k of [-1, 1]) mhReliefFace(i, 'registers', g - chD / 2, t, e + k * W / 2, e + k * W / 2, chD, chD, chH, {n: 3, seed: seed + 50 + k}, k, 'x');
  // southern wing (to the left of the facade): Sokar chapels, Hall of Barques, Gallery of the King List
  const wingW = l(34), wingD = l(46), wz = gf - hallD + l(8) - wingD / 2;
  i.box(e - W / 2 - wingW / 2, t, wz, wingW, wingD, l(9), lime2, U.ashlar, lime); ks(i, e - W / 2 - wingW / 2, t + l(9), wz, wingW, wingD, lime);
  g -= chD + osD;
  // the Osireion, buried under a planted mound behind the temple
  const gap = l(6), mL = l(70), mW = l(44), mz = g - gap - mL / 2, mh = l(3.2);
  i.frustum(e, t - .05, mz, mW, mL, mW - l(10), mL - l(10), mh, earth, U.rubble, earth2, U.rubble);
  for (let a = 0; a < 6; a++) for (let b = 0; b < 9; b++) {
    const x = e + (a - 2.5) * l(5.5), z = mz + (b - 4) * l(6.2), j = Jt(a * 9 + b, 4);
    i.cylinder(x, t + mh - .05, z, l(.25), l(.18), l(1.8), 6, bark, 0, U.ashlar);
    i.cylinder(x, t + mh + l(1.4), z, l(1.6 + j), l(.2), l(3.6 + j * 2), 8, (a + b) % 2 ? leaf : leaf2, j, U.rubble);
  }
  // entrance shaft near the north-west corner of the enclosure (to the right of the axis, behind the temple)
  const ex = e + mW / 2 - l(4), ez = g - gap + l(2);
  i.box(ex, t, ez, l(5.5), l(3), l(3.4), lime2, U.ashlar, lime);
  Fh(i, ex, t + .01, ez + l(1.5) + .02, l(3.25), l(2.8), dark);
  return {height: hallH + terr, prim: {cx: e, cz: n - (n - g) / 2, ax: W / 2 + wingW / 2, az: (n - g) / 2, y0: t, h: hallH * .8, tx: 0, tz: 0}};
}

// Serapeum, Roman phase (rebuilt after 181, finished by about 217): temple of Serapis at the west end of the
// compressed court, facing the east propylon. Its order, size and podium are estimated (McKenzie et al. 2004
// reconstruct the plan; their dimensions were not used here). Grey granite shafts as in the colonnades.
function mhSerapisTemple(i, t) {
  const marble = Ee('#e7e1d3'), marble2 = Ee('#d6cdb9'), gran = Ee('#8d928c'), capc = Ee('#e9dfc6'), dark = Ee('#2b2520'), roof = Ee('#a0694c');
  const x1 = .45, x0 = -11.6, zc = 5, Wz = 6.6, pod = l(2.6), colH = l(11.5), front = x1 - l(2.5);
  i.box((x0 + front) / 2, t, zc, front - x0, Wz, pod, marble2, U.ashlar, marble); // podium
  for (let k = 0; k < 12; k++) i.box(front + (k + .5) * (x1 - front) / 12, t, zc, (x1 - front) / 12 + .01, Wz * .55, pod * (1 - (k + .5) / 12), k % 2 ? marble : marble2, U.ashlar); // stairs
  for (const k of [-1, 1]) i.box(front + (x1 - front) / 2, t, zc + k * (Wz * .55 / 2 + l(.6)), x1 - front, l(1.2), pod * .55, marble2, U.ashlar);
  const cella0 = x0 + l(1.2), cella1 = front - l(7.5), y = t + pod;
  i.box((cella0 + cella1) / 2, y, zc, cella1 - cella0, Wz - l(3.2), colH + l(.6), marble, U.ashlar);
  Fh2(i, cella1, y, zc, l(2.8), l(6.5), dark);
  const cols = [];
  for (let k = 0; k < 6; k++) cols.push([front - l(1.1), zc - Wz / 2 + l(1.1) + k * (Wz - l(2.2)) / 5]);
  for (let r = 1; r < 3; r++) for (const k of [0, 5]) cols.push([front - l(1.1) - r * l(3.2), zc - Wz / 2 + l(1.1) + k * (Wz - l(2.2)) / 5]);
  for (let r = 0; r < 6; r++) for (const k of [0, 5]) { const x = cella1 - l(1.4) - r * (cella1 - cella0 - l(2)) / 5; cols.push([x, zc - Wz / 2 + l(1.1) + k * (Wz - l(2.2)) / 5]); }
  for (const [x, z] of cols) {
    i.box(x, y, z, l(1.5), l(1.5), l(.5), marble2, U.ashlar);
    i.cylinder(x, y + l(.5), z, l(.62), l(.54), colH - l(2), 12, gran, 0, U.granite);
    i.cylinder(x, y + l(.5) + colH - l(2), z, l(.56), l(.82), l(1.5), 12, capc, 0, U.ashlar); // Corinthian bell
    i.box(x, y + colH - l(.1), z, l(1.75), l(1.75), l(.3), capc, U.ashlar);
  }
  const ent = y + colH + l(.2), Lx = front - x0;
  i.box((x0 + front) / 2, ent, zc, Lx, Wz, l(2.2), marble, U.ashlar, marble2); // entablature
  for (let k = 0; k < 10; k++) { // pitched roof and the eastern pediment
    const a = k / 10, b = (k + 1) / 10, h = l(3.6);
    const z0 = zc - Wz / 2 + a * Wz, z1 = zc - Wz / 2 + b * Wz, y0 = ent + l(2.2) + h * (1 - Math.abs(a * 2 - 1)), y1 = ent + l(2.2) + h * (1 - Math.abs(b * 2 - 1));
    i.quad([x0, y0, z0], [front + .02, y0, z0], [front + .02, y1, z1], [x0, y1, z1], roof, [(x0 + front) / 2, ent, zc], U.brick);
  }
  i.tri([front + .03, ent + l(2.2), zc - Wz / 2], [front + .03, ent + l(2.2), zc + Wz / 2], [front + .03, ent + l(2.2) + l(3.6), zc], marble, [front - 1, ent, zc], U.ashlar);
  return {height: ent + l(5.8) - t, prim: {cx: (x0 + x1) / 2, cz: zc, ax: (x1 - x0) / 2, az: Wz / 2, y0: t, h: ent - t, tx: 0, tz: 0}};
}
function Fh2(i, x, y, z, w, h, c) { // a dark doorway on a face looking toward +x
  i.quad([x + .01, y, z - w / 2], [x + .01, y, z + w / 2], [x + .01, y + h, z + w / 2], [x + .01, y + h, z - w / 2], c, [x - 3, y + h / 2, z], U.dark);
}
