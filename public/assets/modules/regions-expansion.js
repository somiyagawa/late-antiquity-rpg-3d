
/* Optional geographical walks. NODES remains the original thirteen-city campaign.
 * All local grids are compressed learning spaces, never claimed as measured plans.
 * This classic script runs before the main DOMContentLoaded bootstrap.
 */
const REGION_SITES = Object.create(null);
const REGION_ROADS = [];
let regionExpansionInitialized = false;

function getAtlasSites() { return [...NODES, ...Object.values(REGION_SITES)]; }
function getAtlasSite(id) { return REGION_SITES[id] || getNodeById(id); }

function registerExplorationSite(site, zone, visualProfile) {
  if (!site?.id || !zone || zone.id !== site.id) throw new Error('Invalid exploration site');
  if (NODES.some(node => node.id === site.id)) throw new Error('Campaign cities cannot be replaced');
  REGION_SITES[site.id] = {...site, exploration: true};
  Object.assign(zone, {cityNodeId: site.id, archaeologyRevision: 3});
  zone.lights ||= []; zone.wildPool ||= []; zone.landmarks ||= []; zone.npcs ||= []; zone.exits ||= {};
  OVERWORLD_ZONES[zone.id] = zone;
  if (visualProfile) CITY_VISUAL_PROFILES[site.id] = visualProfile;
  ATLAS_CITY_CONTEXT[site.id] = {kind: 'comparison', label: site.mapLabel || site.name,
    dx: site.mapDx ?? 16, dy: site.mapDy ?? 16, anchor: site.mapAnchor || 'start',
    note: site.mapNote || '副探索地域。地理と遺構を比較する学習用の寄り道で、アッダーの実証された訪問地ではありません。'};
  return zone;
}

function regionGrid(rows) {
  if (rows.length !== GRID_H || rows.some(row => row.length !== GRID_W)) throw new Error('Regional grids must be 16 × 11');
  return rows.slice();
}
function regionSetTile(zone, x, y, value) {
  const row = zone.grid[y].split(''); row[x] = value; zone.grid[y] = row.join('');
}
function regionRecord(zone, id, x, y, title, description, source, period, model = 'archive', extra = {}) {
  regionSetTile(zone, x, y, 'L');
  zone.landmarks.push({id, x, y, label: title, desc: description, model, period,
    districtRecord: true, regionRecord: true, sourceTitle: source.title, sourceUrl: source.url,
    evidenceText: '参照資料と年代を示した比較解説です。道幅・高さ・家屋・道具の配置は探索用の補完で、発掘平面の完全復元ではありません。', ...extra});
}
function regionPerson(zone, id, name, sprite, at, opening, choices, service) {
  const sceneId = 'region_scene_' + id;
  DIALOGUE_SCENES[sceneId] = {opening, choices: choices.map((choice, i) => ({id: 'choice' + i, label: choice[0], reply: choice[1], trust: i === 1 ? 2 : 1})), closing: 'また話そう。道中、気をつけて。'};
  const npc = {id, name, sprite, role: 'talk', x: at[0], y: at[1], line: opening, voice: 'Orus', dialogueSceneId: sceneId, regionService: service};
  // A character cannot cut the only approach to a record, door or exit.
  const main = archaeologicalMainFloor(zone), occupied = zone.landmarks;
  const candidates = main.filter(point => point.x > 0 && point.x < 15 && point.y > 0 && point.y < 10 && !occupied.some(other => other.x === point.x && other.y === point.y));
  candidates.sort((a, b) => Math.abs(a.x-at[0])+Math.abs(a.y-at[1])-Math.abs(b.x-at[0])-Math.abs(b.y-at[1]));
  for (const point of candidates) {
    npc.x = point.x; npc.y = point.y; zone.npcs.push(npc);
    if (archaeologicalMainFloor(zone).length === main.length - 1) return npc;
    zone.npcs.pop();
  }
  throw new Error('No connected character position: ' + id);
}
function regionConnect(originId, targetId, title, returnDirection = 'down', anchorId) {
  const origin = OVERWORLD_ZONES[originId], target = OVERWORLD_ZONES[targetId];
  if (!origin || !target) throw new Error('Missing regional connection');
  origin.districtDoors ||= [];
  if (origin.districtDoors.some(door => door.target === targetId)) return;
  const entry = districtFindEntrance(origin, anchorId);
  origin.districtDoors.push({...entry, target: targetId, title, label: title + 'へ進む', regionConnection: true});
  target.exits[returnDirection] = {target: originId, x: entry.x, y: entry.y};
}
function regionExit(zoneId, direction, destination) {
  const target = OVERWORLD_ZONES[destination], point = findSafeZoneSpawn(target);
  OVERWORLD_ZONES[zoneId].exits[direction] = {target: destination, x: point.x, y: point.y};
}

