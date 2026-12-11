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
        const MON = {pharos: [77, 4, 79, 6], serapeum: [60, 92, 64, 94], theatre: [103, 54, 105, 55], caesareum: [89, 54, 93, 57],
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
                   pliny: {url: 'https://csun.edu/~hcfll004/obelisks.html', title: 'Pliny, Natural History 36.69 (Latin and translation, CSUN)'}};
        const z = {id: ZID, parentZone: city.id, parentCity: 'alexandria', cityNodeId: city.cityNodeId || 'alexandria', indoor: true, isDistrictRoom: true,
          interiorKind: 'palace', siteFloor: true, trueScale: true, mergeWalls: true, noCut: true,
          openAir: true,   // under the open sky, as the other maps of the city
          floorY: .01,     // the height of the paving under the walkers (the engine's own lookup covers 16 x 11 tiles only)
          seaSheet: {level: -.05, depthPerTile: .16, extend: 700, colors: {shallow: '#58b3b4', deep: '#14567a', foam: .7}},   // the colours of the engine's coast
          archOverrides: {wall: '#d8c9a8', wall2: '#cbb995', band: '#bfa983', floor: '#cfc1a2', floor2: '#c9ba9a'}, title: 'アレクサンドリア — 街の全図', shortTitle: 'アレクサンドリア — 街の全図',
          sub: '1マス40 mの実測にもとづく街', badgeType: 'アレクサンドリア', theme: city.theme, grid: rows, landmarks: [], furniture: [], npcs: [], exits: {},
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
        door('serapeum', 'v13_alex_serapeum', 'セラペイオン', 'セラペイオンの回廊へ上がる');
        door('museum', 'alexandria_mouseion', 'ムセイオン', 'ムセイオンの散歩道へ入る');
        door('emporium', 'district_alexandria_harbour', '大港の波止場', '波止場へ下りる');
        door('agorion', 'alexandria_q_rhakotis', 'ラコティス', 'ラコティスの通りへ入る');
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
        const sp0 = near(rows, sq[0], sq[1] - 1, [sq]), back = {x: sp0[0], y: sp0[1]};
        z.spawn = back;
        // the street-level map of the crossing gets a way up to the whole city
        if (!(city.districtDoors || []).some(d => d.target === ZID)) {
          const [cx, cy] = near(city.grid, 8, 6, (city.districtDoors || []).map(d => [d.x, d.y]));
          (city.districtDoors = city.districtDoors || []).push({x: cx, y: cy, target: ZID, title: 'アレクサンドリア — 街の全図', label: '街の全図を歩く', spawn: back});
        }
        // the hook: blocks of houses, the walls, and the great buildings at their places
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[ZID] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#e7ddc8'), lime2 = St('#ddd0b3'), lime3 = St('#d2c3a0'), warm = St('#e3cfae'), roofC = St('#cdb894');
          const stone = St('#d8c59e'), marble = St('#eee8dc'), granite = St('#a5726a'), dark = St('#9f8a6a'), shade = St('#7d6c52');
          const wallS = St('#d3c3a1'), tile = St('#b98b62'), bronze = St('#9a7a44'), green = St('#5f7a3e'), hull = St('#6e4f35'), sail = St('#ece2cc');
          const hash = (x, y) => { let k = (x * 374761393 + y * 668265263) >>> 0; k = (k ^ (k >>> 13)) * 1274126177 >>> 0; return (k % 1000) / 1000; };
          const inMon = (x, y) => Object.values(MON).some(([a, b, c, d]) => x >= a - .5 && x <= c + .5 && y >= b - .5 && y <= d + .5);
          const col = (x, z, y0, ht, r = .045, c = marble) => { e.prism(xi(x, z, r, 8), y0, y0 + ht, c, M); e.box(x, y0 + ht - .015, z, r * 2.6, .03, r * 2.6, c, M); };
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
          const stoa = (x0, z0, x1, z1, ht, sides = 'nswe', step = .2, y = 0) => {
            const depth = .16, run = (ax, az, bx, bz, ox, oz) => {
              const len = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(len / step));
              for (let i = 0; i <= n; i++) col(ax + (bx - ax) * i / n, az + (bz - az) * i / n, y, ht, .035);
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
          // A block of 40 m holds houses round small courts; the plan, the storeys (one storey about 4 m) and colours are estimates.
          const fac = [lime, lime2, lime3, warm], doorC = St('#4b3726'), winC = St('#3a3028');
          const awn = [St('#a5523a'), St('#3f5f7a'), St('#b38a3e'), St('#6b7a45'), St('#d8cdb4')];
          const street = (x, y) => rows[y] && rows[y][x] === '.';
          const onAvenue = new Set(DATA.avenue.map(([x, y]) => x + ',' + y));
          // the face of a house toward a street: a door at its foot, small windows on the upper storeys, and on the
          // Canopic street the awnings of shops (all estimates)
          const face = (cx, cz, dir, half, ht, k, shop) => {
            const nx = dir === 'w' ? -1 : dir === 'e' ? 1 : 0, nz = dir === 'n' ? -1 : dir === 's' ? 1 : 0, along = nz !== 0;
            const put = (u, y, w, hh, c) => along ? e.box(cx + u, y, cz + nz * .007, w, hh, .016, c, PL) : e.box(cx + nx * .007, y, cz + u, .016, hh, w, c, PL);
            const du = (hash(k, 7) - .5) * half;
            put(du, 0, .055, .075, doorC);
            for (const [lv, need] of [[.135, .19], [.235, .29], [.335, .39]]) if (ht > need) for (const u of [-.6, -.2, .2, .6]) if (Math.abs(u * half - du) > .05 || lv > .14) put(u * half, lv, .03, .032, winC);
            if (shop) for (const u of [-.5, .5]) { const c = awn[Math.floor(hash(k, u * 10 + 3) * 5)], u0 = u * half - .16, u1 = u * half + .16;
              const P0 = (uu, y, o) => along ? [cx + uu, y, cz + nz * o] : [cx + nx * o, y, cz + uu];
              e.quad(P0(u0, .1, .01), P0(u1, .1, .01), P0(u1, .072, .11), P0(u0, .072, .11), c, PL, [cx, -1, cz]); }
          };
          const faces = (x, y, k, o, hts) => {   // hts: heights of the n, s, w, e sides
            for (const [d, dx, dy, i] of [['n', 0, -1, 0], ['s', 0, 1, 1], ['w', -1, 0, 2], ['e', 1, 0, 3]]) {
              if (!street(x + dx, y + dy)) continue;
              face(x + dx * o, y + dy * o, d, o, hts[i], k + i, onAvenue.has((x + dx) + ',' + (y + dy)));
            }
          };
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (rows[y][x] !== 'L' || inMon(x, y)) continue;
            const r = hash(x, y), r2 = hash(y, x), r3 = hash(x + 7, y * 3), c = fac[Math.floor(r3 * 4) % 4], c2 = fac[Math.floor(r2 * 4) % 4], k = x * 131 + y;
            const st = (n) => .1 * n + .01;   // n storeys
            if (r > .955) { tree(x - .15, y - .1, .9 + r2 * .4); tree(x + .2, y + .15, .7 + r3 * .4); continue; }   // a garden
            if (r < .48) {   // a house round a court: four wings, the street side higher
              const o = .45, t = .16, hN = st(1 + (r2 > .45) + (r2 > .85)), hS = st(1 + (r3 > .6)), hW = st(1), hE = st(1 + (r2 > .7));
              e.box(x, 0, y - o + t / 2, 2 * o, hN, t, c, M); e.box(x, 0, y + o - t / 2, 2 * o, hS, t, c2, M);
              e.box(x - o + t / 2, 0, y, t, hW, 2 * o - 2 * t, c, M); e.box(x + o - t / 2, 0, y, t, hE, 2 * o - 2 * t, c2, M);
              e.box(x, .002, y, 2 * o - 2 * t, .004, 2 * o - 2 * t, St('#bfae8c'), PL);                     // the paved court
              if (r3 > .55) e.box(x - o + .12, hN, y - o + .1, .16, .06, .14, c2, M);                         // a room on the roof
              if (r2 > .72) for (const [a, b] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) col(x + a, y + b, 0, .09, .018);   // a peristyle
              else if (r2 < .18) tree(x, y, .55);                                                              // a tree in the court
              e.box(x - o + t / 2, Math.min(hN, hW), y - o + t / 2, t, .012, t, St('#9c8a6c'), PL);          // the stair-head on the roof
              faces(x, y, k, o, [hN, hS, hW, hE]);
            } else if (r < .8) {   // two houses side by side, each with a light-well
              const hA = st(1 + (r2 > .4) + (r2 > .8)), hB = st(1 + (r3 > .5)), along = r3 > .5;
              if (along) { e.box(x - .225, 0, y, .43, hA, .9, c, M); e.box(x + .225, 0, y, .43, hB, .9, c2, M); }
              else { e.box(x, 0, y - .225, .9, hA, .43, c, M); e.box(x, 0, y + .225, .9, hB, .43, c2, M); }
              e.box(along ? x - .225 : x + .2, hA - .01, along ? y + .2 : y - .225, .12, .02, .12, shade, PL);   // the light-well, seen as a dark square
              const lo = Math.min(hA, hB), hi = Math.max(hA, hB);
              faces(x, y, k, .45, along ? [hi, hi, hA, hB] : [hA, hB, hi, hi]);
            } else {   // a tall house of three or four storeys
              const hT = st(3 + (r2 > .6));
              e.box(x, 0, y, .88, hT, .88, c, M);
              e.box(x + (r2 - .5) * .4, hT, y + (r3 - .5) * .4, .26, .07, .26, c2, M);
              faces(x, y, k, .44, [hT, hT, hT, hT]);
            }
          }
          // ---- the circuit of the walls: towers at intervals (spacing and height are estimates)
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (rows[y][x] === '#' && hash(x * 5, y * 7) < .16) e.box(x, 0, y, 1.08, .62, 1.08, wallS, M);
          // ---- the Canopic street: a row of columns on each side (Achilles Tatius 5.1; which street, and the spacing, are estimates)
          for (const [x, y] of DATA.avenue) for (const side of [-1, 1]) {
            if (rows[y + side] && rows[y + side][x] === '.') continue;   // no column across a side street
            for (const dx of [-.25, .25]) col(x + dx, y + side * .44, 0, .2, .04);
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
          // ---- the Serapeum on its hill: a raised precinct about 173 × 77 m with porticoes and the temple; the column of Diocletian's time is later
          { const [x, y] = mid('serapeum'), w = 4.4, d = 2.2, hill = .3;
            e.box(x, 0, y, w + .3, hill, d + .3, dark, M);
            for (let k = 0; k < 6; k++) e.box(x + w / 2 + .3 + k * .07, 0, y, .07, hill * (1 - k / 6), .7, stone, M);   // the stair on the east
            stoa(x - w / 2 + .1, y - d / 2 + .1, x + w / 2 - .1, y + d / 2 - .1, .16, 'nswe', .22, hill);
            temple(x, y, 1.1, .62, .26, true, hill); }
          // ---- the theatre above the royal harbour (Strabo): the cavea opens to the north, toward the sea
          { const cx = 104, cz = 53.75, R = 1.5, rows_ = 7, n = 20, P2 = (a, r, yy) => [cx + Math.cos(a) * r, yy, cz + Math.sin(a) * r];
            for (let k = 0; k < rows_; k++) { const r0 = .45 + k * (R - .45) / rows_, r1 = r0 + (R - .45) / rows_, yy = (k + 1) * .03;
              for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;
                e.quad(P2(a0, r0, yy), P2(a1, r0, yy), P2(a1, r1, yy), P2(a0, r1, yy), k % 2 ? stone : lime2, M, [cx, -5, cz]);
                e.quad(P2(a0, r0, yy - .03), P2(a1, r0, yy - .03), P2(a1, r0, yy), P2(a0, r0, yy), lime3, M, P2(am, r0 + 2, yy)); } }
            for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;   // the outer wall
              e.quad(P2(a0, R, 0), P2(a1, R, 0), P2(a1, R, rows_ * .03 + .05), P2(a0, R, rows_ * .03 + .05), lime2, M, P2(am, R - 1, .1)); }
            e.box(cx, 0, cz - .12, 2.4, .2, .22, lime, M);                                  // the stage building
            for (let i = 0; i < 9; i++) col(cx - 1.0 + i * .25, cz - .26, 0, .17, .028); }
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
          // ---- the Museum: a peripatos round a garden court, an exedra with seats and the great hall where the scholars dined (Strabo 17.1.8)
          { const [x, y] = mid('museum'); stoa(x - 2.2, y - 2.2, x + 2.2, y + 2.2, .18, 'nswe', .26);
            e.box(x, 0, y + 1.6, 2.4, .32, .7, lime, M); gable(x, y + 1.6, 2.4, .7, .32, .14, tile, true);   // the great hall
            const ex = x, ez = y - 1.55, er = .55;
            for (let i = 0; i < 12; i++) { const a0 = Math.PI + i / 12 * Math.PI, a1 = Math.PI + (i + 1) / 12 * Math.PI;
              e.quad([ex + Math.cos(a0) * er, 0, ez - Math.sin(a0) * er], [ex + Math.cos(a1) * er, 0, ez - Math.sin(a1) * er], [ex + Math.cos(a1) * er, .26, ez - Math.sin(a1) * er], [ex + Math.cos(a0) * er, .26, ez - Math.sin(a0) * er], lime, M, [ex, .1, ez + 1]); }
            for (const [dx, dz] of [[-1, 0], [1, 0], [-1, .7], [1, .7], [0, .2]]) tree(x + dx, y + dz, .75);
            palm(x - .4, y - .3, 1); palm(x + .5, y - .4, .9); }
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
          // ---- ships at anchor and at the quays of the Great Harbour and the Eunostos (their number and places are estimates)
          const ship = (x, z, len, ang) => {
            const c = Math.cos(ang), s = Math.sin(ang), pt = (u, v) => [x + u * c - v * s, z + u * s + v * c];
            const outline = [[-len / 2, 0], [-len * .38, -len * .14], [len * .3, -len * .14], [len / 2, 0], [len * .3, len * .14], [-len * .38, len * .14]].map(([u, v]) => pt(u, v));
            e.prism(outline, -.06, .04, hull, M);
            const [mx, mz] = pt(len * .06, 0); e.prism(xi(mx, mz, .015, 5), .04, .04 + len * .55, hull, M);
            const [a1, b1] = pt(len * .06, -len * .22), [a2, b2] = pt(len * .06, len * .22);
            const [fx, fz] = pt(len, 0), [bx, bz] = pt(-len, 0), y0 = .1 + len * .12, y1 = .04 + len * .5;   // the square sail, seen from both sides
            e.quad([a1, y0, b1], [a2, y0, b2], [a2, y1, b2], [a1, y1, b1], sail, PL, [fx, (y0 + y1) / 2, fz]);
            e.quad([a1, y0, b1], [a2, y0, b2], [a2, y1, b2], [a1, y1, b1], sail, PL, [bx, (y0 + y1) / 2, bz]);
          };
          const wet = (x, y) => rows[Math.round(y)] && rows[Math.round(y)][Math.round(x)] === '~';
          const ships = [[86, 50, 1, .3], [82, 52, .9, -.2], [96, 44, .8, 1.2], [108, 44, .5, .1], [79, 47, .9, .5], [91, 52, .6, -.4],
                         [48, 54, .9, .1], [42, 50, .8, -.3], [52, 48, .7, .7], [36, 55, .5, 1.4], [70, 20, .9, .2], [100, 30, .8, -.6]];
          for (const [x, y, l, a] of ships) if (wet(x, y) && wet(x + .6, y) && wet(x - .6, y)) ship(x, y, l, a);
        };
        if (typeof report !== 'undefined' && report.zones) report.zones.push(ZID);
      }
    }
    /*mh-alexandria-polis-end*/
