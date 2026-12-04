// Reusable parts for the new Egyptian sites (engine side). Sizes are in metres (converted with l()),
// positions in world units (tiles). Each site's own builder composes these with its documented sizes.

// Obelisk: square shaft tapering to a pyramidion, on a base block. h = total height of the shaft.
function mhObelisk(i, x, t, z, h, w, col = '#b07d6a', cap = null) {
  const W = l(w), H = l(h), stone = Ee(col), base = Ee('#9b8b74');
  i.box(x, t, z, W * 1.7, W * 1.7, l(1.4), base, U.ashlar);
  i.frustum(x, t + l(1.4), z, W, W, W * .66, W * .66, H * .92, stone, U.granite);
  i.ring(x, t + l(1.4) + H * .92, z, qi(W * .66, W * .66), qi(.02, .02), H * .08, cap ? Ee(cap) : stone, {mat: cap ? U.bronze : U.granite});
  return t + l(1.4) + H;
}
// Seated baboon of Thoth (cynocephalus) on a plinth; front toward +z. h = height of the figure.
function mhBaboon(i, x, t, z, h, col = '#c8a46e') {
  const s = Ee(col), d = Ee(col, .86), H = l(h);
  i.box(x, t, z, H * .62, H * .78, H * .16, d, U.ashlar);                  // plinth
  const y = t + H * .16;
  i.frustum(x, y, z - H * .08, H * .5, H * .5, H * .42, H * .34, H * .22, s, U.ashlar); // haunches
  i.box(x, y, z + H * .2, H * .44, H * .16, H * .2, s, U.ashlar);           // knees/forepaws
  i.frustum(x, y + H * .22, z - H * .06, H * .4, H * .32, H * .34, H * .26, H * .34, s, U.ashlar); // body
  i.frustum(x, y + H * .44, z - H * .04, H * .5, H * .34, H * .3, H * .22, H * .14, s, U.ashlar);  // mantle of hair
  i.frustum(x, y + H * .56, z + H * .02, H * .22, H * .22, H * .19, H * .17, H * .16, s, U.ashlar); // head
  i.frustum(x, y + H * .58, z + H * .14, H * .12, H * .1, H * .08, H * .07, H * .08, d, U.ashlar);  // muzzle
  return y + H * .72;
}
// Recumbent sphinx (dir = +1 faces +x, -1 faces -x) or lion (lion=true), along a processional way.
function mhSphinx(i, x, t, z, len, dir = 1, lion = false, col = '#cdb184') {
  const s = Ee(col), d = Ee(col, .88), L = l(len), y = t + L * .14;
  i.box(x, t, z, L * 1.05, L * .42, L * .14, d, U.ashlar);
  i.box(x - dir * L * .08, y, z, L * .7, L * .34, L * .24, s, U.ashlar);       // body
  for (const sz of [-1, 1]) i.box(x + dir * L * .36, y, z + sz * L * .1, L * .3, L * .08, L * .06, s, U.ashlar); // forepaws
  i.box(x + dir * L * .25, y, z, L * .22, L * .3, L * .42, s, U.ashlar);       // chest
  if (lion) { i.box(x + dir * L * .31, y + L * .3, z, L * .22, L * .3, L * .26, d, U.ashlar); i.box(x + dir * L * .43, y + L * .34, z, L * .08, L * .16, L * .14, s, U.ashlar); }
  else { i.box(x + dir * L * .3, y + L * .34, z, L * .16, L * .3, L * .3, Ee('#b59a6a'), U.ashlar); i.box(x + dir * L * .38, y + L * .4, z, L * .06, L * .14, L * .16, s, U.ashlar); } // nemes and face
}
// Mud-brick enclosure: four walls (thickness th) with gates [{side:'s'|'n'|'e'|'w', at:0..1, w}], and the
// characteristic undulating courses shown as slightly offset bands. W along x, D along z.
function mhMudEnclosure(i, cx, t, cz, W, D, H, th, gates = [], col = '#9c8462') {
  const mud = Ee(col), mud2 = Ee(col, .9), w = l(W), d = l(D), h = l(H), T = l(th);
  const run = (side, a0, a1) => {
    const horiz = side === 'n' || side === 's', zz = side === 'n' ? cz - d / 2 : cz + d / 2, xx = side === 'w' ? cx - w / 2 : cx + w / 2;
    const len = (a1 - a0) * (horiz ? w : d), mid = (a0 + a1) / 2;
    if (len < .05) return;
    const segs = Math.max(1, Math.round(len / l(18)));
    for (let k = 0; k < segs; k++) {
      const s0 = a0 + (a1 - a0) * k / segs, s1 = a0 + (a1 - a0) * (k + 1) / segs, m = (s0 + s1) / 2, sl = (s1 - s0) * (horiz ? w : d);
      const hh = h * (k % 2 ? .985 : 1);
      if (horiz) i.box(cx - w / 2 + m * w, t, zz, sl + .02, T, hh, k % 2 ? mud : mud2, U.brick, mud);
      else i.box(xx, t, cz - d / 2 + m * d, T, sl + .02, hh, k % 2 ? mud : mud2, U.brick, mud);
    }
  };
  for (const side of ['n', 's', 'e', 'w']) {
    const gs = gates.filter(g => g.side === side).sort((a, b) => a.at - b.at), span = side === 'n' || side === 's' ? w : d;
    let a = 0;
    for (const g of gs) { const half = l(g.w) / 2 / span; run(side, a, g.at - half); a = g.at + half; }
    run(side, a, 1);
  }
}
// Roman bath building of fired brick: a row of vaulted halls with a domed hot room; front toward +z.
function mhRomanBath(i, cx, t, cz, W, D, H, col = '#a4664a') {
  const brick = Ee(col), brick2 = Ee(col, .88), plaster = Ee('#ddd2bd'), dark = Ee('#2a211b');
  const w = l(W), d = l(D), h = l(H);
  i.box(cx, t, cz, w, d, h * .62, brick, U.brick, brick2);
  const halls = 3;
  for (let k = 0; k < halls; k++) { // barrel vaults over the cold, warm and hot rooms
    const x = cx - w / 2 + (k + .5) * w / halls, rw = w / halls * .86;
    for (let a = 0; a < 10; a++) {
      const a0 = Math.PI * a / 10, a1 = Math.PI * (a + 1) / 10, y = t + h * .62;
      i.quad([x - Math.cos(a0) * rw / 2, y + Math.sin(a0) * h * .3, cz - d / 2], [x - Math.cos(a1) * rw / 2, y + Math.sin(a1) * h * .3, cz - d / 2],
        [x - Math.cos(a1) * rw / 2, y + Math.sin(a1) * h * .3, cz + d / 2], [x - Math.cos(a0) * rw / 2, y + Math.sin(a0) * h * .3, cz + d / 2], a % 2 ? brick : brick2, [x, y, cz], U.brick);
    }
    for (const s of [-1, 1]) for (let a = 0; a < 10; a++) { const a0 = Math.PI * a / 10, a1 = Math.PI * (a + 1) / 10, y = t + h * .62, zz = cz + s * d / 2;
      i.tri([x, y, zz], [x - Math.cos(a0) * rw / 2, y + Math.sin(a0) * h * .3, zz], [x - Math.cos(a1) * rw / 2, y + Math.sin(a1) * h * .3, zz], brick2, [x, y, zz - s], U.brick); }
    Fh(i, x, t + .01, cz + d / 2 + .02, l(2), l(3.2), dark);
    for (const dx of [-.3, .3]) Fh(i, x + dx * w / halls, t + h * .38, cz + d / 2 + .02, l(1), l(1.6), dark); // windows
  }
  i.box(cx, t, cz + d / 2 + l(6), w + l(4), l(12), l(.4), plaster, U.ashlar); // palaestra pavement
  for (let k = 0; k < 8; k++) i.cylinder(cx - w / 2 + k * w / 7, t + l(.4), cz + d / 2 + l(11), l(.3), l(.28), l(4), 10, plaster, 0, U.ashlar);
  return t + h * .92;
}
// Small Greek temple (prostyle, Ionic) on a crepidoma; front toward +z.
function mhGreekTemple(i, cx, t, cz, W, L, colH, cols = 4, col = '#e4dcc9') {
  const m = Ee(col), m2 = Ee(col, .9), roof = Ee('#a76a4c'), w = l(W), L2 = l(L), ch = l(colH), dark = Ee('#2a241f');
  for (let k = 0; k < 3; k++) i.box(cx, t + k * l(.35), cz, w + l(1.2) - k * l(.4), L2 + l(1.2) - k * l(.4), l(.35), k % 2 ? m : m2, U.ashlar);
  const y = t + l(1.05), cella = L2 * .7;
  i.box(cx, y, cz - L2 / 2 + cella / 2, w * .86, cella, ch + l(.8), m, U.ashlar);
  Fh(i, cx, y, cz - L2 / 2 + cella + .02, w * .26, ch * .7, dark);
  for (let k = 0; k < cols; k++) { const x = cx - w / 2 + l(.6) + k * (w - l(1.2)) / (cols - 1);
    i.cylinder(x, y, cz + L2 / 2 - l(.8), l(.36), l(.32), ch, 14, m, 0, U.ashlar); i.box(x, y + ch - l(.3), cz + L2 / 2 - l(.8), l(1.0), l(.7), l(.3), m, U.ashlar); }
  i.box(cx, y + ch, cz, w, L2, l(1.1), m, U.ashlar);
  for (const s of [-1, 1]) i.quad([cx + s * w / 2, y + ch + l(1.1), cz - L2 / 2], [cx + s * w / 2, y + ch + l(1.1), cz + L2 / 2], [cx, y + ch + l(1.1) + w * .22, cz + L2 / 2], [cx, y + ch + l(1.1) + w * .22, cz - L2 / 2], roof, [cx, y, cz], U.brick);
  for (const s of [-1, 1]) i.tri([cx - w / 2, y + ch + l(1.1), cz + s * L2 / 2], [cx + w / 2, y + ch + l(1.1), cz + s * L2 / 2], [cx, y + ch + l(1.1) + w * .22, cz + s * L2 / 2], m, [cx, y + ch, cz - s], U.ashlar);
  return y + ch + l(1.1) + w * .22;
}
// A cliff of bedrock with a rock-cut temple front (columns cut free, dark doorway); front toward +z.
function mhRockTemple(i, cx, t, cz, W, H, colH, cols = 4, rock = '#c9ad83') {
  const r = Ee(rock), r2 = Ee(rock, .86), dark = Ee('#2a221b'), w = l(W), ch = l(colH);
  sa(i, cx - w * 2.2, cx + w * 2.2, cz - l(40), cz - l(2), t, l(H), r2, 7);
  i.box(cx, t - .02, cz - l(4), w + l(4), l(8), l(H) + .02, r, U.bedrock, r2);       // cliff face around the temple
  i.quad([cx - w / 2, t, cz - l(4)], [cx + w / 2, t, cz - l(4)], [cx + w / 2, t + ch + l(2), cz - l(4)], [cx - w / 2, t + ch + l(2), cz - l(4)], r2, [cx, t, cz - l(6)], U.bedrock);
  i.box(cx, t, cz - l(7.5), w, l(1), ch, dark, U.dark);                               // the hall cut into the rock
  Fh(i, cx, t + .01, cz - l(6.9), w * .3, ch * .8, dark);
  for (let k = 0; k < cols; k++) { const x = cx - w / 2 + l(1) + k * (w - l(2)) / (cols - 1);
    i.box(x, t, cz - l(2.4), l(1.3), l(1.3), ch, r, U.bedrock); }                     // pillars left standing in the rock
  i.box(cx, t + ch, cz - l(2.4), w + l(1), l(1.6), l(1.6), r, U.bedrock);             // architrave of living rock
  return t + l(H);
}
