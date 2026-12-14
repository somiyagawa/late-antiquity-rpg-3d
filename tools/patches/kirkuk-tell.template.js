    /*mh-kirkuk-tell*/
    {
      // ===== 2026-12-15 (30): Karka d-Beth Slokh (Kirkuk) — the foot of the tell and the bank of the Khasa, as a traveller of
      // 272–273 might have found it, walked at 2 m a tile: the river and a bridge, the quay, the lower town in blocks of
      // courtyard houses along streets named after crafts, the market by the bridge, and the steep side of the tell with a ramp
      // up to the gate of the fortress on its top.
      // From the sources (read in search results, 2026-12-15): the name (A. Harrak, GEDSH; Syriaca.org); the refoundation, the
      // five families from Istakhr, the seventy-two streets, the legend of Sardana and Sargon, Adiabene and the coming of
      // Christianity, the see and the Magi of 558 (Encyclopaedia Iranica, Bet Selok); Adda and Abzakya c. 260–261 and the form
      // Addai in the History of Karka (W. Sundermann, Encyclopaedia Iranica, Adda); twenty bishops at the beginning of the
      // Sasanian period (Encyclopaedia Iranica, Christianity); Garmekan and the list of Shapur I (Wikipedia); Arrapha and Nuzi
      // (Wikipedia; Encyclopaedia Judaica); the tell, its height and its gate (N. A. Muhammadameen, Oxford; Wikipedia; UNESCO;
      // Shafaq News); the bishops of Beth Garmai (A. Harrak, GEDSH); the persecution of 446 (Wikipedia); Baba Gurgur (Wikipedia).
      // No plan of the town of the third century is known from the sources read: the streets, the houses, the bridge, the
      // market, the ramp, the gate and the height of the tell are estimates.
      const LZ = 'kirkuk_tell', CZ = 'kirkuk';
      if (!INTERIOR_ZONES[LZ]) {
        const S12 = {
          gd: {url: 'https://gedsh.bethmardutho.org/Karka-d-Beth-Slokh', title: 'A. Harrak, “Karka d-Beth Slokh”, Gorgias Encyclopedic Dictionary of the Syriac Heritage'},
          gb: {url: 'https://gedsh.bethmardutho.org/Beth-Garmai', title: 'A. Harrak, “Beth Garmai”, Gorgias Encyclopedic Dictionary of the Syriac Heritage'},
          sy: {url: 'https://syriaca.org/place/108', title: 'Syriaca.org, “Karka d-Beth Slokh”'},
          ib: {url: 'https://www.iranicaonline.org/articles/bet-selok', title: 'Encyclopaedia Iranica, “Bēṯ Selōḵ”'},
          ia: {url: 'https://iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p', title: 'W. Sundermann, “Addā”, Encyclopaedia Iranica'},
          ic: {url: 'https://www.iranicaonline.org/?p=9762', title: 'Encyclopaedia Iranica, “Christianity” (the pre-Islamic period)'},
          gm: {url: 'https://en.wikipedia.org/wiki/Garmekan', title: 'Wikipedia, “Garmekan”'},
          ar: {url: 'https://en.wikipedia.org/wiki/Arrapha', title: 'Wikipedia, “Arrapha”'},
          nz: {url: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/nuzi', title: 'Encyclopaedia Judaica (Encyclopedia.com), “Nuzi”'},
          ox: {url: 'https://podcasts.ox.ac.uk/citadel-kirkuk-reconnaissance-and-assessment-its-archaeological-heritage-arabic', title: 'N. A. Muhammadameen, “The Citadel of Kirkuk: Reconnaissance and Assessment of Its Archaeological Heritage”, University of Oxford'},
          wc: {url: 'https://en.wikipedia.org/wiki/Kirkuk_Citadel', title: 'Wikipedia, “Kirkuk Citadel”'},
          un: {url: 'https://whc.unesco.org/en/tentativelists/6522', title: 'UNESCO World Heritage Centre, Tentative Lists, “Kirkuk Citadel”'},
          sf: {url: 'https://shafaq.com/en/Iraq/Kirkuk-s-Citadel-crumbles-Calls-grow-for-urgent-action', title: 'Shafaq News, “Kirkuk’s Citadel crumbles” (2025)'},
          hk: {url: 'https://en.wikipedia.org/wiki/History_of_Karka', title: 'Wikipedia, “History of Karka”'},
          bb: {url: 'https://en.wikipedia.org/wiki/Baba_Gurgur', title: 'Wikipedia, “Baba Gurgur”'}
        };
        const PW = 120, PH = 90, RIV = [4, 13], BRG = [44, 46], TH = 9;                                // TH: the height of the tell in tiles (18 m: estimate)
        const footX = (y) => 80 + Math.round(5 * Math.pow((y - 45) / 45, 2)), rimX = (y) => footX(y) + 14;
        const ST = [[10, 11], [22, 23], [34, 35], [44, 46], [56, 57], [68, 69], [80, 81]];
        const BRW = [[1, 9], [12, 21], [24, 33], [36, 43], [47, 55], [58, 67], [70, 79], [82, 88]];
        const BC = [[18, 30], [33, 45], [48, 60], [63, 76]];
        const MARKET = [18, 30, 36, 55], OFFICE = [63, 76, 36, 43];
        const CRAFT = {22: 'pot', 23: 'pot', 56: 'loom', 57: 'loom', 68: 'smith', 69: 'smith'};          // the streets of the potters, the weavers and the smiths (estimates)
        const HOUSES = [], ROOMS = new Set();
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push((x >= RIV[0] && x <= RIV[1] && (y < BRG[0] || y > BRG[1])) ? '~' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined && g[y][x] !== '~') g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          // the edges; the tell
          fill(0, PW - 1, 0, 0, 'L'); fill(0, PW - 1, PH - 1, PH - 1, 'L');
          for (let y = 0; y < PH; y++) { if (y < BRG[0] || y > BRG[1]) set(0, y, 'L'); fill(footX(y), PW - 1, y, y, 'L'); }
          // the courtyard houses: a front wall with a door on the street, a courtyard, a row of roofed rooms at the back
          const house = (x0, x1, y0, y1, face) => {
            for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) set(x, y, '.');
            for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); }
            const room = face === 'n' ? y1 - 1 : y0 + 1; for (let x = x0 + 1; x < x1; x++) { set(x, room, 'L'); ROOMS.add(x + ',' + room); }
            const dx = Math.floor((x0 + x1) / 2), dy = face === 'n' ? y0 : y1; set(dx, dy, '.');
            HOUSES.push({x0, x1, y0, y1, face, door: [dx, dy], street: face === 'n' ? y0 - 1 : y1 + 1}); };
          for (const [bx0, bx1] of BC) for (const [by0, by1] of BRW) {
            if (bx0 === MARKET[0] && by0 >= MARKET[2] && by1 <= MARKET[3]) continue;                     // the market square by the bridge
            if (bx0 === OFFICE[0] && by0 === OFFICE[2]) continue;                                        // the office of the province (estimate)
            const rows = by0 === 1 ? [[by0, by1, 's']] : by1 === PH - 2 ? [[by0, by1, 'n']] : [[by0, Math.floor((by0 + by1) / 2), 'n'], [Math.floor((by0 + by1) / 2) + 1, by1, 's']];
            for (const [y0, y1, face] of rows) { let x = bx0; while (x <= bx1) { let x1 = Math.min(bx1, x + 5); if (bx1 - x1 < 4) x1 = bx1; house(x, x1, y0, y1, face); x = x1 + 1; } } }
          // the office: a walled court with rooms round it and a door on the main street (estimate)
          { const [x0, x1, y0, y1] = OFFICE; fill(x0, x1, y0, y1, 'L'); fill(x0 + 2, x1 - 2, y0 + 2, y1 - 1, '.'); for (let x = x0 + 1; x < x1; x++) { ROOMS.add(x + ',' + (y0 + 1)); }
            set(Math.floor((x0 + x1) / 2), y1, '.'); set(Math.floor((x0 + x1) / 2), y1 - 1, '.'); }
          // the ramp: its foot is a door to the town on the tell
          for (let y = BRG[0]; y <= BRG[1]; y++) set(footX(y), y, '.');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'カルハー・ドゥ・ベート・スローク（今のキルクーク）の、テル（人が住み重ねた丘）のふもとと、ハーサ川の岸――川と橋、岸の道、職人の名のついた通りに中庭の家が並ぶ下の町、橋のそばの市場、テルの急な斜面と、頂の砦の門へ上る坂道――を、272〜273年に通る旅人が見たであろう姿として、1マス2 mで描いた推定図です。町の名（ハッラク『シリア語遺産百科事典』、シリアカ）、セレウコス朝の建て直し・イスタフルの五つの家族・七十二の通り・アッシリアの王の伝説・アディアベネとキリスト教の到来・558年の祭司（イラン百科事典「ベート・スローク」）、260〜261年ごろのアッダーとアブザクヤー、『歴史』の「アッダイ」の形（ズンダーマン、イラン百科事典「アッダー」）、サーサーン朝の初めの司教たち（イラン百科事典「キリスト教」）、ガルメカーンの州（ウィキペディア）、アラプハとヌジ（ウィキペディア、ユダヤ百科事典）、テルの大きさと高さと門（オックスフォード大学のムハンマダミーン、ウィキペディア、ユネスコ、シャファク・ニュース）、ベート・ガルマイの司教たち（ハッラク）、446年の迫害（ウィキペディア）、ババ・グルグル（ウィキペディア）は、示した出典によります。3世紀の町の平面図は、今回見た資料には見つかりませんでした。通り、家、橋、市場、坂道、門、テルの高さと形は、すべて推定です。テルの上の町は、町の地図のほうに描かれています。';
        const PZD = {id: LZ, parentZone: CZ, parentCity: 'kirkuk', cityNodeId: 'kirkuk', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'カルハー — テルのふもとと川辺', shortTitle: 'カルハー — テルのふもとと川辺', sub: '272年ごろの姿の推定図（1マス2 m）', badgeType: 'セレウコスの家の砦', theme: 'desert',
          grid: pGrid, spawn: {x: 16, y: 45}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#c4ab84', wall2: '#b69c76', band: '#7a5e40', floor: '#c6b08a', floor2: '#bca680'}, districtDoors: [], crowdR: 30, crowdMax: 10,
          hint: 'ハーサ川の橋の東のたもとに出ます。大通りを東へ行くと、市場を抜けて、テルの斜面の坂道のふもとに着きます。坂道を上ると、テルの上の町へ出ます。大通りの北と南には、陶工、織り手、鍛冶の通りがあります。橋を西へ渡ると、町の地図へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[LZ] = PZD;
        for (let y = BRG[0]; y <= BRG[1]; y++) PZD.districtDoors.push({x: 0, y, target: CZ, title: 'カルハーの町（略図）', label: '西へ、橋を渡って町へ', spawn: {x: 2, y: 5}});
        for (let y = BRG[0]; y <= BRG[1]; y++) PZD.districtDoors.push({x: footX(y), y, target: CZ, title: 'テルの上の町（略図）', label: '坂道を上って、テルの上へ', spawn: {x: 5, y: 3}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW - 1; x++) for (let y = BRG[0]; y <= BRG[1]; y++) used.add(x + ',' + y);          // the bridge and the main street stay open
        for (const h of HOUSES) { used.add(h.door[0] + ',' + h.door[1]); used.add(h.door[0] + ',' + h.street); used.add(h.door[0] + ',' + (h.face === 'n' ? h.door[1] + 1 : h.door[1] - 1)); }   // keep the door and the tile inside it open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            if ((!pFree(x - 1, y) && !pFree(x + 1, y)) || (!pFree(x, y - 1) && !pFree(x, y + 1))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(17, 41), 'カルハー・ドゥ・ベート・スローク', 'ハッラクの解説（『シリア語遺産百科事典』）によれば、この名は6世紀の『カルハー・ドゥ・ベート・スロークとその殉教者たちの歴史』に現れ、文字どおりには「セレウコスの家の砦」を意味する。略して「カルハー（砦）」とも「ベート・スローク（セレウコスの家）」とも呼ばれた。今のキルクーク（土地の呼び方ではカルクーク）の名は、カルフ・スロークから来ている。', S12.gd, '6世紀の記録');
        pLore('refound', spot(29, 48), 'セレウコスの町', 'イラン百科事典の「ベート・スローク」の項によれば、6世紀のシリア語の『歴史』は、町がセレウコス・ニカトルかその子アンティオコスによって建て直されたと伝える。王は城壁と宮殿を建て直し、イスタフルから名の知られた五つの家族を連れてきて住まわせ、土地とぶどう畑を与えた。ほかの土地の人々も移り住んだという。', S12.ib, '前の時代（前3世紀）');
        pLore('streets', spot(40, 24), '七十二の通り', 'イラン百科事典の「ベート・スローク」の項によれば、『歴史』は町に七十二の通りがあったと伝える。そのうち十二は名の知られた家族にちなんで名づけられ、ほかは職人の仕事にちなんで名づけられていた。この地図の陶工・織り手・鍛冶の通りの場所と家並みは推定である。', S12.ib, '前の時代（前3世紀〜）');
        pLore('legend', spot(20, 33), 'アッシリアの王の伝説', 'イラン百科事典の「ベート・スローク」の項によれば、『歴史』は、町を建てたのはアッシリアの王サルダナ（サルダナパロス）で、のちにサルゴンが宮殿を建てて「サルゴンの砦」と呼ばれた、と伝える。これは6世紀の書物が伝える町の起こりで、そのまま史実とは言えない。', S12.ib, '前の時代（伝説）');
        pLore('arrapha', spot(76, 30), 'アラプハ', 'ウィキペディアのまとめによれば、古いアラプハの町はキルクークの地にあったと考えられている。前15世紀から前14世紀の初めには、ミタンニの支配の南東の端にあった、フルリ人の小さな王国アラプハの都だった。アラプハは今の町の下にあるため、まだ発掘されていない。南西のヌジ（ヨルガン・テペ）は、このころアラプハの王国の町だった（ユダヤ百科事典）。', S12.ar, '前の時代（前2千年紀）');
        pLore('mitanni', spot(77, 58), 'テルの古い主', 'オックスフォード大学のムハンマダミーンの報告によれば、文字の資料から、このテルは中期アッシリア（ミタンニ）時代（前16〜前14世紀）にも、有力者の住まいで、地方の中心だったと見られる。ここではまだ考古学の調査の結果が得られていないが、人が住み始めたのはずっと古いと考えられている。', S12.ox, '前の時代（前16〜前14世紀）');
        pLore('tell', spot(77, 40), 'テル（人が住み重ねた丘）', 'オックスフォード大学のムハンマダミーンの報告によれば、後期オスマン時代の砦の町の跡は、ハーサ川の左岸に高さ20〜30 mでそびえる、とても大きなテル（15.8ヘクタール）の頂にある。ウィキペディアはテルの高さを40 m、ユネスコの説明はまわりの平地から約120フィートとしていて、数字は資料によって違う。この地図の斜面の高さ（18 m）と形は推定である。', S12.ox, '今に残る姿（3世紀の姿は推定）');
        pLore('khasa', spot(16, 30), 'ハーサ川', 'ユネスコの暫定リストの説明によれば、砦は丸い丘の上に建ち、ハーサ川の小さな谷を見下ろしている。シャファク・ニュースによれば、ハーサ川は雨の季節に水かさが増す。この地図の川幅、岸の形、橋は推定である。', S12.un, '今に残る姿');
        pLore('adiabene', spot(34, 37), 'アディアベネの町', 'イラン百科事典の「ベート・スローク」の項によれば、パルティアの時代、町はアディアベネの王国に含まれていた。キリスト教がここへ届いたのは2世紀だと、『歴史』は伝える。', S12.ib, '前の時代（パルティア時代）');
        pLore('garmekan', spot(70, 47), '州の名', 'ウィキペディアのまとめによれば、カルハーを都とするサーサーン朝の州ガルメカーンは、シャープール1世（在位240〜270年）のカアバ・イェ・ザルドシュトの碑文の州の一覧には出てこない。そのため、そのころはノードシーラガーンの州の一部だったと考えられている。ガルメカーンが州として初めて記録に現れるのは、ナルセフ（在位293〜302年）のパイクリーの碑文である。', S12.gm, '3世紀');
        pLore('adda', spot(39, 49), 'アッダーとアブザクヤー', 'イラン百科事典の「アッダー」の項（ズンダーマン）によれば、260〜261年ごろ、アッダーはアブザクヤーとともにカルハー・ドゥ・ベート・スローク（キルクーク）で活動した。ゲームでは、アッダーがこのあとエジプトへ行き、十年ほどのちにこの町へ戻ってくる。この戻りの旅は創作である。この地図の聴聞者の家は創作の場所である。', S12.ia, '260〜261年ごろ');
        pLore('addai', spot(44, 49), '『歴史』の「アッダイ」', 'イラン百科事典の「アッダー」の項（ズンダーマン）によれば、シリア語の『カルハー・ドゥ・ベート・スロークの歴史』は、この人の名を「アッダイ」の形で記す。ズンダーマンは、シリアの人々のよく知られたキリスト教の使徒アッダイの名に引き寄せられた形だろうと見る。マニ教の中期ペルシア語・パルティア語の文書や、コプト語、ギリシア語、ラテン語の資料では「アッダー」「アッダス」の形である。', S12.ia, '6世紀の記録');
        pLore('bishops', spot(54, 21), '司教たちの記録', 'イラン百科事典の「キリスト教」の項によれば、サーサーン朝の初めには、北のベート・ザブダイからカルハー・ドゥ・ベート・スロークを経て、南のスーシアナとメシャンまで、二十人のキリスト教の司教が記録されている。この数がどの記録によるかは、今回は確かめていない。この地図のキリスト教徒の集まる家の場所は推定である。', S12.ic, '3世紀');
        pLore('fire', spot(64, 9), '燃えつづける火（地図の外）', 'ウィキペディアのまとめによれば、「永遠の火」で知られるババ・グルグルは、アラプハ（キルクーク）の北西16 kmにあり、岩の割れ目から出る天然ガスが燃えている。モートンは、アレクサンドロスが地の裂け目から泉のように火が流れ出るのを見たというプルタルコスの話を、ここのことだとする。ただし、この結びつけは確かではない。', S12.bb, '今に伝わる火（古代の記録との結びつけは不確か）');
        pLore('martyrs', spot(52, 70), '殉教した司教たち（後の時代）', 'ハッラクの解説（『シリア語遺産百科事典』「ベート・ガルマイ」）によれば、カルハーの最初の三人の司教は、シャープール2世（在位309〜379年）の時代に生き、殉教した。ベート・ガルマイは3世紀から府主教座だった可能性もあり、その中心は町の東のシャフルギルドだったかもしれないが、府主教座とされたのが410年の教会会議であることは確かである。', S12.gb, '後の時代（4〜5世紀）');
        pLore('persecution', spot(38, 82), '446年の迫害（後の時代）', 'ウィキペディアのまとめによれば、『カルハーの歴史』は6世紀の書物で、ヤズデギルド2世のもと446年にキルクークで起きたキリスト教徒の迫害と殺害を記す。ヤズデギルド2世は貴族たちに服従を求め、キリスト教徒に禁じられた祭儀に加わるよう求めた。', S12.hk, '後の時代（446年）');
        pLore('magi', spot(70, 34), '祭司の長（後の時代）', 'イラン百科事典の「ベート・スローク」の項によれば、558年にはカルハーに祭司（ラド）と祭司たちの長がいた。カルハー・ドゥ・ベート・スロークのキリスト教の司教座は、410年からたびたび記録に現れ、ベート・ガルメーの府主教座だった。', S12.ib, '後の時代（410〜558年）');
        pLore('gate', spot(77, 52), '西の門（後の時代）', 'ユネスコの暫定リストの説明によれば、砦の西の面には四つの大きな門があり、ハーサ川を見下ろすバーブ・アル＝トゥーブだけが残っている。この門は150年あまり前のもので、尖りアーチをもつ。テルの上に今見える町並みは、主に後の時代のものである。この地図の坂道と頂の門は推定である。', S12.un, '後の時代（19世紀）');
        pLore('heritage', spot(17, 60), '暫定リスト（後の時代）', 'ウィキペディアのまとめによれば、2021年4月、42.5ヘクタールの砦の地区がユネスコの世界遺産の暫定リストに加えられた。シャファク・ニュースは2025年、手入れが行き届かず、砦が崩れかけていると伝えている。', S12.wc, '後の時代（2021〜2025年）');
        pLore('where', spot(17, 50), 'この地図について', pScope, S12.ox, '推定');
        talker(PZD, 'hearer', '昔の聴聞者 バトシャバ（創作）', 'oasis_healer', spot(38, 52),
          'アッダー？ 本当にあなたなの。十年ぶりね。この家の中庭で、あなたとアブザクヤーが書物を読んでくれた夜を覚えている。',
          [['アブザクヤーは？', 'アブザクヤーは、もうここにはいない。師とともにバビロニアへ行ったわ。'],
           ['師はどこに？', '川を下った都のあたりにおられると聞いた。でも、王が替わってから、知らせが少なくなった。']],
          {sex: 'f', skin: '#a8805e', hair: '#3a2a1c', hairStyle: 'long', beard: 'none', tunic: '#e4dccb', len: 'ankle', belt: '#7a6a4a', mantle: {style: 'palla', color: '#c8bca4'}, head: 'veil', headCol: '#ece6d8', props: ['scroll']});
        talker(PZD, 'potter', '陶工 ナルサイ（創作）', 'pattig', spot(26, 24),
          'この通りは昔から焼き物の通りだ。名前のついた通りが七十二あると、じいさんたちは言う。',
          [['七十二も？', '数えたことはないがね。家の名の通りもあれば、仕事の名の通りもある。'],
           ['何を焼くの？', '水がめと油の壺だ。川の粘土はよく締まる。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#9a7a5a', len: 'knee', trousers: '#6a5642', boots: '#3a2a1e', belt: '#3a2a1c', mantle: null, head: 'none', props: ['jar']});
        talker(PZD, 'elder', 'キリスト教徒の長老 ヨハナン（創作）', 'palmyra_noble', spot(56, 36),
          'わしらの集まりは、祖父の代からこの町にある。あなたがたの集まりとも、昔は同じ井戸で水を汲んだものだ。',
          [['仲は良いの？', '言い争いもした。だが、同じ川の水を飲む者どうしだ。'],
           ['ここに司教は？', '司教どのは東の町におられると聞く。ここには長老と執事がいるだけだ。']],
          {sex: 'm', skin: '#a07656', hair: '#d8d0c0', hairStyle: 'short', beard: 'full', tunic: '#cdbb98', len: 'ankle', belt: '#5a4028', mantle: {style: 'diag', color: '#6a5a44'}, head: 'none', props: ['staff']});
        talker(PZD, 'courier', '王の使い ミフルダード（創作）', 'pattig', spot(66, 47),
          'クテシフォンへ文を運ぶ途中だ。新しい王が立ってから、祭司たちの声が大きくなった。',
          [['新しい王？', 'バフラーム王だ。即位の知らせは、この州の隅々まで届いている。'],
           ['祭司たち？', '火の祭司の長の名は、口にしないほうがいい。あなたがたのような者は特にな。']],
          {sex: 'm', skin: '#a07656', hair: '#1a120c', hairStyle: 'curly', beard: 'short', tunic: '#7a3a3a', len: 'knee', trousers: '#c8b088', boots: '#3a2a1e', belt: '#c8a04a', mantle: {style: 'cape', color: '#3a4a6a'}, head: 'none', props: ['scroll']});
        challenger({
          id: 'karka_tell', name: 'ベート・スロークの書記 マルクー（創作）', role: '州の役所で文書を写す、年老いた書記（創作の人物）', city: 'kirkuk', sprite: 'pattig', portrait: 'philosopher', rank: 'I', level: 30,
          label: 'テルのふもとの試問', accolade: 'ベート・スロークの書記', type: '町の記録', playerType: '伝承', theme: '町の名・七十二の通り・アッダー',
          look: {sex: 'm', skin: '#9a6e4e', hair: '#cfc6b6', hairStyle: 'short', beard: 'full', tunic: '#e0d4b8', len: 'ankle', trousers: '#8a7a5a', belt: '#5a3a1a', head: 'none', mantle: {style: 'diag', color: '#4a5a6a'}, props: ['scroll']},
          intro: 'この町を通る者の名は、みな帳面に書く。書く前に、三つ尋ねる。',
          stance: '町の名の意味、『歴史』が伝える通りの数、十年前にこの町でアッダーとともに働いた人を、記録から確かめる。',
          evidence: 'ハッラクは町の名の意味を、イラン百科事典は通りの数を、ズンダーマンはアッダーの仲間の名を伝える。',
          sources: [S12.gd, S12.ib, S12.ia],
          questions: [
            {src: 0, q: 'カルハー・ドゥ・ベート・スロークという名は、文字どおりには何を意味する？', choices: ['セレウコスの家の砦', '王の新しい町', '燃える火の丘'], answer: 0, hint: '「カルハー」は砦、「ベート」は家です。',
             explanation: 'ハッラクの解説（『シリア語遺産百科事典』）によれば、この名は6世紀の『カルハー・ドゥ・ベート・スロークとその殉教者たちの歴史』に現れ、文字どおりには「セレウコスの家の砦」を意味する。', label: 'Harrak, GEDSH', speech: '名は、町より長く残る。'},
            {src: 1, q: '6世紀のシリア語の『歴史』によれば、建て直された町には通りがいくつあった？', choices: ['七十二', '十二', '三百六十五'], answer: 0, hint: '十二は、家族の名がついた通りの数です。',
             explanation: 'イラン百科事典の「ベート・スローク」の項によれば、『歴史』は、町に七十二の通りがあり、そのうち十二は名の知られた家族の名で、ほかは職人の仕事の名で呼ばれたと伝える。', label: 'Iranica, Bēṯ Selōḵ', speech: '通りの名は、住む人の名と仕事の名だ。'},
            {src: 2, q: '260〜261年ごろ、アッダーはこの町で誰とともに活動した？', choices: ['アブザクヤー', 'パッティーグ', 'ナフシャー'], answer: 0, hint: 'パッティーグはアッダーの師、ナフシャーはローマの国で導かれた人です。',
             explanation: 'イラン百科事典の「アッダー」の項（ズンダーマン）によれば、260〜261年ごろ、アッダーはアブザクヤーとともにカルハー・ドゥ・ベート・スローク（キルクーク）で活動した。', label: 'Sundermann, Iranica', speech: '十年前の帳面に、あなたの名があった。'}],
          scene: {opening: '役所の門の階段に腰かけていた年寄りの書記が、巻物から顔を上げた。指は墨で黒く、帯には葦のペンが何本も差してある。\n\n「ベート・スロークの書記、マルクーだ。この町を通る者の名は、みな帳面に書く。書く前に、三つ尋ねる。」',
            choices: [{id: 'why', label: 'どうして名を書くの？', reply: '州の決まりだ。王が替わってから、書く欄が一つ増えた。どの神を拝むか、という欄だ。', trust: 2},
              {id: 'tell', label: 'この丘は何？', reply: '昔の町の上に、また町を建て、その上にまた建てた。だから丘になった。いちばん下に誰が住んでいたかは、誰も知らん。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。町の名、通りの数、そして十年前のあなたの仲間だ。', trust: 1}],
            closing: '答えられたら、南の都への道を行くがいい。'}
        }, PZD, spot(70, 43));
        // the hook: the plain and the river, the bridge, the quay, the courtyard houses and their crafts, the market, the office,
        // the side of the tell with the ramp, and the fortress wall and the houses on its top (all forms and heights: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[LZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = MB) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const isL = (x, y) => pGrid[y] && pGrid[y][x] === 'L';
          const earth = St('#c2aa82'), earth2 = St('#b8a078'), field = St('#9c9a6a'), field2 = St('#8e8c5e'), bank = St('#8a7a5a'), quay = St('#b29c76'),
            mud = St('#b0946c'), mud2 = St('#a68a62'), mud3 = St('#bca078'), roof = St('#9a8262'), plaster = St('#e2d6bc'), dark = St('#3a2e24'),
            wood = St('#6a4c30'), wood2 = St('#5a3e26'), linen = St('#eee6d2'), wool = [St('#8a3a2a'), St('#3e5a7a'), St('#c8963c'), St('#5a6a3a')], jar = St('#b8875e'), jar2 = St('#a77856'),
            slope = St('#a88e66'), slope2 = St('#9c845e'), top = St('#b49a72'), fire = St('#e8823a'), stone = St('#bfae8a');
          // the ground: the west bank and the fields, the town (the river is the engine water sheet)
          for (let y = 0; y < PH; y++) {
            e.quad([-.5, .02, y - .5], [RIV[0] - .5, .02, y - .5], [RIV[0] - .5, .02, y + .5], [-.5, .02, y + .5], y % 2 ? field : field2, EA, [1, -5, y]);
            e.quad([RIV[1] + .5, .02, y - .5], [footX(y) - .5, .02, y - .5], [footX(y) - .5, .02, y + .5], [RIV[1] + .5, .02, y + .5], y % 2 ? earth : earth2, EA, [40, -5, y]); }
          e.quad([-300, .01, -.5], [-.5, .01, -.5], [-.5, .01, PH - .5], [-300, .01, PH - .5], field, EA, [-60, -5, PH / 2]);
          e.quad([-300, .01, -200], [PW + 200, .01, -200], [PW + 200, .01, -.5], [-300, .01, -.5], earth2, EA, [PW / 2, -5, -60]);
          e.quad([-300, .01, PH - .5], [PW + 200, .01, PH - .5], [PW + 200, .01, PH + 200], [-300, .01, PH + 200], earth2, EA, [PW / 2, -5, PH + 60]);
          for (let i = 0; i < 40; i++) { const x = -2 - hash(i, 1) * 40, z = hash(i, 2) * PH; box(x, 0, z, 1.6 + hash(i, 3) * 2, .12, 2 + hash(i, 4) * 3, i % 2 ? field2 : St('#7e8a52'), EA); }
          // the banks of the river: low earth banks (estimate)
          for (let y = 0; y < PH; y++) if (y < BRG[0] || y > BRG[1]) { span(RIV[0] - .5, RIV[0] - .1, y - .5, y + .5, -.4, .42, bank, EA); span(RIV[1] + .1, RIV[1] + .5, y - .5, y + .5, -.4, .42, bank, EA); }
          // the bridge: a timber deck on piers of stone and brick, flush with the road (estimate)
          span(RIV[0] - .5, RIV[1] + .5, BRG[0] - .5, BRG[1] + .5, -.3, .33, wood, WD);
          e.quad([RIV[0] - .5, -.32, BRG[0] - .5], [RIV[1] + .5, -.32, BRG[0] - .5], [RIV[1] + .5, -.32, BRG[1] + .5], [RIV[0] - .5, -.32, BRG[1] + .5], St('#5a7a8a'), EA, [8, -5, 45]);
          for (let x = RIV[0]; x <= RIV[1]; x++) if (x % 2 === 0) { box(x, 0, BRG[0] - .47, .9, .55, .1, wood2, WD); box(x, 0, BRG[1] + .47, .9, .55, .1, wood2, WD); }
          for (const x of [RIV[0] + 2, RIV[0] + 5, RIV[0] + 8]) for (const z of [BRG[0] - .2, BRG[1] + .2]) box(x, -1.6, z, .7, 1.3, .7, stone, ASH);
          // the quay along the east bank (estimate)
          for (let y = 0; y < PH; y++) e.quad([RIV[1] + .5, .025, y - .5], [17.5, .025, y - .5], [17.5, .025, y + .5], [RIV[1] + .5, .025, y + .5], quay, EA, [15, -5, y]);
          // the courtyard houses: mudbrick walls on low footings, flat roofs over the rooms, a parapet; doors dark on the street
          for (let y = 1; y < PH - 1; y++) for (let x = 18; x < footX(y) - 1; x++) { if (!isL(x, y)) continue;
            const room = ROOMS.has(x + ',' + y), ht = room ? 1.55 : 1.4 + hash(x, y) * .15;
            span(x - .5, x + .5, y - .5, y + .5, 0, ht, (x * 3 + y) % 7 ? mud : mud2, MB);
            if (room) span(x - .48, x + .48, y - .48, y + .48, ht, .05, roof, EA); }
          for (const hs of HOUSES) { const [dx, dy] = hs.door, zf = hs.face === 'n' ? dy - .52 : dy + .52;
            e.quad([dx - .4, .02, zf], [dx + .4, .02, zf], [dx + .4, 1.2, zf], [dx - .4, 1.2, zf], dark, MB, [dx, 1, hs.face === 'n' ? dy + 1 : dy - 1]);
            box(dx, 1.2, dy, 1.0, .3, 1.02, mud3, MB); }
          // the crafts in the courtyards of the streets named after them (estimates): kilns, looms, a smith with his hearth
          for (const hs of HOUSES) { const kind = CRAFT[hs.street]; if (!kind) continue;
            const cz = hs.face === 'n' ? hs.y0 + 1 : hs.y1 - 1, cx = (hs.x0 + hs.x1) / 2 + (hash(hs.x0, hs.y0) > .5 ? 1 : -1);
            if (!pFree(Math.round(cx), cz)) continue;
            if (kind === 'pot') { e.prism(xi(cx, cz, .45, 10), 0, .7, mud3, MB); e.prism(xi(cx, cz, .3, 10), .7, .25, mud2, MB); e.prism(xi(cx, cz, .14, 8), .95, .05, dark, PL);
              for (let k = 0; k < 3; k++) box(cx - 1.2 + k * .35, 0, cz + .3, .22, .4, .22, k % 2 ? jar : jar2, EA); }
            if (kind === 'loom') { box(cx - .6, 0, cz, .08, 1.4, .08, wood, WD); box(cx + .6, 0, cz, .08, 1.4, .08, wood, WD); box(cx, 1.36, cz, 1.3, .08, .08, wood, WD);
              e.quad([cx - .55, .2, cz + .02], [cx + .55, .2, cz + .02], [cx + .55, 1.3, cz + .02], [cx - .55, 1.3, cz + .02], wool[(hs.x0 + hs.y0) % 4], PL, [cx, 1, hs.face === 'n' ? cz - 2 : cz + 2]); }
            if (kind === 'smith') { box(cx, 0, cz, .8, .45, .6, mud2, MB); box(cx, .45, cz, .45, .06, .35, fire, PL); box(cx + .8, 0, cz, .25, .4, .2, dark, ASH); } }
          // the market by the bridge: awnings on poles, jars, baskets, bales (estimates)
          for (let i = 0; i < 14; i++) { const x = MARKET[0] + 1.5 + (i % 5) * 2.4, z = (i < 5 ? 38.5 : i < 10 ? 41 : 50) + hash(i, 7) * .6;
            if (!pFree(Math.round(x), Math.round(z))) continue;
            for (const [a, b] of [[-.7, -.5], [.7, -.5], [-.7, .5], [.7, .5]]) box(x + a, 0, z + b, .07, 1.3, .07, wood, WD);
            span(x - .85, x + .85, z - .65, z + .65, 1.3, .05, i % 3 ? linen : wool[i % 4], PL);
            box(x - .3, 0, z, .3, .45, .3, i % 2 ? jar : jar2, EA); box(x + .3, 0, z + .1, .45, .25, .35, St('#a8946a'), EA); }
          // the office of the province: higher walls, a porch of wooden posts on the main street (estimate)
          { const [x0, x1, y0, y1] = OFFICE; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (isL(x, y)) span(x - .5, x + .5, y - .5, y + .5, 1.55, .45, mud3, MB);
            for (let x = x0 + 2; x <= x1 - 2; x += 2) box(x, 0, y1 + .6, .16, 1.8, .16, wood, WD); span(x0 + 1.5, x1 - 1.5, y1 + .2, y1 + 1.1, 1.8, .08, roof, EA); }
          // the tell: its steep side from the foot to the rim, the top, a ramp cut slantwise up the side, the wall on the rim,
          // the gate at the head of the ramp, and the houses on the top seen from below
          const hAt = (x, y) => Math.max(0, Math.min(1, (x - (footX(y) - .5)) / (rimX(y) - footX(y)))) * TH;
          for (let y = -40; y < PH + 40; y++) { const f = footX(y) - .5, r = rimX(y) - .5;
            e.quad([f, .02, y - .5], [r, TH, y - .5], [r, TH, y + .5], [f, .02, y + .5], (y + 400) % 2 ? slope : slope2, EA, [r + 6, 0, y]);
            e.quad([r, TH, y - .5], [PW + 120, TH, y - .5], [PW + 120, TH, y + .5], [r, TH, y + .5], top, EA, [r + 20, TH - 5, y]); }
          { const P0 = [footX(45) + .2, 45], P1 = [rimX(30) - 1.2, 30], n = 18, w = 1.3;
            for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = P0[0] + (P1[0] - P0[0]) * a, za = P0[1] + (P1[1] - P0[1]) * a, xb = P0[0] + (P1[0] - P0[0]) * b, zb = P0[1] + (P1[1] - P0[1]) * b;
              const ha = Math.max(hAt(xa, Math.round(za)), TH * a) + .12, hb = Math.max(hAt(xb, Math.round(zb)), TH * b) + .12;
              e.quad([xa, ha, za - w], [xb, hb, zb - w], [xb, hb, zb + w], [xa, ha, za + w], St('#c8b28a'), EA, [xa + 3, ha - 2, za]);
              e.quad([xa, ha, za + w], [xb, hb, zb + w], [xb, hb + .55, zb + w], [xa, ha + .55, za + w], mud2, MB, [xa, ha, za]); } }
          for (let y = -40; y < PH + 40; y++) { const r = rimX(y); if (Math.abs(y - 30) <= 2) continue; span(r - .5, r + .3, y - .5, y + .5, TH, 2.2 + (y % 9 === 0 ? .8 : 0), y % 9 === 0 ? mud3 : mud, MB); }
          { const r = rimX(30); span(r - 1.5, r + 1.5, 26.5, 28, TH, 3.4, mud3, MB); span(r - 1.5, r + 1.5, 32, 33.5, TH, 3.4, mud3, MB); span(r - 1.5, r + 1.5, 28, 32, TH + 2.4, 1.0, mud3, MB);
            e.quad([r - 1.52, TH, 28.4], [r - 1.52, TH, 31.6], [r - 1.52, TH + 2.3, 31.6], [r - 1.52, TH + 2.3, 28.4], dark, MB, [r + 2, TH + 1, 30]); }
          for (let i = 0; i < 70; i++) { const y = -30 + hash(i, 41) * (PH + 60), x = rimX(Math.round(y)) + 2 + hash(i, 42) * 22;
            box(x, TH, y, 1.6 + hash(i, 43) * 2.2, 1.2 + hash(i, 44) * 1.6, 1.6 + hash(i, 45) * 2.2, i % 4 ? mud : plaster, MB); }
          span(rimX(50) + 8, rimX(50) + 20, 44, 58, TH, 3.2, mud3, MB);                                       // a great house on the top: the palace of the legend (estimate)
        };
        // the crowd: people on the bridge, the quay, the main street and the craft streets (estimates)
        {
          let seed = 2723; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .28 + rnd() * .15, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[2, 44, 76, 44], [76, 46, 2, 46], [15, 2, 15, 87], [16, 87, 16, 2], [20, 22, 76, 22], [76, 23, 20, 23], [20, 56, 76, 56], [76, 69, 20, 69], [32, 2, 32, 87], [61, 87, 61, 2], [78, 5, 78, 85]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], ['staff']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the town (2, 4), by the bridge over the river
        window.mhKirkukTellLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[4]; if (r && r[2] !== ':') C.grid[4] = r.slice(0, 2) + ':' + r.slice(3);
          (C.districtDoors = C.districtDoors || []).push({x: 2, y: 4, target: LZ, title: 'テルのふもとと川辺（272年ごろ、実寸）', label: 'テルのふもとと川辺へ', spawn: {x: 16, y: 45}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhKirkukTell) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhKirkukTellLate(); } catch (err) { console.error(err); } return r; };
            f.__mhKirkukTell = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhKirkukTellLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(LZ);
      }
    }
    /*mh-kirkuk-tell-end*/
