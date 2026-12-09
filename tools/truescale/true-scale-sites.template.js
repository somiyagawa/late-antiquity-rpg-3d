    /*mh-true-scale*/
    // Interiors laid out from published plans at true scale, 1 tile = 1.85 m; such a map may be larger than 16 x 11
    // (game.js: mhGridFor). The rows are made by tools/dendera/naos_grid.py, roof_grid.py and tools/truescale/tombs.py.
    {
      const DATA = /*DATA*/;
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const PM = (page, what) => ({title: 'Porter & Moss, Topographical Bibliography VI (1939), ' + what, url: 'https://www.griffith.ox.ac.uk/topbib/pdf/pm6.pdf#page=' + page});
      const S = {
        plan: PM(62, 'plan of the temple of Hathor after Chassinat, Le Temple de Dendara i, pl. xlv'),
        stairs: PM(110, 'Dendera, East and West Staircases'),
        court: PM(77, 'Dendera, Court XII and Chapel XIII'),
        roof: PM(112, 'Dendera, plan of the roof after Mariette, Dendérah iv, pl. 1'),
        de8: {title: 'Description de l’Égypte, Antiquités IV (1817), pl. 8: plans et coupes du grand temple de Denderah (NYPL)', url: 'https://images.nypl.org/index.php?id=1268101&t=w'},
        kv6: {title: 'Theban Mapping Project, KV 6 (Rameses IX): dimensions and graffiti', url: 'https://cairo.arce.org/tombs/kv-06-rameses-ix?page=2'},
        kv6d: {title: 'Theban Mapping Project, KV 6 (Rameses IX)', url: 'https://thebanmappingproject.com/tombs/kv-06-rameses-ix'},
        r9: {title: 'Theban Mapping Project, Rameses IX', url: 'https://thebanmappingproject.com/glossary/rameses-ix'},
        kv2: {title: 'Theban Mapping Project, KV 2 (Rameses IV): dimensions and graffiti', url: 'https://cairo.arce.org/tombs/kv-02-rameses-iv?page=4'},
        kv2d: {title: 'Theban Mapping Project, KV 2 (Rameses IV)', url: 'https://thebanmappingproject.com/tombs/kv-02-rameses-iv'},
        kv2w: {title: 'Wikipedia, KV2', url: 'https://en.wikipedia.org/wiki/KV2'}
      };
      const move = (from, to, id, x, y) => { const list = from.furniture || [], k = list.findIndex(f => f.id === id); if (k < 0) return; const [f] = list.splice(k, 1); f.x = x; f.y = y; to.furniture.push(f); };
      const moveNpc = (from, to, id, x, y) => { const k = from.npcs.findIndex(n => n.id === id); if (k < 0) return; const [n] = from.npcs.splice(k, 1); n.x = x; n.y = y; to.npcs.push(n); const b = HISTORICAL_BOSSES.find(h => h.trainerId === id); if (b) { b.zoneId = to.id; b.preferred = [x, y]; } };
      const flatHeights = (rows, f) => rows.map((r, y) => [...r].map((c, x) => f(x, y, c)));

      // ------------------------------------------------ Dendera: the whole temple of Hathor, and its roof
      const hall = INTERIOR_ZONES.dendera_hall, roof = INTERIOR_ZONES.dendera_roof_kiosk, court = OVERWORLD_ZONES.dendera_temple;
      const app = INTERIOR_ZONES.dendera_appearances, sanc = INTERIOR_ZONES.dendera_sanctuary;
      if (hall && roof && court) {
        const scope = '部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。神官・会話・試問は学習用の創作です。';
        Object.assign(hall, {grid: DATA.naos.slice(), trueScale: true, title: 'デンデラのハトホル神殿 — 神殿の内部', shortTitle: 'デンデラのハトホル神殿 — 神殿の内部', sub: '平面図から起こした実寸の内部',
          hint: '正面の扉から入ると24本柱の大前室。奥へ、顕現の間・供物の間・九柱神の間・至聖所と続きます。供物の間の東の小部屋と西の通路から、二つの階段で屋上へ上れます。正面の扉から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 4.2, wallH: 3.4, colRByRow: {33: .6, 36: .6, 39: .6, 42: .6}, colR: .48, camPitch: .9, camDist: 13.5,
          exitLook: {v: 'door', '<': 'door', '>': 'door'}, districtDoors: []});
        delete hall.exits.up;
        // the two staircases rise toward the roof (heights not to scale)
        hall.siteHeights = flatHeights(hall.grid, (x, y) => x === 3 && y >= 2 && y <= 21 ? +(1.6 * (21 - y) / 19).toFixed(3) : (x >= 17 && x <= 19 && y >= 18 && y <= 21 ? ({'17,18': .2, '18,18': .35, '19,18': .5, '19,19': .65, '19,20': .8, '19,21': .95, '18,21': 1.1})[x + ',' + y] || 0 : 0));
        hall.districtDoors.push({x: 3, y: 1, target: roof.id, title: '東の階段', label: '階段を上って屋上へ', spawn: {x: 3, y: 2}});
        hall.districtDoors.push({x: 17, y: 21, target: roof.id, title: '西の階段', label: '階段を上って屋上へ', spawn: {x: 19, y: 19}});
        hall.exits.left = {target: court.id, x: 6, y: 6}; hall.exits.right = {target: court.id, x: 9, y: 6};
        for (const d of court.districtDoors || []) if (d.target === hall.id) d.spawn = {x: 11, y: 41};
        // what stood in the three rooms of the earlier map goes to its place in the whole temple
        move(hall, hall, 'dendera_hall_hathorcapital', 3, 34); move(hall, hall, 'dendera_hall_solarceiling', 8, 38);
        move(hall, hall, 'dendera_hall_crypts', 8, 19); move(hall, hall, 'dendera_hall_obj_1_9', 2, 41); move(hall, hall, 'dendera_hall_obj_14_9', 20, 41);
        if (sanc) move(sanc, hall, 'dendera_sanctuary_sanctuary', 10, 12);
        moveNpc(hall, hall, 'npc_site_dendera_singer', 12, 25);
        if (app) for (const n of [...app.npcs]) moveNpc(app, hall, n.id, 12, 25);
        lore(hall, 'trueplan', 2, 32, 'stoneblock', '実寸の平面', 'この神殿の中は、シャシナ『デンデラの神殿』第1巻の平面図から、1マス1.85 mで部屋を写し取っている。大前室（幅約42 m）、顕現の間、供物の間、九柱神の間、至聖所と、まわりの小部屋・廊下・二つの階段が、実際の位置に並ぶ。天井の高さだけは、上から見やすいように低くしてある。', S.plan, 'プトレマイオス朝末〜ローマ時代');
        lore(hall, 'stairs', 14, 19, 'stoneblock', '二つの階段', '供物の間の東の小部屋の奥から、東の壁の中を一直線の階段が南へ上り、屋上の南東の隅に出る。西の通路の先には、四角く折れながら上る西の階段がある。どちらの階段の壁にも、新年の祭りに上る行列と戻る行列が刻まれている。', S.stairs, 'プトレマイオス朝末期');
        lore(hall, 'court12', 18, 15, 'stoneblock', '小さな中庭と2本柱の祠', '九柱神の間の西の扉から小部屋を抜けると、空に開いた小さな中庭（XII）に出る。奥の数段の階段を上ると、2本の柱を前に立てた小さな祠（XIII）がある。中庭の上には、西の階段の部屋の窓が開いている。', S.court, 'プトレマイオス朝末期');
        // the roof
        const rscope = '屋上の平面は、マリエットの図（Porter & Moss VI所収）を地上の平面と同じ縮尺に合わせて写したものです。高さは実寸ではありません。';
        Object.assign(roof, {grid: DATA.roof.rows.slice(), trueScale: true, title: 'デンデラ — 神殿の屋上', shortTitle: 'デンデラ — 神殿の屋上', sub: '新年の祠と二つのオシリスの礼拝室',
          hint: '南西の隅に新年の祠、北の端に東西のオシリスの礼拝室があります。南東の隅の階段と、北西の階段から下へ戻れます。', siteScope: rscope, historyNote: rscope,
          parentZone: hall.id, columnH: 2.7, wallH: 1.1, nileScreens: false, camPitch: .9, camDist: 13.5, exitLook: {}, districtDoors: [], kioskColumns: DATA.roof.kiosk});
        roof.exits = {};
        roof.districtDoors.push({x: 3, y: 3, target: hall.id, title: '東の階段', label: '階段を下りる', spawn: {x: 3, y: 3}});
        roof.districtDoors.push({x: 18, y: 19, target: hall.id, title: '西の階段', label: '階段を下りる', spawn: {x: 18, y: 21}});
        move(roof, roof, 'dendera_roof_kiosk_new_year', 19, 7); move(roof, roof, 'dendera_roof_kiosk_procession', 4, 4);
        move(hall, roof, 'dendera_hall_zodiac', 5, 26);
        lore(roof, 'roofplan', 11, 8, 'stoneblock', '屋上の平面', '屋根の平面は、マリエットの図を地上の平面と同じ縮尺で重ねた。東の階段は南東の隅に、西の階段は北西に出る。南西の隅に新年の祠、中央の屋根は一段高い（この地図では同じ高さにしてある）。', S.roof, 'プトレマイオス朝末〜ローマ時代');
        lore(roof, 'osiris', 17, 26, 'relief', 'オシリスの礼拝室', '屋上の北の端には、オシリスを祀る礼拝室が東と西に一つずつある。どちらも外の部屋・中央の部屋・奥の部屋の三室が南から北へ並ぶ。東の礼拝室の前には中庭がある。', S.roof, 'プトレマイオス朝末期');
        // the kiosk of the New Year: twelve Hathor columns at their places on the plan, with screen walls between them
        TS.dendera_roof_kiosk = (e, z, h) => {
          const K = z.kioskColumns, at = k => [K[k][0] - .5, K[k][1] - .5], r = .27, H = z.columnH || 2.7, cap = r * 3.15;
          const stone = h.St('#cdb48c'), wall = h.St('#c4aa82');
          for (const k of Object.keys(K)) {
            const [x, y] = at(k);
            e.prism(h.xi(x, y, r * 1.27, 12), 0, .2, h.St('#c9ad82'), h.we.ashlar);
            e.prism(h.xi(x, y, r, 16), .2, H - cap, stone, h.we.ashlar);
            h.carveDenderaCapital(e, false, x, H - cap, y, r * 1.21, cap);
          }
          const ring = ['F', 'E', 'D', 'C', 'B', 'A', 'L', 'K', 'J', 'I', 'H', 'G', 'F'], open = new Set(['ED', 'BA']);
          for (let i = 0; i < ring.length - 1; i++) {
            const a = at(ring[i]), b = at(ring[i + 1]);
            if (!open.has(ring[i] + ring[i + 1])) {
              const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]) - r * 1.6, along = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
              e.box(cx, 0, cy, along ? len : .16, 1.15, along ? .16 : len, wall, h.we.ashlar);
            }
          }
        };
      }

      // ------------------------------------------------ the Valley of the Kings: KV 2 and KV 6
      const west = OVERWORLD_ZONES.v13_thebes_west;
      if (west) {
        const valley = districtZone('kings_valley', west.id, '王家の谷', '岩山に掘られた王たちの墓', [
          'RRRRRRRRRRRRRRRR', 'RRRRRRR....RRRRR', 'RRRRR.......RRRR', 'RRRR.........RRR', 'RRRR.........RRR', 'RRRRR........RRR',
          'RRRRR.........RR', 'RRRRRR........RR', 'RRRRRRR......RRR', 'RRRRRRRR....RRRR', 'RRRRRRR:vv:RRRRR'], {badgeType: '王家の谷', siteArtwork: null, theme: 'desert', battleBg: 'egypt'});
        valley.hint = '谷の西の崖にラメセス4世の墓（KV 2）、東の崖にラメセス9世の墓（KV 6）の入口があります。墓の位置関係は概略です。南の道から西岸へ戻れます。';
        valley.exits.down = {target: west.id, x: 3, y: 1};
        west.grid[0] = west.grid[0].slice(0, 3) + ':' + west.grid[0].slice(4);
        west.districtDoors = west.districtDoors || [];
        west.districtDoors.push({x: 3, y: 0, target: valley.id, title: '王家の谷', label: '王家の谷へ進む', edgeSide: 'up', edgeGate: true});
        record(valley, 'valley', 7, 4, '王家の谷', 'テーベ西岸の岩山の谷に、新王国時代の王たちが墓を掘った。古代から開いていた墓には、ギリシア・ローマ時代の旅人が多くの落書きを残している。', S.kv2d, '前16〜前11世紀の王墓');
        const tscope = '各部の長さと幅は Theban Mapping Project の計測値で、1マス1.85 mに丸めています（幅は最大±1 m）。小部屋の通廊の中での位置と、床の高さは推定です。壁画は記録の図版を使わず、無地にしています。';
        const tomb = (id, title, data, door) => {
          const z = {id, parentZone: valley.id, parentCity: 'thebes', cityNodeId: 'thebes', indoor: true, isDistrictRoom: true, interiorKind: 'tomb', siteFloor: true, trueScale: true,
            title, shortTitle: title, sub: '各部の寸法から起こした実寸の墓', badgeType: '王家の谷の墓', theme: 'egypt_delta', grid: data.rows.slice(), siteHeights: data.heights,
            landmarks: [], furniture: [], npcs: [], exits: {left: {target: valley.id, x: door.x + (door.x < 8 ? 1 : -1), y: door.y}}, wildEncounters: [], arch3d: 'hall', archStyle: 'tomb',
            columnH: 1.9, wallH: 2.4, camPitch: .95, camDist: 11.5, exitLook: {'<': 'door'}, hint: 'まっすぐ奥へ下ると埋葬室。入口から谷へ戻れます。', siteScope: tscope, historyNote: tscope,
            loreKind: '王家の谷の記録', siteArtwork: null};
          INTERIOR_ZONES[id] = z; report.zones.push(id);
          valley.districtDoors = valley.districtDoors || [];
          valley.districtDoors.push({x: door.x, y: door.y, target: id, title, label: '墓の中へ入る', spawn: {x: 1, y: 5}});
          return z;
        };
        const kv6 = tomb('kv6_rameses_ix', 'ラメセス9世の墓（KV 6）', DATA.kv6, {x: 14, y: 7});
        const kv2 = tomb('kv2_rameses_iv', 'ラメセス4世の墓（KV 2）', DATA.kv2, {x: 3, y: 3});
        const P6 = DATA.kv6.pos, P2 = DATA.kv2.pos;
        lore(kv6, 'entry', 4, 4, 'stoneblock', 'ラメセス9世の墓（KV 6）', '王家の谷6号墓は、第20王朝のラメセス9世の墓。入口は谷でもっとも大きいものの一つで、中央で二つに分かれた階段がゆるやかに下る。各部の長さをつなぐと奥まで約81 m。入口の壁には、ギリシア語の落書き9点、デモティック1点、アナトリアの言語の落書き1点がある。', S.kv6, '前12世紀');
        lore(kv6, 'corridorb', P6.B[0] + 4, 4, 'relief', '最初の通廊', '最初の通廊の左右に、二つずつ小部屋がある。どれも装飾がなく、一つは未完成で、通廊の中の位置はこの地図では推定。左の壁には、王がラー・ホルアクティとオシリスに供物を捧げる場面と『ラーへの連祷』がある。左の壁にギリシア語の落書きが10点、右の壁に3点ある。', S.kv6d, '前12世紀');
        lore(kv6, 'corridord', P6.D[0] + 3, 4, 'relief', '通廊Dの落書き', 'この通廊の壁には、ギリシア語15点、神官文字（ヒエラティック）4点、デモティック2点の落書きがある。多くは壁の上の方にあり、古代には墓の床に瓦礫が積もっていたことを示す。', S.kv6, 'ギリシア・ローマ時代');
        lore(kv6, 'chambere', P6.E[0] + 1, 4, 'stoneblock', '竪穴のない部屋', 'この部屋には井戸の竪穴が掘られなかった。奥の壁に、ギリシア語かコプト語か区別されていない落書きが1点ある。墓は古代から開いていて、旅人が長く訪れた。', S.kv6, '前12世紀');
        lore(kv6, 'pillars', P6.F[0] + 2, 4, 'columnbase', '4本柱の部屋', '4本の柱の間を、中央の斜路が下っていく。柱の切り出しも装飾も終わっていない。右の壁に、未公刊の作業記録（ヒエラティック）が1点ある。', S.kv6, '前12世紀');
        lore(kv6, 'burial', P6.J[0], 7, 'stoneblock', '埋葬室', '天井はヴォールトで、床には失われた石棺か棺を収めた二段の穴がある。王のミイラは第21王朝のパネジェム2世の時代にこの墓から移され、デイル・エル・バハリの隠し墓（TT 320）で1881年に見つかった。', S.r9, '前12世紀〜前10世紀');
        lore(kv2, 'entry', 3, 4, 'stoneblock', 'ラメセス4世の墓（KV 2）', '王家の谷2号墓は、第20王朝のラメセス4世の墓で、古代から開いていた。入口の階段は中央の斜路で二つに分かれる。各部の長さをつなぐと約82 m。入口と最初の門のまわりに、コプト語の文と十字架、ギリシア語の落書きがある。', S.kv2, '前12世紀');
        lore(kv2, 'graffiti', P2.B[0] + 4, 4, 'relief', '落書きの通廊', 'この通廊には落書きが集中する。ギリシア語313点（1点は後144年の年記）、デモティック21点、コプト語26点、神官文字5点、ラテン語3点。コプト語の落書きには祈り、聖人の姿（両手を上げた二人を含む）、十字・星・結び目の印がある。墓全体で50点を超えるコプト語の落書きは、ビザンツ時代にこの墓が使われたことを示し、アッダーの時代より後のものが多い。', S.kv2, '1〜7世紀');
        lore(kv2, 'visitors', P2.D[0] + 3, 4, 'relief', '旅人の年記', 'この通廊の左の壁には、後5年と後20年の年記を含むギリシア語の落書き98点がある。墓はローマ時代にも見物の名所だった。', S.kv2, '1〜2世紀');
        lore(kv2, 'sarcophagus', P2.J[0], 4, 'stoneblock', '赤い花崗岩の石棺', '埋葬室の中央に、王名の枠（カルトゥーシュ）をかたどった赤色花崗岩の石棺が残る。長さ3.5 m、幅2.07 m、高さ2.95 m。蓋には王の姿が刻まれ、蓋は二つに割れている。', S.kv2, '前12世紀');
        lore(kv2, 'turin', P2.J[0] + 3, 7, 'stoneblock', '古代の設計図', 'この墓の設計図がパピルスに描かれて残っている。いまはトリノのエジプト博物館にあり、墓を28分の1で詳しく描いている。', S.kv2w, '前12世紀');
        lore(kv2, 'coptic', P2.Kb[0], 5, 'relief', '奥の小部屋のコプト語', '奥の通廊の左の小部屋の奥の壁と、右の小部屋に、コプト語の文が1点ずつある。', S.kv2, 'ビザンツ時代');
        // the sarcophagus of KV 2 and the pit of KV 6, drawn at their size over the blocked tiles
        TS.kv2_rameses_iv = (e, z, h) => {
          // cartouche-shaped: a box with one rounded end; 3.5 x 2.07 m, its height lowered like the walls
          const [cx, cy] = DATA.kv2.sarcophagus, y = z.siteHeights[6][Math.floor(cx)] || 0, red = h.St('#8c4b3e');
          const L = 3.5 / 1.85, W = 2.07 / 1.85, R = W / 2, hh = 2.95 / 1.85 * .62, x0 = cx - .5, z0 = cy - .5;
          e.box(x0 - R / 2, y, z0, L - R, hh, W, red, h.we.ashlar);
          e.prism(h.xi(x0 + L / 2 - R, z0, R, 16), y, y + hh, red, h.we.ashlar);
        };
        TS.kv6_rameses_ix = (e, z, h) => {
          const x = z.grid[5].indexOf('L'), y = z.siteHeights[5][x] || 0;
          // the two-tiered pit: a dark opening with a ledge round it (its size is not given)
          e.box(x, y + .005, 5.5, .98, .02, 1.96, h.St('#4a3d30'), h.we.rock); e.box(x, y + .012, 5.5, .66, .02, 1.5, h.St('#1e1914'), h.we.rock);
        };
      }
    }
    /*mh-true-scale-end*/
