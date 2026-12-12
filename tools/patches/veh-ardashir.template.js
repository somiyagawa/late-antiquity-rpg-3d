    /*mh-veh-ardashir*/
    {
      // ===== 2026-12-12 (17): Veh-Ardashir, the south-western quarter and the southern wall, walked at 2 m a tile.
      // The round city founded by Ardashir I about AD 230 opposite Ctesiphon (Morony, "Beh-Ardašīr"; Kröger, "Ctesiphon",
      // Encyclopaedia Iranica). The Italian excavations of 1964–1975 (CRAST, Turin): the city covered about 700 ha inside a
      // wall of unbaked brick 10 m thick, made of straight stretches of about 30–35 m whose joints are hidden by elongated
      // semicircular towers, preserved to 4 m at most; the excavated quarter lies in the south-west behind the wall; a wide
      // east–west road divides it into Area 1 (south) and Area 2 (north); shops and open spaces, probably for trade, line the
      // main roads, with houses and shops behind; only the main roads are straight and meet at right angles; some houses have
      // an iwan; a kiln for glass and pottery lies north-west of the craftsmen's quarter; the first phases are open spaces with
      // wells, drains and ovens, the buildings of unbaked brick come later; the quarter is lived in from the second half of the
      // 3rd to the second half of the 5th century, over a late Parthian cemetery, and left after the 6th century because of the
      // floods of the Tigris. So the map shows the quarter as it was beginning in the mid-3rd century: much open ground, few
      // houses. The line of the wall (here the arc of a circle of 1.5 km radius, the south-west of the city), its height, the
      // widths and places of the roads, the houses, shops, kiln and brickyard are estimates.
      const VZ = 'ctesiphon_veh_sw', CTZ = OVERWORLD_ZONES.ctesiphon;
      if (CTZ && !INTERIOR_ZONES[VZ]) {
        const S2 = {
          crast: {url: 'https://www.centroscavitorino.it/?p=1531', title: 'Centro Ricerche Archeologiche e Scavi di Torino (CRAST), “Veh-Ardashir” (the Italian excavations, 1964–1975)'},
          kroger: {url: 'https://iranicaonline.org/articles/ctesiphon', title: 'J. Kröger, “Ctesiphon”, Encyclopaedia Iranica VI/4 (1993), pp. 446–448'},
          morony: {url: 'https://www.iranicaonline.org/?p=6919', title: 'M. G. Morony, “Beh-Ardašīr”, Encyclopaedia Iranica IV/1 (1989), pp. 93–94'},
          adda: {url: 'https://www.iranicaonline.org/?p=4921', title: 'W. Sundermann, “Addā”, Encyclopaedia Iranica I/5 (1983), pp. 451–452'},
          gedsh: {url: 'https://gedsh.bethmardutho.org/Kokhe', title: 'Gorgias Encyclopedic Dictionary of the Syriac Heritage, “Kokhe”'},
          simpson: {url: 'https://www.palazzomadamatorino.it/media/2023/05/simpson_2.pdf', title: 'St John Simpson, “The Ladies of Veh Ardashir”, Palazzo Madama. Studi e notizie 3/2 (2012–2013), pp. 10–15'}
        };
        const VW = 84, VH = 64, RC = 750, CX = 455.2, CZ = -572.2;   // the wall: a circle of 750 tiles (1.5 km) round a centre far to the north-east
        const sOf = (x, y) => RC - Math.hypot(x - CX, y - CZ);       // tiles inside the middle line of the wall
        const inside = (x, y) => sOf(x, y) > 4.7;                     // beyond the wall (5 tiles) and the lane along it
        const vSpecial = new Map(), VB = [];
        const vGrid = (() => {
          const g = []; for (let y = 0; y < VH; y++) { const r = []; for (let x = 0; x < VW; x++) r.push(sOf(x, y) > 2.5 ? '.' : 'L'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const spec = (x, y, kind) => { if (inside(x, y)) { set(x, y, 'L'); vSpecial.set(x + ',' + y, kind); } };
          // courtyard houses: rooms two tiles deep round an open court, one way in (all estimates)
          const house = (kind, x0, y0, x1, y1, door, h) => {
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x <= x0 + 1 || x >= x1 - 1 || y <= y0 + 1 || y >= y1 - 1) set(x, y, 'L');
            const [dx, dy, side] = door; for (const k of [0, 1]) set(dx + (side === 'n' ? 0 : 0), side === 's' ? dy - k : dy + k, '.');
            VB.push({kind, x0, y0, x1, y1, door, h});
          };
          house('house', 28, 9, 39, 18, [33, 18, 's'], 2.0);
          house('iwan', 64, 7, 75, 18, [69, 18, 's'], 2.1);
          for (const y of [9, 10, 11]) { set(68, y, 'L'); set(71, y, 'L'); }   // the side walls of its iwan (the hall between them is walked into)
          house('rising', 44, 13, 51, 19, [47, 19, 's'], 0.8);       // a house going up
          house('house', 64, 37, 73, 45, [68, 37, 'n'], 1.9);
          house('house', 74, 48, 81, 55, [77, 48, 'n'], 1.8);
          // shops on the main road (two tiles each, open to the road; estimates)
          for (const x of [18, 21, 24, 33, 36, 39, 42, 51, 54, 62, 65, 68, 71, 74, 77]) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(x + a, 27 + b, 'L'); VB.push({kind: 'shop', x0: x, y0: 27, x1: x + 1, y1: 28, face: 1}); }
          for (const x of [40, 43, 46, 49, 52, 62]) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(x + a, 34 + b, 'L'); VB.push({kind: 'shop', x0: x, y0: 34, x1: x + 1, y1: 35, face: -1}); }
          // wells with ovens beside them, the kiln in the north-west, the brickyard by the wall
          for (const [x, y] of [[24, 22], [53, 8], [78, 21], [42, 40], [52, 46], [62, 52], [72, 60]]) { spec(x, y, 'well'); spec(x + 2, y, 'oven'); }
          for (const [x, y] of [[17, 4], [18, 4], [19, 4], [17, 5], [18, 5], [19, 5], [17, 6], [18, 6], [19, 6]]) spec(x, y, 'kiln');
          spec(52, 14, 'stack'); spec(52, 15, 'stack');                  // bricks stacked for the house going up
          for (const y of [44, 46, 48, 50]) for (let x = 30; x <= 41; x++) if (inside(x, y) && inside(x, y - 1) && inside(x, y + 1)) spec(x, y, 'bricks');
          return g.map(r => r.join(''));
        })();
        const vFree = (x, y) => vGrid[y] && vGrid[y][x] === '.';
        const vScope = 'ヴェー・アルダシールの南西の街区と南の城壁を、1マス2 mで描いた推定図です。城壁の厚さ（10 m）・30〜35 mごとの直線の区間・細長い半円形の塔、東西の大通りが街区を南北に分けること、大通りぞいの店と空き地、井戸・排水溝・かまどのある初期の空き地は、トリノ考古学調査センター（CRAST）の発掘の記述によります。城壁の向きと高さ、通りの幅と位置、家・店・窯・煉瓦場の形と場所、人物はすべて推定です。住まいが広がったのは3世紀後半以後なので、この地図は町が建ちはじめた3世紀中葉の姿として、空き地を多く描いています。';
        const VZD = {id: VZ, parentZone: 'ctesiphon', parentCity: 'ctesiphon', cityNodeId: 'ctesiphon', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ヴェー・アルダシール — 南西の街区と城壁', shortTitle: 'ヴェー・アルダシール — 南西の街区と城壁', sub: '発掘の記述にもとづく推定図（1マス2 m）', badgeType: 'ヴェー・アルダシール', theme: CTZ.theme || 'mesopotamia',
          grid: vGrid, spawn: {x: 82, y: 31}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'sasanian', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#b49a74', wall2: '#a68c68', band: '#7a6248', floor: '#bba886', floor2: '#b19d7b'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '東の端から大通りに入ります。大通りの北が第2区、南が第1区。南西には厚さ10 mの城壁が斜めに走ります。東の端と北の端からクテシフォンの街の図へ戻れます。',
          siteScope: vScope, historyNote: vScope, loreKind: '発掘の記録', siteArtwork: null};
        INTERIOR_ZONES[VZ] = VZD;
        const back = () => { const C = OVERWORLD_ZONES.ctesiphon; return C && C.grid[8] && '.:U'.includes(C.grid[8][3]) ? {x: 3, y: 8} : (C ? C.spawn : {x: 3, y: 5}); };
        for (const y of [30, 31, 32, 33]) VZD.districtDoors.push({x: VW - 1, y, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '大通りを東へ、町の中心へ', get spawn() { return back(); }});
        for (const x of [58, 59, 60]) VZD.districtDoors.push({x, y: 0, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '南北の通りを北へ、町の中心へ', get spawn() { return back(); }});
        // places for records and people: the nearest open tile to (x, y), not on a door or another thing
        const used = new Set(VZD.districtDoors.map(d => d.x + ',' + d.y));
        const spot = (px, py, lane) => { let best = null, bd = 1e9;
          for (let y = 1; y < VH - 1; y++) for (let x = 1; x < VW - 1; x++) {
            if (!vFree(x, y) || used.has(x + ',' + y)) continue;
            if (lane && !(sOf(x, y) > 2.5 && sOf(x, y) <= 4.7)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => vFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const vLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(VZD, key, x, y, 'stoneblock', title, text, src, period); };
        vLore('names', spot(81, 26), '一つの町の、いくつもの名', 'イラン百科事典のモロニー（「Beh-Ardašīr」）とクレーガー（「Ctesiphon」）によれば、アルダシール1世は230年ごろ、クテシフォンの向かい、ティグリスの西岸にこの町を建てた。ペルシア語ではヴェー・アルダシール、ギリシア語では新セレウキア、シリア語ではコーヘーと呼ばれた。ユダヤ人はベー・アルダシール、ハドラシール、マーホーゼーとも呼び、キリスト教徒はベート・ハルダシール、あるいは近くのヘレニズム時代の町の名を移してサーレクと呼んだ。', S2.morony, '230年ごろの創建');
        vLore('wall', spot(34, 37, true), '厚さ10 mの日干し煉瓦の城壁', 'トリノ考古学調査センター（CRAST）の発掘によれば、ヴェー・アルダシールはおよそ700 haの町で、巨大な城壁に囲まれていた。城壁は日干し煉瓦で、厚さは10 m。円く見えるが、実際は長さ約30〜35 mのまっすぐな区間をつないだもので、つなぎ目を細長い半円形の塔が隠している。いま残る高さは最大4 m。この地図の城壁の高さ（11 m）と胸壁、門の有無、外の畑は推定。', S2.crast, '3世紀前半の創建');
        vLore('layout', spot(57, 29), '大通りと、入り組んだ家並み', 'CRASTによれば、発掘された南西の街区は、東西の広い大通りで南の第1区と北の第2区に分かれる。まっすぐで直角に交わるのは大通りだけで、ほかの家並みは不規則だった。大通りぞいには店と、おそらく商いのための空き地が並び、その奥に住まいと店が詰まっていた。一部の家にはイーワーン（前の開いた広間）があった。この地図の通りの幅と、二つの大通りの交わる場所は推定。', S2.crast, '3世紀後半〜5世紀');
        vLore('early', spot(46, 42), '井戸とかまどの空き地', 'CRASTによれば、この街区の最初の時期には、井戸・排水溝・かまどのある空き地が広がり、日干し煉瓦の建物が建ったのはそのあとだった。住まいは3世紀後半から5世紀後半まで続き、その下にはパルティア時代末の墓地があった。この地図は、町が建ちはじめた3世紀中葉の姿として、空き地を多く、家を少なく描いている。どの家がいつ建ったかは推定。', S2.crast, '3世紀後半から');
        vLore('people', spot(30, 25), 'アラム語の町', 'イラン百科事典のクレーガーによれば、クテシフォンとそのまわりに住んでいたのは主にアラム人・シリア人・アラブ人で、アラム語を話し、多くはキリスト教徒かユダヤ教徒だった。ゾロアスター教徒のペルシア人の支配層は少数だった。モロニーは、ヴェー・アルダシールを商いと手工業の町とし、裕福なユダヤ人が住み、捕囚民の長（ユダヤ人の長）の住まいがあったと記す（その時期は示していない）。', S2.kroger, 'サーサーン朝の時代');
        vLore('satrap', spot(65, 22), '碑文に名の残るサトラップ', 'モロニーによれば、シャープール1世がナクシェ・ロスタムのカアバ・イェ・ザルドシュトに刻ませた碑文（3世紀）は、「ヴェー・アルダシールのサトラップ、ラスタク」の名を挙げる。この町の名が、旅と同じ時代の碑文に出てくることになる。ラスタクの役所の場所はわかっていない。', S2.morony, '3世紀の碑文');
        vLore('mission', spot(81, 36), 'マニと、西へ向かった弟子たち', 'モロニーによれば、マニ教の文書はこの町の名を記し、マニがここに滞在したと伝える。ズンダーマンによれば、アッダーは教師パッティーグのもとで司教として、書記のマニやほかの「兄弟たち」とともにローマの支配する地へ遣わされ、アレクサンドリアまで達したと伝えられる。パッティーグは約1年後にメソポタミアのマニのもとへ戻り、その後はアッダーが宣教を率いた。派遣の年は244年から261/262年の間とする説があり、241年ごろとする説には問題が残る。', S2.adda, '3世紀中葉');
        vLore('later', spot(70, 58), 'のちの時代のコーヘー', 'のちに、この町の南西の地区コーヘー（テル・バルーダ）には東方教会の総主教座の大聖堂があった（モロニー）。ドイツの調査隊は、長い礼拝堂と二列の柱、三つに分かれた内陣をもつサーサーン朝後期の教会を掘り出している（クレーガー）。5世紀中ごろにティグリスの流れが変わって町は二つに分かれ、6世紀には洪水で衰えた（クレーガー）。この街区も6世紀ののち、ティグリスの洪水のために捨てられた（CRAST）。いずれも旅より後のこと。', S2.kroger, '5〜6世紀');
        vLore('finds', spot(22, 8), '土の中から出たもの', 'CRASTによれば、たくさんの硬貨が地層の年代を決める手がかりになった。土器には呪文を書いた鉢（呪文鉢）や、泥しょうを盛り上げて飾った大きな卵形の壺があり、ガラスは4〜5世紀のもので、イラン製・輸入品・その模倣品があった。街区の北西にはガラスと土器の窯があった。シンプソンは、ここから出た小さな玉の多くがガラス製で、径1.5 mmほどのものもあると紹介している。多くは旅より後の時代のもので、窯の年代とこの地図の窯の形は推定。', S2.crast, '4〜5世紀ほか');
        vLore('where', spot(80, 24), 'この地図について', vScope, S2.crast, '推定');
        talker(VZD, 'brick', '煉瓦作り バル・シャバ（創作）', 'pattig', spot(36, 43),
          '川の泥に刻んだ藁をまぜて、型に詰めて、日に干す。この城壁も、こうして作った煉瓦の山さ。',
          [['焼かないの？', '城壁は日干しだよ。焼くには薪がたくさんいる。焼いた煉瓦は、大事な建物にしか使わないと聞く。'],
           ['城壁はどのくらい厚いの？', '大人の歩幅で十四、五歩はある。上を荷車が通れるほどだ。']],
          {sex: 'm', skin: '#8f6446', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        talker(VZD, 'well', '水を汲む女 マルタ（創作）', 'pattig', spot(51, 44),
          '新しい町だから、まだ家より空き地のほうが多いの。でも井戸とかまどは、どこよりも先にできたわ。',
          [['この水はどこから？', '掘ればすぐ水が出るの。川が近いから。汚れた水は溝に流して、外へ出すのよ。'],
           ['何を焼いているの？', '平たいパンよ。かまどの内側の壁に貼りつけて焼くの。']],
          {sex: 'f', skin: '#a8785a', hair: '#1e140e', hairStyle: 'long', beard: 'none', tunic: '#8a6a5a', len: 'ankle', belt: '#5a3e26', mantle: {style: 'palla', color: '#5e4a3a'}, head: 'none', props: ['jar']});
        talker(VZD, 'merchant', '布商人 ヤアコーヴ（創作）', 'pattig', spot(44, 29),
          'わしらはこの町をマーホーゼーと呼ぶ。王の名をつけた町だが、住んでいるのはアラム語を話す者がほとんどだよ。',
          [['何を売っているの？', '亜麻と羊毛の布だ。上流の村から舟で来る。'],
           ['キリスト教徒もいるの？', 'いるとも。ユダヤ人も、キリスト教徒も、火を拝むペルシアの役人も、同じ大通りを歩く。']],
          {sex: 'm', skin: '#a07050', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#d8ccb0', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#4a5a7a'}, head: 'none', props: []});
        challenger({
          id: 'veh_scribe', name: 'サトラップの書記 ミフルボード（創作）', role: 'ヴェー・アルダシールのサトラップに仕える書記（創作の人物）', city: 'ctesiphon', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'I', level: 18,
          label: '新しい町の試問', accolade: 'ヴェー・アルダシールの町割り', type: '宮廷の記録', playerType: '伝承', theme: '町の創建・城壁・碑文',
          look: {sex: 'm', skin: '#a07050', hair: '#1e140e', hairStyle: 'short', beard: 'full', tunic: '#e0d6c0', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'diag', color: '#6a4a6a'}, head: 'none', props: []},
          intro: '新しい町を歩くよそ者には、少し尋ねることにしている。',
          stance: '町の創建、城壁の造り、碑文に残る名を、発掘の記述と研究の記述から確かめる。',
          evidence: 'イラン百科事典の「Ctesiphon」（クレーガー）と「Beh-Ardašīr」（モロニー）は町の創建と名、シャープール1世の碑文の記述を、トリノ考古学調査センター（CRAST）は城壁の発掘を伝える。',
          sources: [S2.morony, S2.crast],
          questions: [
            {src: 0, q: 'アルダシール1世がティグリスの西岸にこの町を建てたのは、いつごろか？', choices: ['230年ごろ', '前311年ごろ', '410年ごろ'], answer: 0, hint: 'サーサーン朝を開いた王の時代です。',
             explanation: 'モロニーとクレーガーによれば、アルダシール1世は230年ごろ、クテシフォンの向かいにこの町を建てた。ペルシア語ではヴェー・アルダシール、シリア語ではコーヘーと呼ばれた。', label: 'Morony, “Beh-Ardašīr”', speech: '先の王が、古いセレウキアの向かいに建てられたのだ。'},
            {src: 1, q: '発掘された城壁の厚さは？', choices: ['約10 m', '約3 m', '約25 m'], answer: 0, hint: '日干し煉瓦を厚く積んだ壁です。',
             explanation: 'CRASTによれば、城壁は日干し煉瓦で厚さ10 m。長さ約30〜35 mのまっすぐな区間をつなぎ、つなぎ目を細長い半円形の塔が隠している。', label: 'CRAST, “Veh-Ardashir”', speech: '煉瓦職人たちが、何年もかけて積んでいる。'},
            {src: 0, q: 'シャープール1世の碑文（カアバ・イェ・ザルドシュト）に名の出る、ヴェー・アルダシールのサトラップは？', choices: ['ラスタク', 'カルティール', 'パッティーグ'], answer: 0, hint: 'わたしの主人です。',
             explanation: 'モロニーによれば、ナクシェ・ロスタムのカアバ・イェ・ザルドシュトに刻まれたシャープール1世の碑文は、ヴェー・アルダシールのサトラップ、ラスタクの名を挙げる。', label: 'Morony, “Beh-Ardašīr”', speech: '主人の名は、王の碑文にも刻まれている。'}],
          scene: {opening: '大通りの交わる角で、書板を抱えた男がこちらを見た。\n\n「サトラップの役所の書記、ミフルボードだ。新しい町を歩くよそ者には、少し尋ねることにしている。」',
            choices: [{id: 'write', label: '何を書いているの？', reply: '区画と、そこに建った家の数だ。王の町は、まだ半分も埋まっていない。', trust: 2},
              {id: 'king', label: 'この町は誰が建てたの？', reply: '先の王アルダシール陛下だ。古いセレウキアの向かいにな。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。町の始まり、城壁、そして碑文に残る名だ。', trust: 1}],
            closing: '答えられたら、役所の地図を少し見せよう。'}
        }, VZD, spot(69, 21));
        // the hook: the ground, the wall with its towers, the fields outside, the first houses, the shops, wells, ovens,
        // drains, the kiln and the brickyard, and the city round about (the line of the wall and everything built are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[VZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, WD = h.we.wood, FO = h.we.foliage, WA = h.we.water;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = MB) => e.box(x, y0, z, w, ht, d, c, m);
          const ccw = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; a += x0 * z1 - x1 * z0; } return a < 0 ? p.slice().reverse() : p; };
          const poly = (p, y0, y1, c, m = MB) => e.prism(ccw(p), y0, y1, c, m);
          const mud = [St('#a99071'), St('#9e8668'), St('#b39b79'), St('#a48b6b')], top = St('#9a8262'), dark = St('#2c241c'), dark2 = St('#3a3026');
          const wood = St('#7a5a3a'), reed = St('#c8b07a'), water = St('#4f6a6e'), ground = St('#bda985'), ground2 = St('#b5a07c'), clay = St('#8a5a3c'), ash = St('#5a4c40');
          const fields = [St('#7d8a4c'), St('#8f9a58'), St('#a29a62'), St('#6f7d44')], greens = [St('#5f7a3e'), St('#3f5a2e')], brick = St('#b49a72'), brick2 = St('#a58a63');
          const G = VZD.grid, open = (x, y) => G[y] && G[y][x] === '.';
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .12 * s, 6), 0, 4.4 * s, wood, WD); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 4.4 * s, z], [x + Math.cos(a) * 2.0 * s, 3.7 * s, z + Math.sin(a) * 2.0 * s], [x + Math.cos(a + .3) * 2.0 * s, 3.8 * s, z + Math.sin(a + .3) * 2.0 * s], [x, 4.4 * s, z], greens[k % 2], FO, [x, 0, z]); } };
          const WH = 5.5, step = 16 / RC, phMid = Math.atan2(42.1 - CZ, 24.7 - CX);
          const P = (ph, r) => [CX + Math.cos(ph) * r, CZ + Math.sin(ph) * r];
          // the ground inside and the fields outside the wall (outside: estimates)
          e.quad([-260, -.03, -260], [340, -.03, -260], [340, -.03, 300], [-260, -.03, 300], ground, EA, [40, -5, 30]);
          // the streets were of beaten earth, not paved: the floor of the map is covered with earth, a little darker on the two
          // main roads (their widths: estimates)
          e.quad([-.5, .02, -.5], [VW - .5, .02, -.5], [VW - .5, .02, VH - .5], [-.5, .02, VH - .5], ground, EA, [40, -5, 30]);
          e.quad([10, .028, 29.5], [VW - .5, .028, 29.5], [VW - .5, .028, 33.5], [10, .028, 33.5], ground2, EA, [40, -5, 31]);
          e.quad([57.5, .028, -.5], [60.5, .028, -.5], [60.5, .028, 62], [57.5, .028, 62], ground2, EA, [59, -5, 30]);
          e.quad([CX + Math.cos(phMid - .2) * (RC + 2.4), .034, CZ + Math.sin(phMid - .2) * (RC + 2.4)], [CX + Math.cos(phMid + .2) * (RC + 2.4), .034, CZ + Math.sin(phMid + .2) * (RC + 2.4)],
            [CX + Math.cos(phMid + .2) * (RC + 11), .034, CZ + Math.sin(phMid + .2) * (RC + 11)], [CX + Math.cos(phMid - .2) * (RC + 11), .034, CZ + Math.sin(phMid - .2) * (RC + 11)], ground2, EA, [CX + Math.cos(phMid) * RC, -5, CZ + Math.sin(phMid) * RC]);
          for (let i = 0; i < 70; i++) {   // strips of fields beyond the wall, along its line
            const ph = phMid - .084 + (i % 14) * .012, r0 = RC + 11 + Math.floor(i / 14) * 18;
            const p = [[CX + Math.cos(ph) * r0, CZ + Math.sin(ph) * r0], [CX + Math.cos(ph + .011) * r0, CZ + Math.sin(ph + .011) * r0], [CX + Math.cos(ph + .011) * (r0 + 16), CZ + Math.sin(ph + .011) * (r0 + 16)], [CX + Math.cos(ph) * (r0 + 16), CZ + Math.sin(ph) * (r0 + 16)]];
            e.quad([p[0][0], .04, p[0][1]], [p[1][0], .04, p[1][1]], [p[2][0], .04, p[2][1]], [p[3][0], .04, p[3][1]], fields[Math.floor(hash(i, 3) * 4)], EA, [p[0][0], -3, p[0][1]]);
          }
          for (let i = 0; i < 40; i++) { const ph = phMid - .1 + hash(i, 7) * .2, r = RC + 14 + hash(i, 8) * 70; palm(CX + Math.cos(ph) * r, CZ + Math.sin(ph) * r, .9 + hash(i, 9) * .3); }
          // the wall: straight stretches of 16 tiles (32 m) on the circle, 5 tiles (10 m) thick, 5.5 tiles (11 m) high (height:
          // estimate); at each joint an elongated half-round tower on the outer face (its size: estimate)
          for (let k = -18; k <= 18; k++) {
            const a = phMid + k * step, b = a + step, c = mud[(k + 40) % 4];
            poly([P(a, RC + 2.5), P(b, RC + 2.5), P(b, RC - 2.5), P(a, RC - 2.5)], 0, WH, c);
            poly([P(a, RC + 2.5), P(b, RC + 2.5), P(b, RC + 1.9), P(a, RC + 1.9)], WH, WH + .7, c);    // a breastwork on the outer edge (estimate)
            // the tower at the joint a: two straight sides 2 tiles out, then a half circle of 2.4 tiles
            const t = [Math.cos(a + Math.PI / 2), Math.sin(a + Math.PI / 2)], o = [Math.cos(a), Math.sin(a)], base = P(a, RC);
            const pts = [];
            pts.push([base[0] - t[0] * 2.4, base[1] - t[1] * 2.4]);
            pts.push([base[0] - t[0] * 2.4 + o[0] * 4.5, base[1] - t[1] * 2.4 + o[1] * 4.5]);
            for (let j = 1; j < 10; j++) { const q = Math.PI * j / 10, u = -Math.cos(q) * 2.4, v = Math.sin(q) * 2.4; pts.push([base[0] + o[0] * 4.5 + t[0] * u + o[0] * v, base[1] + o[1] * 4.5 + t[1] * u + o[1] * v]); }
            pts.push([base[0] + t[0] * 2.4 + o[0] * 4.5, base[1] + t[1] * 2.4 + o[1] * 4.5]);
            pts.push([base[0] + t[0] * 2.4, base[1] + t[1] * 2.4]);
            poly(pts, 0, WH + 1.2, mud[(k + 41) % 4]);
          }
          // drains along the main roads and from the wells (estimates)
          const drain = (x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, nx = -dz / L * .07, nz = dx / L * .07;
            e.quad([x0 - nx, .05, z0 - nz], [x1 - nx, .05, z1 - nz], [x1 + nx, .05, z1 + nz], [x0 + nx, .05, z0 + nz], St('#7a6850'), EA, [x0, -1, z0]); };
          drain(20, 33.45, 83.5, 33.45); drain(60.45, 0, 60.45, 58);
          // the buildings
          for (const b of VB) {
            if (b.kind === 'shop') {
              const c = mud[Math.floor(hash(b.x0, b.y0) * 4)];
              for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) box(x, 0, y, 1.0, 1.6, 1.0, c);
              const fy = b.face > 0 ? b.y1 : b.y0, dy = b.face;
              face(b.x0 + .5, fy, 0, dy, 0, 1.25, .55, dark);                                                     // the open front
              for (const s of [0, 1]) box(b.x0 + s, 1.25, fy + dy * .9, .06, .06, .8, wood);
              box(b.x0 + .5, 1.3, fy + dy * .85, 2.1, .05, .9, [reed, St('#b5651d'), St('#d8ccb0')][Math.floor(hash(b.x0, 7) * 3)], PL);   // a shade of matting
              for (const s of [-.8, .8]) box(b.x0 + .5 + s, 0, fy + dy * 1.25, .06, 1.3, .06, wood);
              continue;
            }
            const H0 = b.h;
            for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
              if (!(G[y] && G[y][x] === 'L')) continue;
              const ht = b.kind === 'rising' ? .5 + hash(x, y) * 1.1 : H0 + ((x - b.x0) % 4 === 0 ? .05 : 0);
              box(x, 0, y, 1.0, ht, 1.0, mud[Math.floor(hash(b.x0 + x, b.y0) * 4)]);
              if (b.kind !== 'rising') { box(x, ht, y, 1.0, .08, 1.0, top, EA); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (open(x + dx, y + dy) && hash(x * 3 + dx, y * 5 + dy) < .12) face(x, y, dx, dy, ht - .8, ht - .55, .14, dark2); }
            }
            const [dx0, dy0, side] = b.door;
            if (b.kind !== 'rising') { const fy = side === 's' ? dy0 + .5 : dy0 - .5; for (const s of [-1, 1]) box(dx0 + s * .62, 0, fy - (side === 's' ? 1 : -1), .24, H0 + .25, 2.0, mud[2]); }
            if (b.kind === 'iwan') {   // the iwan: a vaulted hall at the north of the court, open to the south (size and form: estimates)
              const z0 = 8.5, z1 = 11.5, zc = 10, cxw = 69.5, hw = 1.0;
              for (const x of [68, 71]) box(x, 0, zc, 1.0, 3.0, z1 - z0, mud[1]);
              box(cxw, 2.9, zc, 4.0, .75, z1 - z0, mud[0]); box(cxw, 3.65, zc, 4.0, .08, z1 - z0, top, EA);
              for (let j = 0; j < 12; j++) { const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;   // the spandrels above the arch
                e.quad([cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z1], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z1], [cxw - Math.cos(q1) * hw, 2.95, z1], [cxw - Math.cos(q0) * hw, 2.95, z1], mud[0], MB, [cxw, 2.5, z1 - 1]); }
              for (let j = 0; j < 12; j++) { const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;   // the vault seen from below
                e.quad([cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z0], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z0], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z1], [cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z1], mud[3], MB, [cxw, 4, zc]); }
            }
            if (b.kind === 'rising') {   // a ladder of poles
              box(b.x0 + 3, 0, b.y0 + .5, .06, 2.0, .06, wood); box(b.x0 + 3.4, 0, b.y0 + .5, .06, 2.0, .06, wood);
            }
          }
          // wells, ovens, the kiln and the brickyard
          for (const [k, kind] of vSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind === 'well') {
              poly(xi(x, y, .48, 12), 0, .55, mud[1]); poly(xi(x, y, .34, 12), .55, .56, water, WA);
              for (const s of [-1, 1]) box(x + s * .5, 0, y, .08, 1.6, .08, wood); box(x, 1.6, y, 1.15, .08, .1, wood);
            } else if (kind === 'oven') {
              e.prism(xi(x, y, .38, 12), 0, .75, clay, MB); e.prism(xi(x, y, .26, 12), .75, .77, ash, EA);
              box(x, 0, y + .45, .5, .35, .3, mud[2]);
            } else if (kind === 'kiln') {
              if (!(x === 18 && y === 5)) continue;
              e.prism(xi(18, 5, 1.35, 18), 0, 1.3, clay, MB); e.prism(xi(18, 5, 1.0, 18), 1.3, 1.9, St('#7c5036'), MB); e.prism(xi(18, 5, .35, 10), 1.9, 2.05, ash, EA);
              face(18, 5, 0, 1, 0, .55, .3, dark); face(18, 5.95, 0, 1, 0, .5, .25, dark);
              for (let j = 0; j < 6; j++) e.prism(xi(16.2 + j * .3, 7.1 + (j % 2) * .25, .14, 8), 0, .32, St('#b07b50'), MB);   // pots set out to dry
            } else if (kind === 'stack') {
              for (let j = 0; j < 5; j++) box(x, j * .16, y + (j % 2) * .08, .85, .15, .7, j % 2 ? brick : brick2);
            } else if (kind === 'bricks') {
              for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) box(x - .3 + i * .6, 0, y - .32 + j * .32, .5, .12, .26, (i + j) % 2 ? brick : brick2);
            }
          }
          // the city round the quarter: low houses to the north and east, thinning out (inside the wall; estimates)
          for (let i = 0; i < 420; i++) {
            const x = -40 + hash(i, 31) * 260, zq = -150 + hash(i, 32) * 230;
            if (x > -2 && x < VW + 1 && zq > -2 && zq < VH + 1) continue;
            if (sOf(x, zq) < 8) continue;
            const w = 3 + hash(i, 33) * 6, d = 3 + hash(i, 34) * 6, ht = 1.5 + hash(i, 35) * 1.4, toward = Math.min(1, Math.max(0, ((x - 42) * .574 + (32 - zq) * .819) / 150));
            if (hash(i, 36) > .25 + .6 * toward) continue;   // fewer houses near the new quarter, more towards the centre of the city
            box(x, 0, zq, w, ht, d, mud[Math.floor(hash(i, 37) * 4)]); box(x, ht, zq, w, .08, d, top, EA);
          }
          for (let i = 0; i < 30; i++) { const x = -20 + hash(i, 41) * 200, zq = -100 + hash(i, 42) * 180; if (!(x > -2 && x < VW + 1 && zq > -2 && zq < VH + 1) && sOf(x, zq) > 8) palm(x, zq, .9); }
          for (const [x, z] of [[26, 2], [55, 4], [12, 14], [80, 4], [79, 62]]) if (G[Math.round(z)] && G[Math.round(z)][Math.round(x)] === '.') palm(x + .3, z + .3, .85);
        };
        // the crowd: walkers on the two main roads, women with jars at the wells, bakers at the ovens, brickmakers, builders
        // at the house going up, buyers before the shops (all estimates)
        {
          let seed = 171; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const taken = () => new Set([...VZD.furniture, ...VZD.npcs, ...VZD.districtDoors].map(o => o.x + ',' + o.y));
          const T = taken(), free = (x, y) => vFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'v' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: hd || 0, k: 1}); };
          for (let i = 0; i < 12; i++) { const y = 30 + Math.floor(rnd() * 4), x0 = 18 + Math.floor(rnd() * 50), x1 = x0 + 6 + Math.floor(rnd() * 12); if (x1 < VW - 2 && line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }
          for (const x of [58, 59, 60]) for (let i = 0; i < 2; i++) { const y0 = 2 + Math.floor(rnd() * 40), y1 = y0 + 5 + Math.floor(rnd() * 10); if (line(x, y0, x, y1)) add(town(pick([[], ['basket'], ['sack']])), x, y0, x, y1); }
          for (const [k, kind] of vSpecial) { const [x, y] = k.split(',').map(Number);
            if (kind === 'well' && free(x, y + 1)) add(town(['jar'], 'f'), x, y + 1, x, y + 1, 0);
            if (kind === 'oven' && free(x + 1, y)) add(town([], 'f'), x + 1, y, x + 1, y, -Math.PI / 2); }
          for (const [x, y] of [[32, 43], [35, 45], [38, 47], [40, 49]]) if (free(x, y)) add(town(['basket'], 'm'), x, y, x, y, rnd() * 6);
          for (const [x, y] of [[43, 16], [52, 17], [47, 21]]) if (free(x, y)) add(town(pick([['basket'], []]), 'm'), x, y, x, y, rnd() * 6);
          for (const b of VB) if (b.kind === 'shop' && rnd() < .5) { const y = b.face > 0 ? b.y1 + 1 : b.y0 - 1; if (free(b.x0, y)) add(town(pick([[], ['basket']])), b.x0, y, b.x0, y, b.face > 0 ? Math.PI : 0); }
          VZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a gap in the south wall of the city map (3, 9) opens this quarter
        window.mhVehLate = () => {
          const C = OVERWORLD_ZONES.ctesiphon; if (!C || VZD.__door) return; VZD.__door = true;
          const r = C.grid[9]; if (r && r[3] !== ':') C.grid[9] = r.slice(0, 3) + ':' + r.slice(4);
          (C.districtDoors = C.districtDoors || []).push({x: 3, y: 9, target: VZ, title: 'ヴェー・アルダシールの南西の街区', label: '南の城壁ぞいの街区へ入る', spawn: {x: 82, y: 31}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhVeh) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhVehLate(); } catch (err) { console.error(err); } return r; };
            f.__mhVeh = true; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhVehLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(VZ);
      }
    }
    /*mh-veh-ardashir-end*/
