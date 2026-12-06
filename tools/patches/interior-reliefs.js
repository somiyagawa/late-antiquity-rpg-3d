// Temple interiors without a site photograph: carved and painted wall pictures (2026-12-06).
// The walls and column shafts of an Egyptian temple were covered with registers of the king before the gods,
// a band of his titulary above and a procession of Nile gods along the foot of the wall. Where the game has no
// photograph of the real wall (temple-photos.js), such a picture is drawn with the hieroglyphic font and the names
// that belong to the temple (MH_RELIEF_SITES), and handed to the same mapping that mounts the photographs.
// raised: false = sunk relief (Ramesside work); otherwise raised relief (Ptolemaic and Roman interiors).
const MH_INTERIOR_RELIEFS = {
  temple_kellis: {site: 'temple_kellis'}, temple_elephantine: {site: 'temple_elephantine'}, khnum_temple: {site: 'khnum_temple'},
  athribis_hall: {site: 'アトリビスのレピト神殿'}, herakleopolis_hall: {site: 'ヘラクレオポリスのヘリシェフ神殿', raised: false},
  gebelein_shrine: {site: 'ゲベレインのハトホル神殿（丘の上）'}, edfu_inner_hall: {site: 'エドフのホルス神殿'},
  tebtunis_sanctuary: {site: 'テブトゥニスのソクネブトゥニス神殿'}, croc_sanctuary: {site: 'クロコディロポリスのソベク神殿', raised: false},
  berenike_isis_cella: {site: 'ベレニケのイシス神殿'}, antinoe_court: {site: 'ラメセス2世の神殿（アンティノオポリス）', raised: false},
  temple_medinet_habu: {site: 'temple_medinet_habu'}, temple_narmouthis: {site: 'temple_narmouthis'},
  // replace: the painted reconstruction takes the place of the photographs of the walls as they are today (asked for by the author).
  // mixed: raised relief (Seti I, north half of the hall) and sunk relief (Ramesses II, south half) both occur.
  karnak_hypostyle: {site: 'カルナクのアメン大神殿', replace: true, mixed: true}, luxor_colonnade: {site: 'ルクソール神殿', replace: true}
};
// A whole wall: the band of the titulary, two registers of offering scenes, the Nile gods on the dado.
MH_RELIEF_SCENES.interiorWall = function (c, W, H, rnd, o, paint) {
  const site = mhReliefSiteOf(o), band = H * .07, dado = H * .2, n = o.n || 2, seed = o.seed || 0, top = band * 1.3;
  mhReliefInk(c, paint); c.fillRect(0, band * .08, W, Math.max(1.5, band * .06)); c.fillRect(0, band * 1.08, W, Math.max(1.5, band * .06));
  if (!site.mute && !site.priest) for (const s of [0, 1]) mhHieroRow(c, mhHieroRoyal(site, seed + s, true), W * .012, W * .494, band * .2, band * .74, {paint, flip: !!s});
  MH_RELIEF_SCENES.registers(c, W, H, rnd, {...o, n, y0: top, h: (H - top - dado) / n}, paint);
  MH_RELIEF_SCENES.nile(c, W, H, rnd, {...o, y: H - dado, h: dado * .9, dirAll: seed & 1 ? 1 : -1}, paint);
  mhReliefInk(c, paint); c.fillRect(0, H - dado * .06, W, Math.max(1.5, dado * .04));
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
  const wall = part === 'wall', W = wall ? 1200 : 352, H = wall ? 800 : 1024, seed = mhSeedOf(key) % 9973, rnd = mhReliefRand(seed + 11);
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
  c.drawImage(mhPaintRelief(wall ? 'interiorWall' : 'interiorColumn', seed, W, H, {site: spec.site, zone: zoneId, seed, raised: spec.mixed ? k === 0 : spec.raised !== false, paint: spec.paint ?? .85, wear: .4, depth: .004}), 0, 0);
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
