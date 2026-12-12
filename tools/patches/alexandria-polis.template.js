    /*mh-alexandria-polis*/
    {
      // The whole city of Alexandria on one map (2026-12-10), made by tools/alexandria/polis.py from G. Botti,
      // Carte de l'antique Alexandrie (1898, 1:20,000), drawn on Mahmoud Bey el-Falaki's reconstruction (1866).
      // One tile is 40 m. ~ sea and the canal, # the circuit of the walls, L blocks of houses (drawn by the hook),
      // . streets and open ground. The old map of the city (alexandria) is the crossing of the Canopic street,
      // seen at street level; the districts are entered from their places on this map.
      const DATA = /*DATA*/;
      const ZID = 'alexandria_polis', city = OVERWORLD_ZONES.alexandria;
      if (city && !INTERIOR_ZONES[ZID]) {
        const rows = DATA.rows.map(r => r.replace(/B/g, 'L')), H = rows.length, W = rows[0].length;
        const walk = (g, x, y) => g[y] && '.:'.includes(g[y][x]);
        // the great buildings stand on their own ground (tile ranges, inclusive); where taking a range out of the streets
        // would cut a way, the range stays walkable and the building is only drawn
        const MON = {pharos: [77, 4, 79, 6], serapeum: [61, 91, 63, 95], theatre: [103, 54, 105, 55], caesareum: [89, 54, 93, 57],
          soma: [89, 69, 91, 71], museum: [82, 68, 86, 72], gymnasium: [115, 76, 118, 80], palace: [106, 48, 110, 51],
          lochias: [120, 30, 123, 32], antirrhodos: [101, 38, 103, 40]};
        {
          const g = rows.map(r => r.split('')), start = DATA.places.mesonpedion;
          const count = () => { let s0 = null; for (let r = 0; r < 6 && !s0; r++) for (let dy = -r; dy <= r && !s0; dy++) for (let dx = -r; dx <= r && !s0; dx++) if ('.'.includes(g[start[1] + dy][start[0] + dx])) s0 = [start[0] + dx, start[1] + dy];
            const seen = new Set([s0.join(',')]), q = [s0];
            for (let i = 0; i < q.length; i++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = q[i][0] + a, Y = q[i][1] + b, k = X + ',' + Y; if (!seen.has(k) && g[Y] && g[Y][X] === '.') { seen.add(k); q.push([X, Y]); } }
            return seen.size; };
          for (const [x0, y0, x1, y1] of Object.values(MON)) {
            const before = count(), took = [];
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y][x] === '.') { g[y][x] = 'L'; took.push([x, y]); }
            if (count() !== before - took.length) for (const [x, y] of took) g[y][x] = '.';
          }
          g.forEach((r, i) => { rows[i] = r.join(''); });
        }
        // ---- the Necropolis (2026-12-11 (6)): west of the walls lay a suburb with many gardens, tombs and houses for the
        // embalming of the dead (Strabo 17.1.10); at Gabbari, underground tombs for many dead and surface cemeteries have
        // been dug out. Here blocks of 80 m, with paths of 40 m between them, hold underground tombs round a court reached
        // by a stair, built tombs, graves with stelae, gardens and embalming houses; the blocks are not walked into.
        // Which block holds what, the forms and the sizes are estimates.
        const nhash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
        const NECRO = [], NECROC = new Set(), NG = DATA.gates.necropolis;
        {
          const outside = (x, y) => { for (let i = x; i < W; i++) { const c = rows[y][i]; if (c === '#') return true; if (c !== '.') return false; } return false; };
          for (let by = 84; by < H - 2; by += 3) for (let bx = 1; bx < 34; bx += 3) {
            const cells = [[bx, by], [bx + 1, by], [bx, by + 1], [bx + 1, by + 1]];
            if (!cells.every(([x, y]) => rows[y] && rows[y][x] === '.' && outside(x, y))) continue;
            if (Math.hypot(bx + .5 - NG[0], by + .5 - NG[1]) < 4.5) continue;
            const r = nhash(bx, by); if (r < .16) continue;   // open ground
            const kind = r < .4 ? 'hypogeum' : r < .56 ? 'tomb' : r < .74 ? 'graves' : r < .9 ? 'garden' : 'embalm';
            NECRO.push({x: bx + .5, y: by + .5, kind, k: bx * 31 + by});
            for (const [x, y] of cells) { rows[y] = rows[y].slice(0, x) + 'L' + rows[y].slice(x + 1); NECROC.add(x + ',' + y); }
          }
        }
        const near = (g, x, y, avoid) => {  // the nearest street tile to (x, y)
          for (let r = 0; r < 12; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = x + dx, Y = y + dy; if (walk(g, X, Y) && !(avoid || []).some(([a, b]) => a === X && b === Y)) return [X, Y];
          }
          return [x, y];
        };
        const scope = '街の輪郭・港・島・ヘプタスタディオン・城壁・通りの格子は、G・ボッティの「古代アレクサンドリア図」（1898年、2万分の1）から1マス40 mで写しました。この図は、マフムード・ベイ（エル＝ファラキー）が1866年に発掘と測量でまとめた復元図にもとづきます。通りの幅は1マスにそろえたので、実際（多くは約7 m、カノーポス通りは約30 m）より広く見えます。家の並びと高さは推定です。';
        const S = {botti: {url: 'https://omekas.mom.fr/files/original/7dd1305ed9a7fd2ff338c23a334cde52e48ca1cd.pdf', title: 'G. Botti, Plan de la ville d’Alexandrie à l’époque ptolémaïque (Alexandrie 1898), folding plan'},
                   strabo: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html', title: 'Strabo, Geography 17.1.6–10 (LacusCurtius, Loeb translation)'},
                   balex: {url: 'https://atlas.perseus.tufts.edu/nodes/urn:cts:latinLit:phi0428.phi001.dll-ed-lat1:1.3/', title: 'Bellum Alexandrinum 1.3 (Perseus / Digital Latin Library)'},
                   achilles: {url: 'https://www.roger-pearse.com/weblog/tag/achilles-tatius', title: 'Achilles Tatius, Leucippe and Clitophon 5.1 (Gaselee’s Loeb translation, quoted by R. Pearse)'},
                   pliny: {url: 'https://csun.edu/~hcfll004/obelisks.html', title: 'Pliny, Natural History 36.69 (Latin and translation, CSUN)'},
                   diod: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/17C*.html', title: 'Diodorus Siculus 17.52 (LacusCurtius, Loeb translation)'},
                   porph: {url: 'https://sacred-texts.com/cla/plotenn/enn001.htm', title: 'Porphyry, On the Life of Plotinus 3 (MacKenna translation, sacred-texts.com)'},
                   eus7: {url: 'https://www.newadvent.org/fathers/250107.htm', title: 'Eusebius, Church History 7.11 and 7.22 (NPNF, New Advent)'},
                   alyc: {url: 'https://www.newadvent.org/fathers/0618.htm', title: 'Alexander of Lycopolis, Of the Manichaeans 2 and 4 (ANF, New Advent)'},
                   jerome: {url: 'https://www.newadvent.org/fathers/3001107.htm', title: 'Jerome, Letter 107.2 (NPNF, New Advent)'},
                   lucian: {url: 'https://cts.perseids.org/read/greekLit/tlg0062/tlg065/perseus-eng4/5-10', title: 'Lucian, The Ship or The Wishes (Navigium) 5–10 (Fowler translation, Perseids)'},
                   tacitus: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/4D%2A.html', title: 'Tacitus, Histories 4.81–84 (LacusCurtius, Loeb translation)'},
                   plutarch: {url: 'https://cts.perseids.org/read/greekLit/tlg0007/tlg089/perseus-eng3/28', title: 'Plutarch, On Isis and Osiris 28 (Babbitt translation, Perseids)'},
                   clement: {url: 'https://www.newadvent.org/fathers/020804.htm', title: 'Clement of Alexandria, Exhortation to the Heathen 4 (ANF, New Advent)'},
                   ammian: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html', title: 'Ammianus Marcellinus 22.16.12–18 (LacusCurtius, Loeb translation)'},
                   pearse: {url: 'https://www.roger-pearse.com/weblog/2015/11/09/what-did-the-serapeum-in-alexandria-actually-look-like/', title: 'R. Pearse, What did the Serapeum in Alexandria actually look like? (on McKenzie, Gibson & Reyes, JRS 94, 2004)'},
                   nilometer: {url: 'https://studenttheses.universiteitleiden.nl/access/item%3A4210491/view', title: 'R. Thyssen, Ptolemaic religious identity: the Serapeum of Alexandria and Philae (Leiden BA thesis, 2024), citing McKenzie et al. 2004, 111'},
                   hadrian: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Historia_Augusta/Hadrian/2*.html', title: 'Historia Augusta, Life of Hadrian 20.2 (LacusCurtius, Loeb translation)'},
                   dio: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_Romana/greece/paganism/caracalla.html', title: 'Cassius Dio 78.7.3 and 78.23.2, quoted in Encyclopaedia Romana, “Caracalla, Alexandria, and Its Library”'},
                   diophantus: {url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Diophantus/', title: 'MacTutor History of Mathematics, “Diophantus of Alexandria”'},
                   paths: {url: 'https://paths-erc.eu/sacri-lapides-aegypti/alexandria/', title: 'PAThs, Sacri Lapides Aegypti — Alexandria (the Serapeum, after McKenzie, Gibson & Reyes 2004 and Pensabene 1993)'},
                   tertullian: {url: 'https://www.tertullian.org/anf/anf03/anf03-05.htm', title: 'Tertullian, Apology 18 (ANF 3, tertullian.org)'},
                   aphthonius: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_Romana/greece/paganism/daughter.html', title: 'Aphthonius, Progymnasmata 12, quoted in Encyclopaedia Romana, “The Library in the Serapeum”'},
                   rufinus: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_romana/greece/paganism/serapeum.html', title: 'Rufinus, Ecclesiastical History 11.23, quoted in Encyclopaedia Romana, “Serapeum”'},
                   anatolius: {url: 'https://www.newadvent.org/fathers/250107.htm', title: 'Eusebius, Church History 7.32.6–21 (NPNF, New Advent)'},
                   philostratus: {url: 'https://topostext.org/work/224', title: 'Philostratus, Lives of the Sophists 1.22.3 and 1.25.2 (Wright 1922, ToposText)'},
                   rowe: {url: 'https://archive.org/details/cASAE-2-1946', title: 'A. Rowe, Discovery of the Famous Temple and Enclosure of Serapis at Alexandria (ASAE Suppl. 2, 1946; Internet Archive)'},
                   gabbari: {url: 'https://whitelevy.fas.harvard.edu/rescue-excavations-necropolis-gabbari-bridge-excavations-alexandria-excavated-centre-d', title: 'Rescue Excavations in the Necropolis of Gabbari (Gabbari Bridge excavations, CEAlex, 1997–2000), White-Levy Program, Harvard'}};
        const z = {id: ZID, parentZone: city.id, parentCity: 'alexandria', cityNodeId: city.cityNodeId || 'alexandria', indoor: true, isDistrictRoom: true,
          interiorKind: 'palace', siteFloor: true, trueScale: true, mergeWalls: true, noCut: false, cutR: .9,   // an opening the size of a walker through what stands in front of them
          openAir: true,   // under the open sky, as the other maps of the city
          floorY: .05,     // the height of the paving under the walkers (the engine's own lookup covers 16 x 11 tiles only)
          // walked on tiles of 8 m and drawn from the plan of 40 m five times larger (2026-12-11, the user: the people were
          // too large; the city is made larger so that people and houses keep the proportions of the other maps of the city).
          // A storey of a house is then about 1.5 times a figure, as in the street-level maps.
          renderScale: 5, fieldFigureScale: .45, openDist: 5.2, openPitch: .5, camMax: 1600, fogScale: 3, crowdR: 28, crowdMax: 45,
          seaSheet: {level: -.05, depthPerTile: .16, extend: 700, colors: {shallow: '#58b3b4', deep: '#14567a', foam: .7}},   // the colours of the engine's coast
          archOverrides: {wall: '#d8c9a8', wall2: '#cbb995', band: '#bfa983', floor: '#cfc1a2', floor2: '#c9ba9a'}, title: 'アレクサンドリア — 街の全図', shortTitle: 'アレクサンドリア — 街の全図',
          sub: '実測にもとづく街（家並みの1区画は40 m）', badgeType: 'アレクサンドリア', theme: city.theme, grid: rows, landmarks: [], furniture: [], npcs: [], exits: {},
          wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 1, wallH: .42, camPitch: .95, camDist: 24, districtDoors: [],
          hint: '上が海、下がマレオティス湖へ向かう南です。カノーポス通りが街を横切り、真ん中の交差点から通りの広場へ下りられます。北の大港の向こうにファロス島と大灯台、西の丘にセラペイオン、港の東に王宮とムセイオンがあります。東のカノーポス門と西の墓地の門から街の外へ出られます。',
          siteScope: scope, historyNote: scope, loreKind: '街の記録', siteArtwork: null};
        INTERIOR_ZONES[ZID] = z;
        const P = DATA.places, used = [];
        const door = (place, target, title, label, spawnAt, at) => {
          const base = at || P[place], [x, y] = near(rows, base[0], base[1], used); used.push([x, y]);
          // the zones of the quarters are made by later modules: the place to arrive is found when the door is used
          let sp = null;
          z.districtDoors.push({x, y, target, title, label, get spawn() {
            const T = OVERWORLD_ZONES[target] || INTERIOR_ZONES[target]; if (!T) return {x: 8, y: 9};
            if (!sp) sp = spawnAt ? near(T.grid, spawnAt[0], spawnAt[1]) : near(T.grid, Math.floor(T.grid[0].length / 2), T.grid.length - 2);
            return {x: sp[0], y: sp[1]}; }});
          return [x, y];
        };
        // a free street tile near (x, y) for a record or a person: away from doors and from each other, and only where
        // standing there closes no way (the tiles that can be reached from the crossing are counted before and after)
        const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]], seed = near(rows, P.mesonpedion[0], P.mesonpedion[1]);
        const reach = (extra) => {
          const blk = new Set([...z.furniture, ...z.npcs].map(f => f.x + ',' + f.y)); if (extra) blk.add(extra);
          const seen = new Set([seed.join(',')]), q = [seed];
          for (let i = 0; i < q.length; i++) for (const [a, b] of nb) {
            const X = q[i][0] + a, Y = q[i][1] + b, k = X + ',' + Y;
            if (!seen.has(k) && walk(rows, X, Y) && !blk.has(k)) { seen.add(k); q.push([X, Y]); }
          }
          return seen;
        };
        const spot = (x, y) => {
          const before = reach();
          for (let r = 0; r < 16; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = x + dx, Y = y + dy, k = X + ',' + Y;
            if (!before.has(k) || used.some(([a, b]) => Math.abs(a - X) + Math.abs(b - Y) < 3)) continue;
            if (reach(k).size !== before.size - 1) continue;
            used.push([X, Y]); return [X, Y];
          }
          const q = near(rows, x, y, used); used.push(q); return q;
        };
        const rec = (place, key, title, text, src, period) => {
          const [x, y] = spot(P[place][0] + 1, P[place][1] + 1);
          lore(z, key, x, y, 'stoneblock', title, text, src, period);
        };
        const sq = door('mesonpedion', 'alexandria', 'カノーポス通りの交差点', '通りの広場へ下りる', [8, 5]);
        door('pharos', 'pharos_court', 'ファロス大灯台', '大灯台の斜路へ進む');
        door('serapeum', 'alexandria_serapeum_court', 'セラペイオン', '大階段を上ってセラピスの神域へ', [61, 57], [MON.serapeum[2] + 1, (MON.serapeum[1] + MON.serapeum[3]) / 2]);   // the precinct at true size (2026-12-11 (8))
        door('museum', 'alexandria_mouseion_court', 'ムセイオン', 'ムセイオンの門へ入る', [28, 41]);   // the precinct in the palace quarter (2026-12-12 (9))
        door('emporium', 'district_alexandria_harbour', '大港の波止場', '波止場へ下りる');
        door('agorion', 'alexandria_rhakotis', 'ラコティス', 'ラコティスの通りへ入る', [62, 21]);   // the quarter at true size (2026-12-12 (15))
        door('palaces', 'alexandria_q_brucheion', 'ブルケイオン', '王宮地区の通りへ入る');
        rec('mesonpedion', 'streets', '二本の大通り', 'ストラボンによれば、街は騎馬と車の通れる通りで縦横に区切られ、そのうち直角に交わる二本は幅1プレトロン（約30 m）を超える。東西に走る一本がカノーポス通りと考えられており、この交差点で南北の大通りと交わる。', S.strabo, '前1世紀末の記述');
        rec('palaces', 'palaces', '王宮地区', 'ストラボンは、王宮が街の周囲の4分の1から3分の1を占め、王たちが次々に建て増したので、互いにつながり、港やその外の建物ともつながっていたと書く。ムセイオンもその一部だった。', S.strabo, '前1世紀末の記述');
        rec('heptastadion', 'heptastadion', 'ヘプタスタディオン', '本土とファロス島を結ぶ堤。名は長さが7スタディオン（約1.3 km）あることによる。堤の両端に橋があって、二つの港を船が行き来できた（ストラボン）。', S.strabo, '前1世紀末の記述');
        rec('gardens', 'map', 'この地図について', scope, S.botti, '1866年の復元にもとづく1898年の図');
        // ---- 2026-12-11: the ways out of the city, people at their places, and Strabo's description of the harbours
        const G = DATA.gates;
        door(null, 'road_delta_west', 'カノーポス門', 'カノーポス門を出て、デルタへの道へ', [7, 1], G.canopic);
        door(null, 'lake_delta_north', '運河の舟着き場', '舟に乗り、デルタ北岸の潟湖へ', [3, 5], [154, 101]);
        door(null, 'road_libya_coast', '墓地の門（西の門）', '西の門を出て、リビア海岸の道へ', [14, 5], G.necropolis);
        door('poseidium', 'w_piraeus', '大港の船着き場', 'アテネ・ピレウス行きの船へ進む', [7, 8]);
        // people of the street-level crossing who belong to a place of the city: they now stand there
        const move = (id, x, y) => {
          const i = city.npcs.findIndex(n => n.id === id); if (i < 0) return;
          const n = city.npcs.splice(i, 1)[0], [X, Y] = spot(x, y); n.x = X; n.y = Y; z.npcs.push(n);
        };
        move('town_alexandria_dockworker', P.emporium[0], P.emporium[1] + 2);
        move('npc_alex_sailor', G.heptastadion[0] + 1, G.heptastadion[1] + 2);
        move('town_alexandria_bookseller', P.museum[0] - 2, P.museum[1]);
        move('v13_person_v13_athanasia', P.gardens[0], P.gardens[1] + 1);
        move('town_alexandria_neighbour', P.agorion[0], P.agorion[1]);
        talker(z, 'gate', 'カノーポス門の門番 アムモニオス（創作）', 'pattig', spot(G.canopic[0] - 2, G.canopic[1]),
          'ここがカノーポス門だ。大通りは、西の墓地の門からギュムナシオンの前を通って、この門までまっすぐ続いている。',
          [['門の外には何がある？', '出るとすぐ競馬場があって、カノーポスの運河まで通りが延びている。その先には、アウグストゥスがアントニウスに勝った記念に栄えさせたニコポリスがある。'],
           ['ニコポリスまで遠い？', '30スタディオン、5 kmあまりだ。歩いて1時間ちょっとさ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: {style: 'cape', color: '#7a4a32'}, props: ['staff']});
        talker(z, 'boatman', 'キボートスの舟人 パシオン（創作）', 'pattig', spot(G.kibotos[0] + 1, G.kibotos[1] + 1),
          'キボートスの港だ。ここから運河を通って、マレオティス湖まで舟で行ける。',
          [['キボートスとは？', '「箱」という意味さ。人の手で掘った港だよ。'],
           ['大港とはちがう港？', '大港はヘプタスタディオンの東。こっちは西のエウノストスの港の奥だ。ここにも船を納める建物がある。']],
          {sex: 'm', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'short', beard: 'short', tunic: '#d8c8a4', len: 'knee', belt: '#6b4a2a', props: ['basket']});
        talker(z, 'fisher', 'ポセイディオンの漁師 テオドトス（創作）', 'pattig', spot(P.poseidium[0] - 2, P.poseidium[1] + 2),
          'ポセイドンさまの岬だ。網を干すには、ここの風がいちばんいい。',
          [['あの先の館は？', 'ティモニオンだ。アントニウスが突堤を延ばして建てた館さ。戦に負けて友に見捨てられたあと、人を避けて暮らそうとしたそうだ。'],
           ['港に入る船は多い？', '毎日だよ。右手に灯台、左手にロキアス岬を見ながら入ってくる。']],
          {sex: 'm', skin: '#9a6a48', hair: '#3a2a1c', hairStyle: 'curly', beard: 'short', tunic: '#c9b58e', len: 'knee', belt: '#5a3a22', props: ['basket']});
        const rec2 = (x, y, key, title, text) => { const [X, Y] = spot(x, y); lore(z, key, X, Y, 'stoneblock', title, text, S.strabo, '前1世紀末の記述'); };
        rec2(P.lochias[0], P.lochias[1] + 2, 'lochias', 'ロキアス岬', 'ストラボンによれば、大港に入ると右にファロス島と灯台、左に岩礁とロキアス岬がある。岬には王宮があり、奥の王宮とつながっていた。王宮には木立と、色とりどりに塗った館があった。');
        rec2(P.royal_harbour[0] - 3, P.royal_harbour[1] + 4, 'antirrhodos', 'アンティロドス島', 'ストラボンによれば、王宮の下には人の手で造った王の私有の港があり、その沖のアンティロドス島にも王宮と小さな港があった。島の名は、ロドスに張り合うという意味でつけられた。人工の港の上手には劇場がある。');
        rec2(P.poseidium[0], P.poseidium[1] + 1, 'poseidium', 'ポセイディオンとティモニオン', 'ストラボンによれば、エンポリオンから肘のように突き出た陸地にポセイドンの神殿がある。アントニウスはここに突堤を足し、その先に王の館を建ててティモニオンと呼んだ。アクティオンの敗戦のあと友に見捨てられ、人を避けたティモンのように暮らそうとしたという。');
        rec2(P.emporium[0] + 3, P.emporium[1] + 1, 'emporium', 'エンポリオンと船倉', 'ストラボンは、ポセイディオンの先にカイサレイオン、エンポリオン（商取引の場）、倉庫が続き、船を納める建物がヘプタスタディオンまで並ぶと書く。');
        rec2(G.kibotos[0], G.kibotos[1] + 3, 'kibotos', 'エウノストスの港とキボートス', 'ストラボンによれば、ヘプタスタディオンを過ぎるとエウノストスの港があり、その奥にキボートスという人工の港がある。ここにも船を納める建物があり、マレオティス湖まで舟の通れる運河が通じている。');
        rec2(G.necropolis[0] - 3, G.necropolis[1] + 3, 'necropolis', 'ネクロポリス', 'ストラボンによれば、運河の向こうはネクロポリスという郊外で、庭園や木立があり、遺体をミイラにするための宿所が多かった。');
        rec2(P.gymnasium[0], P.gymnasium[1] + 2, 'gymnasium', 'ギュムナシオン', 'ストラボンは、街でいちばん美しい建物としてギュムナシオンを挙げ、その柱廊は1スタディオン（約185 m）を超える長さだったと書く。街の中ほどには法廷と木立もあった。');
        const rec3 = (x, y, key, title, text, src, period) => { const [X, Y] = spot(x, y); lore(z, key, X, Y, 'stoneblock', title, text, src, period); };
        rec3(P.mesonpedion[0] - 6, P.mesonpedion[1] + 2, 'houses', 'アレクサンドリアの家', '『アレクサンドリア戦記』（1.3）は、この街はほとんど火事に強いと書く。建物は床や梁に木を使わず、石積みとヴォールト（穹窿）で組み、屋根は砕石の層か敷石で覆っていたからだという。この地図の家は、この記述に従って平らな屋根にした。中庭を囲む形、階数、色は推定。', S.balex, '前1世紀の記述');
        rec3(P.mesonpedion[0] + 8, P.mesonpedion[1] - 1, 'avenue', '柱の並ぶ大通り', '2世紀の小説家アキレウス・タティオス（『レウキッペとクレイトポン』5.1）は、「太陽の門」から街に入ると、「月の門」まで、まっすぐ二列の柱が続いていたと書く。この地図では、その柱をカノーポス通りの両側に並べた。ボッティの図は「月の門」を南の城壁に置いており、どの通りに当たるか、柱の数と間隔は推定。', S.achilles, '2世紀の記述');
        rec3(P.obelisks[0] - 1, P.obelisks[1] - 1, 'caesareum', 'カイサレイオンとオベリスク', 'プリニウス（『博物誌』36.69）は、アレクサンドリアの港のそば、カエサルの神殿の境内に、メスプレス王が切り出した高さ42クビト（約20 m）のオベリスクが2本あると書く。この地図の境内の柱廊と神殿の形と大きさは推定。', S.pliny, '1世紀の記述');
        // ---- 2026-12-11: a great city's people (the user: townspeople, philosophers, Christians, Manichaeans and Mithraists
        // in numbers). The persons are invented; what they say is taken from the sources named in the records beside them
        // (Porphyry, Diogenes Laertius, Eusebius, Alexander of Lycopolis, Jerome, Strabo).
        talker(z, 'platonist', 'プラトン派の学徒 ヘルミアス（創作）', 'pattig', spot(P.museum[0], P.museum[1] - 4),
          'プロティノスという人を知っていますか。この街でアンモニオス先生に十一年ついて学び、ペルシア人とインド人の哲学を知りたいと、皇帝ゴルディアヌスのペルシア遠征に加わったそうです。',
          [['なぜアンモニオス先生に？', 'どの先生の講義にも満足できず、ふさぎこんでいたところを友人に連れていかれたそうです。話を聞くなり「探していたのはこの人だ」と言ったとか。'],
           ['遠征のあとは？', '皇帝がメソポタミアで亡くなり、やっとのことでアンティオキアへ逃れたと聞きました。四十歳でローマに落ち着いたそうです。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#efe9da'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']});
        talker(z, 'cynic', 'キュニコス派の老人 アンティオコス（創作）', 'pattig', spot(P.gymnasium[0] - 3, P.gymnasium[1] + 2),
          '持ち物か？ 二重に折った外套と、食べ物を入れる頭陀袋と、杖だけだ。ディオゲネスにならっている。',
          [['その外套で寒くない？', '夜はこれにくるまって眠る。ディオゲネスが外套を二重に折ったのも、それで眠るためだったというぞ。'],
           ['どこで暮らしているの？', 'どこでもだ。朝飯も、眠るのも、人と話すのも、場所を選ばん。これもディオゲネスのやり方さ。']],
          {sex: 'm', skin: '#a8754e', hair: '#6a625a', hairStyle: 'curly', beard: 'full', tunic: '#6d5c46', len: 'knee', belt: '#3a2a1c', mantle: {style: 'diag', color: '#5d4c3a'}, head: 'none', trim: null, trousers: null, boots: null, props: ['staff', 'satchel']});
        talker(z, 'christian_nurse', 'キリスト教徒の女 テオナ（創作）', 'pattig', spot(P.agorion[0] + 2, P.agorion[1] + 1),
          '疫病のとき、私たちの仲間は病人のそばを離れませんでした。看病していてうつり、亡くなった人も大勢います。',
          [['怖くなかった？', '怖かったです。それでも、ディオニュシオス司教の手紙には、兄弟たちが恐れずに病人を見舞ったと書かれています。'],
           ['ほかの人たちは？', '司教の手紙では、異教の人の多くは病人を見捨て、親しい人からも逃げて、死者を葬らずに置いたといいます。書いたのは私たちの側ですけれど。']],
          {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#7b5a48'}, head: 'veil', headCol: '#7b5a48', trim: null, trousers: null, boots: null, props: ['codex']});
        talker(z, 'christian_tanner', 'キリスト教徒の革なめし ペトロス（創作）', 'pattig', spot(P.mesonpedion[0] - 4, P.mesonpedion[1] + 4),
          '長官アエミリアヌスは、帝国を守る神々を拝めと司教に迫った。司教は「私たちは万物を造られた唯一の神を拝む」と答えたそうだ。',
          [['長官は何と？', '「神であるなら、生まれながらの神々といっしょに拝めばよいではないか」と言ったそうだ。司教は「ほかのものは拝まない」と答えた。'],
           ['あなたは怖くない？', '怖いさ。だから仕事場では黙って革をなめしている。それでも集まりには顔を出すよ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#a08a66', len: 'knee', belt: '#4a3424', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: ['sack']});
        talker(z, 'manichaean', 'マニ教の聴聞者 ゾシモス（創作）', 'pattig', spot(P.agorion[0] - 5, P.agorion[1] - 2),
          'パポスという人から、神と物質、善と悪という二つの始まりの話を聞きました。そのあと、トマスという人も来たそうです。',
          [['どんな暮らしをしているの？', '教えを深く守る人たちは、命あるものを食べず、野菜で暮らし、結婚もしません。私はまだそこまでできないので、その人たちを支えています。'],
           ['どこで集まるの？', '家で、少人数で。この街では、私たちの教えはまだ新しいのです。']],
          {sex: 'm', skin: '#b88a62', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#d8cba8', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a6e50'}, head: 'none', trim: null, trousers: null, boots: null, props: ['basket']});
        talker(z, 'mithraist', 'ニコポリスの兵士 ガイウス（創作）', 'pattig', spot(G.canopic[0] - 4, G.canopic[1] + 1),
          '東のニコポリスの陣営から来た。第二トラヤヌス軍団の兵だ。あそこの墓地には、仲間の墓石が並んでいる。',
          [['ミトラスを拝んでいるって本当？', '仲間うちの秘儀だから、多くは言えん。洞窟の聖所で、位が七つある。カラス、花婿、兵士、獅子、ペルシア人、太陽の使者、父。俺はまだ「兵士」だ。'],
           ['この街にも聖所はある？', 'あるさ。場所は言えんがね。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#c9b38c', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#7a3b2a'}, boots: '#3a2a1e', head: 'none', trim: null, trousers: null, props: ['staff']});
        talker(z, 'glassworker', 'ガラス職人 アポロニオス（創作）', 'pattig', spot(P.emporium[0] + 5, P.emporium[1] + 3),
          'エジプトには、ガラスに向いた特別な土がある。これがなければ、色とりどりの手のこんだ細工はできないんだ。',
          [['ローマにも職人はいるの？', 'いるとも。向こうでは色のつけ方も作り方も工夫が進んで、ガラスの杯が銅貨一枚で買えるそうだ。'],
           ['どうやって覚えたの？', '父の窯のそばでさ。火の色の見方は、言葉より目で覚えるものだよ。']],
          {sex: 'm', skin: '#a8754e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: null, head: 'cap', headCol: '#8a6a4a', trim: null, trousers: null, boots: null, props: ['jar']});
        talker(z, 'merchant', '港の商人 ヘロン（創作）', 'pattig', spot(P.emporium[0] - 3, P.emporium[1] + 2),
          'この港から出ていく荷は、入ってくる荷より多い。出ていく船は重く、入ってくる船は軽いんだ。',
          [['どうしてわかるの？', 'ここかディカイアルケイアの港で、船の出入りを見ていればわかる。荷の重さは船の沈み方に出るからね。'],
           ['港はいつもにぎやか？', '毎日だよ。担ぐ者、量る者、帳面につける者で、波止場は朝からいっぱいだ。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#7b4a3a', len: 'ankle', belt: '#3a2a1c', mantle: {style: 'diag', color: '#d9c9a4'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']});
        rec3(P.mesonpedion[0] + 3, P.mesonpedion[1] + 3, 'people', '大都会の人びと', 'ディオドロス（17.52）は、自分がエジプトにいたとき、戸籍を管理する役人から、この街の自由人は30万人を超えると聞いたと書く。多くの人がこの街を文明世界で第一の都市と数えたともいう。この地図で通りを行き交う群衆の数と顔ぶれ（町人、哲学者、キリスト教徒、マニ教徒、ミトラス教を信じる兵士）は推定で、服装で宗教を見分けることはできない。マニ教の「選ばれた者」の白い衣と兵士の軍装も推定。', S.diod, '前1世紀の記述');
        rec3(P.museum[0] + 3, P.museum[1] - 4, 'philosophers', 'この街の哲学者', 'ポルピュリオス『プロティノス伝』3によれば、プロティノスはこの街でアンモニオスに11年学び、ペルシア人とインド人の哲学を知るため、ゴルディアヌス帝のペルシア遠征（242年ごろ）に加わった。キュニコス派の姿（二重に折った外套、頭陀袋、杖）は、ディオゲネス・ラエルティオス（6.22–23）が伝えるディオゲネスにならった。', S.porph, '4世紀初めの記述');
        rec3(P.agorion[0] + 4, P.agorion[1] + 3, 'christians', '疫病と信徒', 'エウセビオス『教会史』7.22に引かれたディオニュシオス司教の手紙は、疫病のとき信徒の多くが恐れずに病人を見舞い、看病してうつって死んだ者も多かったと書く。異教の人々は病人を見捨てたともいうが、信徒の側からの記述である。7.11には、長官アエミリアヌスが司教に神々を拝むよう迫った問答が記録されている。', S.eus7, '3世紀中葉の手紙（4世紀初めの書に引用）');
        rec3(P.agorion[0] - 6, P.agorion[1] + 1, 'manichaeans', 'マニの教えを伝えた人', 'リュコポリスのアレクサンドロス（300年ごろ）は、マニの教えを最初に伝えたのはパポスという人で、そのあとにトマスらが続いたと書く。教えを守る人々は命あるものを食べず、野菜で暮らし、結婚を避けるともいう。この街にいつ、どれほどのマニ教徒がいたかは分からず、ここに描く信徒は推定である。', S.alyc, '300年ごろの記述');
        rec3(G.canopic[0] - 6, G.canopic[1] - 1, 'mithras', 'ミトラスの秘儀', 'ヒエロニュムス（書簡107.2）は、ミトラスの洞窟の聖所と入信者の位の名を挙げる（カラス、花婿、兵士、獅子、ペルシア人、太陽の使者、父と読まれる）。ソクラテス・スコラスティコス（『教会史』3.2）によれば、4世紀のアレクサンドリアには長く放置されたミトラスの聖所があった。街の東のニコポリスには第二トラヤヌス軍団の陣営があり、3世紀の兵士の墓石が多く見つかっている。兵士とミトラス信仰を結びつけたのは推定。', S.jerome, '4世紀末の記述');
        // 2026-12-11 (6): the great grain ship at the quay of the Emporium, and the excavated cemeteries of the Necropolis
        rec3(79, 56, 'isis_ship', 'イシス号 — ルキアノスの穀物船', '2世紀の作家ルキアノスの対話『船』（5以下）では、エジプトから来た巨大な穀物船イシス号がピレウスの港に入り、人びとが見物に押しかける。長さ180フィート（約55 m）、幅はその4分の1より少し広く、甲板から船倉を通って船底までの深さは44フィート。帆柱は高く、大きな帆桁を前支索が支える。船尾はゆるやかに反って高く上がり、金色の飾りで終わる。舳先の両側には、船の名の女神イシスの像がある。絵が描かれ、上の帆は緋色。錨と巻き上げ機、船尾の船室が目を引き、乗組員は小さな軍隊のようで、アッティカの人びと全員を一年養えるほどの穀物を積んでいたという。船はファロスを出て、7日目にアカマス岬を見たと語られる。この波止場に停めた船は、その描写にならって作ったもの。ここにいたことと、細部の形と色は推定。', S.lucian, '2世紀の作品');
        rec3(6, 99, 'gabbari', 'ガッバリの墓地の発掘', '1996年、アレクサンドリア西部のガッバリで、カイロからの幹線道路を西の港へつなぐ高架道路の工事中に、地下の共同墓が次々に見つかり、工事は止まった。アレクサンドリア研究センター（CEAlex）が1997〜2000年に救済発掘を行った。ある区画（墓地4）では、地上の墓地2か所と、さまざまな形の地下墓（ヒュポゲイオン）9基があり、ヘレニズム後期からローマ後期までの230を超える埋葬が見つかった。この区画は初期ヘレニズム時代から7世紀まで使われていた。別の区画（墓地3）には、骨壺に納めた火葬の埋葬が49ある。祭壇のある中庭をもつ墓もあった。ここに並ぶ地下墓、建てた墓、墓碑の並ぶ墓地、庭、遺体の処理場の配置と形は推定。', S.gabbari, '1997〜2000年の発掘');
        // 2026-12-11 (7): the Serapeum and the Museum — records, people and three challengers (the debates of the game).
        // The people are invented except Diophantus (his dates are uncertain; some put him in the middle of the 3rd century).
        rec3(P.serapeum[0] + 6, P.serapeum[1] - 1, 'serapis_origin', 'セラピスの由来', 'タキトゥス『同時代史』4.83–84が伝えるエジプトの神官たちの話では、最初のプトレマイオス王の夢に若者が現れ、ポントスから自分の像を運べと命じた。エジプトの神官には分からず、エレウシスから招かれたエウモルピダイ家のティモテオスが、ポントスのシノペにユピテル・ディスの古い神殿があると突きとめた。シノペの王スキュドロテミスは3年ためらったが、像はやがてアレクサンドリアに着き、昔セラピスとイシスの小さな祠があったラコティスに、都にふさわしい大きさの神殿が建てられたという。タキトゥスは、プトレマイオス3世のときシリアのセレウキアから来た、あるいはメンフィスから来たという別の説も記す。セラピスはアスクレピオス、オシリス、ユピテル、そして多くの人にはディス（冥界の神）と同じ神とみなされた。', S.tacitus, '1〜2世紀の記述');
        rec3(P.serapeum[0] - 3, P.serapeum[1] + 3, 'serapis_statue', 'セラピスの像', 'アレクサンドリアのクレメンス『ギリシア人への勧め』4（200年ごろ）は、アテノドロスの話として、像はエジプト王セソストリスが命じ、アテナイの人とは別のブリュアクシスという工匠が作ったと伝える。金・銀・鉛・錫の削りくずに、サファイア・赤鉄鉱・エメラルド・トパーズなどエジプトの石を砕いて混ぜ、青い色で練ったので、像は黒ずんで見えたという。シノペの人びとが、飢饉のとき穀物を送ってくれたプトレマイオス・フィラデルフォスに冥界の神プルートーンの像を贈り、王がのちにラコティスと呼ばれた岬に据えたという話も記す。クレメンスはこれらを、像が人の手で作られたものだと示すために引いている。この地図に像は描いていない。', S.clement, '200年ごろの記述');
        rec3(P.serapeum[0] + 2, P.serapeum[1] + 3, 'serapeum_ammianus', 'セラペイオンの壮麗さと書庫', 'アンミアヌス・マルケリヌス『歴史』22.16.12は、セラペイオンを、高い屋根、広い列柱の広間、息づくかのような彫像で飾られた神殿と書き、ローマのカピトリウムの次に、世界でこれより壮麗なものはないとする。22.16.13は、そこに計り知れない価値の書庫があったと述べ、プトレマイオス家の王たちが集めた70万巻がカエサルのアレクサンドリア戦争で焼けたと記す（ローブ版の注は、被害は大きく誇張されており、二つの書庫を取り違えているとする）。22.16.17–18は、4世紀後半にもこの街で学問は絶えず、医術は日々豊かになり、アレクサンドリアで学んだと言えば医者の腕の保証になると書く。アンミアヌスは4世紀後半の人で、旅の時代より100年あまり後の記述である。', S.ammian, '4世紀後半の記述');
        rec3(P.serapeum[0] + 4, P.serapeum[1] + 2, 'serapeum_plan', 'セラペイオンの姿', 'PAThs のまとめ（マッケンジー、ギブソン、レイエス2004年などによる）では、ローマ時代のセラペイオンは街でただ一つの丘の上にあり、列柱の中庭は長さ約205.70 m、幅約105.55 m。北・東・南の三方に高さ約7 mの灰色花崗岩の柱が二列に並び、東の中央に門（プロピュロン）があった。神殿は約21 × 31 mで、赤い花崗岩の柱が正面に6本、ほかの面に8本。入口の前に10.58 × 10.42 mの池が3世紀の初めに造られた。後期古代の史料は百段ほどの大階段を伝える。マッケンジーほか（R・ピアースの紹介）は、入口を入って右手に神殿、左手に南の建物、地下の通路を伝える。この地図では中庭を南北に長く、神殿を北の部分に南向きに置き、階段は16段に減らした。向き・高さ・池と像の位置は推定。3世紀の終わりに加わる大柱（いわゆるポンペイウスの柱）は描かない。神域の中は、大階段から上って実寸で歩ける。', S.paths, '2〜3世紀の再建');
        rec3(P.serapeum[0] - 1, P.serapeum[1] - 3, 'serapeum_nilometer', 'セラペイオンのナイロメーター', 'マッケンジーほか（2004年、111頁）によれば、セラペイオンにはナイルの増水の高さを測るナイロメーターがあり、階段で下りるようになっていた（R・ティッセンの論文の要約による）。この地図の入口と階段の位置・形は推定。', S.nilometer, '発掘にもとづく復元');
        rec3(P.museum[0] + 3, P.museum[1] + 3, 'mouseion_strabo', 'ムセイオン', 'ストラボン『地理書』17.1.8によれば、ムセイオンは王宮の一部で、散歩道（ペリパトス）、座席のあるエクセドラ、そしてムセイオンに属する学者たちが食事を共にする大きな家をもつ。この集まりは財産を共有し、ムセイオンをつかさどる神官がいる。神官はかつて王たちが任じ、今はカエサル（皇帝）が任じる。この地図の散歩道・エクセドラ・大広間の形と配置、ムーサたちの小さな祠、書庫の建物は推定。書庫が3世紀にどこにあり、どれほどの書物があったかを伝える同時代の史料は見つかっていない。', S.strabo, '前1世紀末の記述');
        rec3(P.museum[0] - 3, P.museum[1] + 3, 'mouseion_hadrian', 'ハドリアヌス帝の問い', '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2によれば、ハドリアヌス帝はアレクサンドリアのムセイオンで教師たちに多くの問いを出し、出した問いに自分で答えた。同じ伝記は、帝が学芸の教師たちに名誉と富を与えながら、問いで悩ませたとも書く。この伝記集は4世紀末ごろの成立と考えられ、2世紀前半の出来事を伝える。', S.hadrian, '4世紀末ごろの伝記');
        rec3(P.museum[0] + 1, P.museum[1] - 3, 'mouseion_caracalla', 'カラカラ帝とアリストテレス派', 'カッシウス・ディオ『ローマ史』78.7.3によれば、カラカラ帝はアリストテレス派と呼ばれる哲学者を激しく憎み、その書物を焼こうとまで望んだ。アリストテレスがアレクサンドロス大王の死にかかわったと考えたからで、アレクサンドリアでの彼らの共同の食事と、ほかの特権を取り上げた。215年の終わりには、自分をあざけったアレクサンドリアの人びとを罰し、商人を除く外国人を街から追い出した（78.23.2）。ディオはムセイオンの外国人学者が追われたとは書いておらず、それは後の研究者の推測である。', S.dio, '3世紀前半の記述');
        talker(z, 'serapis_pilgrim', 'セラピスに願をかける女 タイス（創作）', 'pattig', spot(P.serapeum[0] + 5, P.serapeum[1] + 2),
          '目の病が治るように、セラピスさまに願をかけに来たの。昔、ウェスパシアヌス帝がこの街で、目の見えない人の目に唾をつけて治したって聞いたわ。',
          [['その人はどうして皇帝のところへ？', 'セラピスさまのお告げに従ったんですって。タキトゥスという人の本にも、この街の人はどの神よりもセラピスを敬う、と書いてあるそうよ。'],
           ['あの丘の上が神域？', 'そう。東の長い階段を上ると、壁と列柱に囲まれた広い庭に出るの。右手に神殿があるわ。']],
          {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#b5654a', len: 'ankle', belt: '#5a3a22', mantle: {style: 'palla', color: '#d8cba8'}, head: 'veil', headCol: '#d8cba8', props: ['basket']});
        talker(z, 'serapeum_keeper', '神域の番人 ホロス（創作）', 'pattig', spot(P.serapeum[0] + 4, P.serapeum[1] - 2),
          '神殿の像は人の手で作ったものではない、と言う人もいる。わしは毎朝、この階段を掃いているだけだがね。',
          [['像はどこから来たの？', '黒海のシノペから運ばれたという話がいちばんよく知られている。シリアのセレウキアからだ、メンフィスからだ、と言う者もいる。話はひとつではない。'],
           ['像の色は？', '黒ずんだ青だ。金や銀の削りくずに砕いた宝石を混ぜて練ったからだ、という話を聞いたことがある。'],
           ['地下には何がある？', '通路がある。神域の下を通っているが、入ってはいけない所もある。']],
          {sex: 'm', skin: '#9a6a48', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#d9cfb8', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: ['staff']});
        talker(z, 'mouseion_grammarian', 'ムセイオンの文法家 アポロドロス（創作）', 'pattig', spot(P.museum[0] + 4, P.museum[1] + 1),
          '会員は大広間で食事を共にし、散歩道で議論し、エクセドラに座って話を聞く。ストラボンが書いた頃から、ここの暮らしはあまり変わらない。',
          [['だれがムセイオンを治めているの？', 'ムセイオンをつかさどる神官だ。昔は王が任じたが、今は皇帝が任じる。'],
           ['書物はどこにあるの？', 'それを聞かれるのがいちばん困る。昔の大図書館の話はよく聞くし、カエサルの戦で焼けたとも言われる。今どれだけの巻物がどこにあるか、確かなことは言えないのだ。'],
           ['皇帝も来るの？', 'ハドリアヌス帝は、ここで教師たちに次々と問いを出し、自分で答えて帰られたそうだ。カラカラ帝は逆に、アリストテレス派の共同の食事を取り上げてしまった。']],
          {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#e2d8c2'}, head: 'none', props: ['scroll']});
        talker(z, 'medical_student', '医術を学ぶ若者 イアトロクレス（創作）', 'pattig', spot(P.museum[0] - 4, P.museum[1] - 1),
          '医術を学びにペルガモンから来た。アレクサンドリアで学んだと言えば、それだけで腕を信じてもらえるからね。',
          [['何を学んでいるの？', '先生について病人を診て、書物を読み、薬の配合を覚えている。覚えることばかりだ。'],
           ['ムセイオンの学者と話すことは？', 'ときどき散歩道で聞き耳を立てるよ。でも議論が長すぎて、病人を待たせるわけにはいかない。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#cfc3a8', len: 'knee', belt: '#5a3a22', mantle: {style: 'diag', color: '#8a7a5a'}, head: 'none', props: ['satchel']});
        challenger({
          id: 'polis_serapis_priest', name: 'セラピスの神官 ペテシリス（創作）', role: 'セラペイオンの神官（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 20,
          label: 'セラペイオンの試問', accolade: '丘の上の神域', type: 'セラピスの祭祀', playerType: '伝承', theme: 'セラピスの由来と像',
          intro: '神域に上る前に、この神がどこから来たのかを言ってみなさい。',
          stance: 'セラピスの由来と像について、タキトゥス・プルタルコス・クレメンスの伝えを比べる。',
          evidence: 'タキトゥス『同時代史』4.83–84はプトレマイオス1世の夢とシノペからの像の到来を、プルタルコス『イシスとオシリスについて』28はティモテオスとマネトーの判断を、クレメンス『ギリシア人への勧め』4は像の材料と色を伝える。',
          sources: [S.tacitus, S.plutarch, S.clement],
          questions: [
            {src: 0, q: 'タキトゥスによれば、プトレマイオス王が夢で運べと命じられた像は、どこの町にあった？', choices: ['黒海のシノペ', 'ナイル上流のテーベ', 'クレタのクノッソス'], answer: 0, hint: 'ポントスの町です。',
             explanation: 'タキトゥス『同時代史』4.83–84では、エレウシスから招かれたティモテオスが、ポントスのシノペにユピテル・ディスの神殿があると突きとめた。シノペの王は3年ためらったが、像はやがてアレクサンドリアへ運ばれたとされる。', label: 'タキトゥス『同時代史』4.83–84', speech: '夢のお告げをだれが解いたかも、覚えているかな。'},
            {src: 1, q: 'プルタルコスによれば、運ばれてきた像をプルートーンの像だと判断した手がかりは？', choices: ['像のそばのケルベロスと蛇', '台座に刻まれた王の名', '像が手にした麦の穂'], answer: 0, hint: '冥界にかかわる生き物です。',
             explanation: 'プルタルコス『イシスとオシリスについて』28によれば、聖法の解釈者ティモテオスとセベンニュトスのマネトーらは、ケルベロスと蛇からプルートーンの像と考え、セラピスにほかならないと王を納得させた。', label: 'プルタルコス『イシスとオシリスについて』28', speech: 'エジプトの神官とギリシアの祭司が、ともに像を見たのだ。'},
            {src: 2, q: 'クレメンスが伝えるアテノドロスの話では、像が黒ずんで見えたのはなぜ？', choices: ['金属の削りくずと砕いた石を、青い色で練り合わせたから', '長い年月、香の煙にいぶされたから', '黒い玄武岩から彫り出したから'], answer: 0, hint: '材料と色の話です。',
             explanation: 'クレメンス『ギリシア人への勧め』4は、アテノドロスの話として、金・銀・鉛・錫の削りくずとエジプトの石を砕いて混ぜ、青い色で練ったため像が黒ずんで見えたと伝える。クレメンスは、像が人の手で作られたことを示すためにこの話を引く。', label: 'クレメンス『ギリシア人への勧め』4', speech: '像を見た者はみな、その色を語る。'}],
          scene: {opening: '東の階段の下で、亜麻布をまとった神官が手を上げた。\n\n「セラピスの神域へようこそ。上る前に、この神がどこから来たのかを確かめておきたい。」',
            choices: [{id: 'origin', label: 'セラピスはどこから来たの？', reply: 'シノペから運ばれたという話が知られている。だが、セレウキアからだ、メンフィスからだと言う者もいる。', trust: 1},
              {id: 'statue', label: '神殿の像はどんな姿？', reply: 'ケルベロスと蛇が像のそばにいる、とプルタルコスは書いている。色は黒ずんだ青だと言われる。', trust: 2},
              {id: 'pass', label: '上へ行かせてほしい。', reply: '問いに答えられれば、それでよい。三つだけだ。', trust: 1}],
            closing: '三つ問おう。夢と、像と、その色だ。'}
        }, z, spot(P.serapeum[0] + 6, P.serapeum[1] + 1));
        challenger({
          id: 'polis_mouseion_member', name: 'ムセイオンの会員 ヘルモゲネス（創作）', role: 'ムセイオンで食事を共にする学者（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: 'ムセイオンの試問', accolade: '散歩道の議論', type: 'ムセイオンの学問', playerType: '釈義', theme: 'ムセイオンの制度と皇帝',
          intro: '散歩道で議論したいなら、まずこの学園がどういう所かを答えてもらおう。',
          stance: 'ムセイオンの制度と、皇帝たちとのかかわりを、ストラボン・『ヒストリア・アウグスタ』・ディオから確かめる。',
          evidence: 'ストラボン『地理書』17.1.8はムセイオンの建物と制度を、『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2はハドリアヌス帝の訪問を、カッシウス・ディオ『ローマ史』78.7.3はカラカラ帝によるアリストテレス派の特権の廃止を伝える。',
          sources: [S.strabo, S.hadrian, S.dio],
          questions: [
            {src: 0, q: 'ストラボンが挙げる、ムセイオンにあるものの組み合わせは？', choices: ['散歩道・座席のあるエクセドラ・会員が食事を共にする大きな家', '競技場・浴場・劇場', '灯台・船倉・波止場'], answer: 0, hint: '歩く所、座る所、食べる所です。',
             explanation: 'ストラボン17.1.8によれば、ムセイオンは王宮の一部で、散歩道、座席のあるエクセドラ、学者たちが食事を共にする大きな家をもつ。会員は財産を共有し、ムセイオンをつかさどる神官は今はカエサルが任じる。', label: 'ストラボン『地理書』17.1.8', speech: 'ここで暮らす者は、食卓も財産も分け合う。'},
            {src: 1, q: '「ハドリアヌス伝」によれば、ハドリアヌス帝はムセイオンで何をした？', choices: ['教師たちに多くの問いを出し、自分で答えた', '新しい書庫を建てて書物を寄進した', '会員を全員入れ替えた'], answer: 0, hint: '問いを出したのは誰で、答えたのは誰でしょう。',
             explanation: '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2によれば、ハドリアヌス帝はアレクサンドリアのムセイオンで教師たちに多くの問いを出し、出した問いに自分で答えた。この伝記集は4世紀末ごろの成立と考えられている。', label: '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2', speech: '問いを出すのは、皇帝の楽しみらしい。'},
            {src: 2, q: 'カッシウス・ディオによれば、カラカラ帝がアレクサンドリアでアリストテレス派の哲学者から取り上げたものは？', choices: ['共同の食事とほかの特権', 'ローマ市民権', '散歩道を歩く権利'], answer: 0, hint: '大広間で毎日行われていたことです。',
             explanation: 'ディオ『ローマ史』78.7.3によれば、カラカラ帝はアリストテレスがアレクサンドロス大王の死にかかわったと考えてアリストテレス派を憎み、アレクサンドリアでの共同の食事とほかの特権を取り上げた。', label: 'カッシウス・ディオ『ローマ史』78.7.3', speech: '皇帝の好き嫌いで、学者の暮らしは変わる。'}],
          scene: {opening: 'エクセドラの石の座席から、巻物を膝にのせた男が立ち上がった。\n\n「新しい顔だね。散歩道で議論したいのなら、この学園のことを少し知っておいてもらおう。」',
            choices: [{id: 'life', label: 'ここではどう暮らしているの？', reply: '大広間で食事を共にし、散歩道で議論し、ここで話を聞く。財産は皆のものだ。', trust: 1},
              {id: 'books', label: '書物はどこにあるの？', reply: '昔の大図書館の話はよく聞く。だが、今どこにどれだけあるか、確かなことを言える者はいない。', trust: 2},
              {id: 'pass', label: '議論に加えてほしい。', reply: 'では三つ問おう。建物と、二人の皇帝のことだ。', trust: 1}],
            closing: '答えられたら、散歩道で続きを話そう。'}
        }, z, spot(P.museum[0] + 1, P.museum[1] + 4));
        challenger({
          id: 'polis_diophantus', name: '算術家 ディオファントス', role: '『算術』の著者（年代は不確か）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'III', level: 22, fictional: false,
          period: '年代は不確か（3世紀中葉とする説がある）',
          label: '算術の試問', accolade: '数の謎解き', type: '算術', playerType: '図像', theme: '数と年代',
          intro: '数の問いなら、ごまかしはきかない。まず、私の生涯の長さを当ててみなさい。',
          stance: '数を正しく扱い、確かな手がかりから年代を限る。',
          evidence: 'セント・アンドルーズ大学の MacTutor の伝記によれば、ディオファントスは『算術』13巻を書き、6巻がギリシア語で伝わるとされてきた。年代はヒュプシクレスより後、テオンより前で、3世紀中葉とする説がある。生涯を分数で語る謎の詩は後代の『ギリシア詞華集』に収められ、細部は創作かもしれない。この地図でアレクサンドリアの広場にいるのは、ゲームのための設定である。',
          sources: [S.diophantus],
          questions: [
            {src: 0, q: 'ある人の少年時代は生涯の6分の1、さらに12分の1でひげが生え、さらに7分の1で結婚し、その5年後に息子が生まれた。息子は父の生涯の半分を生き、父は息子の死の4年後に死んだ。父は何歳まで生きた？', choices: ['84歳', '72歳', '96歳'], answer: 0, hint: 'x/6 + x/12 + x/7 + 5 + x/2 + 4 = x を解きます。',
             explanation: '『ギリシア詞華集』に収められた謎の詩では、x/6 + x/12 + x/7 + 5 + x/2 + 4 = x から x = 84 となる。MacTutor は、この話の細部は創作かもしれないと注意している。', label: '『ギリシア詞華集』の謎（MacTutor による）', speech: '分数を足し合わせ、残りを数えなさい。'},
            {src: 0, q: 'ディオファントスの『算術』は、もとは何巻あった？', choices: ['13巻', '6巻', '24巻'], answer: 0, hint: 'ギリシア語で残るのは、そのうちの一部です。',
             explanation: 'MacTutor によれば、『算術』はもと13巻で、ギリシア語で残るのは6巻（約130の問題）とされてきた。アラビア語の写本に第4〜7巻とされるものがある。', label: 'MacTutor「アレクサンドリアのディオファントス」', speech: '残った巻と、失われた巻を区別しなさい。'},
            {src: 0, q: 'ディオファントスがヒュプシクレスの定義を引いていることから、何がわかる？', choices: ['前150年ごろより後に書いたこと', 'ローマ皇帝に仕えたこと', '300年より前に死んだこと'], answer: 0, hint: '引用する人は、引用される人より後の人です。',
             explanation: 'MacTutor によれば、ディオファントスはヒュプシクレスの多角数の定義を引くので前150年ごろより後、テオンが彼を引くので350年ごろより前の人である。3世紀中葉とする説は、11世紀のプセロスの手紙がアナトリオスに触れることに拠るが、異論もある。', label: 'MacTutor「アレクサンドリアのディオファントス」', speech: '年代は、確かな手がかりから狭めていくものだ。'}],
          scene: {opening: '広場の隅で、蝋板に数を書きつけていた男が顔を上げた。\n\n「ディオファントスだ。数の問いなら、ごまかしはきかないよ。」',
            choices: [{id: 'work', label: '何を書いているの？', reply: '数の問題を集めた本だ。いくつかの数の和や積がわかっているとき、もとの数を求める。', trust: 1},
              {id: 'age', label: 'あなたはいつの人？', reply: 'さあ、後の人がいろいろ言うだろう。私の生涯を分数で語る詩まで作られるかもしれない。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。私の年齢と、本の巻数と、年代の決め方だ。', trust: 1}],
            closing: '解けたら、続きはまた蝋板の上で。'}
        }, z, spot(P.museum[0] - 5, P.museum[1] + 3));
        // ---- 2026-12-11 (8): the precinct of Serapis on its hill, walked at true size (1.85 m a tile), entered from the
        // whole city by the great stair. The measures are those given by PAThs (Sacri Lapides Aegypti, after McKenzie,
        // Gibson & Reyes 2004 and Pensabene 1993) for the Roman precinct: a colonnaded court of about 205.70 x 105.55 m,
        // grey granite columns about 7 m high in a double row on the north, east and south sides, a central propylon on the
        // east, the temple of about 21 x 31 m with six red granite columns across the front and eight on the other sides, a
        // square pool of 10.58 x 10.42 m before the entrance (early 3rd century), a south building of 24.60 x 27.50 m and the
        // shrine of Harpocrates (8.80 x 5.00 m, Ptolemy IV) against the east side of the temple. Rooms for books within the
        // colonnade (Aphthonius), on the west side (McKenzie et al., as summarised by the Encyclopaedia Romana). Estimates:
        // the court long from north to south; the temple in the northern part facing south (the stair approached it from
        // the side, Aphthonius); the heights of the temple and of the walls; the number of the rooms; the places of the
        // pool, the Nilometer, the well of the cistern and the statues; the forms of the statues and of the shrine.
        const SZ = 'alexandria_serapeum_court', SW = 69, SH = 115;
        const courtScope = '中庭（約205.70 × 105.55 m）・列柱・神殿（約21 × 31 m、正面6本・ほかの面8本の柱）・池（10.58 × 10.42 m）・南の建物（24.60 × 27.50 m）・ハルポクラテスの祠（8.80 × 5.00 m）の寸法は、PAThs のまとめ（マッケンジーほか2004年などによる）に従い、1マス1.85 mで置きました。中庭を南北に長くとったこと、神殿の位置と向き（北の部分に南向き）、神殿の柱と壁の高さ、西の書物の部屋の数と仕切り、池・ナイロメーター・貯水槽の井戸・像の位置、像と祠の姿は推定です。3世紀の終わりの大柱（いわゆるポンペイウスの柱）は旅より後のものなので描きません。';
        const court = (() => {
          const g = []; for (let y = 0; y < SH; y++) g.push(Array(SW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(3, 3, 57, 111, '.');                                   // the court inside the wall (x 2 and 58, y 2 and 112)
          fill(58, 55, 58, 59, '.'); fill(59, 50, 63, 64, '.');       // the gate in the east wall and the landing at the top of the stair
          for (const y of [54, 56, 58, 60]) set(60, y, 'L');           // the four columns of the propylon
          // the rooms on the west: a front wall (x 9) with a door to each room, partitions every 9 tiles, a row of columns (x 11)
          const rooms = [];
          for (let k = 0; k < 12; k++) { const a = 3 + 9 * k, b = a + 7; rooms.push([a, b]); }
          fill(9, 3, 9, 111, 'L'); for (let k = 1; k < 12; k++) fill(3, 2 + 9 * k, 8, 2 + 9 * k, 'L'); fill(3, 111, 8, 111, 'L');
          for (const [a] of rooms) set(9, a + 4, '.');
          for (let y = 5; y <= 109; y += 2) set(11, y, 'L');
          // the double colonnades on the north, east and south
          for (let x = 13; x <= 55; x += 2) for (const y of [5, 8, 106, 109]) set(x, y, 'L');
          for (let y = 5; y <= 109; y += 2) if (y < 53 || y > 61) { set(52, y, 'L'); set(55, y, 'L'); }
          // the temple: six columns front and back, eight on each side; the cella with its door on the south; the statue
          for (const x of [25, 27, 29, 31, 33, 35]) { set(x, 18, 'L'); set(x, 34, 'L'); }
          for (const y of [18, 20, 23, 25, 27, 29, 32, 34]) { set(25, y, 'L'); set(35, y, 'L'); }
          fill(27, 20, 27, 31, 'L'); fill(33, 20, 33, 31, 'L'); fill(27, 20, 33, 20, 'L'); fill(27, 31, 28, 31, 'L'); fill(32, 31, 33, 31, 'L');
          fill(28, 21, 32, 30, 'L');                                   // the cella: a room of its own (alexandria_serapeum_cella)
          set(30, 39, 'L');                                            // the altar
          fill(37, 24, 41, 26, 'L');                                   // the shrine of Harpocrates
          fill(38, 36, 39, 37, 'L');                                   // the way down to the passages
          fill(45, 54, 50, 59, 'L');                                   // the pool
          fill(22, 86, 34, 100, 'L');                                  // the south building
          fill(44, 92, 46, 95, 'L');                                   // the Nilometer
          set(40, 70, 'L');                                            // the well of the cistern
          for (const [x, y] of [[20, 48], [40, 46], [20, 76], [40, 80]]) set(x, y, 'L');   // statues on bases
          for (const k of [0, 11]) set(4, rooms[k][0] + 4, 'L');      // a statue in each of the two shrines among the rooms
          return {rows: g.map(r => r.join('')), rooms};
        })();
        const SC = {id: SZ, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'セラペイオン — セラピスの神域', shortTitle: 'セラペイオン — セラピスの神域', sub: '発掘の寸法にもとづく実寸の神域（1マス1.85 m）', badgeType: 'セラペイオン', theme: city.theme,
          grid: court.rows, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.8, wallH: 4.3, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#ddd2bb', wall2: '#cfc2a6', band: '#bba98a', floor: '#dcd3bf', floor2: '#d2c8b2'}, districtDoors: [], crowdR: 30, crowdMax: 50,
          hint: '東の大階段の上の門（プロピュロン）から入ると、すぐ内側に池があります。北に南を向いたセラピスの神殿、その東にハルポクラテスの小さな祠、南に用途の分からない南の建物。北・東・南は二列の列柱、西の列柱の奥は書物の部屋です。門の外の階段から街の全図へ下りられ、階段の南の脇道から地下墓へ行けます。',
          siteScope: courtScope, historyNote: courtScope, loreKind: 'セラペイオンの記録', siteArtwork: null};
        INTERIOR_ZONES[SZ] = SC;
        // the cella of the temple: a room of its own (entered by the door on the south), with the statue; drawn as the
        // other rooms of the game, without its roof. 5 x 10 tiles inside (about 9 x 18 m; the inner size is an estimate)
        const SZC = 'alexandria_serapeum_cella';
        const SCC = {id: SZC, parentZone: SZ, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mergeWalls: true,
          title: 'セラピスの神殿 — 神室', shortTitle: 'セラピスの神殿 — 神室', sub: '像の納められた奥の間（1マス1.85 m）', badgeType: 'セラペイオン', theme: city.theme,
          grid: ['LLLLLLL', 'LLLLLLL', 'LLLLLLL', 'LLLLLLL', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'LL:::LL'],
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 2.4, wallH: 2.4, camPitch: .9, camDist: 15,
          archOverrides: {wall: '#cbbd9f', wall2: '#bfae8c', band: '#6f5a3e', floor: '#b8ab92', floor2: '#ad9f85'}, districtDoors: [],
          hint: '神殿の奥の間です。下の戸口から中庭へ戻れます。像の姿・大きさ・色は、ルフィヌスとクレメンスとプルタルコスの記述と推定によります。像が見えるように、壁は途中の高さで切って描いています。',
          siteScope: courtScope, historyNote: courtScope, loreKind: 'セラペイオンの記録', siteArtwork: null};
        INTERIOR_ZONES[SZC] = SCC;
        for (const x of [2, 3, 4]) SCC.districtDoors.push({x, y: 11, target: SZ, title: 'セラペイオン — セラピスの神域', label: '神殿の前へ出る', spawn: {x: 30, y: 33}});
        for (const [x, y] of [[1, 4], [5, 4], [1, 10], [5, 10]]) prop(SCC, x, y, 'lamp', '灯火');
        // the way down: to the door of the Serapeum on the whole city (beside it, on the street), and to the catacombs
        for (const y of [55, 56, 57, 58, 59]) SC.districtDoors.push({x: 63, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '大階段を下りて街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === SZ); if (!d) return z.spawn;
          for (const [a, b] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const x of [29, 30, 31]) SC.districtDoors.push({x, y: 31, target: SZC, title: 'セラピスの神殿 — 神室', label: '神殿の奥の間に入る', spawn: {x: 3, y: 9}});
        SC.districtDoors.push({x: 63, y: 63, target: 'alex_shoqafa', title: 'コム・エル＝シュカーファの地下墓', label: '丘の南西の道を地下墓へ下りる', spawn: {x: 1, y: 5}});
        // the records of the precinct
        lore(SC, 'plan', 44, 57, 'stoneblock', 'ローマ時代の神域', 'PAThs のまとめによれば、ローマ時代の列柱の中庭は長さ約205.70 m、幅約105.55 m。北・東・南の三方に、高さ約7 mの灰色花崗岩の柱が二列に並んだ。東には、ヘレニズム時代の二つの入口に代わって中央の門（プロピュロン）が造られた。再建の時期はハドリアヌス帝の時代とセウェルス朝の時代の説に分かれ、古代の著述家は、おそらくコンモドゥス帝の時代の火事を伝える。この地図では中庭を南北に長くとったが、その向きは推定。', S.paths, '2〜3世紀の再建');
        lore(SC, 'temple', 30, 37, 'stoneblock', 'セラピスの神殿', 'PAThs のまとめでは、ローマ時代の神殿は約21 × 31 m。正面に赤い花崗岩の柱6本、ほかの面に8本が立ち、柱礎はアッティカ式、柱頭はコリントス式。マッケンジーほか（2004年、R・ピアースの紹介）は、入口を入って右手に古典様式の神殿があり、木のセラピス像が納められていたとする。4世紀のアフトニオスは、階段は神殿の軸の正面からでなく横から近づくと書く。この地図では神殿を北の部分に南向きに置いたが、向き・柱と壁の高さは推定。', S.paths, '2〜3世紀の再建');
        lore(SCC, 'statue_rufinus', 1, 8, 'relief', '神殿の像（後の時代の記述）', '402年に書いたルフィヌス『教会史』11.23は、神殿のセラピス像が大きく、右手が一方の壁に、左手がもう一方の壁に届いていたと伝え、あらゆる金属と木で作られたと言われていたと記す。神室の内壁は金の板で覆い、その上を銀、さらに青銅で覆っていたと信じられていたという。いずれも391年に壊される前の像についての、旅より後の時代の記述。像の姿（座った姿、頭の上の籠、そばの三つ頭の犬と蛇）と色は、ほかの記録（クレメンス、プルタルコス）と推定による。', S.rufinus, '402年の記述');
        lore(SCC, 'statue_clement', 5, 8, 'relief', '像の色と材料', 'アレクサンドリアのクレメンス『ギリシア人への勧め』4（200年ごろ）は、アテノドロスの話として、像の工匠が金・銀・鉛・錫の削りくずとエジプトの宝石を混ぜ、青い色で練り合わせたので、像は黒ずんで見えたと伝える。この地図の像の色は、この記述にならった推定。', S.clement, '200年ごろの記述');
        lore(SC, 'harpocrates', 39, 28, 'stoneblock', 'ハルポクラテスの祠', 'PAThs のまとめによれば、プトレマイオス4世の時代に、幼い神ハルポクラテス（ホルス）の小さな神殿（8.80 × 5.00 m）がセラピス神殿の東側に接して建てられた。3世紀にもこの姿で残っていたかは確かめられない。祠の形と色は推定。', S.paths, '前3世紀末');
        lore(SC, 'pool', 48, 61, 'stoneblock', '入口の前の池', 'PAThs のまとめによれば、入口の前に10.58 × 10.42 mのほぼ正方形の池があり、3世紀の初めに造られた。2世紀には大きな貯水槽も造られた。マッケンジーほか（R・ピアースの紹介）は、入口の内側に何らかの池があったとする。池の縁の形と水の深さは推定。', S.paths, '3世紀初め');
        lore(SC, 'library', 5, 13, 'shelf', '神域の書物', 'テルトゥリアヌス『護教論』18（197年ごろ）は、プトレマイオス・フィラデルフォスがファレロンのデメトリオスの勧めで書物を集め、ユダヤ人の72人の訳者がヘブライ語の書をギリシア語に訳したと述べ、今日もセラピスの神殿で、プトレマイオスの書庫がヘブライ語の原本とともに見られると書く。4世紀のアフトニオスは、列柱の内側に造られた部屋が書物の置き場とされ、学ぶ者に開かれていたと書く。部屋の数と並び、書架の形は推定。', S.tertullian, '2世紀末の記述');
        lore(SC, 'aphthonius', 5, 27, 'shelf', '列柱の内側の部屋', 'アフトニオス『プロギュムナスマタ』12は、アレクサンドリアの「アクロポリス」（セラペイオン）を、中央の中庭を列柱が四方から囲む空の長方形として描き、列柱の内側に造られた部屋の一部は書物の置き場、一部は昔から神々をまつる場所だったと書く。百段ほどの大階段は、神殿にその軸の正面からでなく横から近づいた。4世紀後半、壊される前の姿の記述。百科事典ロマーナの紹介は、マッケンジーほかにならい、書物の部屋を中庭の西（とおそらく南）に置く。', S.aphthonius, '4世紀後半の記述');
        lore(SC, 'south', 28, 102, 'stoneblock', '南の建物', 'マッケンジーほか（R・ピアースの紹介）は、入口から見て左手に、姿も用途もはっきりしない「南の建物」があったとする。PAThs のまとめは、南に24.60 × 27.50 mの長方形の建物を挙げる。この地図の建物の高さと屋根、戸口は推定。', S.paths, 'ヘレニズム時代の基礎');
        lore(SC, 'passages', 40, 38, 'stoneblock', '地下の通路', 'マッケンジーほか（R・ピアースの紹介）によれば、神殿の入口の近くに地下の通路への入口があり、通路は今も残る。下りる口の形は推定で、通路には入れない。', S.pearse, '発掘にもとづく復元');
        lore(SC, 'nilometer', 45, 96, 'stoneblock', 'ナイロメーター', 'マッケンジーほか（2004年、111頁。R・ティッセンの論文の要約による）によれば、セラペイオンには階段で下りるナイロメーターがあった。この地図の位置と形は推定。', S.nilometer, '発掘にもとづく復元');
        lore(SC, 'rowe', 13, 58, 'stoneblock', '北へ広げられた神域', 'ロウの発掘報告（1946年）によれば、プトレマイオス朝の神域は173.70 × 77.00 mで、ローマ時代に北へ32 m広げられた。灰色の花崗岩の列柱は高さ7.10〜7.15 m。神殿は181年の火事の後に建て直され、217年ごろまでに完成したとされる。この地図の中庭を南北に長くとったのは、北へ広げられたというこの報告にならったもので、205.70 mの長さとも合う。', S.rowe, '2〜3世紀の再建');
        lore(SC, 'ammianus', 41, 71, 'stoneblock', '列柱の広間と像', 'アンミアヌス・マルケリヌス『歴史』22.16.12は、セラペイオンを、高い屋根、広い列柱の広間、息づくかのような彫像で飾られた神殿と書き、ローマのカピトリウムの次に壮麗だとする。4世紀の記述。この地図の像の数と位置は推定。', S.ammian, '4世紀の記述');
        // the people of the precinct (invented)
        talker(SC, 'temple_warden', '神殿の番をする神官 パシス（創作）', 'pattig', [28, 33],
          '神室の中の像には、ふれてはならない。見上げるだけにしなさい。',
          [['像の色が黒いのはなぜ？', '金や銀の削りくずと宝石を、青い色で練り合わせたからだと聞いている。昔の人の話だがね。'],
           ['足もとの犬は？', '頭が三つある冥界の犬だ。そばには蛇もいる。プルタルコスという人も、像のそばのケルベロスと蛇のことを書いているそうだ。'],
           ['どうして南を向いているの？', 'わしにはわからない。階段は横から上ってくるので、門をくぐると神殿は右手に見える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['staff']});
        talker(SC, 'pool_elder', '池のそばの老人 ヘロン（創作）', 'pattig', [47, 62],
          'この池は、わしの祖父が若いころに造られたそうだ。前はここに何もなかったと聞いた。',
          [['水はどこから？', '地下に大きな貯水槽がある。前の世紀に造られたものだ。'],
           ['ここで何をしているの？', '手を洗って、神殿に上る前に息を整えているのさ。階段は長いからね。']],
          {sex: 'm', skin: '#b07f5a', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#d9cfb8', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['staff']});
        talker(SC, 'copyist', '書物を写す若者 ニカノル（創作）', 'pattig', [6, 25],
          '先生に言われて、この部屋の巻物を写している。光が入るのは昼のあいだだけなんだ。',
          [['どんな書物があるの？', 'いろいろさ。王たちが集めたという古い巻物の話も聞くけれど、どれがそうなのか、ぼくにはわからない。'],
           ['誰でも読めるの？', '学ぶ者には開かれている。ただし持ち出しはだめだ。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#e6dfcf', len: 'knee', belt: '#8a7a5a', mantle: null, head: 'none', props: ['scroll']});
        // the rooms: shelves along the back wall of the rooms for books; a table with rolls by the door
        court.rooms.forEach(([a, b], k) => {
          if (k === 0 || k === 11) return;
          for (let y = a; y <= b; y++) prop(SC, 3, y, 'shelf', '書架');
          prop(SC, 7, a + 2, 'scrolls', '巻物');
        });
        challenger({
          id: 'serapeum_librarian', name: '神域の書庫番 テオン（創作）', role: 'セラペイオンの書物の部屋の番人（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: '神域の書庫の試問', accolade: '列柱の内の書物', type: '書物の番', playerType: '釈義', theme: '神域の書物と七十二人の訳',
          intro: '書物の部屋に入りたいなら、この神域の書物について答えてもらおう。',
          stance: 'セラペイオンの書物について、テルトゥリアヌス（2世紀末）と、後の時代のアフトニオス（4世紀）の記述から確かめる。',
          evidence: 'テルトゥリアヌス『護教論』18は、プトレマイオス・フィラデルフォスの書物集めと72人の訳者、セラピスの神殿で見られる書庫を伝える。アフトニオス『プロギュムナスマタ』12は、列柱の内側の部屋が書物の置き場だったと書く。',
          sources: [S.tertullian, S.aphthonius],
          questions: [
            {src: 0, q: 'テルトゥリアヌスによれば、今日セラピスの神殿で見られるものは？', choices: ['プトレマイオスの書庫と、ヘブライ語の原本', 'アレクサンドロス大王の遺体', 'ファロスの灯台の設計図'], answer: 0, hint: '王が集めた書物の話です。',
             explanation: 'テルトゥリアヌス『護教論』18（197年ごろ）は、今日もセラピスの神殿で、プトレマイオスの書庫がヘブライ語の原本とともに見られると書く。', label: 'テルトゥリアヌス『護教論』18', speech: '王の書物はどこへ行ったか、覚えておきなさい。'},
            {src: 0, q: 'テルトゥリアヌスによれば、ユダヤ人の書をギリシア語に訳した訳者は何人？', choices: ['72人', '12人', '300人'], answer: 0, hint: '七十人訳と呼ばれる訳の名の由来にかかわる数です。',
             explanation: 'テルトゥリアヌス『護教論』18によれば、ファレロンのデメトリオスの勧めで書物を集めたプトレマイオス・フィラデルフォスに、ユダヤ人は72人の訳者を送った。', label: 'テルトゥリアヌス『護教論』18', speech: '訳者の数は、書物の名にも残っている。'},
            {src: 1, q: '4世紀のアフトニオスによれば、セラペイオンの書物はどこに置かれていた？', choices: ['列柱の内側に造られた部屋', '神殿の地下の通路', '大階段の下の倉'], answer: 0, hint: 'この部屋がまさにそれです。',
             explanation: 'アフトニオス『プロギュムナスマタ』12は、列柱の内側に部屋が造られ、その一部が書物の置き場として学ぶ者に開かれ、一部が神々をまつる場所だったと書く。旅より後の時代の記述。', label: 'アフトニオス『プロギュムナスマタ』12', speech: '後の人も、この部屋のことを書くだろう。'}],
          scene: {opening: '書架のあいだから、巻物を抱えた男が出てきた。\n\n「ここは学ぶ者の部屋だ。書物のことを知らずに入る者には、少し問わせてもらう。」',
            choices: [{id: 'books', label: 'ここにはどんな書物があるの？', reply: '王たちの書庫の書物が、ここで見られると言われている。ヘブライ語の原本もあるそうだ。', trust: 2},
              {id: 'rooms', label: 'なぜ列柱の奥に部屋が？', reply: '列柱の内側に部屋を造って、書物の置き場と神々をまつる場所にしたのだ。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだけだ。書物の行方と、訳者の数と、この部屋のことだ。', trust: 1}],
            closing: '答えられたら、好きな棚の前に座ってよい。'}
        }, SC, [6, 52]);
        // Anatolius (Eusebius 7.32.6-21): an Alexandrian, asked by the citizens to found the school of the Aristotelian
        // succession; he wrote the Paschal canon and ten books of the Institutes of Arithmetic. His dates are uncertain.
        rec3(P.museum[0] + 5, P.museum[1] - 2, 'anatolius', 'アナトリオスとアリストテレス派の学校', 'エウセビオス『教会史』7.32.6によれば、アナトリオスはアレクサンドリアの生まれで、ギリシアの哲学と、算術・幾何学・天文学・論理学・自然学、そして弁論術で当代随一とされ、そのためアレクサンドリアの市民から、この街にアリストテレス派の学統の学校を開くよう求められた。7.32.20は『算術の手引き』10巻を、7.32.14–19は過越の祭の日を定める彼の規則を伝える。のちにシリアのラオディケイアの司教となった。生没年ははっきりしない。', S.anatolius, '3世紀後半の人');
        rec3(P.palaces[0] + 3, P.palaces[1] + 4, 'pyrucheium', 'プルケイオンの包囲', 'エウセビオス『教会史』7.32.7–11によれば、アレクサンドリアのプルケイオン（ブルケイオン）が包囲されたとき、中では食料が尽き、敵より飢えが恐ろしくなった。中にいたアナトリオスは、ローマ軍の側にいたエウセビオスに知らせ、エウセビオスは将軍に逃れる者の命の保証を求めた。アナトリオスは元老院に、守りに役立たない老人・女・子どもを外へ出すよう勧め、人々は夜のうちにローマ軍の陣へ逃れた。女の服で抜け出した男も多かったという。エウセビオスの文からは包囲の年を決められない。旅の時代より後の出来事かもしれない。', S.anatolius, '3世紀後半');
        challenger({
          id: 'polis_anatolius', name: 'アリストテレス派の学者 アナトリオス', role: 'アレクサンドリアのアリストテレス派の学校の師（のちのラオディケイア司教。年代は不確か）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'III', level: 22, fictional: false,
          period: '3世紀後半の人（生没年は不確か）',
          label: 'アリストテレス派の試問', accolade: '学統の座', type: '算術と天文', playerType: '伝承', theme: 'アナトリオスの学校と著作',
          intro: '市民に頼まれて、ここにアリストテレスの学統の学校を開いた。学びたければ、まず問いに答えなさい。',
          stance: 'アナトリオスの学校・算術の書・過越の祭の日の決め方を、エウセビオス『教会史』7.32 から確かめる。',
          evidence: 'エウセビオス『教会史』7.32.6–21（NPNF の英訳）は、アナトリオスの学識、アリストテレス派の学校、プルケイオンの包囲での働き、過越の祭の規則、『算術の手引き』10巻、ラオディケイアの司教となったことを伝える。',
          sources: [S.anatolius],
          questions: [
            {src: 0, q: 'エウセビオスによれば、アレクサンドリアの市民がアナトリオスに求めたことは？', choices: ['アリストテレス派の学統の学校を開くこと', '大灯台の火を守ること', 'ムセイオンの神官になること'], answer: 0, hint: '哲学の学派の名が入ります。',
             explanation: 'エウセビオス『教会史』7.32.6によれば、アナトリオスは哲学と数学の諸学、弁論術で当代随一とされ、市民からアリストテレス派の学統の学校を開くよう求められた。', label: 'エウセビオス『教会史』7.32.6', speech: '学校は、頼まれて開いたのだ。'},
            {src: 0, q: 'アナトリオスの『算術の手引き』は何巻？', choices: ['10巻', '3巻', '13巻'], answer: 0, hint: 'ディオファントスの『算術』の巻数とは違います。',
             explanation: 'エウセビオス『教会史』7.32.20は、アナトリオスが『算術の手引き』を10巻で書いたと伝える。', label: 'エウセビオス『教会史』7.32.20', speech: '数の学びは、巻を重ねて進む。'},
            {src: 0, q: 'エウセビオスが引くアナトリオスの過越の規則では、第一の月の新月はエジプトの暦のいつ？', choices: ['ファメノト月26日', 'トト月1日', 'メソレ月15日'], answer: 0, hint: '春分のころの月です。',
             explanation: 'エウセビオス『教会史』7.32.14は、アナトリオスの規則として、第一の月の新月がファメノト月26日にあたり、そのとき太陽はすでに黄道の最初の区分にあると引く。', label: 'エウセビオス『教会史』7.32.14', speech: '祭の日は、月と太陽の両方で決める。'}],
          scene: {opening: '王宮地区の近くで、蝋板に円を描いていた男が顔を上げた。\n\n「アリストテレスを学びに来たのかね。それとも、暦を数えに来たのかね。」',
            choices: [{id: 'school', label: 'どうしてここで教えているの？', reply: 'この街の市民に頼まれたのだ。アリストテレスの学統の座を、ここに置いてほしいと。', trust: 2},
              {id: 'calendar', label: '暦のことを教えて。', reply: '過越の祭の日は、月の満ち欠けと太陽の位置の両方から決めねばならない。私はその規則を書いた。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。学校と、算術の書と、暦だ。', trust: 1}],
            closing: '答えられたら、続きは学校の講義で。'}
        }, z, spot(P.museum[0] + 7, P.museum[1] - 1));
        // the crowd of the precinct: pilgrims with offerings, attendants in white, students at the rooms of books, people
        // under the colonnades (numbers, places and dress are estimates)
        {
          let seed = 31; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#8e5e3e', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#1c140e', '#4a4038'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .4 ? 'f' : 'm', props}});
          const white = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: null, head: 'none', props: rnd() < .4 ? ['jar'] : []}});
          const scholar = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: pick(['full', 'none']), tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
            mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2'])}, head: 'none', props: ['scroll']}});
          const free = (x, y) => SC.grid[y] && SC.grid[y][x] === '.' && !SC.furniture.some(f => f.x === x && f.y === y) && !SC.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .55 + rnd() * .25, ph: rnd() * 2, h: h || 0, k: 1}); };
          const walk = (make, x0, y0, x1, y1) => { for (let t = 0; t < 20; t++) {
            const ax = x0 + Math.floor(rnd() * (x1 - x0 + 1)), ay = y0 + Math.floor(rnd() * (y1 - y0 + 1)), vert = rnd() < .5, L = 4 + Math.floor(rnd() * 10);
            const bx = vert ? ax : ax + (rnd() < .5 ? L : -L), by = vert ? ay + (rnd() < .5 ? L : -L) : ay;
            if (!line(ax, ay, bx, by)) continue; add(make(), ax, ay, bx, by); return; } };
          const stand = (make, x, y) => { if (free(x, y)) add(make(), x + (rnd() - .5) * .4, y + (rnd() - .5) * .4, x, y, rnd() * 6.28); };
          for (let i = 0; i < 26; i++) walk(() => town(rnd() < .6 ? [pick(['basket', 'jar'])] : []), 14, 10, 50, 104);           // pilgrims in the court
          for (let i = 0; i < 12; i++) walk(white, 14, 12, 50, 100);                                                             // attendants
          for (let i = 0; i < 8; i++) walk(() => town([]), 53, 6, 54, 108);                                                       // under the east colonnade
          for (let i = 0; i < 8; i++) walk(() => town([]), 13, 6, 54, 7);                                                         // under the north colonnade
          for (let i = 0; i < 8; i++) walk(scholar, 10, 4, 10, 110);                                                              // before the rooms of books
          court.rooms.forEach(([a, b], k) => { if (k && k < 11) for (let j = 0; j < 2; j++) stand(scholar, 5 + Math.floor(rnd() * 3), a + 1 + Math.floor(rnd() * (b - a - 1))); });
          for (const [x, y] of [[29, 36], [31, 36], [30, 41], [28, 40], [32, 40]]) stand(rnd() < .5 ? white : () => town(['jar']), x, y);   // before the temple
          SC.crowd = crowd;
        }
        // the hook of the precinct: the hill and the city below, the wall, the colonnades, the rooms, the temple and its
        // statue, the shrine, the pool and the other things of the court (forms, heights and colours are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#e9e1cf'), lime2 = St('#ddd2bb'), stone = St('#d6c6a4'), marble = St('#efe9dd'), rock = St('#b49e7a'), rock2 = St('#a08a68');
          const greyG = St('#8e938c'), greyG2 = St('#7d827b'), redG = St('#9e5f55'), redG2 = St('#8a5048'), tile = St('#b98b62'), roofC = St('#cdb894'), dark = St('#3a3026');
          const water = St('#4f8a99'), bronze = St('#8a6a3a'), statueC = St('#2e3644'), statueC2 = St('#3b4556'), wood = St('#7a5a3a'), green = St('#5f7a3e'), earth = St('#c8b38c');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c, c2) => { box(x, y0, z, r * 2.6, .18, r * 2.6, c2 || c); e.prism(xi(x, z, r, 10), y0 + .18, y0 + ht - .32, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .32, y0 + ht - .12, c2 || c, M); box(x, y0 + ht - .12, z, r * 3, .12, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const HILL = 8;   // the platform stands about 15 m over the streets (an estimate)
          // the hill under the platform, and the city below it on every side
          box(30, -HILL, 57, SW + 26, HILL - .03, SH + 22, rock); box(30, -HILL - .2, 57, SW + 40, .2, SH + 36, rock2);
          e.quad([-260, -HILL - .2, -260], [320, -HILL - .2, -260], [320, -HILL - .2, 380], [-260, -HILL - .2, 380], earth, PL, [30, -HILL - 5, 57]);
          for (let i = 0; i < 520; i++) {
            const a = hash(i, 1) * 6.283, r = 52 + hash(i, 2) * 170, x = 30 + Math.cos(a) * r * 1.1, z = 57 + Math.sin(a) * r;
            if (x > 66 && x < 110 && Math.abs(z - 57) < 9) continue;   // the street at the foot of the stair
            const w = 4 + hash(i, 3) * 9, d = 4 + hash(i, 4) * 9, ht = 3 + hash(i, 5) * 6;
            box(x, -HILL - .2, z, w, ht, d, hash(i, 6) < .5 ? lime : lime2);
            if (hash(i, 7) < .35) box(x + w * .2, -HILL - .2 + ht, z - d * .2, w * .4, 1.2, d * .35, roofC);
          }
          for (let i = 0; i < 40; i++) { const a = hash(i, 9) * 6.283, r = 48 + hash(i, 10) * 140, x = 30 + Math.cos(a) * r * 1.1, z = 57 + Math.sin(a) * r;
            e.prism(xi(x, z, .25, 5), -HILL - .2, -HILL + 4, wood, M); for (let k = 0; k < 6; k++) { const b = k * 1.047; e.quad([x, -HILL + 4, z], [x + Math.cos(b) * 2.6, -HILL + 3.2, z + Math.sin(b) * 2.6], [x + Math.cos(b + .3) * 2.6, -HILL + 3.2, z + Math.sin(b + .3) * 2.6], [x, -HILL + 4, z], green, FO, [x, -50, z]); } }
          // the great stair down to the east (a hundred steps are reported; sixteen are drawn) between two walls
          for (let k = 0; k < 16; k++) box(64.5 + k * 1.1, -HILL, 57, 1.12, HILL * (1 - k / 16), 11, k % 2 ? stone : lime2);
          for (const sd of [-1, 1]) box(72.5, -HILL, 57 + sd * 6, 18, HILL + .9, .8, lime2);
          box(61.5, 0, 57, 5, .04, 15, stone, PL);   // the paved landing before the gate
          // the wall of the precinct (about 8 m high), with the gate in the east wall
          const WH = 4.3;
          box(30, 0, 2, 57, WH, 1, lime2); box(30, 0, 112, 57, WH, 1, lime2); box(2, 0, 57, 1, WH, 111, lime2);
          box(58, 0, 28.25, 1, WH, 52.5, lime2); box(58, 0, 85.75, 1, WH, 52.5, lime2);
          box(30, WH, 2, 57.4, .25, 1.3, marble); box(30, WH, 112, 57.4, .25, 1.3, marble); box(2, WH, 57, 1.3, .25, 111.4, marble);
          // the propylon: four columns, an entablature and a pediment over the gate (its form is an estimate)
          for (const z of [54, 56, 58, 60]) col(60, z, 0, 5.2, .34, greyG, greyG2);
          box(59, 5.2, 57, 3.2, .7, 8.4, marble); gable(59, 57, 3.2, 8.4, 5.9, 1.4, tile, false);
          box(58, WH, 57, 1, 5.9 - WH, 5.2, lime2);
          // the double colonnades on the north, east and south, and the single one before the rooms on the west: grey
          // granite columns about 7 m high (3.8 tiles), architraves and roofs
          const CH = 3.8, CR = .24;
          const rowX = (z, x0, x1) => { for (let x = x0; x <= x1; x += 2) col(x, z, 0, CH, CR, greyG, greyG2); box((x0 + x1) / 2, CH, z, x1 - x0 + .6, .35, .55, marble); };
          const rowZ = (x, z0, z1) => { for (let z = z0; z <= z1; z += 2) col(x, z, 0, CH, CR, greyG, greyG2); box(x, CH, (z0 + z1) / 2, .55, .35, z1 - z0 + .6, marble); };
          for (const z of [5, 8, 106, 109]) rowX(z, 13, 55);
          for (const x of [52, 55]) { rowZ(x, 5, 51); rowZ(x, 63, 109); }
          rowZ(11, 5, 109);
          box(34, CH + .35, 5.5, 44, .18, 6.6, roofC, PL); box(34, CH + .35, 108.5, 44, .18, 6.6, roofC, PL);
          box(55, CH + .35, 28, 6.6, .18, 47, roofC, PL); box(55, CH + .35, 86, 6.6, .18, 47, roofC, PL); box(53.5, CH + .35, 57, 3.6, .18, 10, roofC, PL);
          box(10, CH + .35, 57, 3.4, .18, 108, roofC, PL);
          // the rooms on the west: a front wall with a door to each room, partitions, a roof; two of them are shrines
          const doorsW = new Set(court.rooms.map(([a]) => a + 4));
          for (let y = 3; y <= 111; y++) if (!doorsW.has(y)) box(9, 0, y, .8, WH, 1, lime); else box(9.02, 2.2, y, .84, WH - 2.2, 1.0, lime2);
          for (let k = 1; k < 12; k++) box(5.5, 0, 2 + 9 * k, 6, WH, .8, lime); box(5.5, 0, 111, 6, WH, .8, lime);
          box(5.5, WH, 57, 7, .2, 110, roofC, PL);
          for (const k of [0, 11]) { const y = court.rooms[k][0] + 4; box(4, 0, y, 1, .8, 1, marble); e.prism(xi(4, y, .28, 8), .8, 2.9, St('#e8e2d6'), M); e.prism(xi(4, y, .16, 8), 2.9, 3.3, St('#e8e2d6'), M); }
          // the temple: a low stylobate, six red granite columns across the front and back and eight on the sides, the
          // cella with its door on the south, entablature, pediments and roof
          const TX = 30, TZ = 26, TW = 11.4, TD = 17.2, TH = 6.2;
          box(TX, 0, TZ, TW, .08, TD, stone);
          for (let k = 0; k < 2; k++) box(TX, 0, 34.9 + k * .5, 9 - k * .4, .06 - k * .03, .5, k % 2 ? stone : lime2);   // the steps
          for (const x of [25, 27, 29, 31, 33, 35]) { col(x, 18, .08, TH, .34, redG, redG2); col(x, 34, .08, TH, .34, redG, redG2); }
          for (const z of [20.3, 22.6, 24.9, 27.1, 29.4, 31.7]) { col(25, z, .08, TH, .34, redG, redG2); col(35, z, .08, TH, .34, redG, redG2); }
          box(27, .08, 25.5, .9, TH + .17, 12, lime); box(33, .08, 25.5, .9, TH + .17, 12, lime); box(30, .08, 20, 6.9, TH + .17, .9, lime);
          box(27.75, .08, 31, 1.6, TH + .17, .9, lime); box(32.25, .08, 31, 1.6, TH + .17, .9, lime); box(30, 3.6, 31, 2.9, TH - 3.35, .9, lime);
          box(TX, TH + .25, TZ, TW + .4, .9, TD + .4, marble); box(TX, TH + 1.15, TZ, TW + .2, .25, TD + .2, lime2);
          gable(TX, TZ, TW + .2, TD + .2, TH + 1.4, 2.2, tile, false);
          // the shrine of Harpocrates against the east side of the temple
          box(39, 0, 25, 4.6, .3, 2.8, stone); box(39, .3, 25, 4.2, 2.6, 2.4, lime); box(39, 2.9, 25, 4.6, .3, 2.8, marble); gable(39, 25, 4.6, 2.8, 3.2, .7, tile, true);
          // the altar before the temple, and the way down to the passages near its entrance
          box(30, 0, 39, 1.2, .9, 1.2, marble); box(30, .9, 39, 1.4, .15, 1.4, lime2);
          box(38.5, 0, 36.5, 2.4, .1, 2.4, stone); e.quad([37.6, .11, 35.8], [39.4, .11, 35.8], [39.4, .11, 37.2], [37.6, .11, 37.2], dark, PL, [38.5, -1, 36.5]);
          for (let k = 0; k < 4; k++) e.quad([37.7, .12, 35.9 + k * .3], [38.4, .12, 35.9 + k * .3], [38.4, .12, 36.1 + k * .3], [37.7, .12, 36.1 + k * .3], St(['#b8a47e', '#97835f', '#776646', '#5a4c36'][k]), PL, [0, -1, 0]);
          // the pool before the entrance (10.58 x 10.42 m)
          box(47.5, 0, 56.5, 6, .35, 6, stone); e.quad([44.9, .36, 53.9], [50.1, .36, 53.9], [50.1, .36, 59.1], [44.9, .36, 59.1], water, PL, [47.5, -1, 56.5]);
          // the south building (24.60 x 27.50 m): walls, a roof and a door (its use and form are unknown)
          box(28, 0, 93, 13, 5, 15, lime2); box(28, 5, 93, 13.4, .25, 15.4, roofC, PL); box(28, 0, 100.55, 2.2, 3.2, .1, dark, PL);
          // the Nilometer: a shaft with a stair going down
          box(45, 0, 93.5, 3.2, .2, 4.2, stone); e.quad([43.7, .21, 91.8], [46.3, .21, 91.8], [46.3, .21, 95.2], [43.7, .21, 95.2], dark, PL, [45, -1, 93.5]);
          for (let k = 0; k < 6; k++) e.quad([43.8, .22, 91.9 + k * .45], [44.6, .22, 91.9 + k * .45], [44.6, .22, 92.25 + k * .45], [43.8, .22, 92.25 + k * .45], St(['#b8a47e', '#a6926c', '#8f7b58', '#776646', '#5a4c36', '#3e342a'][k]), PL, [0, -1, 0]);
          // the well of the cistern, and statues on bases in the court (Ammianus)
          e.prism(xi(40, 70, .55, 10), 0, .8, stone, M); e.quad([39.6, .81, 69.6], [40.4, .81, 69.6], [40.4, .81, 70.4], [39.6, .81, 70.4], dark, PL, [40, -1, 70]);
          for (const [x, z] of [[20, 48], [40, 46], [20, 76], [40, 80]]) { box(x, 0, z, 1.1, 1.1, 1.1, marble); e.prism(xi(x, z, .3, 8), 1.1, 3.0, St('#e6e0d4'), M); e.prism(xi(x, z, .18, 8), 3.0, 3.45, St('#e6e0d4'), M); }
        };
        // The earlier map of the Serapeum (a short colonnade, v13_alex_serapeum) is no longer the way in: the doors that led
        // to it from Rhakotis and from the catacombs now lead to the precinct, and its people and records stand in the
        // precinct (the records keep their ids, and so their pictures). Later modules make or move those doors, so this is
        // done after world-expansion.js has made its changes (its init is wrapped here).
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZC] = (e, zz, h) => {
          const St = h.St, M = h.we.ashlar, PL = h.we.plaster, OX = -27, OZ = -20;
          const stone = St('#d6c6a4'), bronze = St('#8a6a3a'), statueC = St('#2e3644'), statueC2 = St('#3b4556'), lime = St('#e9e1cf'), socle = St('#5a4632');
          const bx = (x, y0, z, w, ht, d, c, m = M) => e.box(x + OX, y0, z + OZ, w, ht, d, c, m);
          const xi2 = (x, z, r, n) => h.xi(x + OX, z + OZ, r, n), pr = (poly, y0, y1, c, m) => e.prism(poly, y0, y1, c, m);
          // the walls, cut at about 4.5 m so that the statue can be seen (a convention of the drawing: the walls rose
          // higher under the roof), with a dark socle and the cut edge
          const WC = 2.4, cut = St('#a8987a');
          e.box(0, 0, 5.5, .9, WC, 12, lime, M); e.box(6, 0, 5.5, .9, WC, 12, lime, M); e.box(3, 0, 0, 6.9, WC, .9, lime, M);
          e.box(0, WC, 5.5, .92, .04, 12.02, cut, M); e.box(6, WC, 5.5, .92, .04, 12.02, cut, M); e.box(3, WC, 0, 6.92, .04, .92, cut, M);
          e.box(.5, 0, 6, .12, 1.1, 10, socle, PL); e.box(5.5, 0, 6, .12, 1.1, 10, socle, PL);
          e.box(.75, 0, 11, 1.6, WC, .9, lime, M); e.box(5.25, 0, 11, 1.6, WC, .9, lime, M);
          // the statue: a colossal seated figure, dark blue-black (Clement), its hands reaching the two walls (Rufinus),
          // with the three-headed dog and the serpent beside it (Plutarch); form and size are estimates
          bx(30, .08, 22, 5, 1.07, 2.2, stone); bx(30, 1.15, 21.6, 4.2, 2.2, 1.6, statueC2);            // the base and the throne
          bx(30, 1.15, 22.6, 2.4, 1.1, 1.6, statueC);                                                    // the lap
          bx(29.5, .08, 23.3, .6, 1.17, .6, statueC); bx(30.5, .08, 23.3, .6, 1.17, .6, statueC);         // the legs
          pr(xi2(30, 21.9, 1.0, 10), 2.25, 4.1, statueC, M);                                          // the body
          bx(28.2, 3.5, 22.1, 1.8, .5, .55, statueC); bx(31.8, 3.5, 22.1, 1.8, .5, .55, statueC);       // the arms out to the walls
          bx(27.55, 3.0, 22.1, .3, .9, .45, statueC); bx(32.45, 3.0, 22.1, .3, .9, .45, statueC);
          pr(xi2(30, 21.9, .55, 10), 4.1, 4.9, statueC2, M); pr(xi2(30, 22.2, .4, 8), 4.0, 4.55, St('#2a3140'), M);   // the head and the beard
          pr(xi2(30, 21.9, .45, 10), 4.9, 5.5, bronze, M);                                             // the basket (kalathos) on the head
          for (const dx of [-.35, 0, .35]) pr(xi2(28.6 + dx, 23.2, .18, 6), 1.15, 1.55, St('#262c36'), M);   // the dog's three heads
          bx(28.6, .08, 23.2, .9, 1.07, .7, St('#262c36'));
          for (let k = 0; k < 7; k++) { const a = k * .9; pr(xi2(31.6 + Math.cos(a) * .35, 23 + Math.sin(a) * .35, .1, 5), .25 + k * .18, .45 + k * .18, St('#2c3a2e'), M); }   // the serpent
        };
        window.mhSerapeumLate = () => {
          const O = OVERWORLD_ZONES.v13_alex_serapeum; if (!O || SC.__moved) return; SC.__moved = true;
          const land = {x: 61, y: 57}, side = {x: 61, y: 62};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === O || Z === SC) continue;
            for (const v of Object.values(Z.exits || {})) if (v && v.target === O.id) { v.target = SZ; v.x = side.x; v.y = side.y; }
            for (const d of Z.districtDoors || []) if (d.target === O.id) {
              d.target = SZ; d.title = 'セラペイオン'; d.label = 'セラペイオンの神域へ上がる';
              const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = Z.id === 'alex_shoqafa' ? side : land;
            }
          }
          const spotsR = [[13, 30], [13, 64], [13, 92]];
          O.landmarks.filter(l => l.districtRecord && !/_serapis_temple$/.test(l.id)).forEach((l, i) => { const [x, y] = spotsR[i] || [13, 40 + i * 6];
            SC.furniture.push({id: l.id, x, y, type: 'stoneblock', detailKind: 'stoneblock', label: l.label, lore: {id: l.id, title: l.label, description: l.desc, period: l.period, sourceUrl: l.sourceUrl,
              sourceTitle: l.sourceTitle, kind: SC.loreKind, evidence: l.evidenceText || ('内容は示した史料の要約です。' + courtScope), nextStep: '神域を歩き、ほかの記録と照らし合わせましょう。'}}); });
          const spotsN = [[14, 44], [40, 103], [50, 30]];
          O.npcs.forEach((n, i) => { const [x, y] = spotsN[i] || [14, 50 + i * 4]; SC.npcs.push({...n, x, y}); });
          try { MH_ALEX_PLACES.add(SZ); MH_ALEX_PLACES.add(SZC); } catch (err) { /* the music keeps its default */ }
        };
        // ---- 2026-12-12 (9): the Museum as a precinct in the palace quarter, walked at 1.85 m a tile. Strabo (17.1.8) says
        // that the Museum is a part of the palaces and has a walk (peripatos), an exedra with seats and a large house in
        // which the learned men who share the Museum take their meals together; that they hold property in common, and that
        // a priest is in charge of it, appointed formerly by the kings and now by Caesar. Philostratus (Lives of the Sophists
        // 1.22.3 and 1.25.2, written in the 230s) calls it "a dining-table in Egypt" to which the most distinguished men of all
        // countries are invited, and tells how Hadrian enrolled Dionysius of Miletus and Polemo among those fed there. No plan
        // of the Museum has been found: the size of the precinct, the places and forms of the walk, the exedra, the house and
        // the shrine of the Muses, the garden, the gates and the buildings of the palace quarter round it are estimates.
        const MZ = 'alexandria_mouseion_court', MW = 57, MH = 47;
        const museScope = 'ムセイオンの平面は見つかっていません。ストラボン『地理書』17.1.8の散歩道（ペリパトス）・座席のあるエクセドラ・学者たちが食事を共にする大きな家と、ムーサたちの名をもつ神域であることをもとに、王宮地区の中の一画として描いた推定図です（1マス1.85 m）。神域の広さ（約94 × 76 m）、建物の位置と形、庭、門、まわりの王宮の建物はすべて推定です。';
        const muse = (() => {
          const g = []; for (let y = 0; y < MH; y++) g.push(Array(MW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(4, 4, 52, 42, '.');                                     // inside the wall (x 3 and 53, y 3 and 43)
          fill(26, 43, 30, 46, '.'); fill(53, 32, 56, 34, '.');        // the south gate and the street before it; the east gate
          for (const x of [25, 31]) set(x, 44, 'L');                    // the posts of the south gate
          fill(15, 4, 41, 11, 'L'); fill(27, 11, 29, 11, '.');          // the great house, its door on the south
          for (const x of [17, 20, 23, 26, 30, 33, 36, 39]) set(x, 12, 'L');   // the porch of the house
          fill(9, 19, 15, 27, 'L'); set(18, 23, 'L');                   // the shrine of the Muses, facing east, and its altar
          const ex = [45, 23];                                          // the exedra, open to the west
          for (let y = 15; y <= 31; y++) for (let x = 44; x <= 52; x++) { const r = Math.hypot(x - ex[0], y - ex[1]); if (x >= ex[0] && r >= 4.6 && r <= 7.6) set(x, y, 'L'); }
          for (let y = 9; y <= 37; y += 2) if (y < 15 || y > 31) set(49, y, 'L');   // the walk on the east
          for (let y = 7; y <= 39; y += 2) set(7, y, 'L');              // the walk on the west
          for (let x = 9; x <= 47; x += 2) if (x < 25 || x > 31) set(x, 39, 'L');   // the walk on the south
          for (const x of [9, 11, 13, 43, 45, 47]) set(x, 7, 'L');      // the walk on the north, beside the house
          fill(26, 23, 30, 27, 'L');                                    // the basin in the middle of the garden
          fill(45, 3, 47, 3, '.');                                      // the door in the north wall to the rooms of books (2026-12-12 (14))
          for (let y = 16; y <= 35; y += 4) for (let x = 20; x <= 38; x += 4) if (Math.abs(x - 28) > 2 && Math.abs(y - 25) > 2) set(x, y, 'L');   // trees
          return {rows: g.map(r => r.join('')), ex};
        })();
        const MC = {id: MZ, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'library', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ムセイオン — 王宮の中の学びの神域', shortTitle: 'ムセイオン — 王宮の中の学びの神域', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'ムーセイオンと大図書館', theme: city.theme,
          grid: muse.rows, spawn: {x: 28, y: 41}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#b49a74', floor: '#d9d0bb', floor2: '#cfc5ae'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '南の門から入ると庭で、まわりを列柱の散歩道が囲みます。北が学者たちの食事の大きな家（中の広間と書庫の部屋へ続きます）、北東の隅の扉が書物の部屋（大図書館の閲覧室）、西がムーサたちの祠、東が座席のあるエクセドラ。南の門から街の全図へ、東の門から王宮地区の通りへ出られます。',
          siteScope: museScope, historyNote: museScope, loreKind: '大図書館の記録', siteArtwork: null};
        INTERIOR_ZONES[MZ] = MC;
        for (const x of [26, 27, 28, 29, 30]) MC.districtDoors.push({x, y: 46, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === MZ); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        MC.districtDoors.push({x: 56, y: 33, target: 'alexandria_q_brucheion', title: 'ブルケイオン', label: '東の門から王宮地区の通りへ', spawn: {x: 7, y: 1}});
        for (const x of [27, 28, 29]) MC.districtDoors.push({x, y: 11, target: 'mouseion_oikos', title: '会食の広間', label: '大きな館に入る', spawn: {x: 14, y: 5}});
        for (const x of [45, 46, 47]) MC.districtDoors.push({x, y: 3, target: 'library_alexandria', title: 'アレクサンドリア大図書館', label: '大図書館に入る', spawn: {x: 8, y: 9}});   // see mhLibraryLate
        // records
        lore(MC, 'walk', 5, 30, 'stoneblock', '散歩道', 'ストラボン『地理書』17.1.8によれば、ムセイオンは王宮の一部で、散歩道（ペリパトス）をもつ。この地図では庭を囲む屋根のある列柱の廊下にしたが、形・長さ・柱の数は推定。', S.strabo, '前1世紀末の記述');
        lore(MC, 'exedra', 41, 18, 'stoneblock', '座席のあるエクセドラ', 'ストラボン『地理書』17.1.8は、ムセイオンに座席のあるエクセドラがあったと書く。エクセドラは、腰掛けを備えた半円形や長方形の張り出しの間で、語り合いや講義に使われた。この地図の半円の形・大きさ・座席の段数と向きは推定。', S.strabo, '前1世紀末の記述');
        lore(MC, 'oikos', 24, 13, 'stoneblock', '食事を共にする大きな家', 'ストラボン『地理書』17.1.8によれば、ムセイオンには大きな家があり、そこでムセイオンに属する学者たちが食事を共にした。この集まりは財産を共有し、ムセイオンをつかさどる神官がいて、昔は王たちが、今はカエサル（皇帝）が任じる。家の大きさ・柱の数・屋根は推定。戸口から中の広間へ入れる。', S.strabo, '前1世紀末の記述');
        lore(MC, 'table', 32, 13, 'stoneblock', '「エジプトの食卓」', 'ピロストラトス『ソフィスト列伝』（230年代）1.22.3は、ハドリアヌス帝がミレトスのディオニュシオスを騎士身分に入れ、ムセイオンで食事を与えられる人びとに加えたと書き、ムセイオンとは諸国のもっとも名高い人びとが招かれるエジプトの食卓のことだと説明する。1.25.2も、ハドリアヌス帝がポレモンをムセイオンの仲間に入れ、エジプトでの食事の権利を与えたと伝える。', S.philostratus, '3世紀前半の記述');
        lore(MC, 'muses', 17, 20, 'stoneblock', 'ムーサたちの祠', 'ムセイオン（ムーセイオン）は「ムーサたちの場所」の意で、ストラボンはムセイオンをつかさどる神官がいたと書く。ムーサたちを祀る場所がどこにどんな形であったかを伝える記述は見つかっていないため、この地図の小さな祠と祭壇の位置・形は推定。', S.strabo, '推定');
        talker(MC, 'steward', '食卓の世話をする給仕 ディデュモス（創作）', 'pattig', [35, 14],
          '今夜も大きな家で、先生方の食事を整えます。遠くの国から招かれた方も、同じ卓につかれるのですよ。',
          [['だれが食事に招かれるの？', 'ムセイオンの仲間に入れられた方々です。皇帝が名高い弁論家を加えられたこともあると聞きます。'],
           ['食事はだれが払うの？', 'わたしは運ぶだけで、くわしくは存じません。皆さまの物は共有だと聞いています。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#d9cfb8', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: ['jar']});
        talker(MC, 'muse_priest', 'ムセイオンの神官 ヘリオドロス（創作）', 'pattig', [18, 26],
          'わたしはムーサたちに仕え、この学びの家をあずかっている。任じてくださったのは皇帝だ。',
          [['昔はだれが任じたの？', '王たちの時代には王が任じた。ストラボンという人もそう書いている。'],
           ['ムーサは何人？', '九人だ。歌や歴史や天の学びをつかさどる。ここで学ぶ者は、皆その恵みにあずかる。']],
          {sex: 'm', skin: '#c99a72', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['staff']});
        challenger({
          id: 'mouseion_sophist', name: '食卓に招かれた弁論家 アリスタイネトス（創作）', role: 'ムセイオンの食卓に連なる弁論家（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: '食卓の試問', accolade: 'エジプトの食卓', type: '弁論', playerType: '釈義', theme: 'ムセイオンの食卓と皇帝たち',
          intro: 'このエクセドラで話したいなら、まずムセイオンの食卓について答えてもらおう。',
          stance: 'ムセイオンの食卓と、皇帝に招かれた弁論家たちを、ピロストラトスの記述から確かめる。',
          evidence: 'ピロストラトス『ソフィスト列伝』1.22.3と1.25.2（230年代、ライトの英訳）は、ハドリアヌス帝がミレトスのディオニュシオスを騎士身分に入れ、ディオニュシオスとポレモンをムセイオンの食卓に加えたことと、ムセイオンを「エジプトの食卓」と呼ぶことを伝える。',
          sources: [S.philostratus],
          questions: [
            {src: 0, q: 'ピロストラトスは、ムセイオンとは何だと説明する？', choices: ['諸国の名高い人びとが招かれるエジプトの食卓', '王の宝を納める倉', '船乗りのための灯台の番所'], answer: 0, hint: '食事にかかわる言い方です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3は、ムセイオンとは諸国のもっとも名高い人びとが招かれるエジプトの食卓のことだと説明する。', label: 'ピロストラトス『ソフィスト列伝』1.22.3', speech: '学びの場は、食卓でもあるのだ。'},
            {src: 0, q: 'ミレトスのディオニュシオスとポレモンを、ムセイオンの食卓に加えた皇帝は？', choices: ['ハドリアヌス', 'ネロ', 'セプティミウス・セウェルス'], answer: 0, hint: '130年にエジプトを旅した皇帝です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3と1.25.2によれば、ハドリアヌス帝がディオニュシオスをムセイオンで食事を与えられる人びとに加え、ポレモンにもエジプトでの食事の権利を与えた。', label: 'ピロストラトス『ソフィスト列伝』1.22.3・1.25.2', speech: '皇帝の招きは、弁論家の誉れだった。'},
            {src: 0, q: 'ピロストラトスによれば、ハドリアヌス帝がミレトスのディオニュシオスを、ムセイオンの食卓のほかに加えたものは？', choices: ['騎士身分', '元老院', 'アレクサンドリアの市参事会'], answer: 0, hint: '馬にかかわる名をもつ身分です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3によれば、ハドリアヌス帝はディオニュシオスを騎士身分に入れ、ムセイオンで食事を与えられる人びとにも加えた。', label: 'ピロストラトス『ソフィスト列伝』1.22.3', speech: '身分と食卓、どちらも皇帝の贈り物だ。'}],
          scene: {opening: 'エクセドラの段に腰かけていた男が、巻物を閉じて立ち上がった。\n\n「ここで弁じたいのかね。ならば、この家がどういう食卓かを知っておかねばならない。」',
            choices: [{id: 'table', label: 'ここではだれが食事をするの？', reply: 'ムセイオンの仲間に加えられた者だ。皇帝に招かれて、遠い国から来た弁論家もいる。', trust: 2},
              {id: 'exedra', label: 'このエクセドラは何に使うの？', reply: '座って語り合い、講じ、聞くためだ。ストラボンも座席のあるエクセドラのことを書いている。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。食卓と、招いた皇帝と、皇帝が与えた身分のことだ。', trust: 1}],
            closing: '答えられたら、今夜の食卓で続きを話そう。'}
        }, MC, [43, 23]);
        // the hook of the Museum: the palace quarter round it, the wall and the gates, the walk, the great house, the shrine
        // of the Muses, the exedra and the garden (forms, heights and colours are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[MZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), water = St('#4f8a99'), path = St('#e3dac6'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), red = St('#a5726a');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .18 * s, 6), 0, 1.4 * s, wood, M); e.prism(xi(x, z, 1.1 * s, 8), 1.2 * s, 2.8 * s, hash(x, z) < .5 ? green : green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the palace quarter, the sea in the north, and the buildings of the palaces round the precinct
          e.quad([-240, -.03, -90], [300, -.03, -90], [300, -.03, 290], [-240, -.03, 290], ground, PL, [28, -5, 23]);
          e.quad([-240, -.2, -240], [300, -.2, -240], [300, -.2, -90], [-240, -.2, -90], sea, PL, [28, -5, -150]);
          for (let i = 0; i < 260; i++) {
            const a = hash(i, 1) * 6.283, r = 40 + hash(i, 2) * 120, x = 28 + Math.cos(a) * r * 1.2, z = 23 + Math.sin(a) * r;
            if (z < -88 || (Math.abs(x - 28) < 8 && z > 46 && z < 120) || (x > 56 && x < 120 && Math.abs(z - 33) < 4)) continue;   // the sea, the street to the south gate, the street to the east gate
            const w = 6 + hash(i, 3) * 14, d = 6 + hash(i, 4) * 12, ht = 4 + hash(i, 5) * 7;
            box(x, 0, z, w, ht, d, hash(i, 6) < .5 ? lime : lime2);
            if (hash(i, 7) < .45) gable(x, z, w, d, ht, 1.4, tile, w > d); else box(x, ht, z, w + .3, .25, d + .3, marble);
            if (hash(i, 8) < .3) for (let k = 0; k < 6; k++) col(x - w / 2 + .6 + k * (w - 1.2) / 5, z + d / 2 + .9, 0, ht * .6, .22, marble);
          }
          for (let i = 0; i < 30; i++) { const a = hash(i, 9) * 6.283, r = 38 + hash(i, 10) * 90; palm(28 + Math.cos(a) * r * 1.2, 23 + Math.sin(a) * r, .9); }
          // the wall of the precinct (about 6 m; an estimate), with the gates on the south and the east
          const WH = 3.2;
          box(23.5, 0, 3, 42, WH, 1, lime2); box(50.5, 0, 3, 6, WH, 1, lime2); box(3, 0, 23, 1, WH, 41, lime2);   // the north wall, open at x 45–47
          // the rooms of books behind the north-east corner (an estimate): a door in the wall with a frame and a pediment,
          // and a long building behind it with windows on its east side (Vitruvius 6.4.1: libraries should face east)
          for (const x of [44.3, 47.7]) box(x, 0, 3, .6, 3.7, 1.3, marble);
          box(46, 3.7, 3, 4.6, .45, 1.4, marble); gable(46, 3, 4.6, 1.4, 4.15, .8, tile, true);
          box(46, 0, -3.6, 16, 6.4, 12, lime); box(46, 6.4, -3.6, 16.6, .3, 12.6, marble); gable(46, -3.6, 16.6, 12.6, 6.7, 2.0, tile, true);
          e.quad([44.8, 0, 2.43], [47.2, 0, 2.43], [47.2, 3.1, 2.43], [44.8, 3.1, 2.43], St('#2c241c'), PL, [46, 1.5, -3]);   // the reference point lies inside the building (2026-12-12 (15))
          for (let k = 0; k < 5; k++) { const zz2 = -8.4 + k * 2.4; e.quad([54.03, 3.4, zz2 - .5], [54.03, 3.4, zz2 + .5], [54.03, 5.2, zz2 + .5], [54.03, 5.2, zz2 - .5], St('#3a3026'), PL, [46, 4.3, zz2]); }
          for (let k = 0; k < 6; k++) { const xx = 39.5 + k * 2.6; e.quad([xx - .45, 4.6, 2.43], [xx + .45, 4.6, 2.43], [xx + .45, 5.7, 2.43], [xx - .45, 5.7, 2.43], St('#3a3026'), PL, [xx, 5.1, -3]); }
          box(14, 0, 43, 23, WH, 1, lime2); box(42, 0, 43, 23, WH, 1, lime2);
          box(53, 0, 17, 1, WH, 29, lime2); box(53, 0, 39, 1, WH, 9, lime2);
          for (const x of [25, 31]) { box(x, 0, 44, 1.2, 4.2, 1.2, lime); }
          box(28, 4.2, 44, 7.6, .6, 1.6, marble); gable(28, 44, 7.6, 1.6, 4.8, .9, tile, true);
          // the walk: columns on the four sides of the garden, an architrave and a roof down to the wall
          const CH = 3.0, CR = .22;
          for (let y = 7; y <= 39; y += 2) col(7, y, 0, CH, CR, lime); box(5.5, CH, 23, 3.2, .16, 34, roofC, PL);
          for (let x = 9; x <= 47; x += 2) if (x < 25 || x > 31) col(x, 39, 0, CH, CR, lime); box(15, CH, 41, 20, .16, 3.4, roofC, PL); box(40, CH, 41, 18, .16, 3.4, roofC, PL);
          for (let y = 9; y <= 37; y += 2) if (y < 15 || y > 31) col(49, y, 0, CH, CR, lime); box(51, CH, 11, 3.6, .16, 8, roofC, PL); box(51, CH, 35, 3.6, .16, 6, roofC, PL);
          for (const x of [9, 11, 13, 43, 45, 47]) col(x, 7, 0, CH, CR, lime); box(9.5, CH, 5.5, 11, .16, 3.4, roofC, PL); box(46.5, CH, 5.5, 11, .16, 3.4, roofC, PL);
          // the great house: walls, a porch of eight columns, a pediment over the door and a tiled roof
          box(28, 0, 7.5, 27, 5.2, 8, lime);
          for (const x of [17, 20, 23, 26, 30, 33, 36, 39]) col(x, 12, 0, 4.6, .3, marble);
          box(28, 4.6, 12, 24, .5, 1.2, marble); box(28, 5.2, 7.5, 27.6, .3, 8.6, lime2); gable(28, 7.5, 27.6, 8.6, 5.5, 2.2, tile, true);
          box(28, 0, 11.52, 3, 3.2, .06, St('#5a4632'), PL);   // the door
          // the shrine of the Muses: a podium, the cella, four columns in front (east), a pediment, and the altar
          box(12, 0, 23, 7.4, .5, 9.4, stone); box(11.5, .5, 23, 5, 3.4, 7, lime);
          for (const z of [20, 22, 24, 26]) col(14.8, z, .5, 3.2, .22, marble);
          box(12, 3.7, 23, 7.2, .35, 9, marble); gable(12, 23, 7.2, 9, 4.05, 1.3, tile, true);
          for (let k = 0; k < 3; k++) box(15.9 + k * .35, 0, 23, .35, .5 - k * .16, 4, k % 2 ? stone : lime2);
          box(18, 0, 23, 1, .9, 1, marble); box(18, .9, 23, 1.2, .12, 1.2, lime2);
          // the exedra: a curved back wall and two rows of stone seats, open to the garden
          const [ecx, ecz] = muse.ex, ring = (r0, r1, y0, y1, c) => { const n = 16; for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * Math.PI / n, a1 = a0 + Math.PI / n, P = (a, r, y) => [ecx + Math.cos(a) * r, y, ecz + Math.sin(a) * r];
            e.quad(P(a0, r0, y1), P(a1, r0, y1), P(a1, r1, y1), P(a0, r1, y1), c, M, [ecx, -5, ecz]); e.quad(P(a0, r0, y0), P(a1, r0, y0), P(a1, r0, y1), P(a0, r0, y1), c, M, P((a0 + a1) / 2, r0 - 3, y0)); } };
          ring(4.6, 5.6, 0, .45, stone); ring(5.6, 6.6, 0, .9, lime2); ring(6.6, 7.4, 0, 3.0, lime); ring(7.4, 7.6, 0, 3.0, lime2);
          // the garden: paths, the basin with water, trees and palms
          box(28, .01, 25, 1.6, .012, 30, path, PL); box(28, .01, 25, 32, .012, 1.6, path, PL);
          box(28, 0, 25, 5.2, .45, 5.2, stone); e.quad([25.7, .46, 22.7], [30.3, .46, 22.7], [30.3, .46, 27.3], [25.7, .46, 27.3], water, PL, [28, -1, 25]);
          for (let y = 16; y <= 35; y += 4) for (let x = 20; x <= 38; x += 4) if (Math.abs(x - 28) > 2 && Math.abs(y - 25) > 2) ((x + y) % 8 ? tree : palm)(x, y, .9);
        };
        // The earlier map of the Museum (a colonnade, alexandria_mouseion) is no longer the way in: the doors that led to it
        // now lead to this precinct, and its people and records stand here (with their ids). Done with the Serapeum's.
        const museSpotsR = [[5, 12], [5, 16], [21, 37], [35, 37], [47, 38], [51, 14], [5, 36], [24, 14]], museSpotsN = [[24, 31], [36, 33], [20, 18], [33, 19]];
        window.mhMouseionLate = () => {
          const O = OVERWORLD_ZONES.alexandria_mouseion; if (!O || MC.__moved) return; MC.__moved = true;
          const gate = {x: 28, y: 41}, east = {x: 51, y: 33}, porch = {x: 28, y: 13};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === O || Z === MC) continue;
            for (const v of Object.values(Z.exits || {})) if (v && v.target === O.id) { const p = Z.id === 'mouseion_oikos' ? porch : gate; v.target = MZ; v.x = p.x; v.y = p.y; }
            if (Z.parentZone === O.id) Z.parentZone = MZ;   // the rooms of the great house now open onto the precinct
            for (const d of Z.districtDoors || []) if (d.target === O.id) {
              d.target = MZ; d.title = 'ムセイオン'; d.label = 'ムセイオンの神域へ入る';
              const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = Z.id === 'mouseion_oikos' ? porch : Z.id === 'alexandria_q_brucheion' ? east : gate;
            }
          }
          O.landmarks.forEach((l, i) => { const [x, y] = museSpotsR[i] || [10 + i * 2, 41];
            MC.furniture.push({id: l.id, x, y, type: l.propKind === 'papyrus_stand' ? 'scrolls' : 'stoneblock', detailKind: 'stoneblock', label: l.label || l.title, lore: {id: l.id, title: l.label || l.title, description: l.desc || l.description, period: l.period,
              sourceUrl: l.sourceUrl, sourceTitle: l.sourceTitle, kind: MC.loreKind, evidence: l.evidenceText || ('内容は示した史料の要約です。' + museScope), nextStep: '神域を歩き、ほかの記録と照らし合わせましょう。'}}); });
          O.npcs.forEach((n, i) => { const [x, y] = museSpotsN[i] || [22 + i * 2, 35]; MC.npcs.push({...n, x, y}); });
          try { MH_ANCIENT_PLACES[MZ] = 'calliope'; } catch (err) { /* the music keeps its default */ }
        };
        // the crowd of the Museum: scholars on the walk and in the exedra, students, gardeners (estimates)
        {
          let seed = 47; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038', '#8a8278'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const scholar = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: pick(['full', 'full', 'short']), tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
            mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'scroll', 'staff'])]}});
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .3 ? 'f' : 'm', props}});
          const later = new Set([...museSpotsR, ...museSpotsN].map(([x, y]) => x + ',' + y));   // where the earlier map's records and people will stand
          const free = (x, y) => MC.grid[y] && MC.grid[y][x] === '.' && !later.has(x + ',' + y) && !MC.furniture.some(f => f.x === x && f.y === y) && !MC.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'm' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          const walkL = (make, x0, y0, x1, y1) => { if (line(x0, y0, x1, y1)) add(make(), x0, y0, x1, y1); };
          for (let i = 0; i < 6; i++) walkL(scholar, 5, 6 + i * 6, 5, 10 + i * 6);       // on the west walk
          for (let i = 0; i < 6; i++) walkL(scholar, 9 + i * 7, 41, 13 + i * 7, 41);     // on the south walk
          for (let i = 0; i < 4; i++) walkL(scholar, 51, 6 + i * 3, 51, 8 + i * 3);       // on the east walk
          for (let i = 0; i < 6; i++) walkL(i % 2 ? scholar : () => town([]), 28, 15 + i * 4, 28, 17 + i * 4);   // on the garden path
          const [ecx, ecz] = muse.ex;
          for (let i = 0; i < 9; i++) { const a = -1.1 + i * .27, x = ecx + Math.cos(a) * 3.6, z = ecz + Math.sin(a) * 3.6; if (free(Math.round(x), Math.round(z))) add(scholar(), x, z, x, z, Math.atan2(ecx - 1.5 - x, ecz - z)); }   // listening in the exedra
          for (const [x, y] of [[22, 20], [34, 30], [22, 30]]) if (free(x, y)) add(town(['basket']), x, y, x, y, rnd() * 6.28);   // gardeners
          MC.crowd = crowd;
        }
        // ---- 2026-12-12 (10): the Sema, the enclosure of the tombs of the kings and of Alexander, walked at 1.85 m a tile.
        // Strabo 17.1.8: the Sema, part of the palaces, enclosed the burial places of the kings and of Alexander; Ptolemy son
        // of Lagus took the body from Perdiccas; the coffin of Strabo's day was of glass (perhaps alabaster), the first one of
        // gold. Suetonius, Augustus 18.1, and Dio 51.16.5: Augustus viewed the body, crowned it, and would not see the
        // Ptolemies. Dio 76.13.2: Severus (about 200) locked up the tomb. Herodian 4.8.9: Caracalla (215) laid his purple
        // cloak, rings and belts on it. Where the Sema stood and what it looked like are not known: the place on the city
        // map, the size, the wall and gate, the tomb on its podium with columns and a pyramidal roof, the way to a closed
        // door, the long building of the Ptolemies' tombs, the porticoes and the trees are all estimates.
        S.suet = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html', title: 'Suetonius, Life of Augustus 18.1 (LacusCurtius, Loeb translation)'};
        S.dio51 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/51*.html', title: 'Cassius Dio, Roman History 51.16.5 (LacusCurtius, Loeb translation)'};
        S.dio76 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/76*.html', title: 'Cassius Dio, Roman History 76.13.2 (LacusCurtius, Loeb translation)'};
        S.herodian = {url: 'https://www.livius.org/sources/content/herodian-s-roman-history/herodian-4.8/', title: 'Herodian, History of the Empire 4.8.6–9 (Echols translation, Livius.org)'};
        const SE = 'alexandria_sema', EW = 45, EH = 47;
        const semaScope = 'セーマの場所と形はいまも見つかっていません。ストラボン『地理書』17.1.8の「王宮の一部で、王たちとアレクサンドロスの墓を囲む区画」という記述をもとにした推定図です（1マス1.85 m）。全図での位置（王宮地区、ムセイオンの東）、広さ（約78 m四方）、囲壁と門、基壇と列柱とピラミッド形の屋根をもつ墓、墓の正面へ続く道と閉じた扉、北のプトレマイオス家の墓所、柱廊、木々はすべて推定です。';
        const sema = (() => {
          const g = []; for (let y = 0; y < EH; y++) g.push(Array(EW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(3, 3, 41, 41, '.');                                      // inside the wall (x 2 and 42, y 2 and 42)
          fill(20, 42, 24, 46, '.');                                     // the gate and the street before it
          fill(9, 4, 35, 9, 'L');                                        // the tombs of the Ptolemies, a long building on the north
          for (let x = 10; x <= 34; x += 3) set(x, 10, 'L');             // its porch
          fill(16, 14, 28, 26, 'L');                                     // the podium of the tomb
          for (let y = 27; y <= 31; y++) { set(20, y, 'L'); set(24, y, 'L'); }   // the walls of the way down to the door
          set(22, 35, 'L');                                              // the altar
          for (let y = 13; y <= 39; y += 2) { set(5, y, 'L'); set(39, y, 'L'); }   // the porticoes on the west and the east
          for (let y = 15; y <= 37; y += 4) for (const x of [9, 13, 31, 35]) set(x, y, 'L');   // trees
          return g.map(r => r.join(''));
        })();
        const SM = {id: SE, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'セーマ — 王たちとアレクサンドロスの墓所', shortTitle: 'セーマ — 王たちとアレクサンドロスの墓所', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'セーマ', theme: city.theme,
          grid: sema, spawn: {x: 22, y: 41}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'tomb', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#9a8a6a', floor: '#d6cdb8', floor2: '#cbc1aa'}, districtDoors: [], crowdR: 30, crowdMax: 34,
          hint: '南の門から入ると、正面が基壇の上のアレクサンドロスの墓、北がプトレマイオス家の墓所です。墓の正面の扉は閉じられていて、中へは入れません。南の門から街の全図へ出られます。',
          siteScope: semaScope, historyNote: semaScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[SE] = SM;
        for (const x of [20, 21, 22, 23, 24]) SM.districtDoors.push({x, y: 46, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === SE); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, SE, 'セーマ', 'セーマ（王たちの墓所）の門へ入る', [22, 41], [MON.soma[0] + 1, MON.soma[3] + 1]);
        rec3(MON.soma[0] + 1, MON.soma[3] + 3, 'sema', 'セーマ（王たちの墓所）', 'ストラボン『地理書』17.1.8によれば、セーマも王宮の一部で、王たちとアレクサンドロスの葬られた場所を囲む区画だった。場所はいまも見つかっておらず、この地図の位置（ムセイオンの東）と姿は推定。門から中を歩ける。', S.strabo, '前1世紀末の記述');
        // records
        lore(SM, 'enclosure', 17, 40, 'stoneblock', 'セーマという名', 'ストラボン『地理書』17.1.8によれば、セーマ（「墓」の意。写本によってはソーマ「体」）も王宮の一部で、王たちとアレクサンドロスの葬られた場所を囲む区画だった。この地図の囲壁・門・広さ（約78 m四方）・建物の配置はすべて推定。', S.strabo, '前1世紀末の記述');
        lore(SM, 'body', 15, 28, 'stoneblock', '遺体を奪ったプトレマイオス', 'ストラボン『地理書』17.1.8によれば、ラゴスの子プトレマイオス（のちの1世）は、ペルディッカスがバビロンからエジプトへアレクサンドロスの遺体を運んでいたところを奪った。欲と、エジプトを自分のものにしたいという思いからだった、とストラボンは書く。遺体はアレクサンドリアに葬られ、ストラボンの時代にもそこにあった。', S.strabo, '前1世紀末の記述');
        lore(SM, 'coffin', 29, 28, 'stoneblock', '金の棺とガラスの棺', 'ストラボン『地理書』17.1.8によれば、遺体を納めた今の棺はガラスでできている（英訳の注は、雪花石膏かもしれないとする）。プトレマイオス1世が納めた初めの棺は金だったが、コッケス、またパレイサクトスと呼ばれたプトレマイオスが奪った。このプトレマイオスはシリアから来たが、すぐに追われ、奪ったものは役に立たなかった。', S.strabo, '前1世紀末の記述');
        lore(SM, 'augustus', 19, 36, 'stoneblock', '王を見に来たアウグストゥス', 'スエトニウス『アウグストゥス伝』18.1によれば、アウグストゥスはアレクサンドロスの棺と遺体を祠から運び出させて見、金の冠を置き、花をまいて敬意を表した。プトレマイオス家の墓所も見るかと問われると、王を見たかったのであって、死者たちを見たかったのではないと答えた。カッシウス・ディオ『ローマ史』51.16.5は、遺体に触れたとき鼻の一部が欠けたと伝える。', S.suet, '前30年の出来事');
        lore(SM, 'ptolemaeum', 22, 12, 'stoneblock', 'プトレマイオス家の墓所', 'スエトニウス『アウグストゥス伝』18.1はプトレマイオス家の墓所を「プトレマイエウム」と呼び、ストラボンはセーマが王たちの墓を囲む区画だったと書く。この地図では北に長い建物として描いたが、その位置・形・墓の数は推定。', S.suet, '1〜2世紀の記述');
        lore(SM, 'sealed', 22, 27, 'stoneblock', '閉ざされた墓', 'カッシウス・ディオ『ローマ史』76.13.2によれば、セウェルス帝はエジプトを巡ったとき（200年ごろ）、ほとんどすべての神殿から秘密の知識を記した書物を取り上げ、アレクサンドロスの墓を閉ざさせた。これからは誰も遺体を見ることも、その書物を読むこともできないようにするためだった。この地図では墓の正面の扉を閉じた姿に描いたが、墓室が地下にあったか地上にあったかもわかっていない（推定）。', S.dio76, '200年ごろの出来事');
        lore(SM, 'caracalla', 25, 36, 'stoneblock', 'カラカラ帝のささげ物', 'ヘロディアノス『ローマ帝国史』4.8.6–9によれば、カラカラ帝（215年）は、アレクサンドロスの街を見て、街の人びとがもっとも敬う神を拝みたいと書き送ってアレクサンドリアへ来た。街は音楽と香と松明と花で迎えた。皇帝は軍をつれて入り、まず神殿で多くの牛を犠牲にささげ、それからアレクサンドロスの墓へ行き、身に着けていた紫の衣、宝石をはめた指輪、帯など高価なものを外して墓の上に置いた。', S.herodian, '215年の出来事');
        lore(SM, 'where', 27, 40, 'stoneblock', '墓はどこに？', semaScope, S.strabo, '推定');
        talker(SM, 'guard', 'セーマの番兵 ガイオス（創作）', 'pattig', [26, 31],
          'ここから先へは入れない。墓の扉は、セウェルス帝の時から閉じられている。',
          [['中には何があるの？', '大王が眠っていると言われている。だが、私は一度も見たことがない。'],
           ['誰なら入れるの？', '皇帝くらいだろう。カラカラ帝はここへ来て、身に着けていたものを墓にささげたと聞く。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a8452f', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#6b5a44'}, boots: '#3a2a1e', head: 'none', props: ['pole']});
        talker(SM, 'elder', '年老いた香料商 アンモニオス（創作）', 'pattig', [12, 40],
          'カラカラ帝が来た年、私は子どもだった。街じゅうが花と香で迎えたのに……。',
          [['そのあと何があったの？', '皇帝は若者を集めて、大王の名の部隊にすると言った。集められた者は戻らなかった。父は私を家の奥に隠した。'],
           ['なぜ花と香で迎えたの？', 'アレクサンドリアの者は祭りが好きなのさ。大王の街を見たいという皇帝を、喜んで迎えたんだ。']],
          {sex: 'm', skin: '#c99a72', hair: '#d8d2c8', hairStyle: 'short', beard: 'full', tunic: '#cfc3a8', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a6a4a'}, head: 'none', props: ['staff']});
        talker(SM, 'visitor', 'テッサロニケから来た旅人 アミュンタス（創作）', 'pattig', [31, 13],
          'はるばるマケドニアから大王の墓を見に来たのに、扉は閉じたままだ。',
          [['昔は見られたの？', 'アウグストゥスは棺を運び出させて見たそうだ。金の冠を置き、花をまいたと聞く。'],
           ['これからどうするの？', 'せめてプトレマイオス家の墓所の前で祈っていくよ。']],
          {sex: 'm', skin: '#d2a47c', hair: '#4a4038', hairStyle: 'curly', beard: 'short', tunic: '#d8cdb4', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#5a6b7a'}, head: 'none', props: ['staff']});
        challenger({
          id: 'sema_captain', name: 'セーマの番兵長 アウレリウス・ディオスコロス（創作）', role: 'セーマを守る番兵の長（創作の人物）', city: 'alexandria', sprite: 'roman_centurion', portrait: 'philosopher', rank: 'II', level: 22,
          label: '墓所の試問', accolade: '閉じた扉の番人',
          look: {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a8452f', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#7a3b2a'}, boots: '#3a2a1e', head: 'none', props: ['vitis']}, type: '伝承', playerType: '釈義', theme: 'アレクサンドロスの墓と皇帝たち',
          intro: 'セーマの前で騒ぐなら、まず大王の墓について答えてもらう。',
          stance: 'アレクサンドロスの墓と、そこを訪れた皇帝たちを、ストラボン・ディオ・ヘロディアノスの記述から確かめる。',
          evidence: 'ストラボン『地理書』17.1.8は棺の材質を、カッシウス・ディオ『ローマ史』76.13.2はセウェルス帝が墓を閉ざさせたことを、ヘロディアノス『ローマ帝国史』4.8.9はカラカラ帝のささげ物を伝える。',
          sources: [S.dio76, S.herodian, S.strabo],
          questions: [
            {src: 0, q: 'セウェルス帝がエジプトで、秘密の知識の書物とともに閉ざさせたものは？', choices: ['アレクサンドロスの墓', 'セラペイオンの書庫', '大灯台の頂の部屋'], answer: 0, hint: '誰も遺体を見られないように、とディオは書きます。',
             explanation: 'カッシウス・ディオ『ローマ史』76.13.2によれば、セウェルス帝はほとんどすべての神殿から秘密の知識を記した書物を取り上げ、アレクサンドロスの墓を閉ざさせた。誰も遺体を見ることも、その書物を読むこともできないようにするためだった。', label: 'カッシウス・ディオ『ローマ史』76.13.2', speech: 'それからずっと、扉は閉じている。'},
            {src: 1, q: 'ヘロディアノスによれば、カラカラ帝がアレクサンドロスの墓の上に置いたものは？', choices: ['紫の衣、宝石の指輪、帯', '金の冠と花', '自分の剣と盾'], answer: 0, hint: '身に着けていたものです。',
             explanation: 'ヘロディアノス『ローマ帝国史』4.8.9によれば、カラカラ帝はまず神殿で多くの牛を犠牲にささげ、それからアレクサンドロスの墓へ行き、紫の衣、宝石をはめた指輪、帯など高価なものを外して墓の上に置いた。金の冠と花は、スエトニウスの伝えるアウグストゥスのささげ物。', label: 'ヘロディアノス『ローマ帝国史』4.8.9', speech: '大王になりたかった皇帝だ。'},
            {src: 2, q: 'ストラボンの時代、アレクサンドロスの遺体を納めた棺は何でできていた？', choices: ['ガラス（雪花石膏とする解釈もある）', '金', '黒い玄武岩'], answer: 0, hint: '初めの金の棺は奪われました。',
             explanation: 'ストラボン『地理書』17.1.8によれば、今の棺はガラスでできていて（英訳の注は雪花石膏かもしれないとする）、プトレマイオス1世が納めた初めの棺は金だった。金の棺はコッケス、またパレイサクトスと呼ばれたプトレマイオスが奪った。', label: 'ストラボン『地理書』17.1.8', speech: '金は奪われ、大王は残った。'}],
          scene: {opening: 'ぶどうの木の杖を手にした男が、閉じた扉の前から歩み出た。\n\n「この墓所に何の用だ。大王の眠りを乱す者には、まず問いに答えてもらう。」',
            choices: [{id: 'body', label: '大王はまだここに眠っているの？', reply: 'そう言われている。だが扉は閉じたままで、確かめた者は今はいない。', trust: 1},
              {id: 'emperors', label: 'ここへ来た皇帝はいるの？', reply: 'アウグストゥスも、カラカラ帝も来た。セウェルス帝は扉を閉じさせた。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。扉を閉じた皇帝、墓にささげた皇帝、そして棺のことだ。', trust: 1}],
            closing: '答えられたら、扉の前に立つことを許そう。'}
        }, SM, [18, 33]);
        try { MH_ALEX_PLACES.add(SE); } catch (err) { /* the music keeps its default */ }
        // the hook of the Sema: the palace quarter round it, the wall and the gate, the porticoes, the tombs of the Ptolemies,
        // the tomb of Alexander on its podium, the way to the closed door, the altar and the trees (all estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SE] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#3f5a2e');
          const wood = St('#7a5a3a'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), bronze = St('#5b4a2e'), iron = St('#2e2a26'), dark = St('#8a7d66'), edge = St('#b8aa8c');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c) => {
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const cypress = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, .8 * s, wood, M); e.prism(xi(x, z, .55 * s, 8), .7 * s, 4.2 * s, green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the palace quarter, the sea in the north, the buildings round the precinct
          e.quad([-240, -.03, -90], [300, -.03, -90], [300, -.03, 290], [-240, -.03, 290], ground, PL, [22, -5, 22]);
          e.quad([-240, -.2, -240], [300, -.2, -240], [300, -.2, -90], [-240, -.2, -90], sea, PL, [22, -5, -150]);
          for (let i = 0; i < 240; i++) {
            const a = hash(i, 11) * 6.283, r = 36 + hash(i, 12) * 120, x = 22 + Math.cos(a) * r * 1.2, z = 22 + Math.sin(a) * r;
            if (z < -88 || (Math.abs(x - 22) < 8 && z > 44 && z < 120)) continue;   // the sea, the street to the gate
            const w = 6 + hash(i, 13) * 14, d = 6 + hash(i, 14) * 12, ht = 4 + hash(i, 15) * 7;
            box(x, 0, z, w, ht, d, hash(i, 16) < .5 ? lime : lime2);
            if (hash(i, 17) < .45) gable(x, z, w, d, ht, 1.4, tile); else box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          for (let i = 0; i < 24; i++) { const a = hash(i, 19) * 6.283, r = 34 + hash(i, 20) * 90; palm(22 + Math.cos(a) * r * 1.2, 22 + Math.sin(a) * r, .9); }
          // the wall and the gate
          const WH = 3.2;
          box(22, 0, 2, 41, WH, 1, lime2); box(2, 0, 22, 1, WH, 41, lime2); box(42, 0, 22, 1, WH, 41, lime2);
          box(10.5, 0, 42, 18, WH, 1, lime2); box(33.5, 0, 42, 18, WH, 1, lime2);
          for (const x of [19, 25]) box(x, 0, 42, 1.2, 4.4, 1.4, lime);
          box(22, 4.4, 42, 7.4, .6, 1.6, marble); gable(22, 42, 7.4, 1.6, 5.0, .9, tile);
          // the porticoes along the west and east walls
          const CH = 3.0;
          for (let y = 13; y <= 39; y += 2) { col(5, y, 0, CH, .22, lime); col(39, y, 0, CH, .22, lime); }
          box(4, CH, 26, 3.4, .16, 28, roofC, PL); box(40, CH, 26, 3.4, .16, 28, roofC, PL);
          // the tombs of the Ptolemies: a long building with a porch and a door for each tomb
          box(22, 0, 6.5, 27, 4.4, 6, lime);
          for (let x = 10; x <= 34; x += 3) col(x, 10, 0, 4.0, .28, marble);
          box(22, 4.0, 10, 26, .4, 1, marble); box(22, 4.4, 7.5, 27.6, .3, 7.6, lime2); gable(22, 7.5, 27.6, 7.6, 4.7, 1.8, tile);
          for (const x of [12, 16.5, 22, 27.5, 32]) box(x, 0, 9.52, 1.4, 2.6, .06, bronze, PL);
          // the tomb of Alexander: a stepped podium, a cella with a colonnade round it, a pyramidal roof
          box(22, 0, 20, 13, 1.2, 13, stone); box(22, 1.2, 20, 12.4, .4, 12.4, edge);
          const Y1 = 1.6, CW = 8, CT = 4.6;
          box(22, Y1, 20, CW, CT, CW, marble);
          for (const v of [-5, -3, -1, 1, 3, 5]) { col(22 + v, 15, Y1, 4.2, .3, marble); col(22 + v, 25, Y1, 4.2, .3, marble); }
          for (const v of [-3, -1, 1, 3]) { col(17, 20 + v, Y1, 4.2, .3, marble); col(27, 20 + v, Y1, 4.2, .3, marble); }
          const YE = Y1 + 4.2; box(22, YE, 20, 11.4, .6, 11.4, lime2); box(22, YE + .6, 20, 11.8, .2, 11.8, marble);
          const YR = YE + .8, AP = YR + 4.2, R = 5.9;
          for (const [a, b] of [[[-R, -R], [R, -R]], [[R, -R], [R, R]], [[R, R], [-R, R]], [[-R, R], [-R, -R]]])
            e.tri([22 + a[0], YR, 20 + a[1]], [22 + b[0], YR, 20 + b[1]], [22, AP, 20], stone, M, [22, YR - 1, 20]);   // the pyramidal roof (estimate)
          box(22, AP, 20, .5, .5, .5, St('#c9a227'));   // a gilt finial (estimate)
          // the way to the closed door: low walls, steps, a bronze door with iron bands
          box(20, 0, 29, .9, 1.0, 5, stone); box(24, 0, 29, .9, 1.0, 5, stone);
          box(22, .004, 29, 3, .012, 5, dark, PL); for (let k = 0; k < 5; k++) box(22, .016, 27.2 + k, 3, .02, .1, edge, PL);
          box(22, 0, 26.48, 2.4, 2.2, .08, bronze, PL); for (const y of [.5, 1.1, 1.7]) box(22, y, 26.43, 2.6, .12, .06, iron, PL);
          box(22, 2.2, 26.45, 3.2, .3, .12, marble);
          // the altar
          box(22, 0, 35, 1.1, .9, 1.1, marble); box(22, .9, 35, 1.3, .14, 1.3, lime2);
          // the trees of the precinct: cypresses and palms
          for (let y = 15; y <= 37; y += 4) for (const x of [9, 13, 31, 35]) ((x + y) % 8 ? cypress : palm)(x, y, .95);
        };
        // the crowd of the Sema: guards on the porticoes, visitors before the tomb and the tombs of the Ptolemies (estimates)
        {
          let seed = 59; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038', '#8a8278'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const guard = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['short', 'none']), tunic: pick(['#a8452f', '#c9b38c']), len: 'knee', belt: '#2e2218',
            mantle: {style: 'cape', color: pick(['#7a3b2a', '#6b5a44'])}, boots: '#3a2a1e', head: 'none', props: ['pole']}});
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}});
          const free = (x, y) => SM.grid[y] && SM.grid[y][x] === '.' && !SM.furniture.some(f => f.x === x && f.y === y) && !SM.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 4; i++) { if (line(4, 12 + i * 7, 4, 16 + i * 7)) add(guard(), 4, 12 + i * 7, 4, 16 + i * 7); if (line(40, 14 + i * 7, 40, 18 + i * 7)) add(guard(), 40, 14 + i * 7, 40, 18 + i * 7); }
          for (const x of [19, 25]) if (free(x, 41)) add(guard(), x + .5 * Math.sign(22 - x), 41, x + .5 * Math.sign(22 - x), 41, Math.PI);   // at the gate
          for (let i = 0; i < 10; i++) { const x = 15 + rnd() * 14, y = 32 + rnd() * 7, X = Math.round(x), Y = Math.round(y); if (free(X, Y)) add(town(rnd() < .3 ? ['basket'] : []), X, Y, X, Y, Math.PI * (rnd() < .5 ? 1 : .9)); }   // looking at the tomb
          for (let i = 0; i < 6; i++) { const x0 = 9 + i * 4; if (line(x0, 12, x0 + 2, 12)) add(town([]), x0, 12, x0 + 2, 12); }   // before the tombs of the Ptolemies
          for (let i = 0; i < 4; i++) { const y0 = 15 + i * 6; if (line(11, y0, 11, y0 + 3)) add(town([]), 11, y0, 11, y0 + 3); if (line(33, y0, 33, y0 + 3)) add(town([]), 33, y0, 33, y0 + 3); }
          SM.crowd = crowd;
        }
        // ---- 2026-12-12 (11): the Caesareum (Sebasteion) by the Great Harbour, walked at 1.85 m a tile. Philo, Legatio 151:
        // opposite the best harbour, a temple of Caesar, lofty and huge, full of offerings, paintings and statues, decked with
        // silver and gold, with porticoes, libraries, men's halls, groves, gateways, open terraces and courts, a hope of safety
        // for those who sail out or in. Pliny 36.69: two obelisks at the temple of Caesar by the harbour. The Met's bronze crabs
        // from one of them: re-erected by the prefect Barbarus and the architect Pontius in the 18th year of (probably)
        // Augustus; first set up at Heliopolis by Thutmose III. Eusebius, Church History 6.41: the persecution at Alexandria
        // the year before Decius' edict, and the sacrifices when the edict came (where they were held is not said). The plan,
        // the size, the places and forms of every part, and the Pharos far off are estimates.
        S.philo = {url: 'https://cts.perseids.org/read/greekLit/tlg0018/tlg031/1st1K-eng1/141-160', title: 'Philo, On the Embassy to Gaius 151 (Yonge translation, Perseids)'};
        S.metcrab = {url: 'https://metmuseum.org/art/collection/search/551894', title: 'The Metropolitan Museum of Art, Crab from “Cleopatra’s Needle” (81.2.2)'};
        S.eus6 = {url: 'https://www.newadvent.org/fathers/250106.htm', title: 'Eusebius, Church History 6.41 (NPNF, New Advent)'};
        const CA = 'alexandria_caesareum', CW = 61, CH2 = 53;
        const caesScope = 'カイサレイオン（セバステイオン）の平面は見つかっていません。フィロン『ガイウスへの使節』151の記述（大港に向かい合う、高く大きなカエサルの神殿。奉納の絵と像、金銀の飾り、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭）と、プリニウス36.69の港のそばの2本のオベリスクをもとにした推定図です（1マス1.85 m）。広さ（約113 × 98 m）、神殿の向きと形、柱廊と部屋の配置、書庫の部屋、森、門、オベリスクの間隔、遠くのファロスはすべて推定です。';
        const caes = (() => {
          const g = []; for (let y = 0; y < CH2; y++) g.push(Array(CW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(2, 2, 58, 6, '.');                                         // the quay on the harbour
          set(24, 4, 'L'); set(36, 4, 'L');                               // the two obelisks
          fill(28, 7, 32, 7, '.');                                        // the gateway on the harbour side
          fill(4, 8, 56, 46, '.');                                        // inside the walls (x 3 and 57, y 7 and 47)
          fill(28, 47, 32, 52, '.');                                      // the south gate and the street to the city
          fill(4, 9, 10, 45, 'L'); fill(4, 18, 9, 26, '.'); set(10, 22, '.');   // the rooms on the west; one of them, the book room, open
          for (let y = 9; y <= 45; y += 2) { set(12, y, 'L'); set(48, y, 'L'); }   // the porticoes on the west and the east
          fill(50, 9, 56, 45, 'L');                                       // the halls on the east
          fill(23, 16, 37, 31, 'L');                                      // the temple on its podium, facing the harbour
          set(30, 10, 'L');                                               // the altar
          set(18, 14, 'L'); set(42, 14, 'L');                             // statues on bases
          for (let y = 35; y <= 43; y += 4) for (let x = 16; x <= 44; x += 4) if (Math.abs(x - 30) > 2) set(x, y, 'L');   // the grove
          return g.map(r => r.join(''));
        })();
        const CS = {id: CA, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'カイサレイオン — 大港に向かうカエサルの神域', shortTitle: 'カイサレイオン — 大港に向かうカエサルの神域', sub: 'フィロンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'カイサレイオン', theme: city.theme,
          grid: caes, spawn: {x: 30, y: 45}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dad2bf', floor2: '#cfc6b0'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '南の門から入ると、森の向こうに北の大港を向く神殿があります。西の柱廊の奥に書庫の部屋、東に広間。北の門を出ると波止場で、2本のオベリスクが立っています。南の門から街の全図へ出られます。',
          siteScope: caesScope, historyNote: caesScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[CA] = CS;
        for (const x of [28, 29, 30, 31, 32]) CS.districtDoors.push({x, y: 52, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === CA); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, CA, 'カイサレイオン', 'カイサレイオン（カエサルの神域）の門へ入る', [30, 45], [MON.caesareum[0] + 2, MON.caesareum[3] + 1]);
        // records
        lore(CS, 'sebasteum', 14, 10, 'stoneblock', 'カエサルの神域', 'フィロン『ガイウスへの使節』151（1世紀）によれば、大港に向かい合ってカエサルの神殿があり、高く大きく、ほかの街のどれよりも美しかった。奉納の絵と像で満たされ、金と銀で飾られ、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭がめぐらされていた。港を出る者にも入る者にも、無事を願う望みとなっていた、とフィロンは書く。この地図の配置と形は推定。', S.philo, '1世紀の記述');
        lore(CS, 'offerings', 16, 14, 'stoneblock', '奉納の絵と像', 'フィロン『ガイウスへの使節』151は、この神域が奉納の絵と像で満たされ、金と銀で飾られていたと書く。この地図の台座の上の像と、神殿の前の飾りの形・数・置き場所は推定。', S.philo, '1世紀の記述');
        lore(CS, 'library', 8, 19, 'scrolls', 'カエサルの神域の書庫', 'フィロン『ガイウスへの使節』151は、カエサルの神域をめぐる建物の中に書庫を挙げる。どこにどんな部屋があり、どんな書物があったかは伝わっていない。この地図の西の部屋と書架は推定。', S.philo, '1世紀の記述');
        lore(CS, 'obelisks', 30, 3, 'stoneblock', '港の2本のオベリスク', 'プリニウス『博物誌』36.69によれば、アレクサンドリアの港のそば、カエサルの神殿にオベリスクが2本あった。メトロポリタン美術館の解説によれば、1本はトトメス3世が前1443年ごろヘリオポリスに建て、のちにラメセス2世が文を刻み加えたもので、ローマ人がアレクサンドリアへ移して建て直した。2本の間隔と、波止場の上の位置は推定。', S.pliny, '1世紀の記述');
        lore(CS, 'crab', 37, 5, 'stoneblock', 'オベリスクを支える青銅の蟹', 'メトロポリタン美術館の解説によれば、オベリスクの欠けた角を支えるため、ローマ人は青銅の蟹を4つ置いた。そのうち一つのはさみの内側にラテン語、外側にギリシア語の銘があり、長官バルバルスと建築家ポンティウスが、ある皇帝（おそらくアウグストゥス）の18年にアレクサンドリアでオベリスクを建て直したと記す。美術館は年代を前13年とする。このオベリスクはのちにニューヨークへ運ばれ、蟹の2つが美術館にある。', S.metcrab, '前13年の銘');
        lore(CS, 'riot', 34, 45, 'stoneblock', '勅令の一年前', 'エウセビオス『教会史』6.41.1–5に引くアレクサンドリアの司教ディオニュシオスの手紙によれば、迫害は皇帝の勅令より丸一年前に始まった。ある者が群衆をあおってこの土地の古い信心をかき立て、群衆は信徒の老人メトラスと女クインタを殺し、信徒の家々に押し入った。', S.eus6, '249年ごろの出来事');
        lore(CS, 'edict', 26, 11, 'stoneblock', '勅令が来たとき', 'エウセビオス『教会史』6.41.10–13によれば、デキウス帝の勅令が届くと、皆がおびえた。名を呼ばれると人びとは犠牲の場へ進み出た。青ざめて震える者は群衆に笑われ、自分はもともと信徒ではなかったと言い切って祭壇へ進む者もいた。逃げた者、捕らえられて牢で耐えた者、責めの末に屈した者もいた。手紙は犠牲の場所を書いていないので、この神域の祭壇で行われたかどうかはわからない（推定）。', S.eus6, '250年の出来事');
        lore(CS, 'where', 26, 45, 'stoneblock', 'この地図について', caesScope, S.philo, '推定');
        for (let y = 19; y <= 25; y++) prop(CS, 4, y, 'scrolls', '巻物の棚');
        talker(CS, 'neokoros', '神殿の世話役 ヘラクレイオス（創作）', 'pattig', [33, 12],
          'この神殿は、大港に入る船から真っ先に見える。皇帝の像の前には、今朝も香が絶えない。',
          [['ここには何があるの？', '柱廊に書庫、広間に森、門と中庭。金と銀の奉納の品もある。一日では見きれないよ。'],
           ['港のオベリスクは？', '昔の王たちのものを、ローマの長官が運んで建て直したと聞く。足もとの青銅の蟹を見てごらん。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#f0ebdf', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['lamp']});
        talker(CS, 'sailor', '出航を待つ船乗り パムーン（創作）', 'pattig', [40, 5],
          '出航の前には、ここで祈っていくのさ。帰ってきて神殿の屋根が見えると、やっと生きた心地がする。',
          [['どこへ行くの？', 'ローマへ穀物を運ぶ。風しだいだが、ひと月はかかる。'],
           ['灯台は見える？', 'ほら、北西の島の上に。夜は火が見える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['pole']});
        talker(CS, 'librarian', '書庫の番 ディデュモス（創作）', 'pattig', [6, 23],
          'ここはカエサルの神域の書庫だ。ムセイオンほど大きくはないが、港の役人も学者もよく読みに来る。',
          [['どんな本があるの？', '詩も歴史も、皇帝たちの勅令の写しもある。だが何巻あるかは数えたことがない。'],
           ['借りられるの？', 'ここで読むだけだ。写したいなら、写字の者を連れてきなさい。']],
          {sex: 'm', skin: '#d2a47c', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ddd3bd', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['scroll']});
        talker(CS, 'christian', '信徒の女 タイシス（創作）', 'pattig', [20, 44],
          'あの勅令の年のことは、今も夢に見ます。名を呼ばれた人たちが、一人ずつ祭壇の前へ進んでいきました。',
          [['あなたはどうしたの？', '夫と子どもと、しばらく町の外へ逃れました。戻ってきても、隣の人の顔をまっすぐ見られませんでした。'],
           ['今は大丈夫なの？', '司教さまは、屈した人も悔い改めれば迎えると言われます。皆がそれに賛成しているわけではありませんが。']],
          {sex: 'f', skin: '#c99a72', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#8a6a4a', len: 'ankle', belt: '#4a3626', mantle: {style: 'palla', color: '#5a4a3a'}, head: 'none', props: []});
        challenger({
          id: 'caesareum_priest', name: 'カエサルの神殿の神官 ティベリオス・クラウディオス・アポリナリオス（創作）', role: 'カイサレイオンの神官（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
          label: '神域の試問', accolade: '大港の神域', type: '伝承', playerType: '釈義', theme: 'カエサルの神域とオベリスク',
          intro: '皇帝の神域で論じたいなら、まずこの神域とその歴史を答えてもらおう。',
          stance: 'カエサルの神域とオベリスク、そしてここで起きたかもしれないことを、フィロン・美術館の解説・エウセビオスから確かめる。',
          evidence: 'フィロン『ガイウスへの使節』151は神域の建物を、メトロポリタン美術館の解説はオベリスクの蟹の銘を、エウセビオス『教会史』6.41はデキウス帝の勅令の時のアレクサンドリアを伝える。',
          sources: [S.philo, S.metcrab, S.eus6],
          questions: [
            {src: 0, q: 'フィロンによれば、カエサルの神域をめぐっていたものは？', choices: ['柱廊・書庫・広間・森・門・中庭', '競馬場と浴場と劇場', '船倉と波止場と灯台'], answer: 0, hint: '学びと散策のための場所もありました。',
             explanation: 'フィロン『ガイウスへの使節』151によれば、大港に向かい合うカエサルの神殿のまわりには、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭があった。', label: 'フィロン『ガイウスへの使節』151', speech: '神殿だけが神域ではないのだ。'},
            {src: 1, q: 'オベリスクを支えた青銅の蟹の銘によれば、アレクサンドリアでオベリスクを建て直したのは？', choices: ['長官バルバルスと建築家ポンティウス', 'クレオパトラとアントニウス', 'ハドリアヌス帝とアンティノオス'], answer: 0, hint: '長官と建築家の二人です。',
             explanation: 'メトロポリタン美術館の解説によれば、蟹のはさみのラテン語とギリシア語の銘は、長官バルバルスと建築家ポンティウスが、ある皇帝（おそらくアウグストゥス）の18年にアレクサンドリアでオベリスクを建て直したと記す。', label: 'メトロポリタン美術館「クレオパトラの針の蟹」', speech: '蟹は黙って、千七百年近い重さを支えている。'},
            {src: 2, q: 'ディオニュシオスの手紙によれば、デキウス帝の勅令が届いたとき、人びとはどのように犠牲の場へ進み出た？', choices: ['名を呼ばれて', 'くじに当たって', '家の戸口に印をつけられて'], answer: 0, hint: '一人ずつ、名前で。',
             explanation: 'エウセビオス『教会史』6.41.11によれば、勅令が届くと皆がおびえ、名を呼ばれた人びとが犠牲の場へ進み出た。青ざめて震える者は群衆に笑われた。手紙は場所を書いていない。', label: 'エウセビオス『教会史』6.41.11', speech: 'あの年のことを、この街は忘れていない。'}],
          scene: {opening: '神殿の階段の上から、白い衣の神官が下りてきた。\n\n「大港の神域へようこそ。ここで論じたいのなら、まずこの神域のことを知ってもらおう。」',
            choices: [{id: 'harbour', label: 'なぜ港に向いているの？', reply: '船乗りは、出るときも帰るときもこの神殿を見る。無事の望みがここにあるのだ。', trust: 1},
              {id: 'edict', label: '勅令の年、ここで何があったの？', reply: '……多くの者が名を呼ばれ、香をくべた。それがこの祭壇だったかどうか、私は言わない。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。神域、オベリスク、そして勅令の年のこと。', trust: 1}],
            closing: '答えられたら、書庫で続きを話そう。'}
        }, CS, [28, 12]);
        try { MH_ALEX_PLACES.add(CA); } catch (err) { /* the music keeps its default */ }
        // the hook of the Caesareum: the harbour and the Pharos far off, the quay and the obelisks with their crabs, the walls
        // and gates, the porticoes, the book rooms and the halls, the temple on its podium, the altar, statues and the grove
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[CA] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), granite = St('#9c5a4a'), bronze = St('#6b5a32'), gold = St('#c9a227'), dark = St('#3a2c22');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gableZ = (x, z, w, d, y0, rise, c) => {   // ridge along z
            for (const s of [-1, 1]) e.quad([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x, y0 + rise, z + d / 2], [x, y0 + rise, z - d / 2], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x, y0 + rise, z + s * d / 2], marble, M, [x, y0, z]);
          };
          const gableX = (x, z, w, d, y0, rise, c) => {   // ridge along x
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .18 * s, 6), 0, 1.4 * s, wood, M); e.prism(xi(x, z, 1.1 * s, 8), 1.2 * s, 2.8 * s, hash(x, z) < .5 ? green : green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the city to the south, the harbour to the north, the Pharos far off on its island (estimate)
          e.quad([-260, -.03, 1.5], [320, -.03, 1.5], [320, -.03, 300], [-260, -.03, 300], ground, PL, [30, -5, 40]);
          e.quad([-260, -.2, -900], [320, -.2, -900], [320, -.2, 1.5], [-260, -.2, 1.5], sea, PL, [30, -5, -200]);
          box(30, -.2, 1.2, 57, .25, .6, stone);   // the edge of the quay
          { const px = -330, pz = -820;   // the lighthouse, about 2 km to the north-west: three storeys (estimate)
            box(px, 0, pz, 60, 4, 60, lime2); box(px, 4, pz, 30, 30, 30, St('#f3efe6')); box(px, 34, pz, 18, 16, 18, St('#efeadf'));
            e.prism(xi(px, pz, 8, 8), 50, 60, St('#efeadf'), M); box(px, 60, pz, 6, 4, 6, gold); }
          for (let i = 0; i < 6; i++) { const x = -40 + i * 22, z = -30 - hash(i, 3) * 60; box(x, 0, z, 5, 1.2, 14, wood); e.prism(xi(x, z, .2, 6), 1.2, 9, wood, M); box(x, 5, z, .2, 3.6, 7, St('#e8dcc0'), PL); }   // ships at anchor
          for (let i = 0; i < 150; i++) {   // houses of the city to the south, east and west
            const a = hash(i, 21) * 3.14, r = 40 + hash(i, 22) * 110, x = 30 + Math.cos(a) * r * 1.3, z = 26 + Math.sin(a) * r;
            if (z < 4 || (Math.abs(x - 30) < 8 && z > 48 && z < 140)) continue;
            const w = 6 + hash(i, 23) * 14, d = 6 + hash(i, 24) * 12, ht = 4 + hash(i, 25) * 8;
            box(x, 0, z, w, ht, d, hash(i, 26) < .5 ? lime : lime2); box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          // the two obelisks of red granite, about 21 m (11.4 tiles), on bases with a bronze crab at each corner
          for (const ox of [24, 36]) {
            box(ox, 0, 4, 2.6, .9, 2.6, stone); box(ox, .9, 4, 2.2, .3, 2.2, marble);
            for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(ox + a * .62, 1.2, 4 + b * .62, .42, .16, .42, bronze);
            e.prism([[ox - .68, 3.32], [ox + .68, 3.32], [ox + .68, 4.68], [ox - .68, 4.68]], 1.36, 12.2, granite, M);
            e.prism([[ox - .68, 3.32], [ox + .68, 3.32], [ox + .68, 4.68], [ox - .68, 4.68]], 12.2, 12.21, granite, M);
            const T = 12.2, A = 13.0, q = [[-.42, -.42], [.42, -.42], [.42, .42], [-.42, .42]];
            e.prism(q.map(([a, b]) => [ox + a * 1.55, 4 + b * 1.55]), T - .01, T, granite, M);
            for (let k = 0; k < 4; k++) { const [a1, b1] = q[k], [a2, b2] = q[(k + 1) % 4]; e.tri([ox + a1 * 1.6, T, 4 + b1 * 1.6], [ox + a2 * 1.6, T, 4 + b2 * 1.6], [ox, A, 4], gold, M, [ox, T - 1, 4]); }   // a gilt cap (estimate)
          }
          // the walls and the gates
          const WH = 3.4;
          box(14.5, 0, 7, 25, WH, 1, lime2); box(45.5, 0, 7, 25, WH, 1, lime2);
          box(3, 0, 27, 1, WH, 41, lime2); box(57, 0, 27, 1, WH, 41, lime2);
          box(15, 0, 47, 25, WH, 1, lime2); box(45, 0, 47, 25, WH, 1, lime2);
          for (const [z, ww] of [[7, 7.4], [47, 7.4]]) { for (const x of [27, 33]) box(x, 0, z, 1.2, 5.2, 1.6, lime); box(30, 5.2, z, ww, .7, 1.8, marble); gableX(30, z, ww, 1.8, 5.9, 1.1, tile); }
          for (const x of [28.6, 31.4]) col(x, 7, 0, 5.0, .3, marble);
          // the porticoes, the book rooms on the west and the halls on the east
          const CH = 3.2;
          for (let y = 9; y <= 45; y += 2) { col(12, y, 0, CH, .24, lime); col(48, y, 0, CH, .24, lime); }
          box(11, CH, 27, 2.6, .18, 38, roofC, PL); box(49, CH, 27, 2.6, .18, 38, roofC, PL);
          box(7, 0, 13, 7, 4.2, 9, lime); box(7, 0, 36, 7, 4.2, 19, lime);   // the rooms on the west (the book room between is drawn open)
          box(7, 0, 17, 7, 4.2, 1, lime2); box(7, 0, 27, 7, 4.2, 1, lime2); box(10, 0, 19.5, 1, 4.2, 4, lime2); box(10, 0, 24.5, 1, 4.2, 4, lime2); box(3.5, 0, 22, 1, 4.2, 9, lime2);
          box(7, 4.2, 27, 7.6, .3, 38, lime2);
          box(53, 0, 27, 7, 4.6, 37, lime); box(53, 4.6, 27, 7.6, .3, 37.6, lime2);
          for (const z of [13, 21, 29, 37, 43]) box(49.47, 0, z, .06, 2.6, 1.6, dark, PL);   // the doors of the halls
          // the temple: a podium with steps to the north, six columns across the front, a gabled roof facing the harbour
          box(30, 0, 23.5, 15, 1.8, 16, stone); box(30, 1.8, 23.5, 14.4, .2, 15.4, marble);
          for (let k = 0; k < 6; k++) box(30, k * .3, 15.2 - k * .35, 9, .3, .7 + k * .35, k % 2 ? stone : lime2);
          box(30, 2, 26, 10, 6.2, 10, marble);
          for (let k = 0; k < 6; k++) col(25 + k * 2, 17.2, 2, 6.0, .36, marble);
          for (const z of [19.4, 21.6]) { col(25, z, 2, 6.0, .36, marble); col(35, z, 2, 6.0, .36, marble); }
          box(30, 8, 23.5, 11.6, .9, 15, lime2); gableZ(30, 23.5, 11.6, 15, 8.9, 2.6, tile);
          box(30, 2, 20.96, 2.2, 3.8, .08, bronze, PL);   // the doors
          // the altar, the statues on their bases, a gilt statue before the temple (estimate)
          box(30, 0, 10, 1.6, 1.1, 1.2, marble); box(30, 1.1, 10, 1.8, .16, 1.4, lime2);
          for (const x of [18, 42]) { box(x, 0, 14, 1.2, 1.4, 1.2, stone); box(x, 1.4, 14, .5, 1.8, .4, marble); e.prism(xi(x, 14, .2, 8), 3.2, 3.5, marble, M); }
          // the grove
          for (let y = 35; y <= 43; y += 4) for (let x = 16; x <= 44; x += 4) if (Math.abs(x - 30) > 2) ((x + y) % 8 ? tree : palm)(x, y, .95);
        };
        // the crowd of the Caesareum: sailors and porters on the quay, worshippers before the temple, readers in the porticoes
        {
          let seed = 71; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .3 ? 'f' : 'm', props}});
          const free = (x, y) => CS.grid[y] && CS.grid[y][x] === '.' && !CS.furniture.some(f => f.x === x && f.y === y) && !CS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'c' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 8; i++) { const x0 = 4 + i * 7; if (line(x0, 2, x0 + 4, 2)) add(town(rnd() < .5 ? ['jar'] : ['sack']), x0, 2, x0 + 4, 2); }   // on the quay
          for (let i = 0; i < 6; i++) { const x0 = 6 + i * 9; if (line(x0, 6, x0 + 3, 6)) add(town([]), x0, 6, x0 + 3, 6); }
          for (let i = 0; i < 8; i++) { const x = 25 + Math.round(rnd() * 10), y = 11 + Math.round(rnd() * 3); if (free(x, y)) add(town(rnd() < .3 ? ['basket'] : []), x, y, x, y, Math.PI); }   // before the temple
          for (let i = 0; i < 5; i++) { const y0 = 10 + i * 7; if (line(11, y0, 11, y0 + 4)) add(town(['scroll']), 11, y0, 11, y0 + 4); if (line(49, y0, 49, y0 + 4)) add(town([]), 49, y0, 49, y0 + 4); }   // in the porticoes
          for (let i = 0; i < 6; i++) { const x0 = 14 + i * 5; if (line(x0, 33, x0 + 3, 33)) add(town([]), x0, 33, x0 + 3, 33); }   // by the grove
          CS.crowd = crowd;
        }
        // ---- 2026-12-12 (12): the Gymnasium, walked at 1.85 m a tile. Strabo 17.1.10: the most beautiful public building of
        // the city, with porticoes more than a stadium long (the Loeb note: the court of justice and the groves are "in the
        // middle" of the city, not of the Gymnasium). No plan of it has been found, so its parts follow the Greek palaestra and
        // xystus that Vitruvius 5.11 describes: a peristyle of about two stadia round, three single porticoes with exedrae for
        // philosophers, a double portico on the south with the ephebeum and the rooms for oil, dust, the punching-bag and the
        // baths, an outer double portico, a covered xystus with a sunken track, open walks (paradromides) and planted walks
        // with seats. Philo, In Flaccum 36-39 and 138-139: crowds gathered in the gymnasium. Every size and place is estimated.
        S.vitruvius = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/5*.html', title: 'Vitruvius, On Architecture 5.11 (LacusCurtius, Gwilt translation)'};
        S.flaccus = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Philo/in_Flaccum*.html', title: 'Philo, In Flaccum 36–39 and 138–139 (LacusCurtius, Yonge translation)'};
        const GY = 'alexandria_gymnasium', GW = 116, GH = 72;
        const gymScope = 'ギュムナシオンの平面は見つかっていません。ストラボン17.1.10（街でいちばん美しい公共の建物で、柱廊は1スタディオン〔約185 m〕より長い）と、ウィトルウィウス『建築について』5.11のギリシアのパライストラとクシュストスの記述を組み合わせた推定図です（1マス1.85 m、約215 × 133 m）。柱廊の長さ、中庭の大きさ、部屋の並び、森、門の位置、まわりの建物はすべて推定です。ストラボンが「真ん中」にあるとする法廷と森は、ローブ版の注によれば街の真ん中のことで、ギュムナシオンの中とは限りません。';
        const gym = (() => {
          const g = []; for (let y = 0; y < GH; y++) g.push(Array(GW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(1, 1, 114, 4, '.'); fill(56, 5, 113, 5, '.'); fill(15, 5, 16, 5, '.');   // the outer double portico on the north; its ways into the planted walks and the palaestra
          for (let x = 3; x <= 113; x += 2) set(x, 4, 'L');                  // its outer row of columns
          for (let x = 4; x <= 112; x += 4) set(x, 2, 'L');                  // its inner row
          fill(5, 6, 54, 56, '.');                                           // the palaestra (wall at x 4 and 55, y 5 and 57)
          for (let x = 10; x <= 49; x += 1) for (const y of [11, 42]) if ((x - 10) % 2 === 0) set(x, y, 'L');   // the peristyle: north and south rows
          for (let y = 13; y <= 41; y += 2) { set(10, y, 'L'); set(49, y, 'L'); }   // west and east rows
          for (let x = 10; x <= 49; x += 2) set(x, 46, 'L');                 // the inner row of the double portico on the south
          fill(5, 50, 54, 56, 'L'); fill(25, 50, 34, 55, '.');               // the rooms on the south; the ephebeum open
          for (let x = 26; x <= 33; x++) set(x, 6, 'L');                     // the exedra in the north portico (seats)
          for (let y = 24; y <= 31; y++) set(5, y, 'L');                     // the exedra in the west portico
          for (let y = 18; y <= 25; y++) set(54, y, 'L');                    // the exedra in the east portico
          fill(55, 30, 55, 32, '.');                                         // the door from the palaestra to the planted walks
          fill(56, 6, 113, 57, '.');                                         // the planted walks (wall at x 114)
          for (let y = 9; y <= 54; y += 5) for (let x = 60; x <= 110; x += 5) if (y !== 29 && y !== 34 && x !== 85) set(x, y, 'L');   // the trees
          for (const [x, y] of [[72, 31], [98, 31], [85, 20], [85, 44]]) set(x, y, 'L');   // seats among the trees
          fill(1, 59, 114, 66, '.');                                         // the xystus and the open walk (wall at y 58 and 67)
          fill(28, 57, 31, 58, '.'); fill(84, 58, 87, 58, '.');              // the doors from the palaestra and the walks to the xystus
          for (let x = 2; x <= 113; x += 2) set(x, 63, 'L');                 // the columns of the xystus
          fill(56, 67, 60, 71, '.');                                         // the gate on the street
          return g.map(r => r.join(''));
        })();
        const GS = {id: GY, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'school', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ギュムナシオン — 1スタディオンを超える柱廊', shortTitle: 'ギュムナシオン — 1スタディオンを超える柱廊', sub: 'ストラボンとウィトルウィウスにもとづく推定図（1マス1.85 m）', badgeType: 'ギュムナシオン', theme: city.theme,
          grid: gym, spawn: {x: 58, y: 65}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.2, wallH: 3.4, camPitch: .9, camDist: 15,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dcd3bf', floor2: '#d0c7b1'}, districtDoors: [], crowdR: 34, crowdMax: 46,
          hint: '南の門から入ると、東西に長いクシュストス（屋根のある走路）。北の戸口から、西は列柱に囲まれた砂の中庭（パライストラ）、東は木立の散歩道です。中庭の南の二重の柱廊にエフェーベイオンと油・砂・浴場の部屋、ほかの三方の柱廊に哲学者の座るエクセドラがあります。南の門から街の全図へ出られます。',
          siteScope: gymScope, historyNote: gymScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[GY] = GS;
        for (const x of [56, 57, 58, 59, 60]) GS.districtDoors.push({x, y: 71, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === GY); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, GY, 'ギュムナシオン', 'ギュムナシオンの門へ入る', [58, 65], [MON.gymnasium[0] + 1, MON.gymnasium[3] + 1]);
        // records
        lore(GS, 'beautiful', 54, 65, 'stoneblock', '街でいちばん美しい建物', 'ストラボン『地理書』17.1.10によれば、ギュムナシオンは街でいちばん美しい公共の建物で、柱廊は1スタディオン（約185 m）より長い。大通りは墓地の方からギュムナシオンの前を通ってカノーポス門まで続く。この地図ではクシュストスと北の柱廊を約210 mにした。長さと配置は推定。', S.strabo, '前1世紀末の記述');
        lore(GS, 'middle', 86, 30, 'stoneblock', '「真ん中」の法廷と森', 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊のことを書いたすぐあとに、真ん中に法廷と森があると書く。ローブ版の注は、この「真ん中」を街の真ん中の意味にとり、ギュムナシオンの中とはしない。この地図の木立は、ウィトルウィウスが運動場の柱廊のあいだに置く植え込みと散歩道にならったもので、ストラボンの森そのものではない（推定）。', S.strabo, '前1世紀末の記述');
        lore(GS, 'palaestra', 13, 14, 'stoneblock', 'パライストラ（中庭と列柱）', 'ウィトルウィウス『建築について』5.11.1によれば、パライストラは正方形か長方形の列柱の中庭で、まわりを一周するとおよそ2スタディオン（約370 m）。三方の柱廊は一重、南は二重にして、風に吹かれた雨が奥へ入らないようにする。この地図の中庭（約74 × 59 m）と柱の数は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'exedra', 29, 8, 'stoneblock', '哲学者のエクセドラ', 'ウィトルウィウス『建築について』5.11.2によれば、一重の三つの柱廊には座席のある広いエクセドラがあり、哲学者や弁論家など学問を好む人びとが座って論じ合う。この地図では北・西・東の柱廊に一つずつ置いた。大きさと形は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'ephebeum', 29, 52, 'stoneblock', 'エフェーベイオン', 'ウィトルウィウス『建築について』5.11.2によれば、二重の柱廊の真ん中に、座席のある大きなエクセドラ、エフェーベイオン（若者の間）を置く。長さは幅より3分の1長い。この地図の大きさ（約18 × 11 m）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'rooms_right', 40, 48, 'stoneblock', '砂袋の間・砂の間・水浴', 'ウィトルウィウス『建築について』5.11.2によれば、エフェーベイオンの右に砂袋（コーリュコス）を打つ間、その隣に体に砂をまぶす間（コニステーリオン）、柱廊の角に冷たい水浴（ルーテーリオン）がある。この地図の部屋の並びはこれに従ったが、大きさと戸口の位置は推定で、中へは入れない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'rooms_left', 19, 48, 'stoneblock', '油の間・浴場', 'ウィトルウィウス『建築について』5.11.2によれば、エフェーベイオンの左に油の間（エライオテシオン）、その隣に冷えた部屋、そこから角の焚き口へ通路がある。冷えた部屋の奥に、長さが幅の2倍の丸天井の汗の部屋があり、片側に乾いた蒸し風呂（ラコーニクム）、もう片側に熱い浴槽がある。この地図の部屋の大きさは推定で、中へは入れない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'xystus', 40, 59, 'stoneblock', 'クシュストス（屋根のある走路）', 'ウィトルウィウス『建築について』5.11.3–4によれば、外の柱廊のうち一つは、壁ぎわと柱ぎわに幅10ペース（約3 m）以上の通路を残し、真ん中を1.5ペース（約45 cm）下げて2段で下りる、幅12ペース（約3.6 m）以上の走路にする。服を着て歩く人が、油を塗って練習する競技者に邪魔されないためで、冬に屋根の下で練習するこの柱廊をクシュストスと呼ぶ。この地図の長さ（約210 m）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'paradromis', 70, 65, 'stoneblock', '屋根のない散歩道', 'ウィトルウィウス『建築について』5.11.4によれば、クシュストスと二重の柱廊のそばに屋根のない散歩道（パラドロミス）があり、冬の晴れた日には競技者がそこで練習する。クシュストスと柱廊のあいだには植え込みか木立を置き、木々のあいだに散歩道とモルタルの座席を設ける。その奥に、大勢が見物できる競技場を置く。この地図では競技場は描いていない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'crowds', 44, 14, 'stoneblock', '群衆の集まる場', 'フィロン『フラックス反駁』36–39によれば、38年、ユダヤの王アグリッパがアレクサンドリアに来たとき、群衆はカラバスという狂人をギュムナシオンへ連れて行き、王の姿に仕立ててあざけった。138–139は、ある者が群衆を雇ってギュムナシオンに集めたことを書く。ギュムナシオンは運動の場であると同時に、街の人びとが集まる場だった。', S.flaccus, '1世紀の出来事');
        lore(GS, 'where', 60, 66, 'stoneblock', 'この地図について', gymScope, S.vitruvius, '推定');
        talker(GS, 'gymnasiarch', 'ギュムナシアルコス ヘルミアス（創作）', 'pattig', [30, 45],
          '今年のギュムナシオンの世話は私の番だ。若者たちの油を切らすわけにはいかない。',
          [['ギュムナシアルコスって何？', 'ギュムナシオンをあずかる役だ。名誉だが、費用は自分の財布から出る。'],
           ['ここで何を学ぶの？', '体を鍛え、文字と詩と弁論を学ぶ。エクセドラでは哲学者の話も聞ける。']],
          {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#f0ebdf', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#ece3cf'}, head: 'none', props: ['staff']});
        talker(GS, 'ephebe', 'エフェーボスの若者 ディオン（創作）', 'pattig', [34, 28],
          '今日はレスリングの練習。砂の間で体に砂をまぶしてから、中庭に出るんだ。',
          [['なぜ砂をまぶすの？', '油を塗った体は滑るだろう？ 砂をつけると組みやすくなるんだ。'],
           ['冬はどうするの？', '雨の日は屋根のある走路で走る。下がった道だから、歩く人の邪魔にならない。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#e8dcc0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        talker(GS, 'philosopher', 'エクセドラの哲学者 アンモニオス（創作）', 'pattig', [30, 8],
          '若者は体を鍛えたあと、ここへ来て座る。体と魂の両方を鍛えるのが、ギュムナシオンというものだ。',
          [['何を話しているの？', '今日は徳は教えられるかという問いだ。答えはまだ出ていない。'],
           ['誰でも聞けるの？', '静かに座るなら、誰でも。']],
          {sex: 'm', skin: '#d2a47c', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ddd3bd', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['scroll']});
        challenger({
          id: 'gymnasium_trainer', name: '体育教師 ポリュデウケス（創作）', role: 'ギュムナシオンで若者を教えるパイドトリベース（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 22,
          label: '中庭の試問', accolade: '1スタディオンの柱廊', type: '伝承', playerType: '釈義', theme: 'ギュムナシオンの造り',
          look: {sex: 'm', skin: '#a8714c', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#e8dcc0', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['pole']},
          intro: '中庭で組み合う前に、このギュムナシオンの造りを答えてもらおう。',
          stance: 'ギュムナシオンの柱廊、パライストラ、クシュストスの造りを、ストラボンとウィトルウィウスの記述から確かめる。',
          evidence: 'ストラボン『地理書』17.1.10はギュムナシオンの柱廊の長さを、ウィトルウィウス『建築について』5.11はパライストラとクシュストスの造りを伝える。',
          sources: [S.strabo, S.vitruvius],
          questions: [
            {src: 0, q: 'ストラボンによれば、アレクサンドリアのギュムナシオンの柱廊の長さは？', choices: ['1スタディオンより長い', '半スタディオンほど', '10スタディオン'], answer: 0, hint: '約185 mを超えます。',
             explanation: 'ストラボン『地理書』17.1.10によれば、ギュムナシオンは街でいちばん美しい公共の建物で、柱廊は1スタディオンより長い。', label: 'ストラボン『地理書』17.1.10', speech: '走ってみれば、その長さがわかる。'},
            {src: 1, q: 'ウィトルウィウスによれば、パライストラの列柱のうち二重にするのはどの側で、なぜ？', choices: ['南。風に吹かれた雨が奥へ入らないように', '北。冬の日ざしを入れるために', '東。朝日をさえぎるために'], answer: 0, hint: '雨と風に関係があります。',
             explanation: 'ウィトルウィウス『建築について』5.11.1によれば、三方の柱廊は一重、南は二重にする。風に吹かれた雨が奥へ入らないようにするためである。', label: 'ウィトルウィウス『建築について』5.11.1', speech: '雨の日でも、若者は休まない。'},
            {src: 1, q: 'ウィトルウィウスのいうクシュストスとは？', choices: ['真ん中を下げた走路のある、屋根つきの柱廊', '屋根のない円形の競技場', '油を塗る小部屋'], answer: 0, hint: '冬に屋根の下で練習する場所です。',
             explanation: 'ウィトルウィウス『建築について』5.11.3–4によれば、クシュストスは真ん中を1.5ペース下げた走路をもつ屋根つきの柱廊で、競技者が冬に練習し、服を着た人は両わきの通路を歩く。', label: 'ウィトルウィウス『建築について』5.11.3–4', speech: '歩く者と走る者が、ぶつからないようにできている。'}],
          scene: {opening: '砂の中庭の真ん中で、杖を持った男が若者たちに声をかけていた。こちらに気づくと、杖を下ろして近づいてきた。\n\n「見ない顔だな。ここで若者と組むなら、まずこの場所のことを知っておけ。」',
            choices: [{id: 'sand', label: 'なぜ中庭は砂なの？', reply: '投げられても怪我をしないためだ。砂は組み打ちの友だよ。', trust: 1},
              {id: 'long', label: 'この柱廊はどこまで続くの？', reply: '1スタディオンより長い。ストラボンという人も、そう書いたそうだ。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。柱廊の長さ、二重の柱廊、そしてクシュストスのこと。', trust: 1}],
            closing: '答えられたら、中庭で一番組ませてやろう。'}
        }, GS, [22, 30]);
        try { MH_ALEX_PLACES.add(GY); } catch (err) { /* the music keeps its default */ }
        // the hook of the Gymnasium: the city round it, the outer porticoes, the palaestra and its rooms, the planted walks,
        // the xystus with its sunken track, the open walk and the gate (all forms and heights are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[GY] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), ground = St('#d3c6a8'), sand = St('#e6d3a3'), track = St('#c9b48a'), dark = St('#3a2c22'), water = St('#4f8a99');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gableX = (x, z, w, d, y0, rise, c) => {
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const shed = (x0, x1, zw, zc, y0, y1, c) => e.quad([x0, y1, zw], [x1, y1, zw], [x1, y0, zc], [x0, y0, zc], c, M, [(x0 + x1) / 2, Math.min(y0, y1) - 2, (zw + zc) / 2]);   // a lean-to roof from the wall (zw) to the columns (zc)
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .2 * s, 6), 0, 1.6 * s, wood, M); e.prism(xi(x, z, 1.4 * s, 9), 1.4 * s, 3.4 * s, hash(x, z) < .5 ? green : green2, FO); };
          // the city round the Gymnasium (estimate)
          e.quad([-260, -.03, -200], [380, -.03, -200], [380, -.03, 280], [-260, -.03, 280], ground, PL, [58, -5, 36]);
          for (let i = 0; i < 260; i++) {
            const a = hash(i, 31) * 6.283, r = 72 + hash(i, 32) * 130, x = 58 + Math.cos(a) * r * 1.25, z = 36 + Math.sin(a) * r * .8;
            if (z > 70 && z < 84) continue;   // the Canopic street before the gate
            const w = 6 + hash(i, 33) * 14, d = 6 + hash(i, 34) * 12, ht = 4 + hash(i, 35) * 8;
            box(x, 0, z, w, ht, d, hash(i, 36) < .5 ? lime : lime2);
            if (hash(i, 37) < .4) gableX(x, z, w, d, ht, 1.4, tile); else box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          for (let x = -100; x <= 220; x += 6) { col(x, 73.5, 0, 3.6, .24, lime); col(x, 82.5, 0, 3.6, .24, lime); }   // the colonnades of the Canopic street (Achilles Tatius 5.1; estimate)
          // the outer walls of the Gymnasium
          const WH = 4.2;
          box(58, 0, 0, 115, WH, 1, lime2); box(0, 0, 33.5, 1, WH, 68, lime2); box(115, 0, 33.5, 1, WH, 68, lime2);
          box(28, 0, 67, 55, WH, 1, lime2); box(88, 0, 67, 55, WH, 1, lime2);
          for (const x of [55, 61]) box(x, 0, 67.6, 1.4, 6.0, 2.4, lime); box(58, 6, 67.6, 8, .8, 2.6, marble); gableX(58, 67.6, 8, 2.6, 6.8, 1.3, tile);
          for (const x of [56.6, 59.4]) col(x, 68.6, 0, 5.6, .32, marble);
          // the outer double portico on the north
          const CH = 3.6;
          for (let x = 3; x <= 113; x += 2) col(x, 4, 0, CH, .26, lime);
          for (let x = 4; x <= 112; x += 4) col(x, 2.2, 0, CH + .6, .26, lime);
          shed(.5, 114.5, .5, 4.3, CH, CH + .9, roofC);
          // the palaestra: walls, sand, the peristyle, the double portico on the south, the exedrae, the rooms
          box(9.5, 0, 5, 11, WH, 1, lime2); box(36, 0, 5, 38, WH, 1, lime2); box(4, 0, 31, 1, WH, 51, lime2);
          box(55, 0, 17.5, 1, WH, 23, lime2); box(55, 0, 45, 1, WH, 24, lime2);
          box(15.5, 0, 57, 23, WH, 1, lime2); box(43.5, 0, 57, 23, WH, 1, lime2);
          box(29.5, .004, 26.5, 37.6, .012, 29.6, sand, PL);   // the sand of the court
          for (let x = 10; x <= 48; x += 2) { col(x, 11, 0, CH, .26, marble); col(x, 42, 0, CH, .26, marble); col(x, 46, 0, CH, .26, marble); }
          for (let y = 13; y <= 41; y += 2) { col(10, y, 0, CH, .26, marble); col(49, y, 0, CH, .26, marble); }
          shed(4.5, 54.5, 5.5, 11, CH + 1.2, CH, roofC); shed(4.5, 54.5, 49.5, 42, CH + 1.6, CH, roofC);
          e.quad([4.5, CH + 1.1, 5.5], [10, CH, 11], [10, CH, 42], [4.5, CH + 1.1, 49.5], roofC, M, [7, 0, 28]); e.quad([49, CH, 11], [54.5, CH + 1.1, 5.5], [54.5, CH + 1.1, 49.5], [49, CH, 42], roofC, M, [52, 0, 28]);
          for (const [x0, x1, y] of [[26, 33, 6]]) for (let k = 0; k < 2; k++) box((x0 + x1) / 2, k * .35, y + k * .45 - .2, x1 - x0 + 1, .45, .5, k ? lime2 : stone);   // exedra seats
          for (let k = 0; k < 2; k++) { box(5 + k * .45 - .2, k * .35, 27.5, .5, .45, 8, k ? lime2 : stone); box(54 - k * .45 + .2, k * .35, 21.5, .5, .45, 8, k ? lime2 : stone); }
          box(15, 0, 53, 20, 5, 7, lime); box(44.5, 0, 53, 19, 5, 7, lime); box(29.5, 0, 56, 10, 5, 1, lime2); box(25, 0, 53, 1, 5, 7, lime2); box(34, 0, 53, 1, 5, 7, lime2);
          box(29.5, 5, 53, 51, .3, 7.6, lime2);
          for (const [x, w] of [[8.5, 6], [15.5, 6], [21.5, 4]]) box(x, 0, 49.46, 1.2, 2.4, .06, dark, PL);   // the doors of the rooms on the left
          for (const [x] of [[38], [43], [50]]) box(x, 0, 49.46, 1.2, 2.4, .06, dark, PL);                   // and on the right
          for (let k = 0; k < 2; k++) box(29.5, k * .35, 55.3 - k * .45, 8, .45, .5, k ? lime2 : stone);       // the seats of the ephebeum
          e.prism(xi(52, 53, 1.2, 10), 5.3, 6.4, stone, M);   // the dome of the sweating room (estimate)
          // the planted walks: trees, seats, paths
          box(85, .006, 31.5, 57, .012, 2, track, PL); box(85, .006, 31.5, 2, .012, 51, track, PL);
          for (let y = 9; y <= 54; y += 5) for (let x = 60; x <= 110; x += 5) if (y !== 29 && y !== 34 && x !== 85) tree(x, y, .95);
          for (const [x, y] of [[72, 31], [98, 31], [85, 20], [85, 44]]) { box(x, 0, y, 1, .45, 1, stone); }
          box(85, 0, 31.5, 3, .5, 3, stone); e.quad([83.7, .51, 30.2], [86.3, .51, 30.2], [86.3, .51, 32.8], [83.7, .51, 32.8], water, PL, [85, -1, 31.5]);   // a basin (estimate)
          box(84.5, 0, 57.5, 116, .01, .01, stone);
          box(15, 0, 58, 27, WH, 1, lime2); box(57.5, 0, 58, 52, WH, 1, lime2); box(101, 0, 58, 27, WH, 1, lime2);
          // the xystus: a path by the wall, the sunken track (drawn with its two steps), a path by the columns, the columns, the roof
          box(57.5, -.001, 60.5, 113, .01, 2, St('#cfc3a4'), PL);
          for (let k = 0; k < 2; k++) box(57.5, .02 - k * .01, 59.6 + k * .2, 113, .02, .12, stone, PL);
          for (let x = 2; x <= 113; x += 2) col(x, 63, 0, CH + .4, .28, marble);
          shed(.5, 114.5, 58.5, 63.2, CH + 1.5, CH + .4, roofC);
          // the open walk outside the columns
          box(57.5, .006, 65, 113, .012, 3, St('#e2d8c2'), PL);
        };
        // the crowd of the Gymnasium: wrestlers in the court, runners on the track, listeners in the exedrae, walkers (estimates)
        {
          let seed = 83; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038'];
          const athlete = () => ({look: {trim: null, trousers: null, boots: null, armor: null, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['none', 'none', 'short']), tunic: pick(['#e8dcc0', '#d8cdb4']), len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []}});
          const scholar = () => ({look: {trim: null, trousers: null, boots: null, armor: null, sex: 'm', skin: pick(skins), hair: pick(['#4a4038', '#8a8278']), hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: pick(['#efe9da', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'staff'])]}});
          const town = (props) => ({townsfolk: true, look: {sex: 'm', props}});
          const free = (x, y) => GS.grid[y] && GS.grid[y][x] === '.' && !GS.furniture.some(f => f.x === x && f.y === y) && !GS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h, v) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'g' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: v || .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 7; i++) { const x = 15 + Math.round(rnd() * 28), y = 15 + Math.round(rnd() * 22); if (free(x, y) && free(x + 1, y)) { add(athlete(), x, y, x, y, Math.PI / 2); add(athlete(), x + .8, y, x + .8, y, -Math.PI / 2); } }   // pairs of wrestlers
          for (let i = 0; i < 6; i++) { const x0 = 3 + i * 18; if (line(x0, 61, x0 + 14, 61)) add(athlete(), x0, 61, x0 + 14, 61, 0, 1.1); if (line(x0 + 4, 60, x0 + 16, 60)) add(athlete(), x0 + 4, 60, x0 + 16, 60, 0, 1.2); }   // runners on the sunken track
          for (let i = 0; i < 5; i++) { const x0 = 4 + i * 22; if (line(x0, 59, x0 + 8, 59)) add(town([]), x0, 59, x0 + 8, 59); if (line(x0 + 6, 62, x0 + 14, 62)) add(scholar(), x0 + 6, 62, x0 + 14, 62); }   // walkers on the paths
          for (let i = 0; i < 6; i++) { const x = 27 + i, y = 7; if (free(x, y)) add(scholar(), x, y, x, y, 0); }   // in the north exedra
          for (let i = 0; i < 4; i++) { const y = 25 + i * 2; if (free(6, y)) add(scholar(), 6, y, 6, y, Math.PI / 2); if (free(53, 19 + i * 2)) add(athlete(), 53, 19 + i * 2, 53, 19 + i * 2, -Math.PI / 2); }
          for (let i = 0; i < 5; i++) { const x = 27 + i * 1.5, y = 53; if (free(Math.round(x), y)) add(athlete(), x, y, x, y, Math.PI); }   // young men in the ephebeum
          for (let i = 0; i < 8; i++) { const y0 = 8 + i * 6; if (line(62, y0, 62, y0 + 3)) add(scholar(), 62, y0, 62, y0 + 3); }   // in the planted walks
          for (let i = 0; i < 6; i++) { const x0 = 60 + i * 9; if (line(x0, 32, x0 + 5, 32)) add(town([]), x0, 32, x0 + 5, 32); }
          for (let i = 0; i < 6; i++) { const x0 = 6 + i * 18; if (line(x0, 2, x0 + 10, 2)) add(town([]), x0, 2, x0 + 10, 2); }   // in the north portico
          GS.crowd = crowd;
        }
        // ---- 2026-12-12 (13): the theatre above the royal harbour, walked at 1.85 m a tile. Strabo 17.1.9: the theatre lies
        // above the artificial (royal) harbour, then comes the Poseidium. Caesar, Civil War 3.112: a theatre was joined to the
        // part of the palace where he lodged; it served as a citadel and had approaches to the harbour and the docks. No trace
        // of it has been found, so its form follows the Greek theatre of Vitruvius 5.7 (three squares in the circle, a larger
        // orchestra, a stage of 10-12 feet where the actors play, the others in the orchestra) and his rule for the seats
        // (5.6.3: 20-22 inches high, 2-2.5 feet deep). Dio Chrysostom, Discourse 32 (to the Alexandrians), tells how the city
        // behaved in its theatre. The size, the number of rows, the stage building and the view of the harbour are estimates.
        S.caesarbc = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Civil_Wars/3D*.html', title: 'Caesar, Civil Wars 3.112 (LacusCurtius, Loeb translation 1914)'};
        S.dio32 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Dio_Chrysostom/Discourses/32*.html', title: 'Dio Chrysostom, Discourse 32, To the People of Alexandria (LacusCurtius, Loeb translation 1940)'};
        const TH = 'alexandria_theatre', TW = 75, THH = 45, OX = 37, OZ = 12;
        const thScope = '劇場の跡は見つかっていません。ストラボン17.1.9（王の人工の港の上に劇場）とカエサル『内乱記』3.112（宿舎とした王宮の一部に劇場がつながり、城塞の役をし、港と船渠へ通じていた）で場所を、ウィトルウィウス『建築について』5.6–5.7のギリシア式の劇場で形を推定した図です（1マス1.85 m、観客席の直径約111 m）。大きさ、段の数、通路、舞台の建物の高さと飾り、北の海と島の見え方はすべて推定です。';
        const tg = (() => {
          const g = []; for (let y = 0; y < THH; y++) g.push(Array(TW).fill('L'));
          for (let y = 0; y < THH; y++) for (let x = 0; x < TW; x++) {
            const dx = x - OX, dz = y - OZ, r = Math.hypot(dx, dz);
            if (r <= 6.5 && y >= 9) g[y][x] = '.';                                 // the orchestra (the stage stands north of it)
            if (y >= 9 && y <= 11 && x >= 2 && x <= 72) g[y][x] = '.';             // the passages (parodoi) on both sides and the front of the stage
            if (y >= 2 && y <= 8 && (x <= 12 || x >= 62) && x >= 2 && x <= 72) g[y][x] = '.';   // beside the stage building
          }
          return g.map(r => r.join(''));
        })();
        const TS = {id: TH, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'theatre', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: '劇場 — 王の港の上の観客席', shortTitle: '劇場 — 王の港の上の観客席', sub: 'ウィトルウィウスのギリシア式劇場にもとづく推定図（1マス1.85 m）', badgeType: '劇場', theme: city.theme,
          grid: tg, spawn: {x: 4, y: 11}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .85, camDist: 18,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dcd3bf', floor2: '#d0c7b1'}, districtDoors: [], crowdR: 34, crowdMax: 40,
          hint: '西の通路（パロドス）から入ると、円い踊り場（オルケーストラ）の向こうに南へ高くせり上がる観客席、北に舞台と舞台の建物があります。観客席には上がれません。西の通路の端から街の全図へ出られます。',
          siteScope: thScope, historyNote: thScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[TH] = TS;
        for (const y of [9, 10, 11]) TS.districtDoors.push({x: 2, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '通路を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === TH); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, TH, '劇場', '劇場の通路へ入る', [4, 11], [MON.theatre[0] - 1, MON.theatre[1] + 1]);
        rec3(MON.theatre[0] - 1, MON.theatre[3] + 2, 'theatre', '王の港の上の劇場', 'ストラボン『地理書』17.1.9によれば、王の人工の港の上に劇場があり、その先にポセイディオンが続く。カエサル『内乱記』3.112によれば、カエサルが宿舎とした王宮の一部には劇場がつながっていて、城塞の役をし、港と船渠へ通じていた。跡は見つかっていないので、全図の位置と形は推定。通路から中に入れる。', S.strabo, '前1世紀の記述');
        // records
        lore(TS, 'place', 6, 10, 'stoneblock', '王の港の上の劇場', 'ストラボン『地理書』17.1.9によれば、王の人工の港の上に劇場があり、その先にポセイディオン（エンポリオンから突き出た岬で、ポセイドンの神殿がある）が続く。人工の港は奥の王宮の下にある、人目につかない王の私有の港。この地図では北に海を描いたが、港との距離と高さの差は推定。', S.strabo, '前1世紀末の記述');
        lore(TS, 'citadel', 8, 4, 'stoneblock', 'カエサルの城塞', 'カエサル『内乱記』3.112によれば、前48年、カエサルがはじめに宿舎とした王宮の小さな一部には劇場がつながっていて、その家は城塞の役をし、港と船渠へ通じる道があった。カエサルはその後の数日でここを固め、敵に対する壁とした。', S.caesarbc, '前48年の出来事');
        lore(TS, 'plan', 30, 9, 'stoneblock', 'ギリシア式の劇場の描き方', 'ウィトルウィウス『建築について』5.7.1によれば、ギリシアの劇場は、円の中に三つの正方形を描いて形を決める。ラテン式より踊り場（オルケーストラ）が大きく、舞台の背景が奥に下がる。この地図の踊り場（直径約24 m）と観客席（直径約111 m）の大きさは推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'logeion', 44, 9, 'stoneblock', '舞台（ロゲイオン）', 'ウィトルウィウス『建築について』5.7.2によれば、ギリシアの舞台はロゲイオンと呼ばれ、ラテン式より奥行きが狭く、高さは10フィート（約3 m）より低くなく12フィート（約3.6 m）より高くない。悲劇と喜劇の役者は舞台の上で、そのほかの者は踊り場で演じる。この地図の舞台の建物の高さと柱の飾りは推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'seats', 31, 11, 'stoneblock', '観客席の段', 'ウィトルウィウス『建築について』5.6.3（グウィルトの英訳）によれば、観客席の段の高さは20インチより低くなく22インチより高くなく、奥行きは2フィートより浅くなく2.5フィートより深くない。5.6.4は、いちばん上の柱廊の屋根を舞台の建物の上端と同じ高さにすれば声がよく届くと書く。この地図の段の数（約50段）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'audience', 41, 10, 'stoneblock', 'アレクサンドリアの観客', 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』（第32弁論、1〜2世紀）41–42によれば、アレクサンドリアの人びとはほかの場では分別があるのに、劇場と競技場に入ると正気を失い、叫び、自分を抑えられなくなり、その熱は何日も街に残る。55は、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは歌で、それも初めから狂ったようになると書く。ディオンの非難の弁論である点に注意。', S.dio32, '1〜2世紀の記述');
        lore(TS, 'kitharode', 66, 10, 'stoneblock', '竪琴弾きへの熱狂', 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』60–62によれば、群衆は竪琴弾きにひどく入れ込み、演じる者たちは観客を荒々しくし教養に無感覚にしてしまった。68は、この街では弁論家やソフィスト、医者までが歌うようになったと書く。', S.dio32, '1〜2世紀の記述');
        lore(TS, 'where', 64, 4, 'stoneblock', 'この地図について', thScope, S.strabo, '推定');
        talker(TS, 'kitharode_young', '竪琴を抱えた若い歌い手 テオドロス（創作）', 'pattig', [33, 11],
          '今夜はここで歌う。この街の客は、気に入れば一晩じゅう叫び、気に入らなければ容赦なく野次を飛ばす。',
          [['どんな歌を歌うの？', '神々の話を竪琴に乗せて。でも客がいちばん喜ぶのは、新しい節回しさ。'],
           ['怖くないの？', '怖いさ。でも、ここで喝采をもらえたら、ローマでだって歌える。']],
          {sex: 'm', skin: '#d2a47c', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#a8452f', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#c9a227'}, head: 'none', props: []});
        talker(TS, 'fan', '劇場通いの靴屋 ピロクセノス（創作）', 'pattig', [52, 11],
          '昨日の竪琴弾きはひどかった！ でも三日前のは……あの歌がまだ耳から離れないんだ。',
          [['毎日来るの？', '店を閉めてでも来るさ。女房には怒られるがね。'],
           ['ここで何が一番好き？', '歌だよ。酒なんかより、ずっと酔える。']],
          {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: []});
        talker(TS, 'usher', '劇場の番人 ホルス（創作）', 'pattig', [5, 6],
          '観客席へは、この通路から上がるんだ。祭りの日は朝から満席さ。',
          [['舞台の向こうは？', '王の港だ。昔はここが王宮の一部だったと年寄りは言う。'],
           ['ここで戦があったの？', 'ずっと昔、ローマのカエサルがここに立てこもったそうだ。劇場が城になったのさ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#cfc3a8', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['staff']});
        challenger({
          id: 'theatre_kitharode', name: '名高い竪琴弾き アポロファネス（創作）', role: 'アレクサンドリアの劇場で喝采を集める竪琴弾き（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 22,
          label: '舞台の試問', accolade: '王の港の劇場', type: '伝承', playerType: '釈義', theme: 'アレクサンドリアの劇場と観客',
          look: {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'short', tunic: '#7a3b6a', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#c9a227'}, head: 'none', props: []},
          intro: '私の舞台に上がりたいのか。ならば、この劇場と客のことを答えてみなさい。',
          stance: 'アレクサンドリアの劇場の場所と形、そしてその観客を、カエサル・ウィトルウィウス・ディオン・クリュソストモスの記述から確かめる。',
          evidence: 'カエサル『内乱記』3.112は王宮につながる劇場を、ウィトルウィウス『建築について』5.7はギリシア式の舞台を、ディオン・クリュソストモス『アレクサンドリアの人びとへ』はこの街の観客を伝える。',
          sources: [S.dio32, S.caesarbc, S.vitruvius],
          questions: [
            {src: 0, q: 'ディオン・クリュソストモスによれば、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは何で狂ったようになる？', choices: ['歌', '賭け事', '戦の知らせ'], answer: 0, hint: '竪琴弾きが関係します。',
             explanation: 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』55によれば、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは歌で、それも初めから狂ったようになる。', label: 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』55', speech: 'だから私は歌うのだよ。'},
            {src: 1, q: 'カエサル『内乱記』によれば、王宮につながる劇場は、アレクサンドリアの戦いで何の役をした？', choices: ['城塞', '穀物の倉', '船を造る場'], answer: 0, hint: '敵に対する壁になりました。',
             explanation: 'カエサル『内乱記』3.112によれば、カエサルが宿舎とした王宮の一部につながる劇場と家は城塞の役をし、港と船渠へ通じていた。', label: 'カエサル『内乱記』3.112', speech: '歌の場も、戦となれば砦になる。'},
            {src: 2, q: 'ウィトルウィウスによれば、ギリシアの舞台（ロゲイオン）の高さは？', choices: ['10〜12フィート（約3〜3.6 m）', '2〜3フィート（1 mに満たない）', '30フィート（約9 m）'], answer: 0, hint: '人の背丈のおよそ2倍です。',
             explanation: 'ウィトルウィウス『建築について』5.7.2によれば、ギリシアの舞台は10フィートより低くなく12フィートより高くない。悲劇と喜劇の役者は舞台の上で演じる。', label: 'ウィトルウィウス『建築について』5.7.2', speech: 'あの高さから歌えば、最上段まで届く。'}],
          scene: {opening: '踊り場の真ん中で、紫の衣の男が竪琴の弦を合わせていた。顔を上げると、にやりと笑った。\n\n「客かね、それとも挑む者かね。この劇場では、答えられない者に喝采はない。」',
            choices: [{id: 'crowd', label: 'ここの客はどんな人たち？', reply: '歌に酔う人たちだ。気に入れば神のように崇め、外れれば野次の嵐だ。', trust: 1},
              {id: 'war', label: 'ここで戦があったって本当？', reply: 'カエサルがこの劇場を城にしたと、彼自身が書いている。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。客の酔い方、劇場が城になった話、そして舞台の高さ。', trust: 1}],
            closing: '答えられたら、今夜の舞台の袖を貸そう。'}
        }, TS, [37, 16]);
        try { MH_ALEX_PLACES.add(TH); } catch (err) { /* the music keeps its default */ }
        // the hook of the theatre: the sea and the royal harbour to the north, the stage building, the orchestra, the cavea
        // rising to the south in rows after Vitruvius' measures, the stairs and the walk round the top, the city behind
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[TH] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), stone2 = St('#cbb995'), tile = St('#b98b62'), roofC = St('#cdb894');
          const sea = St('#2f6f8f'), ground = St('#d3c6a8'), dark = St('#3a2c22'), green = St('#5f7a3e'), wood = St('#7a5a3a'), red = St('#a5726a');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          // the sea and the royal harbour to the north (with an island and a palace across the water; estimate), the city to the south
          e.quad([-300, -.25, -500], [380, -.25, -500], [380, -.25, -3], [-300, -.25, -3], sea, PL, [37, -5, -200]);
          e.quad([-300, -.03, -3], [380, -.03, -3], [380, -.03, 300], [-300, -.03, 300], ground, PL, [37, -5, 80]);
          box(37, -.25, -2, 140, .3, 2, stone);   // the quay below
          box(110, 0, -60, 40, 1.2, 24, stone); box(110, 1.2, -60, 22, 6, 12, lime); box(110, 7.2, -60, 23, .4, 13, marble);   // an island palace (Antirrhodos; estimate)
          for (let i = 0; i < 160; i++) {
            const a = .2 + hash(i, 41) * 2.74, r = 50 + hash(i, 42) * 120, x = 37 + Math.cos(a) * r * 1.3, z = 12 + Math.sin(a) * r;
            const w = 6 + hash(i, 43) * 14, d = 6 + hash(i, 44) * 12, ht = 4 + hash(i, 45) * 8;
            box(x, 0, z, w, ht, d, hash(i, 46) < .5 ? lime : lime2); box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          // the cavea: rows 0.41 tiles deep (Vitruvius: 2-2.5 feet) and 0.28 tiles high (20-22 inches), a passage half way,
          // stairs between the wedges, a walk with a portico at the top (5.6.4)
          const R0 = 7, R1 = 30, DZ0 = 18, DZ1 = 19.2, D = .41, RISE = .28, N = 48;
          const P = (a, r, y) => [OX + Math.cos(a) * r, y, OZ + Math.sin(a) * r];
          const A0 = 0, A1 = Math.PI;   // a half circle (the Greek plan of Vitruvius runs a little beyond it; kept to a half for the passages)
          const stairs = [];
          for (let k = 1; k < 8; k++) stairs.push(A0 + (A1 - A0) * k / 8);
          let y = 0, rr = R0, row = 0;
          while (rr < R1) {
            const ring = rr >= DZ0 && rr < DZ1, r2 = ring ? DZ1 : rr + D, y2 = ring ? y : y + RISE;
            for (let i = 0; i < N; i++) {
              const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2;
              e.quad(P(a0, rr, y2), P(a1, rr, y2), P(a1, r2, y2), P(a0, r2, y2), ring ? stone2 : (row % 2 ? stone : lime2), M, [OX, -5, OZ]);
              if (!ring) e.quad(P(a0, rr, y), P(a1, rr, y), P(a1, rr, y2), P(a0, rr, y2), lime2, M, P(am, rr - 3, y));
            }
            if (!ring) { for (const a of stairs) { const s0 = a - .006, s1 = a + .006; e.quad(P(s0, rr, y2 + .01), P(s1, rr, y2 + .01), P(s1, r2, y2 + .01), P(s0, r2, y2 + .01), St('#bfae8a'), M, [OX, -5, OZ]); } row++; }
            if (ring) { for (let i = 0; i < N; i++) { const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2; e.quad(P(a0, DZ1, y), P(a1, DZ1, y), P(a1, DZ1, y + 1.2), P(a0, DZ1, y + 1.2), lime, M, P(am, DZ1 - 3, y)); } y += 1.2; }
            y = ring ? y : y2; rr = r2;
          }
          const YT = y;   // the top of the seats
          for (let i = 0; i < N; i++) {   // the outer wall from the ground to the top, and the walk with its portico
            const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2;
            e.quad(P(a0, R1 + 2.2, 0), P(a1, R1 + 2.2, 0), P(a1, R1 + 2.2, YT + 4.4), P(a0, R1 + 2.2, YT + 4.4), lime2, M, P(am, R1 + 6, YT / 2));
            e.quad(P(a0, R1, YT), P(a1, R1, YT), P(a1, R1 + 2.2, YT), P(a0, R1 + 2.2, YT), stone2, M, [OX, -5, OZ]);
            e.quad(P(a0, R1 - .2, YT + 3.4), P(a1, R1 - .2, YT + 3.4), P(a1, R1 + 2.3, YT + 4.4), P(a0, R1 + 2.3, YT + 4.4), roofC, M, [OX, YT - 3, OZ]);
            if (i % 2 === 0) { const [cx, , cz] = P(a0, R1 + .2, 0); col(cx, cz, YT, 3.4, .22, marble); }
            for (let k = 0; k < 3; k++) { const [wx, , wz] = P(am, R1 + 2.25, 0); box(wx, 1.2 + k * (YT / 3), wz, .9, 1.4, .1, dark, PL); }   // openings in the outer wall (estimate)
          }
          for (const s of [-1, 1]) {   // the end walls of the cavea (analemmata) beside the passages
            const a = s < 0 ? A1 : A0, [x0, , z0] = P(a, R0, 0), [x1, , z1] = P(a, R1 + 2.2, 0);
            e.quad([x0, 0, z0], [x1, 0, z1], [x1, YT + 4.4, z1], [x0, .4, z0], lime2, M, [OX, 5, OZ - 20]);
          }
          // the orchestra, with an altar (thymele) in the middle (estimate)
          e.prism(xi(OX, OZ, 6.4, 32), .005, .012, St('#d8caa8'), PL);
          box(OX, 0, OZ + 1.5, .6, .6, .6, marble); box(OX, .6, OZ + 1.5, .75, .08, .75, lime2);
          // the stage (logeion) 1.8 tiles high (Vitruvius 10-12 feet) and the stage building of two storeys with columns
          box(OX, 0, 7.6, 42, 1.8, 2.2, stone); box(OX, 1.8, 7.6, 42.4, .12, 2.4, marble);
          for (let k = 0; k < 15; k++) col(OX - 20 + k * (40 / 14), 6.7, 0, 1.8, .18, marble);   // the columns of the proskenion
          box(OX, 0, 4, 48, 9, 4.6, lime); box(OX, 9, 4, 48.6, .5, 5.2, lime2);
          for (let k = 0; k < 11; k++) { col(OX - 20 + k * 4, 6.45, 1.92, 3.4, .22, marble); col(OX - 20 + k * 4, 6.45, 5.5, 3.1, .2, marble); }
          box(OX, 5.32, 6.5, 42, .3, .9, marble);
          for (const dx of [-12, 0, 12]) box(OX + dx, 1.92, 6.32, 2.4, 3.2, .06, dark, PL);   // the three doors of the stage front
          for (const s of [-1, 1]) { box(OX + s * 26, 0, 4.8, 5, 7, 6, lime); box(OX + s * 26, 7, 4.8, 5.4, .4, 6.4, lime2); }   // the side wings (paraskenia)
          // painted panels on the stage front (estimate)
          for (let k = 0; k < 6; k++) box(OX - 15 + k * 6, 2.4, 6.31, 2.6, 2.2, .04, k % 2 ? red : St('#4f6f8f'), PL);
        };
        // the crowd of the theatre: people coming in by the passages, musicians and dancers in the orchestra (estimates)
        {
          let seed = 97; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}});
          const free = (x, y) => TS.grid[y] && TS.grid[y][x] === '.' && !TS.furniture.some(f => f.x === x && f.y === y) && !TS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h, v) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 't' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: v || .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 8; i++) { const x0 = 4 + i * 3; if (line(x0, 9 + (i % 3), x0 + 2, 9 + (i % 3))) add(town([]), x0, 9 + (i % 3), x0 + 2, 9 + (i % 3)); }
          for (let i = 0; i < 8; i++) { const x0 = 46 + i * 3; if (line(x0, 9 + (i % 3), x0 + 2, 9 + (i % 3))) add(town([]), x0, 9 + (i % 3), x0 + 2, 9 + (i % 3)); }
          for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, x = OX + Math.cos(a) * 3.2, z = OZ + 1 + Math.sin(a) * 2.6; if (free(Math.round(x), Math.round(z))) add(town([]), x, z, x, z, a + Math.PI / 2, .2); }   // dancers in the orchestra
          TS.crowd = crowd;
        }
        // ===== The rooms of books (2026-12-12 (14)): the reading room of the "Great Library" (library_alexandria) and the
        // seven rooms behind it now open from a door in the north-east corner of the Museum's precinct, not from the edge of
        // the palace quarter. Where the Library stood is not known; this placement is an estimate (see libScope).
        S.aristeas = {url: 'https://topostext.org/work/565', title: 'Letter of Aristeas 9–10 (Andrews translation 1913, ToposText)'};
        S.strabo13 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/13A3*.html', title: 'Strabo, Geography 13.1.54 (LacusCurtius, Loeb translation)'};
        S.plutcaes = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Caesar*.html', title: 'Plutarch, Life of Caesar 49.6 (LacusCurtius, Loeb translation)'};
        S.gellius = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/7*.html', title: 'Aulus Gellius, Attic Nights 7.17.3 (LacusCurtius, Loeb translation)'};
        S.suetcl = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Claudius*.html', title: 'Suetonius, Life of Claudius 42.2 (LacusCurtius, Loeb translation)'};
        S.encrom = {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_romana/greece/paganism/library.html', title: 'J. Grout, Encyclopaedia Romana, “The Great Library of Alexandria”'};
        S.vitr6 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/6*.html', title: 'Vitruvius, On Architecture 6.4.1 (LacusCurtius, Gwilt translation)'};
        const LB = INTERIOR_ZONES.library_alexandria;
        const libScope = 'この閲覧室と奥の部屋の並び・家具・人物・依頼は創作です。図書館がムセイオンの中の蔵書だったのか、別の建物だったのかはわかっていません（ペルガモンの図書館の遺構からは、ムセイオンの一部だったとも考えられます）。この地図では、ムセイオンの神域の北東の壁の奥に置きました。3世紀の書庫の場所・建物・蔵書を伝える同時代の史料は見つかっていません。';
        if (LB) {
          Object.assign(LB, {siteScope: libScope, historyNote: libScope, loreKind: '大図書館の記録', siteArtwork: null, loreNext: '館内を歩き、ほかの記録と照らし合わせましょう。'});
          lore(LB, 'aristeas', 5, 1, 'scrolls', '王の書庫の二十万巻', 'アリステアスの手紙9–10（前2世紀ごろ、アレクサンドリアのユダヤ人が書いたとされる。プトレマイオス2世の時代の目撃談の形をとるが、後の時代の作）によれば、王の図書館の長ファレロンのデメトリオスは、世界じゅうの書物を集めるために莫大な資金を受け、買い取りと書き写しで集めた。王に書物の数を問われると、二十万巻を超え、まもなく五十万巻にすると答えた。この数を確かめる手立てはない。', S.aristeas, '前3世紀前半を描く前2世紀ごろの作');
          lore(LB, 'aristotle', 10, 1, 'shelf', 'アリストテレスの教え', 'ストラボン『地理書』13.1.54によれば、アリストテレスは書物を集めた最初の人で、エジプトの王たちに図書館の並べ方を教えた。アリストテレスの書物はテオフラストスからネレウスに渡り、スケプシスでその子孫が地下に隠したという。', S.strabo13, '前1世紀末の記述');
          lore(LB, 'fire', 1, 3, 'scrolls', 'カエサルの戦争の火', 'プルタルコス『カエサル伝』49.6によれば、前48年、カエサルは船を奪われそうになって火を放ち、その火が造船所から広がって大図書館を焼いた。ローブ版の注は、焼けたのは図書館の一部だけだったろうとする。カッシウス・ディオ42.38.2（3世紀初め）も、造船所や穀物の倉などとともに、数が多くすぐれていたという書物が焼けたと伝える。', S.plutcaes, '前48年の出来事（後1〜3世紀の記述）');
          lore(LB, 'number', 14, 4, 'shelf', '焼けた書物の数', 'アウルス・ゲリウス『アッティカの夜』7.17.3（2世紀）によれば、プトレマイオス家の王たちのもとでおよそ70万巻が集められたり書かれたりしたが、最初のアレクサンドリア戦争で、命令によらず、援軍の兵士たちの手で偶然すべて焼けた。セネカ『心の平静について』9.5は、焼けた書物を4万巻とする。古代の数は書き手ごとに大きく違う。', S.gellius, '前48年の出来事（後1〜2世紀の記述）');
          lore(LB, 'claudius', 4, 9, 'scrolls', 'クラウディウスの新しいムセイオン', 'スエトニウス『クラウディウス伝』42.2によれば、クラウディウス帝（在位41〜54年）はギリシア語でエトルリアの歴史20巻とカルタゴの歴史8巻を書き、そのためにアレクサンドリアの古いムセイオンに、帝の名をもつ新しいムセイオンが加えられた。毎年、一方のムセイオンではエトルリアの歴史が、もう一方ではカルタゴの歴史が、朗読者が交代で初めから終わりまで読み上げられた。新しいムセイオンの場所と形はわからない。', S.suetcl, '後1世紀中ごろ');
          lore(LB, 'where', 11, 9, 'shelf', '図書館はどこにあったか', 'J. グラウトの『エンキュクロペディア・ロマーナ』は、図書館がムセイオンの中の蔵書だったのか、別の建物だったのかはわからないとし、ペルガモンの図書館の遺構からはムセイオンの一部だったとも考えられるとする。12世紀のツェツェスは、王宮地区の中に40万巻の混ざった巻物と9万巻の単独の巻物、外のセラペイオンに4万2800巻があったと書くが、こうした数は疑われている。この閲覧室を神域の北東の壁の奥に置いたのは推定。', S.encrom, '現代の研究と12世紀の記述');
        }
        // the door from the precinct: a record, a porter and the keeper of the books
        lore(MC, 'east', 52, 5, 'stoneblock', '東を向く書物の部屋', 'ウィトルウィウス『建築について』6.4.1によれば、寝室と図書館は朝の光を要するので東に向けるのがよい。東向きなら書物は傷まず、南や西に向いた部屋では虫と湿気で傷み、湿った風が書物をかびさせる。この地図の書物の建物は東の壁に窓を並べたが、形と大きさは推定。', S.vitr6, '前1世紀末の記述');
        talker(MC, 'porter', '書物の箱を運ぶ荷運び パエシス（創作）', 'pattig', [42, 5],
          '港から書物の箱が届いた。まず倉に入れて、それから中の部屋へ運ぶんだ。',
          [['どこから来た書物？', '海の向こうからさ。船で着いた書物は、いったん倉に預けると聞いている。'],
           ['重いの？', '巻物は軽いが、箱に詰めればそれなりだ。湿気に当てると先生方に叱られる。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#bfae8a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        challenger({
          id: 'library_keeper', name: '大図書館の書物番 ヘルモドロス（創作）', role: 'ムセイオンの書物の部屋を預かる書物番（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 23,
          label: '書庫の試問', accolade: '王の書庫', type: '伝承', playerType: '釈義', theme: 'アレクサンドリアの図書館の歴史',
          look: {sex: 'm', skin: '#c99a72', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ece6d6', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#d8cfb8'}, head: 'none', props: ['scroll']},
          intro: '書物の部屋に入りたいのか。ならば、この書庫の歴史を少し答えてもらおう。',
          stance: 'アレクサンドリアの図書館の始まりと、火と、ローマの皇帝との関わりを、アリステアスの手紙・プルタルコス・スエトニウスから確かめる。',
          evidence: 'アリステアスの手紙9–10は王の図書館の長デメトリオスと書物の数を、プルタルコス『カエサル伝』49.6は前48年の火を、スエトニウス『クラウディウス伝』42.2はクラウディウス帝の新しいムセイオンを伝える。',
          sources: [S.aristeas, S.plutcaes, S.suetcl],
          questions: [
            {src: 0, q: 'アリステアスの手紙によれば、王に書物の数を問われたデメトリオスは何と答えた？', choices: ['二十万巻を超える', '二万巻ほど', '百万巻を超える'], answer: 0, hint: 'まもなく五十万巻にすると約束しました。',
             explanation: 'アリステアスの手紙9–10によれば、デメトリオスは二十万巻を超えると答え、まもなく五十万巻にすると約束した。前2世紀ごろの作で、この数を確かめる手立てはない。', label: 'アリステアスの手紙9–10', speech: '数を誇るより、一巻ずつ確かめるほうが難しい。'},
            {src: 1, q: 'プルタルコスによれば、前48年に大図書館を焼いた火は、どこから広がった？', choices: ['造船所', '劇場', 'セラペイオン'], answer: 0, hint: 'カエサルが船を奪われまいとして放った火です。',
             explanation: 'プルタルコス『カエサル伝』49.6によれば、カエサルが放った火は造船所から広がり、大図書館を焼いた。ローブ版の注は、焼けたのは一部だけだったろうとする。', label: 'プルタルコス『カエサル伝』49.6', speech: '火は、書物にとっていちばんの敵だ。'},
            {src: 2, q: 'スエトニウスによれば、クラウディウス帝の名をもつ新しいムセイオンで、毎年読み上げられたのは？', choices: ['クラウディウス自身が書いたエトルリアの歴史とカルタゴの歴史', 'ホメロスの二つの叙事詩', 'アウグストゥスの業績録'], answer: 0, hint: '帝自身がギリシア語で書いたものです。',
             explanation: 'スエトニウス『クラウディウス伝』42.2によれば、毎年、一方のムセイオンではクラウディウスのエトルリアの歴史が、もう一方ではカルタゴの歴史が、朗読者が交代で初めから終わりまで読み上げられた。', label: 'スエトニウス『クラウディウス伝』42.2', speech: '皇帝の書いた本でも、読み手は交代で読んだのだ。'}],
          scene: {opening: '書物の部屋の扉の前で、白い衣の男が蝋板に何かを書きつけていた。目を上げると、扉の前に立った。\n\n「書物を見たいなら、まずこの書庫がどう生まれ、どう焼けたかを知っておくことだ。」',
            choices: [{id: 'count', label: 'ここには何巻あるの？', reply: '数を言うのは易しいが、確かめるのは難しい。昔の書き手は二十万とも七十万とも書いている。', trust: 2},
              {id: 'fire', label: '図書館は焼けたんじゃないの？', reply: 'カエサルの戦のときに火が出たと、多くの書き手が伝えている。どれだけ焼けたかは、書き手ごとに違う。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。書物の数、火の出どころ、そして皇帝の新しいムセイオン。', trust: 1}],
            closing: '答えられたら、扉を開けよう。'}
        }, MC, [49, 5]);
        // After the quarters are built: the reading room opens onto the precinct. The edge door of the palace quarter
        // (a special door that opened the room through enterInterior) becomes an ordinary door into the same room, and
        // whoever leaves the reading room comes out in front of its door in the precinct.
        window.mhLibraryLate = () => {
          const L = INTERIOR_ZONES.library_alexandria; if (!L || L.__inMuseum) return; L.__inMuseum = true;
          const front = {x: 46, y: 4};
          L.parentZone = MZ; L.libraryParent = MZ; L.exits = L.exits || {}; L.exits.down = {target: MZ, ...front};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === MC || Z === L || !(Z.specialDoors || []).some(d => d.target === L.id)) continue;
            for (const d of Z.specialDoors.filter(q => q.target === L.id))
              (Z.districtDoors = Z.districtDoors || []).push({x: d.x, y: d.y, target: L.id, title: d.title, label: d.label, spawn: {x: 8, y: 9}, edgeSide: d.edgeSide, edgeGate: d.edgeGate});
            Z.specialDoors = Z.specialDoors.filter(q => q.target !== L.id);
          }
          const prevT = typeof prepareInteriorTransition === 'function' ? prepareInteriorTransition : null;
          if (prevT && !prevT.__mhLibrary) {
            const f = function (target) { const r = prevT.apply(this, arguments);
              if (target && target.id === L.id) { state.interiorReturn = {cityId: MZ, ...front, dir: 'down'}; L.exits.down = {target: MZ, ...front}; }
              return r; };
            f.__mhLibrary = true; prepareInteriorTransition = f;
          }
        };
        // ===== 2026-12-12 (15): Rhakotis, the old quarter below the hill of the Serapeum, walked at 1.85 m a tile. Strabo 17.1.6:
        // the earlier kings of Egypt, who disliked seafarers and above all Greeks, set a guard over the harbour region and gave
        // it Rhacotis to live in, "that part of the city of the Alexandrians which lies above the ship-houses, but was at that
        // time a village", with the land round about given to herdsmen. Tacitus, Histories 4.84: the temple of Serapis was built
        // in the quarter called Rhacotis, where an older shrine of Serapis and Isis had stood. The Satrap Stela (311 BC, Ritner's
        // translation): Ptolemy made his residence at the Fortress of King Alexander, "whose former name was Rakotis", on the
        // shore of the great green sea of the Greeks. Pleiades: ⲣⲁⲕⲟⲧⲉ, the standard Coptic name of Alexandria in Late Antiquity.
        // Nothing of the quarter's streets and houses has been found: the plan, the houses, the market and the shrine are
        // estimates; the great column on the hill (late 3rd century) is later than the journey and is not drawn.
        S.satrap = {url: 'https://www.attalus.org/egypt/lagides.html', title: 'The Satrap Stela, Cairo CG 22182 (311 BC), translated by R. K. Ritner (attalus.org)'};
        S.pleiades = {url: 'https://pleiades.stoa.org/places/727070/rakote', title: 'Pleiades, “Rakote” (ⲣⲁⲕⲟⲧⲉ), a name of Alexandria'};
        S.wrhak = {url: 'https://en.wikipedia.org/wiki/Rhacotis', title: 'Wikipedia, “Rhacotis” (on r-ꜥ-qd(y)t, M. Chauveau and J. Baines)'};
        const RK = 'alexandria_rhakotis', RW = 64, RH = 50;
        const rkScope = 'ラコティスの通りと家並みは見つかっていません（いまのアレクサンドリアの街の下にあります）。ストラボン『地理書』17.1.6（船渠の上手の市街）、タキトゥス『同時代史』4.84（セラペイオンの建つ地区）、ボッティの1898年の図（セラペイオンの丘のまわり）をもとにした推定図です。通りの幅と向き、家の高さと間取り、市場と祠と水槽の場所はすべて推定。丘の上の大柱（いわゆる「ポンペイウスの柱」）は3世紀末のもので、旅の時代より後なので描いていません。';
        const rkSpecial = new Set();
        const rkGrid = (() => {
          const g = []; for (let y = 0; y < RH; y++) g.push(Array(RW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(0, 20, 63, 23, '.');                                     // the long street, from the city (east) to the west gate
          fill(12, 2, 13, 47, '.'); fill(28, 2, 29, 47, '.'); fill(46, 2, 47, 39, '.');   // three lanes from north to south
          fill(14, 24, 27, 34, '.');                                    // the market
          fill(30, 6, 40, 12, '.');                                     // the little square of the street shrine
          fill(14, 10, 27, 11, '.'); fill(30, 30, 45, 31, '.'); fill(48, 12, 61, 13, '.'); fill(2, 32, 11, 33, '.');   // alleys
          fill(36, 40, 57, 47, '.'); fill(44, 48, 49, 49, '.');         // the foot of the hill and the first steps up to the Serapeum
          for (const [x, y] of [[16, 25], [19, 25], [22, 25], [25, 25], [16, 34], [19, 34], [22, 34], [25, 34]]) { set(x, y, 'L'); rkSpecial.add(x + ',' + y); }   // stalls
          for (const [x, y] of [[20, 29], [21, 29], [20, 30], [21, 30], [35, 6], [35, 9]]) { set(x, y, 'L'); rkSpecial.add(x + ',' + y); }   // the cistern, the shrine, its altar
          return g.map(r => r.join(''));
        })();
        const RZ = {id: RK, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ラコティス — セラペイオンの丘の下の古い街', shortTitle: 'ラコティス — セラペイオンの丘の下の古い街', sub: '史料とボッティの図にもとづく推定図（1マス1.85 m）', badgeType: 'ラコティス', theme: city.theme,
          grid: rkGrid, spawn: {x: 62, y: 21}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#dccaa6', wall2: '#cfba92', band: '#8a6e4a', floor: '#cdbd9c', floor2: '#c3b18e'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '東の端から入ると、西へまっすぐの通りが街を貫きます。通りの南に市場、北に街角の祠、南の丘のふもとに広場があり、広場の奥の階段を上るとセラペイオンです。東の端から街の全図へ、西の端からリビア海岸の道へ出られます。',
          siteScope: rkScope, historyNote: rkScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[RK] = RZ;
        for (const y of [20, 21, 22, 23]) RZ.districtDoors.push({x: 63, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '通りを東へ、街の中心へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === RK); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const y of [20, 21, 22, 23]) RZ.districtDoors.push({x: 0, y, target: 'road_libya_coast', title: '墓地の門（西の門）', label: '西の門を出て、リビア海岸の道へ', get spawn() {
          const T = OVERWORLD_ZONES.road_libya_coast || INTERIOR_ZONES.road_libya_coast; if (!T) return {x: 8, y: 9};
          const [X, Y] = near(T.grid, 14, 5); return {x: X, y: Y}; }});
        for (const x of [44, 45, 46, 47, 48, 49]) RZ.districtDoors.push({x, y: 49, target: SZ, title: 'セラペイオン', label: '丘の階段を上ってセラピスの神域へ', get spawn() {
          const [X, Y] = near(SC.grid, 61, 57); return {x: X, y: Y}; }});
        // records
        lore(RZ, 'raqedet', 58, 20, 'stoneblock', 'ラコティスという名', '前311年のサトラップ碑文（カイロ CG 22182、R. K. リトナーの英訳）によれば、太守プトレマイオス（のちの1世）は、「上下エジプトの王、ラーの子アレクサンドロスの城塞」と名づけられ、以前の名をラコティスという所を住まいとした。そこはギリシア人の大いなる緑の海（地中海）の岸にある。エジプト語の名はr-ꜥ-qd(y)tと書かれる。', S.satrap, '前311年の碑文');
        lore(RZ, 'meaning', 28, 40, 'stoneblock', '「建設の場」か、古い村の名か', 'r-ꜥ-qd(y)tのqdは「建てる」の意で、r-ꜥは動作を表す名詞を作るので、「建設の場」「工事中のところ」と解釈されることが多い。ミシェル・ショーヴォーは、ラコティスはアレクサンドリアの建設現場を指すエジプト語の名にすぎなかったかもしれないとし、ジョン・ベインズは名の形と使われ方から、もっと古い名だと論じる（Wikipedia の Rhacotis の項による要約。元の論文はこのゲームでは確かめていない）。', S.wrhak, '現代の研究');
        lore(RZ, 'guard', 5, 23, 'stoneblock', '番兵と牧人の村', 'ストラボン『地理書』17.1.6によれば、昔のエジプトの王たちは海から来る者、とくにギリシア人を嫌い、港のあたりに番兵を置いて近づく者を追い払わせた。その番兵に住まいとして与えたのがラコティスで、いまはアレクサンドリア市のうち船渠の上手にあたる部分だが、当時は村だった。村のまわりの土地は牧人たちに与えられ、彼らもよそ者を近づけなかった。', S.strabo, '前1世紀末の記述');
        lore(RZ, 'shrine', 40, 46, 'stoneblock', '古い祠の上の神殿', 'タキトゥス『同時代史』4.84によれば、セラピスの神殿は、街の大きさにふさわしいものとして、ラコティスと呼ばれる地区に建てられた。そこにはもともとセラピスとイシスの古い祠があったという。この地図の南の丘の上がセラペイオンで、広場の奥の階段から神域へ上る。', S.tacitus, '2世紀初めの記述');
        lore(RZ, 'rakote', 38, 6, 'stoneblock', 'コプト語の「ラコテ」', 'コプト語ではアレクサンドリアをⲣⲁⲕⲟⲧⲉ（ラコテ。ボハイラ方言ではⲣⲁⲕⲟϯ）と呼ぶ。古代の地名の辞典 Pleiades は、ⲣⲁⲕⲟⲧⲉを古代末期（300〜640年）のアレクサンドリアのコプト語の標準の名とする。ギリシア語の名とは別に、エジプト語の古い名が残ったことになる。', S.pleiades, '古代末期の名');
        lore(RZ, 'houses', 14, 11, 'stoneblock', '木を使わない家々', '『アレクサンドリア戦記』1.3（前1世紀）によれば、アレクサンドリアの家々は木を使わず、石積みとヴォールトでできていて、屋根は砕石か敷石だった。この地区の家の高さ（2〜4階）、壁の色、戸口と窓、屋上の小屋や日よけはすべて推定。', S.balex, '前1世紀の記述');
        lore(RZ, 'where', 62, 23, 'stoneblock', 'この地図について', rkScope, S.botti, '推定');
        talker(RZ, 'potter', '壺作り ホリオン（創作）', 'pattig', [55, 13],
          'ギリシアの人はこの街をアレクサンドリアと呼ぶが、わしらの言葉ではラコテだ。祖父の祖父の代からそうさ。',
          [['ラコテってどういう意味？', 'さあな。「建てるところ」だと言う神官もいる。わしにとっては、生まれた街の名前だ。'],
           ['何を作っているの？', '水を冷やす素焼きの壺と、灯火の皿さ。セラペイオンへ参る人がよく買っていく。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#bfae8a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['jar']});
        talker(RZ, 'water', '水を汲む女 セヌリス（創作）', 'pattig', [22, 30],
          'この槽の水は、運河から地下の水路で来るの。濁っているから、汲んだらしばらく置いて澄ませるのよ。',
          [['井戸はないの？', 'この街には泉がないの。だから皆、運河から引いた水をためて使うのよ。'],
           ['重くない？', '頭にのせれば平気よ。子どものころから毎朝こうしているもの。']],
          {sex: 'f', skin: '#b07f5a', hair: '#1e140e', hairStyle: 'long', beard: 'none', tunic: '#c9b089', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#8a6a4a'}, head: 'none', props: ['jar']});
        challenger({
          id: 'rhakotis_elder', name: '古い祠の守り手 オンノフリス（創作）', role: 'ラコティスの街角の祠を守る老人（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'philosopher', rank: 'I', level: 20,
          label: '旧市街の試問', accolade: 'ラコテの古老', type: '伝承', playerType: '釈義', theme: 'ラコティスの名と歴史',
          look: {sex: 'm', skin: '#9a6a48', hair: '#e2ddd2', hairStyle: 'short', beard: 'full', tunic: '#e8e0cc', len: 'ankle', belt: '#7a6a4a', mantle: {style: 'diag', color: '#c8b994'}, head: 'none', props: ['staff']},
          intro: 'この街の古い名を知っているか。知らぬなら、少し教えてやろう。',
          stance: 'ラコティスの成り立ちと名を、ストラボン・タキトゥス・サトラップ碑文から確かめる。',
          evidence: 'ストラボン『地理書』17.1.6は王たちが置いた番兵の村を、タキトゥス『同時代史』4.84はセラピスとイシスの古い祠を、前311年のサトラップ碑文はアレクサンドロスの城塞の以前の名を伝える。',
          sources: [S.strabo, S.tacitus, S.satrap],
          questions: [
            {src: 0, q: 'ストラボンによれば、昔のエジプトの王たちがラコティスに住まわせたのは？', choices: ['港に近づく者を追い払う番兵', '王の墓を守る神官', '船を造る職人'], answer: 0, hint: '王たちは海から来る者、とくにギリシア人を嫌いました。',
             explanation: 'ストラボン『地理書』17.1.6によれば、王たちは港のあたりに番兵を置いて近づく者を追い払わせ、ラコティスをその住まいとして与えた。当時は村で、まわりの土地は牧人たちに与えられた。', label: 'ストラボン『地理書』17.1.6', speech: 'わしらの先祖は、海を見張る側だったわけだ。'},
            {src: 1, q: 'タキトゥスによれば、ラコティスにセラピスの神殿が建つ前、そこにあったのは？', choices: ['セラピスとイシスの古い祠', 'ギリシア人の体育場', 'ペルシア人の城塞'], answer: 0, hint: '神殿と同じ神々の祠です。',
             explanation: 'タキトゥス『同時代史』4.84によれば、神殿はラコティスと呼ばれる地区に建てられ、そこにはもともとセラピスとイシスの古い祠があった。', label: 'タキトゥス『同時代史』4.84', speech: '新しい神殿も、古い祠の上に建ったのだ。'},
            {src: 2, q: '前311年のサトラップ碑文は、プトレマイオスが住まいとした「アレクサンドロス王の城塞」の以前の名を何と記す？', choices: ['ラコティス', 'カノーポス', 'ニコポリス'], answer: 0, hint: 'この地区の名です。',
             explanation: 'サトラップ碑文（カイロ CG 22182、リトナーの英訳）によれば、プトレマイオスは、アレクサンドロス王の城塞と名づけられ、以前の名をラコティスという所を住まいとした。エジプト語ではr-ꜥ-qd(y)tと書かれる。', label: 'サトラップ碑文（前311年）', speech: 'わしらは今も、この街をラコテと呼ぶ。'}],
          scene: {opening: '街角の小さな祠の前で、白い髭の老人が灯火の芯を整えていた。顔を上げて、ゆっくりと笑う。\n\n「ギリシアの人はアレクサンドリアと呼ぶ。だが、ここはもっと古い名を持っておる。」',
            choices: [{id: 'name', label: '古い名って？', reply: 'ラコテ。わしらの言葉でそう呼ぶ。王が来る前から、ここには人が住んでいたと言う者もおる。', trust: 2},
              {id: 'shrine', label: 'この祠は何の神の？', reply: '家と子どもを守る神々さ。名は人によって違う。大事なのは、毎晩灯をともすことだ。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。王たちの番兵、古い祠、そして石に刻まれた名だ。', trust: 1}],
            closing: '答えられたら、この街の古い話をもっと聞かせよう。'}
        }, RZ, [33, 9]);
        try { MH_ALEX_PLACES.add(RK); } catch (err) { /* the music keeps its default */ }
        // the hook of Rhakotis: the houses (flat roofs, no timber, after the Bellum Alexandrinum 1.3; heights, colours,
        // doors and windows are estimates), the market stalls, the cistern, the street shrine, the city round about, the sea far
        // in the north and the hill of the Serapeum in the south with its stair and the wall of the precinct (all estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[RK] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a'].map(c => St(c));
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#cdbb98'), tile = St('#b98b62'), granite = St('#8e8a86');
          const wood = St('#7a5a3a'), reed = St('#c8b07a'), dark = St('#2c241c'), dark2 = St('#3a3026'), earth = St('#c9b58f'), earth2 = St('#bfa982'), ground = St('#cfbf9e'), sea = St('#2f6f8f'), water = St('#4f6f74');
          const greens = [St('#5f7a3e'), St('#3f5a2e')];
          const goods = ['#d8a040', '#8a3a2a', '#e6d9b0', '#6b8a3a', '#b5651d', '#9aa6b0'].map(c => St(c));
          const G = RZ.grid, isL = (x, y) => G[y] && G[y][x] === 'L', open = (x, y) => G[y] && '.:'.includes(G[y][x]);
          const hill = (x, y) => y >= 48 && x >= 34 && x <= 59;
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.9 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], greens[k % 2], FO, [x, 0, z]); } };
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          // the ground round the quarter and the sea far in the north (below the ship-houses, after Strabo 17.1.6)
          e.quad([-150, -.03, -150], [220, -.03, -150], [220, -.03, 200], [-150, -.03, 200], ground, PL, [32, -5, 25]);
          e.quad([-300, -.25, -300], [380, -.25, -300], [380, -.25, -150], [-300, -.25, -150], sea, PL, [32, -5, -220]);
          // the houses of the quarter: one height for each 4 × 4 lot, a box for each closed tile, doors and windows on the streets
          const hOf = (x, y) => { const cx = Math.floor(x / 4), cy = Math.floor(y / 4); return [2.6, 3.4, 4.2, 5.0][Math.floor(hash(cx, cy) * 4)]; };
          for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
            if (!isL(x, y) || rkSpecial.has(x + ',' + y) || hill(x, y)) continue;
            const cx = Math.floor(x / 4), cy = Math.floor(y / 4), ht = hOf(x, y), c = walls[Math.floor(hash(cx + 7, cy + 3) * walls.length)];
            box(x, 0, y, 1.0, ht, 1.0, c, PL);
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              if (!open(x + dx, y + dy)) continue;
              const r = hash(x * 3 + dx, y * 5 + dy);
              if (r < .22) face(x, y, dx, dy, 0, 1.15, .26, dark);                                   // a door
              else if (r < .55 && ht > 3) face(x, y, dx, dy, ht - 1.1, ht - .75, .16, dark2);       // a small high window
              if (ht > 4 && hash(x + dx * 7, y + dy * 11) < .4) face(x, y, dx, dy, ht - 2.4, ht - 2.05, .16, dark2);
            }
          }
          // on the roofs: small rooms and shades of palm ribs on posts (estimates)
          for (let cy = 0; cy * 4 < RH; cy++) for (let cx = 0; cx * 4 < RW; cx++) {
            const x = cx * 4 + 1 + Math.floor(hash(cx, cy + 9) * 2), y = cy * 4 + 1 + Math.floor(hash(cx + 9, cy) * 2);
            if (!isL(x, y) || !isL(x + 1, y) || !isL(x, y + 1) || !isL(x + 1, y + 1) || rkSpecial.has(x + ',' + y) || hill(x, y)) continue;
            const ht = hOf(x, y), r = hash(cx + 3, cy + 5);
            if (hOf(x + 1, y) !== ht || hOf(x, y + 1) !== ht || hOf(x + 1, y + 1) !== ht) continue;
            if (r < .4) { box(x + .5, ht, y + .5, 1.4, 1.1, 1.2, walls[Math.floor(r * 10) % walls.length], PL); face(x + .5, y + .5, 0, 1, ht, ht + .8, .2, dark); }
            else if (r < .65) { for (const [a, b] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) box(x + .5 + a, ht, y + .5 + b, .08, 1.0, .08, wood); box(x + .5, ht + 1.0, y + .5, 1.5, .06, 1.3, reed, PL); }
          }
          // the market: stalls with shades and goods, the cistern with its frame
          for (const k of rkSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (!((y === 25 || y === 34) && x >= 16 && x <= 25)) continue;
            box(x, 0, y, .95, .8, .7, wood); for (const [a, b] of [[-.45, -.4], [.45, -.4], [-.45, .4], [.45, .4]]) box(x + a, 0, y + b, .06, 1.7, .06, wood);
            box(x, 1.7, y, 1.1, .05, 1.0, [reed, St('#b5651d'), St('#e6d9b0')][Math.floor(hash(x, y) * 3)], PL);
            for (let j = 0; j < 3; j++) { const g = goods[Math.floor(hash(x + j, y) * goods.length)]; e.prism(xi(x - .3 + j * .3, y, .12, 8), .8, .98, g, PL); }
          }
          e.prism(xi(20.5, 29.5, .95, 14), 0, .85, stone, M); e.prism(xi(20.5, 29.5, .75, 14), .85, .87, water, PL);
          for (const s of [-1, 1]) box(20.5 + s * .8, 0, 29.5, .12, 1.9, .12, wood); box(20.5, 1.9, 29.5, 1.8, .1, .12, wood);
          // the street shrine and its altar
          box(35, 0, 6, .95, 1.6, .8, lime); face(35, 6, 0, 1, .55, 1.25, .22, dark);
          for (const s of [-1, 1]) e.quad([35 - .55, 1.6, 6 + s * .45], [35 + .55, 1.6, 6 + s * .45], [35 + .55, 2.0, 6], [35 - .55, 2.0, 6], tile, M, [35, 1.2, 6]);
          box(35, 0, 9, .7, .8, .7, stone); box(35, .8, 9, .85, .1, .85, lime2);
          // the city round the quarter (outside the map; estimates)
          for (let i = 0; i < 300; i++) {
            const x = -70 + hash(i, 31) * 210, zq = -60 + hash(i, 32) * 120;
            if (x > -3 && x < 66 && zq > -3 && zq < 52) continue;
            if (zq > 47 && x > 0 && x < 96) continue;   // the hill
            const w = 3 + hash(i, 33) * 5, d = 3 + hash(i, 34) * 5, ht = 2.4 + hash(i, 35) * 3.2;
            box(x, 0, zq, w, ht, d, walls[Math.floor(hash(i, 36) * walls.length)], PL);
          }
          for (let i = 0; i < 26; i++) { const x = -40 + hash(i, 41) * 150, zq = -45 + hash(i, 42) * 90; if (!(x > -3 && x < 66 && zq > -3 && zq < 52) && !(zq > 47 && x > 0 && x < 96)) palm(x, zq, .9); }
          // the hill of the Serapeum in the south: the slope, the stair from the square, the wall of the precinct on top
          const Y = 6.5;
          e.quad([0, 0, 49.6], [43.2, 0, 49.6], [43.2, Y, 56], [0, Y, 56], earth, PL, [20, 0, 56]);
          e.quad([49.8, 0, 49.6], [96, 0, 49.6], [96, Y, 56], [49.8, Y, 56], earth, PL, [70, 0, 56]);
          e.quad([0, Y, 56], [96, Y, 56], [96, Y, 150], [0, Y, 150], earth2, PL, [48, 0, 100]);
          for (let k = 0; k < 13; k++) box(46.5, 0, 49.85 + k * .5, 6.6, (k + 1) * .5, .5, stone);
          for (const s of [-1, 1]) box(46.5 + s * 3.55, 0, 52.8, .5, Y + .6, 6.6, lime2);
          box(23, Y, 58.6, 40, 3.4, .9, lime2); box(72, Y, 58.6, 44, 3.4, .9, lime2);   // the precinct wall, open at the stair
          for (const s of [-1, 1]) box(46.5 + s * 3.2, Y, 58.6, 1.2, 5.0, 1.6, marble);
          box(46.5, Y + 5.0, 58.6, 7.8, .6, 1.8, marble);
          for (const s of [-1, 1]) e.quad([42.4, Y + 5.6, 58.6 + s * .9], [50.6, Y + 5.6, 58.6 + s * .9], [50.6, Y + 6.6, 58.6], [42.4, Y + 6.6, 58.6], tile, M, [46.5, Y + 5, 58.6]);
          for (let x = 6; x <= 90; x += 2.6) if (Math.abs(x - 46.5) > 5) e.prism(xi(x, 60.4, .3, 8), Y, Y + 3.8, granite, M);   // the colonnade inside the wall
          box(48, Y + 3.8, 60.4, 86, .45, 1.0, lime);
          box(40, Y, 92, 11, 8, 17, marble);                                                     // the temple of Serapis, far up on the hill
          for (const s of [-1, 1]) e.quad([34.2, Y + 8, 92 + s * 8.7], [45.8, Y + 8, 92 + s * 8.7], [45.8, Y + 10.2, 92], [34.2, Y + 10.2, 92], tile, M, [40, Y + 7, 92]);
        };
        // the crowd of Rhakotis: walkers on the street and the lanes, buyers at the stalls, women with jars at the cistern,
        // pilgrims at the foot of the stair (all estimates)
        {
          let seed = 151; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const free = (x, y) => RZ.grid[y] && RZ.grid[y][x] === '.' && !RZ.furniture.some(f => f.x === x && f.y === y) && !RZ.npcs.some(n => n.x === x && n.y === y) && !RZ.districtDoors.some(d => d.x === x && d.y === y) && !(x === 43 && y === 42) && !(x === 17 && y === 27);   // the two people moved here later
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'r' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 12; i++) { const y = 20 + Math.floor(rnd() * 4), x0 = 3 + Math.floor(rnd() * 44), x1 = x0 + 6 + Math.floor(rnd() * 10); if (line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }   // the long street
          for (const x of [12, 13, 28, 29, 46, 47]) for (let i = 0; i < 2; i++) { const y0 = 3 + Math.floor(rnd() * 30), y1 = y0 + 5 + Math.floor(rnd() * 8); if (line(x, y0, x, y1)) add(town(pick([[], ['basket'], ['jar']])), x, y0, x, y1); }   // the lanes
          for (const [x, y] of [[16, 26], [19, 26], [22, 26], [25, 26], [16, 33], [19, 33], [22, 33], [25, 33]]) if (rnd() < .8 && free(x, y)) add(town(pick([[], ['basket']])), x, y, x, y, y < 30 ? Math.PI : 0);   // buyers at the stalls
          for (const [x, y] of [[19, 29], [19, 30], [22, 29]]) if (free(x, y)) add(town(['jar'], 'f'), x, y, x, y, x < 20 ? -Math.PI / 2 : Math.PI / 2);   // at the cistern
          for (let i = 0; i < 6; i++) { const x = 38 + Math.floor(rnd() * 18), y = 41 + Math.floor(rnd() * 6); if (free(x, y) && free(x, y - 1)) add(town(pick([[], ['basket']])), x, y - 1, x, y, 0); }   // pilgrims below the stair
          for (let i = 0; i < 3; i++) { const x = 31 + i * 3; if (free(x, 11)) add(town([]), x, 11, x, 11, Math.PI); }   // before the shrine
          RZ.crowd = crowd;
        }
        // After the quarters are built: the earlier map of Rhakotis (alexandria_q_rhakotis, a 16 × 11 quarter) is no longer the
        // way in. Every door to it now opens this map, and its two people come here with the same ids.
        window.mhRhakotisLate = () => {
          const Q = OVERWORLD_ZONES.alexandria_q_rhakotis || INTERIOR_ZONES.alexandria_q_rhakotis; if (!Q || RZ.__moved) return; RZ.__moved = true;
          for (const [id, x, y] of [['npc_q_rhakotis_lamp', 43, 42], ['npc_q_rhakotis_market', 17, 27]]) {
            const i = (Q.npcs || []).findIndex(n => n.id === id); if (i < 0) continue;
            const n = Q.npcs.splice(i, 1)[0]; Object.assign(n, {x, y}); RZ.npcs.push(n);
          }
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === RZ || Z === Q) continue;
            for (const key of ['districtDoors', 'specialDoors']) for (const d of Z[key] || []) if (d.target === Q.id) {
              d.target = RK; const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = {x: 62, y: 21};
            }
            for (const ex of Object.values(Z.exits || {})) if (ex && ex.target === Q.id) Object.assign(ex, {target: RK, x: 62, y: 21});
          }
        };
        // ===== 2026-12-12 (16): the Paneion. Strabo 17.1.10: "Here, too, is the Paneium, a 'height,' as it were, which was
        // made by the hand of man; it has the shape of a fir-cone, resembles a rocky hill, and is ascended by a spiral road;
        // and from the summit one can see the whole of the city lying below it on all sides" (the Loeb note: sanctuary of
        // Pan). The sentence before: "in the middle are both the court of justice and the groves". Its place is not known.
        // The Egypt Exploration Fund's report of 1894–1895 (p. 18) took the easternmost ("Reservoir") summit of the hill
        // south of the boulevard, next to Kom el-Dikka, to be in all probability Strabo's artificial mound; others have put
        // other buildings there. Here the Paneion stands on the block south-west of the great crossing, as an estimate. Two
        // maps at 1.85 m a tile: the garden round the foot of the mound (the floor of the game is flat, so the spiral road
        // is drawn on the mound and walked as a door), and the summit, from which the city of the city map is drawn below
        // on all sides. The height (about 30 m), the form and the shrine of Pan are estimates.
        S.eef = {url: 'https://digi.ub.uni-heidelberg.de/diglit/archaeological_report1894_1895/0030', title: 'Egypt Exploration Fund, Archaeological Report 1894–1895, p. 18 (the report on Alexandria)'};
        const PN = 'alexandria_paneion', PNT = 'alexandria_paneion_top', PNW = 52, PNH = 52, PCX = 26, PCZ = 24, PR = 16.5, PHT = 19, PTOP = .85, PTR = 3.6, PCAP = 6.5;
        const PNC = [90, 88];   // the block of the city map (40 m a tile) where the mound is put (an estimate)
        const pnScope = 'パネイオンの場所と形は見つかっていません。ストラボン『地理書』17.1.10の「人の手で築いた高み、松かさの形で岩山に似て、らせんの道で上り、頂から街じゅうが見える」という記述をもとにした推定図です。場所（大きな交差点の南西の区画）、高さ（約30 m）、すその広さ、らせんの道の巻き数、頂のパンの祠、まわりの木立はすべて推定。床が平らなので、らせんの道は丘に描き、上り口の扉から頂の地図へ移ります。';
        const pnRadius = (t) => PR * Math.pow(Math.max(0, 1 - t), .75) * (1 + .22 * Math.sin(Math.PI * t));   // a fir-cone: full below the middle, a blunt point (estimate)
        const pnGrid = (() => {
          const g = []; for (let y = 0; y < PNH; y++) g.push(Array(PNW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(2, 2, PNW - 3, PNH - 3, '.');                            // the garden round the mound
          fill(23, 0, 29, 1, '.');                                      // the way in from the street in the north
          for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if (Math.hypot(x - PCX, y - PCZ) <= PR) set(x, y, 'L');   // the foot of the mound
          for (const x of [25, 26, 27]) set(x, 8, '.');                 // the start of the spiral road
          for (let k = 0; k < 24; k++) {                                // the grove round the mound
            const a = k * Math.PI / 12, x = Math.round(PCX + Math.cos(a) * 21.5), y = Math.round(PCZ + Math.sin(a) * 21.5);
            if (y < 10 && Math.abs(x - PCX) < 5) continue;
            set(x, y, 'L');
          }
          return g.map(r => r.join(''));
        })();
        const pnTrees = []; for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if (pnGrid[y][x] === 'L' && x >= 2 && x <= PNW - 3 && y >= 2 && y <= PNH - 3 && Math.hypot(x - PCX, y - PCZ) > PR + 1) pnTrees.push([x, y]);
        const PB = {id: PN, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'パネイオン — 人の手で築いた松かさの丘', shortTitle: 'パネイオン — 人の手で築いた松かさの丘', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'パネイオン', theme: city.theme,
          grid: pnGrid, spawn: {x: 26, y: 3}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 16,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#9a8a6a', floor: '#cdbf9a', floor2: '#c2b48d'}, districtDoors: [], crowdR: 30, crowdMax: 30,
          hint: '北の入口から入ると、正面が人の手で築いた丘で、まわりを木立が囲みます。丘の北の上り口から、らせんの道を頂へ上れます。北の入口から街の全図へ出られます。',
          siteScope: pnScope, historyNote: pnScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PN] = PB;
        const PTW = 9, PTH = 9;
        const ptGrid = (() => {
          const g = []; for (let y = 0; y < PTH; y++) g.push(Array(PTW).fill('L'));
          for (let y = 0; y < PTH; y++) for (let x = 0; x < PTW; x++) if (Math.hypot(x - 4, y - 4) <= PTR) g[y][x] = '.';
          for (const x of [3, 4, 5]) g[8][x] = '.';                    // where the spiral road comes up
          for (const [x, y] of [[3, 1], [4, 1], [5, 1]]) g[y][x] = 'L';   // the little shrine of Pan (estimate)
          return g.map(r => r.join(''));
        })();
        const PT = {id: PNT, parentZone: PN, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: true, cutR: .9, openAir: true,
          title: 'パネイオンの頂 — 街じゅうを見下ろす', shortTitle: 'パネイオンの頂 — 街じゅうを見下ろす', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）。眼下の街は街の全図の区画から描く', badgeType: 'パネイオン', theme: city.theme,
          grid: ptGrid, spawn: {x: 4, y: 7}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .3, camDist: 16, openPitch: .26, openDist: 17,   // a low camera, to look out over the city
          archOverrides: {wall: '#cbb892', wall2: '#bfa982', band: '#8a6e4a', floor: '#b9a888', floor2: '#ad9b7c'}, districtDoors: [], crowdR: 12, crowdMax: 6,
          hint: '頂は小さな平らな台で、北にパンの祠（推定）があります。まわりを見回すと、北に港と大灯台、西の丘にセラペイオン、南に湖が見えます。南の下り口から、らせんの道を丘のふもとへ下りられます。',
          siteScope: pnScope, historyNote: pnScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PNT] = PT;
        for (const x of [23, 24, 25, 26, 27, 28, 29]) PB.districtDoors.push({x, y: 0, target: ZID, title: 'アレクサンドリア — 街の全図', label: '入口を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === PN); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const x of [25, 26, 27]) PB.districtDoors.push({x, y: 8, target: PNT, title: 'パネイオンの頂', label: 'らせんの道を頂へ上る', spawn: {x: 4, y: 7}});
        for (const x of [3, 4, 5]) PT.districtDoors.push({x, y: 8, target: PN, title: 'パネイオンのふもと', label: 'らせんの道を下りる', spawn: {x: 26, y: 7}});
        door(null, PN, 'パネイオン', 'パネイオンの丘のふもとへ入る', [26, 3], [PNC[0] - 1, PNC[1] - 4]);
        rec3(PNC[0] - 4, PNC[1] - 4, 'paneion', 'パネイオン（推定の場所）', 'ストラボン『地理書』17.1.10によれば、街には人の手で築いた高み、パネイオン（ローブ版の注ではパンの聖所）があり、松かさの形で岩山に似て、らせんの道で上り、頂から街じゅうが見えた。場所は見つかっておらず、この区画に置いたのは推定。', S.strabo, '前1世紀末の記述');
        // records
        lore(PB, 'strabo', 20, 6, 'stoneblock', '人の手で築いた高み', 'ストラボン『地理書』17.1.10によれば、パネイオンは「いわば高み」で、人の手で築かれた。松かさの形をして岩山に似ており、らせんの道で上る。ローブ版の注はパネイオンを「パンの聖所」と説明する。', S.strabo, '前1世紀末の記述');
        lore(PB, 'where', 32, 6, 'stoneblock', 'パネイオンはどこに？', 'エジプト探検基金の1894〜1895年の報告（18頁）は、大通りの南の丘のうち、東の頂（「貯水池の頂」）を、ストラボンのいう人工の丘である可能性が高いとし、西の頂コム・エル＝ディッカ（クレタン砦）の上の部分は砦を築いたときに盛った土だとする。のちの研究には、この辺りに別の建物を置く説もある。この地図で大きな交差点の南西の区画に置いたのは推定。', S.eef, '19世紀末の調査');
        lore(PB, 'grove', 8, 30, 'stoneblock', '法廷と木立', 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊を述べたあと、「真ん中には法廷と木立がある」と書き、続けてパネイオンを挙げる（ローブ版の注は、街の真ん中の意とする）。丘のまわりの木立はこれにならった推定で、木の種類と並びは創作。', S.strabo, '前1世紀末の記述');
        lore(PB, 'form', 44, 30, 'stoneblock', '松かさの形', 'この地図の丘は、すその半径約30 m、高さ約30 mで、下の3分の1がふくらんだ松かさの形にした。表面は岩山に似せ、らせんの道を2巻き半とした。いずれも推定で、ストラボンは高さも広さも書いていない。', S.strabo, '推定');
        lore(PT, 'view', 1, 4, 'stoneblock', '頂からの眺め', 'ストラボン『地理書』17.1.10によれば、パネイオンの頂からは、まわりのどの方角にも、眼下に広がる街じゅうが見えた。眼下の街は、このゲームの街の全図（ボッティの1898年の図にもとづく、1マス40 m）の区画から描いた。建物の高さは推定。', S.strabo, '前1世紀末の記述');
        lore(PT, 'shrine', 7, 3, 'stoneblock', 'パンの祠', 'ローブ版のストラボンの注は、パネイオンを「パンの聖所」と説明する。頂に小さな祠を置いたのは推定で、祠の形、神像の有無、祭りの様子を伝える史料は見つかっていない。', S.strabo, '推定');
        talker(PB, 'gardener', '木立の庭師 アンムーン（創作）', 'pattig', [10, 26],
          'この木立の手入れをしている。丘に上る人は多いが、木の下で休む人も多いよ。',
          [['丘は誰が築いたの？', '昔の王さまだと聞くが、どの王さまかは知らない。土と石を運んで、あの形に積み上げたそうだ。'],
           ['なぜ松かさの形なの？', 'さあね。わしには、地面から生えた大きな実のように見えるよ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a89a72', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['broom']});
        talker(PB, 'boy', '丘を駆け上る少年 テオン（創作）', 'pattig', [42, 11],
          'らせんの道を二回半まわれば頂上だ！ 一番乗りは、いつも僕さ。',
          [['頂上から何が見える？', '街じゅう全部！ 大灯台も、セラペイオンの丘も、南の湖もだよ。'],
           ['危なくないの？', '道は広いから平気。でも、風の強い日は母さんに止められる。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'none', tunic: '#e0d4b4', len: 'knee', belt: '#8a6a4a', mantle: null, head: 'none', props: []});
        talker(PT, 'elder', '眺めを語る老人 ヘラクレイデス（創作）', 'pattig', [6, 6],
          'ここに上ると、この街がどれほど大きいかがわかる。海から湖まで、家また家だ。',
          [['北に見える塔は？', 'ファロスの大灯台だ。夜には火が焚かれ、船乗りの目印になる。'],
           ['南の水は？', 'マレオティス湖だ。湖の港にも、ナイルから舟が着く。']],
          {sex: 'm', skin: '#d2a47c', hair: '#d8d2c8', hairStyle: 'short', beard: 'full', tunic: '#d8cdb4', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#7a6a5a'}, head: 'none', props: ['staff']});
        challenger({
          id: 'paneion_keeper', name: 'パンの祠の番人 ニコストラトス（創作）', role: 'パネイオンの頂の祠を守る番人（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 20,
          label: '丘の試問', accolade: '頂に立つ者', type: '伝承', playerType: '釈義', theme: 'パネイオンとストラボンの記述',
          look: {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'curly', beard: 'full', tunic: '#cbbd9a', len: 'knee', belt: '#6b4a2a', mantle: {style: 'cape', color: '#6b5a44'}, head: 'none', props: ['staff']},
          intro: '頂まで上ってきたか。ならば、この丘のことを答えてもらおう。',
          stance: 'パネイオンの形と上り方と眺め、そしてそのまわりにあったものを、ストラボン『地理書』17.1.10から確かめる。',
          evidence: 'ストラボン『地理書』17.1.10は、パネイオンを人の手で築いた高みとし、その形、上り方、頂からの眺めを書き、すぐ前に街の真ん中の法廷と木立を挙げる。',
          sources: [S.strabo],
          questions: [
            {src: 0, q: 'ストラボンによれば、パネイオンは何の形をしていた？', choices: ['松かさ', 'ピラミッド', '半球'], answer: 0, hint: '木の実の形です。',
             explanation: 'ストラボン『地理書』17.1.10によれば、パネイオンは人の手で築いた高みで、松かさの形をし、岩山に似ていた。', label: 'ストラボン『地理書』17.1.10', speech: '木の実を思わせる丘とは、うまく言ったものだ。'},
            {src: 0, q: 'ストラボンによれば、パネイオンの頂へはどう上った？', choices: ['らせんの道で', '縄ばしごで', '地下の階段で'], answer: 0, hint: '丘のまわりをめぐる道です。',
             explanation: 'ストラボン『地理書』17.1.10によれば、パネイオンはらせんの道で上り、頂からはまわりのどの方角にも、眼下の街じゅうが見えた。', label: 'ストラボン『地理書』17.1.10', speech: '二度半まわれば頂だ。'},
            {src: 0, q: 'ストラボンがパネイオンのすぐ前に挙げる、街の真ん中にあったものは？', choices: ['法廷と木立', '劇場と港', '王たちの墓所'], answer: 0, hint: '裁きの場と木々です。',
             explanation: 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊を述べたあと、「真ん中には法廷と木立がある」と書き、続けてパネイオンを挙げる。', label: 'ストラボン『地理書』17.1.10', speech: '裁きの場の近くに、木陰と高みがあったわけだ。'}],
          scene: {opening: '頂の小さな祠の前で、日に焼けた男が街を見下ろしていた。振り返って、杖で眼下を指す。\n\n「見ろ、海から湖まで街だ。この眺めを語れる者は少ない。」',
            choices: [{id: 'view', label: 'ここから全部見えるの？', reply: 'ストラボンも、頂から街じゅうが見えると書いた。北の灯台から南の湖までな。', trust: 2},
              {id: 'god', label: 'この祠は誰のもの？', reply: '牧人の神パンだと言われている。だが、昔の書き手が詳しく書いたわけではない。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。丘の形、上る道、そして丘のそばにあったもの。', trust: 1}],
            closing: '答えられたら、この眺めをゆっくり楽しむがいい。'}
        }, PT, [2, 6]);
        try { MH_ALEX_PLACES.add(PN); MH_ALEX_PLACES.add(PNT); } catch (err) { /* the music keeps its default */ }
        // the hook of the foot: the garden, the grove, the houses round about, and the mound with its spiral road and the
        // shrine on top (all estimates)
        const pnMound = (e, h, cx, cz, y0, withShrine) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar;
          const rocks = [St('#b9a888'), St('#ad9b7c'), St('#c3b292'), St('#a8957a')], slab = St('#e0d5bc'), lime = St('#ece5d4'), tile = St('#b98b62');
          const N = 20, TOPY = y0 + PHT * PTOP;
          for (let k = 0; k < N; k++) {   // the body, layer on layer, a little uneven like a rocky hill
            const t0 = PTOP * k / N, t1 = PTOP * (k + 1) / N, r = pnRadius((t0 + t1) / 2);
            e.prism(xi(cx + Math.sin(k * 1.7) * .25, cz + Math.cos(k * 2.3) * .25, r, 20), y0 + t0 * PHT, y0 + t1 * PHT + .02, rocks[k % rocks.length], M);
          }
          e.prism(xi(cx, cz, PCAP, 24), TOPY - 2.6, TOPY, rocks[1], M);   // the flat top, a little below which the body is wider
          const S = 240;   // the spiral road: two and a half turns from the north foot to the south edge of the top
          for (let i = 0; i <= S; i++) {
            const s = i / S, t = s * PTOP, a = -Math.PI / 2 + s * 2.5 * 2 * Math.PI, r = Math.max(pnRadius(t), t * PHT > PHT * PTOP - 2.6 ? PCAP : 0) + .35;
            e.box(cx + Math.cos(a) * r, y0 + t * PHT - .05, cz + Math.sin(a) * r, .9, .12, .9, slab, M);
          }
          if (withShrine) {   // the little shrine of Pan on the top (estimate)
            e.box(cx, TOPY, cz - 3, 2.6, 1.7, 1.2, lime, M);
            for (const s of [-1, 1]) e.quad([cx - 1.45, TOPY + 1.7, cz - 3 + s * .7], [cx + 1.45, TOPY + 1.7, cz - 3 + s * .7], [cx + 1.45, TOPY + 2.2, cz - 3], [cx - 1.45, TOPY + 2.2, cz - 3], tile, M, [cx, TOPY + 1, cz - 3]);
            e.quad([cx - .45, TOPY, cz - 2.38], [cx + .45, TOPY, cz - 2.38], [cx + .45, TOPY + 1.2, cz - 2.38], [cx - .45, TOPY + 1.2, cz - 2.38], St('#2c241c'), h.we.plaster, [cx, TOPY + .6, cz - 3]);
          }
        };
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PN] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a'].map(c => St(c)), ground = St('#cfbf9e'), wood = St('#7a5a3a'), greens = [St('#5f7a3e'), St('#3f5a2e'), St('#6b8a44')];
          e.quad([-150, -.03, -150], [210, -.03, -150], [210, -.03, 210], [-150, -.03, 210], ground, PL, [26, -5, 26]);
          for (let i = 0; i < 260; i++) {   // the houses round the garden (outside the map; estimates)
            const x = -60 + hash(i, 51) * 172, zq = -60 + hash(i, 52) * 172;
            if (x > -2 && x < PNW + 1 && zq > -2 && zq < PNH + 1) continue;
            if (Math.abs(x - 26) < 6 && zq < 0 && zq > -40) continue;   // the street to the north
            const w = 3 + hash(i, 53) * 5, d = 3 + hash(i, 54) * 5, ht = 2.4 + hash(i, 55) * 3.4;
            e.box(x, 0, zq, w, ht, d, walls[Math.floor(hash(i, 56) * walls.length)], PL);
          }
          for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if ((x < 2 || x > PNW - 3 || y < 2 || y > PNH - 3) && pnGrid[y][x] === 'L') e.box(x, 0, y, 1, 2.4 + hash(x, y) * 1.2, 1, walls[Math.floor(hash(y, x) * walls.length)], PL);   // the garden wall and the houses on its edge
          for (const [x, y] of pnTrees) {   // the grove: pines and palms (estimate)
            if (hash(x, y) < .5) { e.prism(xi(x, y, .16, 6), 0, 1.4, wood, M); e.prism(xi(x, y, 1.1, 8), 1.2, 2.6, greens[0], FO); e.prism(xi(x, y, .8, 8), 2.6, 3.6, greens[1], FO); e.prism(xi(x, y, .4, 8), 3.6, 4.3, greens[2], FO); }
            else { e.prism(xi(x, y, .14, 6), 0, 3.6, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.6, y], [x + Math.cos(a) * 1.8, 3.0, y + Math.sin(a) * 1.8], [x + Math.cos(a + .3) * 1.8, 3.1, y + Math.sin(a + .3) * 1.8], [x, 3.6, y], greens[k % 2], FO, [x, 0, y]); } }
          }
          pnMound(e, h, PCX, PCZ, 0, true);
          e.quad([25.2, 0, 7.6], [26.8, 0, 7.6], [26.8, 1.6, 7.6], [25.2, 1.6, 7.6], St('#8a7a5e'), PL, [26, .8, 9]);   // the opening of the road at the foot
        };
        // the hook of the summit: the mound below the platform, and the whole city round about, drawn from the blocks of
        // the city map (40 m a tile = 21.6 tiles of 1.85 m): houses on the blocks, the sea and the lake, the walls, the Pharos
        // in the north and the hill of the Serapeum in the west. The heights of the houses are estimates.
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PNT] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const Y = -PHT * PTOP, K = 40 / 1.85;
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a', '#ece5d4'].map(c => St(c)), ground = St('#cfbf9e'), sea = St('#2f6f8f'), lake = St('#4f7f86'), wallC = St('#bba98a'), lime = St('#ece5d4'), marble = St('#f1ece2');
          const toX = (gx) => 4 + (gx - PNC[0]) * K, toZ = (gy) => 4 + (gy - PNC[1]) * K;
          e.quad([-2000, Y - .02, -2000], [2000, Y - .02, -2000], [2000, Y - .02, 2000], [-2000, Y - .02, 2000], ground, PL, [4, Y - 5, 4]);
          pnMound(e, h, 4, 4, Y, true);   // the mound under the top, with the road and the shrine
          const gx0 = PNC[0], gy0 = PNC[1], R = 40, rows0 = DATA.rows;
          for (let gy = Math.max(0, gy0 - R); gy < Math.min(rows0.length, gy0 + R); gy++) for (let gx = Math.max(0, gx0 - R); gx < Math.min(rows0[0].length, gx0 + R); gx++) {
            if (Math.hypot(gx - gx0, gy - gy0) > R) continue;
            const c = rows0[gy][gx], X = toX(gx), Z = toZ(gy);
            if (c === '~') { e.quad([X - K / 2, Y + .03, Z - K / 2], [X + K / 2, Y + .03, Z - K / 2], [X + K / 2, Y + .03, Z + K / 2], [X - K / 2, Y + .03, Z + K / 2], gy > 100 ? lake : sea, PL, [X, Y - 3, Z]); continue; }
            if (c === '#') { e.box(X, Y, Z, K * .55, 6, K * .55, wallC, M); continue; }
            if (c !== 'B') continue;
            if (Math.abs(gx - gx0) <= 1 && Math.abs(gy - gy0) <= 1) continue;   // the mound's own block
            const n = Math.hypot(gx - gx0, gy - gy0) <= 16 ? 3 : 2, q = K / n;   // houses on a block: nine near, four far
            for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
              const r = hash(gx * 5 + i, gy * 5 + j), ht = 2.6 + r * 3.6;
              e.box(X - K / 2 + q * (i + .5), Y, Z - K / 2 + q * (j + .5), q - 1.1, ht, q - 1.1, walls[Math.floor(hash(gx + i * 3, gy - j * 7) * walls.length)], PL);
            }
          }
          // the Pharos in the north (three storeys; heights estimated) and the hill of the Serapeum in the west
          const ph = DATA.places.pharos, PX = toX(ph[0]), PZ = toZ(ph[1]);
          e.box(PX, Y, PZ, 30, 30, 30, lime, M); e.prism(xi(PX, PZ, 11, 8), Y + 30, Y + 45, lime, M); e.prism(xi(PX, PZ, 6, 16), Y + 45, Y + 54, marble, M);
          const sp = DATA.places.serapeum, SX = toX(sp[0]), SZ2 = toZ(sp[1]);
          e.box(SX, Y, SZ2, 60, 7, 115, St('#c9b58f'), PL); e.box(SX, Y + 7, SZ2, 11, 9, 17, marble, M);
        };
        // the crowd of the garden and the top: walkers round the mound, people resting in the grove (estimates)
        {
          let seed = 173; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .45 ? 'f' : 'm', props}});
          const mk = (Z, pre, spots) => {
            const free = (x, y) => Z.grid[y] && Z.grid[y][x] === '.' && !Z.furniture.some(f => f.x === x && f.y === y) && !Z.npcs.some(n => n.x === x && n.y === y) && !Z.districtDoors.some(d => d.x === x && d.y === y);
            const crowd = []; let id = 0;
            for (const [x0, y0, x1, y1, h] of spots) if (free(x0, y0) && free(x1, y1)) { const len = Math.hypot(x1 - x0, y1 - y0); crowd.push({id: pre + id++, key: 'pattig', name: '', ...town(rnd() < .3 ? ['basket'] : []), x0, z0: y0, x1, z1: y1, len, cx: (x0 + x1) / 2, cz: (y0 + y1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); }
            Z.crowd = crowd;
          };
          const ring = [];
          for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7 + .2, a2 = a + .35, r = 18.6; ring.push([Math.round(PCX + Math.cos(a) * r), Math.round(PCZ + Math.sin(a) * r), Math.round(PCX + Math.cos(a2) * r), Math.round(PCZ + Math.sin(a2) * r), 0]); }
          for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + .4, r = 24.5; const x = Math.round(PCX + Math.cos(a) * r), y = Math.round(PCZ + Math.sin(a) * r); ring.push([x, y, x, y, Math.atan2(PCX - x, PCZ - y)]); }
          mk(PB, 'pn', ring);
          mk(PT, 'pt', [[2, 2, 2, 2, Math.PI], [6, 3, 6, 3, 0], [2, 4, 2, 4, Math.PI / 2]]);
        }
        { const prev = window.initWorldExpansionWorld;   // world-expansion runs after this module in the start of the game
          if (typeof prev === 'function' && !prev.__mhSerapeum) {
            const f = function () { const r = prev.apply(this, arguments); for (const fn of [window.mhSerapeumLate, window.mhMouseionLate, window.mhLibraryLate, window.mhRhakotisLate]) try { fn && fn(); } catch (err) { console.error(err); } return r; };
            f.__mhSerapeum = true; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') { window.mhSerapeumLate(); window.mhMouseionLate(); window.mhLibraryLate(); window.mhRhakotisLate(); } }
        const sp0 = near(rows, sq[0], sq[1] - 1, [sq]), back = {x: sp0[0], y: sp0[1]};
        z.spawn = back;
        // the street-level map of the crossing gets a way up to the whole city
        if (!(city.districtDoors || []).some(d => d.target === ZID)) {
          const [cx, cy] = near(city.grid, 8, 6, (city.districtDoors || []).map(d => [d.x, d.y]));
          (city.districtDoors = city.districtDoors || []).push({x: cx, y: cy, target: ZID, title: 'アレクサンドリア — 街の全図', label: '街の全図を歩く', spawn: back});
        }
        // ---- the walking grid: each tile of the plan (40 m) becomes 5 x 5 tiles of 8 m; doors, people, records and the
        // places of arrival move to the middle tile of their block. The plan stays for drawing (renderGrid).
        const KS = 5, KO = (KS - 1) / 2, up = (v) => v * KS + KO;
        const avenueSet = new Set(DATA.avenue.map(([x, y]) => x + ',' + y)), onAvenueCell = (x, y) => avenueSet.has(x + ',' + y);
        // The walls run as a line of 8 m through the middle of their tiles (their thickness is an estimate): from the
        // middle tile of a wall tile, an arm runs to each side where the neighbour is wall, sea, houses or the edge of the
        // map, so that the line meets them and leaves no way round its ends; where two wall tiles touch only at a corner and
        // both other corners are open ground, the line turns through one of them. A gate (open ground between walls)
        // stays open. The rest of a wall tile is ground on either side of the line.
        const WALL = new Set(), addW = (x, y) => WALL.add(x + ',' + y);
        const isW = (x, y) => rows[y] && rows[y][x] === '#', shut = (x, y) => !rows[y] || rows[y][x] === undefined || '#~L'.includes(rows[y][x]);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          if (!isW(x, y)) continue;
          const cx = up(x), cy = up(y); addW(cx, cy);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (shut(x + dx, y + dy)) for (let k = 1; k <= KO; k++) addW(cx + dx * k, cy + dy * k);
          for (const dx of [-1, 1]) {   // a wall tile below, to the left or right, touching only at the corner
            if (!isW(x + dx, y + 1) || isW(x + dx, y) || isW(x, y + 1) || shut(x + dx, y) || shut(x, y + 1)) continue;
            for (let k = 1; k <= KS; k++) addW(cx + dx * k, cy);
            for (let k = 1; k <= KS; k++) addW(cx + dx * KS, cy + k);
          }
        }
        // The free parts of the wall tiles must not join parts of the city that the plan keeps apart (where the line
        // turns, a free corner of a wall tile can touch two of them): the parts reached from the plan's open tiles are
        // compared, and the wall tiles that touch a part joined by mistake stay whole (it is drawn as the line all the same).
        const FW = W * KS, FH = H * KS, wallM = new Uint8Array(FW * FH), solid = new Uint8Array(W * H);
        for (const k of WALL) { const [a, b] = k.split(',').map(Number); wallM[b * FW + a] = 1; }
        const open = (x, y) => '.:'.includes(rows[y][x]);
        const comps = (Wd, Hd, walk) => { const id = new Int32Array(Wd * Hd).fill(-1), q = new Int32Array(Wd * Hd), size = []; let n = 0;
          for (let s0 = 0; s0 < Wd * Hd; s0++) { if (id[s0] >= 0 || !walk(s0)) continue; let qn = 0; q[qn++] = s0; id[s0] = n;
            for (let i = 0; i < qn; i++) { const c = q[i], x = c % Wd; for (const k of [x > 0 ? c - 1 : -1, x < Wd - 1 ? c + 1 : -1, c - Wd, c + Wd]) if (k >= 0 && k < Wd * Hd && id[k] < 0 && walk(k)) { id[k] = n; q[qn++] = k; } }
            size.push(qn); n++; }
          return {id, size}; };
        const C = comps(W, H, (c) => open(c % W, (c - c % W) / W));
        for (let pass = 0; pass < 6; pass++) {
          const F = comps(FW, FH, (k) => { const fx = k % FW, fy = (k - fx) / FW, cx = (fx - fx % KS) / KS, cy = (fy - fy % KS) / KS, ch = rows[cy][cx];
            return !wallM[k] && ('.:'.includes(ch) || (ch === '#' && !solid[cy * W + cx])); });
          const join = new Map();
          for (let c = 0; c < W * H; c++) { if (C.id[c] < 0) continue; const x = c % W, y = (c - x) / W, f = F.id[up(y) * FW + up(x)]; if (f < 0) continue; (join.get(f) || join.set(f, new Set()).get(f)).add(C.id[c]); }
          let found = false;
          for (const set of join.values()) {
            if (set.size < 2) continue; found = true;
            const big = [...set].sort((a, b) => C.size[b] - C.size[a])[0];
            for (let c = 0; c < W * H; c++) { if (!set.has(C.id[c]) || C.id[c] === big) continue; const x = c % W, y = (c - x) / W;
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (isW(x + dx, y + dy)) solid[(y + dy) * W + x + dx] = 1; }
          }
          if (!found) break;
        }
        z.renderGrid = rows.map(r => r.replace(/#/g, '.'));   // the walls are drawn by the hook
        z.grid = rows.flatMap((r, y) => { const out = [];
          for (let j = 0; j < KS; j++) { let line = ''; for (let x = 0; x < W; x++) for (let i = 0; i < KS; i++) {
            const fx = x * KS + i, fy = y * KS + j, ch = r[x];
            line += wallM[fy * FW + fx] || (ch === '#' && solid[y * W + x]) ? '#' : ch === '#' ? '.' : ch;
          } out.push(line); }
          return out; });
        z.wallTiles = [...WALL].map(k => k.split(',').map(Number));
        for (const d of z.districtDoors) { d.x = up(d.x); d.y = up(d.y); }
        for (const f of z.furniture) { f.x = up(f.x); f.y = up(f.y); }
        for (const n of z.npcs) { n.x = up(n.x); n.y = up(n.y); }
        back.x = up(back.x); back.y = up(back.y);
        const HOUSES = [
          {key: 'birds', title: '鳥のモザイクの家', sub: '中庭の柱廊と、寝室の床の鳥', place: 'mesonpedion', d: [-3, 4], color: '#7a5a8a',
           plan: ['################', '#BBB.#.....#...#', '#B...#.....#...#', '#B...#.....#...#', '##.###.....##.##', '#...H..H..H.H..#', '#..............#', '#...H..H..H.H..#', '#...#.....###.##', '#...#..........#', '########v#######'],
           colors: {wall: '#ece3d0', wall2: '#9a4c34', floor: '#d9cfbc', floor2: '#c9bca4', col: '#efe9de'}, deco: {paint: ['#c9a64a', '#6f8a5a', '#b5654a', '#e6dcc8', '#7f6a8a'], mosaics: [[11.5, 0.5, 14.5, 3.5, 'birds'], [0.5, 0.5, 4.5, 3.5, 'checker'], [5.5, 0.5, 10.5, 4.5, 'rosette']]},
           things: [[14, 3, 'bed', '寝室の寝台'], [3, 3, 'table', '卓'], [9, 1, 'shelf', '棚'], [6, 1, 'lamp', '油の灯明'], [10, 9, 'lamp', '油の灯明'], [1, 9, 'oven', '土の炉'], [3, 9, 'jars', '貯蔵の甕'], [14, 9, 'jar', '水甕']],
           lores: [['mosaic', 12, 1, 'stoneblock', '鳥のモザイク', 'アレクサンドリアのコム・エル＝ディッカでは、ローマ時代初期（1〜3世紀）の家の床モザイクが見つかっている。いちばん知られた床は、区画ごとに種類の違う鳥を描き、この家は「鳥の館」と呼ばれる。ここの床の鳥の形と色、部屋の配置は推定。', 'arce', '1〜3世紀の家（発掘）'], ['cistern', 7, 6, 'well', '家の下の水路と貯水槽', '『アレクサンドリア戦記』5によれば、この街の地下にはナイルの運河から水路が掘られ、個人の家に水を引いていた。水は槽にためるうちに澄み、家の主人や家の者はこれを使った。ナイルの水そのものは濁っていて病気のもとになり、泉のない街では民衆もこの水に頼ったという。', 'balex5', '前1世紀の記述']],
           talkers: [['mistress', '家の女主人 ニカレテ（創作）', [8, 2], '寝室の床を見ていって。小石を並べさせて、枠ごとに違う鳥を一羽ずつ描かせたの。', [['どうして鳥なの？', 'エジプトの床絵には鳥がよく描かれるわ。それに、朝いちばんに目に入るのが鳥なら、気分がいいでしょう。'], ['床は何で作るの？', '色の違う小石や石のかけらを、漆喰に一つずつ埋めていくの。職人が何日もかけたわ。']], {sex: 'f', skin: '#d2a47c', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#e9dcc4', len: 'ankle', belt: '#b38a3e', mantle: {style: 'palla', color: '#7a5a8a'}, head: 'none', trim: null, trousers: null, boots: null, props: []}],
             ['cook', '料理番 タエシス（創作）', [2, 9], '水は台所の下の槽から汲むの。大きな家はどこも、地下の水路から水を引いているのよ。', [['川の水をそのまま飲まないの？', 'ナイルの水は濁っていて、病気のもとになるの。槽にためて澄ませてから使うのよ。'], ['槽のない家は？', 'この街には泉がないから、みんな同じ水路の水に頼るしかないの。']], {sex: 'f', skin: '#9a6a48', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: null, head: 'veil', headCol: '#d8cdb4', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['cat', 10, 6, 2.2], ['dog', 12, 9, -1.2, {lying: true}]], people: [[7, 3, 1.6, 'town'], [13, 6, -1.6, 'town']]},
          {key: 'insula', title: '三階建ての家の一階', sub: '油とぶどう酒の店と、貸し部屋', place: 'agorion', d: [3, 2], color: '#a5523a',
           plan: ['################', '#....#....#....#', '#....#....#....#', '#....##.###....#', '#.............H#', '###.####.####.##', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e3d6bc', wall2: '#8a5a3a', floor: '#cbbd9f', floor2: '#bfb093', col: '#e3d6bc'}, deco: {paint: ['#d8c9a8', '#c9a87a'], mosaics: [], stairs: [[14, 4]]},
           things: [[3, 7, 'counter', '店の売り台'], [4, 7, 'counter', '店の売り台'], [1, 6, 'amphora', 'ぶどう酒のアンフォラ'], [1, 8, 'amphora', 'ぶどう酒のアンフォラ'], [14, 6, 'jars', '貯蔵の甕'], [13, 9, 'crate', '荷の箱'], [1, 1, 'bed', '間借り人の寝台'], [6, 1, 'bed', '間借り人の寝台'], [8, 2, 'reedmat', '葦の敷物'], [13, 1, 'basket', '家仕事のかご'], [4, 3, 'lamp', '油の灯明'], [11, 9, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['shop', '店主 ディデュモス（創作）', [6, 8], '上の階には三家族が住んでいる。この一階は私の店で、油とぶどう酒を売っているんだ。', [['部屋代はだれに払うの？', '家の持ち主にさ。上の部屋を、ひと部屋ずつ貸しているんだ。'], ['この家は火事にならない？', '床も天井も石とれんがで、木はほとんど使っていない。だからこの街は火に強いと言われるんだ。']], {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a5523a', len: 'knee', belt: '#4a3424', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['hen', 12, 2, 0.5], ['hen', 13, 3, 2.5, {cock: true}], ['hen', 11, 1, -1], ['cat', 2, 9, -2.4]], people: [[5, 9, 0, 'town'], [12, 3, 1.5, 'town']]},
          {key: 'bakery', title: 'パン屋', sub: '窯とこね台、焼きたてのパン', place: 'mesonpedion', d: [5, -3], color: '#b38a3e',
           plan: ['################', '#..............#', '#..............#', '#..T...T.......#', '#..............#', '#..............#', '####.######.####', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e0d2b4', wall2: '#7d6a52', floor: '#c8b896', floor2: '#bba98a', col: '#e0d2b4'}, deco: {paint: ['#d6c7a6'], mosaics: []},
           things: [[2, 1, 'oven', 'パン焼き窯'], [5, 1, 'oven', 'パン焼き窯'], [12, 2, 'crate', '粉の箱'], [13, 4, 'jar', '水甕'], [3, 8, 'counter', '店の売り台'], [5, 8, 'basket', '焼いたパンのかご'], [6, 8, 'basket', '焼いたパンのかご'], [13, 8, 'jars', '貯蔵の甕'], [14, 1, 'lamp', '油の灯明'], [10, 1, 'crate', '粉の箱']],
           lores: [],
           talkers: [['baker', 'パン屋 セラピオン（創作）', [9, 8], '夜明け前から窯に火を入れて、朝いちばんにパンを焼く。この街は大勢の口を養わなくちゃならないからな。', [['小麦はどこから？', 'ナイル沿いの畑からだ。川と運河を舟で下って、この街まで運ばれてくる。'], ['ロバは何をしているの？', '粉と薪を運ぶのさ。いまは休ませている。']], {sex: 'm', skin: '#a8754e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#e3d8c0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'cap', headCol: '#e8e0cc', trim: null, trousers: null, boots: null, props: ['basket']}]],
           animals: [['donkey', 12, 5, 1.57], ['cat', 1, 9, 0.8]], people: [[4, 4, 0, 'town'], [8, 4, 3.1, 'town'], [11, 9, -1.6, 'town']]},
          {key: 'glass', title: 'アポロニオスのガラス工房', sub: '炉と作業台、吹いたばかりの器', place: 'emporium', d: [6, 4], color: '#3f6f7a',
           plan: ['################', '#..............#', '#..............#', '#..............#', '#..............#', '#####.####.#####', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#d9cbb0', wall2: '#6a5a4a', floor: '#bfb196', floor2: '#b2a488', col: '#d9cbb0'}, deco: {paint: ['#cfc0a2'], mosaics: []},
           things: [[3, 1, 'oven', 'ガラスの炉'], [8, 1, 'oven', 'ガラスの炉'], [12, 1, 'jars', '材料を入れる甕'], [5, 3, 'table', '作業台'], [10, 3, 'table', '作業台'], [2, 6, 'shelf', '吹きガラスの器の棚'], [13, 6, 'shelf', '吹きガラスの器の棚'], [3, 9, 'crate', '荷の箱'], [14, 9, 'lamp', '油の灯明']],
           lores: [['letter', 12, 8, 'stoneblock', 'だれも暇にしていない街', '『ヒストリア・アウグスタ』（「サトゥルニヌス伝」8.5–6）に引かれたハドリアヌス帝の手紙は、アレクサンドリアではだれも暇にしておらず、ガラスを吹く者、紙を作る者がいて、皆が少なくとも亜麻布を織るという。ロウブ版の注は、ガラス・紙・亜麻布をエジプトでいちばん名高い産物とし、この手紙そのものは本物ではないとする。', 'ha', '4世紀末ごろの書（手紙は本物ではないとされる）']],
           talkers: [['apprentice', 'ガラス吹きの弟子 ゼノン（創作）', [7, 3], '親方のアポロニオスは港へ出ている。ぼくは炉の番さ。', [['どうやってガラスを吹くの？', '溶けたガラスを鉄の管の先に巻きつけて、息を吹きこんでふくらませるんだ。'], ['この街の人はみんな職人？', 'ガラスを吹く者、紙を作る者、亜麻布を織る者。この街ではだれも暇にしていない、と言われるね。']], {sex: 'm', skin: '#9a6a48', hair: '#1c140e', hairStyle: 'curly', beard: 'none', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: []}]],
           animals: [['dog', 6, 8, 2.8, {lying: true}]], people: [[9, 7, 1.6, 'town']]},
          {key: 'linen', title: '亜麻布を織る家', sub: '機と糸のかご、中庭の仕事場', place: 'serapeum', d: [6, -3], color: '#d8cdb4',
           plan: ['################', '#......#.......#', '#......#.......#', '#......#.......#', '###.#######.####', '#..............#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e6d9be', wall2: '#8a6a4a', floor: '#ccbd9c', floor2: '#c0b08f', col: '#e6d9be'}, deco: {paint: ['#ddcfb2', '#cdb88e'], mosaics: []},
           things: [[3, 6, 'loom', '機織り機'], [7, 6, 'loom', '機織り機'], [11, 6, 'loom', '機織り機'], [13, 8, 'basket', '亜麻の糸のかご'], [14, 6, 'basket', '亜麻の糸のかご'], [2, 9, 'reedmat', '葦の敷物'], [14, 9, 'jar', '水甕'], [3, 7, 'stool', '木の腰掛け'], [1, 1, 'bed', '家人の寝台'], [14, 1, 'jars', '貯蔵の甕'], [5, 2, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['weaver', '機を織る女 テルムーティス（創作）', [5, 8], 'この布は亜麻で織るの。エジプトの亜麻布は、海の向こうまで売られていくのよ。', [['亜麻の糸はどうやって作るの？', '亜麻の茎を水にひたして、たたいて、繊維を取り出してから、紡錘で撚るの。'], ['一人で織るの？', '娘たちと一緒よ。糸を撚る者、機に向かう者、仕上げる者、みんな手を休めないわ。']], {sex: 'f', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#efe8d8', len: 'ankle', belt: '#8a6a4a', mantle: null, head: 'veil', headCol: '#e6dcc4', trim: null, trousers: null, boots: null, props: []}]],
           animals: [['cat', 12, 5, -2.2], ['hen', 9, 9, 1], ['hen', 10, 8, -0.5]], people: [[7, 7, 0, 'townf'], [11, 7, 0, 'townf']]},
          {key: 'tavern', title: '港の居酒屋', sub: 'ぶどう酒の甕と、船乗りたちの卓', place: 'emporium', d: [-4, 4], color: '#8a3a2a',
           plan: ['################', '#..............#', '#..............#', '#..T..T..T.....#', '#..............#', '#..T..T..T.....#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#dccbb0', wall2: '#7a3a2a', floor: '#bba98a', floor2: '#ae9c7e', col: '#dccbb0'}, deco: {paint: ['#c99a6a', '#d8c4a0'], mosaics: []},
           things: [[11, 2, 'counter', '酒を出す台'], [12, 2, 'counter', '酒を出す台'], [14, 1, 'amphora', 'ぶどう酒のアンフォラ'], [14, 3, 'amphora', 'ぶどう酒のアンフォラ'], [14, 5, 'amphora', 'ぶどう酒のアンフォラ'], [2, 3, 'stool', '木の腰掛け'], [5, 5, 'stool', '木の腰掛け'], [8, 3, 'stool', '木の腰掛け'], [1, 9, 'jars', '貯蔵の甕'], [6, 1, 'lamp', '油の灯明'], [11, 8, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['host', '居酒屋の女将 ヘディステ（創作）', [12, 4], '港の男たちは、陸に上がるとまずここへ来るのさ。ぶどう酒は水で割って出すよ。', [['どこのぶどう酒？', '湖のほとりのものもあるし、海の向こうから来たものもある。甕の形で、どこのものかわかるのさ。'], ['船乗りたちは何を話している？', '風と積み荷と、次の船出のことばかりさ。']], {sex: 'f', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'bun', beard: 'none', tunic: '#a8452f', len: 'ankle', belt: '#3a2a1c', mantle: {style: 'palla', color: '#5d4c3a'}, head: 'none', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['dog', 2, 8, 0.6, {lying: true}], ['cat', 13, 8, -2]], people: [[4, 3, -1.6, 'town'], [7, 5, 1.6, 'town'], [10, 3, -1.6, 'town'], [11, 5, 0, 'town']]},
          {key: 'school', title: '読み書きの教室', sub: '長いすと書き板、先生の卓', place: 'gymnasium', d: [-5, -2], color: '#4f6a6e',
           plan: ['################', '#..............#', '#..............#', '#..............#', '#..BBBB..BBBB..#', '#..............#', '#..BBBB..BBBB..#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e9e0cf', wall2: '#6a5236', floor: '#d6cdbb', floor2: '#c8bea9', col: '#e9e0cf'}, deco: {paint: ['#e2d7c0', '#cfd3c0'], mosaics: []},
           things: [[7, 1, 'desk', '書き板の卓'], [2, 2, 'shelf', '棚'], [3, 2, 'shelf', '棚'], [11, 2, 'shelf', '棚'], [12, 2, 'shelf', '棚'], [14, 9, 'jar', '水甕'], [1, 1, 'lamp', '油の灯明'], [14, 1, 'lamp', '油の灯明']],
           lores: [['tablet', 9, 1, 'stoneblock', '先生の書いた二行', '大英図書館の書き板（Add MS 34186）では、先生が罫線の上に二行の格言（メナンドロス『格言集』476）を書き、生徒がその下に二度写している。生徒は最初の格言の頭のシグマを毎回落としている。もう一枚には、かけ算の表が書かれている。', 'tablet', '2世紀ごろ（エジプト出土）']],
           talkers: [['teacher', '読み書きの先生 ディオスコロス（創作）', [7, 2], 'わしが二行のことばを書き、子どもたちはその下に二度ずつ写す。字と一緒に、ことばの中身も覚えるのさ。', [['どんなことば？', '「賢い人の忠告だけを受け入れよ」といった格言だ。メナンドロスのものが多い。'], ['ほかには何を教えるの？', '数の表だ。かけ算の表を書き板に書いて、声に出して覚えさせる。']], {sex: 'm', skin: '#c99a72', hair: '#6a625a', hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']}]],
           animals: [['cat', 1, 9, 0.4]], people: [[3, 5, 3.14, 'town'], [6, 5, 3.14, 'town'], [10, 5, 3.14, 'town'], [12, 7, 3.14, 'town']]},
          {key: 'christian', title: '信徒の集まる家', sub: '卓と灯明、ひそかな集まり', place: 'agorion', d: [-3, 5], color: '#6b7a45',
           plan: ['################', '#......#.......#', '#......#.......#', '#......#.......#', '###.#######.####', '#..............#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e4d8c0', wall2: '#6a5a44', floor: '#cdbf9f', floor2: '#c1b293', col: '#e4d8c0'}, deco: {paint: ['#ddd0b4'], mosaics: []},
           things: [[5, 6, 'lamp', '油の灯明'], [10, 6, 'lamp', '油の灯明'], [1, 1, 'bed', '家人の寝台'], [14, 1, 'jars', '貯蔵の甕'], [3, 8, 'reedmat', '葦の敷物'], [12, 8, 'reedmat', '葦の敷物'], [14, 9, 'jar', '水甕']],
           lores: [['assembly', 8, 6, 'table', '集まりを禁じた命令', 'エウセビオス『教会史』7.11に引かれたディオニュシオス司教の手紙によれば、長官アエミリアヌスは、司教たちにも他の者にも、集会を開くことも、いわゆる墓地に入ることも許さないと言い渡し、司教を街から遠ざけた（257年ごろ）。信徒が家に集まる様子は推定。', 'eus', '3世紀中葉の手紙（4世紀初めの書に引用）']],
           talkers: [['mother', '家の主婦 ディデュメ（創作）', [9, 8], '長官が集まりを禁じたときも、私たちはこうして家で、少しずつ集まったのです。', [['見つかったら？', '司教さまでさえ街から遠ざけられました。それでも、顔を合わせずにはいられなかったのです。'], ['ここで何をするの？', 'ともに祈り、聖書を読み、パンを分けます。']], {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#6b5a48'}, head: 'veil', headCol: '#6b5a48', trim: null, trousers: null, boots: null, props: ['codex']}]],
           animals: [['cat', 13, 5, -2.6]], people: [[7, 7, 0, 'christian'], [9, 5, 3.14, 'christian'], [6, 5, 2.4, 'christian']]},
          {key: 'fisher', title: '漁師の家', sub: '干した網と魚のかご', place: 'kibotos', d: [2, 3], color: '#3f5f7a',
           plan: ['################', '#.....#........#', '#.....#........#', '#.....#........#', '##.####........#', '#..............#', '#..............#', '#####.####.#####', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e2d5ba', wall2: '#5a6a6a', floor: '#c6b796', floor2: '#b9aa8a', col: '#e2d5ba'}, deco: {paint: ['#d6c9aa'], mosaics: []},
           things: [[9, 1, 'net', '干された漁網'], [13, 1, 'net', '干された漁網'], [10, 4, 'basket', '魚のかご'], [12, 5, 'basket', '魚のかご'], [14, 4, 'rope', '舟の綱'], [1, 8, 'oven', '土の炉'], [3, 9, 'jars', '貯蔵の甕'], [1, 1, 'bed', '家人の寝台'], [14, 9, 'jar', '水甕'], [4, 2, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['wife', '漁師の妻 タポシリス（創作）', [5, 6], '夫は夜明け前に舟を出したわ。網を繕うのは私の仕事。', [['魚はどこで売るの？', '港の近くの市場よ。売れ残りは塩をして干すの。'], ['網は何で作るの？', '亜麻の糸よ。ほつれたところを、毎日少しずつ繕うの。']], {sex: 'f', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#b8a27a', len: 'ankle', belt: '#5a3a22', mantle: null, head: 'veil', headCol: '#c9b58e', trim: null, trousers: null, boots: null, props: ['basket']}]],
           animals: [['cat', 11, 5, 1.2], ['cat', 9, 4, -1.8], ['hen', 13, 6, 0.3], ['hen', 14, 6, 2.2]], people: [[8, 9, 0, 'townf']]},
        ];
        // ---- 2026-12-11 (4): houses to enter (the user: more animals, houses and the insides of houses). The plans,
        // the furniture, the colours, the people and what they say are invented, after the houses and finds of Roman
        // Egypt; what the records say is taken from the sources named in them. Each house has one door on this map, in
        // the face of a block of houses near the place named.
        const HS = {arce: {url: 'https://archives.arce.org/collections/villa-of-the-birds-mosaic-conservation', title: 'ARCE — Villa of the Birds Mosaic Conservation (Kom el-Dikka, Alexandria)'},
                    balex5: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Alexandrian_War/A*.html', title: 'Bellum Alexandrinum 5 (LacusCurtius, Loeb translation 1955)'},
                    ha: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Historia_Augusta/Firmus_et_al*.html', title: 'Historia Augusta, Firmus, Saturninus, Proculus and Bonosus 8 (LacusCurtius, Loeb translation)'},
                    tablet: {url: 'https://searcharchives.bl.uk/catalog/032-002025171', title: 'British Library, Add MS 34186 — school exercises on wax tablets'},
                    eus: S.eus7};
        const HOUSE_SCOPE = '家の間取り・家具・色・住む人とその言葉は、ローマ時代のエジプトの家と出土品を参考にした推定と創作です。記録の内容は示した史料の要約です。';
        // the floors of pebbles and stone (tesserae) in the rich house: a frame, and inside it panels with birds, squares, or a
        // rosette (the drawings and colours are estimates; the real floors are only recalled)
        const mosaic = (e, St, we, [x0, z0, x1, z1, style]) => {
          const P = we.paving, Y = .016, flat = (a, b, c, d, col, l) => e.quad([a, Y + l * .0015, b], [c, Y + l * .0015, b], [c, Y + l * .0015, d], [a, Y + l * .0015, d], St(col), P, [(a + c) / 2, -1, (b + d) / 2]);
          flat(x0, z0, x1, z1, '#3b3530', 0); flat(x0 + .07, z0 + .07, x1 - .07, z1 - .07, '#9a4a32', 1); flat(x0 + .12, z0 + .12, x1 - .12, z1 - .12, '#ece4d2', 2);
          const fan = (cx, cz, ru, rv, n, col, l, rot = 0) => { const y = Y + l * .0015; for (let i = 0; i < n; i++) { const a = rot + i / n * 6.283, b = rot + (i + 1) / n * 6.283;
            e.tri([cx, y, cz], [cx + Math.cos(a) * ru, y, cz + Math.sin(a) * rv], [cx + Math.cos(b) * ru, y, cz + Math.sin(b) * rv], St(col), P, [cx, -1, cz]); } };
          if (style === 'birds') {   // a grid of panels, a different bird in each
            const n = Math.max(1, Math.round(x1 - x0 - .3)), m = Math.max(1, Math.round(z1 - z0 - .3)), w = (x1 - x0 - .3) / n, d = (z1 - z0 - .3) / m;
            const kinds = [['#8f8f96', '#5e5e66'], ['#2f6f8f', '#2a4f3a'], ['#6b8f4e', '#3f5a2e'], ['#a0603a', '#5a3a22'], ['#b08a5a', '#6a5038'], ['#e8e2d6', '#9a9a9a'], ['#4f8f3e', '#c9962e'], ['#8a4a3a', '#3a2a22'], ['#c9b26a', '#7a6a3a']];
            for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
              const a = x0 + .15 + i * w, b = z0 + .15 + j * d, cx = a + w / 2, cz = b + d / 2, s = Math.min(w, d) * .8, [c1, c2] = kinds[(i * 3 + j * 5) % kinds.length], dir = (i + j) % 2 ? 1 : -1;
              flat(a + .015, b + .015, a + w - .015, b + d - .015, '#f3ecdf', 3);
              const pt = (u, v, l) => [cx + u * s * dir, Y + l * .0015, cz + v * s], T3 = (p, q, r, col, l) => e.tri(pt(p[0], p[1], l), pt(q[0], q[1], l), pt(r[0], r[1], l), St(col), P, [cx, -1, cz]);
              T3([-.18, -.02], [-.44, -.14], [-.42, .08], c2, 4);                    // the tail
              fan(cx, cz, .24 * s, .15 * s, 10, c1, 4);                              // the body
              fan(cx + .02 * s * dir, cz - .03 * s, .14 * s, .07 * s, 8, c2, 5);   // the wing
              fan(cx + .25 * s * dir, cz - .13 * s, .075 * s, .07 * s, 8, c1, 5);  // the head
              T3([.31, -.15], [.42, -.12], [.31, -.1], '#c9962e', 6);                // the beak
              for (const u of [-.04, .05]) T3([u, .12], [u + .015, .12], [u + .03, .3], '#8a5a3a', 6);   // the legs
            }
          } else if (style === 'checker') {   // squares in two colours
            const n = Math.max(2, Math.round((x1 - x0 - .3) * 3)), m = Math.max(2, Math.round((z1 - z0 - .3) * 3)), w = (x1 - x0 - .3) / n, d = (z1 - z0 - .3) / m;
            for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2) flat(x0 + .15 + i * w, z0 + .15 + j * d, x0 + .15 + (i + 1) * w, z0 + .15 + (j + 1) * d, '#4f5a6a', 3);
          } else {   // a rosette of petals in a circle
            const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, r = Math.min(x1 - x0, z1 - z0) / 2 - .25;
            fan(cx, cz, r, r, 24, '#3b3530', 3); fan(cx, cz, r - .06, r - .06, 24, '#e8d9b4', 4);
            for (let k = 0; k < 8; k++) { const a = k * .785, px = cx + Math.cos(a) * r * .45, pz = cz + Math.sin(a) * r * .45; fan(px, pz, r * .38, r * .14, 10, k % 2 ? '#b5654a' : '#c9a64a', 5, a); }
            fan(cx, cz, r * .16, r * .16, 12, '#6f8a5a', 6);
          }
        };
        // the paint of the walls (a red socle is drawn by the room itself): panels imitating coloured stone, a light band
        const houseDeco = (e, zz, h) => {
          const St = h.St, we = h.we, G = zz.grid, D = zz.deco || {}, at = (x, y) => (G[y] && G[y][x]) || '#', open = (x, y) => !'#WC '.includes(at(x, y));
          if (D.paint && D.paint.length) {
            const pal = D.paint.map(c => St(c)), band = St(D.band || '#f0e6d2');
            for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) {
              if (at(x, y) !== '#') continue;
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                if (!open(x + dx, y + dy)) continue;
                const f = .512, pts = (y0, y1, u0, u1) => dx ? [[x + dx * f, y0, y + u0], [x + dx * f, y0, y + u1], [x + dx * f, y1, y + u1], [x + dx * f, y1, y + u0]] : [[x + u0, y0, y + dy * f], [x + u1, y0, y + dy * f], [x + u1, y1, y + dy * f], [x + u0, y1, y + dy * f]];
                const q = (p, col) => e.quad(p[0], p[1], p[2], p[3], col, we.plaster, [x, .8, y]);
                q(pts(.58, 1.1, -.42, .42), pal[(x * 3 + y * 5 + dx + 2 * dy + 9) % pal.length]);
                q(pts(1.12, 1.18, -.5, .5), band);
              }
            }
          }
          for (const m of D.mosaics || []) mosaic(e, St, we, m);
          // the columns of a court (tiles H): slender, with a base and a capital; a stair of masonry going up (D.stairs)
          const lime = St(zz.archOverrides && zz.archOverrides.col || '#efe9de');
          for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (at(x, y) === 'H' && !(D.stairs || []).some(([a, b]) => a === x && b === y)) {
            e.prism(h.xi(x, y, .17, 8), 0, .1, lime, we.ashlar); e.prism(h.xi(x, y, .11, 10), .1, 1.6, lime, we.ashlar); e.box(x, 1.6, y, .3, .08, .3, lime, we.ashlar); }
          for (const [x, y] of D.stairs || []) for (let i = 0; i < 6; i++) e.box(x, 0, y + .42 - i * .16, .9, .16 + i * .2, .16, St('#d6c8aa'), we.ashlar);
        };
        const LOOKS = {town: (i) => ({townsfolk: true, look: {sex: i % 3 ? 'm' : 'f', props: []}}), townf: () => ({townsfolk: true, look: {sex: 'f', props: []}}),
                       christian: (i) => ({townsfolk: true, look: {sex: i % 2 ? 'f' : 'm', props: i % 2 ? [] : ['codex']}})};
        const houseDoors = [], inPlanMon = (x, y) => Object.values(MON).some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);
        for (const hs of HOUSES) {
          const id = 'alexandria_house_' + hs.key;
          const r = interiorZone(id, hs.title, hs.sub, hs.plan, {parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', interiorKind: 'home', badgeType: '家の中', siteEntrance: true,   // the way out leads back to the door it was entered by
            arch3d: 'hall', archStyle: 'mouseion', wallH: 1.75, columnH: 1.6, archOverrides: hs.colors, hint: HOUSE_SCOPE, historyNote: HOUSE_SCOPE, siteScope: HOUSE_SCOPE,
            loreKind: '暮らしと道具', siteArtwork: null, deco: hs.deco,
            herd: hs.animals.map(([kind, x, y, h, more], i) => ({id: 'a' + i, kind, x0: x, z0: y, x1: x, z1: y, len: 0, cx: x, cz: y, h, ...(more || {})})),
            crowd: hs.people.map(([x, y, h, kind], i) => ({id: hs.key + i, key: 'pattig', name: '', ...LOOKS[kind](i), x0: x, z0: y, x1: x, z1: y, len: 0, cx: x, cz: y, v: .2, ph: 0, h, k: 1}))});
          for (const [x, y, type, label] of hs.things) prop(r, x, y, type, label);
          for (const [key, x, y, type, title, text, src, period] of hs.lores) lore(r, key, x, y, type, title, text, HS[src], period);
          for (const [key, name, at, opening, choices, look] of hs.talkers) talker(r, key, name, 'pattig', at, opening, choices, look);
          (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[id] = houseDeco;
          // the door: the street tile in front of the middle of a side of a block of houses near the place (the side toward
          // the south first); the block is drawn as one house with the marked door
          const px = P[hs.place][0] + hs.d[0], py = P[hs.place][1] + hs.d[1], taken = new Set([...z.districtDoors, ...z.npcs, ...z.furniture].map(o => o.x + ',' + o.y));
          let best = null;
          for (let y = Math.max(1, py - 12); y <= Math.min(H - 2, py + 12); y++) for (let x = Math.max(1, px - 12); x <= Math.min(W - 2, px + 12); x++) {
            if (rows[y][x] !== 'L' || inPlanMon(x, y) || houseDoors.some(q => Math.abs(q.x - x) + Math.abs(q.y - y) < 3)) continue;
            for (const [sx, sy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
              if (rows[y + sy][x + sx] !== '.') continue;
              const fx = up(x) + sx * (KO + 1), fy = up(y) + sy * (KO + 1);
              if (!z.grid[fy] || z.grid[fy][fx] !== '.' || taken.has(fx + ',' + fy)) continue;
              const dd = Math.hypot(x - px, y - py) + (sy === 1 ? 0 : .4);
              if (!best || dd < best.d) best = {d: dd, x, y, sx, sy, fx, fy};
            }
          }
          if (!best) throw Error('Alexandria: no door for the house ' + hs.key);
          houseDoors.push({x: best.x, y: best.y, sx: best.sx, sy: best.sy, color: hs.color, key: hs.key});
          z.districtDoors.push({x: best.fx, y: best.fy, target: id, title: hs.title, label: '家の中に入る', spawn: {x: 8, y: 9}});
        }
        // ---- the crowd (2026-12-11): people who walk to and fro in the streets or stand talking, drawn near the walker by
        // the engine (zone.crowd) and not persons of the game. Their numbers, places and dress are estimates: philosophers
        // in the long mantle near the Mouseion, the gymnasium and the Serapeum; Christians and the hearers of Mani look as
        // the other townspeople (some Christians carry a codex); the elect of Mani in white; soldiers of Nicopolis in the
        // military cloak, near the Canopic gate and on the Canopic street.
        // The list is made the first time the engine asks for it (about ten thousand people, of whom the engine draws the
        // nearest few dozen), so that the start of the game does not wait for it.
        const makeCrowd = () => {
          let seed = 20261211; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#8e5e3e', '#d2a47c', '#a8754e'], hairs = ['#2a1c12', '#3a2c22', '#1c140e', '#4a4038', '#6a625a'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const LOOK = {
            town: (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}}),
            christian: () => ({townsfolk: true, look: {sex: rnd() < .45 ? 'f' : 'm', props: rnd() < .4 ? ['codex'] : []}}),
            hearer: () => ({townsfolk: true, look: {sex: rnd() < .4 ? 'f' : 'm', props: rnd() < .5 ? ['basket'] : []}}),
            philosopher: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: 'full', tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
              mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'scroll', 'staff'])]}}),
            cynic: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'curly', beard: 'full', tunic: pick(['#6d5c46', '#5d5040']), len: 'knee', belt: '#3a2a1c',
              mantle: {style: 'diag', color: pick(['#5d4c3a', '#4e4436'])}, head: 'none', props: ['staff', 'satchel']}}),
            attendant: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: null, head: 'none', props: rnd() < .4 ? ['jar'] : []}}),
            mourner: () => { const f = rnd() < .55; return {look: {...base, sex: f ? 'f' : 'm', skin: pick(skins), hair: pick(hairs), hairStyle: f ? 'bun' : 'short', beard: f ? 'none' : pick(['full', 'short']), tunic: pick(['#4a423a', '#5a5048', '#3e3833']), len: 'ankle', belt: '#2e2620',
              mantle: {style: f ? 'palla' : 'diag', color: pick(['#3a3430', '#2e2a28', '#45403a'])}, head: f ? 'veil' : 'none', headCol: '#2e2a28', props: rnd() < .3 ? ['basket'] : []}}; },
            elect: () => { const f = rnd() < .3; return {look: {...base, sex: f ? 'f' : 'm', skin: pick(skins), hair: pick(hairs), hairStyle: f ? 'bun' : 'short', beard: f ? 'none' : 'full', tunic: '#f3efe6', len: 'ankle', belt: '#e8e2d4',
              mantle: {style: f ? 'palla' : 'diag', color: '#f6f3ec'}, head: f ? 'veil' : 'none', headCol: '#f6f3ec', props: ['codex']}}; },
            soldier: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['short', 'none']), tunic: pick(['#c9b38c', '#d8cdb4', '#a8452f']), len: 'knee', belt: '#2e2218',
              mantle: {style: 'cape', color: pick(['#7a3b2a', '#6b5a44', '#8a4a32'])}, boots: '#3a2a1e', head: 'none', props: []}}),
          };
          const streets = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (rows[y][x] === '.' && z.grid[up(y)][up(x)] === '.') streets.push([x, y]);
          const near = (a, r) => streets.filter(([x, y]) => Math.max(Math.abs(x - a[0]), Math.abs(y - a[1])) <= r);
          const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0)) + 1; for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Z = Math.round(z0 + (z1 - z0) * i / n); if (!z.grid[Z] || z.grid[Z][X] !== '.') return false; } return true; };
          const crowd = []; let nid = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0);
            crowd.push({id: 'c' + nid++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .2 + rnd() * .08, ph: rnd() * 2, h: h || 0, k: 6}); };
          const walker = (cells, make) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => [1, 2].every(k => rows[y + dy * k] && rows[y + dy * k][x + dx * k] === '.'));
            if (!dirs.length) continue;
            const [dx, dy] = pick(dirs), L = 2 + Math.floor(rnd() * 3), lat = (rnd() - .5) * 3.2;
            let l = L; while (l > 1 && !(rows[y + dy * l] && rows[y + dy * l][x + dx * l] === '.')) l--;
            const x0 = up(x) + (dy ? lat : 0), z0 = up(y) + (dx ? lat : 0), x1 = up(x + dx * l) + (dy ? lat : 0), z1 = up(y + dy * l) + (dx ? lat : 0);
            if (!clear(x0, z0, x1, z1)) continue;
            add(make(), x0, z0, x1, z1); return; } };
          const group = (cells, n, make) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), cx = up(x) + (rnd() - .5) * 2, cz = up(y) + (rnd() - .5) * 2, r = .32 + rnd() * .1;
            if (!clear(cx - 1, cz, cx + 1, cz) || !clear(cx, cz - 1, cx, cz + 1)) continue;
            const a0 = rnd() * 6.28;
            for (let i = 0; i < n; i++) { const a = a0 + i * 6.28 / n + (rnd() - .5) * .4, X = cx + Math.sin(a) * r, Z = cz + Math.cos(a) * r; add(make(i), X, Z, X, Z, Math.atan2(cx - X, cz - Z)); }
            return; } };
          const all = streets, avenue = streets.filter(([x, y]) => onAvenueCell(x, y));
          const quarter = (k, r) => near(P[k], r), gate = near(G.canopic, 8), harbour = near(P.emporium, 7);
          // townspeople
          const centre = near(P.mesonpedion, 10);
          for (let i = 0; i < 4000; i++) walker(all, () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar', 'sack', 'basket'])] : []));
          for (let i = 0; i < 900; i++) walker(centre, () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar', 'sack'])] : []));
          for (let i = 0; i < 1200; i++) walker(avenue.length ? avenue : all, () => LOOK.town(rnd() < .4 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 800; i++) walker(harbour, () => LOOK.town([pick(['sack', 'basket', 'jar'])]));
          for (let i = 0; i < 300; i++) group(avenue.length ? avenue : all, 2 + Math.floor(rnd() * 3), () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 200; i++) group(centre, 2 + Math.floor(rnd() * 3), () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 150; i++) group(harbour, 3, () => LOOK.town([pick(['sack', 'basket'])]));
          // philosophers
          for (const k of ['museum', 'gymnasium', 'serapeum', 'soma', 'dicasterion']) { for (let g = 0; g < 10; g++) group(quarter(k, 6), 3 + Math.floor(rnd() * 2), () => LOOK.philosopher()); for (let i = 0; i < 40; i++) walker(quarter(k, 7), () => LOOK.philosopher()); }
          for (let i = 0; i < 40; i++) walker(all, () => LOOK.cynic()); for (let i = 0; i < 20; i++) walker(centre, () => LOOK.cynic());
          // Christians
          for (const k of ['agorion', 'mesonpedion', 'lageion', 'gardens', 'serapeum']) { for (let g = 0; g < 12; g++) group(quarter(k, 7), 3 + Math.floor(rnd() * 2), () => LOOK.christian()); for (let i = 0; i < 60; i++) walker(quarter(k, 8), () => LOOK.christian()); }
          // the elect of Mani and their hearers
          for (const k of ['agorion', 'emporium', 'mesonpedion']) { for (let g = 0; g < 5; g++) group(quarter(k, 7), 3, (i) => i === 0 ? LOOK.elect() : LOOK.hearer()); for (let i = 0; i < 12; i++) walker(quarter(k, 8), () => LOOK.elect()); for (let i = 0; i < 12; i++) walker(quarter(k, 8), () => LOOK.hearer()); }
          // soldiers of Nicopolis
          for (let g = 0; g < 12; g++) group(gate, 3 + Math.floor(rnd() * 2), () => LOOK.soldier());
          for (let i = 0; i < 40; i++) walker(gate, () => LOOK.soldier());
          for (let i = 0; i < 120; i++) walker(avenue.length ? avenue.filter(([x]) => x > P.mesonpedion[0]) : gate, () => LOOK.soldier());
          for (let i = 0; i < 40; i++) walker(quarter('palaces', 7), () => LOOK.soldier()); for (let i = 0; i < 30; i++) walker(harbour, () => LOOK.soldier());
          // 2026-12-11 (7): pilgrims with offerings and attendants in white linen at the Serapeum (their dress is an estimate),
          // more members of the Museum walking and talking in its peripatos
          for (let g = 0; g < 14; g++) group(quarter('serapeum', 5), 3 + Math.floor(rnd() * 2), () => LOOK.town([pick(['basket', 'jar', 'basket'])]));
          for (let i = 0; i < 80; i++) walker(quarter('serapeum', 6), () => rnd() < .25 ? LOOK.attendant() : LOOK.town(rnd() < .6 ? [pick(['basket', 'jar'])] : []));
          for (let g = 0; g < 10; g++) group(quarter('museum', 4), 2 + Math.floor(rnd() * 3), () => LOOK.philosopher());
          // 2026-12-11 (6): mourners at the tombs of the Necropolis (dark clothes for mourning: an estimate)
          for (const n of NECRO) { const c = near([Math.round(n.x), Math.round(n.y)], 2); if (c.length && n.kind !== 'garden' && rnd() < .45) group(c, 2 + Math.floor(rnd() * 3), () => LOOK.mourner()); }
          for (let i = 0; i < 60; i++) walker(near(P.necropolis, 9), () => rnd() < .5 ? LOOK.mourner() : LOOK.town([]));
          // a seller behind each stall and now and then a buyer or two in front of it
          for (const s of STALLS) { const ax = s.dy ? 1 : 0, ay = s.dx ? 1 : 0, sx = s.fx + s.dx * .4, sz = s.fy + s.dy * .4;
            add(LOOK.town(rnd() < .3 ? ['basket'] : []), sx, sz, sx, sz, Math.atan2(-s.dx, -s.dy));
            const nb = rnd() < .55 ? 1 + Math.floor(rnd() * 2) : 0;
            for (let i = 0; i < nb; i++) { const u = (rnd() - .5) * .9, bx = s.fx - s.dx * 1.05 + ax * u, bz = s.fy - s.dy * 1.05 + ay * u;
              if (clear(bx, bz, bx, bz)) add(LOOK.town(rnd() < .6 ? [pick(['basket', 'jar', 'sack'])] : []), bx, bz, bx, bz, Math.atan2(s.dx, s.dy)); } }
          return crowd;
        };
        { let made = null; Object.defineProperty(z, 'crowd', {get: () => made || (made = makeCrowd()), enumerable: false, configurable: true}); }
        // ---- market stalls (2026-12-11 (6)): stalls under awnings at the edges of the streets near the Emporium, the agora
        // of Rhakotis, the crossing of the two great streets, the Kibotos and the Serapeum, a seller behind each and buyers
        // in front (in the crowd). A stall takes a tile of 8 m at the edge of a street, so that the walker goes round it.
        // Their places, goods and numbers are estimates.
        const STALLS = [];
        {
          const taken = new Set([...z.districtDoors, ...z.npcs, ...z.furniture, ...(z.specialDoors || [])].map(o => o.x + ',' + o.y));
          for (const d of z.districtDoors) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) taken.add((d.x + a) + ',' + (d.y + b));
          const all = ['fish', 'bread', 'fruit', 'jars', 'cloth', 'glass', 'baskets', 'papyrus', 'herbs'];
          const where = [[P.emporium, 7, .5, ['fish', 'jars', 'cloth', 'glass', 'baskets', 'papyrus']], [P.agorion, 7, .45, ['bread', 'fruit', 'herbs', 'baskets', 'jars', 'cloth']],
                         [P.mesonpedion, 7, .4, all], [G.kibotos, 5, .45, ['fish', 'jars', 'fruit', 'baskets']], [P.serapeum, 5, .3, ['herbs', 'bread', 'fruit']]];
          let sd = 9091; const rr = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
          const setG = (x, y, ch) => { z.grid[y] = z.grid[y].slice(0, x) + ch + z.grid[y].slice(x + 1); };
          for (const [c, R, p, goods] of where) for (let y = Math.max(1, c[1] - R); y <= Math.min(H - 2, c[1] + R); y++) for (let x = Math.max(1, c[0] - R); x <= Math.min(W - 2, c[0] + R); x++) {
            if (rows[y][x] !== '.') continue;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              if (rows[y + dy][x + dx] !== 'L' || NECROC.has((x + dx) + ',' + (y + dy))) continue;
              const ax = dy ? 1 : 0, ay = dx ? 1 : 0;
              for (const o of [-1, 1]) {
                if (rr() > p) continue;
                const fx = up(x) + dx * KO + ax * o, fy = up(y) + dy * KO + ay * o;
                if (!z.grid[fy] || z.grid[fy][fx] !== '.' || taken.has(fx + ',' + fy)) continue;
                if (z.grid[fy - dy][fx - dx] !== '.' || z.grid[fy + ay][fx + ax] !== '.' || z.grid[fy - ay][fx - ax] !== '.') continue;   // the street stays open beside it
                setG(fx, fy, 'L'); taken.add(fx + ',' + fy);
                STALLS.push({fx, fy, dx, dy, kind: goods[Math.floor(rr() * goods.length)]});
              }
            }
          }
        }
        // ---- ships (2026-12-11 (6)): merchant ships moored along the quays of the Great Harbour and the Eunostos, boats on
        // the canal and the lake, ships coming in, going out and passing by (zone.fleet, drawn and moved by the engine).
        // Lucian (The Ship 5) describes the Isis, a grain ship from Egypt: 180 feet long, more than a quarter of that wide,
        // the mast with a huge yard held by a forestay, the high stern curving to a gilded beak, the figures of Isis on
        // either side of the prow, paintings and a scarlet topsail. A ship drawn after that description lies at the quay of
        // the Emporium (that she lies here is an estimate: Lucian's friends saw her at Piraeus, come from Pharos). The other
        // ships, their numbers, sizes, colours, places and ways, and the speed at which they go, are estimates.
        {
          const cl = (v, n) => Math.max(0, Math.min(n - 1, Math.round(v)));
          const wetT = (x, y) => rows[cl(y, H)][cl(x, W)] === '~';   // beyond the map: as the edge (the sea sheet goes on)
          const wetP = (x, y, m) => [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m], [m * .7, m * .7], [-m * .7, m * .7], [m * .7, -m * .7], [-m * .7, -m * .7]].every(([a, b]) => wetT(x + a, y + b));
          let seed = 51507; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const fleet = [], N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], hullC = ['#3f5f7a', '#a5523a', '#b38a3e', '#6b7a45', '#d8cdb4', '#5a4636', '#7a3b2a'];
          const ship = (o) => fleet.push({id: 's' + fleet.length, len: .6, kind: 'merchant', sail: 'furled', col: pick(hullC), ...o});
          // the Isis at the quay of the Emporium
          ship({x: 80.6, z: 55.16, h: 0, len: 1.36, kind: 'grain', sail: 'furled', col: '#2f4a66', isis: true, top: '#b3261e'});
          const berth = new Set(); for (let x = 78; x <= 84; x++) berth.add(x + ',55');
          // moored ships: a water tile with land on one side, water on the other and along a straight shore
          const harbours = [[62, 13, 118, 56, .6], [1, 32, 58, 58, .45], [100, 108, 174, 116, .25]];
          for (const [x0, y0, x1, y1, p] of harbours) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
            if (!wetT(x, y) || berth.has(x + ',' + y) || x < 0 || y < 0 || x >= W || y >= H) continue;
            for (const [dx, dy] of N4) {
              const land = rows[y + dy] && rows[y + dy][x + dx]; if (!land || land === '~') continue;
              const ax = dy ? 1 : 0, ay = dx ? 1 : 0;
              if (!wetT(x - dx, y - dy) || !wetT(x - dx + ax, y - dy + ay) || !wetT(x - dx - ax, y - dy - ay)) continue;
              const l1 = rows[y + dy + ay] && rows[y + dy + ay][x + dx + ax], l2 = rows[y + dy - ay] && rows[y + dy - ay][x + dx - ax];
              if ((!l1 || l1 === '~') && (!l2 || l2 === '~')) continue;
              if (fleet.some(s => Math.abs(s.x - x) + Math.abs(s.z - y) < 1.6)) continue;
              if (rnd() > p) continue;
              const big = rnd() < .55, len = big ? .5 + rnd() * .35 : .18 + rnd() * .14, off = .5 - (big ? .2 : .13);
              const h = Math.atan2(-ay, ax) + (rnd() < .5 ? Math.PI : 0);
              ship({x: x + dx * off, z: y + dy * off, h, len, kind: big ? 'merchant' : 'boat', sail: big ? 'furled' : 'none'});
            }
          }
          // ships at anchor out in the harbours
          for (let i = 0, n = 0; i < 400 && n < 14; i++) {
            const [x0, y0, x1, y1] = pick(harbours.slice(0, 2)), x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
            if (!wetP(x, y, 1.2) || fleet.some(s => Math.hypot(s.x - x, s.z - y) < 2.5)) continue;
            ship({x, z: y, h: rnd() * 6.28, len: .5 + rnd() * .4, sail: 'furled'}); n++;
          }
          // ships under way: a closed way (loop) or a way gone to and fro; the corners are rounded
          const round = (pts, loop) => { let p = pts.map(q => q.slice());
            for (let k = 0; k < 3; k++) { const out = loop ? [] : [p[0]], n = p.length;
              for (let i = 0; i < (loop ? n : n - 1); i++) { const a = p[i], b = p[(i + 1) % n]; out.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); }
              if (!loop) out.push(p[n - 1]); p = out; }
            return p; };
          const way = (pts, loop, m, ships) => { const path = round(pts, loop);
            const bad = path.filter(([x, y]) => !wetP(x, y, m)); if (bad.length) { console.warn('[fleet] a way crosses land', pts[0]); return; }
            for (const o of ships) ship({path, loop, sail: 'set', ...o}); };
          way([[104, -30], [104, -4], [100, 12], [91, 22], [85, 34], [82, 45], [80, 52], [84, 51], [86, 43], [87, 32], [95, 24], [107, 14], [111, -4], [111, -30]], true, .7,
            [{len: .8, v: .09, ph: .05}, {len: .65, v: .09, ph: .38}, {len: .7, v: .09, ph: .71, col: '#7a3b2a'}]);
          way([[66, 30], [76, 22], [92, 18], [100, 26], [86, 34], [84, 44], [74, 48], [66, 42]], true, .6,
            [{len: .22, v: .07, ph: 0, kind: 'boat', sail: 'none'}, {len: .26, v: .07, ph: .5, kind: 'boat'}, {len: .2, v: .07, ph: .25, kind: 'boat', sail: 'none'}]);
          way([[96, 28], [106, 22], [114, 30], [112, 36], [104, 34], [97, 34]], true, .6,
            [{len: .24, v: .06, ph: .2, kind: 'boat'}, {len: .2, v: .06, ph: .7, kind: 'boat', sail: 'none'}]);
          way([[-40, 40], [-4, 40], [18, 44], [36, 50], [30, 55], [12, 52], [-8, 48], [-40, 48]], true, .7,
            [{len: .7, v: .09, ph: .1}, {len: .5, v: .09, ph: .6}, {len: .24, v: .07, ph: .35, kind: 'boat'}]);
          way([[-60, -8], [240, -8], [240, -18], [-60, -18]], true, 1, [{len: .75, v: .1, ph: .02}, {len: .6, v: .1, ph: .27}, {len: .85, v: .1, ph: .52, col: '#7a3b2a'}, {len: .55, v: .1, ph: .77}]);
          // boats on the canal and on the lake (to and fro)
          { let a = 0, b = -1, s0 = -1; for (let x = 55; x <= 100; x++) if (wetT(x, 107)) { if (s0 < 0) s0 = x; if (x - s0 > b - a) { a = s0; b = x; } } else s0 = -1;
            if (b - a > 4) way([[a + .3, 107], [b - .3, 107]], false, .2, [{len: .2, v: .05, ph: .1, kind: 'river'}, {len: .18, v: .05, ph: 1.1, kind: 'river', sail: 'none'}]); }
          way([[110, 119], [176, 119]], false, .6, [{len: .24, v: .06, ph: .3, kind: 'river'}, {len: .22, v: .06, ph: 1.4, kind: 'river'}]);
          way([[118, 123], [190, 122]], false, .6, [{len: .2, v: .05, ph: .8, kind: 'river', sail: 'none'}]);
          z.fleet = fleet; z.fleetWater = -.05;
        }
        // ---- animals (2026-12-11 (4)): donkeys in the streets, camels at the Canopic gate, at the landings and on the
        // Canopic street, dogs, cats and hens by the houses, goats and sheep near the gates and the gardens. The engine
        // draws the nearest few dozen (zone.herd); their numbers, kinds and places are estimates.
        const makeHerd = () => {
          let seed = 7121; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const streets = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (rows[y][x] === '.' && z.grid[up(y)][up(x)] === '.') streets.push([x, y]);
          const near = (a, r) => streets.filter(([x, y]) => Math.max(Math.abs(x - a[0]), Math.abs(y - a[1])) <= r);
          const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], byHouse = streets.filter(([x, y]) => N4.some(([dx, dy]) => rows[y + dy][x + dx] === 'L'));
          const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0)) + 1; for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Z = Math.round(z0 + (z1 - z0) * i / n); if (!z.grid[Z] || z.grid[Z][X] !== '.') return false; } return true; };
          const herd = []; let nid = 0;
          const add = (kind, x0, z0, x1, z1, h, more) => { const len = Math.hypot(x1 - x0, z1 - z0);
            herd.push({id: 'h' + nid++, kind, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .22 + rnd() * .08, ph: rnd() * 2, h: h || 0, ...(more || {})}); };
          const walker = (cells, kind, more) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), dirs = N4.filter(([dx, dy]) => [1, 2].every(k => rows[y + dy * k] && rows[y + dy * k][x + dx * k] === '.'));
            if (!dirs.length) continue;
            const [dx, dy] = pick(dirs), L = 2 + Math.floor(rnd() * 3), lat = (rnd() - .5) * 3.2;
            let l = L; while (l > 1 && !(rows[y + dy * l] && rows[y + dy * l][x + dx * l] === '.')) l--;
            const x0 = up(x) + (dy ? lat : 0), z0 = up(y) + (dx ? lat : 0), x1 = up(x + dx * l) + (dy ? lat : 0), z1 = up(y + dy * l) + (dx ? lat : 0);
            if (!clear(x0, z0, x1, z1)) continue;
            add(kind, x0, z0, x1, z1, 0, typeof more === 'function' ? more() : more); return; } };
          // n animals of a kind on the edge of a street, by the wall of a house (or anywhere in the given cells)
          const byWall = (cells, kind, n, more) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), sides = N4.filter(([dx, dy]) => rows[y + dy][x + dx] === 'L'), [dx, dy] = sides.length ? pick(sides) : [0, 0];
            const lat = (rnd() - .5) * 3.4, bx = up(x) + dx * 2.05 + (dy || !sides.length ? lat : 0), bz = up(y) + dy * 2.05 + (dx || !sides.length ? (rnd() - .5) * 3.4 : 0);
            if (!clear(bx, bz, bx, bz)) continue;
            for (let i = 0; i < n; i++) { const X = bx + (rnd() - .5) * (dy || !sides.length ? 1.1 : .35), Z = bz + (rnd() - .5) * (dx || !sides.length ? 1.1 : .35);
              if (clear(X, Z, X, Z)) add(kind, X, Z, X, Z, rnd() * 6.28, typeof more === 'function' ? more(i) : more); }
            return; } };
          const gate = near(G.canopic, 8), west = near(G.necropolis, 7), harbour = near(P.emporium, 7), centre = near(P.mesonpedion, 10), avenue = streets.filter(([x, y]) => onAvenueCell(x, y));
          const landings = [...near(G.kibotos, 5), ...near([154, 101], 5)], gardens = [...near(P.gardens, 6), ...near(P.necropolis, 8)];
          // donkeys
          for (let i = 0; i < 600; i++) walker(streets, 'donkey'); for (let i = 0; i < 150; i++) walker(centre, 'donkey'); for (let i = 0; i < 150; i++) walker(harbour, 'donkey');
          for (let i = 0; i < 100; i++) walker(avenue, 'donkey'); for (let i = 0; i < 250; i++) byWall(byHouse, 'donkey', 1);
          // camels
          for (let i = 0; i < 30; i++) walker(gate, 'camel', () => ({load: rnd() < .6})); for (let i = 0; i < 12; i++) byWall(gate, 'camel', 2 + Math.floor(rnd() * 3), () => ({rest: rnd() < .6}));
          for (let i = 0; i < 12; i++) walker(landings, 'camel', () => ({load: rnd() < .7})); for (let i = 0; i < 6; i++) byWall(landings, 'camel', 2, () => ({rest: rnd() < .5}));
          for (let i = 0; i < 30; i++) walker(avenue.filter(([x]) => x > P.mesonpedion[0]), 'camel', () => ({load: rnd() < .6}));
          // dogs, cats and hens by the houses
          for (let i = 0; i < 350; i++) byWall(byHouse, 'dog', 1, {lying: true}); for (let i = 0; i < 250; i++) walker(streets, 'dog', () => ({v: .36 + rnd() * .1}));
          for (let i = 0; i < 450; i++) byWall(byHouse, 'cat', 1);
          for (let i = 0; i < 300; i++) byWall(byHouse, 'hen', 3 + Math.floor(rnd() * 3), (j) => ({cock: j === 0}));
          // goats and sheep near the gates and the gardens
          for (let i = 0; i < 60; i++) byWall(gardens, 'goat', 2 + Math.floor(rnd() * 3)); for (let i = 0; i < 20; i++) byWall([...gate, ...west], 'goat', 2 + Math.floor(rnd() * 2));
          for (let i = 0; i < 25; i++) byWall([...gate, ...west], 'sheep', 4 + Math.floor(rnd() * 4));
          return herd;
        };
        { let made = null; Object.defineProperty(z, 'herd', {get: () => made || (made = makeHerd()), enumerable: false, configurable: true}); }
        Object.assign(z, {herdScale: .45 / 1.85, herdR: 24, herdMax: 24, herdKindMax: {donkey: 7, camel: 6, dog: 4, cat: 4, hen: 8, goat: 6, sheep: 8}});   // at the size of the people of this map
        // the hook: blocks of houses, the walls, and the great buildings at their places
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[ZID] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#e7ddc8'), lime2 = St('#ddd0b3'), lime3 = St('#d2c3a0'), warm = St('#e3cfae'), roofC = St('#cdb894');
          const stone = St('#d8c59e'), marble = St('#eee8dc'), granite = St('#a5726a'), dark = St('#9f8a6a'), shade = St('#7d6c52');
          const wallS = St('#d3c3a1'), tile = St('#b98b62'), bronze = St('#9a7a44'), green = St('#5f7a3e'), hull = St('#6e4f35'), sail = St('#ece2cc');
          const hash = (x, y) => { let k = (x * 374761393 + y * 668265263) >>> 0; k = (k ^ (k >>> 13)) * 1274126177 >>> 0; return (k % 1000) / 1000; };
          const inMon = (x, y) => Object.values(MON).some(([a, b, c, d]) => x >= a - .5 && x <= c + .5 && y >= b - .5 && y <= d + .5);
          const col = (x, z, y0, ht, r = .022, c = marble) => { e.prism(xi(x, z, r, 8), y0, y0 + ht, c, M); e.box(x, y0 + ht - .015, z, r * 2.6, .03, r * 2.6, c, M); };
          // a gabled roof over (x, z) w × d, ridge along x (alongX) or z, eaves at y0
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          // a temple: podium, cella, a row of columns all round, entablature and pediments (front toward the given side)
          const temple = (x, z, w, d, ht, alongX, y = 0) => {
            e.box(x, y, z, w + .14, .07, d + .14, stone, M);
            e.box(x, y + .07, z, w * (alongX ? .7 : .62), ht, d * (alongX ? .62 : .7), lime, M);
            const nx = Math.max(4, Math.round(w / .16)), nz = Math.max(4, Math.round(d / .16));
            for (let i = 0; i < nx; i++) { const px = x - w / 2 + .05 + i * (w - .1) / (nx - 1); col(px, z - d / 2 + .05, y + .07, ht); col(px, z + d / 2 - .05, y + .07, ht); }
            for (let j = 1; j < nz - 1; j++) { const pz = z - d / 2 + .05 + j * (d - .1) / (nz - 1); col(x - w / 2 + .05, pz, y + .07, ht); col(x + w / 2 - .05, pz, y + .07, ht); }
            e.box(x, y + .07 + ht, z, w, .045, d, marble, M);
            gable(x, z, w, d, y + .115 + ht, (alongX ? d : w) * .16, tile, alongX);
          };
          // a court with porticoes on its sides (inner columns, a roof strip and a back wall); sides: which of n s w e
          const stoa = (x0, z0, x1, z1, ht, sides = 'nswe', step = .11, y = 0) => {
            const depth = .16, run = (ax, az, bx, bz, ox, oz) => {
              const len = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(len / step));
              for (let i = 0; i <= n; i++) col(ax + (bx - ax) * i / n, az + (bz - az) * i / n, y, ht, .016);
              const cx = (ax + bx) / 2 + ox * depth / 2, cz = (az + bz) / 2 + oz * depth / 2;
              const w = Math.abs(bx - ax) + (ox ? depth : 0) + .04, d = Math.abs(bz - az) + (oz ? depth : 0) + .04;
              e.box(cx, y + ht, cz, w, .04, d, roofC, PL);
              e.box((ax + bx) / 2 + ox * (depth + .02), y, (az + bz) / 2 + oz * (depth + .02), Math.abs(bx - ax) + (ox ? .04 : 0) + .04, ht + .04, Math.abs(bz - az) + (oz ? .04 : 0) + .04, lime2, M);
            };
            if (sides.includes('n')) run(x0, z0, x1, z0, 0, -1);
            if (sides.includes('s')) run(x0, z1, x1, z1, 0, 1);
            if (sides.includes('w')) run(x0, z0, x0, z1, -1, 0);
            if (sides.includes('e')) run(x1, z0, x1, z1, 1, 0);
          };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .025 * s, 5), 0, .12 * s, shade, M); e.prism(xi(x, z, .13 * s, 7), .1 * s, .26 * s, green, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .018 * s, 5), 0, .3 * s, shade, M); for (let k = 0; k < 6; k++) { const a = k * 1.047; e.quad([x, .3 * s, z], [x + Math.cos(a) * .16 * s, .25 * s, z + Math.sin(a) * .16 * s], [x + Math.cos(a + .25) * .16 * s, .25 * s, z + Math.sin(a + .25) * .16 * s], [x, .3 * s, z], green, FO, [x, -1, z]); } };

          // ---- the land beyond the edges of the map (the sea and the lake are the sea sheet): bare ground with fields and palms
          const ground = St('#cbb68f'), field = [St('#8d9a5a'), St('#a39a62'), St('#7f8f52')], EXT = 700;
          const edgeRuns = (cells) => { const out = []; let a = -1; cells.forEach((c, i) => { if (c && a < 0) a = i; if ((!c || i === cells.length - 1) && a >= 0) { out.push([a, c ? i : i - 1]); a = -1; } }); return out; };
          const landAt = (x, y) => rows[y][x] !== '~';
          for (const [a, b] of edgeRuns(rows.map((r, y) => landAt(0, y)))) { const ext = b - a >= 6 ? EXT : 4; e.box(-.5 - ext / 2, -.05, (a + b) / 2, ext, .062, b - a + 1, ground, h.we.earth); }
          for (const [a, b] of edgeRuns(rows.map((r, y) => landAt(W - 1, y)))) { const ext = b - a >= 6 ? EXT : 4; e.box(W - .5 + ext / 2, -.05, (a + b) / 2, ext, .062, b - a + 1, ground, h.we.earth); }
          for (const [a, b] of edgeRuns(rows[H - 1].split('').map((c, x) => c !== '~'))) e.box((a + b) / 2, -.05, H - .5 + EXT / 2, b - a + 1, .062, EXT, ground, h.we.earth);
          e.box(-.5 - EXT / 2, -.05, H - .5 + EXT / 2, EXT, .062, EXT, ground, h.we.earth);   // south-west: the land beyond the Necropolis (the lake lies to the south-east)
          // fields and palm groves just outside the walls to the east and the west (their extent is an estimate)
          for (let k = 0; k < 60; k++) { const side = k % 2 ? 1 : -1, r = hash(k, 91), r2 = hash(91, k);
            const fx = side > 0 ? W + 2 + r * 26 : -3 - r * 22, fz = 70 + r2 * 60;
            if (side > 0 ? fz < 40 : fz < 86) continue;
            e.box(fx, .012, fz, 2.2 + r2 * 2, .01, 1.2 + r * 1.4, field[k % 3], h.we.earth);
            if (r > .5) for (let j = 0; j < 4; j++) palm(fx - 1 + j * .7, fz + .9, .9 + hash(j, k) * .4); }
          // ---- houses: built without timber, on vaults, with flat roofs of rubble or paving (Bellum Alexandrinum 1.3).
          // A block of 40 m is drawn as one house round a court, as four or three narrower houses, as a tall house with
          // shops below, as a workshop yard or as a garden (2026-12-11 (4): more and smaller houses, terraces on the
          // roofs). The plans, the storeys (one storey about 4 m), what stands on the roofs and the colours are estimates.
          const fac = [lime, lime2, lime3, warm, St('#e9d9bd'), St('#d9c7a6')], doorC = St('#4b3726'), winC = St('#3a3028'), sillC = St('#efe6d2');
          const roofs = [St('#cdbf9f'), St('#c2b190'), St('#d5c8ab'), St('#b9a684')], reed = St('#b59a62'), court = St('#bfae8c');
          const awn = [St('#a5523a'), St('#3f5f7a'), St('#b38a3e'), St('#6b7a45'), St('#d8cdb4')];
          const street = (x, y) => rows[y] && rows[y][x] === '.';
          const onAvenue = new Set(DATA.avenue.map(([x, y]) => x + ',' + y));
          const doorAt = new Map(houseDoors.map(d => [d.x + ',' + d.y, d]));
          // a face toward a street: (cx, cz) its middle, (nx, nz) its way out, half its half width, ht its height; a door at
          // its foot (or the marked door of a house that can be entered), windows on the upper storeys, and on the
          // Canopic street the openings and awnings of shops
          const face = (cx, cz, nx, nz, half, ht, k, shop, inside, enter) => {
            const P0 = (u, y, o) => nz ? [cx + u, y, cz + nz * o] : [cx + nx * o, y, cz + u];
            const q = (u0, u1, y0, y1, c, o = .004) => e.quad(P0(u0, y0, o), P0(u1, y0, o), P0(u1, y1, o), P0(u0, y1, o), c, PL, inside);
            if (enter) {   // a door to enter: a frame of light stone and a painted board above it
              q(-.03, .03, 0, .098, doorC); q(-.038, -.029, 0, .106, sillC, .006); q(.029, .038, 0, .106, sillC, .006); q(-.04, .04, .098, .108, sillC, .007);
              q(-.034, .034, .112, .128, St(enter), .008);
            } else if (!shop) { const du = (hash(k, 7) - .5) * half; q(du - .022, du + .022, 0, .085, doorC); }
            const win = half > .3 ? [-.62, -.22, .22, .62] : [-.42, .42];
            for (const [lv, need] of [[.14, .19], [.235, .29], [.335, .39], [.435, .49]]) if (ht > need) for (const u of win) {
              if (enter && lv < .15 && Math.abs(u * half) < .07) continue;
              q(u * half - .012, u * half + .012, lv, lv + .03, winC); q(u * half - .016, u * half + .016, lv - .005, lv, sillC, .006);
            }
            if (shop) for (const u of half > .3 ? [-.5, .5] : [0]) { const c = awn[Math.floor(hash(k, u * 10 + 3) * 5)], u0 = u * half - .13, u1 = u * half + .13;
              q(u0 + .02, u1 - .02, 0, .085, doorC);
              e.quad(P0(u0, .1, .01), P0(u1, .1, .01), P0(u1, .072, .11), P0(u0, .072, .11), c, PL, [cx, -1, cz]); }
          };
          // the terrace on a roof and what stands on it: a room, the head of the stair, a shade of reeds, a light-well
          const roofTop = (x, z, w, d, ht, k) => {
            const r = hash(k, 11), r2 = hash(k, 13), y = ht + .001;
            e.quad([x - w / 2 + .012, y, z - d / 2 + .012], [x + w / 2 - .012, y, z - d / 2 + .012], [x + w / 2 - .012, y, z + d / 2 - .012], [x - w / 2 + .012, y, z + d / 2 - .012], roofs[k & 3], PL, [x, -1, z]);
            if (r < .2) e.box(x + (r2 - .5) * w * .45, ht, z + (r - .1) * d * 2, w * .32, .052, d * .3, fac[(k + 1) % 6], M);
            else if (r < .38) e.box(x - w / 2 + .05, ht, z - d / 2 + .05, .075, .045, .075, fac[(k + 2) % 6], M);
            else if (r < .52) { const yy = ht + .045, a = x - w * .22, b = z - d * .2, c = x + w * .22, f = z + d * .2;
              e.quad([a, yy, b], [c, yy, b], [c, yy, f], [a, yy, f], reed, PL, [x, -1, z]);
              for (const [px, pz] of [[a, b], [c, b], [a, f], [c, f]]) e.box(px, ht, pz, .008, .045, .008, shade, M); }
            else if (r < .64) e.quad([x - .05, y + .001, z - .05], [x + .05, y + .001, z - .05], [x + .05, y + .001, z + .05], [x - .05, y + .001, z + .05], shade, PL, [x, -1, z]);
          };
          const lot = (x, z, w, d, ht, k) => { e.box(x, 0, z, w, ht, d, fac[k % 6], M); roofTop(x, z, w, d, ht, k); };
          const SIDES = [[0, -1], [0, 1], [-1, 0], [1, 0]];
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (rows[y][x] !== 'L' || inMon(x, y) || NECROC.has(x + ',' + y)) continue;
            const r = hash(x, y), r2 = hash(y, x), r3 = hash(x + 7, y * 3), k = x * 131 + y, dr = doorAt.get(x + ',' + y);
            const st = (n) => .1 * n + .01, av = (dx, dy) => onAvenue.has((x + dx) + ',' + (y + dy));
            const enterOn = (dx, dy) => dr && dr.sx === dx && dr.sy === dy ? dr.color : null;
            const kind = dr ? (r < .5 ? 'court' : 'tall') : r < .26 ? 'four' : r < .46 ? 'court' : r < .64 ? 'row' : r < .84 ? 'tall' : r < .955 ? 'yard' : 'garden';
            if (kind === 'garden') { tree(x - .15, y - .1, .9 + r2 * .4); tree(x + .2, y + .15, .7 + r3 * .4); continue; }
            if (kind === 'four') {   // four houses of 20 m, each of one to three storeys
              for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
                const kk = k * 4 + a + 2 * b + 3, hh = st(1 + (hash(kk, 5) > .45) + (hash(kk, 9) > .8)), lx = x + a * .225, lz = y + b * .225;
                lot(lx, lz, .44, .44, hh, kk);
                for (const [dx, dy] of SIDES) if ((dx && dx === a) || (dy && dy === b)) if (street(x + dx, y + dy))
                  face(dx ? x + dx * .45 : lx, dy ? y + dy * .45 : lz, dx, dy, .21, hh, kk, av(dx, dy), [lx, hh / 2, lz], null);
              }
            } else if (kind === 'court') {   // a house round a court: four wings, the street side higher
              const o = .45, t = .16, hN = st(1 + (r2 > .45) + (r2 > .85)), hS = st(1 + (r3 > .6)), hW = st(1), hE = st(1 + (r2 > .7)), c = fac[Math.floor(r3 * 6) % 6], c2 = fac[Math.floor(r2 * 6) % 6];
              e.box(x, 0, y - o + t / 2, 2 * o, hN, t, c, M); e.box(x, 0, y + o - t / 2, 2 * o, hS, t, c2, M);
              e.box(x - o + t / 2, 0, y, t, hW, 2 * o - 2 * t, c, M); e.box(x + o - t / 2, 0, y, t, hE, 2 * o - 2 * t, c2, M);
              for (const [cx, cz, w, d, hh, i] of [[x, y - o + t / 2, 2 * o, t, hN, 0], [x, y + o - t / 2, 2 * o, t, hS, 1]]) e.quad([cx - w / 2 + .01, hh + .001, cz - d / 2 + .01], [cx + w / 2 - .01, hh + .001, cz - d / 2 + .01], [cx + w / 2 - .01, hh + .001, cz + d / 2 - .01], [cx - w / 2 + .01, hh + .001, cz + d / 2 - .01], roofs[(k + i) & 3], PL, [cx, -1, cz]);
              e.box(x, .002, y, 2 * o - 2 * t, .004, 2 * o - 2 * t, court, PL);                                           // the paved court
              if (r3 > .55) e.box(x - o + .12, hN, y - o + .1, .16, .06, .14, c2, M);                                         // a room on the roof
              if (r2 > .72) for (const [a, b] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) col(x + a, y + b, 0, .09, .01);   // a peristyle
              else if (r2 < .3) tree(x, y, .55);                                                                             // a tree in the court
              else e.prism(xi(x + .08, y + .06, .02, 6), 0, .025, stone, M);                                                 // the well-head of the cistern
              const hs = [hN, hS, hW, hE];
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * o, y + dy * o, dx, dy, o, hs[i], k + i, av(dx, dy), [x, .05, y], enterOn(dx, dy)); });
            } else if (kind === 'row') {   // three narrow houses along the street, a yard and a low building behind
              let side = SIDES.find(([dx, dy]) => av(dx, dy)) || SIDES.find(([dx, dy]) => street(x + dx, y + dy)) || [0, 1];
              const [dx, dy] = side, ax = dy ? 1 : 0, az = dx ? 1 : 0;   // (ax, az): along the street
              for (let i = -1; i <= 1; i++) {
                const kk = k * 3 + i + 1, hh = st(2 + (hash(kk, 5) > .4) + (hash(kk, 9) > .85)), cx = x + dx * .2 + ax * i * .3, cz = y + dy * .2 + az * i * .3;
                e.box(cx, 0, cz, ax ? .29 : .5, hh, az ? .29 : .5, fac[kk % 6], M); roofTop(cx, cz, ax ? .29 : .5, az ? .29 : .5, hh, kk);
                face(x + dx * .45 + ax * i * .3, y + dy * .45 + az * i * .3, dx, dy, .14, hh, kk, av(dx, dy), [cx, hh / 2, cz], null);
              }
              const bx = x - dx * .36, bz = y - dy * .36;
              lot(bx, bz, ax ? .9 : .18, az ? .9 : .18, st(1), k + 5);                                                        // the low building behind
              e.box(x - dx * .1, .002, y - dy * .1, ax ? .86 : .34, .004, az ? .86 : .34, court, PL);                        // the yard
              for (const s of [-1, 1]) e.box(x + ax * s * .44 - dx * .1, 0, y + az * s * .44 - dy * .1, ax ? .02 : .36, .06, az ? .02 : .36, fac[(k + 3) % 6], M);
              if (street(x - dx, y - dy)) face(x - dx * .45, y - dy * .45, -dx, -dy, .45, st(1), k + 7, av(-dx, -dy), [bx, .05, bz], null);
            } else if (kind === 'tall') {   // a tall house of three to five storeys, with shops on the Canopic street
              const hT = st(3 + (r2 > .6) + (r2 > .92)), c = fac[Math.floor(r3 * 6) % 6];
              e.box(x, 0, y, .88, hT, .88, c, M); roofTop(x, y, .88, .88, hT, k);
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * .44, y + dy * .44, dx, dy, .44, hT, k + i, av(dx, dy) && !enterOn(dx, dy), [x, .05, y], enterOn(dx, dy)); });
            } else {   // a workshop: low sheds on two sides of a yard, a kiln and jars
              const c = fac[Math.floor(r3 * 6) % 6], a = r2 < .5 ? -1 : 1;
              e.box(x, 0, y - .3, .88, st(1), .28, c, M); e.box(x + a * .3, 0, y + .14, .28, st(1), .6, c, M);
              e.quad([x - .43, st(1) + .001, y - .43], [x + .43, st(1) + .001, y - .43], [x + .43, st(1) + .001, y - .17], [x - .43, st(1) + .001, y - .17], roofs[k & 3], PL, [x, -1, y]);
              e.box(x - a * .14, .002, y + .14, .56, .004, .58, court, PL);
              e.box(x - a * .44, 0, y + .14, .02, .05, .6, c, M); e.box(x - a * .14, 0, y + .44, .58, .05, .02, c, M);
              e.prism(xi(x - a * .2, y + .2, .055, 7), 0, .07, St('#a0705a'), M, St('#3a2a22'));                               // a kiln
              for (let j = 0; j < 3; j++) e.prism(xi(x - a * (.02 + j * .05), y + .02, .014, 5), 0, .03, tile, M);           // jars
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * .45, y + dy * .45, dx, dy, .45, st(1), k + i, false, [x, .05, y], null); });
            }
          }
          // ---- the Necropolis (2026-12-11 (6); see NECRO above): each block has a low wall with an opening. Underground tombs
          // are seen by their open courts cut in the rock and the stairs that go down to them, with an altar and a small
          // shelter above; built tombs with gables, steps or a pyramid; graves with stelae, some painted; gardens with palms;
          // embalming houses with sheds, tables, jars and linen hung to dry. All forms, sizes and colours are estimates.
          {
            const rock = St('#c9b48e'), pit = St('#2f261e'), pitF = St('#4a3c2e'), stuc = St('#e8dfca'), stuc2 = St('#d6c9ad'), stele = St('#e9e1cc'), earth = St('#b9a27a');
            const paints = [St('#9a4a32'), St('#3f5f7a'), St('#b38a3e'), St('#5f7a3e')], encW = St('#cbb894'), linenC = St('#efe8d6'), wood = St('#6a4a2e'), bed = St('#6f8a45');
            const encl = (x, z, half, ht, gap) => { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dz], i) => {
              for (const [a, b] of i === gap ? [[-half, -.09], [.09, half]] : [[-half, half]]) { const m = (a + b) / 2, l = b - a;
                if (dx) e.box(x + dx * half, 0, z + m, .025, ht, l, encW, M); else e.box(x + m, 0, z + dz * half, l, ht, .025, encW, M); } }); };
            const flat = (x0, z0, x1, z1, y, c) => e.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], c, PL, [(x0 + x1) / 2, -1, (z0 + z1) / 2]);
            const court = (cx, cz, w, d, k) => {   // the court of an underground tomb, the stair coming down to it from the north
              for (const [ox, oz, ww, dd] of [[0, d / 2 + .025, w + .1, .05], [-w / 2 - .025, 0, .05, d], [w / 2 + .025, 0, .05, d], [-w / 4 - .045, -d / 2 - .025, w / 2 - .04, .05], [w / 4 + .045, -d / 2 - .025, w / 2 - .04, .05]])
                e.box(cx + ox, 0, cz + oz, ww, .042, dd, rock, M);
              flat(cx - w / 2, cz - d / 2, cx + w / 2, cz + d / 2, .029, pit); flat(cx - w * .32, cz - d * .3, cx + w * .32, cz + d * .34, .03, pitF);
              for (let i = 0; i < 3; i++) { const u = (i - 1) * w * .3; flat(cx + u - .025, cz + d / 2 - .035, cx + u + .025, cz + d / 2 - .005, .031, pit); }   // doorways of the burial rooms
              for (let s = 0; s < 7; s++) { const f = s / 7, c = St(['#b8a47e', '#a8946e', '#968260', '#806e52', '#6a5a44', '#584a38', '#463a2e'][s]);
                flat(cx - .045, cz - d / 2 - .16 + f * .2, cx + .045, cz - d / 2 - .16 + (f + 1 / 7) * .2, .029 + s * .0002, c); }
              for (const sx of [-1, 1]) e.box(cx + sx * .058, 0, cz - d / 2 - .07, .02, .05, .18, rock, M);   // the low walls along the stair
            };
            const naiskos = (x, z, w, d, ht, alongX) => { e.box(x, 0, z, w + .025, .02, d + .025, rock, M); e.box(x, .02, z, w, ht, d, stuc, M); gable(x, z, w + .012, d + .012, .02 + ht, (alongX ? d : w) * .28, St('#b98b62'), alongX); };
            for (const n of NECRO) {
              const {x, y, kind, k} = n, r1 = hash(k, 3), r2 = hash(k, 7), r3 = hash(k, 11);
              flat(x - .98, y - .98, x + .98, y + .98, .026, earth);   // the ground within the walls of the block: earth, not paving (estimate)
              encl(x, y, .92, kind === 'embalm' ? .08 : .05, Math.floor(r1 * 4));
              if (kind === 'hypogeum') {
                const two = r2 > .55;
                court(two ? x - .4 : x - .05, y + .1 + (r3 - .5) * .2, .46, .4, k);
                if (two) court(x + .45, y - .15, .34, .3, k + 1);
                const ax = two ? x + .45 : x + .55, az = two ? y + .45 : y + .5;
                e.box(ax, 0, az, .05, .035, .05, stone, M); e.box(ax, .035, az, .065, .008, .065, stuc, M);   // an altar
                if (r1 > .4) { e.box(x - .6, 0, y - .6, .22, .07, .16, stuc2, M); e.box(x - .6, .07, y - .6, .25, .008, .19, St('#b9a684'), PL); }   // a shelter for the meals at the tomb
                if (r3 > .35) palm(x + .7, y - .7, .7 + r2 * .3);
              } else if (kind === 'tomb') {
                const spots = [[-.5, -.45], [.45, -.45], [-.5, .45], [.45, .45]];
                spots.forEach(([a, b], i) => { const q = hash(k, i + 20), tx = x + a, tz = y + b;
                  if (q < .4) naiskos(tx, tz, .26, .2, .1 + q * .08, i % 2 === 0);
                  else if (q < .65) for (let s = 0; s < 3; s++) e.box(tx, s * .035, tz, .26 - s * .07, .035, .26 - s * .07, [stuc, stuc2, stuc][s], M);
                  else if (q < .85) { const h0 = .05, s2 = .13, ap = [tx, h0 + .16, tz]; e.box(tx, 0, tz, s2 * 2, h0, s2 * 2, stuc2, M);
                    for (const [p0, p1] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) e.tri([tx + p0[0] * s2, h0, tz + p0[1] * s2], [tx + p1[0] * s2, h0, tz + p1[1] * s2], ap, stuc, M, [tx, h0, tz]); }
                  else { e.box(tx, 0, tz, .3, .06, .08, stuc2, M); for (let j = 0; j < 4; j++) e.box(tx - .11 + j * .073, .06, tz, .03, .06, .02, stele, M); }   // a bench with stelae
                  if (q < .85) { const fz = tz + (q < .4 ? .102 : .132), fy = q < .4 ? .02 : .002; e.quad([tx - .02, fy, fz], [tx + .02, fy, fz], [tx + .02, fy + .05, fz], [tx - .02, fy + .05, fz], pit, PL, [tx, .04, tz]); }   // the door
                });
                if (r2 > .5) tree(x, y, .6);
              } else if (kind === 'graves') {   // a cemetery on the surface: graves in rows, a stele at the head of many of them
                for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { if (hash(k + i * 7, j) < .18) continue;
                  const gx = x - .72 + j * .288, gz = y - .66 + i * .33, c = [stuc, stuc2, earth][Math.floor(hash(j, k + i) * 3)];
                  e.box(gx, 0, gz, .07, .036 + hash(i, j + k) * .012, .15, c, M);
                  if (hash(k * 3 + i, j) < .7) { e.box(gx, 0, gz - .085, .05, .07, .012, stele, M);
                    if (hash(k * 5 + i, j) < .5) e.quad([gx - .017, .036, gz - .0915], [gx + .017, .036, gz - .0915], [gx + .017, .062, gz - .0915], [gx - .017, .062, gz - .0915], paints[(i + j + k) % 4], PL, [gx, .03, gz]); }
                }
              } else if (kind === 'garden') {   // a garden of the dead: palms, trees, beds and a well
                for (let i = 0; i < 4; i++) palm(x - .6 + i * .4, y - .6 + hash(k, i) * .2, .7 + hash(i, k) * .4);
                for (let i = 0; i < 3; i++) tree(x - .5 + i * .5, y + .5, .6 + hash(k, i + 5) * .4);
                for (let i = 0; i < 3; i++) e.box(x - .45 + i * .45, 0, y + .02, .3, .038, .18, bed, FO);
                e.prism(xi(x + .62, y + .05, .035, 8), 0, .03, stone, M);
              } else {   // an embalming house: a court with sheds, tables, jars and linen hung to dry
                e.box(x, 0, y - .6, 1.5, .1, .3, stuc2, M); flat(x - .76, y - .76, x + .76, y - .44, .101, St('#cdbf9f'));
                e.box(x - .6, 0, y + .2, .3, .1, .9, stuc2, M); flat(x - .76, y - .26, x - .44, y + .66, .101, St('#cdbf9f'));
                for (let i = 0; i < 3; i++) e.box(x - .05 + i * .25, 0, y - .1, .18, .04, .07, wood, M);   // tables
                for (let i = 0; i < 6; i++) e.prism(xi(x + .1 + (i % 3) * .14, y + .25 + Math.floor(i / 3) * .1, .02, 6), 0, .05, St('#a0705a'), M);   // jars
                for (const sx of [-1, 1]) e.box(x + .3 + sx * .35, 0, y + .65, .012, .11, .012, wood, M);
                for (let i = 0; i < 5; i++) { const lx = x + .03 + i * .13; e.quad([lx - .05, .105, y + .65], [lx + .05, .105, y + .65], [lx + .05, .05, y + .652], [lx - .05, .05, y + .652], linenC, PL, [lx, .08, y + .9]);
                  e.quad([lx - .05, .105, y + .65], [lx + .05, .105, y + .65], [lx + .05, .05, y + .648], [lx - .05, .05, y + .648], linenC, PL, [lx, .08, y + .4]); }
              }
            }
          }
          // ---- market stalls (2026-12-11 (6); see STALLS above): a counter with goods under an awning on four poles
          {
            const tableC = St('#8a6a46'), poleC = St('#5a4030'), awn = [St('#a5523a'), St('#3f5f7a'), St('#b38a3e'), St('#6b7a45'), St('#d8cdb4'), St('#7a3b2a')];
            const GOODS = {fish: [St('#9aa3a6'), St('#7d8a8e')], bread: [St('#b07a3e'), St('#c99a5a')], fruit: [St('#d08a2a'), St('#7a8a3a'), St('#6a3a5a'), St('#c9b04a')],
              jars: [St('#b5734a'), St('#a06a44')], cloth: [St('#a5523a'), St('#3f5f7a'), St('#d8cdb4'), St('#b38a3e')], glass: [St('#6fa39a'), St('#9bc0b0'), St('#5a8a9a')],
              baskets: [St('#b59a62'), St('#a0844e')], papyrus: [St('#ddd0a2'), St('#cbb98a')], herbs: [St('#5f7a3e'), St('#7a8a4a')]};
            for (const s of STALLS) {
              const cx = (s.fx - KO) / KS, cz = (s.fy - KO) / KS, {dx, dy} = s, ax = dy ? 1 : 0, az = dx ? 1 : 0, k = s.fx * 7 + s.fy * 13, A = .075, Dp = .035;
              const at = (u, v) => [cx + ax * u + dx * v, cz + az * u + dy * v];   // u along the edge of the street, v toward the houses
              e.box(cx, 0, cz, ax ? .15 : .07, .04, az ? .15 : .07, tableC, M);
              for (const u of [-A, A]) for (const v of [-Dp - .01, Dp + .03]) { const [px, pz] = at(u, v); e.box(px, 0, pz, .006, v > 0 ? .13 : .112, .006, poleC, M); }
              const [a0x, a0z] = at(-A - .012, Dp + .04), [a1x, a1z] = at(A + .012, Dp + .04), [a2x, a2z] = at(A + .012, -Dp - .03), [a3x, a3z] = at(-A - .012, -Dp - .03);
              e.quad([a0x, .13, a0z], [a1x, .13, a1z], [a2x, .112, a2z], [a3x, .112, a3z], awn[Math.floor(hash(k, 5) * awn.length)], PL, [cx, -1, cz]);
              const gc = GOODS[s.kind] || GOODS.jars;
              for (let i = 0; i < 5; i++) { const u = -A + .015 + i * (2 * A - .03) / 4, [px, pz] = at(u, (hash(k, i) - .5) * .02), c = gc[i % gc.length];
                if (s.kind === 'jars') e.prism(xi(px, pz, .009, 6), .04, .066, c, M);
                else if (s.kind === 'baskets' || s.kind === 'glass') e.prism(xi(px, pz, s.kind === 'glass' ? .006 : .011, 6), .04, s.kind === 'glass' ? .055 : .052, c, M);
                else if (s.kind === 'fish') e.box(px, .04, pz, ax ? .022 : .008, .004, az ? .022 : .008, c, M);
                else if (s.kind === 'cloth' || s.kind === 'papyrus') e.box(px, .04, pz, .022, .006 + (i % 3) * .004, .022, c, M);
                else e.prism(xi(px, pz, .01, 6), .04, .046 + hash(k, i + 9) * .006, c, M); }
              if (hash(k, 3) < .5) { const [px, pz] = at(A + .03, -Dp - .015); e.prism(xi(px, pz, .012, 6), 0, .03, gc[0], M); }   // more goods on the ground
            }
          }
          // ---- the circuit of the walls: a line of 8 m and about 11 m high, with towers at intervals (thickness, height,
          // spacing of the towers are estimates). The line follows the tiles kept closed in the walking grid (wallTiles).
          {
            const WH = .28, cell = 1 / KS, on = new Set(z.wallTiles.map(([a, b]) => a + ',' + b)), done = new Set();
            const cxy = (f) => (f - KO) / KS;
            for (const [fx, fy] of z.wallTiles) {
              if (done.has(fx + ',' + fy)) continue;
              let ex = fx; while (on.has((ex + 1) + ',' + fy) && !done.has((ex + 1) + ',' + fy)) ex++;
              if (ex > fx) { for (let a = fx; a <= ex; a++) done.add(a + ',' + fy); e.box((cxy(fx) + cxy(ex)) / 2, 0, cxy(fy), (ex - fx + 1) * cell, WH, cell, wallS, M); continue; }
              let ey = fy; while (on.has(fx + ',' + (ey + 1)) && !done.has(fx + ',' + (ey + 1))) ey++;
              for (let b = fy; b <= ey; b++) done.add(fx + ',' + b);
              e.box(cxy(fx), 0, (cxy(fy) + cxy(ey)) / 2, cell, WH, (ey - fy + 1) * cell, wallS, M);
            }
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (rows[y][x] === '#' && hash(x * 5, y * 7) < .16) {
              e.box(x, 0, y, .3, .4, .3, wallS, M); e.box(x, .4, y, .33, .02, .33, lime3, M);
            }
          }
          // ---- the Canopic street: a row of columns on each side (Achilles Tatius 5.1; which street, the spacing of about 10 m
          // and the thickness of about 1 m are estimates). Since the city is drawn five times larger, the columns are thinner than before.
          for (const [x, y] of DATA.avenue) for (const side of [-1, 1]) {
            if (rows[y + side] && rows[y + side][x] === '.') continue;   // no column across a side street
            for (const dx of [-.375, -.125, .125, .375]) col(x + dx, y + side * .44, 0, .2, .014);
            e.box(x, .2, y + side * .47, 1.0, .03, .1, roofC, PL);
          }
          const at = (k) => [P[k][0], P[k][1]], mid = (k) => [(MON[k][0] + MON[k][2]) / 2, (MON[k][1] + MON[k][3]) / 2];
          // ---- the Pharos: a square storey, an octagonal storey and a round one with the lantern and a statue,
          // in a walled court on the eastern point of the island (about 100 m in all; the proportions are estimates)
          { const [x, y] = mid('pharos');
            e.box(x, 0, y, 2.6, .12, 2.6, stone, M);
            for (const [dx, dz, w, d] of [[0, -1.25, 2.6, .1], [0, 1.25, 2.6, .1], [-1.25, 0, .1, 2.6], [1.25, 0, .1, 2.6]]) e.box(x + dx, .12, y + dz, w, .14, d, wallS, M);
            for (const [dx, dz] of [[-1.25, -1.25], [1.25, -1.25], [-1.25, 1.25], [1.25, 1.25]]) e.box(x + dx, .12, y + dz, .22, .24, .22, wallS, M);
            e.prism([[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]], .12, .5, stone, M);
            e.prism([[x - .46, y - .46], [x + .46, y - .46], [x + .46, y + .46], [x - .46, y + .46]], .5, 1.75, lime, M);
            e.box(x, 1.75, y, 1.0, .05, 1.0, marble, M);
            e.prism(xi(x, y, .4, 8, Math.PI / 8), 1.8, 2.55, lime, M);
            e.box(x, 2.55, y, .86, .04, .86, marble, M);
            e.prism(xi(x, y, .22, 16), 2.59, 2.95, lime, M);
            for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; col(x + Math.cos(a) * .18, y + Math.sin(a) * .18, 2.95, .16, .025); }
            e.prism(xi(x, y, .2, 16), 3.11, 3.15, marble, M);
            e.prism(xi(x, y, .05, 8), 3.15, 3.35, bronze, M); }
          // ---- the Serapeum (2026-12-11 (8)), with the measures of the Roman precinct given by PAThs (after McKenzie,
          // Gibson & Reyes 2004 and Pensabene 1993): a colonnaded court of about 205.70 x 105.55 m on the only hill of the
          // city, a double row of grey granite columns about 7 m high on the north, east and south sides, a central propylon
          // on the east reached by a stair of about a hundred steps (sixteen are drawn), the temple of about 21 x 31 m with
          // six red granite columns across the front and eight on the other sides, the shrine of Harpocrates against its east
          // side, a square pool of about 10.5 m before the entrance, a south building of 24.60 x 27.50 m; rooms for books
          // within the colonnade on the west (Aphthonius; McKenzie et al.). The court long from north to south, the temple in
          // the northern part facing south, the heights and the places of the pool, the Nilometer and the statues are
          // estimates (as in the precinct walked at true size). The great column of the end of the 3rd century is not drawn.
          { const [x, y] = mid('serapeum'), mm = v => v / 40, W = mm(105.55), D = mm(205.7), H0 = .34, rockC = St('#b9a27e'), greyG = St('#8f948d'), pool = St('#4f8a99'), pit = St('#2c241e');
            const X0 = x - W / 2, X1 = x + W / 2, Z0 = y - D / 2, Z1 = y + D / 2;
            e.box(x + .05, 0, y, W + .95, H0 * .55, D + .8, rockC, M); e.box(x, H0 * .55, y, W + .35, H0 * .45, D + .3, dark, M);   // the hill and the platform
            const sx0 = X1 + .175;   // the stair from the east, between two walls
            for (let k = 0; k < 16; k++) e.box(sx0 + k * .04, 0, y, .041, H0 * (1 - k / 16), .3, k % 2 ? stone : lime2, M);
            for (const sd of [-1, 1]) e.box(sx0 + .32, 0, y + sd * .165, .66, H0 * .62, .03, dark, M);
            const WH = .2;   // the wall round the court (about 8 m), with the gate in the middle of the east side
            e.box(x, H0, Z0, W, WH, .025, lime2, M); e.box(x, H0, Z1, W, WH, .025, lime2, M); e.box(X0, H0, y, .025, WH, D, lime2, M);
            for (const sd of [-1, 1]) e.box(X1, H0, y + sd * (D / 4 + .07), .025, WH, D / 2 - .14, lime2, M);
            for (const dz of [-.09, -.03, .03, .09]) col(X1 + .045, y + dz, H0, .13, .009, greyG);   // the propylon
            e.box(X1 + .03, H0 + .13, y, .08, .02, .25, marble, M); gable(X1 + .03, y, .08, .25, H0 + .15, .035, tile, false);
            const rowC = (ax, az, bx, bz, n) => { for (let i = 0; i <= n; i++) col(ax + (bx - ax) * i / n, az + (bz - az) * i / n, H0, .095, .006, greyG); };
            for (const t of [.06, .14]) {   // two rows of columns on the north, east and south
              rowC(X0 + .24, Z0 + t, X1 - .04, Z0 + t, 24); rowC(X0 + .24, Z1 - t, X1 - .04, Z1 - t, 24);
              rowC(X1 - t, Z0 + .04, X1 - t, y - .14, 23); rowC(X1 - t, y + .14, X1 - t, Z1 - .04, 23);
            }
            rowC(X0 + .2, Z0 + .04, X0 + .2, Z1 - .04, 52);   // one row before the rooms on the west
            e.box(x + .1, H0 + .095, Z0 + .1, W - .2, .012, .2, roofC, PL); e.box(x + .1, H0 + .095, Z1 - .1, W - .2, .012, .2, roofC, PL);
            e.box(X1 - .1, H0 + .095, y, .2, .012, D - .2, roofC, PL);
            e.box(X0 + .1, H0, y, .17, .105, D - .05, lime2, M); e.box(X0 + .1, H0 + .105, y, .19, .01, D - .05, roofC, PL);   // the rooms on the west
            e.box(x + .08, H0, y, W - .5, .004, D - .45, St('#ddd2bb'), PL);   // the paved court
            const px = X1 - .32;   // the pool inside the entrance
            e.box(px, H0, y, .29, .012, .29, stone, M); e.quad([px - .13, H0 + .013, y - .13], [px + .13, H0 + .013, y - .13], [px + .13, H0 + .013, y + .13], [px - .13, H0 + .013, y + .13], pool, PL, [px, -1, y]);
            const tx = x, tz = Z0 + 1.2, tw = mm(21), td = mm(31), th = .15;   // the temple: six columns across the front (south) and back, eight on the sides
            e.box(tx, H0, tz, tw + .03, .01, td + .03, stone, M);
            e.box(tx, H0 + .01, tz - .02, tw * .55, th, td * .7, lime, M);
            for (let i = 0; i < 6; i++) { const cx = tx - tw / 2 + .02 + i * (tw - .04) / 5; col(cx, tz - td / 2 + .02, H0 + .01, th, .008, granite); col(cx, tz + td / 2 - .02, H0 + .01, th, .008, granite); }
            for (let j = 1; j < 7; j++) { const cz = tz - td / 2 + .02 + j * (td - .04) / 7; col(tx - tw / 2 + .02, cz, H0 + .01, th, .008, granite); col(tx + tw / 2 - .02, cz, H0 + .01, th, .008, granite); }
            e.box(tx, H0 + .01 + th, tz, tw + .01, .025, td + .01, marble, M); gable(tx, tz, tw + .01, td + .01, H0 + .035 + th, .06, tile, false);
            e.box(tx, H0, tz + td / 2 + .04, .2, .008, .05, lime2, M);   // the steps on the south
            e.box(tx, H0, tz + td / 2 + .11, .03, .025, .03, marble, M);   // the altar
            e.box(tx + tw / 2 + .08, H0, tz, mm(5), .07, mm(8.8), lime2, M); gable(tx + tw / 2 + .08, tz, mm(5), mm(8.8), H0 + .07, .02, tile, false);   // the shrine of Harpocrates
            e.quad([tx + .2, H0 + .006, tz + td / 2 + .07], [tx + .26, H0 + .006, tz + td / 2 + .07], [tx + .26, H0 + .006, tz + td / 2 + .13], [tx + .2, H0 + .006, tz + td / 2 + .13], pit, PL, [0, -1, 0]);   // the way down to the passages
            const sbz = Z1 - .9;   // the south building
            e.box(x - .05, H0, sbz, mm(24.6), .13, mm(27.5), lime2, M); e.box(x - .05, H0 + .13, sbz, mm(24.6) + .02, .01, mm(27.5) + .02, roofC, PL);
            const nx = X1 - .55, nz = Z1 - .45;   // the Nilometer: a stair going down into a shaft
            e.box(nx, H0, nz, .1, .008, .11, stone, M); e.quad([nx - .04, H0 + .009, nz - .05], [nx + .04, H0 + .009, nz - .05], [nx + .04, H0 + .009, nz + .05], [nx - .04, H0 + .009, nz + .05], pit, PL, [0, -1, 0]);
            for (const [qx, qz] of [[x - .55, y - .4], [x + .55, y - .5], [x - .55, y + .5], [x + .55, y + .6]]) {   // statues on bases in the court (Ammianus)
              e.box(qx, H0, qz, .03, .03, .03, marble, M); e.prism(xi(qx, qz, .008, 6), H0 + .03, H0 + .08, St('#e8e2d6'), M); }
          }
          // ---- the theatre above the royal harbour (Strabo): the cavea opens to the north, toward the sea
          { const cx = 104, cz = 53.75, R = 1.5, rows_ = 7, n = 20, P2 = (a, r, yy) => [cx + Math.cos(a) * r, yy, cz + Math.sin(a) * r];
            for (let k = 0; k < rows_; k++) { const r0 = .45 + k * (R - .45) / rows_, r1 = r0 + (R - .45) / rows_, yy = (k + 1) * .03;
              for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;
                e.quad(P2(a0, r0, yy), P2(a1, r0, yy), P2(a1, r1, yy), P2(a0, r1, yy), k % 2 ? stone : lime2, M, [cx, -5, cz]);
                e.quad(P2(a0, r0, yy - .03), P2(a1, r0, yy - .03), P2(a1, r0, yy), P2(a0, r0, yy), lime3, M, P2(am, r0 + 2, yy)); } }
            for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;   // the outer wall
              e.quad(P2(a0, R, 0), P2(a1, R, 0), P2(a1, R, rows_ * .03 + .05), P2(a0, R, rows_ * .03 + .05), lime2, M, P2(am, R - 1, .1)); }
            e.box(cx, 0, cz - .12, 2.4, .2, .22, lime, M);                                  // the stage building
            for (let i = 0; i < 9; i++) col(cx - 1.0 + i * .25, cz - .26, 0, .17, .015); }
          // ---- the Caesareum: a precinct with porticoes and the temple; the two obelisks stand by the harbour (Pliny 36.69)
          { const [x, y] = mid('caesareum'); stoa(x - 2.3, y - 1.8, x + 2.3, y + 1.8, .2, 'nswe', .24);
            temple(x, y + .2, .9, 1.4, .3, false);
            for (const [dx, dz] of [[-1.5, -1], [1.5, -1], [-1.5, 1.2], [1.5, 1.2]]) tree(x + dx, y + dz, .8);
            const [ox, oy] = at('obelisks');
            for (const d of [-.35, .35]) { e.box(ox + d, 0, oy, .2, .05, .2, granite, M); e.prism([[ox + d - .06, oy - .06], [ox + d + .06, oy - .06], [ox + d + .06, oy + .06], [ox + d - .06, oy + .06]], .05, .55, granite, M);
              e.tri([ox + d - .06, .55, oy - .06], [ox + d + .06, .55, oy - .06], [ox + d, .62, oy], granite, M, [ox + d, .5, oy + .1]); e.tri([ox + d + .06, .55, oy - .06], [ox + d + .06, .55, oy + .06], [ox + d, .62, oy], granite, M, [ox + d - .1, .5, oy]);
              e.tri([ox + d + .06, .55, oy + .06], [ox + d - .06, .55, oy + .06], [ox + d, .62, oy], granite, M, [ox + d, .5, oy - .1]); e.tri([ox + d - .06, .55, oy + .06], [ox + d - .06, .55, oy - .06], [ox + d, .62, oy], granite, M, [ox + d + .1, .5, oy]); } }
          // ---- the Soma, the enclosure of the royal tombs and Alexander's (Strabo): the form of the tomb is an estimate
          { const [x, y] = mid('soma');
            for (const [dx, dz, w, d] of [[0, -1.35, 2.8, .1], [0, 1.35, 2.8, .1], [-1.35, 0, .1, 2.8], [1.35, 0, .1, 2.8]]) e.box(x + dx, 0, y + dz, w, .16, d, lime2, M);
            e.box(x, 0, y, 1.1, .12, 1.1, stone, M); e.box(x, .12, y, .8, .2, .8, marble, M);
            e.prism([[x - .44, y - .44], [x + .44, y - .44], [x + .44, y + .44], [x - .44, y + .44]], .32, .36, marble, M);
            for (const [a, b] of [[[-.44, -.44], [.44, -.44]], [[.44, -.44], [.44, .44]], [[.44, .44], [-.44, .44]], [[-.44, .44], [-.44, -.44]]])
              e.tri([x + a[0], .36, y + a[1]], [x + b[0], .36, y + b[1]], [x, .62, y], stone, M, [x, .3, y]);   // a pyramidal roof (estimate)
            for (const [dx, dz] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) tree(x + dx, y + dz, .7); }
          // ---- the Museum (2026-12-11 (7); Strabo 17.1.8): part of the palaces, with a peripatos, an exedra with seats and a great
          // house where the members dine together. Drawn: the peripatos round a garden with paths, the exedra with stepped seats
          // facing the garden, the great house with a porch of columns, a small shrine of the Muses (the place is named after
          // them) and, on the west, a hall for the books with a portico (its place in the 3rd century is not known; after the
          // library at Pergamon). All forms and places are estimates.
          { const [x, y] = mid('museum'), seatC = [St('#e8e0cc'), St('#ddd3bc'), St('#d2c6ac')], pathC = St('#d9ccb1'), bookC = St('#3a2c22');
            stoa(x - 2.2, y - 2.2, x + 2.2, y + 2.2, .18, 'nswe', .26);   // the peripatos
            e.box(x, .002, y, .16, .006, 3.9, pathC, PL); e.box(x, .002, y - .1, 3.9, .006, .16, pathC, PL);   // paths across the garden
            e.box(x, 0, y + 1.65, 2.4, .32, .62, lime, M); gable(x, y + 1.65, 2.4, .62, .32, .14, tile, true);   // the great house
            for (let i = 0; i < 8; i++) col(x - 1.05 + i * .3, y + 1.28, 0, .28, .02);
            e.box(x, .28, y + 1.3, 2.36, .04, .14, marble, M);
            const ex = x + .3, ez = y - 1.45, R0 = .62;   // the exedra: a curved back wall and three rows of seats
            for (let i = 0; i < 14; i++) { const a0 = Math.PI + i / 14 * Math.PI, a1 = Math.PI + (i + 1) / 14 * Math.PI;
              e.quad([ex + Math.cos(a0) * R0, 0, ez + Math.sin(a0) * R0], [ex + Math.cos(a1) * R0, 0, ez + Math.sin(a1) * R0], [ex + Math.cos(a1) * R0, .26, ez + Math.sin(a1) * R0], [ex + Math.cos(a0) * R0, .26, ez + Math.sin(a0) * R0], lime, M, [ex, .1, ez + 1]);
              for (let r = 0; r < 3; r++) { const ra = R0 - .05 - r * .07, rb = ra - .07, h = .06 - r * .018;
                e.quad([ex + Math.cos(a0) * ra, h, ez + Math.sin(a0) * ra], [ex + Math.cos(a1) * ra, h, ez + Math.sin(a1) * ra], [ex + Math.cos(a1) * rb, h, ez + Math.sin(a1) * rb], [ex + Math.cos(a0) * rb, h, ez + Math.sin(a0) * rb], seatC[r], M, [ex, -1, ez]);
                e.quad([ex + Math.cos(a0) * rb, h, ez + Math.sin(a0) * rb], [ex + Math.cos(a1) * rb, h, ez + Math.sin(a1) * rb], [ex + Math.cos(a1) * rb, 0, ez + Math.sin(a1) * rb], [ex + Math.cos(a0) * rb, 0, ez + Math.sin(a0) * rb], seatC[2], M, [ex, h / 2, ez]); } }
            const lx = x - 1.62, lz = y - .05;   // the hall for the books: walls, a portico toward the garden, cupboards seen through the doors
            e.box(lx - .06, 0, lz, .52, .3, 1.7, lime2, M); e.box(lx - .06, .3, lz, .6, .02, 1.78, roofC, PL);
            for (let i = 0; i < 6; i++) col(lx + .28, lz - .75 + i * .3, 0, .27, .018);
            e.box(lx + .28, .27, lz, .1, .03, 1.72, marble, M);
            for (let i = 0; i < 3; i++) e.quad([lx + .201, .02, lz - .5 + i * .5 - .06], [lx + .201, .02, lz - .5 + i * .5 + .06], [lx + .201, .17, lz - .5 + i * .5 + .06], [lx + .201, .17, lz - .5 + i * .5 - .06], bookC, PL, [lx - 1, .1, lz]);
            temple(x + 1.45, y - 1.35, .42, .34, .16, false);   // the shrine of the Muses
            e.box(x + 1.45, 0, y - .95, .07, .05, .07, marble, M);
            for (const [dx, dz] of [[-1, .55], [1, .55], [-.95, -.7], [.95, -.45], [0, .75]]) tree(x + dx, y + dz, .7);
            palm(x - .45, y - .35, 1); palm(x + .55, y + .3, .9); palm(x - .5, y + .4, .85);
          }
          // ---- the Gymnasium: porticoes more than a stade long round its court (Strabo)
          { const [x, y] = mid('gymnasium'); stoa(x - 1.9, y - 2.4, x + 1.9, y + 2.4, .2, 'nswe', .24);
            e.box(x, 0, y, 2.6, .01, 3.8, St('#c9b48c'), PL);   // the sanded court
            e.box(x, 0, y - 2.0, 1.4, .24, .35, lime, M); }
          // ---- the palaces in the royal quarter and on Lochias, with their groves (Strabo); the plans are estimates
          { const [x, y] = mid('palace'); stoa(x - 2.3, y - 1.8, x + 2.3, y + 1.8, .2, 'nswe', .26);
            e.box(x, 0, y - .9, 2.2, .3, .7, lime, M); gable(x, y - .9, 2.2, .7, .3, .12, tile, true);
            for (const [dx, dz] of [[-1.2, .7], [-.4, .9], [.4, .7], [1.2, .9]]) tree(x + dx, y + dz, .85); }
          { const [x, y] = mid('lochias'); stoa(x - 1.8, y - 1.3, x + 1.8, y + 1.3, .18, 'nswe', .26);
            e.box(x, 0, y, 1.6, .3, .6, warm, M); gable(x, y, 1.6, .6, .3, .1, tile, true);
            for (const [dx, dz] of [[-1.2, -.8], [1.2, -.8], [-1.2, .8], [1.2, .8]]) palm(x + dx, y + dz, .9); }
          { const [x, y] = mid('antirrhodos'); e.box(x, 0, y, 1.6, .22, .9, warm, M); gable(x, y, 1.6, .9, .22, .1, tile, true); palm(x - 1, y + .4, .8); palm(x + 1, y - .3, .8); }
          { const [x, y] = at('timonium'); e.box(x, 0, y, .8, .2, .6, warm, M); gable(x, y, .8, .6, .2, .08, tile, true); }
          { const [x, y] = at('poseidium'); temple(x + .5, y + .5, .5, .8, .18, false); }
          // the ships are drawn by the engine (zone.fleet, above)
        };
        if (typeof report !== 'undefined' && report.zones) report.zones.push(ZID);
      }
    }
    /*mh-alexandria-polis-end*/
