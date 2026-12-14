    /*mh-panopolis-min*/
    {
      // ===== 2026-12-14 (24): Panopolis (Akhmim) — the heart of the city of Min (Pan) as a traveller of the later 3rd century AD
      // might have found it, walked at 2 m a tile: the quay on the Nile, the processional way, the great temple of Min in its
      // enclosure, the Ramesside gateway with the colossi of Meritamun and Ramesses II found in 1981, the pink granite colossus of
      // Meritamun found in 2001, the small chapel of Atum beside the gateway, the linen weavers' quarter, the office of the strategos, and a running track for the games of Pan.
      // From the sources (read in search results, 2026-12-14): Akhmim was Ipu or Khent-Min, capital of the 9th nome, where Min,
      // identified by the Greeks with Pan, was worshipped (Wikipedia); a very imposing temple still stood in the 13th century, and
      // the temples were later dismantled (Wikipedia); Abulfeda admired a temple of stones of surprising size covered with figures,
      // and its columns were later broken for lime and millstones (Encyclopaedia Britannica, 1797 and a later edition); the builders included
      // Thutmose III, Ramesses II, Ptolemy XIV, Domitian and Trajan (Wikivoyage); a colossus of Meritamun was found in 1981 beside a
      // similar statue of Ramesses II at the entrance of the New Kingdom temple (Ancient Egypt and Archaeology Web Site; Wikipedia);
      // a second, of pink granite, 9 m high, 80 tonnes, found in 2001 and reinscribed by Osorkon II for Karomama (Egyptian Ministry); a limestone chapel of Atum of the late Ptolemaic
      // or early Roman period, with a door about 1.9 m high and 0.6 m wide in a brick wall 1.2 m thick, lies parallel to the
      // Ramesside gateway with the statue of Meritamun (Abdel Nasser, Baumann and Leitz 2015); the games of Perseus and the Great
      // Pania (Hafez, after van Rengen); linen weaving and stone cutting (Strabo, via Wikipedia); the Beatty papyri, letters sent to
      // the strategos of Panopolis in 298–300 (Duncan-Jones; Kruse; Chester Beatty); Zosimos of Panopolis (Encyclopedia.com);
      // Akhmimic (Peust). The plan of the great temple, the place and orientation of every building, the enclosure, the quarter,
      // the office, the track and the people are estimated: the ancient city lies under modern Akhmim.
      const PZ = 'panopolis_min', CZ = 'panopolis';
      if (!INTERIOR_ZONES[PZ]) {
        const S9 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Akhmim', title: 'Wikipedia, “Akhmim”'},
          wpan: {url: 'https://wikiwand.com/en/Panopolis', title: 'Wikiwand (Wikipedia), “Akhmim / Panopolis”'},
          eb: {url: 'https://jimclifford.ca/britannica-articles-3/a/EB.9/191253818/532.html', title: 'Encyclopaedia Britannica (1797), “Achmim” (transcription, jimclifford.ca)'},
          eb2: {url: 'https://jimclifford.ca/britannica-articles-2/a/EB.11/192547781/600.html', title: 'Encyclopaedia Britannica, “Achmim” (later edition; transcription, jimclifford.ca)'},
          wv: {url: 'https://de.wikivoyage.org/wiki/Achm%C4%ABm', title: 'Wikivoyage (de), “Achmīm”'},
          mer: {url: 'https://egymonuments.gov.eg/monuments/statue-of-queen-meritamun', title: 'Egyptian Ministry of Tourism and Antiquities, “Statue of Queen Meritamun”'},
          mer81: {url: 'https://ancient-egypt.co.uk/cairo%20museum/cm,%20statues/pages/egpytian_museum_cairo_7046.htm', title: 'Ancient Egypt and Archaeology Web Site, “Princess Meritamun, ‘the White Queen’”'},
          atum: {url: 'https://issuu.com/theees/docs/ea_47_reduced/5', title: 'G. Abdel Nasser, S. Baumann and C. Leitz, “A new doorway for Atum in Akhmim”, Egyptian Archaeology 47 (2015)'},
          atum2: {url: 'https://issuu.com/theees/docs/ea_47_reduced/6', title: 'Egyptian Archaeology 47 (2015), p. 4 (the chapel of Atum)'},
          haf: {url: 'https://journals.ekb.eg/article_150849_ead14bcddb73f3794f1073191c175215.pdf', title: 'M. F. Hafez, “Akhmim “Panopolis” in the Graeco-Roman Period”'},
          dj: {url: 'https://www.cambridge.org/core/books/structure-and-scale-in-the-roman-economy/pay-and-numbers-in-diocletians-army/0BAE58B2E7126979DDE9CF624DFEB204', title: 'R. Duncan-Jones, “Pay and numbers in Diocletian’s army”, in Structure and Scale in the Roman Economy (Cambridge)'},
          kr: {url: 'https://revues.droz.org/RR/article/download/RR_30_417-423/pdf', title: 'T. Kruse, on P.Panop.Beatty 1 (Revue … , Droz)'},
          cb: {url: 'https://artsandculture.google.com/asset/official-correspondence/AgGbayXylYm4pw', title: 'Chester Beatty, “Official Correspondence” (Panopolis Papyrus Roll II, AD 300), Google Arts & Culture'},
          dio: {url: 'https://download.osmand.net/wiki/File:Official_correspondence_of_the_Strategus_of_Panopolis_concerning_the_preparations_for_the_forthcoming_visit_of_Diocletian_(CBL_PapPan_I.12).jpg', title: 'Wikimedia Commons (copy), “Official correspondence of the Strategus of Panopolis concerning the preparations for the forthcoming visit of Diocletian (CBL PapPan I.12)”'},
          zo: {url: 'https://encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/zosimos-panopolis', title: 'Encyclopedia.com, “Zosimos of Panopolis”'},
          pe: {url: 'https://digi.ub.uni-heidelberg.de/diglit/peust1999/0035', title: 'C. Peust, Egyptian Phonology (1999), on the Coptic dialects'},
          sal: {url: 'https://nino-leiden.nl/funding/reports/report-wahid-omran', title: 'W. Omran, report of a research visit to NINO (El-Salamuni)'},
          ath: {url: 'https://the-past.com/review/travel/athribis-the-temple-of-ptolemy-xii/', title: 'The Past, “Athribis: The Temple of Ptolemy XII”'}
        };
        const PW = 110, PH = 76, AY = 38;                                       // the axis of the great temple runs east–west at y = 38, the temple facing the Nile
        const RIV = 7, QX = 8, EN = {x0: 46, x1: 100, y0: 14, y1: 62};          // the Nile, the quay, the enclosure of Min (all estimates)
        const TEM = {x0: 62, x1: 88, y0: 27, y1: 49, p1: 73, p2: 80, san: [81, 87, 33, 43], naos: [85, 38]};
        const PYL = [[46, 48, 28, 35], [46, 48, 41, 48]];
        const HCOL = [64, 67, 70].flatMap(x => [29, 32, 35, 41, 44, 47].map(y => [x, y]));
        const ICOL = [[76, 33], [76, 43], [78, 33], [78, 43]], FCOL = [51, 54, 57, 60].flatMap(x => [[x, 31], [x, 45]]);
        const STORES = [[90, 98, 16, 24], [90, 98, 52, 60], [51, 58, 16, 22], [51, 58, 54, 60]];
        const RAM = {t1: [24, 26], t2: [30, 32], y0: 52, y1: 55, mer: [25, 58], ram: [31, 58]}, GRAN = [40, 52];
        const ATUM = {x0: 14, x1: 19, y0: 50, y1: 55, door: [16, 55]};
        const OFF = {x0: 12, x1: 22, y0: 3, y1: 11, door: [17, 11]}, WEAV = {x0: 23, x1: 31, y0: 25, y1: 33, door: [27, 33]};
        const HOUSES = [[26, 32, 3, 10], [35, 43, 3, 9], [12, 21, 15, 22], [25, 33, 14, 21], [36, 43, 13, 20], [12, 19, 25, 32], [35, 43, 24, 32], [12, 20, 63, 72], [35, 43, 61, 72], [24, 32, 64, 72], [50, 62, 3, 8], [66, 80, 3, 8], [84, 98, 3, 8]];
        const TRACK = {x0: 48, x1: 98, y0: 66, y1: 71, posts: [[51, 68], [51, 69], [95, 68], [95, 69]]};
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x <= RIV || y === 0 || y === PH - 1 || x === PW - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          for (let y = AY - 2; y <= AY + 2; y++) set(PW - 1, y, '.');                               // the way back into the city
          // the enclosure of Min with a west gate between the towers of the pylon and an east gate
          const gw = []; for (let y = AY - 2; y <= AY + 2; y++) { gw.push([EN.x0, y]); gw.push([EN.x1, y]); }
          rect(EN.x0, EN.x1, EN.y0, EN.y1, gw);
          for (const [x0, x1, y0, y1] of PYL) fill(x0, x1, y0, y1, 'L');
          // the stone temple: hypostyle hall, inner hall, sanctuary with its naos, an ambulatory round it
          rect(TEM.x0, TEM.x1, TEM.y0, TEM.y1, [[TEM.x0, AY - 2], [TEM.x0, AY - 1], [TEM.x0, AY], [TEM.x0, AY + 1], [TEM.x0, AY + 2]]);
          for (let y = TEM.y0 + 1; y < TEM.y1; y++) { if (Math.abs(y - AY) > 1) set(TEM.p1, y, 'L'); if (y !== AY && y !== 30 && y !== 46) set(TEM.p2, y, 'L'); }
          rect(TEM.san[0], TEM.san[1], TEM.san[2], TEM.san[3], [[TEM.san[0], AY]]); set(TEM.naos[0], TEM.naos[1], 'L');
          for (const [x, y] of [...HCOL, ...ICOL, ...FCOL]) set(x, y, 'L');
          for (const [x0, x1, y0, y1] of STORES) fill(x0, x1, y0, y1, 'L');
          // the Ramesside gateway, the colossi in front of it, and the chapel of Atum parallel to it
          for (const [a, b] of [RAM.t1, RAM.t2]) fill(a, b, RAM.y0, RAM.y1, 'L');
          set(RAM.mer[0], RAM.mer[1], 'L'); set(RAM.ram[0], RAM.ram[1], 'L'); set(GRAN[0], GRAN[1], 'L');
          rect(ATUM.x0, ATUM.x1, ATUM.y0, ATUM.y1, [ATUM.door]);
          // the office of the strategos and the weavers' house, with courtyards; the houses of the town
          rect(OFF.x0, OFF.x1, OFF.y0, OFF.y1, [OFF.door]); fill(OFF.x0 + 1, OFF.x1 - 1, OFF.y0 + 1, OFF.y0 + 2, 'L');
          rect(WEAV.x0, WEAV.x1, WEAV.y0, WEAV.y1, [WEAV.door]); fill(WEAV.x0 + 1, WEAV.x1 - 1, WEAV.y0 + 1, WEAV.y0 + 2, 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          for (const [x, y] of TRACK.posts) set(x, y, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'パノポリス（今のアクミーム）の町の中心――ナイルの船着き場、参道、ミンの大神殿とその囲い、ラメセス朝の門とメリトアメンとラメセス2世の巨像、花崗岩のもう一体のメリトアメン像、門のわきのアトゥムの小礼拝堂、亜麻布の織り手の町、ストラテゴスの役所、パンの競技の走路――を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。ミンとパン、町の古い名（ウィキペディア）、大神殿の石と、のちに壊されたこと（ブリタニカ百科事典、ウィキペディア）、神殿を建てた王と皇帝（ウィキボヤージュ）、メリトアメンの二体の巨像（Ancient Egypt and Archaeology Web Site、エジプト観光考古省）、アトゥムの礼拝堂（アブデル・ナセル、バウマン、ライツ）、パンとペルセウスの競技（ハーフェズ）、亜麻布（ストラボン）、ストラテゴスあての手紙（ダンカン＝ジョーンズ、クルーゼ、チェスター・ビーティー）、ゾシモス、アクミーム方言（ポイスト）は、示した出典によります。古代の町は今のアクミームの下にあり、大神殿の平面、像の高さと置き場所（花崗岩の像の高さを除く）、すべての建物の位置と向き、神殿の囲い、町の家並み、役所、走路、人物は推定です。神殿の屋根は、中を見せるため省き、町の家は見通しのため実際より低く描きました。';
        const PZD = {id: PZ, parentZone: CZ, parentCity: 'panopolis', cityNodeId: 'panopolis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'パノポリス — ミンの神殿の町', shortTitle: 'パノポリス — ミンの神殿の町', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'ミンの神殿の町', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: PW - 3, y: AY}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#cdb894', wall2: '#bba680', band: '#8a6e4a', floor: '#c8b48c', floor2: '#bca882'}, districtDoors: [], crowdR: 30, crowdMax: 22,
          hint: '東の端（町の通り）から入ります。目の前がミンの大神殿の囲いで、東の門から入れます。神殿の正面と塔門は西、ナイルの側を向いています。囲いの北と南の通りを回ると、西に参道と船着き場。参道の南にラメセス朝の門とメリトアメンの巨像、北に亜麻布の織り手の町とストラテゴスの役所。南の通りは競技の走路です。東の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let y = AY - 2; y <= AY + 2; y++) PZD.districtDoors.push({x: PW - 1, y, target: CZ, title: 'パノポリスの町', label: '東へ、町へ戻る', spawn: {x: 11, y: 4}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW; x++) for (let y = AY - 2; y <= AY + 2; y++) used.add(x + ',' + y);      // the processional way and the axis stay open
        for (let y = 1; y < PH; y++) for (let x = QX; x <= QX + 1; x++) used.add(x + ',' + y);           // the quay stays open
        for (const [x, y] of [OFF.door, WEAV.door, ATUM.door, [OFF.door[0], OFF.door[1] + 1], [WEAV.door[0], WEAV.door[1] + 1], [ATUM.door[0], ATUM.door[1] + 1], [28, 56], [28, 51], [27, 56], [29, 56]]) used.add(x + ',' + y);
        for (let y = RAM.y0; y <= RAM.y1; y++) for (let x = RAM.t1[1] + 1; x < RAM.t2[0]; x++) used.add(x + ',' + y);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(105, 31), 'ミンの町', 'ウィキペディアのまとめによれば、アクミームは古代エジプトではイプ、またはケント・ミン（「ミンの社」）と呼ばれ、上エジプト第9州の都だった。ここではミンが「強きホルス」として敬われ、ギリシア人はミンをパンと同じ神と見なした。そこでギリシア人とローマ人はこの町をパノポリス、「パンの町」と呼んだ。', S9.wp, 'ファラオ時代〜ローマ時代');
        pLore('min', spot(57, 34), '砂漠の道の神', 'ウィキペディアのまとめによれば、ミンはとりわけエジプトの東の砂漠の道の神だった。ヌビアの人々やプントの人々がミンの前で柱に登る場面も知られている。この地図の神殿の形はすべて推定である。', S9.wpan, 'ファラオ時代〜');
        pLore('builders', spot(53, 26), '神殿を建てた王と皇帝', 'ウィキボヤージュのまとめによれば、アクミームの神殿を建てた者には、トトメス3世、ラメセス2世、プトレマイオス14世、そしてローマ皇帝のドミティアヌスとトラヤヌスがいる。古い町の大部分は今の町の下にあるか、石切り場として使われてしまった。アッダーの時代、神殿はまだ使われていた（推定）。', S9.wv, 'ファラオ時代〜2世紀');
        pLore('temple', spot(91, 29), '驚くほど大きな石の神殿', '1797年のブリタニカ百科事典は、アブルフィダ（14世紀）の言葉として、アクミームには古代の最も名高い建物に比べられる神殿があり、驚くほど大きな石で建てられ、数えきれない人の姿が彫られている、と引く。ウィキペディアのまとめによれば、13世紀にもまだ堂々とした神殿が立っていたが、中世の終わりまでにほとんど壊され、石は別の建物に使われた。', S9.eb, '中世の記述');
        pLore('lime', spot(92, 47), '石灰と石臼になった柱', 'のちの版のブリタニカ百科事典によれば、この神殿の柱は一部が石灰や石臼にするために砕かれ、いくつかはアクミームのモスクの一つに運ばれ、ほかは町の広場に積まれていた。この地図の神殿の平面と柱の数は推定である。', S9.eb2, '後の時代の記述');
        pLore('meritamun', spot(23, 59), 'メリトアメンとラメセス2世の巨像', 'エジプト古代史のサイト（Ancient Egypt and Archaeology Web Site）によれば、1981年、アクミームの新王国の神殿の入口で、ラメセス2世の同じような像のそばから、メリトアメンの巨像が見つかった。メリトアメンはラメセス2世とネフェルタリの娘で、母の死後、父の「大王妃」となった。それまでこの王妃は、テーベの像から「白い王妃」とだけ呼ばれていた。この地図の二体の像の高さと置き場所は推定である。', S9.mer81, '新王国（前13世紀）');
        pLore('meritamun2', spot(42, 53), '花崗岩のもう一体の巨像', 'エジプト観光考古省の解説によれば、2001年、エジプト考古最高評議会とドイツのポツダム大学の調査隊が、もう一体のメリトアメンの巨像を見つけた。桃色の花崗岩で、重さは80トン、高さは9 m。ラメセス2世の時代に作られたが、のちに第22王朝のオソルコン2世が、妃カロママのために名を彫り直した。この地図の像の置き場所は推定である。', S9.mer, '新王国（前13世紀）');
        pLore('atum', spot(21, 56), 'アトゥムの小礼拝堂', 'アブデル・ナセル、バウマン、ライツ（2015年）によれば、2015年、アクミームの家の下、深さ約5 mで、プトレマイオス朝の終わりかローマ時代の初めの、石灰岩のアトゥムの礼拝堂が見つかった。戸口は高さ約1.9 m、幅約0.6 mで、厚さ1.2 mの煉瓦の壁に付いている。建物の向きは、メリトアメンの像のあるラメセス朝の門と平行である。戸口の外側の左右には、王がアクミームの神々の前に立つ場面が四つずつ彫られている。', S9.atum, 'プトレマイオス朝の終わり〜ローマ時代の初め');
        pLore('atum2', spot(13, 49), '町の真ん中のホルス', '同じ報告によれば、礼拝堂の戸口の碑文は、アトゥムを「始まりの時に生まれた神」と呼び、「アクミームの真ん中にいる」大いなる神ホルス・セネジェムイブを守る、と記す。アクミームのアトゥムについては、それまで何も知られていなかった。', S9.atum2, 'プトレマイオス朝の終わり〜ローマ時代の初め');
        pLore('games', spot(72, 64), 'パンとペルセウスの競技', 'ハーフェズのまとめによれば、ギリシア・ローマ時代のパノポリスはヘレニズム文化の中心で、パノポリス州の都だった。パンの大祭（大パニア）とともに、「天のペルセウス」のための体育と音楽のピュティア競技が行われた。碑文は、ペルセウスの競技がギリシア風に行われていたというヘロドトスの話を裏づける。この地図の走路の形と置き場所は推定である。', S9.haf, 'ローマ時代');
        pLore('linen', spot(33, 30), '亜麻布と石切り', 'ウィキペディアのまとめによれば、ストラボンは、亜麻布織りと石切りをパノポリスの古くからの仕事として挙げる。アクミームの墓地が、ローマ時代からキリスト教時代の美しい織物の、おもな出どころの一つであるのも偶然ではない。この地図の織り手の家の形は推定である。', S9.wp, 'ローマ時代');
        pLore('papyri', spot(23, 12), 'ストラテゴスあての手紙', 'ダンカン＝ジョーンズによれば、チェスター・ビーティーのパピルスは、298年から300年にテーバイスの役人たちからパノポリスに送られた手紙を、日ごとに書き写した長い巻物二巻である。クルーゼによれば、298年9月12日、パノポリス州のストラテゴスの代理アポリナリオスが、エジプトの財務長官に手紙を書いている。アッダーの時代より20年あまり後の記録である。この地図の役所の形と置き場所は推定である。', S9.dj, '298〜300年');
        pLore('diocletian', spot(11, 13), '皇帝を迎える準備', 'チェスター・ビーティー図書館の巻物の一つ（PapPan I.12）は、ディオクレティアヌス帝の来訪に備える、パノポリスのストラテゴスの役所の手紙である。別の巻物（300年）は、テーバイスのあちこちの部隊に金や食料を出すよう、ストラテゴスに命じた長い命令の連なりである。', S9.dio, '298〜300年');
        pLore('zosimos', spot(40, 22), 'パノポリスのゾシモス', 'エンサイクロペディア・ドットコムの項目によれば、錬金術師ゾシモスはパノポリスに生まれ、300年ごろに活動した。ゾシモスは、エジプトのマニ教にそれとなく触れているらしく、これも300年ごろという年代を支える。生涯の多くをアレクサンドリアで過ごしたと考える学者が多いが、生まれた町に住んだ時期がなかったとは言えない。', S9.zo, '300年ごろ');
        pLore('akhmimic', spot(11, 46), 'アクミーム方言', 'ポイスト（1999年）によれば、アクミーム方言の文書はおもに4〜5世紀のもので、その後、少なくとも書きことばとしては絶えた。名は、この方言の文書がアクミームの近くで見つかったことによる。町の名「アクミーム」に /x/ の音が残っているのは、アクミーム方言らしい特徴で、この方言はコプト語の方言のうち、音の点で最も古い形を保つとされる。', S9.pe, '4〜5世紀の写本');
        pLore('salamuni', spot(106, 8), 'サラムーニの山の墓', 'オムランの報告によれば、エル＝サラムーニの山はアクミームの北東6 kmにあり、ギリシア・ローマ時代のアクミームのおもな墓地である。山は高さ約300 m、長さ2500 mで、八つの段に分けられ、プトレマイオス朝からローマ時代の墓はA〜Fの段にある。ローマ時代の墓は、同じ軸の上に二つの部屋が前後に並ぶ。この地図の外にある。', S9.sal, 'プトレマイオス朝〜ローマ時代');
        pLore('athribis', spot(11, 30), '対岸のアトリビス', '『ザ・パスト』の記事によれば、ナイルの西岸、州都アクミームの対岸にアトリビスがあり、プトレマイオス12世の神殿が立つ。アトリビスの神殿は、ミン（ミン・ラー）と、その妃の獅子頭の女神レピト、子のコランテスの三柱に捧げられた。', S9.ath, 'プトレマイオス朝〜ローマ時代');
        pLore('later', spot(12, 60), 'のちの人々（後の時代）', 'ウィキペディアのまとめによれば、パコミオスはこの地方にトカシュミンという修道院を建て、シェヌーテ（348〜466年）はアクミームの近くのアトリビスの修道士だった。その少し前、追放されたネストリオスがアクミームの近くで亡くなった。ギリシア語の詩人ノンノスは、4世紀の終わりにパノポリスで生まれた。いずれもアッダーの時代より後のことである。', S9.wpan, '後の時代（4〜5世紀）');
        pLore('where', spot(105, 46), 'この地図について', pScope, S9.wp, '推定');
        talker(PZD, 'weaver', '亜麻布の織り手 タシェレト（創作）', 'pattig', spot(27, 30),
          '亜麻を細く紡いで、ここで織るの。神官さまの衣も、亡くなった人を包む布も、この町の布よ。',
          [['どうしてこの町の布がいいの？', '母から娘へ、ずっと織り方を伝えてきたから。それに、ナイルのそばで亜麻がよく育つの。'],
           ['模様は？', '縁に、紫の糸で小さな模様を織り込むの。ギリシア風の人たちが好むのよ。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#ece2cc', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'veil', color: '#8a6a8a'}, head: 'none', props: []});
        talker(PZD, 'clerk', 'ストラテゴスの役所の書記 アウレリオス（創作）', 'pattig', spot(17, 7),
          'テーバイスの役所から、毎日のように手紙が来る。麦を出せ、兵に払え、記録を写せ、とな。',
          [['大変そうだね。', '手紙はみんな写しを取っておく。あとで「出していない」と言われないようにな。'],
           ['何語で書くの？', 'もちろんギリシア語だ。役所の言葉だからな。']],
          {sex: 'm', skin: '#a07656', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#e4dac4', len: 'knee', belt: '#6b4a2a', mantle: {style: 'himation', color: '#c8b894'}, head: 'none', props: ['scroll']});
        talker(PZD, 'priest', 'ミンの神官 パミン（創作）', 'egyptian_priest', spot(59, 34),
          'ミンさまは東の砂漠の道を守り、畑を実らせてくださる。ギリシア人は、パンさまと呼ぶがね。',
          [['同じ神さま？', '名前が二つあっても、この町の神さまは一柱だ。祭りの日には、ギリシア風の競技もある。'],
           ['この神殿はいつから？', 'ずっと昔からだ。トラヤヌス帝の時代にも、手が入れられた。']],
          {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'runner', '走路で鍛える若者 ペルセウス（創作）', 'pattig', spot(76, 68),
          'パンの大祭の競技に出るんだ。父さんが、英雄ペルセウスにちなんで名前をつけてくれた。',
          [['何の競技？', '駆けっこと、レスリングだ。音楽の競技もあるよ。'],
           ['勝ったら？', '町じゅうの人に名前を呼ばれる。それがいちばんだ。']],
          {sex: 'm', skin: '#a8805e', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#ddd2bc', len: 'short', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        challenger({
          id: 'pan_min', name: '競技の審判 パニスコス（創作）', role: 'パノポリスのパンの大祭の競技を取り仕切る審判（創作の人物）', city: 'panopolis', sprite: 'greek_philosopher', portrait: 'priest', rank: 'I', level: 24,
          label: 'パンの町の試問', accolade: 'パンの大祭の審判', type: '町の記録', playerType: '伝承', theme: 'メリトアメンの巨像・ペルセウスの競技・ストラテゴスの手紙',
          look: {sex: 'm', skin: '#b08866', hair: '#d8d0c0', hairStyle: 'short', beard: 'long', tunic: '#ece6d6', len: 'ankle', belt: '#8a6e4a', mantle: {style: 'himation', color: '#8a3a3a'}, head: 'none', props: ['staff']},
          intro: 'ミンさまの神殿へ進む前に、この町の言い伝えを三つ尋ねよう。',
          stance: 'メリトアメンの花崗岩の巨像、ペルセウスの競技、ストラテゴスあての手紙を、記録から確かめる。',
          evidence: 'エジプト観光考古省は巨像の大きさを、ハーフェズは競技を、ダンカン＝ジョーンズは手紙の年代を伝える。',
          sources: [S9.mer, S9.haf, S9.dj],
          questions: [
            {src: 0, q: '2001年に見つかった、桃色の花崗岩のメリトアメンの巨像の高さは？', choices: ['約9 m', '約2 m', '約40 m'], answer: 0, hint: '重さは80トンあります。',
             explanation: 'エジプト観光考古省の解説によれば、この巨像は桃色の花崗岩で、重さ80トン、高さ9 mである。', label: 'Egyptian Ministry, Meritamun', speech: '参道の南で、像を見上げてくるといい。'},
            {src: 1, q: 'ヘロドトスが、ケンミス（アクミーム）でギリシア風の競技が行われたと伝える英雄は？', choices: ['ペルセウス', 'ヘラクレス', 'アキレウス'], answer: 0, hint: 'ゴルゴンを退治した英雄です。',
             explanation: 'ハーフェズのまとめによれば、パノポリスでは「天のペルセウス」のための競技が行われ、碑文はペルセウスの競技がギリシア風に行われたというヘロドトスの話を裏づける。', label: 'Hafez, Akhmim “Panopolis”', speech: '南の走路で、若者たちが鍛えている。'},
            {src: 2, q: 'チェスター・ビーティーのパピルスに写された、パノポリスあての手紙は何年のもの？', choices: ['298〜300年', '前30年', '640年'], answer: 0, hint: 'ディオクレティアヌス帝の時代です。',
             explanation: 'ダンカン＝ジョーンズによれば、この巻物は、298年から300年にテーバイスの役人たちからパノポリスに送られた手紙を、日ごとに書き写したものである。', label: 'Duncan-Jones, Beatty papyri', speech: '北の役所の書記たちは、いつも手紙を写している。'}],
          scene: {opening: '塔門の前で、紫の外衣をまとった白髪の男が杖を掲げた。\n\n「競技の審判、パニスコスだ。ミンさまの神殿へ進む前に、この町の言い伝えを三つ尋ねよう。」',
            choices: [{id: 'pan', label: 'ミンとパンは同じ神？', reply: 'ギリシア人はそう呼ぶ。この町では、どちらの名でも祈る。', trust: 2},
              {id: 'games', label: '競技があるの？', reply: 'パンの大祭には、走る者も、組み合う者も、歌う者も集まる。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。花崗岩の巨像、英雄の競技、そして役所の手紙だ。', trust: 1}],
            closing: '答えられたら、ミンさまの神殿へ進むがいい。'}
        }, PZD, spot(43, 42));
        // the hook: the Nile and its boats, the quay, the paved processional way, the mud-brick enclosure, the pylon, the forecourt
        // colonnades, the hypostyle and the sanctuary with its naos (roofs left out), the storerooms, the Ramesside gateway with its
        // colossi, the chapel of Atum, the office and the weavers' house with looms, the houses, the track (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const wallR = (x0, x1, z0, z1, ht, c, m, isGap) => {
            for (let x = x0; x <= x1; x++) for (const y of [z0, z1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
            for (let y = z0 + 1; y < z1; y++) for (const x of [x0, x1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m); };
          const open = (x, y) => pFree(x, y);
          const sand = St('#d4bc8e'), earth = St('#c2ac84'), pave = St('#d8c8a2'), water = St('#3e6a7a'), water2 = St('#4a7888'), green = St('#6e8a4a'), green2 = St('#5a7a3c'),
            ls = St('#d6c8a6'), ls2 = St('#c8b892'), ls3 = St('#e4d8bc'), mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ece6d6'),
            granite = St('#b8847a'), granite2 = St('#a87468'), dark = St('#2e2620'), red = St('#9a4a34'), ochre = St('#c8963c'), blue = St('#4a6a8a'), wood = St('#6a4c30'), linen = St('#eee6d2'), purple = St('#6a3a6a');
          // the ground, the river, the paved way and the track
          e.quad([-200, -.02, -200], [320, -.02, -200], [320, -.02, 280], [-200, -.02, 280], sand, EA, [55, -5, 38]);
          e.quad([RIV + .5, .02, .5], [PW - .5, .02, .5], [PW - .5, .02, PH - .5], [RIV + .5, .02, PH - .5], earth, EA, [55, -5, 38]);
          e.quad([-120, .01, -60], [RIV + .5, .01, -60], [RIV + .5, .01, PH + 60], [-120, .01, PH + 60], water, PL, [-20, -5, 38]);
          for (let i = 0; i < 8; i++) { const z = 6 + i * 9 + hash(i, 1) * 3, x = -6 - hash(i, 2) * 18; e.quad([x - 2.5, .05, z - .5], [x + 2.5, .05, z - .5], [x + 2.5, .05, z + .5], [x - 2.5, .05, z + .5], water2, PL, [x, 0, z]); }
          for (const [x, z] of [[4, 20], [3, 46], [5, 60]]) { span(x - 2.2, x + 2.2, z - .6, z + .6, .05, .4, wood, WD); box(x, .45, z, .08, 2.6, .08, wood, WD); e.quad([x, 3.0, z], [x + 1.6, 1.2, z], [x + 1.6, 1.2, z + .02], [x, 3.0, z + .02], linen, PL, [x, 2, z]); }   // boats with sails
          span(QX - .5, QX + .3, .5, PH - .5, 0, .25, ls2, ASH);                                                                   // the quay edge
          e.quad([QX + 1.5, .03, AY - 2.5], [EN.x0 - .5, .03, AY - 2.5], [EN.x0 - .5, .03, AY + 2.5], [QX + 1.5, .03, AY + 2.5], pave, PL, [28, -5, AY]);
          e.quad([EN.x0 + .5, .03, AY - 2.5], [TEM.x0 - .5, .03, AY - 2.5], [TEM.x0 - .5, .03, AY + 2.5], [EN.x0 + .5, .03, AY + 2.5], pave, PL, [55, -5, AY]);
          e.quad([TRACK.x0 - .5, .03, TRACK.y0 - .5], [TRACK.x1 + .5, .03, TRACK.y0 - .5], [TRACK.x1 + .5, .03, TRACK.y1 + .5], [TRACK.x0 - .5, .03, TRACK.y1 + .5], St('#c8a478'), EA, [73, -5, 68]);
          for (const z of [TRACK.y0 + 1.5, TRACK.y1 - 1.5]) e.quad([TRACK.x0 + 2, .04, z - .05], [TRACK.x1 - 2, .04, z - .05], [TRACK.x1 - 2, .04, z + .05], [TRACK.x0 + 2, .04, z + .05], white, PL, [73, 0, z]);
          for (const [x, y] of TRACK.posts) { box(x, 0, y, .5, 1.6, .5, ls3); box(x, 1.6, y, .3, .3, .3, ochre); }
          // statues along the processional way (estimate)
          for (let x = 14; x <= 42; x += 4) for (const s of [-1, 1]) { const z = AY + s * 3; if (!open(x, z)) continue; box(x, 0, z, .8, .5, 1.2, ls2); box(x, .5, z - s * .15, .5, .5, .8, ls3); box(x, 1.0, z - s * .35, .38, .4, .36, ls3); }
          // the mud-brick enclosure of Min and the stone pylon on the west (estimates)
          const gate = (x, y) => (x === EN.x0 || x === EN.x1) && Math.abs(y - AY) <= 2;
          wallR(EN.x0, EN.x1, EN.y0, EN.y1, 3.0, mud, MB, gate);
          for (const [x0, x1, y0, y1] of PYL) { span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, 4.6, ls, ASH); span(x0 - .6, x1 + .6, y0 - .6, y1 + .6, 4.6, .35, ls3, ASH);
            for (let k = 0; k < 3; k++) e.quad([x0 - .52, .8 + k * 1.2, y0 + .3], [x0 - .52, .8 + k * 1.2, y1 - .3], [x0 - .52, 1.7 + k * 1.2, y1 - .3], [x0 - .52, 1.7 + k * 1.2, y0 + .3], k % 2 ? blue : red, PL, [x0 - 2, 2, (y0 + y1) / 2]);   // painted reliefs (estimate)
            for (const y of [y0 + 1, y1 - 1]) box(x0 - .7, 0, y, .2, 5.4, .2, wood, WD); }   // flagstaffs
          span(EN.x0 - .3, EN.x0 + 2.3, AY - 2.5, AY + 2.5, 3.6, 1.0, ls2, ASH);
          span(EN.x1 - .5, EN.x1 + .5, AY - 2.5, AY + 2.5, 2.6, .5, mud2, MB);
          // the forecourt colonnades, the stone temple with its hypostyle, inner hall and sanctuary (roof left out)
          const col = (x, y, ht) => { box(x, 0, y, .7, .25, .7, ls2); e.prism(xi(x, y, .3, 10), .25, ht, ls, ASH); e.prism(xi(x, y, .48, 10), ht, ht + .45, St('#7a9a6a'), ASH); box(x, ht + .45, y, .8, .2, .8, ls2); };
          for (const [x, y] of FCOL) col(x, y, 2.8);
          for (const y of [31, 45]) span(50.4, 60.6, y - .4, y + .4, 3.45, .35, ls2, ASH);
          const tgap = (x, y) => (x === TEM.x0 && Math.abs(y - AY) <= 2);
          wallR(TEM.x0, TEM.x1, TEM.y0, TEM.y1, 3.6, ls, ASH, tgap);
          span(TEM.x0 - .6, TEM.x0 + .6, AY - 2.5, AY + 2.5, 3.0, .6, ls2, ASH);
          for (let y = TEM.y0 + 1; y < TEM.y1; y++) { if (Math.abs(y - AY) > 1) span(TEM.p1 - .5, TEM.p1 + .5, y - .5, y + .5, 0, 3.6, ls2, ASH); if (y !== AY && y !== 30 && y !== 46) span(TEM.p2 - .5, TEM.p2 + .5, y - .5, y + .5, 0, 3.6, ls2, ASH); }
          for (const [x, y] of HCOL) col(x, y, 3.0);
          for (const [x, y] of ICOL) col(x, y, 2.8);
          wallR(TEM.san[0], TEM.san[1], TEM.san[2], TEM.san[3], 3.2, ls3, ASH, (x, y) => x === TEM.san[0] && y === AY);
          { const [nx, ny] = TEM.naos; box(nx, 0, ny, .9, .5, .9, granite2); box(nx, .5, ny, .8, 1.8, .8, dark, ASH); box(nx, 2.3, ny, 1.0, .25, 1.0, granite2); box(nx - .3, .6, ny, .12, 1.2, .3, ochre, ASH); }   // the naos with Min within (estimate)
          for (const [x0, x1] of [[TEM.x0 + 1, TEM.p1 - 1], [TEM.p1 + 1, TEM.p2 - 1]]) for (const z of [TEM.y0 + .52, TEM.y1 - .52]) for (let k = 0; k < 3; k++) { const a = x0 + (x1 - x0) * k / 3 + .3, b = x0 + (x1 - x0) * (k + 1) / 3 - .3; e.quad([a, .8, z], [b, .8, z], [b, 2.8, z], [a, 2.8, z], [red, blue, ochre][(k + x0) % 3], PL, [(a + b) / 2, 1.5, AY]); }   // painted scenes (estimate)
          for (const [x0, x1, y0, y1] of STORES) { span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, 2.4, mud3, MB); span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 2.4, .15, mud2, MB); }
          // the Ramesside gateway, the colossi of Meritamun and Ramesses II found in 1981, and the pink granite colossus of Meritamun found in 2001 (forms and places: estimates)
          for (const [a, b] of [RAM.t1, RAM.t2]) { span(a - .5, b + .5, RAM.y0 - .5, RAM.y1 + .5, 0, 4.0, ls2, ASH); span(a - .6, b + .6, RAM.y0 - .6, RAM.y1 + .6, 4.0, .3, ls3, ASH); }
          span(RAM.t1[1] + .5, RAM.t2[0] - .5, RAM.y0 - .5, RAM.y1 + .5, 3.2, .8, ls2, ASH);
          const standing = (x, y, ht, c1, c2, crown) => { const k = ht / 4.5; box(x, 0, y, .9, .25, .9, c2); box(x, .25, y, .55, 2.4 * k, .5, c1); box(x, .25 + 2.4 * k, y, .62, .9 * k, .45, c1); box(x, .25 + 3.3 * k, y, .34, .5 * k, .34, c1); box(x, .25 + 3.8 * k, y, crown ? .3 : .36, .45 * k, crown ? .3 : .34, crown || c2); box(x - .28, .25 + 2.5 * k, y + .2, .08, .5, .08, ochre, ASH); };
          const lime = St('#e2d6bc'), lime2 = St('#cfc0a0');
          standing(RAM.mer[0], RAM.mer[1], 5.5, lime, lime2, null);                     // the colossus of Meritamun found in 1981 (height and colour: estimates)
          standing(RAM.ram[0], RAM.ram[1], 5.5, lime, lime2, St('#d8c8a0'));            // the similar statue of Ramesses II beside it, with the double crown (estimate)
          standing(GRAN[0], GRAN[1], 4.5, granite, granite2, null);                     // the pink granite colossus of Meritamun found in 2001: 9 m (place: estimate)
          // the chapel of Atum: a limestone door frame set in a brick wall 1.2 m thick (sizes from the report; the rest estimated)
          { const brick = St('#9a6a50'), T = .3, isDoor = (x, y) => x === ATUM.door[0] && y === ATUM.door[1];   // the brick wall drawn 1.2 m (0.6 tile) thick
            for (let x = ATUM.x0; x <= ATUM.x1; x++) for (const y of [ATUM.y0, ATUM.y1]) if (!isDoor(x, y)) span(x - .5, x + .5, y - T, y + T, 0, 2.4, brick, MB);
            for (let y = ATUM.y0 + 1; y < ATUM.y1; y++) for (const x of [ATUM.x0, ATUM.x1]) span(x - T, x + T, y - .5, y + .5, 0, 2.4, brick, MB);
            const [dx, dy] = ATUM.door, hw = .15, dh = .95;   // the doorway: about 1.9 m high and 0.6 m wide (0.95 × 0.3 tile)
            span(dx - .5, dx - hw, dy - T, dy + T + .05, 0, dh, ls3, ASH); span(dx + hw, dx + .5, dy - T, dy + T + .05, 0, dh, ls3, ASH); span(dx - .5, dx + .5, dy - T, dy + T + .05, dh, .2, ls2, ASH); span(dx - .5, dx + .5, dy - T, dy + T, dh + .2, 2.4 - dh - .2, brick, MB);
            for (const s of [-1, 1]) for (let k = 0; k < 4; k++) e.quad([dx + s * .33 - .1, .1 + k * .2, dy + T + .06], [dx + s * .33 + .1, .1 + k * .2, dy + T + .06], [dx + s * .33 + .1, .26 + k * .2, dy + T + .06], [dx + s * .33 - .1, .26 + k * .2, dy + T + .06], k % 2 ? red : blue, PL, [dx, .5, dy + 2]); }   // four scenes on each jamb
          // the office of the strategos and the weavers' house, with their courtyards (estimates)
          for (const B of [OFF, WEAV]) { wallR(B.x0, B.x1, B.y0, B.y1, 2.4, mud3, MB, (x, y) => x === B.door[0] && y === B.door[1]); span(B.x0 + .5, B.x1 - .5, B.y0 + .5, B.y0 + 2.5, 0, 2.4, mud, MB); span(B.x0 + .5, B.x1 - .5, B.y0 + .5, B.y0 + 2.5, 2.4, .15, mud2, MB);
            for (let x = B.x0 + 2; x < B.x1 - 1; x += 2) e.quad([x - .4, .02, B.y0 + 2.52], [x + .4, .02, B.y0 + 2.52], [x + .4, 1.7, B.y0 + 2.52], [x - .4, 1.7, B.y0 + 2.52], St('#5a4028'), WD, [x, 1, B.y0 + 4]); }
          for (const x of [OFF.x0 + 3, OFF.x0 + 6]) box(x, 0, OFF.y0 + 6, 1.4, .7, .7, wood, WD);   // the clerks' tables
          for (let i = 0; i < 6; i++) { const x = OFF.x0 + 3 + i, z = OFF.y0 + 6; if (i % 2) box(x - 2.5, .7, z, .3, .1, .2, linen, PL); }
          for (const [x, z] of [[WEAV.x0 + 2, WEAV.y0 + 5], [WEAV.x0 + 5, WEAV.y0 + 5]]) { for (const s of [-1, 1]) box(x + s * .6, 0, z, .1, 1.6, .1, wood, WD); span(x - .6, x + .6, z - .05, z + .05, 1.5, .08, wood, WD); e.quad([x - .55, .2, z], [x + .55, .2, z], [x + .55, 1.45, z], [x - .55, 1.45, z], linen, PL, [x, 1, z + 1]); e.quad([x - .55, .25, z + .01], [x + .55, .25, z + .01], [x + .55, .32, z + .01], [x - .55, .32, z + .01], purple, PL, [x, 1, z + 1]); }   // looms, with a purple band
          // the houses of the town (estimates)
          HOUSES.forEach(([x0, x1, y0, y1], i) => { const ht = 1.3 + hash(i, 3) * .8;   // drawn lower than reality so that the streets can be seen span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, ht, [mud, mud2, mud3, white][i % 4], MB); span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, ht, .15, mud2, MB);
            for (let x = x0 + 1; x < x1; x += 3) { const z = open(x, y1 + 1) ? y1 + .52 : y0 - .52; e.quad([x - .35, .02, z], [x + .35, .02, z], [x + .35, 1.6, z], [x - .35, 1.6, z], St('#5a4028'), WD, [x, 1, (y0 + y1) / 2]); } });
          // palms on the bank and the green beyond the town (estimate)
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, St('#6e5a40'), WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], k % 2 ? green : green2, WD, [x, ht, z]); } };
          for (let i = 0; i < 12; i++) palm(-1.5 - hash(i, 4) * 3, 3 + i * 6 + hash(i, 5) * 3, 4 + hash(i, 6) * 2.5);
          for (let i = 0; i < 16; i++) { const x = 114 + hash(i, 7) * 50, z = -4 + hash(i, 8) * 84; box(x, 0, z, 3 + hash(i, 9) * 4, 2 + hash(i, 10) * 2, 3 + hash(i, 11) * 3, [mud, mud2, mud3][i % 3], MB); }
        };
        // the crowd: people on the quay, the processional way, the streets and the track (estimates)
        {
          let seed = 913; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[9, 4, 9, 72], [10, 36, 44, 36], [44, 40, 10, 40], [12, 12, 45, 12], [47, 11, 107, 11], [47, 64, 107, 64], [52, 68, 92, 68], [92, 70, 52, 70], [104, 2, 104, 73], [12, 58, 44, 58], [34, 24, 34, 50], [22, 34, 22, 48], [60, 26, 60, 50], [90, 28, 90, 48]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], [], ['scroll']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city beside the mark of the temple of Min (11, 3)
        window.mhPanopolisMinLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[3]; if (r && r[11] !== ':') C.grid[3] = r.slice(0, 11) + ':' + r.slice(12);
          (C.districtDoors = C.districtDoors || []).push({x: 11, y: 3, target: PZ, title: 'ミンの神殿の町（実寸）', label: 'ミンの神殿の町へ', spawn: {x: PW - 3, y: AY}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhPanopolisMin) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhPanopolisMinLate(); } catch (err) { console.error(err); } return r; };
            f.__mhPanopolisMin = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhPanopolisMinLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-panopolis-min-end*/
