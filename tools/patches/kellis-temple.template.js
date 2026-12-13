    /*mh-kellis-temple*/
    {
      // ===== 2026-12-14 (22): Kellis (Ismant el-Kharab, Dakhleh Oasis) — Enclosure 1 with the Main Temple of Tutu, Neith and Tapshay
      // (its east gates, dromos, forecourt, sanctuary, contra-temple, shrines, west court and well) and, east of its gate, House 4
      // and Houses 1–3 of Area A, as a traveller of the later 3rd century AD might have found them, walked at 2 m a tile.
      // From the sources (read in search results and one fetched page, 2026-12-14): Enclosure 1 is about 175 × 92 m, of
      // mud brick with walls 1–1.5 m thick standing in places to 8 m; a towered gateway on the east leads to a dromos about 5 m
      // wide flanked by mud-brick structures; the Main Temple occupies more than half of it (Hope, Bowen and Kaper 2022). The complex
      // comprises a stone sanctuary with a colonnaded portico, a main gate and a contra-temple, a colonnaded forecourt, three
      // shrines in the corners of an inner temenos and a fourth beside the temple, a west court and well area, an inner and an outer
      // east stone gate; it covers about 40 × 80 m; only the lowest sandstone courses survive, most of the rest quarried away; a block from the inner door of the contra-temple shows Pertinax
      // (193) offering to Tapshay (Monash). The mammisi (Shrine I) survives whole though its vault fell in antiquity; painted plaster was recovered (1991–2004)
      // (Kaper). The latest priest of Tutu named is Stonios, in 335, in a document from House 2 (Hope, Bowen and Kaper).
      // House 4 lies due east of the main entrance into the outer enclosure of the temple and has at least 20 rooms (Monash). Houses
      // 1–3 are entered from the south, have courtyards, barrel vaults and flat roofs of palm fronds, stairs, kitchens and ovens; House 2 held wooden
      // mallets for making wooden codices, the Isocrates codex and the agricultural account book (end of the 3rd or start of the 4th
      // century) (Monash). House 3 is the largest of the three, on the northern edge of Area A; texts show the family of Pamour son of
      // Psais living there; Manichaeans were at Kellis from at least the mid-4th century (tertullian.org).
      // The distances between the parts, the plans and heights of all the buildings, the places of the shrines, the rooms and
      // courtyards of the houses, the statue in the forecourt, the paintings, the people and the fields are estimates.
      const PZ = 'kellis_enclosure', CZ = 'kellis';                       // the city is looked up in the late hook
      if (!INTERIOR_ZONES[PZ]) {
        const S7 = {
          lei: {url: 'https://scholarlypublications.universiteitleiden.nl/access/item%3A3282004/view', title: 'C. A. Hope, G. E. Bowen and O. E. Kaper, “The Pharaonic and Classical Religious Complexes and the Cult of Tutu”, in Kellis (Cambridge 2022), 203–242'},
          mt: {url: 'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple', title: 'Monash University, Ancient Kellis, “Main Temple”'},
          ad: {url: 'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d', title: 'Monash University, Ancient Kellis, “Area D”'},
          getty: {url: 'https://www.getty.edu/publications/egypt-classical-world/05/', title: 'O. E. Kaper, “The Kellis Mammisi: A Painted Chapel from the Final Centuries of the Ancient Egyptian Religion” (Getty 2022)'},
          h4: {url: 'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/house-4', title: 'Monash University, Ancient Kellis, “House 4”'},
          h13: {url: 'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3', title: 'Monash University, Ancient Kellis, “Houses 1, 2 and 3”'},
          tert: {url: 'https://tertullian.org/rpearse/manuscripts/kellis.htm', title: 'R. Pearse, “The texts found at Kellis in the Dakhleh Oasis” (tertullian.org)'},
          brand: {url: 'https://scholarlypublications.universiteitleiden.nl/access/item%3A2908654/download', title: 'M. Brand, The Manichaeans of Kellis (Leiden 2019), ch. 4'},
          ch: {url: 'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/the-east-church-complex', title: 'Monash University, Ancient Kellis, “The East Church Complex”'},
          camb: {url: 'https://assets.cambridge.org/97805211/90329/frontmatter/9780521190329_frontmatter.pdf', title: 'C. A. Hope and G. E. Bowen (eds), Kellis: A Roman-Period Village in Egypt’s Dakhleh Oasis (Cambridge 2022), front matter'}
        };
        const PW = 120, PH = 56, AY = 27;                                   // the axis of the temple runs east–west at y = 27
        const EN = {x0: 2, x1: 89, y0: 4, y1: 50};                          // Enclosure 1 (175 × 92 m)
        const IT = {x0: 10, x1: 42, y0: 17, y1: 37}, OG = 50;               // the inner temenos and the outer east stone gate (estimates)
        const SAN = {x0: 18, x1: 27, y0: 23, y1: 31}, CON = {x0: 13, x1: 17, y0: 25, y1: 29};
        const SH = {I: [11, 16, 32, 36, 13, 32], II: [11, 16, 18, 22, 13, 22], III: [36, 41, 33, 36, 38, 33], IV: [19, 25, 18, 21, 22, 21]};   // x0, x1, y0, y1, door x, door y
        const ANC = [19, 26, 33, 36], WELL = [6, 27], PED = [35, 24];
        const FCOL = [33, 35, 37, 39], PCOL = [[29, 23], [29, 25], [29, 29], [29, 31]], MG = [[31, 23, 25], [31, 29, 31]];
        const DRB = [[52, 60], [62, 70], [72, 80], [82, 86]];                // the mud-brick structures along the dromos
        const BLK = [[55, 68, 7, 15], [72, 86, 7, 14], [55, 68, 39, 47], [72, 86, 40, 47], [16, 36, 7, 12], [16, 36, 41, 47]];
        const H4 = {x0: 93, x1: 104, y0: 21, y1: 33};
        const VBLK = [[95, 100, 37, 42], [103, 109, 36, 41], [112, 118, 37, 43], [95, 101, 46, 52], [104, 110, 45, 51], [113, 118, 47, 53]];   // more houses of Area A to the south-east (estimates)
        const HS = [{x0: 97, x1: 102, ry: 9, door: 99}, {x0: 104, x1: 109, ry: 9, door: 106}, {x0: 111, x1: 118, ry: 8, door: 114}];   // Houses 1, 2, 3: rooms on the north, courtyard to the south
        const HY0 = 5, HY1 = 16, NB = {x0: 97, x1: 109, y0: 2, y1: 4};
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x <= 1 || y === 0 || x === PW - 1 || y === PH - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          for (let y = AY - 1; y <= AY + 1; y++) set(PW - 1, y, '.');                               // the way back to the village
          // Enclosure 1 with its towered gateway on the east
          rect(EN.x0, EN.x1, EN.y0, EN.y1, [[EN.x1, AY - 1], [EN.x1, AY], [EN.x1, AY + 1]]);
          fill(EN.x1 - 1, EN.x1 + 1, AY - 4, AY - 2, 'L'); fill(EN.x1 - 1, EN.x1 + 1, AY + 2, AY + 4, 'L');
          // the inner temenos, the inner and the outer east stone gates
          rect(IT.x0, OG, IT.y0, IT.y1, [[OG, AY - 1], [OG, AY], [OG, AY + 1]]);
          for (let y = IT.y0; y <= IT.y1; y++) if (Math.abs(y - AY) > 1) set(IT.x1, y, 'L');
          fill(OG, OG, AY - 3, AY - 2, 'L'); fill(OG, OG, AY + 2, AY + 3, 'L');
          // the forecourt colonnades, the pedestal, the main gate, the portico, the sanctuary with its hall and naos, the contra-temple
          for (const x of FCOL) { set(x, AY - 5, 'L'); set(x, AY + 5, 'L'); }
          set(...PED, 'L');
          for (const [x, a, b] of MG) fill(x, x, a, b, 'L');
          for (const [x, y] of PCOL) set(x, y, 'L');
          rect(SAN.x0, SAN.x1, SAN.y0, SAN.y1, [[SAN.x1, AY - 1], [SAN.x1, AY], [SAN.x1, AY + 1]]);
          for (let y = SAN.y0; y <= SAN.y1; y++) if (y !== AY) set(22, y, 'L');
          set(19, AY, 'L');                                                                           // the base of the cult image
          rect(CON.x0, CON.x1, CON.y0, CON.y1, [[CON.x0, AY]]); set(16, AY, 'L');                     // the contra-temple, its door on the west, its stela
          for (const k in SH) { const [x0, x1, y0, y1, dx, dy] = SH[k]; rect(x0, x1, y0, y1, [[dx, dy]]); }
          fill(ANC[0], ANC[1], ANC[2], ANC[3], 'L');
          set(...WELL, 'L');
          // the mud-brick structures along the dromos, and the other buildings within the enclosure
          for (const [a, b] of DRB) { fill(a, b, AY - 6, AY - 2, 'L'); fill(a, b, AY + 2, AY + 6, 'L'); }
          for (const [x0, x1, y0, y1] of BLK) fill(x0, x1, y0, y1, 'L');
          for (const [x0, x1, y0, y1] of VBLK) fill(x0, x1, y0, y1, 'L');
          // House 4: rooms round a central partition, its door on the west
          rect(H4.x0, H4.x1, H4.y0, H4.y1, [[H4.x0, 30], [H4.x0, 31]]);
          for (let y = H4.y0; y <= H4.y1; y++) if (y !== 24 && y !== 30) set(98, y, 'L');
          for (let x = H4.x0; x <= H4.x1; x++) if (x !== 95 && x !== 101) set(x, AY, 'L');
          // Houses 1–3 and the North Building: rooms on the north, a courtyard to the south, each entered from the south
          fill(NB.x0, NB.x1, NB.y0, NB.y1, 'L');
          for (const h of HS) { rect(h.x0, h.x1, HY0, HY1, [[h.door, HY1]]); fill(h.x0, h.x1, HY0, h.ry, 'L'); }
          set(98, 10, 'L'); set(99, 10, 'L');                                                         // House 1: the mangers on the north of the courtyard
          set(101, 15, 'L');                                                                          // House 1: the stair
          set(108, 10, 'L'); set(108, 15, 'L');                                                       // House 2: the oven, the stair
          set(112, 9, 'L'); set(113, 9, 'L');                                                         // House 3: the ovens in the north-west of the courtyard
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ダフラ・オアシスの村ケリス（今のイスマント・エル＝ハラブ）の、トゥトゥとネイトとタプシャイの大神殿のある「囲い1」――東の塔門、参道、外と内の東の石の門、柱廊の前庭、柱廊をもつ石の聖所、裏神殿、内の神域の隅の祠、西の中庭と井戸――と、その門の東の家4、そして区域Aの家1〜3を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。囲いの大きさと壁の厚さ・高さ、東の塔門と幅約5 mの参道（ホープ、ボウエン、カーパー）、神殿の各部と広さ（モナシュ大学）、マンミシの丸天井と壁画（カーパー）、家4の位置と部屋数、家1〜3のつくりと見つかった物（モナシュ大学）、家3とパムールの一家（tertullian.org）は、示した出典によります。各部のあいだの距離、すべての建物の平面と高さ、祠の位置、家々の部屋と中庭、前庭の像、壁画、人物、畑は推定です。聖所とマンミシの屋根は、中を見せるため省いて描きました。';
        const PZD = {id: PZ, parentZone: CZ, parentCity: 'kellis', cityNodeId: 'kellis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ケリス — トゥトゥ神殿の囲い', shortTitle: 'ケリス — トゥトゥ神殿の囲い', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'トゥトゥ神殿の囲い', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: PW - 3, y: AY}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#c4a67c', wall2: '#b09068', band: '#8a6e4a', floor: '#c2aa82', floor2: '#b8a078'}, districtDoors: [], crowdR: 30, crowdMax: 20,
          hint: '東の端（村の道）から入ります。北東に家1〜3、すぐ西に家4。その先の塔門をくぐると、日干し煉瓦の建物に挟まれた参道が西へ続き、外と内の石の門の奥に、柱廊の前庭とトゥトゥの石の聖所があります。南西の隅の祠がマンミシです。東の端から村へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let y = AY - 1; y <= AY + 1; y++) PZD.districtDoors.push({x: PW - 1, y, target: CZ, title: 'ケリスの村', label: '東へ、村へ戻る', spawn: {x: 4, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW; x++) for (let y = AY - 1; y <= AY + 1; y++) used.add(x + ',' + y);   // the axis stays open from the gate to the sanctuary
        for (const k in SH) { const s = SH[k]; for (const [a, b] of [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]]) used.add((s[4] + a) + ',' + (s[5] + b)); }
        for (const h of HS) for (const [a, b] of [[0, 0], [0, 1], [0, -1]]) used.add((h.door + a) + ',' + (HY1 + b));
        for (const k of ['93,30', '93,31', '92,30', '92,31', '94,30', '94,31', '95,26', '95,27', '95,28', '101,26', '101,27', '101,28', '98,24', '98,30', '97,24', '99,24', '97,30', '99,30', '12,27', '13,27', '22,27']) used.add(k);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('enclosure', spot(86, 24), '囲い1と東の塔門', 'ホープ、ボウエン、カーパー（2022年）によれば、大神殿は、日干し煉瓦の「囲い1」の半分以上を占める。囲いはおよそ175 × 92 mで、壁の厚さは1〜1.5 m、ところによっては高さ8 mまで残る。東の塔のある門から幅約5 mの参道が延び、その両側には日干し煉瓦の建物が並ぶ。この地図の塔門と参道の両側の建物の形は推定である。', S7.lei, '1〜3世紀');
        pLore('complex', spot(47, 24), '神殿のつくり', 'モナシュ大学の解説によれば、ケリスはトゥトゥ（ティトエス）と、その妻タプシャイ（タプサイス）、母ネイトの祭儀の中心だった。神殿の建物群は、柱廊をもつ石の聖所、正門、裏神殿、柱廊の前庭、内の神域の隅を占める三つの祠と神殿のわきの四つ目の祠、西の中庭と井戸の区域、内の東の石の門、外の東の石の門からなり、全体でおよそ40 × 80 mを占め、そのすべてを囲い1の壁が取り巻く。上部の多くは石切りで失われ、砂岩の最も下の段だけがもとの場所に残る。この地図の各部の形と位置は推定である。', S7.mt, '1〜3世紀');
        pLore('tutu', spot(36, 21), '悪いものを追い払う神トゥトゥ', 'ホープ、ボウエン、カーパー（2022年）によれば、トゥトゥ（ギリシア語でティトエス）は末期王朝時代からナイルの谷で敬われていた。悪しき力から守る神として、ケリスを治めるのにふさわしいと見なされたのである。', S7.lei, 'ローマ時代');
        pLore('sphinx', spot(33, 24), 'スフィンクスの姿のトゥトゥ', 'モナシュ大学の解説によれば、この神殿は、トゥトゥに捧げられた神殿として残るただ一つのものである。トゥトゥは悪いものを追い払う神で、スフィンクスの姿か、人の姿で表される。この地図の前庭のスフィンクス像の形と置き場所は推定である。', S7.ad, 'ローマ時代');
        pLore('pertinax', spot(15, 23), 'ペルティナクスの浮き彫り', 'モナシュ大学の解説によれば、裏神殿の内側の戸口の石の一つには、皇帝ペルティナクス（193年）が女神タプシャイに捧げ物をする姿が刻まれている。また、色ガラスをはめこんだトゥトゥの石灰岩の碑も見つかっており、1〜2世紀のものとされる。この地図の浮き彫りの位置は推定である。', S7.mt, '2世紀');
        pLore('mammisi', spot(14, 31), 'マンミシ（祠I）の天井画', 'カーパー（2022年）によれば、ケリスのマンミシ（誕生殿、祠I）は、この40年のエジプトでの大きな発見の一つである。石の神殿とちがい、マンミシは丸ごと残っているが、丸天井は古代のうちに崩れ落ちていた。1991年から2004年にかけて、壁画の漆喰のかけらが拾い集められた。この地図では、壁画が見えるように天井を省いて描いた。', S7.getty, '2世紀');
        pLore('stonios', spot(30, 35), '最後のトゥトゥの神官', 'ホープ、ボウエン、カーパー（2022年）によれば、トゥトゥの神官として最後に名が出るのはストニオスという人で、家2から出た335年の文書（P. Kellis Gr. 13）に見える。大神殿の建物群では、村が4世紀の終わりに捨てられるまで、住まいとしての営みが続いた。335年に神官がいたのだから、アッダーの時代（3世紀後半）にも祭儀は続いていたと考えられる（推定）。', S7.lei, '4世紀');
        pLore('house4', spot(91, 33), '家4', 'モナシュ大学の解説によれば、家4は、トゥトゥ神殿の外の囲いへの正面の入口の真東にある。日干し煉瓦で建てられ、少なくとも20の部屋と、上の階へ上がる階段がある。部屋の多くは丸天井で、中央の部屋の少なくとも一つは、太い梁で支えた平らな屋根だった。壁龕や棚、大事な所のまわりの特別な漆喰は、家1〜3とよく似ている。土器、籠、ファイアンス、上等のガラス、布、小像、家の道具がたくさん見つかった。この地図の部屋の分け方は推定である。', S7.h4, '3〜4世紀');
        pLore('houses', spot(103, 18), '家1・2・3', 'モナシュ大学の解説によれば、家1・2・3は、どれも南から入る。家1と2に残る階段から、屋上で多くのことが行われていたとわかる。家1と2には台所と、作りつけのかまどがあり、家3では中庭の北西の隅にかまどがある。家1には飼い葉桶があり、壁龕は白い漆喰で縁どられている。部屋は丸天井か、椰子の葉を載せた平らな屋根で覆われていた。この地図の部屋と中庭の形は推定である。', S7.h13, '3〜4世紀');
        pLore('books', spot(107, 18), '木の帳面と二冊の本', 'モナシュ大学の解説によれば、家2からは木の槌と木材が見つかり、ここで木の板の冊子（コデックス）が作られていたことがわかる。文字の書かれたパピルスと木の板はおもにギリシア語とコプト語で、ラテン語とシリア語も少しある。家2からは、イソクラテスの写本と農業の会計簿が出た。モナシュ大学の解説は会計簿を3世紀末か4世紀初めとするが、tertullian.org のまとめは、二冊とも360〜380年ごろとしている。', S7.h13, '3世紀末〜4世紀');
        pLore('pamour', spot(116, 18), '家3とパムールの一家（後の時代）', 'tertullian.org に引かれた発掘者の報告によれば、家3は区域Aの北の端に並ぶ三軒のうち最も大きい。文書から、プサイスの子パムールの一家が家3に住んだことがわかる。ケリスには、遅くとも4世紀半ばからマニ教徒がいた。アッダーの時代には、まだその前である。', S7.tert, '後の時代（4世紀）');
        pLore('makarios', spot(113, 19), 'マカリオスの手紙（後の時代）', 'ブランド（2019年）によれば、家3のマカリオスの書簡群は11通のコプト語の手紙からなり、マカリオスと息子のマッタイオス、ピエネにかかわる。手紙は350年代の終わりごろのものとされる。ブランドは、ケリスのマニ教徒がおおっぴらに暮らしていたと考えている。アッダーの時代より、80年ほど後のことである。', S7.brand, '後の時代（4世紀）');
        pLore('church', spot(110, 45), '東の教会（この地図の外・後の時代）', 'モナシュ大学の解説によれば、この地図の南、区域Aの南の部分にある大きな東の教会は日干し煉瓦の建物で、東西に向き、20 × 17 m。中央の身廊（9 × 6 m）を柱が囲む。コンスタンティヌス帝の時代に建てられたと考えられ、アッダーの時代には、まだ建っていない。', S7.ch, '後の時代（4世紀前半）');
        pLore('village', spot(116, 30), '村ケリス', 'ホープとボウエンの編んだ『ケリス』（2022年）によれば、ケリスはエジプトの西方砂漠のダフラ・オアシスの村で、1世紀から4世紀の終わりまで途切れずに人が住んでいた。家1から出た4世紀半ばのギリシア語の文書（P. Kellis Gr. 3）が、この遺跡の古い名が「モティス州のケリス」であることを初めて教えた。', S7.camb, '1〜4世紀');
        pLore('where', spot(116, 24), 'この地図について', pScope, S7.mt, '推定');
        talker(PZD, 'priest', 'トゥトゥの神官 ホロス（創作）', 'egyptian_priest', spot(37, 24),
          'トゥトゥさまは、悪い霊も病も追い払ってくださる。あの台の上のスフィンクスが、そのお姿だ。',
          [['トゥトゥって？', 'ネイトさまの子で、タプシャイさまの夫だ。村を守ってくださる。'],
           ['この浮き彫りの王は？', 'ローマの皇帝だ。遠い都の方だが、ここではファラオとして女神に捧げ物をしている。']],
          {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'painter', 'マンミシの画工 アンモニオス（創作）', 'pattig', spot(14, 34),
          '壁画の傷んだところを、塗り直しているところだ。',
          [['何が描いてあるの？', 'エジプトの神々だ。描き方には、ギリシア風もまぜる。'],
           ['難しい？', '顔料を練るのがいちばん難しい。黄土はここで採れるが、青は遠くから来る。']],
          {sex: 'm', skin: '#a07656', hair: '#2a1c12', hairStyle: 'curly', beard: 'short', tunic: '#d8c8a8', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        talker(PZD, 'joiner', '木の帳面を作る男 ティモテオス（創作）', 'pattig', spot(106, 13),
          'この木の板を綴じて、帳面にする。勘定でも、手紙の下書きでも書ける。',
          [['紙じゃないの？', 'パピルスは谷から来るから高い。ここでは木の板のほうが手に入る。'],
           ['何を書くの？', '畑の取り入れと、納めた税と、借りた麦の勘定だ。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#cbb894', len: 'knee', belt: '#5a3a22', mantle: null, head: 'none', props: []});
        talker(PZD, 'girl', 'ロバに水をやる娘 タピアス（創作）', 'pattig', spot(100, 12),
          'ロバは朝いちばんに水を飲むの。そのあとで畑へ行くのよ。',
          [['畑はどこ？', '村のまわりに泉があって、そこから水を引いた畑が広がっているの。'],
           ['屋根の上は？', '夏は屋根の上で寝るの。風が通って涼しいから。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#c89a6a', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'veil', color: '#6a7a5a'}, head: 'none', props: ['jar']});
        challenger({
          id: 'kel_gate', name: '東の塔門の番人 パコイス（創作）', role: 'ケリスのトゥトゥ神殿の囲いの東の門を守る神官（創作の人物）', city: 'kellis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 22,
          label: 'トゥトゥの囲いの試問', accolade: 'トゥトゥの東の塔門', type: '神殿の記録', playerType: '伝承', theme: '囲い1の広さ・ペルティナクス・家2の本',
          look: {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: 'トゥトゥさまの門をくぐる前に、この囲いと村の言い伝えを尋ねよう。',
          stance: '囲い1の広さ、神殿の石に刻まれた皇帝、家2から出た本を、発掘の記録から確かめる。',
          evidence: 'ホープ、ボウエン、カーパーは囲い1の大きさを、モナシュ大学の解説はペルティナクスの浮き彫りと家2の本を伝える。',
          sources: [S7.lei, S7.mt, S7.h13],
          questions: [
            {src: 0, q: '大神殿のある日干し煉瓦の「囲い1」の広さは、およそどれくらい？', choices: ['約175 × 92 m', '約30 × 20 m', '約600 × 400 m'], answer: 0, hint: '大神殿の建物群が、その半分以上を占めます。',
             explanation: 'ホープ、ボウエン、カーパー（2022年）によれば、囲い1はおよそ175 × 92 mで、壁の厚さは1〜1.5 m、ところによっては高さ8 mまで残る。', label: 'Hope, Bowen and Kaper 2022', speech: 'この囲いを一回りしてきたか。'},
            {src: 1, q: '神殿の石に、女神タプシャイに捧げ物をする姿で刻まれたローマ皇帝は？', choices: ['ペルティナクス', 'ネロ', 'コンスタンティヌス'], answer: 0, hint: '193年に、ほんの短いあいだだけ帝位にありました。',
             explanation: 'モナシュ大学の解説によれば、裏神殿の内側の戸口の石の一つに、皇帝ペルティナクス（193年）がタプシャイに捧げ物をする姿が刻まれている。', label: 'Monash, Main Temple', speech: '奥の裏神殿のあたりの石を見るといい。'},
            {src: 2, q: '家2から見つかった二冊の本の一つは？', choices: ['農業の会計簿', 'ホメロスの『イリアス』の全巻', '星の運行の表'], answer: 0, hint: '畑の取り入れや品物の値段がわかる本です。',
             explanation: 'モナシュ大学の解説によれば、家2からは、4世紀初めのイソクラテスの写本と、3世紀末か4世紀初めの農業の会計簿が見つかった。', label: 'Monash, Houses 1–3', speech: '東の家々では、木の板で帳面を作っている。'}],
          scene: {opening: '塔門の日陰で、頭を剃った神官が杖を地面についた。\n\n「東の塔門の番人、パコイスだ。トゥトゥさまの門をくぐる前に、この囲いと村の言い伝えを尋ねよう。」',
            choices: [{id: 'god', label: 'ここの神さまは？', reply: 'トゥトゥさま。悪いものを追い払う神だ。母はネイトさま、妻はタプシャイさま。', trust: 2},
              {id: 'village', label: '村は豊かそうだね。', reply: '泉があるからな。麦も、オリーブも育つ。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。この囲いの広さ、石に刻まれた皇帝、そして東の家の本だ。', trust: 1}],
            closing: '答えられたら、トゥトゥさまの門をくぐるがいい。'}
        }, PZD, spot(91, 35));
        // the hook: the oasis earth, Enclosure 1 with its towered gateway, the dromos between mud-brick rooms, the stone gates, the
        // forecourt with its colonnades and the sphinx of Tutu, the main gate, the portico and the sanctuary, the contra-temple, the
        // shrines (the mammisi painted, without its vault), the well, the buildings of the enclosure, House 4, Houses 1–3 with their
        // courtyards, vaults, stairs, mangers and ovens, palms and fields beyond (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const wallR = (x0, x1, z0, z1, ht, c, m, gaps) => {                 // walls on the edges of a rectangle of tiles, leaving the given gap tiles
            const isGap = (x, y) => (gaps || []).some(([a, b]) => a === x && b === y);
            for (let x = x0; x <= x1; x++) for (const y of [z0, z1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
            for (let y = z0 + 1; y < z1; y++) for (const x of [x0, x1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
          };
          const sand = St('#d4bc8e'), sand2 = St('#c8ae80'), earth = St('#b49a72'), green = St('#6e8a4a'), green2 = St('#5a7a3c'),
            ss = St('#c9a67a'), ss2 = St('#b8956a'), ss3 = St('#d8b88c'), mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ece6d6'),
            dark = St('#2e2620'), red = St('#9a4a34'), ochre = St('#c8963c'), blue = St('#4a6a8a'), teal = St('#4a7a72'), palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30');
          // the ground: desert to the north, the fields of the oasis to the east and the south, beaten earth inside
          e.quad([-200, -.02, -200], [320, -.02, -200], [320, -.02, 260], [-200, -.02, 260], sand, EA, [60, -5, 28]);
          e.quad([-.5, .02, -.5], [PW - .5, .02, -.5], [PW - .5, .02, PH - .5], [-.5, .02, PH - .5], earth, EA, [60, -5, 28]);
          e.quad([EN.x0 + .5, .025, EN.y0 + .5], [EN.x1 - .5, .025, EN.y0 + .5], [EN.x1 - .5, .025, EN.y1 - .5], [EN.x0 + .5, .025, EN.y1 - .5], sand2, EA, [45, -5, 27]);
          for (let i = 0; i < 18; i++) { const x = 125 + (i % 6) * 16, z = 20 + Math.floor(i / 6) * 24; e.quad([x, -.01, z], [x + 14, -.01, z], [x + 14, -.01, z + 22], [x, -.01, z + 22], i % 2 ? green : green2, EA, [x + 7, -5, z + 11]); }
          for (let i = 0; i < 12; i++) { const x = 10 + (i % 6) * 18, z = PH + 4 + Math.floor(i / 6) * 20; e.quad([x, -.01, z], [x + 16, -.01, z], [x + 16, -.01, z + 18], [x, -.01, z + 18], i % 2 ? green2 : green, EA, [x + 8, -5, z + 9]); }
          // the paved axis from the towered gateway to the sanctuary (the paving itself: estimate)
          e.quad([SAN.x1 + .5, .03, AY - 1.5], [EN.x1 + .5, .03, AY - 1.5], [EN.x1 + .5, .03, AY + 1.5], [SAN.x1 + .5, .03, AY + 1.5], ss3, PL, [55, -5, AY]);
          e.quad([IT.x1 - 10.5, .028, IT.y0 + 4.5], [IT.x1 - .5, .028, IT.y0 + 4.5], [IT.x1 - .5, .028, IT.y1 - 4.5], [IT.x1 - 10.5, .028, IT.y1 - 4.5], ss2, PL, [37, -5, AY]);
          // Enclosure 1: mud brick, 1–1.5 m thick and up to 8 m high, with a narrower top; the towered gateway on the east
          const EWH = 3.6;
          wallR(EN.x0, EN.x1, EN.y0, EN.y1, EWH, mud, MB, [[EN.x1, AY - 1], [EN.x1, AY], [EN.x1, AY + 1]]);
          for (const [a, b] of [[AY - 4, AY - 2], [AY + 2, AY + 4]]) { span(EN.x1 - 1.5, EN.x1 + 1.5, a - .5, b + .5, 0, 4.6, mud2, MB); span(EN.x1 - 1.3, EN.x1 + 1.3, a - .3, b + .3, 4.6, .3, mud3, MB); }
          span(EN.x1 - 1, EN.x1 + 1, AY - 1.5, AY + 1.5, 3.6, .8, mud2, MB);
          // the mud-brick structures along the dromos: rooms with doors and small windows (estimates)
          for (const [a, b] of DRB) for (const [z0, z1, fz] of [[AY - 6, AY - 2, AY - 1.48], [AY + 2, AY + 6, AY + 1.48]]) {
            span(a - .5, b + .5, z0 - .5, z1 + .5, 0, 2.6, mud, MB); span(a - .5, b + .5, z0 - .5, z1 + .5, 2.6, .2, mud2, MB);
            for (let x = a + 1; x < b; x += 3) e.quad([x, .02, fz], [x + .9, .02, fz], [x + .9, 1.7, fz], [x, 1.7, fz], St('#5a4028'), WD, [x, 1, AY]);
          }
          for (const [x0, x1, y0, y1] of BLK) { span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, 2.4 + hash(x0, y0) * .8, [mud, mud2, mud3][(x0 + y0) % 3], MB); }
          // the outer and the inner east stone gates: sandstone jambs, lintel and cornice; the walls of the temenos in mud brick
          wallR(IT.x0, OG, IT.y0, IT.y1, 2.8, mud3, MB, [[OG, AY - 1], [OG, AY], [OG, AY + 1], [IT.x1, AY - 1], [IT.x1, AY], [IT.x1, AY + 1]]);
          for (let y = IT.y0 + 1; y < IT.y1; y++) if (Math.abs(y - AY) > 1) span(IT.x1 - .5, IT.x1 + .5, y - .5, y + .5, 0, 2.8, mud3, MB);
          for (const gx of [OG, IT.x1]) {
            span(gx - .7, gx + .7, AY - 3.5, AY - 1.5, 0, 4.2, ss, ASH); span(gx - .7, gx + .7, AY + 1.5, AY + 3.5, 0, 4.2, ss, ASH);
            span(gx - .7, gx + .7, AY - 1.5, AY + 1.5, 3.2, 1.0, ss2, ASH); span(gx - .85, gx + .85, AY - 3.7, AY + 3.7, 4.2, .3, ss3, ASH);
            e.quad([gx + .72, 3.35, AY - 1.2], [gx + .72, 3.35, AY + 1.2], [gx + .72, 4.0, AY + 1.2], [gx + .72, 4.0, AY - 1.2], ochre, PL, [gx + 2, 3.6, AY]);   // a winged disc (estimate)
          }
          // the forecourt: two colonnades, the pedestal with the sphinx of Tutu
          for (const x of FCOL) for (const y of [AY - 5, AY + 5]) { box(x, 0, y, .6, .2, .6, ss2); e.prism(xi(x, y, .25, 10), .2, 2.6, ss, ASH); e.prism(xi(x, y, .36, 10), 2.6, 3.0, ss3, ASH); box(x, 3.0, y, .7, .2, .7, ss2); }
          for (const y of [AY - 5, AY + 5]) span(32.6, 39.4, y - .35, y + .35, 3.2, .35, ss2, ASH);
          { const [x, y] = PED; box(x, 0, y, .9, .7, .7, ss); box(x, .7, y, .95, .08, .75, ss3);
            box(x + .08, .78, y, .7, .3, .36, ss3); box(x - .26, .78, y, .3, .5, .34, ss3); box(x - .32, 1.24, y, .26, .3, .26, ss3); box(x - .32, 1.22, y, .34, .34, .18, ss2); }   // Tutu as a striding sphinx (estimate)
          // the main gate before the portico, the portico of four columns, the sanctuary of sandstone with its hall and naos (roof left out)
          for (const [x, a, b] of MG) { span(x - .6, x + .6, a - .5, b + .5, 0, 4.0, ss, ASH); span(x - .7, x + .7, a - .6, b + .6, 4.0, .3, ss3, ASH); }
          span(30.4, 31.6, AY - 1.5, AY + 1.5, 3.2, .8, ss2, ASH);
          for (const [x, y] of PCOL) { box(x, 0, y, .6, .2, .6, ss2); e.prism(xi(x, y, .25, 10), .2, 2.9, ss, ASH); e.prism(xi(x, y, .38, 10), 2.9, 3.3, ss3, ASH); }
          span(28.6, 29.4, SAN.y0 - .3, SAN.y1 + .3, 3.3, .35, ss2, ASH);
          wallR(SAN.x0, SAN.x1, SAN.y0, SAN.y1, 3.3, ss, ASH, [[SAN.x1, AY - 1], [SAN.x1, AY], [SAN.x1, AY + 1]]);
          span(SAN.x1 - .6, SAN.x1 + .6, AY - 1.5, AY + 1.5, 2.6, .7, ss2, ASH);
          for (let y = SAN.y0 + 1; y < SAN.y1; y++) if (y !== AY) span(21.5, 22.5, y - .5, y + .5, 0, 3.3, ss2, ASH);
          for (const [x0, z0, x1, z1] of [[SAN.x0 + 1, SAN.y0 + .52, SAN.x1 - 1, SAN.y0 + .52], [SAN.x0 + 1, SAN.y1 - .52, SAN.x1 - 1, SAN.y1 - .52]])
            for (let k = 0; k < 4; k++) { const t0 = k / 4 + .03, t1 = (k + .85) / 4; e.quad([x0 + (x1 - x0) * t0, .6, z0], [x0 + (x1 - x0) * t1, .6, z1], [x0 + (x1 - x0) * t1, 2.6, z1], [x0 + (x1 - x0) * t0, 2.6, z0], k % 2 ? blue : red, PL, [22, 1.5, AY]); }
          box(19, 0, AY, .8, .5, .7, ss2); box(19, .5, AY, .32, 1.2, .3, ss3); box(19, 1.7, AY, .26, .26, .26, ochre);   // the base and the image (estimate)
          // the contra-temple against the back of the sanctuary, its door to the west, the stela inside
          wallR(CON.x0, CON.x1, CON.y0, CON.y1, 2.8, ss, ASH, [[CON.x0, AY]]);
          span(CON.x0 - .6, CON.x0 + .6, AY - .6, AY + .6, 2.2, .6, ss2, ASH);
          box(16, 0, AY, .3, .3, .6, ss2); box(16, .3, AY, .14, 1.0, .5, white); e.quad([15.84, .5, AY - .2], [15.84, .5, AY + .2], [15.84, 1.1, AY + .2], [15.84, 1.1, AY - .2], teal, PL, [15, .8, AY]);   // the stela with glass inlay (estimate)
          // the shrines: mud brick with plastered faces; the mammisi (Shrine I) painted inside, its vault left out
          for (const k in SH) { const [x0, x1, y0, y1, dx, dy] = SH[k]; wallR(x0, x1, y0, y1, 2.7, k === 'I' ? mud3 : mud, MB, [[dx, dy]]); }
          { const [x0, x1, y0, y1] = SH.I;
            for (const [a0, b0, a1, b1, face] of [[x0 + 1, y0 + .52, x1 - 1, y0 + .52, 1], [x0 + 1, y1 - .52, x1 - 1, y1 - .52, -1]])
              for (let k = 0; k < 4; k++) { const t0 = k / 4 + .02, t1 = (k + .9) / 4; e.quad([a0 + (a1 - a0) * t0, .4, b0], [a0 + (a1 - a0) * t1, .4, b1], [a0 + (a1 - a0) * t1, 2.4, b1], [a0 + (a1 - a0) * t0, 2.4, b0], [red, ochre, teal, blue][k], PL, [13.5, 1.2, 34]); }
            for (const z of [y0 + .52, y1 - .52]) e.quad([x0 + 1, .4, z], [x1 - 1, .4, z], [x1 - 1, .6, z], [x0 + 1, .6, z], dark, PL, [13.5, .5, 34]);
            for (const x of [12.5, 14.5]) for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI, y = 2.7 + Math.sin(a) * .9, z = y0 + .5 + (y1 - y0 - 1) * (1 - Math.cos(a)) / 2; span(x - .15, x + .15, z - .35, z + .35, y, .2, mud3, MB); }   // two ribs of the fallen vault
          }
          span(ANC[0] - .5, ANC[1] + .5, ANC[2] - .5, ANC[3] + .5, 0, 2.5, mud, MB);
          { const [x, y] = WELL; e.prism(xi(x, y, .5, 12), 0, .6, ss, ASH); e.prism(xi(x, y, .34, 12), .58, .6, dark, ASH); for (const s of [-1, 1]) box(x + s * .45, .6, y, .1, 1.2, .1, St('#6a4c30'), WD); box(x, 1.75, y, 1.0, .1, .1, St('#6a4c30'), WD); }
          // House 4: mud-brick rooms with plastered niches, its door on the west (plan: estimate)
          wallR(H4.x0, H4.x1, H4.y0, H4.y1, 2.6, mud, MB, [[H4.x0, 30], [H4.x0, 31]]);
          for (let y = H4.y0 + 1; y < H4.y1; y++) if (y !== 24 && y !== 30) span(97.5, 98.5, y - .5, y + .5, 0, 2.6, mud2, MB);
          for (let x = H4.x0 + 1; x < H4.x1; x++) if (x !== 95 && x !== 101) span(x - .5, x + .5, AY - .5, AY + .5, 0, 2.6, mud2, MB);
          for (const [x, z] of [[96, H4.y0 + .52], [100, H4.y0 + .52], [96, H4.y1 - .52], [102, H4.y1 - .52]]) { e.quad([x - .3, 1.0, z], [x + .3, 1.0, z], [x + .3, 1.6, z], [x - .3, 1.6, z], white, PL, [x, 1, 27]); e.quad([x - .2, 1.1, z + (z < 27 ? .01 : -.01)], [x + .2, 1.1, z + (z < 27 ? .01 : -.01)], [x + .2, 1.5, z + (z < 27 ? .01 : -.01)], [x - .2, 1.5, z + (z < 27 ? .01 : -.01)], dark, PL, [x, 1, 27]); }
          // Houses 1–3 and the North Building: rooms under barrel vaults on the north, walled courtyards on the south, stairs to the
          // roofs, mangers, ovens (all forms: estimates)
          span(NB.x0 - .5, NB.x1 + .5, NB.y0 - .5, NB.y1 + .5, 0, 2.2, mud2, MB);
          for (const hs of HS) {
            wallR(hs.x0, hs.x1, HY0, HY1, 2.2, mud, MB, [[hs.door, HY1]]);
            span(hs.x0 - .5, hs.x1 + .5, HY0 - .5, hs.ry + .5, 0, 2.6, mud3, MB);
            for (let x = hs.x0 + .5; x < hs.x1; x += 2) for (let k = 0; k <= 3; k++) { const a = k / 3 * Math.PI, y = 2.6 + Math.sin(a) * .5, z = HY0 + (hs.ry - HY0) * (1 - Math.cos(a)) / 2; span(x - .9, x + .9, z - .5, z + .5, y, .18, mud2, MB); }   // the vaults
            for (let x = hs.x0 + 1; x < hs.x1; x += 2) e.quad([x, .02, hs.ry + .52], [x + .8, .02, hs.ry + .52], [x + .8, 1.6, hs.ry + .52], [x, 1.6, hs.ry + .52], St('#5a4028'), WD, [x, 1, hs.ry + 2]);
            e.quad([hs.door - .45, .02, HY1 + .52], [hs.door + .45, .02, HY1 + .52], [hs.door + .45, 1.7, HY1 + .52], [hs.door - .45, 1.7, HY1 + .52], St('#3e2c1c'), WD, [hs.door, 1, HY1 + 2]);
          }
          for (const x of [98, 99]) { box(x, 0, 10, .9, .5, .7, mud2, MB); box(x, .5, 10, .7, .05, .5, St('#c9b06a'), EA); }   // House 1: the mangers
          for (const [x, y] of [[101, 15], [108, 15]]) for (let s = 0; s < 5; s++) box(x, s * .45, y - .3 + s * .12, .9, .45, .4 + s * .1, mud3, MB);   // the stairs
          for (const [x, y] of [[108, 10], [112, 9], [113, 9]]) { e.prism(xi(x, y, .42, 12), 0, .8, mud2, MB); e.prism(xi(x, y, .26, 12), .8, .85, dark, MB); }   // the ovens
          // palms of the oasis, and the desert to the north
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          for (let i = 0; i < 30; i++) palm(122 + hash(i, 1) * 80, 10 + hash(i, 2) * 70, 4 + hash(i, 3) * 3);
          for (let i = 0; i < 20; i++) palm(5 + hash(i, 4) * 110, PH + 3 + hash(i, 5) * 40, 4 + hash(i, 6) * 3);
          for (let i = 0; i < 12; i++) e.prism(xi(hash(i, 7) * 120, -8 - hash(i, 8) * 40, 4 + hash(i, 9) * 5, 14), 0, .4 + hash(i, 10) * .8, sand2, EA);   // dunes to the north
          VBLK.forEach(([x0, x1, y0, y1], i) => { const ht = 2 + hash(i, 11) * 1.4; span(x0 - .4, x1 + .4, y0 - .4, y1 + .4, 0, ht, [mud, mud2, mud3, white][i % 4], MB); span(x0 - .4, x1 + .4, y0 - .4, y1 + .4, ht, .2, mud2, MB);
            e.quad([x0 + .6, .02, y1 + .42], [x0 + 1.5, .02, y1 + .42], [x0 + 1.5, 1.6, y1 + .42], [x0 + .6, 1.6, y1 + .42], St('#5a4028'), WD, [x0, 1, y1 + 2]); });   // more of the village to the south-east (estimate)
        };
        // the crowd: people on the axis, in the enclosure and in the lanes of Area A (estimates)
        {
          let seed = 907; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[116, 26, 52, 26], [87, 28, 52, 28], [116, 20, 92, 20], [91, 50, 91, 18], [103, 18, 118, 18], [44, 16, 6, 16], [6, 38, 44, 38], [70, 17, 70, 36], [5, 6, 5, 48], [60, 37, 88, 37]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the village beside the temple of Tutu (3, 4)
        window.mhKellisEnclosureLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[4]; if (r && r[3] !== ':') C.grid[4] = r.slice(0, 3) + ':' + r.slice(4);
          (C.districtDoors = C.districtDoors || []).push({x: 3, y: 4, target: PZ, title: 'トゥトゥ神殿の囲い（実寸）', label: '神殿の囲いへ（東の塔門から）', spawn: {x: PW - 3, y: AY}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhKellisEnclosure) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhKellisEnclosureLate(); } catch (err) { console.error(err); } return r; };
            f.__mhKellisEnclosure = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhKellisEnclosureLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-kellis-temple-end*/
