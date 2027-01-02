#!/usr/bin/env python3
"""Build the hosted game or recover its original standalone HTML, byte for byte.

python3 scripts/build_release.py build /path/to/mihr-rpg-3d.html
python3 scripts/build_release.py restore /tmp/mihr-rpg-3d.html
"""
import argparse
import base64
import hashlib
import json
import re
import shutil
import tempfile
from pathlib import Path

from landscape import adapt_landscape
from open_world import adapt_open_world
from alexandria import streets
from alexandria_visual import visual
from alexandria_compat import compat
from alexandria_links import continuity
from persistent_mode import persistent
from living_portraits import portraits
from living_figures import figures
from living_animals import animals
from saqqara_vaults import saqqara_vaults
from free_movement import free_movement
from fast_start import fast_start
from realism import realism
from lifelike_people import people
from realism_towns import towns
from street_life import street_life
from journey_films import journey_films
from release_art import html_illustrations, illustrations
from release_title import NEXT, RETIRED, archival_script, revise, separate_media, source_bytes

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
MANIFEST = ROOT / 'build-manifest.json'
OPEN = re.compile(rb'<script data-offline-module="([a-z0-9-]+\.js)">')
CLOSE = b'</script>'
MEDIA = {
    'voice-pack.js': ('voices', 'm4a', 'clips', 16),
    'voice-pack-en.js': ('voices-en', 'm4a', 'clips', 16),
    'voice-pack-cop.js': ('voices-cop', 'm4a', 'clips', 16),
    'voice-pack-grc.js': ('voices-grc', 'm4a', 'clips', 16),
    'study-art.js': ('study', 'webp', 'assets', 20),
    'site-models.js': ('models', 'glb', 'models', 16),
}
# Modules whose media map may be absent (e.g. no site models have been added yet).
OPTIONAL_MEDIA = {'site-models.js'}


def has_media(name, body):
    if name not in MEDIA:
        return False
    return name not in OPTIONAL_MEDIA or f'"{MEDIA[name][2]}":{{'.encode() in body

