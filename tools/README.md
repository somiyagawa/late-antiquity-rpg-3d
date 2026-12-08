# tools — 追加モジュールと英語版の道具

`mihr-rpg-3d.html` の中に入っている次のモジュールの元ファイルと、それを入れ直す・英語辞書を更新するための道具です。

| モジュール | 内容 | 元ファイル |
|---|---|---|
| history-conversations.js | 街と街道の語らい（歴史・思想の話題96題、街道の語り手） | modules/ |
| letter-relay.js | 書簡を預かる家を書簡の取次に（49軒・15種の書簡） | modules/ |
| pappos-companion.js | 旅の友パッポスの会話・ひと言・論戦での相談 | modules/ |
| furigana.js | 画面の漢字すべてへの振り仮名（入／切） | modules/ |
| kuromoji.js | 形態素解析器 kuromoji.js 0.1.2（Apache-2.0）。辞書を埋め込みから読むよう1か所改変 | modules/kuromoji.embedded.js |
| kuromoji-dict.js | IPADIC 辞書（約23 MB）。git に入れず、必要な時に作る | `modules/make_kuromoji_dict.py` |
| i18n.js | 日本語／English の表示切り替え | i18n/ |
| i18n-en.js | 英語辞書（日本語 → 英語、約12,300項目） | i18n/ |

kuromoji と IPADIC の利用条件は `third_party/kuromoji/`（LICENSE-2.0.txt、NOTICE.md）にあります。

## モジュールを入れ直す

単一HTMLを書き換える時は、必ずコピーに対して行い、書き戻す直前にディスク上のファイルが変わっていないことを `cmp` で確かめてください（Codex など別の書き手が同じファイルを書き換えることがあります）。

```sh
cp mihr-rpg-3d.html /tmp/base.html
python3 tools/insert_modules.py /tmp/base.html /tmp/out.html \
  i18n-en.js=tools/i18n/i18n-en.js i18n.js=tools/i18n/i18n.js
cmp -s mihr-rpg-3d.html /tmp/base.html && cp /tmp/out.html mihr-rpg-3d.html
```

`insert_modules.py` は、同名のモジュールがあれば置き換え、なければ `history-conversations.js` の直後に入れます。振り仮名を入れ直す時は、先に `python3 tools/modules/make_kuromoji_dict.py /tmp/kuromoji-dict.js` で辞書を作り、`kuromoji-dict.js=/tmp/kuromoji-dict.js kuromoji.js=tools/modules/kuromoji.embedded.js furigana.js=tools/modules/furigana.js` を渡します。

## 建物と場面のパッチ（patches/）

3Dエンジン（mihr3d-engine.js）、game.js、monument-sites.js への変更は、目印の文字列を置き換えるスクリプトで当てます。目印が1か所に定まらない時は、何も書かずに止まります。

