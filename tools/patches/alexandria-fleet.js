// Ships of a large map (zone.fleet), 2026-12-11 (6), in the tiles of the drawn plan (renderGrid):
// [{id, x, z, h, len, kind, sail, col, top, isis, path, loop, v, ph}]. kind: merchant, grain, boat, river; sail: set, furled, none.
// A ship without a path lies still (all of them are made into one mesh); a ship with a path goes along it at v tiles a
// second (round a loop, or to and fro), rocking a little. One tile is 40 m; len is the length of the hull in tiles.
// The forms (a round stern rising to a curved post, a steering oar on each side, a cabin at the stern, a square sail on
// one mast, a small foresail on a slanting foremast, a triangular topsail on either side of the mast) follow what is known
// of the merchant ships of the Roman empire in general; the sizes, colours and the paintings are estimates.
function mhShipMesh(o) {
  const P = [], N = [], C = [], L = o.len || .6, kind = o.kind || 'merchant', big = kind === 'merchant' || kind === 'grain';
  const col = h => Ee(h);
  const tri = (a, b, c, k, ref) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (!(l > 1e-12)) return;
    nx /= l; ny /= l; nz /= l;
    if (ref) { const mx = (a[0] + b[0] + c[0]) / 3 - ref[0], my = (a[1] + b[1] + c[1]) / 3 - ref[1], mz = (a[2] + b[2] + c[2]) / 3 - ref[2];
      if (nx * mx + ny * my + nz * mz < 0) { const t = b; b = c; c = t; nx = -nx; ny = -ny; nz = -nz; } }
    for (const p of [a, b, c]) { P.push(p[0], p[1], p[2]); N.push(nx, ny, nz); C.push(k[0], k[1], k[2]); }
  };
  const quad = (a, b, c, d, k, ref) => { tri(a, b, c, k, ref); tri(a, c, d, k, ref); };
  const both = (a, b, c, d, k) => { quad(a, b, c, d, k, null); quad(a, d, c, b, k, null); };   // seen from both sides
  const box = (x, y, z, w, h, d, k) => { const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y + h, r = [x, y + h / 2, z];
    quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], k, r); quad([x0, y, z0], [x1, y, z0], [x1, y1, z0], [x0, y1, z0], k, r);
    quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1], k, r); quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0], k, r);
    quad([x1, y, z0], [x1, y, z1], [x1, y1, z1], [x1, y1, z0], k, r); };
  const rod = (a, b, t, k) => {   // a square rod from a to b, t its half thickness
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz); if (!(l > 1e-9)) return;
    let ux, uy = 0, uz; if (Math.abs(dy / l) > .9) { ux = 1; uz = 0; } else { ux = -dz; uz = dx; }
    const ul = Math.hypot(ux, uy, uz); ux *= t / ul; uz *= t / ul;
    const vx = (dy * uz - dz * uy) / l, vy = (dz * ux - dx * uz) / l, vz = (dx * uy - dy * ux) / l;
    const cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([p, q]) => [p * ux + q * vx, p * uy + q * vy, p * uz + q * vz]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    for (let i = 0; i < 4; i++) { const c0 = cs[i], c1 = cs[(i + 1) % 4];
      quad([a[0] + c0[0], a[1] + c0[1], a[2] + c0[2]], [b[0] + c0[0], b[1] + c0[1], b[2] + c0[2]], [b[0] + c1[0], b[1] + c1[1], b[2] + c1[2]], [a[0] + c1[0], a[1] + c1[1], a[2] + c1[2]], k, m); }
  };
  // ---- the hull: stations from the stern (u = 0) to the bow (u = 1)
  const B = L * (big ? .135 : kind === 'river' ? .12 : .15), F = L * (big ? .05 : .035), D = L * (big ? .06 : .035);
  const xs = u => -L / 2 + u * L, wid = u => B * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(.999, .08 + .92 * u))), .55);
  const top = u => F + L * (big ? .07 : .04) * Math.pow(1 - u, 3) + L * (big ? .045 : .05) * Math.pow(u, 3);
  const keel = u => -D * Math.pow(Math.max(.05, Math.sin(Math.PI * (.04 + .92 * u))), .5);
  const U = [0, .05, .12, .22, .35, .5, .65, .78, .88, .95, 1];
  const paint = col(o.col || '#3f5f7a'), rail = col('#4a3424'), pitch = col('#2a221c'), bottom = col('#1d1916'), deckC = col('#a8875a'), wood = col('#6a4a2e');
  const lines = U.map(u => { const w = wid(u), t = top(u), k = keel(u), x = xs(u);
    return {x, w, t, k, ring: [[x, t, w], [x, t - L * .008, w * .995], [x, t * .45, w * .97], [x, 0, w * .93], [x, k * .55, w * .62], [x, k, 0]]}; });
  const bands = [rail, paint, pitch, pitch, bottom];
  for (let i = 0; i < U.length - 1; i++) { const A = lines[i], Bq = lines[i + 1], ref = [(A.x + Bq.x) / 2, (A.t + A.k) / 2, 0];
    for (const s of [-1, 1]) for (let j = 0; j < 5; j++) {
      const a0 = A.ring[j], a1 = A.ring[j + 1], b0 = Bq.ring[j], b1 = Bq.ring[j + 1];
      quad([a0[0], a0[1], s * a0[2]], [b0[0], b0[1], s * b0[2]], [b1[0], b1[1], s * b1[2]], [a1[0], a1[1], s * a1[2]], bands[j], ref);
    }
    quad([A.x, A.t - .002, -A.w], [A.x, A.t - .002, A.w], [Bq.x, Bq.t - .002, Bq.w], [Bq.x, Bq.t - .002, -Bq.w], deckC, [ref[0], A.k, 0]);   // the deck
  }
  { const S0 = lines[0], ref = [S0.x + L * .05, (S0.t + S0.k) / 2, 0];   // the stern closed
    for (let j = 0; j < 5; j++) { const a = S0.ring[j], b = S0.ring[j + 1]; quad([a[0], a[1], -a[2]], [a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0], b[1], -b[2]], bands[j], ref); } }
  if (o.isis) {   // paintings along the side and the figures of Isis on either side of the prow (their look is an estimate)
    const gold = col('#d4ae4a'), blue = col('#1f3a64'), red = col('#9a2a1e'), skin = col('#b07f5a'), white = col('#ece4d2');
    for (const s of [-1, 1]) {
      for (let i = 0; i < 6; i++) { const u = .2 + i * .1, w = wid(u) * 1.005 + .0005, x0 = xs(u) - L * .035, x1 = xs(u) + L * .035, y0 = top(u) * .55, y1 = top(u) * .88;
        quad([x0, y0, s * w], [x1, y0, s * w], [x1, y1, s * w], [x0, y1, s * w], [red, blue, gold][i % 3], [xs(u), y0, 0]); }
      const u = .86, w = wid(u) * 1.02 + .001, x = xs(u), y0 = top(u) * .35, h = top(u) * .62;
      quad([x - L * .03, y0, s * w], [x + L * .03, y0, s * w], [x + L * .03, y0 + h, s * w], [x - L * .03, y0 + h, s * w], blue, [x, y0, 0]);
      const w2 = w + .0008;   // the goddess: a white dress, the face and a gold crown
      quad([x - L * .011, y0 + h * .08, s * w2], [x + L * .011, y0 + h * .08, s * w2], [x + L * .008, y0 + h * .68, s * w2], [x - L * .008, y0 + h * .68, s * w2], white, [x, y0, 0]);
      quad([x - L * .006, y0 + h * .68, s * w2], [x + L * .006, y0 + h * .68, s * w2], [x + L * .006, y0 + h * .82, s * w2], [x - L * .006, y0 + h * .82, s * w2], skin, [x, y0, 0]);
      quad([x - L * .009, y0 + h * .82, s * w2], [x + L * .009, y0 + h * .82, s * w2], [x + L * .009, y0 + h * .93, s * w2], [x - L * .009, y0 + h * .93, s * w2], gold, [x, y0, 0]);
    }
  }
  // ---- the posts: at the stern a post rising and curving forward over the deck (gilded on the Isis), at the bow a short stem
  { const S0 = lines[0], r = L * (big ? .042 : .03), cx = S0.x + r * .55, cy = S0.t + r * .9, gc = o.isis ? col('#d4ae4a') : col('#5a3e26');
    let prev = null; for (let i = 0; i <= 10; i++) { const a = (200 - i * 22) * Math.PI / 180, p = [cx + r * Math.cos(a), cy + r * Math.sin(a), 0];
      if (prev) rod(prev, p, L * (.007 - i * .0003), gc); prev = p; }
    rod(prev, [prev[0] + L * .018, prev[1] - L * .01, 0], L * .004, gc);   // the head at its end
    const Bw = lines[U.length - 1]; rod([Bw.x - L * .01, Bw.t - L * .02, 0], [Bw.x + L * .025, Bw.t + L * (big ? .045 : .03), 0], L * .007, wood); }
  // ---- what stands on the deck
  if (big) {
    const u = .2, t = top(u), w = wid(u);
    box(xs(.2), t, 0, L * .16, L * .045, w * 1.3, col(o.isis ? '#c9a87a' : '#b38a5a')); box(xs(.2), t + L * .045, 0, L * .18, L * .006, w * 1.45, wood);   // the cabin at the stern
    for (const s of [-1, 1]) { const a = [xs(.1), top(.1) + L * .02, s * wid(.1) * 1.05], b = [xs(-.04), -D * .7, s * wid(.1) * 1.25];   // the steering oars
      rod(a, b, L * .005, wood); box(b[0] + L * .015, b[1] - L * .01, b[2], L * .05, L * .03, L * .006, wood); }
    for (let i = 0; i < 3; i++) box(xs(.45 + i * .09), top(.5), 0, L * .06, L * .012, wid(.5) * 1.1, col('#8a6a46'));   // the hatches
    if (o.sail !== 'set') for (let i = 0; i < 6; i++) box(xs(.42 + (i % 3) * .1), top(.5) + L * .012, (i < 3 ? -1 : 1) * wid(.5) * .45, L * .04, L * .025, L * .035, col(['#a58b5f', '#b06a3e', '#9a7f55'][i % 3]));   // sacks and jars
  } else if (kind === 'river') {
    const u = .5; box(xs(u), top(u), 0, L * .22, L * .07, wid(u) * 1.4, col('#b59a62'));   // a shelter of reeds
    rod([xs(.06), top(.06) + L * .02, wid(.06) * .9], [xs(-.06), -D, wid(.06) * 1.1], L * .006, wood);
  } else {
    rod([xs(.06), top(.06) + L * .02, wid(.06) * .9], [xs(-.06), -D, wid(.06) * 1.1], L * .006, wood);
  }
  if (o.sail === 'none') {   // oars
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = .3 + i * .13; rod([xs(u), top(u), s * wid(u) * .9], [xs(u) - L * .05, -D * .3, s * (wid(u) + L * .22)], L * .004, wood); }
    return {p: new Float32Array(P), n: new Float32Array(N), c: new Float32Array(C)};
  }
  // ---- the mast, the yard and the sail
  const mx = xs(big ? .56 : .52), mt = top(.55), H = L * (big ? .6 : kind === 'river' ? .8 : .55), set = o.sail === 'set';
  const linen = col('#e9e0c8'), linen2 = col('#d9ceb2'), mastC = col('#6b4c30');
  rod([mx, mt - L * .01, 0], [mx, mt + H, 0], L * (big ? .009 : .007), mastC);
  const Y = L * (big ? .32 : kind === 'river' ? .18 : .24), hy = mt + H * .86, hb = mt + L * .1;
  rod([mx + L * .006, hy, -Y], [mx + L * .006, hy, Y], L * .005, mastC);
  if (set) {   // the square sail, swelling forward in the wind, with the lines of the brails
    const nz = 4, ny = 2, at = (i, j) => { const v = i / nz, w = j / ny; return [mx + L * .012 + L * .05 * Math.sin(Math.PI * v) * (.4 + .6 * Math.sin(Math.PI * (.2 + .8 * w))), hy - w * (hy - hb), -Y * .96 + v * 2 * Y * .96]; };
    for (let i = 0; i < nz; i++) for (let j = 0; j < ny; j++) both(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), (i + j) % 2 ? linen : linen2);
  } else rod([mx + L * .01, hy - L * .012, -Y * .95], [mx + L * .01, hy - L * .012, Y * .95], L * .011, linen2);   // the sail brailed up to the yard, which stays aloft
  if (big) {
    const hd = [mx, mt + H, 0], Bw = lines[U.length - 1], S0 = lines[0], rope = col('#4a3a2a');
    rod(hd, [Bw.x, Bw.t + L * .03, 0], L * .0025, rope); rod(hd, [S0.x + L * .06, S0.t + L * .02, 0], L * .0025, rope);   // the forestay and the backstay
    for (const s of [-1, 1]) rod([mx, mt + H * .85, 0], [mx - L * .03, mt, s * wid(.55)], L * .002, rope);
    const fa = [xs(.84), top(.84), 0], fb = [xs(.84) + L * .16, top(.84) + L * .2, 0];   // the slanting foremast and its small sail
    rod(fa, fb, L * .005, mastC);
    if (set) { const fy = fb[1] - L * .01, fx = fb[0] - L * .005; both([fx, fy, -L * .08], [fx, fy, L * .08], [fx - L * .02, fy - L * .1, L * .08], [fx - L * .02, fy - L * .1, -L * .08], linen); }
    if (o.top) { const tc = col(o.top), py = mt + H * 1.03, ty = hy + L * .006;   // the topsail, a triangle on either side of the mast above the yard
      for (const s of [-1, 1]) { const a = [mx + L * .008, ty, s * Y * .55], c = [mx + L * .008, ty, s * L * .012], d = [mx + L * .008, py, s * L * .004]; both(a, c, d, d, tc); } }
  }
  return {p: new Float32Array(P), n: new Float32Array(N), c: new Float32Array(C)};
}
function mhFleetAttach(group, zone, mat, T, sink) {
  const list = zone.fleet; if (!list || !list.length || !mat) return;
  const W0 = zone.fleetWater != null ? zone.fleetWater : -.05, made = {}, geos = {};
  const keyOf = s => [s.kind, Math.round((s.len || .6) * 40), s.sail, s.col, s.top || '', s.isis ? 1 : 0].join('|');
  const meshOf = s => made[keyOf(s)] || (made[keyOf(s)] = mhShipMesh(s));
  const geometry = (p, n, c) => { const g = new T.Geometry(); g.setAttribute('position', new T.Attribute(p, 3)); g.setAttribute('normal', new T.Attribute(n, 3)); g.setAttribute('color', new T.Attribute(c, 3));
    g.setAttribute('sway', new T.Attribute(new Float32Array(p.length / 3), 1)); g.computeBoundingSphere(); sink.push(g); return g; };
  const still = list.filter(s => !s.path);
  if (still.length) {   // the ships that lie still: one mesh
    let n = 0; for (const s of still) n += meshOf(s).p.length;
    const P = new Float32Array(n), Nn = new Float32Array(n), Cc = new Float32Array(n); let o = 0;
    for (const s of still) { const m = meshOf(s), c = Math.cos(s.h || 0), sn = Math.sin(s.h || 0);
      for (let i = 0; i < m.p.length; i += 3) { const x = m.p[i], z = m.p[i + 2], nx = m.n[i], nz = m.n[i + 2];
        P[o + i] = s.x + x * c + z * sn; P[o + i + 1] = W0 + m.p[i + 1]; P[o + i + 2] = s.z - x * sn + z * c;
        Nn[o + i] = nx * c + nz * sn; Nn[o + i + 1] = m.n[i + 1]; Nn[o + i + 2] = -nx * sn + nz * c;
        Cc[o + i] = m.c[i]; Cc[o + i + 1] = m.c[i + 1]; Cc[o + i + 2] = m.c[i + 2]; }
      o += m.p.length; }
    const mesh = new T.Mesh(geometry(P, Nn, Cc), mat); mesh.name = 'ships'; mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh);
  }
  const go = list.filter(s => s.path && s.path.length > 1).map((s, k) => {
    const pts = s.path, cum = [0], n = pts.length + (s.loop ? 1 : 0);
    for (let i = 1; i < n; i++) { const a = pts[i - 1], b = pts[i % pts.length]; cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const key = keyOf(s), m = meshOf(s), geo = geos[key] || (geos[key] = geometry(m.p, m.n, m.c));
    const hold = new T.Group(), rock = new T.Group(), mesh = new T.Mesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = 'ship';
    rock.add(mesh); hold.add(rock); group.add(hold);
    return {s, pts, cum, total: cum[cum.length - 1] || 1, hold, rock, k};
  });
  if (!go.length) return;
  const at = (g, d) => {
    d = g.s.loop ? ((d % g.total) + g.total) % g.total : Math.max(0, Math.min(g.total, d));
    let lo = 0, hi = g.cum.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (g.cum[mid] <= d) lo = mid; else hi = mid; }
    const a = g.pts[lo % g.pts.length], b = g.pts[(lo + 1) % g.pts.length], f = (d - g.cum[lo]) / ((g.cum[lo + 1] - g.cum[lo]) || 1);
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
  const dg = new T.Geometry(); for (const [nm, k] of [['position', 3], ['normal', 3], ['color', 3], ['sway', 1]]) dg.setAttribute(nm, new T.Attribute(new Float32Array(3 * k), k)); sink.push(dg);
  const driver = new T.Mesh(dg, mat); driver.frustumCulled = false; driver.position.set(0, -1, 0); driver.name = 'fleet-driver'; group.add(driver);
  driver.onBeforeRender = () => {
    const t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
    for (const g of go) { const s = g.s; let d, dir = 1;
      if (s.loop) d = t * s.v + (s.ph || 0) * g.total;
      else { let u = (t * s.v / g.total + (s.ph || 0)) % 2; if (u >= 1) { u = 2 - u; dir = -1; } d = u * g.total; }
      const p = at(g, d), a = at(g, d - .4 * dir), b = at(g, d + .4 * dir);
      g.hold.position.set(p[0], W0 + .003 * Math.sin(t * 1.1 + g.k), p[1]); g.hold.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
      g.rock.rotation.set(.035 * Math.sin(t * .9 + g.k * 1.7), 0, .012 * Math.sin(t * .7 + g.k)); }
  };
}
