# 神殿の壁画とヒエログリフ

テーベ西岸のメディネト・ハブ、ラメセウム、王家の谷、王妃の谷、貴族墓地については[六つの壁面資料と本編での位置](thebes-walls.md)を参照。

公開版の WebGL 画面では、デンデラのハトホル神殿に入って入口側を振り返ると、ハトホル柱の間の障壁に王と神々の場面が見える。中央通路から神殿の奥へ進むと、顕現の間・供物の間・九柱神の間・至聖所の壁面に、各室で記録された浮彫と銘文がある。カルナクでは大列柱室の北側の通路（地図の左側）から外壁に向くと、戦車と戦いの場面が見える。壁の前で「調べる」と、従来どおり図版と出典を拡大して確認できる。

<a id="ld68"></a>

## 碑文を読む（公開版、2026-12-18）

[写真・図版の閲覧画面](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#dream)には、初版で17項目54点を収録。各画像の撮影者または刊行元、掲載図版、出典リンクを表示する。既存資料には部分図・縮小写真が含まれる。遺跡単位の参考写真は、個々の壁面の位置や古代の彩色を保証しない。図版上で反転・欠落・省略がありうる。メディネト・ハブの一部に残る略図は釈読に用いず、見学画面から ISACP 1 または OIP 51 の該当図を開く。

ギザのトトメス4世「夢の碑」には C. R. Lepsius, *Denkmäler aus Aegypten und Aethiopien*, Abt. III, Bl. 68 を使用。[ULB Halle の全紙 JPEG](https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt3/band5/image/03050680.jpg) を変更せず収録。1517 × 2004 px、SHA-256 `782dc4945fb5d46ed495b38f4445e20a799b43dcd1ea8b9788a6a3d9a1b3ab32`。閲覧時は全紙から上段、王名枠、本文の上下を拡大できる。3D 模型では左上 (126,132) から 1275 × 1540 px の線を縦横比・方向を保って投影し、版面の見出しと下方の縮尺図を除く。石の色、線の濃さ、光の当たり方は演出。19世紀の記録を西暦3世紀の残存状況と同一視しない。

一般的な奉献文を余白に反復する処理や、典拠が定まらない壁への王名の自動挿入を抑制した。全遺跡の一字ごとの校合は未完。野営記録からの資料閲覧は移動とセーブに影響しない。

The reader shows the complete Halle scan of LD III 68. Only the ancient scene and text as recorded in the published drawing are projected onto the east face. The missing lower area remains blank. The light, colour and state of preservation in the third century are uncertain. Other records include cropped plates and modern photographs. Consult the linked editions for schematic panels.

## 史料と配置

デンデラの典拠は Auguste Mariette, *Dendérah. Description générale du grand temple*, Planches I（Paris, 1870）。左右は入室する人から見た方向で示す。カルナクは *Description de l’Égypte*, Antiquités, vol. III（Paris, 1812）。[図版の記録と参照ページ](../tools/plates/walls-built.json)および[前室の記録](../tools/plates/mariette-records.json)に対応する、ハイデルベルク大学図書館のデジタル画像に由来する既存の切り抜きを使う。

| 場所 | 図版 | 壁に表示する部分 |
| --- | --- | --- |
| デンデラ A 大前室 | 9–13 | 右の三つの障壁の内側、そこから続く側壁、左の最初の障壁 |
| B 顕現の間 | 20–22 | 入口の両側と右壁。第25〜28図は原刊行時に向きが逆になっているため除外 |
| C 供物の間 | 30–32 | 入口右側の二段と、奥の扉の左右の第二段 |
| D 九柱神の間 | 38 a・b | 至聖所の扉の両脇の腰部。左右を分けて表示 |
| E 至聖所 | 40–45 | 奥の壁と左右の壁。第42図の a と b は別の壁に属する |
| カルナク 大列柱室 | 38 図2、40 図5・6 | 北を向く外壁。第40図の上部に集成された別の断片は除外 |

図版に含まれる人物・神々・文字の向きと縦横比を保った。記録図を壁面に合わせて縮尺を調整し、印刷紙の色を除いて、石の色と目地が見えるようにした。第42図のように編者が並べた場面は対応する壁に分けた。記録図の欠損に文字を補わず、場所のわからない場面をほかの壁に繰り返さない。ルクソールの各場面やカルナクの第32図などは引き続き資料として閲覧できる。

平面図を1マス1.85 mに丸め、室内を見渡せるように壁と障壁を低くしたゲーム内の建築に合わせた。各図の寸法、壁の中での細かな位置、カルナクの各場面の相互配置、線の色と彫りの深さは表示上の推定である。公刊図版に記録された姿から3世紀当時の保存状態や彩色までは判定できない。

## 描画と検証

- [描画処理](../scripts/landscape.js)の `MH_RECORDED_WALLS` が向き、範囲、切り抜きを保持する。座標は実際の壁の三角形に与える。建築本体の遮蔽処理・陰影・衝突判定を使う。大前室の障壁は平面図の `|` の位置に限り、中央の出入口を空ける。
- 画像は当該の神殿に入ったときだけ、既存の資料 ID から順に読み込む。別の場所へ移ったら読み込みを中止し、テクスチャと専用マテリアルを解放する。元の画像と資料閲覧機能には変更を加えない。
- [公開版のビルド](../scripts/build_release.py)と[景観の変換](../scripts/landscape.py)で反映する。保存用の単一 HTML はそのまま保持する。
- リポジトリのルートで `node --max-old-space-size=256 scripts/test_temple_walls.cjs` を実行すると、出典画像の SHA-256、各壁の向き・表示範囲、アトラスの重複、退室時の読み込み中止を検査できる。
