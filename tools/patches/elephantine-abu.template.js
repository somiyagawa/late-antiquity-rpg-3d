    /*mh-elephantine-abu*/
    {
      // ===== 2026-12-14 (25): Elephantine — the old town on the southern tip of the island (Abu, Yeb), as a traveller of the later
      // 3rd century AD might have found it, walked at 2 m a tile: the harbour on the north-east with a Roman monumental staircase
      // and a small sanctuary, the houses of the town, the temple of Satet and the kiosk before it, the corridor nilometer of Satet
      // going down to the Nile, the cemetery of the sacred rams with four obelisks, the temple of Khnum (temple house, pronaos,
      // forecourt, the great granite portal) with its terrace on the river, the nilometer of Khnum below the south balustrade, and
      // the granite boulders of the island.
      // From the sources (read in search results, 2026-12-14): the island's names and size (Wikipedia); Strabo 17.1.48 on Syene,
      // Elephantine, the temple of Cnuphis and the nilometer; the two nilometers (Wikipedia, Lonely Planet); the New Kingdom temple
      // of Khnum and its rebuilding from Nectanebo II (Arnold 2017); the granite door jambs of Nectanebo II's portal (Biblical
      // Archaeology Society); the Ptolemaic extensions and the Augustan terrace, the Roman staircase and sanctuary near the harbour,
      // the ram cemetery between the temples (PATHS); the latest decoration under Antoninus Pius (Smithsonian); the Satet temple of
      // Ptolemy VI with its kiosk (Wikipedia) and Hatshepsut's temple in its foundations (Bluffton University); the triad (Wikipedia);
      // a ram mummy (Egyptian Ministry) and an obelisk of the ram tomb (Metropolitan Museum); the Jewish colony and its temple of
      // Yaho (Encyclopaedia Iranica) and the Aramaic papyri (Lepper); the frontier (Akroterion; PATHS on Syene). The shape of the
      // shore, the place, orientation and size of every building, the houses, the harbour and the people are estimated.
      const EZ = 'elephantine_abu', CZ = 'elephantine';
      if (!INTERIOR_ZONES[EZ]) {
        const S10 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Elephantine', title: 'Wikipedia, “Elephantine”'},
          wpw: {url: 'https://www.wikiwand.com/en/articles/Elephantine', title: 'Wikiwand (Wikipedia), “Elephantine”'},
          lp: {url: 'https://www.lonelyplanet.com/pois/1436980', title: 'Lonely Planet, “Ruins of Abu”'},
          lp2: {url: 'https://www.lonelyplanet.com/pois/1432244', title: 'Lonely Planet, “Elephantine Island”'},
          st: {url: 'https://textbase.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/48', title: 'Strabo, Geography 17.1.48 (tr. Hamilton and Falconer)'},
          arn: {url: 'https://core.ac.uk/download/524648395.pdf', title: 'F. Arnold, “Elephantine, Ägypten. Der Chnumtempel des Neuen Reiches”, e-Forschungsberichte des DAI 2017'},
          bas: {url: 'https://library.biblicalarchaeology.org/department/destinations-the-enchanted-island/', title: 'Biblical Archaeology Society, “Destinations: The Enchanted Island”'},
          pa: {url: 'https://paths-erc.eu/sacri-lapides-aegypti/elephantine/', title: 'PATHS (ERC), “Sacri lapides Aegypti: Elephantine”'},
          pas: {url: 'https://paths-erc.eu/sacri-lapides-aegypti/aswan/', title: 'PATHS (ERC), “Sacri lapides Aegypti: Aswan”'},
          si: {url: 'https://si.edu/object/archives/components/sova-eepa-1973-001-ref35068', title: 'Smithsonian Institution Archives, “The Ruins of Elephantine Island. Aswan, Egypt”'},
          sat: {url: 'https://en.wikipedia.org/wiki/Temple_of_Satet', title: 'Wikipedia, “Temple of Satet”'},
          blu: {url: 'https://homepages.bluffton.edu/~SULLIVANM/egypt/aswan/satet.html', title: 'Bluffton University (M. Sullivan), “Satet Temple”'},
          tri: {url: 'https://en.wikipedia.org/wiki/Satis_(goddess)', title: 'Wikipedia, “Satis (goddess)”'},
          ram: {url: 'https://egymonuments.gov.eg/collections/mummy-of-ram-7/', title: 'Egyptian Ministry of Tourism and Antiquities, “Ram Mummy”'},
          met: {url: 'https://metmuseum.org/art/collection/search/565085', title: 'The Metropolitan Museum of Art, “Obelisk” (Ptolemaic Period)'},
          ir: {url: 'https://www.iranicaonline.org/?p=8816', title: 'Encyclopaedia Iranica, on the Jewish colony at Elephantine'},
          lep: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/5571/1/12_Lepper_Faith_2015.pdf', title: 'V. Lepper, “The Jewish Community at Elephantine” (2015)'},
          ak: {url: 'https://akroterion.journals.ac.za/pub/article/view/944/972', title: 'Akroterion, “On the withdrawal of the Roman troops from the Dodecaschoenos in AD 298”'},
          ms: {url: 'https://journals.ub.uni-heidelberg.de/index.php/mittsag/article/view/85851/80226', title: 'MittSAG 24, on the Dodekaschoinos'}
        };
        const PW = 120, PH = 96, AY = 68;                                       // the axis of the temple of Khnum runs east–west at y = 68, the temple facing the river
        const xl = (y) => y <= 60 ? 6 : 6 + Math.round((y - 60) * .9), xr = (y) => y <= 76 ? 101 : 101 - Math.round((y - 76) * .8);
        const land = (x, y) => y >= 1 && y <= 93 && x >= xl(y) && x <= xr(y);   // the southern tip of the island (shape: estimate)
        const EN = {x0: 40, x1: 92, y0: 52, y1: 84};                            // the enclosure of Khnum (estimate)
        const TEM = {x0: 46, x1: 72, y0: 60, y1: 76, p: 60, san: [48, 54, 64, 72], naos: [50, AY]};
        const HCOL = [75, 78, 81].flatMap(x => [62, 65, 71, 74].map(y => [x, y])), FCOL = [84, 87, 90].flatMap(x => [[x, 58], [x, 78]]);
        const JAMB = [[92, AY - 3], [92, AY + 3]];                              // the granite door jambs of the great portal
        const TER = {x0: 93, x1: 100, y0: 56, y1: 80}, KNIL = [96, 81];          // the terrace on the river and the nilometer of Khnum
        const SAT = {x0: 54, x1: 66, y0: 30, y1: 42, san: [56, 61, 33, 39], naos: [58, 36]}, SY = 36, KIO = {x0: 69, x1: 73, y0: 34, y1: 38};
        const SNIL = {x0: 90, x1: 101};                                         // the corridor nilometer of Satet, going down east to the river at y = SY
        const RAMS = {x0: 66, x1: 86, y0: 44, y1: 51, ch: [75, 77, 46, 48], obe: [[73, 45], [79, 45], [73, 49], [79, 49]]};
        const SARC = [[68, 71, 45], [81, 84, 45], [68, 71, 49], [81, 84, 49]];
        const QUAY = {x0: 96, x1: 101, y0: 3, y1: 24}, STAIR = {x0: 91, x1: 95, y0: 9, y1: 13}, RS = {x0: 82, x1: 90, y0: 7, y1: 15, naos: [85, 11]};
        const HOUSES = [[9, 22, 3, 10], [9, 22, 13, 18], [26, 40, 3, 10], [26, 40, 13, 18], [44, 52, 3, 10], [44, 52, 13, 18], [56, 66, 3, 10], [56, 66, 13, 18], [70, 78, 3, 10], [70, 78, 13, 18],
          [9, 22, 22, 30], [26, 40, 22, 30], [44, 50, 22, 28], [9, 22, 34, 42], [26, 40, 34, 42], [44, 50, 32, 40], [9, 22, 46, 54], [26, 36, 46, 54], [44, 50, 44, 50],
          [12, 24, 58, 66], [26, 34, 60, 70], [22, 32, 74, 82]];
        const BOULDERS = [[7, 57], [12, 71], [26, 84], [34, 90], [46, 90], [62, 89]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(land(x, y) ? '.' : '~'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined && land(x, y)) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          // the enclosure of Khnum, with gates to the east (the granite portal), the north (the ram cemetery) and the west (the town)
          const gw = []; for (let d = -2; d <= 2; d++) gw.push([EN.x1, AY + d]); for (let d = -1; d <= 1; d++) gw.push([EN.x0, AY + d]); for (let x = 70; x <= 72; x++) gw.push([x, EN.y0]);
          rect(EN.x0, EN.x1, EN.y0, EN.y1, gw);
          rect(TEM.x0, TEM.x1, TEM.y0, TEM.y1, [[TEM.x1, AY - 1], [TEM.x1, AY], [TEM.x1, AY + 1]]);
          for (let y = TEM.y0 + 1; y < TEM.y1; y++) if (y !== AY && y !== TEM.y0 + 2 && y !== TEM.y1 - 2) set(TEM.p, y, 'L');
          rect(TEM.san[0], TEM.san[1], TEM.san[2], TEM.san[3], [[TEM.san[1], AY]]); set(TEM.naos[0], TEM.naos[1], 'L');
          for (let x = TEM.x1 + 1; x <= 82; x++) { set(x, TEM.y0, 'L'); set(x, TEM.y1, 'L'); }               // the screen walls of the pronaos
          for (const [x, y] of [...HCOL, ...FCOL]) set(x, y, 'L');
          // the terrace: balustrades to the north and south, the nilometer of Khnum going down below the south balustrade
          for (let x = TER.x0; x <= TER.x1; x++) { if (x > TER.x0 + 1) set(x, TER.y0, 'L'); if (x !== KNIL[0]) set(x, TER.y1, 'L'); }
          for (let y = KNIL[1]; y <= KNIL[1] + 2; y++) { set(KNIL[0] - 1, y, 'L'); set(KNIL[0] + 1, y, 'L'); }
          // the temple of Satet, the kiosk before it, and the corridor nilometer of Satet
          rect(SAT.x0, SAT.x1, SAT.y0, SAT.y1, [[SAT.x1, SY - 1], [SAT.x1, SY], [SAT.x1, SY + 1]]);
          rect(SAT.san[0], SAT.san[1], SAT.san[2], SAT.san[3], [[SAT.san[1], SY]]); set(SAT.naos[0], SAT.naos[1], 'L');
          for (const [x, y] of [[KIO.x0, KIO.y0], [KIO.x1, KIO.y0], [KIO.x0, KIO.y1], [KIO.x1, KIO.y1]]) set(x, y, 'L');
          for (let x = SNIL.x0; x <= SNIL.x1; x++) { set(x, SY - 1, 'L'); set(x, SY + 1, 'L'); }
          // the cemetery of the sacred rams: a walled yard with a chapel, four obelisks and rows of coffins
          rect(RAMS.x0, RAMS.x1, RAMS.y0, RAMS.y1, [[RAMS.x0, 47], [RAMS.x1, 47], [70, RAMS.y1], [71, RAMS.y1], [72, RAMS.y1]]);
          fill(RAMS.ch[0], RAMS.ch[1], RAMS.ch[2], RAMS.ch[3], 'L'); for (const [x, y] of RAMS.obe) set(x, y, 'L');
          for (const [x0, x1, y] of SARC) fill(x0, x1, y, y, 'L');
          // the harbour: the small Roman sanctuary at the head of the staircase
          rect(RS.x0, RS.x1, RS.y0, RS.y1, [[RS.x1, 10], [RS.x1, 11], [RS.x1, 12]]); set(RS.naos[0], RS.naos[1], 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          for (const [x, y] of BOULDERS) fill(x, x + 1, y, y + 1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'エレファンティネの島の南の古い町――北東の港とローマ時代の大階段と小さな聖所、町の家並み、サテトの神殿と前の小堂、ナイルへ下るサテトの水位計、聖なる雄羊の墓地と四本のオベリスク、クヌム神殿（奥の神殿・前室・前庭・花崗岩の大門）と川岸のテラス、テラスの南のクヌムの水位計、島の花崗岩の岩――を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。島の名と大きさ（ウィキペディア）、ストラボンの記述、二つの水位計（ウィキペディア、ロンリープラネット）、クヌム神殿の歴史（アーノルド、聖書考古学協会、PATHS、スミソニアン協会）、サテト神殿（ウィキペディア、ブラフトン大学）、三柱の神（ウィキペディア）、雄羊の墓地（PATHS、エジプト観光考古省、メトロポリタン美術館）、ユダヤ人の神殿とアラム語の文書（イラン百科事典、レッパー）、国境とシエネ（アクロテリオン誌、ドイツ・スーダン考古学協会誌、PATHS）は、示した出典によります。島の岸の形、すべての建物の位置・向き・大きさ、町の家並み、港、人物は推定です。神殿の屋根は、中を見せるため省き、町の家は見通しのため実際より低く描きました。';
        const PZD = {id: EZ, parentZone: CZ, parentCity: 'elephantine', cityNodeId: 'elephantine', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'エレファンティネ — 島の南の古い町', shortTitle: 'エレファンティネ — 島の南の古い町', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'クヌムとサテトの島', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: 99, y: 22}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#cdb894', wall2: '#bba680', band: '#8a6e4a', floor: '#c8b48c', floor2: '#bca882'}, districtDoors: [], crowdR: 30, crowdMax: 22,
          hint: '北東の港から入ります。港の西にローマ時代の大階段と小さな聖所。南へ下ると、サテトの神殿とその前の小堂、東の岸へ下るサテトの水位計。その南が聖なる雄羊の墓地、さらに南が島の南端を占めるクヌム神殿です。神殿の正面は東、ナイルの側を向き、川岸のテラスの南にクヌムの水位計があります。港の東の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[EZ] = PZD;
        for (let y = 20; y <= 24; y++) PZD.districtDoors.push({x: QUAY.x1, y, target: CZ, title: 'エレファンティネの町', label: '東へ、町へ戻る', spawn: {x: 11, y: 8}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = EN.x0; x <= QUAY.x1; x++) for (let y = AY - 2; y <= AY + 2; y++) used.add(x + ',' + y);   // the axis of Khnum stays open
        for (let x = SAT.x1; x <= SNIL.x1; x++) used.add(x + ',' + SY);                                          // the way to the nilometer of Satet
        for (let y = QUAY.y0; y <= QUAY.y1; y++) for (let x = QUAY.x1 - 2; x <= QUAY.x1; x++) used.add(x + ',' + y);   // the quay stays open
        for (let y = STAIR.y0; y <= STAIR.y1; y++) for (let x = STAIR.x0; x <= STAIR.x1; x++) used.add(x + ',' + y);
        for (let y = KNIL[1] - 1; y <= KNIL[1] + 1; y++) used.add(KNIL[0] + ',' + y);
        for (const [x, y] of [[RAMS.x0 - 1, 47], [RAMS.x1 + 1, 47], [RAMS.x0 + 1, 47], [RAMS.x1 - 1, 47], [71, RAMS.y1 - 1], [71, RAMS.y1 + 1], [71, EN.y0 + 1], [EN.x0 - 1, AY], [SAT.san[1] + 1, SY], [TEM.san[1] + 1, AY]]) used.add(x + ',' + y);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(94, 26), '象の島', 'ウィキペディアのまとめによれば、エレファンティネはアスワンのナイルに浮かぶ島で、長さ約1200 m、幅約400 m。古代エジプト語では「象」を意味するアブと呼ばれ、コプト語ではイエーブ、ヘブライ語ではイェーヴと呼ばれた。島はエジプトとヌビアの境に立っていた。', S10.wp, 'ファラオ時代〜');
        pLore('ivory', spot(88, 20), '象と象牙', 'ロンリープラネットの案内によれば、島の南の端が古代のアブの町の跡である。アブという名は「象」と「象牙」の両方を意味し、この島が象牙の交易で大きな役割を果たしたことを思い出させる。', S10.lp2, 'ファラオ時代〜');
        pLore('strabo', spot(93, 18), 'ストラボンの見た島', 'ストラボン（17.1.48）は、シエネはエチオピアとエジプトの境にある町で、エレファンティネはシエネの半スタディオン前にあるナイルの島だと書く。島には町があり、クヌピス（クヌム）の神殿と、メンフィスのものに似た水位計がある、という。', S10.st, '前1世紀末〜後1世紀初め');
        pLore('nilometer', spot(88, 34), '水位を読む井戸', 'ストラボン（17.1.48）によれば、水位計はナイルの岸の井戸で、ぴったり合わせた石で造られ、壁にはナイルの最も高い・低い・中ほどの増水の印が刻まれている。井戸の水は川と同時に上り下りする。印を調べる者は結果を人々に知らせ、農夫は水の配分に、役人は税の見積もりに役立てた。', S10.st, '前1世紀末〜後1世紀初め');
        pLore('satnil', spot(88, 39), 'サテトの水位計', 'ウィキペディアのまとめによれば、エレファンティネには水位計が二つある。よく知られるのはサテトの神殿の近くの、石の階段が下っていく廊下形の水位計で、エジプトで最も古い水位計の一つ。最後に建て直されたのはローマ時代で、19世紀まで使われた。川へ下る90段には、アラビア数字・ローマ数字・ヒエログリフの数字が刻まれている（アラビア数字は後の時代のもの）。この地図の廊下の長さは縮めてある。', S10.wpw, 'ローマ時代');
        pLore('khnil', spot(93, 78), 'クヌムの水位計', 'ロンリープラネットの案内によれば、クヌム神殿の水位計は神殿の南の欄干の下にある。第26王朝に造られ、石の階段が小さな水盤まで下り、ナイルの最も高い水位を測った。この地図の階段と水盤の形は推定である。', S10.lp, '第26王朝〜');
        pLore('khnum', spot(42, 72), 'クヌム神殿の建て替え', 'アーノルド（2017年）によれば、新王国のクヌム神殿はトトメス3世が建て、アメンヘテプ2世が大きく広げ、何百年ものあいだエレファンティネの町の姿を決めていた。それがネクタネボ2世（前360〜342年）のときから、しだいに新しい神殿に建て替えられた。古い神殿の石の多くは、新しい神殿の土台に使われている。', S10.arn, '新王国〜第30王朝');
        pLore('portal', spot(90, 64), '花崗岩の大門', '聖書考古学協会の案内によれば、今のエレファンティネでいちばん目立つのは、クヌム神殿の大きな門の、立ったままの花崗岩の門柱二本である。この門は前350年ごろ、エジプト生まれの最後のファラオ、ネクタネボ2世が建てた。この地図の門の高さとまぐさは推定である。', S10.bas, '第30王朝（前4世紀）');
        pLore('terrace', spot(98, 62), '川岸のテラスと大階段', 'PATHSのまとめによれば、プトレマイオス朝の王たち（とくにプトレマイオス6世と8世）がクヌム神殿の工事を引き継ぎ、アウグストゥスの時代に川岸の大きなテラスで仕上げた。ローマ時代には聖域がさらに広げられ、町の港の近くに大きな階段と聖所が造られた。この地図のテラスと港の階段の形は推定である。', S10.pa, 'プトレマイオス朝〜ローマ時代');
        pLore('antoninus', spot(86, 74), 'いちばん新しい装飾', 'スミソニアン協会の資料によれば、クヌム神殿は町の中心近くに立ち、時代ごとに広げられた。ローマ人はエレファンティネの神殿をふたたび広げて飾り、クヌム神殿のいちばん新しい装飾はアントニヌス・ピウス（138〜161年）の時代のものである。キリスト教が国の宗教となってから、神殿の一部は教会に変えられた（後の時代）。', S10.si, '2世紀（教会は後の時代）');
        pLore('satet', spot(52, 36), 'サテトの神殿', 'ウィキペディアのまとめによれば、サテトはナイルの増水を表す女神で、その神殿は前3200年ごろに始まり、3000年にわたって何度も広げられ、建て直された。ファラオ時代の全体を通じて建築がたどれる、最もよい例である。プトレマイオス6世（前180〜145年）のときにまったく新しい長方形の神殿が建てられ、その前には独立した小堂が立った。新しい至聖所は、古王国の至聖所の真上ではなくなった。', S10.sat, 'プトレマイオス朝');
        pLore('hatshepsut', spot(53, 44), '土台の中の女王の神殿', 'ブラフトン大学の解説によれば、第18王朝にはハトシェプストとトトメス3世が、サテトのより大きな神殿を建てた。その石は、のちのプトレマイオス朝の神殿の土台に使われ、500個を超える石が見つかって組み直された。アッダーの時代には、この女王の神殿はプトレマイオス朝の神殿の下に隠れていた（推定）。', S10.blu, '新王国（前15世紀、前の時代）');
        pLore('triad', spot(68, 40), '三柱の神', 'ウィキペディアのまとめによれば、サテトはクヌム、アヌケトとともにエレファンティネの三柱の神をなした。名は「注ぐ者」または「射る者」の意で、「エレファンティネの女主人」とも呼ばれた。クヌムとのあいだの子が、ナイルの女神アヌケトである。', S10.tri, 'ファラオ時代〜');
        pLore('rams', spot(64, 47), '聖なる雄羊の墓地', 'PATHSのまとめによれば、ギリシア・ローマ時代、クヌム神殿とサテト神殿のあいだに、聖なる雄羊を葬る墓地があった。エジプト観光考古省の解説によれば、雄羊は、ろくろで人の形を作る創造神クヌムの聖獣で、エレファンティネで見つかった雄羊のミイラは、雄羊の形に作ったカルトナージュに包まれ、前は色鮮やかに塗られ、頭は金で覆われていた。', S10.ram, 'ギリシア・ローマ時代');
        pLore('obelisk', spot(88, 48), '雄羊の墓のオベリスク', 'メトロポリタン美術館の解説によれば、同館の砂岩のオベリスク（プトレマイオス朝）は、エレファンティネの聖なる雄羊の墓に立てられた四本のうちの一本である。ここに葬られた雄羊は、第一急湍の守り神で太陽神ラーと結びつく創造神クヌムの化身と考えられていた。この地図のオベリスクの高さと置き方は推定である。', S10.met, 'プトレマイオス朝');
        pLore('jewish', spot(37, 66), 'ヤホの神殿（前の時代）', 'イラン百科事典によれば、アケメネス朝のもとで、エレファンティネにユダヤ人の軍事植民地が置かれ、ヤホの神殿があった。神殿はカンビュセスの征服（前525年）より前からあり、前410年ごろ、跡も残らないほど壊された。エジプト人とユダヤ人の争いの原因の一つとして、ユダヤ人の住む区画がクヌムの神殿の区域に近かったことが挙げられている。アッダーの時代より700年近く前のことで、この地図にはその区画を描いていない。', S10.ir, '前の時代（前6〜5世紀）');
        pLore('aramaic', spot(37, 58), 'アラム語の文書（前の時代）', 'レッパー（2015年）によれば、エレファンティネのアラム語パピルスは、すべて100年足らずのあいだに書かれた。自分の日付をもつ最も古い文書はダレイオス1世の27年（前494年）、最も新しい文書は、ペルシアの後のエジプトの最初の王アミュルタイオスの5年（前399年）のもの。文書は、エジプトとヌビアの境に「軍事植民地」として置かれた、アラム語を話すユダヤ人の暮らしを詳しく伝える。', S10.lep, '前の時代（前5世紀）');
        pLore('frontier', spot(98, 30), '国境の島（後の時代）', 'アクロテリオン誌の論文によれば、298年、ディオクレティアヌスはドデカスコイノス（エレファンティネの南に続く土地）からローマ軍を引き上げた。プロコピオスによれば、このとき皇帝はノバタイとブレンミュエスと取り決めを結び、南の土地を彼らに任せた。ただし、ローマはそれより前に、3世紀のうちにこの土地を実際には失っていて、298年の新しい国境はその現状を認めただけだ、という見方もある（ドイツ・スーダン考古学協会誌）。アッダーの時代のあとのことである。', S10.ak, '後の時代（298年）');
        pLore('syene', spot(99, 10), '対岸のシエネ', 'PATHSのまとめによれば、対岸のシエネ（今のアスワン）は、ローマ帝国の最も南の町で、その歴史はエレファンティネと固く結びついていた。シエネは花崗岩で名高く、おもに交易の町・守備隊の町で、4世紀からは司教座が置かれた（後の時代）。プトレマイオス朝とローマ時代には行政の中心もシエネに移ったが、エレファンティネは栄え続け、とくにクヌム神殿が町の暮らしの中心だった。', S10.pas, 'ローマ時代');
        pLore('where', spot(80, 22), 'この地図について', pScope, S10.wp, '推定');
        talker(PZD, 'ramkeeper', '雄羊の世話をする神官 ペテクヌム（創作）', 'egyptian_priest', spot(77, 53),
          'この雄羊さまは、クヌムさまの生きた姿だ。毎朝、川の水で清め、いちばんよい草をさしあげる。',
          [['亡くなったら？', '布で包み、金の顔をつけて、あの墓地に葬る。オベリスクの立つ墓だ。'],
           ['クヌムさまはどんな神さま？', 'ろくろで人を形作る神さまだ。急湍の水も、この島の下の洞穴から出てくるという。']],
          {sex: 'm', skin: '#7a5236', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'nilscribe', '水位計の書記 ホル（創作）', 'pattig', spot(86, 37),
          '増水の季節には、毎日この階段を下りて、壁の印を読む。読んだ数は、シエネの役所に知らせるのさ。',
          [['どうして大事なの？', '水が高すぎても低すぎても、畑はだめになる。税の見積もりも、この数で決まる。'],
           ['何で数を書くの？', '壁にはキュビトの目盛りが刻んである。ギリシア文字の数字と、古い数字の両方でね。']],
          {sex: 'm', skin: '#7a5236', hair: '#1c140e', hairStyle: 'short', beard: 'none', tunic: '#e4dac4', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: ['scroll']});
        talker(PZD, 'soldier', 'シエネの守備隊の兵士 ウァレリウス（創作）', 'roman_centurion', spot(96, 14),
          '南の国境の守りだ。急湍の向こうから来る舟は、ここで荷を改める。',
          [['危ないことは？', '砂漠の民が川沿いの村を襲うこともある。だから見張りは欠かせない。'],
           ['故郷はどこ？', 'テーバイスの生まれだ。ラテン語の号令と、エジプトの言葉と、ギリシア語の帳簿で暮らしている。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a83a2a', len: 'knee', belt: '#5a3a1a', armor: '#8b8d86', head: 'helmet', headCol: '#9a9c94', mantle: {style: 'cape', color: '#6a4a2a'}, props: []});
        talker(PZD, 'trader', '南から来た商人 アマニタレ（創作）', 'pattig', spot(90, 24),
          '急湍の上から、象牙と黒檀と香を運んできた。ここで舟を乗り換えて、北へ下るのさ。',
          [['急湍は越えられないの？', '大きな舟では無理だ。荷を陸に上げて、岩の脇の道を運ぶ。'],
           ['南の国の言葉は？', '家ではメロエの言葉を話す。ここではギリシア語で値を決めるがね。']],
          {sex: 'f', skin: '#5a3a26', hair: '#140c08', hairStyle: 'long', beard: 'none', tunic: '#e8dcc0', len: 'ankle', belt: '#8a5a2a', mantle: {style: 'palla', color: '#c8963c'}, head: 'none', props: []});
        challenger({
          id: 'ele_abu', name: '水位を読む老神官 ネスクヌム（創作）', role: 'エレファンティネの水位計を見守る老神官（創作の人物）', city: 'elephantine', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 25,
          label: '象の島の試問', accolade: '水位計の老神官', type: '島の記録', playerType: '伝承', theme: 'ストラボンの水位計・ヤホの神殿・クヌム神殿の装飾',
          look: {sex: 'm', skin: '#7a5236', hair: '#d8d0c0', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: {style: 'diag', color: '#d8c8a0'}, head: 'none', props: ['staff']},
          intro: 'クヌムさまの門をくぐる前に、この島の記録を三つ尋ねよう。',
          stance: 'ストラボンの水位計、前の時代のヤホの神殿、クヌム神殿のいちばん新しい装飾を、記録から確かめる。',
          evidence: 'ストラボンは水位計を、イラン百科事典はヤホの神殿を、スミソニアン協会の資料は神殿の装飾を伝える。',
          sources: [S10.st, S10.ir, S10.si],
          questions: [
            {src: 0, q: 'ストラボンは、エレファンティネの水位計を、どの町の水位計に似ていると書いた？', choices: ['メンフィス', 'アレクサンドリア', 'テーベ'], answer: 0, hint: 'プタハの神殿のある町です。',
             explanation: 'ストラボン（17.1.48）によれば、エレファンティネの島の町には、クヌピスの神殿と、メンフィスのものに似た水位計がある。', label: 'Strabo 17.1.48', speech: '東の岸の水位計を、下りてみるといい。'},
            {src: 1, q: 'アラム語の文書によれば、前5世紀のエレファンティネのユダヤ人の神殿で祀られた神は？', choices: ['ヤホ', 'クヌム', 'セラピス'], answer: 0, hint: 'エルサレムで祀られた神と同じ神です。',
             explanation: 'イラン百科事典によれば、アケメネス朝のもとでエレファンティネにユダヤ人の軍事植民地が置かれ、ヤホの神殿があった。神殿は前410年ごろ壊された。', label: 'Encyclopaedia Iranica', speech: '700年も前の話だが、記録は残っている。'},
            {src: 2, q: 'クヌム神殿のいちばん新しい装飾は、どの皇帝の時代のもの？', choices: ['アントニヌス・ピウス', 'アウグストゥス', 'ネロ'], answer: 0, hint: '2世紀の半ばの皇帝です。',
             explanation: 'スミソニアン協会の資料によれば、クヌム神殿のいちばん新しい装飾は、アントニヌス・ピウス（138〜161年）の時代のものである。', label: 'Smithsonian Institution Archives', speech: '前室の柱を、よく見てくるといい。'}],
          scene: {opening: '花崗岩の大門の前で、杖をついた老いた神官が振り向いた。\n\n「水位を読む神官、ネスクヌムだ。クヌムさまの門をくぐる前に、この島の記録を三つ尋ねよう。」',
            choices: [{id: 'nile', label: 'ナイルの水は、ここから始まるの？', reply: '昔の人はそう信じた。クヌムさまの洞穴から水が湧く、とな。', trust: 2},
              {id: 'border', label: 'ここが国の境？', reply: '南の急湍のこちらがエジプト、向こうはヌビアの地だ。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。水位計、前の時代の神殿、そして門の内の装飾だ。', trust: 1}],
            closing: '答えられたら、クヌムさまの門をくぐるがいい。'}
        }, PZD, spot(95, 66));
        // the hook: the river and its boats, the island, the far banks, the quay and the Roman staircase, the sanctuary, the houses,
        // the temple of Satet and its kiosk, the nilometer of Satet, the ram cemetery, the temple of Khnum, the terrace, the nilometer
        // of Khnum and the boulders (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[EZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const wallR = (x0, x1, z0, z1, ht, c, m, isGap) => {
            for (let x = x0; x <= x1; x++) for (const y of [z0, z1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
            for (let y = z0 + 1; y < z1; y++) for (const x of [x0, x1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m); };
          const sand = St('#d4bc8e'), earth = St('#bea67c'), pave = St('#d8c8a2'), water = St('#3e6a7a'), water2 = St('#4a7888'), green = St('#6e8a4a'), green2 = St('#5a7a3c'),
            ss = St('#d4b88a'), ss2 = St('#c4a676'), ss3 = St('#e2cca0'), mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ece6d6'),
            gran = St('#6e5e5a'), gran2 = St('#584a46'), pgran = St('#9a7a72'), dark = St('#2e2620'), red = St('#9a4a34'), ochre = St('#c8963c'), blue = St('#4a6a8a'), wood = St('#6a4c30'), linen = St('#eee6d2'), gold = St('#d8b04a');
          // the island (row by row) and the far banks; the river is the engine's water sheet over the '~' tiles
          for (let y = 1; y <= 93; y++) e.quad([xl(y) - .5, .02, y - .5], [xr(y) + .5, .02, y - .5], [xr(y) + .5, .02, y + .5], [xl(y) - .5, .02, y + .5], y % 2 ? sand : St('#d0b88a'), EA, [55, -5, y]);
          e.quad([125, .05, -200], [320, .05, -200], [320, .05, 300], [125, .05, 300], sand, EA, [140, -5, 48]);                     // the east bank: Syene
          for (let i = 0; i < 22; i++) { const x = 128 + hash(i, 3) * 40, z = -20 + hash(i, 4) * 130; box(x, 0, z, 3 + hash(i, 5) * 4, 1.6 + hash(i, 6) * 2, 3 + hash(i, 7) * 3, [mud, mud2, mud3, white][i % 4], MB); }
          e.quad([-200, .05, -200], [-30, .05, -200], [-30, .05, 300], [-200, .05, 300], St('#d8c090'), EA, [-60, -5, 48]);             // the west bank and its hills
          for (let i = 0; i < 10; i++) { const x = -40 - hash(i, 8) * 30, z = -30 + i * 16; e.prism(xi(x, z, 6 + hash(i, 9) * 5, 7), 0, 4 + hash(i, 10) * 6, St('#b89a6a'), EA); }
          // granite boulders in the river and on the island (estimate)
          const boulder = (x, z, r, ht) => { e.prism(xi(x, z, r, 7), 0, ht, gran, ASH); e.prism(xi(x, z, r * .7, 7), ht, ht + r * .35, gran2, ASH); };
          for (const [x, y] of BOULDERS) boulder(x + .5, y + .5, 1.0, 1.2 + hash(x, y));
          for (let i = 0; i < 26; i++) { const x = 20 + hash(i, 11) * 90, z = 96 + hash(i, 12) * 40; boulder(x, z, .8 + hash(i, 13) * 1.6, .6 + hash(i, 14) * 1.4); }
          for (let i = 0; i < 8; i++) boulder(-3 - hash(i, 15) * 10, 60 + i * 5, .7 + hash(i, 16), .8);
          for (const [x, z] of [[110, 2], [112, 40], [108, 84]]) { span(x - 2.2, x + 2.2, z - .6, z + .6, .05, .4, wood, WD); box(x, .45, z, .08, 2.6, .08, wood, WD); e.quad([x, 3.0, z], [x + 1.6, 1.2, z], [x + 1.6, 1.2, z + .02], [x, 3.0, z + .02], linen, PL, [x, 2, z]); }   // boats with sails
          // the quay, the Roman staircase and the small sanctuary at its head (estimates)
          e.quad([QUAY.x0 - .5, .03, QUAY.y0 - .5], [QUAY.x1 + .5, .03, QUAY.y0 - .5], [QUAY.x1 + .5, .03, QUAY.y1 + .5], [QUAY.x0 - .5, .03, QUAY.y1 + .5], pave, PL, [98, -5, 13]);
          span(QUAY.x1 + .5, QUAY.x1 + .9, QUAY.y0 - .5, QUAY.y1 + .5, -.6, .85, ss2, ASH);
          for (let k = 0; k <= STAIR.x1 - STAIR.x0; k++) { const x = STAIR.x1 - k; span(x - .5, x + .5, STAIR.y0 - .5, STAIR.y1 + .5, 0, .04 + k * .05, ss3, ASH); }
          wallR(RS.x0, RS.x1, RS.y0, RS.y1, 2.8, ss, ASH, (x, y) => x === RS.x1 && y >= 10 && y <= 12);
          span(RS.x0 - .6, RS.x1 + .6, RS.y0 - .6, RS.y1 + .6, 2.8, .3, ss2, ASH);
          for (const y of [9.5, 12.5]) { e.prism(xi(RS.x1 + .9, y, .28, 10), 0, 2.8, ss3, ASH); }
          { const [nx, ny] = RS.naos; box(nx, 0, ny, .9, .4, .9, ss2); box(nx, .4, ny, .7, 1.4, .7, dark, ASH); }
          // the houses of the town (estimates; drawn lower than reality)
          HOUSES.forEach(([x0, x1, y0, y1], i) => { const ht = 1.3 + hash(i, 3) * .8;
            for (let y = y0; y <= y1; y++) { const a = Math.max(x0, xl(y)), b = Math.min(x1, xr(y)); if (a > b) continue; span(a - .5, b + .5, y - .5, y + .5, 0, ht, [mud, mud2, mud3, white][i % 4], MB); }
            for (let x = x0 + 1; x < x1; x += 3) { if (!land(x, y1)) continue; const z = pFree(x, y1 + 1) ? y1 + .52 : y0 - .52; e.quad([x - .35, .02, z], [x + .35, .02, z], [x + .35, 1.2, z], [x - .35, 1.2, z], St('#5a4028'), WD, [x, 1, (y0 + y1) / 2]); } });
          // the temple of Satet (Ptolemy VI) and the free-standing kiosk before it (forms and sizes: estimates)
          wallR(SAT.x0, SAT.x1, SAT.y0, SAT.y1, 3.2, ss, ASH, (x, y) => x === SAT.x1 && Math.abs(y - SY) <= 1);
          span(SAT.x1 - .6, SAT.x1 + .6, SY - 1.5, SY + 1.5, 2.6, .6, ss2, ASH);
          wallR(SAT.san[0], SAT.san[1], SAT.san[2], SAT.san[3], 2.8, ss3, ASH, (x, y) => x === SAT.san[1] && y === SY);
          { const [nx, ny] = SAT.naos; box(nx, 0, ny, .9, .4, .9, gran2); box(nx, .4, ny, .7, 1.5, .7, dark, ASH); box(nx, 1.9, ny, .9, .2, .9, gran2); }
          for (const [x0, x1] of [[SAT.x0 + 1, SAT.san[0] - 1], [SAT.san[1] + 1, SAT.x1 - 1]]) for (const z of [SAT.y0 + .52, SAT.y1 - .52]) e.quad([x0 - .3, .8, z], [x1 + .3, .8, z], [x1 + .3, 2.6, z], [x0 - .3, 2.6, z], [red, blue][(x0 + Math.round(z)) % 2], PL, [(x0 + x1) / 2, 1.5, SY]);   // painted scenes (estimate)
          for (const [x, y] of [[KIO.x0, KIO.y0], [KIO.x1, KIO.y0], [KIO.x0, KIO.y1], [KIO.x1, KIO.y1]]) { box(x, 0, y, .7, .25, .7, ss2); e.prism(xi(x, y, .3, 10), .25, 2.6, ss, ASH); e.prism(xi(x, y, .46, 10), 2.6, 3.0, green, ASH); }
          for (const y of [KIO.y0, KIO.y1]) span(KIO.x0 - .4, KIO.x1 + .4, y - .4, y + .4, 3.0, .35, ss2, ASH);
          for (const x of [KIO.x0, KIO.x1]) span(x - .4, x + .4, KIO.y0 - .4, KIO.y1 + .4, 3.0, .35, ss2, ASH);
          for (const y of [KIO.y0, KIO.y1]) span(KIO.x0 + .4, KIO.x1 - .4, y - .15, y + .15, 0, .9, ss3, ASH);   // low screen walls between the columns
          // the corridor nilometer of Satet: a roofed staircase going down east to the river (length shortened; forms: estimates)
          for (let x = SNIL.x0; x <= SNIL.x1; x++) { const k = (x - SNIL.x0) / (SNIL.x1 - SNIL.x0);
            for (const y of [SY - 1, SY + 1]) span(x - .5, x + .5, y - .5, y + .5, 0, 1.2, ss2, ASH);
            e.quad([x - .5, .04, SY - .5], [x + .5, .04, SY - .5], [x + .5, .04, SY + .5], [x - .5, .04, SY + .5], St(k < .5 ? '#bca882' : k < .8 ? '#9a8a6a' : '#6e6450'), ASH, [x, 0, SY]);
            if (x % 2 === 0) span(x - .5, x + .5, SY - 1.5, SY + 1.5, 1.2, .2, ss, ASH);                        // the roof slabs
            for (const z of [SY - .48, SY + .48]) e.quad([x - .02, .3, z], [x + .02, .3, z], [x + .02, 1.0, z], [x - .02, 1.0, z], dark, PL, [x, .6, SY]); }   // the cubit marks
          e.quad([SNIL.x1 + .5, .03, SY - .5], [SNIL.x1 + 2, .03, SY - .5], [SNIL.x1 + 2, .03, SY + .5], [SNIL.x1 + .5, .03, SY + .5], water2, PL, [SNIL.x1 + 1, 0, SY]);
          // the cemetery of the sacred rams: the yard, a chapel, four sandstone obelisks, coffins (estimates)
          wallR(RAMS.x0, RAMS.x1, RAMS.y0, RAMS.y1, 1.6, mud3, MB, (x, y) => ((x === RAMS.x0 || x === RAMS.x1) && y === 47) || (y === RAMS.y1 && x >= 70 && x <= 72));
          span(RAMS.ch[0] - .5, RAMS.ch[1] + .5, RAMS.ch[2] - .5, RAMS.ch[3] + .5, 0, 2.2, ss, ASH); span(RAMS.ch[0] - .6, RAMS.ch[1] + .6, RAMS.ch[2] - .6, RAMS.ch[3] + .6, 2.2, .25, ss2, ASH);
          for (const [x, y] of RAMS.obe) { box(x, 0, y, .6, .3, .6, ss2); e.prism(xi(x, y, .2, 4), .3, 1.5, ss3, ASH); e.prism(xi(x, y, .14, 4), 1.5, 1.75, gold, ASH); }
          for (const [x0, x1, y] of SARC) for (let x = x0; x <= x1; x++) { box(x, 0, y, .8, .5, .5, gran, ASH); box(x, .5, y, .84, .08, .54, gran2, ASH); }
          // the enclosure of Khnum, the temple house (Nectanebo II), the pronaos, the forecourt and the granite portal (forms: estimates)
          wallR(EN.x0, EN.x1, EN.y0, EN.y1, 3.0, mud, MB, (x, y) => (x === EN.x1 && Math.abs(y - AY) <= 3) || (x === EN.x0 && Math.abs(y - AY) <= 1) || (y === EN.y0 && x >= 70 && x <= 72));
          wallR(TEM.x0, TEM.x1, TEM.y0, TEM.y1, 4.0, ss, ASH, (x, y) => x === TEM.x1 && Math.abs(y - AY) <= 1);
          span(TEM.x1 - .6, TEM.x1 + .6, AY - 1.5, AY + 1.5, 3.2, .8, ss2, ASH);
          for (let y = TEM.y0 + 1; y < TEM.y1; y++) if (y !== AY && y !== TEM.y0 + 2 && y !== TEM.y1 - 2) span(TEM.p - .5, TEM.p + .5, y - .5, y + .5, 0, 4.0, ss2, ASH);
          wallR(TEM.san[0], TEM.san[1], TEM.san[2], TEM.san[3], 3.6, ss3, ASH, (x, y) => x === TEM.san[1] && y === AY);
          { const [nx, ny] = TEM.naos; box(nx, 0, ny, 1.0, .4, 1.0, gran2); box(nx, .4, ny, .8, 1.9, .8, dark, ASH); box(nx, 2.3, ny, 1.0, .25, 1.0, gran2); box(nx - .32, .6, ny, .1, 1.0, .3, gold, ASH); }   // the naos (estimate)
          for (let x = TEM.x1 + 1; x <= 82; x++) for (const y of [TEM.y0, TEM.y1]) span(x - .5, x + .5, y - .5, y + .5, 0, 4.0, ss, ASH);
          const col = (x, y, ht) => { box(x, 0, y, .7, .25, .7, ss2); e.prism(xi(x, y, .32, 10), .25, ht, ss, ASH); e.prism(xi(x, y, .5, 10), ht, ht + .45, St('#7a9a6a'), ASH); box(x, ht + .45, y, .8, .2, .8, ss2); };
          for (const [x, y] of HCOL) col(x, y, 3.4);
          for (const [x, y] of FCOL) col(x, y, 2.8);
          for (const y of [58, 78]) span(83.6, 90.4, y - .4, y + .4, 3.45, .35, ss2, ASH);
          for (const [x0, x1] of [[TEM.x0 + 1, TEM.p - 1], [TEM.p + 1, TEM.x1 - 1]]) for (const z of [TEM.y0 + .52, TEM.y1 - .52]) for (let k = 0; k < 3; k++) { const a = x0 + (x1 - x0) * k / 3 + .3, b = x0 + (x1 - x0) * (k + 1) / 3 - .3; e.quad([a, .8, z], [b, .8, z], [b, 3.0, z], [a, 3.0, z], [red, blue, ochre][(k + x0) % 3], PL, [(a + b) / 2, 1.5, AY]); }   // painted scenes (estimate)
          for (const [x, y] of JAMB) { box(x, 0, y, 1.1, 4.4, 1.2, pgran, ASH); box(x, 4.4, y, 1.2, .2, 1.3, gran, ASH); }   // the granite door jambs of Nectanebo II's portal
          span(EN.x1 - .6, EN.x1 + .6, AY - 3.6, AY + 3.6, 4.6, .7, pgran, ASH); span(EN.x1 - .7, EN.x1 + .7, AY - 3.7, AY + 3.7, 5.3, .25, gran, ASH);   // the lintel and cornice (estimate)
          // the terrace on the river (Augustus), its balustrades, the river stair and the nilometer of Khnum (forms: estimates)
          for (let y = TER.y0; y <= TER.y1; y++) { const b = Math.min(TER.x1, xr(y)); e.quad([TER.x0 - .5, .05, y - .5], [b + .5, .05, y - .5], [b + .5, .05, y + .5], [TER.x0 - .5, .05, y + .5], pave, PL, [97, -5, y]); }
          for (let x = TER.x0 + 2; x <= TER.x1; x++) span(x - .5, x + .5, TER.y0 - .3, TER.y0 + .3, 0, .7, ss3, ASH);
          for (let x = TER.x0; x <= Math.min(TER.x1, xr(TER.y1)); x++) if (x !== KNIL[0]) span(x - .5, x + .5, TER.y1 - .3, TER.y1 + .3, 0, .7, ss3, ASH);
          for (let y = TER.y0; y <= TER.y1; y++) if (Math.abs(y - AY) > 2 && xr(y) >= 101) span(101.2, 101.6, y - .5, y + .5, -1.2, 1.9, ss2, ASH);   // the river wall
          for (let k = 0; k < 4; k++) span(101.5 + k * .6, 102.1 + k * .6, AY - 2.5, AY + 2.5, -.25 - k * .3, .3, ss3, ASH);                     // the river stair
          for (const y of [KNIL[1], KNIL[1] + 1]) { for (const x of [KNIL[0] - 1, KNIL[0] + 1]) if (land(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, .9, ss2, ASH);
            e.quad([KNIL[0] - .5, .04, y - .5], [KNIL[0] + .5, .04, y - .5], [KNIL[0] + .5, .04, y + .5], [KNIL[0] - .5, .04, y + .5], St(y === KNIL[1] ? '#a89878' : '#7a6c56'), ASH, [KNIL[0], 0, y]); }
          e.quad([KNIL[0] - .5, .03, KNIL[1] + 1.5], [KNIL[0] + .5, .03, KNIL[1] + 1.5], [KNIL[0] + .5, .03, KNIL[1] + 2.5], [KNIL[0] - .5, .03, KNIL[1] + 2.5], water2, PL, [KNIL[0], 0, KNIL[1] + 2]);
          // palms and acacias on the west of the island (estimate)
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, St('#6e5a40'), WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], k % 2 ? green : green2, WD, [x, ht, z]); } };
          for (const [x, y] of [[7, 20], [7, 32], [7, 44], [8, 2], [24, 2], [42, 2], [16, 56], [38, 86], [60, 92]]) if (pFree(x, y) || !land(x, y)) palm(x + (land(x, y) ? 0 : 0), y, 3.6 + hash(x, y) * 2);
        };
        // the crowd: people on the quay, the streets and the temple ways (estimates)
        {
          let seed = 1913; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[97, 3, 97, 24], [80, 20, 42, 20], [42, 11, 80, 11], [24, 2, 24, 56], [8, 4, 8, 56], [41, 19, 41, 56], [52, 43, 64, 43], [88, 26, 88, 54], [83, AY - 2, 100, AY - 2], [100, AY + 2, 83, AY + 2], [25, 31, 51, 31], [51, 43, 25, 43], [68, 26, 86, 26]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], [], ['scroll']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city at its south-east, by the river (12, 8)
        window.mhElephantineAbuLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[8]; if (r && r[12] !== ':') C.grid[8] = r.slice(0, 12) + ':' + r.slice(13);
          (C.districtDoors = C.districtDoors || []).push({x: 12, y: 8, target: EZ, title: '島の南の古い町（実寸）', label: '島の南の古い町へ', spawn: {x: 99, y: 22}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhElephantineAbu) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhElephantineAbuLate(); } catch (err) { console.error(err); } return r; };
            f.__mhElephantineAbu = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhElephantineAbuLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(EZ);
      }
    }
    /*mh-elephantine-abu-end*/
