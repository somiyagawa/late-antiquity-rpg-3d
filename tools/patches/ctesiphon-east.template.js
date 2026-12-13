    /*mh-ctesiphon-east*/
    {
      // ===== 2026-12-13 (18): the east bank of Ctesiphon — the landing on the Tigris and the river gate of the city wall,
      // walked at 2 m a tile. From the sources (read in the search results of the Encyclopaedia Iranica and the Metropolitan
      // Museum, 2026-12-13): Strabo (16.1.16) says the Arsacids founded Ctesiphon as a camp for their troops so as not to
      // quarter them in Greek Seleucia, Pliny (NH 6.122) that it was founded to draw people away from Seleucia; it was the
      // winter residence of the Arsacid kings from Mithradates I to 224; according to Ammianus (23.6.23) the city was enlarged
      // by immigration under Pacorus I about 39 BC and the same king built the walls (other sources put the walls somewhat
      // later); Trajan took the city in 116, Septimius Severus in 198 after hard fighting, sacked it and carried off part of
      // the people (Dio 75.9), and after the Romans withdrew the walls were rebuilt; Parthian Ctesiphon is tentatively placed
      // on the east bank opposite Seleucia, several km north of the Ayvān-e Kesrā, at a site now cut by a loop of the Tigris
      // and not yet systematically explored (all Kröger, "Ctesiphon"); Ardashir I was crowned in the city in 226 (the Met,
      // "Ctesiphon"). Nothing is known of the line, thickness, height, towers or gates of the wall, of the river front or of
      // a landing there: the shore, the width of the river (about 200 m), the wall (sun-dried brick after the excavated wall
      // of Veh-Ardashir, 10 m thick, 10 m high), its towers and gate, the jetties, sheds, houses, boats and people are
      // estimates. The ferry crosses to the existing landing on the west bank (v13_ctes_river).
      const EZ = 'ctesiphon_east_bank', CTZ = OVERWORLD_ZONES.ctesiphon;
      if (CTZ && !INTERIOR_ZONES[EZ]) {
        const S3 = {
          kroger: {url: 'https://iranicaonline.org/articles/ctesiphon', title: 'J. Kröger, “Ctesiphon”, Encyclopaedia Iranica VI/4 (1993), pp. 446–448'},
          met: {url: 'https://www.metmuseum.org/essays/ctesiphon', title: 'The Metropolitan Museum of Art, “Ctesiphon” (essay, Heilbrunn Timeline of Art History)'}
        };
        const EW = 84, EH = 60;
        const shore = (y) => 17.5 + Math.sin(y * .13) * 1.6 + Math.sin(y * .37 + 1) * .6;   // the water's edge (estimate)
        const WX0 = 40, WX1 = 44, WH = 5, GATE = [27, 30];   // the wall 5 tiles (10 m) thick and high; the passage of the gate 4 tiles (8 m) wide (estimates)
        const TOWERS = [7, 21, 37, 52];                        // towers on the river face (their places and size: estimates)
        const eSpecial = new Map(), EB = [];
        const eGrid = (() => {
          const g = [];
          for (let y = 0; y < EH; y++) { const r = []; for (let x = 0; x < EW; x++) r.push(x < shore(y) ? '~' : (x >= WX0 && x <= WX1 && !(y >= GATE[0] && y <= GATE[1])) ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          // two timber jetties: the ferry in the middle, the cargo boats to the north (estimates)
          for (let x = 8; x < 22; x++) for (const y of [28, 29]) if (g[y][x] === '~') set(x, y, '.');
          for (let x = 11; x < 22; x++) for (const y of [13, 14]) if (g[y][x] === '~') set(x, y, '.');
          // the towers on the outer face and the two towers of the gate
          for (const t of TOWERS) for (let y = t - 1; y <= t + 1; y++) for (const x of [38, 39]) set(x, y, 'L');
          for (const y0 of [24, 31]) for (let y = y0; y <= y0 + 2; y++) for (const x of [37, 38, 39]) set(x, y, 'L');
          // two long sheds open to the river (estimates)
          for (let y = 3; y <= 11; y++) for (let x = 30; x <= 35; x++) set(x, y, 'L');
          for (let y = 41; y <= 51; y++) for (let x = 30; x <= 35; x++) set(x, y, 'L');
          EB.push({kind: 'shed', x0: 30, y0: 3, x1: 35, y1: 11}, {kind: 'shed', x0: 30, y0: 41, x1: 35, y1: 51});
          // goods on the landing: jars, sacks, bales and timber (estimates)
          const spec = (x, y, kind) => { if (g[y] && g[y][x] === '.') { set(x, y, 'L'); eSpecial.set(x + ',' + y, kind); } };
          for (const [x, y, k] of [[23, 11, 'jars'], [24, 11, 'jars'], [23, 16, 'sacks'], [24, 16, 'sacks'], [25, 17, 'bales'], [28, 5, 'jars'], [28, 9, 'sacks'],
                                   [28, 44, 'bales'], [28, 48, 'jars'], [28, 49, 'jars'], [25, 38, 'timber'], [26, 38, 'timber'], [35, 22, 'sacks'], [35, 35, 'jars']]) spec(x, y, k);
          // courtyard houses inside the wall, rooms two tiles deep round an open court, one way in (estimates)
          const house = (x0, y0, x1, y1, door, h) => {
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x <= x0 + 1 || x >= x1 - 1 || y <= y0 + 1 || y >= y1 - 1) set(x, y, 'L');
            const [dx, dy, side] = door; for (const k of [0, 1]) set(dx, side === 's' ? dy - k : dy + k, '.');
            EB.push({kind: 'house', x0, y0, x1, y1, door, h});
          };
          house(48, 14, 58, 24, [53, 24, 's'], 2.1); house(61, 16, 71, 24, [66, 24, 's'], 1.9); house(74, 13, 82, 24, [78, 24, 's'], 2.2);
          house(48, 33, 57, 42, [52, 33, 'n'], 2.0); house(60, 33, 70, 44, [65, 33, 'n'], 2.3); house(73, 33, 82, 41, [77, 33, 'n'], 1.9);
          house(48, 2, 56, 10, [52, 10, 's'], 1.8); house(62, 47, 72, 56, [67, 47, 'n'], 2.0);
          spec(60, 49, 'well'); spec(58, 49, 'oven'); spec(76, 48, 'well');
          return g.map(r => r.join(''));
        })();
        const eFree = (x, y) => eGrid[y] && eGrid[y][x] === '.';
        const eScope = 'クテシフォン東岸のティグリスの荷揚げ場と、川の門のある城壁を、1マス2 mで描いた推定図です。パルティアの王パコロス1世が城壁を築いたこと（アンミアヌス・マルケリヌス）、198年にセプティミウス・セウェルスが町を攻め落とし、そのあと城壁が築き直されたこと（クレーガー）は史料によります。パルティア時代の市街はまだ系統的に調べられていないため、川岸の線、川幅（約200 m）、城壁の厚さ（10 m）と高さ、塔と門の形と間隔、桟橋・倉・家の形と場所、舟の数、人物はすべて推定です。城壁を日干し煉瓦で描いたのも、対岸のヴェー・アルダシールの城壁（発掘で日干し煉瓦と分かっている）にならった推定です。';
        // the boats: moored at the jetties, the ferry going to the far bank and back, boats going up and down the river (estimates)
        const fleet = [
          {id: 'e0', x: 15.2, z: 11.75, h: 0, len: 6, kind: 'river', sail: 'furled', col: '#6b5a44'},
          {id: 'e1', x: 16.4, z: 15.25, h: Math.PI, len: 5.4, kind: 'river', sail: 'furled', col: '#5a4636'},
          {id: 'e2', x: 13.0, z: 27.15, h: 0, len: 3.2, kind: 'boat', sail: 'none', col: '#7a5a3a'},
          {id: 'e3', len: 3.6, kind: 'boat', sail: 'none', col: '#6b5a44', path: [[7.0, 28.5], [-20, 26.5], [-60, 24.5], [-90, 24]], v: .32, ph: .15},
          {id: 'e4', len: 6.5, kind: 'river', sail: 'none', col: '#5a4636', path: [[4, -80], [5, 20], [3.5, 140]], v: .45, ph: .35},
          {id: 'e5', len: 7.2, kind: 'river', sail: 'set', col: '#6b5a44', top: '#d8cdb4', path: [[-48, 150], [-44, 30], [-50, -90]], v: .4, ph: .7},
          {id: 'e6', len: 3, kind: 'boat', sail: 'none', col: '#7a3b2a', path: [[-25, 130], [-22, 40], [-30, -70]], v: .55, ph: .1}];
        const EZD = {id: EZ, parentZone: 'ctesiphon', parentCity: 'ctesiphon', cityNodeId: 'ctesiphon', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'クテシフォン — 東岸の荷揚げ場と城壁', shortTitle: 'クテシフォン — 東岸の荷揚げ場と城壁', sub: '史料の記述にもとづく推定図（1マス2 m）', badgeType: 'クテシフォン東岸', theme: CTZ.theme || 'mesopotamia',
          grid: eGrid, spawn: {x: 82, y: 28}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'sasanian', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#b49a74', wall2: '#a68c68', band: '#7a6248', floor: '#bba886', floor2: '#b19d7b'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          seaSheet: {level: -.05, depthPerTile: .07, extend: 420, colors: {shallow: '#8c8a66', deep: '#4f665c', foam: .25}}, fleet,
          hint: '東の端（町の通り）から入ります。西へ進むと川の門をくぐって荷揚げ場に出ます。真ん中の桟橋の先から、渡し舟で西岸の荷揚げ場へ渡れます。東の端からクテシフォンの街の図へ戻れます。',
          siteScope: eScope, historyNote: eScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[EZ] = EZD;
        const back = () => { const C = OVERWORLD_ZONES.ctesiphon; return C && C.grid[9] && C.grid[9][11] && !'RW#~LFBCTHM'.includes(C.grid[9][11]) ? {x: 11, y: 9} : (C ? C.spawn : {x: 11, y: 5}); };
        for (const y of [27, 28, 29, 30]) EZD.districtDoors.push({x: EW - 1, y, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '町の通りを東へ、町の中心へ', get spawn() { return back(); }});
        for (const y of [28, 29]) EZD.districtDoors.push({x: 8, y, target: 'v13_ctes_river', title: 'ティグリスの荷揚げ場', label: '渡し舟で西岸の荷揚げ場へ', spawn: {x: 11, y: 5}});
        // places for records and people: the nearest open tile to (x, y), not on a door or another thing
        const used = new Set(EZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let y = GATE[0]; y <= GATE[1]; y++) for (let x = WX0; x <= WX1; x++) used.add(x + ',' + y);   // the passage of the gate stays open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < EH - 1; y++) for (let x = 1; x < EW - 1; x++) {
            if (!eFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => eFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const eLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(EZD, key, x, y, 'stoneblock', title, text, src, period); };
        eLore('origin', spot(26, 25), '兵の宿営から、王の冬の都へ', 'イラン百科事典のクレーガー（「Ctesiphon」）によれば、ストラボン（16.1.16）は、アルサケス朝の王たちがギリシア人の町セレウキアに兵を入れるのをよしとせず、その向かいに軍の宿営としてクテシフォンを建てたと伝える。一方プリニウス（『博物誌』6.122）は、セレウキアから住民を引き離すために建てたと記す。ミトラダテス1世（前171〜138年ごろ）から224年まで、ここはアルサケス朝の王の冬の住まいだった。', S3.kroger, '前2世紀〜後3世紀');
        eLore('pacorus', spot(36, 20), 'パコロスの城壁', 'クレーガーによれば、アンミアヌス・マルケリヌス（23.6.23）は、前39年ごろパコロス1世のもとで移り住む人々によって町が大きくなり、同じ王が城壁を築いたと伝える。ただし、城壁はもう少しあとに築かれたとする史料もある。この地図の城壁の厚さ・高さ・塔・門の形は推定である。', S3.kroger, '前1世紀');
        eLore('severus', spot(36, 36), '三度目の陥落と、積み直された壁', 'クレーガーによれば、ローマ人はくり返しこの町を取った。トラヤヌスは116年に町を取り、セプティミウス・セウェルスは198年、激しい戦いののちに町を攻め落として略奪し、住民の一部を強制的に連れ去った（カッシウス・ディオ 75.9）。これが三度目の陥落である。ローマ軍が退いたあと、城壁は築き直された。アッダーが旅をした3世紀中葉は、この積み直しから60年ほどのちにあたる。', S3.kroger, '116〜198年');
        eLore('coronation', spot(60, 26), 'アルダシールの戴冠', 'メトロポリタン美術館の解説によれば、224年にアルタバヌス（4世とも5世とも数える）が敗れてクテシフォンのパルティア支配は終わり、サーサーン朝の王アルダシール1世が226年にこの町で戴冠した。町はサーサーン朝の都・戴冠の町となり、ティグリスの両岸に市街と郊外の広がる大都市になった。', S3.met, '224〜226年');
        eLore('lost', spot(24, 50), 'まだ掘られていない町', 'クレーガーによれば、パルティア時代のクテシフォンは、セレウキアの向かいのティグリス東岸、ターク・イ・キスラー（アイヴァーネ・キスラー）から数km北の、いまは川の屈曲に二分された場所にあったと推定されているが、系統的な調査はまだない。だから、この川岸と城壁の姿は史料の記述をもとにした推定である。', S3.kroger, '現代の調査');
        eLore('where', spot(80, 25), 'この地図について', eScope, S3.kroger, '推定');
        talker(EZD, 'ferry', '渡し守 ザビーナー（創作）', 'pattig', spot(14, 29),
          '向こうに見える壁がヴェー・アルダシールだ。先の王が建てた新しい町さ。渡るなら乗っていきな。',
          [['どこから来た舟が多い？', '上流の村からは、皮を張った丸い舟が来る。ユーフラテスからは、王の運河を通って来る舟もある。'],
           ['川の流れは速い？', '春の増水のころは速い。いまは穏やかだ。それでも舳先を少し上流に向けて漕ぐんだよ。']],
          {sex: 'm', skin: '#8f6446', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: []});
        talker(EZD, 'porter', '荷担ぎ ハニナ（創作）', 'pattig', spot(26, 14),
          'この壁は、ローマ人に破られたあとで積み直したものだと、じいさんから聞いたよ。',
          [['ローマ人が来たの？', 'じいさんが子どものころだ。セウェルスという皇帝が攻めてきて、町を荒らし、大勢を連れていったそうだ。'],
           ['何を運んでいるの？', '大麦と、なつめやしと、上流の羊毛さ。王の町だから、荷はいつも多い。']],
          {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'short', tunic: '#b8a07a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['sack']});
        talker(EZD, 'quffa', '皮舟の舟乗り アッバー（創作）', 'pattig', spot(21, 41),
          'この丸い舟は、上流で柳の枝を編んで、皮を張ったものさ。',
          [['帰りはどうするの？', '舟はここでばらして売る。皮だけ驢馬に積んで、歩いて上流へ帰るんだ。'],
           ['何を積んできたの？', '酒の壺だ。上流の村から、下の町へ運ぶ。']],
          {sex: 'm', skin: '#a07050', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#8a7a5a', len: 'knee', belt: '#4a3020', mantle: null, head: 'none', props: []});
        challenger({
          id: 'ctes_gate', name: '川の門の番兵長 ヴァフマン（創作）', role: 'クテシフォンの川の門を守る番兵の長（創作の人物）', city: 'ctesiphon', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'I', level: 19,
          label: 'クテシフォンの城壁の試問', accolade: 'クテシフォンの城壁', type: '宮廷の記録', playerType: '伝承', theme: '城壁を築いた王・破った皇帝・戴冠',
          look: {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'full', tunic: '#8a5a3a', len: 'knee', belt: '#3a2a1e', mantle: {style: 'cape', color: '#3e4a5a'}, boots: '#3a2a1e', head: 'none', props: []},
          intro: '舟で着いたよそ者には、少し尋ねることにしている。',
          stance: '城壁を築いた王、城壁を破ったローマの皇帝、サーサーン朝の戴冠を、研究の記述から確かめる。',
          evidence: 'イラン百科事典の「Ctesiphon」（クレーガー）は町の起こりと城壁、ローマ人による陥落を、メトロポリタン美術館の解説はアルダシール1世の戴冠を伝える。',
          sources: [S3.kroger, S3.met],
          questions: [
            {src: 0, q: 'アンミアヌス・マルケリヌスによれば、クテシフォンに城壁を築いたのはどの王か？', choices: ['パルティアの王パコロス1世', 'サーサーン朝のアルダシール1世', 'セレウコス1世'], answer: 0, hint: 'アルサケス朝の王で、前1世紀に町を大きくしました。',
             explanation: 'クレーガーによれば、アンミアヌス・マルケリヌス（23.6.23）は、前39年ごろパコロス1世のもとで移り住む人々によって町が大きくなり、同じ王が城壁を築いたと伝える。もっとのちに築かれたとする史料もある。', label: 'Kröger, “Ctesiphon”', speech: 'この壁の始まりは、アルサケス家の王の時代だと聞く。'},
            {src: 0, q: '198年、激しい戦いののちにクテシフォンを攻め落とし、住民の一部を連れ去ったローマの皇帝は？', choices: ['セプティミウス・セウェルス', 'トラヤヌス', 'ハドリアヌス'], answer: 0, hint: 'アッダーの時代より60年あまり前のことです。',
             explanation: 'クレーガーによれば、セプティミウス・セウェルスは激しい戦いののちクテシフォンを攻め落として略奪し、住民の一部を強制的に移した（カッシウス・ディオ 75.9）。ローマ軍が退いたあと、城壁は築き直された。トラヤヌスがこの町を取ったのは116年。', label: 'Kröger, “Ctesiphon”', speech: '祖父たちの代に、ローマの皇帝がこの壁を破った。'},
            {src: 1, q: 'サーサーン朝のアルダシール1世がクテシフォンで戴冠したのは何年か？', choices: ['226年', '198年', '116年'], answer: 0, hint: 'パルティアの最後の王が敗れた2年後です。',
             explanation: 'メトロポリタン美術館の解説によれば、224年にアルタバヌスが敗れてクテシフォンのパルティア支配は終わり、サーサーン朝の王アルダシール1世が226年にこの町で戴冠した。', label: 'The Met, “Ctesiphon”', speech: '先の王アルダシール陛下は、この町で冠を受けられた。'}],
          scene: {opening: '川の門の陰で、番兵の外套をまとった男がこちらを見下ろした。\n\n「川の門の番兵長、ヴァフマンだ。舟で着いたよそ者には、少し尋ねることにしている。」',
            choices: [{id: 'wall', label: 'この壁はいつからあるの？', reply: 'アルサケス家の王の時代からだ。ローマ人に破られて、積み直した。', trust: 2},
              {id: 'river', label: '舟はどこから来るの？', reply: '上流からも、下流の海からも来る。王の運河を通って、ユーフラテスからも。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。壁を築いた王、壁を破った皇帝、そしていまの王家の始まりだ。', trust: 1}],
            closing: '答えられたら、門を通してやろう。'}
        }, EZD, spot(33, 23));
        // the hook: the ground, the silt of the bank, the jetties, sheds and goods, the wall with its towers and the river gate,
        // the houses inside, the round hide boats and a raft at the bank, and the far bank with the wall of Veh-Ardashir
        // (everything built, and the width of the river, are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[EZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, WD = h.we.wood, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = MB) => e.box(x, y0, z, w, ht, d, c, m);
          const ccw = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; a += x0 * z1 - x1 * z0; } return a < 0 ? p.slice().reverse() : p; };
          const poly = (p, y0, y1, c, m = MB) => e.prism(ccw(p), y0, y1, c, m);
          const mud = [St('#a99071'), St('#9e8668'), St('#b39b79'), St('#a48b6b')], top = St('#9a8262'), dark = St('#2c241c'), dark2 = St('#3a3026');
          const wood = St('#7a5a3a'), wood2 = St('#6a4c30'), reed = St('#c8b07a'), reedG = St('#8a9a5a'), ground = St('#bda985'), ground2 = St('#b5a07c');
          const silt = St('#9c8e70'), siltWet = St('#857a60'), hide = St('#8a6a48'), hide2 = St('#6f5238'), clay = St('#8a5a3c'), ash = St('#5a4c40'), water = St('#4f6a6e');
          const jarC = [St('#b8875e'), St('#a77856'), St('#c09468')], sackC = [St('#cbb88f'), St('#bfa97e'), St('#d4c49c')];
          const G = EZD.grid, open = (x, y) => G[y] && G[y][x] === '.';
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .12 * s, 6), 0, 4.4 * s, wood, WD); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 4.4 * s, z], [x + Math.cos(a) * 2.0 * s, 3.7 * s, z + Math.sin(a) * 2.0 * s], [x + Math.cos(a + .3) * 2.0 * s, 3.8 * s, z + Math.sin(a + .3) * 2.0 * s], [x, 4.45 * s, z], St(k % 2 ? '#5f7a3e' : '#4a6a32'), FO, [x, 3, z]); } };
          // the ground beyond the map to the north, south and east (the river beyond the map is the engine's water sheet)
          e.quad([EW - .5, -.03, -300], [420, -.03, -300], [420, -.03, 360], [EW - .5, -.03, 360], ground, EA, [200, -5, 30]);
          e.quad([19.5, -.03, -300], [EW - .5, -.03, -300], [EW - .5, -.03, -.5], [19.5, -.03, -.5], ground, EA, [50, -5, -150]);
          e.quad([19.5, -.03, EH - .5], [EW - .5, -.03, EH - .5], [EW - .5, -.03, 360], [19.5, -.03, 360], ground, EA, [50, -5, 200]);
          for (const zz0 of [-300, EH - .5]) {   // the silt of the bank beyond the map, sloping under the water
            const z1 = zz0 === -300 ? -.5 : 360;
            e.quad([18.0, -.12, zz0], [19.5, -.03, zz0], [19.5, -.03, z1], [18.0, -.12, z1], siltWet, EA, [19, -5, (zz0 + z1) / 2]);
          }
          // the ground of the map: beaten earth from the water's edge, the silt of the bank darker, a slope under the water
          for (let y = 0; y < EH; y++) {
            const xb = Math.ceil(shore(y));
            e.quad([xb - .5, .02, y - .5], [EW - .5, .02, y - .5], [EW - .5, .02, y + .5], [xb - .5, .02, y + .5], y % 2 ? ground : ground2.map(v => v * 1.01), EA, [40, -5, y]);
            e.quad([xb - .5, .026, y - .5], [xb + 2.5 + hash(y, 1) * .8, .026, y - .5], [xb + 2.5 + hash(y + 1, 1) * .8, .026, y + .5], [xb - .5, .026, y + .5], siltWet, EA, [xb, -5, y]);
            e.quad([xb - 1.5, -.13, y - .5], [xb - .5, .021, y - .5], [xb - .5, .021, y + .5], [xb - 1.5, -.13, y + .5], silt, EA, [xb - 1, -5, y]);
          }
          // the street through the gate and the lane along the inside of the wall, a little darker (widths: estimates)
          e.quad([WX0 - .5, .03, GATE[0] - .5], [EW - .5, .03, GATE[0] - .5], [EW - .5, .03, GATE[1] + .5], [WX0 - .5, .03, GATE[1] + .5], ground2, EA, [60, -5, 28]);
          e.quad([WX1 + .5, .028, -.5], [WX1 + 2.5, .028, -.5], [WX1 + 2.5, .028, EH - .5], [WX1 + .5, .028, EH - .5], ground2, EA, [46, -5, 30]);
          e.quad([24, .028, GATE[0] - .5], [WX0 - .5, .028, GATE[0] - .5], [WX0 - .5, .028, GATE[1] + .5], [24, .028, GATE[1] + .5], ground2, EA, [32, -5, 28]);
          // the wall: 5 tiles thick, 5 high (estimates), a breastwork with merlons on the river face
          const xc = (WX0 + WX1) / 2, wl = WX1 - WX0 + 1;
          for (const [y0, y1] of [[-.5, GATE[0] - .5], [GATE[1] + .5, EH - .5]]) {
            for (let y = y0; y < y1 - .01; y += 6) {   // in stretches, so that the courses do not look like one block
              const y2 = Math.min(y1, y + 6), c = mud[Math.floor(hash(y, 3) * 4)];
              box(xc, 0, (y + y2) / 2, wl, WH, y2 - y, c);
              box(xc, WH, (y + y2) / 2, wl, .06, y2 - y, top, EA);
              box(xc, WH * .45, (y + y2) / 2, wl + .04, .12, y2 - y, mud[(Math.floor(hash(y, 3) * 4) + 1) % 4]);   // a course of a darker brick (estimate)
            }
            for (let y = y0 + .3; y < y1 - .3; y += 1) box(WX0 - .25, WH, y, .5, (Math.round(y) % 2) ? .7 : .45, .55, mud[2]);
            box(WX1 + .2, WH, (y0 + y1) / 2, .4, .45, y1 - y0, mud[1]);
          }
          // the beyond: the wall goes on past both ends of the map
          box(xc, 0, -60.5, wl, WH, 120, mud[0]); box(xc, 0, EH + 59.5, wl, WH, 120, mud[3]);
          for (const zt of [-14, -28, -42, -56, -70, -84, -98, EH + 7, EH + 21, EH + 35, EH + 49, EH + 63, EH + 77, EH + 91]) box(WX0 - 1.5, 0, zt, 2, WH + 1.1, 3, mud[2]);
          // the towers on the river face and the two towers of the gate (estimates)
          for (const t of TOWERS) { box(WX0 - 1.5, 0, t, 2, WH + 1.1, 3, mud[(t % 3) + 1]); box(WX0 - 1.5, WH + 1.1, t, 2, .06, 3, top, EA);
            for (const dz of [-1.2, 0, 1.2]) box(WX0 - 2.4, WH + 1.1, t + dz, .3, .55, .5, mud[2]); }
          for (const yc of [25, 32]) { box(38, 0, yc, 3, WH + 1.6, 3, mud[yc === 25 ? 1 : 3]); box(38, WH + 1.6, yc, 3, .06, 3, top, EA);
            for (const dz of [-1.2, 0, 1.2]) box(36.65, WH + 1.6, yc + dz, .3, .6, .5, mud[2]);
            for (const dz of [-1, 1]) face(36.5 + .5, yc + dz * .6, -1, 0, WH - .2, WH + .35, .08, dark2); }   // arrow slits (estimate)
          // the gate: a passage 4 tiles wide under an arch; the wall over it; two leaves of timber turned back against its sides
          const gz = (GATE[0] + GATE[1]) / 2, gw = (GATE[1] - GATE[0] + 1) / 2, spring = 1.7;
          box(xc, spring + gw, gz, wl, WH - spring - gw, GATE[1] - GATE[0] + 1, mud[0]);
          box(xc, WH, gz, wl, .06, GATE[1] - GATE[0] + 1, top, EA);
          for (let y = GATE[0] - .2; y <= GATE[1] + .2; y += 1) box(WX0 - .25, WH, y, .5, (Math.round(y) % 2) ? .7 : .45, .55, mud[2]);
          for (const X of [WX0 - .5, WX1 + .5]) for (let j = 0; j < 12; j++) {
            const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;
            e.quad([X, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], [X, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [X, spring + gw + .02, gz - Math.cos(q1) * gw], [X, spring + gw + .02, gz - Math.cos(q0) * gw], mud[0], MB, [X + (X < xc ? 1 : -1), spring + gw, gz]);
          }
          for (let j = 0; j < 12; j++) {   // the vault seen from below
            const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;
            e.quad([WX0 - .5, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], [WX0 - .5, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [WX1 + .5, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [WX1 + .5, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], mud[3], MB, [xc, spring, gz]);
          }
          for (const s of [-1, 1]) { box(WX0 + .9, .02, gz + s * (gw - .12), 1.9, spring + gw * .8, .14, wood2, WD);
            for (const yy of [.6, 1.6, 2.4]) box(WX0 + .9, yy, gz + s * (gw - .2), 1.9, .1, .06, St('#4a3a2a'), WD); }
          // the jetties: decks of planks on piles (estimates)
          const jetty = (xa, xb, z0, z1) => {
            box((xa + xb) / 2, .2, (z0 + z1) / 2, xb - xa, .09, z1 - z0, wood, WD);
            for (let x = xa + .3; x < xb; x += 1.6) for (const z of [z0 + .12, z1 - .12]) box(x, -.7, z, .16, .98, .16, wood2, WD);
            for (let x = xa + .1; x < xb; x += .5) box(x, .292, (z0 + z1) / 2, .02, .004, z1 - z0, St('#5e4630'), WD);
          };
          jetty(7.5, Math.ceil(shore(28.5)) - .3, 27.5, 29.5); jetty(10.5, Math.ceil(shore(13.5)) - .3, 12.5, 14.5);
          for (const [x, z] of [[8.2, 27.6], [8.2, 29.4], [11.2, 12.6], [11.2, 14.4], [15, 12.6], [15, 14.4]]) box(x, .2, z, .14, .45, .14, wood2, WD);   // mooring posts
          // the sheds: low walls of sun-dried brick, flat roofs, open to the river under a shade of matting (estimates)
          for (const b of EB.filter(b => b.kind === 'shed')) {
            const cz = (b.y0 + b.y1) / 2, len = b.y1 - b.y0 + 1, cx = (b.x0 + b.x1) / 2, w = b.x1 - b.x0 + 1;
            box(cx, 0, cz, w, 2.3, len, mud[1]); box(cx, 2.3, cz, w + .1, .1, len + .1, top, EA);
            for (let z = b.y0 + .5; z < b.y1; z += 2.2) face(b.x0, z, -1, 0, 0, 1.8, .7, dark);
            box(b.x0 - 1.0, 1.85, cz, 2.0, .05, len - .4, reed, PL);
            for (let z = b.y0 + .2; z <= b.y1; z += 2.2) box(b.x0 - 1.9, 0, z, .07, 1.9, .07, wood, WD);
          }
          // goods on the landing
          for (const [k, kind] of eSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind === 'jars') { for (let j = 0; j < 6; j++) { const jx = x - .3 + (j % 3) * .3, jz = y - .2 + Math.floor(j / 3) * .38; e.prism(xi(jx, jz, .13, 10), 0, .5, jarC[j % 3], MB); e.prism(xi(jx, jz, .07, 8), .5, .58, jarC[(j + 1) % 3], MB); } }
            else if (kind === 'sacks') { for (let j = 0; j < 5; j++) box(x - .22 + (j % 2) * .44, (j > 3 ? .3 : 0) + (j % 3 === 2 ? .3 : 0), y - .2 + (j % 3) * .2, .4, .28, .32, sackC[j % 3], PL); }
            else if (kind === 'bales') { for (let j = 0; j < 3; j++) box(x, j * .34, y, .8 - j * .08, .32, .6, sackC[(j + 1) % 3], PL); box(x, 0, y, .82, .9, .04, St('#6b5a44'), PL); }
            else if (kind === 'timber') { for (let j = 0; j < 5; j++) box(x, .08 + Math.floor(j / 3) * .16, y - .3 + (j % 3) * .3, 1.0, .14, .14, wood2, WD); }
            else if (kind === 'well') { poly(xi(x, y, .48, 12), 0, .55, mud[1]); poly(xi(x, y, .34, 12), .55, .56, water); for (const s of [-1, 1]) box(x + s * .5, 0, y, .08, 1.6, .08, wood, WD); box(x, 1.6, y, 1.15, .08, .1, wood, WD); }
            else if (kind === 'oven') { e.prism(xi(x, y, .38, 12), 0, .75, clay, MB); e.prism(xi(x, y, .26, 12), .75, .77, ash, EA); }
          }
          // the houses inside the wall (estimates)
          for (const b of EB.filter(b => b.kind === 'house')) {
            for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
              if (!(G[y] && G[y][x] === 'L')) continue;
              const ht = b.h + ((x - b.x0) % 4 === 0 ? .05 : 0);
              box(x, 0, y, 1.0, ht, 1.0, mud[Math.floor(hash(b.x0 + x, b.y0) * 4)]); box(x, ht, y, 1.0, .08, 1.0, top, EA);
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (open(x + dx, y + dy) && hash(x * 3 + dx, y * 5 + dy) < .12) face(x, y, dx, dy, ht - .8, ht - .55, .14, dark2);
            }
            const [dx0, dy0, side] = b.door, fy = side === 's' ? dy0 + .5 : dy0 - .5;
            for (const s of [-1, 1]) box(dx0 + s * .62, 0, fy - (side === 's' ? 1 : -1), .24, b.h + .25, 2.0, mud[2]);
            palm((b.x0 + b.x1) / 2 + .3, (b.y0 + b.y1) / 2 + .2, .8 + hash(b.x0, 5) * .3);
          }
          // round boats of hide at the bank, one drawn up on the silt, and a raft of timber on inflated skins (estimates)
          const quffa = (x, z, r, y0) => { e.prism(xi(x, z, r, 18), y0, y0 + .42, hide, PL); e.prism(xi(x, z, r * .9, 18), y0 + .42, y0 + .44, hide2, PL);
            for (let j = 0; j < 6; j++) { const a = j * Math.PI / 6; box(x, y0 + .44, z, Math.abs(Math.cos(a)) * r * 1.8 + .04, .02, Math.abs(Math.sin(a)) * r * 1.8 + .04, St('#5a4a36'), WD); } };
          quffa(16.0, 8.5, 1.3, -.2); quffa(15.2, 41.5, 1.1, -.2); quffa(Math.ceil(shore(21)) + .2, 21, 1.2, .03);
          { const kx = 13.5, kz = 47; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) e.prism(xi(kx - 1.2 + i * .8, kz - .7 + j * .7, .3, 10), -.18, .1, hide2, PL);
            for (let i = 0; i < 9; i++) box(kx, .1, kz - 1.0 + i * .25, 3.4, .08, .14, wood, WD); for (const s of [-1, 1]) box(kx + s * 1.5, .18, kz, .12, .08, 2.3, wood2, WD); }
          // reeds at the two ends of the bank
          for (let i = 0; i < 160; i++) { const y = i < 80 ? hash(i, 11) * 5 : EH - 6 + hash(i, 11) * 6, x = shore(y) - 1.2 + hash(i, 12) * 2.6, ht = .8 + hash(i, 13) * 1.2, a = hash(i, 14) * 3;
            e.quad([x - .06, -.05, y], [x + .06, -.05, y], [x + .06 + Math.cos(a) * .15, ht, y + Math.sin(a) * .15], [x - .06 + Math.cos(a) * .15, ht, y + Math.sin(a) * .15], i % 3 ? reed : reedG, FO, [x, ht / 2, y - 1]); }
          for (const [x, z] of [[23, 2], [22.6, 56], [27, 33.5], [25.5, 21.6]]) if (open(Math.round(x), Math.round(z))) palm(x, z, .9);
          // the city beyond: low houses inside the wall to the north, south and east (estimates)
          for (let i = 0; i < 320; i++) {
            const x = WX1 + 3 + hash(i, 31) * 230, zq = -150 + hash(i, 32) * 360;
            if (x < EW + 1 && zq > -2 && zq < EH + 1) continue;
            const w = 3 + hash(i, 33) * 6, d = 3 + hash(i, 34) * 6, ht = 1.5 + hash(i, 35) * 1.4;
            box(x, 0, zq, w, ht, d, mud[Math.floor(hash(i, 37) * 4)]); box(x, ht, zq, w, .08, d, top, EA);
          }
          for (let i = 0; i < 30; i++) { const x = WX1 + 4 + hash(i, 41) * 200, zq = -120 + hash(i, 42) * 300; if (!(x < EW + 1 && zq > -2 && zq < EH + 1)) palm(x, zq, .9); }
          // the far bank, about 200 m away (100 tiles; the width of the river is an estimate): fields, palms and the wall of
          // Veh-Ardashir with its half-round towers (after the excavated south-western stretch; the line here: estimate)
          const FB = -96;
          e.quad([-640, .0, -320], [FB, .0, -320], [FB, .0, 380], [-640, .0, 380], ground, EA, [-300, -5, 30]);
          e.quad([FB, .0, -320], [FB + 2, -.14, -320], [FB + 2, -.14, 380], [FB, .0, 380], silt, EA, [FB + 1, -5, 30]);
          for (let i = 0; i < 70; i++) { const z = -200 + hash(i, 51) * 420; palm(FB - 3 - hash(i, 52) * 8, z, .9 + hash(i, 53) * .3); }
          for (let z = -230; z < 300; z += 16) { box(FB - 14.5, 0, z + 8, 5, 5.5, 16, mud[Math.floor(hash(z, 61) * 4)]); box(FB - 12.2, 5.5, z + 8, .6, .7, 16, mud[2]);
            e.prism(xi(FB - 11.6, z, 2.4, 12), 0, 6.7, mud[(Math.floor(hash(z, 62) * 4) + 1) % 4], MB); }
          for (let i = 0; i < 200; i++) { const x = FB - 20 - hash(i, 71) * 140, z = -220 + hash(i, 72) * 480, w = 3 + hash(i, 73) * 5, ht = 1.6 + hash(i, 74) * 1.4;
            box(x, 0, z, w, ht, 3 + hash(i, 75) * 5, mud[Math.floor(hash(i, 76) * 4)]); }
        };
        // the crowd: porters between the jetties and the sheds, people on the landing and the street, two guards in the gate
        // (all estimates)
        {
          let seed = 263; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...EZD.furniture, ...EZD.npcs, ...EZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => eFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'q' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[21, 13, 28, 7], [21, 14, 28, 10], [21, 13, 27, 18], [20, 29, 29, 29], [22, 28, 36, 28], [24, 30, 24, 46], [27, 20, 27, 37], [29, 40, 29, 52], [23, 6, 23, 26]])
            if (line(x0, y0, x1, y1)) add(town(pick([['sack'], ['sack'], ['jar'], ['basket']]), 'm'), x0, y0, x1, y1);
          for (let i = 0; i < 10; i++) { const y = 27 + Math.floor(rnd() * 4), x0 = 46 + Math.floor(rnd() * 20), x1 = x0 + 6 + Math.floor(rnd() * 12); if (x1 < EW - 2 && line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }
          for (const x of [45, 46]) { const y0 = 2 + Math.floor(rnd() * 20), y1 = y0 + 8 + Math.floor(rnd() * 12); if (line(x, y0, x, y1)) add(town(pick([[], ['basket']])), x, y0, x, y1); }
          for (const [x, y] of [[22, 22], [25, 43], [21, 52], [26, 9]]) if (free(x, y)) add(town(pick([['basket'], ['jar'], []])), x, y, x, y, rnd() * 6);
          const guard = {townsfolk: true, look: {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'short', tunic: '#8a5a3a', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#4a4a3a'}, boots: '#3a2a1e', head: 'none', props: []}};
          for (const y of [GATE[0], GATE[1]]) add(guard, WX0 + 1.2, y, WX0 + 1.2, y, -Math.PI / 2);
          EZD.crowd = crowd;
        }
        // the ways in: after the world is laid out, a gap in the south wall of the city map (11, 10) opens the landing, and a
        // ferry at the west landing (v13_ctes_river, (12, 5) at the water) crosses to it
        window.mhEastLate = () => {
          const C = OVERWORLD_ZONES.ctesiphon; if (!C || EZD.__door) return; EZD.__door = true;
          const r = C.grid[10]; if (r && r[11] !== ':') C.grid[10] = r.slice(0, 11) + ':' + r.slice(12);
          (C.districtDoors = C.districtDoors || []).push({x: 11, y: 10, target: EZ, title: 'クテシフォン東岸の荷揚げ場と城壁', label: '川の門へ、東岸の荷揚げ場へ下りる', spawn: {x: 82, y: 28}, fixedEntrance: true});
          const R = OVERWORLD_ZONES.v13_ctes_river || INTERIOR_ZONES.v13_ctes_river;
          if (R && R.grid[5] && R.grid[5][12] === '.') (R.districtDoors = R.districtDoors || []).push({x: 12, y: 5, target: EZ, title: 'クテシフォン — 東岸の荷揚げ場と城壁', label: '渡し舟で東岸のクテシフォンへ', spawn: {x: 11, y: 28}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhEast) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhEastLate(); } catch (err) { console.error(err); } return r; };
            f.__mhEast = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhEastLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(EZ);
      }
    }
    /*mh-ctesiphon-east-end*/
