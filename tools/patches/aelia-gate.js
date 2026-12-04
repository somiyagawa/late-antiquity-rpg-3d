// Facade detail of the Hadrianic north gate (Yy): moulded archivolts with voussoir joints and keystones,
// impost mouldings, engaged columns on high bases carrying an entablature,
// string courses, slit windows and a cornice on the towers. z0 is the face plane, sd = -1 faces north.
function mhAeliaFace(i, e, t, z0, sd, s) {
  const stone = Ee('#d9cba9'), trim = Ee('#cdbd98'), shade = Ee('#3a3129'), joint = Ee('#a8977a');
  const out = (d) => z0 + sd * d, back = [e, t + 3, z0 - sd * 2];
  const ring = (cx, spring, R, w, d, col) => { // archivolt: front band and outer rim, 12 voussoirs
    const N = 12;
    for (let k = 0; k < N; k++) {
      const a0 = Math.PI * k / N, a1 = Math.PI * (k + 1) / N;
      const p = (r, a, dz) => [cx - Math.cos(a) * r, spring + Math.sin(a) * r, out(dz)];
      i.quad(p(R, a0, d), p(R + w, a0, d), p(R + w, a1, d), p(R, a1, d), k % 2 ? col : col.map(v => v * .97), back, U.ashlar);
      i.quad(p(R + w, a0, 0), p(R + w, a1, 0), p(R + w, a1, d), p(R + w, a0, d), col, [cx, spring, out(d / 2)], U.ashlar);
      i.quad(p(R, a0, 0), p(R, a1, 0), p(R, a1, d), p(R, a0, d), col.map(v => v * .85), [cx - Math.cos((a0 + a1) / 2) * (R + w), spring + Math.sin((a0 + a1) / 2) * (R + w), out(d / 2)], U.ashlar);
      if (k) { const a = a0, q = (r) => [cx - Math.cos(a) * r, spring + Math.sin(a) * r, out(d + .006)];
        i.quad(q(R), q(R + w), [cx - Math.cos(a + .012) * (R + w), spring + Math.sin(a + .012) * (R + w), out(d + .006)], [cx - Math.cos(a + .012) * R, spring + Math.sin(a + .012) * R, out(d + .006)], joint, back, U.dark); }
    }
    i.box(cx, spring + R - .02, out(d / 2 + .04), w * .9, d + .08, w + .12, trim, U.ashlar); // keystone
  };
  const impost = (x0, x1, y) => i.box((x0 + x1) / 2, y - .2, out(.09), x1 - x0 + .16, .18, .2, trim, U.ashlar);
  // passages: [x0, x1, spring height]
  const side = l(s.side) - .75, mid = l(9.6) - 2;
  const arches = [[3, 4.5, side], [5.5, 9.5, mid], [10.5, 12, side]];
  for (const [x0, x1, sp] of arches) {
    const R = (x1 - x0) / 2, w = x1 - x0 > 2 ? .42 : .24;
    ring((x0 + x1) / 2, t + sp, R, w, .14, stone);
    impost(x0 - .12, x0 + .12, t + sp); impost(x1 - .12, x1 + .12, t + sp);
  }
  // engaged columns on high bases flank each passage and carry an entablature (its profile is estimated)
  const top = t + l(9.6) + .55;
  for (const x of [2.78, 5.0, 10.0, 12.22]) {
    i.box(x, t, out(.14), .5, .34, .78, trim, U.ashlar); // pedestal
    i.box(x, t + .78, out(.16), .56, .38, .1, stone, U.ashlar);
    i.cylinder(x, t + .88, out(.15), .19, .17, top - t - 1.2, 12, stone, 0, U.ashlar);
    i.box(x, top - .32, out(.15), .48, .36, .32, trim, U.ashlar); // capital
  }
  i.box(e, top, out(.12), 10.1, .26, .34, stone, U.ashlar); // architrave
  i.box(e, top + .34, out(.08), 10.1, .18, .42, stone.map(v => v * .98), U.ashlar); // frieze
  i.box(e, top + .76, out(.2), 10.4, .4, .16, trim, U.ashlar); // cornice
  // towers: string courses, a cornice under the parapet, slit windows
  for (const g of [-1, 1]) {
    const m = e + g * (5 + l(4.6)), M = l(9.2), zf = sd < 0 ? z0 - l(3) : z0, o2 = d => zf + sd * d, H = l(s.tower);
    for (const y of [l(s.side) + .25, H * .66]) i.box(m, t + y, o2(.07), M + .14, .14, .16, trim, U.ashlar);
    i.box(m, t + H - .3, o2(.11), M + .24, .22, .3, trim, U.ashlar);
    for (const fy of [H * .5, H * .8]) for (const fx of [-1, 1]) {
      const x = m + fx * M * .2, y = t + fy;
      i.quad([x - .09, y, o2(.012)], [x + .09, y, o2(.012)], [x + .09, y + .55, o2(.012)], [x - .09, y + .55, o2(.012)], shade, [m, y, zf - sd], U.dark);
    }
  }
}
