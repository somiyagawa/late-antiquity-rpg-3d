// True-scale landmarks of the world cities, placed beyond the edge of the compressed town maps so that
// the landmark view (望む) frames them. Dimensions: see MH_LANDMARK_DIMS and the records in the game.
const MH_LANDMARK_DIMS = {
  // Strocka (Freiburg): facade 21 x 17 m on 9 steps, hall 16.72 x 10.92 m, 16 columns
  celsus: {W: 21, H: 17, podium: 1.3, steps: 9, hallD: 10.92},
  // Pliny NH 36.30–31: 140 ft (~41.4 m), pteron 25 cubits with 36 columns, 24 steps, quadriga; SDU: cutting 38.5 x 32.5 m
  mausoleum: {podW: 38.5, podD: 32.5, podH: 16.5, colH: 11.1, cols: [11, 9], pyrSteps: 24, pyrH: 7.6, quadriga: 5},
  // 72 degrees, flat tops; bases ~18 m before c. AD 50, ~6.6–9 m after (Teqorideamani, reigning 253: 7.10 m)
  meroe: {slope: 72},
  // the large storeyed stelae are late 3rd–4th century: the mid-3rd-century field is shown with plain stelae (estimated)
  aksum: {plain: true}
};

// Library of Celsus, Ephesus: a two-storey aedicular facade on a stepped podium, facing +z.
function mhCelsusLibrary(i, cx, t, z0, s = MH_LANDMARK_DIMS.celsus) {
  const marble = Ee('#e9e2d2'), marble2 = Ee('#d9cfbb'), cippolino = Ee('#d8c29a'), dark = Ee('#2b2520'), wall = Ee('#d6cbb4');
  const W = l(s.W), H = l(s.H), pod = l(s.podium), D = l(s.hallD);
  // the hall behind the facade
  i.box(cx, t, z0 - D / 2 - l(1), W, D, H - l(1.5), wall, U.ashlar, marble2);
  // steps across the front
  for (let k = 0; k < s.steps; k++) i.box(cx, t + k * pod / s.steps, z0 + l(3.4) - k * l(3) / s.steps, W - l(4) + k * l(.2), l(.4), pod / s.steps + .01, marble2, U.ashlar);
  i.box(cx, t, z0 + l(.4), W, l(1.8), pod, marble2, U.ashlar, marble);
  const y1 = t + pod, h1 = l(8.2), h2 = l(6.0), lowX = [-8.1, -4.6, -1.5, 1.5, 4.6, 8.1].map(v => cx + l(v));
  const zf = z0 + l(.2);
  // lower storey: three doorways with pairs of columns projecting on pedestals
  for (const [x, w, h] of [[cx, 2.6, 5.6], [cx - l(6.3), 2.0, 4.4], [cx + l(6.3), 2.0, 4.4]]) {
    i.box(x, y1, zf + .01, l(w + .7), l(.2), l(h + .5), marble, U.ashlar);
    Fh(i, x, y1 + .01, zf + l(.12), l(w), l(h), dark);
  }
  for (const [k, x] of [cx - l(9.2), cx - l(3.4), cx + l(3.4), cx + l(9.2)].entries()) { // the four statue niches
    const nx = x + (k < 2 ? -1 : 1) * 0, ny = y1 + l(1.4);
    i.box(nx, ny - l(.2), zf + l(.05), l(1.6), l(.3), l(.25), marble, U.ashlar);
    Fh(i, nx, ny, zf + l(.1), l(1.2), l(3.2), Ee('#7b6f5e'));
    i.cylinder(nx, ny, zf + l(.35), l(.32), l(.26), l(2.7), 10, Ee('#8a6a3c'), 0, U.bronze); // life-size bronze virtue (replaced in marble in the 6th century)
    i.cylinder(nx, ny + l(2.7), zf + l(.35), l(.18), l(.16), l(.4), 8, Ee('#8a6a3c'), 0, U.bronze);
  }
  const pairs1 = [[-8.9, -7.3], [-3.0, -1.4], [1.4, 3.0], [7.3, 8.9]];
  for (const pr of pairs1) {
    const pc = cx + l((pr[0] + pr[1]) / 2), pw = l(pr[1] - pr[0] + 1.2);
    i.box(pc, y1, zf + l(1.3), pw, l(1.4), l(1.5), marble2, U.ashlar, marble); // pedestal
    for (const v of pr) {
      const x = cx + l(v);
      i.cylinder(x, y1 + l(1.5), zf + l(1.3), l(.42), l(.38), h1 - l(2.6), 14, cippolino, 0, U.ashlar);
      i.cylinder(x, y1 + h1 - l(1.1), zf + l(1.3), l(.4), l(.6), l(.9), 12, marble, 0, U.ashlar);
    }
    i.box(pc, y1 + h1 - l(.2), zf + l(1.0), pw + l(.4), l(2.0), l(1.0), marble, U.ashlar, marble2); // projecting entablature
  }
  i.box(cx, y1 + h1, zf + l(.3), W, l(.8), l(.6), marble2, U.ashlar);
  // upper storey: aediculae over the doors, set between the lower pairs; alternating pediments
  const y2 = y1 + h1 + l(.8);
  i.box(cx, y2 - l(.2), zf, W, l(.3), h2 + l(.2), wall, U.ashlar);
  for (const [k, v] of [-6.15, 0, 6.15].entries()) {
    const pc = cx + l(v);
    i.box(pc, y2, zf + l(1.0), l(5.0), l(1.0), l(.7), marble2, U.ashlar);
    for (const dx of [-1.9, 1.9]) {
      i.cylinder(pc + l(dx), y2 + l(.7), zf + l(1.0), l(.34), l(.3), h2 - l(2.4), 12, cippolino, 0, U.ashlar);
      i.cylinder(pc + l(dx), y2 + h2 - l(1.7), zf + l(1.0), l(.32), l(.48), l(.7), 10, marble, 0, U.ashlar);
    }
    i.box(pc, y2 + h2 - l(1.0), zf + l(.8), l(5.4), l(1.6), l(.8), marble, U.ashlar);
    const py = y2 + h2 - l(.2), pz = zf + l(1.62);
    if (k !== 1) for (let a = 0; a < 8; a++) { // segmental pediments at the sides, triangular in the centre
      const a0 = Math.PI * a / 8, a1 = Math.PI * (a + 1) / 8, r = l(2.7);
      i.tri([pc, py, pz], [pc - Math.cos(a0) * r, py + Math.sin(a0) * r * .45, pz], [pc - Math.cos(a1) * r, py + Math.sin(a1) * r * .45, pz], marble, [pc, py, pz - 1], U.ashlar);
    } else i.tri([pc - l(2.7), py, pz], [pc + l(2.7), py, pz], [pc, py + l(1.2), pz], marble, [pc, py, pz - 1], U.ashlar);
    Fh(i, pc, y2 + l(1.0), zf + .02, l(1.6), l(2.6), Ee('#5a4f44'));
  }
  for (const v of [-9.9, 9.9]) { // end columns of the upper storey
    i.cylinder(cx + l(v), y2 + l(.7), zf + l(.6), l(.34), l(.3), h2 - l(2.4), 12, cippolino, 0, U.ashlar);
    i.box(cx + l(v), y2 + h2 - l(1.7), zf + l(.6), l(1.0), l(1.0), l(.7), marble, U.ashlar);
  }
  return {height: H, prim: {cx, cz: z0 - D / 2, ax: W / 2, az: D / 2 + l(2), y0: t, h: H * .8, tx: 0, tz: 0}};
}

