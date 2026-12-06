// ---------------------------------------------------------------------------------------------
// Hieroglyphic inscriptions. The signs are outlines of Noto Sans Egyptian Hieroglyphs (SIL OFL 1.1),
// stored at 500 units per quadrat; the texts (MH_HIERO_TEXTS) are royal names after von Beckerath,
// Handbuch der aegyptischen Koenigsnamen, and the standing formulae of temple scenes.
// A text is a list of groups; a group is a sign code, {v:[...]} (stacked), {h:[...]} (side by side)
// or {o:[sign, inset]} (a small group tucked into a large sign); '<' and '>' open and close a cartouche.
const mhHieroPaths = new Map();
function mhHieroPath(code) { // [silhouette (filled even-odd), drawing with its inner lines, the open ground inside the outline]
  let p = mhHieroPaths.get(code);
  if (p === undefined) { const g = MH_HIERO_GLYPHS[code]; p = g && typeof Path2D !== 'undefined' ? [new Path2D(g[2]), new Path2D(g[2] + g[3]), new Path2D(g[3])] : null; mhHieroPaths.set(code, p); }
  return p;
}
// A code ending in '!' is the sign turned round (two gods facing each other inside a cartouche).
const mhHieroCode = n => n.charCodeAt(n.length - 1) === 33 ? n.slice(0, -1) : n;
// Set while a wall is cut that will not be painted (obelisks, colossi): the ground inside a sign is then cut
// less deep than its outline and inner lines, so that the drawing of the sign can be read in bare stone.
let mhHieroIncise = false;
// where the inset of a ligature sits inside the carrying sign: [x, y, w, h] as fractions of its box
const MH_HIERO_INSET = {I10: [.3, .5, .5, .42], G39: [.5, 0, .46, .36], G38: [.5, 0, .46, .36]};
const MH_HIERO_GAP = .07;
function mhHieroSize(n) { // [width, height] in quadrats
  if (typeof n === 'string') { const g = MH_HIERO_GLYPHS[mhHieroCode(n)]; return g ? [g[0] / 500, g[1] / 500] : [.4, .4]; }
  if (n.o) return MH_HIERO_INSET[n.o[0]] ? mhHieroSize(n.o[0]) : mhHieroSize({h: n.o});
  if (n.s) { const k = mhHieroSize(n.s[0]); return [k[0] * n.s[1], k[1] * n.s[1]]; }
  const vertical = !!n.v, kids = (n.v || n.h).map(mhHieroSize), gaps = MH_HIERO_GAP * (kids.length - 1);
  return vertical ? [Math.max(...kids.map(k => k[0])), kids.reduce((s, k) => s + k[1], gaps)]
    : [kids.reduce((s, k) => s + k[0], gaps), Math.max(...kids.map(k => k[1]))];
}
// pigment by the class of the sign (people red-brown, birds and sky blue, plants and reptiles green, ...)
const MH_HIERO_TINT = {A: '#9a4f2f', B: '#c98a4e', C: '#9a4f2f', D: '#9a4f2f', E: '#b8872f', F: '#a83a26', G: '#2f5f8f', H: '#2f5f8f',
  I: '#3f7d5c', K: '#3f7d5c', L: '#2f5f8f', M: '#3f7d5c', N: '#2f5f8f', O: '#2f5f8f', P: '#b8872f', Q: '#2f5f8f', R: '#b8872f',
  S: '#b8872f', T: '#a83a26', U: '#a83a26', V: '#3f7d5c', W: '#2f5f8f', X: '#2f5f8f', Y: '#b8872f', Z: '#2b2622'};
