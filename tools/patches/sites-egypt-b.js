// Site builders, batch B. World units: tiles; monuments north of the forecourt (z < 3.5) unless noted.

// Hermopolis: the Great Tetrastylon at the crossing of Antinoe Street and the Dromos of Hermes (named in a
// papyrus of AD 267), the dromos north to the temple of Thoth (220 x 110 cubits, Nectanebo I), its portico of
// Philip Arrhidaeus (two rows of six columns; height estimated), and colossal baboons of Amenhotep III (four;
// height estimated). Placed beyond the north edge of the compressed town map.
function mhHermopolisSite(i, t) {
  const lime = Ee('#ddd0b3'), lime2 = Ee('#c9b996'), quartz = Ee('#c8a46e'), granite = Ee('#8d8a86'), pave = Ee('#cbb894');
  const x = 7.5, zc = -4;
  i.box(x, t - .02, zc - 50, l(7), 100, l(.12), pave, U.ashlar);              // the Dromos of Hermes (north–south)
  i.box(x, t - .02, zc, 160, l(7), l(.12), pave, U.ashlar);                    // Antinoe Street (east–west)
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {                  // the tetrastylon: four columns bearing statues
    const cx = x + a * l(6), cz = zc + b * l(6);
    i.box(cx, t, cz, l(2.4), l(2.4), l(2.2), lime, U.ashlar);
    i.cylinder(cx, t + l(2.2), cz, l(.75), l(.68), l(13), 14, granite, 0, U.granite);
    i.cylinder(cx, t + l(15.2), cz, l(.7), l(1.0), l(1.2), 12, lime, 0, U.ashlar);
    i.box(cx, t + l(16.4), cz, l(1.6), l(1.6), l(.5), lime, U.ashlar);
    i.cylinder(cx, t + l(16.9), cz, l(.42), l(.36), l(2.6), 10, Ee('#8a6a3c'), 0, U.bronze);
  }
  const tz = zc - l(110);                                                     // temple of Thoth
  mhMudEnclosure(i, x, t, tz - l(40), 150, 160, 12, 8, [{side: 's', at: .5, w: 14}]);
  const W = l(115), L = l(57);
  i.box(x, t, tz - l(20) - L / 2, W * .7, L, l(16), lime, U.ashlar, lime2); ks(i, x, t + l(16), tz - l(20) - L / 2, W * .7, L, lime2);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) {                    // the portico: 2 x 6 columns
    const cx = x - l(22) + k * l(8.8), cz = tz - l(4) - r * l(8);
    i.cylinder(cx, t, cz, l(1.6), l(1.4), l(14), 16, lime, 0, U.ashlar); i.cylinder(cx, t + l(14), cz, l(1.4), l(2.4), l(2.2), 14, Ee('#d9c49a'), 0, U.ashlar);
  }
  i.box(x, t + l(16.2), tz - l(8), l(50), l(14), l(2.2), lime, U.ashlar, lime2);
  for (const [k, dx] of [-1.8, -1.2, 1.2, 1.8].entries()) mhBaboon(i, x + l(dx * 7), t, tz + l(14 + (k % 2) * 6), 4.5, '#c8a46e'); // baboons flanking the way
  return {height: l(20), prim: null};
}

// Herakleopolis is built from the temple model (Jy); see the site data.

