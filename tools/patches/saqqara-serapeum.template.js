    /*mh-saqqara-serapeum*/
    {
      // ===== 2026-12-13 (19): Saqqara — the avenue of sphinxes, the hemicycle of the poets and philosophers and the dromos
      // of the Serapeum, as a traveller of the mid-3rd century AD would have found them, walked at 2 m a tile.
      // From the sources (read in search results, 2026-12-13): the Serapeum, the burial place of the Apis bulls, was closed
      // at the beginning of the Roman period, after 30 BC, and looted in the following centuries; the Apis was then buried
      // elsewhere; at least sixty Apis were buried there over some 1400 years; the Greater Vaults, begun under Psamtik I and
      // extended under the Ptolemies, are about 350 m long, 5 m high and 3 m wide, with a parallel service tunnel; from Amasis
      // II on the sarcophagi were of hard stone, up to 62 t with the lid; a long avenue flanked by 370–380 sphinxes was
      // probably built under Nectanebo I (Wikipedia, "Serapeum of Saqqara"). The sphinxes are of limestone (380–362 BC?), lined
      // the processional way from the Nile valley facing each other, and many bear Greek graffiti with the names of visitors
      // (Louvre-Lens). The statues of the poets and philosophers (about 275 BC) stood in a semicircle; their identifications
      // vary (Livius; Lonely Planet). Mariette, sent by the Louvre in 1850 to buy Coptic manuscripts, found a sphinx, recognised
      // the avenue from Strabo and followed it to the statues of the philosophers at the start of the dromos (The Past). The
      // dromos had Greek statues of animals of the cult of Dionysus: peacocks, leopards and fabulous creatures (Showcaves).
      // The length of the avenue shown, the spacing of the sphinxes, the widths, the form and place of the hemicycle, the
      // dromos walls, the enclosure, the gate, the temple behind it, the sand, the people and the distance to the Step Pyramid
      // are estimates.
      const SZ = 'saqqara_serapeum', MQID = 'memphis_q_west';   // the desert edge is made later (city-quarters.js): it is looked up in the late hook
      if (!INTERIOR_ZONES[SZ]) {
        const S4 = {
          wiki: {url: 'https://en.wikipedia.org/wiki/Serapeum_of_Saqqara', title: 'Wikipedia, “Serapeum of Saqqara”'},
          louvre: {url: 'https://www.louvrelens.fr/en/?p=158567', title: 'Louvre-Lens, “Set of six sphinx statues” (Musée du Louvre N 391 A–F)'},
          livius: {url: 'https://www.livius.org/pictures/egypt/saqqara/saqqara-court-of-the-philosophers/', title: 'Livius.org, “Saqqara, Court of the Philosophers”'},
          past: {url: 'https://the-past.com/ancient-egypt/137/the-picture-desk/the-discovery-of-the-serapeum-of-saqqara/', title: 'The Past, “The Discovery of the Serapeum of Saqqara”'},
          show: {url: 'https://showcaves.com/english/eg/subterranea/Saqqara.html', title: 'Showcaves.com, “Serapeum of Saqqara”'}
        };
        const SW = 100, SH = 40, RY0 = 18, RY1 = 21, WALLX = 11;          // the road (4 tiles, 8 m) and the enclosure wall (estimates)
        const HCX = 38, HCY = 13, HR = 5;                                   // the hemicycle, north of the road, open to the south (estimate)
        const SPH = [];                                                     // sphinxes: [x, y, facing]
        const sSpecial = new Map();
        const sGrid = (() => {
          const g = []; for (let y = 0; y < SH; y++) { const r = []; for (let x = 0; x < SW; x++) r.push(x <= WALLX ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          // the dromos: low walls on both sides of the paved way, from the gate to the hemicycle
          for (let x = WALLX + 1; x <= 33; x++) { set(x, RY0 - 1, 'L'); set(x, RY1 + 1, 'L'); }
          // the sphinxes, facing each other across the avenue every 3 tiles (6 m; estimate)
          for (let x = 44; x < SW - 2; x += 3) { set(x, RY0 - 2, 'L'); SPH.push([x, RY0 - 2, 1]); set(x, RY1 + 2, 'L'); SPH.push([x, RY1 + 2, -1]); }
          // the statues of the hemicycle: eight bases on a half circle open to the road
          for (let k = 0; k < 8; k++) { const a = Math.PI * (k + .5) / 8, x = Math.round(HCX - Math.cos(a) * HR), y = Math.round(HCY - Math.sin(a) * HR * .8); set(x, y, 'L'); sSpecial.set(x + ',' + y, 'poet' + k); }
          // a few statues of animals on the walls of the dromos (their kinds after Showcaves; places: estimates)
          for (const [x, k] of [[15, 'peacock'], [19, 'leopard'], [23, 'peacock'], [27, 'lion'], [31, 'leopard']]) { sSpecial.set(x + ',' + (RY0 - 1), k); sSpecial.set((x + 1) + ',' + (RY1 + 1), k === 'peacock' ? 'siren' : k); }
          return g.map(r => r.join(''));
        })();
        const sFree = (x, y) => sGrid[y] && sGrid[y][x] === '.';
        const sScope = 'サッカラのセラペイオン（アピスの牡牛の墓所）へ向かうスフィンクスの参道、詩人と哲学者の像の半円、ドロモス（参道の奥の道）を、3世紀中葉の旅人が見たであろう姿として、1マス2 mで描いた推定図です。セラペイオンがローマ時代の初め（前30年以後）に閉じられ、その後に荒らされたこと、参道に370〜380体のスフィンクスが並んだこと、地下の大回廊の長さ（約350 m）、スフィンクスの側面のギリシア語の落書き、詩人と哲学者の像の年代は、示した出典によります。参道のうち描いた長さ、スフィンクスの間隔、道と壁の幅、半円の形と場所、ドロモスの動物の像の並び、周壁と門、門の奥の神殿、砂の積もり方、人物、遠くの階段ピラミッドまでの距離（北西へ約800 m）はすべて推定です。';
        const SZD = {id: SZ, parentZone: MQID, parentCity: 'memphis', cityNodeId: 'memphis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'サッカラ — セラペイオンの参道', shortTitle: 'サッカラ — セラペイオンの参道', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'セラペイオンの参道', theme: 'egypt_temple',
          grid: sGrid, spawn: {x: 97, y: 20}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#d6c39a', wall2: '#c8b48a', band: '#a88f62', floor: '#d9c8a0', floor2: '#d2c098'}, districtDoors: [], crowdR: 30, crowdMax: 20,
          hint: '東の端（耕地の縁からの砂の道）から入ります。西へ、砂に埋もれかけたスフィンクスの参道を進むと、詩人と哲学者の像の半円に出て、その先のドロモスがセラペイオンの閉ざされた門へ続きます。東の端から砂漠の縁へ戻れます。',
          siteScope: sScope, historyNote: sScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[SZ] = SZD;
        // The surface avenue used to end at a shut gate.  Add the Greater
        // Vaults as a separate, rock-cut visit: 1 tile represents 2 m, so the
        // 211 m main gallery occupies 106 tiles.  The 28 alternating chambers
        // and 24 hard-stone sarcophagi follow the surveyed summary cited below;
        // their individual sequence and the third-century condition are not
        // documented and remain an explicit reconstruction.
        const VZ = 'saqqara_serapeum_vaults', VW = 110, VH = 28, VC = [];
        const vGrid = (() => {
          const g = Array.from({length: VH}, () => Array(VW).fill('#'));
          for (let x = 2; x < VW - 2; x++) for (let y = 13; y <= 14; y++) g[y][x] = '.';
          for (let n = 0; n < 14; n++) {
            const cx = 7 + n * 7;
            for (const side of [-1, 1]) {
              const y0 = side < 0 ? 5 : 15, y1 = side < 0 ? 12 : 22;
              for (let y = y0; y <= y1; y++) for (let x = cx - 2; x <= cx + 2; x++) g[y][x] = '.';
              VC.push([cx, side, VC.length]);
            }
          }
          for (let x = VW - 3; x < VW; x++) for (let y = 13; y <= 14; y++) g[y][x] = '.';
          return g.map(r => r.join(''));
        })();
        const vScope = 'サッカラのセラペウム地下大回廊を、主回廊211 m・幅約3 m・高さ約4 m、交互に開く28室、現存する硬石の石棺24基という近年の岩盤工学報告と、マリエットの発掘記録・図版から1マス2 mで復元しました。回廊と室の大枠、室床が回廊より低いこと、石棺の外寸3.85×2.32×2.32 mは史料に基づきます。各室の間隔、石棺の石種・蓋のずれ・破損、岩肌の色、灯火、砂と瓦礫の量、3世紀に通れた裂け目は推定です。前30年以後に埋葬が止まり、その後に盗掘されたとみられますが、アッダーの旅する240〜270年代の各室の状態は確認できません。現代の鉄骨補強・照明・観光通路は描いていません。';
        const VZD = {id: VZ, parentZone: SZ, parentCity: 'memphis', cityNodeId: 'memphis', indoor: true, isDistrictRoom: true, interiorKind: 'tomb', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: true, openAir: false, title: 'サッカラ — セラペウム地下大回廊', shortTitle: 'セラペウム地下大回廊', sub: '閉鎖後のアピス牛墓所（1マス2 m）', badgeType: 'アピス牛の大回廊', theme: 'egypt_temple',
          grid: vGrid, spawn: {x: 106, y: 13}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'tomb', columnH: 4, wallH: 4, camPitch: .72, camDist: 13,
          archOverrides: {wall: '#8d7a61', wall2: '#75634e', band: '#514538', floor: '#6d5c48', floor2: '#5f503f'}, districtDoors: [], crowdR: 0, crowdMax: 0,
          hint: '東端の崩れた入口から、暗い主回廊を西へ進みます。南北に交互に開く低い墓室へ下りると、アピス牛の硬石の石棺があります。東端から地上参道へ戻れます。',
          siteScope: vScope, historyNote: vScope, loreKind: '発掘記録と復元', siteArtwork: null};
        INTERIOR_ZONES[VZ] = VZD;
        SZD.districtDoors.push({x: 12, y: 20, target: VZ, title: VZD.title, label: '盗掘で崩れた脇口から地下大回廊へ下る', spawn: {x: 106, y: 13}});
        for (const y of [13, 14]) VZD.districtDoors.push({x: 109, y, target: SZ, title: SZD.title, label: '崩れた入口を上り、セラペイオンの参道へ戻る', spawn: {x: 13, y: 20}});
        const VSR = {
          mariette: {url: 'https://www.petrieproject.com/book/the-serapeum-of-memphis-english-translation#scan-64', title: 'A. Mariette, The Serapeum of Memphis, ed. G. Maspero (1882), scans 64–65'},
          plate: {url: 'https://digi.ub.uni-heidelberg.de/diglit/mariette1856/0017', title: 'A. Mariette, Le Sérapéum de Memphis (1856), Greater Vaults plate'},
          rock: {url: 'https://doi.org/10.1007/978-3-031-18471-0_14', title: 'M. El Gohary et al., 30 Years of Cultural Heritage Landslides and Block Movements Risk Assessment (2023), §4'}
        };
        lore(VZD, 'layout', 75, 13, 'stoneblock', '211メートルの主回廊と28の墓室', '近年の岩盤工学報告は、主回廊を長さ211 m、幅3 m、高さ4 mとし、両側に交互に28の墓室が開き、そのうち24室に花崗岩など硬石の石棺があると記す。ゲームでは1マス2 mに縮約し、回廊を106マス、墓室を南北14室ずつ置いた。各室の正確な幅と間隔は図面をマス目に合わせた近似である。', VSR.rock, '発掘平面と現代の岩盤調査');
        lore(VZD, 'sarcophagus', 54, 18, 'stoneblock', '3.85×2.32×2.32メートルの石棺', 'マリエットが掲げたリナン＝ベイの実測では、石棺本体は長さ3.85 m、幅と高さ2.32 m、内法3.17×1.46×1.73 m。蓋は高さ約0.92 mで、総重量は約62 tと計算された。ゲームの石棺はこの外寸を1マス2 mへ換算した。個々の石棺の石種と銘文は一括して再現していない。', VSR.mariette, '前6〜前1世紀の石棺');
        lore(VZD, 'lowering', 33, 9, 'basket', '砂を抜いて石棺を下ろす', 'マリエットは、墓室の床が回廊より2〜3 m低いため、まず室を砂で回廊と同じ高さまで満たし、石棺を横木と巻揚げ機で運び入れ、下の砂を少しずつ抜いて沈めたと説明する。床には横木の痕跡があり、木製巻揚げ機二基も見つかったという。ここでは低い室床と段差だけを示し、作業中の砂や機械は置いていない。', VSR.mariette, 'マリエットの発掘観察');
        lore(VZD, 'thirdcentury', 12, 13, 'pottery', '3世紀には閉ざされた墓所', '大回廊の埋葬はプサメティコス1世治世末に始まり、末期プトレマイオス朝まで続いた。ローマ支配の始まり以後は埋葬に使われず、のちに盗掘された。240〜270年代に入口がどこまで破られ、どの蓋が動いていたかを示す同時代資料はない。ゲームの狭い侵入口、ずれた蓋、瓦礫は探索用の仮説である。', VSR.mariette, '記録された埋葬年代／3世紀の状態は推定');
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[VZ] = (e, zz, h) => {
          const St = h.St, rock = St('#7a6852'), rock2 = St('#6b5946'), granite = St('#4a3b34'), red = St('#69453d'), dark = St('#211b17'), dust = St('#927d60');
          const box = (x, y, z, w, ht, d, c, m = h.we.ashlar || h.we.stone) => e.box(x, y, z, w, ht, d, c, m);
          e.quad([-.5,.015,-.5],[VW-.5,.015,-.5],[VW-.5,.015,VH-.5],[-.5,.015,VH-.5],rock2,h.we.earth,[VW/2,-4,VH/2]);
          for (const [cx, side, n] of VC) {
            const z = side < 0 ? 8.5 : 19.5, lower = -.18;
            if ([0, 3, 24, 27].includes(n)) { box(cx, .01, z, 1.4, .12, 2.2, dust, h.we.earth); continue; }
            box(cx, lower, z, 1.16, 1.16, 1.93, n % 3 ? granite : red);
            const open = n % 5 === 1 || n % 7 === 0;
            box(cx + (open ? .38 : 0), lower + 1.16, z + (open ? side * .22 : 0), 1.22, .46, 2.02, n % 3 ? dark : red);
            box(cx, -.17, side < 0 ? 11.5 : 15.5, 4.5, .18, 1.0, rock);
            if (n % 4 === 0) box(cx + 1.5, .01, z + side * 2.0, .5, .18 + (n % 3) * .08, .4, dust, h.we.earth);
          }
          for (let x = 5; x < VW - 4; x += 11) box(x, .01, 13.5, .35, .06, 1.5, dust, h.we.earth);
        };
        if (typeof report !== 'undefined' && report.zones) report.zones.push(VZ);
        for (const y of [RY0, RY0 + 1, RY1 - 1, RY1]) SZD.districtDoors.push({x: SW - 1, y, target: MQID, title: 'メンフィス — 西の砂漠の縁', label: '砂の道を東へ、砂漠の縁へ戻る', spawn: {x: 7, y: 1}});
        const used = new Set(SZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = WALLX + 1; x <= 33; x++) for (let y = RY0; y <= RY1; y++) if (x < 14) used.add(x + ',' + y);   // the space before the gate stays open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
            if (!sFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => sFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const sLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(SZD, key, x, y, 'stoneblock', title, text, src, period); };
        sLore('avenue', spot(80, 25), '370体を超えるスフィンクス', 'ウィキペディアの「Serapeum of Saqqara」によれば、370〜380体のスフィンクスが両側に並ぶ長い参道は、おそらく第30王朝を開いたネクタネボ1世（前379/8〜361/0年）の時代に造られた。この地図に描いたのはその西の端の一部で、スフィンクスの間隔は推定である。', S4.wiki, '前4世紀');
        sLore('graffiti', spot(60, 15), 'スフィンクスの脇腹の名', 'ルーヴル＝ランス美術館の解説によれば、参道のスフィンクスは石灰岩で、獅子の体に人の頭をもつ。ナイルの谷からセラペイオンへの行列の道に、何十体も向かい合って並んでいた。側面にはギリシア語の落書きが多く、エジプトがギリシア・ローマの世界に入っていく時代に訪れた人々の名を伝える。', S4.louvre, '前380〜362年ごろ（?）');
        sLore('poets', spot(44, 9), '詩人と哲学者の半円', 'リウィウス・オルグの写真解説によれば、この半円の像はおよそ前275年のもの。左からプラトン、アリストテレス、タレス、ホメロス、ヘシオドス、パレロンのデメトリオス、ピンダロスとされる。ほかの案内ではアリストテレスの代わりにヘラクレイトスとプロタゴラスを数え、誰の像かは定まっていない。半円の形と向き、像の数は推定である。', S4.livius, '前3世紀');
        sLore('dromos', spot(22, 25), 'ディオニュソスの動物たち', 'ショーケイヴズの解説によれば、スフィンクスの参道は東からこの聖域へ続き、ドロモスにはディオニュソスの祭儀にかかわる動物のギリシア風の像――孔雀、豹、空想の生き物――が並び、詩人と哲学者の半円がネクタネボ2世の神殿の前に立っていた。この地図の像の並びと数は推定である。', S4.show, 'プトレマイオス朝');
        sLore('vaults', spot(14, 25), '地の下の長い回廊', 'ウィキペディアによれば、アピスの牡牛の墓所の「大回廊」はプサメティコス1世（前664〜610年）のときに掘りはじめられ、プトレマイオス朝に長さ約350 m、高さ5 m、幅3 mまで延ばされ、平行する作業用の通路もある。アマシス2世からプトレマイオス朝の終わりまで、牡牛の石棺は硬い石で作られ、蓋を含めて62 tに達するものもあった。それより古い「小回廊」は、ラメセス2世の子カエムワセトが掘らせた。', S4.wiki, '前13〜前1世紀');
        sLore('closed', spot(14, 14), '閉ざされた聖域', 'ウィキペディアによれば、セラペイオンには新王国からプトレマイオス朝の終わりまでのおよそ1400年に、少なくとも60頭のアピスが葬られた。だがローマ時代の初め（前30年以後）に閉じられ、その後の数百年のあいだに大がかりな盗掘を受け、地上の建物の多くは取り壊された。アピスはその後、別の場所に葬られた。アッダーの時代には、ここはすでに閉ざされて二百年以上がたっている。', S4.wiki, '前30年以後');
        sLore('mariette', spot(92, 25), '砂から出た一つの頭（後の時代）', 'ザ・パスト誌によれば、ルーヴル美術館がコプト語の写本を買いつけるためにエジプトへ送ったマリエットは、許可を待つあいだにサッカラを訪れ、行列の道の一部をなすスフィンクスに気づいた。ストラボンの記述からそれがセラペイオンへ続くと見抜き、1850年11月、許しを得ないまま人を集めて砂を除いた。参道はギリシアの哲学者の像の一団で終わり、そこから神殿への道（ドロモス）が始まっていた。', S4.past, '後の歴史（1850年）');
        sLore('where', spot(95, 15), 'この地図について', sScope, S4.wiki, '推定');
        talker(SZD, 'traveller', '名を刻む旅人 ディデュモス（創作）', 'pattig', spot(71, 15),
          'スフィンクスの脇腹に、ここへ来た印を刻んでいるんだ。前に来た人たちの名も、ほら、たくさんある。',
          [['何と書いてあるの？', 'ギリシア語の名ばかりさ。「誰それ、ここに来たる」とね。ずいぶん古い名もある。'],
           ['奥はまだ聖域なの？', '奥の大きな墓は、もう閉じられたと聞く。牡牛はいまは別の所に葬られるそうだ。']],
          {sex: 'm', skin: '#b08a68', hair: '#3a2a1c', hairStyle: 'short', beard: 'short', tunic: '#e0d6c0', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a5a3a'}, head: 'none', props: []});
        talker(SZD, 'sweeper', '砂を払う老人 ホル（創作）', 'pattig', spot(53, 24),
          '風が一晩吹けば、スフィンクスは首まで砂の中だ。わしは朝ごとに、顔だけでも払ってやっている。',
          [['どうして払うの？', '父も祖父も、この道を守る家だった。頼まれた仕事ではないがね。'],
           ['門の奥へ行ける？', '正門は閉ざされている。だが北寄りの石が崩れ、盗掘人が通ったような狭い穴がある。中の状態はわしにも分からん。入るなら灯りを切らすな。']],
          {sex: 'm', skin: '#8f6446', hair: '#d8d0c0', hairStyle: 'short', beard: 'full', tunic: '#cbb89a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        // the hook: sand over everything, dunes, the half-buried sphinxes, the paved dromos with its walls and animals, the
        // hemicycle, the enclosure wall with its closed gate, the temple behind it and the Step Pyramid far to the south-east
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const sand = St('#d8c49a'), sand2 = St('#d0ba8c'), sand3 = St('#e0cea6'), lime = St('#e2d6bc'), lime2 = St('#d6c8aa'), stone = St('#c9b590'), dark = St('#3a3026');
          const pave = St('#cdbf9f'), mud = St('#b29c78'), mud2 = St('#a68e6a');
          // the ground: sand, inside and beyond the map
          e.quad([-300, -.02, -300], [500, -.02, -300], [500, -.02, 500], [-300, -.02, 500], sand, EA, [50, -5, 20]);
          e.quad([-.5, .02, -.5], [SW - .5, .02, -.5], [SW - .5, .02, SH - .5], [-.5, .02, SH - .5], sand, EA, [50, -5, 20]);
          // dunes: low mounds of sand across the plateau (estimates)
          for (let i = 0; i < 90; i++) {
            const x = -60 + hash(i, 1) * 260, z = -60 + hash(i, 2) * 160;
            if (x > WALLX - 1 && x < SW + 1 && z > RY0 - 4 && z < RY1 + 4) continue;
            const r = 2 + hash(i, 3) * 6, ht = .2 + hash(i, 4) * .9;
            e.prism(xi(x, z, r, 10), 0, ht * .6, [sand, sand2, sand3][i % 3], EA); e.prism(xi(x + .3, z - .2, r * .6, 10), ht * .6, ht, [sand3, sand, sand2][i % 3], EA);
          }
          // the road of the avenue: sand drifted across it, a little darker where it is walked (estimate)
          e.quad([33.5, .028, RY0 - .5], [SW - .5, .028, RY0 - .5], [SW - .5, .028, RY1 + .5], [33.5, .028, RY1 + .5], sand2, EA, [70, -5, 20]);
          // the paved dromos between its walls (estimates)
          e.quad([WALLX + .5, .03, RY0 - .5], [33.5, .03, RY0 - .5], [33.5, .03, RY1 + .5], [WALLX + .5, .03, RY1 + .5], pave, PL, [22, -5, 20]);
          for (let x = WALLX + 1; x <= 33; x += 2) e.quad([x - .5, .034, RY0 - .5], [x + .5, .034, RY0 - .5], [x + .5, .034, RY1 + .5], [x - .5, .034, RY1 + .5], lime2, PL, [x, -5, 20]);
          for (const zw of [RY0 - 1, RY1 + 1]) { box((WALLX + 34) / 2, 0, zw, 33 - WALLX, .55, .7, lime); box((WALLX + 34) / 2, .55, zw, 33 - WALLX, .08, .8, lime2); }   // low walls (height: estimate)
          // sand heaped against the dromos walls on the outside
          for (const [zw, s] of [[RY0 - 1, -1], [RY1 + 1, 1]]) e.quad([WALLX + 1, .02, zw + s * 1.8], [33.5, .02, zw + s * 1.6], [33.5, .4, zw + s * .45], [WALLX + 1, .4, zw + s * .45], sand3, EA, [22, 5, zw + s * 3]);
          // a sphinx: a plinth, the lion's body, the forepaws and the human head with the nemes; sand piled round it to a
          // varying height (Strabo saw some buried to the head, some half visible)
          const sphinx = (x, z, f, buried) => {
            const L = 1.05, B = .42, s = f;                                // about 2 m long (estimate); body along x, facing the road
            box(x, 0, z, L + .2, .22, B + .2, stone);
            box(x - .08, .22, z, L * .78, .34, B, lime);                    // body
            box(x - .38, .22, z, .3, .42, B * .95, lime);                   // haunch
            box(x + .38, .22, z + s * (B / 2 + .12), .16, .1, .26, lime2);  // forepaws towards the road
            box(x + .36, .56, z + s * .03, .26, .3, .24, lime);             // head
            box(x + .36, .5, z + s * .03, .34, .28, .3, lime2);             // nemes
            // sand blown against the back and the far side, leaving the face clear (heights vary; estimate)
            e.prism(xi(x - .45, z - s * .25, .62, 10), 0, .2 + buried * .45, sand3, EA);
            e.prism(xi(x - .1, z - s * .4, .5, 10), 0, .1 + buried * .35, sand, EA);
            e.prism(xi(x - .7, z - s * .05, .4, 9), 0, .12 + buried * .3, sand2, EA);
          };
          for (const [x, y, f] of SPH) sphinx(x, y, f, .25 + hash(x, y) * .75);
          // the hemicycle: eight statues on bases round a paved half circle, open to the road (form: estimate)
          e.prism(xi(HCX, HCY, HR + .8, 24), 0, .05, pave, PL);
          for (const [k, kind] of sSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind.startsWith('poet')) {
              box(x, 0, y, .9, .9, .9, stone); box(x, .9, y, .8, .08, .8, lime2);
              e.prism(xi(x, y, .26, 10), .98, 2.15, lime, ASH); e.prism(xi(x, y, .2, 10), 2.15, 2.3, lime, ASH); e.prism(xi(x, y, .15, 10), 2.3, 2.55, lime2, ASH);
              box(x + .18, 1.5, y, .14, .4, .5, lime2);                     // a fold of the mantle (estimate)
            } else if (kind === 'peacock') { box(x, .63, y, .2, .25, .2, lime); e.prism(xi(x - .25, y, .32, 10), .63, .67, lime2, ASH); box(x + .05, .88, y, .08, .18, .08, lime); }
            else if (kind === 'leopard' || kind === 'lion') { box(x, .63, y, .7, .28, .22, lime); box(x + .38, .73, y, .2, .22, .2, lime2); }
            else if (kind === 'siren') { box(x, .63, y, .3, .25, .25, lime); e.prism(xi(x, y, .1, 8), .88, 1.15, lime2, ASH); }
          }
          // the enclosure wall of the Serapeum (mud brick) with a stone gate, its leaves shut; the temple beyond (estimates)
          box(WALLX - 1, 0, 9, 3, 4.5, 18, mud); box(WALLX - 1, 0, 31, 3, 4.5, 18, mud2);
          box(WALLX - 1, 0, -30, 3, 4.5, 60, mud2); box(WALLX - 1, 0, 70, 3, 4.5, 60, mud);
          box(WALLX - .6, 0, 19.5, 2.2, 6.0, 4.6, stone); box(WALLX - .6, 6.0, 19.5, 2.4, .4, 5.0, lime);   // the gate
          box(WALLX + .55, 0, 18.45, .1, 3.6, .72, St('#6a4c30'), h.we.wood); box(WALLX + .55, 0, 20.55, .1, 3.6, .72, St('#6a4c30'), h.we.wood); // closed leaves, breached at the centre (reconstruction)
          for (const z of [18.45, 20.55]) box(WALLX + .62, 1.8, z, .04, .1, .4, St('#9a8a6a'), h.we.wood);
          e.quad([WALLX + .5, .04, 21.6], [WALLX + 3.5, .04, 22.4], [WALLX + 3.5, .9, 21.9], [WALLX + .5, 1.4, 21.4], sand3, EA, [WALLX + 2, 5, 23]);   // sand against the gate
          box(-8, 0, 19.5, 12, 5.5, 14, lime2); box(-8, 5.5, 19.5, 12.4, .5, 14.4, lime);                     // the temple (estimate)
          for (let i = 0; i < 4; i++) box(-1.8, 0, 14.5 + i * 3.3, .6, 4.6, .6, lime);                         // its columns
          box(-20, 0, 6, 8, 3.2, 6, lime2); box(-20, 0, 33, 8, 3.2, 6, lime2);                                 // chapels (estimate)
          // the Step Pyramid of Djoser, about 800 m south-east (its six steps; place and size approximate)
          const DX = 340, DZ = 300;
          for (let k = 0; k < 6; k++) { const s = 1 - k * .13; box(DX, k * 5.2, DZ, 60 * s, 5.2, 54 * s, k % 2 ? stone : lime2); }
        };
        // the crowd: a few visitors on the avenue and at the hemicycle (estimates)
        {
          let seed = 401; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...SZD.furniture, ...SZD.npcs, ...SZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => sFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .35 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[90, 19, 50, 19], [86, 20, 40, 20], [70, 21, 35, 21], [34, 18, 16, 18]]) if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], []])), x0, y0, x1, y1);
          for (const [x, y] of [[38, 15], [36, 14], [40, 14]]) if (free(x, y)) add(town([], 'm'), x, y, x, y, Math.PI);
          SZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a gap in the north side of the desert edge (7, 0)
        window.mhSerapeumLate = () => {
          const MQ = OVERWORLD_ZONES[MQID] || INTERIOR_ZONES[MQID]; if (!MQ || SZD.__door) return; SZD.__door = true;
          const r = MQ.grid[0]; if (r && r[7] !== ':') MQ.grid[0] = r.slice(0, 7) + ':' + r.slice(8);
          (MQ.districtDoors = MQ.districtDoors || []).push({x: 7, y: 0, target: SZ, title: 'サッカラのセラペイオンの参道', label: '北の砂の道を、セラペイオンの参道へ', spawn: {x: 97, y: 20}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhSerapeum) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhSerapeumLate(); } catch (err) { console.error(err); } return r; };
            f.__mhSerapeum = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhSerapeumLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(SZ);
      }
    }
    /*mh-saqqara-serapeum-end*/