| スクリプト | 内容 |
|---|---|
| patch_monuments.py | ターク・イ・キスラー、ベール神殿、ペトラ、カイサリアの劇場 |
| patch_reliefs.py | エジプト神殿の浮彫（塔門・門・中庭と前室の壁・奥の建物）、ルクソールの旗竿とカデシュの戦いの場面、アエリア北門の正面（柱・アーチの縁取り・梁・塔の帯石） |
| patch_sites.py | アビュドスのセティ1世神殿とオシレイオン、セラペイオンのセラピス神殿と列柱の実寸、コム・エル＝シュカーファの地下墓 |
| patch_landmarks.py | エフェソスのケルススの図書館、ハリカルナッソスのマウソロス霊廟、メロエの王のピラミッド、アクスムの墓域の石碑（実寸の遠景）、アンティオキアの列柱大通りの視点、エレファンティネの門の浮彫。英語名は `add_en_entries.py` と `landmarks-en.json` で辞書に足す |
| patch_real_reliefs.py | 浮彫の描き直し（`relief-painter-v2.js`）：18方眼の比例で描く人物、読めるヒエログリフの碑文（各神殿を飾った王のカルトゥーシュ、称号、神々の言葉、奉献の題）、カデシュ『報告文』の書き出し。あわせてルクソール塔門前のラメセス2世の座像と立像（`luxor-colossus.js`）、オベリスクの4面の碑文と一本石の表面、アクスムの石碑の表面。バイト列のまま当てるので 800 MB のファイルでもメモリを食わない。元ファイルと考証は `tools/hiero/` |
| patch_landmarks2.py | 世界の町の名所・第2弾（実寸の遠景）：ハトラの大イーワーン群、ジェベル・バルカルの山と尖塔岩・アメン大神殿（B 500）・ピラミッド、ペルガモンの大祭壇、アンキュラのアウグストゥスとローマの神殿（『業績録』の見出しつき）、ダマスカスのユピテル神域、キュレネのゼウス神殿（倒れた列柱）、レプティス・マグナの四面門、アパメイアの列柱大通り、ボストラの劇場。あわせてセラペイオンの神殿の屋根勾配を直す。元は `landmarks-world2.js`（形）と `landmarks-world2-register.js`（配置）。寸法の出典と推定の別は `landmarks-world2.js` の先頭の `MH_LANDMARK_DIMS2` に書いてあります。`patch_real_reliefs.py` の後に実行します |
| add_dict_entries.py | 英語・コイネー・コプト語の辞書（i18n-en/grc/cop.js）に名前を足す（バイト列のまま処理）。第2弾の名所の名前は `landmarks2-i18n.json` |
| patch_landmarks3.py | エジプトの名所・第3弾：メムノンの巨像（北の像はセウェルス帝の修理の砂岩積み）とテーベ西岸の山・デル・エル＝バハリ・メディネト・ハブ・ラメセウムの遠景、ヒビスのアメン神殿（門・スフィンクス参道・ネクタネボの柱廊）、トゥナ・エル＝ゲベルのペトシリスの墓と角のある祭壇、リュコポリスの西の山の岩窟墓、ヘルモポリスの柱廊をドゥノンの寸法に、アレクサンドリアの内陸の街区から見るファロスのまわりに海。元は `landmarks-egypt3.js`（形と `MH_LANDMARK_DIMS3`＝寸法の出典・推定の別）と `landmarks-egypt3-register.js`（配置）。名前の辞書は `landmarks3-i18n.json`。`patch_real_reliefs.py`・`patch_landmarks2.py` の後に実行します |
| patch_landmarks4.py | エジプトの名所・第4弾：アンティノオポリス（ナイル側の凱旋門＝三つのアーチと上の窓・花崗岩の柱、幅16 mの列柱街路、セウェルス・アレクサンデルの四本の記念柱、劇場。門と柱の寸法は推定、街路の長さは縮約）、メンフィスのプタハ神殿（西の広間、南門、25キュビットの巨像、12.88 mの石灰岩の巨像、長さ8 mのアラバスターのスフィンクス。広間と門の大きさは推定、周壁は縮約）、パノポリスのミン大神殿（イブン・ジュバイルの記述による推定。220×160キュビットと柱40本は記憶による数字で要確認）とメルイトアメン像（約11 m）、シーワのアグルミの岩山（高さ約30 m、実寸。地図上の小さな模型と置き換え）とウンム・ウバイダの神殿（推定）。あわせて patch_landmarks3 のリュコポリスの岩窟墓を直した（崖錐を低くして墓の口の列を見せ、「望む」の視点が東の丘の中に入らないよう landMax を設定）。寸法は landmarks-egypt4.js の MH_LANDMARK_DIMS4。patch_landmarks3.py のあとに実行。表示名は landmarks4-i18n.json を add_dict_entries.py で追加。 |
| patch_interior_reliefs.py | 神殿の内部：現地写真（temple-photos.js）のない神殿の壁と柱身に、ヒエログリフのフォントで描いた彩色浮彫を載せる。壁は上から王の称号の帯・王が神々に供物を捧げる段が二つ・壁の足もとのナイル神の行列、柱身は王名の帯と供物の場面の繰り返し。王名と神々は神殿ごとに MH_RELIEF_SITES のものを使う（対象と対応は interior-reliefs.js の MH_INTERIOR_RELIEFS：ケリス、エレファンティネ、クヌム神殿、アトリビス、ヘラクレオポリス、ゲベレイン、エドフの内側の列柱室、テブトゥニス、クロコディロポリス、ベレニケ、アンティノオポリスの中庭、メディネト・ハブとナルムティスの柱）。現地写真がある面は写真を優先する。絵は mountTemplePhotos にそのまま渡し、既存の貼り付け処理を使う。あわせて、エドフの内側の列柱室とルクソール列柱廊の柱（innerFloralCapital）の柱身の範囲を mapTempleFaces に教え、写真や浮彫が柱に載るようにした。patch_real_reliefs.py のあとに実行。 |
| patch_polychromy.py | 当時の彩色と、別の版からの遠景。(1) polychromy.js：エジプトの浮彫（撃殺・カデシュ・供物の段・ナイル神・門の側柱・有翼日輪・冥界の書など）を顔料つきで描く（パネルが paint を指定していればそれを優先。メムノンの巨像とコム・エル＝ショカファは石のまま）。軒蛇腹（ks）の葉を青・緑・青・赤で塗る。神殿内部の描いた浮彫も濃くした（interior-reliefs.js の paint .85）。3世紀にどこまで色が残っていたかは建物ごとには確かめておらず、手入れの行き届いた神殿の状態として描いている。(2) landmarks-egypt5.js：別の版（遠景の表 DM の alexandria・elephantine）から、カエサレウムの二本のオベリスク（約21 m、トトメス3世の名）、ラコティスの丘のセラペイオン（姿は推定）、クッベト・エル＝ハワの岩窟墓を、この版の部品で作り直して取り込んだ。方位と距離は別の版の値。表示名は landmarks5-i18n.json。patch_interior_reliefs.py のあとに実行。patch_real_reliefs.py をやり直したあとは、これも再実行する。 |
| patch_landmarks6.py | テュロス（本土側の記念門＝高さ約20 m と列柱道路、長さ約480 m の競馬場。向きは推定）、ガザ（船着場から望む丘の町とマルナス神殿＝円堂・二重の柱廊・ドーム。姿と大きさは推定）、コプトス（分岐から望むミンとイシスの神殿。大きさは推定）の実寸の遠景。部品は landmarks-levant6.js。patch_landmarks2.py と patch_landmarks4.py のあとに実行。表示名は landmarks6-i18n.json。 |
| patch_hiero_accuracy.py | 作り直した `relief-painter-v2.js`（`tools/hiero/build.sh` の出力）をゲームに入れる。縦の欄を方形に組む（mhHieroPack）、向かい合う神の文字の反転、彩色しない石（オベリスク）での文字の内側の線、セティ1世の名のセト神（座像 C7）、ヘリオポリスのオベリスクの実物の文言、旗竿の溝を避けたカデシュの場面。あわせて、神殿の模型のオベリスクに王を指定できるようにし（`obelisks: [{…, king: 'hatshepsut'}]`）、カルナクの 29.6 m の対をハトシェプスト、東の 32.2 m をトトメス3世の名にする（`landmarks-egypt5-register.js`）。浮彫の部分だけを置き換えるので、後から入れたパッチ（内部の浮彫・彩色・名所）はそのまま残る。`patch_real_reliefs.py` は現在の版にはもう当たらないので、浮彫を作り直した時はこちらを使う。このあと `patch_interior_reliefs.py` を実行する（大列柱室の北半分＝セティ1世・南半分＝ラメセス2世、ルクソール列柱廊＝ホルエムヘブの名）。 |
| patch_colossi.py | 巨像の作り直し。`luxor-colossus.js`（ルクソール塔門前のラメセス2世の座像と立像、共通の部品 mhColossusTube・mhSeatedKing・mhColossusHead）と、`landmarks-egypt3.js` の mhMemnonColossus を入れ直す。胴と腕を規範の六方眼に収め、前腕を腿にのせて手を伏せ、顔の目鼻は濃い色で描かずに石に刻み、座像の対は灰色の花崗閃緑岩にして玉座の側面に二国統一の図を付けた。メムノンの巨像も同じ体を使う（北の像の上半分は従来どおり砂岩積み）。`patch_real_reliefs.py` の巨像の差し替えはこちらを使う。 2026-12-07 に、像を部品の寄せ集めから連続した曲面の彫像（mhSculptor：断面を曲線でつないだ面、指と趾は一本ずつ、顔は一枚の面の起伏）へ作り直した。1体およそ2万5千三角形。 |
| patch_mecca.py | イスラーム以前のメッカ（w_mecca）と、サナアへの「ナジュラーンを越える道」（w_road_najran）、ペトラへの「ヒジャーズの道」（w_road_hijaz。ヘグラとヤスリブ）。world-expansion.js にシバームの定義の前で mecca.js を差し込み、接続表に w_sanaa:up〜w_mecca〜levant_petra:down を足す。エンジン側は landmarks-mecca.js：聖所はアズラキー（9世紀）の伝える寸法（Creswell 1951 の要約：粗い石を空積みした屋根のない囲い、高さ9腕尺＝約4.5 m、北東32・北西22・南西31・南東20腕尺）による推定で、発掘の裏づけはない。壁の厚さ、戸口と楣、東の角の黒い石の高さ、長軸の向き（後世の建物と同じ北西〜南東と仮定）、立石、山羊毛の天幕、野営地はゲームの推定。山は地形の持ち上げ（東にアブー・クバイス、西〜北西にクアイキアーン）で、実測ではなく概略。地面は w_mecca だけ専用の設定（mhHijazBiome）。mhSculptor を使うので patch_colossi.py の後に実行する。表示の訳は mecca-i18n.json（英語は全部。コイネーとコプト語は町の名と街道の題だけで、どちらも転写による仮の形）。出典のうち Wikipedia の各項目と Morris 2018・Creswell 1951 は検索結果で存在を確認、EDH HD052268 は本文を検索結果で確認（年代は皇帝の称号からの推定）。 |
| patch_east_towns.py | フィラデルフィア（現アンマン。w_philadelphia）とエクバタナ（現ハマダーン。w_ecbatana）、クテシフォンからの「ザグロスを越える大道」（w_road_khorasan。ベヒストゥーンの記録）。world-expansion.js にシバームの定義の前で east-towns.js を差し込み、接続表に ctesiphon:right（戸口）〜w_road_khorasan〜w_ecbatana と w_philadelphia:left〜road_via_nova:right（戸口）を足す。エンジン側は landmarks-east.js と登録：フィラデルフィアの劇場は汎用のローマ劇場の模型（座席約6000・直径約102 m は記録どおり、細部はアンマンのものではない）、南北の丘は概略。エクバタナは南西へ上がる地面（アルヴァンド山の方向。概略）と、椰子のない高原の地面（mhHighlandBiome）。表示の訳は east-towns-i18n.json（英語は全部。コイネーとコプト語は町の名と街道の題だけ）。出典は Wikipedia の各項目と Encyclopaedia Iranica（Ecbatana、Capital Cities、Hamadān vii）で、検索結果で存在と該当箇所を確認。 |
| patch_far_east.py | 東方の町：メルヴ（w_merv）、バクトラ（w_bactra）、プルシャプラ（w_purushapura）、タクシラ（w_taxila）、バジーラ（w_bazira）、アレクサンドリア・エスカテー（w_alexandria_eschate）と街道5本（ホラーサーンの大道、マルギアナからバクトリアへ、ヒンドゥークシュを越える道、ガンダーラの平野の道＝北へバジーラの分かれ道つき、ソグディアナの道）。エクバタナの東口からつながる。world-expansion.js に far-east.js を差し込み、接続表を足す。広域図は東経53度までなので、それより東の町と道は、図の南西の空き（サハラ）に置いた挿図（far-east-map.js：東経48〜76度・北緯27〜44度、縮尺は本図の約6割、海岸線と川は Natural Earth の現代のもの）に描く。エンジン側は landmarks-far-east.js（町のまわりを耕地にし、椰子を出さない地面）とバジーラの丘（概略）。町の建物は汎用の家並みで、各遺跡の実測ではない。記録は UNESCO・Encyclopaedia Iranica・Wikipedia・Iori & Olivieri 2019・Livius の要約（検索結果で確認）。メルヴの記録の「マニがマール・アンモーを東方へ遣わした」は記憶によるもので未確認。アッダーが東方へ行った史料はなく、その旨を記録に明記。表示の訳は far-east-i18n.json（英語は全部。コイネーとコプト語は町の名だけで、プルシャプラなどは転写による仮の形）。patch_east_towns.py の後に実行する。 |
| patch_animals.py | 町の動物を、箱を組んだ置物から、関節のある造形と毎フレームの動きに作り直す。animals.js（エンジン側）：ヒトコブラクダ（立ち姿と座り姿）、荷かごをつけたロバ、ヤギ、脂尾羊。胴・首・頭・顎・耳・尾・四肢（上下二節）を曲線に沿った筒の面で造り、呼吸、重心の移動、首と頭の向き、反芻、耳と尾の動きをつける。ヤギと羊は草を食み、ときどき数歩歩く。寸法は生きた動物の体つきによる目分量で、実測の出典はない。game.js の townLife は、3D エンジンが地面を作るときだけ動物を地面メッシュに焼き込まず、位置を window.__mhAnimalSpots でエンジンへ渡す（3D エンジンなしでは従来どおり）。メッカの野営地には休む隊商のラクダを4頭足してある。mhSculptor を使うので patch_colossi.py の後に実行する。2026-12-08：鶏・犬・猫（置き場所は patch_realism.py が渡す）、脚をたたんで座るラクダ、荷を負うラクダ、種類ごとの毛色の違いを追加。 |
| patch_realism.py | 町並み・小道具・木・壁の質感を 3D 用に写実的に作り直す（2026-12-08）。patch_animals.py の後に実行する。game.js：real-props.js を jar() の前に差し込み、3D エンジンが地面を作るとき（window.__mh3dMesh）だけ、壺・露店・竈・井戸・洗濯物・ナツメヤシ・木・史料の机・家の建具をそちらで作る（平面／互換レンダラは元のまま）。器はろくろ挽きの回転体で、頂点ごとの法線を持つ：エジプトの葡萄酒アンフォラ AE 3（細長い胴・溝のある頸・小さな耳形の把手・実の尖底。高さ 0.86 m は完形例の範囲内）、サーサーン朝メソポタミアのトーピード壺（把手なし・尖底・瀝青の内張り）。ほかは時代の一般形（貯蔵壺・水甕と輪台・鍋・水差し・鉢・皿）で、寸法は目分量。巻き上げ編みの籠、麻袋、パン、粘土のパン焼き竈、石積みの井戸枠と梁・縄・革桶、縄の束、葦の敷物、板の箱。露店は4本柱・たるんだ縞の日除け・卓と商品（籠の果物と豆、陶器、布）。洗濯物はたるんだ縄にひだのある布。ナツメヤシは輪状の幹・羽状の葉（若い葉は立ち、古い葉は垂れる）・実の房。木はエジプトのイチジクグワ、レヴァントのオリーブ、メソポタミアのギョリュウ、砂漠のアカシア（幹・枝・葉の小片）。家：丸太の梁の端、板戸、雨樋と壁の染み、胸壁の丸い泥の笠、戸口の腰掛け、屋根への梯子、屋上の寝具。史料の机は葦の敷物の上の板の卓に、開いた巻物・閉じた巻物・書字板・墨壺（紙面は白紙のまま）。townLife は元と同じ乱数列で同じ場所に置き、鶏・犬・（エジプトでは）猫の場所をエンジンに渡す。エンジン：real-shader.glsl で壁シェーダに質感を5つ追加（20 素焼き、21 布、22 椰子繊維、23 椰子の幹、24 樹皮）。日干し煉瓦を実寸（長さ約32 cm、段の高さ約10.5 cm）にし、泥漆喰が地面近くで剥がれ、雨の筋がつく。real-engine.js で、エンジンが町の周りに撒く椰子と石を同じ作りにする。注意：物に質感 7（土）と 2（舗装）を使わないこと（エンジンが水平面を地面とみなして地形を持ち上げる）。地面メッシュの三角形は、全402区画の合計で242万から823万に増える（最大の区画で6.4万）。 |
| patch_regional.py | 町ごとの建築・植生・地面を地域別に作り分ける（2026-12-08）。これまで屋外217区画が8種類の見た目を共有していたため、アテネにもローマにもアクスムにも、陸屋根の泥の家・ナツメヤシ・砂漠の砂が出ていた。regional-env.js（新しいモジュール、window.MH_REGION）が26の地域区分と106区画の対応を持つ：家の造り（瓦葺きの切妻＝アッティカ・小アジア・北シリア、ローマの集合住宅インスラ、ハウラーンの玄武岩と石の屋根、アクスムの木を挟んだ石壁と草葺きの丸い家、南アラビアの石の基壇に木組みの塔の家、メロエの草葺きの丸い家）、木の種類と割合（オリーブ、イトスギ、マツ、カサマツ、カシ、スズカケノキ、ポプラ、レバノンスギ、ビャクシン、イチジク属、アカシア、ギョリュウ、果樹、ドームヤシ、燭台形のトウダイグサ）、地面の色と覆い、ナツメヤシの有無。上エジプトと下ヌビアにはドームヤシを足す。各区分は根拠を CITY_EVIDENCE と同じ形で持ち、町の「この街の景観と考古資料」に出る（49の町に追加）。エンジン側は regional-engine.js：地面（mhRegBiome）、まわりに撒く木（mhRegTrees）と家（mhRegHouse）。game.js：profile() が区分の壁と屋根の色を使い、house() は瓦葺きの地域で classicalStreetHouse を使い、palm() と townLife の木陰の木は地域の木になる。real-props.js（MR）に木を10種と尖った樹形（spire）を足した（`--props` で元ファイルにも同じ変更を当てる）。出典は Strabo 12.2.7・12.3.12・16.2.6、Plinius NH 13.26（LacusCurtius）、Butler 1903 と Princeton Expedition II A 3（ハイデルベルク大学図書館）、Met の Aksum の解説、Breton の塔の家の章（OpenEdition）、フランス文化省の Shabwa、ÖAW の Ephesos、UNESCO（Bosra・Taxila・Merv・Meroe・Shibam・北シリアの村々）、Encyclopaedia Iranica、Wikipedia の各項目で、2026-12-08 に開いて該当箇所を確かめた。推定のままのもの：木の割合と本数、家の窓・階数・寸法、地面の色、フェニキア・ユダヤ・トランスヨルダン・ダマスカス・上メソポタミア・キュレナイカ・アフリカ属州の家の形（出典なしの「比較による推定」と明記）。区画の中の家（regionalHouse。2026-12-08 追加）：ボストラは玄武岩の壁・石の板の屋根・石の扉と楣・外階段、アクスムは段のある土台に木の帯と「猿の頭」のある壁の家と草葺きの丸い家、サナアとシバームは石の基壇に木組みの壁の塔の家、メロエは日干し煉瓦の家に草葺きの丸い家を交ぜる（階数・窓・割合は推定）。平らな屋根の石の家の地域（フェニキア、ユダヤ、キュレナイカ、アフリカ属州など）は従来の家の模型のまま。表示の訳は regional-i18n.json（英語136項目。コイネーとコプト語は未訳）。patch_realism.py の後に実行する。人物の patch_people.py（別の worktree）を当てた単一HTMLにもそのまま当たることを確認した。 |
| patch_people.py | 3D の人物（主人公・仲間・町の人・名のある人物）の造形と服装を、学術的な知見に基づいて作り直す（2026-12-08）。エンジン側は people.js：旧来の人形（円錐の衣・球の頭・点の目・箱の足）の代わりに、連続した曲面で体を造る（顔の起伏、眉・まぶた・白目・虹彩・唇、生え際と髭は頂点ごとの色でぼかす、耳、親指のある手、サンダル・靴・長靴の足）。DM（人形の組み立て）の頭で mhPersonRig に渡し、失敗したら旧来の体に戻る。P0（見た目の決定）の後で mhDressSpec が身長と地域の服装を足す。歩きと会話の動きは旧来の関節（腰・膝・肩・肘）をそのまま使う。**出典による部分**：身長はダフラ・オアシスのケリス2墓地のローマ時代の埋葬の推定平均（男 167.7 cm、女 155.9 cm。Molto 2000、Raxter 2011）。ばらつき（標準偏差 5.5 cm）は仮定。体の比率は身長に対する人体計測の比（Drillis & Contini 1966）、頭の寸法（幅15・長さ19.5・顎から頭頂23 cm）は成人の平均。エジプト・シリア・ギリシア風の地域は、二本の縦帯（クラウィ）、肩と裾の円形・方形の飾り（オルビクリ・タブラエ）、袖口の帯を持つ織り出しの貫頭衣（スウォンジー大学エジプト・センター「'Coptic' Textiles」、V&A の貫頭衣、Stauffer 1995 Textiles of Late Antiquity）と、ヒマティオン（左肩に掛けて右腕の下）とパッラ。パルミラ・ハトラ・ドゥラの「パルティア風」の服（膝丈で帯を締めた長袖の上衣、前と裾の飾り帯、前に飾り帯のあるズボン、長靴）と、右肩を円形の留め金で留めるクラミュス（パルミラの葬祭胸像）。パルミラの神官は円筒の帽子（モディウス）をかぶり、髭と頭を剃る（Palmyra Portrait Project、ハイデルベルク Propylaeum-DOK の胸像の解説）。サーサーン朝の服は膝丈で帯を締めた長袖の上衣、ゆったりしたズボン、短靴、フェルトの帽子（Iranica「Clothing iv. In the Sasanian period」、Wikipedia「Sasanian dress」が引く Canepa 2018）。エジプトの履物はヤシの葉・パピルス・革のサンダル（Veldmeijer, Ancient Egyptian Footwear Project）。**推定の部分**：アラビア・ヌビア・アクスムの腰布と肩掛け（後世の記述と少ない図像による。いちばん不確か）、地域ごとの色の選び方と割合（パルティア風の服を着る男の割合など）、顔立ち・髪型・髭の形、マントの襞と垂れ方。1体およそ1万2千〜1万4千三角形、組み立ては1体あたり約35 ms（node で測定）。町に入るときの一コマが約100 ms 長くなるが、フレームレートは変わらない（パルミラで確認）。window.__mhOldPeople = true で旧来の人形に戻せる。mhCurve・mhBell・mhStep を使うので patch_colossi.py の後に実行する。 |
| patch_ways.py | 船と道を、記録にもとづく形に作り直す（2026-12-08）。patch_realism.py の後に実行する。game.js：ways.js（MW）を jar() の前に差し込み、3D エンジンが地面を作るとき（window.__mh3dMesh）だけ使う。**船**：航海の区画（isSeaVoyage の6区画）は、歩ける甲板のタイルを包むように船体を引く（MW.voyage。長さと幅は地図から決まり、幅と長さの比は 1:3.1 より太くしない）。丸い船体（平面は超楕円、船底から舷側へ曲面）、腰板、舷墻と手すり、甲板の板、鵞鳥の首の船尾材、主檣と二本を継いだ帆桁、ブレイルで絞り上げた横帆（補強帯と絞帆環は専用の表面 43 で描く）、前支索・揚げ索・動索・横支索とデッドアイ、船首に傾けたアルテモン、両舷の舵と舵を守る張り出し、鉄の錨、曳航する小舟。川と港の小舟（riverboat・vessel・merchant・carthageBoat）は板張りの小舟（MW.boat：短い帆柱に帆を巻いた帆桁、舵櫂）に置き換える。**記録にもとづく点**：ブレイルで絞る地中海式の横帆、木と角の絞帆環（27〜90 mm）、三つ穴のデッドアイ、補強帯つきの綿の帆、ほぞ継ぎの船板（ミュオス・ホルモスとベレニケ。Whitewright 2007・2018、Wild & Wild 2001）、両舷の舵と保護の張り出し・甲板・舷墻（ローロン2号沈没船、2世紀末。Gassend, Liou & Ximénès 1984、Jézégou, Paul & Gassend 2020）、大型船の規模（マドラーグ・ド・ジアン、約40×9 m）、ラテン帆の確実な図像は2世紀以降で横帆が主流（Whitewright）。**推定**：船体の線図、帆柱と帆桁の高さと長さ、索の本数と取り回し、船尾の鵞鳥の向き、錨、曳航の小舟、色のすべて。船尾の船室は、甲板を歩けるよう置いていない。綱は実物より太く描く（細いと海面の描画で縁が緑に見える）。**道**：街道の区画（connectingRoute）の道を種類ごとに描く（ways.js の ROADS）。strata＝舗装と縁石（トラヤヌスの新道だけ。里程標の「開いて舗装した」aperuit et stravit、CIL III 14149 による。幅約6 mと敷石の割り付けは推定、里程標は3本の群）。glareata＝砂利を突き固めた道と縁石、幅3.6 m（12ローマ尺）、里程標1本（ローマ属州の公道に一律に当てた。個々の区間が砂利敷きだった記録は確かめていない）。cleared＝エジプト東方砂漠の道（ベレニケ〜エドフ、紅海西岸）：舗装なし、地表の石を両脇へ寄せた石列と、両側の石積み（径0.55〜0.70 m）、里程標なし（Sidebotham & Zitterkopf 1997、Sidebotham 1995。実際の幅は9.7〜30 m、ここでは地図の許す約9 mまで）。earth＝ナイルとティグリスの沖積地の土の道（推定）。trail＝それ以外の隊商路と山道、踏み跡だけ（推定）。道の地面は種類 7（土）で敷き、舗装と砂利は上に重ねる。エンジン側：シェーダーに表面を6種足す（41・42 板張り、43 帆布、44 敷石、45 砂利、46 綱。ways-shader.glsl、mh-real-kinds の前に入る）。遠景の船 mhRiverShip は曲線の船体 mhWayShip（ways-engine.js）に置き換える。新しい文言はなく、辞書の変更もない。未着手：ティグリスの舟（tigrisHull）、カノポスの運河の舟、クッファとケレク。 |
| patch_library_scrolls.py | アレクサンドリア大図書館（8室）とムーセイオン（列柱の散歩道・書架の回廊・写字と校訂の間・祭司の間）のパピルスの巻物。書架に巻物を寝かせて納め（端に書名札）、卓に開いた巻物を置く。印のある書架13基は棚の画面から一巻ずつ開け、開くと題名と書き出しをギリシア語の大文字で示した解説が出て、初読で知識 +1・知識ポイント +1。巻物は71巻、すべて実在の著作（写本・棚の並び・書名札は創作と明記）。元データは `library-scrolls.txt`、`library_scrolls_gen.py` が `library-scrolls-data.js` と `library-scrolls-i18n.json`（英語・ギリシア語・コプト語）を作る（`--check` で出典の Wikipedia 記事の有無を確認。ゲームの辞書にすでにある訳は上書きしない）。画面まわりの文言の訳は `library-scrolls-ui.json`。処理と形は `library-scrolls.js`（MH_PAPYRUS が書架・巻物・卓の形、LIBRARY_SCROLLS が配置とポップアップ）。library-expansion.js にデータと処理を入れ、game.js に3か所（家具の形・屋外の小物の形・ムーセイオン建設後の配置の呼び出し）、engine に2か所（ムーセイオンの書架 S と写字の間の卓 T）の呼び出しを足す。このあと `add_dict_entries.py` で `library-scrolls-i18n.json` を辞書に加える。未確認: 書き出しの句37件は標準的な校訂本文の記憶によるもので、機械的な照合はできていない。コプト語表示の題名はギリシア語形をコプト文字に移しただけ。 |
| patch_new_towns.py | 新しい町の区画：パライトニオン、カタバトモス・マイオル（リビア海岸の道とマルマリカの海岸のあいだに挿入）、タルミス（カラブシャ。下ヌビアの道とプセルキスのあいだ。マンドゥリス神殿＝長さ約76 m・幅約22 m、塔門の高さと内部の区分は推定、外側は実物どおり浮彫なし）、プセルキス（タルミスの先）。world-expansion.js にキュレネの定義の前で new-towns.js を差し込み、接続表を書き換える。エンジン側は landmarks-towns7.js（プセルキスのトト神殿＝塔門は幅24.5 m・高さ12 m、ほかは推定。カタバトモスの断崖＝高さ約200 m）。表示の訳は new-towns-i18n.json（英語は全部、コイネーとコプト語は名前・副題・史料の題だけ。長い解説文は未訳）。 |
| patch_karanis_ground.py | カラニス（karanis）の地面を、踏み固めた土と吹き寄せた砂にする（2026-12-08）。これまでは、ファイユームの都の設定（earth #a9a17d）を借りた芝のような緑灰色の地面に、石敷きの道と石敷きの記録の4区画、出口の石の台があり、家並みの中にナツメヤシが立っていた。game.js：カラニスだけ地面の色を #bca27b にする（盤のまわりの地面と、エンジンが盤の近くに作る地形にも同じ値が及ぶ）。道（:）と記録の区画は舗装（材質2）をやめて土（材質7）にし、道は少し明るい砂の色 #c9ae85 で地面に溶け込ませて南の出口まで続ける。出口の石の台は置かない（浮かぶ「旅」の印は残る）。村の丘（z < 5）にはナツメヤシを置かない（南西の畑の側の1本は残す）。エンジン（mhKaranisSite）：2本の大通りは、丘の下に埋もれて見えていなかった石の板から、丘の上の踏み固めた土と砂（「瓦礫・砂・ごみ」の面）に。家の壁ぎわに吹き寄せた砂、通りと村の端にごみの山を置く。南神殿の石敷きの道も丘の下に埋もれていたので、丘の上に出した。**史料に基づく点**：南北に走る2本の広い大通り、ほかの通りは狭く曲がりくねって行き止まりが多いこと、嵐で砂漠から吹き込む砂と日々のごみで通りの面が上がり、下の階が捨てられたこと（Gazda 編『Karanis: An Egyptian Town in Roman Times』第2版、2004、19頁）。吹き込んだ砂が住民の捨てたごみと混じって家を埋めたこと（Landvatter「Karanis Findspots and Stratigraphy」、Wilfong & Ferrara 編『Karanis Revealed』2014、39頁）。最初の季節に家の層が砂とごみの層で隔てられていたこと（ケルシー博物館「Karanis, Egypt」）。報告に出てくる舗装は南神殿の「石敷きの道」（paved walk）だけであること（Gazda 2004、34頁）。丘が平地から12 m 高く、ファイユームの北東の縁の石灰岩の尾根の上にあり、耕地が南にあること（同、1頁と図4）。通りが舗装されていなかったという直接の記述はなく、土と砂の地面はこれらからの推定。**推定**：色すべて、吹き寄せた砂とごみの山の数・大きさ・位置、大通りの幅（従来どおり5 m）。南西に残したナツメヤシは耕地の側を示すだけで、記録にある木ではない。出典の URL（2026-12-08 に取得を確認）：[Gazda 2004](https://prod.lsa.umich.edu/content/dam/kelsey-assets/kelsey-publications/pdfs/Karanis_an_Egyptian_Town.pdf)、[Karanis Revealed](https://lsa.umich.edu/content/dam/kelsey-assets/kelsey-publications/pdfs/karanis-revealed.pdf)、[Karanis, Egypt](https://prod.lsa.umich.edu/kelsey/research/past-field-projects/karanis-egypt.html)。カラニス以外の区画の地面は変わらない（ファイユームの都・果樹園・クロコディロポリス・水路の街道・ケリス・テブトゥニス・ナルムティス・アレクサンドリア・クテシフォンで地面メッシュが同一であることを確認）。patch_regional.py・patch_people.py・patch_ways.py の目印には触れず、patch_regional.py とはどちらの順で当ててもよい（profile() の直後の2つの差し込みの順が入れ替わるだけ）。新しい文言はないので辞書の変更はない。 |