// Hierakonpolis: the mud-brick "Fort" of Khasekhemwy (67 x 57 m, walls 5 m thick, about 10 m high, niched
// palace-facade), the town mound with the Ptolemaic temple (size unknown), and across the river the Great
// Walls of Elkab (about 520 x 590 m, 12 m thick, about 11 m high).
function mhHierakonpolisSite(i, t) {
  const mud = Ee('#9a8160'), mud2 = Ee('#8a7254'), sand = Ee('#d2b98e'), stone = Ee('#cdb88f'), water = Ee('#4e7a78'), dark = Ee('#2a211b');
  const fx = 2.5, fz = -22, W = l(67), D = l(57), H = l(10), T = l(5);
  mhMudEnclosure(i, fx, t, fz, 67, 57, 10, 5, [{side: 's', at: .62, w: 4}, {side: 'e', at: .35, w: 3.5}], '#9a8160');
  for (let k = 0; k < 16; k++) {                                              // palace-facade niching on the south face
    const nx = fx - W / 2 + (k + .5) * W / 16; if (Math.abs(nx - (fx - W / 2 + .62 * W)) < l(3)) continue;
    i.box(nx, t, fz + D / 2 + T / 2 + l(.25), l(1.6), l(.5), H * .96, k % 2 ? mud : mud2, U.brick);
  }
  i.box(14, t, -12, l(30), l(30), l(4), sand, U.rubble, sand);                 // the town mound
  i.box(14, t + l(4), -12, l(10), l(16), l(7), stone, U.ashlar); Fh(i, 14, t + l(4), -12 + l(8) + .02, l(2.5), l(4.5), dark); // Ptolemaic temple (estimated)
  i.quad([17, t - l(1), -200], [60, t - l(1), -200], [60, t - l(1), 60], [17, t - l(1), 60], water, [38, t - 5, -60], U.sea);
  mhMudEnclosure(i, 60 + l(260), t, -60, 520, 590, 11, 12, [{side: 'w', at: .5, w: 6}], '#9c8462'); // Elkab across the Nile
  return {height: l(11), prim: null};
}

// Heliopolis in the Roman period: "now entirely deserted" (Strabo 17.1.27); the red granite obelisk of
// Senusret I still standing, other obelisks fallen and fire-marked, the temple on its mound in ruins (axis
// NW–SE, not yet quarried), the houses of the priests where Plato and Eudoxus were said to have studied.
function mhHeliopolisSite(i, t) {
  const lime = Ee('#d7c9a8'), lime2 = Ee('#c2b391'), mud = Ee('#9a8160'), red = Ee('#a06b5b'), scorch = Ee('#6e4c40');
  mhMudEnclosure(i, 7.5, t, -60, 300, 220, 8, 10, [{side: 's', at: .5, w: 20}], '#9a8160');   // temenos (size estimated)
  mhObelisk(i, 7.5, t, -14, 20.4, 1.9, '#a06b5b');
  for (const [x, z, len, ang] of [[-2, -30, 19, .3], [18, -36, 22, -.2]]) {                   // fallen obelisks
    const L = l(len), w = l(1.7), c = Math.cos(ang), s = Math.sin(ang);
    for (let k = 0; k < 6; k++) { const f = (k + .5) / 6, px = x + c * (f - .5) * L, pz = z + s * (f - .5) * L, ww = w * (1 - f * .3);
      i.box(px, t, pz, Math.abs(c) * L / 6 + Math.abs(s) * ww + .02, Math.abs(s) * L / 6 + Math.abs(c) * ww + .02, ww, k % 3 === 1 ? scorch : red, U.granite); }
  }
  const tx = 7.5, tz = -55;                                                                   // the temple ruin on its mound
  i.box(tx, t, tz, l(70), l(110), l(2.5), Ee('#cbb48e'), U.rubble);
  for (let k = 0; k < 12; k++) { const j = Jt(k, 7); i.box(tx - l(28) + (k % 4) * l(18), t + l(2.5), tz - l(40) + (k / 4 | 0) * l(30), l(14), l(2.5), l(2 + j * 5), k % 2 ? lime : lime2, U.ashlar); }
  for (let k = 0; k < 10; k++) { const j = Jt(k, 4); i.cylinder(tx - l(20) + (k % 5) * l(10), t + l(2.5), tz + l(30) + (k / 5 | 0) * l(10), l(1.2), l(1.2), l(1 + j * 4), 12, lime, 0, U.ashlar); }
  for (let k = 0; k < 6; k++) { const hx = -6 + (k % 3) * 4.5, hz = -6 - (k / 3 | 0) * 5; i.box(hx, t, hz, l(8), l(9), l(2 + Jt(k, 2) * 2.5), mud, U.brick, mud); } // priests' houses, roofless
  return {height: l(21), prim: null};
}

