// Tyre, Gaza and Coptos: real-scale views beyond the edge of their maps (2026-12-06).
// Tyre: the monumental arch on the road from the mainland (about 20 m high) and the hippodrome beside it (about 480 m
// long). Gaza: the city on its hill inland of the harbour, with the round temple of Marnas, which Mark the Deacon
// describes as round, with two porticoes one inside the other and a dome in the middle (quoted from memory; height and
// size are estimates). Coptos: the temple of Min and Isis, looking west toward the river (size estimated).
MH_RELIEF_SITES.coptos_crossroads = {kings: ['pharaoh'], gods: ['min', 'isis', 'horus']};
// A hippodrome with its long axis north-south: starting gates at the north end, the curved end at the south.
function mhHippodrome(i, t, cx, cz, Lm, Wm) {
  const L = l(Lm), W = l(Wm), st = Ee('#d8ccb0'), st2 = Ee('#c2b594'), bank = l(14), track = W - 2 * bank, zs = cz + L / 2 - W / 2;
  i.box(cx, t - .03, cz, W, L, .08, Ee('#d9c8a0'), U.rubble);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) i.box(cx + s * (track / 2 + bank * (k + .5) / 4), t, cz - W / 4, bank / 4 + .02, L - W / 2, l(2.2 + k * 2.6), st, U.ashlar, st2);
  for (let a = 0; a <= 14; a++) { const th = Math.PI * a / 14, r = track / 2 + bank / 2; i.box(cx + Math.cos(th) * r, t, zs + Math.sin(th) * r, bank, bank, l(9), st, U.ashlar, st2); }
  i.box(cx, t, cz, l(6), L * .56, l(1.6), st2, U.ashlar);                                             // the barrier down the middle
  mhObelisk(i, cx, t + l(1.6), cz, 9, 1.1);
  for (const s of [-1, 1]) i.cylinder(cx, t, cz + s * L * .3, l(1.7), l(.5), l(5), 10, st, 0, U.ashlar);
  mhArchWall(i, cx, t, cz - L / 2 + l(3), 86, 8.5, 5, Array.from({length: 12}, (_, k) => [(k - 5.5) * 6.6, 4.2, 4.4]), st, U.ashlar, st2);
  return {height: l(11), prim: null};
}
// The arch of Tyre with its colonnaded road, in a frame where the road runs along z and the arch stands at the origin.
function mhTyreArch(i, t) {
  const st = Ee('#dccfb0'), st2 = Ee('#c6b792');
  mhArchWall(i, 0, t, 0, 21, 20, 4.6, [[0, 7.4, 10.5], [-7.4, 2.8, 3.6], [7.4, 2.8, 3.6]], st, U.ashlar, st2);
  i.box(0, t + l(20), 0, l(22), l(5.6), l(.7), st2, U.ashlar, st);
  mhColonnadeStreet(i, t, 0, l(150), l(6), {road: 11, walk: 3, colH: 5.6, bay: 3.4, order: 'corinthian'});
  mhColonnadeStreet(i, t, 0, -l(6), -l(200), {road: 11, walk: 3, colH: 5.6, bay: 3.4, order: 'corinthian'});
  return {height: l(21), prim: null};
}
// Gaza on its hill, walled, with the round temple in the middle of the town.
function mhGazaCity(i, t, cx, cz) {
  const hill = l(22), Y = t + hill, st = Ee('#e2d8c2'), st2 = Ee('#c9bd9f'), roof = Ee('#a8573d');
  i.frustum(cx, t - .2, cz, l(430), l(370), l(252), l(212), hill + .2, Ee('#c9b78f'), U.rubble, Ee('#bba77f'));
  mhMudEnclosure(i, cx, Y, cz, 236, 196, 6, 3, [{side: 'w', at: .5, w: 8}, {side: 's', at: .4, w: 8}], '#cdbf9f');
  for (let k = 0; k < 70; k++) { const a = Jt(k, 3) * 6.283, r = .25 + Jt(k, 5) * .72, w = l(8 + Jt(k, 9) * 8);
    i.box(cx + Math.cos(a) * l(108) * r, Y, cz + Math.sin(a) * l(88) * r, w, l(8 + Jt(k, 11) * 7), l(4.5 + Jt(k, 13) * 5), st, U.ashlar, st2); }
  const R = l(12);
  cx -= l(38);                                                                                        // the temple stands toward the sea side of the town, on a terrace
  i.cylinder(cx, Y, cz, l(28), l(26), l(6), 36, st2, 0, U.ashlar);
  const y0 = Y + l(6);
  for (const [r, n] of [[17, 22], [23, 30]]) for (let k = 0; k < n; k++) { const a = k * 6.2832 / n; mhOrderColumn(i, cx + Math.cos(a) * l(r), y0, cz + Math.sin(a) * l(r), l(8), 'corinthian', st, st, 8); }
  i.cylinder(cx, y0 + l(8), cz, l(24.2), l(23.4), l(1.1), 36, roof, 0, U.brick);                       // the roof of the two porticoes
  i.cylinder(cx, y0, cz, R, R, l(14), 28, st, 0, U.ashlar);
  for (let k = 0; k < 6; k++) { const a0 = k * Math.PI / 12, a1 = (k + 1) * Math.PI / 12;              // the dome
    i.cylinder(cx, y0 + l(14) + l(8) * Math.sin(a0), cz, R * Math.cos(a0), Math.max(.02, R * Math.cos(a1)), l(8) * (Math.sin(a1) - Math.sin(a0)), 28, Ee('#9ea3a1'), 0, U.bronze); }
  return {height: hill + l(29), prim: null};
}
// Coptos: the temple (front toward the west), inside its enclosure.
const MH_COPTOS_TEMPLE = {name: 'コプトスのミンとイシスの神殿', stone: '#d8c8a2', stone2: '#c1ae86', capital: '#dfcda6',
  pylon: {w: 52, h: 17, t: 8, gate: 6, batter: 3}, court: {L: 26, W: 44, cols: 6, colH: 8, colR: .8, kind: 'open', wallH: 9},
  hall: {W: 40, D: 22, H: 11, nx: 6, nz: 3, colH: 9.5, colR: 1, kind: 'open'}, inner: [{W: 34, D: 30, H: 9}]};
function mhCoptosTemple(i, t, x, z) {
  mhXf(i, x, z, Math.PI / 2, q => Jy(q, 0, t, 0, MH_COPTOS_TEMPLE));
  mhMudEnclosure(i, x + l(44), t, z, 170, 120, 8, 6, [{side: 'e', at: .5, w: 8}], '#8f7a5c');
  return {height: l(17), prim: null};
}
// end of Tyre, Gaza and Coptos