浮彫は写真ではなく、キャンバスに描く絵です（王が敵を打つ場面、カデシュの戦い、供物の場面、門の書、翼のある日輪、地下墓の浮彫）。最初の版は `relief-painter.js`、現在の版は `patch_real_reliefs.py` が入れる `relief-painter-v2.js` です。現在の版では、碑文は実在の書き方に基づく本物のヒエログリフで、王名は神殿ごとに実際にその壁を飾った王のものです（出典は `tools/hiero/README.md` と `tools/hiero/texts.py`）。壁の主題は記録に合わせていますが、場面は典型的な構図で、個々の石材の図像の写しではありません。文字の輪郭は Noto Sans Egyptian Hieroglyphs（SIL OFL 1.1、`third_party/noto-egyptian-hieroglyphs/`）から取っています。

```sh
cp mihr-rpg-3d.html /tmp/base.html
python3 tools/patches/patch_reliefs.py /tmp/base.html /tmp/p1.html
python3 tools/patches/patch_sites.py /tmp/p1.html /tmp/p2.html
python3 tools/insert_modules.py /tmp/p2.html /tmp/out.html site-scenes.js=tools/modules/site-scenes.js
cmp -s mihr-rpg-3d.html /tmp/base.html && cp /tmp/out.html mihr-rpg-3d.html
```

