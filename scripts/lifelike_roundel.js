// A roundel or square in concentric rings, so that its edges are drawn clean.
function mhRoundel(M, loft, th0, t0, dth, dt, colour, o) {
  const rs = [0, .2, .37, .545, .67, .84, 1], n = o.square ? 16 : 20, f = mhCurve(loft.keys), lo = loft.keys[0][0], hi = loft.keys[loft.keys.length - 1][0];
  const G = rs.map(r => mhRing(n).map(q => {
    let u = Math.cos(q), v = Math.sin(q); if (o.square) { const k = Math.max(Math.abs(u), Math.abs(v)); u /= k; v /= k; }
    const th = th0 + u * r * dth, t = Math.max(lo, Math.min(hi, t0 + v * r * dt)), s = mhSec(f, t);
    let [a, b] = mhSection(s, th); const L = Math.hypot(a, b) || 1, extra = (loft.relief ? loft.relief(th, t, a, b, s) || 0 : 0) + (o.eps || .0062);
    a += extra * a / L; b += extra * b / L;
    return [s.cx + a, t, s.cz + b];
  }));
  mhSheet(M, G, {axis: (j, i) => { const t = G[j][i][1], s = mhSec(f, Math.max(lo, Math.min(hi, t))); return [s.cx, t, s.cz]; }, cell: j => colour((rs[j] + rs[j + 1]) / 2, 0)});
}
