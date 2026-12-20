# アレクサンドリアの街路と商い　紀元後262年ごろ

2026-12-20。本編のアッダーの到着時期は `game.js` の導入と `narrative-era.js` に従う。以下はゲーム内の配置。262年という年もアッダーのこの道順も物語上の設定である。

## 本編での確認

- `alexandria_polis` の出発点 (437,402) では西を向く。北側 (436,400) に壺、南側 (438,404) にパピルスの露店。十字路の通路を空け、柱の根元に陰をつけた。路肩に欠けた敷石を残し、中央は二重だった目地を一層に整理した。
- 西へ進み (407,402) 付近で北へ曲がる。書物商へ向かう途中、(406,375) 付近から西を見ると、段のある玄関、二室ずつの店、奥の棚、戸板と日よけが並ぶ。大港へ進むとガラス器の売り台もある。
- 本編の40 m区画で大通り沿い11、港への道沿い17。長屋9区画は各3棟、ほかは各2棟。既存の扉、神域・ムセイオンなどの記念建造物、庭と空地を除外。店先は道から内部が見える背景で、室内マップや新しい出入口は設けていない。品物は既存の露店のうち壺・パピルス・ガラスの10か所で造形を更新。
- 匿名の通行人のチュニックの色を個別に調整し、手ぶらで立ち話をする人に間欠的な腕の動きとうなずきを加えた。物語の会話、進行、荷車、衝突、セーブには変更なし。次の課題は遠方の単調な街区、露店の残る品目、商人が商品に手を伸ばす動作、実機での速度と細い影の確認。
- WebGL 2の本編では街区のメッシュにまとめ、日よけの布だけを頂点処理で揺らす。旧WebGLとCPU軽量表示では従来の小部屋用範囲を外れた地面が欠落していたため、歩行座標を基準に周囲の街路、建物、波止場と船を簡略描画する。見学画面の負荷や画像を本編の性能指標には用いない。

## 実証範囲と推定

1. G. Majcherek, [Alexandria. Excavations at Kom el-Dikka 1995](https://www.pcma.uw.edu.pl/wp-content/uploads/pam/PAM_1995_VII/374.pdf#page=3), *Polish Archaeology in the Mediterranean* VII, 1996, pp. 13–18, fig. 1, Phase I（[本文](https://www.academia.edu/67453068/Alexandria_Excavations_at_Kom_El_Dikka_1995)）。1世紀に建てられたFA住宅。南西の9・10室は約2.30 × 3.35 m、脇道から独立して入る。店舗という比定は発掘者の推定。中庭、階段、厚さ0.50 mを超える外壁、石灰岩の舗装が参考になる。大きな損壊は3世紀後半とされ、262年の個別の残存状況は不明。初期の形式を採用し、後期の貯水槽や浴場の景観を遡らせなかった。脇道約5 mの所見は大通り全体の実測値には使っていない。
2. G. Majcherek, [Streets and houses of Roman Alexandria revisited](https://doi.org/10.15184/aqy.2020.242), *Antiquity* 95 (379), 2021, e4, figs. 3–5 と建築装飾の記述。階段状の玄関、方形の持送りのある軒、中庭を参考にした。室内壁の単色腰壁を屋外にも応用した点は推測。敷地分割、階数、木戸、日よけ、屋上の階段室、外壁の塗り分け、埃と荷車による摩耗、衣の色と身振りは演出である。発掘地点を港の街路と同一視しない。
3. University of Southampton, *Roman Amphorae: a digital resource*, [Amphore Égyptienne Bitronconique 3](https://archaeologydataservice.ac.uk/archives/view/amphora_ahrb_2005/details.cfm?id=318), Description, Date Range, Distribution, updated 2014. アレクサンドリアにも流通し、3世紀を含む。小さな把手一対、口縁、下端の突起と平滑な胴の例を採用。木枠で支える陳列方法は推定。
4. British Library, [Papyrus 742](https://searcharchives.bl.uk/catalog/040-002105130), P.Oxy. I 20, Recto, Extent. 2世紀の巻物の欄高177 mmと上下余白45・58 mmから、この例に合わせた巻高を28 cmとした。市販の規格や籠の使用を証明するものではない。本文は複製していない。
5. Metropolitan Museum of Art, [1980.211.2, Flask with indented base](https://www.metmuseum.org/art/collection/search/551172), Object Information. 出土地はファイユームの可能性、3世紀、22.2 × 17.8 cm。器の規模、丸い胴と黄緑系のガラスを参照。3世紀内の厳密な製作年も当地の販売例も不明。吹きガラス自体は以前から存在し、ここでは色と輪郭で示す。

## 再検査

`node scripts/test_alexandria_shopfronts.cjs` は四方位、部屋寸法、庇と商品の範囲、頂点の有限性を確認する。`node scripts/test_alexandria_compat.cjs` は通常視点・広角・岸辺と再入場時の地面更新を確認する。街路と荷車の試験は `scripts/test_alexandria_streets.cjs`、保存・会話・帰路は `scripts/test_alexandria_links.cjs` と `scripts/test_field_routes.cjs` にある。