// Karanis: multi-storey mud-brick houses in blocks along two broad north–south streets, a granary with vaulted
// chambers round a court, the limestone South Temple (Pnepheros and Petesouchos; facade to the east, paved walk,
// colonnaded court), the North Temple with its pylon (being abandoned in the mid-3rd century), dovecotes.
function mhKaranisSite(i, t) {
  const mud = Ee('#a58b66'), mud2 = Ee('#957a58'), lime = Ee('#d9ccad'), dark = Ee('#2a211b'), wood = Ee('#6b4a2c');
  i.box(7.5, t - .3, -30, 70, 70, l(1), Ee('#bfa57f'), U.rubble);
  for (const sx of [3.5, 11.5]) i.box(sx, t - .02, -30, l(5), 60, l(.1), Ee('#c9b28c'), U.ashlar); // the two broad streets
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
    if (c === 1 && r < 2) continue;
    const hx = [-2, 7.5, 15.5, 22][c], hz = -4 - r * 6, h = l(6 + ((r * 3 + c) % 3) * 2.5);
    i.box(hx, t, hz, l(9), l(9), h, (r + c) % 2 ? mud : mud2, U.brick, mud);
    Fh(i, hx, t + .01, hz + l(4.52), l(1.2), l(2), dark);
    if ((r + c) % 3 === 0) { i.cylinder(hx + l(2), t + h, hz, l(1.6), l(1.2), l(2.6), 10, Ee('#c2a47c'), 0, U.brick); } // dovecote
  }
  const gx = 7.5, gz = -6;                                                            // granary: vaulted chambers round a court
  for (const [dx, dz, w, d] of [[0, -l(7), l(16), l(3)], [-l(6.5), 0, l(3), l(12)], [l(6.5), 0, l(3), l(12)]]) {
    i.box(gx + dx, t, gz + dz, w, d, l(3.2), mud2, U.brick, mud);
    const n = Math.round(Math.max(w, d) / l(2.6));
    for (let k = 0; k < n; k++) { const along = w > d, px = along ? gx + dx - w / 2 + (k + .5) * w / n : gx + dx, pz = along ? gz + dz : gz + dz - d / 2 + (k + .5) * d / n;
      i.cylinder(px, t + l(3.2), pz, l(1.15), l(.3), l(1.1), 8, mud, 0, U.brick); }
  }
  const sx = 24, sz = -32;                                                            // South Temple, facade east
  i.box(sx - l(6), t, sz, l(20), l(14), l(6), lime, U.ashlar);
  i.frustum(sx + l(6), t, sz, l(3), l(16), l(2.4), l(14), l(8), lime, U.ashlar);
  Fh2(i, sx + l(7.5), t, sz, l(2.4), l(4.5), dark);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) i.cylinder(sx + l(10 + k * 3.5), t, sz + s * l(5), l(.45), l(.4), l(5), 10, lime, 0, U.ashlar);
  i.box(sx + l(20), t - .02, sz, l(16), l(3), l(.1), Ee('#d2c3a0'), U.ashlar);
  const nx = -10, nz = -40;                                                           // North Temple with pylon, neglected
  i.box(nx, t, nz, l(12), l(18), l(5.5), Ee('#cbbd9c'), U.ashlar);
  for (const s of [-1, 1]) i.frustum(nx + s * l(4.5), t, nz + l(10), l(6), l(3), l(5), l(2.4), l(7), Ee('#cbbd9c'), U.ashlar);
  for (let k = 0; k < 5; k++) i.box(nx - l(4) + k * l(2), t, nz + l(13 + Jt(k, 2) * 2), l(1.4), l(1), l(.6), Ee('#d2b98e'), U.rubble); // drifting sand
  return {height: l(12), prim: null};
}