# Hosted source edits are reversible. The offline version retains all original text.
CHANGES = {
    'mihr3d-engine.js': [
        # Only documented wall placements can carry a text. No procedural
        # label or obelisk may bypass this rule through a special-case scene.
        ("function mhReliefLabel(c, groups, x, y, w, h, colW, facing, paint, o = {}) {",
         "function mhReliefLabel(c, groups, x, y, w, h, colW, facing, paint, o = {}) { if(!o.sourcePlate)return 0;"),
        ("  obelisk(c, W, H, rnd, o, paint) {",
         "  obelisk(c, W, H, rnd, o, paint) { if(!o.sourcePlate)return;"),
        ("function mhInteriorSurfaces(zone) {",
         "function mhInteriorSurfaces(zone) { if(zone){const {wall,column,...fixed}=window.TEMPLE_PHOTO_SURFACES?.[zone.id]||{};return fixed;}"),
        ("vec2 photoUV = vTempleUV.z > .5 ? fract(vTempleUV.xy) : vTempleUV.xy;",
         "vec2 photoUV = vTempleUV.xy; // Do not tile inscriptions."),
        # A formula or generic royal name does not document a specific block.
        ("function mhReliefSiteOf(o) { return MH_RELIEF_SITES[o.site] || MH_RELIEF_SITES[o.zone] || (/shoqafa|catacomb/.test(o.zone || '') ? MH_RELIEF_SITES.alexandria_shoqafa : MH_RELIEF_DEFAULT_SITE); }",
         "function mhReliefSiteOf(o) { const site=MH_RELIEF_SITES[o.site] || MH_RELIEF_SITES[o.zone] || (/shoqafa|catacomb/.test(o.zone || '') ? MH_RELIEF_SITES.alexandria_shoqafa : MH_RELIEF_DEFAULT_SITE); return {...site,mute:true}; }"),
        ("const own = !o.king && P[site.obeliskText];",
         "const own = !o.king && P[site.obeliskText]; if(!own)return;"),
        ("if (r.i >= body.length) mhHieroColumn(g, body, x, r.y, H * .995, Q, {paint: ink, flip, packed: true}); // room to spare: the text again",
         "// Do not duplicate the dedicatory text to fill unused space."),
        ("function mhHieroBlock(c, groups, x, y, w, h, colW, o = {}) {",
         "function mhHieroBlock(c, groups, x, y, w, h, colW, o = {}) { if(o.loop)return 0;"),
        ("mhHieroColumn(c, ['<', ...mhHieroKing(site, 0).T, '>'],",
         "if(!site.mute)mhHieroColumn(c, ['<', ...mhHieroKing(site, 0).T, '>'],"),
    ],
    'temple-photos.js': [
        ('  function showDiscovery(slot, id, relatedPhoto) {',
         (ROOT / 'scripts/wall_sources.js').read_text(encoding='utf-8') +
         '\n  function showDiscovery(slot, id, relatedPhoto) {'),
        ("    credit.append((relatedPhoto?'同じ神殿の参考図版　':'') + photo.title, document.createElement('br'), attribution(photo));",
         """    const origin = wallSource(id, document.documentElement.lang === 'en', !!relatedPhoto);
    if (origin) credit.append(origin, document.createElement('br'));
    credit.append(photo.title, document.createElement('br'), attribution(photo));"""),
        ('return {addGuide, showDiscovery, showSiteContext};',
         "const wallPlate = (zone, key) => byRecord.get(zone + '_plate_' + key)?.image;\n  return {addGuide, showDiscovery, showSiteContext, wallPlate, wallSource, records:()=>sites};"),
    ],
    'i18n-en.js': [
        ('window.I18N_EN_DICT = {',
         'window.I18N_EN_DICT = {'
         '"大きなヴォールトと内斜路を読む研究復元":"Research reconstruction of the great vaults and internal ramp",'
         '"南門内のヴォールトを抜け、北西の内斜路を上ると次の階へ。石組と斜路は研究復元で、3世紀の厳密な平面は未確認です。":"Pass through the vault inside the south gate and ascend the north-west internal ramp. The masonry and ramp are a research reconstruction; the exact third-century plan is unverified.",'
         '"ヴォールトと内斜路の研究復元":"Research reconstruction of the vaults and internal ramp",'
         '"CEAlexの現行研究復元は、方形層内部に九層・67室、連続する内斜路、積み重なるアーチと大きなヴォールトを想定する。中世の旅行記にも斜路と室内開口の記述がある。ただし、これは水中遺構・文献・構造解析を統合した研究案で、3世紀入口階の完全な実測平面ではない。ゲームの八帯ヴォールト、石積みの目地、排水溝、濡れ跡と欄干の細部は判読用の創作である。":"The current CEAlex research reconstruction proposes nine levels and 67 rooms within the square stage, a continuous internal ramp, stacked arches, and large vaults. Medieval travellers also describe the ramp and interior openings. This is a research proposal combining underwater remains, texts, and structural analysis, not a complete surveyed plan of the third-century entrance floor. The game’s eight-band vault, masonry joints, drain, damp traces, and parapet details are interpretive additions.",'
         '"研究復元／3世紀の細部は未確認":"Research reconstruction; third-century details unverified",'
         '"中央の石組は何？":"What is the central masonry?",'
         '"壁とアーチが上の階を受け、斜路がその周囲を上るという復元だ。だが、三世紀の中央部がこの形だったと断言できる実測図はない。":"The reconstruction has walls and arches carrying the upper floors, with the ramp rising around them. But no surveyed plan proves that the centre had exactly this form in the third century.",'
         '"ローマ期のアレクサンドリア鋳造貨には方形層の壁面を区切る窓が表され、CEAlexの現行復元も外壁の開口を恒常的な構成要素とみなす。ただし小さな図像が窓の実数を写す保証はない。この階では厚い組積壁を貫く末広がりの開口として表したが、数・位置・内法は推定である。":"Roman-period coins minted at Alexandria show windows dividing the faces of the square stage, and the current CEAlex reconstruction treats wall openings as a persistent architectural component. Small images cannot, however, guarantee the actual number of windows. This floor renders them as splayed openings through thick masonry, but their number, position and reveals are conjectural.",'
         '"ローマ期図像／現行研究復元":"Roman-period imagery / current research reconstruction",'
         '"1165〜1166年に塔を実見したユースフ・イブン・アル＝シャイフ（アル＝バラウィー）は、縄尺を用いて階ごとに測り、方形層の斜路と室内を記録した。斜路は四つの階を時計回りに巡り、第二〜第四階に18・14・17室を数え、二騎が通れる幅だったという。ゲームの斜路勾配、二本の低い縁石、踊り場と部屋配置は操作性を保つ研究復元で、3世紀の実測平面ではない。":"Yusuf ibn al-Shaykh (al-Balawi), who inspected the tower in 1165–1166, used a measuring cord to survey it level by level and recorded the ramp and rooms inside the square stage. He described a clockwise ramp linking four storeys, with 18, 14 and 17 rooms on the second through fourth storeys, wide enough for two horsemen. The game’s ramp gradients, paired low copings, landings and room layout are a playable research reconstruction, not a surveyed third-century plan.",'
         '"1165〜1166年の実見記録／研究復元":"Eyewitness account of 1165–1166 / research reconstruction",'
         '"ローマ期にアレクサンドリアで鋳造された灯台図像は、方形層上端の張り出した四隅に、法螺貝を口に当てる海のトリトンを反復して表す。CEAlexの貨幣資料とBoulinguezの図像研究を根拠に四体を実装した。ただし硬貨は模式図で、単尾か双尾か、像の向き・材質・正確な高さ、法螺貝が実際に音を発する装置だったかは確定できない。本作の双尾、外向き、青銅色、高さ約2.7 mは視認性のための復元慣例である。":"Roman-period lighthouse coins minted at Alexandria repeatedly show marine Tritons holding conches to their mouths at the projecting corners above the square stage. Four figures are implemented from the CEAlex coin corpus and Boulinguez’s iconographic study. The coins are schematic, however: one or two tails, orientation, material, exact height, and whether the conches were working sound devices remain unproven. The paired tails, outward pose, bronze colour, and approximate 2.7-m height are visual reconstruction conventions.",'
         '"ローマ期貨幣図像／形状・材質・機構は未確認":"Roman-period coin imagery; form, material and mechanism unverified",'
         '"火床の位置と比較遺構":"Hearth location and comparative remains",'
         '"プリニウス『博物誌』36.83は夜間に絶えず燃える複数の火を記すが、円筒層のどこに火床があり、3世紀に何を燃やし、どう運び上げたかは伝えない。CEAlexも頂像と火が同じ場所を占める難点から、火の正確な位置を未決着とする。中央の砂岩板と灰床は、前6世紀ファナリ灯台の円塔中央で確認された耐火性砂岩の炉床を比較例にした限定的復元で、ファロス自体の出土遺構ではない。黒い燃料片は材質を特定せず、鏡・滑車・燃料運搬路も表していない。":"Pliny, Natural History 36.83, records fires burning continuously at night, but does not tell us where the hearth lay in the circular stage, what was burned in the third century, or how it was carried up. CEAlex likewise leaves the fire’s exact position unresolved because of the difficulty of accommodating both the summit statue and the fire. The central sandstone slabs and ash bed are a restrained comparative reconstruction based on the refractory sandstone hearth found at the centre of the sixth-century BCE circular lighthouse at Phanari, not excavated remains from Pharos itself. The black fuel fragments are left unidentified; no mirror, pulley, or fuel route is represented.",'
         '"古代文献＋比較遺構／位置・燃料・運搬は未確認":"Ancient texts and comparative remains; location, fuel and transport unverified",'
         '"CEAlex, « Le phare d’Alexandrie » — programme scientifique et restitution 3D":"CEAlex, The Lighthouse of Alexandria — scientific programme and 3D reconstruction",'),
        ('壁画は記録の図版を使わず、無地にしています。',
         '壁画はラメセス4世墓の第一通廊左壁にレプシウスの図版（III 222 g）、ラメセス9世墓の埋葬室奥壁にギルマンの図版（XCIII）を用いました。大きさと位置は推定です。'),
        ('The wall paintings are left plain rather than drawn without a published record.',
         'The left wall of the first corridor of Ramesses IV follows Lepsius (III, 222 g), and the rear wall of the burial chamber of Ramesses IX follows Guilmant (XCIII). Scale and placement are approximate.'),
        ('部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。神官・会話・試問は学習用の創作です。":"The shape and arrangement of the rooms are copied, at 1.85 m to a tile, from Chassinat\'s plan (in Porter & Moss VI), scaled to the outer width of 35.20 m (Description de l\'Égypte, Antiquités IV, pl. 8). Walls and rooms narrower than a tile are given one tile, so positions may be off by about ±1 m. The heights are lowered so that the rooms can be seen. The priests, conversations and questions are invented for learning.',
         '部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。壁面の一部にはマリエット『デンデラ』図版第1巻（1870年）の線画を使い、図の大きさと高さを壁に合わせました。神官・会話・試問は学習用の創作です。":"The shape and arrangement of the rooms are copied, at 1.85 m to a tile, from Chassinat\'s plan (in Porter & Moss VI), scaled to the outer width of 35.20 m (Description de l\'Égypte, Antiquités IV, pl. 8). Walls and rooms narrower than a tile are given one tile, so positions may be off by about ±1 m. The rooms are shown with lowered walls. Selected reliefs follow the drawings in Mariette’s Dendérah, Planches I (1870), resized and positioned vertically to fit these walls. The priests, conversations and questions are invented for learning.'),
        ('壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。":"The places of the walls and columns are copied, at 1.85 m to a tile, from the plan in the Description de l\'Égypte, Antiquités III, pl. 21 (the French survey of 1798–1801); walls narrower than a tile are given one tile. The number and spacing of the columns of the kiosk of Taharqa follow Digital Karnak. Parts the plate does not draw are not drawn. The heights are lowered to about 0.55 of the real ones so that the rooms can be seen, and heights without a record are estimates. The walls are left plain, as the recorded drawings of their reliefs are not used yet. The priests, conversations and questions are invented for learning.',
         '壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。大列柱室の北外壁の戦闘場面は『エジプト誌』古代篇第3巻図版38・40に基づきます。壁面内での位置と大きさは推定です。神官・会話・試問は学習用の創作です。":"The places of the walls and columns are copied, at 1.85 m to a tile, from the plan in the Description de l\'Égypte, Antiquités III, pl. 21 (the French survey of 1798–1801); walls narrower than a tile are given one tile. The number and spacing of the columns of the kiosk of Taharqa follow Digital Karnak. Parts the plate does not draw are not drawn. The heights are lowered to about 0.55 of the real ones so that the rooms can be seen, and heights without a record are estimates. The battle scenes on the north exterior of the Great Hypostyle Hall follow the Description de l’Égypte, Antiquités III, pls. 38 and 40. Their size and positions within this wall are estimates. The priests, conversations and questions are invented for learning.'),
    ],
    'monument-sites.js': [
        ('壁画は記録の図版を使わず、無地にしています。',
         '壁画はラメセス4世墓の第一通廊左壁にレプシウスの図版（III 222 g）、ラメセス9世墓の埋葬室奥壁にギルマンの図版（XCIII）を用いました。大きさと位置は推定です。'),
        ('grid: DATA.naos.slice(), trueScale: true,',
         'grid: DATA.naos.slice(), trueScale: true, nileScreens: true,'),
        ('The walls are drawn cut low in this view, so the drawings are not laid on them. Walls he did not draw have none.',
         'The WebGL field maps selected drawings to surveyed faces. The full records remain available here.'),
        ('部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。神官・会話・試問は学習用の創作です。',
         '部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。壁面の一部にはマリエット『デンデラ』図版第1巻（1870年）の線画を使い、図の大きさと高さを壁に合わせました。神官・会話・試問は学習用の創作です。'),
        ('壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。',
         '壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。大列柱室の北外壁の戦闘場面は『エジプト誌』古代篇第3巻図版38・40に基づきます。壁面内での位置と大きさは推定です。神官・会話・試問は学習用の創作です。'),
        ("        hall: {W: 33, D: 17, H: 15, nx: 6, nz: 4, colH: 13, colR: 1, kind: 'open', screen: true, screenH: 6}, inner: [{W: 28, D: 30, H: 11}]},",
         "        hall: {W: 37, D: 20, H: 15, nx: 6, nz: 4, colH: 11.3, colR: .86, kind: 'open', screen: true, screenH: 6.8}, inner: [{W: 28, D: 30, H: 11}]},"),
        ("scope: '列柱室の柱の数（24本）と装飾の年代は史料に基づき、列柱室の幅・高さ、奥の神殿の大きさと平面は推定です。神官・浮彫師・会話・試問は学習用の創作です。',",
         "scope: '列柱室の柱の数（24本）、外寸37×20×15メートルと装飾の年代は史料に基づきます。奥の神殿の大きさと平面、細部の配色は推定です。神官・浮彫師・会話・試問は学習用の創作です。',"),
        ("        court: {L: 46, W: 44, cols: 12, colH: 11, colR: 1, kind: 'open', back: false},",
         "        court: {L: 46.88, W: 42.305, cols: 12, colH: 11, colR: 1, kind: 'edfu-composite', back: false},"),
        ("scope: '塔門はファウアーバッハの実測（基壇幅69.75 m、復元高33.53 m）をもとに造形しました。正面には旗竿用の溝が四つ残ります。塔門の正面は現在の写真を台形補正して貼っています。神殿の中の部屋の並び（三方に柱廊の回る中庭、18本の柱の前室、12本の柱の小列柱室、供物の間、中央の間、聖舟聖所）は『エジプト誌』古代篇I 図版50の平面図に従い、マス目に合わせて縮めました。図の公刊されていない壁は無地です。神官・会話・試問は学習用の創作です。',",
         "scope: '塔門はファウアーバッハの実測（幅69.745 m、復元高33.53 m、奥行11.55 m、扉口5.34 m、橋屋根21.46 m）をもとに造形しました。旗竿用の四溝と各二つの締結孔は残しますが、約40 mの旗竿は未設置だった可能性が高いため立てません。中庭は実測46.88×42.305 m、側面12本ずつと南側4本二列の計32本です。神殿内部の部屋の並びは『エジプト誌』古代篇I 図版50に従ってマス目へ縮約しました。柱頭の植物構成、採光孔の個々の位置、欠損・彩色は解釈的復元です。神官・会話・試問は学習用の創作です。',"),
        ("['pylon', 3, 5, '四つの溝が刻まれた塔門', '入口には、上ほど幅を狭めた二つの塔が立つ。実測調査では基壇幅69.75 m、軒を含む復元高は33.53 m。レバノン杉の扉は前57年に取りつけられた。正面の四つのくぼみは、高さ約40 mの旗竿を受けるための溝である。実際に旗竿が立ったかは分かっていない。塔の中には四層の部屋と倉があり、階段で屋上に通じていた。', SRC.edfuSurvey, '前1世紀'],",
         "['pylon', 3, 5, '四つの溝が刻まれた塔門', '入口には、上ほど幅を狭めた二つの塔が立つ。実測調査では基壇幅69.745 m、軒を含む復元高33.53 m、扉口5.34 m。正面の四溝は約40 mの旗竿の計画を示すが、設置されなかった可能性が高い。内部には36室、八つの階と八つの中間階があり、62の細い孔が光と風を通した。両塔は屋根高21.46 mの橋でつながっていた。', SRC.edfuSurvey, '前1世紀'],"),
        ("  model: {name: 'コム・オンボの二重神殿', stone: '#cfb48b', stone2: '#b89b72', capital: '#d9c29a', zf: 3.5, double: 9,",
         "  model: {name: 'コム・オンボの二重神殿', custom: 'komombo', dims: {W: 28.5, L: 44}, stone: '#cfb48b', stone2: '#b89b72', capital: '#d9c29a', zf: 3.5, double: 8.7,"),
        ("scope: '二重の構成と建造の年代は史料に基づき、塔門・中庭・列柱室・聖所の大きさと柱の数は推定です。神官・会話・試問は学習用の創作です。',",
         "scope: '主殿28.5×44メートル、二重軸、前庭16柱、大小二つの列柱室各10柱、三つの横長室、二聖所と周廊は専門研究に基づきます。3世紀の屋根・彩色・河岸線、門外の段丘と船着場の細部は推定です。神官・会話・試問は学習用の創作です。',"),
    ],
    'study-art.js': [
        ("    if (row.regionKey) return regionalImageSource(row.regionKey) || '';",
         "    if (row.regionKey) return regionalImageSource(row.regionKey) || '';\n"
         "    if (bundle.assets[row.asset]?.startsWith('./assets/study/')) return bundle.assets[row.asset];"),
    ],
    'realistic-voices.js': [
        ("    if (!b64) return '';", "    if (!b64) return '';\n    if (b64.startsWith('./assets/voices/')) return b64;"),
        ('完全オフライン再生で外部通信は行いません。', '音声は必要に応じて読み込みます。'),
        ('21種の声質配役・バトルクイズ全問対応・完全オフライン）', '21種の声質配役・バトルクイズ全問対応）'),
        ('は完全オフラインで再生できます。', 'を再生できます。'),
    ],
}