// Sources are maintained beside the region descriptions below, with explicit
// chronological limits for late Roman structures.
const REGION_REFERENCES = {
  "thebes": {
    "title": "Egypt Ministry of Tourism and Antiquities, Luxor Temple",
    "url": "https://egymonuments.gov.eg/monuments/luxor-temple",
    "note": "神殿の北向き軸線、ラムセス2世の塔門・2本のオベリスク、大列柱。軍営化は3世紀末以降。",
    "sourceTitle": "Egypt Ministry of Tourism and Antiquities, Luxor Temple",
    "sourceUrl": "https://egymonuments.gov.eg/monuments/luxor-temple",
    "sources": [
      {
        "title": "Egypt Ministry of Tourism and Antiquities, Luxor Temple",
        "url": "https://egymonuments.gov.eg/monuments/luxor-temple",
        "note": "神殿の北向き軸線、ラムセス2世の塔門・2本のオベリスク、大列柱。軍営化は3世紀末以降。"
      }
    ]
  },
  "babylon": {
    "title": "Peter Sheehan, Babylon of Egypt: The Archaeology of Old Cairo and the Origins of the City, AUC Press",
    "url": "https://aucpress.com/9789774167317/",
    "note": "約110年の運河入口・河港と約300年の大城塞を区別する発掘成果。",
    "sourceTitle": "Peter Sheehan, Babylon of Egypt: The Archaeology of Old Cairo and the Origins of the City, AUC Press",
    "sourceUrl": "https://aucpress.com/9789774167317/",
    "sources": [
      {
        "title": "Peter Sheehan, Babylon of Egypt: The Archaeology of Old Cairo and the Origins of the City, AUC Press",
        "url": "https://aucpress.com/9789774167317/",
        "note": "約110年の運河入口・河港と約300年の大城塞を区別する発掘成果。"
      },
      {
        "title": "ARCE, Old Cairo: Archaeological Monitoring Activity",
        "url": "https://arce.org/project/old-cairo-archaeological-monitoring-activity/",
        "note": "初期ローマ河港遺構と旧カイロの調査。現存城塞は302年との説明。"
      }
    ]
  },
  "fayum": {
    "title": "Università di Firenze, Arsinoe 1964–65",
    "url": "https://www.mostreipv.unifi.it/p7.html",
    "note": "ローマ期水路・浴場・井戸・貯水槽、再利用された日乾煉瓦室群。全市の復元ではない。",
    "sourceTitle": "Università di Firenze, Arsinoe 1964–65",
    "sourceUrl": "https://www.mostreipv.unifi.it/p7.html",
    "sources": [
      {
        "title": "Università di Firenze, Arsinoe 1964–65",
        "url": "https://www.mostreipv.unifi.it/p7.html",
        "note": "ローマ期水路・浴場・井戸・貯水槽、再利用された日乾煉瓦室群。全市の復元ではない。"
      },
      {
        "title": "Ilaria Cariddi et al., Preliminary Report on the Project Arsinoe 3D, Current Research in Egyptology 2022 (2023)",
        "url": "https://iris.cnr.it/handle/20.500.14243/520633",
        "accessUrl": "https://www.archaeopress.com/Archaeopress/download/9781803275833",
        "note": "3世紀の都市名プトレマイス・エウエルゲティスと後代アルシノエを区別。論文の索引本文で確認。全巻PDFは取得容量超過。"
      }
    ]
  },
  "wadi_hammamat": {
    "title": "Elizabeth Bloxam / Ian Shaw, The Wadi Hammamat Project",
    "url": "https://www.wadi-hammamat-project.co.uk/",
    "note": "グレイワッケ採石場・集落・作業場・道・岩刻の複合景観。先史からローマ期に及ぶ。",
    "sourceTitle": "Elizabeth Bloxam / Ian Shaw, The Wadi Hammamat Project",
    "sourceUrl": "https://www.wadi-hammamat-project.co.uk/",
    "sources": [
      {
        "title": "Elizabeth Bloxam / Ian Shaw, The Wadi Hammamat Project",
        "url": "https://www.wadi-hammamat-project.co.uk/",
        "note": "グレイワッケ採石場・集落・作業場・道・岩刻の複合景観。先史からローマ期に及ぶ。"
      },
      {
        "title": "Vincent Morel, Les inscriptions rupestres du Ouadi Hammamat I, IFAO",
        "url": "https://www.ifao.egnet.net/publications/catalogue/9782724710588/",
        "note": "古王国〜中王国碑文の現地調査。古い岩刻を3世紀人の書き残しと混同しない。"
      },
      {
        "title": "Bérangère Redon / Louis Manière, The Towers on the Roman Coptos–Myos Hormos Road in Egypt, JEA 111 (2025)",
        "url": "https://doi.org/10.1177/03075133251375477",
        "note": "小規模な監視塔と道路の可視領域。連続した烽火通信網と断定しない。"
      },
      {
        "title": "Hélène Cuvigny (ed.), La route de Myos Hormos, IFAO, 2nd ed. (2006)",
        "url": "https://www.ifao.egnet.net/publications/catalogue/9782724703405/",
        "note": "コプトスと港を結ぶ街道、井戸を備える駐屯拠点・公用郵便、ウェスパシアヌス期〜3世紀初頭のネットワーク。"
      },
      {
        "title": "Brandon McDonald, The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, JEA 110 (2024)",
        "url": "https://doi.org/10.1177/03075133241273454",
        "note": "2世紀後半〜3世紀に進む活動縮小。すべての拠点を同時に稼働させない。"
      }
    ]
  },
  "coptos": {
    "title": "IFAO / Université Lyon 2 / HiSoMA, Coptos",
    "url": "https://www.ifao.egnet.net/recherche/archeologie/coptos/",
    "note": "河港都市、ミンとイシスの神域、ローマ期列柱と門、後期古代の改変を区別。",
    "sourceTitle": "IFAO / Université Lyon 2 / HiSoMA, Coptos",
    "sourceUrl": "https://www.ifao.egnet.net/recherche/archeologie/coptos/",
    "sources": [
      {
        "title": "IFAO / Université Lyon 2 / HiSoMA, Coptos",
        "url": "https://www.ifao.egnet.net/recherche/archeologie/coptos/",
        "note": "河港都市、ミンとイシスの神域、ローマ期列柱と門、後期古代の改変を区別。"
      },
      {
        "title": "Hélène Cuvigny (ed.), La route de Myos Hormos, IFAO, 2nd ed. (2006)",
        "url": "https://www.ifao.egnet.net/publications/catalogue/9782724703405/",
        "note": "コプトスと港を結ぶ街道、井戸を備える駐屯拠点・公用郵便、ウェスパシアヌス期〜3世紀初頭のネットワーク。"
      }
    ]
  },
  "luxor_mota": {
    "title": "Egypt Ministry of Tourism and Antiquities, Luxor Temple",
    "url": "https://egymonuments.gov.eg/monuments/luxor-temple",
    "note": "神殿の北向き軸線、ラムセス2世の塔門・2本のオベリスク、大列柱。軍営化は3世紀末以降。"
  },
  "babylon_sheehan": {
    "title": "Peter Sheehan, Babylon of Egypt: The Archaeology of Old Cairo and the Origins of the City, AUC Press",
    "url": "https://aucpress.com/9789774167317/",
    "note": "約110年の運河入口・河港と約300年の大城塞を区別する発掘成果。"
  },
  "babylon_arce": {
    "title": "ARCE, Old Cairo: Archaeological Monitoring Activity",
    "url": "https://arce.org/project/old-cairo-archaeological-monitoring-activity/",
    "note": "初期ローマ河港遺構と旧カイロの調査。現存城塞は302年との説明。"
  },
  "fayum_excavation": {
    "title": "Università di Firenze, Arsinoe 1964–65",
    "url": "https://www.mostreipv.unifi.it/p7.html",
    "note": "ローマ期水路・浴場・井戸・貯水槽、再利用された日乾煉瓦室群。全市の復元ではない。"
  },
  "fayum_names": {
    "title": "Ilaria Cariddi et al., Preliminary Report on the Project Arsinoe 3D, Current Research in Egyptology 2022 (2023)",
    "url": "https://iris.cnr.it/handle/20.500.14243/520633",
    "accessUrl": "https://www.archaeopress.com/Archaeopress/download/9781803275833",
    "note": "3世紀の都市名プトレマイス・エウエルゲティスと後代アルシノエを区別。論文の索引本文で確認。全巻PDFは取得容量超過。"
  },
  "wadi_project": {
    "title": "Elizabeth Bloxam / Ian Shaw, The Wadi Hammamat Project",
    "url": "https://www.wadi-hammamat-project.co.uk/",
    "note": "グレイワッケ採石場・集落・作業場・道・岩刻の複合景観。先史からローマ期に及ぶ。"
  },
  "wadi_inscriptions": {
    "title": "Vincent Morel, Les inscriptions rupestres du Ouadi Hammamat I, IFAO",
    "url": "https://www.ifao.egnet.net/publications/catalogue/9782724710588/",
    "note": "古王国〜中王国碑文の現地調査。古い岩刻を3世紀人の書き残しと混同しない。"
  },
  "wadi_towers": {
    "title": "Bérangère Redon / Louis Manière, The Towers on the Roman Coptos–Myos Hormos Road in Egypt, JEA 111 (2025)",
    "url": "https://doi.org/10.1177/03075133251375477",
    "note": "小規模な監視塔と道路の可視領域。連続した烽火通信網と断定しない。"
  },
  "wadi_praesidia": {
    "title": "Hélène Cuvigny (ed.), La route de Myos Hormos, IFAO, 2nd ed. (2006)",
    "url": "https://www.ifao.egnet.net/publications/catalogue/9782724703405/",
    "note": "コプトスと港を結ぶ街道、井戸を備える駐屯拠点・公用郵便、ウェスパシアヌス期〜3世紀初頭のネットワーク。"
  },
  "desert_decline": {
    "title": "Brandon McDonald, The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, JEA 110 (2024)",
    "url": "https://doi.org/10.1177/03075133241273454",
    "note": "2世紀後半〜3世紀に進む活動縮小。すべての拠点を同時に稼働させない。"
  },
  "coptos_ifao": {
    "title": "IFAO / Université Lyon 2 / HiSoMA, Coptos",
    "url": "https://www.ifao.egnet.net/recherche/archeologie/coptos/",
    "note": "河港都市、ミンとイシスの神域、ローマ期列柱と門、後期古代の改変を区別。"
  }
};

