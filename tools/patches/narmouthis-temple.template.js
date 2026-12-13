    /*mh-narmouthis-temple*/
    {
      // ===== 2026-12-14 (21): Narmouthis (Medinet Madi) — the temple of Renenutet (Hermouthis) and Sobek with its Ptolemaic courts,
      // vestibule, portico, south gate and kiosk, the dromos with its lions and sphinxes, the shrine of Isis-Thermouthis, the house of
      // the ostraca, Temple C of the crocodiles with its vaulted room of eggs, and the grid of the town, as a traveller of the later
      // 3rd century AD might have found them, walked at 2 m a tile.
      // From the sources (read in search results and one fetched page, 2026-12-14): a long dromos lined with sphinxes led, past the
      // enormous south gate of the temenos, to a kiosk (Pisa); the Ptolemaic parts comprise a paved processional way passing through
      // an eight-columned kiosk to a portico and a transverse vestibule (Wikipedia); probably under Ptolemy Soter II three courtyards,
      // a vestibule and another temple on the north side were added (Pisa); the Middle Kingdom temple has a hall with two columns and
      // a transverse hall with three shrines, with reliefs of Amenemhat III and IV, and is the only one of its kind preserved (Pisa); in
      // the east corridor between the pharaonic temple and the temenos wall lies the shrine of Isis-Thermouthis (Pisa), with a stela of
      // the snake goddess (Bresciani and Giammarusti 2014); a high temenos was built in the Ptolemaic period, two pairs of lions line
      // the dromos (the first about 1.80 m long, with identical Greek dedications), a lioness stands east of Vogliano's kiosk, and a
      // large axial limestone altar (149 × 148 × 54 cm) stands at the southern access; the temple area was gradually abandoned at the
      // end of the 3rd or early 4th century and covered with sand, while the town lived on (Bresciani and Giammarusti 2014); Isidorus
      // dedicated four Greek poems between 88 and 80 BC, found in 1935 on the entrance pillars of the forecourt, two on each pillar
      // (Maravela); the hymns praise Isis-Hermouthis, Sokonopis, Anchoes and Porramanres, the builder of the first temple (Amenemhat
      // III), to whom the fourth is given (Jördens, MPRL); about 1500 ostraca in Egyptian and Greek were found in 1938, mostly on light
      // calcareous ware (Blasco Torres); Temple C served the cult of two crocodile mummies, and the vaulted room north of it, divided by
      // a stone wall with a basin, held more than thirty crocodile eggs; it was used until the 4th century (Wikipedia); the town was laid
      // out on a grid of about 1000 × 600 m with the temples in its western part and never had walls (Wikipedia); at least seven Coptic
      // Manichaean codices of the 4th century were said, probably wrongly, to come from Medinet Madi (Encyclopaedia Iranica).
      // The length of the dromos drawn, the distances between the parts, the size and height of every wall, gate, court and building,
      // the number and kind of the statues, the forms of the kiosk, the vestibule, the temples and the house of the ostraca, the place
      // and plan of Temple C and its room of eggs, the young crocodiles, the houses and the people are estimates.
      const PZ = 'narmouthis_sanctuary', DZ = 'narmouthis_dromos';     // the dromos map is looked up in the late hook
      if (!INTERIOR_ZONES[PZ]) {
        const S6 = {
          pisaIt: {url: 'https://egittologia.cfs.unipi.it/?p=4973', title: 'Università di Pisa, Egittologia, “Medinet Madi” (it.)'},
          pisaEn: {url: 'https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/', title: 'University of Pisa, Egyptology, “Medinet Madi” (concluded excavations)'},
          shedet: {url: 'https://journals.ekb.eg/article_87656_b89f9bd06c029633098ab2b397ffb9b9.pdf', title: 'E. Bresciani and A. Giammarusti, “Medinet Madi, the town of Amenemhat III: its new life as archaeological park in Fayum”, SHEDET 1 (2014)'},
          wiki: {url: 'https://en.wikipedia.org/wiki/Medinet_Madi', title: 'Wikipedia, “Medinet Madi”'},
          mara: {url: 'https://hf.uio.no/ifikk/english/research/news-and-events/events/guest-lectures-seminars/classics-seminar/2023/anastasia-maravela', title: 'A. Maravela, seminar abstract on the poems of Isidorus (University of Oslo, 2023)'},
          mprl: {url: 'https://mprl-series.mpg.de/media/studies/10/15/Studies10Chap12.pdf', title: 'Max Planck Research Library for the History and Development of Knowledge, Studies 10, ch. 12 (on the hymns of Isidorus)'},
          harl: {url: 'https://www.philipharland.com/Blog/?p=18254', title: 'P. Harland, “Isidoros’ hymns in praise of the goddess Hermouthis” (tr. after Vanderlip 1972)'},
          ostr: {url: 'https://books.openedition.org/cths/1200', title: 'A. I. Blasco Torres, “Les ostraca de Narmouthis dans le contexte du bilinguisme gréco-égyptien de l’époque romaine” (CTHS)'},
          pisaNews: {url: 'https://wwwnew2.unipi.it/index.php/english-news/item/174-discovering-the-archaeological-park-of-medinet-madi', title: 'University of Pisa news, “Discovering the archaeological park of Medinet Madi”'},
          iran: {url: 'https://www.iranicaonline.org/articles/coptic-manichean-texts', title: 'Encyclopaedia Iranica, “Coptic Manichean texts”'}
        };
        const PW = 72, PH = 108, AX = 30;                                 // the axis of the temple and the dromos runs north–south at x = 30
        const TEM = {x0: 18, x1: 46, y0: 0, y1: 40};                       // the temenos: walls 2 tiles thick (height: estimate)
        const TB = {x0: 24, x1: 36, y0: 1, y1: 7};                         // Temple B, behind Temple A, facing north (estimate)
        const TA = {x0: 26, x1: 34, y0: 9, y1: 17};                        // the Middle Kingdom temple (Temple A), facing south (size: estimate)
        const CW = {x0: 23, x1: 37, y0: 18, y1: 33};                       // the courts and the vestibule between Temple A and the portico
        const CROSS = [22, 26, 29], VS = 33;                               // cross walls of the three courts and the vestibule, its south front
        const PORT = 35, PCOL = [24, 26, 28, 32, 34, 36];                  // the portico and its columns
        const GATE = {y0: 38, y1: 40, t0: [23, 28], t1: [32, 37], ty0: 37, ty1: 41};   // the south gate of the temenos and its towers
        const KI = {y0: 43, y1: 49, cols: [43, 45, 47, 49]};               // the kiosk of eight columns at x 28 and 32
        const DR = {x0: 28, x1: 32, y0: 51};                               // the dromos, on to the south edge
        const ISIS = {x0: 38, x1: 42, y0: 11, y1: 15}, OST = {x0: 40, x1: 44, y0: 27, y1: 33};
        const TC = {x0: 52, x1: 68, y0: 3, y1: 25, door: [14, 16]}, NUR = {x0: 54, x1: 66, y0: 4, y1: 8}, TCS = {x0: 60, x1: 66, y0: 13, y1: 19};
        const POOL = {x0: 55, x1: 57, y0: 18, y1: 21};
        const STAT = [];                                                   // the statues along the dromos: [x, y, kind]
        for (let y = 53, k = 0; y < PH - 3; y += 4, k++) STAT.push([DR.x0 - 2, y, k < 2 ? 'lion' : 'sphinx'], [DR.x1 + 2, y, k < 2 ? 'lion' : 'sphinx']);
        const LIONESS = [35, 46], ALTAR = [AX, PH - 6];
        const HOUSES = [[2, 9, 3, 12], [11, 16, 3, 10], [2, 8, 16, 26], [11, 16, 14, 22], [2, 9, 30, 38], [11, 16, 26, 36],
          [2, 10, 44, 52], [13, 23, 44, 50], [2, 9, 56, 66], [12, 23, 54, 62], [2, 11, 70, 80], [14, 23, 66, 76], [2, 10, 84, 94], [13, 23, 80, 90], [2, 12, 98, 105], [15, 23, 94, 104],
          [50, 58, 29, 37], [61, 69, 28, 36], [38, 45, 44, 52], [48, 58, 42, 50], [61, 69, 40, 49], [37, 44, 56, 66], [48, 57, 54, 62], [61, 69, 53, 62],
          [37, 45, 70, 80], [49, 58, 66, 76], [62, 69, 66, 76], [37, 44, 84, 94], [48, 57, 80, 90], [61, 69, 80, 92], [37, 46, 98, 105], [50, 60, 95, 105], [63, 69, 96, 105]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x === 0 || y === 0 || x === PW - 1 || y === PH - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          for (let x = DR.x0; x <= DR.x1; x++) set(x, PH - 1, '.');                              // the way back along the dromos
          // the temenos: west and east walls, the south wall with the gate; the north wall lies beyond the map
          fill(TEM.x0, TEM.x0 + 1, 1, TEM.y1, 'L'); fill(TEM.x1 - 1, TEM.x1, 1, TEM.y1, 'L');
          for (let y = GATE.y0; y <= GATE.y1; y++) for (let x = TEM.x0; x <= TEM.x1; x++) if (x < 29 || x > 31) set(x, y, 'L');
          fill(GATE.t0[0], GATE.t0[1], GATE.ty0, GATE.ty1, 'L'); fill(GATE.t1[0], GATE.t1[1], GATE.ty0, GATE.ty1, 'L');
          fill(TB.x0, TB.x1, TB.y0, TB.y1, 'L');
          // Temple A: walls, the portico of two columns on the south, the three shrines on the north
          for (let y = TA.y0; y <= TA.y1; y++) { set(TA.x0, y, 'L'); set(TA.x1, y, 'L'); }
          for (let x = TA.x0; x <= TA.x1; x++) set(x, TA.y0, 'L');
          for (const x of [27, 28, 30, 32, 33]) set(x, TA.y0 + 1, 'L');                         // the shrines, with the walk before them
          for (let x = TA.x0; x <= TA.x1; x++) if (x < 29 || x > 31) set(x, 13, 'L');            // the wall between the hall and the transverse hall
          set(28, 15, 'L'); set(32, 15, 'L');                                                    // the two columns
          // the courts and the vestibule: side walls, cross walls with doors on the axis, the hymn pillars on the front
          for (let y = CW.y0; y <= CW.y1; y++) { set(CW.x0, y, 'L'); set(CW.x1, y, 'L'); }
          for (const y of [...CROSS, VS]) for (let x = CW.x0; x <= CW.x1; x++) if (x < 29 || x > 31) set(x, y, 'L');
          for (const x of PCOL) set(x, PORT, 'L');
          fill(28, 28, KI.y0, KI.y1, 'L'); fill(32, 32, KI.y0, KI.y1, 'L');                       // the columns of the kiosk and the screens between them
          // the shrine of Isis-Thermouthis (door on the west), the house of the ostraca (door on the west)
          for (let y = ISIS.y0; y <= ISIS.y1; y++) { set(ISIS.x0, y, y === 13 ? '.' : 'L'); set(ISIS.x1, y, 'L'); }
          for (let x = ISIS.x0; x <= ISIS.x1; x++) { set(x, ISIS.y0, 'L'); set(x, ISIS.y1, 'L'); }
          set(41, 12, 'L');                                                                       // the stela
          for (let y = OST.y0; y <= OST.y1; y++) { set(OST.x0, y, y === 30 || y === 31 ? '.' : 'L'); set(OST.x1, y, 'L'); }
          for (let x = OST.x0; x <= OST.x1; x++) { set(x, OST.y0, 'L'); set(x, OST.y1, 'L'); }
          set(43, 29, 'L'); set(43, 31, 'L');                                                     // the two jars of ostraca
          // Temple C: its enclosure with the door on the west, the vaulted room of eggs on the north, the shrine of the two mummies,
          // a basin of young crocodiles
          for (let y = TC.y0; y <= TC.y1; y++) { set(TC.x1, y, 'L'); if (y < TC.door[0] || y > TC.door[1]) set(TC.x0, y, 'L'); }
          for (let x = TC.x0; x <= TC.x1; x++) { set(x, TC.y0, 'L'); set(x, TC.y1, 'L'); }
          for (let x = NUR.x0; x <= NUR.x1; x++) set(x, NUR.y1 + 1, x === 59 || x === 60 ? '.' : 'L');   // the front wall of the room of eggs
          fill(NUR.x0 - 1, NUR.x0 - 1, NUR.y0, NUR.y1 + 1, 'L'); fill(NUR.x1 + 1, NUR.x1 + 1, NUR.y0, NUR.y1 + 1, 'L');   // and its ends
          for (let y = NUR.y0; y <= NUR.y1; y++) set(60, y, y === 8 ? '.' : 'L');                 // the stone wall that divides it
          set(61, 5, 'L'); set(61, 6, 'L');                                                       // the basin of eggs against the wall
          for (let y = TCS.y0; y <= TCS.y1; y++) { set(TCS.x0, y, y === 16 ? '.' : 'L'); }
          for (let x = TCS.x0; x <= TCS.x1; x++) { set(x, TCS.y0, 'L'); set(x, TCS.y1, 'L'); }
          set(63, 15, 'L'); set(63, 17, 'L');                                                     // the two biers
          fill(POOL.x0, POOL.x1, POOL.y0, POOL.y1, 'L');
          for (const [x, y] of STAT) set(x, y, 'L');
          set(...LIONESS, 'L'); set(...ALTAR, 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ナルムティス（今のメディネト・マーディ）のレネヌテト（ヘルムーティス）とソベクの神殿――中王国の神殿、プトレマイオス朝の三つの中庭と前室、柱廊、神域の南の大門、八本柱のキオスク、獅子とスフィンクスの並ぶ参道、イシス＝テルムティスの小祠、陶片の見つかった建物、ワニの神殿（神殿C）とその卵の部屋――と町の碁盤目の一部を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。各部の順序と名前（ピサ大学、ウィキペディア）、獅子の対と雌獅子と軸の上の祭壇の大きさ、高い周壁、神域が3世紀末から4世紀初めに砂に埋もれていったこと（ブレシャーニとジャンマルスティ）、イシドロスの四つの詩とその場所（マラヴェラ）、陶片の数（ブラスコ・トレス）、神殿Cと卵の部屋（ウィキペディア、ピサ大学）は、示した出典によります。描いた参道の長さ、各部のあいだの距離、壁・門・中庭・建物の大きさと高さ、像の数と種類、キオスク・前室・神殿・陶片の建物の形、神殿Cとその卵の部屋の場所と形、子ワニ、家並み、人物は、すべて推定です。';
        const PZD = {id: PZ, parentZone: DZ, parentCity: 'narmouthis', cityNodeId: 'narmouthis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ナルムティス — レネヌテトとソベクの神殿', shortTitle: 'ナルムティス — レネヌテトとソベクの神殿', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'ナルムティスの神殿', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: AX, y: PH - 3}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#c8ae84', wall2: '#b49870', band: '#8a6e4a', floor: '#c6b08a', floor2: '#bba47e'}, districtDoors: [], crowdR: 30, crowdMax: 20,
          hint: '南の端（参道）から入ります。北へ進むと、獅子とスフィンクスの並ぶ参道、八本柱のキオスク、神域の南の大門。門をくぐると柱廊、イシドロスの詩が刻まれた門柱、三つの中庭、そして中王国の神殿があります。神域の東の廊下にイシスの小祠と陶片の建物、神域の東の通りの向こうにワニの神殿があります。南の端から参道の地図へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let x = DR.x0; x <= DR.x1; x++) PZD.districtDoors.push({x, y: PH - 1, target: DZ, title: 'ナルムーティスの参道', label: '参道を南へ戻る', spawn: {x: 7, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = DR.x0; x <= DR.x1; x++) for (let y = 0; y < PH; y++) used.add(x + ',' + y);       // the axis stays open from end to end
        for (const k of ['38,13', '39,13', '37,13', '40,30', '40,31', '39,30', '39,31', '41,30', '41,31', '52,14', '52,15', '52,16', '51,15', '53,15',
          '59,9', '60,9', '59,10', '60,10', '60,8', '60,16', '59,16', '61,16', '24,35', '25,35']) used.add(k);
        for (let y = 1; y < PH; y++) for (const x of [20, 21, 22, 38, 39]) if (y <= 37) used.add(x + ',' + y);    // the corridors round the courts stay open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('gate', spot(26, 43), '巨大な南の門', 'ピサ大学の調査の解説によれば、スフィンクスの並ぶ長い参道は、神域の囲いの巨大な南の門を過ぎて、キオスクへ続いていた。神域とその付属の建物は遺跡のなかでいちばん大事な部分だが、メディネト・マーディには前2千年紀からキリスト教時代の終わりまでの遺跡があり、まだ調べられていない所が多い。この地図の門の大きさと高さは推定である。', S6.pisaIt, 'プトレマイオス朝');
        pLore('kiosk', spot(34, 43), '八本柱のキオスク', 'ウィキペディアによれば、神殿のプトレマイオス朝の部分は、八本の柱のキオスクを通り抜ける舗装された行列の道と、その先の柱廊と横長の前室からなる。プトレマイオス朝の町は碁盤目に区切られ、およそ1000 × 600 mの広さがあり、おもな神殿は町の西の部分にあった。町に城壁はなかった。この地図のキオスクの屋根と柱の形は推定である。', S6.wiki, 'プトレマイオス朝');
        pLore('lions', spot(26, 51), '参道の獅子と、軸の上の祭壇', 'ブレシャーニとジャンマルスティ（2014年）によれば、参道には二対の獅子の像が並ぶ。最初の一対は長さ約1.80 mで、四角い台の上にあり、同じギリシア語の奉納文が刻まれている。参道からのぼる斜路は、ヘレニズム風の天蓋の建物に続き、それがのちにキオスクに改められた。ヴォリアーノのキオスクの東側には、台が192 × 55 cmの雌獅子の像がある。南の入口には、石灰岩の大きな祭壇（149 × 148 cm、高さ54 cm）が軸の上に置かれている。この地図の像の数と並びは推定である。', S6.shedet, 'プトレマイオス朝');
        pLore('hymns', spot(26, 34), 'イシドロスの四つの詩', 'マラヴェラによれば、前88年から前80年のあいだに、イシドロスという、ほかに知られないギリシア系エジプト人が、ナルムティスの南の神殿のイシス＝ヘルムーティスと、ともに住む神々のために、四つのギリシア語の詩を捧げた。詩は1935年に、神殿の前庭の入口の門柱で、もとの場所のまま見つかった。門柱にはそれぞれ二つずつ、六脚韻の詩と哀歌調の詩が一つずつ刻まれている。', S6.mara, '前1世紀');
        pLore('porramanres', spot(34, 31), '神となった王ポラマンレス', 'マックス・プランク研究叢書の一章によれば、イシドロスの詩は、エジプトの言葉でも文字でもなくギリシア語で書かれているが、たたえているのは土地の神々――イシス＝レネヌテト（ギリシア語でイシス＝ヘルムーティス）、ソコノピス、アンコエス――と、ポラマンレスの名で呼ばれる、ナルムティスの最初の神殿を建てた王アメンエムハト3世である。四つ目の詩は、まるごとこの王に捧げられている。', S6.mprl, '前1世紀');
        pLore('templeA', spot(30, 19), '中王国の神殿', 'ピサ大学の解説によれば、ヴォリアーノは1935年から1939年にかけて、エジプトで今のところただ一つ、文字と彫刻に満ちたまま残る中王国の神殿を掘り出した。神殿はプトレマイオス朝とローマ時代の増築に囲まれて守られていた。ファイユームの主であるワニの神ソベクは、ここの神聖文字の文書で「ジアの生けるレネヌト」と呼ばれる蛇の女神と結びつけられていた。アメンエムハト3世と後継ぎのアメンエムハト4世が壁の浮き彫りに表され、神殿には二本の柱の広間と、三つの祠をもつ横長の間がある。', S6.pisaEn, '前19世紀');
        pLore('courts', spot(26, 24), '三つの中庭', 'ピサ大学の解説によれば、プトレマイオス朝の時代、おそらくプトレマイオス9世ソテル2世のもとで、三つの中庭と前室、そして北側に接するもう一つの神殿が、中王国の神殿に加えられた。この地図の中庭の広さと壁の高さは推定である。', S6.pisaEn, '前2〜前1世紀');
        pLore('isis', spot(39, 17), 'イシス＝テルムティスの小祠', 'ピサ大学の解説によれば、ファラオの神殿と神域の壁のあいだの東の廊下で、女性の姿をした立体のイシス＝テルムティスの小祠が見つかった。ブレシャーニとジャンマルスティ（2014年）は、そこに蛇の女神テルムティスの石の碑があると記す。この地図の小祠の大きさと形は推定である。', S6.pisaIt, 'プトレマイオス朝〜ローマ時代');
        pLore('ostraca', spot(39, 34), '陶片の文書', 'ブラスコ・トレスによれば、ナルムティスの文書は、1938年にヴォリアーノの率いた第四次の発掘で見つかり、エジプト語とギリシア語で書かれた約1500点の陶片（オストラコン）からなる。陶片の多くは明るい色の石灰質の土器で、書き手たちは墨がよく映えるこの種のかけらを好んだ。ナイルの赤い土の陶片は少ない。文字はふつう、かけらの外側のふくらんだ面に書かれている。', S6.ostr, '2〜3世紀');
        pLore('templeC', spot(50, 15), 'ワニの神殿（神殿C）', 'ウィキペディアによれば、発掘者が神殿Cと名づけたこの神殿は、二体のワニのミイラの祭儀のためのもので、1995年から1999年に発掘された。神殿の北で丸天井の部屋が見つかり、中は石の壁で二つに分けられ、壁に接して水盤がある。水盤からは30個を超えるワニの卵が見つかり、この部屋が子ワニを育てる所だったことを示すと考えられる。神殿の建物群は4世紀まで使われ、そのあと捨てられた。この地図の神殿Cの位置と形は推定である。', S6.wiki, 'プトレマイオス朝〜4世紀');
        pLore('nursery', spot(58, 11), '卵を温めた丸天井', 'ピサ大学の知らせによれば、プトレマイオス朝の神殿で特に興味深いのは、かつてワニの卵を孵すのに使われた丸天井の建物である。エッダ・ブレシャーニによれば、ここでは聖なるワニが育てられていた。この地図の部屋の大きさと、水盤のそばの子ワニは推定である。卵が見えるように、部屋の東半分は天井を外して描いた。', S6.pisaNews, 'プトレマイオス朝');
        pLore('decline', spot(34, 52), '砂に埋もれてゆく神域', 'ブレシャーニとジャンマルスティ（2014年）によれば、2世紀から4世紀にも町には人が住んでいたが、神殿の区域は3世紀の終わりから4世紀の初めにかけて少しずつ捨てられ、砂と瓦礫に覆われていった。人々は南へ移った。のちディオクレティアヌス帝の時代には、町の東の端に50 × 50 mの砦が築かれ、ヌミディア人の第四歩兵大隊が置かれた。アッダーの時代（3世紀後半）は、神域が静かになり始めたころにあたる。', S6.shedet, '3世紀');
        pLore('codices', spot(48, 40), 'マニ教の写本（後の時代）', 'イラン百科事典によれば、少なくとも七冊の4世紀のコプト語のマニ教のパピルス写本が、メディネト・マーディ（ギリシア語でナルムティス）から出たと言われてきた（おそらく誤りとされる）。写本は1929年に見つかり、交渉のすえチェスター・ビーティーとカール・シュミットが買い取った。七冊には、マニ教の詩編、シュナクシス、二つの版の『ケファライア』、説教集、行伝、マニの書簡集が含まれる。', S6.iran, '後の時代（4世紀）');
        pLore('where', spot(33, PH - 4), 'この地図について', pScope, S6.wiki, '推定');
        talker(PZD, 'scribe', '陶片に書く神官の書記 ハルパエシス（創作）', 'egyptian_priest', spot(41, 32),
          '白い陶片に、明日の手本を書いているところだ。デモティックとギリシア語を並べてね。',
          [['どうして陶片に？', 'パピルスは高い。明るい色の壺のかけらなら、墨がよく映える。'],
           ['誰が読むの？', '神殿の若い者たちだ。文字も、星の読み方も、ここで覚える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: null, head: 'none', props: []});
        talker(PZD, 'crockeeper', 'ワニを育てる神官 パケブキス（創作）', 'egyptian_priest', spot(57, 12),
          '卵はあの水盤のそばで、温かく眠っている。生まれた子は、いつか聖なるワニになる。',
          [['ワニを育てるの？', 'ソベクさまのためにな。死んだワニはミイラにして、奥の祠に祀る。'],
           ['怖くない？', '小さいうちはかわいいものさ。大きくなったら……まあ、そのときは逃げる。']],
          {sex: 'm', skin: '#8f6446', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#e6dcc6', len: 'knee', belt: '#8a6e4a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'reader', 'イシドロスの詩を読む女 タエシス（創作）', 'pattig', spot(34, 34),
          'この門柱の詩はギリシア語なの。でも、うたっているのはわたしたちのヘルムーティスさま。',
          [['何と書いてあるの？', '女神はいろいろな名で呼ばれるけれど、ほんとうはひとり。エジプト人は「ティウイス」と呼ぶ、って。'],
           ['誰が書いたの？', 'イシドロスという人。ずっと昔の人よ。名前が詩の終わりに刻んであるわ。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#d8c8a8', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'veil', color: '#8a5a4a'}, head: 'none', props: []});
        talker(PZD, 'farmer', '祭りの話をする農夫 オルセヌーフィス（創作）', 'pattig', spot(34, 56),
          'パコンの月には女神の祭りがあって、近くの村からも人が来るんだ。',
          [['どんな祭り？', '参道を行列が歩いて、みんなで歌う。帰り道は、腹いっぱい食べて飲む。'],
           ['近ごろは？', '人は減ったね。参道の砂を掃く者も少なくなった。']],
          {sex: 'm', skin: '#8a5e40', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#cbb894', len: 'knee', belt: '#5a3a22', mantle: null, head: 'none', props: []});
        challenger({
          id: 'narm_kiosk', name: 'キオスクの番人 ストトエティス（創作）', role: 'ナルムティスの神殿のキオスクを守る神官（創作の人物）', city: 'narmouthis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 21,
          label: 'ナルムティスのキオスクの試問', accolade: 'ナルムティスのキオスク', type: '神殿の記録', playerType: '伝承', theme: 'イシドロスの詩・ポラマンレス・ワニの卵',
          look: {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: '女神の門をくぐる前に、この神殿の言い伝えを尋ねよう。',
          stance: '門柱の詩の数、詩がたたえる王の名、ワニの神殿の部屋で見つかったものを、記録から確かめる。',
          evidence: 'マラヴェラはイシドロスの詩とその場所を、マックス・プランク研究叢書の一章は詩がたたえる神々と王を、ウィキペディアは神殿Cの卵の部屋を伝える。',
          sources: [S6.mara, S6.mprl, S6.wiki],
          questions: [
            {src: 0, q: 'イシドロスが神殿の前庭の入口の門柱に刻ませたギリシア語の詩は、いくつ？', choices: ['四つ', '二つ', '七つ'], answer: 0, hint: '二本の門柱に、二つずつ刻まれています。',
             explanation: 'マラヴェラによれば、イシドロスは前88年から前80年のあいだに四つのギリシア語の詩を捧げ、詩は門柱にそれぞれ二つずつ、六脚韻の詩と哀歌調の詩が一つずつ刻まれていた。', label: 'Maravela (Oslo 2023)', speech: '門柱を見てきたか。数えてみるといい。'},
            {src: 1, q: 'イシドロスの詩で、ポラマンレスの名でたたえられる、ナルムティスの最初の神殿を建てた王は？', choices: ['アメンエムハト3世', 'ラメセス2世', 'プトレマイオス9世ソテル2世'], answer: 0, hint: '中王国の王で、ファイユームの開拓を進めました。',
             explanation: 'マックス・プランク研究叢書の一章によれば、詩はポラマンレスの名で、ナルムティスの最初の神殿を建てた王アメンエムハト3世をたたえ、四つ目の詩はまるごとこの王に捧げられている。', label: 'MPRL Studies 10, ch. 12', speech: '奥の古い神殿を建てた王は、いまも神として祀られている。'},
            {src: 2, q: 'ワニの神殿（神殿C）の北の丸天井の部屋で、水盤から見つかったものは？', choices: ['30個を超えるワニの卵', '金の女神像', 'パピルスの巻物の束'], answer: 0, hint: 'この部屋は、子ワニを育てる所だったと考えられています。',
             explanation: 'ウィキペディアによれば、神殿Cの北の丸天井の部屋は石の壁で二つに分けられ、壁に接した水盤から30個を超えるワニの卵が見つかった。', label: 'Wikipedia, Medinet Madi', speech: '東の神殿の番人に聞けば、すぐにわかることだ。'}],
          scene: {opening: '八本の柱の陰で、頭を剃った神官が杖を軽く鳴らした。\n\n「キオスクの番人、ストトエティスだ。女神の門をくぐる前に、この神殿の言い伝えを尋ねよう。」',
            choices: [{id: 'goddess', label: 'ここの女神は？', reply: 'ヘルムーティスさま。蛇のお姿で、麦と倉を守ってくださる。ギリシア人はイシスとも呼ぶ。', trust: 2},
              {id: 'quiet', label: '人が少ないね。', reply: '昔ほどではない。それでも、祭りの日には参道がいっぱいになる。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。門柱の詩、詩がたたえる王、そして東の神殿の卵だ。', trust: 1}],
            closing: '答えられたら、女神の門をくぐるがいい。'}
        }, PZD, spot(26, 47));
        // the hook: the desert and the silt, the paved dromos with its lions and sphinxes and the altar, the kiosk, the gate and the
        // temenos, the portico, the hymn pillars, the vestibule and the courts, Temple A with its two columns and three shrines,
        // Temple B, the shrine of Isis, the house of the ostraca, Temple C with its room of eggs, its shrine and a basin of young
        // crocodiles, the houses of the town, sand drifting against the walls (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const sand = St('#d6bf92'), sand2 = St('#cbb284'), dust = St('#c9b38a'), lime = St('#e4d8be'), lime2 = St('#d6c8a8'), lime3 = St('#c8b896'),
            mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ebe5d6'), dark = St('#2e2620'), paint = St('#8a5236'), blue = St('#4a6a8a'),
            green = St('#5a7a4a'), croc = St('#4a5a3a'), croc2 = St('#3a4a2e'), egg = St('#f2ecdc'), water = St('#5e7f86'), palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30');
          // the ground: desert beyond the map, beaten sand inside it, a drift of sand against the west walls
          e.quad([-200, -.02, -200], [300, -.02, -200], [300, -.02, 300], [-200, -.02, 300], sand, EA, [40, -5, 60]);
          e.quad([-.5, .02, -.5], [PW - .5, .02, -.5], [PW - .5, .02, PH - .5], [-.5, .02, PH - .5], dust, EA, [36, -5, 54]);
          e.quad([TEM.x0 + 1.5, .025, .5], [TEM.x1 - 1.5, .025, .5], [TEM.x1 - 1.5, .025, GATE.y0 - .5], [TEM.x0 + 1.5, .025, GATE.y0 - .5], sand2, EA, [32, -5, 20]);
          for (let i = 0; i < 14; i++) e.prism(xi(-2 - hash(i, 1) * 30, hash(i, 2) * 110, 3 + hash(i, 3) * 4, 14), 0, .3 + hash(i, 4) * .6, sand2, EA);   // dunes to the west
          // the paved way: along the dromos, through the kiosk and the gate to the vestibule, and on south beyond the map
          e.quad([DR.x0 - .5, .03, VS + .5], [DR.x1 + .5, .03, VS + .5], [DR.x1 + .5, .03, 200], [DR.x0 - .5, .03, 200], lime2, PL, [AX, -5, 80]);
          for (let z = VS + 1; z < 200; z += 2) e.quad([DR.x0 - .5, .034, z - .5], [DR.x1 + .5, .034, z - .5], [DR.x1 + .5, .034, z + .5], [DR.x0 - .5, .034, z + .5], lime3, PL, [AX, -5, z]);
          e.quad([CW.x0 + .5, .03, CW.y0 - .5], [CW.x1 - .5, .03, CW.y0 - .5], [CW.x1 - .5, .03, VS + .5], [CW.x0 + .5, .03, VS + .5], lime3, PL, [AX, -5, 26]);
          // the statues along the dromos: two pairs of lions, then sphinxes, facing the way (sizes: estimates)
          const lying = (x, z, face, kind) => {                              // face: +1 looks east, -1 west
            box(x, 0, z, .9, .25, 1.0, lime3);
            box(x - face * .05, .25, z + .1, .48, .38, .78, lime);                                 // the body
            box(x + face * .04, .25, z - .38, .5, .55, .3, lime);                                  // the forepart
            for (const s of [-1, 1]) box(x + s * .16, .25, z - .58, .12, .1, .28, lime2);         // the paws
            if (kind === 'sphinx') { box(x, .8, z - .42, .3, .32, .28, lime); box(x, .78, z - .42, .44, .36, .2, lime2); }   // a human head with the headcloth
            else { box(x, .72, z - .44, .34, .3, .3, lime); box(x, .7, z - .4, .46, .38, .22, lime2); }                       // a lion's head and mane
          };
          for (const [x, y, kind] of STAT) lying(x, y, x < AX ? 1 : -1, kind);
          { const [x, y] = LIONESS; box(x, 0, y, .96, .25, .5, lime3); box(x, .25, y, .9, .36, .4, lime); box(x - .32, .25, y, .3, .55, .38, lime); box(x - .5, .62, y, .22, .24, .28, lime2); }
          { const [x, y] = ALTAR; box(x, 0, y, .75, .27, .74, lime); box(x, .27, y, .8, .06, .8, lime2); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(x + a * .32, .33, y + b * .32, .12, .08, .12, lime2); }
          // the kiosk: eight columns with floral capitals, architraves and low screens on its sides (forms: estimates)
          for (const y of KI.cols) for (const x of [28, 32]) {
            box(x, 0, y, .6, .2, .6, lime2); e.prism(xi(x, y, .26, 10), .2, 2.8, lime, ASH); e.prism(xi(x, y, .38, 10), 2.8, 3.25, lime2, ASH); box(x, 3.25, y, .7, .22, .7, lime3);
            if (y !== KI.cols[KI.cols.length - 1]) box(x, 0, y + 1, .2, 1.1, 1.4, lime2);              // the screen walls between the columns
          }
          for (const x of [28, 32]) span(x - .35, x + .35, KI.y0 - .4, KI.y1 + .4, 3.47, .45, lime2);
          for (const y of [KI.y0, KI.y1]) span(27.6, 32.4, y - .35, y + .35, 3.47, .45, lime2);
          for (const y of [45, 47]) span(27.8, 32.2, y - .12, y + .12, 3.5, .3, lime3);
          // the temenos of mud brick, high, with a narrower top; it runs on beyond the map to the north (estimates)
          const TWH = 4.2;
          for (const x0 of [TEM.x0 - .5, TEM.x1 - 1.5]) { span(x0, x0 + 2, -60, GATE.y1 + .5, 0, TWH - 1, mud, MB); span(x0 + .25, x0 + 1.75, -60, GATE.y1 + .5, TWH - 1, 1, mud2, MB); }
          for (const [a, b] of [[TEM.x0 - .5, 28.5], [31.5, TEM.x1 + .5]]) { span(a, b, GATE.y0 - .5, GATE.y1 + .5, 0, TWH - 1, mud, MB); span(a, b, GATE.y0 - .25, GATE.y1 + .25, TWH - 1, 1, mud2, MB); }
          span(TEM.x0 - .5, TEM.x1 + .5, -61, -59, 0, TWH, mud, MB);
          // the south gate: two stone towers, a lintel with a cornice, painted reliefs on the south faces (forms: estimates)
          for (const [a, b] of [GATE.t0, GATE.t1]) {
            const cx = (a + b) / 2, cz = (GATE.ty0 + GATE.ty1) / 2, w = b - a + 1, d = GATE.ty1 - GATE.ty0 + 1;
            box(cx, 0, cz, w, 2.6, d, lime2); box(cx, 2.6, cz, w - .4, 2.4, d - .4, lime2); box(cx, 5, cz, w - .2, .3, d - .2, lime);
            for (let k = 0; k < 2; k++) e.quad([a + .5 + k * 2.4, 1.0, GATE.ty1 + .52], [a + 2.3 + k * 2.4, 1.0, GATE.ty1 + .52], [a + 2.3 + k * 2.4, 4.0, GATE.ty1 + .35], [a + .5 + k * 2.4, 4.0, GATE.ty1 + .35], k ? blue : paint, PL, [cx, 3, GATE.ty1 + 3]);
          }
          span(28.5, 31.5, GATE.ty0 + .5, GATE.ty1 - .5, 3.8, 1.2, lime2); span(28.3, 31.7, GATE.ty0 + .3, GATE.ty1 - .3, 5, .3, lime);
          for (const [x, s] of [[28.6, 1], [31.4, -1]]) box(x, 0, GATE.ty0 + .9, .1, 3.6, 1.6, St('#6a4c30'), WD);   // the leaves, open
          // the portico: six columns and their architrave along the front of the vestibule
          for (const x of PCOL) { box(x, 0, PORT, .6, .2, .6, lime2); e.prism(xi(x, PORT, .25, 10), .2, 2.7, lime, ASH); e.prism(xi(x, PORT, .36, 10), 2.7, 3.1, lime2, ASH); box(x, 3.1, PORT, .7, .2, .7, lime3); }
          span(23.6, 36.4, PORT - .35, PORT + .35, 3.3, .4, lime2);
          // the vestibule and the courts: stone walls (roofs left out to show them), doors on the axis, the hymn pillars with Greek writing
          const CWH = 2.9;
          for (const x of [CW.x0, CW.x1]) span(x - .5, x + .5, CW.y0 - .5, VS + .5, 0, CWH, lime2);
          for (const y of [...CROSS, VS]) { span(CW.x0 - .5, 28.5, y - .5, y + .5, 0, CWH, lime2); span(31.5, CW.x1 + .5, y - .5, y + .5, 0, CWH, lime2); span(28.5, 31.5, y - .5, y + .5, CWH - .6, .6, lime3); }
          for (const x of [28, 32]) {                                                             // the pillars of the hymns
            box(x, 0, VS, 1.05, 3.4, 1.05, lime); box(x, 3.4, VS, 1.15, .2, 1.15, lime2);
            for (let r = 0; r < 14; r++) e.quad([x - .42, .5 + r * .19, VS + .53], [x + .42, .5 + r * .19, VS + .53], [x + .42, .53 + r * .19, VS + .53], [x - .42, .53 + r * .19, VS + .53], dark, PL, [x, 1.5, VS + 2]);
          }
          // Temple A: limestone walls with painted reliefs, two columns of papyrus bundles, three shrines with the goddess and the kings
          const AWH = 3.1;
          span(TA.x0 - .5, TA.x0 + .5, TA.y0 - .5, TA.y1 + .5, 0, AWH, lime); span(TA.x1 - .5, TA.x1 + .5, TA.y0 - .5, TA.y1 + .5, 0, AWH, lime);
          span(TA.x0 - .5, TA.x1 + .5, TA.y0 - .5, TA.y0 + .5, 0, AWH, lime);
          span(TA.x0 + .5, 28.5, 12.5, 13.5, 0, AWH, lime); span(31.5, TA.x1 - .5, 12.5, 13.5, 0, AWH, lime); span(28.5, 31.5, 12.5, 13.5, 2.3, .8, lime2);
          span(TA.x0 - .6, TA.x1 + .6, TA.y1 + .3, TA.y1 + .6, AWH - .4, .5, lime2);               // the lintel of the front
          for (const x of [28, 32]) { box(x, 0, 15, .55, .2, .55, lime2); for (const [dx, dz] of [[-.1, -.1], [.1, -.1], [-.1, .1], [.1, .1]]) e.prism(xi(x + dx, 15 + dz, .12, 8), .2, 2.6, lime, ASH); box(x, 2.6, 15, .5, .25, .5, lime2); }
          for (const [x0, z0, x1, z1] of [[TA.x0 + .52, 14, TA.x0 + .52, 17], [TA.x1 - .52, 14, TA.x1 - .52, 17], [TA.x0 + .52, 10.6, TA.x0 + .52, 12.4], [TA.x1 - .52, 10.6, TA.x1 - .52, 12.4]])
            for (let k = 0; k < 2; k++) { const t0 = k / 2 + .05, t1 = (k + .9) / 2; e.quad([x0, .5, z0 + (z1 - z0) * t0], [x1, .5, z0 + (z1 - z0) * t1], [x1, 2.4, z0 + (z1 - z0) * t1], [x0, 2.4, z0 + (z1 - z0) * t0], k ? blue : paint, PL, [AX, 1.5, 14]); }
          for (const [x, who] of [[27, 'king'], [28, 'king'], [30, 'goddess'], [32, 'king'], [33, 'king']]) {
            if (who === 'goddess') { box(x, 0, 10.2, .5, .3, .4, lime2); box(x, .3, 10.2, .34, 1.3, .3, lime); box(x, 1.6, 10.2, .14, .34, .18, green); box(x, 1.9, 10.1, .1, .12, .2, green); }   // Renenutet, snake-headed
            else if (x === 28 || x === 32) { box(x, .2, 10.2, .26, 1.0, .24, lime); box(x, 1.2, 10.2, .2, .26, .2, lime2); }   // the kings beside her (estimate)
          }
          for (const x of [28, 30, 32]) e.quad([x - .45, .02, 9.52], [x + .45, .02, 9.52], [x + .45, 2.2, 9.52], [x - .45, 2.2, 9.52], dark, PL, [x, 1, 11]);   // the dark backs of the shrines
          // Temple B: a block with a cornice, its front turned to the north (estimate)
          span(TB.x0 - .5, TB.x1 + .5, TB.y0 - .5, TB.y1 + .5, 0, 4.0, lime2); span(TB.x0 - .7, TB.x1 + .7, TB.y0 - .7, TB.y1 + .7, 4.0, .3, lime);
          // the shrine of Isis-Thermouthis with the stela of the snake goddess
          span(ISIS.x0 - .5, ISIS.x1 + .5, ISIS.y0 - .5, ISIS.y0 + .5, 0, 2.6, lime); span(ISIS.x0 - .5, ISIS.x1 + .5, ISIS.y1 - .5, ISIS.y1 + .5, 0, 2.6, lime);
          span(ISIS.x1 - .5, ISIS.x1 + .5, ISIS.y0 - .5, ISIS.y1 + .5, 0, 2.6, lime);
          span(ISIS.x0 - .5, ISIS.x0 + .5, ISIS.y0 - .5, 12.5, 0, 2.6, lime); span(ISIS.x0 - .5, ISIS.x0 + .5, 13.5, ISIS.y1 + .5, 0, 2.6, lime); span(ISIS.x0 - .6, ISIS.x0 + .6, 12.4, 13.6, 2.0, .6, lime2);
          box(41, 0, 12, .7, .25, .4, lime2); box(41, .25, 12, .56, 1.1, .16, white); e.prism(xi(41, 11.9, .18, 12), 1.35, 1.48, white, ASH);
          box(41, .55, 12.09, .12, .5, .02, green); box(41, 1.05, 12.09, .2, .12, .02, green);    // the snake goddess on the stela
          // the house of the ostraca: mud brick, a door to the west, benches, two jars, sherds on the floor
          for (const [x0, x1, z0, z1] of [[OST.x0 - .5, OST.x1 + .5, OST.y0 - .5, OST.y0 + .5], [OST.x0 - .5, OST.x1 + .5, OST.y1 - .5, OST.y1 + .5], [OST.x1 - .5, OST.x1 + .5, OST.y0 - .5, OST.y1 + .5], [OST.x0 - .5, OST.x0 + .5, OST.y0 - .5, 29.5], [OST.x0 - .5, OST.x0 + .5, 31.5, OST.y1 + .5]])
            span(x0, x1, z0, z1, 0, 2.4, mud, MB);
          for (const y of [29, 31]) { e.prism(xi(43, y, .34, 10), 0, .75, mud3, EA); e.prism(xi(43, y, .22, 10), .75, .9, mud3, EA); }
          span(41, 41.6, 28, 32.6, 0, .4, mud2, MB);
          for (let i = 0; i < 12; i++) e.quad([41.6 + hash(i, 1) * 1.6, .04, 28 + hash(i, 2) * 4.6], [41.8 + hash(i, 1) * 1.6, .04, 28 + hash(i, 2) * 4.6], [41.8 + hash(i, 1) * 1.6, .04, 28.15 + hash(i, 2) * 4.6], [41.6 + hash(i, 1) * 1.6, .04, 28.15 + hash(i, 2) * 4.6], white, PL, [42, -5, 30]);
          // Temple C: its enclosure of mud brick with a stone door on the west, the vaulted room of eggs divided by a stone wall with
          // the basin, the shrine with the two crocodile mummies on their biers, a basin with two young crocodiles (all: estimates)
          e.quad([TC.x0 + .5, .03, TC.y0 + .5], [TC.x1 - .5, .03, TC.y0 + .5], [TC.x1 - .5, .03, TC.y1 - .5], [TC.x0 + .5, .03, TC.y1 - .5], lime3, PL, [60, -5, 14]);
          span(TC.x0 - .5, TC.x1 + .5, TC.y0 - .5, TC.y0 + .5, 0, 3, mud, MB); span(TC.x0 - .5, TC.x1 + .5, TC.y1 - .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x1 - .5, TC.x1 + .5, TC.y0 - .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x0 - .5, TC.x0 + .5, TC.y0 - .5, TC.door[0] - .5, 0, 3, mud, MB); span(TC.x0 - .5, TC.x0 + .5, TC.door[1] + .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x0 - .8, TC.x0 + .8, TC.door[0] - 1.1, TC.door[0] - .5, 0, 3.6, lime); span(TC.x0 - .8, TC.x0 + .8, TC.door[1] + .5, TC.door[1] + 1.1, 0, 3.6, lime);
          span(TC.x0 - .8, TC.x0 + .8, TC.door[0] - 1.1, TC.door[1] + 1.1, 3.0, .6, lime); span(TC.x0 - .9, TC.x0 + .9, TC.door[0] - 1.2, TC.door[1] + 1.2, 3.6, .2, lime2);
          for (let x = NUR.x0; x <= NUR.x1; x++) if (x !== 59 && x !== 60) span(x - .5, x + .5, NUR.y1 + .5, NUR.y1 + 1.5, 0, 2.6, mud2, MB);
          span(58.5, 60.5, NUR.y1 + .5, NUR.y1 + 1.5, 2.0, .6, mud2, MB);
          for (const x of [NUR.x0 - 1, NUR.x1 + 1]) span(x - .5, x + .5, NUR.y0 - .5, NUR.y1 + 1.5, 0, 2.6, mud2, MB);
          for (let k = 0; k <= 6; k++) { const a = k / 6 * Math.PI, y0 = 1.6 + Math.sin(a) * 1.1, z = NUR.y0 - .5 + (NUR.y1 - NUR.y0 + 1) * (1 - Math.cos(a)) / 2;   // the barrel vault, its crown along x
            span(NUR.x0 - .5, 59.5, z - .45, z + .45, y0, .3, mud3, MB);                              // the west half under its vault
            for (const x of [62.5, 65.5]) span(x - .2, x + .2, z - .45, z + .45, y0, .3, mud3, MB); }   // the east half left open between two ribs, to show the eggs
          for (let y = NUR.y0; y <= NUR.y1; y++) if (y !== 8) span(59.6, 60.4, y - .5, y + .5, 0, 1.6, lime2);   // the dividing wall
          span(60.5, 61.5, 4.5, 6.5, 0, .5, lime2); e.quad([60.6, .51, 4.6], [61.4, .51, 4.6], [61.4, .51, 6.4], [60.6, .51, 6.4], sand2, EA, [61, 1, 5.5]);
          for (let i = 0; i < 11; i++) { const x = 60.75 + (i % 3) * .25, z = 4.75 + Math.floor(i / 3) * .42; e.prism(xi(x, z, .07, 7), .5, .62, egg, ASH); }   // the eggs in the basin
          for (let x = TCS.x0; x <= TCS.x1; x++) { span(x - .5, x + .5, TCS.y0 - .5, TCS.y0 + .5, 0, 3.2, lime); span(x - .5, x + .5, TCS.y1 - .5, TCS.y1 + .5, 0, 3.2, lime); }
          span(TCS.x0 - .5, TCS.x0 + .5, TCS.y0 - .5, 15.5, 0, 3.2, lime); span(TCS.x0 - .5, TCS.x0 + .5, 16.5, TCS.y1 + .5, 0, 3.2, lime); span(TCS.x0 - .6, TCS.x0 + .6, 15.4, 16.6, 2.5, .7, lime2);
          span(TCS.x1 - .5, TCS.x1 + .5, TCS.y0 - .5, TCS.y1 + .5, 0, 3.2, lime);
          for (const y of [15, 17]) { box(63, 0, y, 1.6, .5, .6, lime2); box(63, .5, y, 1.4, .18, .3, croc2); box(62.3, .5, y, .3, .14, .22, croc2); box(63.8, .52, y, .5, .08, .12, croc2); }   // the two mummies on their biers
          { const a = POOL.x0 - .5, b = POOL.x1 + .5, c = POOL.y0 - .5, d = POOL.y1 + .5;                 // the rim of the basin, the water a little below it
            span(a, b, c, c + .25, 0, .4, lime2); span(a, b, d - .25, d, 0, .4, lime2); span(a, a + .25, c, d, 0, .4, lime2); span(b - .25, b, c, d, 0, .4, lime2);
            e.quad([a + .25, .22, c + .25], [b - .25, .22, c + .25], [b - .25, .22, d - .25], [a + .25, .22, d - .25], water, PL, [56, 0, 19.5]); }
          for (const [x, z, d] of [[55.6, 19.2, 1], [56.6, 20.4, -1]]) { box(x, .2, z, .55, .1, .14, croc); box(x + d * .36, .2, z, .18, .08, .1, croc); box(x - d * .38, .2, z, .26, .05, .05, croc2); }   // two young crocodiles (estimate)
          // the houses of the town: blocks of mud brick with whitewash on some, windows, parapets, dovecotes
          HOUSES.forEach(([x0, x1, y0, y1], i) => {
            const w = x1 - x0 + 1, n = w > 9 ? 2 : 1;
            for (let k = 0; k < n; k++) {
              const a = x0 - .4 + k * w / n, b = x0 - .6 + (k + 1) * w / n, ht = 1.8 + hash(i, k) * 1.8, c = [mud, mud2, mud3, white][Math.floor(hash(k, i) * 4)];
              span(a, b, y0 - .4, y1 + .4, 0, ht, c, MB); span(a, b, y0 - .4, y1 + .4, ht, .22, c === white ? lime : mud2, MB);
              for (let j = 0; j < Math.floor((b - a) / 1.6); j++) { const wx = a + .6 + j * 1.6; e.quad([wx, ht - .8, y1 + .42], [wx + .36, ht - .8, y1 + .42], [wx + .36, ht - .35, y1 + .42], [wx, ht - .35, y1 + .42], dark, PL, [wx, 1, y1 + 2]); }
              if (hash(i, k + 7) > .72) { e.prism(xi((a + b) / 2, (y0 + y1) / 2, .8, 10), ht, ht + 1.4, white, MB); e.prism(xi((a + b) / 2, (y0 + y1) / 2, .45, 10), ht + 1.4, ht + 1.9, white, MB); }
            }
            e.quad([x0 + .5, .02, y1 + .44], [x0 + 1.4, .02, y1 + .44], [x0 + 1.4, 1.5, y1 + .44], [x0 + .5, 1.5, y1 + .44], St('#5a4028'), WD, [x0, 1, y1 + 2]);
          });
          // sand drifting against the walls of the temenos (estimate) and a few palms in the town
          for (let i = 0; i < 10; i++) e.prism(xi(TEM.x0 + 2.3, 2 + i * 3.6, .9, 12), 0, .14, sand2, EA);
          for (let i = 0; i < 6; i++) e.prism(xi(TEM.x1 - 2.3, 20 + i * 3, .8, 12), 0, .12, sand2, EA);
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          for (const [x, z] of [[12, 41.5], [47, 40], [60, 39], [36, 68], [46, 82], [25, 96], [11, 27.5], [48, 27]]) palm(x, z, 4.5 + hash(x, z) * 2);
          // beyond the map: the town goes on to the east and the south (estimates)
          for (let i = 0; i < 40; i++) { const x = 74 + hash(i, 8) * 80, z = -10 + hash(i, 9) * 140; box(x, 0, z, 4 + hash(i, 10) * 6, 1.8 + hash(i, 11) * 1.8, 4 + hash(i, 12) * 5, [mud, mud2, mud3][i % 3], MB); }
          for (let i = 0; i < 24; i++) { const side = i % 2 ? 1 : -1, x = AX + side * (6 + hash(i, 13) * 36), z = PH + 3 + hash(i, 14) * 60; if (Math.abs(x - AX) < 5) continue;
            box(x, 0, z, 4 + hash(i, 15) * 5, 1.8 + hash(i, 16) * 1.6, 4 + hash(i, 17) * 4, [mud, mud2, mud3][i % 3], MB); }
          for (let y = PH + 1; y < 200; y += 4) for (const x of [DR.x0 - 2, DR.x1 + 2]) lying(x, y, x < AX ? 1 : -1, 'sphinx');   // the dromos goes on to the south
        };
        // the crowd: priests and townsfolk on the dromos, in the courts and in the lanes (estimates)
        {
          let seed = 811; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[29, 104, 29, 52], [31, 100, 31, 54], [30, 90, 30, 20], [21, 36, 21, 10], [39, 36, 39, 18], [47, 30, 47, 4], [48, 42, 70, 42], [25, 42, 25, 105], [35, 64, 35, 104], [11, 42, 11, 104], [60, 52, 60, 64]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door at the north end of the map of the dromos (7–8, 3)
        window.mhNarmSanctuaryLate = () => {
          const D = OVERWORLD_ZONES[DZ] || INTERIOR_ZONES[DZ]; if (!D || PZD.__door) return; PZD.__door = true;
          const r = D.grid[3]; if (r) D.grid[3] = r.slice(0, 7) + '::' + r.slice(9);
          D.districtDoors = D.districtDoors || [];
          for (const x of [7, 8]) D.districtDoors.push({x, y: 3, target: PZ, title: 'レネヌテトとソベクの神殿（実寸）', label: '北へ、神殿の南の大門と中庭へ', spawn: {x: AX, y: PH - 3}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhNarmSanctuary) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhNarmSanctuaryLate(); } catch (err) { console.error(err); } return r; };
            f.__mhNarmSanctuary = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhNarmSanctuaryLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-narmouthis-temple-end*/