// Mausoleum of Halicarnassus (reconstruction): podium, Ionic peristyle, stepped pyramid, quadriga; front +z.
function mhMausoleum(i, cx, t, cz, s = MH_LANDMARK_DIMS.mausoleum) {
  const stone = Ee('#e2d8c4'), stone2 = Ee('#cfc3aa'), blue = Ee('#6f8fa8'), bronze = Ee('#8a6a3c');
  const PW = l(s.podW), PD = l(s.podD), PH = l(s.podH);
  i.box(cx, t, cz, PW + l(2), PD + l(2), l(1.2), stone2, U.ashlar, stone);
  i.frustum(cx, t + l(1.2), cz, PW, PD, PW - l(1), PD - l(1), PH - l(1.2), stone, U.ashlar, stone2);
  for (const y of [PH * .35, PH * .7]) i.box(cx, t + y, cz, PW - l(.6), PD - l(.6), l(.8), stone2, U.ashlar); // sculpture friezes
  mhReliefFace(i, 'battle', cx, t + PH * .7 + l(.1), cz + (PD - l(.6)) / 2 + .01, cz + (PD - l(.6)) / 2 + .01, PW - l(.8), PW - l(.8), l(.7), {paint: .45, raised: true, wear: .5, seed: 41}, 1, 'z', [0, 0, 1, 1]);
  const y0 = t + PH, cw = PW - l(4), cd = PD - l(4), [nx, nz] = s.cols, ch = l(s.colH);
  i.box(cx, y0, cz, cw - l(3), cd - l(3), ch, stone2, U.ashlar); // cella
  const col = (x, z) => { i.cylinder(x, y0, z, l(.75), l(.65), ch - l(1), 16, stone, 0, U.ashlar); i.box(x, y0 + ch - l(1), z, l(1.9), l(1.1), l(1), stone, U.ashlar); };
  for (let a = 0; a < nx; a++) for (const z of [cz - cd / 2, cz + cd / 2]) col(cx - cw / 2 + a * cw / (nx - 1), z);
  for (let b = 1; b < nz - 1; b++) for (const x of [cx - cw / 2, cx + cw / 2]) col(x, cz - cd / 2 + b * cd / (nz - 1));
  i.box(cx, y0 + ch, cz, cw + l(2), cd + l(2), l(2.2), stone, U.ashlar, stone2); // entablature
  const yp = y0 + ch + l(2.2), steps = s.pyrSteps, ph = l(s.pyrH);
  for (let k = 0; k < steps; k++) { const f = k / steps, w = (cw + l(1.6)) * (1 - f * .62), d = (cd + l(1.6)) * (1 - f * .6); i.box(cx, yp + k * ph / steps, cz, w, d, ph / steps + .01, k % 2 ? stone : stone2, U.ashlar); }
  for (let k = 0; k < 10; k++) for (const sz of [-1, 1]) { const lx = cx - cw / 2 + k * cw / 9; i.box(lx, yp, cz + sz * (cd / 2 + l(.4)), l(.7), l(1.6), l(1.1), stone, U.ashlar); i.box(lx, yp + l(1.1), cz + sz * (cd / 2 + l(.9)), l(.6), l(.6), l(.6), stone, U.ashlar); } // lions
  const yq = yp + ph, q = l(s.quadriga);
  i.box(cx, yq, cz, l(6), l(5), l(.8), stone2, U.ashlar);
  for (const dx of [-1.6, -.55, .55, 1.6]) { i.box(cx + l(dx), yq + l(.8) + l(1.5), cz + l(.6), l(.7), l(3.2), l(1.4), bronze, U.bronze); i.box(cx + l(dx), yq + l(.8) + l(2.6), cz + l(2.1), l(.5), l(.9), l(1.6), bronze, U.bronze);
    for (const dz of [-1, 1]) i.box(cx + l(dx), yq + l(.8), cz + l(.6) + l(dz * 1.2), l(.25), l(.25), l(1.5), bronze, U.bronze); }
  i.cylinder(cx, yq + l(.8), cz - l(1.6), l(.6), l(.5), q * .7, 10, bronze, 0, U.bronze); // the figures in the chariot
  return {height: yq - t + q, prim: {cx, cz, ax: PW / 2, az: PD / 2, y0: t, h: (yq - t) * .8, tx: 0, tz: 0}};
}