function makeRegionZone(id, title, sub, rows, theme = 'egypt') {
  return {id, mapKey: id, title, shortTitle: title, sub, theme, battleBg: 'egypt',
    badgeType: '副探索地域', archaeologyCaption: '副探索 · 地形と遺構の相対関係を参照した模式図',
    hint: '史料と人々の話をたどり、宿や家にも入れます。建物と人物の配置は学習用の創作です。',
    archaeologyRevision: 3, grid: regionGrid(rows), landmarks: [], npcs: [], detailProps: [], lights: [], exits: {}, wildPool: []};
}

function initRegionExpansionWorld() {
  if (regionExpansionInitialized) return;
  regionExpansionInitialized = true;
  buildRegionalPlaces();
  initInteriorWorld(['thebes', 'babylon', 'fayum']);
  buildRegionalRooms();
  buildRegionalRoads();
  buildBabylonComparison();
  installRegionalEvidence();
}

function buildRegionalPlaces() {
  const thebes = makeRegionZone('thebes', 'テーベ／ルクソール', 'ナイル東岸の神域と河岸', [
    '~~~RRRRR^RRRRRRR','~~~U....:......R','~~~U.##.:.FFFF.R','~~~U.##.:.FFFF.R','~~~U....:......R',
    '~~~:::::::.....R','~~~U....:..##..R','~~~U.##.:..##..R','~~~U.##.:......R','~~~U....:......R','~~~RRRRRvRRRRRRR']);
  registerExplorationSite({id:'thebes',name:'テーベ／ルクソール',mapLabel:'テーベ',lat:25.6995,lng:32.6391,
    ancientName:'Thebai / Diospolis Magna',region:'上エジプト・ナイル東岸',hasInteriors:true,mapDx:16,mapDy:9,
    historyDesc:'東岸のルクソール神殿と、さらに北のカルナクを区別して歩きます。西岸の墓域は川の向こうです。画面は神域・河岸・住居を縮約した探索図で、3世紀の街路全体の復元ではありません。',...REGION_REFERENCES.thebes},thebes,{...CITY_VISUAL_PROFILES.panopolis,mode:'temenos',stone:'#d2bc95',accent:'#7c9b8d'});
  regionRecord(thebes,'lm_thebes_luxor',11,3,'ルクソール神殿の柱廊','ルクソール神殿はナイル東岸にあり、北に向かう軸線をもつ。大列柱廊には七対の柱が並ぶ。ゲームの建物は縮約し、現存遺構の規模や位置を完全には再現していない。',REGION_REFERENCES.thebes,'新王国以来の神殿をローマ期の景観として参照','temple');
  regionRecord(thebes,'lm_thebes_eastwest',4,6,'川の両岸と都市の地理','東岸のルクソール・カルナクと、西岸の墓域・葬祭神殿は同じ場所ではない。川を挟んだ位置関係を手掛かりに、広いテーベの景観を読む。',REGION_REFERENCES.thebes,'古代テーベの地理');
  regionRecord(thebes,'lm_thebes_latecamp',12,8,'後世の軍営を区別する','ルクソール神殿のローマ軍営化や皇帝崇拝の壁画は、ディオクレティアヌス期以後の変化として読む。これらをアッダーの派遣時期の姿に重ねない。',REGION_REFERENCES.thebes,'3世紀末〜4世紀初頭の比較資料');
  thebes.detailProps = [{kind:'boat',x:1.8,y:5,scale:.8},{kind:'rope',x:4,y:5,scale:.6},{kind:'pottery',x:5,y:8,scale:.6},{kind:'bench',x:12,y:5,scale:.7}];
  regionPerson(thebes,'npc_thebes_keeper','神域の世話人','egyptian_priest',[10,5],'川からの風が、ここまで届く。柱の陰で少し休んでいくかい。',[
    ['北の神殿へも道が続くの？','この神殿から北へ目を向ければ、別の大きな神域を考えられる。ひとつの建物だけで、テーベのすべてを見たことにはならないよ。'],
    ['いつも、この場所を手入れしている？','砂を払って、通る人の足もとを見る。大きな柱を見上げる時ほど、小さな段差を忘れやすいからね。'],
    ['西岸の墓域はどちら？','川の向こうだ。同じテーベという名で呼んでも、この東岸の街路と西岸の墓域を重ねてはいけない。']]);
  regionPerson(thebes,'npc_thebes_boatman','河岸の船頭','palmyra_noble',[5,4],'荷を下ろすなら、濡れていない所へ。今日は何を見に来た？',[
    ['川はどちらへ流れている？','このあたりでは北へ下る。南へ向かう旅と、下流へ向かう旅を取り違えないようにな。'],
    ['荷物を運ぶのは大変そうだ。','重さだけではないよ。誰の荷を、どこまで運ぶかを確かめてから持ち上げる。思い込みで働くと、あとが長い。'],
    ['旅の道を確かめたい。','北へはナイル街道、南へはエレファンティネ方面だ。東の砂漠へ向かうなら、まずコプトスの分岐で支度を確かめよう。']]);

  const babylon = makeRegionZone('babylon','バビロン河港／後の城塞地区','エジプトのバビロン・ナイルと運河入口',[
    '~~~RRRRRRRRRRRRR','~~~U...##......R','~~~U...##..##..R','~~~U.......##..R','~~~:::::.......R',
    '~~~~~~~=~~~~~~~R','~~~U...:.......R','~~~U.##:..##...R','~~~U.##:..##...R','~~~U...:.......R','~~~RRRRvRRRRRRRR']);
  registerExplorationSite({id:'babylon',name:'バビロン河港',mapLabel:'バビロン河港',lat:30.006,lng:31.23,mapDx:-19,mapDy:-17,mapAnchor:'end',
    ancientName:'Babylon in Egypt（現オールド・カイロ）',region:'ナイル河港・運河入口',hasInteriors:true,
    historyDesc:'メソポタミアのバビロンとは別の、エジプトの河港です。トラヤヌス期の運河入口を背景とする河岸を探索し、約300年以降の大城塞は年代を分けた比較地区で読みます。',...REGION_REFERENCES.babylon},babylon,{...CITY_VISUAL_PROFILES.memphis,mode:'river',wall:'#bfa688',stone:'#bcafa0'});
  regionRecord(babylon,'lm_babylon_riverside',4,3,'ナイル河港と運河入口','この地区では、ナイルの河港とトラヤヌス期に整備された運河入口を区別して考える。現代の岸線をそのまま古代の測量図に置き換えることはできない。',REGION_REFERENCES.babylon,'2〜3世紀の河港を考える資料');
  regionRecord(babylon,'lm_babylon_fort',11,7,'バビロン城塞：時代を移して読む','現存する大城塞はディオクレティアヌス期、約300年以後の建設として扱う。ここから開く比較地区は、その後世の城壁・塔・門を学ぶための別年代の模型である。',REGION_REFERENCES.babylon,'約300年以降の比較復元', 'archive', {visitZone:'babylon_fort'});
  regionRecord(babylon,'lm_babylon_names',12,2,'同じ名の別の都市','ここはナイルの東岸に位置するエジプトのバビロン。ユーフラテス流域の古代バビロンとは、場所も都市史も分けて読む。',REGION_REFERENCES.babylon,'エジプトの地名と河港');
  babylon.detailProps=[{kind:'boat',x:1.6,y:3.4,scale:.8},{kind:'rope',x:4,y:4.5,scale:.6},{kind:'amphora',x:10,y:3,scale:.7},{kind:'crate',x:4,y:7,scale:.6}];
  regionPerson(babylon,'npc_babylon_keeper','港の書記','greek_philosopher',[10,4],'地名だけでは足りない。どちらの川の、どの港かも書いてくれると助かる。',[
    ['エジプトのバビロンだね。','そう。遠い土地にも同じ名がある。手紙を読む時は、川や近くの街の名まで確かめたい。'],
    ['書付を読み違えたことはある？','急いでいた時ほど、見慣れた言葉に直して読んでしまう。だから今日は、声に出さず一度ずつ指で追っている。'],
    ['後世の城塞も見比べたい。','河港の史料と、約300年以降の城塞を分けて見るといい。比較地区の入口には年代を掲げてある。']]);
  regionPerson(babylon,'npc_babylon_porter','荷を運ぶ住民','palmyra_noble',[5,8],'そこの荷を避けて通ってくれ。ひと息ついたら、道を案内しよう。',[
    ['メンフィスへはどちら？','南の出口だ。河港を出て、ナイル沿いの土地をたどる。'],
    ['休憩できる所を探している。','この地区にも旅人の宿がある。主人に宿泊料を確かめて、荷を下ろしてくるといい。'],
    ['運河は海まで一直線なの？','この小さな図は入口だけを縮めている。遠い経路や水の状態まで、目の前の一本の溝から決めつけないでくれ。']]);

  const fayum = makeRegionZone('fayum','ファイユーム／プトレマイス・エウエルゲティス','盆地の中心都市・水路と住居',[
    'RRRRRRRRRRRRRRRR','R...##....##...R','R...##....##...R','R..............R','R~~~~~~~~=~~~~~R',
    'R::::::::::::::>','R...##..:..##..R','R...##..:..##..R','R.......:......R','R.......:......R','RRRRRRRRvRRRRRRR']);
  registerExplorationSite({id:'fayum',name:'ファイユームの中心都市',mapLabel:'ファイユーム',lat:29.31,lng:30.84,mapDx:-23,mapDy:-8,mapAnchor:'end',
    ancientName:'Ptolemais Euergetis / Arsinoe',region:'ファイユーム盆地',hasInteriors:true,
    historyDesc:'3世紀の中心都市はプトレマイス・エウエルゲティスと呼ばれました。アルシノエという別時代の呼称と区別し、水路・住居・井戸を比較します。ナルムティスは盆地内の別の遺跡です。',...REGION_REFERENCES.fayum},fayum,{...CITY_VISUAL_PROFILES.narmouthis,mode:'oasis',earth:'#a9a17d',accent:'#72947c'});
  regionRecord(fayum,'lm_fayum_arsinoe',5,2,'都市の名と時代','3世紀の中心都市名プトレマイス・エウエルゲティスを、後のアルシノエなどの呼称と区別する。地名の違いは、別の街に移動したことを必ずしも意味しない。',REGION_REFERENCES.fayum_names,'ローマ期・3世紀の都市名');
  regionRecord(fayum,'lm_fayum_water',11,8,'水路・井戸・貯水','盆地の生活を考えるには、水路から街区や家に水を届ける仕組みも重要となる。画面の水路・井戸・住居の配列は模式的であり、3世紀の中心市街を完全に復元したものではない。',REGION_REFERENCES.fayum,'ローマ期都市の生活資料');
  regionRecord(fayum,'lm_fayum_districts',12,2,'日干煉瓦の家と街の空白','発掘で確認した部分と、まだ分からない市街を分けて読む。家の壁が残っていても、屋根・住人・各部屋の用途がすべて確定するわけではない。',REGION_REFERENCES.fayum,'遺構と復元の区別');
  fayum.detailProps=[{kind:'well',x:4,y:8,scale:.7},{kind:'pottery',x:3,y:3,scale:.7},{kind:'basket',x:12,y:6,scale:.65},{kind:'reedmat',x:10,y:8,scale:.7}];
  regionSetTile(fayum,4,8,'F');
  regionPerson(fayum,'npc_fayum_scribe','都市の書記','greek_philosopher',[9,3],'君が聞いてきた名前と、この書付の名前が違うのかい。まず、いつの話かを確かめよう。',[
    ['この時代の街の名を聞きたい。','プトレマイス・エウエルゲティスという名を覚えておこう。別の時代の文書を読む時には、その文書の呼び名も残して読むといい。'],
    ['知らない名が出てくると戸惑う。','見慣れた名にすぐ直さなくていい。どの文書で、いつ使われた名かを脇に書いておこう。あとで比べられる。'],
    ['ナルムティスも同じ街なの？','同じ盆地の別の遺跡だ。南西の道をたどれるが、この中心都市の家並みと重ねてはいけない。']]);
  regionPerson(fayum,'npc_fayum_waterkeeper','井戸の世話人','oasis_healer',[5,6],'急ぐなら、先に水の支度を見ておいで。道中で足りなくなるよりはいい。',[
    ['ここでは水をどう運ぶ？','水路だけで暮らしが終わるわけではない。家まで運び、甕を置き、こぼれた所を片づける人がいる。'],
    ['手伝えることはある？','まず通り道を空けてくれるだけでも助かる。人の暮らしを眺める時は、人が通る余地を残しておくれ。'],
    ['盆地からナイルへ戻る道は？','東の出口から水路の街道へ出て、メンフィス方面へ進める。南はナルムティスへつながる。']]);

  const wadi = makeRegionZone('wadi_hammamat','ワディ・ハンママート','東部砂漠・コプトスと紅海を結ぶ谷道',[
    'RRRRRRRRRRRRRRRR','RRRR....RRRR...R','RRR.....RR.....R','RRR............R','R....RR........R',
    '<:::::::...::::>','R......:::::...R','R..RR.......RR.R','R..RR..........R','R..............R','RRRRRRRRRRRRRRRR'],'desert');
  wadi.hint='刻文・石材・谷道の資料を調べ、休憩所で息を整えます。西はコプトス、東はミュオス・ホルモス方面。全施設が3世紀に稼働したという復元ではありません。';
  registerExplorationSite({id:'wadi_hammamat',name:'ワディ・ハンママート',mapLabel:'ハンママート',lat:25.989,lng:33.579,mapDx:32,mapDy:-42,
    ancientName:'Wadi Hammamat',region:'東部砂漠・谷道',hasInteriors:false,
    historyDesc:'コプトスと紅海沿岸を結ぶ谷道の一部です。岩壁の刻文や採石の痕跡は長い時代にまたがり、ローマ期の道・井戸・小規模施設も各地点の年代を分けて考える必要があります。',...REGION_REFERENCES.wadi_hammamat},wadi,{...CITY_VISUAL_PROFILES.kellis,mode:'desert',earth:'#b39979',wall:'#a68a68',stone:'#8e8270',terrain:'desert'});
  regionRecord(wadi,'lm_wadi_hammamat',5,2,'刻文が残る岩壁','ワディ・ハンママートの刻文は、一度の旅や一つの時代に刻まれたものではない。採石と往来の長い歴史を、年代の異なる資料として読む。',REGION_REFERENCES.wadi_hammamat,'古王国以来の刻文を含む長期の比較資料');
  regionRecord(wadi,'lm_wadi_road',12,3,'舗装のない谷道','コプトスから東へ進む谷道を、現代道路の舗装や一直線の街道に置き換えない。経路・井戸・見張り施設の位置は地形と資料に照らして検討する。',REGION_REFERENCES.wadi_hammamat,'ローマ期の東部砂漠交通');
  regionRecord(wadi,'lm_wadi_decline',11,8,'活動の縮小を読む','東部砂漠の交通拠点と紅海の港は、3世紀に一様に繁栄していたわけではない。井戸や小砦が見つかっても、すべてを同じ年の現役施設として並べない。',REGION_REFERENCES.desert_decline,'2世紀末〜3世紀の変化');
  wadi.detailProps=[{kind:'well',x:4,y:8,scale:.6},{kind:'jar',x:5,y:8,scale:.7},{kind:'reedmat',x:8,y:8,scale:.7},{kind:'basket',x:9,y:8,scale:.6}];regionSetTile(wadi,4,8,'F');
  regionPerson(wadi,'npc_wadi_guide','砂漠道の案内人','palmyra_noble',[8,7],'ここで足を止めよう。岩の陰にいる間に、次の道を確かめられる。',[
    ['谷道はどちらへ続く？','西はコプトス方面、東は紅海沿岸のミュオス・ホルモス方面だ。この図は途中の距離を大きく縮めている。'],
    ['少し休んでいきたい。','無理に歩き続けることはない。ここでは息を整えられる。傷や道具の支度まで整えるなら、町の宿で相談しよう。'],
    ['岩の文字は同じ時代のもの？','違う。古い刻文を見つけても、いま目の前にいる旅人が刻んだと思わないことだ。ひとつずつ年代を読む。']], 'rest');
}

