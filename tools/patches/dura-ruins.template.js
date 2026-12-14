    /*mh-dura-ruins*/
    {
      // ===== 2026-12-15 (29): Dura-Europos — the western part of the abandoned city as travellers of 272–273 might have found it,
      // walked at 2 m a tile: the steppe and the tombs outside, the western wall with its towers, the Palmyrene Gate, the great
      // embankment the Roman garrison heaped against the inside of the wall before the siege of c. 256 (with Wall Street, the
      // synagogue and the Christian house buried under it), and the roofless houses of the empty blocks along the main street.
      // From the sources (read in search results, 2026-12-15): the names and dates (Wikipedia; Archaeology; Encyclopaedia
      // Iranica); the Palmyrene Gate (Smarthistory, J. A. Baird); the embankment (Yale University Art Gallery; Wikipedia); the
      // synagogue (Yale; Wikipedia; ISAW; Encyclopedia.com; Posen Library); the Christian building (Wikipedia; Yale); the Mithraeum
      // (Wikipedia; Yale); the siege, the mine of Tower 19 and the gassing (S. James, AJA 2011; Live Science; Smithsonian); the
      // deportation (Leiden thesis on the inscription of Shapur); the city deserted in 363 (Ammianus 24.1.5; Taylor and Francis);
      // the discovery, the excavations and the looting (Archaeology; Kaizer; AAAS; NBC). How the ruins looked in the 260s–270s is
      // not described in the sources read, so the ruined state is estimated. The Euphrates and the Mithraeum lie outside this plan.
      const LZ = 'dura_ruins', CZ = 'dura';
      if (!INTERIOR_ZONES[LZ]) {
        const S12 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Dura-Europos', title: 'Wikipedia, “Dura-Europos”'},
          ar: {url: 'https://archive.archaeology.org/online/features/dura_europos/', title: 'Archaeology, “The Melting Pot of the Ancient Middle East”'},
          ir: {url: 'https://iranicaonline.org/articles/dura-europos', title: 'Encyclopaedia Iranica, “Dura Europos”'},
          sh: {url: 'https://smarthistory.org/?p=62662', title: 'J. A. Baird, “On the frontier between east and west”, Smarthistory'},
          yu: {url: 'https://duraeuropos.artgallery.yale.edu/', title: 'Yale University Art Gallery, Dura-Europos: Excavating Antiquity'},
          ys: {url: 'https://duraeuropos.artgallery.yale.edu/Synagogue', title: 'Yale University Art Gallery, “Synagogue”'},
          yc: {url: 'https://duraeuropos.artgallery.yale.edu/christian-building', title: 'Yale University Art Gallery, “Christian Building Baptistery”'},
          ym: {url: 'https://duraeuropos.artgallery.yale.edu/Mithraeum', title: 'Yale University Art Gallery, “Mithraeum”'},
          sy: {url: 'https://en.wikipedia.org/wiki/Dura-Europos_synagogue', title: 'Wikipedia, “Dura-Europos synagogue”'},
          ec: {url: 'https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/dura-europos', title: 'Encyclopaedia Judaica (Encyclopedia.com), “Dura-Europos”'},
          is: {url: 'https://isaw.nyu.edu/exhibitions/edge-of-empires/highlights/greek-inscription-wreath', title: 'ISAW, Edge of Empires, “Ceiling Tile with Greek Inscription in Wreath”'},
          pl: {url: 'https://www.posenlibrary.com/node/11251', title: 'Posen Library, “Greek Inscription Painted on Ceiling Tile from Dura-Europos” (IJO 3.86)'},
          ch: {url: 'https://en.wikipedia.org/wiki/Dura-Europos_church', title: 'Wikipedia, “Dura-Europos church”'},
          mi: {url: 'https://en.wikipedia.org/wiki/Mithraeum_of_Dura-Europos', title: 'Wikipedia, “Mithraeum of Dura-Europos”'},
          sj: {url: 'https://ajaonline.org/article/360/', title: 'S. James, “Stratagems, Combat, and ‘Chemical Warfare’ in the Siege Mines of Dura-Europos”, AJA 115.1 (2011)'},
          ls: {url: 'https://www.livescience.com/13113-ancient-chemical-warfare-romans-persians.html', title: 'Live Science, “Buried soldiers may be victims of ancient chemical weapon”'},
          sm: {url: 'https://www.smithsonianmag.com/smart-news/one-of-the-first-known-chemical-attacks-took-place-1700-years-ago-in-syria-4498664/', title: 'Smithsonian Magazine, “One of the First Known Chemical Attacks …”'},
          ld: {url: 'https://scholarlypublications.universiteitleiden.nl/access/item%3A3762222/view', title: 'Leiden University, doctoral thesis (on Dura and the inscription of Shapur I)'},
          am: {url: 'https://cts.perseids.org/read/latinLit/stoa0023/stoa001/perseus-eng2/24.1.5-24.2.8', title: 'Ammianus Marcellinus 24.1.5 (tr. J. C. Rolfe), Perseids'},
          tf: {url: 'https://www.taylorfrancis.com/books/9781315234465/chapters/10.4324/9781315234465-18', title: 'Taylor & Francis, chapter on Dura and the “Pompeii premise”'},
          kz: {url: 'https://durham-repository.worktribe.com/OutputFile/1130070', title: 'T. Kaizer, on the discovery of Dura-Europos (Durham Research Online)'},
          aa: {url: 'https://www.aaas.org/news/aaas-analysis-shows-widespread-looting-and-damage-historical-sites-syria', title: 'AAAS, “AAAS analysis shows widespread looting and damage to historical sites in Syria”'},
          nb: {url: 'https://www.nbcnews.com/science/science-news/satellite-images-show-widespread-looting-syrian-landmarks-n272161', title: 'NBC News, “Satellite images show widespread looting at Syrian landmarks”'},
          bb: {url: 'https://brewminate.com/dura-europos-ancient-frontier-city/', title: 'J. A. Baird, “Dura-Europos, ancient frontier city” (Brewminate)'}
        };
        const PW = 100, PH = 130, WALL = [18, 20], EMB = [21, 33], MAIN = [10, 13];
        const TOWERS = [30, 47, 64, 81, 98, 115], GATE = {x0: 12, x1: 24, y0: 4, y1: 19, p0: 11, p1: 12};
        const COLS = [[24, 39], [43, 61], [65, 83], [87, 97]], ROWS = [[1, 9], [14, 47], [51, 87], [91, 127]];
        const SYN = [28, 39, 24, 36], CHR = [28, 39, 96, 106];                                         // the synagogue and the Christian house (places: estimates)
        const TOMBS = [[3, 24], [7, 33], [4, 44], [9, 56], [3, 66], [8, 78], [5, 90], [9, 102], [4, 113], [7, 122]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push('.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          // the edges
          fill(0, PW - 1, 0, 0, 'L'); fill(0, PW - 1, PH - 1, PH - 1, 'L'); for (let y = 0; y < PH; y++) { set(0, y, 'L'); if (y < MAIN[0] || y > MAIN[1]) set(PW - 1, y, 'L'); }
          // the ruined houses of the blocks: outer walls and inner walls every nine tiles, broken through in places
          for (const [x0, x1] of COLS) for (const [y0, y1] of ROWS) {
            for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
              const edge = x === x0 || x === x1 || y === y0 || y === y1, inner = (x - x0) % 9 === 0 || (y - y0) % 9 === 0;
              if (!(edge || inner)) continue;
              const corner = ((x - x0) % 9 === 0 || x === x1) && ((y - y0) % 9 === 0 || y === y1);
              const gap = !corner && (((x - x0) % 9 === 4) || ((y - y0) % 9 === 4) || ((x * 7 + y * 13) % 11 === 0));
              if (!gap) set(x, y, 'L'); } }
          // the synagogue and the Christian house: their walls (the west parts will lie under the embankment)
          fill(SYN[0], SYN[1], SYN[2], SYN[3], '.'); rect(SYN[0], SYN[1], SYN[2], SYN[3], [[SYN[1], 30], [SYN[1], 31]]);
          fill(CHR[0], CHR[1], CHR[2], CHR[3], '.'); rect(CHR[0], CHR[1], CHR[2], CHR[3], [[CHR[1], 101], [CHR[1], 102]]);
          // the embankment against the inside of the wall (the main street through the gate stays open), the wall, the towers
          for (let y = 1; y < PH - 1; y++) if (y < MAIN[0] || y > MAIN[1]) fill(EMB[0], EMB[1], y, y, 'L');
          fill(WALL[0], WALL[1], 1, PH - 2, 'L');
          for (const ty of TOWERS) fill(14, 17, ty - 2, ty + 2, 'L');
          // the Palmyrene Gate: two great towers and a passage
          fill(GATE.x0, GATE.x1, GATE.y0, GATE.y1, 'L'); fill(GATE.x0, GATE.x1, GATE.p0, GATE.p1, '.');
          for (let x = 1; x < GATE.x0; x++) for (const y of [GATE.p0, GATE.p1]) set(x, y, '.');
          // the tombs of the necropolis outside (estimates)
          for (const [x, y] of TOMBS) fill(x, x + 2, y, y + 1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ドゥラ・エウロポスの西の部分――城壁の外の草原と墓、塔の並ぶ西の城壁、パルミラ門、256年ごろの攻めの前にローマの守備隊が城壁の内側に積み上げた大きな土手（その下に城壁ぞいの通り、シナゴーグ、キリスト教の家が埋まっている）、大通りぞいの人のいない街区の屋根の落ちた家々――を、272〜273年に通る旅人が見たであろう姿として、1マス2 mで描いた推定図です。町の名と年代（ウィキペディア、アーケオロジー誌、イラン百科事典）、パルミラ門（ベアード）、土手（イェール大学美術館、ウィキペディア）、シナゴーグ（イェール大学美術館、ウィキペディア、ニューヨーク大学古代世界研究所、ユダヤ百科事典、ポーゼン・ライブラリー）、キリスト教の家（ウィキペディア、イェール大学美術館）、ミトラス神殿（ウィキペディア、イェール大学美術館）、攻めと塔19の坑道（ジェイムズ、ライブ・サイエンス、スミソニアン誌）、住民の連れ去り（ライデン大学の論文）、363年の無人の町（アンミアヌス・マルケリヌス）、発見と発掘と盗掘（アーケオロジー誌、カイザー、アメリカ科学振興協会、NBC）は、示した出典によります。260〜270年代の廃墟の姿を述べた記録は、今回見た史料には見つからなかったので、屋根の落ちた家々、砂、土手の崩れ具合はすべて推定です。町の地図は256年より前の生きた町を描いていて、この地図はその後の廃墟です。ユーフラテス川（町の東の崖の下）とミトラス神殿（町の北西）は、この地図の外にあります。';
        const PZD = {id: LZ, parentZone: CZ, parentCity: 'dura', cityNodeId: 'dura', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ドゥラ・エウロポス — 廃墟の西の城壁', shortTitle: 'ドゥラ・エウロポス — 廃墟の西の城壁', sub: '272年ごろの姿の推定図（1マス2 m）', badgeType: '捨てられた国境の町', theme: 'desert',
          grid: pGrid, spawn: {x: 96, y: 11}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#cdb48c', wall2: '#bfa67e', band: '#8a6e4a', floor: '#cbb68e', floor2: '#c2ac84'}, districtDoors: [], crowdR: 30, crowdMax: 8,
          hint: '大通りの東の端に出ます。大通りを西へ行くと、城壁の内側に長く続く土手と、パルミラ門に着きます。土手の下にはシナゴーグ（大通りの南）とキリスト教の家（さらに南）が埋まっていて、東の部屋だけが土手の外に残っています。門の外は草原と墓地で、城壁には塔が並びます。東の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[LZ] = PZD;
        for (let y = MAIN[0]; y <= MAIN[1]; y++) PZD.districtDoors.push({x: PW - 1, y, target: CZ, title: 'ドゥラ・エウロポスの町（256年より前の姿）', label: '東へ、町へ戻る', spawn: {x: 5, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW - 1; x++) for (let y = MAIN[0]; y <= MAIN[1]; y++) used.add(x + ',' + y);          // the main street stays open
        for (let x = 1; x < GATE.x0; x++) for (const y of [GATE.p0 - 1, GATE.p0, GATE.p1, GATE.p1 + 1]) used.add(x + ',' + y);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            // keep every gap of a broken wall open: a tile with walls on two opposite sides is a doorway
            if ((!pFree(x - 1, y) && !pFree(x + 1, y)) || (!pFree(x, y - 1) && !pFree(x, y + 1))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(92, 15), 'ドゥーラとエウロポス', 'ウィキペディアのまとめによれば、町は前300年ごろ、セレウコス1世によって砦として建てられ、アラム語で「砦」を意味するドゥーラと呼ばれた。カラクスのイシドロスの『パルティアの宿駅』は「ドゥーラ、ニカノルの町、マケドニア人の建てたもので、ギリシア人はエウロポスと呼ぶ」と書く。「ドゥラ・エウロポス」という二つを合わせた呼び名は、1922年にフランツ・キュモンが作った近代のものである。', S12.wp, '前の時代（前300年ごろ〜）');
        pLore('parthian', spot(86, 16), '前の時代の町', 'ウィキペディアのまとめによれば、前113年にパルティアがドゥーラを手に入れ、ひとたびの中断をのぞいて後165年まで治めた。後165年にローマがこの町を取り、メソポタミアのいちばん東の拠点として大きくした。209年より後、町の北の部分は煉瓦の壁で隔てられたローマの陣営になり、兵士は住民とまじって家々にも住んだ。', S12.wp, '前の時代（前113年〜3世紀）');
        pLore('euphrates', spot(97, 20), '崖の上の町（川は地図の外）', 'ウィキペディアのまとめによれば、ドゥーラはユーフラテス川の南西の岸の、高さ90 mの崖の上に建てられた町だった。アーケオロジー誌の記事によれば、守りやすく、大きな水場の近くにあることが、この場所の利点だった。ユーフラテス川は、この地図の東の外、崖の下を流れる。', S12.wp, '前300年ごろ〜');
        pLore('gate', spot(10, 8), 'パルミラ門', 'ベアードの解説によれば、町の西の側の長い城壁には、中ほどに一つの門が開いていて、発掘者たちはこれを「パルミラ門」と呼んだ。門が、草原の向こうのシリアの名高いオアシスの町パルミラの方を向いていたからである。パルミラの人々は、ミトラス神殿をはじめ町のいくつかの祈りの場で祈り、その名と神々の名を、しばしばパルミラのアラム語で刻んだ。', S12.sh, '前1世紀〜3世紀');
        pLore('embankment', spot(36, 16), '城壁の内側の土手', 'イェール大学美術館の解説によれば、3世紀半ば、サーサーン朝が町を囲むと、守備にあたるローマの兵士たちは、西の城壁を、巨大な土の土手で補強しようとした。土手は、城壁ぞいに建っていた建物を埋めた。ウィキペディアのまとめによれば、守備隊は、敵が城壁の下を掘ってくるのに備えて、城壁ぞいの通りと建物をがれきで埋めて城壁を支えることにした。そのためにキリスト教の礼拝の場、シナゴーグ、ミトラス神殿などが、壁画ごとよく残った。', S12.yu, '256年ごろ');
        pLore('synagogue', spot(36, 30), 'シナゴーグ（土手の下）', 'イェール大学美術館の解説によれば、シナゴーグは、ローマが町を治めていた165年から200年のあいだのいつか、民家をユダヤの人々の集まりの場に改めたものとして始まり、244/245年のアラム語の碑文が示す後の段階で、広げられ、聖書の場面の絵で豊かに飾られた。ユダヤ百科事典によれば、集会の部屋は10.85 m×4.60 mで、西の壁に律法の巻物を納める壁龕があり、壁ぞいに腰掛けがあった。アッダーの通るころ、この部屋は土手の下に埋まっていた。この地図の建物の場所と大きさは推定である。', S12.ys, '165〜256年ごろ');
        pLore('samuel', spot(37, 35), 'サムエルの名', 'ニューヨーク大学古代世界研究所の展示によれば、シナゴーグの天井の瓦の一枚には、244/245年の改築の年と、それを支えた人々の名が記され、「サファラの子サムエル、覚えられますように。彼がこれらをこのように建てた」とある。ポーゼン・ライブラリーの訳によれば、ギリシア語の別の碑文は「イェダヤの子サムエル、ユダヤ人の長老が（この建物を）建てた」と記す。', S12.is, '244/245年');
        pLore('church', spot(36, 100), 'キリスト教の家（土手の下）', 'ウィキペディアのまとめによれば、この家は、今わかっている最も古いキリスト教の「家の教会」である。漆喰に記された232/233年の碑文が家の建てられた年を示し、教会に改められたのはおそらく240/241年だった。イェール大学美術館の解説によれば、礼拝と祈りのための広間は、中庭の片側の二つの部屋のあいだの壁を取り払って作られた。洗礼の部屋の壁画は、1932年の1月と2月に掘り出された。この地図の建物の場所と大きさは推定である。', S12.ch, '232/233〜256年ごろ');
        pLore('mithraeum', spot(30, 8), 'ミトラス神殿（地図の外）', 'ウィキペディアのまとめによれば、ミトラス神殿は町の北西、城壁の近くにある。いちばん古い跡は168〜171年のもので、209〜211年に広げられて改められ、240年にさらに広げられたが、256年、サーサーン朝との戦が迫るなかで埋められ、強められた守りの一部になった。イェール大学美術館の解説によれば、209〜211年の改築を捧げたのは、アントニウス・ウァレンティウスという百人隊長だった。この神殿は、この地図の北の外にあるものとした。', S12.mi, '168〜256年ごろ');
        pLore('siege', spot(46, 15), '256年ごろの攻め', 'イラン百科事典によれば、守りを固める大きな努力にもかかわらず、町はサーサーン朝のシャープール1世が256年にしかけた大攻勢に耐えられず、激しい包囲のあとに落ち、住民は連れ去られた。ライデン大学の論文が述べるとおり、この256年という年は、研究者のあいだで議論がある。', S12.ir, '256年ごろ');
        pLore('tower19', spot(12, 50), '塔19の坑道', 'ジェイムズ（2011年）によれば、町を滅ぼしたサーサーン朝の包囲は、古代の戦の様子を伝える最もよい証拠の一つを残した。なかでも劇的なのは、町の西の城壁の塔19のまわりで起きた坑道の戦いの跡で、少なくとも19人のローマ兵と1人のサーサーン兵が地下に閉じこめられた。ライブ・サイエンスによれば、ペルシア軍は、町から約40 m離れた地下の墓地の墓から坑道を掘りはじめたらしい。この地図の塔の位置と番号は推定である。', S12.sj, '256年ごろ');
        pLore('gas', spot(12, 44), '地下の煙', 'ジェイムズの再検討によれば、坑道のローマ兵は、最初の発掘者デュ・メニル・デュ・ビュイッソンが考えたように剣や火で死んだのではなく、サーサーン軍によって、わざと煙でいぶし殺されたらしい。スミソニアン誌によれば、ジェイムズは積み重なった遺骸の近くに、黄色い硫黄の結晶とピッチの跡を見つけた。近くには、鎖かたびらをつかんだまま倒れたサーサーン兵の骨もあった（ライブ・サイエンス）。', S12.sm, '256年ごろ');
        pLore('deport', spot(54, 15), '連れ去られた人々', 'ライデン大学の論文のまとめによれば、サーサーン朝の王シャープール1世は、ナクシェ・ロスタムの碑文で、自分が手に入れたローマの地の住民を連れ去り、自分の国のあちこちの地方に住まわせた、と語っている。ドゥーラは包囲のあと、まもなく捨てられ、その後のことは記録に残らず、町は砂に呑まれた。', S12.ld, '256年ごろ〜');
        pLore('silent', spot(64, 15), '記録の沈黙', 'テイラー・アンド・フランシスの論集の一章によれば、ドゥーラそのものを扱った同じ時代の文字の史料はほとんど残っていない（『シビュラの託宣』第13巻と、シャープールの碑文を除けば）。260〜270年代に、この廃墟がどのように見えたかを伝える記録は、今回見た史料には見つからなかった。この地図の屋根の落ちた家々、吹き寄せた砂、土手の崩れ具合は、すべて推定である。', S12.tf, '260〜270年代');
        pLore('ammianus', spot(74, 15), '無人の町ドゥーラ（後の時代）', 'アンミアヌス・マルケリヌス（24.1.5）は、363年、皇帝ユリアヌスの軍とともに二日の行軍ののち、「川の岸にある、人のいない町ドゥーラ」に近づいたと書く。同じ論集の一章によれば、アンミアヌスの記述から、363年にはユリアヌスが、捨てられた町の廃墟で狩りをすることができたとわかる。アッダーの時代より約90年後のことだが、町が無人のままだったことを伝える最も近い記録である。', S12.am, '後の時代（363年）');
        pLore('pompeii', spot(84, 52), '「砂漠のポンペイ」', '同じ論集の一章によれば、ドゥーラは長く「シリア砂漠のポンペイ」と呼ばれてきた（ロストフツェフ）。その呼び名は、256年ごろにサーサーン軍が住民を連れ去ったとされ、町が急に捨てられたと考えられてきたことによる。ウィキペディアのまとめによれば、捨てられた町の上には何も建てられず、のちの建設に覆われることもなかった。', S12.tf, '256年ごろ〜');
        pLore('peoples', spot(62, 30), 'いくつもの言葉と祈り', 'ベアードの解説によれば、この国境の町では、ギリシア語やラテン語から、パルミラのアラム語、ヘブライ語、サファー語まで、さまざまな言葉が書かれた。シナゴーグとキリスト教の家のほか、多くの神々の祈りの場があった。1枚の文書（P.Dura 32、254年）からは、ローマの兵士が土地の女性と結婚していたこともわかる。', S12.bb, '3世紀');
        pLore('discovery', spot(88, 60), '1920年の発見（後の時代）', 'アーケオロジー誌の記事によれば、1920年、ユーフラテス川の近くで塹壕を掘っていたイギリスの兵士たちが、古い壁画に行き当たった。カイザーによれば、ブレステッドは壁画とそばの碑文から、この廃墟をドゥーラと見きわめ、1922年7月にパリの碑文・文芸アカデミーに報告した。のちにイェール大学とフランスのアカデミーが共同で発掘した（1928〜1937年）。', S12.ar, '後の時代（1920年〜）');
        pLore('museums', spot(66, 66), '壁画の行方（後の時代）', 'アーケオロジー誌の記事によれば、発掘された品の分け方では、シリアの側がシナゴーグを選び、イェール大学はキリスト教の家とミトラス神殿の壁画をはじめとする品々を受け取った。品の多くは、ダマスカスかイェールにある。', S12.ar, '後の時代（1930年代〜）');
        pLore('loot', spot(80, 100), '盗掘の穴（後の時代）', 'アメリカ科学振興協会の分析によれば、2014年4月までに城壁の内側の76%が損なわれ、盗掘の穴は互いに近すぎて一つ一つを見分けられないほどだった。NBC によれば、衛星の資料から3,750の穴が数えられた。シリアの内戦のさなかのことで、アッダーの時代よりずっと後である。', S12.aa, '後の時代（2011〜2014年）');
        pLore('salihiye', spot(56, 92), '忘れられた名（後の時代）', 'ウィキペディアのまとめによれば、包囲と破壊のあと、町の名は土地の人々に忘れられ、この場所はサラーヒーイェと呼ばれた（サラディンにちなむ名と考えられている）。オスマン朝の時代には、この廃墟は「血の城」と呼ばれていた。', S12.wp, '後の時代');
        pLore('where', spot(90, 9), 'この地図について', pScope, S12.wp, '推定');
        talker(PZD, 'shepherd', '羊飼い ヤルハイ（創作）', 'palmyra_noble', spot(52, 40),
          'ここは昔、大きな町だったそうだ。今は羊が屋根のない部屋で草を探すだけさ。',
          [['人はいないの？', '住んでいた人たちは、ペルシアの王に連れて行かれたと聞く。残ったのは壁と砂だけだ。'],
           ['夜はどこで眠るの？', '門の陰さ。風が弱い。でも土手の上では眠らない。下に何が埋まっているか分からないからな。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'curly', beard: 'full', tunic: '#a08868', len: 'knee', trousers: '#6a5642', boots: '#3a2a1e', belt: '#3a2a1c', mantle: {style: 'cape', color: '#7a6a4a'}, head: 'none', props: ['staff']});
        talker(PZD, 'scavenger', '木を拾う男 アボス（創作）', 'pattig', spot(70, 30),
          '屋根の梁は、もうほとんど持って行かれた。残っているのは、土に埋まったものだけだ。',
          [['掘らないの？', '土手は掘らない。崩れたら生き埋めだ。それに、兵隊の骨が出てくるという話もある。'],
           ['どこへ売るの？', '川の下の村へ。木はこのあたりでは金と同じだ。']],
          {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'short', beard: 'short', tunic: '#8a7a5a', len: 'knee', belt: '#5a4028', mantle: null, head: 'none', props: ['pole']});
        talker(PZD, 'guide', '隊商の案内人 マリクー（創作）', 'palmyra_noble', spot(8, 16),
          'パルミラからここまで、草原を何日も来た。この門は、昔はパルミラの方を向いて開いていたんだ。',
          [['これから先は？', '川を下る。カルハーの方へ行くなら、ここで水を汲んでおけ。'],
           ['パルミラはどうなった？', '女王の町はローマに取られた。この廃墟を見ると、町はどれも同じ目にあうのかと思うよ。']],
          {sex: 'm', skin: '#a07656', hair: '#2a1e15', hairStyle: 'curly', beard: 'short', tunic: '#b8a07a', len: 'knee', trousers: '#5a4a3a', boots: '#3a2a1e', belt: '#2f2219', mantle: {style: 'cape', color: '#6b3836'}, head: 'none', props: []});
        talker(PZD, 'woman', '戻ってきた女 アマト（創作）', 'oasis_healer', spot(40, 102),
          '私は子どものころ、この通りに住んでいた。土手が積まれる前の日のことを、今でも覚えている。',
          [['どうして戻ってきたの？', '連れて行かれる途中で逃げたの。それから長いあいだ、川の村にいた。家がまだあるか、見に来たのよ。'],
           ['この下に何があるの？', '集まりの家よ。壁に絵があった。今は土の下。いつか誰かが見つけるかしら。']],
          {sex: 'f', skin: '#a07656', hair: '#cfc6b6', hairStyle: 'long', beard: 'none', tunic: '#cdbb98', len: 'ankle', belt: '#6a4a2a', mantle: {style: 'palla', color: '#5a4a3a'}, head: 'veil', headCol: '#d8d0c0', props: []});
        challenger({
          id: 'dura_wall', name: '廃墟の番人 オトネス（創作）', role: '捨てられたドゥーラに一人残り、城壁の記憶を守る老兵（創作の人物）', city: 'dura', sprite: 'roman_centurion', portrait: 'philosopher', rank: 'I', level: 29,
          label: '廃墟の城壁の試問', accolade: '廃墟の番人', type: '町の記録', playerType: '伝承', theme: 'シナゴーグ・塔19・パルミラ門',
          look: {sex: 'm', skin: '#9a6e4e', hair: '#d8d0c0', hairStyle: 'short', beard: 'full', tunic: '#8a4a3a', len: 'knee', belt: '#5a3a1a', armor: '#7b7d76', head: 'none', mantle: {style: 'cape', color: '#5a4a3a'}, props: ['staff']},
          intro: '通る者には、この町の記録を三つ尋ねる。町は捨てられても、記録は残る。',
          stance: 'シナゴーグの改築の年、塔19の坑道に閉じこめられた兵の数、パルミラ門の名のわけを、記録から確かめる。',
          evidence: 'イェール大学美術館はシナゴーグの年を、ジェイムズは坑道の兵の数を、ベアードは門の名のわけを伝える。',
          sources: [S12.ys, S12.sj, S12.sh],
          questions: [
            {src: 0, q: 'シナゴーグが広げられ、絵で飾られた後の段階は、アラム語の碑文によれば何年？', choices: ['244/245年', '165年', '363年'], answer: 0, hint: 'フィリップス帝の治世の2年目です。',
             explanation: 'イェール大学美術館の解説によれば、シナゴーグは後の段階で広げられ、豊かに飾られた。その年代は、アラム語の碑文によって244/245年とされる。', label: 'Yale, Synagogue', speech: '土手の下で、絵は眠っている。'},
            {src: 1, q: '塔19のまわりの坑道の戦いで、地下に閉じこめられたローマ兵は少なくとも何人？', choices: ['19人', '2人', '600人'], answer: 0, hint: '1人のサーサーン兵とともに閉じこめられました。',
             explanation: 'ジェイムズ（2011年）によれば、塔19のまわりの坑道の戦いで、少なくとも19人のローマ兵と1人のサーサーン兵が地下に閉じこめられた。', label: 'James, AJA 2011', speech: '彼らの骨は、まだ土の下にある。'},
            {src: 2, q: '西の城壁の門は、なぜ「パルミラ門」と呼ばれる？', choices: ['草原の向こうのパルミラの方を向いていたから', 'パルミラの女王が建てたから', 'パルミラから石を運んだから'], answer: 0, hint: '名をつけたのは発掘者たちです。',
             explanation: 'ベアードの解説によれば、発掘者たちがこの門を「パルミラ門」と呼んだのは、門が草原の向こうのパルミラの方を向いていたからである。', label: 'Baird, Smarthistory', speech: '門を出れば、パルミラへの道だ。'}],
          scene: {opening: '崩れた家の壁に寄りかかっていた、白い髭の老人が立ち上がった。古い鎖かたびらが、日にさらされて白く光っている。\n\n「この町の番人、オトネスだ。通る者には、この町の記録を三つ尋ねる。町は捨てられても、記録は残る。」',
            choices: [{id: 'why', label: 'どうしてここに残ったの？', reply: 'あの日、わしは川の側の見張りにいた。戻ったときには、もう誰もいなかった。', trust: 2},
              {id: 'wall', label: 'この土手は何？', reply: '城壁の下を掘られないように、わしらが積んだ。家も通りも、みな埋めた。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。集まりの家、塔の下の坑道、そして西の門だ。', trust: 1}],
            closing: '答えられたら、川を下っていくがいい。'}
        }, PZD, spot(58, 12));
        // the hook: the ground and the sand, the wall and its towers, the gate, the embankment, the ruined houses, the tombs
        // (all forms and heights: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[LZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const isL = (x, y) => pGrid[y] && pGrid[y][x] === 'L';
          const sand = St('#d2bd92'), sand2 = St('#c8b288'), steppe = St('#bba878'), stone = St('#cdb894'), stone2 = St('#bfa882'), stone3 = St('#b29a74'),
            mud = St('#ae946c'), mud2 = St('#a08660'), earth = St('#b49a70'), earth2 = St('#a88e66'), plaster = St('#e0d4b8'), dark = St('#3a2e24'), wood = St('#6a4c30'), bone = St('#e8e0cc'), scrub = St('#8a8a5a');
          // the ground, row by row; the steppe outside; the land beyond the map
          for (let y = 0; y < PH; y++) {
            e.quad([-.5, .02, y - .5], [WALL[0] - .5, .02, y - .5], [WALL[0] - .5, .02, y + .5], [-.5, .02, y + .5], y % 2 ? steppe : sand2, EA, [9, -5, y]);
            e.quad([WALL[0] - .5, .02, y - .5], [PW - .5, .02, y - .5], [PW - .5, .02, y + .5], [WALL[0] - .5, .02, y + .5], y % 2 ? sand : sand2, EA, [60, -5, y]); }
          e.quad([-250, .01, -200], [PW + 250, .01, -200], [PW + 250, .01, -.5], [-250, .01, -.5], steppe, EA, [PW / 2, -5, -60]);
          e.quad([-250, .01, PH - .5], [PW + 250, .01, PH - .5], [PW + 250, .01, PH + 200], [-250, .01, PH + 200], steppe, EA, [PW / 2, -5, PH + 60]);
          e.quad([-250, .01, -.5], [-.5, .01, -.5], [-.5, .01, PH - .5], [-250, .01, PH - .5], steppe, EA, [-60, -5, PH / 2]);
          e.quad([PW - .5, .01, -.5], [PW + 250, .01, -.5], [PW + 250, .01, PH - .5], [PW - .5, .01, PH - .5], sand2, EA, [PW + 60, -5, PH / 2]);
          for (let i = 0; i < 120; i++) { const x = 1 + hash(i, 1) * 16, z = 1 + hash(i, 2) * 127; if (!pFree(Math.round(x), Math.round(z))) continue; box(x, 0, z, .3 + hash(i, 3) * .4, .15 + hash(i, 4) * .2, .3 + hash(i, 5) * .4, scrub, EA); }
          // the wall and its towers; the Palmyrene Gate with its two towers and the passage
          for (let y = 1; y < PH - 1; y++) if (isL(WALL[0], y)) span(WALL[0] - .5, WALL[1] + .5, y - .5, y + .5, 0, 4.4 - hash(y, 9) * .5, y % 5 ? stone : stone2, ASH);
          for (const ty of TOWERS) { span(13.5, 17.5, ty - 2.5, ty + 2.5, 0, 5.0 - hash(ty, 3) * .6, stone2, ASH); for (let k = 0; k < 3; k++) box(15.5, 1.2 + k * 1.2, ty - 2.52, .3, .5, .04, dark, ASH); }
          span(GATE.x0 - .5, GATE.x1 + .5, GATE.y0 - .5, GATE.p0 - .5, 0, 5.8, stone, ASH); span(GATE.x0 - .5, GATE.x1 + .5, GATE.p1 + .5, GATE.y1 + .5, 0, 5.8, stone, ASH);
          span(GATE.x0 - .5, GATE.x1 + .5, GATE.p0 - .5, GATE.p1 + .5, 3.4, 2.4, stone2, ASH);
          for (let x = GATE.x0; x <= GATE.x1; x += 3) { box(x, 5.8, GATE.y0, .8, .5, .4, stone2, ASH); box(x, 5.8, GATE.y1, .8, .5, .4, stone2, ASH); }
          // the embankment: earth and mudbrick heaped against the wall, high at the wall and falling away to the east, slumped in places
          for (let y = 1; y < PH - 1; y++) for (let x = EMB[0]; x <= EMB[1]; x++) { if (!isL(x, y)) continue;
            const ht = Math.max(.5, 4.2 - (x - EMB[0]) * .3 - hash(x, y) * .35 - (y % 23 < 3 ? .6 : 0)); span(x - .5, x + .5, y - .5, y + .5, 0, ht, (x + y) % 3 ? earth : earth2, EA); }
          for (let i = 0; i < 60; i++) { const y = 2 + hash(i, 11) * 125, x = EMB[0] + hash(i, 12) * 12; if (y >= MAIN[0] - .5 && y <= MAIN[1] + .5) continue; box(x, Math.max(.5, 4.2 - (x - EMB[0]) * .3) - .05, y, .5, .18, .25, mud, MB); }
          // the ruined houses: walls of mudbrick on stone footings, broken to different heights, plaster here and there, fallen beams
          for (let y = 1; y < PH - 1; y++) for (let x = EMB[1] + 1; x < PW - 1; x++) { if (!isL(x, y)) continue;
            const ht = .35 + hash(x, y) * 1.6; span(x - .5, x + .5, y - .5, y + .5, 0, .35, stone3, ASH); span(x - .5, x + .5, y - .5, y + .5, .35, ht, (x * 3 + y) % 5 ? mud : mud2, MB);
            if (hash(y, x) > .86) span(x - .5, x + .5, y - .5, y + .5, .4, Math.min(ht, 1.1), plaster, PL); }
          for (let i = 0; i < 70; i++) { const x = 35 + hash(i, 21) * 62, z = 2 + hash(i, 22) * 125; if (!pFree(Math.round(x), Math.round(z))) continue;
            if (i % 3) box(x, 0, z, .9 + hash(i, 23) * 1.4, .12 + hash(i, 24) * .25, .7 + hash(i, 25) * 1.2, sand, EA); else box(x, 0, z, 2.2, .12, .14, wood, WD); }
          // the synagogue and the Christian house: the eastern rooms standing out of the embankment, with a scrap of painted plaster (estimate)
          for (const [x0, x1, y0, y1] of [SYN, CHR]) for (let y = y0; y <= y1; y++) for (let x = EMB[1] + 1; x <= x1; x++) if (isL(x, y)) {
            span(x - .5, x + .5, y - .5, y + .5, .35, 1.4 + hash(x, y) * .8, mud, MB);
            if ((x === x1) && y % 3 === 0) e.quad([x - .52, .6, y - .4], [x - .52, .6, y + .4], [x - .52, 1.4, y + .4], [x - .52, 1.4, y - .4], [St('#9a4a34'), St('#3e5a7a'), St('#c8963c')][y % 3 === 0 ? (y / 3) % 3 : 0], PL, [x - 2, 1, y]); }
          // the tombs of the necropolis outside (estimates): low mounds with dark openings
          for (const [x, y] of TOMBS) { span(x - .5, x + 2.5, y - .5, y + 1.5, 0, .7, stone3, ASH); e.quad([x + .5, .05, y + 1.52], [x + 1.5, .05, y + 1.52], [x + 1.5, .6, y + 1.52], [x + .5, .6, y + 1.52], dark, ASH, [x + 1, 0, y + 3]); }
          // a few bones and arrowheads half in the sand by the foot of tower 19 (estimate; the soldiers lay inside the mine)
          for (let i = 0; i < 6; i++) box(11 + hash(i, 31) * 2, 0, 45 + hash(i, 32) * 4, .3, .06, .08, bone, ASH);
        };
        // the crowd: a few passers-by on the main street and in the steppe (estimates)
        {
          let seed = 2562; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .35 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .28 + rnd() * .15, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[26, 11, 97, 11], [97, 12, 26, 12], [2, 12, 2, 120], [12, 120, 12, 20], [41, 15, 41, 120], [85, 120, 85, 15]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], ['staff']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city (5, 6), beside the records of the synagogue and the church
        window.mhDuraRuinsLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[6]; if (r && r[5] !== ':') C.grid[6] = r.slice(0, 5) + ':' + r.slice(6);
          (C.districtDoors = C.districtDoors || []).push({x: 5, y: 6, target: LZ, title: '廃墟の西の城壁（272年ごろ、実寸）', label: '廃墟の西の城壁へ', spawn: {x: 96, y: 11}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhDuraRuins) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhDuraRuinsLate(); } catch (err) { console.error(err); } return r; };
            f.__mhDuraRuins = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhDuraRuinsLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(LZ);
      }
    }
    /*mh-dura-ruins-end*/
