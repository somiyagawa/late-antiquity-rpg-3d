    if (!closed && !(spec.alexWalk && !spec.nearPortrait)) {
      // Five toes, the great toe on the inner side, with their nails.
      for (let k = 0; k < 5; k++) {
        const x = -s * [.0165, .0035, -.0068, -.0160, -.0240][k] + s * .003, z0 = [.090, .092, .090, .085, .078][k], len = [.031, .028, .025, .022, .019][k], r = [.0092, .0060, .0056, .0053, .0052][k];
        const G = [[0, .85, .0095], [.35, 1, .0095], [.72, 1, .0085], [.92, .74, .0078], [1, .12, .0070]].map(([q, m, y]) => mhRing(8).map(a => [x + r * m * Math.sin(a) - s * .003 * q * (k - 1.2) * .4, fy + y + r * m * (k ? .92 : .86) * Math.cos(a), z0 + len * q]));
        mhSheet(Lw, G, {axis: j => [x, fy + .0085, z0 + len * [0, .35, .72, .92, 1][j]], cell: (j, i) => (j === 2 && (i === 7 || i === 0)) ? mix(skin, lin('#d9b9a4'), .4) : skin, tone: j => j === 0 ? .82 : j === 1 ? .94 : 1});
      }
    }