// Canopus: the canal from Alexandria with festive boats (Strabo 17.1.17), and the sanctuary of Serapis inside
// a wall 103 m long and 3 m wide (the identification and the temple's form are estimated), red granite columns.
function mhCanopusSite(i, t) {
  const water = Ee('#4e7a78'), lime = Ee('#ddd2bb'), red = Ee('#a06b5b'), wood = Ee('#6b4a2c'), sail = Ee('#e8dcc4'), dark = Ee('#2a211b');
  i.quad([-60, t - l(1), -6], [80, t - l(1), -6], [80, t - l(1), -1], [-60, t - l(1), -1], water, [0, t - 5, -3], U.sea); // the canal
  for (let k = 0; k < 6; k++) { const bx = -6 + k * 5, bz = -3.5;
    i.box(bx, t - l(.8), bz, l(7), l(2.4), l(.9), wood, U.ashlar); i.box(bx, t + l(.1), bz, l(3), l(1.8), l(.25), Ee('#c8a65e'), U.ashlar);
    if (k % 2) { i.cylinder(bx, t, bz, l(.1), l(.08), l(4.5), 6, wood, 0, U.ashlar); i.box(bx + l(.1), t + l(1.5), bz, l(.05), l(2.6), l(2.6), sail, U.casing); } }
  const cz = -30, W = l(103), D = l(80);
  for (const [dx, dz, w, d] of [[0, -D / 2, W, l(3)], [0, D / 2, W, l(3)], [-W / 2, 0, l(3), D], [W / 2, 0, l(3), D]]) {
    if (dz > 0) { for (const s of [-1, 1]) i.box(7.5 + s * (W / 4 + l(4)), t, cz + dz, W / 2 - l(8), d, l(7), lime, U.ashlar); continue; }
    i.box(7.5 + dx, t, cz + dz, w, d, l(7), lime, U.ashlar);
  }
  i.box(7.5, t, cz + D / 2, l(14), l(5), l(11), lime, U.ashlar); Fh(i, 7.5, t + .01, cz + D / 2 + l(2.52), l(4), l(7), dark);
  const tz = cz - l(8);
  i.box(7.5, t, tz, l(30), l(40), l(12), lime, U.ashlar); ks(i, 7.5, t + l(12), tz, l(30), l(40), lime);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) i.cylinder(7.5 - l(12.5) + k * l(5), t, tz + l(22) + r * l(5), l(.8), l(.7), l(10), 14, red, 0, U.granite);
  i.box(7.5, t + l(10), tz + l(24.5), l(30), l(8), l(1.4), lime, U.ashlar);
  for (let k = 0; k < 5; k++) i.box(-14 + k * 3.5, t, -10, l(8), l(7), l(4 + (k % 2) * 2), Ee('#d9cdb4'), U.ashlar); // resorts by the canal
  return {height: l(12), prim: null};
}

// Ptolemais Hermiou: a Greek polis on the west bank; only mounds and part of a quay survive, so the council
// house, temples (Zeus, Dionysos), the theatre and the streets here are an estimated picture of a Greek city.
function mhPtolemaisSite(i, t) {
  const lime = Ee('#e2d9c6'), water = Ee('#4e7a78'), quay = Ee('#b8a585'), tile = Ee('#a76a4c');
  i.quad([17, t - l(1), -120], [80, t - l(1), -120], [80, t - l(1), 40], [17, t - l(1), 40], water, [40, t - 5, -40], U.sea);
  i.box(16.8, t - l(1.2), -40, l(2.4), 160, l(1.4), quay, U.ashlar);
  mhGreekTemple(i, 2, t, -14, 14, 26, 9, 6);                                   // Zeus (estimated)
  mhGreekTemple(i, 13, t, -24, 11, 20, 7.5, 4, '#e8dfcc');                     // Dionysos (estimated)
  const bx = 6, bz = -36;                                                     // council house (estimated)
  i.box(bx, t, bz, l(24), l(20), l(9), lime, U.ashlar); for (const s of [-1, 1]) i.quad([bx + s * l(12), t + l(9), bz - l(10)], [bx + s * l(12), t + l(9), bz + l(10)], [bx, t + l(13), bz + l(10)], [bx, t + l(13), bz - l(10)], tile, [bx, t, bz], U.brick);
  for (let k = 0; k < 6; k++) i.cylinder(bx - l(10) + k * l(4), t, bz + l(11.5), l(.4), l(.36), l(6.5), 12, lime, 0, U.ashlar);
  const thx = -8, thz = -40;                                                  // theatre (estimated)
  for (let r = 0; r < 12; r++) for (let a = 0; a < 14; a++) { const a0 = Math.PI * (a / 14), a1 = Math.PI * ((a + 1) / 14), rad = l(12 + r * 1.6), y = t + r * l(.55);
    i.quad([thx + Math.cos(a0) * rad, y + l(.55), thz - Math.sin(a0) * rad], [thx + Math.cos(a1) * rad, y + l(.55), thz - Math.sin(a1) * rad], [thx + Math.cos(a1) * (rad + l(1.6)), y + l(.55), thz - Math.sin(a1) * (rad + l(1.6))], [thx + Math.cos(a0) * (rad + l(1.6)), y + l(.55), thz - Math.sin(a0) * (rad + l(1.6))], lime, [thx, y - 5, thz], U.ashlar);
    i.quad([thx + Math.cos(a0) * rad, y, thz - Math.sin(a0) * rad], [thx + Math.cos(a1) * rad, y, thz - Math.sin(a1) * rad], [thx + Math.cos(a1) * rad, y + l(.55), thz - Math.sin(a1) * rad], [thx + Math.cos(a0) * rad, y + l(.55), thz - Math.sin(a0) * rad], Ee('#d6ccb7'), [thx, y, thz], U.ashlar); }
  i.box(thx, t, thz + l(4), l(30), l(5), l(8), lime, U.ashlar);
  return {height: l(13), prim: null};
}

