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
        const near = (g, x, y, avoid) => {  // the nearest street tile to (x, y)
          for (let r = 0; r < 12; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = x + dx, Y = y + dy; if (walk(g, X, Y) && !(avoid || []).some(([a, b]) => a === X && b === Y)) return [X, Y];
          }
          return [x, y];
        };
        const scope = '街の輪郭・港・島・ヘプタスタディオン・城壁・通りの格子は、G・ボッティの「古代アレクサンドリア図」（1898年、2万分の1）から1マス40 mで写しました。この図は、マフムード・ベイ（エル＝ファラキー）が1866年に発掘と測量でまとめた復元図にもとづきます。通りの幅は1マスにそろえたので、実際（多くは約7 m、カノーポス通りは約30 m）より広く見えます。家の並びと高さは推定です。';
        const S = {botti: {url: 'https://omekas.mom.fr/files/original/7dd1305ed9a7fd2ff338c23a334cde52e48ca1cd.pdf', title: 'G. Botti, Plan de la ville d’Alexandrie à l’époque ptolémaïque (Alexandrie 1898), folding plan'},
                   strabo: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html', title: 'Strabo, Geography 17.1.6–10 (LacusCurtius, Loeb translation)'}};
        const z = {id: ZID, parentZone: city.id, parentCity: 'alexandria', cityNodeId: city.cityNodeId || 'alexandria', indoor: true, isDistrictRoom: true,
          interiorKind: 'palace', siteFloor: true, trueScale: true, mergeWalls: true, noCut: true, title: 'アレクサンドリア — 街の全図', shortTitle: 'アレクサンドリア — 街の全図',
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
        const sp0 = near(rows, sq[0], sq[1] - 1, [sq]), back = {x: sp0[0], y: sp0[1]};
        z.spawn = back;
        // the street-level map of the crossing gets a way up to the whole city
        if (!(city.districtDoors || []).some(d => d.target === ZID)) {
          const [cx, cy] = near(city.grid, 8, 6, (city.districtDoors || []).map(d => [d.x, d.y]));
          (city.districtDoors = city.districtDoors || []).push({x: cx, y: cy, target: ZID, title: 'アレクサンドリア — 街の全図', label: '街の全図を歩く', spawn: back});
        }
        // the hook: blocks of houses, the walls, and the great buildings at their places
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[ZID] = (e, zz, h) => {
          const M = h.we.ashlar, plaster = h.St('#e4d8bf'), roof = h.St('#c9b48f'), stone = h.St('#d8c59e'), granite = h.St('#a5726a'), dark = h.St('#9f8a6a');
          const hash = (x, y) => { let k = (x * 374761393 + y * 668265263) >>> 0; k = (k ^ (k >>> 13)) * 1274126177 >>> 0; return (k % 1000) / 1000; };
          // the sea, the harbours and the lake: one sheet of water over each run of water tiles
          const water = h.St('#3f7484');
          for (let y = 0; y < H; y++) for (let x = 0, x0 = -1; x <= W; x++) {
            const wet = x < W && rows[y][x] === '~';
            if (wet && x0 < 0) x0 = x;
            if (!wet && x0 >= 0) { e.box((x0 + x - 1) / 2, -.03, y, x - x0, .05, 1, water, h.we.water); x0 = -1; }
          }
          // one house to a tile (a block of 40 m holds a few houses round their courts): flat roofs of different heights
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (rows[y][x] !== 'L') continue;
            const r = hash(x, y), ht = .08 + r * .2;
            if (r > .93) continue;  // an open court or a garden
            e.box(x, 0, y, .84, ht, .84, hash(y, x) > .5 ? plaster : roof, M);
            if (r > .7) e.box(x + (r - .8) * 1.2, ht, y - .18, .34, .1, .34, plaster, M);  // a room on the roof
          }
          const at = (k) => [P[k][0], P[k][1]];
          // the Pharos: a square storey, an octagonal storey and a round one, about 100 m in all (heights doubled to be seen)
          { const [x, y] = at('pharos'); e.box(x, 0, y, 1.1, 1.6, 1.1, stone, M); e.box(x, 1.6, y, .8, .9, .8, stone, M); e.box(x, 2.5, y, .5, .5, .5, plaster, M); }
          // the Serapeum on its hill: the precinct (about 173 × 77 m), the temple and the column of Diocletian's time is later, so not drawn
          { const [x, y] = at('serapeum'); e.box(x, 0, y, 4.3, .3, 1.9, dark, M); e.box(x, .3, y, 1.2, .5, .7, stone, M); }
          { const [x, y] = at('theatre'); e.box(x, 0, y, 2.4, .25, 1.4, stone, M); }
          { const [x, y] = at('obelisks'); for (const d of [-.3, .3]) e.box(x + d, 0, y, .12, .55, .12, granite, M); }
          { const [x, y] = at('caesareum'); e.box(x, 0, y, 2, .4, 1.6, plaster, M); }
          { const [x, y] = at('soma'); e.box(x, 0, y, 1.2, .45, 1.2, stone, M); }
          { const [x, y] = at('museum'); e.box(x, 0, y, 2.4, .35, 1.8, plaster, M); }
          { const [x, y] = at('lochias'); e.box(x, 0, y, 1.6, .35, 1.2, plaster, M); }
          { const [x, y] = at('antirrhodos'); e.box(x, 0, y, 1.3, .3, .9, plaster, M); }
          { const [x, y] = at('timonium'); e.box(x, 0, y, .8, .3, .8, plaster, M); }
          { const [x, y] = at('gymnasium'); e.box(x, 0, y, 4, .25, 1.2, stone, M); }
        };
        if (typeof report !== 'undefined' && report.zones) report.zones.push(ZID);
      }
    }
    /*mh-alexandria-polis-end*/
