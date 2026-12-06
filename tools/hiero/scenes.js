// ---------------------------------------------------------------------------------------------
// Who decorated which temple, and for which gods. Keys are the names of the temple models and zone ids.
// The kings are those whose cartouches stand on the walls (Porter & Moss, Topographical Bibliography;
// for the Graeco-Roman temples the dedication inscriptions of Edfu, Dendera, Kom Ombo, Philae and Esna).
const MH_RELIEF_SITES = {
  'ルクソール神殿': {obelisk: 'ramesses2', kings: ['ramesses2', 'amenhotep3'], gods: ['amun', 'mut', 'khonsu', 'amunking', 'min']},
  'カルナクのアメン大神殿': {obelisk: 'thutmose1', obeliskGod: 'amun', kings: ['seti1_karnak', 'ramesses2', 'thutmose3'], gods: ['amunking', 'mut', 'khonsu', 'montu', 'ptah']},
  'アビュドスのセティ1世神殿': {kings: ['seti1_abydos', 'ramesses2'], gods: ['osiris', 'isis', 'horus', 'amun', 'rahorakhty', 'ptah']},
  'デンデラのハトホル神殿': {kings: ['pharaoh', 'cleopatra7', 'caesarion', 'augustus', 'tiberius'], gods: ['hathor', 'horusbehdety', 'isis', 'osiris']},
  'エドフのホルス神殿': {kings: ['ptolemy12', 'ptolemy8', 'ptolemy4', 'ptolemy3'], gods: ['horusbehdety', 'hathor', 'isis', 'osiris']},
  'エスナのクヌム神殿': {kings: ['claudius', 'domitian', 'hadrian', 'pharaoh'], gods: ['khnum', 'neith', 'osiris', 'isis']},
  'コム・オンボの二重神殿': {kings: ['ptolemy6', 'ptolemy8', 'ptolemy12', 'tiberius', 'domitian'], gods: ['sobek', 'haroeris', 'hathor', 'khonsu']},
  'フィラエのイシス神殿': {kings: ['ptolemy12', 'ptolemy2', 'ptolemy8', 'augustus', 'tiberius', 'hadrian'], gods: ['isis', 'osiris', 'horus', 'hathor', 'khnum']},
  'アトリビスのレピト神殿': {kings: ['ptolemy12', 'tiberius', 'claudius', 'hadrian'], gods: ['min', 'repit', 'horus']},
  'ヘラクレオポリスのヘリシェフ神殿': {kings: ['ramesses2'], gods: ['heryshef', 'hathor', 'osiris']},
  'ゲベレインのハトホル神殿（丘の上）': {kings: ['pharaoh'], gods: ['hathor', 'anubis', 'sobek']},
  'テブトゥニスのソクネブトゥニス神殿': {kings: ['ptolemy12', 'pharaoh'], gods: ['sobekshedet', 'isis', 'horus']},
  'クロコディロポリスのソベク神殿': {kings: ['amenemhat3', 'ramesses2', 'ptolemy2'], gods: ['sobekshedet', 'horus', 'renenutet']},
  'ラメセス2世の神殿（アンティノオポリス）': {kings: ['ramesses2'], gods: ['thoth', 'rahorakhty', 'amun', 'khnum']},
  'ベレニケのイシス神殿': {kings: ['tiberius', 'pharaoh'], gods: ['isis', 'osiris', 'horus', 'min']},
  // the hypostyle hall of Karnak: Seti I decorated the north half (raised relief), Ramesses II the south half (sunk relief)
  karnak_hypostyle_seti: {kings: ['seti1_karnak'], gods: ['amunking', 'mut', 'khonsu', 'ptah']},
  karnak_hypostyle_ramesses: {kings: ['ramesses2'], gods: ['amunking', 'mut', 'khonsu', 'montu']},
  // the colonnade of Luxor: built by Amenhotep III; the walls were carved under Tutankhamun, whose names Horemheb
  // recut for himself, so that the cartouches read Horemheb; Seti I added scenes at the north end
  luxor_colonnade: {kings: ['horemheb', 'amenhotep3', 'seti1'], gods: ['amun', 'mut', 'khonsu', 'amunking']},
  // Talmis (Kalabsha): Augustus before Mandulis; many cartouches there say no more than 'Pharaoh'
  w_talmis: {kings: ['augustus', 'pharaoh'], gods: ['mandulis', 'isis', 'osiris', 'horus']},
  temple_karnak_khonsu: {kings: ['ramesses3', 'ptolemy3'], gods: ['khonsu', 'amun', 'mut', 'thoth']},
  temple_medinet_habu: {kings: ['thutmose3', 'ptolemy8'], gods: ['amun', 'mut', 'min']},
  siwa_oracle: {kings: ['amasis'], gods: ['amun', 'mut', 'khonsu']},
  w_kharga: {kings: ['darius1', 'nectanebo1', 'nectanebo2'], gods: ['amunhibis', 'mut', 'khonsu', 'osiris']},
  w_jebel_barkal: {kings: ['taharqa', 'ramesses2'], gods: ['amunnapata', 'mut', 'khonsu']},
  w_meroe: {kings: ['blank'], gods: ['amunnapata', 'isis', 'osiris'], quiet: true},
  w_hermopolis: {kings: ['ramesses2', 'philip'], gods: ['thoth', 'amun', 'rahorakhty']},
  heliopolis: {obelisk: 'senusret1', obeliskText: 'helio_obelisk', kings: ['senusret1', 'ramesses2'], gods: ['atum', 'rahorakhty', 'hathor']},
  elephantine_khnum: {kings: ['nectanebo2', 'ptolemy6', 'augustus'], gods: ['khnum', 'isis', 'osiris']},
  khnum_temple: {kings: ['nectanebo2', 'ptolemy6', 'augustus'], gods: ['khnum', 'isis', 'osiris']},
  temple_elephantine: {kings: ['nectanebo2', 'ptolemy6', 'augustus'], gods: ['khnum', 'isis', 'osiris']},
  temple_narmouthis: {kings: ['amenemhat3', 'amenemhat4'], gods: ['renenutet', 'sobekshedet', 'horus']},
  narmouthis_dromos: {kings: ['amenemhat3', 'amenemhat4'], gods: ['renenutet', 'sobekshedet', 'horus']},
  tebtunis_town: {kings: ['ptolemy12', 'pharaoh'], gods: ['sobekshedet', 'isis', 'horus']},
  temple_dime_soknopaios: {kings: ['pharaoh'], gods: ['sobekshedet', 'isis']},
  // Kellis: the temple of Tutu, decorated under the emperors of the 2nd century (Hadrian to Pertinax)
  temple_kellis: {kings: ['hadrian', 'pharaoh'], gods: ['tutu', 'neith', 'amun', 'isis']},
  memphis: {kings: ['ramesses2'], gods: ['ptah', 'hathor', 'osiris']},
  v13_thebes_west: {kings: ['amenhotep3'], gods: ['amun', 'rahorakhty', 'ptah']},
  // the tomb of Petosiris, high priest of Thoth: a private man makes the offerings, there are no royal names
  w_tuna_el_gebel: {kings: ['blank'], gods: ['thoth', 'osiris', 'isis'], priest: true},
  // the tombs of Kom el-Shoqafa carry no inscriptions: the bands for the texts were left empty
  alexandria_shoqafa: {kings: ['blank'], gods: [], mute: true}
};
const MH_RELIEF_DEFAULT_SITE = {kings: ['pharaoh'], gods: ['amun', 'isis', 'osiris', 'horus', 'hathor']};
let mhReliefSite = null; // the temple being built (set by the temple builder, read when a panel is recorded)
function mhReliefSiteOf(o) { return MH_RELIEF_SITES[o.site] || MH_RELIEF_SITES[o.zone] || (/shoqafa|catacomb/.test(o.zone || '') ? MH_RELIEF_SITES.alexandria_shoqafa : MH_RELIEF_DEFAULT_SITE); }
// How each god is shown.
const MH_RELIEF_GODS = {
  amun: {crown: 'feathers', beard: true, divine: true, paint: {skin: '#2f5f8f'}}, amunking: {crown: 'feathers', beard: true, divine: true, paint: {skin: '#2f5f8f'}},
  amunhibis: {crown: 'feathers', beard: true, divine: true, paint: {skin: '#2f5f8f'}}, amunnapata: {head: 'ram', crown: 'feathers'},
  mut: {female: true, crown: 'double'}, khonsu: {pose: 'mummy', crown: 'moon', sidelock: true, sceptre: 'ptah'},
  rahorakhty: {head: 'falcon', crown: 'sun'}, osiris: {pose: 'mummy', crown: 'atef', beard: true, paint: {skin: '#3f7d5c'}},
  isis: {female: true, crown: 'throne'}, horus: {head: 'falcon', crown: 'double'}, horusbehdety: {head: 'falcon', crown: 'double'},
  hathor: {female: true, crown: 'hathor'}, ptah: {pose: 'mummy', crown: 'cap', beard: true, sceptre: 'ptah', paint: {skin: '#3f7d5c'}},
  khnum: {head: 'ram', crown: 'atef'}, neith: {female: true, crown: 'neith'}, sobek: {head: 'croc', crown: 'feathers'}, sobekshedet: {head: 'croc', crown: 'feathers'},
  haroeris: {head: 'falcon', crown: 'double'}, thoth: {head: 'ibis', crown: 'moon'},
  min: {pose: 'mummy', crown: 'feathers', beard: true, sceptre: 'min', paint: {skin: '#2b2622'}}, montu: {head: 'falcon', crown: 'feathers'},
  atum: {crown: 'double', beard: true, divine: true}, anubis: {head: 'jackal'}, heryshef: {head: 'ram', crown: 'atef'},
  mandulis: {crown: 'atef', divine: true}, tutu: {crown: 'double', divine: true, beard: true}, renenutet: {female: true, crown: 'hathor'}, repit: {female: true, head: 'lion', crown: 'sun'}, maat: {female: true, crown: 'feather'}
};
const mhGodLook = key => MH_RELIEF_GODS[key] || MH_RELIEF_GODS.horus;
function mhReliefInk(c, paint, key = 'blue') { c.fillStyle = c.strokeStyle = paint ? MH_RELIEF_PAINT[key] : '#fff'; }
// The winged sun disc of Behdet: disc, two cobras, wings in three rows of feathers.
function mhReliefWingDisk(c, x, y, w, paint) {
  const P = MH_RELIEF_PAINT, f = key => paint ? P[key] : '#fff', r = w * .042;
  for (const s of [-1, 1]) {
    c.save(); c.translate(x, y); c.scale(s, 1); c.lineCap = 'round';
    // the wing: bone along the top, three rows of feathers, the long primaries drooping at the tip
    const wing = (t0, t1, len) => { c.beginPath(); c.moveTo(r * .7, r * t0); c.quadraticCurveTo(len * .55, r * (t0 - .25), len, r * (t0 + .55)); c.lineTo(len * .985, r * (t1 + .55)); c.quadraticCurveTo(len * .55, r * (t1 - .2), r * .7, r * t1); c.closePath(); };
    c.fillStyle = f('blue'); wing(-.95, 1.05, w * .5); c.fill();
    if (paint) { c.fillStyle = f('green'); wing(-.95, .35, w * .43); c.fill(); c.fillStyle = f('gold'); wing(-.95, -.3, w * .36); c.fill(); c.fillStyle = f('red'); wing(-.95, -.62, w * .5); c.fill(); }
    c.save(); if (!paint) c.globalCompositeOperation = 'destination-out'; c.strokeStyle = paint ? P.line : '#000'; c.lineWidth = Math.max(.8, r * .07);
    for (let k = 1; k < 22; k++) { const u = r * 1.2 + (w * .49 - r * 1.2) * k / 22, d = r * .55 * (u / (w * .5)) ** 2; c.beginPath(); c.moveTo(u, r * -.55 + d); c.lineTo(u + r * .12, r * 1.0 + d); c.stroke(); }
    for (const [t, len] of [[-.3, .36], [.35, .43]]) { c.beginPath(); c.moveTo(r * .9, r * t); c.quadraticCurveTo(w * len * .55, r * (t - .2), w * len, r * (t + .5)); c.stroke(); }
    c.restore();
    // the cobra hanging beside the disc, its hood raised
    c.strokeStyle = f('gold'); c.lineWidth = r * .3; c.beginPath(); c.moveTo(r * .75, r * .55); c.quadraticCurveTo(r * 1.55, r * 1.3, r * 1.15, r * 1.95); c.quadraticCurveTo(r * .95, r * 2.35, r * 1.45, r * 2.45); c.stroke();
    c.fillStyle = f('gold'); c.beginPath(); c.ellipse(r * 1.35, r * 1.5, r * .3, r * .5, .3, 0, 7); c.fill();
    c.restore();
  }
  c.fillStyle = f('red'); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
// A chariot horse: s = pixels per unit, about 75 units from tail to nose; rearing at the gallop, or standing.
function mhReliefHorse(c, x, y, s, dir, paint, colour = 'white', standing = false) {
  const k = paint ? MH_RELIEF_PAINT[colour] || colour : '#fff';
  c.save(); c.translate(x, y); c.scale(dir * s, -s); c.fillStyle = k; c.strokeStyle = k; c.lineCap = 'round'; c.lineJoin = 'round';
  if (!standing) { c.translate(-14, 2); c.rotate(.34); c.translate(14, -2); }
  const leg = pts => { mhLimb(c, pts); c.fill(); };
  // hind legs, then the body with neck and head, then the forelegs
  if (standing) { leg([[-16, 30, 9], [-19, 16, 4.5], [-17, 7, 3], [-17, 1, 3.4]]); leg([[-11, 29, 8], [-13, 15, 4.2], [-11, 7, 2.8], [-11, 1, 3.2]]); }
  else { leg([[-16, 30, 9], [-23, 18, 5], [-17, 8, 3], [-10, 1, 3.4]]); leg([[-11, 29, 8], [-17, 16, 4.6], [-10, 7, 2.8], [-3, 1, 3.2]]); }
  mhShape(c, [[-22, 33], [-18, 41], [-4, 42], [9, 44], [17, 50], [22, 61], [28, 69], [31, 76], [33, 70], [38, 63], [44, 54], [43, 50], [38, 52], [33, 55], [29, 52], [25, 41], [21, 31], [8, 25], [-9, 24], [-21, 26]], .55); c.fill();
  if (standing) { leg([[17, 33, 8], [18, 18, 4], [18, 8, 2.8], [19, 1, 3.2]]); leg([[13, 32, 7], [13, 17, 3.8], [12, 8, 2.6], [13, 1, 3]]); }
  else { leg([[18, 34, 8], [30, 31, 4.4], [37, 36, 3], [44, 31, 3.2]]); leg([[15, 32, 7], [26, 25, 4.2], [34, 27, 2.8], [40, 21, 3]]); }
  c.lineWidth = 2.6; c.beginPath(); c.moveTo(-21, 36); c.quadraticCurveTo(-36, 38, -37, 14); c.stroke(); // tail
  mhShape(c, [[27, 70], [22, 88], [29, 81], [32, 91], [33, 72]], .4); c.fillStyle = paint ? MH_RELIEF_PAINT.red : '#fff'; c.fill(); // plume
  if (paint) { c.fillStyle = MH_RELIEF_PAINT.blue; mhShape(c, [[-6, 42], [8, 44], [9, 30], [-7, 28]], .3); c.fill(); } // trapper
  else { c.globalCompositeOperation = 'destination-out'; c.strokeStyle = '#000'; c.lineWidth = .9; c.beginPath(); c.moveTo(-6, 42); c.lineTo(-7, 27); c.moveTo(8, 44); c.lineTo(9, 28); c.stroke(); }
  c.restore();
}
// A chariot and its team; x, y = the axle on the ground line. With king: the bowman who fills the car.
function mhReliefChariot(c, x, y, s, dir, paint, king, crew = 0) {
  mhReliefHorse(c, x + dir * s * 47, y - s * 2, s * .98, dir, paint, 'red'); mhReliefHorse(c, x + dir * s * 43, y, s, dir, paint, 'white');
  const k = paint ? MH_RELIEF_PAINT.gold : '#fff';
  c.save(); c.strokeStyle = k; c.fillStyle = k; c.lineCap = 'round';
  c.lineWidth = s * 1.5; c.beginPath(); c.arc(x, y - s * 11, s * 10.5, 0, 7); c.stroke();
  c.lineWidth = s * 1.1; for (let a = 0; a < 6; a++) { c.beginPath(); c.moveTo(x, y - s * 11); c.lineTo(x + Math.cos(a * Math.PI / 3 + .3) * s * 10.5, y - s * 11 + Math.sin(a * Math.PI / 3 + .3) * s * 10.5); c.stroke(); }
  mhShape(c, [[x - dir * s * 9, y - s * 13], [x - dir * s * 10, y - s * 31], [x + dir * s * 5, y - s * 33], [x + dir * s * 11, y - s * 24], [x + dir * s * 9, y - s * 13]], .5); c.fill();
  c.lineWidth = s * 1.3; c.beginPath(); c.moveTo(x + dir * s * 9, y - s * 15); c.quadraticCurveTo(x + dir * s * 26, y - s * 16, x + dir * s * 42, y - s * 45); c.stroke(); // pole
  c.lineWidth = s * .6; c.beginPath(); c.moveTo(x + dir * s * 2, y - s * 44); c.lineTo(x + dir * s * 62, y - s * 62); c.stroke(); // reins
  c.restore();
  if (king) mhReliefFigure(c, x - dir * s * 1, y - s * 14, s * .56, dir, {pose: 'archer', crown: 'blue'}, paint);
  for (let n = 0; n < crew; n++) mhReliefFigure(c, x + dir * s * (n * 6 - 5), y - s * 14, s * .42, dir, {pose: n ? 'stand' : 'archer', crown: 'cap', royal: false, collar: false, long: true, staff: false, ankh: false, paint: {skin: '#d9a95e'}}, paint);
}
// A bundle of kneeling enemies held by the hair: Nubians, Asiatics and Libyans in turn.
function mhReliefCaptives(c, x, base, s, dir, paint, fist) {
  const kinds = [{paint: {skin: '#4a3020'}}, {paint: {skin: '#d9a95e'}, beard: true}, {paint: {skin: '#e3c9a0'}, sidelock: true}], k = s * 100 / 19;
  if (fist) { // the locks by which they are held
    c.save(); c.strokeStyle = paint ? MH_RELIEF_PAINT.black : '#fff'; c.lineWidth = Math.max(1, k * .35); c.lineCap = 'round';
    for (let n = 0; n < 6; n++) { c.beginPath(); c.moveTo(fist[0], fist[1]); c.quadraticCurveTo(fist[0] + dir * k * (n - 1), fist[1] + k * 3, x + dir * k * (n * 2.6 - 1), base - k * 12.3); c.stroke(); }
    c.restore();
  }
  for (let n = 5; n >= 0; n--) {
    const row = n / 3 | 0, col = n % 3;
    mhReliefFigure(c, x + dir * k * (col * 4.6 + row * 2.3), base - row * k * .9, s * (1 - row * .03), -dir, {pose: 'kneel', collar: false, ...kinds[(n + row) % 3]}, paint);
  }
}
// The four inscribed faces of an obelisk shaft (square, wb wide at the foot, wt at the top, h high, foot at y).
// king: whose obelisk it is, where a temple has obelisks of several kings (Karnak); else the king named for the site.
function mhObeliskFaces(i, cx, y, cz, wb, wt, h, king) {
  const e = .004, o = {wear: .3, depth: .014, ppm: 60 * 1.85, ...(king ? {king} : {})};
  for (const d of [-1, 1]) {
    mhReliefFace(i, 'obelisk', cx, y, cz + d * (wb / 2 + e), cz + d * (wt / 2 + e), wb, wt, h, {...o, seed: 7 + d}, d, 'z', [.08, .01, .92, .99]);
    mhReliefFace(i, 'obelisk', cz, y, cx + d * (wb / 2 + e), cx + d * (wt / 2 + e), wb, wt, h, {...o, seed: 10 + d}, d, 'x', [.08, .01, .92, .99]);
  }
}
// A label of columns beside a figure: facing = the way the signs look (+1 right).
function mhReliefLabel(c, groups, x, y, w, h, colW, facing, paint, o = {}) {
  return mhHieroBlock(c, groups, x, y, w, h, colW, {paint, flip: facing > 0, rules: o.rules !== false, loop: !!o.loop});
}

// Greek and Latin inscriptions. Only the headings are given in words (checked against the editions);
// the body of a long text is drawn as ruled lines, because its letters (2–3 cm) are below the resolution.
const MH_INSCRIPTIONS = {
  // Monumentum Ancyranum, heading of the Greek version (outer south-east wall of the temple at Ankyra)
  resgestaeGreek: {head: ['ΜΕΘΗΡΜΗΝΕΥΜΕΝΑΙ ΥΠΕΓΡΑΦΗΣΑΝ ΠΡΑΞΕΙΣ ΤΕ ΚΑΙ ΔΩΡΕΑΙ ΣΕΒΑΣΤΟΥ ΘΕΟΥ ΑΣ ΑΠΕΛΙΠΕΝ ΕΠΙ ΡΩΜΗΣ ΕΝΚΕΧΑΡΑΓΜΕΝΑΣ ΧΑΛΚΑΙΣ ΣΤΗΛΑΙΣ ΔΥΣΙΝ'], headH: .11},
  // the Latin heading over the first three columns (left wall of the porch); the other wall has columns IV–VI only
  resgestaeLatin1: {head: ['RERVM GESTARVM DIVI AVGVSTI QVIBVS ORBEM TERRARVM IMPERIO POPVLI ROM SVBIECIT', 'ET INPENSARVM QVAS IN REM PVBLICAM POPVLVMQVE ROMANVM FECIT INCISARVM', 'IN DVABVS AHENEIS PILIS QVAE SVNT ROMAE POSITAE EXEMPLAR SVBIECTVM'], headH: .045},
  resgestaeLatin2: {head: []}
};

// Scene painters. (c, W, H, rnd, opt, paint) draw in white for the carving mask, or in colour.
const MH_RELIEF_SCENES = {
  // King smiting a bundle of captives before the god of the temple (outer face of a pylon tower): after the
  // pylons of Edfu and Philae. Two registers of offerings above, the procession of the Nile gods below.
  smite(c, W, H, rnd, o, paint) {
    const site = mhReliefSiteOf(o), T = MH_HIERO_TEXTS, side = o.side || -1, dir = side < 0 ? 1 : -1;
    const base = H * .8, fig = H * .37, s = fig / 100, k = s * 100 / 19, col = Math.max(9, W * .028);
    // with flag masts the towers have three fields: the king fills the middle one, the god stands next to the gate
    const masts = !!o.grooves, F = u => W * (.5 + dir * (u - .5));
    const kingX = F(masts ? .40 : .31), godX = F(masts ? .885 : .8);
    MH_RELIEF_SCENES.registers(c, W, H, rnd, {...o, n: 2, h: H * .125, y0: H * .025, dirAll: dir}, paint);
    mhReliefFigure(c, kingX, base, s, dir, {pose: 'smite', crown: o.crown || (side < 0 ? 'white' : 'red'), beard: true}, paint);
    mhReliefCaptives(c, kingX + dir * k * 6.2, base, s * .52, dir, paint, [kingX + dir * k * 7.6, base - k * 12.6]);
    const gods = site.gods.length ? site.gods : ['amun'], g0 = o.god ? null : gods[0];
    mhReliefFigure(c, godX, base, s * (masts ? .86 : .94), -dir, o.god || mhGodLook(g0), paint);
    if (gods[1] && !masts) mhReliefFigure(c, godX + dir * fig * .27, base, s * .9, -dir, mhGodLook(gods[1]), paint);
    if (!site.mute) {
      // the king's names above the captives, the god's promise before his face, the protection formula behind the king
      const kx = kingX + dir * k * 4.5, kw = col * 4;
      mhReliefLabel(c, mhHieroRoyal(site, 0, true), dir > 0 ? kx : kx - kw, H * .31, kw, H * .22, col, dir, paint);
      const gw = col * (masts ? 3 : 5), gx = masts ? F(.79) : godX - dir * k * 4;
      mhReliefLabel(c, [...mhHieroSpeech(site, g0 || 0, 2), ...T.ph.gift6], dir > 0 ? (masts ? gx : gx - gw) : (masts ? gx - gw : gx), H * .29, gw, H * (masts ? .1 : .13), col, -dir, paint);
      mhHieroColumn(c, T.ph.protect, kingX - dir * k * 7.2, H * .5, base - H * .01, col * .85, {paint, flip: dir > 0});
      if (masts) mhReliefLabel(c, [...T.ph.cap_smite, ...mhHieroRoyal(site, 1, true)], dir > 0 ? F(.02) : F(.02) - col * 3, H * .31, col * 3, H * .46, col, dir, paint);
    }
    mhReliefInk(c, paint); c.fillRect(W * .02, base + H * .004, W * .96, Math.max(2, H * .004));
    MH_RELIEF_SCENES.nile(c, W, H, rnd, {...o, y: H * .815, h: H * .12, dirAll: dir}, paint);
  },
  // Battle of Kadesh, after the Luxor pylon: camp and council of war on the east tower, the king's chariot charge
  // and the town in the loop of the Orontes on the west tower; the dated heading of the Bulletin below.
  // Where the tower has channels for flag masts (o.grooves), the picture is laid out in the three fields between
  // them, as the sculptors did: nothing that matters lies under a mast.
  kadesh(c, W, H, rnd, o, paint) {
    const side = o.side || -1, site = mhReliefSiteOf(o), T = MH_HIERO_TEXTS, col = Math.max(9, W * .024);
    const g = Array.isArray(o.grooves) && o.grooves.length === 2 ? [...o.grooves].sort((p, q) => p[0] - q[0]) : null;
    const F = g ? [[.015, g[0][0] - .012], [g[0][1] + .012, g[1][0] - .012], [g[1][1] + .012, .985]] : null; // left, middle, right field
    MH_RELIEF_SCENES.registers(c, W, H, rnd, {...o, n: 2, h: H * .12, y0: H * .025, dirAll: -side}, paint);
    c.save(); c.translate(0, H * .17);
    if (side < 0) {
      // the camp inside its fence of shields: the king's tent, the teams unharnessed, the chariots parked
      c.save();
      if (F) { const k = Math.min(1, (F[1][1] - F[1][0]) / .56); c.translate(W * (F[1][0] + (F[1][1] - F[1][0] - .56 * k) / 2), H * .18); c.scale(k, k); c.translate(-W * .03, -H * .18); }
      mhReliefInk(c, paint, 'gold'); c.lineWidth = Math.max(2, W * .004);
      c.strokeRect(W * .05, H * .2, W * .52, H * .3);
      for (const yy of [.183, .487]) for (let n = 0; n < 22; n++) { c.beginPath(); c.roundRect(W * .055 + n * W * .0236, H * yy, W * .018, H * .034, W * .008); c.fill(); }
      for (const xx of [.041, .565]) for (let n = 0; n < 8; n++) { c.beginPath(); c.roundRect(W * xx, H * (.215 + n * .034), W * .014, H * .026, W * .006); c.fill(); }
      c.fillRect(W * .25, H * .23, W * .12, H * .1); c.beginPath(); c.moveTo(W * .24, H * .23); c.lineTo(W * .31, H * .205); c.lineTo(W * .38, H * .23); c.fill();
      mhHieroColumn(c, ['<', ...mhHieroKing(site, 0).T, '>'], W * .31, H * .235, H * .325, W * .022, {paint, ring: '#2b2622', colour: '#2b2622'});
      for (let n = 0; n < 3; n++) mhReliefHorse(c, W * (.1 + n * .05), H * .33, H * .00115, 1, paint, n % 2 ? 'red' : 'white', true);
      for (let n = 0; n < 3; n++) mhReliefHorse(c, W * (.43 + n * .05), H * .33, H * .00115, -1, paint, n % 2 ? 'white' : 'red', true);
      for (let n = 0; n < 7; n++) mhReliefFigure(c, W * (.09 + n * .072), H * .475, H * .00085, n % 2 ? 1 : -1, {pose: n % 3 ? 'stand' : 'offer', crown: 'none', wig: true, staff: false, ankh: false, collar: false, gift: 'jars'}, paint);
      c.restore();
      // the king on his throne, the officers reporting, the Hittite scouts beaten
      const officer = {pose: 'adore', crown: 'none', wig: true, collar: false, long: true}, scout = {pose: 'kneel', collar: false, paint: {skin: '#d9a95e'}, beard: true};
      const beater = {pose: 'smite', crown: 'none', wig: true, royal: false, collar: false};
      if (F) { // king and officers left of the first mast, the scouts right of the second
        const x0 = W * F[0][0], w0 = W * (F[0][1] - F[0][0]), x2 = W * F[2][0], w2 = W * (F[2][1] - F[2][0]);
        mhReliefFigure(c, x0 + w0 * .3, H * .5, H * .0018, 1, {pose: 'seated', crown: 'blue', staff: false}, paint);
        for (let n = 0; n < 2; n++) mhReliefFigure(c, x0 + w0 * (.7 + n * .2), H * .5, H * .0011, -1, officer, paint);
        mhReliefLabel(c, mhHieroRoyal(site, 0, true), x0 + w0 * .04, H * .17, Math.min(col * 4, w0 * .9), H * .13, Math.min(col, w0 * .225), 1, paint);
        for (let n = 0; n < 2; n++) { mhReliefFigure(c, x2 + w2 * (.2 + n * .48), H * .5, H * .0011, 1, beater, paint); mhReliefFigure(c, x2 + w2 * (.4 + n * .48), H * .5, H * .0009, -1, scout, paint); }
      } else {
        mhReliefFigure(c, W * .7, H * .5, H * .002, 1, {pose: 'seated', crown: 'blue', staff: false}, paint);
        for (let n = 0; n < 4; n++) mhReliefFigure(c, W * (.82 + n * .045), H * .5, H * .0012, -1, officer, paint);
        mhReliefLabel(c, mhHieroRoyal(site, 0, true), W * .61, H * .17, col * 4, H * .14, col, 1, paint);
        for (let n = 0; n < 3; n++) { mhReliefFigure(c, W * (.66 + n * .1), H * .62, H * .001, 1, beater, paint); mhReliefFigure(c, W * (.705 + n * .1), H * .62, H * .0008, -1, scout, paint); }
      }
    } else {
      // Kadesh on its mound in the loop of the Orontes; the river runs on along the foot of the scene
      const rw = F ? Math.min(.13, (F[2][1] - F[2][0]) / 2 - .012) : .13, k = rw / .13;   // the town fills the field right of the second mast
      const kx = W * (F ? (F[2][0] + F[2][1]) / 2 : .8), ky = H * .3; mhReliefInk(c, paint, 'blue'); c.lineWidth = H * .02 * Math.max(.7, k); c.lineCap = 'round';
      c.beginPath(); c.ellipse(kx, ky + H * .02, W * rw, H * .115, 0, .9, Math.PI * 2.25); c.stroke();
      c.beginPath(); c.moveTo(kx - W * .07 * k, ky + H * .12); c.quadraticCurveTo(W * .62, H * .52, W * .97, H * .6); c.stroke();
      mhReliefInk(c, paint, 'gold'); c.fillRect(kx - W * .065 * k, ky - H * .05, W * .13 * k, H * .115); for (let n = 0; n < 7; n++) c.fillRect(kx - W * .065 * k + n * W * .0205 * k, ky - H * .075, W * .011 * k, H * .026);
      c.fillRect(kx - W * .024 * k, ky - H * .13, W * .048 * k, H * .085); for (let n = 0; n < 3; n++) c.fillRect(kx - W * .024 * k + n * W * .0185 * k, ky - H * .152, W * .011 * k, H * .024);
      for (let n = 0; n < 4; n++) mhReliefFigure(c, kx - W * .05 * k + n * W * .033 * k, ky - H * .05, H * .0005, -1, {pose: 'archer', crown: 'cap', royal: false, collar: false, paint: {skin: '#d9a95e'}}, paint);
      // the Hittite chariots, three men in each, thrown back on one another (kept clear of the masts)
      const clear = u => { if (F) for (const [p, q] of g) if (u > p - .05 && u < q + .05) return u < (p + q) / 2 ? p - .05 : q + .05; return u; };
      for (let n = 0; n < 8; n++) { const col2 = n % 4, row = n / 4 | 0; mhReliefChariot(c, W * clear(.5 + col2 * .12 + row * .04), H * (.47 + row * .1 + (col2 % 2) * .02), H * .00135, col2 % 3 ? 1 : -1, paint, false, 2); }
      for (let n = 0; n < 10; n++) { c.save(); c.translate(W * clear(.44 + rnd() * .5), H * (.3 + rnd() * .3)); c.rotate((rnd() - .5) * 2.6); mhReliefFigure(c, 0, 0, H * .0007, 1, {pose: n % 2 ? 'kneel' : 'adore', collar: false, long: true, paint: {skin: '#d9a95e'}, beard: true}, paint); c.restore(); }
      // the king alone in his chariot, the reins tied about his waist: between the masts, his names left of the first
      if (F) { const s = Math.min(H * .0058, W * (F[1][1] - F[1][0]) / 118); mhReliefChariot(c, W * F[1][0] + s * 13, H * .61, s, 1, paint, true); }
      else mhReliefChariot(c, W * .16, H * .61, H * .0058, 1, paint, true);
      const lw = F ? Math.min(col * 4, W * (F[0][1] - F[0][0]) * .92) : col * 4;
      mhReliefLabel(c, mhHieroRoyal(site, 0, true), W * (F ? F[0][0] + .004 : .03), H * .17, lw, H * .14, lw / 4, 1, paint);
    }
    c.restore();
    mhReliefInk(c, paint); c.fillRect(W * .02, H * .805, W * .96, Math.max(2, H * .004));
    if (!site.mute) mhHieroBlock(c, [...T.ph.kadesh_date, ...mhHieroRoyal(site, 0, true)], W * .03, H * .815, W * .94, H * .115, col, {paint, flip: side > 0, rules: true, loop: true});
  },
  // One face of an obelisk: the Horus name in its palace-front frame under the falcon, then the titulary of the king
  // who raised it and the dedication, in a single deep-cut column down the shaft (as on the obelisks of Luxor,
  // Karnak and Heliopolis). The king is the one given for this obelisk (o.king), else the one named for the site
  // (obelisk), else its first king. A queen regnant has the dedication in the feminine (Hatshepsut: jr.n.s m mnw.s
  // n jt.s). Where the wording of the monument itself is known and short (Heliopolis), that is cut instead (obeliskText).
  obelisk(c, W, H, rnd, o, paint) {
    const site = mhReliefSiteOf(o), T = MH_HIERO_TEXTS, P = T.ph, K = T.kings[o.king] || T.kings[site.obelisk] || mhHieroKing(site, 0);
    const x = W / 2, god = T.gods[site.obeliskGod] || T.gods[(site.gods || [])[0]] || T.gods.rahorakhty, flip = (o.seed || 0) % 2 === 1;
    const names = [...(K.T && K.T.length ? [...P.nswbit, ...P.nbtawy, '<', ...K.T, '>'] : []), ...(K.E && K.E.length ? [...P.zara, ...P.nbkhau, '<', ...K.E, '>'] : [])];
    const own = !o.king && P[site.obeliskText];
    const body = mhHieroPack(own || [...names, ...(K.f ? P.made_f : P.made), ...god, ...(K.f ? P.irsdianx : P.irfdianx), ...P.miraDt]);
    let need = 0; for (let k = 0, rings = 0; k < body.length && rings < 2; k++) if (body[k] === '>') { rings++; need = k + 1; } // both names must find room
    // draws the face at a given size of sign; returns how many groups of the text found room
    const face = (g, Q, ink) => {
      let y = H * .012;
      g.save(); if (flip) { g.translate(2 * x, 0); g.scale(-1, 1); }
      if (K.H && K.H.length) {
        mhHieroDraw(g, 'G5', x - Q * .44, y, Q, {paint: ink}); y += Q * 1.04;
        const r = mhHieroColumn(g, K.H, x, y + Q * .1, H, Q * .74, {paint: ink});
        mhReliefInk(g, ink, 'gold'); g.lineWidth = Math.max(1, Q * .05); g.strokeRect(x - Q * .47, y, Q * .94, r.y - y + Q * .42);
        for (let k = 0; k < 4; k++) g.fillRect(x - Q * .36 + k * Q * .215, r.y + Q * .06, Q * .09, Q * .32); // the niched palace front
        y = r.y + Q * .56;
      }
      g.restore();
      const r = mhHieroColumn(g, body, x, y, H * .995, Q, {paint: ink, flip, packed: true});
      if (r.i >= body.length) mhHieroColumn(g, body, x, r.y, H * .995, Q, {paint: ink, flip, packed: true}); // room to spare: the text again
      return r.i;
    };
    // the sign is made as large as the face allows while both names still find room
    let Q = W * .58;
    if (typeof document !== 'undefined') { const probe = document.createElement('canvas').getContext('2d'); for (let k = 0; k < 6 && probe && face(probe, Q, false) < need; k++) Q *= .9; }
    face(c, Q, paint);
  },
  // Registers of the king offering to the gods (temple walls, pronaos, screen walls, gateways). Each scene: the king
  // with his two cartouches, the offering named between the figures, the god's promise above the god, under a sky.
  registers(c, W, H, rnd, o, paint) {
    const site = mhReliefSiteOf(o), T = MH_HIERO_TEXTS, n = o.n || 3, h = o.h || H / n, y0 = o.y0 ?? 0;
    const gods = site.gods.length ? site.gods : ['amun'], seed = o.seed || 0;
    const gifts = [['jars', 'cap_wine'], ['incense', 'cap_incense'], ['maat', 'cap_maat'], ['bread', 'cap_bread'], ['lotus', 'cap_adore']];
    const crowns = ['blue', 'nemes', 'double', 'white', 'red', 'atef'];
    const dirAll = o.dirAll || (seed & 1 ? 1 : -1);
    for (let r = 0; r < n; r++) {
      const top = y0 + r * h, base = top + h * .955, fig = h * .56, s = fig / 100, pairs = Math.max(1, Math.round(W / (h * 1.55))), sw = W / pairs;
      // the sky over the register and the ground line under it
      mhReliefInk(c, paint); c.fillRect(W * .006, top + h * .015, W * .988, Math.max(1.5, h * .022));
      c.fillRect(W * .006, top + h * .015, Math.max(1.5, h * .02), h * .05); c.fillRect(W * .994 - Math.max(1.5, h * .02), top + h * .015, Math.max(1.5, h * .02), h * .05);
      c.fillRect(W * .006, base + h * .004, W * .988, Math.max(1.5, h * .014));
      for (let p = 0; p < pairs; p++) {
        const x0 = p * sw, dir = dirAll, gi = (r * 2 + p * 3 + seed) % gods.length, god = gods[gi], look = mhGodLook(god);
        const two = sw > fig * 1.75 && gods.length > 1, gk = gifts[(p + r * 2 + seed) % gifts.length];
        const kingX = dir > 0 ? x0 + sw * (two ? .2 : .27) : x0 + sw * (two ? .8 : .73), godX = dir > 0 ? x0 + sw * (two ? .58 : .72) : x0 + sw * (two ? .42 : .28);
        const seat = !two && look.pose !== 'mummy' && (p + r + seed) % 3 === 0;
        mhReliefFigure(c, kingX, base, s, dir, site.priest ? {pose: gk[0] === 'lotus' ? 'adore' : 'offer', crown: 'none', royal: false, long: true, collar: false, gift: gk[0]} : {pose: gk[0] === 'lotus' ? 'adore' : 'offer', crown: crowns[(p * 2 + r + seed) % crowns.length], gift: gk[0], beard: (p + r) % 2 === 0}, paint);
        mhReliefFigure(c, godX, base, s * (seat ? 1.12 : 1), -dir, seat ? {...look, pose: 'seated'} : look, paint);
        if (two) mhReliefFigure(c, godX + dir * fig * .52, base, s * .97, -dir, mhGodLook(gods[(gi + 1) % gods.length]), paint);
        if (p) { mhReliefInk(c, paint); c.fillRect(x0 - Math.max(.75, h * .006), top + h * .04, Math.max(1.5, h * .012), h * .92); }
        if (site.mute) continue;
        const col = Math.max(7, fig * .1), ty = top + h * .055, th = base - fig * 1.27 - ty;
        if (th > col * 2.2) {
          const K = mhHieroKing(site, p + r + seed), ph = T.ph;
          const kn = [...(K.T ? [...ph.nswbit, '<', ...K.T, '>'] : []), ...(K.E ? [...(K.q ? [] : ph.zara), '<', ...K.E, '>'] : []), ...ph.dianx];
          const kw = col * 2, kx = kingX + dir * fig * .03;
          if (!site.priest) mhReliefLabel(c, kn, dir > 0 ? kx - kw * .2 : kx - kw * .8, ty, kw, th + fig * .12, col, dir, paint);
          const gw = col * (two ? 4 : 3), gx = godX - dir * fig * .1;
          mhReliefLabel(c, site.priest ? [...ph.ddmdw, ...(T.gods[god] || T.gods.amun)] : mhHieroSpeech(site, god, 2), dir > 0 ? gx - gw * .75 : gx - gw * .25, ty, gw, th + (look.crown === 'none' || !look.crown ? fig * .12 : 0), col, -dir, paint);
        }
        // the name of the rite, written small between the figures
        const cy = base - fig * .52, cx0 = Math.min(kingX, godX) + fig * .34, cx1 = Math.max(kingX, godX) - fig * .3;
        if (cx1 - cx0 > col * 1.2) mhHieroColumn(c, T.ph[gk[1]], (cx0 + cx1) / 2, cy, base - h * .01, Math.min(col * .8, cx1 - cx0), {paint, flip: dir > 0});
      }
    }
  },
  // Procession of the Nile gods along the base of a wall: fecundity figures with papyrus and lotus on their heads,
  // carrying trays of offerings toward the door.
  nile(c, W, H, rnd, o, paint) {
    const n = Math.max(3, Math.round(W / (o.h * .95))), dir = o.dirAll || 1;
    for (let k = 0; k < n; k++) mhReliefFigure(c, (k + .5) * W / n, o.y + o.h * .97, o.h * .0082, dir, {pose: 'offer', crown: k % 2 ? 'lotus' : 'papyrus', divine: true, wig: true, gift: k % 2 ? 'jars' : 'bread', collar: false, paint: {skin: k % 2 ? '#3f7d5c' : '#2f5f8f'}}, paint);
  },
  // Doorway jamb: stacked panels of the king before a god, a column of his names down the outer edge.
  jamb(c, W, H, rnd, o, paint) {
    const site = mhReliefSiteOf(o), n = Math.max(2, Math.round(H / (W * 1.25))), edge = site.mute ? 0 : Math.max(8, W * .16), seed = o.seed || 0, left = seed & 1;
    c.save(); c.translate(left ? 0 : edge, 0);
    MH_RELIEF_SCENES.registers(c, W - edge, H, rnd, {...o, n, seed: seed + 3, dirAll: left ? -1 : 1}, paint);
    c.restore();
    if (edge) mhHieroBlock(c, mhHieroRoyal(site, seed, true), left ? W - edge : 0, H * .01, edge, H * .98, edge, {paint, flip: !left, rules: true, loop: true});
  },
  // The winged disc on a lintel, with the name of the god of Behdet at either end.
  wingdisk(c, W, H, rnd, o, paint) {
    const w = Math.min(W * .78, H * 7), site = mhReliefSiteOf(o);
    mhReliefWingDisk(c, W / 2, H * .46, w, paint);
    const side = (W - w) / 2 - W * .01, q = Math.min(H * .5, side / 4);
    if (!site.mute && q > 6) for (const sgn of [-1, 1]) mhHieroRow(c, MH_HIERO_TEXTS.ph.behdety, sgn < 0 ? W * .01 : W * .99 - side, sgn < 0 ? W * .01 + side : W * .99, H * .46 - q / 2, q, {paint, flip: sgn < 0});
  },
  // Underworld book (Osireion): registers of the gods of each hour, the serpents of the gates and the barque of the sun.
  gates(c, W, H, rnd, o, paint) {
    const n = o.n || 3, h = H / n, T = MH_HIERO_TEXTS, names = ['osiris', 'anubis', 'rahorakhty', 'isis', 'horus', 'thoth'];
    for (let r = 0; r < n; r++) {
      const base = (r + 1) * h - h * .08, fig = h * .5, s = fig / 100;
      mhReliefInk(c, paint); c.fillRect(0, base + h * .03, W, Math.max(1.5, h * .015));
      if (r % 3 === 1) { // the barque of the sun, towed by the gods
        const x = W * (.3 + rnd() * .3); mhReliefInk(c, paint, 'gold');
        c.beginPath(); c.moveTo(x - fig * 1.1, base - fig * .3); c.quadraticCurveTo(x, base + fig * .05, x + fig * 1.1, base - fig * .3); c.lineTo(x + fig * .9, base - fig * .12); c.lineTo(x - fig * .9, base - fig * .12); c.fill();
        mhReliefFigure(c, x, base - fig * .16, s * .9, 1, {head: 'ram', crown: 'sun', staff: false}, paint);
        for (let k = 0; k < 4; k++) mhReliefFigure(c, x + fig * (1.7 + k * .5), base, s * .8, 1, {pose: 'stand', divine: true, staff: false, ankh: false}, paint);
      }
      for (let k = 0; k < Math.round(W / (fig * .62)); k++) {
        const x = (k + .5) * fig * .62; if (r % 3 === 1 && x > W * .1 && x < W * .85) continue;
        if (k % 5 === 4) { mhReliefInk(c, paint, 'green'); c.lineWidth = fig * .06; c.beginPath(); c.moveTo(x - fig * .3, base - fig * .1); for (let q = 0; q < 6; q++) c.quadraticCurveTo(x - fig * .3 + q * fig * .12 + fig * .06, base - fig * (q % 2 ? .25 : -.05), x - fig * .3 + (q + 1) * fig * .12, base - fig * .1); c.stroke(); }
        else mhReliefFigure(c, x, base, s, 1, k % 3 ? {pose: 'mummy', crown: 'cap', collar: false} : {pose: 'adore', divine: true, collar: false}, paint);
      }
      const txt = [...T.ph.htpdinsw, ...T.gods[names[r % names.length]], ...T.ph.ddmdw, ...T.gods[names[(r + 2) % names.length]]];
      mhHieroBlock(c, txt, 0, base - h * .9, W, h * .9 - fig * 1.22, Math.max(6, fig * .14), {paint, flip: true, rules: true, loop: true});
    }
  },
  // The union of the Two Lands on the side of a throne: two Nile gods tie the plants of south and north round
  // the sign of union; the names of the king above.
  sematawy(c, W, H, rnd, o, paint) {
    const site = mhReliefSiteOf(o), base = H * .95, fig = H * .56, s = fig / 100, cx = W / 2;
    for (const d of [-1, 1]) mhReliefFigure(c, cx - d * fig * .52, base, s, d, {pose: 'adore', crown: d < 0 ? 'lotus' : 'papyrus', divine: true, wig: true, collar: false, staff: false, ankh: false, paint: {skin: d < 0 ? '#3f7d5c' : '#2f5f8f'}}, paint);
    mhReliefInk(c, paint, 'gold');
    c.fillRect(cx - fig * .025, base - fig * .98, fig * .05, fig * .98);
    c.beginPath(); c.ellipse(cx, base - fig * .12, fig * .1, fig * .13, 0, 0, 7); c.fill();
    c.fillRect(cx - fig * .11, base - fig * 1.0, fig * .22, fig * .035);
    c.lineWidth = Math.max(1.5, fig * .024); c.strokeStyle = c.fillStyle; c.lineCap = 'round';
    for (const d of [-1, 1]) {
      c.beginPath(); c.moveTo(cx - d * fig * .3, base - fig * .62); c.quadraticCurveTo(cx - d * fig * .1, base - fig * .3, cx, base - fig * .5); c.stroke();
      c.beginPath(); c.moveTo(cx - d * fig * .3, base - fig * .62); c.quadraticCurveTo(cx - d * fig * .28, base - fig * .95, cx - d * fig * .12, base - fig * 1.06); c.stroke();
    }
    if (!site.mute) mhHieroBlock(c, mhHieroRoyal(site, 0, true), W * .1, H * .03, W * .8, H * .3, Math.max(8, W * .09), {paint, flip: true, rules: true});
    mhReliefInk(c, paint); c.fillRect(W * .03, base + H * .006, W * .94, Math.max(2, H * .006));
  },
  // An inscription in Greek or Latin capitals: the heading in words, the body as ruled lines in columns.
  inscription(c, W, H, rnd, o, paint) {
    const T = MH_INSCRIPTIONS[o.text] || {head: []};
    c.fillStyle = paint ? '#8a3a2a' : '#fff'; c.textBaseline = 'alphabetic'; c.textAlign = 'center';
    const longest = Math.max(1, ...T.head.map(s => s.length)), hs = Math.max(5, Math.min(H * (T.headH || .08), W / longest * 1.75));
    let y = H * .015;
    c.font = `${hs.toFixed(1)}px "Times New Roman", "Noto Serif", Georgia, serif`;
    for (const line of T.head) { y += hs * 1.12; c.fillText(line, W / 2, y, W * .985); }
    if (T.head.length) y += hs * .5;
    const n = o.columns || 1, gap = W * .1 / n, cw = (W - gap * (n + 1)) / n, lh = Math.max(2.4, (H - y) / (o.lines || 46)), th = Math.max(1, lh * .42);
    for (let k = 0; k < n; k++) for (let yy = y + lh * .3; yy + th < H * .985; yy += lh) {
      let x = gap + k * (cw + gap); const end = x + cw * (rnd() < .08 ? .55 + rnd() * .4 : 1);
      while (x < end) { const w = Math.min(end - x, cw * (.05 + rnd() * .16)); c.fillRect(x, yy, w, th); x += w + cw * .018; }
    }
  },
  // Greek sculptured frieze: pairs of combatants (an Amazonomachy, as on the Mausoleum), blue ground.
  battle(c, W, H, rnd, o, paint) {
    if (paint) { c.fillStyle = '#5f87a8'; c.fillRect(0, 0, W, H); }
    const fig = H * .82, s = fig / 100, n = Math.max(2, Math.round(W / (fig * 1.15)));
    for (let k = 0; k < n; k++) {
      const x = (k + .5) * W / n, d = k % 2 ? 1 : -1;
      mhReliefFigure(c, x - d * fig * .2, H * .97, s, d, {pose: 'smite', crown: 'helmet', armour: true, royal: false, collar: false, paint: {skin: '#d9cdb8', kilt: '#e8e0cf'}}, paint);
      mhReliefFigure(c, x + d * fig * .24, H * .97, s, -d, {pose: rnd() < .4 ? 'kneel' : 'archer', crown: 'cap', collar: false, long: false, paint: {skin: '#e1d6c3', kilt: '#e8e0cf', blue: '#c9b37a'}}, paint);
      c.fillStyle = paint ? '#c9b37a' : '#fff'; c.beginPath(); c.ellipse(x - d * fig * .02, H * .5, fig * .11, fig * .15, 0, 0, 7); c.fill(); // shield
    }
  },
  // Kom el-Shoqafa: Anubis as a Roman soldier, beside the door of the burial chamber.
  anubisGuard(c, W, H, rnd, o, paint) {
    const base = H * .97, s = H * .8 / 100, dir = o.dir || 1, f = k => paint ? MH_RELIEF_PAINT[k] : '#fff', k = s * 100 / 19;
    mhReliefFigure(c, W * .45, base, s, dir, {head: 'jackal', armour: true, pose: 'stand', staff: false, ankh: false, collar: false, paint: {kilt: '#a83a26'}}, paint);
    c.fillStyle = f('gold'); c.fillRect(W * .45 + dir * k * 5.3 - k * .12, base - k * 21.5, k * .24, k * 21.5); // spear
    c.beginPath(); c.moveTo(W * .45 + dir * k * 5.3, base - k * 23.2); c.lineTo(W * .45 + dir * k * 5.3 - k * .5, base - k * 21.4); c.lineTo(W * .45 + dir * k * 5.3 + k * .5, base - k * 21.4); c.fill();
    c.beginPath(); c.ellipse(W * .45 - dir * k * 2.9, base - k * 9.6, k * 1.9, k * 3.2, 0, 0, 7); c.fill(); // shield
  },
  // Kom el-Shoqafa: the Agathodaimon serpent with the double crown, holding caduceus and thyrsus; gorgoneion shield above.
  serpent(c, W, H, rnd, o, paint) {
    const f = k => paint ? MH_RELIEF_PAINT[k] : '#fff', cx = W / 2, dir = o.dir || 1;
    c.strokeStyle = f('green'); c.lineWidth = W * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - W * .25, H * .95);
    for (let k = 0; k < 5; k++) c.quadraticCurveTo(cx + (k % 2 ? -1 : 1) * W * .32, H * (.86 - k * .08), cx, H * (.8 - k * .08));
    c.lineTo(cx + dir * W * .05, H * .38); c.stroke();
    c.fillStyle = f('green'); c.beginPath(); c.ellipse(cx + dir * W * .1, H * .36, W * .12, W * .07, 0, 0, 7); c.fill();
    c.fillStyle = f('red'); c.fillRect(cx - W * .06, H * .27, W * .2, H * .06); c.fillStyle = f('crown'); c.beginPath(); c.ellipse(cx + W * .04, H * .22, W * .06, H * .06, 0, 0, 7); c.fill();
    c.fillStyle = f('gold'); c.fillRect(cx - dir * W * .3, H * .4, W * .03, H * .45); c.beginPath(); c.arc(cx - dir * W * .285, H * .38, W * .06, 0, 7); c.fill();
    c.beginPath(); c.arc(cx, H * .08, W * .14, 0, 7); c.fill(); c.fillStyle = f('black'); c.beginPath(); c.arc(cx, H * .08, W * .07, 0, 7); c.fill();
  },
  // Kom el-Shoqafa main tomb: mummy on the lion bed with Anubis and the gods (central niche), Apis (side niches).
  // The panels above the scenes were laid out for texts and left empty; so they are here.
  embalming(c, W, H, rnd, o, paint) {
    const base = H * .84, fig = H * .5, s = fig / 100;
    const P = MH_RELIEF_PAINT, f = k => paint ? P[k] : '#fff';
    if (o.apis) { // the Apis bull with the sun disc between its horns, on a pedestal, receiving the king's offering
      const bx = W * .52, by = base - fig * .3;
      c.fillStyle = f('gold'); c.fillRect(W * .3, by, W * .44, fig * .3);
      c.fillStyle = f('black'); mhShape(c, [[bx - fig * .36, by - fig * .42], [bx + fig * .2, by - fig * .44], [bx + fig * .34, by - fig * .36], [bx + fig * .34, by - fig * .2], [bx - fig * .34, by - fig * .17]], .6); c.fill();
      for (const dx of [-.29, -.2, .2, .29]) c.fillRect(bx + dx * fig - fig * .03, by - fig * .24, fig * .06, fig * .24);
      mhShape(c, [[bx + fig * .24, by - fig * .42], [bx + fig * .44, by - fig * .52], [bx + fig * .56, by - fig * .42], [bx + fig * .53, by - fig * .3], [bx + fig * .4, by - fig * .28], [bx + fig * .3, by - fig * .24]], .5); c.fill();
      c.beginPath(); c.moveTo(bx - fig * .35, by - fig * .34); c.quadraticCurveTo(bx - fig * .48, by - fig * .2, bx - fig * .44, by - fig * .06); c.lineWidth = fig * .022; c.strokeStyle = f('black'); c.stroke();
      c.strokeStyle = f('kilt'); c.lineWidth = fig * .028; c.beginPath(); c.arc(bx + fig * .43, by - fig * .58, fig * .09, Math.PI * .1, Math.PI * .9, true); c.stroke();
      c.fillStyle = f('red'); c.beginPath(); c.arc(bx + fig * .43, by - fig * .67, fig * .075, 0, 7); c.fill();
      mhReliefFigure(c, W * .13, base, s, 1, {pose: 'offer', crown: 'double', gift: 'maat'}, paint);
      mhReliefFigure(c, W * .88, base, s * .96, -1, {female: true, crown: 'disk', staff: false, pose: 'adore'}, paint);
    } else { // Anubis behind the lion-headed bed, tending the mummy; Thoth and Horus at the ends
      mhReliefFigure(c, W * .5, base - fig * .05, s * .95, 1, {head: 'jackal', pose: 'adore', staff: false, ankh: false}, paint);
      c.fillStyle = f('gold'); c.fillRect(W * .25, base - fig * .36, W * .5, fig * .06);
      for (const x of [.27, .71]) c.fillRect(W * x, base - fig * .36, W * .022, fig * .36);
      mhShape(c, [[W * .75, base - fig * .32], [W * .78, base - fig * .52], [W * .83, base - fig * .52], [W * .84, base - fig * .42], [W * .8, base - fig * .34], [W * .76, base - fig * .28]], .5); c.fill(); // lion's head of the bed
      c.beginPath(); c.moveTo(W * .25, base - fig * .34); c.quadraticCurveTo(W * .2, base - fig * .4, W * .22, base - fig * .5); c.lineWidth = fig * .022; c.strokeStyle = f('gold'); c.stroke();
      c.fillStyle = f('white'); mhShape(c, [[W * .3, base - fig * .37], [W * .32, base - fig * .46], [W * .6, base - fig * .48], [W * .68, base - fig * .5], [W * .72, base - fig * .44], [W * .7, base - fig * .37]], .6); c.fill();
      c.fillStyle = f('gold'); c.beginPath(); c.ellipse(W * .695, base - fig * .46, W * .024, fig * .05, 0, 0, 7); c.fill();
      for (let k = 0; k < 3; k++) { c.fillStyle = f('white'); c.beginPath(); c.roundRect(W * (.39 + k * .08), base - fig * .2, W * .05, fig * .2, W * .012); c.fill(); } // canopic jars under the bed
      mhReliefFigure(c, W * .12, base, s, 1, {head: 'ibis', crown: 'none', pose: 'adore'}, paint);
      mhReliefFigure(c, W * .88, base, s, -1, {head: 'falcon', crown: 'double', pose: 'offer', gift: 'jars'}, paint);
    }
    mhReliefInk(c, paint, 'gold'); c.lineWidth = Math.max(1, H * .006);
    for (let k = 0; k < 9; k++) c.strokeRect(W * (.1 + k * .09), H * .04, W * .07, H * .13); // the empty text panels
    mhReliefWingDisk(c, W / 2, H * .24, W * .7, paint);
  }
};
// Every scene tells the sign painter whether the wall stays bare stone (see mhHieroIncise).
for (const kind of Object.keys(MH_RELIEF_SCENES)) {
  const draw = MH_RELIEF_SCENES[kind];
  MH_RELIEF_SCENES[kind] = function (c, W, H, rnd, o, paint) {
    const was = mhHieroIncise; mhHieroIncise = !paint && !(o && o.paint);
    try { return draw.call(MH_RELIEF_SCENES, c, W, H, rnd, o, paint); } finally { mhHieroIncise = was; }
  };
}
