// Egyptian landmarks, fifth batch (2026-12-06): distant views taken over from the other edition of the game
// (its table of real-scale views, entries alexandria and elephantine), rebuilt with the helpers of this edition.
// Bearings and distances are those of that table. Recorded: the two obelisks before the Caesareum were about 21 m
// high (Thutmose III, with added columns of Ramesses II). The form of the Serapeum and the size of the hill of
// Qubbet el-Hawa are estimates of that edition.
MH_RELIEF_SITES.caesareum = {obelisk: 'thutmose3', kings: ['thutmose3', 'ramesses2'], gods: ['atum', 'rahorakhty']};
function mhCaesareumObelisks(i, t, x, z) {
  const prev = mhReliefSite; mhReliefSite = 'caesareum';
  for (const s of [-1, 1]) mhObelisk(i, x + s * l(7), t, z, 21, 2.4);
  mhReliefSite = prev;
  i.box(x, t - .03, z, l(30), l(12), .1, Ee('#cfc3a8'), U.ashlar);
  return {height: l(23), prim: null};
}
// The Serapeum on its hill in the south-west of Alexandria, its front toward the city.
function mhRhakotisSerapeum(i, t, x, z) {
  const hill = l(14);
  i.frustum(x, t - .2, z, l(190), l(160), l(64), l(76), hill + .2, Ee('#c8b592'), U.rubble, Ee('#b8a482'));
  mhXf(i, x, z, 3.837, q => mhPeripteral(q, 0, t + hill, 0, {W: 24, L: 42, colH: 14, nx: 6, nz: 11, order: 'corinthian', podium: 3, steps: 10, col: '#e6dcc4', cella: {W: 14, L: 27, dz: -3, porch: 5.5, front: 2}}));
  return {height: hill + l(25), prim: null};
}
// Qubbet el-Hawa: the hill on the west bank opposite Aswan, with two rows of rock tombs and the causeways up from the river.
function mhQubbetElHawa(i, t, x0, zc) {
  const L = l(600), H = l(60), rock = Ee('#c9a777'), rock2 = Ee('#b38f62'), dark = Ee('#231a12'), wb = l(190), wt = l(70);
  i.frustum(x0, t - .5, zc, wb, L, wt, L * .8, H + .5, rock, U.bedrock, rock2);
  const face = hgt => x0 + wb / 2 - (wb - wt) / 2 * (hgt / H);                                  // the east slope at a given height
  for (const [hm, n, dw] of [[18, 12, 3.2], [34, 5, 2.4]]) { const y = t + l(hm), xf = face(l(hm));
    i.box(xf + l(1.5), y - l(.6), zc, l(5), L * .62, l(.6), rock2, U.bedrock);                  // the terrace before the tombs
    for (let k = 0; k < n; k++) { const z = zc + (k - (n - 1) / 2) * L * .6 / n + (Jt(k, hm) - .5) * l(8), w = l(dw * (.8 + Jt(k, 7) * .6)), h = l(dw * 1.25);
      i.box(xf - l(1.2), y, z, l(3), w + l(2.4), h + l(1.6), rock.map(v => v * 1.04), U.bedrock);
      i.quad([xf + l(.32), y, z - w / 2], [xf + l(.32), y, z + w / 2], [xf + l(.32), y + h, z + w / 2], [xf + l(.32), y + h, z - w / 2], dark, [xf - 3, y, z], U.dark); } }
  for (const dz of [-l(60), l(45)]) for (let k = 0; k < 9; k++) { const f = (k + .5) / 9, hgt = l(18) * f;
    i.box(face(hgt) + l(2) + (1 - f) * l(4), t, zc + dz, l(8.6), l(5), hgt, rock2, U.bedrock, rock); }
  return {height: H, prim: null};
}
// end of the fifth batch of landmarks