# These site-specific edits were already live at 126664d but were absent
# from the reverse path. Recover the exact archived module (bc99274e…)
# before adding the two new tomb plates. Keep the same unique-match check
# as for every hosted edit, including restoration of prior releases.
CHANGES['monument-sites.js'].extend(json.loads(
    Path(__file__).with_name('monument_edits.json').read_text(encoding='utf-8')))

def digest(content):
    return hashlib.sha256(content).hexdigest()


def tag(name, version='', *, lazy=True):
    url = f'./assets/modules/{name}' + (f'?v={version}' if version else '')
    if lazy and name in ('kuromoji-dict.js', 'kuromoji.js', 'i18n-en.js', 'i18n-grc.js', 'i18n-cop.js', 'voice-pack-en.js', 'voice-pack-grc.js', 'voice-pack-cop.js'):
        # FURIGANA loads the kuromoji files after the page has loaded; I18N loads a language's dictionary and
        # voice pack when that language is chosen.
        return f'<script type="application/json" data-offline-module="{name}" data-src="{url}"></script>'.encode()
    return f'<script data-offline-module="{name}" src="{url}"></script>'.encode()


def adapt(name, body, restore=False):
    layers = (adapt_open_world, streets, visual, compat, continuity, persistent, portraits, figures, animals, saqqara_vaults, free_movement, fast_start, realism, people, towns, street_life, journey_films)
    if restore:
        for layer in reversed(layers):
            body = layer(name, body, True)
    if name == 'mihr3d-engine.js':
        body = adapt_landscape(body, restore)
    if name == 'monument-sites.js':
        # Delegate the exterior only. Older engines and offline restores
        # still have the original model and all the interior room links.
        old = b"          { const [x, y] = mid('pharos');"
        new = b"          if (h.portFront) h.portFront(e); else { const [x, y] = mid('pharos');"
        if restore and old in body:
            return body
        before, after = (new, old) if restore else (old, new)
        if body.count(before) != 1:
            raise ValueError("Expected one Pharos exterior")
        body = body.replace(before, after)
    for original, hosted in CHANGES.get(name, []):
        # A newly introduced hosted-only edit may be absent from the previous
        # release being used as the reproducible raw build input.
        if restore and original.encode() in body and hosted.encode() not in body:
            continue
        before, after = (hosted, original) if restore else (original, hosted)
        before, after = before.encode(), after.encode()
        if body.count(before) != 1:
            raise ValueError(f'Expected one matching source edit in {name}: {before[:65]!r}')
        body = body.replace(before, after)
    if not restore:
        for layer in layers:
            body = layer(name, body)
    return body


