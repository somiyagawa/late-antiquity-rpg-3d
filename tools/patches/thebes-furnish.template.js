    /*mh-thebes-furnish*/
    // The avenue of sphinxes in the open air: carved sphinxes and the plain around it (fields, palms, hamlets, the Nile;
    // the western hills drawn nearer than they are). The temple of Mut: seated statues of Sekhmet along the walls, the two
    // large figures of the second court, offering tables. Beyond the third pylon of Karnak: statues of Thutmose I in the
    // Wadjet hall, offering tables before the bark shrine, the geese of Amun on the sacred lake. People and a challenger in each.
    {
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const AV = ['thebes_dromos_1', 'thebes_dromos_2', 'thebes_dromos_3'].map(id => INTERIOR_ZONES[id]).filter(Boolean);
      const mut = INTERIOR_ZONES.mut_temple, kB = INTERIOR_ZONES.karnak_inner;
      const S = {
        hmdb: {title: 'The Historical Marker Database, Nectanebo I (Luxor)', url: 'https://www.hmdb.org/m.asp?m=288460'},
        nature: {title: 'Nature 163, 630 (1949), Avenue of Human-headed Sphinxes at Luxor', url: 'https://www.nature.com/articles/163630c0'},
        brooklyn: {title: 'Brooklyn Museum, The Brooklyn Museum Archaeological Expedition to the Precinct of Mut, South Karnak (Google Arts & Culture)', url: 'https://artsandculture.google.com/exhibit/brooklyn-museum-and-the-precinct-of-mut/QQ4KslNP'},
        arce: {title: 'ARCE, The Statues of Sekhmet: ‘Mistress of Dread’', url: 'https://arce.org/?p=2467'},
        mfa: {title: 'Museum of Fine Arts, Boston, Sekhmet (seated, holding an ankh; inscription of Amenhotep III)', url: 'https://collections.mfa.org/objects/135691'},
        mich: {title: 'K. Michałowski, Karnak (1970), Amenhotep III (Heidelberg University Library)', url: 'https://digi.ub.uni-heidelberg.de/diglit/michalowski1970a/0013'},
        legacy: {title: 'Amenhotep III’s Legacy in the Temple of Mut (abstract)', url: 'https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........bb3b00c686b90fc2bb4598852e3bd42c'},
        t1: {title: 'Digital Karnak, Obelisks of Thutmose I (page “Obelisks of Festival Hall East Pair”)', url: 'https://digitalkarnak.ucsc.edu/?p=3858'},
        hat: {title: 'Digital Karnak, Obelisks of Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=3882'},
        bark: {title: 'Digital Karnak, Central Bark Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=3921'},
        akh: {title: 'Digital Karnak, Akhmenu', url: 'https://digitalkarnak.ucsc.edu/?p=703'},
        wadjet: {title: 'Digital Karnak, Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=4295'}
      };
      const M = 1 / 1.85;                                   // metres to tiles
      // a carver whose local axes are: a forward (the way the figure looks), b up, c to its left; lengths in metres
      const carver = (e, h, x, z, ang, y0 = 0) => {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        return h.templeStoneCarver(e, false, ([a, b, c]) => [x + (a * ca - c * sa) * M, y0 + b * M, z + (a * sa + c * ca) * M], h.we.rock);
      };
      const ANG = {'+x': 0, '-x': Math.PI, '+z': Math.PI / 2, '-z': -Math.PI / 2};
      // free floor near (x, y): walkable, nothing on it, not a door
      const freeAt = (z, x, y) => {
        const ok = (a, b) => z.grid[b] && z.grid[b][a] === '.' && !(z.furniture || []).some(f => f.x === a && f.y === b) && !(z.npcs || []).some(n => n.x === a && n.y === b) && !(z.districtDoors || []).some(d => Math.abs(d.x - a) + Math.abs(d.y - b) < 2);
        for (let r = 0; r < 10; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && ok(x + dx, y + dy)) return [x + dx, y + dy];
        return [x, y];
      };
      const block = (z, x, y) => { z.grid[y] = z.grid[y].slice(0, x) + 'L' + z.grid[y].slice(x + 1); };
      const loreAt = (z, key, x, y, ...rest) => { const [a, b] = freeAt(z, x, y); return lore(z, key, a, b, ...rest); };

      // ---------------------------------------------------------------- figures
      // Recumbent sphinx with a human head in the royal headcloth (nemes), on a plinth; about 3.6 m long. Proportions estimated.
      function sphinx(e, h, x, z, ang) {
        const s = carver(e, h, x, z, ang), st = h.St('#cdb38b'), lt = h.St('#d8c29c'), dk = h.St('#b09672'), nm = h.St('#c4a77e');
        s.brick(0, 0, 0, 3.7, .48, 1.34, dk); s.brick(0, .48, 0, 3.8, .09, 1.4, lt);
        const B = .57, body = (p, col = st, n = 9) => s.loft('x', p.map(([a, b, c, r1, r2]) => [a, B + b, c, r1, r2]), n, col);
        body([[-1.55, .32, 0, .16, .3], [-1.4, .44, 0, .34, .44], [-1.1, .5, 0, .44, .47], [-.6, .5, 0, .42, .43], [-.1, .5, 0, .42, .42], [.35, .54, 0, .47, .44], [.66, .56, 0, .48, .44], [.86, .5, 0, .34, .36], [.96, .44, 0, .16, .2]]);
        for (const f of [-1, 1]) {
          body([[-1.5, .3, f * .36, .2, .12], [-1.28, .43, f * .38, .38, .15], [-.98, .38, f * .38, .34, .15], [-.72, .22, f * .37, .2, .13], [-.5, .1, f * .36, .1, .11]], st, 7);   // haunch
          body([[-.55, .07, f * .42, .07, .1], [-.18, .06, f * .44, .06, .1], [-.05, .05, f * .43, .04, .08]], dk, 6);                                          // hind paw
          body([[.45, .3, f * .27, .22, .15], [.8, .2, f * .27, .15, .14], [1.2, .12, f * .27, .12, .13], [1.6, .11, f * .27, .11, .14], [1.78, .08, f * .27, .07, .12]], st, 7); // foreleg and paw
        }
        s.curl([[-1.58, B + .2, .25, .05], [-1.45, B + .07, .42, .045], [-1.05, B + .05, .5, .04], [-.62, B + .06, .48, .034]], st, 6);                              // tail
        s.loft('y', [[B + .5, .72, 0, .42, .44], [B + .9, .8, 0, .36, .4], [B + 1.1, .84, 0, .3, .34]], 9, st);                                                  // chest and neck
        s.loft('y', [[B + 1.02, .86, 0, .34, .48], [B + 1.24, .86, 0, .31, .44], [B + 1.44, .84, 0, .25, .36], [B + 1.57, .82, 0, .15, .24], [B + 1.62, .8, 0, .05, .08]], 10, nm, 0, true); // nemes
        for (const f of [-1, 1]) s.brick(1.02, B + .66, f * .27, .1, .5, .15, nm);                                                                              // lappets
        s.loft('x', [[.98, B + 1.25, 0, .17, .15], [1.1, B + 1.23, 0, .15, .13], [1.17, B + 1.2, 0, .09, .09]], 9, lt);                                          // face
        s.brick(1.1, B + .94, 0, .08, .2, .08, lt);                                                                                                               // beard
        s.curl([[1.08, B + 1.4, 0, .025], [1.16, B + 1.43, 0, .03], [1.18, B + 1.36, 0, .022]], lt, 5);                                                          // uraeus
      }
      // Seated statue of Sekhmet, lioness-headed, the sun disc on her head, the left hand holding an ankh; about 2.1 m high.
      function sekhmet(e, h, x, z, ang, k = 1, diadem = false) {
        const s = carver(e, h, x, z, ang), g = h.St('#45403b'), d = h.St('#37332f'), p = h.St('#57504a'), m = (v) => v * k;
        s.brick(m(-.1), 0, 0, m(1.02), m(.18), m(.68), d);                                      // base
        s.brick(m(-.24), m(.18), 0, m(.6), m(.68), m(.62), d);                                  // throne
        s.brick(m(.22), m(.18), 0, m(.3), m(.12), m(.5), g);                                    // footrest
        for (const f of [-1, 1]) {
          s.brick(m(.24), m(.3), f * m(.12), m(.18), m(.5), m(.18), g);                          // shins
          s.brick(m(.05), m(.74), f * m(.12), m(.5), m(.16), m(.19), g);                         // thighs
        }
        s.loft('y', [[m(.86), m(-.06), 0, m(.17), m(.22)], [m(1.12), m(-.06), 0, m(.15), m(.2)], [m(1.36), m(-.05), 0, m(.17), m(.24)]], 9, g);   // torso
        s.brick(m(.2), m(.88), m(.2), m(.32), m(.09), m(.1), g);                                // right forearm on the knee
        s.brick(m(.2), m(.88), m(-.2), m(.32), m(.09), m(.1), g);                               // left forearm
        s.brick(m(.38), m(.72), m(-.2), m(.04), m(.2), m(.1), p);                               // ankh, the shaft
        s.curl([[m(.38), m(.94), m(-.24), m(.02)], [m(.38), m(1.02), m(-.2), m(.02)], [m(.38), m(.94), m(-.16), m(.02)]], p, 5); // ankh, the loop
        s.loft('y', [[m(1.32), m(-.05), 0, m(.24), m(.3)], [m(1.58), m(-.03), 0, m(.24), m(.29)], [m(1.76), m(-.02), 0, m(.18), m(.22)], [m(1.84), 0, 0, m(.08), m(.1)]], 10, d); // wig
        s.loft('x', [[m(.1), m(1.56), 0, m(.12), m(.13)], [m(.24), m(1.52), 0, m(.09), m(.1)], [m(.31), m(1.5), 0, m(.05), m(.06)]], 8, g); // muzzle
        for (const f of [-1, 1]) s.brick(m(-.04), m(1.78), f * m(.16), m(.06), m(.1), m(.06), g);   // ears
        s.loft('x', [[m(-.04), m(2.06), 0, m(.18), m(.18)], [m(.03), m(2.06), 0, m(.18), m(.18)]], 12, p);   // sun disc
        s.curl([[m(.06), m(1.9), 0, m(.025)], [m(.1), m(1.96), 0, m(.03)], [m(.08), m(2.0), 0, m(.02)]], p, 5); // uraeus
        if (diadem) for (let i = -3; i <= 3; i++) s.curl([[m(.06), m(1.82), i * m(.06), m(.018)], [m(.09), m(1.88), i * m(.06), m(.02)]], p, 5);
      }
      // A king seated on a throne (the companion of the large Sekhmet in the second court of the temple of Mut).
      function seatedKing(e, h, x, z, ang, k = 1.5) {
        const s = carver(e, h, x, z, ang), g = h.St('#5a5048'), d = h.St('#463e37'), m = (v) => v * k;
        s.brick(m(-.1), 0, 0, m(1.02), m(.18), m(.68), d); s.brick(m(-.24), m(.18), 0, m(.6), m(.68), m(.62), d); s.brick(m(.22), m(.18), 0, m(.3), m(.12), m(.5), g);
        for (const f of [-1, 1]) { s.brick(m(.24), m(.3), f * m(.12), m(.18), m(.5), m(.18), g); s.brick(m(.05), m(.74), f * m(.12), m(.5), m(.16), m(.19), g); s.brick(m(.2), m(.88), f * m(.2), m(.32), m(.09), m(.1), g); }
        s.loft('y', [[m(.86), m(-.06), 0, m(.17), m(.24)], [m(1.12), m(-.06), 0, m(.15), m(.21)], [m(1.36), m(-.05), 0, m(.18), m(.27)]], 9, g);
        s.loft('y', [[m(1.3), m(-.04), 0, m(.2), m(.3)], [m(1.5), m(-.03), 0, m(.19), m(.27)], [m(1.66), m(-.02), 0, m(.13), m(.18)], [m(1.72), 0, 0, m(.05), m(.07)]], 10, d, 0, true); // nemes
        s.loft('x', [[m(.08), m(1.5), 0, m(.1), m(.09)], [m(.16), m(1.48), 0, m(.08), m(.07)]], 8, g);
      }
      // The king as Osiris, standing, the arms crossed on the breast (the statues of Thutmose I in the Wadjet hall).
      function osiride(e, h, x, z, ang) {
        const s = carver(e, h, x, z, ang), st = h.St('#cfb68e'), lt = h.St('#dcc6a0'), dk = h.St('#b49a73');
        s.brick(0, 0, 0, .9, .3, .8, dk);
        s.loft('y', [[.3, 0, 0, .3, .34], [1.6, 0, 0, .32, .4], [3.2, 0, 0, .36, .46], [3.9, 0, 0, .3, .38]], 10, st);      // mummiform body
        for (const f of [-1, 1]) s.brick(.3, 3.15, f * .12, .12, .14, .5, lt);                                               // crossed forearms
        s.loft('y', [[3.9, 0, 0, .2, .22], [4.35, 0, 0, .2, .22]], 9, lt);                                                   // head
        s.loft('y', [[4.3, -.02, 0, .22, .24], [4.75, -.02, 0, .16, .16], [5.05, -.02, 0, .08, .08], [5.12, -.02, 0, .03, .03]], 9, lt); // white crown
        s.brick(.22, 3.62, 0, .08, .26, .08, lt);                                                                             // beard
      }
      // an offering table of stone with bread, a jar and fruit; a bronze brazier on a stand
      function offering(e, h, x, z) {
        e.box(x, 0, z, .62, .38, .44, h.St('#c9b089'), h.we.ashlar); e.box(x, .38, z, .7, .05, .5, h.St('#d6c19c'), h.we.ashlar);
        e.prism(h.xi(x - .14, z, .08, 8), .43, .5, h.St('#b9874f'), h.we.pottery); e.prism(h.xi(x + .14, z + .06, .07, 8), .43, .62, h.St('#8d5a3a'), h.we.pottery);
        e.prism(h.xi(x + .05, z - .12, .06, 8), .43, .48, h.St('#7d8a3a'), h.we.foliage);
      }
      function brazier(e, h, x, z) {
        e.prism(h.xi(x, z, .07, 8), 0, .55, h.St('#6d5136'), h.we.wood); e.prism(h.xi(x, z, .2, 10), .55, .65, h.St('#8a6a3a'), h.we.pottery);
        e.prism(h.xi(x, z, .12, 8), .65, .7, h.St('#e08a3a'), h.we.pottery);
      }
      // a date palm leaning a little; height in tiles
      function palm(e, h, x, z, H, seed) {
        const lean = ((seed * 37) % 9 - 4) * .025, lz = ((seed * 53) % 9 - 4) * .02, trunk = h.St(seed % 2 ? '#8a6e4e' : '#7b6044'), N = 5;
        for (let i = 0; i < N; i++) e.prism(h.xi(x + lean * H * i / N, z + lz * H * i / N, .2 - i * .015, 6), H * i / N, H * (i + 1) / N + .02, trunk, h.we.wood);
        const tx = x + lean * H, tz = z + lz * H, ty = H, leaf = [h.St('#5f7d3a'), h.St('#506c31'), h.St('#6b8a42')];
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * Math.PI * 2 + seed, ca = Math.cos(a), sa = Math.sin(a), w = .26, R1 = 1.1, R2 = 2.1;
          const px = -sa * w, pz = ca * w, mid = [tx + ca * R1, ty + .35, tz + sa * R1], tip = [tx + ca * R2, ty - .55, tz + sa * R2], c = leaf[i % 3];
          e.quad([tx, ty, tz], [tx, ty, tz], [mid[0] + px, mid[1], mid[2] + pz], [mid[0] - px, mid[1], mid[2] - pz], c, h.we.foliage, [tx, ty - 1, tz]);
          e.quad([mid[0] - px, mid[1], mid[2] - pz], [mid[0] + px, mid[1], mid[2] + pz], tip, tip, c, h.we.foliage, [tx, ty - 1, tz]);
        }
        e.prism(h.xi(tx, tz, .28, 6), ty - .45, ty, h.St('#a8682c'), h.we.foliage);                                         // dates under the crown
      }
      // a mud-brick house: walls, a flat roof with a low parapet, a door
      function house(e, h, x, z, w, d, H, seed) {
        const mud = h.St(seed % 3 ? '#a98b66' : '#9d7f5c'), top = h.St('#b79a74');
        e.box(x, 0, z, w, H, d, mud, h.we.mudbrick); e.box(x, H, z, w + .12, .18, d + .12, top, h.we.mudbrick);
        e.box(x + w / 2 + .01, 0, z, .02, H * .55, .55, h.St('#3b2c20'), h.we.wood);
        if (seed % 4 === 0) { e.box(x - w / 4, H + .18, z - d / 4, w * .35, 1.1, d * .35, mud, h.we.mudbrick); }       // a pigeon tower on the roof
      }
      // a goose swimming
      function goose(e, h, x, z, ang, y) {
        const ca = Math.cos(ang), sa = Math.sin(ang), wht = h.St('#ecebe4'), bk = h.St('#d8823a');
        e.prism(h.xi(x, z, .13, 8), y, y + .1, wht, h.we.plaster);
        e.box(x + ca * .12, y + .08, z + sa * .12, .05, .2, .05, wht, h.we.plaster);
        e.box(x + ca * .18, y + .26, z + sa * .18, .08, .04, .04, bk, h.we.plaster);
      }

      // ---------------------------------------------------------------- the avenue of sphinxes
      const bscope = '背景の畑・ナツメヤシ・集落・ナイル川は、この参道の西にナイル、その向こうに西岸の山並みがあるという位置関係に従って描いたもので、個々の畑や家の位置に根拠はありません。山並みは、見かけの大きさを保ったまま実際より近くに置いた描き割りです。スフィンクスの形と大きさ（長さ約3.6 m）は推定です。';
      AV.forEach((z, k) => {
        z.openAir = true; z.noCut = true; z.alwaysLit = false;
        z.sphinxes = (z.trueColumns || []).filter(c => c[3] === 'sphinx');
        z.trueColumns = (z.trueColumns || []).filter(c => c[3] !== 'sphinx');
        z.siteScope = z.historyNote = (z.siteScope || '') + ' ' + bscope;
        const prev = TS[z.id], L = z.grid.length;
        TS[z.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [cx, cy, , , , dir] of zone.sphinxes) sphinx(e, h, cx - .5, cy - .5, dir > 0 ? 0 : Math.PI);
          // the verges, then fields in plots with ditches between them
          const soil = h.St('#b09068'), sand = h.St('#c8ae84');
          e.box(-4, -.06, L / 2, 8.2, .06, L + 180, sand, h.we.earth); e.box(17.5, -.06, L / 2, 8.2, .06, L + 180, sand, h.we.earth);
          const crops = ['#6f8f3c', '#7d9a45', '#a0a04c', '#8a7a52', '#5e8238', '#94a85a'];
          for (let y = -80; y < L + 80; y += 20) for (const [x0, x1] of [[-190, -8], [22, 240]]) for (let x = x0; x < x1; x += 22) {
            const n = Math.abs((x * 7 + y * 13 + k * 5) % crops.length);
            e.box(x + 10.5, -.05, y + 9.5, 21, .05, 19, h.St(crops[n]), h.we.earth);
          }
          e.box(-120, -.07, L / 2, 400, .03, L + 700, soil, h.we.earth);           // the ground under the plots and beyond them
          e.box(150, -.07, L / 2, 400, .03, L + 700, soil, h.we.earth);
          // the Nile, about 350 m west of the avenue, and the strip of the west bank
          e.box(-345, -.2, L / 2, 300, .05, L + 900, h.St('#4a7f86'), h.we.water);
          e.box(-560, -.08, L / 2, 130, .05, L + 900, h.St('#7e9446'), h.we.earth);
          e.box(-700, -.08, L / 2, 160, .05, L + 900, h.St('#cdb489'), h.we.earth);
          // the western hills (compressed): a ridge with a pyramid-shaped peak opposite the middle of the avenue
          const ridge = [], z0 = -700, z1 = L + 700, X = -700;
          for (let i = 0; i <= 24; i++) {
            const zz = z0 + (z1 - z0) * i / 24, t = (zz - L / 2) / 900;
            const hgt = 30 + 14 * Math.sin(i * 1.7) + 10 * Math.sin(i * .63) + 28 * Math.exp(-t * t * 6);
            ridge.push([X - 20 * Math.sin(i * .9), hgt, zz]);
          }
          const rock = [h.St('#c9a77a'), h.St('#bf9b6c'), h.St('#d3b385')];
          for (let i = 0; i < ridge.length - 1; i++) {
            const [ax, ay, az] = ridge[i], [bx, by, bz] = ridge[i + 1], c = rock[i % 3];
            e.quad([ax + 55, 0, az], [bx + 55, 0, bz], [bx, by, bz], [ax, ay, az], c, h.we.rock, [ax - 40, 0, az]);
            e.quad([ax, ay, az], [bx, by, bz], [bx - 60, 0, bz], [ax - 60, 0, az], c, h.we.rock, [ax + 40, 0, az]);
          }
          // low desert hills far to the east (also compressed)
          for (let i = 0; i < 12; i++) {
            const zz = -600 + i * (L + 1200) / 12, zn = -600 + (i + 1) * (L + 1200) / 12, hh = 9 + 5 * Math.sin(i * 2.1), hn = 9 + 5 * Math.sin((i + 1) * 2.1);
            e.quad([560, 0, zz], [560, 0, zn], [600, hn, zn], [600, hh, zz], h.St('#d1b88f'), h.we.rock, [700, 0, zz]);
          }
          // palms along the ditches and in groves; hamlets of mud-brick houses
          let seed = 11 + k * 101;
          const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
          for (let y = -40; y < L + 40; y += 7) for (const side of [-1, 1]) {
            if (rnd() < .55) palm(e, h, side < 0 ? -6 - rnd() * 3 : 19 + rnd() * 3, y + rnd() * 4, 6 + rnd() * 2.5, Math.floor(rnd() * 97));
          }
          for (let g = 0; g < 14; g++) {
            const gx = (g % 2 ? 1 : -1) * (40 + rnd() * 120) + (g % 2 ? 13 : 0), gy = rnd() * (L + 100) - 50;
            for (let i = 0; i < 6; i++) palm(e, h, gx + rnd() * 16 - 8, gy + rnd() * 16 - 8, 6 + rnd() * 3, Math.floor(rnd() * 97));
          }
          for (let v = 0; v < 4; v++) {
            const vx = v % 2 ? 60 + rnd() * 80 : -70 - rnd() * 70, vy = (v + .5) * L / 4 + rnd() * 30 - 15;
            for (let i = 0; i < 9; i++) house(e, h, vx + (i % 3) * 5.5 + rnd(), vy + Math.floor(i / 3) * 5 + rnd(), 3.6 + rnd() * 1.4, 3 + rnd(), 1.5 + rnd() * .8, i + v);
            for (let i = 0; i < 4; i++) palm(e, h, vx - 4 + rnd() * 22, vy - 4 + rnd() * 18, 6.5 + rnd() * 2, Math.floor(rnd() * 97));
          }
        };
      });
      if (AV.length === 3) {
        const [a0, a1, a2] = AV;
        loreAt(a1, 'landscape', 6, 230, 'stoneblock', '参道から見える景色', '参道の西には、畑とナツメヤシのあいだを抜けてナイル川が流れ、その向こうの西岸に山並みが見える。この地図の背景は位置関係を示す描き割りで、山は実際より近くに置いてある。参道の東も畑と集落が続く。', S.hmdb, '3世紀中葉の場面');
        talker(a0, 'farmer', 'ロバを引く農夫 ペトシリス（創作）', 'egyptian_priest', freeAt(a0, 5, 70), 'この道は畑へ出るのにちょうどいい。ただ、スフィンクスさまのあいだは日陰が少ないがね。',
          [['畑では何を作っている？', 'いまは麦と豆だ。水が引いたあとの土は黒くて柔らかい。'], ['この道はどこへ続く？', '北はムトの女神さまの神域、南はルクソールの神殿だ。端から端まで歩くと、ちょっとした散歩になる。']],
          {sex: 'm', skin: '#8a5a3c', hair: '#1c140e', hairStyle: 'short', beard: 'short', tunic: '#cdbb98', len: 'knee', belt: '#6b4a2a', props: ['staff']});
        talker(a2, 'trader', '南から来た商人 アポロス（創作）', 'greek_philosopher', freeAt(a2, 8, 330), 'ルクソールの神殿は、もうすぐ先だ。荷を下ろしたら、まず水を一杯もらうつもりさ。',
          [['何を運んでいる？', '亜麻の布と、壺に入れた油だ。神殿の人たちはどちらもよく使う。'], ['スフィンクスの数を数えた？', '途中でやめたよ。両側にずっと並んでいて、きりがない。']],
          {sex: 'm', skin: '#a47452', hair: '#2a1d14', hairStyle: 'short', beard: 'short', tunic: '#d9ccb0', len: 'knee', belt: '#7a5a34', mantle: {style: 'diag', color: '#6a5a44'}, props: ['basket']});
        challenger({id: 'site_avenue_guide', name: '参道の案内人 ペテアメヌフィス', role: '参道の由来を語る案内人（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
          label: '参道の試問', accolade: '祭りの道', type: '神殿の記録', playerType: '伝承', theme: 'ネクタネボの参道とオペトの祭り',
          intro: 'この道を歩くなら、誰が、何のために造った道かを知っていてほしい。',
          stance: '参道の長さとスフィンクスの数、北の端の羊頭のスフィンクス、オペト祭のアメンの旅を、記録にもとづいて述べる。',
          evidence: 'ルクソールの案内板（The Historical Marker Database）、『ネイチャー』163号（1949年）の記事。',
          sources: [S.hmdb, S.nature],
          look: {sex: 'm', skin: '#8e5e3e', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#efe8d6', len: 'ankle', belt: '#c9b27a', mantle: {style: 'diag', color: '#e6ddc6'}, props: ['staff']},
          questions: [
            {q: 'ムトの神域からルクソール神殿までのこの参道を造り直し、人頭のスフィンクスを並べた王は？', choices: ['ネクタネボ1世', 'ラメセス2世', 'アレクサンドロス大王'], answer: 0, hint: '第30王朝の王です。', explanation: 'ルクソールの案内板によれば、ネクタネボ1世が長さ2220 mの参道を造り直し、ムトの神殿からルクソールまで807体の人頭のスフィンクス（アンドロスフィンクス）を並べた。', label: 'The Historical Marker Database, Nectanebo I', speech: 'まず、この道を造り直した王を。', src: 0},
            {q: '案内板によれば、この参道の長さは？', choices: ['約2.2 km', '約200 m', '約22 km'], answer: 0, hint: '歩いて半時間ほどです。', explanation: '案内板は、参道の長さを2220 mとする。この地図では3枚の区間に分けて続けている。', label: 'The Historical Marker Database, Nectanebo I', speech: '次に、道の長さを。', src: 0},
            {q: 'カルナクのコンス神殿から南へ延びる、アメンヘテプ3世の参道のスフィンクスの頭は？', choices: ['牡羊の頭', '人の頭', '鷹の頭'], answer: 0, hint: 'アメンの聖獣です。', explanation: '『ネイチャー』（1949年）の記事は、コンス神殿から南へ延びるアメンヘテプ3世の羊頭のスフィンクスの参道に触れ、ネクタネボの人頭のスフィンクスがその線上に見つかったと伝える。', label: '『ネイチャー』163号（1949年）', speech: '北の端の像のことも聞こう。', src: 1},
            {q: '同じ記事によれば、オペト祭のとき、アメンはカルナクからルクソールへどのように運ばれた？', choices: ['川を舟で', 'この参道を車で', '地下の通路で'], answer: 0, hint: '神は聖舟に乗ります。', explanation: '記事は、年に一度のオペト祭にアメンがカルナクからルクソールへ川で運ばれたと述べる。ネクタネボの碑文は、王がアメンのためにこの道を造ったとする。', label: '『ネイチャー』163号（1949年）', speech: '最後に、祭りの日のアメンの旅を。', src: 1}],
          scene: {opening: '参道のまんなかで、杖を持った男が日陰を探していた。\n\n「案内人のペテアメヌフィスだ。この道の話なら、いくらでもしよう。」',
            choices: [{id: 'who', label: 'この道は誰が？', reply: '昔の王たちが代々手を入れてきた。いまの人の顔のスフィンクスを並べたのは、ネクタネボという王だ。', trust: 2},
              {id: 'fest', label: '祭りの日には？', reply: '昔は、アメンさまがルクソールへお出ましになった。神さまは舟で川を行かれたそうだ。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: 'よかろう。王の名、道の長さ、北の端の像、祭りの旅だ。', trust: 1}],
            closing: '四つ問おう。'}}, a1, freeAt(a1, 8, 190));
      }

      // ---------------------------------------------------------------- the temple of Mut
      if (mut) {
        const seats = [];
        for (let y = 7; y <= 28; y += 2) for (let x = 4; x <= 6; x++) if (mut.grid[y][x] === '.' && '#W'.includes(mut.grid[y][x - 1])) { seats.push([x, y, '+x']); break; }
        for (let y = 7; y <= 23; y += 2) for (let x = 40; x >= 37; x--) if (mut.grid[y][x] === '.' && '#W'.includes(mut.grid[y][x + 1] || '#')) { seats.push([x, y, '-x']); break; }
        for (let y = 46; y <= 54; y += 2) if (mut.grid[y][10] === '.') seats.push([10, y, '+x']);
        for (let x = 7; x <= 38; x += 2) if (mut.grid[2][x] === '.' && mut.grid[3][x] === '.' && '#W'.includes(mut.grid[1][x])) seats.push([x, 2, '+z']);
        const free = ([x, y]) => !(mut.furniture || []).some(f => Math.abs(f.x - x) + Math.abs(f.y - y) < 2) && !(mut.districtDoors || []).some(d => Math.abs(d.x - x) + Math.abs(d.y - y) < 3);
        mut.sekhmets = seats.filter(free); for (const [x, y] of mut.sekhmets) block(mut, x, y);
        const big = [[16, 36], [28, 36]].map(([x, y]) => freeAt(mut, x, y)); for (const [x, y] of big) block(mut, x, y); mut.bigPair = big;
        mut.offerings = [[18, 49], [27, 49]].map(([x, y]) => freeAt(mut, x, y)); for (const [x, y] of mut.offerings) block(mut, x, y);
        mut.braziers = [[19, 57], [26, 57]].map(([x, y]) => freeAt(mut, x, y));
        const prev = TS[mut.id];
        TS[mut.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [x, y, f] of zone.sekhmets) sekhmet(e, h, x, y, ANG[f]);
          sekhmet(e, h, zone.bigPair[0][0], zone.bigPair[0][1], ANG['+x'], 1.7, true);
          seatedKing(e, h, zone.bigPair[1][0], zone.bigPair[1][1], ANG['-x'], 1.6);
          for (const [x, y] of zone.offerings) offering(e, h, x, y);
          for (const [x, y] of zone.braziers) brazier(e, h, x, y);
        };
        loreAt(mut, 'sekhmets', 6, 12, 'stoneblock', 'セクメトの座像', 'ライオンの頭に日輪をいただく女神セクメトの座像が、壁ぎわに並ぶ。花崗閃緑岩でできた2 mを超える像で、アメンヘテプ3世が数多く作らせた。左手に生命のしるしアンクを持つ。この神域には約600体があったとされ、ほかの場所の像と合わせて730体を超えると考える人もいる。この地図では、壁ぎわに数十体を置いた。', S.mich, '前14世紀');
        loreAt(mut, 'erased', 10, 50, 'stoneblock', '削られ、刻み直された王名', 'セクメト像の玉座の銘文から、アマルナ時代にアメンヘテプ3世の名が組織的に削られ、第18王朝の終わりに丁寧に刻み直された。', S.arce, '前14世紀');
        loreAt(mut, 'pair', 22, 36, 'stoneblock', '第二中庭の二体の大きな像', '第二中庭の西側には、ウラエウスの冠をいただく大きなセクメト像、東側には王の座像が向かい合う。この地図の二体の形と大きさは推定である。', S.legacy, '新王国時代');
        talker(mut, 'bearer', '供え物を運ぶ女 セネト（創作）', 'oasis_healer', freeAt(mut, 14, 51), '女神さまのお庭は広いでしょう。セクメトさまの像の前を通るときは、みんな声を小さくするのよ。',
          [['この像は？', 'ライオンの頭のセクメトさま。ずっと昔の王さまが、たくさん作らせたと聞いているわ。左手に命のしるしを持っているでしょう。'], ['池はどこに？', '神殿の後ろよ。女神さまの池が、三方からぐるりと囲んでいるの。']],
          {sex: 'f', skin: '#9a6a4a', hair: '#15100b', hairStyle: 'long', beard: 'none', tunic: '#efe6d2', len: 'ankle', belt: '#b38b52', props: ['jar']});
        challenger({id: 'site_mut_priest', name: 'ムトの神官 パディムト', role: 'ムトの神殿に仕える神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 23,
          label: '神殿の試問', accolade: 'ムトの神域', type: '神殿の記録', playerType: '伝承', theme: 'ムトとイシェルとセクメトの像',
          intro: '女神さまの家に来たのなら、女神さまのことと、この像たちのことを知っていてほしい。',
          stance: 'ムトの家族、聖池イシェル、セクメト像の石と、像に刻まれた王名の扱いを、記録にもとづいて述べる。',
          evidence: 'ブルックリン美術館のムトの神域調査団の解説、ARCE の記事「セクメトの像」、ボストン美術館の所蔵品の解説。',
          sources: [S.brooklyn, S.arce, S.mfa],
          look: {sex: 'm', skin: '#8a5a3c', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#f2ecdc', len: 'ankle', belt: '#d2b878', mantle: {style: 'diag', color: '#c9a25a'}, props: ['scroll']},
          questions: [
            {q: 'ムトの夫と子は？', choices: ['アメンと、月の神コンス', 'オシリスと、ホルス', 'プタハと、ネフェルテム'], answer: 0, hint: 'カルナクの主神とその子です。', explanation: 'ブルックリン美術館の調査団の解説によれば、ムトはアメンの妻で、月の神コンスの母である。', label: 'Brooklyn Museum, Precinct of Mut', speech: 'まず、女神さまのご家族を。', src: 0},
            {q: '神殿を三方から囲む聖池イシェルは、どのような女神に特有の池とされる？', choices: ['「ラーの目」の女神', '書記の神', '冥界の王'], answer: 0, hint: '太陽の神の目にたとえられる女神です。', explanation: '同じ解説は、ムトの神殿を三方から囲む聖池イシェルを、「ラーの目」の女神に特有のものとする。', label: 'Brooklyn Museum, Precinct of Mut', speech: '次に、神殿の後ろの池を。', src: 0},
            {q: 'この神域に並ぶセクメトの座像は、何の石でできている？', choices: ['花崗閃緑岩', '石灰岩', '木に金箔を張ったもの'], answer: 0, hint: '黒っぽく硬い石です。', explanation: 'ARCE の記事とボストン美術館の解説によれば、アメンヘテプ3世の時代に作られた何百ものセクメト像は、花崗閃緑岩でできている。', label: 'ARCE, The Statues of Sekhmet', speech: '像の石のことも。', src: 1},
            {q: 'アマルナ時代、セクメト像の玉座に刻まれたアメンヘテプ3世の名はどう扱われた？', choices: ['削られ、第18王朝の終わりに刻み直された', 'アクエンアテンの名に彫り替えられたまま残った', 'はじめから王名は刻まれていなかった'], answer: 0, hint: '名は、いまも読めます。', explanation: 'ARCE の記事によれば、アマルナ時代に玉座の銘文からアメンヘテプ3世の名が組織的に削られ、第18王朝の終わりに丁寧に刻み直された。', label: 'ARCE, The Statues of Sekhmet', speech: '最後に、像に刻まれた王の名のことを。', src: 1}],
          scene: {opening: '第二中庭の柱のあいだで、白い亜麻の衣の神官が香を焚いていた。\n\n「ムトの神官、パディムトです。女神さまの家へようこそ。」',
            choices: [{id: 'mut', label: 'ムトはどんな女神ですか？', reply: '母なる女神です。アメンさまの妻で、月の神コンスさまの母でいらっしゃる。', trust: 2},
              {id: 'lions', label: 'ライオンの頭の像がたくさん……', reply: 'セクメトさまです。恐ろしい力をもつ女神で、ここではムトさまと深く結びついている。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: '四つお聞きします。女神さまのご家族、池、像の石、そして像に刻まれた名のことを。', trust: 1}],
            closing: '四つお聞きします。'}}, mut, freeAt(mut, 26, 37));
      }

      // ---------------------------------------------------------------- beyond the third pylon of Karnak
      if (kB) {
        kB.osirides = [];
        for (const x of [20, 24, 42, 46]) { if (kB.grid[84][x] === '.') kB.osirides.push([x, 84, '+z']); if (kB.grid[88][x] === '.') kB.osirides.push([x, 88, '-z']); }
        for (const [x, y] of kB.osirides) block(kB, x, y);
        kB.offerings = [[31, 77], [35, 77]].map(([x, y]) => freeAt(kB, x, y)); for (const [x, y] of kB.offerings) block(kB, x, y);
        kB.braziers = [[29, 77], [37, 77]].map(([x, y]) => freeAt(kB, x, y));
        kB.geese = [[86, 28, .3], [88, 30, 2.1], [91, 27, 4.0], [85, 33, 1.2], [93, 32, 5.3], [89, 35, .9]].filter(([x, y]) => kB.grid[y] && kB.grid[y][x] === '~');
        const prev = TS[kB.id];
        TS[kB.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [x, y, f] of zone.osirides) osiride(e, h, x, y, ANG[f]);
          for (const [x, y] of zone.offerings) offering(e, h, x, y);
          for (const [x, y] of zone.braziers) brazier(e, h, x, y);
          for (const [x, y, a] of zone.geese) goose(e, h, x, y, a, -.48);
        };
        loreAt(kB, 'offer', 33, 78, 'stoneblock', '舟の祠の前の供物台', '舟の祠の前に、パンと壺と果物を載せた供物台を置いた。日々の供物を並べる台の形は推定である。', S.bark, '3世紀中葉の場面');
        talker(kB, 'goosekeeper', '鵞鳥番 オンノフリス（創作）', 'egyptian_priest', freeAt(kB, 77, 33), 'アメンさまの鵞鳥だ。追いかけちゃいけないよ。',
          [['なぜ鵞鳥がここに？', 'アメンさまの聖なる鳥だからさ。祭りの日には、この池に聖舟も浮かぶ。'], ['池は大きい？', 'ぐるりと歩くと、ちょっとした散歩になる。朝の水面がいちばんきれいだ。']],
          {sex: 'm', skin: '#8a5a3c', hair: '#1c140e', hairStyle: 'short', beard: 'none', tunic: '#d8c9a6', len: 'knee', belt: '#6b4a2a', props: ['staff']});
        challenger({id: 'site_akhmenu_priest', name: 'アメンの神官 ハルシエシス', role: '祝祭殿に仕える神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 24,
          label: '神殿の試問', accolade: '第三塔門の奥', type: '神殿の記録', playerType: '伝承', theme: 'オベリスクと舟の祠と祝祭殿',
          intro: 'ここから奥は、神さまの家のいちばん古い部分だ。見てきたものを、言葉で確かめよう。',
          stance: 'オベリスク、花崗岩の舟の祠、トトメス3世の祝祭殿について、記録にもとづいて述べる。',
          evidence: 'Digital Karnak の解説。',
          sources: [S.t1, S.hat, S.bark, S.akh],
          look: {sex: 'm', skin: '#8e5e3e', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#f2ecdc', len: 'ankle', belt: '#d2b878', mantle: {style: 'diag', color: '#e9e2cf'}, props: ['scroll']},
          questions: [
            {q: 'トトメス1世のオベリスクのピラミディオン（頂の小さな四角錐）を覆っていたのは？', choices: ['琥珀金（エレクトラム）', '瑠璃', '銅'], answer: 0, hint: '金と銀の合金です。', explanation: 'Digital Karnak によれば、トトメス1世は当時の神殿の正門の前に一対のオベリスクを建て、そのピラミディオンは琥珀金で覆われていた。', label: 'Digital Karnak, Obelisks of Thutmose I', speech: 'まず、入口のオベリスクの頂を。', src: 0},
            {q: 'ハトシェプストの北のオベリスクの高さは？', choices: ['約30 m', '約8 m', '約60 m'], answer: 0, hint: 'いまも立っています。', explanation: 'Digital Karnak によれば、ワジェトの間のハトシェプストの北のオベリスクは高さ30 mで、いまも立つ。', label: 'Digital Karnak, Obelisks of Wadjet Hall', speech: '次に、女王のオベリスクを。', src: 1},
            {q: 'いま残る花崗岩の舟の祠を建てたのは？', choices: ['フィリッポス・アリダイオス', 'ラメセス2世', 'アウグストゥス'], answer: 0, hint: 'アレクサンドロス大王の異母兄弟です。', explanation: 'Digital Karnak によれば、いま残る二室の祠はフィリッポス・アリダイオス（前323〜前316年）が建てた。', label: 'Digital Karnak, Central Bark Shrine', speech: '神殿の中心の祠のことを。', src: 2},
            {q: 'トトメス3世の祝祭殿の中央の広間の柱は、何をかたどっている？', choices: ['持ち運びのできる天幕の柱', 'パピルスの束', 'ナツメヤシの幹'], answer: 0, hint: '遠征の陣営を思わせる形です。', explanation: 'Digital Karnak によれば、祝祭殿の中央の広間の屋根は、持ち運びのできる天幕の柱をかたどった2列の柱が支えた。', label: 'Digital Karnak, Akhmenu', speech: '最後に、いちばん奥の広間の柱を。', src: 3}],
          scene: {opening: '舟の祠の前で、神官が供物台の果物を並べ直していた。\n\n「アメンの神官、ハルシエシスだ。ここまで来た人には、少し話を聞いていく。」',
            choices: [{id: 'old', label: 'この奥はどれほど古いのですか？', reply: '中王国の祠があった場所だと言われている。そのあとの王たちが、塔門や広間を前へ前へと足していった。', trust: 2},
              {id: 'shrine', label: '祠には何が？', reply: 'アメンさまの聖舟が休まれる。祭りの日には、ここから舟が担ぎ出される。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: '四つ問おう。オベリスクを二つ、祠、そして祝祭殿のことだ。', trust: 1}],
            closing: '四つ問おう。'}}, kB, freeAt(kB, 33, 73));
      }
    }
    /*mh-thebes-furnish-end*/