function buildRegionalRooms() {
  for(const zone of Object.values(INTERIOR_ZONES).filter(room=>['thebes','babylon','fayum'].includes(room.parentCity)&&['inn','house'].includes(room.interiorKind))) {
    for(const item of zone.furniture.filter(furniture=>furniture.task)) {
      const text={receipt:'受取書：「書簡二通。封を解かず、宛先を確かめて渡すこと。」',manifest:'控え：「宛先 '+OVERWORLD_ZONES[zone.parentCity].title+'。書簡二通。」',ledger:'帳簿：「書簡二通を受領。通数と宛先を控えに照合する。」'}[item.task];
      item.lore={id:item.id,title:item.label,description:text,cityId:zone.parentCity,place:zone.title,period:'ゲーム内の創作文書',kind:'創作の書付',evidence:'この文面・部屋・依頼・金貨報酬はゲーム用の創作です。出土文書の翻刻・翻訳ではありません。挿絵も文書の実物や文字列の復元ではありません。',nextStep:'カードを閉じて、ほかの卓と棚を照合できます。家の依頼は家人、宿の仕事は主人に相談してください。'};
    }
  }
  // These three named interiors are educational rooms. Their furnishing is
  // interpretive; no unidentified ancient public library is asserted.
  for (const [city, title, kind] of [['thebes','神域の読解室','temple'],['babylon','河港の書記室','library'],['fayum','住居の文書室','library']]) {
    const zone=OVERWORLD_ZONES[city],id=kind+'_'+city;
    const furniture=[{x:3,y:3,type:'table',label:'資料を広げる卓'},{x:4,y:3,type:'stool',label:'木の腰掛け'},{x:12,y:6,type:'shelf',label:'道具の棚'},{x:3,y:8,type:'jar',label:'生活用の甕'},{x:12,y:8,type:'lamp',label:'灯明'}];
    for (const [i,record] of zone.landmarks.entries()) {
      const [x,y]=[[4,2],[11,2],[8,6]][i];
      furniture.push({x,y,type:i===2?'desk':'shelf',label:record.label,id:id+'_record_'+i,lore:{...districtSourceCard(record,zone),id:id+'_record_'+i,kind:'室内で読む比較資料',evidence:'この部屋の配置・家具・読解活動は創作です。参照した遺構や文献の内容とは区別してください。'}});
    }
    furniture.forEach((item,i)=>{item.id ||= id+'_furniture_'+i;});
    const room={id,parentCity:city,cityNodeId:city,indoor:true,interiorKind:kind,title:zone.title+'・'+title,shortTitle:title,sub:'史料を比較する創作の読解空間',hint:'三つの資料を読み、南の入口から街へ戻れます。部屋の形と家具の配置は学習用の創作です。',historyNote:'特定の古代図書館・家屋の実測復元ではありません。',badgeType:kind==='temple'?'神域の室内':'家の中',theme:zone.theme,grid:regionGrid(['################','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','########v#######']),landmarks:[],npcs:[],furniture,exits:{down:{target:city,...findSafeZoneSpawn(zone)}},wildEncounters:[]};
    INTERIOR_ZONES[id]=room;
    const entry=districtFindEntrance(zone,zone.landmarks[0].id);
    zone.specialDoors=[...(zone.specialDoors||[]),{...entry,kind,target:id,title,label:title+'に入る',symbol:kind==='temple'?'名所':'書'}];
  }
}