def media_map(body, name, public, restoring=False):
    folder, ext, field, key_size = MEDIA[name]
    start = body.index(f'"{field}":{{'.encode()) + len(field) + 4
    stop = body.index(b'}', start)
    contents = body[start:stop]
    base = public / 'assets' / folder
    if not restoring:
        base.mkdir(parents=True)
    digests = {}
    value = rb'[^"\s]+'
    pattern = re.compile(rb'"([a-f0-9]{' + str(key_size).encode() + rb'})":"(' + value + rb')"')

    def transform(match):
        key, previous = match.groups()
        key = key.decode('ascii')
        if key in digests:
            raise ValueError(f'Duplicate asset {key}')
        path = base / f'{key}.{ext}'
        relative = f'./assets/{folder}/{key}.{ext}'.encode()
        if restoring:
            if previous != relative:
                raise ValueError(f'Unexpected media URL {previous!r}')
            data = source_bytes(path)
            new = base64.b64encode(data)
        else:
            data = base64.b64decode(previous, validate=True)
            if base64.b64encode(data) != previous:
                raise ValueError(f'Noncanonical base64 in {key}')
            if ext == 'webp' and (data[:4], data[8:12]) != (b'RIFF', b'WEBP'):
                raise ValueError(f'Invalid WebP asset {key}')
            if ext == 'm4a' and data[4:8] != b'ftyp':
                raise ValueError(f'Invalid M4A asset {key}')
            if ext == 'glb' and data[:4] != b'glTF':
                raise ValueError(f'Invalid GLB asset {key}')
            path.write_bytes(data)
            new = relative
        digests[key] = digest(data)
        return b'"' + key.encode() + b'":"' + new + b'"'

    modified, count = pattern.subn(transform, contents)
    if not count or count != contents.count(b',') + 1:
        raise ValueError(f'Unrecognized asset map in {name}')
    summary = {'count': count, 'sha256': digest(json.dumps(digests, sort_keys=True).encode())}
    return body[:start] + modified + body[stop:], summary


