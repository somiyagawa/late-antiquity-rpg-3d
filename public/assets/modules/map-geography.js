
/* Map geography: every walkable map either has north at the top, or states which way is up.
 * - Gates and exits sit on the edge that faces the real destination.
 * - Rivers and coasts lie on the correct side.
 * - Temple maps drawn along the temple axis carry their real orientation (mapUp, in degrees of the
 *   screen-up direction), or, where the axis is not established, make no compass claim at all.
 * Runs after the city quarters, before the learning dialogues and the field rules.
 */
const MAP_GEOGRAPHY = (() => {
  const GATE = {up: '^', down: 'v', left: '<', right: '>'};
  const INWARD = {up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0]};
  const SIDE_DEG = {up: 0, right: 90, down: 180, left: 270};
  const WORD = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];
  const report = {exits: [], doors: [], removed: [], tiles: [], hints: []};
  let ready = false;

  // Screen-up bearing of maps not drawn north-up. null = drawn along a temple axis whose bearing is not established.
  const MAP_UP = {
    karnak_amun: 90,      // first pylon faces west, toward the Nile
    luxor_temple: 180,    // pylon faces north, toward Karnak
    dendera_temple: 180,  // the Hathor temple faces north (toward the bend of the Nile)
    edfu_temple: 0,       // pylon faces south
    philae_isis: 0,       // first pylon faces south
    esna_temple: null, komombo_temple: null, gebelein_hathor: null, croc_temple: null, antinoe_temple: null,
    berenike_isis: null, tebtunis_temple: null, petra_khazneh: null, antioch_daphne: null, redsea_ship: null, ctesiphon_iwan_depths: null
  };
  const ORIENT_NOTE = {
    karnak_amun: '画面の上は東です（第一塔門は西のナイルの側を向いています）。右上の方位計は実際の北を指します。',
    luxor_temple: '画面の上は南です（塔門は北のカルナクの方を向いています）。右上の方位計は実際の北を指します。',
    dendera_temple: '画面の上は南です（神殿の正面は北のナイルの方を向いています）。右上の方位計は実際の北を指します。',
    edfu_temple: '画面の上は北です（塔門は南を向いています）。',
    philae_isis: '画面の上はおおよそ北です（第一塔門は南を向いています）。'
  };
  const AXIS_NOTE = 'この図は神殿の正面を手前に置いたもので、画面の上が北とは限りません。そのため方位計は表示しません。';
  const ORIENT = ' 画面の向き（神殿の正面を画面の奥に見る配置）は探索しやすさのためのもので、実際の方位とは限りません。';

  // Hint texts that must follow the corrected maps.
  const HINTS = {
    karnak_amun: [['南の出口からテーベへ戻れます。', '西の出口（第一塔門の外）からカルナクの街区へ戻れます。']],
    karnak_hypostyle: [['南の出口から塔門の前へ戻れます。', '西の出口から塔門の前へ戻れます。']],
    luxor_temple: [['南の出口からテーベへ戻れます。', '北の出口（塔門の外）からルクソールの町へ戻れます。']],
    luxor_colonnade: [['南の出口から塔門の前へ戻れます。', '北の出口から塔門の前へ戻れます。']],
    dendera_temple: [['南の出口から街道へ戻れます。', '北の出口から街道へ戻れます。']],
    dendera_hall: [['南の出口から神殿の前へ戻れます。', '北の出口から神殿の前へ戻れます。']],
    esna_temple: [['南の出口から', '手前の出口から']], esna_hypostyle: [['南の出口から', '手前の出口から']],
    komombo_temple: [['南の出口から', '手前の出口から']], komombo_halls: [['南の出口から', '手前の出口から']],
    gebelein_hathor: [['南の出口から', '手前の出口から']], gebelein_shrine: [['南の出口から', '手前の出口から']],
    croc_temple: [['南の出口から', '手前の出口から']], croc_sanctuary: [['南の出口から', '手前の出口から']],
    antinoe_temple: [['南の出口から', '手前の出口から']], antinoe_court: [['南の出口から', '手前の出口から']],
    tebtunis_temple: [['南の出口から', '手前の出口から']], tebtunis_sanctuary: [['南の出口から', '手前の出口から']],
    berenike_isis: [['前庭の西に仏像。', '前庭の左手に仏像。'], ['南の出口から', '手前の出口から']], berenike_isis_cella: [['南の出口から', '手前の出口から']],
    petra_khazneh: [['北にハズネ、南東にシーク、西に町へ続く外側のシーク。', '奥にハズネ、右手前にシーク、左手に町へ続く外側のシーク。']],
    antioch_daphne: [['北のアポロン神殿の正面から中に入れます。南の道からアンティオキアへ戻れます。', '奥のアポロン神殿の正面から中に入れます。手前の道から、北のアンティオキアへ戻れます。']],
    giza_plateau: [['南東の道からバビロンへ戻れます。', '東の道から、ナイルを渡ってバビロンへ戻れます。']],
    saqqara_court: [['南の道からメンフィスへ戻れます。', '東の道から、耕地の縁を経てメンフィスへ戻れます。']],
    elephantine_khnum: [['南東の階段から水位計（ナイロメーター）へ下りられます。', '南東の階段から水位計（ナイロメーター）へ下りられます。北の道から町へ戻れます。']],
    palmyra_bel_court: [['基壇の西面の階段から', '西の大きな入口から列柱通りの東端へ戻れます。基壇の西面の階段から']],
    v13_ctes_river: [['南の出口から戻れます。', '北の出口から街へ戻れます。']],
    v13_alex_serapeum: [['南の出口から戻れます。', '北の出口からラコティスの街へ戻れます。']],
    v13_alex_bookmarket: [['南の出口から戻れます。', '北の出口から王宮地区へ戻れます。']],
    v13_thebes_west: [['南の出口から戻れます。', '東の渡し場から、川を渡ってルクソールへ戻れます。西の門はメディネト・ハブの神殿へ。']],
    antinoopolis: [['南の出口からナイル西岸の街道へ戻れます。', '西の渡し場から、ナイルを渡って西岸の街道へ戻れます。']],
    siwa_oasis: [['西の出口はリビア海岸の道（アレクサンドリア方面）へ', '北の出口はリビア海岸の道（アレクサンドリア方面）へ'], ['岩山アグルミの上に託宣所。', '東の岩山アグルミの上に託宣所（東の門から）。']],
    scetis: [['東西の出口はどちらもデルタ西縁の街道へ通じます', '東の出口はデルタ西縁の街道へ通じます']],
    road_thebes_aswan: [['道ばたの記録から四つの神殿へ歩けます。両岸に分かれて建つ神殿を、一本の道沿いに縮約しています。', '西岸の三つの神殿（ゲベレイン・エスナ・エドフ）へは西の渡し場から、東岸のコム・オンボへは東の門から歩けます。']],
    road_fayum_south: [['道ばたの記録からテブトゥニスの神殿へ歩けます。', '東の門からテブトゥニスの神殿へ歩けます。']],
    road_koma: [['西の砂漠の縁に古い墓地があります。', '西の砂漠の縁に古い墓地があります。東の渡し場から、対岸のアンティノオポリスへ渡れます。']],
    road_nile_thebes: [['道標から行き先を選べます。', '道標から行き先を選べます。西の渡し場から、対岸のデンデラの神殿へ渡れます。']],
    v15_syrian_crossroads: [['道標から、アンティオキア・アエリア・カピトリーナ・ペトラへも寄り道できます（副探索）。', '北の門からアンティオキアへ、南の門からアエリア・カピトリーナとペトラへも寄り道できます（副探索）。']],
    levant_caesarea: [['東の出口はユダヤの山地へ上る道（アエリア方面）へ。', '東の出口は、南東のユダヤの山地へ上る道（アエリア方面）へ。']],
    levant_aelia: [['北の出口はシリアの隊商街道へ、カエサレアへの道もあります。', '北の出口はシリアの隊商街道へ、西の出口は北西のカエサレアへ下る道へ。']],
    district_kellis_courts: [['中庭を抜け、', '中庭を抜け（北の出口から街へ戻れます）、']],
    v15_gaza_port: [['道標か移動メニューから選べます。', '北の門はカエサレアへの海沿いの道、東の門はシリアの街道と香料の道（ペトラ方面）、南の門は北シナイの陸路（ペルシウム方面）、西の船着場はアレクサンドリアへの船です。']]
  };

  // ------------------------------------------------------------ helpers
  const Z = id => OVERWORLD_ZONES[id] || INTERIOR_ZONES[id];
  const allZones = () => [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)];
  const tile = (z, x, y) => z.grid[y] && z.grid[y][x];
  const set = (z, x, y, c) => { z.grid[y] = z.grid[y].slice(0, x) + c + z.grid[y].slice(x + 1); };
  const onEdge = (x, y) => x === 0 || y === 0 || x === GRID_W - 1 || y === GRID_H - 1;
  const edgeCells = side => side === 'up' ? [...Array(GRID_W).keys()].map(x => ({x, y: 0})) : side === 'down' ? [...Array(GRID_W).keys()].map(x => ({x, y: GRID_H - 1}))
    : side === 'left' ? [...Array(GRID_H).keys()].map(y => ({x: 0, y})) : [...Array(GRID_H).keys()].map(y => ({x: GRID_W - 1, y}));
  const sideOf = (x, y) => y === 0 ? 'up' : y === GRID_H - 1 ? 'down' : x === 0 ? 'left' : 'right';
  function edgeFill(z, side) {
    const count = {};
    for (const c of edgeCells(side)) { const ch = tile(z, c.x, c.y); if (!'^v<>:.='.includes(ch)) count[ch] = (count[ch] || 0) + 1; }
    return Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0] || 'R';
  }
  const walkable = (z, x, y) => x >= 0 && y >= 0 && x < GRID_W && y < GRID_H && !isBlockedTile(z, x, y) && !'^v<>'.includes(tile(z, x, y));
  function placeholder(z, side) {
    const busy = new Set();
    for (const o of [...(z.npcs || []), ...(z.landmarks || []), ...(z.districtDoors || []), ...(z.specialDoors || []), z.innDoor, z.houseDoor].filter(Boolean)) busy.add(o.x + ',' + o.y);
    const mid = {up: {x: 7, y: 0}, down: {x: 7, y: 10}, left: {x: 0, y: 5}, right: {x: 15, y: 5}}[side];
    let best = null, bd = 1e9;
    for (let y = 2; y < GRID_H - 2; y++) for (let x = 2; x < GRID_W - 2; x++) {
      if (!walkable(z, x, y) || busy.has(x + ',' + y)) continue;
      const d = Math.abs(x - mid.x) + Math.abs(y - mid.y); if (d < bd) { bd = d; best = {x, y}; }
    }
    if (!best) throw Error('no inner tile in ' + z.id);
    return best;
  }
  function relinkArrivals(zid, near, to) {
    for (const o of allZones()) {
      for (const e of Object.values(o.exits || {})) if (e && e.target === zid && near(e)) { e.x = to.x; e.y = to.y; }
      for (const d of [...(o.districtDoors || []), ...(o.specialDoors || [])]) if (d.target === zid && (!d.spawn ? true : near(d.spawn))) d.spawn = {x: to.x, y: to.y};
    }
  }
  // Move a map's own exit (the ^ v < > gate) to another edge; cells are the new gate tiles.
  function moveExit(zid, from, to, cells) {
    const z = Z(zid), ex = z.exits[from];
    if (!ex) throw Error('no exit ' + from + ' in ' + zid);
    const old = edgeCells(from).filter(c => tile(z, c.x, c.y) === GATE[from]);
    const fill = edgeFill(z, from);
    for (const c of old) set(z, c.x, c.y, fill);
    let arrive = null;
    for (const c of cells) {
      set(z, c.x, c.y, GATE[to]);
      let x = c.x + INWARD[to][0], y = c.y + INWARD[to][1];
      for (let k = 0; k < 6; k++) {
        const ch = tile(z, x, y);
        if (walkable(z, x, y) && ch !== '~' && ch !== '=') break;
        if (ch === undefined || 'LHM'.includes(ch)) { console.warn('[geo] gate of ' + zid + ' opens onto a blocked tile', x, y); break; }
        set(z, x, y, ch === '~' || ch === '=' ? '=' : ':');
        x += INWARD[to][0]; y += INWARD[to][1];
      }
      if (!arrive) arrive = {x, y};
    }
    z.exits[to] = ex; delete z.exits[from];
    relinkArrivals(zid, p => old.some(c => Math.abs(c.x - p.x) + Math.abs(c.y - p.y) <= 2), arrive);
    report.exits.push(zid + ':' + from + '→' + to);
    return arrive;
  }
  function removeExit(zid, from, arriveAt) {
    const z = Z(zid), old = edgeCells(from).filter(c => tile(z, c.x, c.y) === GATE[from]), fill = edgeFill(z, from);
    for (const c of old) set(z, c.x, c.y, fill);
    delete z.exits[from];
    relinkArrivals(zid, p => old.some(c => Math.abs(c.x - p.x) + Math.abs(c.y - p.y) <= 2), arriveAt);
    report.exits.push(zid + ':' + from + ' removed');
  }
  // Put a doorway on a given edge (the field rules carve the way to it).
  function reEdge(zid, target, side) {
    const z = Z(zid), d = [...(z.districtDoors || []), ...(z.specialDoors || [])].find(t => t.target === target);
    if (!d) throw Error('no doorway ' + zid + '→' + target);
    const ox = d.x, oy = d.y;
    if (onEdge(ox, oy) && tile(z, ox, oy) !== undefined && !'^v<>'.includes(tile(z, ox, oy))) set(z, ox, oy, edgeFill(z, sideOf(ox, oy)));
    const ph = placeholder(z, side);
    Object.assign(d, {x: ph.x, y: ph.y, edgeSide: side}); delete d.edgeGate;
    const others = new Set([...(z.districtDoors || []), ...(z.specialDoors || [])].filter(o => o !== d).map(o => o.target));
    for (const o of allZones()) if (!others.has(o.id)) for (const e of Object.values(o.exits || {})) if (e && e.target === zid && Math.abs(e.x - ox) + Math.abs(e.y - oy) <= 1) { e.x = ph.x; e.y = ph.y; }
    const T = Z(target); if (T) for (const e of Object.values(T.exits || {})) if (e && e.target === zid) { e.x = ph.x; e.y = ph.y; }
    report.doors.push(zid + '→' + target + ':' + side);
  }
  function removeDoor(zid, target, arriveAt) {
    const z = Z(zid);
    for (const kind of ['districtDoors', 'specialDoors']) {
      const i = (z[kind] || []).findIndex(d => d.target === target); if (i < 0) continue;
      const d = z[kind].splice(i, 1)[0];
      if (onEdge(d.x, d.y)) set(z, d.x, d.y, edgeFill(z, sideOf(d.x, d.y)));
      for (const e of Object.values(Z(target).exits || {})) if (e && e.target === zid) { e.x = arriveAt.x; e.y = arriveAt.y; }
      report.removed.push(zid + '→' + target); return;
    }
  }
  function paint(zid, cells, ch) { const z = Z(zid); for (const [x, y] of cells) set(z, x, y, ch); report.tiles.push(zid + ':' + cells.length + ch); }
  const col = (x, y0, y1) => Array.from({length: y1 - y0 + 1}, (_, i) => [x, y0 + i]);

  // ------------------------------------------------------------ orientation of the current map
  function mapUpOf(z) {
    if (!z) return 0;
    if (Object.prototype.hasOwnProperty.call(z, 'mapUp')) return z.mapUp;
    if (z.indoor) {
      const p = z.parentZone && Z(z.parentZone);
      if (p && !p.indoor && (p.monumentSite || p.templeModel || p.isDistrict)) return mapUpOf(p);
      if (p && p.indoor) return mapUpOf(p);
      return null;
    }
    return 0;
  }
  function wordFor(z, side) {
    const up = mapUpOf(z);
    if (up === null) return {up: '奥', down: '表', left: '脇', right: '脇'}[side];
    return WORD[Math.round((((up + SIDE_DEG[side]) % 360) + 360) % 360 / 45) % 8];
  }
  function applyLabels(z) {
    if (typeof EXIT_DIRECTIONS !== 'object') return;
    for (const s of ['up', 'right', 'down', 'left']) EXIT_DIRECTIONS[s].label = wordFor(z, s);
  }
  window.gateCompassLabel = function (zone, ch) { return wordFor(zone, {'^': 'up', 'v': 'down', '<': 'left', '>': 'right'}[ch]); };
  window.mapUpOf = mapUpOf;

  // ------------------------------------------------------------ the corrections
  function fixMaps() {
    // north-up monument sites whose way back lay on the wrong edge
    moveExit('giza_plateau', 'down', 'right', [{x: 15, y: 6}, {x: 15, y: 7}]);           // Babylon lies east-north-east, across the Nile
    moveExit('saqqara_court', 'down', 'right', [{x: 15, y: 4}, {x: 15, y: 5}]);          // Memphis lies east of the Step Pyramid
    moveExit('palmyra_bel_court', 'down', 'left', [{x: 0, y: 5}, {x: 0, y: 6}]);         // the precinct is entered from the west
    moveExit('elephantine_khnum', 'down', 'up', [{x: 9, y: 0}, {x: 10, y: 0}]);           // the town lies north of the Khnum precinct
    reEdge('elephantine', 'elephantine_khnum', 'down');
    // districts: come back out on the side you came in by
    moveExit('district_dura_courts', 'down', 'right', [{x: 15, y: 7}]);
    moveExit('district_elephantine_sacred', 'down', 'up', [{x: 7, y: 0}]);
    moveExit('v13_alex_serapeum', 'down', 'up', [{x: 8, y: 0}]);
    moveExit('v13_alex_bookmarket', 'down', 'up', [{x: 8, y: 0}]);
    moveExit('district_kellis_courts', 'down', 'up', [{x: 8, y: 0}]);
    reEdge('babylon', 'babylon_fort', 'up');
    // the Tigris landing: on the west bank of the river (the door is in the Veh-Ardashir half of the city)
    const rv = Z('v13_ctes_river');
    for (let y = 1; y < GRID_H - 1; y++) { for (const x of [1, 2]) if (tile(rv, x, y) === '~') set(rv, x, y, '.'); for (const x of [13, 14]) if (!'L'.includes(tile(rv, x, y))) set(rv, x, y, '~'); }
    moveExit('v13_ctes_river', 'down', 'up', [{x: 8, y: 0}]);
    rv.sub = (rv.sub || '') + '（西岸の河岸、東にティグリス）';
    // the Theban West Bank: the Nile is to the east; Medinet Habu lies to the west
    const tw = Z('v13_thebes_west');
    for (let y = 0; y < GRID_H; y++) for (const x of [13, 14]) set(tw, x, y, '~');
    moveExit('v13_thebes_west', 'down', 'right', [{x: 15, y: 5}]);
    reEdge('v13_thebes_west', 'temple_medinet_habu', 'left');
    // Antinoopolis is on the east bank: the Nile to the west, the way to the west-bank road by ferry
    const an = Z('antinoopolis');
    for (let y = 0; y < GRID_H; y++) for (const x of [0, 1]) set(an, x, y, '~');
    moveExit('antinoopolis', 'down', 'left', [{x: 0, y: 5}]);
    // Siwa: the road to the coast leaves northward; the oracle at Aghurmi lies east of Shali
    moveExit('siwa_oasis', 'left', 'up', [{x: 4, y: 0}]);
    reEdge('siwa_oasis', 'siwa_oracle', 'right');
    // Scetis lies west of the Delta road: one exit, to the east
    removeExit('scetis', 'left', {x: 14, y: 5});
    // duplicated doorways that pointed the wrong way
    removeDoor('myoshormos', 'wadi_hammamat', {x: 1, y: 4});
    removeDoor('palmyra', 'v15_syrian_crossroads', {x: 1, y: 4});
    // doorways in north-up towns
    reEdge('babylon', 'giza_plateau', 'left');                   // Giza across the Nile to the west
    reEdge('fayum', 'croc_temple', 'up');                        // Kiman Faris, north of the town centre
    reEdge('levant_antioch', 'antioch_daphne', 'down');          // Daphne lies south of Antioch
    reEdge('narmouthis', 'road_fayum_south', 'up');              // the Fayum capital lies to the north-north-east
    reEdge('narmouthis', 'district_narmouthis_procession', 'down'); // the southern processional way
    // roads: side-trips leave on the side where the place lies
    for (const id of ['v15_syrian_crossroads', 'v15_gaza_port', 'road_koma', 'road_thebes_aswan', 'road_nile_thebes', 'road_fayum_south', 'road_delta_west']) Z(id).allowEdgeDoors = true;
    const roadDoors = [
      ['v15_syrian_crossroads', 'levant_antioch', 'up'], ['v15_syrian_crossroads', 'levant_aelia', 'down'], ['v15_syrian_crossroads', 'levant_petra', 'down'],
      ['v15_gaza_port', 'road_via_maris', 'up'], ['v15_gaza_port', 'v15_syrian_crossroads', 'right'], ['v15_gaza_port', 'road_incense', 'right'], ['v15_gaza_port', 'v15_sinai_road', 'down'], ['v15_gaza_port', 'v15_med_ship', 'left'],
      ['road_koma', 'koma_tombs', 'left'], ['road_koma', 'antinoopolis', 'right'],
      ['road_thebes_aswan', 'gebelein_hathor', 'left'], ['road_thebes_aswan', 'esna_temple', 'left'], ['road_thebes_aswan', 'edfu_temple', 'left'], ['road_thebes_aswan', 'komombo_temple', 'right'],
      ['road_nile_thebes', 'dendera_temple', 'left'], ['road_fayum_south', 'tebtunis_temple', 'right'], ['road_delta_west', 'scetis', 'left']];
    for (const [z, t, s] of roadDoors) reEdge(z, t, s);
  }
  // Coming back through a gate, you arrive just inside that gate (not in the middle of the map).
  function arriveAtGates() {
    for (const A of Object.values(OVERWORLD_ZONES)) {
      if (A.isSeaVoyage) continue;
      for (const [side, ex] of Object.entries(A.exits || {})) {
        const B = ex && Z(ex.target); if (!B || B.isSeaVoyage) continue;
        const gates = edgeCells(side).filter(c => tile(A, c.x, c.y) === GATE[side]); if (!gates.length) continue;
        let x = gates[0].x + INWARD[side][0], y = gates[0].y + INWARD[side][1];
        for (let k = 0; k < 5 && !(walkable(A, x, y) && !'~='.includes(tile(A, x, y))); k++) { x += INWARD[side][0]; y += INWARD[side][1]; }
        if (!walkable(A, x, y)) continue;
        for (const e of Object.values(B.exits || {})) if (e && e.target === A.id && Math.min(...gates.map(g => Math.abs(g.x - e.x) + Math.abs(g.y - e.y))) > 4) { e.x = x; e.y = y; report.tiles.push('arrive ' + B.id + '→' + A.id); }
      }
    }
  }
  function fixTexts() {
    for (const [id, pairs] of Object.entries(HINTS)) {
      const z = Z(id); if (!z) continue;
      for (const [a, b] of pairs) if (typeof z.hint === 'string' && z.hint.includes(a)) { z.hint = z.hint.split(a).join(b); report.hints.push(id); }
    }
    for (const [id, up] of Object.entries(MAP_UP)) {
      const z = Z(id); if (!z) continue;
      z.mapUp = up;
      const note = up === null ? AXIS_NOTE : (ORIENT_NOTE[id] || '');
      if (typeof z.hint === 'string') z.hint = z.hint.includes(ORIENT) ? z.hint.replace(ORIENT, ' ' + note) : z.hint + ' ' + note;
      if (z.localMap) { z.localMap.northUp = up === 0; z.localMap.note = (z.localMap.note || '') + ' ' + note; }
    }
  }
  function install() {
    const prevEnter = enterZone;
    enterZone = function () { const r = prevEnter.apply(this, arguments); applyLabels(getCurrentZone()); return r; };
    if (typeof renderTravelExits === 'function') {
      const prevTravel = renderTravelExits;
      renderTravelExits = function (zone) { applyLabels(zone || getCurrentZone()); return prevTravel.apply(this, arguments); };
    }
  }
  function init() {
    if (ready) return; ready = true;
    fixMaps(); arriveAtGates(); fixTexts(); install();
    try { applyLabels(getCurrentZone()); } catch (e) { /* before the first zone */ }
    window.MAP_GEOGRAPHY_REPORT = report;
  }
  return {init, MAP_UP, mapUpOf, wordFor, report};
})();
function initMapGeographyWorld() { MAP_GEOGRAPHY.init(); }