function buildRegionalRoads() {
  const add=(id,title,sub,rows,parent)=>{
    const zone=makeRegionZone(id,title,sub,rows,'desert');zone.badgeType='街道';zone.archaeologyCaption='歩ける街道 · 距離と道幅はゲーム用に縮約';zone.cityNodeId=parent;zone.hint='道標から行き先を選べます。経路は地域間の位置関係を示す学習用の接続で、アッダーの旅程や古代道路の測量復元ではありません。';OVERWORLD_ZONES[id]=zone;CITY_VISUAL_PROFILES[id]={...CITY_VISUAL_PROFILES[parent]};return zone;
  };
  add('road_fayum','ファイユームの水路街道','ナイル河谷と盆地の間',[
    'RRRRRRRR^RRRRRRR','R..GG...:...GG.R','R..GG...:...GG.R','R.......:......R','R~~~~~~~=~~~~~~R','<::::::::......R','R...GG.........R','R...GG..##.....R','R.......##.....R','R..............R','RRRRRRRRRRRRRRRR'],'fayum');
  add('road_nile_thebes','上エジプトのナイル街道','パノポリスからテーベへ',[
    '~~~RRRRR^RRRRRRR','~~~UGG..:...GG.R','~~~UGG..:...GG.R','~~~U....:......R','~~~U....:......R','~~~U....:::::::>','~~~U....:..##..R','~~~U....:..##..R','~~~U....:......R','~~~U....:......R','~~~RRRRRvRRRRRRR'],'thebes');
  add('coptos_crossroads','コプトス付近の分岐','ナイルから東部砂漠への入口',[
    'RRRRRRRRRRRRRRRR','R..GG......RRR.R','R..GG......RRR.R','R......##......R','R......##......R','<::::::::::::::>','R..............R','R..##.......RR.R','R..##.......RR.R','R..............R','RRRRRRRRRRRRRRRR'],'thebes');
  regionRecord(OVERWORLD_ZONES.coptos_crossroads,'lm_coptos_crossroads',8,3,'川の道と砂漠道','コプトスはナイル河谷から東部砂漠を経て紅海へ向かう交通を考える要地です。この区画は街全体ではなく、道の選択を学ぶための模式的な分岐です。',REGION_REFERENCES.coptos,'ローマ期の交通地理');
  regionRecord(OVERWORLD_ZONES.road_fayum,'lm_road_fayum',9,7,'盆地へ向かう水路','ナイル河谷とファイユーム盆地の位置関係を読みます。画面の道と水路は距離を縮約し、発掘された道の正確な線形を示していません。',REGION_REFERENCES.fayum,'地域間の比較地理');
  regionRecord(OVERWORLD_ZONES.road_nile_thebes,'lm_road_nile',12,7,'上流と下流','この画面では北が上です。ナイルは南から北へ流れ、南へ向かうテーベへの旅は上流へ向かう移動になります。',REGION_REFERENCES.thebes,'ナイル河谷の地理');
  regionConnect('memphis','road_fayum','ファイユームの水路街道','up');
  regionExit('road_fayum','left','fayum');regionExit('fayum','right','road_fayum');
  regionExit('fayum','down','narmouthis');regionConnect('narmouthis','fayum','盆地の中心都市へ','down');
  regionConnect('memphis','babylon','北のバビロン河港へ','down');
  regionConnect('panopolis','road_nile_thebes','南のナイル街道へ','up');
  regionExit('road_nile_thebes','down','thebes');regionExit('thebes','up','road_nile_thebes');
  regionExit('thebes','down','elephantine');regionConnect('elephantine','thebes','北のテーベへ','down');
  regionExit('road_nile_thebes','right','coptos_crossroads');regionExit('coptos_crossroads','left','road_nile_thebes');
  regionExit('coptos_crossroads','right','wadi_hammamat');regionExit('wadi_hammamat','left','coptos_crossroads');
  regionExit('wadi_hammamat','right','myoshormos');regionConnect('myoshormos','wadi_hammamat','西のハンママート谷道へ','right');
  REGION_ROADS.push(
    {label:'ナイル河谷の探索路（模式）',coords:[[31.747,26.562],[32.815,26.0],[32.6391,25.6995],[32.886,24.085]]},
    {label:'ファイユームへの探索路（模式）',coords:[[31.23,30.006],[31.25,29.85],[31.09,29.45],[30.84,29.31],[30.642,29.193]]},
    {label:'コプトス〜紅海の谷道（模式）',coords:[[32.815,26.0],[33.579,25.989],[34.2811,26.1039]]}
  );
}

