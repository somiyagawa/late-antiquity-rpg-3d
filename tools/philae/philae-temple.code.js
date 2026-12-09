// The temple of Isis at Philae, built from its survey instead of the generic temple model.
// Plan: Description de l'Egypte, Antiquites I, pl. 3 (all walls, columns and pylons, traced and scaled by the second
// pylon). Heights: pl. 6, fig. 6 and 7 (first pylon, east gallery, second pylon), pl. 20 (birth house), pl. 3, section
// (hall and inner rooms). Walls carry plates only where a published drawing records them, placed where the drawing
// puts them (MH_PHILAE.plates; a list of what each panel shows is in MH_PHILAE.sources). Walls without a published
// drawing stay plain. Model metres: x east of the middle of the gate of the first pylon, z toward the viewer from its
// outer face, y up; the builder's e, t, n are that gate, the ground and that face.
function mhPhilaeTemple(i, e, t, n, s) {
  const D = MH_PHILAE, stone = Ee(s.stone || '#dccaa4'), stone2 = Ee(s.stone2 || '#c6b089'), cap = Ee(s.capital || '#e2d2ad'), dark = Ee('#2a221b');
  const X = x => e + l(x), Y = y => t + l(y), Z = z => n + l(z), P = (x, y, z) => [X(x), Y(y), Z(z)];
  const centroid = poly => [poly.reduce((a, p) => a + p[0], 0) / poly.length, poly.reduce((a, p) => a + p[1], 0) / poly.length];
  // a convex prism from model polygons [[x, z], ...]; top defaults to the bottom outline
  const prism = (bottom, y0, h, col, o = {}) => {
    const [cx, cz] = centroid(bottom), top = o.top || bottom, rel = q => q.map(([x, z]) => [l(x - cx), l(z - cz)]);
    i.ring(X(cx), Y(y0), Z(cz), rel(bottom), rel(top), l(h), col, {mat: o.mat ?? U.ashlar, capCol: o.capCol, center: [X(cx), Y(y0 + h / 2), Z(cz)]});
  };
  const grow = (poly, d) => { // every edge moved outward by d
    const k = poly.length, area = poly.reduce((a, p, j) => a + p[0] * poly[(j + 1) % k][1] - poly[(j + 1) % k][0] * p[1], 0), sg = area > 0 ? 1 : -1;
    const nrm = (p, q) => { const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz) || 1; return [sg * dz / L, -sg * dx / L]; };
    return poly.map((p, j) => { const a = nrm(poly[(j + k - 1) % k], p), b = nrm(p, poly[(j + 1) % k]), f = d / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[0] + b[0]) * f, p[1] + (a[1] + b[1]) * f]; });
  };
  const plate = (key, bl, br, tr, tl) => mhRelief(i, 'plate', [bl, br, tr, tl], {key});
  const beam = (a, b, w, y0, h, col) => { // a box along the segment a-b (model x, z)
    const dx = b[0] - a[0], dz = b[1] - a[1], k = Math.hypot(dx, dz) || 1, nx = -dz / k * w / 2, nz = dx / k * w / 2;
    prism([[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]], y0, h, col, {capCol: cap});
  };
  const column = (x, z, d, h, kind) => ra(i, X(x), Y(0), Z(z), l(d / 2), l(h), stone, cap, kind);

  // ---- first pylon (pl. 6, fig. 7; wings after Lepsius, Denkmaeler IV, Bl. 52 a, 51 b) ----
  const p1 = D.pylon1, H1 = p1.H, HC = p1.HC, B = p1.batter, T = p1.depth;
  for (const w of [p1.west, p1.east]) {
    const [x0, x1] = w.bottom, [u0, u1] = w.top;
    const bottom = [[x0, 0], [x1, 0], [x1, -T], [x0, -T]], top = [[u0, -B], [u1, -B], [u1, -T + B], [u0, -T + B]];
    prism(bottom, 0, H1, stone, {top, capCol: stone2});
    prism(top, H1, HC, stone2, {top: grow(top, .2), capCol: cap});            // cavetto cornice with its fillet
    const y0 = w.plateY0 || 0, f = y0 / H1;                                 // the plate may start above a band left plain
    if (w.plate) plate(w.plate, P(x0 + (u0 - x0) * f, y0, -B * f), P(x1 + (u1 - x1) * f, y0, -B * f), P(u1, H1, -B), P(u0, H1, -B));
    if (w.cornice) plate(w.cornice, P(u0, H1, -B), P(u1, H1, -B), P(u1 + .2, H1 + HC, -B + .2), P(u0 - .2, H1 + HC, -B + .2));
  }
  // the gate of Nectanebo I between the wings, open from front to back
  const g = p1.gate, gz0 = g.front, gz1 = -T - g.back, gd = gz0 - gz1;
  prism([[-g.w / 2, gz0], [g.w / 2, gz0], [g.w / 2, gz1], [-g.w / 2, gz1]], 0, g.h, stone2, {capCol: stone2});
  prism([[-g.w / 2, gz0], [g.w / 2, gz0], [g.w / 2, gz1], [-g.w / 2, gz1]], g.h, g.ch, stone2,
    {top: [[-g.w / 2 - g.cf, gz0 + g.cf], [g.w / 2 + g.cf, gz0 + g.cf], [g.w / 2 + g.cf, gz1 - g.cf], [-g.w / 2 - g.cf, gz1 - g.cf]], capCol: cap});
  plate('p1gate', P(-g.w / 2, 0, gz0), P(g.w / 2, 0, gz0), P(g.w / 2, g.h, gz0), P(-g.w / 2, g.h, gz0));
  plate('p1gatecor', P(-g.w / 2, g.h, gz0), P(g.w / 2, g.h, gz0), P(g.w / 2 + g.cf, g.h + g.ch, gz0 + g.cf), P(-g.w / 2 - g.cf, g.h + g.ch, gz0 + g.cf));
  for (const [z, f] of [[gz0 + .02, 1], [gz1 - .02, -1]]) i.quad(P(g.door[0], 0, z), P(g.door[1], 0, z), P(g.door[1], g.door[2], z), P(g.door[0], g.door[2], z), dark, P((g.door[0] + g.door[1]) / 2, g.door[2] / 2, z - f), U.dark);
  // the doorway of Ptolemy VI in the west wing (placed where Lepsius draws it)
  const sd = p1.sideDoor, sx = (sd.body[0] + sd.body[1]) / 2, sw = sd.body[1] - sd.body[0];
  prism([[sd.body[0], sd.front], [sd.body[1], sd.front], [sd.body[1], -1.4], [sd.body[0], -1.4]], 0, sd.h, stone2, {capCol: stone2});
  prism([[sd.body[0], sd.front], [sd.body[1], sd.front], [sd.body[1], -1.4], [sd.body[0], -1.4]], sd.h, sd.ch, stone2,
    {top: [[sd.cor[0], sd.front + sd.cf], [sd.cor[1], sd.front + sd.cf], [sd.cor[1], -1.4], [sd.cor[0], -1.4]], capCol: cap});
  plate('p1door', P(sd.body[0], 0, sd.front), P(sd.body[1], 0, sd.front), P(sd.body[1], sd.h, sd.front), P(sd.body[0], sd.h, sd.front));
  plate('p1doorcor', P(sd.body[0], sd.h, sd.front), P(sd.body[1], sd.h, sd.front), P(sd.cor[1], sd.h + sd.ch, sd.front + sd.cf), P(sd.cor[0], sd.h + sd.ch, sd.front + sd.cf));
  i.quad(P(sd.door[0], 0, sd.front + .02), P(sd.door[1], 0, sd.front + .02), P(sd.door[1], sd.door[2], sd.front + .02), P(sd.door[0], sd.door[2], sd.front + .02), dark, P(sx, 1, sd.front - 1), U.dark);

  // ---- the court: birth house (west) and east gallery ----
  const m = D.mammisi;
  for (const r of m.walls) prism(r, 0, m.wallH, stone, {capCol: stone2});
  for (const c of m.columns) column(c[0], c[1], c[2], m.colH, 'hathor');
  prism(m.roof, m.colH, m.h - m.colH - .4, stone2, {capCol: stone2});                // architrave and roof
  prism(m.roof, m.h - .4, .4, stone2, {top: grow(m.roof, .25), capCol: cap});       // cornice
  const eg = D.gallery;
  for (const r of eg.walls) prism(r, 0, eg.h - .5, stone, {capCol: stone2});
  for (const r of eg.roofs) prism(r, eg.h - .9, .45, stone2, {capCol: stone2});              // the rooms' roofs
  for (const c of eg.columns) column(c[0], c[1], c[2], eg.colH, 'open');
  prism(eg.roof, eg.colH, eg.h - eg.colH - .4, stone2, {capCol: stone2});                    // portico: architrave and roof
  prism(eg.roof, eg.h - .4, .4, stone2, {top: grow(eg.roof, .25), capCol: cap});

  // ---- second pylon ----
  const p2 = D.pylon2;
  for (const w of [p2.west, p2.east]) prism(w.bottom, 0, p2.H, stone, {top: w.top, capCol: stone2}), prism(w.top, p2.H, p2.HC, stone2, {top: grow(w.top, .2), capCol: cap});
  prism(p2.gate, 0, p2.gateH, stone2, {capCol: stone2});
  prism(p2.gate, p2.gateH, 1.2, stone2, {top: grow(p2.gate, .4), capCol: cap});
  for (const q of p2.doors) i.quad(P(...q[0]), P(...q[1]), P(...q[2]), P(...q[3]), dark, P(...q[4]), U.dark);
  prism(p2.annex, 0, eg.h, stone, {capCol: stone2});

  // ---- hall and inner rooms ----
  const h = D.temple;
  for (const r of h.hallWalls) prism(r, 0, h.hallH, stone, {capCol: stone2});
  for (const r of h.innerWalls) prism(r, 0, h.innerH, stone, {capCol: stone2});
  for (const c of h.columns) column(c[0], c[1], c[2], h.colH, 'open');
  for (const [a, b] of h.architraves) beam(a, b, 1.3, h.colH, h.hallH - h.colH - .9, stone2);
  prism(h.hallRoof, h.hallH - .95, .9, stone2, {capCol: stone2});
  prism(h.innerRoof, h.innerH - .85, .8, stone2, {capCol: stone2});

  const H = H1 + HC;
  return {height: l(H), prim: {cx: X(.3), cz: Z(-T / 2), ax: l(19.7), az: l(T / 2), y0: t, h: l(H), tx: l(18.2), tz: l(T / 2 - B)}};
}
const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple};

