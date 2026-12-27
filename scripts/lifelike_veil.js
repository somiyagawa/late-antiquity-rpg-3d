      // One continuous cloth. Its edge arches over the brow and falls in
      // two folds onto the chest, instead of a stepped opening.
      const vk = [[cy - hu * 1.75, 0, zh - hu * .3, hu * 1.95, hu * 1.25, hu * 1.6, .85], [cy - hu * .5, 0, zh - hu * .12, hu * 1.27, hu * 1.16, hu * 1.55, .9], [cy + hu * .9, 0, zh, hu * 1.09, hu * 1.06, hu * 1.56, .93],
        [cy + hu * 1.9, 0, zh, hu * 1.08, hu * 1.08, hu * 1.58, .95], [cy + hu * 2.45, 0, zh, hu * .93, hu * .95, hu * 1.36, .97], [cy + hu * 2.78, 0, zh, hu * .60, hu * .62, hu * .90, 1], [cy + hu * 2.94, 0, zh, hu * .10, hu * .10, hu * .14, 1]];
      const vf = mhCurve(vk), NI = 40;
      const Ys = [-1.75,-1.6,-1.2,-.8,-.4,0,.4,.8,1.2,1.5,1.75,1.95,2.1,2.22,2.3,2.36,2.42,2.55,2.7,2.82,2.9,2.94];
      const open = Y => Y > 1.45 ? 1.02 * Math.sqrt(Math.max(0, 1 - ((Y - 1.45) / .93) ** 2)) : 1.02 - .52 * mhStep(.75, -1.5, Y);
      const VG = Ys.map(Y => {
        const e = Math.max(.0001, open(Y)), v = mhSec(vf, cy + hu * Y), row = [];
        for (let i = 0; i <= NI; i++) {
          const u = i / NI, th = e + (2 * Math.PI - 2 * e) * u, fall = mhStep(1.5, -.9, Y), shut = mhStep(.05, .45, e), rim = shut * mhBell(Math.min(u, 1 - u), 0, .022);
          let [a, b] = mhSection(v, th); const R = Math.hypot(a, b) || 1;
          const out = fall * (.0036 * Math.sin(th * 11 + slipV) + .0026 * Math.sin(th * 5 + Y * 1.3)) + .0014 * Math.sin(Y * 5 + th * 3) * mhStep(2.8, 2.2, Y) + .0026 * rim;
          a += out * a / R; b += out * b / R;
          row.push([v.cx + a, cy + hu * (Y + (Y < -1.7 ? .22 * Math.cos(th) + .06 * Math.sin(th * 7) : 0)), v.cz + b]);
        }
        return row;
      });
      mhSheet(H, VG, {wrap: false, axis: () => [0, cy + hu * 1.1, zh], color: hc, tone: (j, i) => {
        const th = i / NI * 2 * Math.PI, fall = mhStep(1.5, -.9, Ys[j]);
        return 1 + .15 * fall * Math.sin(th * 11 + slipV) - .22 * mhStep(.05, .45, open(Ys[j])) * mhBell(Math.min(i, NI - i), 1.6, .8);
      }});
