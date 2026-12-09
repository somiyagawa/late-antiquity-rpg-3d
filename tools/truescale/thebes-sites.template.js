    /*mh-thebes-true-scale*/
    // Luxor and Karnak at true scale (1 tile = 1.85 m), from the plans of the Description de l'Egypte (Antiquites III,
    // pl. 5 and 21), read by tools/truescale/thebes.py. Walls stand on whole tiles; columns, pillars and obelisks are
    // drawn at their places on the plan by MH_TRUE_SCALE[zone id], over tiles that are blocked ('L').
    {
      const DATA = /*DATA*/;
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const S = {
        lux: {title: 'Description de l’Égypte, Antiquités III, pl. 5: Louqsor, plan et coupe du palais (NYPL)', url: 'https://images.nypl.org/index.php?id=1268028&t=w'},
        kar: {title: 'Description de l’Égypte, Antiquités III, pl. 21: Karnak, plan du palais (NYPL)', url: 'https://images.nypl.org/index.php?id=1268044&t=w'},
        luxEgy: {title: 'エジプト観光・考古省「ルクソール神殿」', url: 'https://egymonuments.gov.eg/en/monuments/luxor-temple'},
        luxRome: {title: 'Luxor Temple (MusEd), The Roman occupation and fortress at Luxor Temple', url: 'https://luxortemple.mused.org/stories/130/the-roman-occupation-and-fortress-at-luxor-temple'},
        cols: {title: 'University of Memphis, Karnak Great Hypostyle Hall Project — The Great Columns', url: 'https://www.memphis.edu/hypostyle/tour_hall/great_columns.php'},
        paint: {title: 'エジプト観光考古省「カルナク大列柱室の修復」2022年8月号・15頁（第59・68柱）', url: 'https://www.mota.gov.eg/media/1gnnpogq/mota-newslatter-august-2022.pdf#page=15'},
        kiosk: {title: 'Digital Karnak, Taharqo Kiosk', url: 'https://digitalkarnak.ucsc.edu/taharqo-kiosk/'},
        sety2: {title: 'Digital Karnak, Sety II Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=4234'},
        r3: {title: 'Digital Karnak, Ramesses III Temple', url: 'https://digitalkarnak.ucsc.edu/?p=4219'},
        t1: {title: 'Digital Karnak, Obelisks of Thutmose I (page “Obelisks of Festival Hall East Pair”)', url: 'https://digitalkarnak.ucsc.edu/?p=3858'},
        t1fall: {title: 'Pharaoh.se, Obelisks (Karnak, the obelisks of Thutmose I)', url: 'https://pharaoh.se/obelisks'},
        wadjet: {title: 'Digital Karnak, Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=4295'},
        hat: {title: 'Digital Karnak, Obelisks of Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=3882'},
        bark: {title: 'Digital Karnak, Central Bark Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=3921'},
        akh: {title: 'Digital Karnak, Akhmenu', url: 'https://digitalkarnak.ucsc.edu/?p=703'},
        mk: {title: 'MIT Libraries Dome, Temple of Amun-Re; Festival Hall of Thutmose III', url: 'https://dome.mit.edu/handle/1721.3/117204'},
        lake: {title: 'Digital Karnak, Sacred Lake', url: 'https://digitalkarnak.ucsc.edu/sacred-lake/'},
        bg: {title: 'M. Benson and J. Gourlay, The Temple of Mut in Asher (London 1899), plan facing p. 36 (Internet Archive)', url: 'https://archive.org/details/templeofmutinash00bens/page/n66'},
        hmdb: {title: 'The Historical Marker Database, Nectanebo I (Luxor)', url: 'https://www.hmdb.org/m.asp?m=288460'},
        basins: {title: 'Presidency of the Arab Republic of Egypt, the opening of the Rams Road (25 November 2021)', url: 'https://www.presidency.eg/en/المشاريع-القومية/افتتاح-طريق-الكباش-25112021/'},
        nature: {title: 'Nature 163, 630 (1949), Avenue of Human-headed Sphinxes at Luxor', url: 'https://www.nature.com/articles/163630c0'},
        roman: {title: 'The Art Newspaper, Egypt’s ancient road of 1,000 sphinxes unveiled (25 November 2021)', url: 'https://www.theartnewspaper.com/2021/11/25/egypts-ancient-road-of-1000-sphinxes-unveiled-in-spectacular-ceremony'}
      };
      // the nearest free floor tile to (x, y): walkable, nothing standing on it, not in a passage one tile wide
      const spot = (z, x, y) => {
        const free = (a, b) => z.grid[b] && z.grid[b][a] === '.' && !(z.furniture || []).some(f => f.x === a && f.y === b) && !(z.npcs || []).some(n => n.x === a && n.y === b);
        const open = (a, b) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([p, q]) => z.grid[b + q] && '.LO'.includes(z.grid[b + q][a + p])).length >= 3;
        for (let r = 0; r < 12; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (free(x + dx, y + dy) && open(x + dx, y + dy)) return [x + dx, y + dy];
        }
        return [x, y];
      };
      const at = (z, key, x, y, ...rest) => { const [a, b] = spot(z, x, y); return lore(z, key, a, b, ...rest); };
      const put = (from, to, id, x, y) => { const list = from.furniture || [], k = list.findIndex(f => f.id === id); if (k < 0) return null; const [f] = list.splice(k, 1); [f.x, f.y] = spot(to, x, y); to.furniture.push(f); return f; };
      const putNpc = (from, to, id, x, y) => { const k = from.npcs.findIndex(n => n.id === id); if (k < 0) return; const [n] = from.npcs.splice(k, 1); [n.x, n.y] = spot(to, x, y); to.npcs.push(n); const b = HISTORICAL_BOSSES.find(h => h.trainerId === id); if (b) { b.zoneId = to.id; b.preferred = [n.x, n.y]; } };

      // columns, pillars and obelisks at their places on the plan. A support is [x, y, diameter in m, kind, height in
      // tiles]; x and y are in tiles, continuous (tile i covers i..i+1; its centre is drawn at i).
      const supports = (e, z, h) => {
        const stone = h.St('#cfb68e'), pale = h.St('#dcc6a0'), shade = h.St('#b49a73'), granite = h.St('#b07a6a'), M = h.we.ashlar, TAU = Math.PI * 2;
        // a ring of faces between radius r0 at height y0 and radius r1 at height y1 (a frustum without lids)
        const band = (x, zz, r0, r1, y0, y1, col, n = 14) => {
          for (let k = 0; k < n; k++) {
            const a = k * TAU / n, b = (k + 1) * TAU / n, p = (t, r, yy) => [x + Math.cos(t) * r, yy, zz + Math.sin(t) * r];
            e.quad(p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1), col, M, [x, (y0 + y1) / 2, zz]);
          }
        };
        const profile = (x, zz, base, rings, col) => { for (let i = 1; i < rings.length; i++) band(x, zz, rings[i - 1][1], rings[i][1], base + rings[i - 1][0], base + rings[i][0], col); };
        // four faces of a tapering square shaft, from half-width w0 at y0 to w1 at y1
        const taper = (x, zz, w0, w1, y0, y1, col) => {
          const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
          for (let i = 0; i < 4; i++) {
            const [a, b] = [c[i], c[(i + 1) % 4]];
            e.quad([x + a[0] * w0, y0, zz + a[1] * w0], [x + b[0] * w0, y0, zz + b[1] * w0], [x + b[0] * w1, y1, zz + b[1] * w1], [x + a[0] * w1, y1, zz + a[1] * w1], col, M, [x, (y0 + y1) / 2, zz]);
          }
        };
        const axis = z.supportAxis || null;
        for (const [cx, cy, d, kind, H, dir] of z.trueColumns || []) {
          const x = cx - .5, zz = cy - .5, r = d / 1.85 / 2;
          if (kind === 'sphinx') {
            // a lion lying on its pedestal, its human head (in the royal headcloth) toward the road
            e.box(x, 0, zz, 1.75, .32, .82, shade, M);
            e.box(x - dir * .12, .32, zz, 1.28, .4, .56, stone, M);
            e.box(x + dir * .55, .32, zz, .5, .66, .56, stone, M);
            e.box(x + dir * .6, .98, zz, .36, .34, .44, pale, M);
            e.box(x + dir * .5, .9, zz, .22, .3, .6, pale, M);
            continue;
          }
          if (kind === 'basin') {
            // a round flower bed between two sphinxes
            e.prism(h.xi(x, zz, .42, 12), 0, .24, shade, M);
            e.prism(h.xi(x, zz, .34, 12), .24, .3, h.St('#5f7d3f'), M);
            continue;
          }
          if (kind === 'obelisk' || kind === 'base') {
            const w = d / 1.85 / 2;
            e.box(x, 0, zz, w * 2 + .5, .4, w * 2 + .5, shade, M);
            if (kind === 'base') { e.box(x, .4, zz, w * 2, .35, w * 2, granite, h.we.granite || M); continue; }
            const top = .4 + H * .9;
            taper(x, zz, w, w * .66, .4, top, granite);
            taper(x, zz, w * .66, .01, top, .4 + H, granite);
            continue;
          }
          if (kind === 'pillar' || kind === 'osiride') {
            e.box(x, 0, zz, r * 2, H, r * 2, stone, M);
            e.box(x, H, zz, r * 2 + .12, .14, r * 2 + .12, pale, M);
            if (kind === 'osiride' && axis) {
              // the king as Osiris against the face of the pillar that looks to the middle of the court
              const s = Math.sign(axis[1] - zz) || 1, fz = zz + s * (r + .17), bh = H * .78;
              e.box(x, .1, fz, r * 1.3, bh - .1, .3, pale, M);
              e.box(x, bh, fz, r * .7, .34, .26, pale, M);
              e.box(x, 0, fz, r * 1.5, .1, .4, shade, M);
            }
            continue;
          }
          // round columns: a base, the shaft, the capital and the abacus
          const capH = Math.min(H * .2, r * 1.5), spring = H - capH - .1;
          e.prism(h.xi(x, zz, r * 1.22, 14), 0, .14, shade, M);
          if (kind === 'tent') {
            // the tent-pole columns of Thutmose III: the shaft widens upward, the capital is a bell turned upside down
            band(x, zz, r * .82, r, .14, spring, stone);
            profile(x, zz, spring, [[0, r * 1.3], [capH * .35, r * 1.2], [capH * .8, r * .95], [capH, r * .9]], pale);
          } else if (kind === 'open') {
            e.prism(h.xi(x, zz, r, 14), .14, spring, stone, M);
            profile(x, zz, spring, [[0, r * .98], [capH * .2, r * 1.02], [capH * .5, r * 1.3], [capH * .8, r * 1.62], [capH, r * 1.72]], pale);
          } else {
            e.prism(h.xi(x, zz, r, 14), .14, spring, stone, M);
            profile(x, zz, spring, [[0, r * .98], [capH * .3, r * 1.12], [capH * .65, r * 1.08], [capH * .9, r * .82], [capH, r * .74]], pale);
          }
          const ab = kind === 'open' ? r * 1.2 : r * 1.5;
          e.box(x, spring + capH, zz, ab, .1, ab, shade, M);
        }
        // the low screen walls between the columns of the kiosk of Taharqa
        for (const [x0, y0, x1, y1] of z.screenWalls || []) e.box((x0 + x1) / 2 - .5, 0, (y0 + y1) / 2 - .5, Math.max(.3, Math.abs(x1 - x0)), 1.2, Math.max(.3, Math.abs(y1 - y0)), stone, M);
      };

      // ------------------------------------------------ Luxor: the whole temple, from the pylon of Rameses II to the rooms of Amenhotep III
      const lux = INTERIOR_ZONES.luxor_colonnade, luxOut = OVERWORLD_ZONES.luxor_temple;
      if (lux && luxOut) {
        const scope = '壁と柱の位置は、『エジプト誌』古代篇第3巻図版5の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。図版に描かれていない部分（当時埋もれていた部分）は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。';
        Object.assign(lux, {grid: DATA.luxor.rows.slice(), trueScale: true, trueColumns: DATA.luxor.columns, title: 'ルクソール神殿 — 神殿の内部', shortTitle: 'ルクソール神殿 — 神殿の内部', sub: '平面図から起こした実寸の神殿',
          hint: '塔門の門から奥の部屋まで歩けます。ラメセス2世の中庭、アメンヘテプ3世の列柱廊と中庭、列柱室、奥の部屋の順に並びます。画面の上は南です。塔門の門から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 3.3, wallH: 3.6, camPitch: .9, camDist: 13.5, exitLook: {v: 'door'}, mergeWalls: true});
        TS.luxor_colonnade = supports;
        for (const d of luxOut.districtDoors || []) if (d.target === lux.id) d.spawn = {x: 19, y: 137};   // in the gate of the pylon
        put(lux, lux, 'luxor_colonnade_opet', 22, 86); put(lux, lux, 'luxor_colonnade_sphinx', 24, 129); put(lux, lux, 'luxor_colonnade_later', 27, 28);
        put(lux, lux, 'luxor_colonnade_obj_1_9', 22, 75); put(lux, lux, 'luxor_colonnade_obj_14_9', 32, 75);
        putNpc(lux, lux, 'npc_site_luxor_scribe', 28, 46);
        at(lux, 'trueplan', 15, 133, 'stoneblock', '実寸の平面', 'この神殿の中は、『エジプト誌』古代篇第3巻図版5の平面図から、1マス1.85 mで写し取っている。アメンヘテプ3世の神殿の軸がまっすぐになるように図を回したので、ラメセス2世の中庭と塔門は、実際と同じく少し斜めに見える。図版はフランスの調査団（1798〜1801年）の時の姿で、当時埋もれていた部分は描かれていない。', S.lux, '前14〜前13世紀の建物・1799年ごろの図');
        at(lux, 'r2court', 20, 116, 'columnbase', 'ラメセス2世の中庭', '塔門をくぐると、ラメセス2世の中庭に出る。図版では、四方を二列の柱が囲む。中庭と塔門は、奥のアメンヘテプ3世の神殿とは別の軸に立ち、北の端が東へ振れている。', S.lux, '前13世紀');
        at(lux, 'suncourt', 24, 56, 'columnbase', 'アメンヘテプ3世の中庭', '列柱廊の奥は、アメンヘテプ3世の中庭。図版では東西の両側に二列ずつ柱が並び、列柱廊の側は厚い壁として描かれ、中央に門がある。', S.lux, '前14世紀');
        at(lux, 'hypostyle', 26, 33, 'columnbase', '列柱室', '中庭の奥の列柱室には、図版では8本ずつ4列、32本の柱が立つ。その奥に、小さな部屋が並ぶ神殿の奥の部分が続く。', S.lux, '前14世紀');
        at(lux, 'cult', 27, 29, 'relief', 'のちの皇帝崇拝の間', '列柱室の奥のこの部屋は、ディオクレティアヌスが296/297年の反乱を鎮めたのち、ここに駐屯したローマ軍によって皇帝崇拝の間に改められた。8本の柱が取り払われ、奥の大きな戸口はふさがれて丸天井の壁龕になった。アッダーの時代より後のことで、図版はその後の姿を描くため柱がない。この地図では、奥へ通じる戸口だけを3世紀の姿に戻してある。柱の位置は分からないので立てていない。', S.luxRome, '3世紀末〜4世紀（アッダーの時代より後）');
      }

      // ------------------------------------------------ Karnak: the first court and the hypostyle hall; the temple beyond the third pylon
      const kA = INTERIOR_ZONES.karnak_hypostyle, karOut = OVERWORLD_ZONES.karnak_amun;
      if (kA && karOut) {
        const scope = '壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。';
        Object.assign(kA, {grid: DATA.karnakA.rows.slice(), trueScale: true, trueColumns: DATA.karnakA.columns, title: 'カルナク — 第一中庭と大列柱室', shortTitle: 'カルナク — 第一中庭と大列柱室', sub: '平面図から起こした実寸の神殿',
          hint: '第一塔門の門から入ると第一中庭。南にラメセス3世の神殿、北西の隅にセティ2世の祠、中央にタハルカのキオスクがあります。第二塔門の奥が大列柱室。第三塔門の通路の奥の扉から、さらに奥へ進めます。画面の上は東です。第一塔門の門から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 4.4, wallH: 4.6, camPitch: .9, camDist: 14, exitLook: {v: 'door'}, districtDoors: [], mergeWalls: true,
          supportAxis: [0, 59.5], screenWalls: DATA.karnakA.screens});
        TS.karnak_hypostyle = supports;
        for (const d of karOut.districtDoors || []) if (d.target === kA.id) d.spawn = {x: 33, y: 93};   // in the gate of the first pylon
        const kB = {id: 'karnak_inner', parentZone: kA.id, parentCity: kA.parentCity, cityNodeId: kA.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          title: 'カルナク — 第三塔門の奥', shortTitle: 'カルナク — 第三塔門の奥', sub: '平面図から起こした実寸の神殿', badgeType: kA.badgeType, theme: kA.theme, grid: DATA.karnakB.rows.slice(), trueColumns: DATA.karnakB.columns,
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.2, wallH: 3.4, camPitch: .9, camDist: 14, exitLook: {}, districtDoors: [], mergeWalls: true,
          hint: '第三塔門の奥。オベリスクの立つ中庭、塔門のあいだの広間、花崗岩の舟の祠、中王国時代の中庭の跡と続き、いちばん奥がトトメス3世の祝祭殿です。南（画面の右）に聖池があります。第三塔門の通路の扉から大列柱室へ戻れます。画面の上は東です。',
          siteScope: scope, historyNote: scope, loreKind: kA.loreKind, siteArtwork: null};
        INTERIOR_ZONES[kB.id] = kB; report.zones.push(kB.id);
        TS.karnak_inner = supports;
        for (const x of [32, 33, 34]) kA.districtDoors.push({x, y: 0, target: kB.id, title: '第三塔門の奥へ', label: '扉を抜けて奥へ進む', spawn: {x: 33, y: 101}});
        for (const x of [31, 32, 33, 34]) kB.districtDoors.push({x, y: 111, target: kA.id, title: '大列柱室へ戻る', label: '扉を抜けて大列柱室へ戻る', spawn: {x: 33, y: 10}});
        // what stood in the room of the earlier map goes to its place in the hall
        const paint = put(kA, kA, 'karnak_hypostyle_capPaint', 24, 30);
        if (paint && paint.lore) paint.lore.description = '柱にはもと彩色があった。第59・68柱の修復記録には、赤い日輪や黄地の王名枠が見える。この地図では、色の残り方が柱ごとに分からないため、柱を石の色のままにしてある。';
        put(kA, kA, 'karnak_hypostyle_clerestory', 32, 27); put(kA, kA, 'karnak_hypostyle_sety', 12, 12);
        put(kA, kA, 'karnak_hypostyle_obj_1_9', 29, 35); put(kA, kA, 'karnak_hypostyle_obj_14_9', 36, 35);
        putNpc(kA, kA, 'npc_site_karnak_priest', 32, 17);
        at(kA, 'trueplan', 36, 86, 'stoneblock', '実寸の平面', 'カルナクの第一塔門から第三塔門までを、『エジプト誌』古代篇第3巻図版21の平面図から1マス1.85 mで写し取っている。図版はフランスの調査団（1798〜1801年）の時の姿。第三塔門の奥は、塔門の通路の先の扉から別の地図に続く。', S.kar, '前13〜前4世紀の建物・1799年ごろの図');
        at(kA, 'columns', 31, 22, 'columnbase', '134本の柱', '大列柱室の中央の通路の両側に立つ12本は、高さ20 mを超え、開いたパピルスの柱頭をもつ。その両側の122本は、つぼみの形の柱頭の低い柱。この地図の柱は、図版に描かれた位置に立てた。', S.cols, '前13世紀');
        at(kA, 'kiosk', 33, 70, 'columnbase', 'タハルカのキオスク', 'Digital Karnak によれば、柱は10本（5本ずつ2列）、直径2.99 m、高さ21 m。建物は幅20.5 m、奥行き29 mで、柱のあいだは低い仕切り壁でつながれていた。『エジプト誌』の図は1列に6本を描くが、この地図では列の位置だけを図からとり、柱の数と間隔は Digital Karnak に従った。', S.kiosk, '前7世紀');
        at(kA, 'sety2', 14, 80, 'stoneblock', 'セティ2世の舟の祠', '三つの部屋に、ムト（西）・アメン（中央）・コンス（東）の聖舟を、祭りの行列のあいだ休ませた。入口は南の面にある。のちにシェションク1世の中庭ができて、神域の中に取り込まれた。', S.sety2, '前12世紀');
        at(kA, 'r3', 60, 59, 'columnbase', 'ラメセス3世の舟の神殿', '第一中庭の南に、小さな塔門を中庭へ向けて立つ。幅27.5 m、奥行き60.5 m。前庭の柱16本には王の像が立ち、前室と列柱室を経て奥の部屋へ続く。のちのシェションク1世の中庭に囲まれた。', S.r3, '前12世紀');
        // beyond the third pylon
        at(kB, 'trueplan', 33, 99, 'stoneblock', '第三塔門の奥', '第三塔門の奥から東の端までを、同じ図版21から写した。塔門と中庭が続き、花崗岩の舟の祠、中王国時代の中庭の跡、いちばん奥にトトメス3世の祝祭殿がある。', S.kar, '前20〜前4世紀の建物・1799年ごろの図');
        at(kB, 't1', 37, 98, 'stoneblock', 'トトメス1世のオベリスク', 'トトメス1世は、当時の神殿の西の正門の前に一対のオベリスクを建てた。ピラミディオンは琥珀金（エレクトラム）で覆われていた。いまは南の1本だけが立つ。', S.t1, '前16世紀');
        at(kB, 't1fall', 28, 98, 'stoneblock', '倒れた北のオベリスク', 'トトメス1世の北のオベリスクは18世紀に倒れた。1730年代にカルナクを訪れたポコックは、2本とも立っているのを見ている。そのためこの地図では、3世紀の姿として2本とも立てている。', S.t1fall, '前16世紀・18世紀に倒壊');
        at(kB, 'wadjet', 22, 86, 'columnbase', 'ワジェトの間', 'トトメス1世が第四塔門と第五塔門のあいだに造った広間で、幅75 m、奥行き14 m。トトメス1世の大きな砂岩の像が並ぶ。ハトシェプストは石の柱を金箔を張った木のパピルス柱に替え、トトメス3世がふたたび石の柱と屋根にした。ラメセス朝の碑文によれば、王の戴冠と王位更新祭に使われた。', S.wadjet, '前16〜前15世紀');
        at(kB, 'hat', 30, 86, 'stoneblock', 'ハトシェプストのオベリスク', '北の1本は高さ30 mで、いまも立つ。南の1本は倒れ、上の部分が聖池のほとりに置かれている。倒れた時期をこの地図では確かめられなかったので、南は台座だけを置いた。トトメス3世はのちに広間に門を造り、オベリスクの下の部分を石の壁で囲んだ。', S.hat, '前15世紀');
        at(kB, 'bark', 33, 69, 'stoneblock', '花崗岩の舟の祠', 'ハトシェプストの時代から、アメンの聖舟の祠は神殿の中心のこの場所にあった。いま残る二室の祠はフィリッポス・アリダイオス（前323〜前316年）が建てたもので、幅6.34 m、奥行き17.83 m。王は碑文で、トトメス3世の祠を忠実に写したと述べている。', S.bark, '前4世紀');
        at(kB, 'mk', 33, 45, 'stoneblock', '中王国時代の中庭の跡', '舟の祠と祝祭殿のあいだの空地には、もとの中王国時代の祠や神殿があったと考えられている。図版でもほとんど何も描かれていない。', S.mk, '前20世紀ごろ');
        at(kB, 'akh', 32, 19, 'columnbase', 'トトメス3世の祝祭殿', '幅77.5 m、奥行き40 mの建物。中央の広間の屋根は、持ち運びのできる天幕の柱をかたどった2列の柱が支えた。入口の北の小部屋には61人の王の祖先を描いた「祖先の間」、奥には4本のパピルス柱の「植物の間」がある。', S.akh, '前15世紀');
      }

      // ------------------------------------------------ the sacred lake, the temple of Mut and the avenue of sphinxes
      const kIn = INTERIOR_ZONES.karnak_inner, kOut2 = OVERWORLD_ZONES.karnak_amun, lOut2 = OVERWORLD_ZONES.luxor_temple;
      if (kIn) at(kIn, 'lake', 76, 30, 'stoneblock', 'カルナクの聖池', 'トトメス3世が掘らせた聖池で、長さ128 m、幅83 m。祭りには聖舟の船団が浮かび、ふだんはアメンの鵞鳥が泳いだ。北にはタハルカの建物と水位計、西にトトの小さな礼拝堂、東には第22王朝からプトレマイオス朝までの役所の建物、南には倉庫と鳥小屋があった。池の位置はカルナクの全体図（『エジプト誌』古代篇第3巻図版16）から読んだ。', S.lake, '前15世紀');
      // a gate on the edge of a 16 x 11 site map: an edge tile (rock or ground) whose inner neighbour is walkable, nearest
      // the middle of that edge and away from the exits already there; it becomes a path tile
      const edgeDoor = (z, side, target, title, label, spawn) => {
        const H = z.grid.length, W = z.grid[0].length, walk = c => '.:,_'.includes(c);
        const cand = side === 'right' ? [...Array(H).keys()].map(y => [W - 1, y, W - 2, y]) : [...Array(W).keys()].map(x => [x, H - 1, x, H - 2]);
        const mid = side === 'right' ? (H - 1) / 2 + 1 : W - 4;
        cand.sort((p, q) => Math.abs((side === 'right' ? p[1] : p[0]) - mid) - Math.abs((side === 'right' ? q[1] : q[0]) - mid));
        const p = cand.find(([x, y, ix, iy]) => walk(z.grid[iy][ix]) && !'v^<>'.includes(z.grid[y][x]) && !(z.districtDoors || []).some(d => d.x === x && d.y === y) && !(z.furniture || []).some(f => (f.x === x && f.y === y) || (f.x === ix && f.y === iy)) && !(z.npcs || []).some(n => n.x === ix && n.y === iy));
        if (!p) return null;
        const [x, y] = p; z.grid[y] = z.grid[y].slice(0, x) + ':' + z.grid[y].slice(x + 1);
        z.districtDoors = z.districtDoors || []; z.districtDoors.push({x, y, target, title, label, spawn, edgeSide: side, edgeGate: true}); return p;
      };
      if (kOut2 && lOut2) {
        const mscope = '壁と柱の位置は、ベンソンとグーレイ『アシェルのムト神殿』（1899年）の平面図を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。当時まだ掘られていなかった壁は描かれていません。柱の形と高さは推定です。神官・会話・試問は学習用の創作です。';
        const rows = DATA.mut.rows.slice(), last = rows.length - 1;
        rows[last] = [...rows[last]].map((c, x) => (x >= 21 && x <= 24) || (x >= 38 && x <= 41) ? '#' : c).join('');
        const mut = {id: 'mut_temple', parentZone: kOut2.id, parentCity: kOut2.parentCity, cityNodeId: kOut2.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mergeWalls: true, mapUp: 180,
          title: 'ムトの神域 — ムト神殿', shortTitle: 'ムトの神域 — ムト神殿', sub: '平面図から起こした実寸の神殿', badgeType: 'ムトの神域', theme: kOut2.theme || 'egypt_delta', grid: rows,
          trueColumns: DATA.mut.columns.map(([x, y, d, sq]) => [x, y, d, sq ? 'pillar' : 'bud', sq ? 1.6 : 2.6]),
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 2.6, wallH: 3.0, camPitch: .9, camDist: 13, exitLook: {v: 'door'}, districtDoors: [],
          hint: '第一塔門から前庭に入り、第二塔門の奥に柱の中庭と列柱室、その奥に聖所が並びます。神殿の裏を三方から聖池イシェルが囲みます。下の門からカルナクへ戻れます。右下の扉から、ルクソールへのスフィンクス参道に出られます。画面の上は南です。',
          siteScope: mscope, historyNote: mscope, loreKind: '神殿の記録', siteArtwork: null};
        INTERIOR_ZONES[mut.id] = mut; report.zones.push(mut.id); TS[mut.id] = supports;
        const kd = edgeDoor(kOut2, 'right', mut.id, 'ムトの神域', 'ムトの神域へ南へ進む', {x: 22, y: 63});
        // the gate of the first pylon leads back to the door in the precinct wall of Karnak, whichever way the player came in
        if (kd) for (const x of [21, 22, 23, 24]) mut.districtDoors.push({x, y: last, target: kOut2.id, title: 'カルナク', label: 'カルナクへ戻る', spawn: {x: kd[0] - 1, y: kd[1]}});
        at(mut, 'mut', 25, 58, 'stoneblock', 'アシェルのムト神殿', 'アメンの妻ムトの神殿。神殿の裏を、三日月形の聖池イシェルが三方から囲む。この地図は、ベンソンとグーレイが発掘して1899年に公刊した平面図から起こした。前庭、柱の中庭、列柱室、聖所の順に並ぶ。', S.bg, '新王国時代〜プトレマイオス朝');
        at(mut, 'sekhmet', 20, 3, 'stoneblock', 'セクメト像の回廊', 'ベンソンとグーレイの平面図は、神殿の脇の外側の通路を「セクメト像の回廊」と記す。ここから、ライオンの頭をもつ女神セクメトの花崗岩の座像が数多く見つかった。', S.bg, '新王国時代の像');
        at(mut, 'isheru', 2, 32, 'stoneblock', '聖池イシェル', '神殿の裏を三方から囲む三日月形の池。平面図では、神殿の奥の祠から階段が池へ下りている。', S.bg, '新王国時代');
        at(mut, 'ptolemaic', 22, 1, 'relief', '奥の祠', '聖所の奥、池へ下りる階段の手前に、プトレマイオス朝の三つの小部屋の祠がある。平面図には、タハルカの部屋や、第二塔門に接するプトレマイオス7世の部屋も記されている。', S.bg, 'プトレマイオス朝');
        // the avenue: three maps of 400 rows (740 m each), 2220 m in all; sphinxes on both sides every three tiles
        const AV = 400, ascope = '参道の長さ（ムトの神域からルクソールまで2220 m）とスフィンクスの数（807体）はルクソールの案内板の数字に従い、3枚の地図に1マス1.85 mで続けて並べました。道筋の曲がりは省いてまっすぐにし、道幅と像の間隔（約5.5 m）は推定です。';
        const names = ['ムトの神域側', '中ほど', 'ルクソール側'], av = [];
        for (let k = 0; k < 3; k++) {
          const g = []; for (let y = 0; y < AV; y++) g.push('M.LL......LL.M');
          g[0] = g[AV - 1] = 'M.LL######LL.M';
          const cols = [];
          for (let y = 1; y < AV - 1; y++) {
            if (y % 3 === 1) cols.push([3, y + .5, 1, 'sphinx', 1, 1], [11, y + .5, 1, 'sphinx', 1, -1]);
            if (y % 3 === 0) cols.push([3, y + .5, .8, 'basin', .3], [11, y + .5, .8, 'basin', .3]);
          }
          const z = {id: 'thebes_dromos_' + (k + 1), parentZone: mut.id, parentCity: kOut2.parentCity, cityNodeId: kOut2.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mapUp: null,
            title: 'スフィンクス参道（' + names[k] + '）', shortTitle: 'スフィンクス参道（' + names[k] + '）', sub: 'カルナクとルクソールを結ぶ祭りの道', badgeType: 'スフィンクス参道', theme: kOut2.theme || 'egypt_delta', grid: g, trueColumns: cols,
            landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 1, wallH: .6, camPitch: .9, camDist: 12, exitLook: {}, districtDoors: [],
            hint: '上の端はムトの神域の側、下の端はルクソール神殿の側です。端の扉で次の区間へ進めます。', siteScope: ascope, historyNote: ascope, loreKind: '神殿の記録', siteArtwork: null};
          INTERIOR_ZONES[z.id] = z; report.zones.push(z.id); TS[z.id] = supports; av.push(z);
        }
        const link = (z, y, target, title, label, spawn) => { for (const x of [4, 5, 6, 7, 8, 9]) z.districtDoors.push({x, y, target, title, label, spawn}); };
        link(av[0], 0, mut.id, 'ムトの神域', 'ムトの神域へ戻る', {x: 39, y: 63});
        for (const x of [38, 39, 40, 41]) mut.districtDoors.push({x, y: last, target: av[0].id, title: 'スフィンクス参道', label: 'ルクソールへの参道に出る', spawn: {x: 6, y: 1}});
        for (let k = 0; k < 2; k++) {
          link(av[k], AV - 1, av[k + 1].id, 'スフィンクス参道', '参道を南へ進む', {x: 6, y: 1});
          link(av[k + 1], 0, av[k].id, 'スフィンクス参道', '参道を北へ戻る', {x: 6, y: AV - 2});
        }
        const ld = edgeDoor(lOut2, 'down', av[2].id, 'スフィンクス参道', 'カルナクへの参道を北へ進む', {x: 6, y: AV - 2});
        link(av[2], AV - 1, lOut2.id, 'ルクソール神殿', 'ルクソール神殿の前に出る', ld ? {x: ld[0], y: ld[1] - 1} : {x: 7, y: 9});
        at(av[0], 'avenue', 6, 12, 'stoneblock', 'スフィンクス参道', 'ネクタネボ1世は、ムトの神殿からルクソール神殿までの長さ2220 mの参道を造り直し、807体の人頭のスフィンクスを並べた。ライオンの体に王の顔をもつ砂岩の像である。', S.hmdb, '前4世紀');
        at(av[0], 'basins', 6, 40, 'stoneblock', 'スフィンクスのあいだの花壇', '参道の両側には、スフィンクスのあいだに丸い花壇が置かれ、細い水路で水が引かれていた。', S.basins, '前4世紀');
        at(av[1], 'opet', 6, 200, 'stoneblock', '祭りの道', 'カルナクのコンス神殿から南へ延びるアメンヘテプ3世の羊頭スフィンクスの参道が、この道の北の端とされる。1949年にルクソール神殿の前でネクタネボの人頭スフィンクスの列が見つかり、その碑文は王がアメンのためにこの道を造ったと述べる。アメンは年に一度のオペト祭にルクソールを訪れた。', S.nature, '前14世紀〜前4世紀');
        at(av[2], 'roman', 6, 300, 'stoneblock', 'ローマ時代の跡', '参道の発掘では、ローマ時代の壁も見つかっている。', S.roman, 'ローマ時代');
      }
    }
    /*mh-thebes-true-scale-end*/
