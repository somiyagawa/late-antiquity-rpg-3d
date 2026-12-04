// Parts for the twin capital on the Tigris (engine side). Sizes in metres via l(); positions in tiles.

// An arc of a round city's mud-brick wall with semicircular towers, centred on (cx, cz), radius R (m),
// from angle a0 to a1 (radians; 0 = +x, increasing toward +z), with gate gaps [{at: angle, w: m}] and a moat.
function mhRoundWall(i, cx, t, cz, R, a0, a1, H, thick, spacing, towerR, gates = [], moat = 0, col = '#9c8462') {
  const mud = Ee(col), mud2 = Ee(col, .9), water = Ee('#4e7a78'), r = l(R), th = l(thick), h = l(H);
  const n = Math.max(2, Math.round(r * (a1 - a0) / l(spacing)));
  const gateAt = a => gates.some(g => Math.abs(a - g.at) * r < l(g.w) / 2 + l(spacing) * .2);
  for (let k = 0; k < n; k++) {
    const a = a0 + (k + .5) * (a1 - a0) / n, da = (a1 - a0) / n;
    if (gateAt(a)) continue;
    const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, seg = r * da + .04;
    const ca = Math.cos(a), sa2 = Math.sin(a), hw = seg / 2, ht = th / 2;
    const P = (u, v, y) => [x - sa2 * u + ca * v, y, z + ca * u + sa2 * v];
    const corners = [P(-hw, -ht, 0), P(hw, -ht, 0), P(hw, ht, 0), P(-hw, ht, 0)];
    const top = corners.map(([px, , pz]) => [px, t + h, pz]);
    for (let s = 0; s < 4; s++) i.quad([corners[s][0], t, corners[s][2]], [corners[(s + 1) % 4][0], t, corners[(s + 1) % 4][2]], top[(s + 1) % 4], top[s], s % 2 ? mud : mud2, [x, t + h / 2, z], U.brick);
    i.quad(top[0], top[1], top[2], top[3], mud, [x, t, z], U.brick);
    const tx = x + ca * (th / 2 + l(towerR) * .5), tz = z + sa2 * (th / 2 + l(towerR) * .5); // semicircular tower on the outer face
    i.cylinder(tx, t, tz, l(towerR), l(towerR) * .94, h * 1.12, 10, k % 2 ? mud : mud2, a, U.brick);
  }
  for (const g of gates) { // gate towers
    for (const s of [-1, 1]) { const a = g.at + s * (l(g.w) / 2 + l(towerR)) / r;
      i.cylinder(cx + Math.cos(a) * r, t, cz + Math.sin(a) * r, l(towerR) * 1.25, l(towerR) * 1.2, h * 1.3, 12, mud, a, U.brick); }
  }
  if (moat) { const rm = r + l(moat), steps = Math.max(8, n);
    for (let k = 0; k < steps; k++) { const b0 = a0 + k * (a1 - a0) / steps, b1 = a0 + (k + 1) * (a1 - a0) / steps, w = l(moat) * .7;
      i.quad([cx + Math.cos(b0) * (rm - w / 2), t - l(.8), cz + Math.sin(b0) * (rm - w / 2)], [cx + Math.cos(b1) * (rm - w / 2), t - l(.8), cz + Math.sin(b1) * (rm - w / 2)],
        [cx + Math.cos(b1) * (rm + w / 2), t - l(.8), cz + Math.sin(b1) * (rm + w / 2)], [cx + Math.cos(b0) * (rm + w / 2), t - l(.8), cz + Math.sin(b0) * (rm + w / 2)], water, [cx, t - 5, cz], U.sea); }
  }
}
// A broad river surface between x0..x1 and z0..z1 (tiles), with low banks.
function mhRiver(i, t, x0, x1, z0, z1) {
  const water = Ee('#4a6f6a'), bank = Ee('#9e8c6c');
  i.quad([x0, t - l(1.2), z0], [x1, t - l(1.2), z0], [x1, t - l(1.2), z1], [x0, t - l(1.2), z1], water, [(x0 + x1) / 2, t - 6, (z0 + z1) / 2], U.sea);
  for (const x of [x0, x1]) i.box(x, t - l(1.6), (z0 + z1) / 2, l(3), z1 - z0, l(1.6), bank, U.rubble);
}
// A round coracle (quffa) of basketwork coated with bitumen, with a boatman.
function mhQuffa(i, x, t, z, d = 3) {
  const pitch = Ee('#2f2a24'), rim = Ee('#5a4a36'), r = l(d) / 2;
  i.cylinder(x, t - l(.95), z, r * .8, r, l(.85), 14, pitch, 0, U.dark); i.cylinder(x, t - l(.12), z, r * 1.02, r * 1.02, l(.12), 14, rim, 0, U.ashlar);
  i.cylinder(x + r * .3, t - l(.1), z, l(.22), l(.18), l(1.3), 8, Ee('#d8cbb0'), 0, U.casing);
  for (let k = 0; k < 3; k++) i.box(x - r * .4 + k * r * .3, t - l(.1), z - r * .2, l(.7), l(.6), l(.5), Ee('#a07c52'), U.ashlar); // cargo
}
// A raft of timber on inflated skins (kelek).
function mhKelek(i, x, t, z, len = 8, w = 5) {
  const wood = Ee('#7a5a3a'), skin = Ee('#8b6a4a');
  for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) i.cylinder(x - l(len) / 2 + (a + .5) * l(len) / 4, t - l(1), z - l(w) / 2 + (b + .5) * l(w) / 3, l(.55), l(.55), l(.6), 8, skin, 0, U.ashlar);
  for (let k = 0; k < 7; k++) i.box(x, t - l(.45), z - l(w) / 2 + (k + .5) * l(w) / 7, l(len), l(w) / 7 - .01, l(.18), wood, U.ashlar);
  for (let k = 0; k < 4; k++) i.box(x - l(len) / 3 + k * l(1.4), t - l(.27), z, l(1.1), l(1.1), l(.9), Ee('#c9b48a'), U.ashlar);
}
// A river ship with a mast and a square sail (an estimated form for the Sasanian period).
function mhRiverShip(i, x, t, z, len = 16, dir = 1) {
  const wood = Ee('#6b4a2c'), sail = Ee('#e2d6bb'), L = l(len);
  i.frustum(x, t - l(1.2), z, L * .8, l(3.2), L, l(4), l(1.4), wood, U.ashlar);
  i.box(x + dir * L * .46, t - l(.4), z, l(1.2), l(1.6), l(1.4), wood, U.ashlar);
  i.cylinder(x, t + l(.2), z, l(.18), l(.14), l(9), 6, wood, 0, U.ashlar);
  i.box(x, t + l(3.5), z, l(.1), l(5.5), l(5), sail, U.casing);
}