`modules/site-scenes.js` は、オシレイオンと地下墓の部屋の形（`zone.customScene`）と、その壁の浮彫を持ちます。

## 名所の3Dモデル（Sketchfab、models/）

CC BY / CC0 の Sketchfab モデルを、手続き的に作った建物の代わりに表示します。読み込めない時は元の建物がそのまま残ります。

1. 取得した `.glb`（または `scene.gltf` を含むフォルダ）を `assets-src/sketchfab/<名前>.glb` に置く（git には入れません）
2. 面数とテクスチャを減らす：`sh tools/models/optimize_models.sh <名前>` → `assets-src/models/<名前>.glb`
3. 配置・縮尺・クレジットを `tools/models/site-models.json` に書く（`replace` に建物名を書くと、その位置と地面の高さを使う）
4. モジュールを作る：`python3 tools/models/build_site_models.py` → `tools/modules/site-models.js`
5. エンジンへの読み込み処理（初回のみ）とモジュールを入れ直す：
   `python3 tools/patches/patch_site_models.py /tmp/base.html /tmp/p1.html` のあと
   `python3 tools/insert_modules.py /tmp/p1.html /tmp/out.html site-models.js=tools/modules/site-models.js`

公開版では、`scripts/build_release.py` がモデルを `public/assets/models/<key>.glb` に取り出します。

