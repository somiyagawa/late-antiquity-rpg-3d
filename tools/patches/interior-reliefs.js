// Temple interiors without a site photograph: carved and painted wall pictures (2026-12-06).
// The walls and column shafts of an Egyptian temple were covered with registers of the king before the gods,
// a band of his titulary above and a procession of Nile gods along the foot of the wall. Where the game has no
// photograph of the real wall (temple-photos.js), such a picture is drawn with the hieroglyphic font and the names
// that belong to the temple (MH_RELIEF_SITES), and handed to the same mapping that mounts the photographs.
// raised: false = sunk relief (Ramesside work); otherwise raised relief (Ptolemaic and Roman interiors).
const MH_INTERIOR_RELIEFS = {
  temple_kellis: {site: 'temple_kellis'}, temple_elephantine: {site: 'temple_elephantine'}, khnum_temple: {site: 'khnum_temple'},
  athribis_hall: {site: 'アトリビスのレピト神殿'}, herakleopolis_hall: {site: 'ヘラクレオポリスのヘリシェフ神殿', raised: false},
  gebelein_shrine: {site: 'ゲベレインのハトホル神殿（丘の上）'}, edfu_inner_hall: {site: 'エドフのホルス神殿', rows: [[null, 'foundation'], [null, null]]},
  tebtunis_sanctuary: {site: 'テブトゥニスのソクネブトゥニス神殿'}, croc_sanctuary: {site: 'クロコディロポリスのソベク神殿', raised: false},
  berenike_isis_cella: {site: 'ベレニケのイシス神殿'}, antinoe_court: {site: 'ラメセス2世の神殿（アンティノオポリス）', raised: false},
  temple_medinet_habu: {site: 'temple_medinet_habu'}, temple_narmouthis: {site: 'temple_narmouthis'},
  // replace: the painted reconstruction takes the place of the photographs of the walls as they are today (asked for by the author).
  // mixed: raised relief (Seti I, north half of the hall) and sunk relief (Ramesses II, south half) both occur.
  // sites: one site for each wall picture in turn (north wall: Seti I, south wall: Ramesses II)
  // rows: the subject of each register of each wall picture, from the top (see MH_INTERIOR_ROWS); none = offering scenes
  karnak_hypostyle: {site: 'karnak_hypostyle_seti', sites: ['karnak_hypostyle_seti', 'karnak_hypostyle_ramesses'], replace: true, mixed: true, rows: [[null, 'barks'], [null, 'barks']]},
  luxor_colonnade: {site: 'luxor_colonnade', replace: true, rows: [['barks', 'procession'], ['barks', 'procession']]}
};
// A whole wall: the band of the titulary, two registers, the Nile gods on the dado. The titulary starts in the middle
// of the wall and runs outward to both ends. A register is a row of offering scenes unless the hall has a subject of
// its own (o.rows, from the top): 'barks' = the portable barks of the gods carried in procession, 'procession' = the
// people who walk with them, 'foundation' = the founding of the temple.
MH_RELIEF_SCENES.interiorWall = function (c, W, H, rnd, o, paint) {
  const site = mhReliefSiteOf(o), band = H * .07, dado = H * .2, n = o.n || 2, seed = o.seed || 0, top = band * 1.3, rh = (H - top - dado) / n, rows = o.rows || [];
  mhReliefInk(c, paint); c.fillRect(0, band * .08, W, Math.max(1.5, band * .06)); c.fillRect(0, band * 1.08, W, Math.max(1.5, band * .06));
  if (!site.mute && !site.priest) for (const s of [0, 1]) mhHieroRow(c, mhHieroRoyal(site, seed + s, true), s ? W * .506 : W * .012, s ? W * .988 : W * .494, band * .2, band * .74, {paint, flip: !s});
  for (let r = 0; r < n; r++) { const y = top + r * rh, row = MH_INTERIOR_ROWS[rows[r]];
    if (row) row(c, W, y, rh, site, {...o, seed: seed + r}, paint, rnd); else MH_RELIEF_SCENES.registers(c, W, H, rnd, {...o, n: 1, y0: y, h: rh, seed: seed + r * 2}, paint); }
  MH_RELIEF_SCENES.nile(c, W, H, rnd, {...o, y: H - dado, h: dado * .9, dirAll: seed & 1 ? 1 : -1}, paint);
  mhReliefInk(c, paint); c.fillRect(0, H - dado * .06, W, Math.max(1.5, dado * .04));
};
// The sky above a register and the line its figures stand on; returns that line.
function mhInteriorRow(c, W, y, h, paint) {
  mhReliefInk(c, paint); c.fillRect(W * .006, y + h * .015, W * .988, Math.max(1.5, h * .022)); c.fillRect(W * .006, y + h * .959, W * .988, Math.max(1.5, h * .014));
  return y + h * .955;
}
// The portable bark of a god on its carrying poles, borne by two groups of priests: the veiled cabin amidships, the
// head of the god with a broad collar at prow and stern (ram for Amun, the double crown for Mut, the falcon with the
// moon for Khonsu), fans behind. x = the middle, base = the ground line, fig = the height of a bearer in pixels.
function mhReliefBark(c, x, base, fig, dir, paint, who = 'amun') {
  const P = MH_RELIEF_PAINT, f = key => paint ? P[key] || key : '#fff', s = fig / 100, k = fig / 19;
  const bearer = {pose: 'stand', crown: 'none', royal: false, long: true, collar: false, staff: false, ankh: false};
  for (const g of [-1, 1]) for (let n = 0; n < 4; n++) mhReliefFigure(c, x + g * k * (5.4 + n * 2.2), base, s * .92, dir, bearer, paint);
  c.fillStyle = f('gold'); c.fillRect(x - k * 13.4, base - k * 15.4, k * 26.8, k * .5);                                  // the poles
  c.fillRect(x - k * 4.4, base - k * 17.1, k * 8.8, k * 1.7);                                                               // the stand
  c.beginPath(); c.moveTo(x - k * 11, base - k * 21.6); c.quadraticCurveTo(x, base - k * 14.6, x + k * 11, base - k * 21.6);  // the hull
  c.lineTo(x + k * 10, base - k * 22); c.quadraticCurveTo(x, base - k * 17.4, x - k * 10, base - k * 22); c.closePath(); c.fill();
  c.fillStyle = f('white'); c.fillRect(x - k * 2.7, base - k * 24, k * 5.4, k * 5.6);                                     // the cabin under its veil
  c.fillStyle = f('red'); for (let n = 0; n < 5; n++) c.fillRect(x - k * 2.3 + n * k * 1.05, base - k * 23.3, k * .5, k * 4.4);
  c.fillStyle = f('gold'); c.fillRect(x - k * 3.2, base - k * 24.9, k * 6.4, k * .9); c.fillRect(x - k * 2.9, base - k * 18.6, k * 5.8, k * .5);
  c.fillStyle = f('blue'); for (let n = 0; n < 6; n++) { c.beginPath(); c.ellipse(x - k * 2.6 + n * k * 1.04, base - k * 25.5, k * .32, k * .6, 0, 0, 7); c.fill(); }  // the frieze of cobras
  for (const g of [-1, 1]) { const ax = x + g * k * 11.2, ay = base - k * 23.2;                                             // the heads at prow and stern
    c.fillStyle = f('gold'); c.beginPath(); c.arc(ax, ay + k * 1.1, k * 1.7, 0, Math.PI); c.fill();
    c.fillStyle = f(who === 'mut' ? 'fskin' : who === 'khonsu' ? 'white' : 'blue'); c.beginPath(); c.ellipse(ax, ay, k * 1.0, k * 1.25, 0, 0, 7); c.fill();
    if (who === 'mut') { c.fillStyle = f('red'); c.fillRect(ax - k * 1.0, ay - k * 2.2, k * 2.0, k * 1.1); c.fillStyle = f('crown'); c.beginPath(); c.ellipse(ax - dir * k * .1, ay - k * 2.9, k * .6, k * 1.5, 0, 0, 7); c.fill(); }
    else if (who === 'khonsu') { c.fillStyle = f('gold'); c.beginPath(); c.arc(ax, ay - k * 2.2, k * .95, 0, 7); c.fill(); c.strokeStyle = f('gold'); c.lineWidth = k * .3; c.beginPath(); c.arc(ax, ay - k * 2.0, k * 1.25, Math.PI * .1, Math.PI * .9); c.stroke();
      c.fillStyle = f('black'); c.beginPath(); c.moveTo(ax + dir * k * .8, ay - k * .1); c.lineTo(ax + dir * k * 1.7, ay + k * .5); c.lineTo(ax + dir * k * .7, ay + k * .6); c.fill(); }
    else { c.strokeStyle = f('gold'); c.lineWidth = k * .4; c.lineCap = 'round'; c.beginPath(); c.arc(ax - dir * k * .5, ay + k * .1, k * .95, Math.PI * .4, Math.PI * 1.9); c.stroke();   // the ram's horn
      c.fillStyle = f('red'); c.beginPath(); c.arc(ax, ay - k * 2.1, k * .85, 0, 7); c.fill(); }
  }
  c.fillStyle = f('gold'); for (const g of [-1, 1]) { const fx = x + g * k * 4.4; c.fillRect(fx - k * .12, base - k * 26.5, k * .24, k * 7.4); c.fillStyle = f(g < 0 ? 'green' : 'blue'); c.beginPath(); c.arc(fx, base - k * 26.5, k * 1.3, Math.PI, 0); c.fill(); c.fillStyle = f('gold'); }  // the fans
}
const MH_INTERIOR_ROWS = {
  // The barks of Amun, Mut and Khonsu carried out of the temple, the king burning incense before each (the Opet
  // festival on the walls of the colonnade of Luxor; the bark of Amun in the hall of columns at Karnak).
  barks(c, W, y, h, site, o, paint) {
    const T = MH_HIERO_TEXTS, base = mhInteriorRow(c, W, y, h, paint), fig = h * .42, k = fig / 19, dir = (o.seed || 0) & 1 ? 1 : -1, who = o.barks || ['amun', 'mut', 'khonsu'], sw = W / who.length, col = Math.max(7, fig * .1);
    who.forEach((g, n) => { const x = (n + .5) * sw - dir * k * 4.5, kx = x + dir * k * 20.8;
      mhReliefBark(c, x, base, fig, dir, paint, g);
      mhReliefFigure(c, kx, base, fig / 100 * 1.08, -dir, {pose: 'offer', crown: ['blue', 'nemes', 'white'][n % 3], gift: 'incense'}, paint);
      if (site.mute) return;
      const ty = y + h * .06, K = mhHieroKing(site, (o.seed || 0) + n), ph = T.ph;
      mhReliefLabel(c, [...ph.ddmdw, ...(T.gods[g === 'amun' ? 'amunking' : g] || T.gods.amun), ...ph.din, ...ph.gift1], x - col * 2, ty, col * 4, base - k * 27.6 - ty, col, dir, paint);
      mhReliefLabel(c, [...(K.T ? [...ph.nswbit, '<', ...K.T, '>'] : []), ...(K.E ? [...ph.zara, '<', ...K.E, '>'] : []), ...ph.dianx], kx - col, ty, col * 2, base - k * 23.5 - ty, col, -dir, paint);
      mhHieroColumn(c, ph.cap_incense, kx - dir * k * 4.9, base - k * 10.5, base - h * .01, col * .8, {paint, flip: dir < 0});
    });
  },
  // Those who go with the barks: soldiers with their standards, priests with offerings, singers clapping the measure,
  // Nubian dancers (the lower register of the Opet scenes).
  procession(c, W, y, h, site, o, paint) {
    const base = mhInteriorRow(c, W, y, h, paint), fig = h * .66, s = fig / 100, dir = (o.seed || 0) & 1 ? -1 : 1, n = Math.max(6, Math.round(W / (fig * .5)));
    const kinds = [{pose: 'stand', crown: 'none', wig: true, royal: false, collar: false, ankh: false}, {pose: 'offer', crown: 'none', royal: false, long: true, collar: false, gift: 'jars'},
      {pose: 'adore', crown: 'none', wig: true, royal: false, collar: false, staff: false, ankh: false}, {pose: 'stand', crown: 'none', wig: true, royal: false, collar: false, ankh: false},
      {pose: 'offer', crown: 'none', royal: false, long: true, collar: false, gift: 'bread'}, {pose: 'adore', crown: 'none', royal: false, collar: false, staff: false, ankh: false, paint: {skin: '#4a3020'}},
      {pose: 'adore', female: true, crown: 'none', wig: true, staff: false, ankh: false, collar: false}];
    for (let i = 0; i < n; i++) mhReliefFigure(c, (i + .5) * W / n, base, s * (i % 7 === 5 ? .94 : 1), dir, kinds[i % kinds.length], paint);
  },
  // The founding of the temple, as on the walls of the inner hall of columns at Edfu: the king and Seshat stretch the
  // cord between two stakes; the king breaks the ground with the hoe before the god; he gives the house to its lord.
  foundation(c, W, y, h, site, o, paint) {
    const T = MH_HIERO_TEXTS, ph = T.ph, P = MH_RELIEF_PAINT, f = key => paint ? P[key] || key : '#fff', base = mhInteriorRow(c, W, y, h, paint), fig = h * .56, s = fig / 100, k = fig / 19, sw = W / 3, col = Math.max(7, fig * .1);
    const gods = site.gods.length ? site.gods : ['horus'], ty = y + h * .06, th = base - fig * 1.27 - ty;
    const names = (x, n) => { if (site.mute) return; const K = mhHieroKing(site, (o.seed || 0) + n); mhReliefLabel(c, [...(K.T ? [...ph.nswbit, '<', ...K.T, '>'] : []), ...(K.E ? [...ph.zara, '<', ...K.E, '>'] : []), ...ph.dianx], x - col * .4, ty, col * 2, th + fig * .12, col, 1, paint); };
    const speech = (x, g) => { if (!site.mute) mhReliefLabel(c, mhHieroSpeech(site, g, 2), x - col * 2.2, ty, col * 3, th, col, -1, paint); };
    // 1. stretching the cord
    let x = sw * .5; mhReliefFigure(c, x - k * 5.6, base, s, 1, {pose: 'offer', crown: 'red', gift: 'none'}, paint);
    mhReliefFigure(c, x + k * 5.6, base, s * .97, -1, {pose: 'offer', female: true, crown: 'none', wig: true, staff: false, ankh: false, gift: 'none', paint: {dress: '#c99a3a'}}, paint);
    c.fillStyle = f('gold'); for (const g of [-1, 1]) c.fillRect(x + g * k * 1.9 - k * .22, base - k * 11.5, k * .44, k * 11.5);
    c.strokeStyle = f('white'); c.lineWidth = Math.max(1.5, k * .3); c.beginPath(); c.ellipse(x, base - k * 6.2, k * 2.1, k * .9, 0, 0, 7); c.stroke();
    c.strokeStyle = f('gold'); c.lineWidth = Math.max(1, k * .22); const sx = x + k * 5.6, sy = base - k * 22.4;                                      // the sign of Seshat over her head
    for (let n = 0; n < 7; n++) { const a = Math.PI * (1 + (n + .5) / 7); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(a) * k * 1.3, sy + Math.sin(a) * k * 1.3); c.stroke(); }
    c.beginPath(); c.arc(sx, sy - k * .5, k * 1.6, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); c.fillRect(sx - k * .1, sy, k * .2, k * 1.9);
    names(x - k * 5.6, 0); if (!site.mute) mhHieroColumn(c, ph.cap_cord, x, base - k * 17.5, base - k * 12, col * .9, {paint, flip: true});
    // 2. breaking the ground
    x = sw * 1.5; mhReliefFigure(c, x - k * 4.6, base, s, 1, {pose: 'offer', crown: 'white', gift: 'none'}, paint);
    c.strokeStyle = f('gold'); c.lineWidth = Math.max(1.5, k * .32); c.lineCap = 'round'; c.beginPath(); c.moveTo(x - k * 1.2, base - k * 10.6); c.lineTo(x + k * 1.5, base - k * .5); c.moveTo(x - k * .3, base - k * 6.8); c.lineTo(x + k * .2, base - k * .4); c.stroke();
    mhReliefFigure(c, x + k * 6.2, base, s, -1, mhGodLook(gods[0]), paint); names(x - k * 4.6, 1); speech(x + k * 6.2, gods[0]);
    // 3. giving the house to its lord
    x = sw * 2.5; mhReliefFigure(c, x - k * 6, base, s, 1, {pose: 'adore', crown: 'double'}, paint);
    c.fillStyle = f('white'); c.fillRect(x - k * 1.7, base - k * 7.2, k * 3.4, k * 7.2); c.fillStyle = f('gold'); c.fillRect(x - k * 2.0, base - k * 8.1, k * 4.0, k * .9); c.fillStyle = f('black'); c.fillRect(x - k * .6, base - k * 4.4, k * 1.2, k * 4.4);
    mhReliefFigure(c, x + k * 6.4, base, s * 1.1, -1, {...mhGodLook(gods[0]), pose: 'seated'}, paint); names(x - k * 6, 2); speech(x + k * 6.4, gods[0]);
    if (!site.mute) mhHieroColumn(c, ph.cap_house, x + k * 2.9, base - k * 12.5, base - h * .01, col * .8, {paint, flip: true});
  }
};
// A column shaft: three scenes one above the other, each under a ring of the king's names. The picture repeats
// round the shaft and upward, so it has no base or capital of its own.
MH_RELIEF_SCENES.interiorColumn = function (c, W, H, rnd, o, paint) {
  const site = mhReliefSiteOf(o), n = 3, band = H * .034, h = (H - n * band) / n, seed = o.seed || 0;
  for (let r = 0; r < n; r++) { const y = r * (h + band);
    mhReliefInk(c, paint); c.fillRect(0, y + band * .08, W, Math.max(1.5, band * .07)); c.fillRect(0, y + band * .9, W, Math.max(1.5, band * .07));
    if (!site.mute && !site.priest) mhHieroRow(c, mhHieroRoyal(site, seed + r, false), W * .02, W * .98, y + band * .2, band * .64, {paint});
    MH_RELIEF_SCENES.registers(c, W, H, rnd, {...o, n: 1, y0: y + band, h, seed: seed + r}, paint);
  }
};
const mhInteriorPictures = new Map();
// One picture as a data URL: the stone of the wall with its courses, and the carving with what is left of its paint.
function mhInteriorPicture(zoneId, part, k, spec) {
  const key = zoneId + '|' + part + '|' + k;
  if (mhInteriorPictures.has(key)) return mhInteriorPictures.get(key);
  const wall = part === 'wall', W = wall ? 1800 : 448, H = wall ? 1200 : 1304, seed = mhSeedOf(key) % 9973, rnd = mhReliefRand(seed + 11);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = spec.stone || '#cbb68e'; c.fillRect(0, 0, W, H);
  for (let q = 0; q < 380; q++) { c.globalAlpha = .03 + rnd() * .05; c.fillStyle = rnd() < .5 ? '#8f7650' : '#eadfbe';
    c.beginPath(); c.ellipse(rnd() * W, rnd() * H, 8 + rnd() * 70, 5 + rnd() * 26, rnd() * 3, 0, 7); c.fill(); }
  c.globalAlpha = .2; c.strokeStyle = '#6f5a3c'; c.lineWidth = 1.2;                       // courses and upright joints of the blocks
  const rows = wall ? 5 : 7, step = wall ? W / 3.4 : W * 2;
  for (let r = 0; r < rows; r++) { const y = Math.round(H * r / rows) + .5; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y);
    for (let x = ((r * .37) % 1) * step; x < W; x += step) { c.moveTo(Math.round(x) + .5, y); c.lineTo(Math.round(x) + .5, y + H / rows); }
    c.stroke(); }
  c.globalAlpha = 1;
  c.drawImage(mhPaintRelief(wall ? 'interiorWall' : 'interiorColumn', seed, W, H, {site: spec.sites ? spec.sites[k % spec.sites.length] : spec.site, rows: spec.rows ? spec.rows[k % spec.rows.length] : undefined, zone: zoneId, seed, raised: spec.mixed ? k === 0 : spec.raised !== false, paint: spec.paint ?? .85, wear: .4, depth: .004}), 0, 0);
  const url = cv.toDataURL('image/jpeg', .88);
  mhInteriorPictures.set(key, url); if (mhInteriorPictures.size > 12) mhInteriorPictures.delete(mhInteriorPictures.keys().next().value);
  return url;
}
// What mountTemplePhotos puts on the walls and shafts of a zone: its photographs, and drawn reliefs for what they leave bare.
function mhInteriorSurfaces(zone) {
  const photos = window.TEMPLE_PHOTO_SURFACES?.[zone.id], spec = MH_INTERIOR_RELIEFS[zone.id];
  if (!spec || !zone.indoor || zone.interiorKind !== 'temple' || typeof document === 'undefined') return photos;
  const out = {...(photos || {})};
  try {
    if (spec.replace || !out.wall?.length) out.wall = [0, 1].map(k => mhInteriorPicture(zone.id, 'wall', k, spec));
    if (spec.replace || !out.column?.length) out.column = [mhInteriorPicture(zone.id, 'column', 0, spec)];
  } catch (err) { console.warn('interior reliefs', zone.id, err); return photos; }
  return out;
}
// end of the temple interior reliefs