function buildBabylonComparison() {
  const zone=makeRegionZone('babylon_fort','バビロン城塞・約300年以降の比較復元','別年代の学習地区 · 主人公の旅と同時代ではありません',[
    'RRRRRRRRRRRRRRRR','~~WWWWWWWWWWWWWR','~~W............R','~~W..###..###..R','~~W..###..###..R',
    '~~~~~~~~=......R','~~W............R','~~W..##....##..R','~~W............R','~~W............R','~~WWWWWWvWWWWWWR']);
  zone.isDistrict=true;zone.parentCity='babylon';zone.cityNodeId='babylon';zone.badgeType='後世比較 · 約300年以降';zone.archaeologyCaption='後世比較 · 城壁・運河入口・門を模式化';zone.hint='約300年以降の城塞を読む、別年代の比較模型です。3世紀中葉の旅の続きとしては扱いません。南の出口で河港へ戻れます。';
  OVERWORLD_ZONES[zone.id]=zone;CITY_VISUAL_PROFILES[zone.id]={...CITY_VISUAL_PROFILES.babylon,mode:'fort'};
  // Solid, small circular tower footprints flank the canal-side approach.
  // Their heights and separation are illustrative, not measured dimensions.
  regionSetTile(zone,3,3,'F');regionSetTile(zone,3,7,'F');
  regionRecord(zone,'lm_babylon_fort_gate',4,4,'双円塔の間を通る水門','南西側の運河入口では、二つの円塔の間を水路が通る。これは南側の陸上門とは別の構造です。この模型の道幅・高さ・塔の間隔・橋の位置は探索用の補完です。',REGION_REFERENCES.babylon,'約300年以降の比較資料');
  regionRecord(zone,'lm_babylon_fort_masonry',12,3,'城壁の構築を読む','大城塞の城壁をトラヤヌス期の河港そのものと同一視しない。建設・修復・転用の時期を切り分け、残った部分から分かる範囲を確かめます。',REGION_REFERENCES.babylon,'後期ローマ期以降の遺構');
  regionRecord(zone,'lm_babylon_fort_time',12,8,'同じ場所、異なる時代','後世の城塞・教会・修道院が集まる現在の地区と、3世紀中葉の河港は同じ姿ではない。主ゲームの河港へ戻る際にも、この年代の違いを保ちます。',REGION_REFERENCES.babylon,'年代比較のための解説');
  regionPerson(zone,'npc_babylon_comparison','比較模型の案内役','greek_philosopher',[8,7],'ここは別の時代を読む場所だ。旅の途中の河港と、見比べてみよう。',[
    ['この城塞はいつの比較なの？','約300年以降の大城塞を考える模型だ。アッダーが西へ派遣された3世紀中葉の景観とは、年代を分けている。'],
    ['同じ場所でも、姿が変わるんだね。','そう。後から建ったものを取り除いて考えることも、古い施設が残った部分を探すことも必要になる。'],
    ['旅の河港へ戻りたい。','南の出口から戻れる。ここで見た城壁を、そのまま前の時代に持ち込まないでほしい。']]);
  regionConnect('babylon','babylon_fort','城塞の比較地区へ（約300年以降）','down','lm_babylon_fort');
}

