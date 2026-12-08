// People of the third century (2026-12-08). The figures of the 3D field were turned shapes: a cone for the dress, a ball
// for the head with dots for eyes, boxes for feet. Here each person is modelled as continuous surfaces: a face with
// brows, eye sockets, eyes, nose, lips and chin, ears, hair and beard grown from the scalp, hands with a thumb, feet in
// sandals, shoes or boots; and dressed in the clothes of their region, with the decoration that the surviving garments
// and the pictures of the time show.
//
// What it rests on (named in the game's notes as well; anything not listed is an estimate):
//  - Stature. Roman-period burials of Kellis 2 (Dakhla Oasis): mean estimated stature 167.7 cm for men, 155.9 cm for women
//    (Sjøvold's formulae; Molto, "Humerus varus deformity in Roman period burials from Kellis 2", 2000). Roman and
//    Byzantine Egyptians were the shortest of the Egyptian series (Raxter 2011). The spread (sd 5.5 cm) is assumed.
//  - Proportions of the body: the usual anthropometric fractions of stature (hip joint .53, shoulder .82, chin .87,
//    elbow .63, wrist .485, knee .285; Drillis & Contini 1966; Winter, Biomechanics of Human Movement).
//  - The tunic of Roman and late antique Egypt and Syria: woven to shape, wide, belted with the surplus pulled over the
//    belt, often with long sleeves by the third century; decorated with two vertical bands (clavi) running over the
//    shoulders down front and back, roundels (orbiculi) and squares (tabulae) on the shoulders and near the hem, and
//    bands at the cuffs (Egypt Centre Swansea, "Coptic" textiles; V&A tunics; Stauffer, Textiles of Late Antiquity,
//    Metropolitan Museum 1995). Bands in dark purple-brown (purple imitated with madder and woad), red or blue-black;
//    grounds of undyed linen or wool, or dyed wool. The mummy portraits of the Fayum show the same clavi on men and women,
//    the men with short hair and short beards, the women with the hair parted and drawn back, gold earrings.
//  - Mantles: the himation over the left shoulder and under the right arm; the woman's palla also over the head.
//  - The "Parthian" dress of Palmyra, Hatra and Dura (long-sleeved belted tunic to the knee with a decorated band down
//    the front and at the hem, trousers with a band down the front, boots), worn beside Greek dress; both appear in the
//    synagogue paintings of Dura (244/5) and on the funerary reliefs of Palmyra.
//  - Sasanian dress: knee-length belted tunic with long sleeves, the hem squared in the third and fourth centuries,
//    loose trousers, ankle boots; felt caps (Encyclopaedia Iranica, "Clothing iv. In the Sasanian period"; Canepa 2018).
//  - Priests of Palmyra: the cylindrical hat (modius), beard and head shaved (funerary busts; Palmyra Portrait Project,
//    Aarhus University; catalogue of a Palmyrene priest's bust, Propylaeum-DOK, Heidelberg).
//  - Footwear of Egypt: sandals of palm leaf, papyrus or leather (Veldmeijer, Ancient Egyptian Footwear Project).
//  - Arabia, Nubia and Aksum: a wrapped lower garment and a mantle over the shoulders. This rests on later descriptions
//    and on few pictures, and is the least certain.
// Measures: the figure stands 0.98 of its own units tall with the hip joint at 0.52 (the frame of the old rig, whose
// walking and talking animation is kept); the whole is then scaled to the person's stature (1 unit of the field = 1.85 m).

const MH_STATURE = {m: 1.677, f: 1.559, sd: .055};
// Which dress a zone's people wear. Zones not named go by their theme.
const MH_DRESS_ZONES = (() => {
  const z = {};
  const put = (region, ids) => ids.split(' ').forEach(id => { z[id] = region; });
  put('egypt', 'route_oasis kellis district_kellis_courts wadi_hammamat road_fayum road_nile_thebes coptos_crossroads scetis road_berenike_edfu road_oases dendera_temple abydos_seti karanis ptolemais_hermiou mons_porphyrites w_tuna_el_gebel w_tuna_galleries w_amarna w_kharga w_paraetonium w_catabathmus road_libya_coast w_road_marmarica v15_sinai_road');
  put('nubia', 'w_jebel_barkal w_meroe w_road_middle_nile w_road_bayuda w_road_atbara');
  put('arabia', 'w_sanaa w_mecca w_road_najran w_road_hijaz w_shibam road_incense w_road_incense w_aksum w_road_adulis w_redsea_south w_babelmandeb');
  put('syria', 'palmyra district_palmyra_colonnade palmyra_bel_court palmyra_q_bel route_syria route_euphrates v15_euphrates_path v15_syrian_crossroads dura district_dura_courts dura_synagogue_hall w_edessa w_nisibis w_hatra w_road_zeugma w_road_resaena w_road_singara');
  put('greek', 'levant_petra petra_khazneh petra_siq_walk w_bostra w_road_hauran w_philadelphia judaea_deadsea w_bosporus');
  put('meso', 'w_road_khorasan w_ecbatana w_road_parthia w_road_margiana w_road_hindukush w_road_gandhara w_road_sogdiana w_merv w_bactra w_purushapura w_taxila w_bazira w_alexandria_eschate w_road_zab');
  return z;
})();
// How many men wear the "Parthian" dress rather than the Greek, by zone (Syria and Upper Mesopotamia).
const MH_PARTHIAN = {w_hatra: .85, w_road_singara: .7, dura: .5, district_dura_courts: .5, palmyra: .45, district_palmyra_colonnade: .45, palmyra_bel_court: .4, palmyra_q_bel: .45, w_edessa: .4, w_nisibis: .5};
function mhPeopleRegion(zone) {
  if (!zone) return 'meso';
  const id = zone.parentCity && MH_DRESS_ZONES[zone.parentCity] && !MH_DRESS_ZONES[zone.id] ? zone.parentCity : zone.id;
  if (MH_DRESS_ZONES[id]) return MH_DRESS_ZONES[id];
  const th = zone.theme || '';
  if (['egypt', 'egypt_delta', 'egypt_temple', 'alexandria', 'redsea'].includes(th)) return 'egypt';
  if (th === 'mesopotamia') return 'meso';
  return 'greek';
}
function mhRng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const mhPick = (r, a) => a[Math.floor(r() * a.length) % a.length];
// Colours of cloth (undyed linen and wool, and the common dyes: madder red, weld yellow, woad blue, their mixtures).
const MH_CLOTH = {
  linen: ['#e7e0cd', '#ddd5bf', '#e9e3d3', '#d6ccb4'], wool: ['#d3c6a8', '#c9b995', '#b9a888', '#8f7c62', '#6f604e'],
  dyed: ['#9c3f2c', '#b0623a', '#c49a4c', '#4d6078', '#5d6b45', '#7b4a3a', '#8a6f3e'],
  band: ['#41293a', '#4a2c3a', '#2f2426', '#3a2a40', '#8c2f24', '#2b2f45'],
  mantle: ['#d8ceb7', '#b8a684', '#7d6a50', '#5a4a3a', '#8a5034', '#3f5670', '#6a7458', '#e2d9c4'],
  veil: ['#e2d9c4', '#b9a888', '#7b4a3a', '#3f5670', '#8a6f3e', '#5c4a5e'],
  sasanian: ['#8e3b2c', '#a35a35', '#3d5a6e', '#6b5a3a', '#c4a35a', '#4d5a3a', '#7a2f3a'],
  trousers: ['#6a5642', '#5a4a3a', '#7b5739', '#8a7458', '#4a4a52']
};
// Complete the look of a person for the region (the old rule picks sex, colours and props; this adds what they wear).
// preset: one of the named characters, whose colours stay as drawn.
function mhDressSpec(c, zone, npc, preset) {
  const region = mhPeopleRegion(zone), r = mhRng((c.seed || 1) ^ 0x5bd1e995), f = c.sex === 'f';
  const gauss = () => { let a = 0; for (let i = 0; i < 4; i++) a += r(); return Math.max(-2, Math.min(2, (a - 2) * 1.73)); };
  c.stature = (f ? MH_STATURE.f : MH_STATURE.m) + (preset ? .35 : 1) * gauss() * MH_STATURE.sd;
  c.height = c.stature / 1.85 / .98;
  c.region = region;
  const d = {sleeve: 'long', foot: 'sandal', style: 'tunic', clavi: null, orb: null, hem: null, cuff: null, centre: null, neckBand: null, jewel: false, belt: true};
  c.dress = d;
  const zid = zone ? (zone.parentCity || zone.id) : '';
  if (preset) {
    // The named characters keep their colours; their dress gets the cut of their kind.
    if (c.trousers) { d.style = 'parthian'; d.foot = 'boot'; d.sleeve = 'long'; if (c.trim) { d.hem = c.trim; d.cuff = c.trim; d.centre = c.head === 'kolah' ? null : c.trim; d.neckBand = c.trim; } }
    else if (c.armor) { d.style = 'tunic'; d.foot = 'boot'; d.sleeve = 'long'; c.trousers = '#4a3e34'; }
    else { d.sleeve = c.len === 'knee' ? 'elbow' : 'long'; d.foot = c.boots ? 'boot' : 'sandal'; if (c.trim) d.hem = c.trim; }
    if (c.hairStyle === 'bald') d.foot = 'sandal';
    // the priests of Palmyra, under the modius, are shown with the beard and the head shaved
    if (c.head === 'modius') { c.beard = 'none'; c.hairStyle = 'bald'; }
    if (f) d.jewel = true;
    return c;
  }
  const pick = a => mhPick(r, a), chance = p => r() < p;
  const ground = () => chance(.55) ? pick(MH_CLOTH.linen) : chance(.6) ? pick(MH_CLOTH.wool) : pick(MH_CLOTH.dyed);
  c.trim = null; c.armor = null;
  if (region === 'egypt' || region === 'greek' || (region === 'syria' && (f || !chance(MH_PARTHIAN[zid] ?? .5)))) {
    // the tunic with clavi, and for many a mantle over it
    c.tunic = ground(); c.trousers = null; c.boots = null;
    d.sleeve = f ? (chance(.75) ? 'long' : 'elbow') : (chance(.5) ? 'long' : chance(.7) ? 'elbow' : 'short');
    c.len = f ? 'ankle' : chance(.55) ? 'knee' : chance(.5) ? 'mid' : 'ankle';
    if (chance(.85)) d.clavi = {color: pick(MH_CLOTH.band), x: .056, w: chance(.5) ? .018 : .026, toHem: chance(.6)};
    if (d.clavi && chance(.4)) d.orb = {color: d.clavi.color, inner: c.tunic, shape: chance(.75) ? 'round' : 'square'};
    if (d.clavi && d.sleeve === 'long' && chance(.6)) d.cuff = d.clavi.color;
    if (f) {
      c.mantle = chance(.7) ? {style: 'palla', color: pick(MH_CLOTH.veil)} : null;
      c.head = c.mantle ? 'veil' : chance(.5) ? 'cap' : 'none';
      c.headCol = c.mantle ? c.mantle.color : pick(['#5a3a2e', '#3f5670', '#c9b48a', '#7b4a3a']);
      c.hairStyle = 'bun'; d.jewel = chance(.8);
    } else {
      c.mantle = chance(region === 'egypt' ? .35 : .55) ? {style: 'diag', color: pick(MH_CLOTH.mantle)} : null;
      c.head = region === 'egypt' && chance(.12) ? 'cap' : 'none';
      c.headCol = pick(['#d8cfbe', '#c9b48a', '#8a6a4a']);
      c.hairStyle = chance(.6) ? 'curly' : 'short';
      c.beard = chance(.45) ? 'short' : chance(.5) ? 'full' : 'none';
    }
    d.foot = f ? (chance(.85) ? 'sandal' : 'shoe') : region === 'egypt' ? (chance(.55) ? 'sandal' : 'bare') : (chance(.55) ? 'sandal' : 'shoe');
    if (c.props?.some(p => ['net', 'pole', 'broom', 'sack', 'basketHead', 'jarHead'].includes(p)) && !f) { d.foot = 'bare'; d.sleeve = 'short'; c.len = 'knee'; c.mantle = null; }
  } else if (region === 'syria' || region === 'meso') {
    // the belted tunic of the Parthians and Persians over trousers, and boots
    const pers = region === 'meso';
    c.tunic = pers ? pick(MH_CLOTH.sasanian) : chance(.5) ? pick(MH_CLOTH.dyed) : ground();
    d.style = f ? 'tunic' : 'parthian'; d.sleeve = 'long';
    if (f) {
      c.len = 'ankle'; c.trousers = null; d.foot = 'shoe';
      c.mantle = {style: 'palla', color: pick(MH_CLOTH.veil)}; c.head = 'veil'; c.headCol = c.mantle.color; c.hairStyle = 'bun'; d.jewel = true;
      if (!pers && chance(.6)) d.hem = pick(MH_CLOTH.band);
    } else {
      c.len = 'knee'; c.trousers = pick(MH_CLOTH.trousers); c.boots = pick(['#3a2a1e', '#4a3624', '#5a4330']); d.foot = chance(.75) ? 'boot' : 'shoe';
      const band = pick(pers ? ['#c4a35a', '#d9c9a0', '#2b2f45', '#7a2f3a'] : MH_CLOTH.band.concat(['#c4a35a']));
      d.hem = chance(.8) ? band : null; d.cuff = d.hem; d.neckBand = chance(.5) ? band : null;
      if (!pers && chance(.7)) { d.centre = band; d.trouserBand = band; }
      c.mantle = chance(pers ? .15 : .3) ? {style: 'cape', color: pick(MH_CLOTH.mantle)} : null;
      c.head = pers ? (chance(.45) ? 'kolah' : chance(.3) ? 'headband' : 'none') : (chance(.2) ? 'headband' : 'none');
      c.headCol = pick(['#ddd3c0', '#c9b48a', '#8a6a4a', '#d8cfbe', '#7a2f3a']);
      c.hairStyle = pers ? 'long' : chance(.6) ? 'curly' : 'short';
      c.beard = pers ? (chance(.8) ? 'full' : 'short') : chance(.6) ? 'short' : 'full';
    }
  } else {
    // Arabia, Nubia, Aksum: a wrap round the waist and a mantle over the shoulders
    d.style = f ? 'tunic' : 'wrap'; d.belt = f;
    c.tunic = chance(.6) ? pick(MH_CLOTH.wool) : pick(MH_CLOTH.linen); c.trousers = null; c.boots = null;
    c.len = f ? 'ankle' : region === 'nubia' ? 'knee' : chance(.6) ? 'mid' : 'knee';
    d.sleeve = f ? 'long' : 'short';
    if (f) { c.mantle = {style: 'palla', color: pick(MH_CLOTH.veil)}; c.head = 'veil'; c.headCol = c.mantle.color; c.hairStyle = 'bun'; d.jewel = true; }
    else {
      c.mantle = chance(.7) ? {style: 'shawl', color: pick(MH_CLOTH.wool.concat(MH_CLOTH.linen))} : null;
      if (chance(.4)) d.hem = pick(MH_CLOTH.band);
      c.head = region === 'arabia' && chance(.35) ? 'turban' : 'none'; c.headCol = pick(['#e2dccd', '#c9b48a', '#8a6a4a']);
      c.hairStyle = region === 'arabia' ? 'long' : 'curly'; c.beard = region === 'arabia' ? (chance(.7) ? 'short' : 'full') : 'none';
    }
    d.foot = chance(.6) ? 'sandal' : 'bare';
  }
  if (f) c.beard = 'none';
  d.footCol = pick(['#6b4a2e', '#7a5a3a', '#5a3e28', '#a38660']);
  if (d.foot === 'sandal' && chance(.4)) d.footCol = '#b59a68';      // palm leaf
  return c;
}