// Mons Porphyrites: the purple-red mountains of the Eastern Desert, the walled fort, the temple of Serapis
// (lintels naming the governor Rammius Martialis, 117–119), wells, and the dry-stone causeway (1,400 m) up to
// the quarries with porphyry blocks on its slipways. The fort's and temple's sizes and forms are estimated.
function mhPorphyritesSite(i, t) {
  const rock = Ee('#7d4b4a'), rock2 = Ee('#6a3e3f'), stone = Ee('#a98d74'), porph = Ee('#6e2f3c'), dark = Ee('#2a211b'), lime = Ee('#d8cbb0');
  sa(i, -50, 70, -110, -30, t, l(160), rock2, 13);
  for (let k = 0; k < 7; k++) { const j = Jt(k, 5); i.frustum(-30 + k * 16, t - .05, -60 - j * 25, l(140 + j * 80), l(120 + j * 60), l(30), l(26), l(220 + j * 200), k % 2 ? rock : rock2, U.bedrock, rock2, U.bedrock); }
  mhMudEnclosure(i, 2, t, -14, 40, 40, 5, 2.4, [{side: 's', at: .5, w: 3}], '#a98d74'); // the fort (size estimated)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) i.box(2 - l(14) + c * l(9), t, -14 - l(12) + r * l(9), l(7), l(7), l(3), stone, U.rubble, stone);
  const tx = 14, tz = -12;                                                    // Serapis temple on a podium with stairs
  i.box(tx, t, tz, l(12), l(16), l(1.6), lime, U.ashlar); for (let k = 0; k < 6; k++) i.box(tx, t + k * l(.27), tz + l(8) + l(3) - k * l(.5), l(6), l(.5), l(.27) + .01, lime, U.ashlar);
  i.box(tx, t + l(1.6), tz - l(2), l(10), l(10), l(6), lime, U.ashlar);
  for (let k = 0; k < 4; k++) i.cylinder(tx - l(4.2) + k * l(2.8), t + l(1.6), tz + l(5.5), l(.42), l(.38), l(5.6), 12, lime, 0, U.ashlar);
  i.box(tx, t + l(7.2), tz + l(3), l(11), l(5), l(.9), lime, U.ashlar);
  for (let k = 0; k < 40; k++) { const f = k / 40, cx = 22 + f * 30, cz = -24 - f * 26; // causeway climbing the flank of the mountain
    i.box(cx, t, cz, l(7), l(7), l(2) + f * l(70), stone, U.rubble); }
  for (let k = 0; k < 5; k++) i.box(23 + k * 1.4, t, -4 - k * 1.2, l(2.6), l(1.6), l(1.4), porph, U.granite); // porphyry blocks on the loading ramp
  i.cylinder(-6, t, -2, l(2), l(2), l(.8), 14, stone, 0, U.rubble); i.cylinder(-6, t + l(.8), -2, l(1.6), l(1.6), .01, 14, dark, 0, U.dark); // a well
  return {height: l(40), prim: null};
}
