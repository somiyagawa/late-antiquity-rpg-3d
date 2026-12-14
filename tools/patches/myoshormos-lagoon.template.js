    /*mh-myoshormos-lagoon*/
    {
      // ===== 2026-12-14 (26): Myos Hormos (Quseir al-Qadim) — the Roman port on its lagoon as a traveller of the 260s–270s might
      // have found it, walked at 2 m a tile: a port past its best, the lagoon silting up, the amphora wharf, warehouses and houses
      // mostly empty, an abandoned hull on the mud, the head of the desert road to Koptos with a well, and rocks in the wadi.
      // From the sources (read in search results, 2026-12-14): the founding, names and place (Wikipedia); the identification and the
      // loan agreement of AD 93 (Tomber, HEROM; BMCR on Cuvigny); Strabo 2.5.12 on the 120 ships; Periplus 1; the harbour in a now
      // silted lagoon, occupied from the 1st century BC to the 3rd century AD (Blue, IJNA 2007); the port's floruit in the 1st century
      // and decline by the 3rd (Wikipedia); active until some time in the 3rd century, then abandoned until the late Ayyubid period
      // (Peacock and Blue, via Academia); the early Roman settlement (Whitcomb 1996); the amphora wharf, the ship remains and the
      // maritime rock art (contents of Peacock and Blue 2011); the Tamil-Brahmi inscriptions (Mahadevan, via Sanskriti Magazine;
      // Quseir 1980 report); the road and its forts (BMCR on Cuvigny; Bonner Jahrbücher review); the reoccupation in the 12th century
      // (Blue 2007). How far the port was still used in the 260s–270s is not known from these sources: the map shows it as almost
      // deserted, an estimate. The shape of the lagoon and the shore, the place and size of every building and the people are estimated.
      const MZ = 'myoshormos_lagoon', CZ = 'myoshormos';
      if (!INTERIOR_ZONES[MZ]) {
        const S11 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Myos_Hormos', title: 'Wikipedia, “Myos Hormos”'},
          wpw: {url: 'https://www.wikiwand.com/en/articles/Quseir_al_Qadim', title: 'Wikiwand (Wikipedia), “Quseir al Qadim”'},
          wpw2: {url: 'https://www.wikiwand.com/en/articles/Myos_Hormos', title: 'Wikiwand (Wikipedia), “Myos Hormos”'},
          her: {url: 'https://doi.org/10.11116/HEROM.6.2.1', title: 'R. Tomber, “HEROM: The material culture from Egypt’s Roman ports”, HEROM 6.2'},
          st: {url: 'https://textbase.scriptorium.ro/strabo/the_geography_of_strabo/book_ii/chapter_v/12', title: 'Strabo, Geography 2.5.12 (tr. Hamilton and Falconer)'},
          per: {url: 'https://warwick.ac.uk/fac/arts/classics/intranets/students/modules/ancientglobalhistory/seminars/the_periplus_maris_erythraei_text_with_introductio..._----_text_and_translation_.pdf', title: 'Periplus Maris Erythraei 1 (tr. L. Casson)'},
          blu: {url: 'https://informahealthcare.com/doi/abs/10.1111/j.1095-9270.2007.00151.x', title: 'L. Blue, “Locating the harbour: Myos Hormos/Quseir al-Qadim”, IJNA 36 (2007), abstract'},
          blu2: {url: 'https://ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/MyosHormos-Blue2007.pdf', title: 'L. Blue, “Locating the harbour: Myos Hormos/Quseir al-Qadim” (2007)'},
          ac: {url: 'https://www.academia.edu/16070958', title: 'D. Peacock and L. Blue et al., on the Red Sea ports and ‘Aydhab (Academia.edu)'},
          wh: {url: 'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/MyosHormos-Whitcomb1996.pdf', title: 'D. S. Whitcomb, “Quseir al-Qadim and the location of Myos Hormos”, Topoi 6/2 (1996)'},
          fu: {url: 'https://fulcrum.org/concern/monographs/xs55md85m', title: 'D. Peacock, L. Blue and J. Whitewright (eds), Myos Hormos – Quseir al-Qadim, vol. 2 (2011), contents'},
          pb: {url: 'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/MyosHormos-Peacock&Blue2011.pdf', title: 'D. Peacock and L. Blue (eds), Myos Hormos – Quseir al-Qadim, vol. 2 (2011), contents'},
          ta: {url: 'https://www.sanskritimagazine.com/?p=16496', title: 'Sanskriti Magazine, “Tamil Brahmi script found in Egypt” (I. Mahadevan’s reading)'},
          q80: {url: 'https://archive.nyu.edu/bitstream/2451/63125/1/B5-Quseir%201980.pdf', title: 'D. S. Whitcomb and J. H. Johnson, Quseir al-Qadim 1980: Preliminary Report'},
          bm: {url: 'https://bmcr.brynmawr.edu/2007/2007-01-29.html', title: 'BMCR 2007.01.29, review of H. Cuvigny, Ostraca de Krokodilô'},
          bj: {url: 'https://journals.ub.uni-heidelberg.de/index.php/bjb/article/view/33260/26943', title: 'Bonner Jahrbücher, review of H. Cuvigny (ed.), La route de Myos Hormos'}
        };
        const PW = 110, PH = 90;
        const ell = (x, y) => ((x - 26) / 20) ** 2 + ((y - 22) / 15) ** 2;           // the lagoon (shape: estimate)
        const JET = {x0: 36, x1: 47, y0: 31, y1: 32};                               // the amphora wharf, reaching into the lagoon
        const isJetty = (x, y) => x >= JET.x0 && x <= JET.x1 && y >= JET.y0 && y <= JET.y1;
        const isWater = (x, y) => !isJetty(x, y) && (x >= 97 || (y <= 3 && x >= 16) || (y >= 4 && y <= 7 && x >= 30) || ell(x, y) < 1);
        const isMud = (x, y) => !isWater(x, y) && !isJetty(x, y) && ell(x, y) < 1.3;
        const WARE = [[50, 60, 25, 29], [50, 60, 33, 37], [50, 60, 41, 45]];
        const HOUSES = [[64, 71, 10, 18], [74, 81, 10, 18], [84, 92, 10, 18], [64, 71, 22, 29], [74, 81, 22, 29], [84, 92, 22, 29], [64, 71, 32, 39], [74, 81, 32, 39], [84, 92, 32, 39],
          [64, 71, 42, 49], [74, 81, 42, 49], [84, 92, 42, 49], [64, 71, 52, 58], [74, 81, 52, 58]];
        const LIVED = [4, 9, 12];                                                    // the few houses still lived in (estimate)
        const BOULDERS = [[14, 74], [18, 78], [22, 72], [26, 80], [12, 82], [30, 76]], ART = [22, 72];
        const HULK = {x0: 22, x1: 27, y: 39}, WELL = [36, 60], ROAD = [62, 64];
        const DOOR = {x: 96, y0: 44, y1: 48};
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(isWater(x, y) ? '~' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined && g[y][x] !== '~') g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          for (let x = 0; x < PW; x++) { set(x, 0, 'L'); set(x, PH - 1, 'L'); } for (let y = 0; y < PH; y++) set(0, y, 'L');
          // the warehouses by the wharf: walled courts with a door to the lagoon side (ruined; estimate)
          for (const [x0, x1, y0, y1] of WARE) rect(x0, x1, y0, y1, [[x0, y0 + 2], [x1, y0 + 2]]);
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          for (const [x, y] of BOULDERS) fill(x, x + 1, y, y + 1, 'L');
          fill(HULK.x0, HULK.x1, HULK.y, HULK.y, 'L'); set(WELL[0], WELL[1], 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ミュオス・ホルモス（今のクセイル・アル＝カディーム）の潟湖の港――浅くなっていく潟湖、輸送壺の荷揚げ場、倉庫と家並み、泥に残された古い船、コプトスへ向かう砂漠の道の始まりと井戸、ワディの岩――を、260〜270年代の旅人が見たであろう姿として、1マス2 mで描いた推定図です。町の創建と名と場所（ウィキペディア）、93年の借金の証文（トンバー）、ストラボンの120隻、『エリュトラー海案内記』、沈泥した潟湖の港（ブルー）、1世紀の最盛期と3世紀の衰え（ウィキペディア、ピーコックとブルー）、初期ローマの集落（ホイットコム）、輸送壺の荷揚げ場・船の部品・岩の船の絵（ピーコックとブルーの報告書の目次）、タミル・ブラーフミー文字（マハーデーヴァン、1980年の報告）、砂漠の道と砦（BMCR、ボン年報）、12世紀の再居住（ブルー）は、示した出典によります。アッダーの時代に港がどれほど使われていたかは、これらの史料からは分かりません。この地図では、ほとんど人のいない港として描きましたが、これは推定です。潟湖と岸の形、すべての建物の位置と大きさ、人物も推定です。';
        const PZD = {id: MZ, parentZone: CZ, parentCity: 'myoshormos', cityNodeId: 'myoshormos', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ミュオス・ホルモス — 潟湖の港', shortTitle: 'ミュオス・ホルモス — 潟湖の港', sub: '3世紀後半の姿の推定図（1マス2 m）', badgeType: '紅海の港', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: 94, y: 46}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#cdb894', wall2: '#bba680', band: '#8a6e4a', floor: '#c8b48c', floor2: '#bca882'}, districtDoors: [], crowdR: 30, crowdMax: 10,
          hint: '東の浜から入ります。浜の西が町の家並みで、ほとんどが空き家です。町の西に倉庫と、潟湖へ突き出た輸送壺の荷揚げ場。潟湖は浅くなり、南の泥には古い船が残されています。南の道を西へ行くと、コプトスへ向かう砂漠の道の始まりと井戸、南西のワディには岩があります。東の浜から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[MZ] = PZD;
        for (let y = DOOR.y0; y <= DOOR.y1; y++) PZD.districtDoors.push({x: DOOR.x, y, target: CZ, title: 'ミュオス・ホルモスの町', label: '東へ、町へ戻る', spawn: {x: 11, y: 3}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x <= 60; x++) for (let y = ROAD[0]; y <= ROAD[1]; y++) used.add(x + ',' + y);          // the road stays open
        for (let x = JET.x0; x <= JET.x1 + 2; x++) for (let y = JET.y0; y <= JET.y1; y++) used.add(x + ',' + y);  // the wharf stays open
        for (let y = 8; y < PH - 1; y++) for (let x = 93; x <= 96; x++) used.add(x + ',' + y);                   // the beach stays open
        for (const [x0, x1, y0] of WARE) { used.add((x0 - 1) + ',' + (y0 + 2)); used.add((x1 + 1) + ',' + (y0 + 2)); used.add((x0 + 1) + ',' + (y0 + 2)); used.add((x1 - 1) + ',' + (y0 + 2)); }
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(91, 42), '貝の港', 'ウィキペディアのまとめによれば、ミュオス・ホルモスはプトレマイオス2世が前3世紀ごろ、同じ名の岬に開いた紅海の港である。のちにアフロディテス・ホルモスとも呼ばれた。場所は今のクセイル・アル＝カディーム（古いクセイル）で、今のクセイルの町の北8 km。名は「鼠の港」とも読めるが、おそらく「貝（イガイ）の港」の意味だという。', S11.wp, '前3世紀〜');
        pLore('loan', spot(90, 34), '「紅海のミュオス・ホルモスで」', 'トンバーによれば、ここがミュオス・ホルモスだという説は、1993年にピーコックが衛星写真から出したときには異論も多かったが、今では広く受け入れられている。決め手の一つは、ピーコックとブルーの発掘（1999〜2003年）で見つかった93年のパピルスの借金の証文で、「紅海のミュオス・ホルモスで、ドミティアヌス帝の12年、パメノト月29日に」と書き出されている。', S11.her, '93年（前の時代）');
        pLore('strabo', spot(94, 28), '120隻の船', 'ストラボン（2.5.12）は、エジプト長官ガッルスに従ってシエネとエチオピアの境まで行ったとき、ミュオス・ホルモスからインドへ向かう船がおよそ120隻あると知った、と書く。プトレマイオス朝のころには、その航海に乗り出す者はごくわずかだった、という。', S11.st, '前1世紀末（前の時代）');
        pLore('periplus', spot(94, 20), '紅海の最初の港', '『エリュトラー海案内記』（1節）は、エリュトラー海の定められた港と交易地のうち、最初に来るのがエジプトの港ミュオス・ホルモスで、その先、右手へ1800スタディオン進むとベレニケがある、と書く。どちらの港も湾である、という。', S11.per, '1世紀（前の時代）');
        pLore('lagoon', spot(47, 22), '浅くなる潟湖', 'ブルー（2007年）の要旨によれば、ローマ時代の港は前1世紀から後3世紀まで使われ、今は泥で埋まった潟湖の中にあった。100本を超える地層の柱状試料から、潟湖が埋まっていった経過が調べられた。この地図の潟湖と泥の形は推定である。', S11.blu, '前1世紀〜後3世紀');
        pLore('decline', spot(62, 52), '最盛期と衰え', 'ウィキペディアのまとめによれば、発掘からは、港が最も栄えたのは1世紀で、3世紀までに衰えたことが分かる。衰えと放棄の理由はなお議論があり、多くの学者は「3世紀の危機」と呼ばれる帝国の政治・経済・軍事の混乱に原因を求めている。', S11.wpw, '1〜3世紀');
        pLore('abandon', spot(80, 60), 'いつ人が去ったか', 'ピーコックとブルーらによれば、ミュオス・ホルモスはプトレマイオス朝のころから3世紀のある時まで使われ、その後、アイユーブ朝の終わりに再び開かれるまで見捨てられていた。アッダーの時代（260〜270年代）に港がどれほど使われていたかは、ここで見た史料からは分からない。この地図では、ほとんど人のいない港として描いた（推定）。', S11.ac, '3世紀');
        pLore('town', spot(72, 20), '1〜2世紀の町', 'ホイットコム（1996年）によれば、クセイル・アル＝カディームの遺跡は、イスラーム時代の部分も興味深いが、大部分は1〜2世紀の初期ローマの集落である。この地図の家並みの形と大きさは推定で、空き家として描いた。', S11.wh, '1〜2世紀');
        pLore('many', spot(84, 60), 'いろいろな言葉の町', 'ウィキペディアのまとめによれば、ミュオス・ホルモスは、話されていたいろいろな言葉や外国から来た住人に見られるように、多くの民族が住む町だった。1世紀のタミル語の碑文も二つ見つかっている。', S11.wpw2, '1〜2世紀');
        pLore('wharf', spot(49, 33), '輸送壺の荷揚げ場', 'ピーコックとブルーらの報告書（第2巻、2011年）には、「輸送壺の荷揚げ場――ローマ時代の輸送壺を使った構築物の背景と造り方」という章がある。この地図の荷揚げ場の形と、並べた壺の向きは推定である。', S11.fu, '1〜2世紀');
        pLore('ship', spot(29, 41), '船の名残', '同じ報告書の目次によれば、遺跡からは船体の残り、ローマ時代の船の建造・手入れ・修理の跡、索具の部品が見つかり、むしろ・かご・綱についての章もある。泥に残された古い船は、この地図の推定である。', S11.pb, '1〜3世紀');
        pLore('rockart', spot(20, 70), '岩に描かれた船', '同じ報告書の目次には「ワディ・クセイル・アル＝カディームの海の岩絵」という節がある。この地図の岩とその絵は推定である。', S11.pb, '時代不明');
        pLore('tamil', spot(86, 30), '縄の網に吊るす壺', 'サンスクリティ誌の記事によれば、サウサンプトン大学の調査隊（ピーコックとブルー）は、タミル・ブラーフミー文字の銘のある割れた貯蔵壺を見つけた。同じ銘が壺の両側に二度刻まれ、マハーデーヴァンの読みでは「パーナイ・オリ」、つまり「（縄の）網に吊るした壺」の意味である。', S11.ta, '1世紀ごろ（前の時代）');
        pLore('catan', spot(88, 20), 'チャータンという名', 'シカゴ大学の1980年の予備報告によれば、「東の館」と呼ばれる区域の、鉄の炉のそばで、タミル・ブラーフミー文字でタミル語を書いた土器片が見つかった。マハーデーヴァンは、これを古いタミル語の男の名チャータンと読み、とりわけタミルの商人のあいだでよく使われた名だとした。', S11.q80, '1〜2世紀（前の時代）');
        pLore('road', spot(8, 60), 'コプトスへの道', 'BMCRの書評によれば、フランス東洋考古学研究所の計画で、キフト（古代のコプトス）からクセイルへ向かう180 kmの道に並ぶ、ローマの小さな砦（プラエシディア）が調べられた。砦は鎖の輪のように道沿いに置かれ、交通を見張った。', S11.bm, '1〜3世紀');
        pLore('stations', spot(22, 60), '十二の宿駅', 'ボン年報の書評によれば、コプトスとミュオス・ホルモスを結ぶ道には十二の宿駅があり、6〜7日で歩き通した。その一つビール・ハンマーマートは、コプトスから81 km、ミュオス・ホルモスまで95 kmにあり、砦はハドリアヌスの時代に築かれた。', S11.bj, '2世紀〜');
        pLore('krok', spot(44, 60), '砦の手紙', 'BMCRの書評によれば、コプトスの東63 kmの砦クロコディロでは、およそ150の陶片（オストラコン）が見つかった。砦の長たちは、これで互いに知らせを送り、毎日の勤めを書き留めていた。', S11.bm, '1〜2世紀');
        pLore('later', spot(60, 9), 'のちの港（後の時代）', 'ブルー（2007年）によれば、12世紀に人々がここに戻ったときには、港は、かつての潟湖の入口の小さな湾にまで縮んでいた。ピーコックとブルーらによれば、住まいの中心はマムルーク朝の時代である。いずれもアッダーの時代よりずっと後のことである。', S11.blu2, '後の時代（12世紀〜）');
        pLore('where', spot(92, 52), 'この地図について', pScope, S11.wp, '推定');
        talker(PZD, 'stayer', '港に残った老女 タエシス（創作）', 'pattig', spot(73, 51),
          '若いころは、インドから戻る船で浜がいっぱいだった。今はもう、潟の水も浅くなってね。',
          [['みんなどこへ行ったの？', 'ナイルの町へ帰った者が多い。ここに残ったのは、わたしのような年寄りと、漁をする者だけさ。'],
           ['船はもう来ないの？', 'たまに小さな舟が来るよ。でも大きな船は、もう何年も見ていない。']],
          {sex: 'f', skin: '#8a5a3c', hair: '#c8c0b0', hairStyle: 'long', beard: 'none', tunic: '#d8ccb0', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#6a5a4a'}, head: 'none', props: []});
        talker(PZD, 'fisher', '潟の漁師 プシャイス（創作）', 'pattig', spot(40, 40),
          '浅い潟でも、網を張れば魚は獲れる。干して、道を行く隊商に売るんだ。',
          [['潟は浅くなったの？', '父の代には、ここまで船が入った。今は小舟がやっとだ。'],
           ['海の魚は？', '海に出れば大きな魚もいる。でも風の強い日は出られない。']],
          {sex: 'm', skin: '#7a4a2e', hair: '#1c140e', hairStyle: 'short', beard: 'short', tunic: '#c8b894', len: 'short', belt: '#5a3a1a', mantle: null, head: 'none', props: []});
        talker(PZD, 'guide', 'コプトスへの隊商の案内人 アボス（創作）', 'pattig', spot(32, 61),
          'コプトスまでは、駱駝で6日か7日。道には砦と井戸が並んでいる。',
          [['砦には兵がいるの？', '昔ほどではないが、まだ見張りはいる。水を分けてもらうには、砦に寄るのが決まりだ。'],
           ['何を運ぶの？', '今は干し魚と塩くらいだ。昔は胡椒や布を運んだと、祖父が言っていた。']],
          {sex: 'm', skin: '#8a5a3c', hair: '#2a1c12', hairStyle: 'short', beard: 'long', tunic: '#e4dac4', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a6a4a'}, head: 'none', props: ['staff']});
        talker(PZD, 'timber', '古い船材を拾う男 ヘロン（創作）', 'pattig', spot(25, 41),
          '泥に残った古い船から、まだ使える板と釘を集めている。',
          [['どんな木？', '遠い国の硬い木もあるらしい。家の梁にすると長持ちする。'],
           ['船はどうして捨てられたの？', '潟が浅くなって、出られなくなったのかもしれない。誰も本当のことは知らない。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#b8a888', len: 'knee', belt: '#5a3a1a', mantle: null, head: 'none', props: []});
        challenger({
          id: 'myos_lagoon', name: '港の最後の書記 アポッローニオス（創作）', role: '空になりかけた港の帳簿を守る書記（創作の人物）', city: 'myoshormos', sprite: 'pattig', portrait: 'philosopher', rank: 'I', level: 26,
          label: '潟湖の港の試問', accolade: '港の最後の書記', type: '港の記録', playerType: '伝承', theme: '120隻の船・ベレニケ・93年の証文',
          look: {sex: 'm', skin: '#9a6e4e', hair: '#d8d0c0', hairStyle: 'short', beard: 'short', tunic: '#e4dac4', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#4a6a8a'}, head: 'none', props: ['scroll']},
          intro: '港がにぎわっていたころの記録を、三つ尋ねよう。',
          stance: 'ストラボンの120隻、『エリュトラー海案内記』の次の港、93年の借金の証文を、記録から確かめる。',
          evidence: 'ストラボンは船の数を、『エリュトラー海案内記』は港の並びを、トンバーは証文の日付を伝える。',
          sources: [S11.st, S11.per, S11.her],
          questions: [
            {src: 0, q: 'ストラボンによれば、ミュオス・ホルモスからインドへ向かう船は、およそ何隻あった？', choices: ['約120隻', '約12隻', '約1200隻'], answer: 0, hint: 'エジプト長官ガッルスに従ったときに聞いた数です。',
             explanation: 'ストラボン（2.5.12）によれば、ガッルスがエジプト長官だったころ、ミュオス・ホルモスからインドへ向かう船はおよそ120隻あった。プトレマイオス朝のころには、ごくわずかだった。', label: 'Strabo 2.5.12', speech: '浜に立って、120隻の船を思い浮かべてみるといい。'},
            {src: 1, q: '『エリュトラー海案内記』で、ミュオス・ホルモスから右手へ1800スタディオン進んだ先にある港は？', choices: ['ベレニケ', 'ペルシウム', 'アドゥリス'], answer: 0, hint: '南へ下った、もう一つの大きな港です。',
             explanation: '『エリュトラー海案内記』（1節）によれば、最初の港がミュオス・ホルモスで、その先、右手へ1800スタディオン進むとベレニケがある。', label: 'Periplus 1', speech: '南の港も、今はどうなっているだろうか。'},
            {src: 2, q: '「紅海のミュオス・ホルモスで」と書き出す93年の借金の証文は、どの皇帝の何年目の日付？', choices: ['ドミティアヌスの12年', 'アウグストゥスの1年', 'トラヤヌスの20年'], answer: 0, hint: '1世紀の終わりの皇帝です。',
             explanation: 'トンバーによれば、93年のパピルスの借金の証文は「紅海のミュオス・ホルモスで、ドミティアヌス帝の12年、パメノト月29日に」と書き出されている。', label: 'Tomber, HEROM 6.2', speech: '証文が一枚あれば、町の名がはっきりする。'}],
          scene: {opening: '崩れかけた倉庫の前で、巻物を抱えた白髪の男が顔を上げた。\n\n「港の書記、アポッローニオスだ。もう船の荷を書くことは少ないがね。港がにぎわっていたころの記録を、三つ尋ねよう。」',
            choices: [{id: 'why', label: 'どうして港はさびれたの？', reply: '潟が浅くなった、帝国が乱れた、人によって言うことは違う。確かなことは分からない。', trust: 2},
              {id: 'india', label: 'インドへの船は本当に出ていたの？', reply: '出ていたとも。タミルの文字が書かれた壺の破片が、今も浜に落ちている。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。船の数、次の港、そして古い証文だ。', trust: 1}],
            closing: '答えられたら、この港の昔を書き留めておこう。'}
        }, PZD, spot(62, 31));
        // the hook: the desert around, the island-less lagoon with its mud, the wharf, the warehouses and houses (mostly empty), the hull,
        // the boulders and the rock art, the road and the well, boats (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[MZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const sand = St('#d6c098'), sand2 = St('#cfb890'), silt = St('#8e7f62'), silt2 = St('#9c8c6c'), track = St('#bfa47a'), coral = St('#cfc6b0'),
            mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), rubble = St('#bca47c'), rock = St('#7a6650'), rock2 = St('#685644'), dark = St('#2e2620'),
            wood = St('#6a4c30'), wood2 = St('#5a3e26'), linen = St('#eee6d2'), amph = St('#b8875e'), amph2 = St('#a77856'), shrub = St('#7a7a4a');
          // the land, row by row (the sea, the channel and the lagoon are the engine's water sheet)
          for (let y = 0; y < PH; y++) { let x = 0;
            while (x < PW) { if (isWater(x, y)) { x++; continue; } let x1 = x; while (x1 + 1 < PW && !isWater(x1 + 1, y)) x1++;
              e.quad([x - .5, .02, y - .5], [x1 + .5, .02, y - .5], [x1 + .5, .02, y + .5], [x - .5, .02, y + .5], y % 2 ? sand : sand2, EA, [x, -5, y]); x = x1 + 1; } }
          for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (isMud(x, y)) e.quad([x - .5, .028, y - .5], [x + .5, .028, y - .5], [x + .5, .028, y + .5], [x - .5, .028, y + .5], (x + y) % 2 ? silt : silt2, EA, [x, -5, y]);
          e.quad([-300, .02, -40], [-.5, .02, -40], [-.5, .02, 360], [-300, .02, 360], sand, EA, [-80, -5, 60]);                  // the desert beyond, west and south
          e.quad([-.5, .02, PH - .5], [96.5, .02, PH - .5], [96.5, .02, 360], [-.5, .02, 360], sand, EA, [40, -5, 200]);
          e.quad([-300, .02, -40], [15.5, .02, -40], [15.5, .02, 3.5], [-300, .02, 3.5], sand, EA, [-80, -5, -10]);
          for (let i = 0; i < 12; i++) { const x = -40 - hash(i, 1) * 60, z = -20 + i * 14; e.prism(xi(x, z, 8 + hash(i, 2) * 8, 7), 0, 6 + hash(i, 3) * 10, St('#8a6a4a'), EA); }   // the hills of the Eastern Desert
          // the road to Koptos and the well (estimates)
          e.quad([-300, .03, ROAD[0] - .5], [60.5, .03, ROAD[0] - .5], [60.5, .03, ROAD[1] + .5], [-300, .03, ROAD[1] + .5], track, EA, [0, -5, 63]);
          { const [x, y] = WELL; e.prism(xi(x, y, .5, 12), 0, .6, mud3, MB); e.prism(xi(x, y, .34, 12), .58, .62, dark, PL); box(x - .5, .6, y, .08, 1.2, .08, wood, WD); box(x + .5, .6, y, .08, 1.2, .08, wood, WD); box(x, 1.8, y, 1.1, .08, .08, wood, WD);
            for (const d of [-1.4, 1.4]) { box(x + d, 0, y + .9, .9, .35, .4, mud2, MB); } }
          // the amphora wharf: a raised hard standing faced with rows of amphorae (form and arrangement: estimates)
          span(JET.x0 - .5, JET.x1 + .5, JET.y0 - .5, JET.y1 + .5, -.4, .55, rubble, ASH);
          for (let x = JET.x0; x <= JET.x1; x++) for (const z of [JET.y0 - .42, JET.y1 + .42]) { e.prism(xi(x - .2, z, .12, 8), -.3, .12, (x % 2) ? amph : amph2, EA); e.prism(xi(x + .2, z, .12, 8), -.3, .12, (x % 2) ? amph2 : amph, EA); }
          for (let i = 0; i < 6; i++) { const x = JET.x0 + 1 + i * 2, z = JET.y0 + .5 + (i % 2 ? .3 : -.3); box(x, .15, z, .3, .5, .3, amph, EA); }
          // the warehouses: ruined walls of mud brick on stone footings (estimates)
          for (const [x0, x1, y0, y1] of WARE) for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
            if (!(x === x0 || x === x1 || y === y0 || y === y1) || pFree(x, y)) continue;
            const ht = .5 + hash(x, y) * 1.6; span(x - .5, x + .5, y - .5, y + .5, 0, .3, rubble, ASH); span(x - .45, x + .45, y - .45, y + .45, .3, ht, [mud, mud2, mud3][(x + y) % 3], MB); }
          for (const [x0, x1, y0, y1] of WARE) for (let k = 0; k < 3; k++) { const x = x0 + 2 + k * 3, z = (y0 + y1) / 2; box(x, 0, z, 2.2, .15, .12, wood2, WD); }   // fallen roof beams
          // the houses: a few still lived in, the rest empty and falling in, half buried in sand (estimates)
          HOUSES.forEach(([x0, x1, y0, y1], i) => {
            if (LIVED.includes(i)) { span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, 1.8, [mud, mud3][i % 2], MB); span(x0 - .6, x1 + .6, y0 - .6, y1 + .6, 1.8, .15, mud2, MB);
              const z = y1 + .52; e.quad([x0 + 2 - .35, .02, z], [x0 + 2 + .35, .02, z], [x0 + 2 + .35, 1.3, z], [x0 + 2 - .35, 1.3, z], St('#5a4028'), WD, [x0 + 2, 1, y1]); return; }
            for (let x = x0; x <= x1; x++) for (const y of [y0, y1]) span(x - .5, x + .5, y - .25, y + .25, 0, .3 + hash(x, y + i) * 1.2, [mud, mud2, mud3][(x + i) % 3], MB);
            for (let y = y0 + 1; y < y1; y++) for (const x of [x0, x1]) span(x - .25, x + .25, y - .5, y + .5, 0, .3 + hash(x + i, y) * 1.2, [mud, mud2, mud3][(y + i) % 3], MB);
            for (let x = x0 + 2; x < x1; x += 3) span(x - .25, x + .25, y0 + .5, y1 - .5, 0, .2 + hash(x, i) * .6, mud2, MB);
            e.prism(xi((x0 + x1) / 2, (y0 + y1) / 2, Math.min(x1 - x0, y1 - y0) * .38, 8), 0, .5, sand2, EA); });       // drifted sand inside
          // the abandoned hull on the mud (estimate)
          { const cx = (HULK.x0 + HULK.x1) / 2, z = HULK.y; span(HULK.x0 - .4, HULK.x1 + .4, z - .35, z + .35, 0, .3, wood2, WD);
            for (const s of [-1, 1]) e.quad([HULK.x0 - .3, .2, z + s * .35], [HULK.x1 + .3, .2, z + s * .35], [HULK.x1 - .2, .9, z + s * .7], [HULK.x0 + .2, .9, z + s * .7], wood, WD, [cx, .5, z + s * 2]);
            for (let k = 0; k < 6; k++) box(HULK.x0 + k, .3, z, .1, .7, 1.4, wood2, WD); box(cx - .6, .3, z, .12, 1.8, .12, wood, WD); }
          // the boulders of the wadi, one with ships drawn on it (estimates)
          for (const [x, y] of BOULDERS) { const ht = .7 + hash(x, y) * .5; e.prism(xi(x + .5, y + .5, 1.15, 6), 0, ht, rock, EA); e.prism(xi(x + .3, y + .7, .75, 5), ht, ht + .35, rock2, EA); e.prism(xi(x + 1.3, y + .1, .5, 5), 0, .45, rock2, EA); }
          { const [x, y] = ART, z = y - .7; for (let k = 0; k < 2; k++) { const a = x + .1 + k * .55; e.quad([a - .2, .5, z], [a + .2, .5, z], [a + .15, .58, z], [a - .15, .58, z], St('#d8c8a8'), PL, [a, .5, z - 2]); e.quad([a - .01, .58, z], [a + .01, .58, z], [a + .01, .9, z], [a - .01, .9, z], St('#d8c8a8'), PL, [a, .7, z - 2]); e.quad([a, .88, z], [a + .14, .66, z], [a + .14, .66, z], [a, .62, z], St('#d8c8a8'), PL, [a, .7, z - 2]); } }
          // small boats: one fishing in the lagoon, one in the channel (estimates)
          for (const [x, z, sail] of [[24, 24, false], [70, 5.5, true]]) { span(x - 1.4, x + 1.4, z - .4, z + .4, -.05, .35, wood, WD); if (sail) { box(x, .3, z, .07, 2.2, .07, wood, WD); e.quad([x, 2.5, z], [x + 1.2, 1.0, z], [x + 1.2, 1.0, z + .02], [x, 2.5, z + .02], linen, PL, [x, 1.5, z]); } }
          // shrubs of the desert (estimate)
          for (let i = 0; i < 24; i++) { const x = 2 + hash(i, 20) * 58, z = 42 + hash(i, 21) * 46; if (!pFree(Math.round(x), Math.round(z))) continue; e.prism(xi(x, z, .35 + hash(i, 22) * .3, 6), 0, .5, shrub, EA); }
        };
        // a sparse crowd (estimate)
        {
          let seed = 2113; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .3 + rnd() * .15, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[95, 10, 95, 80], [10, 63, 58, 63], [62, 21, 62, 60], [73, 20, 73, 58], [48, 40, 48, 60]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the town by the sea (12, 3)
        window.mhMyosLagoonLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[3]; if (r && r[12] !== ':') C.grid[3] = r.slice(0, 12) + ':' + r.slice(13);
          (C.districtDoors = C.districtDoors || []).push({x: 12, y: 3, target: MZ, title: '潟湖の港（実寸）', label: '潟湖の港へ', spawn: {x: 94, y: 46}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhMyosLagoon) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhMyosLagoonLate(); } catch (err) { console.error(err); } return r; };
            f.__mhMyosLagoon = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhMyosLagoonLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(MZ);
      }
    }
    /*mh-myoshormos-lagoon-end*/
