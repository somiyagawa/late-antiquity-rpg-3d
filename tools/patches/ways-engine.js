// Ships of the far views after the record (2026-12-08): a planked round hull on curved lines, a mast, and a square sail
// furled to its yard. The lines are estimated (see the notes at the head of the game's ships, MW in game.js); the rig is
// the brailed square sail of the finds from Myos Hormos and Berenike. x, z = the middle of the ship, t = the level of
// the quay (the water lies 1.2 m below), len in metres, dir = which way the bow points along x.
function mhWayShip(i, x, t, z, len = 16, dir = 1) {
  const L = l(len), B = L * .3, D = l(1.3), T = l(.9), w0 = t - l(1.2), deck = w0 + D, n = 2.5;
  const wood = Ee('#5b4230'), wale = Ee('#3a2a1f'), pitch = Ee('#2a2420'), plank = Ee('#9a7b55'), sail = Ee('#ddd0b0'), spar = Ee('#6f5338');
  const hb = u => B / 2 * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(u)), n)), 1 / n);
  const sheer = u => { const a = Math.abs(u); return a < .5 ? 0 : (a - .5) * (a - .5) * 4 * l(u * dir > 0 ? 1.0 : 1.7); };
  const keel = u => -(D + T) + (sheer(u) + D + T) * Math.pow(Math.abs(u), 4);
  const sec = (u, s) => [hb(u) * (1 - Math.pow(1 - s, 2.4 - u * u)), keel(u) + (sheer(u) - keel(u)) * Math.pow(s, 1.7)];
  const NS = 18, S = 6, us = []; for (let j = 0; j <= NS; j++) us.push(-Math.cos(Math.PI * j / NS));
  const mid = [x, deck - l(.6), z];
  for (let j = 0; j < NS; j++) for (const side of [-1, 1]) {
    for (let k = 0; k < S; k++) {
      const P = (u, s) => { const [zz, yy] = sec(u, s); return [x + u * L / 2, deck + yy, z + side * zz]; };
      const a = P(us[j], k / S), b = P(us[j + 1], k / S), c = P(us[j + 1], (k + 1) / S), d = P(us[j], (k + 1) / S);
      const col = (a[1] + d[1]) / 2 < w0 + l(.1) ? pitch : k >= S - 1 ? wale : wood.map(v => v * (k % 2 ? 1 : .9));
      i.quad(a, b, c, d, col, mid, U.casing);
    }
    // bulwark
    const e = u => [x + u * L / 2, deck + sheer(u), z + side * hb(u)], f = u => [x + u * L / 2, deck + sheer(u) + l(.7), z + side * hb(u)];
    i.quad(e(us[j]), e(us[j + 1]), f(us[j + 1]), f(us[j]), wood, mid, U.casing);
    i.quad(e(us[j]), e(us[j + 1]), f(us[j + 1]), f(us[j]), plank.map(v => v * .8), [x, deck + 30, z + side * 30], U.casing);
  }
  for (let j = 0; j < NS; j++) { const q = (u, s) => [x + u * L / 2, deck + sheer(u), z + s * hb(u)]; i.quad(q(us[j], -1), q(us[j + 1], -1), q(us[j + 1], 1), q(us[j], 1), plank, [x, deck - 5, z], U.casing); }
  // posts: the sternpost rises high and curls inboard
  const bx = x + dir * L / 2, sx = x - dir * L / 2;
  i.box(bx - dir * l(.1), deck + l(.6), z, l(.3), l(.3), l(1.6), wale, U.casing);
  i.box(sx + dir * l(.05), deck + l(1.2), z, l(.3), l(.3), l(2.2), wale, U.casing); i.box(sx + dir * l(.5), deck + l(3.3), z, l(1.0), l(.28), l(.3), wale, U.casing);
  // mast, yard and the sail furled to it; two side rudders
  const mx = x + dir * l(len * .04), H = l(len * .62);
  i.cylinder(mx, deck, z, l(.2), l(.13), H, 8, spar, 0, U.casing);
  i.box(mx + dir * l(.25), deck + H * .84, z, l(.22), l(len * .6), l(.22), spar, U.casing);
  i.box(mx + dir * l(.3), deck + H * .84 - l(.42), z, l(.36), l(len * .55), l(.44), sail, U.casing);
  for (const side of [-1, 1]) {
    const rx = sx + dir * L * .14, rz = z + side * (hb(-dir * .72) + l(.25));
    i.quad([rx + dir * l(.5), deck + l(1.6), rz], [rx + dir * l(.75), deck + l(1.6), rz], [rx - dir * l(.55), deck - D - T * .9, rz], [rx - dir * l(1.25), deck - D - T * .9, rz], wale, [rx, deck, z], U.casing);
    i.quad([rx + dir * l(.5), deck + l(1.6), rz], [rx + dir * l(.75), deck + l(1.6), rz], [rx - dir * l(.55), deck - D - T * .9, rz], [rx - dir * l(1.25), deck - D - T * .9, rz], wale, [rx, deck, z + side * 60], U.casing);
  }
}
// end of the ships of the far views
