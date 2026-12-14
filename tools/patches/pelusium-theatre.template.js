    /*mh-pelusium-theatre*/
    {
      // ===== 2026-12-14 (27): Pelusium (Tell el-Farama) — the heart of the town at the eastern gate of Egypt as a traveller of the
      // 260s–270s might have found it, walked at 2 m a tile: the Pelusiac branch of the Nile behind the town, the harbour to the
      // north, the marshes, the Great Theatre, a small bath, the round water sanctuary of the god Pelusius with its channel to the
      // river, a temple of Zeus Kasios, the houses, the main street and the east gate where the road leaves for Sinai and Syria.
      // From the sources (read in search results, 2026-12-14): the names (Wikipedia; Encyclopaedia Britannica 1911); the harbour and
      // the river behind the town (Poole 1882); the caravan route (Catholic Encyclopedia); the Great Theatre of the end of the 2nd or
      // beginning of the 3rd century (PCMA) built of red brick over older structures and later taken apart for the bricks of the
      // Late Roman fort (Jakubiak); the round basin about 35 m across with a square pedestal, filled from the Nile (Live Science;
      // Smithsonian; The Art Newspaper); the temple of Zeus Kasios and the baths of the 3rd century (4CARE site register); the
      // emperors' visits and the possible hippodrome (Grzymski, Archaeology 1997); Herodotus 3.12 on the skulls; the Palmyrene
      // invasion of 270 (Wikipedia); the North Sinai road (Figueras); the Pelusian drink (Wikipedia); the plague of 541 (Wikipedia).
      // The plan of the town, the place, size and orientation of every building and the people are estimated.
      const LZ = 'pelusium_theatre', CZ = 'pelusium';
      if (!INTERIOR_ZONES[LZ]) {
        const S12 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Farama', title: 'Wikipedia, “Pelusium”'},
          eb: {url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Pelusium', title: 'Encyclopaedia Britannica (1911), “Pelusium” (F. Ll. Griffith)'},
          po: {url: 'https://digi.ub.uni-heidelberg.de/diglit/poole1882/0184', title: 'R. S. Poole, Cities of Egypt (1882), p. 167'},
          ce: {url: 'https://www.newadvent.org/cathen/11610d.htm', title: 'Catholic Encyclopedia (New Advent), “Pelusium”'},
          ce2: {url: 'https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Pelusium', title: 'Catholic Encyclopedia (1913), “Pelusium” (S. Vailhé), Wikisource'},
          fc: {url: 'https://4care-skos.mf.no/4care-sites/46/', title: '4CARE / DEChriM site register, “Tall al-Faramā (Pelousion)”'},
          pc: {url: 'https://pcma.uw.edu.pl/?p=34712', title: 'PCMA, University of Warsaw, “Pelusium (Tell el-Farama)”'},
          gw: {url: 'https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2004-tom-15/polish_archaeology_in_the_mediterranean-r2004-t15-s67-72.pdf', title: 'M. Gawlikowski, “Tell Farama: preliminary report on a season of Polish-Egyptian excavations”, PAM 15 (2004)'},
          jk: {url: 'https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2004-tom-15/polish_archaeology_in_the_mediterranean-r2004-t15-s73-75.pdf', title: 'K. Jakubiak, “Tell Farama: preliminary remarks on the stratigraphy and pottery”, PAM 15 (2004)'},
          jk2: {url: 'https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2005-tom-16/polish_archaeology_in_the_mediterranean-r2005-t16-s61-68.pdf', title: 'K. Jakubiak, “Tell Farama (Pelusium): preliminary report on second season”, PAM 16 (2005)'},
          jk3: {url: 'https://digi.ub.uni-heidelberg.de/diglit/pam17/0132', title: 'K. Jakubiak, “Tell Farama (Pelusium): report on the third and fourth seasons”, PAM 17 (2006)'},
          ls: {url: 'https://livescience.com/archaeology/ancient-egyptians/archaeologists-discover-perfectly-circular-ancient-egyptian-temple-that-may-have-been-used-for-sacred-water-rituals', title: 'Live Science, “Archaeologists discover perfectly circular ancient Egyptian temple …” (2026)'},
          an: {url: 'https://www.theartnewspaper.com/2026/04/16/ruins-of-unique-circular-water-temple-discovered-in-egypt', title: 'The Art Newspaper, “Ruins of ‘unique’, circular water temple discovered in Egypt” (2026)'},
          tp: {url: 'https://the-past.com/ancient-egypt/155/news/circular-temple-at-pelusium/', title: 'The Past (Ancient Egypt 155), “Circular temple at Pelusium” (2026)'},
          aw: {url: 'https://www.archaeology.wiki/?p=126243', title: 'Archaeology Wiki, the temple of Zeus Kasios at Tell el-Farama (2022)'},
          gr: {url: 'https://archive.archaeology.org/online/features/pelusium/', title: 'K. A. Grzymski, “Pelusium: Gateway to Egypt”, Archaeology (1997)'},
          lv: {url: 'https://livius.org/sources/content/herodotus/the-skulls-at-pelusium', title: 'Herodotus 3.12 (Livius)'},
          pz: {url: 'https://en.wikipedia.org/wiki/Palmyrene_invasion_of_Egypt', title: 'Wikipedia, “Palmyrene invasion of Egypt”'},
          fg: {url: 'https://scriptaclassica.org/index.php/sci/article/download/4651/4135/8275', title: 'P. Figueras, “The North Sinai road in the Graeco-Roman period”, SCI'}
        };
        const PW = 110, PH = 80, MS = [56, 58];                                     // the main street runs east–west at y 56–58
        const THE = {cx: 70, cy: 44, R: 14, r: 5, st: 47};                         // the Great Theatre: cavea to the north, stage building at y 47–48
        const PEL = {cx: 36, cy: 30, w: 7, b: 8.5, o: 9.5};                         // the round basin of Pelusius: water, benches, wall
        const BATH = {x0: 48, x1: 60, y0: 12, y1: 22, p1: 52, p2: 56, pool: [58, 59, 14, 16]};
        const GATE = [[107, 108, 52, 55], [107, 108, 59, 62]];
        const HOUSES = [[12, 20, 14, 22], [24, 30, 14, 20], [12, 22, 24, 28], [14, 24, 34, 42], [12, 22, 46, 52], [26, 34, 46, 52], [46, 52, 36, 44], [40, 48, 46, 52],
          [12, 22, 62, 72], [26, 36, 62, 72], [40, 50, 62, 72], [54, 64, 62, 72], [68, 78, 62, 72], [84, 94, 62, 72], [98, 104, 62, 72], [86, 94, 36, 44], [98, 104, 36, 44], [86, 94, 46, 52], [98, 104, 46, 52], [64, 80, 12, 22], [88, 94, 14, 26], [98, 104, 14, 26]];
        const dP = (x, y) => Math.hypot(x - PEL.cx, y - PEL.cy), dT = (x, y) => Math.hypot(x - THE.cx, y - THE.cy);
        const isWater = (x, y) => x <= 8 || (y <= 11 && x >= 9 && x <= 40) || (y <= 3) || (y <= 5 && x >= 58)      // the river, the harbour, the marshes
          || (y === PEL.cy && x >= 9 && x <= 29) || (dP(x, y) <= PEL.w && !(x === PEL.cx && y === PEL.cy));            // the channel and the basin
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(isWater(x, y) ? '~' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined && g[y][x] !== '~') g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          for (let x = 0; x < PW; x++) set(x, PH - 1, 'L'); for (let y = 0; y < PH; y++) if (y < MS[0] || y > MS[1]) set(PW - 1, y, 'L');
          // the Great Theatre: the cavea (with the axial entrance), the stage building with its middle door
          for (let y = 0; y < THE.cy; y++) for (let x = 0; x < PW; x++) { const d = dT(x, y); if (d > THE.r && d <= THE.R && !(x >= THE.cx - 1 && x <= THE.cx + 1)) set(x, y, 'L'); }
          for (let x = THE.cx - 13; x <= THE.cx + 13; x++) for (const y of [THE.st, THE.st + 1]) if (x !== THE.cx) set(x, y, 'L');
          // the round basin: the wall with two openings, the pedestal in the middle; the benches inside stay walkable
          for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { const d = dP(x, y); if (d > PEL.b && d <= PEL.o && !(y >= PEL.cy - 1 && y <= PEL.cy + 1) && !(x >= PEL.cx - 1 && x <= PEL.cx + 1 && y > PEL.cy)) set(x, y, 'L'); }
          g[PEL.cy][PEL.cx] = 'L';
          for (let x = PEL.cx - PEL.o - 1; x < PEL.cx - PEL.w; x++) g[PEL.cy][x] = '~';                                 // the channel runs through the west opening
          // the small bath: three rooms in a row, a pool in the hot room
          rect(BATH.x0, BATH.x1, BATH.y0, BATH.y1, [[54, BATH.y1]]);
          for (let y = BATH.y0 + 1; y < BATH.y1; y++) { if (y !== 17) { set(BATH.p1, y, 'L'); set(BATH.p2, y, 'L'); } }
          fill(BATH.pool[0], BATH.pool[1], BATH.pool[2], BATH.pool[3], 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          for (const [x0, x1, y0, y1] of GATE) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ペルシウム（今のテル・エル＝ファラマ）の町の中心――町の後ろを流れるナイルのペルシウム支流、北の港と沼地、大劇場、小さな浴場、川から水を引くペルシオス神の丸い聖所、家並み、大通り、シナイとシリアへ向かう道が出ていく東の門――を、260〜270年代の旅人が見たであろう姿として、1マス2 mで描いた推定図です。町の名（ウィキペディア、ブリタニカ百科事典）、港と川（プール、4CAREの遺跡台帳）、隊商の道（カトリック百科事典）、大劇場（ワルシャワ大学地中海考古学センター、ガヴリコフスキ、ヤクビアク）、丸い水の聖所（ライブ・サイエンス、アート・ニュースペーパー、ザ・パスト誌）、ゼウス・カシオスの神殿（アーケオロジー・ウィキ）、3世紀の浴場と皇帝の訪れと競走場（グジムスキ）、ヘロドトスの頭蓋骨の話、270年のパルミラ軍の侵入（ウィキペディア）、北シナイの道（フィゲラス）、ペルシウムの飲み物（ウィキペディア）、のちの町（カトリック百科事典、ウィキペディア）は、示した出典によります。ゼウス・カシオスの神殿は、のちの砦の西にあったと伝えられるので、この地図には描いていません。町の平面、すべての建物の位置・大きさ・向き、人物は推定です。建物の屋根は中を見せるため省き、町の家は見通しのため低く描きました。';
        const PZD = {id: LZ, parentZone: CZ, parentCity: 'pelusium', cityNodeId: 'pelusium', indoor: true, isDistrictRoom: true, interiorKind: 'theatre', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ペルシウム — 劇場と水の聖所の町', shortTitle: 'ペルシウム — 劇場と水の聖所の町', sub: '3世紀後半の姿の推定図（1マス2 m）', badgeType: 'エジプトの東の門', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: 70, y: 54}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#cdb894', wall2: '#bba680', band: '#8a6e4a', floor: '#c8b48c', floor2: '#bca882'}, districtDoors: [], crowdR: 30, crowdMax: 22,
          hint: '大劇場の前の大通りに出ます。劇場の北西に小さな浴場、西にペルシオス神の丸い水の聖所があり、川から水路が引かれています。北西は港、北は沼地、町の西をナイルのペルシウム支流が流れます。大通りを東へ行くと東の門で、ここからシナイとシリアへの道が出ていきます。東の門から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[LZ] = PZD;
        for (let y = MS[0]; y <= MS[1]; y++) PZD.districtDoors.push({x: PW - 1, y, target: CZ, title: 'ペルシウムの町', label: '東へ、町へ戻る', spawn: {x: 6, y: 7}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 9; x < PW; x++) for (let y = MS[0]; y <= MS[1]; y++) used.add(x + ',' + y);                    // the main street stays open
        for (let y = 29; y <= 45; y++) for (let x = THE.cx - 1; x <= THE.cx + 1; x++) used.add(x + ',' + y);       // the axial entrance and the orchestra
        for (let x = THE.cx - 3; x <= THE.cx + 3; x++) for (let y = THE.cy - 4; y <= THE.st + 2; y++) used.add(x + ',' + y);
        for (const [x, y] of [[54, BATH.y1 + 1], [54, BATH.y1 - 1], [BATH.p1 - 1, 17], [BATH.p1 + 1, 17], [BATH.p2 - 1, 17], [BATH.p2 + 1, 17]]) used.add(x + ',' + y);
        for (let x = PEL.cx - 12; x <= PEL.cx + 12; x++) for (let y = PEL.cy - 1; y <= PEL.cy + 1; y++) used.add(x + ',' + y);
        for (let y = PEL.cy; y <= PEL.cy + 12; y++) for (let x = PEL.cx - 1; x <= PEL.cx + 1; x++) used.add(x + ',' + y);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(64, 54), 'ペレムーンとスィン', 'ウィキペディアのまとめによれば、ペルシウムはナイル・デルタの東の果ての大きな町で、ナイルの最も東の河口（ペルシウム河口）の岸にあり、河口にその名を与えた。コプト語ではペレムーン、またはスィンと呼ばれ、ヘブライ語の名スィンは『エゼキエル書』30章15節に出てくる。アメン神にちなむエジプト語の名もあった。', S12.wp, 'ファラオ時代〜');
        pLore('mud', spot(11, 34), '泥の町', '1911年のブリタニカ百科事典（グリフィス）によれば、ペルシウムはナイルの最も東の支流の河口の沼地にあり、シリアへ向かう土地の鍵、強い砦であった。少なくともペルシア人の侵入のころから、エジプトと東の国々とのすべての戦いで大きな役割を果たした。名は「泥の（町）」の意で、アラビア人はファラマー、コプト人はペレムーンと呼んだ。', S12.eb, 'ファラオ時代〜');
        pLore('harbour', spot(34, 13), '北の港', 'プールの『エジプトの町々』（1882年）によれば、ナイルの最も東の流れは町の後ろを流れ、北には古代の艦隊を収められるほどの港があった。この危険な海岸には、ほかに港がなかった。だからペルシウムは、敵が海から来ても陸から来ても、エジプトの鍵だった。この地図の港と川の形は推定である。', S12.po, '前の時代から');
        pLore('port', spot(22, 14), 'アレクサンドリアに次ぐ港', '4CAREの遺跡台帳によれば、ペルシウムはナイルのペルシウム支流の河口にあり、ギリシア・ローマ時代のエジプトで、アレクサンドリアに次いで忙しい港の一つだった。のちの時代、325年からはメレティオス派の主教カリニコスの名が記録に見え、キリスト教の遺物も多く見つかっている。', S12.fc, 'ギリシア・ローマ時代');
        pLore('caravan', spot(104, 54), '隊商の道', 'カトリック百科事典によれば、ペルシウムはアフリカからアジアへ向かう隊商の道の上にあり、またその港が海とナイルを結んでいたので、たいへん重要だった。カルデア語のスィン、アラム語のセヤーンは「ぬかるみ」の意で、ギリシア語のペールーシオンはその訳であり、ストラボン（17.1.21）によれば、町をとりまくぬかるみと沼地を指す。', S12.ce, 'ファラオ時代〜');
        pLore('theatre', spot(84, 46), '大劇場', 'ワルシャワ大学地中海考古学センターの説明によれば、ペルシウムの町そのものは、今テル・エル＝ファラマと呼ばれる紡錘形の小さな丘で、その東の郊外にテル・エル＝マフザン、さらに東にテル・エル＝カナイスがある。ここで調べられたいわゆる大劇場は、2世紀の終わりか3世紀の初めのものである。アッダーの時代、劇場はまだ新しい建物だった。この地図の劇場の大きさは推定である。', S12.pc, '2世紀末〜3世紀初め');
        pLore('redbrick', spot(62, 49), '赤い煉瓦の劇場', 'ガヴリコフスキ（2004年）によれば、この劇場は1992〜93年にアフマド・タバーイーが見つけ、一部を掘った。ファラマの劇場は赤い煉瓦で造られている点だけでなく、ほかの点でも変わっていて、ふつうとは違って、舞台（プルピトゥム）の床が目立って低い。', S12.gw, '2世紀末〜3世紀初め');
        pLore('sectors', spot(80, 30), '五つに分かれた客席', 'ヤクビアクの第2季の報告（2005年）によれば、客席を支える日干し煉瓦の造りは五つの区画に分かれ、正面の入口は中心軸の上にあった。劇場は、それより前の建物の跡の上に建てられ、東の通路の下からはヘレニズム時代か初期ローマ時代の建物が見つかった。', S12.jk2, '2世紀末〜3世紀初め');
        pLore('bricks', spot(56, 48), '劇場のその後（後の時代）', 'ヤクビアク（2004年）によれば、劇場は見捨てられたあと煉瓦を取るために壊され、その煉瓦はおそらく、劇場の西にある後期ローマの砦を築くのに使われた。取り壊しは長く続いた。第3・4季の報告（2006年）は、急に赤い煉瓦が要るようになったのは、劇場の西に後期ローマの軍団の陣営を急いで築いたためだとする。砦はアッダーの時代より後のもので、この地図には描いていない。', S12.jk, '後の時代');
        pLore('street', spot(68, 52), '劇場の前の石畳', 'ヤクビアクの第3・4季の報告によれば、劇場の入口の前では大きな排水路の上に二層の敷石が重なっていて、ローマ時代の道の面だったと考えられる。劇場の北の壁の近くでは、劇場といっしょに造られた赤い煉瓦の下水路も見つかった。この地図の大通りの敷石は、これに倣った推定である。', S12.jk3, 'ローマ時代');
        pLore('pelusius', spot(46, 26), 'ペルシオス神の水の聖所', 'ライブ・サイエンスの記事によれば、エジプト観光考古省は、テル・エル＝ファラマで、地元の神ペルシオスに捧げられた珍しい丸い建物が見つかったと発表した。建物には込み入った水の施設があり、かつてナイルにつながっていたので、聖なる水の儀式に使われたと考えられる。最初に見つかったのは2019年。この記事は建物を約2200年前のものとするが、ほかの記事は2世紀に建てられたとしていて、年代の言い方が記事によって違う。', S12.ls, 'ローマ時代');
        pLore('silt', spot(38, 41), '直径35 mの水盤', 'アート・ニュースペーパーの記事によれば、この建物は2世紀に建てられ、直径約35 mの大きな丸い水盤がナイルのペルシウム支流の分かれにつながっていた。2019年に初めて見つかったとき、中に厚さ60 cmの丸い腰掛けが3列あり、調査隊ははじめ別の公共の建物だと考えていた。この地図の水盤の大きさは、この直径に合わせた。', S12.an, '2世紀〜');
        pLore('statue', spot(26, 35), '泥の神の台座', 'ザ・パスト誌の記事によれば、直径35 mの丸い庭のまわりの水路はナイルのペルシウム支流につながり、泥を含んだ水で満たされていた。それは、ギリシア語の「泥（ペーロス）」から名を得た神を表すものだった。真ん中の四角い台座には、ペルシオスの大きな像が立っていたかもしれない。聖所は2世紀から6世紀まで使われた。', S12.tp, '2〜6世紀');
        pLore('zeus', spot(11, 46), 'ゼウス・カシオスの神殿（地図の外）', 'アーケオロジー・ウィキの記事によれば、2022年、エジプト最高考古評議会のワジーリー事務局長は、テル・エル＝ファラマで見つかったゼウス・カシオスの神殿が、ペルシウムの砦の西約200 m、大きな教会の南約100 mにあると述べた。神殿の柱の一部は、のちに教会を建てるのに使われた。グジムスキによれば、ゼウス・カシオスは、ギリシアのゼウスと東方の山や天候の神カシオスが一つになった神である。この神殿は、この地図の外にあるものとした。', S12.aw, 'ギリシア・ローマ時代');
        pLore('bath', spot(54, 25), '3世紀の浴場', 'グジムスキ（1997年）によれば、エジプトの考古学者の発見のうち、おそらく最も目を引くのは、幾何学文様の色とりどりのモザイクの床をもつ、3世紀のローマの浴場である。この地図の浴場の部屋の並びと、モザイクの文様は推定である。', S12.gr, '3世紀');
        pLore('emperors', spot(76, 54), '皇帝たちの訪れ', 'グジムスキ（1997年）によれば、アウグストゥスはクレオパトラの軍を破った年の夏にペルシウムに入った。ローマの平和の時代には、ティトゥス（70年）、ハドリアヌス（130〜131年）、セプティミウス・セウェルス（199〜200年）ら皇帝が、ときおりこの町を訪れた。', S12.gr, '前30年〜3世紀初め');
        pLore('hippo', spot(100, 66), '競走場かもしれない遺構', '同じ記事によれば、煉瓦の二つの柱の台が、競走場の跡かもしれない。エジプトで残っている競走場は中エジプトのアンティノエのものだけなので、ペルシウムでもう一つ見つかれば、たいへん重要である。この遺構は、この地図の外にあるものとした。', S12.gr, 'ローマ時代');
        pLore('skulls', spot(16, 54), '戦場の頭蓋骨（前の時代）', 'ヘロドトス（3.12）は、ペルシウムの近くでカンビュセスがエジプト軍を破った戦い（前525年）の戦場で、土地の人に教えられて驚くべきものを見た、と書く。倒れた者の骨は、両軍が初めに陣を構えた場所ごとに分かれて残っていて、ペルシア人の頭蓋骨は小石で穴があくほど弱いのに、エジプト人のものはとても固かった。エジプト人は子どものころから頭を剃り、骨が日にさらされて厚くなるからだ、という。', S12.lv, '前の時代（前525年）');
        pLore('zenobia', spot(98, 54), 'パルミラ軍の侵入（270年）', 'ウィキペディアのまとめによれば、270年の夏、あるいは10月に、パルミラの女王ゼノビアの軍が、将軍ザブダスに率いられ、エジプト人の将軍ティマゲネスの助けを得てエジプトに攻め入った。エジプト長官テナギノ・プロブスは、そのころ海賊を討つ遠征に出ていた。パルミラ軍は一度アレクサンドリアに入り、のちにエジプトを手に入れた。軍がペルシウムを通ったかどうかは、ここで見た記録には書かれていない。アッダーの時代のできごとである。', S12.pz, '270年');
        pLore('road', spot(104, 60), '北シナイの道', 'フィゲラスによれば、ナイル・デルタの肥えた土地と南パレスティナのあいだには、動く砂丘と塩の沼の続く約240 kmの砂漠の海岸がある。その道のりに沿って砦と宿駅が並び、今のエル＝アリーシュが古代のリノコルラ、その先のラフィアが、ガザを除けばこの地方で最も古い町である。', S12.fg, 'ローマ時代');
        pLore('beer', spot(30, 54), 'ペルシウムの飲み物', 'ウィキペディアのまとめによれば、ペルシウムは早くから麦酒を造る町として知られ、その麦酒は「ペルシウムの飲み物」と呼ばれた。ペルシウムは国境の砦として、シリアと海の側からエジプトを守る強い町だった。', S12.wp, 'ローマ時代');
        pLore('later', spot(60, 74), 'のちのペルシウム（後の時代）', 'ウィキペディアのまとめによれば、501年、ペルシウムはペルシア人の侵入でひどく傷み、541年には、いわゆるユスティニアヌスの疫病がここで最初に報告されて、ビザンツ帝国じゅうに広がった。カトリック百科事典によれば、町は616年にペルシア王ホスローに、640年にアムルに取られ、1117年にはエルサレム王ボードゥアン1世に焼かれた。ナイルの支流は埋まり、海があたりを覆って、泥の荒れ地に変えた。いずれもアッダーの時代よりずっと後のことである。', S12.ce2, '後の時代（6〜12世紀）');
        pLore('where', spot(72, 60), 'この地図について', pScope, S12.wp, '推定');
        talker(PZD, 'actor', '劇場の役者 フィロン（創作）', 'pattig', spot(74, 46),
          'この劇場は、祖父のころに建ったばかりなんだ。今夜はアレクサンドリアから来た一座と、喜劇をやるよ。',
          [['どんな劇？', '欲ばりな商人が、隊商の荷をみんな取り違える話さ。この町の人には、よく分かる。'],
           ['何語で演じるの？', 'もちろんギリシア語だ。でも幕間の歌は、エジプトの言葉でも歌う。']],
          {sex: 'm', skin: '#a07656', hair: '#2a1c12', hairStyle: 'curly', beard: 'short', tunic: '#d8b048', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a3a3a'}, head: 'none', props: []});
        talker(PZD, 'bathman', '浴場の番人 サラピオン（創作）', 'pattig', spot(50, 25),
          '奥の部屋は床の下から温めている。薪は高いから、湯を使うなら早く来ることだ。',
          [['薪はどこから？', '川をさかのぼって舟で運んでくる。この辺りは沼と砂ばかりで、木がないからな。'],
           ['誰が来るの？', '兵隊も商人も役人も来る。湯の中では、みんな同じ町の者さ。']],
          {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'short', beard: 'none', tunic: '#e4dac4', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        talker(PZD, 'brewer', '麦酒を造る女 タムニス（創作）', 'pattig', spot(26, 55),
          'ペルシウムの麦酒は、遠くの町でも名が知られているのよ。作り方は、母から娘へ伝える秘密。',
          [['どこで売るの？', '港の船乗りと、東の門を出ていく隊商にね。砂漠を渡る前に、みんな一杯ほしがるの。'],
           ['水はどこから？', '川の水よ。泥を沈めてから使うの。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#e8dcc0', len: 'ankle', belt: '#8a5a2a', mantle: {style: 'palla', color: '#6a7a4a'}, head: 'none', props: ['jar']});
        talker(PZD, 'gate', '東の門の番兵 ルフス（創作）', 'roman_centurion', spot(104, 53),
          'ここから先は砂と塩の沼だ。ガザまで、宿駅を伝って何日も歩く。',
          [['最近、東から何か来た？', 'パルミラの兵の噂がしきりだ。本当に来るのか、もう来たのか、門ではいろいろ言われている。'],
           ['何を調べるの？', '荷と、通る者の名だ。東から来る者は、まずこの門を通る。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a83a2a', len: 'knee', belt: '#5a3a1a', armor: '#8b8d86', head: 'helmet', headCol: '#9a9c94', mantle: {style: 'cape', color: '#6a4a2a'}, props: []});
        challenger({
          id: 'pel_gate', name: '東の門の老兵 カシアノス（創作）', role: 'ペルシウムの東の門を長く守ってきた老兵（創作の人物）', city: 'pelusium', sprite: 'roman_centurion', portrait: 'philosopher', rank: 'I', level: 27,
          label: 'エジプトの東の門の試問', accolade: '東の門の老兵', type: '町の記録', playerType: '伝承', theme: '戦場の頭蓋骨・大劇場・水の聖所',
          look: {sex: 'm', skin: '#9a6e4e', hair: '#d8d0c0', hairStyle: 'short', beard: 'short', tunic: '#a83a2a', len: 'knee', belt: '#5a3a1a', armor: '#8b8d86', head: 'none', mantle: {style: 'cape', color: '#6a4a2a'}, props: ['staff']},
          intro: 'エジプトに入る者には、この町の記録を三つ尋ねることにしている。',
          stance: 'ヘロドトスの頭蓋骨の話、大劇場の年代、ペルシオス神の水盤の大きさを、記録から確かめる。',
          evidence: 'ヘロドトスは戦場の骨を、ワルシャワ大学の調査は劇場の年代を、アート・ニュースペーパーは水盤の大きさを伝える。',
          sources: [S12.lv, S12.pc, S12.an],
          questions: [
            {src: 0, q: 'ヘロドトスによれば、ペルシウムの戦場に残った頭蓋骨のうち、小石も通さないほど固かったのは誰のもの？', choices: ['エジプト人', 'ペルシア人', 'ギリシア人'], answer: 0, hint: '子どものころから頭を剃っていた人々です。',
             explanation: 'ヘロドトス（3.12）によれば、ペルシア人の頭蓋骨は小石で穴があくほど弱いのに、エジプト人のものはとても固かった。エジプト人は子どものころから頭を剃り、骨が日にさらされて厚くなるからだという。', label: 'Herodotus 3.12', speech: '700年以上も前の戦の話だ。'},
            {src: 1, q: 'ペルシウムの大劇場は、いつごろ建てられた？', choices: ['2世紀の終わりか3世紀の初め', '前5世紀', '6世紀'], answer: 0, hint: 'セプティミウス・セウェルス帝のころです。',
             explanation: 'ワルシャワ大学地中海考古学センターの説明によれば、いわゆる大劇場は2世紀の終わりか3世紀の初めのものである。', label: 'PCMA, Pelusium', speech: '劇場の石段に座ってみるといい。'},
            {src: 2, q: 'ペルシオス神の聖所の、丸い水盤の直径はおよそ何メートル？', choices: ['約35 m', '約5 m', '約200 m'], answer: 0, hint: '小さな広場ほどの広さです。',
             explanation: 'アート・ニュースペーパーの記事によれば、聖所の大きな丸い水盤は直径約35 mで、ナイルのペルシウム支流の分かれにつながっていた。', label: 'The Art Newspaper 2026', speech: '西の水の聖所を見てくるといい。'}],
          scene: {opening: '大通りの真ん中で、日に焼けた白髪の兵が杖を地に突いた。\n\n「東の門の老兵、カシアノスだ。エジプトに入る者には、この町の記録を三つ尋ねることにしている。」',
            choices: [{id: 'gate', label: 'ここはエジプトの入口？', reply: 'そうだ。シリアから来る者も、海から来る者も、まずこの町を通る。', trust: 2},
              {id: 'mud', label: 'どうして「泥の町」なの？', reply: '川と海の泥の上に建っているからさ。雨のあとの道を歩けば分かる。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。古い戦の骨、新しい劇場、そして水の聖所だ。', trust: 1}],
            closing: '答えられたら、エジプトへ入るがいい。'}
        }, PZD, spot(72, 52));
        // the hook: the river and the harbour (water of the engine), the land, the theatre, the basin, the bath, the temple, the houses,
        // the gate and the road (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[LZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const wallR = (x0, x1, z0, z1, ht, c, m, isGap) => {
            for (let x = x0; x <= x1; x++) for (const y of [z0, z1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
            for (let y = z0 + 1; y < z1; y++) for (const x of [x0, x1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m); };
          const earth = St('#b8a684'), earth2 = St('#b0a07e'), pave = St('#c8b896'), brick = St('#9a5a42'), brick2 = St('#8a4e3a'), brick3 = St('#a86a50'), plaster = St('#e6dcc4'),
            mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ece6d6'), pgran = St('#b8847a'), pgran2 = St('#a87468'), ls = St('#d6c8a6'), ls2 = St('#c8b892'),
            red = St('#9a4a34'), green = St('#5a7a4a'), ochre = St('#c8963c'), dark = St('#2e2620'), wood = St('#6a4c30'), linen = St('#eee6d2'), reed = St('#7a8a4a'), reed2 = St('#8a9a5a'), sand = St('#d6c098');
          // the land, row by row; the dry land beyond to the east and south; reeds along the water (estimates)
          for (let y = 0; y < PH; y++) { let x = 0;
            while (x < PW) { if (isWater(x, y)) { x++; continue; } let x1 = x; while (x1 + 1 < PW && !isWater(x1 + 1, y)) x1++;
              e.quad([x - .5, .02, y - .5], [x1 + .5, .02, y - .5], [x1 + .5, .02, y + .5], [x - .5, .02, y + .5], y % 2 ? earth : earth2, EA, [x, -5, y]); x = x1 + 1; } }
          e.quad([PW - .5, .02, 3.5], [320, .02, 3.5], [320, .02, 300], [PW - .5, .02, 300], sand, EA, [160, -5, 60]);
          e.quad([8.5, .02, PH - .5], [PW - .5, .02, PH - .5], [PW - .5, .02, 300], [8.5, .02, 300], earth, EA, [60, -5, 160]);
          for (let i = 0; i < 90; i++) { const x = 9 + hash(i, 1) * 100, z = 4 + hash(i, 2) * 4; if (isWater(Math.round(x), Math.round(z))) continue; e.prism(xi(x, z, .25, 5), 0, .6 + hash(i, 3) * .7, i % 2 ? reed : reed2, EA); }
          for (let i = 0; i < 40; i++) { const z = 1 + hash(i, 4) * 78, x = 9.2 + hash(i, 5) * .8; if (isWater(Math.round(x), Math.round(z))) continue; e.prism(xi(x, z, .25, 5), 0, .7 + hash(i, 6) * .6, i % 2 ? reed : reed2, EA); }
          // the harbour quay and boats; the river bank (estimates)
          for (let x = 9; x <= 40; x++) span(x - .5, x + .5, 11.5, 12.1, -.6, .8, ls2, ASH);
          for (let y = 12; y < PH; y++) if (!isWater(9, y)) span(8.5, 9.1, y - .5, y + .5, -.6, .7, ls2, ASH);
          for (const [x, z, sail] of [[20, 6, true], [32, 8, false], [4, 40, true], [3, 66, false]]) { span(x - 1.8, x + 1.8, z - .5, z + .5, -.05, .4, wood, WD); if (sail) { box(x, .35, z, .08, 2.6, .08, wood, WD); e.quad([x + .05, 2.9, z], [x + .05, 1.0, z], [x + 1.6, 1.0, z], [x + 1.6, 1.1, z], linen, PL, [x, 1.5, z]); } }
          // the main street, paved (estimate)
          e.quad([9.5, .03, MS[0] - .5], [PW + 40, .03, MS[0] - .5], [PW + 40, .03, MS[1] + .5], [9.5, .03, MS[1] + .5], pave, PL, [60, -5, 57]);
          // the Great Theatre: a cavea of red brick rising in tiers, the orchestra, the stage and the stage building with painted plaster
          for (let y = 0; y < THE.cy; y++) for (let x = THE.cx - THE.R; x <= THE.cx + THE.R; x++) { const d = dT(x, y); if (d <= THE.r || d > THE.R || pGrid[y][x] !== 'L') continue;
            const ht = .25 + Math.floor(d - THE.r) * .3; span(x - .5, x + .5, y - .5, y + .5, 0, ht, (Math.floor(d) % 2) ? brick : brick3, MB); }
          for (let y = THE.cy - THE.R; y < THE.cy; y++) for (const x of [THE.cx - 1, THE.cx + 1]) { const d = dT(x, y); if (d > THE.r + 1 && d <= THE.R) span(x - .5, x + .5, y - .5, y + .5, 0, .25 + (d - THE.r) * .3 + .3, brick2, MB); }
          { const n = 28; for (let k = 0; k < n; k++) { const a0 = Math.PI + k / n * Math.PI, a1 = Math.PI + (k + 1) / n * Math.PI;
              e.quad([THE.cx + Math.cos(a0) * THE.r, .04, THE.cy + Math.sin(a0) * THE.r], [THE.cx + Math.cos(a1) * THE.r, .04, THE.cy + Math.sin(a1) * THE.r], [THE.cx, .04, THE.cy], [THE.cx, .04, THE.cy], pave, PL, [THE.cx, -5, THE.cy - 2]); } }
          span(THE.cx - 12.5, THE.cx + 12.5, THE.cy + .5, THE.st - .5, 0, .5, brick3, MB);                                        // the stage
          for (let x = THE.cx - 13; x <= THE.cx + 13; x++) if (x !== THE.cx) span(x - .5, x + .5, THE.st - .5, THE.st + 1.5, 0, 3.4, brick, MB);
          span(THE.cx - .5, THE.cx + .5, THE.st - .5, THE.st + 1.5, 2.4, 1.0, brick, MB);
          for (let k = 0; k < 6; k++) { const a = THE.cx - 12 + k * 4.2, b = a + 3.4; e.quad([a, .7, THE.st - .52], [b, .7, THE.st - .52], [b, 3.0, THE.st - .52], [a, 3.0, THE.st - .52], [plaster, red, plaster, green, plaster, ochre][k], PL, [(a + b) / 2, 1.5, THE.cy]); }
          for (const x of [THE.cx - 8, THE.cx - 4, THE.cx + 4, THE.cx + 8]) { box(x, .5, THE.st - .8, .5, 2.6, .5, white, ASH); }
          // the round basin of Pelusius: the brick wall, three rings of benches, the pedestal; the water is the engine's (form: estimate)
          for (let y = Math.floor(PEL.cy - PEL.o - 1); y <= PEL.cy + PEL.o + 1; y++) for (let x = Math.floor(PEL.cx - PEL.o - 1); x <= PEL.cx + PEL.o + 1; x++) { const d = dP(x, y);
            if (d > PEL.b && d <= PEL.o && pGrid[y][x] === 'L') span(x - .5, x + .5, y - .5, y + .5, 0, 1.6, brick, MB);
            else if (d > PEL.w && d <= PEL.b && pGrid[y][x] === '.') { const k = d < PEL.w + .5 ? 0 : d < PEL.w + 1 ? 1 : 2; span(x - .5, x + .5, y - .5, y + .5, 0, .12 + k * .12, [brick3, brick, brick2][k], MB); } }
          box(PEL.cx, -.3, PEL.cy, 1.4, 1.1, 1.4, ls, ASH); box(PEL.cx, .8, PEL.cy, 1.6, .15, 1.6, ls2, ASH);
          for (let x = 9; x <= PEL.cx - PEL.w; x++) for (const z of [PEL.cy - .55, PEL.cy + .55]) span(x - .5, x + .5, z - .1, z + .1, -.5, .6, brick2, MB);   // the channel walls
          // the small bath of red brick: three rooms, a hot pool, the little pillars under the floor of the warm room (estimates)
          wallR(BATH.x0, BATH.x1, BATH.y0, BATH.y1, 2.6, brick, MB, (x, y) => x === 54 && y === BATH.y1);
          for (let y = BATH.y0 + 1; y < BATH.y1; y++) if (y !== 17) for (const x of [BATH.p1, BATH.p2]) span(x - .5, x + .5, y - .5, y + .5, 0, 2.6, brick2, MB);
          { const [a, b, c, d] = BATH.pool; span(a - .5, b + .5, c - .5, d + .5, 0, .5, plaster, PL); e.quad([a - .3, .45, c - .3], [b + .3, .45, c - .3], [b + .3, .45, d + .3], [a - .3, .45, d + .3], St('#5a8a9a'), PL, [(a + b) / 2, 0, (c + d) / 2]); }
          for (let x = BATH.x0 + 1; x < BATH.p1; x++) for (let y = BATH.y0 + 1; y < BATH.y1; y += 2) box(x, 0, y, .25, .25, .25, brick3, MB);
          box(BATH.x1 + .9, 0, 13, 1.2, 1.4, 1.2, brick2, MB);                                                                    // the furnace
          for (let y = BATH.y0 + 1; y < BATH.y1; y++) for (let x = BATH.p1 + 1; x < BATH.p2; x++)                                  // a geometric mosaic floor (pattern: estimate)
            e.quad([x - .5, .05, y - .5], [x + .5, .05, y - .5], [x + .5, .05, y + .5], [x - .5, .05, y + .5], [white, red, ochre, dark, green][(x + y * 2) % 5], PL, [x, -5, y]);
          // the houses (estimates; drawn lower than reality)
          HOUSES.forEach(([x0, x1, y0, y1], i) => { const ht = 1.3 + hash(i, 3) * .8; span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, ht, [mud, mud2, mud3, brick3][i % 4], MB); span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, ht, .15, mud2, MB);
            for (let x = x0 + 1; x < x1; x += 3) { const z = pFree(x, y1 + 1) ? y1 + .52 : y0 - .52; e.quad([x - .35, .02, z], [x + .35, .02, z], [x + .35, 1.2, z], [x - .35, 1.2, z], St('#5a4028'), WD, [x, 1, (y0 + y1) / 2]); } });
          // the east gate: two towers of red brick and an arch over the street; the road to Sinai beyond (estimates)
          for (const [x0, x1, y0, y1] of GATE) { span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, 4.2, brick, MB); span(x0 - .6, x1 + .6, y0 - .6, y1 + .6, 4.2, .3, brick2, MB); }
          span(106.5, 108.5, 55.5, 58.5, 3.2, 1.0, brick, MB);
          e.quad([PW - .5, .03, MS[0] - 1], [320, .03, MS[0] - 3], [320, .03, MS[1] + 3], [PW - .5, .03, MS[1] + 1], St('#c8b088'), EA, [160, -5, 57]);
        };
        // the crowd: people on the main street, by the theatre, the harbour and the basin (estimates)
        {
          let seed = 3113; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[10, 56, 105, 56], [105, 58, 10, 58], [10, 13, 40, 13], [42, 8, 108, 8], [42, 24, 42, 54], [84, 10, 84, 54], [60, 25, 82, 25], [10, 44, 10, 75], [24, 31, 24, 54], [56, 60, 56, 76], [82, 60, 82, 76], [62, 74, 100, 74], [96, 30, 96, 54]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], [], ['scroll']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city beside the mark of the theatre (6, 8)
        window.mhPelusiumTheatreLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[8]; if (r && r[6] !== ':') C.grid[8] = r.slice(0, 6) + ':' + r.slice(7);
          (C.districtDoors = C.districtDoors || []).push({x: 6, y: 8, target: LZ, title: '劇場と水の聖所の町（実寸）', label: '劇場と水の聖所の町へ', spawn: {x: 70, y: 54}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhPelusiumTheatre) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhPelusiumTheatreLate(); } catch (err) { console.error(err); } return r; };
            f.__mhPelusiumTheatre = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhPelusiumTheatreLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(LZ);
      }
    }
    /*mh-pelusium-theatre-end*/
