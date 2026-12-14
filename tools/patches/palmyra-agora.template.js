    /*mh-palmyra-agora*/
    {
      // ===== 2026-12-15 (28): Palmyra (Tadmor) — the middle of the city as a traveller of 272 might have found it, walked at 2 m a
      // tile: the central stretch of the Great Colonnade with statues on the brackets of its columns, the baths on its north side,
      // the theatre (its upper seats never finished) in its semicircular colonnaded piazza and the street to the South Gate, the
      // agora with the hall of the council, the banquet hall, a large hall to its east and the Tariff Court, and the sanctuary of
      // Nabu. From the sources (read in search results, 2026-12-15): the names (Wikipedia); the colonnade, its widths, its central
      // section of the early 3rd century and the inscriptions of Odaenathus and Zenobia before the theatre (Wikipedia; Ancient
      // History Sites); the brackets (Butler 1903; Getty); the theatre (Wikipedia; Ancient History Sites; French Ministry of Culture;
      // Aarhus University; UNESCO); the agora (Encyclopaedia Universalis; Aarhus University; Rome Art Lover; AJA); the tax law of
      // 137 (JRS; Penn Museum; Matthews; Wikipedia; Syria Photo Guide); the sanctuary of Nabu (French Ministry of Culture; Wikipedia);
      // the baths (French Ministry of Culture; Rome Art Lover); Addā, Nafšā and Queen Tadi (Encyclopaedia Iranica; Wikipedia); the
      // fall of 272 and the revolt of 273 (French Ministry of Culture; RIC; Historia Augusta); the camp of Diocletian (Wikipedia;
      // Juchniewicz); the destructions of 2015 and 2017 (UNESCO; NPR; ASOR; Press Herald). The plan, the place, size and orientation
      // of every building and the people are estimated.
      const LZ = 'palmyra_agora', CZ = 'palmyra';
      if (!INTERIOR_ZONES[LZ]) {
        const S12 = {
          wp: {url: 'https://en.wikipedia.org/wiki/Palmyra', title: 'Wikipedia, “Palmyra”'},
          gc: {url: 'https://en.wikipedia.org/wiki/Great_Colonnade_at_Palmyra', title: 'Wikipedia, “Great Colonnade at Palmyra”'},
          ah: {url: 'https://www.ancient-history-sites.com/?p=262238', title: 'Ancient History Sites, “Great Colonnade at Palmyra”'},
          bu: {url: 'https://digi.ub.uni-heidelberg.de/diglit/butler1903/0080', title: 'H. C. Butler, Architecture and Other Arts (1903), p. 50'},
          gt: {url: 'https://getty.edu/research/exhibitions_events/exhibitions/palmyra/colonnade_street.html', title: 'Getty Research Institute, The Legacy of Ancient Palmyra, “Colonnade Street”'},
          th: {url: 'https://en.wikipedia.org/wiki/Roman_Theatre_at_Palmyra', title: 'Wikipedia, “Roman Theatre at Palmyra”'},
          ah2: {url: 'https://www.ancient-history-sites.com/?p=133213', title: 'Ancient History Sites, “Roman Theatre at Palmyra”'},
          fr: {url: 'https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices', title: 'Ministère de la Culture, Palmyre, “Public and monumental edifices”'},
          au: {url: 'https://projects.au.dk/archivearcheology/cultural-heritage-resources/virtual-exhibition-excavating-archives-narratives-from-20th-century-palmyra/excavating-archives-narratives-from-20th-century-palmyra/12', title: 'Aarhus University, Excavating Archives: Narratives from 20th-century Palmyra'},
          un: {url: 'https://whc.unesco.org/en/news/1620', title: 'UNESCO World Heritage Centre, news 1620 (20 January 2017)'},
          np: {url: 'https://www.npr.org/sections/thetwo-way/2017/01/20/510732864/isis-destroys-ancient-theater-tetrapylon-in-palmyra-syria-says', title: 'NPR, “ISIS destroys ancient theater, tetrapylon in Palmyra” (2017)'},
          uv: {url: 'https://www.universalis.fr/encyclopedie/palmyre/3-la-civilisation-palmyrenienne/', title: 'Encyclopaedia Universalis, “Palmyre: la civilisation palmyrénienne”'},
          ra: {url: 'https://www.romeartlover.it/Palmyra4.html', title: 'Rome Art Lover, “Palmyra — other monuments”'},
          aj: {url: 'https://ajaonline.org/book-review/574/', title: 'AJA 112.3 (2008), review of Delplace & Dentzer-Feydy, L’agora de Palmyre'},
          jr: {url: 'https://www.cambridge.org/core/journals/journal-of-roman-studies/article/abs/tax-law-of-palmyra-evidence-for-economic-history-in-a-city-of-the-roman-east/CED2838692D345805DDC987CE74BC17A', title: 'J. F. Matthews, “The Tax Law of Palmyra”, JRS 74 (1984)'},
          mt: {url: 'https://ostia-antica.org/dict/topics/portorium/images/palmyrene-tariff.pdf', title: 'J. F. Matthews, “The Tax Law of Palmyra”, JRS 74 (1984), p. 173 (PDF)'},
          pm: {url: 'https://penn.museum/sites/journal/9012', title: 'Penn Museum, Museum Journal (on the Palmyrene tariff)'},
          tf: {url: 'https://en.wikipedia.org/wiki/Palmyra_Tariff', title: 'Wikipedia, “Palmyra Tariff”'},
          sp: {url: 'https://syriaphotoguide.com/?p=9450', title: 'Syria Photo Guide, “Palmyra – Agora & Tariff Court”'},
          nb: {url: 'https://archeologie.culture.gouv.fr/palmyre/en/mediatheque/sanctuary-nabu-palmyra', title: 'Ministère de la Culture, Palmyre, “Sanctuary of Nabu in Palmyra” (reconstruction, J. Seigne & N. Nony)'},
          os: {url: 'https://archeologie.culture.gouv.fr/palmyre/en/other-sanctuaries', title: 'Ministère de la Culture, Palmyre, “Other sanctuaries”'},
          nw: {url: 'https://wikiwand.com/en/articles/Temple_of_Nabu_(Palmyra)', title: 'Wikiwand (Wikipedia), “Temple of Nabu (Palmyra)”'},
          ir: {url: 'https://iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p', title: 'Encyclopaedia Iranica, “Addā”'},
          ma: {url: 'https://en.wikipedia.org/wiki/Mar_Adda', title: 'Wikipedia, “Mar Adda”'},
          zn: {url: 'https://en.wikipedia.org/wiki/Zenobia', title: 'Wikipedia, “Zenobia”'},
          ca: {url: 'https://archeologie.culture.gouv.fr/palmyre/en/conflict-aurelian', title: 'Ministère de la Culture, Palmyre, “The conflict with Aurelian”'},
          ric: {url: 'https://ric.mom.fr/en/info/hist3', title: 'RIC (Maison de l’Orient), Aurelian, historical outline'},
          ha: {url: 'https://sourcebooks.web.fordham.edu/ancient/vopiscus-aurelian1.asp', title: 'Historia Augusta (“Vopiscus”), Aurelian, Fordham Ancient History Sourcebook'},
          dc: {url: 'https://www.wikiwand.com/en/articles/Camp_of_Diocletian', title: 'Wikiwand (Wikipedia), “Camp of Diocletian”'},
          ju: {url: 'https://digi.ub.uni-heidelberg.de/diglit/studia_palmyrenskie2013/0196', title: 'K. Juchniewicz, “Late Roman fortifications in Palmyra”, Studia Palmyreńskie 12 (2013)'},
          as: {url: 'https://asor.org/?p=53551', title: 'ASOR Cultural Heritage Initiatives (on the theatre and the Tetrapylon, 2017)'},
          ph: {url: 'https://www.pressherald.com/?p=4494082', title: 'Press Herald (AP), January 2017'}
        };
        const PW = 130, PH = 100;
        const CO = {colN: 6, road: [7, 10], colS: 11, wallS: 15};                    // the Great Colonnade, running east–west across the top
        const TH = {cx: 82, cy: 22, orch: 5.9, ima: 14.5, cav: 23, ring: 25, w0: 26.5, w1: 27.5, st: [62, 102, 16, 18], pul: [66, 98, 19, 21]};
        const SEN = [3, 14, 17, 25], TRI = [18, 32, 17, 25], AG = [3, 38, 28, 69], ANX = [42, 54, 30, 64], TAR = [28, 46, 71, 89];
        const NAB = {t: [112, 128, 16, 70], pod: [117, 125, 33, 51]};
        const SS = {x0: 80, x1: 84, cL: 79, cR: 85, wL: 76, wR: 88};               // the colonnaded street to the South Gate
        const OPEN15 = [[15, 17], [34, 40], [56, 61], [103, 108], [116, 125]];
        const HOUSES = [[42, 54, 16, 27], [3, 24, 73, 95], [50, 74, 53, 71], [50, 74, 77, 96], [28, 46, 92, 97], [90, 110, 53, 71], [90, 110, 77, 96], [112, 128, 77, 96]];
        const dT = (x, y) => Math.hypot(x - TH.cx, y - TH.cy), aT = (x, y) => Math.atan2(y - TH.cy, x - TH.cx) * 180 / Math.PI;
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push('.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          const rect = (x0, x1, y0, y1, keep) => { for (let x = x0; x <= x1; x++) { set(x, y0, 'L'); set(x, y1, 'L'); } for (let y = y0; y <= y1; y++) { set(x0, y, 'L'); set(x1, y, 'L'); } for (const [x, y] of keep || []) set(x, y, '.'); };
          // the edges; the buildings north of the colonnade; the columns; the back wall of the south portico with its openings
          fill(0, PW - 1, 0, 2, 'L'); for (let y = 0; y < PH; y++) { if (y < CO.road[0] || y > CO.road[1]) { set(0, y, 'L'); set(PW - 1, y, 'L'); } } fill(0, PW - 1, PH - 1, PH - 1, 'L');
          for (let x = 1; x < PW - 1; x += 2) { set(x, CO.colN, 'L'); set(x, CO.colS, 'L'); }
          for (let x = 0; x < PW; x++) if (!OPEN15.some(([a, b]) => x >= a && x <= b)) set(x, CO.wallS, 'L');
          // the hall of the council (a horseshoe bench), the banquet hall (benches along the walls)
          rect(SEN[0], SEN[1], SEN[2], SEN[3], [[8, SEN[3]], [9, SEN[3]]]);
          for (let y = 19; y <= 23; y++) { set(5, y, 'L'); set(12, y, 'L'); } for (let x = 5; x <= 12; x++) set(x, 19, 'L');
          rect(TRI[0], TRI[1], TRI[2], TRI[3], [[25, TRI[3]], [26, TRI[3]]]);
          for (let x = TRI[0] + 1; x < TRI[1]; x++) set(x, TRI[2] + 1, 'L'); for (let y = TRI[2] + 1; y <= TRI[3] - 2; y++) { set(TRI[0] + 1, y, 'L'); set(TRI[1] - 1, y, 'L'); }
          // the agora: the outer wall with doors, the portico columns inside
          rect(AG[0], AG[1], AG[2], AG[3], [[9, AG[2]], [10, AG[2]], [25, AG[2]], [26, AG[2]], [35, AG[2]], [AG[1], 45], [AG[1], 46], [AG[1], 58], [AG[0], 48], [AG[0], 49], [34, AG[3]], [35, AG[3]], [12, AG[3]], [13, AG[3]]]);
          for (let x = AG[0] + 3; x <= AG[1] - 3; x += 2) { set(x, AG[2] + 3, 'L'); set(x, AG[3] - 3, 'L'); }
          for (let y = AG[2] + 5; y <= AG[3] - 5; y += 2) { set(AG[0] + 3, y, 'L'); set(AG[1] - 3, y, 'L'); }
          // the large hall east of the agora (perhaps a basilica): two rows of columns inside
          rect(ANX[0], ANX[1], ANX[2], ANX[3], [[ANX[0], 46], [ANX[0], 47], [48, ANX[2]], [48, ANX[3]]]);
          for (let y = ANX[2] + 3; y <= ANX[3] - 3; y += 3) { set(45, y, 'L'); set(51, y, 'L'); }
          // the Tariff Court
          rect(TAR[0], TAR[1], TAR[2], TAR[3], [[34, TAR[2]], [35, TAR[2]], [TAR[1], 80], [TAR[1], 81]]);
          set(38, TAR[2] + 1, 'L'); set(39, TAR[2] + 1, 'L');                                                           // the stele of the tax law
          // the theatre: the stage building, the stage, the finished seats, the unfinished outer part with its radial walls,
          // the columns of the piazza and its outer wall, open to the street to the South Gate
          fill(TH.st[0], TH.st[1], TH.st[2], TH.st[3], 'L'); fill(TH.pul[0], TH.pul[1], TH.pul[2], TH.pul[3], 'L');
          for (let y = TH.cy + 1; y < PH; y++) for (let x = 0; x < PW; x++) { const d = dT(x, y), a = aT(x, y);
            if (d > TH.orch && d <= TH.ima) set(x, y, 'L');
            else if (d > TH.ima && d <= TH.cav && [20, 40, 60, 80, 100, 120, 140, 160].some(k => Math.abs(a - k) < 1.6)) set(x, y, 'L');
            else if (d > TH.w0 && d <= TH.w1 && !(x >= SS.x0 && x <= SS.x1)) set(x, y, 'L'); }
          for (let k = 3; k < 180; k += 7) { const r = k * Math.PI / 180; set(Math.round(TH.cx + Math.cos(r) * TH.ring), Math.round(TH.cy + Math.sin(r) * TH.ring), 'L'); }
          // the street to the South Gate: columns and the back walls of its porticoes
          const sy0 = Math.ceil(TH.cy + TH.w1);
          for (let y = sy0; y < PH; y++) { set(SS.wL, y, 'L'); set(SS.wR, y, 'L'); if (y % 2) { set(SS.cL, y, 'L'); set(SS.cR, y, 'L'); } }
          for (const y of [73, 74, 75]) { set(SS.wL, y, '.'); set(SS.wR, y, '.'); }
          // the sanctuary of Nabu: the wall of the court with the north gate of ten columns and the south gate, the portico, the temple
          rect(NAB.t[0], NAB.t[1], NAB.t[2], NAB.t[3], [[119, NAB.t[3]], [120, NAB.t[3]], [121, NAB.t[3]], [122, NAB.t[3]]]);
          for (let x = 116; x <= 125; x++) set(x, NAB.t[2], x % 2 ? '.' : 'L');
          for (let x = NAB.t[0] + 2; x <= NAB.t[1]; x += 2) { set(x, NAB.t[2] + 2, x >= 115 && x <= 126 ? '.' : 'L'); set(x, NAB.t[3] - 2, x >= 118 && x <= 123 ? '.' : 'L'); }
          for (let y = NAB.t[2] + 4; y <= NAB.t[3] - 4; y += 2) set(NAB.t[0] + 2, y, 'L');
          fill(NAB.pod[0], NAB.pod[1], NAB.pod[2], NAB.pod[3], 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'パルミラ（タドモル）の町の中ほど――大列柱道路の中央の区間と、柱の持ち送りに立つ像、道の北の浴場、半円の列柱の広場に囲まれた劇場（上の客席は未完成）と南の門へ向かう道、アゴラと評議の小さな広間、宴の広間、東の大きな広間、関税の中庭、ナブー神の神域――を、272年の旅人が見たであろう姿として、1マス2 mで描いた推定図です。町の名（ウィキペディア）、列柱道路の幅と年代、劇場の前の柱の碑文（ウィキペディア、エンシェント・ヒストリー・サイツ）、柱の持ち送り（バトラー、ゲッティ研究所）、劇場（ウィキペディア、フランス文化省、オーフス大学、ユネスコ）、アゴラ（ユニヴェルサリス百科事典、オーフス大学、ローム・アート・ラヴァー、アメリカ考古学雑誌）、137年の関税法（マシューズ、ペン博物館、ウィキペディア）、ナブー神の神域（フランス文化省、ウィキペディア）、浴場（フランス文化省）、アッダーとナフシャーと女王タディ（イラン百科事典、ウィキペディア）、272年の陥落と273年の反乱（フランス文化省、ローマ皇帝貨幣目録、『ヒストリア・アウグスタ』）、ディオクレティアヌスの陣営（ウィキペディア、ユフニェヴィチ）、2015年と2017年の破壊（ユネスコ、NPR、ASOR）は、示した出典によります。町の平面、すべての建物の位置・大きさ・向き、人物は推定です。泉エフカはこの地図の外にあり、地図の中に水はありません。建物の屋根は中を見せるため省き、家々は見通しのため低く描きました。';
        const PZD = {id: LZ, parentZone: CZ, parentCity: 'palmyra', cityNodeId: 'palmyra', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'パルミラ — 列柱道路と劇場とアゴラ', shortTitle: 'パルミラ — 列柱道路と劇場とアゴラ', sub: '272年の姿の推定図（1マス2 m）', badgeType: '隊商の町', theme: 'desert',
          grid: pGrid, spawn: {x: 3, y: 8}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e0c89c', wall2: '#d2b888', band: '#9a7a4e', floor: '#d6c19a', floor2: '#cbb48c'}, districtDoors: [], crowdR: 30, crowdMax: 24,
          hint: '大列柱道路の西の端に出ます。道の南には評議の広間、宴の広間、アゴラがあり、アゴラの南東に関税の中庭があります。道の南の中ほどに劇場があり、半円の列柱の広場から南の門への道が出ています。道の北は浴場。東の端の手前にナブー神の神域があり、東の端から、ベール神殿の地区へ行けます。西の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[LZ] = PZD;
        for (let y = CO.road[0]; y <= CO.road[1]; y++) {
          PZD.districtDoors.push({x: 0, y, target: CZ, title: 'タドモル／パルミラの町', label: '西へ、町へ戻る', spawn: {x: 6, y: 8}});
          PZD.districtDoors.push({x: PW - 1, y, target: 'palmyra_q_bel', title: 'ベール神殿の地区', label: '東へ、ベール神殿の地区へ', spawn: {x: 1, y: 5}});
        }
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW - 1; x++) for (let y = CO.road[0]; y <= CO.road[1]; y++) used.add(x + ',' + y);   // the carriageway stays open
        for (let x = 55; x <= 109; x++) used.add(x + ',' + TH.cy);                                                 // the passage along the stage
        for (let y = 49; y < PH; y++) for (let x = SS.x0; x <= SS.x1; x++) used.add(x + ',' + y);
        for (const [x, y] of [[8, 24], [9, 24], [8, 26], [9, 26], [25, 24], [26, 24], [25, 26], [26, 26], [9, 29], [10, 29], [9, 27], [10, 27], [25, 27], [25, 29], [26, 29], [35, 27], [35, 29], [39, 45], [39, 46], [37, 45], [37, 46], [39, 58], [37, 58], [1, 48], [2, 48], [4, 48], [4, 49],
          [34, 70], [35, 70], [34, 68], [35, 68], [12, 70], [13, 70], [12, 68], [13, 68], [34, 72], [35, 72], [47, 80], [47, 81], [45, 80], [45, 81], [41, 46], [41, 47], [43, 46], [43, 47], [48, 29], [48, 31], [48, 65], [48, 63],
          [119, 71], [120, 71], [121, 71], [122, 71], [119, 69], [120, 69], [121, 69], [122, 69], [117, 17], [119, 17], [121, 17], [123, 17], [125, 17]]) used.add(x + ',' + y);
        for (let x = 77; x <= 87; x++) for (const y of [73, 74, 75]) used.add(x + ',' + y);
        for (const [x, y] of [[8, 25], [9, 25], [25, 25], [26, 25], [9, 28], [10, 28], [25, 28], [26, 28], [35, 28], [38, 45], [38, 46], [38, 58], [3, 48], [3, 49], [34, 69], [35, 69], [12, 69], [13, 69], [34, 71], [35, 71], [46, 80], [46, 81], [42, 46], [42, 47], [48, 30], [48, 64]]) used.add(x + ',' + y);   // the doorways
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('name', spot(6, 4), 'タドモルとパルミラ', 'ウィキペディアのまとめによれば、「タドモル」という名の記録は前2千年紀の初めにさかのぼり、前18世紀のマリの楔形文字の粘土板には「タ・アド・ミ・イル」と書かれている。ギリシア語の名パルミラを最初に記したのは1世紀の大プリニウスで、多くの学者は、この名がタドモルから来たと考えている。', S12.wp, '前2千年紀〜');
        pLore('colonnade', spot(12, 13), '大列柱道路', 'ウィキペディアの記事「大列柱道路」によれば、大列柱道路はパルミラの大通りで、長さは1,200 mあった。中央の区間の工事は3世紀の初め、記念門から始まり、テトラピュロンまで延びた。記事は本道の幅を22.7 m、歩道の幅を6.7 mとするが、どこからどこまでを測った幅かは、この記事からは分かりにくい。この地図では、柱と柱のあいだを約8 m、両側の柱廊を約6 mとした（推定）。', S12.gc, '3世紀初め');
        pLore('brackets', spot(30, 4), '柱の持ち送りと像', 'バトラー（1903年）によれば、列柱の柱の多くには像を載せる持ち送りがあり、それはどれも、柱の上と中の三分の一のあいだに差し込んだ一つの石の胴に彫り出されている。ゲッティ研究所の展示によれば、持ち送りにはかつて何百もの等身大の青銅の像が立ち、その銘には、列柱のどの区間をどの部族が建てたかも記されていた。この地図の像の数と姿は推定である。', S12.bu, '2〜3世紀');
        pLore('kings', spot(76, 13), 'オダイナトとゼノビアの柱', 'エンシェント・ヒストリー・サイツのまとめによれば、劇場の前の列柱の柱には、パルミラの支配者オダイナトと女王ゼノビアを讃える碑文が刻まれていて、その年代は257年から267年にあたる。アッダーが通るころ、碑文が讃える二人は、すでに世にない王と、ローマに背いた女王だった。', S12.ah, '257〜267年');
        pLore('theatre', spot(70, 23), '劇場', 'ウィキペディアのまとめによれば、劇場は大列柱道路の南西にある、82 m×104 mの半円の列柱の広場の真ん中に建てられ、広場は町の南の門へ向かって開いている。劇場は未完成で、主な入口（アディトゥス・マクシムス）の幅は3.5 m、石を敷いたオーケストラは直径23.5 m、それを囲む壁の直径は20.3 m。年代は、この記事は2世紀のセウェルス朝とし、フランス文化省は3世紀初め、オーフス大学は3世紀前半とする。', S12.th, '2世紀末〜3世紀前半');
        pLore('cavea', spot(64, 34), '未完成の客席', 'エンシェント・ヒストリー・サイツのまとめによれば、未完成の客席は直径92 mで、完成したのはオーケストラを囲むいちばん下の段（イマ・カウェア）だけだった。この地図では、下の段を石の客席とし、その外側を、放射状の土台の壁だけが立つ工事の途中の姿として描いた（推定）。', S12.ah2, '3世紀');
        pLore('theatre_later', spot(102, 23), '劇場のその後（後の時代）', 'ユネスコの発表（2017年1月20日）によれば、衛星画像により、パルミラのテトラピュロンが壊され、劇場の舞台の正面の一部がひどく傷んだことが確かめられた。NPR によれば、シリアの文化財局長は、劇場の正面とテトラピュロンがほとんど壊されたと伝えた。アッダーの時代よりずっと後のことである。', S12.un, '後の時代（2017年）');
        pLore('agora', spot(20, 40), 'アゴラ', 'ユニヴェルサリス百科事典によれば、アゴラは71 m×84 mの広い中庭で、その柱廊は、隊商の人々、軍人、役人をかたどった二百をこえる像で飾られていた。この地図のアゴラの大きさは、この数字に合わせた。入口の数と位置は推定である。', S12.uv, '1〜3世紀');
        pLore('gallery', spot(20, 58), '名士の像の並ぶ広場', 'オーフス大学の展示によれば、ローマ時代のパルミラの中心はアゴラで、町の西の側、アッラト神殿とベール神殿のほぼ中間にあった。最も名誉なことは、目立つ場所、すなわちアゴラに像を立ててもらうことで、町で最も大事な公の場は、名高いパルミラ人の像の並ぶ場でもあった。アゴラの隣の二つの建物は、評議会の集まる場と、未完成のバシリカだったかもしれない。', S12.au, 'ローマ時代');
        pLore('senate', spot(9, 26), '評議の小さな広間', 'ローム・アート・ラヴァーのまとめによれば、アゴラに接する小さな広間は、馬蹄形の小さな腰掛けがあることから「元老院」と呼ばれている。おそらくはアゴラを預かる役人たちの集まる部屋だったが、部族の長たちが集まった広間だったのかもしれない。', S12.ra, 'ローマ時代');
        pLore('banquet', spot(29, 26), '宴の広間', '同じまとめによれば、アゴラの柱廊の一方に、宴のための広間があった。公の儀式にも、商いの集まりにも使われ、人々は壁ぞいの腰掛けに、墓の浮き彫りに見るような姿で横になった。この地図の広間の場所は推定である。', S12.ra, 'ローマ時代');
        pLore('annex', spot(40, 52), '東の大きな広間', 'アメリカ考古学雑誌の書評によれば、アゴラとその周りの建物を扱った本には、アゴラの東にある大きな建物（いわゆる「付属の広間」）を近年シリアの調査隊が掘った報告も収められていて、この建物は市場をかねたバシリカだったかもしれない。この地図の内部の柱の並びは推定である。', S12.aj, 'ローマ時代');
        pLore('tariff', spot(36, 70), '関税の中庭', 'シリア・フォト・ガイドによれば、アゴラの南東に関税の中庭が接していて、隊商はここで町に税を納めたとされる。1881年、ロシア＝アルメニア系の学者アバメレク＝ラザレフが、この場所で137年のパルミラの関税法の碑文を見つけた。ウィキペディアのまとめによれば、碑文は石灰岩にギリシア語とパルミラ語で刻まれ、今はサンクトペテルブルクにある。この地図の碑の場所は推定である。', S12.sp, '137年');
        pLore('taxlaw', spot(40, 74), '137年の関税法', 'マシューズの論文の要旨によれば、137年、パルミラの評議会は、町に運び込まれ、町から運び出される品と、町のなかで提供される務めに課す税の表と規則を改め、公にすることを決めた。ペン博物館の雑誌の訳によれば、評議会は、法に書かれていない品を役人たちが調べて新しい請負の契約に入れ、慣わしで決まっていた税を品ごとに書き込むよう定め、税の請負人が表より多くを取らないよう見張ることを命じた。', S12.jr, '137年');
        pLore('local', spot(32, 86), '税の表が語るもの', 'マシューズ（1984年）によれば、関税法は、東西の隊商交易よりも、屠るための家畜、毛を刈るために連れて来られる羊、遊女の務め、町の領内での放牧の権利など、町の暮らしにかかわるものを多く扱っている。パルミラはローマ時代の町の壮麗さにもかかわらず、砂漠の経済と慣わしに囲まれたオアシスの町だった、と論じる。', S12.mt, '137年');
        pLore('nabu', spot(114, 30), 'ナブー神の神域', 'フランス文化省の説明によれば、ナブー神の神域は、75〜80年ごろ、柱廊に囲まれた台形の中庭の真ん中に神殿を建てることから始まった。神殿は、側面に11本、正面に6本の柱が並ぶ、ローマ風の基壇の上の周柱式の神殿として計画されたが、1世紀の終わりに工事は急に止まった。150〜160年ごろ、大列柱道路の工事と並行して神域は広げられ、北に10本の柱の新しい門が造られた。', S12.nb, '75年ごろ〜2世紀');
        pLore('nabu_god', spot(114, 50), '文字と知恵の神ナブー', 'ウィキペディアのまとめによれば、ナブーはバビロニアの神で、神託と知恵と書くことの神であり、ギリシア・ローマの神々のなかではアポロンかメルクリウスにあたるとされた。フランス文化省の説明によれば、神殿は南に向いて開き、のちに大列柱道路ができて中庭の一部が削られ、二つの店のあった場所が、大通りからの入口になった。西の墓地に豪華な墓の塔をもつエラフベール家が、この神域の運営で大きな役割を果たしたらしい。', S12.nw, '1〜3世紀');
        pLore('baths', spot(90, 4), '「ディオクレティアヌスの浴場」', 'フランス文化省の説明によれば、大列柱道路ぞいの大きな公の建物は、東から西へ、2世紀の「ディオクレティアヌスの浴場」、3世紀初めの劇場、商人のためのアゴラである。浴場がディオクレティアヌスの名で呼ばれるのは、4世紀の初めに修復されたためである。ローム・アート・ラヴァーによれば、浴場の入口の前の、花崗岩の4本の柱の柱廊は、ディオクレティアヌス帝の時代に立てられた。アッダーの時代、浴場はすでにあったが、その柱廊はまだない。', S12.fr, '2世紀（修復は後の時代）');
        pLore('adda', spot(60, 13), 'アッダーとナフシャー', 'イラン百科事典の項目「アッダー」によれば、マニの最も早い弟子の一人アッダーは、中期イラン語の「マニ教の宣教史」によれば、司教としてローマの支配する地へ遣わされた。その最大の成果は、「カエサル」の妻の姉妹ナフシャーを導いたことだった（その妻をゼノビアとみる研究者がいるが、項目は疑問符をつけている）。ウィキペディアの記事「マール・アッダー」は、アッダーがパルミラでナフシャーを癒やしたとするが、ローマ領での活動の年代は、244年から261/262年のあいだ、あるいは241年ごろなどの説があり、確かでない。', S12.ir, '3世紀（年代は確かでない）');
        pLore('tadi', spot(64, 4), '女王タディ', 'ウィキペディアのまとめによれば、ゼノビアのパルミラ語の名はバト・ザッバイで、260〜267年に王妃、267〜272年に幼い王の母として国を治めた。マニ教の文書は、オダイナトの時代にこの地方を訪れた使徒アッダーの話のなかで、ゼノビアを「タディ」と呼び、カエサルの妻とする。この名はパルミラの土地の名タドモルから来たとみられ、コプト語の『使徒行伝』の冊子本では、ゼノビアは「女王タドモル」と呼ばれている。', S12.zn, '260〜272年');
        pLore('aurelian', spot(84, 52), '272年の陥落', 'フランス文化省の説明によれば、アウレリアヌス帝はゼノビアに向かって進み、272年、アンティオキアとアレッポのあいだのインマエ、アンティオキア、エメサで三度その軍を破り、その夏にパルミラは落ちた。町には城壁がなく、名士たちのなかにはアウレリアヌスについた者もいた。ローマ皇帝貨幣目録の解説によれば、パルミラの碑文の一つは、272年8月に町がローマの手に戻ったことを示している。', S12.ca, '272年');
        pLore('revolt', spot(84, 64), '273年の反乱', '『ヒストリア・アウグスタ』（「ウォピスクス」の『アウレリアヌス伝』）は、アウレリアヌスがヨーロッパへ去ると、パルミラの人々はゼノビアの縁者アキレウスに権力を与えようとして大きな反乱を起こし、六百人の弓兵と、皇帝が残した総督サンドリオンを殺したが、皇帝は戻ってパルミラを滅ぼした、と書く。一方フランス文化省の説明は、273年の短い反乱はたやすく鎮められ、町は一部が略奪されたが、考古学の記録には町じゅうが焼けた層は見られないとする。', S12.ha, '273年');
        pLore('camp', spot(6, 66), 'ディオクレティアヌスの陣営（後の時代）', 'ウィキペディアのまとめによれば、いわゆる「ディオクレティアヌスの陣営」は、町の西の端の丘にある約4ヘクタールの軍の建物群で、293年から305年のあいだに造られ、第1イリュリクム軍団の本営となった。ユフニェヴィチ（2013年）は、この軍団はアウレリアヌスが273年からパルミラに置いたもので、陣営の工事を仕上げたのは総督ソッシアヌス・ヒエロクレスだったとみる。アッダーの時代より後のことである。', S12.dc, '後の時代（273年〜305年）');
        pLore('tetra', spot(3, 18), 'テトラピュロン（地図の外）', 'ASOR の報告によれば、パルミラのテトラピュロンは四つの大きな台からなり、それぞれの台に4本の柱が立つが、四隅は上でつながっていない。NPR の写真の説明によれば、1963年以後にシリアの文化財局が建て直したもので、AP の記事によれば、もとの古い柱は1本しか残っていなかった。2017年に壊された。この地図の西の外、大列柱道路の先にあるものとした。建てられた年代は、今回の検索では確かめられなかった。', S12.as, '年代は未確認');
        pLore('where', spot(10, 9), 'この地図について', pScope, S12.wp, '推定');
        talker(PZD, 'mason', '石工 モキーム（創作）', 'palmyra_noble', spot(30, 12),
          '持ち送りに像を載せる日は、町じゅうが見に来る。台に刻む名を一字でも間違えたら、こっちの首が飛ぶ。',
          [['誰の像を載せるの？', '隊商を無事に連れ帰った長の像さ。銘は、ギリシア語とパルミラ語の両方で刻む。'],
           ['この戦のさなかに？', '戦だからこそだ。誰がこの町の味方だったか、石に残しておきたい人は多い。']],
          {sex: 'm', skin: '#a07656', hair: '#2a1c12', hairStyle: 'curly', beard: 'short', tunic: '#b8a07a', len: 'knee', trousers: '#7b5739', boots: '#4a3624', belt: '#3a2a1c', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'publican', '税の請負人の書記 アッガー（創作）', 'palmyra_noble', spot(40, 80),
          '駱駝一頭分の荷にいくら、ろば一頭分にいくら。表に書いてあることは表のとおりに取る。書いていないことは、慣わしのとおりにな。',
          [['表はどこに？', '中庭の壁の、あの大きな石さ。百年以上前に町の評議会が刻ませた。'],
           ['この先、税はどうなるの？', 'ローマの軍が来れば、誰が税を取るかも変わるかもしれない。表の石は変わらんがね。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#1c140e', hairStyle: 'short', beard: 'full', tunic: '#8a5a3a', len: 'knee', trousers: '#6a5642', boots: '#3a2a1e', belt: '#2e2218', mantle: {style: 'cape', color: '#5a3a4a'}, head: 'none', props: ['scroll']});
        talker(PZD, 'archer', 'パルミラの弓兵 アドゥダーン（創作）', 'palmyra_noble', spot(110, 9),
          'エメサで負けた兵が戻ってくる。町には城壁がない。女王がどうなさるか、誰にも分からない。',
          [['ローマ軍は来るの？', '来る。もう砂漠のどこかにいる。君たちが東へ抜けるなら、今夜のうちだ。'],
           ['女王タディって？', 'ゼノビア様のことを、そう呼ぶ者もいる。この町の名、タドモルにちなんでな。']],
          {sex: 'm', skin: '#9a6e4e', hair: '#2a1e15', hairStyle: 'curly', beard: 'short', tunic: '#94462f', len: 'knee', trousers: '#5a4a3a', boots: '#3a2a1e', belt: '#2f2219', mantle: {style: 'cape', color: '#6b3836'}, head: 'none', props: []});
        talker(PZD, 'widow', '劇場の前の女 シャルマッラト（創作）', 'oasis_healer', spot(66, 13),
          '劇場の上の段は、とうとう出来上がらなかった。祖父の代に始めて、私たちの代に止まったの。',
          [['どうして止まったの？', '分からないわ。お金か、戦か、両方か。石だけが積まれたまま。'],
           ['ナフシャーという人を知ってる？', '女王様の姉妹に、遠い東の教えを受けた方がいたという話は聞いたことがあるわ。本当かどうかは知らない。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#e4d6b8', len: 'ankle', belt: '#8a5a2a', mantle: {style: 'palla', color: '#6a3a5a'}, head: 'veil', headCol: '#e2dccd', props: []});
        challenger({
          id: 'pal_agora', name: 'アゴラの書記長 ターイマルスー（創作）', role: 'パルミラのアゴラで評議会の記録を預かる書記（創作の人物）', city: 'palmyra', sprite: 'palmyra_noble', portrait: 'philosopher', rank: 'I', level: 28,
          label: 'アゴラの書記の試問', accolade: 'アゴラの書記長', type: '町の記録', playerType: '伝承', theme: '関税法・アゴラ・女王タディ',
          look: {sex: 'm', skin: '#9a6e4e', hair: '#d8d0c0', hairStyle: 'short', beard: 'full', tunic: '#e4dac4', len: 'ankle', trousers: null, boots: null, belt: '#6b4a2a', mantle: {style: 'diag', color: '#5a3a4a'}, head: 'none', props: ['scroll']},
          intro: '町を出る者には、この町の記録を三つ尋ねる。戦が来ても、記録は残る。',
          stance: '関税法の年、アゴラの広さ、マニ教の文書が女王を呼ぶ名を、記録から確かめる。',
          evidence: 'マシューズは関税法の年を、ユニヴェルサリス百科事典はアゴラの広さを、ウィキペディアはマニ教の文書の伝える女王の名を伝える。',
          sources: [S12.jr, S12.uv, S12.zn],
          questions: [
            {src: 0, q: 'パルミラの評議会が関税の表と規則を改めて公にすることを決めたのは何年？', choices: ['137年', '273年', '前64年'], answer: 0, hint: 'ハドリアヌス帝の治世の終わりごろです。',
             explanation: 'マシューズの論文の要旨によれば、137年、パルミラの評議会は、品と務めに課す税の表と規則を改め、公にすることを決めた。', label: 'Matthews 1984', speech: '石は百年以上、あの壁にある。'},
            {src: 1, q: 'パルミラのアゴラの中庭の広さは？', choices: ['71 m×84 m', '7 m×8 m', '710 m×840 m'], answer: 0, hint: '二百をこえる像が柱廊に並ぶ広さです。',
             explanation: 'ユニヴェルサリス百科事典によれば、アゴラは71 m×84 mの広い中庭で、その柱廊は二百をこえる像で飾られていた。', label: 'Universalis', speech: '歩いて確かめてみるといい。'},
            {src: 2, q: 'マニ教の文書は、ゼノビアを何という名で呼ぶ？', choices: ['タディ', 'ナフシャー', 'アキレウス'], answer: 0, hint: '町の土地の名タドモルから来たとみられる名です。',
             explanation: 'ウィキペディアのまとめによれば、マニ教の文書はゼノビアを「タディ」と呼び、カエサルの妻とする。この名はタドモルから来たとみられる。ナフシャーはその姉妹の名である。', label: 'Wikipedia, Zenobia', speech: '君たちの師の弟子が来た話も、この町には残っている。'}],
          scene: {opening: 'アゴラの柱廊の陰で、巻物を抱えた白髪の男が顔を上げた。\n\n「アゴラの書記長、ターイマルスーだ。町を出る者には、この町の記録を三つ尋ねる。戦が来ても、記録は残る。」',
            choices: [{id: 'war', label: 'ローマ軍が来るのに、記録を？', reply: 'だからこそだ。町が落ちても、評議会が何を決めたかは残しておかねばならん。', trust: 2},
              {id: 'statues', label: '柱の像は誰のもの？', reply: '隊商の長、軍人、役人。この町のために働いた者たちだ。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。税の表、アゴラの広さ、そして女王の名だ。', trust: 1}],
            closing: '答えられたら、東へ行くがいい。'}
        }, PZD, spot(30, 46));
        // the hook: the ground, the colonnade with its brackets and statues, the theatre, the agora and its halls, the Tariff Court,
        // the sanctuary of Nabu, the houses, the baths front (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[LZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const wallR = (x0, x1, z0, z1, ht, c, m, isGap) => {
            for (let x = x0; x <= x1; x++) for (const y of [z0, z1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m);
            for (let y = z0 + 1; y < z1; y++) for (const x of [x0, x1]) if (!isGap(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, ht, c, m); };
          const isL = (x, y) => pGrid[y] && pGrid[y][x] === 'L';
          const ground = St('#ccb68c'), ground2 = St('#c4ae84'), pave = St('#d6c6a2'), pave2 = St('#cdbb94'), ls = St('#e2cfa6'), ls2 = St('#d4be92'), ls3 = St('#c8b084'),
            bronze = St('#7a5a32'), bronze2 = St('#8e6a3a'), mud = St('#b89c70'), mud2 = St('#a88e66'), red = St('#9a4a34'), blue = St('#3e5a7a'), dark = St('#3a2e24'), green = St('#5a7a4a'), granite = St('#b07a6e'), palm = St('#4a6a36'), trunk = St('#7a5a3a');
          const column = (x, z, ht, stat) => {                                                    // a column; its bracket and statue at two thirds of its height
            box(x, 0, z, .62, .22, .62, ls2, ASH); e.prism(xi(x, z, .24, 12), .22, ht - .2, ls, ASH); box(x, ht, z, .62, .26, .62, ls2, ASH);
            if (stat) { const by = ht * .62; box(x, by, z + stat * .32, .36, .14, .3, ls3, ASH);
              box(x, by + .14, z + stat * .32, .2, .5, .16, bronze, ASH); box(x, by + .64, z + stat * .32, .14, .14, .14, bronze2, ASH); } };
          // the ground, row by row; the paving of the colonnade; the dry land beyond the map
          for (let y = 0; y < PH; y++) e.quad([-.5, .02, y - .5], [PW - .5, .02, y - .5], [PW - .5, .02, y + .5], [-.5, .02, y + .5], y % 2 ? ground : ground2, EA, [PW / 2, -5, y]);
          for (let y = 3; y <= 14; y++) e.quad([-.5, .03, y - .5], [PW - .5, .03, y - .5], [PW - .5, .03, y + .5], [-.5, .03, y + .5], (y >= CO.road[0] && y <= CO.road[1]) ? (y % 2 ? pave : pave2) : ls2, PL, [PW / 2, -5, y]);
          e.quad([-200, .01, -150], [PW + 200, .01, -150], [PW + 200, .01, -.5], [-200, .01, -.5], ground2, EA, [PW / 2, -5, -50]);
          e.quad([-200, .01, PH - .5], [PW + 200, .01, PH - .5], [PW + 200, .01, PH + 150], [-200, .01, PH + 150], ground2, EA, [PW / 2, -5, PH + 50]);
          e.quad([-200, .01, -.5], [-.5, .01, -.5], [-.5, .01, PH - .5], [-200, .01, PH - .5], ground2, EA, [-50, -5, PH / 2]);
          e.quad([PW - .5, .01, -.5], [PW + 200, .01, -.5], [PW + 200, .01, PH - .5], [PW - .5, .01, PH - .5], ground2, EA, [PW + 50, -5, PH / 2]);
          for (let i = 0; i < 26; i++) { const x = -40 + hash(i, 1) * 30, z = 30 + hash(i, 2) * 80; e.prism(xi(x, z, .18, 6), 0, 3.2, trunk, WD); box(x, 3.2, z, 1.6, .5, 1.6, palm, WD); }   // the palm grove of the oasis to the west (estimate)
          // the colonnade: the buildings to the north (the baths in the middle), the columns, the back wall of the south portico
          for (let x = 0; x < PW; x++) { const baths = x >= 70 && x <= 110; span(x - .5, x + .5, -.5, 2.5, 0, baths ? 3.6 : 2.4, baths ? ls2 : (x % 7 < 4 ? mud : mud2), baths ? ASH : MB); }
          for (let x = 4; x < PW; x += 5) if (x < 70 || x > 110) e.quad([x - .4, .02, 2.52], [x + .4, .02, 2.52], [x + .4, 1.4, 2.52], [x - .4, 1.4, 2.52], dark, WD, [x, 1, 1]);
          for (const x of [86, 88, 90]) e.quad([x - .5, .02, 2.52], [x + .5, .02, 2.52], [x + .5, 2.2, 2.52], [x - .5, 2.2, 2.52], dark, WD, [x, 1, 1]);
          for (let x = 1; x < PW - 1; x += 2) { column(x, CO.colN, 4.2, (x % 4 === 1) ? 1 : 0); column(x, CO.colS, 4.2, (x % 4 === 3) ? -1 : 0); }
          span(-.5, PW - .5, CO.colN - .32, CO.colN + .32, 4.46, .3, ls2, ASH); span(-.5, PW - .5, CO.colS - .32, CO.colS + .32, 4.46, .3, ls2, ASH);
          for (let x = 0; x < PW; x++) if (isL(x, CO.wallS)) span(x - .5, x + .5, CO.wallS - .5, CO.wallS + .5, 0, 2.6, x % 9 < 5 ? mud : mud2, MB);
          // the hall of the council: walls and the horseshoe bench; the banquet hall: walls and benches
          wallR(SEN[0], SEN[1], SEN[2], SEN[3], 3.0, ls2, ASH, (x, y) => !isL(x, y));
          for (let y = SEN[2]; y <= SEN[3]; y++) for (let x = SEN[0] + 1; x < SEN[1]; x++) if (isL(x, y) && y > SEN[2] && y < SEN[3]) span(x - .5, x + .5, y - .5, y + .5, 0, .45, ls, ASH);
          wallR(TRI[0], TRI[1], TRI[2], TRI[3], 3.0, ls2, ASH, (x, y) => !isL(x, y));
          for (let y = TRI[2] + 1; y < TRI[3]; y++) for (let x = TRI[0] + 1; x < TRI[1]; x++) if (isL(x, y)) span(x - .5, x + .5, y - .5, y + .5, 0, .5, ls, ASH);
          for (let x = TRI[0] + 2; x < TRI[1] - 1; x += 2) e.quad([x - .5, 1.0, TRI[2] + .52], [x + .5, 1.0, TRI[2] + .52], [x + .5, 1.3, TRI[2] + .52], [x - .5, 1.3, TRI[2] + .52], [red, ls, blue][x % 3], PL, [x, 1, TRI[2] + 2]);   // a painted band (estimate)
          // the agora: the wall, the portico columns with brackets and statues, a few pedestals in the court
          wallR(AG[0], AG[1], AG[2], AG[3], 3.4, ls2, ASH, (x, y) => !isL(x, y));
          for (let y = AG[2] + 1; y < AG[3]; y++) for (let x = AG[0] + 1; x < AG[1]; x++) if (isL(x, y)) column(x, y, 3.2, 0);
          for (let x = AG[0] + 3; x <= AG[1] - 3; x += 4) { box(x, 2.0, AG[2] + 3.32, .3, .12, .26, ls3, ASH); box(x, 2.12, AG[2] + 3.32, .18, .48, .14, bronze, ASH); box(x, 2.6, AG[2] + 3.32, .13, .13, .13, bronze2, ASH); }
          for (let x = AG[0] + 3; x <= AG[1] - 3; x += 4) { box(x, 2.0, AG[3] - 3.32, .3, .12, .26, ls3, ASH); box(x, 2.12, AG[3] - 3.32, .18, .48, .14, bronze, ASH); box(x, 2.6, AG[3] - 3.32, .13, .13, .13, bronze2, ASH); }
          span(AG[0] + 1.5, AG[1] - 1.5, AG[2] + 1.5, AG[3] - 1.5, 3.2, .2, ls3, ASH);
          e.quad([AG[0] + 4.5, .04, AG[2] + 4.5], [AG[1] - 4.5, .04, AG[2] + 4.5], [AG[1] - 4.5, .04, AG[3] - 4.5], [AG[0] + 4.5, .04, AG[3] - 4.5], pave, PL, [20, -5, 48]);
          // the large hall east of the agora: walls and two rows of columns; the Tariff Court: walls and the stele of the tax law
          wallR(ANX[0], ANX[1], ANX[2], ANX[3], 3.6, ls2, ASH, (x, y) => !isL(x, y));
          for (let y = ANX[2] + 3; y <= ANX[3] - 3; y += 3) { column(45, y, 3.4, 0); column(51, y, 3.4, 0); }
          wallR(TAR[0], TAR[1], TAR[2], TAR[3], 3.0, ls2, ASH, (x, y) => !isL(x, y));
          span(37.5, 39.5, TAR[2] + .55, TAR[2] + 1.45, 0, 2.8, ls, ASH); for (let k = 0; k < 9; k++) e.quad([37.6, .4 + k * .26, TAR[2] + 1.47], [39.4, .4 + k * .26, TAR[2] + 1.47], [39.4, .45 + k * .26, TAR[2] + 1.47], [37.6, .45 + k * .26, TAR[2] + 1.47], dark, PL, [38.5, 1, TAR[2] + 3]);
          // the theatre: the stage building with its painted niches, the stage, the finished seats rising in tiers, the unfinished radial
          // walls with stone blocks, the paved orchestra, the columns of the piazza and its outer wall
          span(TH.st[0] - .5, TH.st[1] + .5, TH.st[2] - .5, TH.st[3] + .5, 0, 5.0, ls2, ASH);
          for (let k = 0; k < 9; k++) { const x = TH.st[0] + 3 + k * 4.4; e.quad([x - .8, .8, TH.st[3] + .52], [x + .8, .8, TH.st[3] + .52], [x + .8, 2.8, TH.st[3] + .52], [x - .8, 2.8, TH.st[3] + .52], k === 4 ? dark : ls3, ASH, [x, 1, TH.cy]); column(x, TH.st[3] + 1, 2.9, 0); }
          span(TH.pul[0] - .5, TH.pul[1] + .5, TH.pul[2] - .5, TH.pul[3] + .5, 0, .7, ls, ASH);
          for (let y = TH.cy + 1; y < TH.cy + TH.w1 + 1; y++) for (let x = Math.floor(TH.cx - TH.w1 - 1); x <= Math.ceil(TH.cx + TH.w1 + 1); x++) { if (!isL(x, y)) continue; const d = dT(x, y);
            if (d > TH.orch && d <= TH.ima) { const ht = .3 + Math.floor(d - TH.orch) * .28; span(x - .5, x + .5, y - .5, y + .5, 0, ht, Math.floor(d) % 2 ? ls : ls2, ASH); }
            else if (d > TH.ima && d <= TH.cav) span(x - .5, x + .5, y - .5, y + .5, 0, .6 + hash(x, y) * .9, ls3, ASH);
            else if (d > TH.w0) span(x - .5, x + .5, y - .5, y + .5, 0, 3.0, ls2, ASH);
            else column(x, y, 3.2, 0); }
          for (let i = 0; i < 40; i++) { const a = (10 + hash(i, 7) * 160) * Math.PI / 180, r = TH.ima + 1 + hash(i, 8) * 7, x = TH.cx + Math.cos(a) * r, z = TH.cy + Math.sin(a) * r; if (isL(Math.round(x), Math.round(z))) box(x, 0, z, .9, .5, .6, ls, ASH); }
          { const n = 24; for (let k = 0; k < n; k++) { const a0 = k / n * Math.PI, a1 = (k + 1) / n * Math.PI;
              e.quad([TH.cx + Math.cos(a0) * TH.orch, .04, TH.cy + Math.sin(a0) * TH.orch], [TH.cx + Math.cos(a1) * TH.orch, .04, TH.cy + Math.sin(a1) * TH.orch], [TH.cx, .04, TH.cy], [TH.cx, .04, TH.cy], k % 2 ? pave : ls, PL, [TH.cx, -5, TH.cy + 2]); } }
          // the street to the South Gate: columns and portico walls (estimates)
          for (let y = 0; y < PH; y++) for (const x of [SS.wL, SS.wR, SS.cL, SS.cR]) if (isL(x, y) && y >= Math.ceil(TH.cy + TH.w1)) { if (x === SS.cL || x === SS.cR) column(x, y, 3.4, 0); else span(x - .5, x + .5, y - .5, y + .5, 0, 2.4, mud, MB); }
          e.quad([SS.x0 - .5, .03, TH.cy + TH.w1], [SS.x1 + .5, .03, TH.cy + TH.w1], [SS.x1 + .5, .03, PH - .5], [SS.x0 - .5, .03, PH - .5], pave, PL, [82, -5, 75]);
          // the sanctuary of Nabu: the court wall, the gates, the portico, the temple on its podium with merlons on the roof
          wallR(NAB.t[0], NAB.t[1], NAB.t[2], NAB.t[3], 3.4, ls2, ASH, (x, y) => !isL(x, y) || (y === NAB.t[2] && x >= 116 && x <= 125));
          for (let x = 116; x <= 125; x++) if (isL(x, NAB.t[2])) column(x, NAB.t[2], 4.0, 0);
          span(115.5, 125.5, NAB.t[2] - .4, NAB.t[2] + .4, 4.0, .4, ls2, ASH);
          for (let y = NAB.t[2] + 1; y < NAB.t[3]; y++) for (let x = NAB.t[0] + 1; x < NAB.t[1]; x++) if (isL(x, y) && !(x >= NAB.pod[0] && x <= NAB.pod[1] && y >= NAB.pod[2] && y <= NAB.pod[3])) column(x, y, 3.2, 0);
          span(NAB.pod[0] - .5, NAB.pod[1] + .5, NAB.pod[2] - .5, NAB.pod[3] + .5, 0, 1.0, ls3, ASH);
          for (let k = 0; k < 6; k++) { const x = NAB.pod[0] + .3 + k * (NAB.pod[1] - NAB.pod[0] - .6) / 5; column(x, NAB.pod[3] + .1, 3.0, 0); column(x, NAB.pod[2] - .1, 3.0, 0); }
          for (let k = 1; k < 10; k++) { const z = NAB.pod[2] + k * (NAB.pod[3] - NAB.pod[2]) / 10; column(NAB.pod[0] - .1, z, 3.0, 0); column(NAB.pod[1] + .1, z, 3.0, 0); }
          span(NAB.pod[0] + 1.5, NAB.pod[1] - 1.5, NAB.pod[2] + 1.5, NAB.pod[3] - 1.5, 1.0, 3.2, ls, ASH);
          span(NAB.pod[0] - .5, NAB.pod[1] + .5, NAB.pod[2] - .5, NAB.pod[3] + .5, 4.0, .3, ls2, ASH);
          for (let x = NAB.pod[0]; x <= NAB.pod[1]; x += 1) for (const z of [NAB.pod[2] - .3, NAB.pod[3] + .3]) box(x, 4.3, z, .4, .35, .2, ls2, ASH);
          // the houses (estimates; drawn lower than reality)
          HOUSES.forEach(([x0, x1, y0, y1], i) => { const ht = 1.5 + hash(i, 3) * .8; span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, 0, ht, [mud, mud2, ls3][i % 3], i % 3 === 2 ? ASH : MB); span(x0 - .5, x1 + .5, y0 - .5, y1 + .5, ht, .15, mud2, MB);
            for (let x = x0 + 2; x < x1; x += 4) { const z = pFree(x, y1 + 1) ? y1 + .52 : y0 - .52; e.quad([x - .4, .02, z], [x + .4, .02, z], [x + .4, 1.3, z], [x - .4, 1.3, z], dark, WD, [x, 1, (y0 + y1) / 2]); } });
        };
        // the crowd: people on the colonnade, in the agora, in the piazza of the theatre and on the street to the South Gate (estimates)
        {
          let seed = 7272; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[2, 8, 127, 8], [127, 9, 2, 9], [4, 4, 126, 4], [126, 13, 4, 13], [8, 34, 33, 34], [33, 63, 8, 63], [12, 40, 12, 60], [29, 60, 29, 40], [58, 22, 106, 22], [80, 52, 80, 96], [84, 96, 84, 52], [16, 17, 16, 27], [40, 30, 40, 68], [48, 74, 110, 74], [30, 74, 44, 86]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], [], ['scroll']])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city (6, 7), beside the record of Longinus at the court of Zenobia
        window.mhPalmyraAgoraLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[7]; if (r && r[6] !== ':') C.grid[7] = r.slice(0, 6) + ':' + r.slice(7);
          (C.districtDoors = C.districtDoors || []).push({x: 6, y: 7, target: LZ, title: '列柱道路と劇場とアゴラ（実寸）', label: '列柱道路と劇場とアゴラへ', spawn: {x: 3, y: 8}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhPalmyraAgora) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhPalmyraAgoraLate(); } catch (err) { console.error(err); } return r; };
            f.__mhPalmyraAgora = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhPalmyraAgoraLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(LZ);
      }
    }
    /*mh-palmyra-agora-end*/
