# 神殿の壁画とヒエログリフ

テーベ西岸のメディネト・ハブ、ラメセウム、王家の谷、王妃の谷、貴族墓地については[六つの壁面資料と本編での位置](thebes-walls.md)を参照。

公開版の WebGL 画面では、デンデラのハトホル神殿に入って入口側を振り返ると、ハトホル柱の間の障壁に王と神々の場面が見える。中央通路から神殿の奥へ進むと、顕現の間・供物の間・九柱神の間・至聖所の壁面に、各室で記録された浮彫と銘文がある。カルナクでは大列柱室の北側の通路（地図の左側）から外壁に向くと、戦車と戦いの場面が見える。壁の前で「調べる」と、従来どおり図版と出典を拡大して確認できる。

<a id="ld68"></a>

## 碑文を読む（公開版、2026-12-18）

[写真・図版の閲覧画面](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#dream)には、写真・図版57点とシカゴ大学刊行のPDFへの参照20件を19項目に整理した。PDFは外部配信。埋め込み表示に対応しない端末では「出典」を開き、表示されたPDFページ番号を指定する。写真には部分図や縮小版が含まれる。

### 原図と3D画面の対応

C. R. Lepsius, *Denkmäler aus Aegypten und Aethiopien*, Abt. III。ハレ大学図書館の全紙JPEGをそのまま収録。以下は画像の左上を原点とした画素範囲。第212図は上下の別場面を用いた。

| 場面 | ハレ大学図書館の全紙 | 左端・上端 | 幅・高さ |
| --- | --- | --- | --- |
| [ギザの夢の碑](https://late-antiquity-rpg-3d.vercel.app/landscape.html#dreamtext) | [68](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band5/image/03050680.jpg) | 126, 132 | 1275 × 1540 |
| [第二塔門](https://late-antiquity-rpg-3d.vercel.app/landscape.html#habu) | [211](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band7/image/03072110.jpg) | 182, 199 | 1784 × 1189 |
| [ミン祭の奉献](https://late-antiquity-rpg-3d.vercel.app/landscape.html#habulibation) | [212a](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band7/image/03072120.jpg) | 45, 116 | 1598 × 992 |
| [穂刈り](https://late-antiquity-rpg-3d.vercel.app/landscape.html#habubirdscut) | [212b](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band7/image/03072120.jpg) | 36, 1122 | 1598 × 988 |
| [祖王像の行列](https://late-antiquity-rpg-3d.vercel.app/landscape.html#habuancestors) | [213a](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band7/image/03072130.jpg) | 185, 151 | 1805 × 968 |

原図を整数画素で切り出し、方向と縦横比を維持する。ギザでは石碑外縁と下方の欠損をマスクし、縮尺図を除く。形状、材質と光の当たり方は模型の表現。図中の線、刊行者の補写や省略、現存する実物、西暦3世紀の状態を区別する。複数の抜粋を隣接表示した箇所では図の境界が残り、実測接合を意味しない。

### 再検査

- `node scripts/test_temple_walls.cjs` で原図の SHA-256、方位と投影位置を検査する。
- 公開ディレクトリをHTTP配信し、Playwright環境で `python scripts/check_plate_pixels.py http://127.0.0.1:8000` を実行。全紙を別に復号した参照画像と、描画に渡る直前のテクスチャの全可視画素を比較する。照明後のスクリーンショットは画素比較の対象外。
- 位置を特定できない写真は閲覧用に残し、反復して壁や柱に貼らない。オベリスク、王名枠、塑像脇の縦銘に推定字形を描き込まない。新しい銘文には出典、対応箇所、図版の方向、欠損の境界を記録する。
- デンデラ、カルナクと王家の谷の本編壁面は、既存の部分図を画面解像度に合わせて縮小する。緑成分から閾値で線を作る処理を廃止。左右反転して刊行されたマリエット第25〜28図は引き続き投影から除外した。

The reader preserves the full Halle scans. Five crops are compared with those scans before lighting. Only the outside of the Dream Stela and the missing area below the inscription are masked. The historical plates can contain errors or omissions. The model is not a diplomatic edition or evidence for the state of the stone in the third century.

## 史料と配置

デンデラの典拠は Auguste Mariette, *Dendérah. Description générale du grand temple*, Planches I（Paris, 1870）。左右は入室する人から見た方向で示す。カルナクは *Description de l’Égypte*, Antiquités, vol. III（Paris, 1812）。[図版の記録と参照ページ](../tools/plates/walls-built.json)および[前室の記録](../tools/plates/mariette-records.json)に対応する、ハイデルベルク大学図書館のデジタル画像に由来する既存の切り抜きを使う。

| 場所 | 図版 | 壁に表示する部分 |
| --- | --- | --- |
| デンデラ A 大前室 | 9–13 | 右の三つの障壁の内側、そこから続く側壁、左の最初の障壁 |
| B 顕現の間 | 20–22 | 入口の両側と右壁。第25〜28図は原刊行時に向きが逆になっているため除外 |
| C 供物の間 | 30–32、34 | 入口右側の二段、奥の扉の左右の第二段、入口のまぐさの内面 |
| D 九柱神の間 | 38 a・b | 至聖所の扉の両脇の腰部。左右を分けて表示 |
| E 至聖所 | 40–45 | 奥の壁と左右の壁。第42図の a と b は別の壁に属する |
| カルナク 大列柱室 | 38 図2、40 図5・6 | 北を向く外壁。第40図の上部に集成された別の断片は除外 |

図版に含まれる人物・神々・文字の向きと縦横比を保った。記録図を壁面に合わせて縮尺を調整し、印刷紙の色を除いて、石の色と目地が見えるようにした。第42図のように編者が並べた場面は対応する壁に分けた。記録図の欠損に文字を補わず、場所のわからない場面をほかの壁に繰り返さない。ルクソールの各場面やカルナクの第32図などは引き続き資料として閲覧できる。

平面図を1マス1.85 mに丸め、室内を見渡せるように壁と障壁を低くしたゲーム内の建築に合わせた。各図の寸法、壁の中での細かな位置、カルナクの各場面の相互配置、線の色と彫りの深さは表示上の推定である。公刊図版に記録された姿から3世紀当時の保存状態や彩色までは判定できない。

## 描画と検証

- [描画処理](../scripts/landscape.js)の `MH_RECORDED_WALLS` が向き、範囲、切り抜きを保持する。座標は実際の壁の三角形に与える。建築本体の遮蔽処理・陰影・衝突判定を使う。大前室の障壁は平面図の `|` の位置に限り、中央の出入口を空ける。
- 画像は当該の神殿に入ったときだけ、既存の資料 ID から順に読み込む。別の場所へ移ったら読み込みを中止し、テクスチャと専用マテリアルを解放する。閲覧用の画像は原版どおりに保持し、壁への使用区分を添える。
- [公開版のビルド](../scripts/build_release.py)と[景観の変換](../scripts/landscape.py)で反映する。保存用の単一 HTML はそのまま保持する。
- リポジトリのルートで `node --max-old-space-size=256 scripts/test_temple_walls.cjs` を実行すると、出典画像の SHA-256、各壁の向き・表示範囲、アトラスの重複、退室時の読み込み中止を検査できる。

## 2026年12月20日　石の地と刻線を分ける

初回改修の本編 `dendera_hall` 16面と `karnak_hypostyle` 2面では、転写図の黄ばんだ紙や銅版画の地色が石の上で四角く目立っていた。上表の二つの刊本について、余白と縮小時の縁も含めてそれぞれの地色を基準に取った。描画時に地色との差を連続量として読み、線の陰、縁の照り、表面の凹凸と粗さに振り分ける。図の中でも地の石目と目地、壁脚の陰が続く。遠景で細線がちらつくときは凹凸を弱める。原図・閲覧画像・欠損・左右・壁ごとの対応は保持。文字を補ったり、刊本の紙の色を古代の顔料に読み替えたりしていない。

- デンデラの線の位置は上表の Mariette I に拠る。凹凸の表現には[スミソニアンのハトホル神殿大前室の写真・解説（EEPA 1973-001, ref33351）](https://www.si.edu/es/object/archives/components/sova-eepa-1973-001-ref33351)に記録された浮彫と沈め彫りを参照した。両者が併存するため、各線の陰影から彫法までを判別することはできない。
- 年代は Sylvie Cauville Colin, [« Dendara (2024). Mission épigraphique et photographique », *Bulletin archéologique des Écoles françaises à l’étranger*, Égypte (2025), § 1](https://doi.org/10.4000/14fwy) に拠る。大前室はハトホル神殿の建設の最終段階で、同報告は神殿造営の下限をネロ治世（54–68年）に置く。3世紀の訪問時に建物と装飾が存在し得た根拠であり、全場面が同時に彫られたことや、各壁の当時の保存状態を示すものではない。
- カルナクは上記第38・40図を継承。[メンフィス大学のセティ1世戦争浮彫調査](https://www.memphis.edu/hypostyle/reliefs_inscriptions/sety-i_war-scenes.php)により大列柱室北外壁の新王国期の装飾を照合。近代の版画の濃淡だけから刻みの断面を確定できない。明暗を残し、無彩色部分への新規彩色を避けた。
- フィラエ第一塔門、[テーベ西岸](thebes-walls.md)のメディネト・ハブやラメセウムなど、別の面に投影する既設資料も対象。白黒図の余白を透過し、彩色資料は発光を抑え、石肌と光の向きに応じて陰影が変わるようにした。上の二室と `temple_medinet_habu` は上段の文字にかかるぼかしを外し、室内の反射光と近接時の見切れを調整した。
- 3世紀の摩耗・煤・彩色残存率、線ごとの彫りの向きと深さは推定。光学的な浅い起伏であり、計測による三次元形状ではない。室内の全壁、隣室、人物と会話の再検討は残る。既存の資料閲覧とCPU簡易表示は別経路。

In the playable halls the stone now carries the lines of the plates. Paper tone is calibrated separately for Dendera and Karnak. The original crops and gaps are preserved. Raking light, cut depth and wear are visual estimates. The field shader also suppresses paper margins or excessive glow on selected Philae and west-bank surfaces. No ancient pigment or missing sign was reconstructed from a printed background.

Cauville Colin (2025), § 1, places the final construction phase of the Dendera temple under the early Roman emperors, through Nero. The Smithsonian record of this hall illustrates both raised and sunk relief. A printed contour alone cannot establish which technique was used on a particular line.

## 2026年12月20日　供物の間のまぐさと神殿の光

### デンデラで入口を振り返る

顕現の間（B）から供物の間（C）へ入り、入口の上を室内側から見る。通路 (11,22) の両脇に掛けたまぐさが `dendera_hall` の17面目。元の右側二段は同じ壁の右寄りに収めた。通路の幅・床・調査地点 (10,21) は従来どおり。

- Auguste Mariette, *Dendérah*, Planches I (1870), [pl. 34](https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0043) と [Texte, p. 145, « Planche I, 34 »](https://ancientegyptfoundation.org/downloads/denderah/auguste_mariette-bey_denderah_Vol6-sml.pdf#page=81)。まぐさ内面の左では上エジプト冠の王が四人の祭司とともに液体と香を捧げ、右では二重冠の王がハトホルに火を捧げる。部位と左右の比定は解説と図が一致する。
- [ゲームの資料17](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#dendera/17) には印刷時の上下組を残す。本編では接合指示 a・b と上記の記載に従い、既存の図版画像（1300 × 953）の上段 (18,0,1198,425) を向かって左、下段 (19,477,1199,424) を右に置く。座標は左上 x,y と幅,高さ。刊本の見出しや接合指示を石面に転写せず、人物と文字の向き・配列、斜線で示された欠損を保つ。既存のテクスチャの空きに収めた。
- 前記の Cauville Colin（2025）§ 1 と照合し、3世紀までに成立し得る壁面に限定した。版の欠損が既にアッダーの訪問時にあったかは不明。壁高、実寸への換算、刃跡の断面、色、採光は演出上の仮定。原位置の記録図、壁内の位置が推定の図、[比較専用の図](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#karnak/3)を資料閲覧と本編の調査欄で日本語・英語の各表示に合わせて説明する。

### カルナク北側と室内の陰影

カルナク大列柱室の[セティ1世の戦闘浮彫](https://www.memphis.edu/hypostyle/reliefs_inscriptions/sety-i_war-scenes.php)がある北外壁脇で、従来は通路の外が黒く切れていた。歩行時に空と土の地面が続くようにし、低い土の段と遠方の囲壁を描いた。Digital Karnak, [Enclosures and Gates, Nectanebo I](https://digitalkarnak.ucsc.edu/enclosures-and-gates/) の周壁は厚さ約12 m、建設時の高さ約21 m。造営はアッダーの訪問より前。ゲームでは厚さ6.5マス、上端に起伏をつけた遠景とした。位置・残存高・土の段は推定で、発掘平面を復元したものではない。歩ける領域は広げていない。

供物の間では開口部に沿って床からまぐさへ、カルナクでは外から門の内側へ光が弱まる。室内27地図では既存の時刻・照明・動く灯火を使う。朝夕の暖色、夜の青い反射、内陣での減光は視認性を保つための演出で、特定の日の太陽方位や古代の照度の再現ではない。光源や画面全体の追加描画を増やさない。対象の内訳は[地図索引](egypt-map-index.md)を参照。

The two halves of Mariette I, pl. 34 meet over the entrance seen from inside room C. The upper half of the printed plate sits on the viewer’s left. The reader retains the printed layout. The setting of the north wall at Karnak and the changing light are estimates. The present condition of the stone cannot be inferred for Addā’s visit from a nineteenth-century facsimile.

### エドフ聖舟聖所の彩色復元図

`edfu_barque_sanctuary` の奥と右壁の二面は、調査資料に基づいて既にゲーム用に描き起こした色の復元図。碑文転写や実物写真とは別に「調べる」で復元図と表示する。閲覧画像はそのまま保持し、本編では二図のクリーム色の下地（sRGB 約241,223,179）を透過、発光を外し、石の目地と起伏が透ける薄い顔料と金色部分の反射を表現した。

- ヴュルツブルク大学 Horus Beḥedety Project とエジプト観光・考古省の修復調査。[2024年9月16日発表](https://www.uni-wuerzburg.de/en/news-and-events/news/detail/news/restoration-edfu/)冒頭の Martin Stadler 撮影の供物盆を持つナイル神、金箔の残る上部壁面の記述、末尾の造営・装飾年代（前237〜57年）。[同発表の転載1頁、Victoria Altmann-Wendling 撮影の王の襟飾り](https://phys.org/news/2024-09-temple-edfu-reveals-inscriptions-gold.pdf#page=1)も参照。3世紀の残存色・金箔の量・壁内位置・輝度は未確定。写真は比較に用い、ゲームには転載していない。
- Frank Müller-Römer, [*Horus von Edfu – Tempel und Mythos* (2012), « Barkensanktuar », Abb. 14](https://archiv.ub.uni-heidelberg.de/propylaeumdok/2065/1/Edfu%20Tempel%20%20Endfassung.pdf#page=11)。中央の安置台、奥のネクタネボ2世の神祠と天井からの限られた採光を照合。既設の台上面（高さ0.552）から舟底（0.85）までを台石と二本の受けでつないだ。受けの形・材質と舟の姿は演出上の推定。常時ここに舟が置かれたことや、3世紀に儀式が同様に行われたことは前提にしない。室内の平面、天井開口と神祠の再現は別途検討を要する。

The two Edfu panels remain colour studies in the journal. Only the in-game paint layer changes. The gilding, room lighting and supports beneath the portable barque are interpretive.
