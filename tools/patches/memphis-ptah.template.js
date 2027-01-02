    /*mh-memphis-ptah*/
    {
      // ===== 2026-12-13 (20): Memphis — the south gate of the great enclosure of Ptah (Hephaestus), the colossi before it, the
      // court of Apis facing the gate and the house of embalming in the south-west corner of the enclosure, as a traveller of
      // the later 3rd century AD might have found them, walked at 2 m a tile.
      // From the sources (read in search results and two fetched pages, 2026-12-13): Psammetichus made the gateway of the temple
      // of Hephaestus at Memphis that faces the south wind, and opposite it a court for Apis, surrounded with pillars and covered
      // with figures, whose roof rests on colossal statues twelve cubits high instead of columns (Herodotus 2.153). Apis is kept in
      // a sanctuary; his forehead and some small parts are white, the rest black; before the sanctuary is a court with another
      // sanctuary for his dam; he is let loose in the court to be shown to strangers and can be seen through a door; the temple of
      // Apis is near the Hephaesteum, which is very costly; in front of the dromos stands a colossus of a single stone, and bulls
      // bred for it fight in the dromos for a prize (Strabo 17.1.31). The place of embalmment was found in the south-western corner
      // of the precinct of Ptah; where the rest of the Place of Apis lay is unknown (Marković 2016). Nectanebo II built the Place of
      // Apis in his year 2, with doors adorned with gold and leaves covered with silver, an embalming room, a sacrifice of 45 days
      // and 6000 linen bandages sent to the Serapeum (stela Cairo JE 40002). A Serapeum stela of Ramesses II, year 30, says the Apis
      // was embalmed upon the pure alabaster in the Mansion of Gold (Egyptian History Podcast). Amasis set before the temple a colossus
      // seventy-five feet long lying on its back, and two colossi of twenty feet on the same base (Herodotus 2.176, after Petrie 1909).
      // Caviglia found in 1820, near the south gate of the temple of Ptah, a limestone statue of Ramesses II about 10 m long without
      // its feet, one of a pair (Ancient World Magazine). Ptah and the Apis kept their religious and social standing until the first
      // decades of the 3rd century at the latest; after that the history of the cults can hardly be traced (Marković 2018, abstract).
      // Under Julian a new Apis was found after a long search; it has twenty-nine marks, a crescent on its right side, lives a fixed
      // span and is then drowned; the successor is brought to Memphis (Ammianus 22.14.6–7).
      // The excavated stone building has four long parallel rooms. Five lion beds were found (two limestone, three calcite); two
      // calcite beds belong to the final phase, and Table 4 measures 5.40 × 3.07 × 1.20 m with channels and spouts. Its latest
      // levels show partial stone-robbing in the 1st–2nd centuries AD (Jones 1990; Chapman 2017; MSCD 2017; Marković 2016).
      // Therefore the later-3rd-century scene below shows roofless low walls, robbed masonry and the two final-phase calcite beds,
      // not a complete operating workshop. The precise ruin heights, damage and visibility of the beds are reconstructions.
      // The distance between the gate and the corner, the thickness and height of the other walls, the shape and size of the gate,
      // the court, the number and places of the colossi and whether they still stood, the houses, the people, and whether an Apis
      // was still kept in the later 3rd century are estimates.
      const PZ = 'memphis_ptah_south', MCID = 'memphis';    // the city is looked up in the late hook
      if (!INTERIOR_ZONES[PZ]) {
        const S5 = {
          hdt: {url: 'https://lexundria.com/hdt/2.153/mcly', title: 'Herodotus, Histories 2.153 (tr. G. C. Macaulay, Lexundria)'},
          strabo: {url: 'https://textbase.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/31', title: 'Strabo, Geography 17.1.31 (tr. H. C. Hamilton and W. Falconer)'},
          petrie: {url: 'https://digi.ub.uni-heidelberg.de/diglit/petrie1909bd1/0010', title: 'W. M. Flinders Petrie, Memphis I (1909), § 3–4, “The recorded temples of Memphis”'},
          jaea: {url: 'https://web.ujaen.es/investiga/egiptologia/journalarchitecture/downloads/JAEA1-2016.pdf', title: 'N. Marković, “A look through his window: the sanctuary of the divine Apis Bull at Memphis”, Journal of Ancient Egyptian Architecture 1 (2016)'},
          jones: {url: 'https://doi.org/10.1177/030751339007600111', title: 'M. Jones, “The Temple of Apis in Memphis”, Journal of Egyptian Archaeology 76 (1990), 141–147'},
          mscd: {url: 'https://pdf.usaid.gov/pdf_docs/PA00T8X3.pdf#page=128', title: 'Memphis Site and Community Development, Final Report (2017), pp. 43–45'},
          jea: {url: 'https://www.relbib.de/Record/1812464908/Details', title: 'N. Marković, “Changes in Urban and Sacred Landscapes of Memphis in the Third to the Fourth Centuries AD and the Eclipse of the Divine Apis Bulls”, JEA 104.2 (2018) (abstract)'},
          nect: {url: 'https://www.attalus.org/egypt/apis_stela.html', title: 'Stela of Nectanebo II on the Place of Apis, Cairo JE 40002 (tr. W. Spiegelberg, attalus.org)'},
          ram: {url: 'https://www.egyptianhistorypodcast.com/229-the-first-egyptologist-khaemwaset-the-apis-bulls/', title: 'The Egyptian History Podcast 229 (the Serapeum stela of Ramesses II, year 30)'},
          amm: {url: 'https://cts.perseids.org/read/latinLit/stoa0023/stoa001/perseus-eng2/22.13.4-22.14.7', title: 'Ammianus Marcellinus 22.14.6–7 (tr. J. C. Rolfe, Perseids)'},
          awm: {url: 'https://www.ancientworldmagazine.com/articles/colossal-statue-ramesses-ii-memphis/', title: 'Ancient World Magazine, “A colossal statue of Ramesses II at Memphis”'}
        };
        const PW = 96, PH = 64;
        const WW1 = 10, WS0 = 14, WS1 = 16;                 // the enclosure wall: west side x ≤ 10, south side rows 14–16 (6 m thick; estimate)
        const GX0 = 61, GX1 = 65;                            // the gate passage and the dromos south of it (10 m; estimate)
        const TWR = [[53, 60], [66, 73]], TY0 = 12, TY1 = 18; // the two towers of the gate (estimates)
        const EH = {x0: 12, x1: 38, y0: 2, y1: 12};          // simplified footprint of the excavated stone building in the south-west corner
        const TAB = [[16, 5, 'intact'], [23, 8, 'broken']];  // two final-phase calcite lion beds; damage/visibility in the 3rd century are inferred
        const COL = [[58, 20, 'lime'], [67, 20, 'granite']]; // the standing colossi before the gate, 2 × 2 tiles (estimates)
        const FAL = {x0: 42, x1: 53, y0: 25, y1: 26};        // the colossus lying on its back (75 ft ≈ 23 m; place: estimate)
        const AC = {x0: 72, x1: 93, y0: 24, y1: 46, door: [34, 36]};   // the court of Apis, facing the gate across the dromos (estimate)
        const STALL = {x0: 88, x1: 92, y0: 30, y1: 40}, DAM = {x0: 77, x1: 79, y0: 29, y1: 30}, BULL = [82, 38];
        const RING = [];                                     // the statues that carry the roof of the court: [x, y]
        for (const x of [75, 78, 81, 84, 87]) RING.push([x, 27], [x, 43]);
        for (const y of [30, 33, 37, 40]) RING.push([75, y], [87, y]);
        const HOUSES = [[13, 22, 19, 27], [26, 37, 19, 23], [13, 23, 31, 39], [27, 37, 30, 38], [41, 54, 31, 39], [13, 25, 44, 53], [29, 42, 43, 51],
          [46, 57, 45, 57], [13, 24, 57, 62], [28, 40, 55, 62], [70, 80, 50, 58], [84, 93, 50, 59]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x <= WW1 || y === 0 || x === PW - 1 || y === PH - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          for (let x = GX0; x <= GX1; x++) set(x, PH - 1, '.');                                 // the way back to the town
          for (let y = WS0; y <= WS1; y++) for (let x = WW1 + 1; x < PW; x++) if (x < GX0 || x > GX1) set(x, y, 'L');
          for (const [a, b] of TWR) fill(a, b, TY0, TY1, 'L');
          // the excavated building: four long parallel rooms, each approached from the east; wall thickness is simplified
          for (let x = EH.x0; x <= EH.x1; x++) { set(x, EH.y0, 'L'); set(x, EH.y1, 'L'); }
          for (let y = EH.y0; y <= EH.y1; y++) { set(EH.x0, y, 'L'); if (![3, 6, 9, 11].includes(y)) set(EH.x1, y, 'L'); }
          for (const y of [4, 7, 10]) for (let x = EH.x0; x <= EH.x1; x++) set(x, y, 'L');
          for (const [x, y] of TAB) fill(x, x + 2, y, y + 1, 'L');
          for (const [x, y] of COL) fill(x, x + 1, y, y + 1, 'L');
          fill(FAL.x0, FAL.x1, FAL.y0, FAL.y1, 'L');
          // the court of Apis: its wall with the door to the dromos, the statues, the stall, the shrine of the dam and the bull
          for (let x = AC.x0; x <= AC.x1; x++) { set(x, AC.y0, 'L'); set(x, AC.y1, 'L'); }
          for (let y = AC.y0; y <= AC.y1; y++) { set(AC.x1, y, 'L'); if (y < AC.door[0] || y > AC.door[1]) set(AC.x0, y, 'L'); }
          for (const [x, y] of RING) set(x, y, 'L');
          fill(STALL.x0, STALL.x1, STALL.y0, STALL.y1, 'L'); fill(DAM.x0, DAM.x1, DAM.y0, DAM.y1, 'L'); fill(BULL[0], BULL[0] + 1, BULL[1], BULL[1], 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'メンフィスのプタハ（ヘパイストス）神殿の大きな囲いの南の一角――南の門とその前の巨像、門の向かいのアピスの中庭、囲いの南西の隅のミイラ作りの家――を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。南の門とアピスの中庭（ヘロドトス）、牡牛の聖所と母牛の聖所・参道の牛の闘い・参道の前の一つ石の巨像（ストラボン）、ミイラ作りの場が囲いの南西の隅で見つかったこと（マルコヴィッチ）、ネクタネボ2世の碑の記述、石灰岩の巨像の長さ（約10 m）と見つかった場所は、示した出典によります。門と隅の距離、壁の厚さと高さ、門・中庭・家の形と大きさ、巨像の数と場所と、3世紀にまだ立っていたかどうか、台の形と数、家並み、人物、そして3世紀後半にまだ牡牛が飼われていたかどうかは、すべて推定です。';
        const PZD = {id: PZ, parentZone: MCID, parentCity: 'memphis', cityNodeId: 'memphis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'メンフィス — プタハ神殿の南の門', shortTitle: 'メンフィス — プタハ神殿の南の門', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'プタハの南の門', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: 63, y: 61}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#bfa47c', wall2: '#ad9068', band: '#8a6e4a', floor: '#b8a27e', floor2: '#ae9874'}, districtDoors: [], crowdR: 30, crowdMax: 22,
          hint: '南の端（町からの参道）から入ります。北へ進むと、二つの巨像に挟まれたプタハ神殿の南の門。その向かい、参道の東にアピスの中庭があります。門をくぐって西へ行くと、囲いの南西の隅にミイラ作りの家があります。南の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let x = GX0; x <= GX1; x++) PZD.districtDoors.push({x, y: PH - 1, target: MCID, title: 'メンフィスの町', label: '参道を南へ、町へ戻る', spawn: {x: 10, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = GX0 - 1; x <= GX1 + 1; x++) for (let y = 11; y <= 19; y++) used.add(x + ',' + y);          // the gate stays open
        for (let x = GX0; x <= GX1; x++) for (let y = 19; y < PH; y++) used.add(x + ',' + y);                   // and the dromos
        for (let y = AC.door[0] - 1; y <= AC.door[1] + 1; y++) for (let x = AC.x0 - 2; x <= AC.x0 + 2; x++) used.add(x + ',' + y);   // the door of the court
        for (const k of ['38,3', '38,6', '38,9', '38,11', '39,3', '39,6', '39,9', '39,11', '37,3', '37,6', '37,9', '37,11']) used.add(k);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('hdt', spot(69, 30), '南風に向いた門と、柱の代わりの巨像', 'ヘロドトス（2.153）によれば、全エジプトを手にしたプサメティコス（プサムテク1世、前664〜610年）は、メンフィスのヘパイストス（プタハ）の神殿に、南風の方へ向いた門を造った。そしてその門の向かいに、アピスが現れるとそこで飼われる中庭を築いた。中庭はぐるりと柱に囲まれ、一面に像が刻まれ、屋根を支えるのは柱ではなく高さ12ペキュス（約6 m）の巨像だった。この地図の門と中庭の大きさ、像の数と間隔は推定である。', S5.hdt, '前7世紀');
        pLore('window', spot(84, 33), '聖所の戸口から見る牡牛', 'ストラボン（17.1.31）によれば、アピスは一種の聖所に飼われ、神とされていた。額と体のいくつかの小さな部分が白く、ほかは黒い。この印で、先の牡牛が死んだときの後継ぎが決まる。聖所の前には中庭があり、その中に母牛のための別の聖所がある。牡牛はときどき中庭に放たれ、とくに他国から来た人に見せられた。聖所の戸口からも、外へ出たところも見ることができた。この地図の聖所と中庭の形は推定である。', S5.strabo, '前1世紀末');
        pLore('bulls', spot(67, 41), '参道の牛の闘い', 'ストラボン（17.1.31）によれば、アピスの神殿はヘパイステイオン（プタハの神殿）の近くにあり、ヘパイステイオンは大きさでも造りでも贅を尽くしていた。参道の前には一つの石でできた巨像が立ち、この参道では牛どうしを闘わせる習わしがあった。牛はそのために馬のように育てられ、放たれて闘い、勝った方に賞が与えられた。', S5.strabo, '前1世紀末');
        pLore('fallen', spot(48, 28), '仰向けの巨像', 'ペトリー（1909年）は、ヘロドトス（2.176）を引いて、アマシス王が神殿の前に置いた巨像が仰向けに横たわり、長さ75フィート（約23 m）であったこと、同じ台の上に高さ20フィートの巨像が二つ立っていたことを記す。ペトリーは、それらが第26王朝の門の南にあったと考えた。この地図の巨像の場所と向きは推定である。', S5.petrie, '前6世紀');
        pLore('colossus', spot(56, 23), 'ラメセス2世の巨像（後の時代）', 'エンシェント・ワールド・マガジンによれば、イタリアの探検家カヴィッリアは1820年、プタハ神殿の南の門の近くで、石灰岩のラメセス2世の像を見つけた。長さは約10 mで、足と台座は失われている。この像はもとは一対の片方で、もう一体も同じ年に見つかった。この地図では、門の前に二体の巨像が3世紀にまだ立っていたものとして描いた（推定）。', S5.awm, '前13世紀／後の歴史（1820年）');
        pLore('embalm', spot(41, 10), 'ミイラ作りの家', 'マルコヴィッチ（2016年）によれば、アピスの牡牛が暮らし、死に、葬られる支度をされた建物群「アピスの場」の場所と形は、プタハ神殿の囲いの多くが今のミト・ラヒーナの村の下にあるため、まだ確かめられていない。ただし、そのうちの「ミイラ作りの場」は、囲いの南西の隅で見つかっている。この地図の建物の形、部屋の分け方、台の数と大きさは推定である。', S5.jaea, '前1千年紀');
        pLore('nectanebo', spot(27, 4), 'ネクタネボ2世の碑', 'サッカラで見つかった碑（カイロ JE 40002、前359年）によれば、ネクタネボ2世は治世2年にメンフィスで「アピスの場」を建てさせた。扉は金で飾られ、扉板は銀で覆われていた。王はミイラ作りの部屋に樹脂やナトロン、油、蜜などを運び入れ、45日にわたって供犠を行い、6000巻の亜麻の包帯をセラペイオンへ送って牡牛を葬らせた。碑は、布をしまう南と北の部屋にも触れている。', S5.nect, '前4世紀');
        pLore('alabaster', [20, 10], '清らかな雪花石膏の上で', 'ラメセス2世の治世30年（前1263年ごろ）のセラペイオンの碑は、亡くなったアピスが「ミイラ作りの場」に移されてアヌビスとともに休み、体液を除かれて、「黄金の館」の清らかな雪花石膏の上で整えられたと記す（エジプト史ポッドキャストの英訳による）。この地図の台の形と大きさは推定である。', S5.ram, '前13世紀');
        pLore('eclipse', spot(80, 41), 'アピスの日暮れ', 'マルコヴィッチ（2018年）によれば、メンフィスの衰えは、まことの都をアレクサンドリアに置いたプトレマイオス朝のもとで始まり、ローマ時代の行政の変化がその地位をさらに下げた。プタハとその地上の姿であるアピスの牡牛が宗教と社会の上で重んじられていたのは、遅くとも3世紀の初めの数十年までで、その後の歴史を跡づけるのは難しい。アッダーの時代（3世紀後半）に、ここでまだ牡牛が飼われていたかは確かめられない。この地図では、まだ飼われているものとして描いた（推定）。', S5.jea, '3世紀');
        pLore('julian', spot(77, 44), '長い捜索のすえに（後の時代）', 'アンミアヌス・マルケリヌス（22.14.6–7）によれば、ユリアヌス帝の時代（362年）、エジプトの長官から、長く捜したすえに新しいアピスが見つかったという知らせが届いた。この牡牛は生まれつき29の印をもち、とくに右の脇腹に三日月の形がある。定められた年数を生きると聖なる泉に沈められ、印をすべてそろえた後継ぎがメンフィスへ連れて来られる。', S5.amm, '後の時代（362年）');
        pLore('where', spot(59, 60), 'この地図について', pScope, S5.hdt, '推定');
        talker(PZD, 'keeper', '牡牛の世話をする神官 パシス（創作）', 'egyptian_priest', spot(79, 35),
          'ちょうど中庭に出してやったところだ。昔は国じゅうから人が来たと聞くが、近ごろはずいぶん静かになった。',
          [['どうやって選ぶの？', '黒い体に白い額、ほかにも決まった印がいくつもある。印のそろった子牛が見つかるまで、何年も捜すこともあるそうだ。'],
           ['あの窓は？', '聖所の窓だ。牡牛が中にいるときは、あそこからお姿を拝む。']],
          {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#c8b890', mantle: null, head: 'none', props: []});
        talker(PZD, 'visitor', '牡牛を見に来た旅人 ゼノン（創作）', 'pattig', spot(68, 32),
          'アレクサンドリアから来たんだ。祖父は、ここでアピスが中庭を跳ね回るのを見たと言っていた。',
          [['見られた？', 'いま中庭にいるよ。思っていたより小さかったけれどね。'],
           ['参道では何をしていたの？', '昔は牛どうしを闘わせたそうだ。いまはご覧のとおり、荷車が通るだけさ。']],
          {sex: 'm', skin: '#b08a68', hair: '#3a2a1c', hairStyle: 'curly', beard: 'short', tunic: '#e0d6c0', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#5a6a8a'}, head: 'none', props: []});
        talker(PZD, 'climber', '巨像に登る少年 メリ（創作）', 'pattig', spot(50, 24),
          'この大きな王さま、ずっと寝てるの。顔の上まで登れるよ！',
          [['誰の像？', 'わかんない。おばあちゃんは、うんと昔の王さまだって。'],
           ['危なくない？', '平気。鼻の上がいちばん眺めがいいんだ。']],
          {sex: 'm', skin: '#8a5e40', hair: '#1a120c', hairStyle: 'short', beard: 'none', tunic: '#d8cbb0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        challenger({
          id: 'mem_south_gate', name: '南の門の門衛 ホルウジャ（創作）', role: 'プタハ神殿の南の門を守る門衛（創作の人物）', city: 'memphis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 20,
          label: 'プタハの南の門の試問', accolade: 'プタハの南の門', type: '神殿の記録', playerType: '伝承', theme: '南の門・アピスの中庭・参道の牛',
          look: {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: '門をくぐる前に、この門の言い伝えを尋ねよう。',
          stance: '南の門を建てた王、アピスの中庭の屋根を支えるもの、参道で行われた催しを、ギリシア人の記述から確かめる。',
          evidence: 'ヘロドトス（2.153）は南の門とアピスの中庭を、ストラボン（17.1.31）は参道の牛の闘いを伝える。',
          sources: [S5.hdt, S5.strabo],
          questions: [
            {src: 0, q: 'ヘロドトスによれば、プタハ（ヘパイストス）の神殿に南風の方へ向いた門を造り、その向かいにアピスの中庭を築いた王は？', choices: ['プサメティコス（プサムテク1世）', 'ラメセス2世', 'ネクタネボ2世'], answer: 0, hint: 'イオニア人とカリア人の傭兵の助けで全エジプトを手にした王です。',
             explanation: 'ヘロドトス（2.153）によれば、全エジプトを手にしたプサメティコスは、メンフィスのヘパイストスの神殿に南風の方へ向いた門を造り、その向かいに、アピスが現れるとそこで飼われる中庭を築いた。', label: 'Herodotus 2.153', speech: 'この門を建てたのは、海の向こうの兵を味方にした王だ。'},
            {src: 0, q: 'ヘロドトスによれば、アピスの中庭の屋根を、柱の代わりに支えていたものは？', choices: ['高さ12ペキュスの巨像', '椰子の幹', '獅子の像'], answer: 0, hint: '人の形をしています。高さはおよそ6 mです。',
             explanation: 'ヘロドトス（2.153）によれば、中庭はぐるりと柱に囲まれ、一面に像が刻まれていた。屋根を支えるのは柱ではなく、高さ12ペキュスの巨像だった。', label: 'Herodotus 2.153', speech: '向かいの中庭を見たか。あの屋根を支えているものだ。'},
            {src: 1, q: 'ストラボンによれば、ヘパイステイオンの参道で行われる習わしだったものは？', choices: ['牛どうしの闘い', '戦車の競走', '剣闘士の試合'], answer: 0, hint: 'そのために、馬のように育てられた動物がいました。',
             explanation: 'ストラボン（17.1.31）によれば、参道の前には一つの石でできた巨像が立ち、この参道では牛どうしを闘わせる習わしがあった。牛はそのために馬のように育てられ、勝った方に賞が与えられた。', label: 'Strabo 17.1.31', speech: 'この参道は、昔はたいそうにぎやかだったそうだ。'}],
          scene: {opening: '門の塔の陰で、白い亜麻をまとい、頭を剃った男が杖を立てた。\n\n「南の門の門衛、ホルウジャだ。門をくぐる前に、この門の言い伝えを尋ねよう。」',
            choices: [{id: 'gate', label: 'この門はいつからあるの？', reply: 'ずっと昔の王が建てたと伝わる。塔の浮き彫りは、何度も塗り直されてきた。', trust: 2},
              {id: 'apis', label: 'アピスはまだいるの？', reply: '向かいの中庭にいる。もっとも、昔のようには人が来なくなった。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。門を建てた王、中庭の屋根、そして参道の昔の催しだ。', trust: 1}],
            closing: '答えられたら、通るがいい。'}
        }, PZD, spot(57, 10));
        // the hook: the silt of the valley, the enclosure wall with the gate and its towers, the paved dromos, the colossi, the court
        // of Apis with its statues, stall, shrine of the dam and the bull, the house of embalming with its tables, the houses of the
        // town, and beyond the map the temple buildings inside the enclosure, the fields and palms (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const silt = St('#a99472'), silt2 = St('#9d8866'), dust = St('#bba584'), lime = St('#e2d6bc'), lime2 = St('#d3c4a4'), lime3 = St('#c7b693'),
            mud = St('#a38a66'), mud2 = St('#96805e'), mud3 = St('#b09874'), white = St('#e8e2d2'), granite = St('#9a5a4c'), granite2 = St('#874c40'),
            calc = St('#ece4d0'), calc2 = St('#dcd0b6'), dark = St('#2e2620'), black = St('#1c1814'), paint = St('#7a4a34'), blue = St('#4a6a8a'),
            palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30'), straw = St('#c9b06a'), linen = St('#efe9da');
          // the ground: silt of the valley beyond the map, beaten earth inside it
          e.quad([-200, -.02, -200], [300, -.02, -200], [300, -.02, 260], [-200, -.02, 260], silt, EA, [50, -5, 30]);
          e.quad([-.5, .02, -.5], [PW - .5, .02, -.5], [PW - .5, .02, PH - .5], [-.5, .02, PH - .5], dust, EA, [50, -5, 30]);
          e.quad([WW1 + .5, .025, .5], [PW - .5, .025, .5], [PW - .5, .025, WS0 - .5], [WW1 + .5, .025, WS0 - .5], silt2, EA, [50, -5, 7]);
          // the paved way: through the gate and south along the dromos, on beyond the map (estimates)
          e.quad([GX0 - .5, .03, 9.5], [GX1 + .5, .03, 9.5], [GX1 + .5, .03, 140], [GX0 - .5, .03, 140], lime2, PL, [63, -5, 60]);
          for (let z = 10; z < 140; z += 2) e.quad([GX0 - .5, .034, z - .5], [GX1 + .5, .034, z - .5], [GX1 + .5, .034, z + .5], [GX0 - .5, .034, z + .5], lime3, PL, [63, -5, z]);
          for (const x of [GX0 - .55, GX1 + .55]) e.quad([x - .08, .036, 17], [x + .08, .036, 17], [x + .08, .036, 140], [x - .08, .036, 140], lime, PL, [x, -5, 60]);   // kerbs
          // the enclosure wall of mud brick, battered, with a narrower top course; it runs on beyond the map (estimates)
          const wallSeg = (x0, x1, z0, z1, alongX) => {
            span(x0, x1, z0, z1, 0, 3.4, mud, MB);
            if (alongX) span(x0, x1, z0 + .3, z1 - .3, 3.4, 1.6, mud2, MB); else span(x0 + .3, x1 - .3, z0, z1, 3.4, 1.6, mud2, MB);
          };
          wallSeg(WW1 - 2.5, GX0 - .5, WS0 - .5, WS1 + .5, true); wallSeg(GX1 + .5, 260, WS0 - .5, WS1 + .5, true);
          wallSeg(WW1 - 2.5, WW1 + .5, -160, WS0 - .5, false);
          for (let x = 14; x < 260; x += 6) if (x < TWR[0][0] - 1 || x > TWR[1][1] + 1) box(x, 0, WS1 + .55, .6, 3.0, .12, mud3, MB);   // buttress lines (estimate)
          // the gate: two battered towers with a cornice and painted reliefs on their south faces, the lintel, the open leaves
          for (const [a, b] of TWR) {
            const cx = (a + b) / 2, cz = (TY0 + TY1) / 2, w = b - a + 1, d = TY1 - TY0 + 1;
            box(cx, 0, cz, w, 3, d, lime2); box(cx, 3, cz, w - .5, 3, d - .4, lime2); box(cx, 6, cz, w - 1, 3, d - .8, lime3);
            box(cx, 9, cz, w - .6, .25, d - .5, lime); box(cx, 9.25, cz, w - .9, .35, d - .8, lime2);     // the cornice
            for (let k = 0; k < 3; k++) e.quad([a + .6 + k * 2.4, 1.2, TY1 + .52], [a + 2.4 + k * 2.4, 1.2, TY1 + .52], [a + 2.4 + k * 2.4, 5.2, TY1 + .3], [a + .6 + k * 2.4, 5.2, TY1 + .3], k === 1 ? blue : paint, PL, [cx, 3, TY1 + 3]);   // faded painted reliefs
          }
          box((GX0 + GX1) / 2, 7, (TY0 + TY1) / 2, GX1 - GX0 + 1.2, 1.5, 4, lime2); box((GX0 + GX1) / 2, 8.5, (TY0 + TY1) / 2, GX1 - GX0 + 1.6, .3, 4.4, lime);
          e.quad([GX0 - .2, 7.3, TY1 - 1.5], [GX1 + .2, 7.3, TY1 - 1.5], [GX1 + .2, 8.3, TY1 - 1.5], [GX0 - .2, 8.3, TY1 - 1.5], St('#c9a64a'), PL, [63, 8, TY1]);   // the winged disc (estimate)
          for (const [x, s] of [[GX0 - .4, 1], [GX1 + .4, -1]]) box(x + s * .05, 0, TY0 + .7, .12, 5.6, 2.2, St('#6a4c30'), WD);    // the leaves, folded back
          // the standing colossi of Ramesses II before the gate, facing south (heights and forms: estimates)
          const standing = (x, z, kind) => {
            const c = kind === 'granite' ? granite : lime, c2 = kind === 'granite' ? granite2 : lime2;
            box(x, 0, z, 2, .9, 2, lime3);
            box(x, .9, z - .55, .55, 4.4, .25, c2);                             // back pillar
            box(x - .22, .9, z + .12, .3, 1.7, .32, c); box(x + .22, .9, z - .05, .3, 1.7, .32, c);   // the legs, the left one forward
            box(x, 2.6, z, .95, .7, .6, c2);                                     // the kilt
            box(x, 3.3, z, .95, 1.5, .55, c);                                    // the torso
            for (const s of [-1, 1]) box(x + s * .58, 3.3, z, .22, 1.45, .36, c);
            box(x, 4.8, z, .55, .62, .5, c);                                     // the head
            if (kind === 'granite') { box(x, 4.75, z - .03, .78, .75, .55, c2); e.prism(xi(x, z, .22, 10), 5.4, 6.2, c2, ASH); }  // nemes and crown
            else { e.prism(xi(x, z, .3, 10), 5.4, 5.9, c2, ASH); e.prism(xi(x, z, .18, 10), 5.9, 6.5, c, ASH); }          // the double crown
            box(x, 4.55, z + .27, .12, .3, .06, c2);                            // the beard
          };
          for (const [x, y, kind] of COL) standing(x + .5, y + .5, kind);
          // the colossus lying on its back, its head to the east, sunk a little in the earth (estimates)
          {
            const zc = (FAL.y0 + FAL.y1) / 2, x0 = FAL.x0 - .3;
            box(x0 + 1.6, 0, zc, 3.2, .7, 1.1, lime2); box(x0 + 1.5, .7, zc - .28, 3, .3, .4, lime); box(x0 + 1.5, .7, zc + .28, 3, .3, .4, lime);   // feet and legs
            box(x0 + 4.6, 0, zc, 3, 1.0, 1.7, lime2);                                                        // the kilt
            box(x0 + 7.6, 0, zc, 3.2, 1.05, 2.0, lime);                                                      // the chest
            for (const s of [-1, 1]) box(x0 + 7.2, .3, zc + s * 1.15, 3.6, .55, .42, lime2);                // the arms
            box(x0 + 10.1, 0, zc, 1.6, .95, 1.5, lime2); box(x0 + 10.0, .95, zc, 1.0, .25, .7, lime);       // nemes and face
            box(x0 + 11.6, 0, zc, 1.5, .7, .9, lime3);                                                       // the crown, broken
            for (let i = 0; i < 7; i++) e.prism(xi(x0 + 1 + i * 1.7, zc + (i % 2 ? 1.25 : -1.25), .55, 14), 0, .16, dust, EA);   // earth against it
          }
          // The court of Apis. Herodotus 2.153 supplies the figured court and the twelve-cubit load-bearing statues; Strabo
          // 17.1.31 supplies the stall, viewing door, dam's shrine and the bull's black coat with small white areas. Neither source
          // describes the court in AD 240–270. Markovic (2016, 2018) stresses that its plan is unknown and that the coherent history
          // of the cult is hard to trace after the first decades of the 3rd century. The uneven masonry, lost architraves, abraded
          // reliefs, silt and two fallen statues below are therefore a deliberately legible, conservative reconstruction, not finds.
          e.quad([AC.x0 - .5, .03, AC.y0 - .5], [AC.x1 + .5, .03, AC.y0 - .5], [AC.x1 + .5, .03, AC.y1 + .5], [AC.x0 - .5, .03, AC.y1 + .5], lime2, PL, [83, -5, 35]);
          const CWH = 3.9;
          span(AC.x0 - .5, AC.x1 + .5, AC.y0 - .5, AC.y0 + .5, 0, CWH, lime2); span(AC.x0 - .5, AC.x1 + .5, AC.y1 - .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x1 - .5, AC.x1 + .5, AC.y0 - .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x0 - .5, AC.x0 + .5, AC.y0 - .5, AC.door[0] - .5, 0, CWH, lime2); span(AC.x0 - .5, AC.x0 + .5, AC.door[1] + .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x0 - .9, AC.x0 + .9, AC.door[0] - 1.2, AC.door[0] - .5, 0, 4.8, lime); span(AC.x0 - .9, AC.x0 + .9, AC.door[1] + .5, AC.door[1] + 1.2, 0, 4.8, lime);   // the gateway
          span(AC.x0 - .9, AC.x0 + .9, AC.door[0] - 1.2, AC.door[1] + 1.2, 3.9, .9, lime); span(AC.x0 - 1.0, AC.x0 + 1.0, AC.door[0] - 1.3, AC.door[1] + 1.3, 4.8, .25, lime2);
          for (const [x0, z0, x1, z1, worn] of [[AC.x0 + .52, 26, AC.x0 + .52, 32, 1], [AC.x0 + .52, 38, AC.x0 + .52, 44, 2], [74, AC.y0 + .52, 90, AC.y0 + .52, 0], [74, AC.y1 - .52, 90, AC.y1 - .52, 3]])
            for (let k = 0; k < 6; k++) {                                      // surviving islands of painted figures, not restored scenes
              if ((k + worn) % 5 === 0) continue;
              const t0 = k / 6, t1 = (k + .66 + hash(k, worn) * .16) / 6, y0 = .55 + hash(k, worn + 7) * .18, y1 = 2.25 + hash(k, worn + 9) * .35;
              e.quad([x0 + (x1 - x0) * t0, y0, z0 + (z1 - z0) * t0], [x0 + (x1 - x0) * t1, y0, z0 + (z1 - z0) * t1], [x0 + (x1 - x0) * t1, y1, z0 + (z1 - z0) * t1], [x0 + (x1 - x0) * t0, y1, z0 + (z1 - z0) * t0], (k + worn) % 3 ? lime3 : paint, PL, [83, 2, 35]);
            }
          const fallen = new Set([2, 13]);
          const statue = (x, z, i) => {                                        // anthropomorphic support, c. 12 cubits / 6 m including abacus
            const chip = i % 4 === 1 ? lime3 : lime, back = i % 3 === 0 ? lime2 : lime3;
            box(x, 0, z, .92, .22, .88, lime3);
            if (fallen.has(i)) {                                                // a visible hypothesis for later-3rd-century damage
              box(x, .22, z - .12, .52, .72, .42, back); box(x + .28, .05, z + .35, .74, .30, .38, chip);
              box(x - .34, .03, z - .32, .40, .24, .34, lime2); e.prism(xi(x + .38, z - .28, .20, 8), .04, .27, chip, ASH);
              return;
            }
            box(x, .22, z - .17, .48, 2.66, .30, back);                         // the back pillar carrying the abacus
            box(x - .15, .22, z + .10, .22, .86, .25, chip); box(x + .15, .22, z + .10, .22, .86, .25, chip); // legs
            box(x, 1.08, z + .08, .60, .48, .40, lime2);                        // short kilt
            box(x, 1.56, z + .05, .58, .74, .38, chip);                         // torso
            box(x, 2.24, z + .03, .72, .17, .38, chip);                         // shoulders
            box(x - .36, 1.54, z + .05, .15, .72, .22, chip);
            if (i % 6 !== 4) box(x + .36, 1.54, z + .05, .15, .72, .22, chip);  // one weathered-away arm
            box(x, 2.41, z + .04, .34, .36, .31, chip);                         // head
            box(x, 2.38, z - .02, .50, .42, .28, back);                         // wig against the back pillar
            box(x, 2.77, z - .10, .50, .16, .34, back);                         // load pad
            box(x, 2.93, z, .78, .27, .76, lime2);                              // abacus, total c. 3.2 scene units
            box(x, 1.42, z + .27, .12, .30, .07, lime3);                        // worn apron fold
          };
          RING.forEach(([x, y], i) => statue(x, y, i));
          const RB = 3.20;                                                       // broken architraves; roof slabs omitted so the court stays readable
          for (const [a, b, z] of [[74.6, 80.4, 27], [81.0, 86.5, 27], [74.6, 77.4, 43], [78.1, 86.5, 43]]) span(a, b, z - .4, z + .4, RB, .34, lime2);
          for (const [a, b, x] of [[27.4, 33.0, 75], [33.6, 39.8, 75], [40.4, 42.6, 75], [27.4, 36.5, 87], [37.2, 42.6, 87]]) span(x - .4, x + .4, a, b, RB, .34, lime2);
          for (const [x, z, rot] of [[81.0, 27.7, 0], [77.3, 42.2, 1], [75.8, 33.2, 2], [86.2, 37.0, 3]]) {
            box(x, .02, z, 1.25, .22, .42, rot % 2 ? lime3 : lime2);             // fallen architrave pieces
            e.prism(xi(x + .55, z + .28, .16, 6), .02, .20, lime3, ASH);
          }
          for (let i = 0; i < 18; i++) {                                        // sand, lime chips and traffic wear along the ambulatory
            const a = i / 18 * Math.PI * 2, x = 81 + Math.cos(a) * (5.6 + hash(i, 2) * 1.2), z = 35 + Math.sin(a) * (6.7 + hash(i, 3));
            e.prism(xi(x, z, .08 + hash(i, 4) * .15, 5 + i % 3), .01, .05 + hash(i, 5) * .07, i % 4 ? dust : lime3, EA);
          }
          // The stall of the living Apis. Strabo 17.1.31 records a sanctuary, a viewing opening and the return to a familiar
          // stall; Markovic (2016), pp. 64-68, reconstructs the stall between an eastern open-air Pavilion of Appearances and the
          // western Place of Embalmment, with an east and west doorway. No excavated plan of the stall is known. The hollow room,
          // deep west-facing opening, second closed doorway, roof survival, drainage groove and manger below are legibility and
          // husbandry conjectures. They replace the former solid block without changing the collision grid or the court route.
          e.quad([STALL.x0 - .5, .025, STALL.y0 - .5], [STALL.x1 + .5, .025, STALL.y0 - .5], [STALL.x1 + .5, .025, STALL.y1 + .5], [STALL.x0 - .5, .025, STALL.y1 + .5], lime3, PL, [90, -5, 35]);
          const SW = .46, SH = 3.35, SXW = STALL.x0 - .5, SXE = STALL.x1 + .5, SZN = STALL.y0 - .5, SZS = STALL.y1 + .5;
          span(STALL.x0 - .5, STALL.x1 + .5, SZN, SZN + SW, 0, SH, lime);
          span(STALL.x0 - .5, STALL.x1 + .5, SZS - SW, SZS, 0, SH, lime2);
          span(SXE - SW, SXE, SZN, 32.0, 0, SH, lime);
          span(SXE - SW, SXE, 33.8, SZS, 0, SH, lime);
          span(SXE - SW, SXE, 32.0, 33.8, 2.32, SH - 2.32, lime2);
          e.quad([SXE - .47, .08, 32.05], [SXE - .47, .08, 33.75], [SXE - .47, 2.26, 33.75], [SXE - .47, 2.26, 32.05], St('#5a4028'), WD, [91, 1, 33]);
          for (const z of [32.13, 32.92, 33.67]) box(SXE - .49, .08, z, .035, 2.18, .055, St('#6b4d31'), WD);
          for (const [a, b] of [[SZN, 34.25], [35.75, 38.05], [39.75, SZS]]) span(SXW, SXW + SW, a, b, 0, SH, a < 35 ? lime : lime2);
          span(SXW, SXW + SW, 34.25, 35.75, 0, 1.16, lime3);
          span(SXW, SXW + SW, 34.25, 35.75, 2.34, SH - 2.34, lime2);
          box(SXW - .05, 1.10, 35, .62, .16, 1.72, lime3);
          box(SXW - .05, 2.32, 35, .62, .20, 1.72, lime2);
          span(SXW, SXW + SW, 38.05, 39.75, 2.44, SH - 2.44, lime);
          box(SXW - .22, 0, 38.9, .82, .15, 2.15, lime3);
          e.quad([SXW + .48, .08, 38.12], [SXW + .48, .08, 39.68], [SXW + .48, 2.35, 39.68], [SXW + .48, 2.35, 38.12], dark, PL, [89, 1, 39]);
          // Partial roof survival is a 3rd-century inference, not an excavated stall plan.
          for (const [x0, x1, z0, z1] of [[88.1, 90.0, 30.0, 35.1], [90.45, 92.0, 30.0, 35.1], [88.1, 90.7, 36.0, 40.0]])
            span(x0, x1, z0, z1, SH, .24, (x0 < 89 ? lime3 : lime2));
          box(91.35, .02, 35.15, .72, .52, 2.35, lime3);
          box(90.98, .36, 35.15, .10, .16, 1.88, dark);
          e.quad([88.0, .04, 38.9], [92.0, .04, 38.9], [92.0, .04, 39.08], [88.0, .04, 39.08], dark, PL, [90, -5, 39]);
          for (let i = 0; i < 8; i++) e.prism(xi(89 + hash(i, 31) * 2.5, 34 + hash(i, 32) * 5.2, .10, 5 + i % 3), .035, .035, straw, EA);
          // The separate sanctuary of the dam inside the court is recorded by Strabo, but its plan and 3rd-century condition are
          // unknown. It is therefore an empty, roof-damaged cell with a court-facing doorway; no living cow or invented cult image.
          const DX0 = DAM.x0 - .5, DX1 = DAM.x1 + .5, DZN = DAM.y0 - .5, DZS = DAM.y1 + .5, DH = 2.65;
          e.quad([DX0, .03, DZN], [DX1, .03, DZN], [DX1, .03, DZS], [DX0, .03, DZS], lime3, PL, [78, -5, 30]);
          span(DX0, DX1, DZN, DZN + .38, 0, DH, lime); span(DX0, DX0 + .38, DZN, DZS, 0, DH, lime2); span(DX1 - .38, DX1, DZN, DZS, 0, DH, lime);
          span(DX0, 77.45, DZS - .38, DZS, 0, DH, lime2); span(78.55, DX1, DZS - .38, DZS, 0, DH, lime2);
          span(77.45, 78.55, DZS - .38, DZS, 1.78, DH - 1.78, lime3);
          box(78, 0, DZS + .18, 1.45, .13, .80, lime3);
          span(DX0 + .18, 78.0, DZN + .18, DZS - .30, DH, .20, lime2);
          e.prism(xi(78.75, DZS + .48, .34, 7), .01, .16, lime3, ASH);
          // the bull: black, with a white forehead and a small white mark on the flank, facing west towards the visitors
          if (!h.liveApis) {
            const [bx, bz] = [BULL[0] + .5, BULL[1]], hide = St('#2a221c'), hide2 = St('#3a3028');
            box(bx + .02, .50, bz, .82, .38, .48, hide); box(bx + .06, .78, bz, .68, .24, .43, hide2); // deep barrel and rounded back
            box(bx + .47, .48, bz, .32, .42, .43, hide); box(bx + .64, .55, bz, .16, .32, .34, hide2); // pelvis narrowing to the rump
            box(bx - .40, .48, bz, .27, .50, .44, hide); box(bx - .37, .94, bz, .30, .13, .34, hide2); // shoulder and withers
            box(bx - .52, .36, bz, .18, .33, .18, hide); box(bx - .58, .25, bz, .12, .25, .12, hide2); // dewlap, free of the forelegs
            box(bx - .62, .61, bz, .30, .30, .31, hide); box(bx - .79, .53, bz, .22, .27, .24, hide);  // sloping neck and poll
            box(bx - .93, .46, bz, .26, .24, .22, hide); box(bx - 1.08, .43, bz, .13, .14, .18, hide2); // lowered head and broad muzzle
            box(bx - .99, .59, bz, .08, .13, .13, white);                                               // Strabo's white forehead
            for (const s of [-1, 1]) {
              box(bx - .89, .55, bz + s * .14, .12, .07, .12, hide2);                                  // ears
              e.tri([bx - .83, .72, bz + s * .10], [bx - .78, .84, bz + s * .18], [bx - .86, .76, bz + s * .28], St('#d8ccb0'), [bx - 1, .7, bz], ASH); // short curved horn silhouette
              box(bx - 1.13, .46, bz + s * .07, .018, .018, .018, St('#14100d'));                       // nostrils
            }
            box(bx + .04, .65, bz - .245, .24, .11, .025, white);                                       // a small flank patch; no 362 crescent
            for (const [dx, dz, bend] of [[-.37, -.16, -.03], [-.37, .16, .03], [.48, -.16, .04], [.48, .16, -.04]]) {
              box(bx + dx, .20, bz + dz, .105, .36, .11, hide); box(bx + dx + bend, .06, bz + dz, .09, .18, .09, hide2);
              box(bx + dx + bend - .025, 0, bz + dz, .14, .075, .16, St('#17120f'));                      // cloven hoof mass and ground contact
            }
            box(bx + .73, .43, bz, .045, .44, .045, hide); box(bx + .75, .20, bz, .09, .10, .09, hide2); // tail and tuft
          }
          for (let i = 0; i < 9; i++) e.quad([79 + hash(i, 5) * 6, .035, 36 + hash(i, 6) * 4], [79.6 + hash(i, 5) * 6, .035, 36 + hash(i, 6) * 4], [79.6 + hash(i, 5) * 6, .035, 36.3 + hash(i, 6) * 4], [79 + hash(i, 5) * 6, .035, 36.3 + hash(i, 6) * 4], straw, EA, [82, -5, 38]);
          // The Apis building in the later 3rd century: a roofless, partially robbed stone ruin. Excavation found four long parallel
          // rooms and five lion beds; two calcite beds are in situ in the final phase. The latest levels indicate dismantling for stone
          // in the 1st–2nd centuries AD, so no jars, linen stores or working embalmer are reconstructed here (Jones 1990; Chapman 2017).
          e.quad([EH.x0 + .5, .035, EH.y0 + .5], [EH.x1 - .5, .035, EH.y0 + .5], [EH.x1 - .5, .035, EH.y1 - .5], [EH.x0 + .5, .035, EH.y1 - .5], lime2, PL, [25, -5, 7]);
          span(EH.x0 - .5, EH.x1 + .5, EH.y0 - .5, EH.y0 + .5, 0, .75, lime3, MB);
          span(EH.x0 - .5, EH.x1 + .5, EH.y1 - .5, EH.y1 + .5, 0, 1.05, lime2, MB);
          span(EH.x0 - .5, EH.x0 + .5, EH.y0 - .5, EH.y1 + .5, 0, 1.35, lime, MB);
          for (const [z0, z1] of [[2, 2.55], [3.45, 5.55], [6.45, 8.55], [9.45, 10.55], [11.45, 12]])
            span(EH.x1 - .5, EH.x1 + .5, z0, z1, 0, .85 + hash(z0, z1) * .35, lime2, MB);
          for (const [i, zw] of [4, 7, 10].entries()) {
            span(EH.x0 - .5, 20 + i * 1.3, zw - .5, zw + .5, 0, .55 + i * .12, lime3, MB);
            span(21.1 + i * 1.3, EH.x1 + .5, zw - .5, zw + .5, 0, .78 - i * .08, lime2, MB);
          }
          for (const z of [3, 6, 9, 11]) box(EH.x1 - .3, 0, z, 1.6, .12, 1.15, lime);   // surviving thresholds at the east entrances
          const table = (tx, ty, state) => {
            const cx = tx + 1, cz = ty + .5;
            // Table 4 is 5.40 × 3.07 × 1.20 m: at 2 m per tile this is 2.70 × 1.535 × .60 scene units.
            if (state === 'broken') {
              box(cx - .45, 0, cz, 1.72, .18, 1.54, calc2); box(cx - .45, .18, cz, 1.62, .42, 1.42, calc);
              box(cx + .83, .03, cz + .06, .62, .16, 1.38, calc2); box(cx + .83, .19, cz + .06, .55, .28, 1.28, calc);
            } else { box(cx, 0, cz, 2.70, .18, 1.535, calc2); box(cx, .18, cz, 2.56, .42, 1.42, calc); }
            for (const s of [-1, 1]) {
              box(cx - .05, .27, cz + s * .69, 2.18, .22, .055, calc2);                                  // lion-bed side reliefs
              box(cx + 1.24, .2, cz + s * .49, .34, .38, .34, calc2); box(cx + 1.41, .28, cz + s * .49, .16, .16, .22, calc);  // heads and muzzles
              box(cx - 1.06, .08, cz + s * .55, .25, .32, .18, calc2); box(cx + .92, .08, cz + s * .55, .25, .32, .18, calc2); // paws
            }
            box(cx - 1.25, .24, cz, .10, .34, .34, calc2);                                                // tail end
            e.quad([cx - 1.10, .607, cz - .055], [cx + 1.12, .607, cz - .055], [cx + 1.12, .607, cz + .055], [cx - 1.10, .607, cz + .055], dark, PL, [cx, .7, cz]);
            box(cx + 1.42, .44, cz, .34, .08, .12, calc2);                                                // outlet from the top channel
            e.prism(xi(cx + 1.70, cz, .28, 10), 0, .26, lime3, ASH); e.prism(xi(cx + 1.70, cz, .17, 10), .26, .275, dark, ASH); // catch vessel
          };
          for (const [x, y, state] of TAB) table(x, y, state);
          for (let i = 0; i < 34; i++) {                                                                 // chips and robbed pits of the Roman dismantling phase
            const x = 13 + hash(i, 31) * 24, z = 2.6 + hash(i, 32) * 8.8;
            if (Math.abs(z - 4) < .55 || Math.abs(z - 7) < .55 || Math.abs(z - 10) < .55) continue;
            e.prism(xi(x, z, .10 + hash(i, 33) * .18, 5 + (i % 3)), 0, .05 + hash(i, 34) * .13, i % 4 ? lime3 : calc2, EA);
          }
          // the houses of the town: blocks of two and three storeys, whitewash on some, windows, parapets, a dovecote or two
          HOUSES.forEach(([x0, x1, y0, y1], i) => {
            const w = x1 - x0 + 1, d = y1 - y0 + 1, n = w > 9 ? 2 : 1;
            for (let k = 0; k < n; k++) {
              const a = x0 - .4 + k * w / n, b = x0 - .6 + (k + 1) * w / n, ht = 2 + hash(i, k) * 2.2, c = [mud, mud2, mud3, white][Math.floor(hash(k, i) * 4)];
              span(a, b, y0 - .4, y1 + .4, 0, ht, c, MB); span(a, b, y0 - .4, y1 + .4, ht, .25, c === white ? lime : mud2, MB);
              span(a + .4, b - .4, y0, y1, ht, .05, mud3, MB);
              for (let j = 0; j < Math.floor((b - a) / 1.6); j++) { const wx = a + .6 + j * 1.6; e.quad([wx, ht - .9, y1 + .42], [wx + .4, ht - .9, y1 + .42], [wx + .4, ht - .4, y1 + .42], [wx, ht - .4, y1 + .42], dark, PL, [wx, 1, y1 + 2]); }
              if (hash(i, k + 7) > .7) { e.prism(xi((a + b) / 2, (y0 + y1) / 2, .9, 10), ht, ht + 1.6, white, MB); e.prism(xi((a + b) / 2, (y0 + y1) / 2, .5, 10), ht + 1.6, ht + 2.2, white, MB); }   // a dovecote
            }
            e.quad([x0 + .5, .02, y1 + .44], [x0 + 1.4, .02, y1 + .44], [x0 + 1.4, 1.6, y1 + .44], [x0 + .5, 1.6, y1 + .44], St('#5a4028'), WD, [x0, 1, y1 + 2]);   // a door
          });
          // palms: at the edges of the town and beyond the map (estimates)
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          for (let i = 0; i < 40; i++) palm(-6 - hash(i, 1) * 60, -20 + hash(i, 2) * 140, 4 + hash(i, 3) * 3);
          for (let i = 0; i < 24; i++) palm(10 + hash(i, 4) * 160, PH + 4 + hash(i, 5) * 60, 4 + hash(i, 6) * 3);
          for (const [x, z] of [[26, 28.5], [40, 28.5], [58, 41.5], [68.5, 47.5], [82, 48.5], [44, 42], [26, 41.5]]) palm(x, z, 4.5 + hash(x, z) * 2);
          // beyond the map to the south: more houses along the dromos (estimates)
          for (let i = 0; i < 30; i++) { const side = i % 2 ? 1 : -1, x = 63 + side * (6 + hash(i, 8) * 40), z = PH + 2 + hash(i, 9) * 50, w = 4 + hash(i, 10) * 6, d = 4 + hash(i, 11) * 5;
            if (Math.abs(x - 63) - w / 2 < 4) continue; box(x, 0, z, w, 2 + hash(i, 12) * 2, d, [mud, mud2, mud3][i % 3], MB); }
          // beyond the map to the north, inside the enclosure: the stone wall of the inner precinct, a gate in it, and the towers of a
          // temple rising behind it (places and sizes: estimates)
          span(WW1 + .5, 200, -1.6, -.6, 0, 4.2, lime2); span(WW1 + .5, 200, -1.7, -.5, 4.2, .3, lime);
          span(60, 66, -2.0, -.2, 0, 5.4, lime); e.quad([61.5, .02, -.18], [64.5, .02, -.18], [64.5, 3.8, -.18], [61.5, 3.8, -.18], St('#6a4c30'), WD, [63, 2, 1]);
          for (const cx of [52, 74]) { box(cx, 0, -16, 16, 7, 8, lime2); box(cx, 7, -16, 15, 5, 7, lime3); box(cx, 12, -16, 15.6, .5, 7.6, lime); }
          span(60, 66, -18, -14, 0, 9.5, lime2);
          span(44, 82, -50, -20, 0, 8, lime3);                                                            // the halls behind (estimate)
          // beyond the map to the east: the court and the town go on (estimates)
          for (let i = 0; i < 12; i++) box(100 + hash(i, 13) * 60, 0, 20 + hash(i, 14) * 40, 5 + hash(i, 15) * 5, 2 + hash(i, 16) * 2, 5 + hash(i, 17) * 4, [mud, mud2, mud3][i % 3], MB);
        };
        window.MH_TRUE_SCALE[PZ].apis = {x: BULL[0] + .5, y: .03, z: BULL[1]};
        // the crowd: people on the dromos, in the gate, at the court of Apis and in the lanes (estimates)
        {
          let seed = 607; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .35 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[62, 61, 62, 20], [64, 58, 64, 18], [63, 50, 63, 8], [66, 9, 42, 9], [60, 4, 90, 4], [70, 21, 70, 47], [12, 29, 40, 29], [26, 42, 56, 42], [44, 61, 44, 41], [82, 48, 94, 48]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          // Strabo 17.1.31 describes a display for visitors. Positions and gestures are conjectural.
          for (const [x, y, watchApis] of [[76, 35, 'watch'], [77, 37, 'show'], [76, 38, 'watch']]) {
            if (free(x, y)) add({...town([]), watchApis}, x, y, x, y, Math.atan2(BULL[0] + .5 - x, BULL[1] - y));
          }
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city of Memphis between the temple of Ptah and the colossus (10, 4)
        window.mhPtahSouthLate = () => {
          const MC = OVERWORLD_ZONES[MCID] || INTERIOR_ZONES[MCID]; if (!MC || PZD.__door) return; PZD.__door = true;
          const r = MC.grid[4]; if (r && r[10] !== ':') MC.grid[4] = r.slice(0, 10) + ':' + r.slice(11);
          (MC.districtDoors = MC.districtDoors || []).push({x: 10, y: 4, target: PZ, title: 'プタハ神殿の南の門', label: '北へ、プタハ神殿の南の門とアピスの中庭へ', spawn: {x: 63, y: 61}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhPtahSouth) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhPtahSouthLate(); } catch (err) { console.error(err); } return r; };
            f.__mhPtahSouth = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhPtahSouthLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-memphis-ptah-end*/