// Royal pyramids of Meroe (North Cemetery): steep sandstone pyramids with offering chapels on the east.
function mhMeroePyramids(i, t, list) {
  const sand = Ee('#b9875e'), sand2 = Ee('#a77651'), edge = Ee('#c79a70'), dark = Ee('#2c211a');
  const k = Math.tan(MH_LANDMARK_DIMS.meroe.slope * Math.PI / 180);
  for (const [x, z, b] of list) {
    const B = l(b), H = B / 2 * k;
    i.box(x, t - .05, z, B + l(.6), B + l(.6), l(.6), sand2, U.ashlar);
    i.frustum(x, t + l(.6), z, B, B, B * .1, B * .1, H * .95, sand, U.ashlar, edge);
    for (const s of [-1, 1]) i.quad([x + s * B / 2 + s * .01, t + l(.6), z - B / 2], [x + s * B / 2 + s * .01, t + l(.6), z + B / 2], [x + s * B * .05, t + l(.6) + H * .95, z + B * .05], [x + s * B * .05, t + l(.6) + H * .95, z - B * .05], edge, [x, t + H / 3, z], U.ashlar); // dressed corner margins read as lighter edges
    // offering chapel against the east face (+x), with a pylon-shaped entrance
    const cw = B * .42, cd = B * .45, ch = l(4.2), ex = x + B / 2 + cd / 2;
    i.box(ex, t, z, cd, cw, ch, sand2, U.ashlar, sand);
    for (const s of [-1, 1]) i.frustum(ex + cd / 2 + l(.4), t, z + s * (cw / 4 + l(.3)), l(.8), cw / 2 - l(.3), l(.6), cw / 2 - l(.9), ch + l(1.2), sand, U.ashlar, edge);
    for (const s of [-1, 1]) mhReliefFace(i, 'smite', z + s * (cw / 4 + l(.3)), t, ex + cd / 2 + l(.8), ex + cd / 2 + l(.7), cw / 2 - l(.3), cw / 2 - l(.9), ch + l(1.2), {side: -s, seed: 70 + s, wear: .6}, 1, 'x', [.05, .03, .95, .92]);
    i.quad([ex + cd / 2 + l(.81), t, z - l(.7)], [ex + cd / 2 + l(.81), t, z + l(.7)], [ex + cd / 2 + l(.81), t + l(2.8), z + l(.7)], [ex + cd / 2 + l(.81), t + l(2.8), z - l(.7)], dark, [ex, t, z], U.dark);
  }
  const top = Math.max(...list.map(([, , b]) => l(b) / 2 * k));
  return {height: top, prim: null};
}