## 英語辞書を更新する

日本語の文章を足したり直したりすると、その部分は英語表示でも日本語のまま出ます。

1. 表示文字列を抜き出す：`python3 tools/i18n/extract.py mihr-rpg-3d.html tools/i18n`（`units.json` ができます）
2. 英語のない項目を分ける：`python3 tools/i18n/todo.py 3`（`todo_chunk1.json` …）
3. 各チャンクを `glossary.md` に従って英訳し、`todo_out1.json`（`{"id": "English"}`）として保存
4. 辞書に加える：`python3 tools/i18n/build_dict.py tools/i18n/i18n-en.js tools/i18n/todo_out1.json …`（日本語が残る訳や、`${…}` の数が合わない訳は報告して捨てます）
5. 上の手順で `i18n-en.js` を入れ直す

地名だけを手で足す時は `manual_places.json` のように `{日本語: 英語}` を書き、`i18n-en.js` の辞書に加えます。

## 英語表示の仕組み（i18n.js）

- 画面の文字（テキスト、title・aria-label など）、ページ題、キャンバスに描く文字を、表示の時に辞書で置き換えます。元の日本語は残るので、日本語に戻すと元どおりです。
- 1行ごとに「完全一致 → `${…}` を含む文型 → 既知の断片の組み合わせ」の順で探し、1行全体を訳せない時はその行を日本語のままにします。
- 録音済みの音声は日本語のままです（台詞の本文は日本語のまま保たれ、音声と対応します）。英語表示では振り仮名を付けず、タイトルのロゴを英語の文字に差し替えます。