// Plate panels: an engraving prepared as a transparent texture (dark lines on clear ground), laid on the stone.
const mhPlateTextures = new Map();
function mhMountPlate(r, ground, made) {
  const src = (typeof MH_PLATES !== 'undefined' && MH_PLATES[r.opt.key]) || null;
  if (!src || typeof Image === 'undefined') return;
  const [a, b, c, d] = r.corners, g = new Vt();
  g.setAttribute('position', new pt([...a, ...b, ...c, ...a, ...c, ...d], 3));
  g.setAttribute('uv', new pt([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.computeVertexNormals();
  const mat = new on({transparent: true, depthWrite: false, roughness: .95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4});
  const mesh = new Gt(g, mat); mesh.name = 'plate-' + r.opt.key; mesh.receiveShadow = true; mesh.renderOrder = 1; mesh.visible = false;
  ground.group.add(mesh); made.push(mesh);
  const show = tex => { mat.map = tex; mat.needsUpdate = true; mesh.visible = true; };
  let entry = mhPlateTextures.get(r.opt.key);
  if (entry && entry.tex) { show(entry.tex); return; }
  if (!entry) {
    entry = {tex: null, wait: []}; mhPlateTextures.set(r.opt.key, entry);
    const img = new Image(); img.decoding = 'async';
    img.onload = () => { const tex = new fi(img); tex.colorSpace = Et; tex.anisotropy = 4; tex.needsUpdate = true; entry.tex = tex; for (const f of entry.wait.splice(0)) f(tex); };
    img.onerror = () => mhPlateTextures.delete(r.opt.key);
    img.src = src;
  }
  entry.wait.push(show);
}