// Aksum: the stelae field in the mid-3rd century, shown with plain, rough-dressed stelae of nepheline syenite
// (estimated). The great storeyed stelae with false doors and windows date from the late 3rd–4th century.
function mhAksumStelae(i, t, list) {
  const gran = Ee('#8c8577'), gran2 = Ee('#7a7366'), base = Ee('#a39a88');
  for (const [x, z, h, w, lean] of list) {
    const H = l(h), W = l(w), D = W * .42;
    i.box(x, t - .05, z, W + l(1.6), D + l(1.6), l(.45), base, U.ashlar);
    i.frustum(x, t + l(.4), z, W, D, W * .72, D * .8, H - W * .5, gran, U.granite, gran2);
    const yb = t + l(.4) + H - W * .5;
    for (let a = 0; a < 6; a++) { const a0 = Math.PI * a / 6, a1 = Math.PI * (a + 1) / 6, r = W * .36;
      i.quad([x - Math.cos(a0) * r, yb + Math.sin(a0) * W * .5, z - D * .4], [x - Math.cos(a1) * r, yb + Math.sin(a1) * W * .5, z - D * .4], [x - Math.cos(a1) * r, yb + Math.sin(a1) * W * .5, z + D * .4], [x - Math.cos(a0) * r, yb + Math.sin(a0) * W * .5, z + D * .4], gran, [x, yb, z], U.granite);
      for (const s2 of [-1, 1]) i.tri([x, yb, z + s2 * D * .4], [x - Math.cos(a0) * r, yb + Math.sin(a0) * W * .5, z + s2 * D * .4], [x - Math.cos(a1) * r, yb + Math.sin(a1) * W * .5, z + s2 * D * .4], gran, [x, yb, z - s2], U.granite); }
  }
  return {height: Math.max(...list.map(([, , h]) => l(h))), prim: null};
}
