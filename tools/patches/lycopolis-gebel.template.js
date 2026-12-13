    /*mh-lycopolis-gebel*/
    {
      // ===== 2026-12-14 (23): Lycopolis (Asyut) — the eastern face of Gebel Asyut al-Gharbi, the necropolis mountain west of the
      // city, as a traveller of the later 3rd century AD might have found it, walked at 2 m a tile: the foot of the mountain with the
      // temple of Anubis and the Salakhana tomb, the causeway up to the tomb of the nomarch Djefaihapi I (Tomb I) with its garden and
      // pond, the tomb itself, the higher terraces with the First Intermediate Period tombs III and IV and Tomb V, the branching
      // galleries of the Tomb of the Dogs, and a quarry.
      // From the sources (read in search results, 2026-12-14): Gebel Asyut al-Gharbi is a limestone mountain west of Asyut, rising to
      // about 200 m a.s.l., a necropolis for the inhabitants (high officials among them) and for sacred animals, partly quarried (Kahl
      // 2015); the temple of Wepwawet lay west of the modern city and the temple of Anubis at the foot of the mountain (Mainz, Tomb of
      // the Dogs page); Tomb I of Djefaihapi I (c. 1880 BC) is the largest preserved private rock tomb of the Middle Kingdom, 11 m high,
      // 28 m deep and 70 m wide (FU Berlin 2024), with an outer passage, a great transverse hall, an inner passage of 13.59 x 8.15 m
      // reached by a doorway 1.85 m wide and 3.24 m deep, and a U-shaped hall round a statue shrine in the west (El-Khadragy 2007);
      // a causeway, probably a pylon or entrance hall, a garden with trees and a pond are reconstructed (Mainz, Tomb I page); Tombs III
      // and IV (First Intermediate Period) lie higher than Tomb I (El-Khadragy, Kahl and Engel 2004); the Tomb of the Dogs, higher up
      // near Tomb IV, held thousands of animals from the 7th century BC to about the 2nd century AD (DFG 347026851; Kitagawa 2016);
      // a second animal necropolis lay near the Salakhana tomb, named from the nearby abattoir, which held a trove of votive stelae
      // (Kitagawa; Abass Ahmed 2019). Everything else — the distances between the parts, the plans of Tombs III, IV and V, the
      // course of the galleries, the forms of the temple and the causeway, the garden, the quarry, the people — is estimated.
      const PZ = 'lycopolis_gebel', CZ = 'lycopolis';
      if (!INTERIOR_ZONES[PZ]) {
        const S8 = {
          cave: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/4007/1/Kahl_The_Cave_2015.pdf', title: 'J. Kahl, “The Cave of John of Lykopolis” (2015)'},
          dogs: {url: 'https://www.aegyptologie.uni-mainz.de/das-hundegrabthe-tomb-of-the-dogs', title: 'Johannes Gutenberg-Universität Mainz, Ägyptologie, “Das Hundegrab / The Tomb of the Dogs”'},
          fu: {url: 'https://www.fu-berlin.de/en/presse/informationen/fup/2024/fup_24_199-grabkammer-idy-assiut/index.html', title: 'Freie Universität Berlin, “Burial Chamber and Grave Goods of Ancient Egyptian Priestess Discovered in Asyut” (2024)'},
          plan: {url: 'https://staffsites.sohag-univ.edu.eg/uploads/123/1539040722 - El_Khadragy_Fishing_fowling_and_animal_handling_in_the_tomb_of_Djefaihapi_I_at_Asyut_2007.pdf', title: 'M. El-Khadragy, “Fishing, fowling and animal handling in the tomb of Djefaihapi I at Asyut” (2007)'},
          t1: {url: 'https://www.aegyptologie.uni-mainz.de/das-grab-des-gaufuersten-djefaihapi-grab-i-the-tomb-of-the-nomarch-djefaihapi-tomb-i', title: 'Johannes Gutenberg-Universität Mainz, Ägyptologie, “The Tomb of the Nomarch Djefai-Hapi (Tomb I)”'},
          s4: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/761/1/Kahl_El_Khadragy_Verhoeven_Asyut_Project_Fourth_Season_of_Fieldwork_2006_2007.pdf', title: 'J. Kahl, M. El-Khadragy and U. Verhoeven, “The Asyut Project: Fourth Season of Fieldwork (2006/2007)”'},
          k12: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/2085/1/Kahl_Asyut_and_The_Asyut_Project_2012.pdf', title: 'J. Kahl, “Asyut and The Asyut Project” (2012)'},
          fip: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/757/1/El_Khadragy_Kahl_Engel_First_Intermediate_Period_Tombs_at_Asyut_2004.pdf', title: 'M. El-Khadragy, J. Kahl and E.-M. Engel, “First Intermediate Period Tombs at Asyut” (2004)'},
          dfg: {url: 'https://gepris.dfg.de/gepris/projekt/347026851', title: 'DFG GEPRIS, C. Kitagawa, The Tomb of the Dogs at Asyut (project 347026851)'},
          sal: {url: 'https://journals.ekb.eg/article_62046_f09f66f31642cdc204fecd62f5b18dba.pdf', title: 'H. Abass Ahmed, “Votive Stelae from Salakhana Tomb, Asyut” (2019)'},
          k14: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/4047/1/Kahl_Gebel_Asyut_2014.pdf', title: 'J. Kahl, “Gebel Asyut al-gharbi” (2014)'},
          wa: {url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/3756/1/Kahl_Wissensarchiv_2012.pdf', title: 'J. Kahl, “Das Wissensarchiv Gebel Assiut al-gharbi” (2012)'},
          rp: {url: 'https://roger-pearse.com/weblog/tag/alexander-of-lycopolis', title: 'R. Pearse, posts on Alexander of Lycopolis (roger-pearse.com)'},
          bkv: {url: 'https://bkv.unifr.ch/fr/works/cpg-2510/versions/of-the-manichaeans/divisions/3', title: 'Alexander of Lycopolis, Of the Manichaeans, ch. 2 (tr. J. B. H. Hawkins; Bibliothek der Kirchenväter, Fribourg)'},
          ir: {url: 'https://www.iranicaonline.org/articles/coptic-manichean-texts', title: 'Encyclopaedia Iranica, “Coptic Manichean Texts”'},
          pe: {url: 'https://digi.ub.uni-heidelberg.de/diglit/peust1999/0035', title: 'C. Peust, Egyptian Phonology (1999), on the Coptic dialects'},
          plo: {url: 'https://en.wikipedia.org/wiki/Plotinus', title: 'Wikipedia, “Plotinus”'},
          dn: {url: 'https://gepris.dfg.de/gepris/projekt/49414568', title: 'DFG GEPRIS, The ancient necropolis of Asyut: documentation and interpretation (project 49414568)'},
          jl: {url: 'https://gepris.dfg.de/gepris/projekt/446742283', title: 'DFG GEPRIS, I. Eichner, Surveying the late antique and medieval Christian remains in the necropolis of Asyut / Lycopolis (project 446742283)'}
        };
        const PW = 130, PH = 72, AY = 36;                                    // the axis of Tomb I runs east–west at y = 36, the tomb facing east
        const FOOT = 104, BAND = 100, TB = 72, FAC = 71;                     // the foot of the mountain, the low cliff, terrace of Tomb I, its facade
        const T1 = {outer: [70, 71], hall: [68, 69, 27, 45], door: [66, 67], inner: [59, 65, 34, 37], u: [57, 58, 33, 38], shrine: [57, 35, 36], back: 56};
        const TC = {x0: 40, x1: 56, y0: 2, y1: 20};                           // the terrace of Tombs III and IV (estimate)
        const TD = {x0: 6, x1: 43, y0: 23, y1: 28};                           // the higher ledge of Tomb V and the Tomb of the Dogs (estimate)
        const T3 = {hall: [28, 35, 3, 9], door: [36, 39, 6], niche: [27, 6], pill: [[31, 5], [31, 7], [33, 5], [33, 7]]};
        const T4 = {hall: [28, 35, 12, 18], door: [36, 39, 15], niche: [27, 15], pill: [[31, 14], [31, 16], [33, 14], [33, 16]]};
        const T5 = {hall: [14, 24, 12, 19], door: [19, 20, 22], niche: [19, 11], pill: [[17, 15], [21, 15]]};
        const DOGS = {ent: [12, 29, 35], gal: [4, 32, 36], br: [6, 14, 22, 30], by: [37, 46]};
        const SAL = {cor: [94, 103, 56, 57], hall: [88, 93, 53, 60]}, CAN = {cor: [96, 103, 65], br: [[92, 95, 63], [92, 95, 67], [92, 92, 63, 67]]};
        const TEM = {x0: 108, x1: 121, y0: 10, y1: 22, gate: 16, part: 113};
        const QU = {x0: 40, x1: 71, y0: 52, y1: 68};
        const POND = [80, 84, 27, 30], TREES = [[78, 25], [78, 32], [86, 25], [86, 32], [76, 41], [80, 42], [84, 42], [88, 41], [92, 26], [92, 46], [76, 29]];
        const SMALL = [[64, 71, 5], [64, 71, 14]];                            // two small rock tombs north of Tomb I (estimate)
        const pRock = [];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = [], k = []; for (let x = 0; x < PW; x++) { const edge = x === 0 || y === 0 || x === PW - 1 || y === PH - 1; r.push(edge || x < FOOT ? 'L' : '.'); k.push(!edge && x < FOOT); } g.push(r); pRock.push(k); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const carve = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y] && g[y][x] !== undefined && y > 0 && y < PH - 1 && x > 0) { g[y][x] = '.'; pRock[y][x] = false; } };
          for (let y = AY - 1; y <= AY + 1; y++) set(PW - 1, y, '.');                              // the way back to the city
          carve(TB, BAND - 1, 3, 48); carve(TB, 85, 49, 69);                                      // the terrace of Tomb I
          carve(BAND, FOOT - 1, AY - 1, AY + 1);                                                  // the causeway through the low cliff
          // Tomb I: outer passage, great transverse hall, doorway, inner passage, U-shaped hall round the statue shrine
          carve(T1.outer[0], T1.outer[1], AY - 1, AY + 1);
          carve(T1.hall[0], T1.hall[1], T1.hall[2], T1.hall[3]);
          carve(T1.door[0], T1.door[1], AY, AY);
          carve(T1.inner[0], T1.inner[1], T1.inner[2], T1.inner[3]);
          carve(T1.u[0], T1.u[1], T1.u[2], T1.u[3]);
          set(T1.shrine[0], T1.shrine[1], 'L'); set(T1.shrine[0], T1.shrine[2], 'L');
          set(68, 30, 'L'); set(68, 42, 'L');                                                     // two shafts in the hall (places: estimate)
          for (const [x0, x1, y] of SMALL) { carve(x0, x1, y, y); carve(x0 - 3, x0, y - 1, y + 1); }
          // the way up to the higher terraces, the terrace of Tombs III and IV, and the tombs themselves
          carve(TC.x1 + 1, FAC, 8, 9); carve(TC.x0, TC.x1, TC.y0, TC.y1);
          for (const T of [T3, T4]) { carve(T.door[0], T.door[1], T.door[2], T.door[2]); carve(T.hall[0], T.hall[1], T.hall[2], T.hall[3]); carve(T.niche[0], T.niche[0], T.niche[1], T.niche[1]); for (const [x, y] of T.pill) set(x, y, 'L'); }
          carve(42, 43, TC.y1 + 1, TD.y0 - 1); carve(TD.x0, TD.x1, TD.y0, TD.y1);
          carve(T5.door[0], T5.door[0], T5.hall[3] + 1, T5.door[2]); carve(T5.hall[0], T5.hall[1], T5.hall[2], T5.hall[3]); carve(T5.niche[0], T5.niche[0], T5.niche[1], T5.niche[1]); for (const [x, y] of T5.pill) set(x, y, 'L');
          // the Tomb of the Dogs: a shaft-like way down from the ledge, a long gallery and its branches
          carve(DOGS.ent[0], DOGS.ent[0], DOGS.ent[1], DOGS.ent[2]); carve(DOGS.gal[0], DOGS.gal[1], DOGS.gal[2], DOGS.gal[2]);
          for (const x of DOGS.br) carve(x, x, DOGS.by[0], DOGS.by[1]);
          // the Salakhana tomb and the animal galleries near it, cut into the spur at the foot
          carve(SAL.cor[0], BAND + 3, SAL.cor[2], SAL.cor[3]); carve(SAL.hall[0], SAL.hall[1], SAL.hall[2], SAL.hall[3]);
          carve(CAN.cor[0], BAND + 3, CAN.cor[2], CAN.cor[2]); carve(92, 95, 63, 63); carve(92, 95, 65, 65); carve(92, 95, 67, 67); carve(92, 92, 63, 67);
          // the quarry beside the terrace, with blocks left lying
          carve(QU.x0, QU.x1, QU.y0, QU.y1);
          for (const [x, y] of [[46, 56], [47, 56], [52, 60], [58, 55], [58, 56], [63, 63], [50, 65], [66, 58], [44, 62]]) set(x, y, 'L');
          // the garden and the pond before Tomb I
          for (let y = POND[2]; y <= POND[3]; y++) for (let x = POND[0]; x <= POND[1]; x++) set(x, y, 'L');
          for (const [x, y] of TREES) set(x, y, 'L');
          // the pylon at the foot of the causeway (estimate), and the temple of Anubis at the foot of the mountain (place and form: estimate)
          for (const [a, b] of [[AY - 4, AY - 2], [AY + 2, AY + 4]]) for (let y = a; y <= b; y++) for (let x = FOOT; x <= FOOT + 2; x++) set(x, y, 'L');
          for (let x = TEM.x0; x <= TEM.x1; x++) { set(x, TEM.y0, 'L'); set(x, TEM.y1, 'L'); }
          for (let y = TEM.y0; y <= TEM.y1; y++) { set(TEM.x0, y, 'L'); if (Math.abs(y - TEM.gate) > 1) set(TEM.x1, y, 'L'); if (y !== TEM.gate) set(TEM.part, y, 'L'); }
          for (const [a, b] of [[TEM.y0 - 1, TEM.gate - 2], [TEM.gate + 2, TEM.y1 + 1]]) for (let y = a; y <= b; y++) for (let x = TEM.x1; x <= TEM.x1 + 1; x++) set(x, y, 'L');
          for (const [x, y] of [[116, 13], [116, 19], [118, 13], [118, 19], [110, 16]]) set(x, y, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'リュコポリス（今のアシュート）の西の岩山、ゲベル・アシュート・アル＝ガルビーの東の斜面を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。山すそのアヌビス神殿とサラハーナ墓、参道を上った州侯ジェファイハピ1世の墓（1号墓）とその庭と池、上の段の第1中間期の3号墓・4号墓と5号墓、枝分かれするイヌの墓、石切り場を描きました。岩山の高さと使われ方（カール）、アヌビス神殿が山すそにあったこと（マインツ大学）、1号墓の大きさと部屋のつくり（ベルリン自由大学、エル＝ハドラギー）、参道・塔門・庭・池（マインツ大学）、3号墓・4号墓が1号墓より高いこと（エル＝ハドラギーほか）、イヌの墓の年代と動物（ドイツ研究振興協会、北川）、サラハーナ墓と奉納碑（アッバース・アフマド）は、示した出典によります。各部のあいだの距離、山の段の形、1号墓の内側の通路以外の部屋の大きさ、3号墓・4号墓・5号墓の平面、イヌの墓の回廊の道筋、神殿と参道の形、庭、石切り場、人物は推定です。墓の天井は、中を見せるため省いて描きました。岩山の高さも、見通しをよくするため実際より低く描いています。';
        const PZD = {id: PZ, parentZone: CZ, parentCity: 'lycopolis', cityNodeId: 'lycopolis', indoor: true, isDistrictRoom: true, interiorKind: 'tomb', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'リュコポリス — 西の岩山の墓域', shortTitle: 'リュコポリス — 西の岩山の墓域', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: '西の岩山の墓域', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: PW - 3, y: AY}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#d8ccb0', wall2: '#c8baa0', band: '#a8987c', floor: '#d2c4a6', floor2: '#c6b89a'}, districtDoors: [], crowdR: 30, crowdMax: 16,
          hint: '東の端（町の道）から入ります。北の山すそにアヌビス神殿、南に崖に彫られたサラハーナ墓。塔門から西へ参道を上ると、庭と池の奥に州侯ジェファイハピ1世の大きな墓があります。北の切り通しを上ると3号墓・4号墓の段、さらに上の岩棚に5号墓とイヌの墓。南には石切り場。東の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let y = AY - 1; y <= AY + 1; y++) PZD.districtDoors.push({x: PW - 1, y, target: CZ, title: 'リュコポリスの町', label: '東へ、町へ戻る', spawn: {x: 4, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = 1; x < PW; x++) for (let y = AY - 1; y <= AY + 1; y++) used.add(x + ',' + y);    // the causeway and the axis of Tomb I stay open
        for (let x = TC.x1 + 1; x <= FAC; x++) for (const y of [8, 9]) used.add(x + ',' + y);
        for (const k of ['42,21', '43,21', '42,22', '43,22', '12,29', '12,30', '19,20', '19,21', '19,22', '36,6', '37,6', '38,6', '39,6', '36,15', '37,15', '38,15', '39,15', '121,15', '121,16', '121,17', '120,16', '113,16', '112,16', '114,16', '66,36', '67,36', '58,35', '58,36', '58,34', '58,37'])
          used.add(k);
        for (let y = DOGS.ent[1]; y <= DOGS.ent[2]; y++) used.add(DOGS.ent[0] + ',' + y);
        for (let x = DOGS.gal[0]; x <= DOGS.gal[1]; x++) used.add(x + ',' + DOGS.gal[2]);
        for (let x = SAL.cor[0]; x <= BAND + 3; x++) for (const y of [56, 57]) used.add(x + ',' + y);
        for (let x = CAN.cor[0]; x <= BAND + 3; x++) used.add(x + ',' + CAN.cor[2]);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('gebel', spot(124, 31), '西の岩山', 'カール（2015年）によれば、ゲベル・アシュート・アル＝ガルビーはアシュートの西、リビア砂漠の縁にある石灰岩の山で、海抜およそ200 mまでそびえる。ファラオの時代、ここは高官を含むアシュートの人々と、聖なる動物の墓地だった。山のいくつかの場所は、石切り場としても使われた。町そのものの跡はわずかしかわからず、この山が古代アシュートを知るおもな手がかりである。', S8.cave, 'ファラオ時代〜');
        pLore('city', spot(125, 41), '氾濫原の下の町', 'ドイツ研究振興協会の事業紹介によれば、アシュートは遅くとも古王国からローマ時代まで地方の中心だった。古代の町は氾濫原の堆積の下にほとんど埋もれ、その上を今の町が覆っているため、町の考古学的な証拠は乏しい。この地図は町の西の、山のほうだけを描く。', S8.dn, '古王国〜ローマ時代');
        pLore('wepwawet', spot(122, 25), 'ウプウアウトとアヌビスの神殿', 'マインツ大学の解説によれば、アシュートの主神はイヌ科の姿のウプウアウトで、同じくイヌ科の姿のアヌビスも敬われた。ウプウアウトの神殿は今の町の西に、アヌビスの神殿はゲベル・アシュート・アル＝ガルビーの山すそにあった。この地図のアヌビス神殿の形と置き場所は推定である。', S8.dogs, 'ファラオ時代〜ローマ時代');
        pLore('continuity', spot(126, 21), '同じ場所の聖域', 'カール（2014年）によれば、町の中で深さ約5 mから見つかった柱は、深さ約8 mにあるファラオ時代のウプウアウト神殿と同じ場所にあり、聖なる場所が受け継がれていたことを示す。ウプウアウトの神殿は町の中にあり、この地図の外である。', S8.k14, 'ファラオ時代〜後の時代');
        pLore('salakhana', spot(106, 53), 'サラハーナ墓の奉納碑', 'アッバース・アフマド（2019年）によれば、「サラハーナ墓」の名は、アシュートの屠殺場の近くにあることから付いた。この墓からは、ウプウアウトをはじめとする神々に捧げた奉納碑がまとまって見つかった。北川の研究によれば、ウプウアウトやアヌビスにかかわる動物の墓地は二つあり、一つはサラハーナ墓の近く、もう一つは山の上のほうの4号墓の近くにある。この地図の墓と回廊の形は推定である。', S8.sal, '中王国〜新王国の碑');
        pLore('tomb1', spot(75, 32), '州侯ジェファイハピ1世の墓（1号墓）', 'ベルリン自由大学の発表（2024年）によれば、州侯ジェファイハピ1世の岩窟墓は前1880年ごろのもので、高さ11 m、奥行き28 m、幅70 m、見事な壁画と浮き彫りの碑文で飾られている。ジェファイハピ1世は古代に崇められ、その墓は2000年以上にわたってエジプトの文化の記憶の中で大きな位置を占めた。2024年には、墓の中の深さ約14 mの竪穴の脇の部屋から、娘の女神官イディの埋葬室が見つかった。', S8.fu, '前1880年ごろ（3世紀にも知られていた）');
        pLore('tomb1plan', spot(61, 34), '1号墓の部屋のつくり', 'エル＝ハドラギー（2007年）によれば、ジェファイハピ1世の墓の礼拝の部屋は、丸天井の東西の外の通路、南北に長い大きな横の広間、丸天井の東西の内の通路からなり、いちばん西には、彫像の祠を囲むU字形の広間がある。内の通路は東西13.59 m・南北8.15 mで、幅1.85 m・奥行き3.24 mの戸口で大広間とつながる。壁の腰の部分は、赤い点を散らした黄色に塗られている。この地図では内の通路と戸口だけを測られた寸法で描き、ほかの部屋の大きさは推定である。', S8.plan, '中王国');
        pLore('garden', spot(82, 24), '参道と庭と池', 'マインツ大学の解説によれば、1号墓は中王国の個人の岩窟墓として残る最大のものである。墓の碑文、古い旅行記、アシュート・プロジェクトの調査から、さらに一つの部屋、参道、おそらく塔門か入口の広間、木の植わった庭、池などがあったと考えられている。この地図の参道・塔門・庭・池の形と置き場所は推定である。', S8.t1, '中王国');
        pLore('contracts', spot(69, 28), '十の契約', 'アシュート・プロジェクトの第4次調査の報告によれば、1号墓には、ジェファイハピ1世が結んだ十の契約が記されている。エンゲルとカールの論文が引く一つは、ジェファイハピがアヌビス神殿の神官団と結んだ契約である。', S8.s4, '中王国');
        pLore('gardiner', spot(69, 44), '文法書に最も多く引かれた墓', 'カール（2012年）によれば、ガーディナーの『エジプト語文法』は、ジェファイハピ1世の墓の碑文を282か所も引いている。これは『シヌヘの物語』『雄弁な農夫』『プタハヘテプの教訓』に次ぐ多さである。アシュートの墓の碑文は、新王国からローマ時代まで、エジプト各地の記念物やパピルスに写された。', S8.k12, '中王国の碑文・ローマ時代まで写された');
        pLore('copies', spot(63, 37), 'ローマ時代まで写された文', 'カール（2012年）によれば、アシュートの文が受け継がれた最後のはっきりした場所は、ファイユームのテブテュニスにあったローマ時代の図書館で、そこから見つかったパピルスに、アシュートの墓の文が写されていた。アッダーの時代にも、これらの文は読まれていたことになる。', S8.wa, 'ローマ時代');
        pLore('fip', spot(44, 11), '3号墓と4号墓', 'エル＝ハドラギー、カール、エンゲル（2004年）によれば、第1中間期の3号墓（イティイビの墓）と4号墓（ケティ2世の墓）は、1号墓より山の高いところにある。二つの墓の自伝の碑文は、アシュートとヘラクレオポリスの軍がテーベの軍と大きく争ったことを伝える。アシュートは古代の上エジプト第13州の都で、水の上でも陸の上でも要所だった。この地図の二つの墓の平面は推定である。', S8.fip, '第1中間期');
        pLore('dogs', spot(14, 30), 'イヌの墓', 'ドイツ研究振興協会の事業紹介によれば、「イヌの墓」には、末期王朝時代（前7世紀）からローマ時代（2世紀ごろ）までの、何千もの動物が葬られていた。ひどく荒らされたこの墓は、2008年の調査で位置が確かめられた。最も多いのはイヌ科（イヌ、アフリカンウルフ、キツネ）で、次がネコである。2世紀ごろまでだとすれば、アッダーの時代には、新しい埋葬はもう少なかったかもしれない（推定）。', S8.dfg, '前7世紀〜2世紀ごろ');
        pLore('alexander', spot(117, 45), 'リュコポリスのアレクサンドロス', 'ピアースのまとめによれば、300年ごろ、リュコポリスのアレクサンドロスが『マニ教徒の教説に対して』を書いた。最初の校訂者が題を読み違えたため、かつてはマニ教から改宗した司教の作と考えられたが、本文にはキリスト教徒の書き手らしいところがない。論考は、エジプトに来たマニの弟子としてパポスとトマスの名を挙げ、この二人はエジプトのマニ教文書にも現れる。アッダーの時代より少し後の書物である。', S8.rp, '300年ごろ');
        pLore('valerian', spot(121, 49), 'アレクサンドロスの伝えるマニ', 'アレクサンドロスの論考第2章（英訳）によれば、人々は、マニはウァレリアヌス帝の時代の人で、ペルシアの王シャープールに仕え、何かで王の怒りを買って殺された、と言う。アレクサンドロスは続けて、マニの教える二つの原理――神と物質――を、プラトンやアリストテレスの言う物質とはちがうものとして紹介する。', S8.bkv, '300年ごろの記述');
        pLore('l4', spot(113, 49), 'リュコポリス方言（L4）', 'イラン百科事典によれば、知られているコプト語のマニ教文書は、すべて特有の「準アクミーム方言」（L4、マニ教コプト語）で書かれている。ポイストによれば、この方言はリュコポリス方言（準アクミーム方言、アシュート方言とも）と呼ばれ、時代と地域の点でアクミーム方言に近い。方言の名は近代の学者の分類で、マニ教の書物がリュコポリスで訳されたことを示すものではない。', S8.ir, '4世紀の写本');
        pLore('plotinus', spot(110, 45), 'プロティノスの生まれた町？', 'ウィキペディアのまとめによれば、エウナピオスは、プロティノスが「リュコ」で生まれたと伝える。それが上エジプトの今のアシュートか、デルタのリュコポリスかは決められない。プロティノスは204/5年に生まれ、270年に亡くなった。アッダーがエジプトにいたころ、ローマで最期を迎えたことになる。', S8.plo, '3世紀');
        pLore('later', spot(48, 4), 'のちの隠修士たち（後の時代）', 'ドイツ研究振興協会の事業紹介によれば、古代末期から中世にかけて、この山が広く知られたのは、名高い修道者リュコポリスのヨハネが、ファラオ時代の最大の三つの墓に住んだからである。ほかの隠修士たちも、古い墓に住みついた。カール（2015年）によれば、のちにはデイル・エル＝メイティンやデイル・エル＝アッザームなどの修道院も山に建った。いずれもアッダーの時代より後のことである。', S8.jl, '後の時代（4世紀〜）');
        pLore('where', spot(124, 44), 'この地図について', pScope, S8.cave, '推定');
        talker(PZD, 'guard', '1号墓の墓守 ハピ（創作）', 'egyptian_priest', spot(76, 39),
          'ジェファイハピさまの墓だ。千年よりもっと前の州侯だが、町の者はいまも敬っている。',
          [['どうしてそんなに大きいの？', '州侯さまは神殿の神官団と契約を結んで、死んだあとの供物まで決めておかれた。それだけの力があったのだ。'],
           ['庭と池は？', '昔はここに木が植わり、池があったと言われる。いまは、わしが少しだけ水をやっている。']],
          {sex: 'm', skin: '#94664a', hair: '#e0d8c8', hairStyle: 'short', beard: 'short', tunic: '#ddd2bc', len: 'knee', belt: '#8a6e4a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'copyist', '碑文を写す見習い ペテシリス（創作）', 'pattig', spot(62, 37),
          'この壁の文は、手本になるんだ。先生に言われて、古い字を一つずつ写している。',
          [['読めるの？', '少しだけ。古い言葉だから、先生に教わりながらだ。'],
           ['写してどうするの？', 'ほかの町の書記たちも、この墓の文を写してきた。だから、ぼくも。']],
          {sex: 'm', skin: '#a07656', hair: '#1c140e', hairStyle: 'short', beard: 'none', tunic: '#e4dac4', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        talker(PZD, 'dogman', 'イヌの墓の老人 ウンネフェル（創作）', 'pattig', spot(16, 30),
          'この下の回廊には、ウプウアウトさまとアヌビスさまのイヌたちが眠っている。わしのじいさんの代までは、まだ葬っていたものだ。',
          [['イヌだけ？', 'イヌ、ヤマイヌ、キツネ。ネコもいる。'],
           ['入ってもいい？', '暗いし、崩れやすい。足もとに気をつけるんだぞ。']],
          {sex: 'm', skin: '#8e6448', hair: '#d8d0c0', hairStyle: 'short', beard: 'long', tunic: '#c8b894', len: 'knee', belt: '#5a3a22', mantle: {style: 'cape', color: '#8a7a5a'}, head: 'none', props: ['staff']});
        talker(PZD, 'student', '哲学を学ぶ若者 ディデュモス（創作）', 'greek_philosopher', spot(115, 46),
          '光と闇の二つの原理だって？　町にそんな話をする人たちが来ているそうだ。プラトンを読んだ者なら、黙ってはいないね。',
          [['プラトン派なの？', '先生はそうだ。物質は悪の源ではない、と教えている。'],
           ['その人たちと話した？', 'まだだ。でも、いつか書き物で答える人が出るだろう。']],
          {sex: 'm', skin: '#b08866', hair: '#2a1c12', hairStyle: 'curly', beard: 'short', tunic: '#ece6d6', len: 'ankle', belt: '#8a6e4a', mantle: {style: 'himation', color: '#d8ccb0'}, head: 'none', props: ['scroll']});
        challenger({
          id: 'lyc_gebel', name: '参道の番人 ウプウアウトエムハト（創作）', role: 'リュコポリスの西の岩山で、州侯ジェファイハピ1世の墓への参道を守る神官（創作の人物）', city: 'lycopolis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 23,
          label: '西の岩山の試問', accolade: 'ジェファイハピの参道', type: '墓域の記録', playerType: '伝承', theme: '1号墓の大きさ・イヌの墓・アレクサンドロス',
          look: {sex: 'm', skin: '#94664a', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: '州侯さまの墓へ上る前に、この山と町の言い伝えを尋ねよう。',
          stance: '1号墓の大きさ、イヌの墓に眠る動物、リュコポリスのアレクサンドロスの論考を、調査の記録から確かめる。',
          evidence: 'ベルリン自由大学は1号墓の大きさを、ドイツ研究振興協会の事業紹介はイヌの墓の動物を、ピアースのまとめはアレクサンドロスの論考を伝える。',
          sources: [S8.fu, S8.dfg, S8.rp],
          questions: [
            {src: 0, q: '州侯ジェファイハピ1世の岩窟墓（1号墓）の大きさは？', choices: ['高さ11 m・奥行き28 m・幅70 m', '高さ3 m・奥行き8 m・幅5 m', '高さ60 m・奥行き300 m・幅500 m'], answer: 0, hint: '中王国の個人の岩窟墓として、残るうちで最大のものです。',
             explanation: 'ベルリン自由大学の発表（2024年）によれば、前1880年ごろのこの岩窟墓は、高さ11 m、奥行き28 m、幅70 mである。', label: 'FU Berlin 2024', speech: '参道を上って、その目で見てくるといい。'},
            {src: 1, q: 'イヌの墓に葬られた動物で、最も多いのは？', choices: ['イヌ科（イヌ・アフリカンウルフ・キツネ）', 'ワニ', 'トキ'], answer: 0, hint: 'この町の神々の姿を思い出してください。',
             explanation: 'ドイツ研究振興協会の事業紹介によれば、イヌの墓で最も多いのはイヌ科（イヌ、アフリカンウルフ、キツネ）で、次がネコである。', label: 'DFG 347026851', speech: '上の岩棚の老人に聞けば、もっと話してくれる。'},
            {src: 2, q: 'リュコポリスのアレクサンドロスの論考が名を挙げる、エジプトに来たマニの弟子は？', choices: ['パポスとトマス', 'アッダーとパッティグ', 'マルキオンとバルデサネス'], answer: 0, hint: 'その一人は、あなたの旅の仲間と同じ名です。',
             explanation: 'ピアースのまとめによれば、アレクサンドロスの論考はパポスとトマスの名を挙げ、この二人はエジプトのマニ教文書にも現れる。論考は300年ごろのものである。', label: 'Pearse, Alexander of Lycopolis', speech: '町の哲学の若者たちも、この話をしている。'}],
          scene: {opening: '塔門の影で、頭を剃った神官が参道をふさぐように立っていた。\n\n「参道の番人、ウプウアウトエムハトだ。州侯さまの墓へ上る前に、この山と町の言い伝えを尋ねよう。」',
            choices: [{id: 'name', label: 'ウプウアウトって？', reply: '道を開く神だ。イヌの姿で、軍の先頭に立たれる。この町の主の神だよ。', trust: 2},
              {id: 'tomb', label: 'あの大きな穴は？', reply: '州侯ジェファイハピさまの墓だ。千年よりもっと前のお方だが、いまも敬われている。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。州侯さまの墓の大きさ、イヌの墓の動物、そして町の哲学者の書いたものだ。', trust: 1}],
            closing: '答えられたら、州侯さまの墓へ上るがいい。'}
        }, PZD, spot(107, 31));
        // the hook: the desert and the fields, the limestone mountain cut in steps, the low cliff and its causeway pylon, the temple of
        // Anubis, the Salakhana tomb and the animal galleries, the garden and pond, Tomb I with its painted dado and its statue shrine,
        // the higher tombs, the Tomb of the Dogs with its mummified animals, the quarry (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const sand = St('#dccaa0'), sand2 = St('#cfbb8e'), earth = St('#c4b08a'), green = St('#6e8a4a'), green2 = St('#5a7a3c'),
            lime = St('#dcd0b4'), lime2 = St('#cfc2a4'), lime3 = St('#e6dcc4'), limeD = St('#b8a888'), rockTop = St('#a08a68'), rockTop2 = St('#94805e'), dark = St('#2a221c'), red = St('#9a4a34'), yellow = St('#d8b45a'),
            blue = St('#4a6a8a'), water = St('#4a7a8a'), mud = St('#a88e68'), palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30'), bundle = St('#8a6a44'), bundle2 = St('#a08058');
          // the ground: desert to the west, the fields of the valley to the east, beaten earth on the terraces
          e.quad([-200, -.02, -200], [330, -.02, -200], [330, -.02, 270], [-200, -.02, 270], sand, EA, [65, -5, 36]);
          e.quad([.5, .02, .5], [PW - .5, .02, .5], [PW - .5, .02, PH - .5], [.5, .02, PH - .5], earth, EA, [65, -5, 36]);
          for (let i = 0; i < 16; i++) { const x = 132 + (i % 4) * 18, z = -6 + Math.floor(i / 4) * 22; e.quad([x, -.01, z], [x + 16, -.01, z], [x + 16, -.01, z + 20], [x, -.01, z + 20], i % 2 ? green : green2, EA, [x + 8, -5, z + 10]); }
          e.quad([TB - .5, .03, AY - 1.5], [FOOT + 3.5, .03, AY - 1.5], [FOOT + 3.5, .03, AY + 1.5], [TB - .5, .03, AY + 1.5], lime3, PL, [88, -5, AY]);   // the paved causeway (estimate)
          // the mountain: rows of rock tiles merged into blocks, higher towards the west (drawn lower than the real cliffs — the facade of
          // Tomb I is 11 m high — so that the view into the rock-cut rooms stays open)
          const rockH = (x, y) => x >= BAND ? 2.2 : (x >= 86 && y >= 46) ? 2.6 : x >= TB ? 2.4 : x >= 57 ? 3.0 : x >= 41 ? 3.2 : x >= 25 ? 3.4 : 3.6;
          for (let y = 0; y < PH; y++) { let x = 0;
            while (x < PW) { if (!pRock[y][x]) { x++; continue; } const hh = rockH(x, y); let x1 = x; while (x1 + 1 < PW && pRock[y][x1 + 1] && rockH(x1 + 1, y) === hh) x1++;
              span(x - .5, x1 + .5, y - .5, y + .5, 0, hh, (y + Math.floor(x / 9)) % 3 ? lime : lime2, ASH);
              e.quad([x - .5, hh + .02, y - .5], [x1 + .5, hh + .02, y - .5], [x1 + .5, hh + .02, y + .5], [x - .5, hh + .02, y + .5], (x + y) % 4 ? rockTop : rockTop2, EA, [(x + x1) / 2, hh, y]); x = x1 + 1; } }   // the weathered top of the rock, darker than the floors
          // the facade of Tomb I: a dressed face over 70 m, a cornice over the outer passage (estimate)
          e.quad([FAC + .52, .02, 18.5], [FAC + .52, .02, 53.5], [FAC + .52, 2.98, 53.5], [FAC + .52, 2.98, 18.5], lime3, ASH, [FAC + 3, 1.5, AY]);
          span(FAC + .5, FAC + 1.1, AY - 2.2, AY + 2.2, 2.3, .5, lime2, ASH); span(FAC + .5, FAC + 1.3, AY - 2.4, AY + 2.4, 2.8, .25, lime3, ASH);
          // inside Tomb I: the painted dado (yellow dotted with red), wall paintings, the statue shrine, the shafts (roofs left out)
          const dado = (x0, z0, x1, z1, cx, cz) => { e.quad([x0, .02, z0], [x1, .02, z1], [x1, .9, z1], [x0, .9, z0], yellow, PL, [cx, .5, cz]);
            const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) * 2)); for (let k = 0; k < n; k++) { const t = (k + .5) / n, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t; e.quad([px - .04, .4, pz], [px + .04, .4, pz], [px + .04, .48, pz], [px - .04, .48, pz], red, PL, [cx, .5, cz]); }
            e.quad([x0, .9, z0], [x1, .9, z1], [x1, 3.0, z1], [x0, 3.0, z0], lime3, PL, [cx, 1.5, cz]); };
          const [ix0, ix1, iy0, iy1] = T1.inner; dado(ix0 - .5, iy0 - .48, ix1 + .5, iy0 - .48, (ix0 + ix1) / 2, AY); dado(ix0 - .5, iy1 + .48, ix1 + .5, iy1 + .48, (ix0 + ix1) / 2, AY);
          const [hx0, hx1, hy0, hy1] = T1.hall; dado(hx0 - .48, hy0 - .5, hx0 - .48, hy1 + .5, hx0 + 1, AY);
          for (let k = 0; k < 6; k++) { const z0 = hy0 + k * 3, z1 = z0 + 2.2; e.quad([hx0 - .47, 1.1, z0], [hx0 - .47, 1.1, z1], [hx0 - .47, 2.6, z1], [hx0 - .47, 2.6, z0], [blue, red, yellow, St('#5a7a4a')][k % 4], PL, [hx0 + 1, 1.5, z0]); }   // fishing, fowling and vineyards, in panels (estimate)
          { const [sx, sa, sb] = T1.shrine; box(sx, 0, (sa + sb) / 2, .9, 2.2, 1.9, lime2); box(sx, 2.2, (sa + sb) / 2, 1.0, .25, 2.0, lime3); box(sx + .3, 0, (sa + sb) / 2, .3, 1.5, 1.0, dark); box(sx + .38, .2, (sa + sb) / 2, .22, 1.1, .45, St('#3a3632'), ASH); }   // the statue in its shrine (form: estimate)
          for (const [x, y] of [[68, 30], [68, 42]]) { e.quad([x - .45, .04, y - .45], [x + .45, .04, y - .45], [x + .45, .04, y + .45], [x - .45, .04, y + .45], dark, ASH, [x, 0, y]); span(x - .5, x + .5, y - .5, y + .5, 0, .2, lime2, ASH); }
          // the higher tombs: pillars, niches, painted bands (forms: estimate)
          for (const T of [T3, T4, T5]) { for (const [x, y] of T.pill) { box(x, 0, y, .8, 3.0, .8, lime2); box(x, 3.0, y, .95, .2, .95, lime3); }
            const [nx, ny] = T.niche; box(nx, 0, ny, .7, 1.6, .9, dark); box(nx, 1.6, ny, .9, .2, 1.0, lime3);
            const [a0, a1, b0, b1] = T.hall; e.quad([a0 - .5, .4, b0 - .48], [a1 + .5, .4, b0 - .48], [a1 + .5, 1.0, b0 - .48], [a0 - .5, 1.0, b0 - .48], red, PL, [(a0 + a1) / 2, .7, (b0 + b1) / 2]); }
          // the Tomb of the Dogs: wrapped animals stacked in the rock beside the galleries (estimate)
          for (let x = DOGS.gal[0]; x <= DOGS.gal[1]; x += 1) for (const s of [-1, 1]) if (pRock[DOGS.gal[2] + s] && pRock[DOGS.gal[2] + s][x] && hash(x, s) > .35) for (let k = 0; k < 3; k++) box(x - .25 + k * .25, .05 + (k % 2) * .25, DOGS.gal[2] + s * .38, .22, .22, .5, k % 2 ? bundle : bundle2, MB);
          for (const bx of DOGS.br) for (let y = DOGS.by[0]; y <= DOGS.by[1]; y += 2) for (const s of [-1, 1]) if (pRock[y] && pRock[y][bx + s]) for (let k = 0; k < 2; k++) box(bx + s * .38, .05 + k * .25, y - .15 + k * .3, .5, .22, .22, k ? bundle : bundle2, MB);
          // the Salakhana tomb and its stelae; the animal galleries near it (estimate)
          { const [a0, a1, b0, b1] = SAL.hall; for (let x = a0; x <= a1; x++) for (const z of [b0 - .48, b1 + .48]) if (hash(x, z) > .3) { e.quad([x - .3, .3, z], [x + .1, .3, z], [x + .1, .9, z], [x - .3, .9, z], lime3, PL, [x, .5, (b0 + b1) / 2]); e.quad([x - .26, .82, z], [x + .06, .82, z], [x + .06, .88, z], [x - .26, .88, z], red, PL, [x, .5, (b0 + b1) / 2]); }
            for (let z = b0; z <= b1; z++) if (hash(a0, z) > .4) box(a0 - .35, 0, z, .25, .7, .5, lime3); }
          for (const [x0, x1, y] of [[92, 95, 63], [92, 95, 67]]) for (let x = x0; x <= x1; x++) for (const s of [-1, 1]) if (pRock[y + s] && pRock[y + s][x]) box(x, .05, y + s * .38, .5, .22, .22, bundle, MB);
          // the low cliff's pylon at the foot of the causeway (estimate)
          for (const [a, b] of [[AY - 4, AY - 2], [AY + 2, AY + 4]]) { span(FOOT - .5, FOOT + 2.5, a - .5, b + .5, 0, 4.2, lime2, ASH); span(FOOT - .6, FOOT + 2.6, a - .6, b + .6, 4.2, .3, lime3, ASH); }
          span(FOOT - .3, FOOT + 2.3, AY - 1.5, AY + 1.5, 3.4, .7, lime2, ASH);
          // the temple of Anubis: walls, pylon, court columns, the hall and a recumbent jackal on its shrine (forms: estimate)
          for (let x = TEM.x0; x <= TEM.x1; x++) for (const y of [TEM.y0, TEM.y1]) span(x - .5, x + .5, y - .5, y + .5, 0, 3.0, lime, ASH);
          for (let y = TEM.y0 + 1; y < TEM.y1; y++) { span(TEM.x0 - .5, TEM.x0 + .5, y - .5, y + .5, 0, 3.0, lime, ASH); if (y !== TEM.gate) span(TEM.part - .5, TEM.part + .5, y - .5, y + .5, 0, 3.0, lime2, ASH); }
          for (const [a, b] of [[TEM.y0 - 1, TEM.gate - 2], [TEM.gate + 2, TEM.y1 + 1]]) { span(TEM.x1 - .5, TEM.x1 + 1.5, a - .5, b + .5, 0, 4.4, lime2, ASH); span(TEM.x1 - .6, TEM.x1 + 1.6, a - .6, b + .6, 4.4, .3, lime3, ASH); }
          span(TEM.x1 - .4, TEM.x1 + 1.4, TEM.gate - 1.5, TEM.gate + 1.5, 3.6, .7, lime2, ASH);
          for (const [x, y] of [[116, 13], [116, 19], [118, 13], [118, 19]]) { box(x, 0, y, .6, .2, .6, lime2); e.prism(xi(x, y, .26, 10), .2, 2.8, lime, ASH); e.prism(xi(x, y, .38, 10), 2.8, 3.1, lime3, ASH); }
          box(110, 0, 16, .9, .6, 1.2, lime2); box(110, .6, 16, .7, .35, .3, St('#1e1a18'), ASH); box(110, .95, 15.8, .2, .3, .2, St('#1e1a18'), ASH); box(110, .7, 16.35, .25, .12, .5, St('#1e1a18'), ASH);
          // the garden: trees and the pond with a stone rim (estimate)
          { const [a0, a1, b0, b1] = POND; span(a0 - .5, a1 + .5, b0 - .5, b1 + .5, 0, .3, lime2, ASH); e.quad([a0 - .3, .26, b0 - .3], [a1 + .3, .26, b0 - .3], [a1 + .3, .26, b1 + .3], [a0 - .3, .26, b1 + .3], water, PL, [(a0 + a1) / 2, .2, (b0 + b1) / 2]); }
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          const sycamore = (x, z) => { e.prism(xi(x, z, .2, 7), 0, 1.6, palmT, WD); e.prism(xi(x, z, 1.1, 9), 1.5, 2.6, green2, WD); e.prism(xi(x, z, .8, 9), 2.6, 3.2, green, WD); };
          TREES.forEach(([x, y], i) => i % 2 ? palm(x, y, 3.6 + hash(x, y)) : sycamore(x, y));
          for (let i = 0; i < 24; i++) palm(134 + hash(i, 5) * 70, -4 + hash(i, 6) * 80, 4 + hash(i, 7) * 3);
          // the quarry: blocks lying where they were cut, and tool marks on the faces (estimate)
          for (const [x, y] of [[46, 56], [47, 56], [52, 60], [58, 55], [58, 56], [63, 63], [50, 65], [66, 58], [44, 62]]) box(x, 0, y, .9, .7 + hash(x, y) * .5, .9, hash(x, y) > .5 ? lime : lime3);
          for (let i = 0; i < 18; i++) { const x = QU.x0 + 1 + hash(i, 8) * (QU.x1 - QU.x0 - 2); e.quad([x - .3, .3, QU.y0 - .48], [x + .3, .3, QU.y0 - .48], [x + .3, 2.4, QU.y0 - .48], [x - .3, 2.4, QU.y0 - .48], limeD, ASH, [x, 1, QU.y0 + 2]); }
          // the town beyond the fields to the east (estimate)
          for (let i = 0; i < 14; i++) box(150 + hash(i, 9) * 50, 0, 10 + hash(i, 10) * 50, 3 + hash(i, 11) * 4, 2 + hash(i, 12) * 2, 3 + hash(i, 13) * 3, [mud, St('#b49c78'), St('#9a8260')][i % 3], MB);
        };
        // the crowd: people on the causeway, at the foot, on the terraces (estimates)
        {
          let seed = 911; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: 0}); };
          for (const [x0, y0, x1, y1] of [[127, 35, 73, 35], [99, 37, 74, 37], [126, 8, 126, 66], [108, 28, 128, 28], [108, 50, 127, 50], [74, 10, 98, 10], [74, 46, 98, 46], [45, 60, 70, 60], [44, 5, 44, 19], [8, 25, 40, 25]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city on the west, below the tomb hill (3, 4)
        window.mhLycopolisGebelLate = () => {
          const C = OVERWORLD_ZONES[CZ] || INTERIOR_ZONES[CZ]; if (!C || PZD.__door) return; PZD.__door = true;
          const r = C.grid[4]; if (r && r[3] !== ':') C.grid[4] = r.slice(0, 3) + ':' + r.slice(4);
          (C.districtDoors = C.districtDoors || []).push({x: 3, y: 4, target: PZ, title: '西の岩山の墓域（実寸）', label: '西の岩山へ（ゲベル・アシュート・アル＝ガルビー）', spawn: {x: PW - 3, y: AY}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhLycopolisGebel) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhLycopolisGebelLate(); } catch (err) { console.error(err); } return r; };
            f.__mhLycopolisGebel = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhLycopolisGebelLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-lycopolis-gebel-end*/
