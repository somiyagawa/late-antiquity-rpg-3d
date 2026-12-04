// Site builders for the new Egyptian districts (batch A). World units: tiles; the walkable forecourt is
// rows 4–10 of the map (z 4..10), and the monuments stand to the north (z < 3.5). l() converts metres.

// Tebtunis, Roman phase: the dromos reduced to a paved lane about 6 m wide between walls (from the end of
// the 1st century AD), cult dining halls (deipneteria) along it, houses with wooden windows to the east,
// a granary, and an opened crocodile tomb with mummies, some wrapped in discarded papyri.
function mhTebtunisSite(i, t) {
  const mud = Ee('#a58b66'), mud2 = Ee('#957a58'), pave = Ee('#c9b48f'), wood = Ee('#6b4a2c'), dark = Ee('#2a211b'), stone = Ee('#d6c3a0');
  const x = 7.5, z0 = 3.2, len = l(150), lane = l(6);
  i.box(x, t - .02, z0 - len / 2, lane, len, l(.15), pave, U.ashlar);
  for (const s of [-1, 1]) i.box(x + s * (lane / 2 + l(.4)), t, z0 - len / 2, l(.8), len, l(1.6), mud, U.brick, mud2);
  for (const [k, zz] of [8, 30, 52].entries()) { // deipneteria on the west side
    const hz = z0 - l(zz), hx = x - lane / 2 - l(9);
    i.box(hx, t, hz, l(14), l(10), l(4.2), k % 2 ? mud : mud2, U.brick, mud);
    Fh2(i, hx + l(7), t, hz, l(1.6), l(2.4), dark);
    for (let c = 0; c < 4; c++) i.cylinder(hx - l(4) + c * l(2.7), t + l(4.2), hz, l(.25), l(.25), l(.3), 6, wood, 0, U.ashlar);
  }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { // houses east of the lane, two storeys, wooden windows
    const hx = x + lane / 2 + l(8 + c * 11), hz = z0 - l(10 + r * 14), h = l(6.5 + ((r + c) % 2) * 1.4);
    i.box(hx, t, hz, l(9.5), l(11), h, (r + c) % 2 ? mud : mud2, U.brick, mud);
    for (const fy of [.25, .62]) i.quad([hx - l(4.76), t + h * fy, hz - l(1)], [hx - l(4.76), t + h * fy, hz + l(1)], [hx - l(4.76), t + h * fy + l(1.1), hz + l(1)], [hx - l(4.76), t + h * fy + l(1.1), hz - l(1)], wood, [hx, t + h / 2, hz], U.ashlar);
  }
  const gx = x + lane / 2 + l(46), gz = z0 - l(30); // granary (thesauros)
  i.box(gx, t, gz, l(18), l(24), l(5), mud2, U.brick, mud);
  for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) i.cylinder(gx - l(6) + a * l(6), t + l(5), gz - l(9) + b * l(6), l(2.6), l(.4), l(3.2), 10, mud, 0, U.brick);
  i.box(x, t, z0 - len - l(2), l(16), l(5), l(9), stone, U.ashlar); Fh(i, x, t + .01, z0 - len + l(.52), l(4.5), l(6), dark); // the temple gateway at the far end
  // the crocodile tomb: an opened pit by the lane, mummies laid in rows; two unwrapped papyrus cartonnage bundles
  const px = x - l(12), pz = z0 - l(1.5);
  i.box(px, t - l(1.6), pz, l(9), l(4.5), l(1.6), Ee('#3a2f25'), U.rubble);
  for (const s of [-1, 1]) i.box(px + s * l(4.7), t - l(1.6), pz, l(.5), l(4.6), l(1.8), mud, U.brick);
  for (let k = 0; k < 7; k++) {
    const mx = px - l(3.6) + k * l(1.2), len2 = l(2.4 + (k % 3) * .5), wrap = k === 2 || k === 5;
    i.box(mx, t - l(1.55), pz + l(.2), l(.55), len2, l(.42), wrap ? Ee('#d9c9a2') : Ee('#6f5638'), U.casing);
    i.box(mx, t - l(1.55), pz + l(.2) + len2 / 2 + l(.3), l(.32), l(.6), l(.3), Ee('#6f5638'), U.casing); // snout
    if (wrap) i.cylinder(mx + l(.5), t - l(1.55), pz - l(1.2), l(.12), l(.12), l(.5), 8, Ee('#e8dcc0'), 0, U.casing);
  }
  return {height: l(9), prim: null};
}