def build(source, public):
    raw = source.read_bytes()
    modules = public / 'assets' / 'modules'
    modules.mkdir(parents=True)
    manifest = {'standalone_bytes': len(raw), 'standalone_sha256': digest(raw), 'modules': {}, 'media': {}}
    manifest['illustrations'] = 1
    found_legacy = False
    parts = []
    cursor = 0
    for match in OPEN.finditer(raw):
        name = match[1].decode('ascii')
        if name in manifest['modules'] or match.start() < cursor:
            raise ValueError(f'Unexpected module {name}')
        end = raw.index(CLOSE, match.end())
        body = raw[match.end():end]
        if name == RETIRED:
            archived = archival_script()
            if raw[match.start():end + len(CLOSE) + 1] != archived:
                raise ValueError('Unexpected legacy module')
            parts.append(raw[cursor:match.start()])
            cursor = match.start() + len(archived)
            if not raw.startswith(f'<script data-offline-module="{NEXT}">'.encode(), cursor):
                raise ValueError('Unexpected legacy module order')
            found_legacy = True
            continue
        original_hash = digest(body)
        if has_media(name, body):
            body, manifest['media'][name] = media_map(body, name, public)
        body = revise(name, illustrations(adapt(name, body), public))
        (modules / name).write_bytes(body)
        manifest['modules'][name] = {'standalone_sha256': original_hash, 'hosted_sha256': digest(body), 'hosted_bytes': len(body)}
        parts.extend([raw[cursor:match.start()], tag(name, manifest['modules'][name]['hosted_sha256'][:12])])
        cursor = end + len(CLOSE)
    if not (MEDIA.keys() - OPTIONAL_MEDIA) <= manifest['modules'].keys() or not CHANGES.keys() <= manifest['modules'].keys():
        raise ValueError('Missing expected game modules')
    parts.append(raw[cursor:])
    if not found_legacy:
        raise ValueError('Missing source module for the hosted edition')
    index = revise('index.html', html_illustrations(b''.join(parts), public))
    separate_media(public)
    (public / 'index.html').write_bytes(index)
    manifest['index_sha256'] = digest(index)
    manifest['solo'] = 1
    return manifest