function installRegionalEvidence() {
  for(const id of ['thebes','babylon','fayum','wadi_hammamat','babylon_fort']) {
    const zone=OVERWORLD_ZONES[id],site=REGION_SITES[zone.parentCity||id],source=REGION_REFERENCES[zone.parentCity||id];
    CITY_EVIDENCE[id]={label:zone.title,period:id==='babylon_fort'?'約300年以降の比較復元':'3世紀を中心とする資料比較',confidence:'部分的な遺構と地域地理を参照。市街全体・街路の寸法・人物の配置は未確定。',modelNote:site.historyDesc,
      avoidedFeatures:['この16×11の探索図を発掘平面の縮尺復元として扱わない。','3世紀末以後の城塞・軍営を3世紀中葉の景観に混在させない。','宿・家人・会話・料金はゲーム上の構成であり、個別の史料に記録された宿ではない。'],
      visualFeatures:zone.landmarks.map(record=>({description:record.desc,evidence:'comparative',source:0})),sources:[{title:source.title,url:source.url}]};
    ARCH_PLAN_DATA[id]={name:zone.title,period:CITY_EVIDENCE[id].period,orientation:'north-up',scope:zone.archaeologyCaption,basis:'地形・遺構・文献の関係を読みやすく縮約した探索図です。',phaseNote:zone.hint,unknowns:CITY_EVIDENCE[id].avoidedFeatures,
      features:zone.landmarks.map(record=>({id:record.id,label:record.label,evidence:'reconstructed',detail:record.desc,x:record.x,y:record.y,sourceKeys:['region-source']})),sources:[{key:'region-source',title:source.title,url:source.url}]};
  }
}

function regionTravel(targetId, originId) {
  if(originId && state.zoneId!==originId)return;
  const target=resolveGameZone(targetId);if(!target)return;
  haltNavigation();closeDiscoveryCard(false);document.getElementById('campMenuModal').classList.add('hidden');
  const point=findSafeZoneSpawn(target);enterZone(targetId,point.x,point.y,true);switchTab('field');
}

function buildRegionExtraGeometry(api,zone) {
  if(zone.id!=='babylon_fort')return;
  const {box,cone,withMaterial}=api;
  withMaterial(3,()=>{
    for(const z of [3,7]){
      cone(3,.02,z,.48,.46,1.55,'#a98570',20);
      for(const y of [.32,.72,1.12])cone(3,y,z,.485,.485,.08,'#c7b69c',20);
      cone(3,1.57,z,.50,.50,.11,'#c5ae8e',20);
      box(3.46,.45,z,.022,.42,.15,'#514b3e');
    }
  });
}