// Narmouthis (Medinet Madi): the long dromos lined with sphinxes runs south through the gate of the mud-brick
// enclosure to a kiosk; four lions and a lioness near its southern end (later finds); behind the gate the
// Ptolemaic vestibule with the doorjambs carrying Isidorus' four Greek hymns, and the Middle Kingdom temple.
function mhNarmouthisSite(i, t) {
  const sand = Ee('#d0b68c'), stone = Ee('#d9c6a0'), mud = Ee('#9e8460'), dark = Ee('#2a211b');
  const x = 7.5, kz = 1.2, len = l(230), gz = kz - len;
  i.box(x, t - .02, kz - len / 2, l(7), len, l(.12), Ee('#cbb48c'), U.ashlar); // the processional way
  // kiosk at the southern end: four columns and a roof slab
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) i.cylinder(x + a * l(2.6), t, kz + b * l(2.2), l(.5), l(.45), l(4.6), 12, stone, 0, U.ashlar);
  i.box(x, t + l(4.6), kz, l(7), l(6), l(.8), stone, U.ashlar);
  for (const [s, dz, lioness] of [[-1, -3.5, false], [1, -3.5, false], [-1, -8, false], [1, -8, true], [-1, -12.5, false]]) mhSphinx(i, x + s * l(5.2), t, kz + l(dz), 2.6, -s, true, lioness ? '#c9a878' : '#d2b688');
  for (let k = 0; k < 24; k++) for (const s of [-1, 1]) mhSphinx(i, x + s * l(5.2), t, kz - l(18 + k * 8.6), 2.4, -s, false);
  // enclosure and its south gate
  mhMudEnclosure(i, x, t, gz - l(55), 120, 110, 9, 6, [{side: 's', at: .5, w: 10}]);
  i.box(x, t, gz + l(.5), l(13), l(7), l(10), stone, U.ashlar); Fh(i, x, t + .01, gz + l(4.02), l(4), l(7), dark);
  // vestibule with the hymn doorjambs, then the small Middle Kingdom temple
  const vz = gz - l(22);
  i.box(x, t, vz, l(18), l(10), l(6.5), stone, U.ashlar);
  for (const s of [-1, 1]) { i.box(x + s * l(2.2), t, vz + l(5.3), l(1.4), l(1.2), l(5.5), stone, U.ashlar);
    mhReliefFace(i, 'gates', x + s * l(2.2), t + l(.3), vz + l(5.91), vz + l(5.91), l(1.3), l(1.3), l(4.8), {n: 6, seed: 90 + s, wear: .5}, 1, 'z', [.05, .02, .95, .98]); }
  Fh(i, x, t + .01, vz + l(5.02), l(3), l(4.8), dark);
  i.box(x, t, vz - l(26), l(14), l(30), l(6), Ee('#cdb991'), U.ashlar);
  return {height: l(10), prim: null};
}

// Naukratis (Kom Ge'if): the river port on the Canopic branch to the west, the Greek sanctuaries in the north
// (the Hellenion, Apollo, Hera, the Dioskouroi), and the vast mud-brick Great Temenos of Amun-Ra to the east.
// Sanctuary sizes, temple orders and the gate of the temenos are estimated; the temenos is about 265 x 227 m.
function mhNaukratisSite(i, t) {
  const water = Ee('#4e7a78'), quay = Ee('#b8a585'), mud = Ee('#9c8462'), mud2 = Ee('#8d7556');
  i.quad([-60, t - l(1), -120], [-1.2, t - l(1), -120], [-1.2, t - l(1), 40], [-60, t - l(1), 40], water, [-30, t - 5, 0], U.sea);
  i.box(-.5, t - l(1.2), -40, l(2), 160, l(1.4), quay, U.ashlar);
  for (const bz of [-6, 2, 8]) { i.box(-4, t - l(.9), bz, l(3), l(12), l(1.2), Ee('#6b4a2c'), U.ashlar); i.cylinder(-4, t, bz, l(.15), l(.12), l(9), 6, Ee('#6b4a2c'), 0, U.ashlar); }
  // the Great Temenos east of the town
  mhMudEnclosure(i, 16 + l(132), t, -10 - l(40), 265, 227, 14, 12, [{side: 'w', at: .62, w: 22}], '#9a8160');
  // Greek sanctuaries
  mhMudEnclosure(i, 9, t, -20, 60, 40, 4, 2.2, [{side: 's', at: .5, w: 6}], '#b29b78');      // the Hellenion
  i.box(9, t, -20, l(4), l(3), l(1.2), Ee('#e3dacb'), U.ashlar);                             // its altar
  mhGreekTemple(i, 2.5, t, -9, 11, 20, 7, 4);                                                // Apollo (Milesians)
  mhMudEnclosure(i, 2.5, t, -9, 26, 34, 3, 1.6, [{side: 's', at: .5, w: 5}], '#b29b78');
  mhGreekTemple(i, 15, t, -42, 12, 22, 7.5, 4, '#e8e0cf');                                    // Hera (Samians)
  mhMudEnclosure(i, -4, t, -34, 30, 26, 3, 1.6, [{side: 'e', at: .5, w: 5}], '#b29b78');     // the Dioskouroi
  for (let k = 0; k < 9; k++) { const hx = 4 + (k % 3) * 4.2, hz = -55 - (k / 3 | 0) * 5; i.box(hx, t, hz, l(7), l(8), l(5 + (k % 2) * 2), k % 2 ? mud : mud2, U.brick, mud); }
  return {height: l(14), prim: null};
}

