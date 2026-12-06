/*mh-library-scrolls*/
// Papyrus rolls for the Library of Alexandria and the Mouseion (2026-12-07).
// MH_PAPYRUS builds the rolls, bookcases and reading tables for both scene builders: the furniture models
// of game.js and, in the engine, the bookcases ('S') and tables ('T') of the Mouseion halls. A builder hands
// over its own way of adding a four-cornered face: Q(a, b, c, d, colour, material, pointInside).
// The shapes follow what is known of ancient book storage in general (rolls laid flat in compartments with
// a title tag, the sillybos, hanging from the end); no shelving of the Alexandrian library survives.
window.MH_PAPYRUS = (() => {
  const PAP = ['#dcc79a', '#d3bb88', '#e3d2a8', '#cdb682', '#d8c292', '#c7ad78'];
  const END = ['#c9b282', '#bfa671', '#d2bf92', '#b9a06c', '#c5ae7c', '#b3995f'];
  const WOOD = '#6e4f33', WOOD2 = '#5a3f28', DARK = '#2a1e16', TAG = '#f0e7cf', INK = '#4a3a28', CORE = '#6b5330';
  function rnd(a) { return () => { let t = a += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function box(Q, cx, y, cz, w, h, d, col, mat) {
    const l = cx - w / 2, r = cx + w / 2, n = cz - d / 2, s = cz + d / 2, t = y + h, c = [cx, y + h / 2, cz];
    Q([l, t, s], [r, t, s], [r, t, n], [l, t, n], col, mat, c); Q([l, y, s], [r, y, s], [r, t, s], [l, t, s], col, mat, c);
    Q([r, y, n], [l, y, n], [l, t, n], [r, t, n], col, mat, c); Q([r, y, s], [r, y, n], [r, t, n], [r, t, s], col, mat, c);
    Q([l, y, n], [l, y, s], [l, t, s], [l, t, n], col, mat, c);
  }
  // Points of a ring of radius r around p, at right angles to the axis a (a unit vector, level or upright).
  function ring(p, a, r, n) {
    const up = Math.abs(a[1]) > .9, u = up ? [1, 0, 0] : [-a[2], 0, a[0]], v = up ? [0, 0, 1] : [0, 1, 0];
    return Array.from({length: n}, (_, k) => { const th = (k + .5) * 2 * Math.PI / n, c = Math.cos(th) * r, s = Math.sin(th) * r; return [p[0] + u[0] * c + v[0] * s, p[1] + u[1] * c + v[1] * s, p[2] + u[2] * c + v[2] * s]; });
  }
  const along = (p, a, t) => [p[0] + a[0] * t, p[1] + a[1] * t, p[2] + a[2] * t];
  function disc(Q, P, col, mat, inside) { for (let i = 1; i < P.length - 1; i += 2) Q(P[0], P[i], P[i + 1], P[Math.min(i + 2, P.length - 1)], col, mat, inside); }
  // A roll: p is the middle of the near end, a the direction of its axis. top: only the two faces on top (for rolls packed in a case).
  function roll(Q, p, a, len, r, col, o = {}) {
    const n = o.n || 6, mat = o.mat ?? 6, mid = along(p, a, len / 2), A = ring(p, a, r, n), B = ring(along(p, a, len), a, r, n), level = Math.abs(a[1]) < .5;
    for (let k = 0; k < n; k++) { if (o.top && level && Math.sin((k + 1) * 2 * Math.PI / n) < .5) continue; const j = (k + 1) % n; Q(A[k], A[j], B[j], B[k], col, mat, mid); }
    const end = o.end || col;
    if (o.cap0 !== false) { disc(Q, A, end, mat, mid); if (o.core !== false) disc(Q, ring(along(p, a, -.003), a, r * .5, n), CORE, mat, mid); }
    if (o.cap1) { disc(Q, B, end, mat, mid); if (o.core !== false) disc(Q, ring(along(p, a, len + .003), a, r * .5, n), CORE, mat, mid); }
  }
  // One open face of a bookcase: the middle of the face is (fx, fz) at floor height y0, (nx, nz) points out of it.
  function caseFace(Q, fx, y0, fz, nx, nz, w, h, seed) {
    const R = rnd(seed * 97 + 13), tx = -nz, tz = nx, back = [fx - nx, y0 + h / 2, fz - nz];
    const P = (s, y, out) => [fx + tx * s + nx * out, y, fz + tz * s + nz * out];
    const slab = (s0, s1, ya, yb, out, col, mat) => Q(P(s0, ya, out), P(s1, ya, out), P(s1, yb, out), P(s0, yb, out), col, mat, back);
    const bar = (s, y, ws, hs, col) => box(Q, fx + tx * s + nx * .03, y, fz + tz * s + nz * .03, Math.abs(tx) * ws + Math.abs(nx) * .06, hs, Math.abs(tz) * ws + Math.abs(nz) * .06, col, 5);
    const rows = h > 1.6 ? 4 : 3, bt = .035, y1 = y0 + .06, rh = (h - .1 - bt) / rows, bw = (w - bt * 3) / 2;
    slab(-w / 2 + bt, w / 2 - bt, y1, y0 + h - .04, .012, DARK, 5);
    for (let i = 0; i <= rows; i++) bar(0, y1 + i * rh, w, bt, WOOD2);
    for (const s of [-(w - bt) / 2, 0, (w - bt) / 2]) bar(s, y1, bt, rows * rh + bt, WOOD);
    const r = Math.min(bw / 8.6, (rh - bt) / 5.8), d = r * 2.06;
    for (let i = 0; i < rows; i++) for (const b of [-1, 1]) {
      if (R() < .05) continue;                                   // an empty compartment now and then
      const cx = b * (bw + bt) / 2, base = y1 + i * rh + bt, pick = R(), top = pick < .7 ? [-1, 0, 1] : pick < .85 ? [-1, 0] : pick < .95 ? [0, 1] : [];
      const layers = [[-1.5, -.5, .5, 1.5], top, top.length === 3 && R() < .35 ? [-.5, .5] : []];
      layers.forEach((layer, L) => layer.forEach(k => {
        const c = Math.floor(R() * PAP.length), s = cx + k * d, y = base + r + L * r * 1.74, out = .02 + R() * .03;
        roll(Q, P(s, y, out), [-nx, 0, -nz], .07, r, PAP[c], {top: true, end: END[c]});
        if (R() < .5) { const s0 = s + r * .05, s1 = s0 + .036, ya = y - r * .2 - .07, yb = y - r * .2; slab(s0, s1, ya, yb, .058, TAG, 6); slab(s0 + .006, s1 - .006, ya + .028, ya + .037, .0595, INK, 6); slab(s0 + .006, s1 - .012, ya + .044, ya + .052, .0595, INK, 6); }
      }));
    }
  }
  // What lies on a reading table whose top is at height y: an open roll with columns of writing, or a pile of rolls.
  function tableTop(Q, x, y, z, seed, open) {
    const R = rnd(seed * 131 + 7), c = Math.abs(seed) % PAP.length, col = PAP[c], under = [x, y - .3, z];
    if (open || seed % 3 !== 2) {
      const w = .4, d = .2, x0 = x - .08 - w / 2, yy = y + .012;
      Q([x0, yy, z - d / 2], [x0 + w, yy, z - d / 2], [x0 + w, yy, z + d / 2], [x0, yy, z + d / 2], col, 6, under);
      for (const e of [0, 1]) roll(Q, [x0 + e * w, y + .026, z - d / 2 - .004], [0, 0, 1], d + .008, .026, col, {cap1: true, end: END[c]});
      const cols = 3, cw = w * .22, gap = (w - .08 - cols * cw) / (cols - 1);
      for (let k = 0; k < cols; k++) for (let l = 0; l < 7; l++) {
        const lx = x0 + .04 + k * (cw + gap), lz = z - d / 2 + .026 + l * (d - .058) / 6, len = cw * (l === 6 && R() < .6 ? .55 : 1);
        Q([lx, yy + .003, lz], [lx + len, yy + .003, lz], [lx + len, yy + .003, lz + .006], [lx, yy + .003, lz + .006], INK, 6, under);
      }
      roll(Q, [x + .24, y + .028, z - .17], [0, 0, 1], .3, .028, PAP[(c + 2) % 6], {cap1: true, end: END[(c + 2) % 6]});
      if (R() < .6) roll(Q, [x + .305, y + .028, z - .13], [0, 0, 1], .27, .028, PAP[(c + 4) % 6], {cap1: true, end: END[(c + 4) % 6]});
      box(Q, x + .34, y, z + .23, .05, .035, .05, '#3b3028', 0); box(Q, x + .2, y, z + .25, .12, .006, .008, '#b79a5c', 5);
    } else {
      [[-.2, 0], [-.135, 0], [-.07, 0], [-.168, 1], [-.103, 1]].forEach(([dx, L], i) => roll(Q, [x + dx, y + .03 + L * .052, z - .2 + R() * .03], [0, 0, 1], .3 + R() * .06, .03, PAP[(c + i) % 6], {cap1: true, end: END[(c + i) % 6]}));
      box(Q, x + .2, y, z + .02, .2, .014, .13, WOOD2, 5); box(Q, x + .2, y + .014, z + .02, .17, .003, .1, '#3a3127', 5);   // a wax tablet
      box(Q, x + .3, y, z - .2, .05, .035, .05, '#3b3028', 0);
    }
  }
  // A capsa: a round box with upright rolls, their tags hanging over the rim.
  function capsa(Q, x, y, z, seed) {
    const R = rnd(seed * 71 + 5), rad = .17, h = .3, up = [0, 1, 0], hide = '#7b4a2b';
    roll(Q, [x, y, z], up, h, rad, hide, {n: 8, cap0: false, mat: 5});
    for (const t of [.05, h - .07]) roll(Q, [x, y + t, z], up, .028, rad + .006, '#55301c', {n: 8, cap0: false, mat: 5});
    disc(Q, ring([x, y + h - .05, z], up, rad * .94, 8), DARK, 5, [x, y, z]);
    [[0, 0], [.085, .01], [-.08, .03], [.02, .088], [-.03, -.086], [.07, -.07], [-.085, -.05]].forEach(([dx, dz], i) => {
      const c = Math.floor(R() * 6), top = h + .04 + R() * .07;
      roll(Q, [x + dx, y + top, z + dz], [0, -1, 0], .2, .04, PAP[c], {end: END[c]});
      if (i && R() < .6) { const ox = dx * 2.15, oz = dz * 2.15; Q([x + ox - .012, y + h - .07, z + oz], [x + ox + .012, y + h - .07, z + oz], [x + ox + .012, y + h + .005, z + oz], [x + ox - .012, y + h + .005, z + oz], TAG, 6, [x, y + h, z]); }
    });
  }
  // The furniture models of game.js: f.papyrus is 'rack', 'table', 'stand', 'capsa' or 'mark' (drawn by the engine).
  function furniture(quad, withMaterial, f, p) {
    const Q = (a, b, c, d, col, mat, inside) => {
      if (inside) {
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        if ((uy * vz - uz * vy) * ((a[0] + c[0]) / 2 - inside[0]) + (uz * vx - ux * vz) * ((a[1] + c[1]) / 2 - inside[1]) + (ux * vy - uy * vx) * ((a[2] + c[2]) / 2 - inside[2]) < 0) { const t = b; b = d; d = t; }
      }
      withMaterial(mat, () => quad(a, b, c, d, col));
    };
    const x = f.x, z = f.y, seed = Math.round(f.x * 31 + f.y * 17) + String(f.id || '').length;
    if (f.papyrus === 'rack') {
      box(Q, x, .02, z, .86, 1.3, .38, WOOD, 5);
      caseFace(Q, x, .02, z + .19, 0, 1, .86, 1.3, seed); caseFace(Q, x, .02, z - .19, 0, -1, .86, 1.3, seed + 5);
      roll(Q, [x - .28, 1.35, z - .06], [1, 0, 0], .34, .03, PAP[seed % 6], {cap1: true, end: END[seed % 6]});
      roll(Q, [x - .05, 1.35, z + .05], [1, 0, 0], .3, .03, PAP[(seed + 3) % 6], {cap1: true, end: END[(seed + 3) % 6]});
    } else if (f.papyrus === 'table') {
      for (const a of [-.3, .3]) for (const b of [-.22, .22]) box(Q, x + a, .02, z + b, .06, .47, .06, '#72624a', 5);
      box(Q, x, .49, z, .84, .065, .65, '#9c8158', 5); tableTop(Q, x, .555, z, seed, true);
    } else if (f.papyrus === 'stand') {
      const stone = (p && p.stone) || '#cfc3ab';
      box(Q, x, .02, z, .7, .46, .46, stone, 4); box(Q, x, .48, z, .86, .06, .6, stone, 4); tableTop(Q, x, .54, z, seed, true);
    } else if (f.papyrus === 'capsa') capsa(Q, x, .02, z, seed);
    return true;
  }
  return {box, roll, caseFace, tableTop, capsa, furniture};
})();

// The rolls themselves: which shelf holds which rolls, what opening one shows and what it teaches.
const LIBRARY_SCROLLS = (() => {
  const D = LIBRARY_SCROLL_DATA, KIND = '巻物を読む';
  const NOTE = 'この巻物は、実在の著作を紹介する学習用の小道具です。題名と書き出しの句は伝存する本文にもとづきますが、この写本、棚の並び、書名札は創作で、3世紀半ばのアレクサンドリアにこの一巻があったことを示すものではありません。';
  // [zone, x, y, shelf]: bookcases whose rolls can be opened one by one. In the library the piece of furniture
  // already standing on that tile becomes the bookcase; in the Mouseion the bookcase is a wall tile ('S').
  const RACKS = [['library_alexandria', 2, 4, 'epic'], ['library_alexandria', 2, 6, 'lyric'], ['library_alexandria', 13, 3, 'drama'],
    ['library_rolls', 2, 3, 'history'], ['library_rolls', 6, 3, 'philosophy'], ['library_translation', 12, 7, 'translation'],
    ['library_mathematics', 4, 6, 'mathematics'], ['library_mathematics', 11, 6, 'astronomy'], ['library_vault', 2, 3, 'christian'],
    ['mouseion_stacks', 2, 4, 'grammar'], ['mouseion_stacks', 8, 6, 'geography'], ['mouseion_stacks', 12, 4, 'medicine'], ['mouseion_hall', 3, 1, 'egypt']];
  // [zone, x, y, roll]: a single roll lying open on a table.
  const OPEN = [['library_alexandria', 9, 4, 'chariton'], ['library_scribes', 3, 4, 'timotheus'], ['mouseion_scriptorium', 4, 3, 'hawara']];
  // [roll, tiles to try]: open rolls on stone tables along the walk of the Mouseion.
  const WALK = [['timon', [[5, 6], [6, 6]]], ['herodas', [[10, 6], [9, 6]]], ['theocritus15', [[8, 4], [9, 4]]]];
  const byLandmark = {};
  let ready = false, fromRack = null, baseOpen = null, doc = null;
  const el = id => document.getElementById(id);
  const isRead = id => state.readingHistory.includes('discovery:papyrus_' + id);
  // Greek as a bookhand of the Roman period writes it: capitals, no accents, lunate sigma; a book number gets a bar.
  const caps = s => s.normalize('NFD').replace(/[̀-ͯ᾽᾿'’.,;·]/g, '').toUpperCase().replace(/Σ/g, 'Ϲ').replace(/(\S)΄/g, '$1̅');
  function lines(s, n) { const t = caps(s).replace(/\s+/g, ''), out = []; for (let i = 0; i < t.length; i += n) out.push(t.slice(i, i + n)); return out; }
  function sheet(r) {
    const title = r.g ? `<b lang="grc">${escapeHTML(caps(r.g))}</b>` : '';
    const body = r.i ? lines(r.i, 15).map(l => `<span lang="grc">${escapeHTML(l)}</span>`).join('') : '';
    const cap = !r.g ? 'ギリシア語の題名が伝わらない書物です。' : r.q ? 'ギリシア語の題名と、本文に引かれた詩句。古代の巻物と同じように、大文字を語の切れ目なしに続けて書いています。' : r.i ? 'ギリシア語の題名と書き出し。古代の巻物と同じように、大文字を語の切れ目なしに続けて書いています。' : 'ギリシア語の題名。書き出しは伝わっていないか、ここでは示していません。';
    return `<figure class="papyrusOpen"><div class="papyrusSheet"><i class="papyrusRod"></i><div class="papyrusCol">${title}${body}${'<u></u>'.repeat(r.i ? 4 : 8)}</div><div class="papyrusCol papyrusColNext" aria-hidden="true">${'<u></u>'.repeat(11)}</div><i class="papyrusRod"></i></div><figcaption>${cap}</figcaption></figure>`;
  }
  function show(id, rack, from) {
    const r = D.rolls[id]; if (!r || !baseOpen) return false;
    const fresh = !isRead(id);
    if (typeof readerIsOpen === 'function' && readerIsOpen()) closeReader(false);
    baseOpen({id: 'papyrus_' + id, title: r.t, description: r.d, period: r.p, kind: KIND, place: (from && from.place) || getCurrentZone().title,
      sourceTitle: 'Wikipedia (EN): ' + r.w, sourceUrl: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.w.replace(/ /g, '_')), evidence: NOTE, reward: (from && from.reward) || '',
      nextStep: rack ? '閉じると棚に戻ります。ほかの巻物も開いてみましょう。' : 'ほかの巻物も探して、開いてみましょう。', newDiscovery: fresh, recorded: false});
    fromRack = rack || null;
    const diagram = el('discoveryDiagram'); diagram.innerHTML = sheet(r); diagram.classList.remove('hidden');
    el('discoveryStatus').textContent = fresh ? '初めて開いた巻物' : '前にも開いた巻物';
    el('discoveryJournalBtn')?.classList.add('hidden');
    // The open roll is the picture of this card: withdraw the general illustration the card would otherwise fetch.
    if (typeof renderDiscoveryReconstruction === 'function') renderDiscoveryReconstruction({id: 'papyrus_none', title: '', kind: '会話から学ぶ文化と出来事'});
    el('discoveryReconstruction')?.classList.add('hidden');
    if (fresh) {
      FIELD_RULES.addKnowledge(1, 0, null, false);
      const reward = el('discoveryReward'), mine = document.createElement('span'); mine.textContent = '初読 知識 +1 ／ 知識ポイント +1';
      if (from && from.reward) { const first = document.createElement('span'); first.textContent = from.reward; reward.replaceChildren(first, ' ／ ', mine); } else reward.replaceChildren(mine);
      reward.classList.remove('hidden'); saveState();
    }
    return true;
  }
  function openRack(gid) {
    const g = D.groups[gid]; if (!g || !doc) return false;
    const read = g.rolls.filter(isRead).length;
    doc.innerHTML = `<div class="papyrusRack"><p class="papyrusRackLead">書名札（シリュボス）を見て巻物を選ぶと、開いて読めます。</p><div class="papyrusRackShelf">${g.rolls.map(id => {
      const r = D.rolls[id], done = isRead(id);
      return `<button type="button" class="papyrusRoll${done ? ' isRead' : ''}" data-papyrus-open="${id}" data-papyrus-rack="${gid}"><i class="papyrusRollBody" aria-hidden="true"></i>${r.g ? `<span class="papyrusTag" lang="grc">${escapeHTML(caps(r.g))}</span>` : '<span></span>'}<strong>${escapeHTML(r.t)}</strong><small>${done ? '既読' : '未読'}</small></button>`;
    }).join('')}</div><p class="papyrusRackCount"><span>読んだ巻物</span> <b>${read} / ${g.rolls.length}</b></p><p class="papyrusRackNote">棚の巻物はどれも実在の著作です。巻物の形、書名札、棚の並びは探索のための創作です。</p></div>`;
    READER_DOCUMENTS['library-scrolls'].title = g.label;
    el('fieldDialogueBoxWrap')?.classList.add('hidden');
    openReader('library-scrolls');
    return true;
  }
  function furnish() {
    for (const id of LIBRARY_EXPANSION.rooms.map(r => r[0])) for (const f of resolveGameZone(id)?.furniture || []) if (f.type === 'shelf') f.papyrus = 'rack';
    const place = (zid, x, y, tile, type) => {
      const z = resolveGameZone(zid); if (!z) return null;
      let f = z.furniture.find(f => f.x === x && f.y === y); const wall = z.grid[y][x] === tile;
      if (!f && wall) { f = {id: z.id + '_papyrus_' + x + '_' + y, x, y}; z.furniture.push(f); }
      if (!f || f.lore) return null;
      f.type = type; f.papyrus = wall ? 'mark' : type === 'shelf' ? 'rack' : 'table'; return f;
    };
    for (const [zid, x, y, gid] of RACKS) { const f = D.groups[gid] && place(zid, x, y, 'S', 'shelf'); if (f) { f.label = D.groups[gid].label; f.scrollRack = gid; } }
    for (const [zid, x, y, id] of OPEN) { const f = D.rolls[id] && place(zid, x, y, 'T', 'scrolls'); if (f) { f.label = D.rolls[id].t; f.scrollId = id; } }
    const A = OVERWORLD_ZONES.alexandria_mouseion;
    if (A && typeof regionRecord === 'function') for (const [id, tiles] of WALK) {
      const r = D.rolls[id], at = tiles.find(([x, y]) => A.grid[y][x] === '.' && !A.landmarks.some(l => l.x === x && l.y === y) && !A.npcs.some(n => n.x === x && n.y === y));
      if (!r || !at) continue;
      const key = 'alexandria_mouseion_papyrus_' + id;
      regionRecord(A, key, at[0], at[1], r.t, r.d, {title: 'Wikipedia (EN): ' + r.w, url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.w.replace(/ /g, '_'))}, r.p, 'detail', {propKind: 'papyrus_stand', detailScale: 1, monumentRecord: true, evidenceText: NOTE});
      byLandmark[key] = id;
    }
  }
  function hook() {
    baseOpen = openDiscoveryCard;
    openDiscoveryCard = function (data) {
      const id = data && byLandmark[data.id]; if (id) return show(id, null, data);
      el('discoveryJournalBtn')?.classList.remove('hidden'); fromRack = null;
      return baseOpen.apply(this, arguments);
    };
    const baseClose = closeDiscoveryCard;
    closeDiscoveryCard = function (restoreFocus) {
      const rack = fromRack; fromRack = null;
      const out = baseClose.apply(this, arguments);
      if (rack && restoreFocus !== false) openRack(rack);
      return out;
    };
    const baseTile = handleInteriorTile;
    handleInteriorTile = function (zone, x, y) {
      const f = zone && zone.indoor && (zone.furniture || []).find(f => f.x === x && f.y === y && (f.scrollRack || f.scrollId));
      if (!f) return baseTile.apply(this, arguments);
      if (typeof sfxSelect === 'function') sfxSelect();
      if (f.scrollRack) openRack(f.scrollRack); else show(f.scrollId);
      return true;
    };
    const basePoints = fieldGuidePoints;
    fieldGuidePoints = function (zone = getCurrentZone()) {
      const points = basePoints.apply(this, arguments);
      for (const f of zone.furniture || []) if (f.scrollRack || f.scrollId) {
        const ids = f.scrollRack ? D.groups[f.scrollRack].rolls : [f.scrollId];
        points.push({id: 'furniture:' + f.id, x: f.x, y: f.y, title: f.label, kind: 'record', done: ids.every(isRead), detail: f.scrollRack ? '巻物を開いて読む' : '開いた巻物を読む'});
      }
      return points;
    };
    document.addEventListener('click', e => { const b = e.target.closest('[data-papyrus-open]'); if (!b) return; e.preventDefault(); show(b.dataset.papyrusOpen, b.dataset.papyrusRack); });
  }
  const CSS = `
.papyrusOpen{margin:0}
.papyrusSheet{display:flex;align-items:stretch;justify-content:center;margin:0 auto;max-width:540px;filter:drop-shadow(0 6px 10px #0008)}
.papyrusRod{flex:0 0 24px;border-radius:12px/9px;background:linear-gradient(90deg,#8a6f40,#e6d4a6 36%,#cfb882 62%,#7b6134)}
.papyrusCol{flex:1 1 0;min-width:0;min-height:196px;padding:16px 14px 14px;display:flex;flex-direction:column;gap:3px;color:#2b2118;border-left:1px solid #b79f6c66;
 background-color:#dcc898;background-image:repeating-linear-gradient(0deg,#b99f6a26 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#a98e5a2e 0 1px,transparent 1px 3px),linear-gradient(180deg,#e7d7ab,#d1ba85);
 font:600 15px/1.3 'New Athena Unicode','GFS Didot','Noto Serif',Georgia,'Times New Roman',serif;letter-spacing:.15em}
.papyrusCol b{margin-bottom:8px;font-weight:700;letter-spacing:.2em}
.papyrusCol span{white-space:nowrap;overflow:hidden}
.papyrusCol u{display:block;height:2px;margin:7px 0 6px;background:#3a2c1e4d;border-radius:1px;text-decoration:none}
.papyrusCol u:nth-of-type(3n){width:84%}
.papyrusCol u:last-child{width:44%}
.papyrusOpen figcaption{margin-top:11px;color:#b8ad92;font:400 12px/1.7 sans-serif;text-align:center}
.papyrusRack{padding:2px 0 10px}
.papyrusRackLead{margin:0 0 14px;color:#d4cab0;font:400 14px/1.7 sans-serif}
.papyrusRackShelf{display:grid;gap:0;padding:8px 12px;background:linear-gradient(180deg,#4b3523,#39271a);border:7px solid #2a1c12;box-shadow:inset 0 0 26px #000a}
.papyrusRoll{display:grid;grid-template-columns:92px minmax(0,auto) minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:58px;padding:9px 8px;background:none;border:1px solid transparent;border-bottom:4px solid #24170e;color:#f0e7d2;text-align:left;cursor:pointer;font:inherit}
.papyrusRoll:last-child{border-bottom-color:transparent}
.papyrusRoll:hover,.papyrusRoll:focus-visible{background:#0000004d;border-color:#d9b96a;outline:none}
.papyrusRollBody{position:relative;display:block;height:30px;margin-right:8px;border-radius:5px 15px 15px 5px/5px 12px 12px 5px;background:linear-gradient(180deg,#f1e3b9,#dcc691 42%,#b99d63 86%,#8f7544);box-shadow:0 3px 5px #0009}
.papyrusRollBody::after{content:'';position:absolute;right:-7px;top:0;width:17px;height:100%;border-radius:50%;background:radial-gradient(ellipse at center,#6f5831 0 13%,#d2ba84 15% 30%,#a88c56 32% 44%,#d9c38f 46% 62%,#b0955d 64% 74%,#dcc793 76% 100%);box-shadow:0 0 0 1px #6f58317a}
.papyrusTag{position:relative;max-width:230px;padding:3px 9px;background:#efe6cc;color:#2b2118;box-shadow:0 1px 3px #0009;font:700 12px/1.35 'New Athena Unicode','GFS Didot','Noto Serif',Georgia,serif;letter-spacing:.13em}
.papyrusTag::before{content:'';position:absolute;left:-13px;top:50%;width:13px;height:1px;background:#d2bf90}
.papyrusRoll strong{font:500 15px/1.5 var(--serif,serif)}
.papyrusRoll small{font:400 12px/1 sans-serif;color:#e0c98a;white-space:nowrap}
.papyrusRoll.isRead small{color:#a9bd92}
.papyrusRoll.isRead .papyrusRollBody{filter:saturate(.75) brightness(.88)}
.papyrusRackCount{margin:14px 0 6px;color:#e3d7b7;font:400 14px/1.6 sans-serif}
.papyrusRackNote{margin:0;color:#aaa08a;font:400 12px/1.7 sans-serif}
@media (max-width:620px){.papyrusColNext{display:none}.papyrusRoll{grid-template-columns:54px minmax(0,1fr) auto}.papyrusRoll .papyrusTag{grid-column:2;justify-self:start;max-width:100%}.papyrusRoll strong{grid-column:2}.papyrusRoll small{grid-column:3;grid-row:1}.papyrusRollBody{grid-row:1/3}}
`;
  function init() {
    if (ready) return; ready = true;
    furnish();
    const style = document.createElement('style'); style.id = 'papyrusScrollStyle'; style.textContent = CSS; document.head.appendChild(style);
    const home = document.createElement('div'); home.className = 'fixedDocumentStore'; home.id = 'libraryScrollsHome';
    doc = document.createElement('article'); doc.id = 'libraryScrollsDocument'; home.appendChild(doc); document.body.appendChild(home);
    READER_DOCUMENTS['library-scrolls'] = {id: doc.id, title: '巻物の棚'};
    hook();
  }
  return {init, show, openRack, isRead, RACKS, OPEN, WALK, byLandmark};
})();
function initLibraryScrollsWorld() { LIBRARY_SCROLLS.init(); }
/*mh-library-scrolls-end*/