def restore(public, manifest, output):
    index = (public / 'index.html').read_bytes()
    if digest(index) != manifest['index_sha256']:
        raise ValueError('Hosted HTML differs from the build manifest')
    if manifest.get('solo'):
        index = revise('index.html', index, True)
    if manifest.get('illustrations'):
        index = html_illustrations(index, public, restore=True)
    pos = 0
    checksum = hashlib.sha256()
    def emit(data):
        checksum.update(data)
        output.write(data)
    for name, record in manifest['modules'].items():
        hosted_tag = tag(name, record['hosted_sha256'][:12])
        start = index.find(hosted_tag, pos)
        if start == -1:
            # Older releases used unversioned URLs and eagerly loaded the dictionary.
            hosted_tag = tag(name, lazy=False)
            start = index.index(hosted_tag, pos)
        emit(index[pos:start])
        if manifest.get('solo') and name == NEXT:
            emit(archival_script())
        emit(f'<script data-offline-module="{name}">'.encode())
        body = (public / 'assets' / 'modules' / name).read_bytes()
        if digest(body) != record['hosted_sha256']:
            raise ValueError(f'Hosted module differs from manifest: {name}')
        if manifest.get('solo'):
            body = revise(name, body, True)
        if manifest.get('illustrations'):
            body = illustrations(body, public, restore=True)
        body = adapt(name, body, restore=True)
        if name in manifest.get('media', {}):
            body, summary = media_map(body, name, public, restoring=True)
            if summary != manifest['media'][name]:
                raise ValueError(f'Media differs from manifest: {name}')
        if digest(body) != record['standalone_sha256']:
            raise ValueError(f'Standalone module differs from manifest: {name}')
        emit(body)
        emit(CLOSE)
        pos = start + len(hosted_tag)
    emit(index[pos:])
    if checksum.hexdigest() != manifest['standalone_sha256']:
        raise ValueError('Recovered HTML differs from original')