// ---------------------------------------------------------------------------------------------------------------
// Surfaces. A sheet is a grid of points (rows j, columns i) with smooth normals; each cell takes a colour or is left out.
function mhSheet(M, G, o) {
  const J = G.length, I = G[0].length, wrap = o.wrap !== false, ax = o.axis;
  const at = (j, i) => G[j < 0 ? 0 : j >= J ? J - 1 : j][wrap ? (i + I) % I : i < 0 ? 0 : i >= I ? I - 1 : i];
  const N = G.map((row, j) => row.map((p, i) => {
    const a = at(j, i + 1), b = at(j, i - 1), c = at(j + 1, i), d = at(j - 1, i);
    const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const q = ax(j, i), w = [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
    let L = Math.hypot(n[0], n[1], n[2]);
    if (L < 1e-12) { n = w; L = Math.hypot(n[0], n[1], n[2]) || 1; }
    n = [n[0] / L, n[1] / L, n[2] / L];
    return n[0] * w[0] + n[1] * w[1] + n[2] * w[2] < 0 ? [-n[0], -n[1], -n[2]] : n;
  }));
  // o.vcol(j, i): a colour for each point instead of each cell, blended across the cells (for faces)
  const VC = o.vcol ? G.map((row, j) => row.map((_, i) => o.vcol(j, i))) : null;
  const tone = o.tone, put = (j, i, c) => { const p = G[j][i], n = N[j][i], t = tone ? tone(j, i) : 1; if (VC) c = VC[j][i]; M.p.push(p[0], p[1], p[2]); M.n.push(n[0], n[1], n[2]); M.c.push(c[0] * t, c[1] * t, c[2] * t); };
  for (let j = 0; j < J - 1; j++) for (let i = 0; i < (wrap ? I : I - 1); i++) {
    const k = wrap ? (i + 1) % I : i + 1, col = o.cell ? o.cell(j, i) : o.color || (VC ? 1 : null);
    if (!col) continue;
    const A = G[j][i], B = G[j][k], C = G[j + 1][k], D = G[j + 1][i];
    const e = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], g = [D[0] - B[0], D[1] - B[1], D[2] - B[2]];
    const qn = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
    if (Math.hypot(qn[0], qn[1], qn[2]) < 1e-14) continue;
    const n = N[j][i], m = N[j + 1][k], s = qn[0] * (n[0] + m[0]) + qn[1] * (n[1] + m[1]) + qn[2] * (n[2] + m[2]);
    const q = [[j, i], [j, k], [j + 1, k], [j + 1, i]];
    for (const v of s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) put(q[v][0], q[v][1], col);
  }
}
// The cross-section of a loft at angle th (0 = front, +z; pi/2 = the person's left, +x).
function mhSection(v, th) {
  const s = Math.sin(th), c = Math.cos(th), q = v.q;
  return [v.ra * Math.sign(s) * Math.pow(Math.abs(s), q), (c >= 0 ? v.rf : v.rb) * Math.sign(c) * Math.pow(Math.abs(c), q)];
}
// keys: [t, c0, c1, ra, rf, rb, q], t ascending. axis 'y': t is the height, (c0, c1) = (x, z) of the middle;
// axis 'z': t runs forward, (c0, c1) = (x, y), rf = upward, rb = downward. The section at t:
function mhSec(f, t) { const v = f(t); return {t, cx: v[1], cz: v[2], ra: Math.max(1e-6, v[3]), rf: Math.max(1e-6, v[4]), rb: Math.max(1e-6, v.length > 5 ? v[5] : v[4]), q: v.length > 6 ? v[6] : .9}; }
// A loft. rows: list of t, or a function (u, th) -> t for columns of their own height (rows = list of u from 0 to 1).
// cols: angles, or a function (section) -> angles. relief(th, t, a, b, sec) -> outward offset. Returns {grid, meta}.
function mhLoft(keys, rows, cols, o = {}) {
  const f = mhCurve(keys), axis = o.axis || 'y', grid = [], meta = [];
  const lo = keys[0][0], hi = keys[keys.length - 1][0], clamp = t => t < lo ? lo : t > hi ? hi : t;
  const us = o.rowOf ? rows : rows, base = mhSec(f, clamp(o.rowOf ? (lo + hi) / 2 : rows[0]));
  const angles0 = typeof cols === 'function' ? null : cols;
  for (const u of us) {
    const row = [], mrow = [];
    const sec0 = o.rowOf ? base : mhSec(f, clamp(u));
    const ang = angles0 || cols(sec0);
    for (const th of ang) {
      const t = o.rowOf ? o.rowOf(u, th) : u, v = o.rowOf ? mhSec(f, clamp(t)) : sec0;
      let [a, b] = mhSection(v, th);
      if (o.relief) { const dd = o.relief(th, t, a, b, v); if (dd) { const L = Math.hypot(a, b) || 1; a += dd * a / L; b += dd * b / L; } }
      if (o.lift) b += o.lift(th, t, a, b, v) || 0;
      row.push(axis === 'y' ? [v.cx + a, t, v.cz + b] : [v.cx + a, v.cz + b, t]);
      mrow.push([th, a, t]);
    }
    grid.push(row); meta.push(mrow);
  }
  const axisPt = (j, i) => { const t = meta[j][i][2], v = mhSec(f, clamp(t)); return axis === 'y' ? [v.cx, t, v.cz] : [v.cx, v.cz, t]; };
  return {grid, meta, axis: axisPt, f};
}
const mhRange = (a, b, n) => Array.from({length: n + 1}, (_, k) => a + (b - a) * k / n);
const mhRing = n => Array.from({length: n}, (_, k) => k * 2 * Math.PI / n);
// Columns that put given x positions (on the front and on the back) at their true places on every section, so that
// bands running down a garment have straight edges. xs: ascending, symmetric about 0.
function mhGarmentCols(xs, nSide) {
  return sec => {
    const thx = x => Math.sign(x) * Math.asin(Math.min(.995, Math.pow(Math.min(1, Math.abs(x) / sec.ra), 1 / sec.q)));
    const front = xs.map(thx), e = front[front.length - 1], out = front.slice();
    for (let k = 1; k < nSide; k++) out.push(e + (Math.PI - 2 * e) * k / nSide);
    for (let k = xs.length - 1; k >= 0; k--) out.push(Math.PI - front[k]);
    for (let k = 1; k < nSide; k++) out.push(Math.PI + e + (Math.PI - 2 * e) * k / nSide);
    return out;
  };
}
// The x of each column of mhGarmentCols (null on the sides), and whether it is on the back.
function mhGarmentColX(xs, nSide) {
  const out = xs.map(x => [x, 0]);
  for (let k = 1; k < nSide; k++) out.push([null, 0]);
  for (let k = xs.length - 1; k >= 0; k--) out.push([xs[k], 1]);
  for (let k = 1; k < nSide; k++) out.push([null, 1]);
  return out;
}
// A small patch laid on a surface (a roundel, a square): pt(th, t) is the point of the surface; the patch is drawn
// where inside(u, v) says, u and v from -1 to 1 across it. colour(u, v) gives the pattern.
function mhPatch(M, loft, th0, t0, dth, dt, colour, o = {}) {
  const n = o.n || 10, us = mhRange(-1, 1, n), keys = loft.keys, f = mhCurve(keys);
  const lo = keys[0][0], hi = keys[keys.length - 1][0];
  const G = us.map(v => us.map(u => {
    const th = th0 + u * dth, t = Math.max(lo, Math.min(hi, t0 + v * dt)), s = mhSec(f, t);
    let [a, b] = mhSection(s, th);
    const extra = (loft.relief ? loft.relief(th, t, a, b, s) || 0 : 0) + (o.eps || .0024), L = Math.hypot(a, b) || 1;
    a += extra * a / L; b += extra * b / L;
    return [s.cx + a, t, s.cz + b];
  }));
  const shape = o.square ? (u, v) => Math.max(Math.abs(u), Math.abs(v)) < 1 : (u, v) => u * u + v * v < 1;
  const step = 2 / n;
  mhSheet(M, G, {wrap: false, axis: (j, i) => { const t = G[j][i][1], s = mhSec(f, Math.max(lo, Math.min(hi, t))); return [s.cx, t, s.cz]; },
    cell: (j, i) => { const u = -1 + (i + .5) * step, v = -1 + (j + .5) * step; return shape(u, v) ? colour(u, v) : null; }});
}
// A tube along a polyline of points [x, y, z] with radius r (number or function of the fraction along).
function mhTubeAlong(M, pts, r, col, sides = 8) {
  const P = pts, n = P.length, G = [];
  for (let k = 0; k < n; k++) {
    const a = P[Math.max(0, k - 1)], b = P[Math.min(n - 1, k + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2]; const L = Math.hypot(tx, ty, tz) || 1; tx /= L; ty /= L; tz /= L;
    let ux = 0, uy = 1, uz = 0; if (Math.abs(ty) > .9) { ux = 1; uy = 0; }
    let nx = uy * tz - uz * ty, ny = uz * tx - ux * tz, nz = ux * ty - uy * tx; const M2 = Math.hypot(nx, ny, nz) || 1; nx /= M2; ny /= M2; nz /= M2;
    const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx, rr = typeof r === 'function' ? r(k / (n - 1)) : r;
    G.push(mhRing(sides).map(th => { const c = Math.cos(th) * rr, s = Math.sin(th) * rr; return [P[k][0] + nx * c + bx * s, P[k][1] + ny * c + by * s, P[k][2] + nz * c + bz * s]; }));
  }
  mhSheet(M, G, {color: col, axis: j => P[j]});
}

// ---------------------------------------------------------------------------------------------------------------
// The face of a living person, as depth over the plane of the face: X across, Y upward from the chin, in head units
// (the head is about 2.8 units from chin to crown, the brow at 1.55). Returns the depth.
function mhLivingFace(X, Y, male) {
  const g = mhBell, ss = mhStep, ax = Math.abs(X), eyeY = 1.3, ex = .45;
  const browY = 1.56 + .04 * Math.sin(Math.PI * Math.max(0, Math.min(1, (ax - .1) / .85)));
  const noseT = Math.max(0, Math.min(1, (1.42 - Y) / .62)), noseOn = ss(.74, .82, Y) * (1 - ss(1.4, 1.52, Y));
  const my = .52;
  let d = 0;
  d += (male ? .06 : .035) * g(Y, browY, .07) * ss(.04, .14, ax) * (1 - ss(.82, .98, ax));   // brow ridges
  d -= .075 * g(ax, ex, .26) * g(Y, eyeY, .15);                                              // the hollows of the eyes
  d += .06 * g(ax, ex, .17) * g(Y, eyeY, .08);                                               // the eyeballs and lids
  d += (.05 + .3 * Math.pow(noseT, 1.2)) * g(X, 0, .09 + .1 * noseT) * noseOn;               // the nose
  d += .08 * g(ax, .17, .08) * g(Y, .82, .07);                                               // its wings
  d += .045 * g(X, 0, .42) * g(Y, my, .2);                                                   // the mound of the mouth
  d += .06 * g(Y, my + .07, .04) * (1 - ss(.18, .32, ax)) + .07 * g(Y, my - .07, .05) * (1 - ss(.14, .28, ax)) - .035 * g(Y, my, .016) * (1 - ss(.22, .34, ax));
  d += (male ? .1 : .07) * g(X, 0, .3) * g(Y, .14, .14) - .03 * g(X, 0, .25) * g(Y, .33, .05);   // the chin
  d += .07 * g(ax, .58, .3) * g(Y, .86, .3);                                                 // the cheek bones
  return d;
}

// ---------------------------------------------------------------------------------------------------------------
// The figure. spec = the look (sex, skin, hair, hairStyle, beard, tunic, len, belt, mantle, head, headCol, trousers,
// boots, armor, trim, props, dress, height); mat = the material of figures; T = the engine's classes.
function mhPersonRig(spec, mat, T) {
  const lin = h => T.lin(h || '#888888'), f = spec.sex === 'f', bw = spec.build || 1, d = spec.dress || {};
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t), dim = (a, k) => a.map(v => v * k);
  const skin = lin(spec.skin), hair = lin(spec.hair || '#2a1f16'), beardC = lin(spec.beardCol || spec.hair || '#2a1f16');
  const tunic = lin(spec.tunic), band = d.clavi ? lin(d.clavi.color) : null;
  const trousers = spec.trousers ? lin(spec.trousers) : null, mantle = spec.mantle ? lin(spec.mantle.color) : null;
  const armor = spec.armor ? lin(spec.armor) : null, beltC = lin(spec.belt || '#5a4632');
  const meshes = [], mk = () => ({p: [], n: [], c: []});
  const parts = {torso: mk(), skirt: mk(), neck: mk(), head: mk()}, armU = [mk(), mk()], armL = [mk(), mk()], legU = [mk(), mk()], legL = [mk(), mk()];
  const len = spec.len === 'knee' ? 'knee' : spec.len === 'mid' ? 'mid' : 'ankle';
  const hemY = d.style === 'wrap' ? (len === 'knee' ? -.25 : -.36) : len === 'knee' ? -.262 : len === 'mid' ? -.35 : -.445;
  const shX = (f ? .094 : .106) * bw, hipX = .05 * bw;
  // ---------------- the torso: tunic (or bare skin under a wrap), belt, mantle over the shoulder ----------------
  const W = (m, fm) => (f ? fm : m) * bw;
  const upper = [
    [-.03, 0, -.004, W(.1, .104), W(.074, .074), W(.082, .086), .9],
    [.035, 0, -.002, W(.094, .094), W(.068, .066), W(.072, .074), .9],
    [.07, 0, 0, W(.087, .08), W(.062, .058), W(.062, .06), .9],
    [.096, 0, .003, W(.1, .09), W(.074, .07), W(.068, .064), .88],
    [.15, 0, .004, W(.104, .092), W(.075, .08), W(.068, .064), .88],
    [.2, 0, .002, W(.102, .092), W(.072, .082), W(.068, .064), .86],
    [.24, 0, -.002, W(.11, .098), W(.064, .066), W(.064, .062), .82],
    [.272, 0, -.004, W(.12, .108), W(.054, .052), W(.056, .054), .72],
    [.292, 0, -.006, W(.083, .076), W(.045, .044), W(.047, .046), .8],
    [.305, 0, -.006, W(.044, .04), W(.036, .034), W(.04, .038), .92]];
  const bandX = d.clavi ? [d.clavi.x - d.clavi.w / 2, d.clavi.x + d.clavi.w / 2] : [.046, .066];
  const cx = d.centre ? .016 : .012;
  const xs = [-.082, -bandX[1], -bandX[0], -.034, -cx, 0, cx, .034, bandX[0], bandX[1], .082].sort((a, b) => a - b);
  const colsT = mhGarmentCols(xs, 5), colX = mhGarmentColX(xs, 5);
  const inBand = (i, I) => { const a = colX[i], b = colX[(i + 1) % I]; if (a[0] === null || b[0] === null || a[1] !== b[1]) return 0;
    const m = Math.abs((a[0] + b[0]) / 2); return m > bandX[0] && m < bandX[1] ? 1 : m < cx ? 2 : 0; };
  const bare = d.style === 'wrap';
  if (bare) for (const q of upper) { q[3] *= .9; q[4] *= .9; q[5] *= .9; }
  const torsoTs = [-.03, -.005, .02, .045, .062, .07, .078, .088, .1, .12, .145, .17, .195, .22, .24, .256, .272, .284, .294, .305];
  {
    const L = mhLoft(upper, torsoTs, colsT, {relief: (th, t) => t > .07 && t < .11 ? .003 * Math.sin(th * 13 + 1) * mhBell(t, .09, .012) : t < .25 && t > .1 ? .0015 * Math.sin(th * 7) : 0});
    const I = L.grid[0].length;
    const cellCol = (j, i) => {
      const t = (torsoTs[j] + torsoTs[j + 1]) / 2, b = inBand(i, I);
      if (bare) return t > .062 && t < .078 && d.belt ? beltC : skin;
      if (armor) return t < .07 ? armor : dim(armor, (j % 2) ? .9 : 1.04);
      if (d.belt !== false && t > .062 && t < .078) return beltC;
      if (d.neckBand && t > .292) return lin(d.neckBand);
      if (b === 1 && band && (d.clavi.toHem || t > -1)) return band;
      if (b === 2 && d.centre) return lin(d.centre);
      return tunic;
    };
    mhSheet(parts.torso, L.grid, {axis: L.axis, cell: cellCol, tone: (j, i) => armor && torsoTs[j] > .078 ? .92 + .1 * ((i + j) % 2) : 1});
    // roundels on the shoulders, front and back
    if (d.orb && !bare && !armor) for (const back of [0, 1]) for (const s of [-1, 1]) {
      const sec = mhSec(L.f, .215), a = Math.asin(Math.min(.99, Math.pow(d.clavi.x / sec.ra, 1 / sec.q)));
      mhPatch(parts.torso, {keys: upper}, back ? Math.PI - s * a : s * a, .215, .26, .026, (u, v) => { const r = Math.hypot(u, v); return r < .38 || (r > .55 && r < .68) ? tunic : band; }, {square: d.orb.shape === 'square'});
    }
    if (bare && d.belt === false) {  // the upper edge of the wrap, rolled at the waist
      const ring = mhRing(28).map(th => { const s = mhSec(L.f, .05), [a, b] = mhSection(s, th); return [a * 1.06, .05, s.cz + b * 1.06]; });
      ring.push(ring[0]); mhTubeAlong(parts.torso, ring, .006, tunic, 6);
    }
  }
  // the belt over the tunic, with the cloth drawn over it
  if (d.belt !== false && !bare) {
    const bk = [[.058, 0, 0, W(.09, .083), W(.065, .061), W(.065, .063), .9], [.08, 0, 0, W(.09, .083), W(.065, .061), W(.065, .063), .9]];
    const L = mhLoft(bk, [.058, .08], mhRing(28));
    mhSheet(parts.torso, L.grid, {axis: L.axis, color: armor ? lin('#6a5236') : beltC});
  }
  // ---------------- the skirt of the tunic (or the wrap), with its folds ----------------
  const flare = len === 'ankle' ? 1.08 : 1;
  const lower = [
    [hemY - .002, 0, .006, W(.128, .124) * flare, W(.094, .094) * flare, W(.1, .104) * flare, .92],
    [(hemY - .08) / 2 - .04, 0, .004, W(.124, .122), W(.088, .09), W(.098, .102), .9],
    [-.08, 0, 0, W(.118, .12), W(.082, .084), W(.096, .1), .9],
    [0, 0, -.004, W(.108, .112), W(.078, .078), W(.09, .094), .9],
    [.05, 0, -.002, W(.096, .098), W(.068, .068), W(.074, .078), .9],
    [.085, 0, 0, W(.09, .084), W(.064, .06), W(.066, .062), .9]].sort((a, b) => a[0] - b[0]);
  const foldK = 9 + ((spec.seed || 0) % 3), foldP = (spec.seed || 0) % 7;
  const fold = (th, t) => { const k = Math.max(0, Math.min(1, (.06 - t) / .45)); return k * k * (.0085 * Math.sin(th * foldK + foldP + 1.4 * Math.sin(th * 3)) + .004 * Math.sin(th * 17 + 2.1)) + .0025 * k; };
  {
    const skirtTs = [hemY, hemY + .006, hemY + .02, hemY + .026, ...mhRange(hemY + .04, bare ? .055 : .085, 14)];
    const L = mhLoft(lower, skirtTs, colsT, {relief: fold});
    const I = L.grid[0].length, armorTo = -.12;
    mhSheet(parts.skirt, L.grid, {axis: L.axis, cell: (j, i) => {
      const t = (skirtTs[j] + skirtTs[j + 1]) / 2, b = inBand(i, I);
      if (armor && t > armorTo) return dim(armor, (j % 2) ? .9 : 1.04);
      if (d.hem && t < hemY + .026 && t > hemY + .004) return lin(d.hem);
      if (b === 1 && band && (d.clavi.toHem ? true : t > -.2)) return band;
      if (b === 2 && d.centre) return lin(d.centre);
      return tunic;
    }});
    if (d.orb && !armor && band) {          // roundels (or squares) near the hem, front and back, beside the clavi
      const t0 = Math.max(hemY + .07, -.21);
      for (const back of [0, 1]) for (const s of [-1, 1]) {
        const sec = mhSec(L.f, t0), th = Math.asin(Math.min(.99, Math.pow((d.clavi.x + .01) / sec.ra, 1 / sec.q)));
        mhPatch(parts.skirt, {keys: lower, relief: fold}, back ? Math.PI - s * th : s * th, t0, .3, .034, (u, v) => { const r = Math.hypot(u, v); return r < .36 || (r > .54 && r < .66) ? tunic : band; }, {square: d.orb.shape === 'square'});
      }
    }
  }
  // ---------------- mantles ----------------
  const st = spec.mantle?.style;
  if (st && mantle) {
    const out = (keys, k, dz = 0) => keys.map(q => [q[0], q[1], q[2] + dz, q[3] * k + .008, q[4] * k + .008, q[5] * k + .009, q[6]]);
    const body = [...out(lower.filter(q => q[0] < .07), 1.03), ...out(upper.filter(q => q[0] >= .07), 1.0)].sort((a, b) => a[0] - b[0]);
    const cols = mhRing(44), us = mhRange(0, 1, 22), mfold = (th, t) => fold(th, t) * 1.2 + .002 * Math.sin(th * 23);
    const edgeCol = dim(mantle, .86);
    let bottom = st === 'diag' ? Math.max(hemY + .07, -.36) : st === 'cape' ? Math.max(hemY - .01, -.3) : st === 'palla' ? Math.max(hemY + .1, -.3) : -.12;
    if (st === 'shawl' && d.style === 'wrap') bottom = -.05;
    const top = th => {
      const s = Math.sin(th), c = Math.cos(th);
      if (st === 'diag') return .17 + .135 * s;                              // over the left shoulder, under the right arm
      return .305;
    };
    if (st === 'cape' || st === 'palla' || st === 'shawl') {
      // An open mantle hangs from the shoulders: below them it falls clear of the waist (each section as wide as the
      // widest above it) and outside the arms it covers, and its edges run straight down. The cape is the chlamys,
      // pinned with a round brooch on the right shoulder and open down the right side, as on the funerary busts of
      // Palmyra; the palla and the shawl are open in front.
      let mx = [0, 0, 0];
      const hull = body.slice().sort((a, b) => b[0] - a[0]).map(q => { mx = [Math.max(mx[0], q[3]), Math.max(mx[1], q[4]), Math.max(mx[2], q[5])]; return [q[0], q[1], q[2], mx[0], mx[1], mx[2], q[6]]; }).reverse();
      const hf = mhCurve(hull), lo0 = hull[0][0], hi0 = hull[hull.length - 1][0], secAt = t => mhSec(hf, Math.max(lo0, Math.min(hi0, t)));
      const armOut = shX + (f ? .024 : .028) * bw * (st === 'cape' ? 1.95 : 1.3);
      const edges = t => {
        if (st === 'cape') { const c0 = -1.45 + .3 * mhStep(.2, .3, t), h = .62 - .56 * mhStep(.18, .29, t); return [c0 + h, c0 - h + 2 * Math.PI]; }
        const w = (st === 'shawl' ? .3 : .34) - .16 * mhStep(.12, .2, t); return [w, 2 * Math.PI - w];
      };
      const drape = (th, t, a) => {
        const s = Math.sin(th);
        let dd = mfold(th, t) * (1 + 1.5 * mhStep(0, -.3, t));
        if (st !== 'cape' || s > -.2) dd += Math.max(0, armOut - Math.abs(a)) * s * s * mhStep(.3, .245, t);
        return dd;
      };
      const NI = 40, NJ = 20;
      for (const [part, lo, hi] of [['skirt', bottom, .09], ['torso', .07, .305]]) {
        const a0 = Math.max(lo, bottom); if (hi <= a0) continue;
        const G = [];
        for (let j = 0; j <= NJ; j++) {
          const t = a0 + (hi - a0) * j / NJ, [tA, tB] = edges(t), v = secAt(t), row = [];
          for (let i = 0; i <= NI; i++) {
            const th = tA + (tB - tA) * i / NI; let [a, b] = mhSection(v, th);
            const dd = drape(th, t, a), L = Math.hypot(a, b) || 1; a += dd * a / L; b += dd * b / L;
            row.push([v.cx + a, t, v.cz + b]);
          }
          G.push(row);
        }
        mhSheet(parts[part], G, {wrap: false, axis: (j, i) => { const t = G[j][i][1], v = secAt(t); return [v.cx, t, v.cz]; },
          cell: (j, i) => part === 'skirt' && j === 0 ? edgeCol : i === 0 || i === NI - 1 ? dim(mantle, .92) : mantle});
      }
      if (st === 'cape') {   // the brooch
        const v = secAt(.284), [a, b] = mhSection(v, -1.15), L = Math.hypot(a, b), p = k => [v.cx + a * (1 + k / L), .284, v.cz + b * (1 + k / L)];
        mhTubeAlong(parts.torso, [p(-.002), p(.006)], .011, lin('#c9a44a'), 10);
      }
    } else for (const [part, lo, hi] of [['skirt', bottom, .09], ['torso', .07, .31]]) {
      const yOf = (u, th) => { const a = Math.max(lo, bottom), b = Math.min(hi, top(th)); return b <= a ? a : a + (b - a) * u; };
      const L = mhLoft(body, us, cols, {rowOf: yOf, relief: (th, t) => mfold(th, t) + (t > .25 ? -.004 : 0)});
      mhSheet(parts[part], L.grid, {axis: L.axis, cell: (j, i) => {
        if (Math.abs(L.meta[j + 1][i][2] - L.meta[j][i][2]) < 1e-5) return null;
        return part === 'skirt' && j === 0 ? edgeCol : mantle;
      }});
      if (part === 'torso' && st === 'diag') {   // the gathered edge that runs across the chest and the back
        const pts = mhRing(40).map(th => { const t = Math.min(top(th), .3), s = mhSec(L.f, t), [a, b] = mhSection(s, th), k = 1 + .0075 / Math.hypot(a, b); return [a * k, t - .004, s.cz + b * k]; });
        pts.push(pts[0]); mhTubeAlong(parts.torso, pts, k => .0075 + .0025 * Math.sin(k * 31), edgeCol, 7);
      }
    }
  }
  // ---------------- the neck and the head ----------------
  {
    const nk = [[-.03, 0, -.008, .038, .032, .036, .95], [.02, 0, -.004, .031, .026, .03, .95], [.06, 0, .002, .028, .024, .027, .95], [.09, 0, .006, .026, .022, .026, .95]];
    const L = mhLoft(nk, mhRange(-.03, .09, 6), mhRing(14));
    mhSheet(parts.neck, L.grid, {axis: L.axis, color: skin});
  }
  const hu = .0475, cy = -.028, zh = -.004, faceK = f ? .82 : 1;
  const headTs = []; for (let y = 0; y < 2.82; y += y > 1.12 && y < 1.66 ? .034 : (y > .2 && y < .95) ? .045 : y < 1.9 ? .09 : .2) headTs.push(cy + hu * y); headTs.push(cy + hu * 2.82);
  const headAng = []; for (let a = -180; a < 180; a += Math.abs(a) < 46 ? 3.5 : Math.abs(a) < 100 ? 9 : 22) headAng.push(a * Math.PI / 180);
  // the head: breadth 15 cm, length 19.5, chin to crown 23; the jaw at its angles about 11 cm across (adult means)
  const hk = [[cy - hu * .02, 0, zh, hu * .2, hu * .42, hu * .7], [cy + hu * .12, 0, zh, hu * .42, hu * .74, hu * .9], [cy + hu * .35, 0, zh, hu * .62, hu * .86, hu * 1.02],
    [cy + hu * .6, 0, zh, hu * .74, hu * .9, hu * 1.1], [cy + hu * .9, 0, zh, hu * .86, hu * .93, hu * 1.22], [cy + hu * 1.3, 0, zh, hu * .93, hu * .9, hu * 1.36],
    [cy + hu * 1.58, 0, zh, hu * .94, hu * .96, hu * 1.42], [cy + hu * 1.95, 0, zh, hu * .93, hu * .94, hu * 1.42], [cy + hu * 2.35, 0, zh, hu * .84, hu * .82, hu * 1.24],
    [cy + hu * 2.66, 0, zh, hu * .56, hu * .54, hu * .86], [cy + hu * 2.82, 0, zh, hu * .1, hu * .1, hu * .14]].map(q => [q[0], q[1], q[2], q[3] * (f ? .95 : 1), q[4] * (f ? .97 : 1), q[5] * (f ? .96 : 1), .95]);
  const hs = spec.hairStyle || 'short', hasHair = hs !== 'bald' && !!spec.hair, beard = f ? 'none' : (spec.beard || 'none');
  // Where the hair grows, by the angle round the head (0 = the middle of the brow, pi = the nape): the forehead, the
  // corners of the temples, the sideburn in front of the ear, over the ear, down to the nape. Heights in head units.
  const hairKeys = mhCurve([[0, 2.25], [.6, 2.17], [1.0, 2.0], [1.2, 1.55], [1.38, 1.36], [1.6, 1.62], [1.95, 1.4], [2.6, 1.02], [3.1416, .88]]);
  const memo = fn => { const m = new Map(); return x => { let v = m.get(x); if (v === undefined) m.set(x, v = fn(x)); return v; }; };
  const hairline = memo(th => hairKeys(Math.abs(Math.atan2(Math.sin(th), Math.cos(th))))[1] + (f ? .04 : 0));
  // how far a point is in the hair (0 to 1, a soft edge so that the colour and the depth fade in)
  const hairCov = (th, Y) => hasHair ? mhStep(hairline(th) - .05, hairline(th) + .05, Y) : 0;
  // The beard: up to a line from the moustache under the nose over the cheeks to the sideburns, with the lips bare.
  const beardKeys = mhCurve([[0, .74], [.35, .71], [.62, .8], [.92, .98], [1.2, 1.36], [1.45, 1.4], [1.75, 1.2]]);
  const beardCov = (th, X, Y) => {
    if (beard === 'none') return 0;
    const ph = Math.abs(Math.atan2(Math.sin(th), Math.cos(th))), ax = Math.abs(X);
    if (ph > 1.85 || Y > 1.5) return 0;
    const top = beardTop(ph);
    const lipsH = .085 * Math.sqrt(Math.max(0, 1 - (ax / .29) * (ax / .29)));
    return mhStep(top + .04, top - .04, Y) * mhStep(1.85, 1.6, ph) * mhStep(lipsH - .01, lipsH + .025, Math.abs(Y - .52));
  };
  const beardTop = memo(ph => beardKeys(Math.min(1.75, ph))[1]);
  const beardT = beard === 'short' ? .0045 : beard === 'none' ? 0 : .01;
  {
    const L = mhLoft(hk, headTs, headAng, {relief: (th, t, a) => {
      const c = Math.cos(th), X = a / hu, Y = (t - cy) / hu, w = mhStep(0, .45, c);
      let dd = c > 0 ? mhLivingFace(X, Y, !f) * hu * w * faceK : 0;
      const hc = hairCov(th, Y);
      if (hc) dd += hc * (hs === 'curly' ? .006 + .003 * Math.sin(th * 25) * Math.sin(Y * 22) : .0045) * mhStep(hairline(th), hairline(th) + .15, Y);
      const bc = beardCov(th, X, Y);
      if (bc) dd += bc * beardT * (1 + .3 * Math.sin(X * 30 + Y * 14));
      return dd;
    }});
    // the colours of the face, point by point: eyes (lids, white, iris), brows, lips, nostrils, a little colour on the
    // cheeks; the hair and the beard with soft edges (a short beard lets the skin show through)
    const eyeC = lin('#2a1b12'), white = lin('#c9bca8'), lash = lin('#1a120c'), lipC = mix(skin, lin('#8a4038'), .34);
    const warm = mix(skin, lin('#a4503e'), .12), shade = dim(skin, .78);
    const faceCol = (th, X, Y) => {
      const c = Math.cos(th), ax = Math.abs(X);
      let col = skin;
      if (c > .2) {
        const front = mhStep(.2, .4, c);
        col = mix(col, warm, front * mhBell(ax, .6, .2) * mhBell(Y, .95, .22));                     // the cheeks
        col = mix(col, shade, front * .35 * mhBell(ax, .45, .2) * mhBell(Y, 1.4, .08));             // the fold of the upper lid
        col = mix(col, shade, front * .6 * mhBell(ax, .1, .045) * mhBell(Y, .79, .03));             // the nostrils
        // the lips, and the line between them
        const lh = .075 * Math.sqrt(Math.max(0, 1 - (ax / .26) * (ax / .26)));
        col = mix(col, lipC, front * mhStep(-.012, .012, lh - Math.abs(Y - .515 - .012 * Math.sign(Y - .515))));
        col = mix(col, shade, front * .7 * mhBell(Y, .515, .012) * mhStep(.29, .2, ax));
        // the eye: an almond between the lids, the inner corner low; the iris under the upper lid; the lashes
        const u = (ax - .45) / .19, au = Math.abs(u);
        if (au < 1.3) {
          const k = Math.max(0, 1 - u * u), yU = 1.3 + .1 * Math.pow(k, .7) + .012 * u, yL = 1.3 - .05 * Math.pow(k, .85) + .006 * u;
          const inEye = mhStep(0, .016, Math.min(yU - Y, Y - yL)) * mhStep(1, .88, au);
          const iris = mhStep(.08, .062, Math.hypot(ax - .45, Y - 1.31));
          col = mix(col, mix(white, eyeC, iris), front * inEye);
          col = mix(col, lash, front * .85 * mhBell(Y - yU, .004, .016) * mhStep(1.12, .9, au));
        }
        // the brows: thick at the inner end, thinning outward (kept on a shaven head)
        if (spec.hair) {
          const bY = 1.56 + .04 * Math.sin(Math.PI * Math.max(0, Math.min(1, (ax - .1) / .85))), bw2 = .052 - .02 * mhStep(.2, .8, ax);
          col = mix(col, dim(hair, .8), front * mhBell(Y, bY, bw2) * mhStep(.1, .17, ax) * mhStep(.88, .72, ax));
        }
      }
      const bc = beardCov(th, X, Y);
      if (bc) col = mix(col, beardC, bc * (beard === 'short' ? .78 : .96));
      const hc = hairCov(th, Y);
      if (hc) col = mix(col, hair, hc);
      return col;
    };
    mhSheet(parts.head, L.grid, {axis: () => [0, cy + hu * 1.3, zh], vcol: (j, i) => {
      const m = L.meta[j][i];
      return faceCol(m[0], m[1] / hu, (m[2] - cy) / hu);
    }, tone: (j, i) => { const Y = (L.meta[j][i][2] - cy) / hu, c = Math.cos(L.meta[j][i][0]); return c < -.2 ? .96 : 1 - .1 * mhBell(Y, .02, .15); }});
    // the ears
    for (const s of [-1, 1]) {
      const ek = [[cy + hu * .98, s * hu * .9, zh - hu * .05, hu * .05, hu * .08, hu * .08], [cy + hu * 1.12, s * hu * .95, zh - hu * .06, hu * .08, hu * .16, hu * .16], [cy + hu * 1.38, s * hu * .99, zh - hu * .1, hu * .1, hu * .2, hu * .2], [cy + hu * 1.6, s * hu * .98, zh - hu * .12, hu * .08, hu * .16, hu * .16], [cy + hu * 1.72, s * hu * .93, zh - hu * .12, hu * .03, hu * .06, hu * .06]];
      const E = mhLoft(ek, mhRange(ek[0][0], ek[4][0], 6), mhRing(10), {relief: (th, t) => -.04 * hu * mhBell(t, cy + hu * 1.36, hu * .18) * Math.max(0, Math.cos(th - s * 1.2))});
      const covered = (spec.head === 'veil' || (hasHair && (hs === 'long' || (f && hs === 'bun'))));
      if (!covered) mhSheet(parts.head, E.grid, {axis: E.axis, color: dim(skin, .95)});
      if (d.jewel && f) mhTubeAlong(parts.head, [[s * hu * 1.0, cy + hu * .92, zh - hu * .02], [s * hu * 1.02, cy + hu * .7, zh - hu * .02]], k => .0028 + .0035 * mhBell(k, 1, .3), lin('#d3a83c'), 6);
    }
    // long hair to the shoulders, a knot at the nape, a long or forked beard
    const H = parts.head;
    if (hasHair && hs === 'long') {
      const lk = [[cy - hu * .9, 0, zh - hu * .7, hu * .95, hu * .3, hu * .55, .7], [cy + hu * .3, 0, zh - hu * .65, hu * 1.02, hu * .4, hu * .8, .8], [cy + hu * 1.4, 0, zh - hu * .3, hu * 1.0, hu * .7, hu * 1.25, .9]];
      const LL = mhLoft(lk, mhRange(lk[0][0], lk[2][0], 8), mhRing(20), {relief: (th) => .002 * Math.sin(th * 18)});
      mhSheet(H, LL.grid, {axis: LL.axis, cell: (j, i) => Math.cos(mhRing(20)[i]) > .2 ? null : hair});
    }
    if (hasHair && hs === 'bun') {
      const bk = [[cy + hu * 1.2, 0, zh - hu * 1.5, hu * .1, hu * .1, hu * .1], [cy + hu * 1.45, 0, zh - hu * 1.62, hu * .42, hu * .32, hu * .3], [cy + hu * 1.85, 0, zh - hu * 1.6, hu * .42, hu * .32, hu * .3], [cy + hu * 2.05, 0, zh - hu * 1.45, hu * .1, hu * .1, hu * .1]];
      const BL = mhLoft(bk, mhRange(bk[0][0], bk[3][0], 6), mhRing(12), {relief: (th, t) => .002 * Math.sin(th * 6 + t * 900)});
      mhSheet(H, BL.grid, {axis: BL.axis, color: hair});
      // the parting in the middle of the hair
      mhTubeAlong(H, mhRange(.05, 1.4, 8).map(a => [0, cy + hu * (2.78 - .1 * a * a), zh + hu * (1.0 - a)]), .0012, dim(skin, .9), 4);
    }
    if (beard === 'long' || beard === 'forked' || beard === 'full') {
      const lenB = beard === 'full' ? .35 : 1.0;
      for (const s of beard === 'forked' ? [-1, 1] : [0]) {
        const bk = [[cy - hu * lenB, s * hu * .22, zh + hu * .62, hu * (s ? .12 : .2), hu * .12, hu * .12], [cy - hu * lenB * .4, s * hu * .14, zh + hu * .78, hu * (s ? .22 : .4), hu * .2, hu * .2], [cy + hu * .25, 0, zh + hu * .72, hu * .55, hu * .28, hu * .28]];
        const BL = mhLoft(bk, mhRange(bk[0][0], bk[2][0], 6), mhRing(12), {relief: (th, t) => .0015 * Math.sin(th * 9 + t * 600)});
        mhSheet(H, BL.grid, {axis: BL.axis, color: beardC});
      }
    }
    // things worn on the head
    const hd = spec.head, hc = lin(spec.headCol || '#d8cfbe');
    const dome = (rise, k, col, o = {}) => {
      const ts = mhRange(o.from ?? 1.95, 2.84 + rise, 7).map(y => cy + hu * y);
      const dk = hk.filter(q => q[0] > cy + hu * 1.4).map(q => [q[0], q[1], q[2] - hu * (o.back || 0), q[3] * k, q[4] * k, q[5] * k, q[6]]);
      dk.push([cy + hu * (2.84 + rise), 0, zh - hu * (o.back || 0), hu * .12, hu * .12, hu * .12, .95]);
      const DL = mhLoft(dk, ts, mhRing(o.sides || 20), {relief: o.relief});
      mhSheet(H, DL.grid, {axis: DL.axis, color: col});
    };
    if (hd === 'veil') {
      // a veil or the palla drawn over the head: round the head, open at the face, falling onto the shoulders
      const vk = [[cy - hu * 1.6, 0, zh - hu * .3, hu * 1.75, hu * 1.1, hu * 1.6, .85], [cy - hu * .4, 0, zh - hu * .1, hu * 1.25, hu * 1.12, hu * 1.55, .9], [cy + hu * .9, 0, zh, hu * 1.06, hu * 1.06, hu * 1.52, .92],
        [cy + hu * 1.9, 0, zh, hu * 1.04, hu * 1.06, hu * 1.52, .92], [cy + hu * 2.5, 0, zh, hu * .9, hu * .92, hu * 1.3, .92], [cy + hu * 2.98, 0, zh, hu * .2, hu * .2, hu * .3, .95]];
      const ts = mhRange(vk[0][0], vk[5][0], 16), ang = mhRing(36);
      const VL = mhLoft(vk, ts, ang, {relief: (th, t) => .0025 * Math.sin(th * 11) * Math.max(0, (cy + hu - t) / (hu * 2))});
      mhSheet(H, VL.grid, {axis: () => [0, cy + hu * 1.2, zh], cell: (j, i) => {
        const th = ang[i] + Math.PI / 36, Y = ((ts[j] + ts[j + 1]) / 2 - cy) / hu, c = Math.cos(th);
        if (c > .55 && Y > -.25 && Y < 2.35) return null;    // the face stays open
        if (c > .72 && Y <= -.25) return null;
        return (j % 5 === 0 && c > .3) ? dim(hc, .9) : hc;
      }});
    } else if (hd === 'kolah') {
      // a felt cap, rounded and leaning back
      const kk = [[cy + hu * 1.9, 0, zh - hu * .1, hu * 1.1, hu * 1.08, hu * 1.55, .95], [cy + hu * 2.5, 0, zh - hu * .2, hu * 1.02, hu * .98, hu * 1.38, .95], [cy + hu * 3.3, 0, zh - hu * .5, hu * .7, hu * .62, hu * .8, .95], [cy + hu * 3.9, 0, zh - hu * .9, hu * .25, hu * .22, hu * .25, .95]];
      const KL = mhLoft(kk, mhRange(kk[0][0], kk[3][0], 8), mhRing(20));
      mhSheet(H, KL.grid, {axis: KL.axis, cell: (j) => j === 0 ? dim(hc, .85) : hc});
    } else if (hd === 'helmet') {
      dome(.18, 1.17, hc, {from: 1.6});
      const nk = [[cy + hu * .9, 0, zh - hu * .45, hu * 1.15, hu * .1, hu * 1.6, .9], [cy + hu * 1.4, 0, zh - hu * .2, hu * 1.08, hu * .2, hu * 1.5, .9]];
      const NL = mhLoft(nk, [nk[0][0], nk[1][0]], mhRing(22)); mhSheet(H, NL.grid, {axis: NL.axis, cell: (j, i) => Math.cos(mhRing(22)[i]) > -.1 ? null : dim(hc, .92)});
      for (const s of [-1, 1]) mhTubeAlong(H, [[s * hu * 1.0, cy + hu * 1.7, zh + hu * .1], [s * hu * .98, cy + hu * .6, zh + hu * .25]], .009, dim(hc, .95), 6);
      mhTubeAlong(H, mhRange(-1.3, 1.3, 10).map(a => [Math.sin(a) * hu * 1.06, cy + hu * 2.05, zh + Math.cos(a) * hu * 1.06]), .004, dim(hc, 1.1), 5);
    } else if (hd === 'headband' || hd === 'foldedBand') {
      const pts = mhRing(30).map(th => { const s = mhSec(mhCurve(hk), cy + hu * 2.15), [a, b] = mhSection(s, th); return [a * 1.08, cy + hu * 2.15, zh + b * 1.08]; }); pts.push(pts[0]);
      mhTubeAlong(H, pts, hd === 'foldedBand' ? .009 : .005, hc, 6);
    } else if (hd === 'turban') {
      for (let k = 0; k < 3; k++) { const y = cy + hu * (2.05 + k * .26), pts = mhRing(28).map(th => { const s = mhSec(mhCurve(hk), Math.min(y, cy + hu * 2.6)), [a, b] = mhSection(s, th), m = 1.12 - k * .08; return [a * m, y + .004 * Math.sin(th * 2 + k), zh + b * m]; }); pts.push(pts[0]); mhTubeAlong(H, pts, .011, dim(hc, 1 - k * .04), 7); }
      dome(.25, .9, hc, {from: 2.3});
    } else if (hd === 'cap') dome(.06, 1.13, hc, {from: f ? 1.7 : 2.0, back: f ? .15 : 0});
    else if (hd === 'modius') { const mk2 = [[cy + hu * 2.3, 0, zh - hu * .1, hu * .9, hu * .9, hu * 1.2, .95], [cy + hu * 3.9, 0, zh - hu * .1, hu * 1.0, hu * 1.0, hu * 1.2, .95]]; const ML = mhLoft(mk2, mhRange(mk2[0][0], mk2[1][0], 3), mhRing(20)); mhSheet(H, ML.grid, {axis: ML.axis, color: hc}); }
    if (spec.props?.includes('jarHead')) { const jk = [[cy + hu * 2.8, 0, zh, hu * .4, hu * .4, hu * .4], [cy + hu * 3.5, 0, zh, hu * 1.25, hu * 1.25, hu * 1.25], [cy + hu * 4.6, 0, zh, hu * 1.1, hu * 1.1, hu * 1.1], [cy + hu * 5.3, 0, zh, hu * .45, hu * .45, hu * .45], [cy + hu * 5.7, 0, zh, hu * .5, hu * .5, hu * .5]]; const JL = mhLoft(jk, mhRange(jk[0][0], jk[4][0], 10), mhRing(16)); mhSheet(H, JL.grid, {axis: JL.axis, color: lin('#a86a48')}); }
    if (spec.props?.includes('basketHead')) { const jk = [[cy + hu * 2.8, 0, zh, hu * 1.0, hu * 1.0, hu * 1.0], [cy + hu * 3.5, 0, zh, hu * 1.9, hu * 1.9, hu * 1.9], [cy + hu * 3.7, 0, zh, hu * 1.95, hu * 1.95, hu * 1.95]]; const JL = mhLoft(jk, mhRange(jk[0][0], jk[2][0], 4), mhRing(18)); mhSheet(H, JL.grid, {axis: JL.axis, cell: (j, i) => dim(lin('#b89a62'), (i + j) % 2 ? .9 : 1.05)}); }
    if (d.jewel && f && spec.head !== 'veil') mhTubeAlong(parts.neck, mhRange(-1.9, 1.9, 14).map(a => [Math.sin(a) * .034, .005 - .012 * Math.cos(a / 2), -.004 + Math.cos(a) * .03]), .0026, lin('#c9a040'), 5);
  }
  // ---------------- arms and hands ----------------
  const sleeve = d.sleeve || 'long', cuff = d.cuff ? lin(d.cuff) : null, armR = (f ? .024 : .028) * bw;
  const sleeveC = armor ? tunic : tunic;
  for (const [k, s] of [[0, -1], [1, 1]]) {
    const U = armU[k], Lw = armL[k];
    const coverU = sleeve !== 'none' && !bare, mantleArm = st === 'diag' && s === 1 && mantle;
    // upper arm: the limb, and the sleeve over it
    const uk = [[-.182, 0, 0, armR * .86, armR * .86, armR * .9], [-.1, 0, 0, armR * 1.02, armR * 1.0, armR * .98], [-.03, 0, -.002, armR * 1.12, armR * 1.08, armR * 1.06], [.004, 0, -.003, armR * 1.04, armR * 1.02, armR * 1.0],
      [.019, 0, -.004, armR * .8, armR * .78, armR * .78], [.028, 0, -.004, armR * .38, armR * .36, armR * .36], [.03, 0, -.004, armR * .05, armR * .05, armR * .05]];
    const UL = mhLoft(uk, [...mhRange(-.182, .004, 6), .012, .019, .024, .028, .03], mhRing(12));
    mhSheet(U, UL.grid, {axis: UL.axis, color: coverU && sleeve === 'long' ? sleeveC : skin});
    if (coverU && sleeve !== 'long') {
      const sy = sleeve === 'elbow' ? -.16 : -.08, sk = [[sy, 0, .002, armR * 1.7, armR * 1.75, armR * 1.6], [-.03, 0, 0, armR * 1.45, armR * 1.4, armR * 1.4], [.008, 0, -.003, armR * 1.32, armR * 1.3, armR * 1.3],
        [.026, 0, -.004, armR * 1.0, armR * .96, armR * .96], [.036, 0, -.004, armR * .45, armR * .42, armR * .42], [.0385, 0, -.004, armR * .06, armR * .06, armR * .06]];
      const SL = mhLoft(sk, [...mhRange(sy, .008, 4), .018, .026, .032, .036, .0385], mhRing(14), {relief: (th, t) => .002 * Math.sin(th * 5) * mhStep(.03, .0, t)});
      mhSheet(U, SL.grid, {axis: SL.axis, cell: j => j === 0 && cuff ? cuff : sleeveC});
    }
    if (mantleArm) {
      const mk3 = [[-.15, .004, .002, armR * 1.9, armR * 1.9, armR * 1.85], [-.05, 0, 0, armR * 1.7, armR * 1.6, armR * 1.6], [.01, 0, -.004, armR * 1.5, armR * 1.42, armR * 1.42],
        [.03, 0, -.005, armR * 1.12, armR * 1.06, armR * 1.06], [.041, 0, -.005, armR * .5, armR * .46, armR * .46], [.044, 0, -.005, armR * .07, armR * .07, armR * .07]];
      const ML = mhLoft(mk3, [...mhRange(-.15, .01, 5), .022, .03, .037, .041, .044], mhRing(14), {relief: (th, t) => .003 * Math.sin(th * 4 + 1) * mhStep(.035, .0, t)});
      mhSheet(U, ML.grid, {axis: ML.axis, color: mantle});
    }
    // forearm
    const fk = [[-.146, 0, .004, armR * .62, armR * .55, armR * .55], [-.1, 0, .003, armR * .82, armR * .78, armR * .76], [-.04, 0, .001, armR * .92, armR * .9, armR * .86], [.01, 0, 0, armR * .86, armR * .84, armR * .84]];
    const long = sleeve === 'long' && !bare;
    const FL = mhLoft(long ? fk.map(q => [q[0], q[1], q[2], q[3] * 1.18, q[4] * 1.18, q[5] * 1.18]) : fk, mhRange(-.146, .01, 7), mhRing(12));
    mhSheet(Lw, FL.grid, {axis: FL.axis, cell: j => long ? (cuff && j <= 1 ? cuff : sleeveC) : skin});
    // the hand: palm toward the thigh, fingers drawn together and slightly curled, the thumb in front
    const hk2 = [[-.252, -s * .004, .008, .004, .007, .007, .9], [-.238, -s * .004, .007, .0085, .017, .016, .9], [-.205, -s * .002, .004, .0105, .022, .021, .9], [-.18, 0, .001, .012, .024, .022, .9], [-.16, 0, 0, .0115, .021, .019, .9], [-.146, 0, .002, .011, .016, .015, .95]];
    const HL = mhLoft(hk2.map(q => [q[0], q[1], q[2], q[3] * bw * (f ? .9 : 1), q[4] * bw * (f ? .9 : 1), q[5] * bw * (f ? .9 : 1), q[6]]), mhRange(-.252, -.146, 9), mhRing(12));
    mhSheet(Lw, HL.grid, {axis: HL.axis, color: skin});
    const tk = [[-.21, -s * .006, .03, .005, .005, .005], [-.19, -s * .007, .026, .007, .007, .007], [-.165, -s * .004, .018, .009, .009, .009]];
    const TL = mhLoft(tk, mhRange(-.21, -.165, 4), mhRing(8)); mhSheet(Lw, TL.grid, {axis: TL.axis, color: dim(skin, .97)});
  }
  // ---------------- legs and feet ----------------
  const shoe = d.foot || 'sandal', footC = lin(d.footCol || '#6b4a2e'), bootC = lin(spec.boots || d.footCol || '#4a3624');
  for (const [k, s] of [[0, -1], [1, 1]]) {
    const U = legU[k], Lw = legL[k], tr = !!trousers;
    const R = (f ? .052 : .056) * bw;
    const tk2 = [[-.245, 0, .004, R * .64, R * .66, R * .62], [-.17, 0, .004, R * .8, R * .78, R * .8], [-.08, 0, 0, R * .94, R * .94, R * .98], [0, s * .004, -.006, R * 1.04, R, R * 1.12], [.05, s * .006, -.008, R * .96, R * .9, R * 1.05]];
    const TL = mhLoft(tr ? tk2.map(q => [q[0], q[1], q[2], q[3] * 1.18, q[4] * 1.18, q[5] * 1.18]) : tk2, mhRange(-.245, .05, 8), mhRing(12), {relief: tr ? (th, t) => .003 * Math.sin(th * 5 + t * 40) : null});
    mhSheet(U, TL.grid, {axis: TL.axis, color: tr ? trousers : skin});
    // shin (knee to ankle), with the calf behind
    const sk2 = [[-.25, 0, -.004, R * .38, R * .38, R * .42], [-.215, 0, -.004, R * .42, R * .4, R * .46], [-.15, 0, -.008, R * .56, R * .5, R * .7], [-.07, 0, -.01, R * .66, R * .55, R * .76], [-.02, 0, -.004, R * .62, R * .6, R * .62], [.02, 0, .0, R * .62, R * .64, R * .6]];
    const boots = shoe === 'boot';
    const trs = tr ? sk2.map(q => [q[0], q[1], q[2], q[3] * 1.45 + .004, q[4] * 1.45 + .004, q[5] * 1.3 + .004]) : sk2;
    const SL = mhLoft(trs, mhRange(-.25, .02, 9), d.trouserBand && tr ? [-.6, -.25, -.12, .12, .25, .6, 1.2, 1.9, 2.5, 3.14, 3.8, 4.4, 5.1] : mhRing(12), {relief: tr ? (th, t) => .004 * Math.sin(th * 4 + t * 70) * mhStep(-.05, -.2, t) : null});
    const bandAng = d.trouserBand && tr;
    mhSheet(Lw, SL.grid, {axis: SL.axis, cell: (j, i) => {
      const t = mhRange(-.25, .02, 9)[j];
      if (boots && t < -.13) return bootC;
      if (bandAng && (i === 2)) return lin(d.trouserBand);
      return tr ? trousers : skin;
    }});
    // the foot, in its sandal, shoe or boot
    const fy = -.279, fkz = [[-.034, 0, fy + .018, .019, .014, .016, .8], [-.022, 0, fy + .03, .024, .022, .028, .85], [.0, 0, fy + .034, .025, .026, .03, .85], [.035, s * .002, fy + .022, .028, .016, .02, .85], [.075, s * .004, fy + .014, .032, .01, .012, .8], [.1, s * .004, fy + .01, .028, .006, .008, .8], [.116, s * .003, fy + .008, .016, .004, .006, .8]];
    const closed = shoe === 'shoe' || shoe === 'boot';
    const footKeys = closed ? fkz.map(q => [q[0] + (q[0] > .1 ? .004 : 0), q[1], q[2], q[3] + .004, q[4] + .004, q[5] + .002, q[6]]) : fkz;
    const FL = mhLoft(footKeys, mhRange(-.034, .116, 12), mhRing(12), {axis: 'z', relief: closed ? null : (th, t) => t > .095 ? .0012 * Math.sin(Math.sin(th) * 14) : 0});
    mhSheet(Lw, FL.grid, {axis: FL.axis, cell: (j, i) => closed ? (Math.cos(mhRing(12)[i]) < -.6 ? dim(bootC, .7) : boots ? bootC : footC) : (Math.cos(mhRing(12)[i]) < -.7 ? dim(skin, .8) : skin)});
    if (shoe === 'sandal') {
      // the sole, a strap over the instep and round the heel, the strap between the toes
      const so = [[-.038, 0, fy + .003, .021, .003, .003, .6], [.0, 0, fy + .003, .028, .003, .003, .6], [.06, s * .003, fy + .003, .035, .003, .003, .6], [.104, s * .004, fy + .003, .031, .003, .003, .6], [.122, s * .003, fy + .003, .018, .003, .003, .6]];
      const OL = mhLoft(so, mhRange(-.038, .122, 10), mhRing(10), {axis: 'z'}); mhSheet(Lw, OL.grid, {axis: OL.axis, color: footC});
      const strap = (z, k) => { const sec = mhSec(mhCurve(fkz), z), pts = mhRange(-Math.PI * .5, Math.PI * .5, 8).map(a => { const [x, y] = mhSection(sec, a); return [sec.cx + x * k, sec.cz + y * k + .001, z]; }); mhTubeAlong(Lw, pts, .0022, footC, 5); };
      strap(.03, 1.12); strap(-.005, 1.1);
      mhTubeAlong(Lw, [[s * .006, fy + .004, .094], [s * .004, fy + .018, .082], [s * .002, fy + .027, .05]], .0018, footC, 4);
    }
  }
  // ---------------- assemble ----------------
  const G = () => new T.Group(), root = G(), scale = G(), body = G(), torso = G(), skirt = G(), neck = G(), head = G();
  root.name = 'figure'; root.add(scale); scale.scale.setScalar(spec.height || 1); scale.add(body); body.position.y = .52; body.add(torso); body.add(skirt);
  neck.position.set(0, .29, -.006); torso.add(neck); head.position.set(0, .071, .016); neck.add(head);
  const toMesh = (group, M) => {
    if (!M.p.length) return;
    const g = new T.Geometry(); g.setAttribute('position', new T.Attribute(M.p, 3)); g.setAttribute('normal', new T.Attribute(M.n, 3)); g.setAttribute('color', new T.Attribute(M.c, 3)); g.computeBoundingSphere();
    const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; group.add(m); meshes.push(m);
  };
  // head parts were built with the head pivot at the origin: the chin at -.028, so the pivot sits at the jaw joint
  toMesh(torso, parts.torso); toMesh(skirt, parts.skirt); toMesh(neck, parts.neck); toMesh(head, parts.head);
  // props carried in the hands and on the body, as before (built of simple shapes)
  const props = spec.props || [], bn = () => new T.Bn(), addBn = (group, b) => { const g = b.build(); if (!g) return; const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; group.add(m); meshes.push(m); };
  const {Ki, _i, En, nn, ms, Cs, qs, Wr, O} = T;
  if (props.includes('satchel')) { const b = bn(); b.add(new Wr(new qs([new O(-.1 * bw, .286, .0), new O(-.03, .2, .085), new O(.07 * bw, .09, .085), new O(.118 * bw, .02, .03)]), 10, .006, 4, false), '#4a3422'); addBn(torso, b); const c2 = bn(); c2.add(nn(.1, .085, .04), '#6a4a30', {p: [.132 * bw, -.04, .03], r: [0, -.5, 0]}); addBn(skirt, c2); }
  if (props.includes('sack')) { const b = bn(); b.add(_i(.075, 10, 8), '#a8946a', {p: [0, .22, -.13], s: [1.2, 1.1, .8]}); addBn(torso, b); }
  const arms = [], legs = [];
  for (const [k, s] of [[0, -1], [1, 1]]) {
    const sh = G(); sh.position.set(s * shX, .262, -.006); torso.add(sh);
    const el = G(); el.position.set(0, -.182, 0); sh.add(el);
    toMesh(sh, armU[k]); toMesh(el, armL[k]);
    const b = bn(), y = -.205, q = props;
    if (s === -1) {
      if (q.includes('scroll')) { b.add(Ki(.016, .016, .12, 10), '#e4d6b0', {p: [0, y, .022], r: [0, 0, Math.PI / 2]}); for (const e of [-1, 1]) b.add(Ki(.02, .02, .012, 10), '#6a4a2c', {p: [e * .062, y, .022], r: [0, 0, Math.PI / 2]}); }
      if (q.includes('staff')) b.add(Ki(.011, .013, 1.02, 7), '#6e5236', {p: [0, -.41, .03]});
      if (q.includes('pole')) b.add(Ki(.012, .014, 1.6, 7), '#7a5e3e', {p: [0, -.32, .09], r: [.42, 0, 0]});
      if (q.includes('vitis')) b.add(Ki(.01, .012, .34, 7), '#5a3e26', {p: [0, -.2, .08], r: [1.1, 0, 0]});
      if (q.includes('broom')) { b.add(Ki(.009, .009, .62, 6), '#8a6a44', {p: [0, -.34, .05]}); b.add(new Cs(.05, .14, 8), '#b8a068', {p: [0, -.66, .05]}); }
      if (q.includes('flask')) b.add(En([[0, -.03], [.03, -.02], [.032, .01], [.012, .03], [.012, .05]], 10), '#5a7a6a', {p: [0, -.225, .03]});
      if (q.includes('lamp')) b.add(En([[0, 0], [.04, .006], [.03, .025], [0, .028]], 10), '#b07a50', {p: [0, -.23, .03], s: [1.4, 1, 1]});
      if (q.includes('chisel')) b.add(Ki(.008, .008, .12, 6), '#7a7a72', {p: [0, -.22, .03], r: [1.2, 0, 0]});
    } else {
      if (q.includes('codex')) b.add(nn(.075, .095, .026), '#6a3f28', {p: [.012, -.19, .045], r: [.2, .3, 0]});
      if (q.includes('basket')) b.add(En([[0, 0], [.06, .004], [.085, .06], [.09, .072]], 12), '#b89a62', {p: [-.01, -.26, .02]});
      if (q.includes('jar')) b.add(En([[0, -.05], [.045, -.04], [.06, 0], [.045, .05], [.02, .07], [.024, .085]], 12), '#a86a48', {p: [0, -.26, .02]});
      if (q.includes('sprig')) b.add(new Cs(.03, .08, 6), '#5e7a3a', {p: [0, -.18, .05], r: [-.3, 0, 0]});
      if (q.includes('cloth')) b.add(nn(.1, .03, .13), '#c9b48a', {p: [.02, -.14, .05], r: [0, .2, .1]});
      if (q.includes('net')) b.add(_i(.06, 8, 6), '#9a8a62', {p: [0, -.22, .03], s: [1, .6, 1]});
      if (q.includes('rope')) b.add(ms(.045, .014, 5, 14), '#a8946a', {p: [0, -.21, .03], r: [Math.PI / 2, 0, 0]});
    }
    addBn(el, b);
    sh.rotation.z = s * .05; arms.push({shoulder: sh, elbow: el, side: s});
  }
  for (const [k, s] of [[0, -1], [1, 1]]) {
    const hp = G(); hp.position.set(s * hipX, 0, 0); body.add(hp);
    const kn = G(); kn.position.set(0, -.241, 0); hp.add(kn);
    toMesh(hp, legU[k]); toMesh(kn, legL[k]);
    legs.push({hip: hp, knee: kn, side: s});
  }
  return {root, body, torso, skirt, neck, head, arms, legs, meshes, height: .98, spec};
}
// end of the people