// Athribis in the Delta (Tell Atrib): a large bath of fired brick, the foundations of the temples of Taharqa
// and Amasis with reused Ramesside blocks, and a workshop quarter with kilns. Plans and sizes are estimated.
function mhAthribisDeltaSite(i, t) {
  const brick = Ee('#a4664a'), stone = Ee('#cbb894'), mud = Ee('#957a58'), dark = Ee('#2a211b');
  mhRomanBath(i, 6.5, t, -10, 42, 24, 12);
  const fx = 22, fz = -28; // temple foundations
  i.box(fx, t, fz, l(40), l(60), l(1.4), stone, U.ashlar);
  for (let a = 0; a < 4; a++) for (let b = 0; b < 6; b++) i.cylinder(fx - l(12) + a * l(8), t + l(1.4), fz - l(20) + b * l(8), l(1.1), l(1.1), l(.6 + ((a * b) % 3) * .5), 12, stone, 0, U.ashlar);
  for (let k = 0; k < 14; k++) { const j = Jt(k, 3); i.box(fx + l(24) + j * l(10), t, fz + l(-20 + k * 3), l(2.2 + j), l(1.2), l(1 + j), Ee('#b9a27c'), U.ashlar); } // reused blocks
  for (let k = 0; k < 6; k++) { const kx = -6 + (k % 3) * 3.2, kz = -3 - (k / 3 | 0) * 4; i.box(kx, t, kz, l(5), l(5), l(3), mud, U.brick); i.cylinder(kx + l(3.4), t, kz, l(1.4), l(.8), l(2.6), 10, brick, 0, U.brick); }
  return {height: l(12), prim: null};
}

// Akoris (Tehna el-Gebel): the limestone cliff on the east bank; the half rock-cut "Roman Temple" (18 m long,
// facade 7 m high with a pylon-like top, a stairway 5 m long and 2.10 m wide), the peristyle along the Sacred
// Road of the Nero temple area on its slate pavement, a shaft of crocodile mummies, and the stela of Ptolemy V.
function mhAkorisSite(i, t) {
  const rock = Ee('#c9ad83'), rock2 = Ee('#b89c73'), lime = Ee('#ddd0b3'), slate = Ee('#6e6b66'), dark = Ee('#2a221b');
  const cz = -16, ch = l(32);
  sa(i, -40, 55, cz - 30, cz, t, ch, rock2, 9);
  i.box(7.5, t - .02, cz - 3, 95, 6, ch, rock, U.bedrock, rock2);
  // the Roman Temple: built front of a hemispeos, facade 7 m with a batter and cornice, stairway in front
  const tx = 7.5, tz = cz + l(4.2), fw = l(8.4), fh = l(7);
  i.frustum(tx, t + l(2), tz, fw, l(4), fw - l(.8), l(3.4), fh - l(1.2), lime, U.ashlar, lime);
  ks(i, tx, t + l(2) + fh - l(1.2), tz, fw - l(.8), l(3.4), lime);
  Fh(i, tx, t + l(2), tz + l(2.02), l(2.2), l(4), dark);
  mhReliefFace(i, 'registers', tx, t + l(2.3), tz + l(2.01), tz + l(1.71), fw * .92, (fw - l(.8)) * .92, fh - l(1.6), {n: 2, seed: 131, wear: .7}, 1, 'z', [.05, .05, .95, .95]);
  i.box(tx, t, tz + l(2) + l(.1), fw + l(1), l(1), l(2), lime, U.ashlar);
  for (let k = 0; k < 10; k++) i.box(tx, t + k * l(.2), tz + l(2.6) + l(5) - k * l(.5), l(2.1), l(.5), l(.2) + .01, lime, U.ashlar); // stairway 5 m x 2.10 m
  // the Nero temple area: a peristyle along the Sacred Road on slate slabs
  const rz = cz + l(18);
  i.box(-8, t - .02, rz, l(60), l(6), l(.12), slate, U.ashlar);
  for (let k = 0; k < 14; k++) for (const s of [-1, 1]) i.cylinder(-24 + k * 2.4, t, rz + s * l(3.6), l(.32), l(.28), l(4.6), 10, lime, 0, U.ashlar);
  for (const s of [-1, 1]) i.box(-8, t + l(4.6), rz + s * l(3.6), l(60), l(.8), l(.6), lime, U.ashlar);
  // shaft with crocodile mummies at the foot of the cliff
  const sx = 18, sz = cz + l(6);
  i.box(sx, t, sz, l(3.6), l(3.6), l(.6), rock2, U.bedrock); i.box(sx, t + l(.6), sz, l(2.6), l(2.6), .01, dark, U.dark);
  for (let k = 0; k < 3; k++) i.box(sx - l(.8) + k * l(.8), t + l(.6), sz + l(2.5), l(.5), l(2.2), l(.4), Ee('#6f5638'), U.casing);
  // the stela of Ptolemy V carved on the cliff (south-west slope)
  const stx = -14, sty = t + l(9);
  i.box(stx, sty, cz + l(.2), l(5), l(.4), l(7), rock, U.bedrock);
  mhReliefFace(i, 'registers', stx, sty + l(.3), cz + l(.41), cz + l(.41), l(4.4), l(4.4), l(6.2), {n: 2, seed: 141, wear: .8}, 1, 'z', [.04, .04, .96, .96]);
  return {height: ch, prim: null};
}
