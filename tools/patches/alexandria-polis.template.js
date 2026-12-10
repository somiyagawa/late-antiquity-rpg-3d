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
          interiorKind: 'palace', siteFloor: true, trueScale: true, mergeWalls: true, title: 'アレクサンドリア — 街の全図', shortTitle: 'アレクサンドリア — 街の全図',
          sub: '1マス40 mの実測にもとづく街', badgeType: 'アレクサンドリア', theme: city.theme, grid: rows, landmarks: [], furniture: [], npcs: [], exits: {},
          wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 1, wallH: .42, camPitch: .95, camDist: 24, districtDoors: [],
          hint: '上が海、下がマレオティス湖へ向かう南です。カノーポス通りが街を横切り、真ん中の交差点から通りの広場へ下りられます。北の大港の向こうにファロス島と大灯台、西の丘にセラペイオン、港の東に王宮とムセイオンがあります。',
          siteScope: scope, historyNote: scope, loreKind: '街の記録', siteArtwork: null};
        INTERIOR_ZONES[ZID] = z;
        const P = DATA.places, used = [];
        const door = (place, target, title, label, spawnAt) => {
          const [x, y] = near(rows, P[place][0], P[place][1], used); used.push([x, y]);
          // the zones of the quarters are made by later modules: the place to arrive is found when the door is used
          let sp = null;
          z.districtDoors.push({x, y, target, title, label, get spawn() {
            const T = OVERWORLD_ZONES[target] || INTERIOR_ZONES[target]; if (!T) return {x: 8, y: 9};
            if (!sp) sp = spawnAt ? near(T.grid, spawnAt[0], spawnAt[1]) : near(T.grid, Math.floor(T.grid[0].length / 2), T.grid.length - 2);
            return {x: sp[0], y: sp[1]}; }});
          return [x, y];
        };
        const rec = (place, key, title, text, src, period) => {
          const [x, y] = near(rows, P[place][0] + 1, P[place][1] + 1, used); used.push([x, y]);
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