// Rendering and save adapters preserve the original campaign functions.
(() => {
  const baseLandmark=window.discoveryLandmarkData;
  window.discoveryLandmarkData=function(record,zone){
    const data=baseLandmark.apply(this,arguments);
    if(record.regionRecord){
      data.kind='遺跡と史料';
      if(record.sources?.length)data.sources=record.sources;
      if(zone.id==='w_athens')data.nextStep='神殿の東扉から、アテナ像のある神室へ入れます。南の道はピレウスへ続きます。';
      if(zone.id==='w_athens_cella')data.nextStep='神像を見終えたら、入ってきた扉に戻るとアクロポリスへ出ます。';
      if(zone.id==='w_rome')data.nextStep='北西のパンテオンと南東のフォルムを回れます。南の船着き場はピレウス行きです。';
      if(record.id==='w_hermopolis_tuna')data.nextStep='町の西口でトゥナ・エル＝ゲベルへの道を選び、聖域の石段から地下へ進めます。';
      if(zone.id==='w_tuna_el_gebel')data.nextStep='すぐ北西の石段からトキの地下回廊へ下りられます。町へ戻る道は東口です。';
      if(zone.id==='w_tuna_galleries')data.nextStep=record.model==='tunaIbisBurials'?'東の壁際で、トキを納めた壺も調べられます。':'北の壁際でトキのミイラを眺められます。地上へ戻る階段は南です。';
      if(zone.id==='w_amarna')data.nextStep='北の道はアンティノオポリスへ、西の渡しはヘルモポリスへ通じます。周辺案内から次の史料も選べます。';
      if(zone.id==='w_oxyrhynchus')data.nextStep='周辺案内で、次に訪ねる史料や住人を選べます。';
    }
    return data;
  };
  const baseArrival=window.showCityArrivalBanner;
  window.showCityArrivalBanner=function(zone){const result=baseArrival.apply(this,arguments),site=REGION_SITES[zone.parentCity||zone.id];if(site)document.getElementById('arrivalSubText').textContent=zone.id==='babylon_fort'?'約300年以降 · 別年代の比較地区':site.ancientName+' · 副探索';return result;};
  const baseNormalise=window.normaliseSave;
  window.normaliseSave=function(raw){const result=baseNormalise.apply(this,arguments);if(REGION_SITES[raw?.selectedNodeId])result.selectedNodeId=raw.selectedNodeId;
    const valid=new Set(Object.values(INTERIOR_ZONES).filter(room=>REGION_SITES[room.parentCity]).flatMap(room=>room.furniture.filter(item=>item.task&&item.lore).map(item=>item.id)));
    result.regionDocumentViews=[...new Set(Array.isArray(raw?.regionDocumentViews)?raw.regionDocumentViews:[])].filter(id=>valid.has(id));return result;};
  const baseInterior=window.normaliseInteriorSave;
  window.normaliseInteriorSave=function(raw,st){baseInterior.apply(this,arguments);const houses=Object.keys(REGION_SITES).filter(id=>INTERIOR_ZONES['house_'+id]);
    for(const id of Array.isArray(raw.houseAccepted)?raw.houseAccepted:[])if(houses.includes(id)&&!st.houseAccepted.includes(id))st.houseAccepted.push(id);
    st.houseCompleted=[...new Set(Array.isArray(raw.houseCompleted)?raw.houseCompleted:[])].filter(id=>st.houseAccepted.includes(id));};
  const baseLabels=window.updateLearningLabels;
  window.updateLearningLabels=function(){const result=baseLabels.apply(this,arguments);if(REGION_SITES[state.selectedNodeId])document.getElementById('nodeDifficulty').textContent='副探索 · 時間制限なし・都市ボスはありません';return result;};
  const baseDossier=window.renderSelectedNodeDossier;
  window.renderSelectedNodeDossier=function(){
    const result=baseDossier.apply(this,arguments),site=REGION_SITES[state.selectedNodeId],picker=document.getElementById('mapCityPicker');
    for(const extra of Object.values(REGION_SITES))if(!Array.from(picker.options).some(option=>option.value===extra.id)){const option=document.createElement('option');option.value=extra.id;option.textContent='寄り道 · '+extra.name;picker.append(option);}
    const battle=document.getElementById('startNodeBattleBtn');battle.hidden=!!site;battle.disabled=!!site;
    if(site){
      picker.value=site.id;
      const fields={nodeRegionBadge:'副探索 · '+site.region,nodeCoordsBadge:`${site.lat.toFixed(2)}°N, ${site.lng.toFixed(2)}°E`,nodeTitle:site.name,nodeAncientNames:site.ancientName,nodeHistoryDesc:site.historyDesc,atlasSiteContext:ATLAS_CITY_CONTEXT[site.id].note,nodeOpponentName:'史料・会話・街歩き',nodeQuizTopic:'自由に探索できます。十三都市の調査印には含まれません。',nodeQuestionCount:'史料 '+OVERWORLD_ZONES[site.id].landmarks.length+' 件'};
      for(const[id,text]of Object.entries(fields))document.getElementById(id).textContent=text;
      const link=document.getElementById('nodeSourceLink');link.href=site.sourceUrl||site.url;link.textContent=(site.sourceTitle||site.title)+' ↗';
      document.getElementById('nodePortraitImg').src=PORTRAITS.priest;document.getElementById('nodePortraitImg').alt='探索地域の案内';
    }
    const heading=document.getElementById('nodeOpponentName')?.closest('p')?.previousElementSibling;if(heading?.tagName==='H3')heading.textContent=site?'この土地の探索':'この都市のボス';
    const list=document.getElementById('nodeQuickList');
    for(const extra of Object.values(REGION_SITES)){const button=document.createElement('button');button.type='button';button.className='regionQuickChoice';button.dataset.action='select-node';button.dataset.nodeId=extra.id;button.textContent='◇ '+extra.name;button.setAttribute('aria-current',String(extra.id===state.selectedNodeId));list.append(button);}
    return result;
  };
  const baseMap=window.loadAndRenderD3VectorMap;
  window.loadAndRenderD3VectorMap=function(){
    const result=baseMap.apply(this,arguments),svg=document.getElementById('d3Svg');
    const path=points=>points.map(([lon,lat],i)=>(i?'L':'M')+atlasPoint(lon,lat).join(' ')).join(' ');
    const roads=REGION_ROADS.map(road=>`<path d="${path(road.coords)}" class="regionAtlasRoad"><title>${escapeHTML(road.label)}</title></path>`).join('');
    const first=svg.querySelector('[data-city]');if(first)first.insertAdjacentHTML('beforebegin','<g aria-label="地域を結ぶ探索路">'+roads+'</g>');
    let html='';for(const site of Object.values(REGION_SITES)){const[x,y]=atlasPoint(site.lng,site.lat),c=ATLAS_CITY_CONTEXT[site.id],selected=site.id===state.selectedNodeId;
      html+=`<g data-city="${site.id}" role="button" tabindex="0" aria-label="${escapeHTML(site.name)}。副探索地域" aria-pressed="${selected}" class="atlasCity regionAtlasCity${selected?' atlasSelected':''}"><title>${escapeHTML(site.name)} — ${escapeHTML(c.note)}</title><circle cx="${x}" cy="${y}" r="22" class="atlasHit"/><path d="M${x} ${y-7}l7 7-7 7-7-7Z" fill="#9e7845" stroke="#f6efe1" stroke-width="2"/><path d="M${x} ${y}l${c.dx*.65} ${c.dy*.65}" stroke="#9e7845" stroke-width=".7"/><text x="${x+c.dx}" y="${y+c.dy}" text-anchor="${c.anchor}" class="atlasCityName">${escapeHTML(c.label)}</text></g>`;}
    svg.insertAdjacentHTML('beforeend',html);
    document.getElementById('d3StatusNote').textContent='丸は十三都市、菱形は副探索地域。破線は遊べる地域間の接続を示す模式線で、アッダーの実証された旅程ではありません。';
    return result;
  };
  const baseTravel=window.renderTravelExits;
  window.renderTravelExits=function(zone){baseTravel.apply(this,arguments);const host=document.getElementById('travelExitChoices');
    for(const door of (zone.districtDoors||[]).filter(item=>item.regionConnection)){const button=document.createElement('button');button.type='button';button.className='travelExitChoice';button.dataset.regionTravel=door.target;button.dataset.regionOrigin=zone.id;button.textContent=door.title;host.append(button);}};
  const baseService=window.conversationServiceFor;
  window.conversationServiceFor=function(descriptor){if(descriptor.npc?.regionService==='rest')return {label:'日陰で息を整える（SP回復）',run:()=>{state.sophia=getMaxSophia();setFieldDialogue('短い休息','水を飲み、道の支度を確かめた。SPが回復した。HP・技能PPの全回復は町の宿で相談できます。','Orus',true);renderHUD();saveState();}};return baseService.apply(this,arguments);};
  const baseDiscovery=window.openDiscoveryCard;
  window.openDiscoveryCard=function(data){const result=baseDiscovery.apply(this,arguments);let button=document.getElementById('regionRecordVisit');if(!button){button=document.createElement('button');button.id='regionRecordVisit';button.type='button';document.getElementById('discoveryContinueBtn').parentElement.prepend(button);}const zone=data.id==='lm_babylon_fort'?'babylon_fort':null;button.hidden=!zone;if(zone){button.dataset.regionTravel=zone;button.textContent='城塞を歩く（約300年以降の比較）';}return result;};
  const baseInteriorTile=window.handleInteriorTile;
  window.handleInteriorTile=function(zone,x,y){const item=zone.furniture?.find(f=>f.x===x&&f.y===y&&f.task&&f.lore),regional=!!REGION_SITES[zone.parentCity];
    const result=baseInteriorTile.apply(this,arguments);
    if(result&&regional&&item){state.regionDocumentViews ||= [];const fresh=!state.regionDocumentViews.includes(item.id);if(fresh)state.regionDocumentViews.push(item.id);saveState();
      openDiscoveryCard({...item.lore,description:document.getElementById('fieldDialogueText').textContent||item.lore.description,recorded:true,newDiscovery:fresh});}
    return result;};
  const baseCatalogue=window.discoveryCatalogue;
  window.discoveryCatalogue=function(){return baseCatalogue.apply(this,arguments).map(card=>(state.regionDocumentViews||[]).includes(card.id)?{...card,recorded:true}:card);};
  document.addEventListener('click',event=>{const button=event.target.closest?.('[data-region-travel]');if(button&&!button.disabled)regionTravel(button.dataset.regionTravel,button.dataset.regionOrigin);});
})();

