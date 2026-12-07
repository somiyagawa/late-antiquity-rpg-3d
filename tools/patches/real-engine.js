// Engine-side companions of real-props.js (2026-12-08): the palms and stones that the engine itself scatters over the
// country around a town are made in the same way as those inside it.
// A date palm of height 1 (the engine sets its size): a ringed trunk, a crown of pinnate fronds from upright young
// ones to hanging old ones, a few bunches of dates. D = {hs, Nt, Hc, Gr} of the engine.
function mhRealPalm(seed, D) {
  const e = D.hs(seed), P = [], C = [], S = [], I = [], TAU = Math.PI * 2, bark = D.Nt('#84705a');
  const lean = .08 + e() * .14, at = p => [lean * p * p, p, 0], R = 12, n = 7;
  for (let p = 0; p <= R; p++) { const x = p / R, c = at(x), r = (.05 - .013 * x + (p === 0 ? .014 : 0) + (x > .86 ? (x - .86) * .12 : 0)) * (1 + .1 * (p % 2)), k = p % 2 ? 1 : .76;
    for (let y = 0; y <= n; y++) { const w = y / n * TAU; P.push(c[0] + Math.cos(w) * r, c[1], c[2] + Math.sin(w) * r); C.push(bark[0] * k, bark[1] * k, bark[2] * k); S.push(x * x * .18); } }
  for (let p = 0; p < R; p++) for (let x = 0; x < n; x++) { const b = p * (n + 1) + x, c = b + n + 1; I.push(b, c, b + 1, c, c + 1, b + 1); }
  const top = at(1), greens = ['#63784a', '#6d8250', '#586e45', '#738856', '#7f9060'].map(D.Nt), dry = D.Nt('#a08f63');
  const tri = (a, b, c, col, s0, s1) => { const i0 = P.length / 3; P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); for (let k = 0; k < 3; k++) C.push(col[0], col[1], col[2]); S.push(s0, s0, s1); I.push(i0, i0 + 1, i0 + 2); };
  const nf = 18;
  for (let i = 0; i < nf + 3; i++) {
    const dead = i >= nf, tier = dead ? 1.15 : Math.pow(i / nf, .9), az = i * 2.39996 + e() * .4, el = 1.38 - 1.85 * tier + (e() - .5) * .16;
    const L = dead ? .4 : (.5 + .2 * e()) * (.7 + .3 * Math.sin(Math.min(1, tier) * Math.PI * .9 + .2)), g = dead ? dry : greens[i % greens.length];
    const ca = Math.cos(az), sa = Math.sin(az), ST = 7, bend = (dead ? .5 : .55 + 1.05 * tier) / ST, st = [];
    let px = top[0] + ca * .02, py = top[1] + .03, pz = top[2] + sa * .02, th = el;
    for (let s = 0; s <= ST; s++) { st.push([px, py, pz, th]); th -= bend * (.5 + 1.2 * s / ST); const step = L / ST; px += ca * Math.cos(th) * step; pz += sa * Math.cos(th) * step; py += Math.sin(th) * step; }
    for (let s = 1; s <= ST; s++) {
      const a = st[s - 1], b = st[s], s0 = .25 + (s - 1) / ST * 1.1, s1 = .25 + s / ST * 1.1, w = .007 * (1 - .7 * s / ST);
      tri([a[0] - sa * w, a[1], a[2] + ca * w], [a[0] + sa * w, a[1], a[2] - ca * w], b, g.map(v => v * .72), s0, s1);
      for (let h = 0; h < 2; h++) { const u = (h + .5) / 2, t = (s - 1 + u) / ST; if (t < .1) continue;
        const q = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], tq = a[3] + (b[3] - a[3]) * u, fw = [ca * Math.cos(tq), Math.sin(tq), sa * Math.cos(tq)];
        const ll = .1 * (.35 + .75 * Math.sin(Math.pow(t, .75) * Math.PI)) * (dead ? .8 : 1), hw = L / ST * .25, sw = .25 + t * 1.1;
        for (const sd of [-1, 1]) { const lift = dead ? -.55 : .42 - .5 * tier - .25 * t, ox = -sa * sd, oz = ca * sd, k = .84 + .3 * e();
          tri([q[0] - fw[0] * hw, q[1] - fw[1] * hw, q[2] - fw[2] * hw], [q[0] + fw[0] * hw, q[1] + fw[1] * hw, q[2] + fw[2] * hw], [q[0] + (ox * .86 + fw[0] * .5) * ll, q[1] + (lift + fw[1] * .5) * ll, q[2] + (oz * .86 + fw[2] * .5) * ll], g.map(v => v * k), sw, sw + .15); } }
    }
  }
  const date = D.Nt('#8a4a22');
  for (let p = 0; p < 3; p++) { const x = p * 2.1 + e(), b = P.length / 3, w = new D.Gr(.045, 0), q = w.attributes.position, A = top[0] + Math.cos(x) * .07, E = top[1] - .07, y = top[2] + Math.sin(x) * .07;
    for (let k = 0; k < q.count; k++) { P.push(A + q.getX(k), E + q.getY(k) * 1.5, y + q.getZ(k)); C.push(date[0], date[1], date[2]); S.push(.2); I.push(b + k); } w.dispose(); }
  return D.Hc(P, C, S, I);
}
// A stone or a bush: a ball pushed out of shape, smooth to the light instead of faceted.
// D = {Gr, Nt, hs, or, vi, yt, Vt, pt} of the engine; the other arguments are those of the engine's own maker.
function mhRealRock(detail, seed, c0, c1, squash, sway, rough, D) {
  const g0 = new D.Gr(1, detail + 1), g = g0.index ? g0.toNonIndexed() : g0, pos = g.attributes.position, P = [], C = [], S = [], N = [];
  const a = D.Nt(c0), b = D.Nt(c1), rnd = D.hs(seed), v = [rnd() * 10, rnd() * 10, rnd() * 10];
  const f = (x, y, z) => { const L = Math.hypot(x, y, z) || 1; x /= L; y /= L; z /= L;
    const n1 = D.or(x * 2.1 + v[0], z * 2.1 + y * 1.7 + v[1]), n2 = D.or(x * 5.3 + v[2], z * 5.3 - y * 4.1 + v[0]), k = 1 + (n1 - .5) * rough * 2 + (n2 - .5) * rough * .6;
    let Y = y * k * squash; const raw = Y; if (Y < -.15) Y = -.15 + (Y + .15) * .2; return [x * k, Y + .15, z * k, n1, raw]; };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), p = f(x, y, z);
    let t1 = Math.abs(y) < .9 ? [-z, 0, x] : [1, 0, 0]; const l1 = Math.hypot(t1[0], t1[1], t1[2]) || 1; t1 = [t1[0] / l1, t1[1] / l1, t1[2] / l1];
    const t2 = [y * t1[2] - z * t1[1], z * t1[0] - x * t1[2], x * t1[1] - y * t1[0]], e = .07;
    const q1 = f(x + t1[0] * e, y + t1[1] * e, z + t1[2] * e), q2 = f(x + t2[0] * e, y + t2[1] * e, z + t2[2] * e);
    const ux = q1[0] - p[0], uy = q1[1] - p[1], uz = q1[2] - p[2], wx = q2[0] - p[0], wy = q2[1] - p[1], wz = q2[2] - p[2];
    let n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx]; const ln = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / ln, n[1] / ln, n[2] / ln];
    if (n[0] * x + n[1] * y + n[2] * z < 0) n = [-n[0], -n[1], -n[2]];
    P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]);
    const c = D.vi(a, b, D.yt(.5 + p[4] * .6 + (p[3] - .5) * .6, 0, 1)); C.push(c[0], c[1], c[2]); S.push(Math.max(0, p[1]) * sway);
  }
  g.dispose();
  const geo = new D.Vt(); geo.setAttribute('position', new D.pt(P, 3)); geo.setAttribute('normal', new D.pt(N, 3)); geo.setAttribute('color', new D.pt(C, 3)); geo.setAttribute('sway', new D.pt(S, 1));
  geo.computeBoundingSphere(); return geo;
}
// end of the engine-side companions