// Draws a group with its top-left corner at (x, y); s = pixels per quadrat.
function mhHieroDraw(c, n, x, y, s, o) {
  if (typeof n === 'string') {
    const code = mhHieroCode(n), p = mhHieroPath(code); if (!p) return;
    c.save(); c.translate(x, y); c.scale(s / 500, s / 500);
    if (code !== n) { c.translate(MH_HIERO_GLYPHS[code][0], 0); c.scale(-1, 1); }
    c.fillStyle = !o.paint ? '#fff' : o.colour || MH_HIERO_TINT[n[0]] || '#2f5f8f'; c.fill(p[0], 'evenodd');
    if (o.paint && s > 14) { c.fillStyle = 'rgba(40,28,20,.5)'; c.fill(p[1]); } // the drawing inside the sign
    else if (!o.paint && mhHieroIncise && s > 18) { c.globalCompositeOperation = 'destination-out'; c.globalAlpha = .5; c.fill(p[2], 'evenodd'); }
    c.restore(); return;
  }
  if (n.s) return mhHieroDraw(c, n.s[0], x, y, s * n.s[1], o);
  if (n.o) {
    const box = MH_HIERO_INSET[n.o[0]];
    if (!box) return mhHieroDraw(c, {h: n.o}, x, y, s, o);
    const [w, h] = mhHieroSize(n.o[0]), [iw, ih] = mhHieroSize(n.o[1]);
    mhHieroDraw(c, n.o[0], x, y, s, o);
    const k = Math.min(box[2] * w / iw, box[3] * h / ih);
    mhHieroDraw(c, n.o[1], x + (box[0] * w + (box[2] * w - iw * k) / 2) * s, y + (box[1] * h + (box[3] * h - ih * k) / 2) * s, s * k, o);
    return;
  }
  const [W, H] = mhHieroSize(n), vertical = !!n.v; let at = 0;
  for (const kid of n.v || n.h) {
    const [w, h] = mhHieroSize(kid);
    if (vertical) { mhHieroDraw(c, kid, x + (W - w) / 2 * s, y + at * s, s, o); at += h + MH_HIERO_GAP; }
    else { mhHieroDraw(c, kid, x + at * s, y + (H - h) / 2 * s, s, o); at += w + MH_HIERO_GAP; }
  }
}
// scale that fits a group into one quadrat (pixels per quadrat unit), and its size in pixels
function mhHieroFit(n, Q) { const [w, h] = mhHieroSize(n), s = Math.min(1, 1 / w, 1 / h) * Q; return [w * s, h * s, s]; }
function mhHieroInk(c, o) { return !o.paint ? '#fff' : o.ring || '#b8872f'; }
// Filling the squares of a column. Written sign after sign, a tall narrow sign would take a line to itself; the
// draughtsmen set it beside its neighbours instead (the reed beside mn over n, wsr beside Maat, ms beside s,
// p over t beside the wick). A line is made of up to three groups: tall signs or stacks, at most one small sign,
// at least one of them narrow; the narrow signs keep their full height and the others are reduced to the room
// that is left ({s: [group, factor]}), but not below a good half. The order of reading stays that of the text.
function mhHieroPack(groups) {
  const out = [], G = MH_HIERO_GAP;
  const narrow = s => s[0] <= .46 && s[1] >= .75, small = s => s[0] <= .56 && s[1] <= .5;
  const tall = (s, g) => s[1] >= .75 || (!!g.v && s[1] >= .6);
  for (let i = 0; i < groups.length;) {
    const g = groups[i];
    if (g === '<' || g === '>') { out.push(g); i++; continue; }
    let best = null;
    for (let n = 2; n <= 3 && i + n <= groups.length; n++) {
      const row = groups.slice(i, i + n); if (row.includes('<') || row.includes('>')) break;
      const sizes = row.map(mhHieroSize);
      if (!sizes.every((s, k) => tall(s, row[k]) || small(s)) || sizes.filter(small).length > 1 || !sizes.some(narrow)) continue;
      const fixed = sizes.reduce((w, s) => w + (narrow(s) ? s[0] : 0), G * (n - 1)), rest = sizes.reduce((w, s) => w + (narrow(s) ? 0 : s[0]), 0);
      const f = rest ? Math.min(1, (1.04 - fixed) / rest) : 1;
      if (f < .55) continue;
      best = {h: row.map((r, k) => f < 1 && !narrow(sizes[k]) ? {s: [r, f]} : r)};
    }
    if (best) { out.push(best); i += best.h.length; } else { out.push(g); i++; }
  }
  return out;
}
// One column, top to bottom, centred on x. Returns {y, i}: where it stopped and the next group (counted in the
// packed list; pass o.packed with a list that mhHieroPack has already seen).
function mhHieroColumn(c, groups, x, y0, y1, w, o = {}) {
  if (!o.packed) groups = mhHieroPack(groups);
  let y = y0, i = o.start || 0; const Q = w, gap = Q * .1;
  c.save(); if (o.flip) { c.translate(2 * x, 0); c.scale(-1, 1); }
  while (i < groups.length) {
    const g = groups[i];
    if (g === '>') { i++; continue; }
    if (g === '<') {
      let j = groups.indexOf('>', i); if (j < 0) j = groups.length;
      const ring = Q => { const q = Q * .72, kids = groups.slice(i + 1, j).map(n => [n, ...mhHieroFit(n, q)]);
        return [kids, (kids.length ? kids.reduce((s, k) => s + k[2], 0) + Q * .06 * (kids.length - 1) : Q * 1.5) + Q * .42]; };
      let R = Q, [kids, H] = ring(R);
      if (y + H > y1 + .5) { if (y > y0 + 1) break; R = Q * (y1 - y0) / H; [kids, H] = ring(R); } // a long name in a short column
      c.strokeStyle = c.fillStyle = mhHieroInk(c, o); c.lineWidth = Math.max(1, R * .05);
      c.beginPath(); c.roundRect(x - R * .46, y + c.lineWidth / 2, R * .92, H - R * .1, R * .44); c.stroke();
      c.fillRect(x - R * .5, y + H - R * .075, R, Math.max(1, R * .06));
      let yy = y + R * .17;
      for (const [n, kw, kh, ks] of kids) { mhHieroDraw(c, n, x - kw / 2, yy, ks, o); yy += kh + R * .06; }
      y += H + gap; i = j + 1; continue;
    }
    const [gw, gh, s] = mhHieroFit(g, Q);
    if (y + gh > y1 + .5) break;
    mhHieroDraw(c, g, x - gw / 2, y, s, o); y += gh + gap; i++;
  }
  c.restore();
  return {y, i};
}
// Columns filling a box. Signs face left and columns run left to right; with o.flip the whole block is mirrored
// (signs face right, columns run right to left), as on the walls. o.rules draws the dividing lines.
// o.loop repeats the text until the box is full. Returns the number of columns used.
function mhHieroBlock(c, groups, x, y, w, h, colW, o = {}) {
  groups = mhHieroPack(groups);
  const n = Math.max(1, Math.floor(w / colW)), cw = w / n; let i = 0, used = 0;
  c.save(); if (o.flip) { c.translate(2 * x + w, 0); c.scale(-1, 1); }
  for (let k = 0; k < n && groups.length; k++) {
    let yy = y + cw * .08, drew = false;
    for (let pass = 0; pass < 8; pass++) { // with o.loop the text starts again in the same column
      if (i >= groups.length) { if (!o.loop) break; i = 0; }
      const r = mhHieroColumn(c, groups, x + (k + .5) * cw, yy, y + h - cw * .04, cw * .8, {...o, flip: false, start: i, packed: true});
      if (r.i === i) break;
      drew = true; i = r.i; yy = r.y; if (i < groups.length) break;
    }
    if (!drew) break;
    used = k + 1;
  }
  if (o.rules) { c.fillStyle = !o.paint ? '#fff' : o.rule || '#2f5f8f'; const t = Math.max(1, cw * .035);
    for (let k = 0; k <= (o.loop ? n : used); k++) c.fillRect(x + k * cw - t / 2, y, t, h); }
  c.restore();
  return used;
}
// One line, left to right from x0 (mirrored with o.flip: right to left from x1). h = height of the line.
function mhHieroRow(c, groups, x0, x1, y, h, o = {}) {
  let x = x0, i = o.start || 0; const Q = h, gap = Q * .1;
  c.save(); if (o.flip) { c.translate(x0 + x1, 0); c.scale(-1, 1); }
  while (i < groups.length) {
    const g = groups[i];
    if (g === '>') { i++; continue; }
    if (g === '<') {
      let j = groups.indexOf('>', i); if (j < 0) j = groups.length;
      const q = Q * .72, kids = groups.slice(i + 1, j).map(n => [n, ...mhHieroFit(n, q)]);
      const inner = kids.length ? kids.reduce((s, k) => s + k[1], 0) + gap * .6 * (kids.length - 1) : Q * 1.5, W = inner + Q * .42;
      if (x + W > x1 + .5) break;
      c.strokeStyle = c.fillStyle = mhHieroInk(c, o); c.lineWidth = Math.max(1, Q * .05);
      c.beginPath(); c.roundRect(x + c.lineWidth / 2, y + Q * .04, W - Q * .1, Q * .92, Q * .44); c.stroke();
      c.fillRect(x + W - Q * .075, y, Math.max(1, Q * .06), Q);
      let xx = x + Q * .17;
      for (const [n, kw, kh, ks] of kids) { mhHieroDraw(c, n, xx, y + (Q - kh) / 2, ks, o); xx += kw + gap * .6; }
      x += W + gap; i = j + 1; continue;
    }
    const [gw, gh, s] = mhHieroFit(g, Q);
    if (x + gw > x1 + .5) { if (o.loop === false || i > (o.start || 0)) break; else break; }
    mhHieroDraw(c, g, x, y + (Q - gh) / 2, s, o); x += gw + gap; i++;
  }
  c.restore();
  return {x, i};
}
// The texts of a wall. site = the king(s) and gods of a temple (MH_RELIEF_SITES); k picks among its kings.
function mhHieroKing(site, k = 0) { const ks = site.kings || ['pharaoh']; return MH_HIERO_TEXTS.kings[ks[Math.abs(k) % ks.length]] || MH_HIERO_TEXTS.kings.pharaoh; }
function mhHieroRoyal(site, k = 0, long = true) { // nsw-bjtj nb tAwy <T> zA Ra nb xaw <E> dj anx mj Ra Dt
  const K = mhHieroKing(site, k), P = MH_HIERO_TEXTS.ph, out = [];
  if (K.T) out.push(...(long ? P.nswbit : P.ntrnfr), ...P.nbtawy, '<', ...K.T, '>');
  if (K.E) out.push(...(K.q ? [] : P.zara), ...(long && !K.q ? P.nbkhau : []), '<', ...K.E, '>');
  out.push(...P.dianx, ...(long ? P.miraDt : []));
  return out;
}
function mhHieroSpeech(site, g = 0, n = 3) { // Dd mdw jn GOD: dj.n(.j) n.k ...
  const P = MH_HIERO_TEXTS.ph, gods = site.gods || ['amun'], god = MH_HIERO_TEXTS.gods[typeof g === 'string' ? g : gods[Math.abs(g) % gods.length]] || MH_HIERO_TEXTS.gods.amun;
  const gifts = [P.gift1, P.gift2, P.gift3, P.gift4, P.gift5, P.gift7], out = [...P.ddmdw, ...god];
  const first = typeof g === 'string' ? g.length : Math.abs(g);
  for (let k = 0; k < n; k++) out.push(...P.din, ...gifts[(first + k) % gifts.length]);
  out.push(...P.miraDt);
  return out;
}