def stage_plate_assets(staged, manifest):
    # Hosted-only images are absent from the standalone source. Preserve them
    # before main swaps the entire assets directory, along with the two readers.
    for folder in ('thebes', 'inscriptions', 'portraits', 'scenes'):
        source = PUBLIC / 'assets' / folder
        if source.is_dir():
            shutil.copytree(source, staged / 'assets' / folder)
    pages = []
    for page, name in [('inscriptions.html', 'temple-photos.js'), ('landscape.html', 'mihr3d-engine.js')]:
        if not (PUBLIC / page).is_file():
            continue
        prefix = ('assets/modules/' + name + '?v=').encode()
        version = manifest['modules'][name]['hosted_sha256'][:12].encode()
        raw = (PUBLIC / page).read_bytes()
        data, count = re.subn(re.escape(prefix) + rb'[0-9a-f]{12}', prefix + version, raw)
        if count != 1:
            raise ValueError(f'Expected one versioned {name} in {page}')
        if data != raw:
            (staged / page).write_bytes(data)
            pages.append(page)
    return pages


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('action', choices=['build','restore'])
    parser.add_argument('standalone', type=Path)
    args = parser.parse_args()
    if args.action == 'restore':
        with args.standalone.open('xb') as output:
            restore(PUBLIC, json.loads(MANIFEST.read_text()), output)
        return
    with tempfile.TemporaryDirectory(dir=ROOT) as work:
        staged = Path(work) / 'public'
        manifest = build(args.standalone, staged)
        with tempfile.TemporaryFile() as recovered:
            restore(staged, manifest, recovered)
        PUBLIC.mkdir(exist_ok=True)
        # A successful reverse build verifies the new files before replacing the old ones.
        pages = stage_plate_assets(staged, manifest)
        for name in ('assets', 'index.html', *pages):
            previous = PUBLIC / name
            if previous.exists():
                if not MANIFEST.is_file():
                    raise FileExistsError(f'Refusing to overwrite unmanaged {previous}')
                previous.rename(Path(work) / ('previous-' + name))
            (staged / name).rename(previous)
        MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')
    print(f"Verified {len(manifest['modules'])} modules; source SHA-256 {manifest['standalone_sha256']}")

if __name__ == '__main__':
    main()
