# 写実表現 / Realism

`scripts/realism.py` が公開版の `mihr3d-engine.js` に当てる可逆の層です。原本は変わりません。

- 空：空の球を常にカメラに追従させます。以前は最後に見た大きな地図の位置に残り、小さな町の徒歩視点で空が黒くなっていました。
- 光：徒歩視点の屋外で、日光、空と地面の照り返し、遠景の霞を調整。夜は目の高さで道が読める明るさにします。カルナック列柱室の地図の第一中庭は屋外として照らします。
- 質感：壁と地面の細かな粒・雨筋・裾の汚れ、衣服のひだと織り、肌、葉の形、遠くの家の漆喰の色。
- 効果：模型のように見えるぼかしを徒歩視点で切り、周辺減光・にじみ・浮遊粒子を弱めます。

汚れ、ひだ、葉の形は一般的な演出で、特定の場所の史料に基づくものではありません。形状、平面、碑文、地図のデータは変えていません。

Weathering, cloth folds and leaf shapes are generic rendering, not evidence for a given place. Geometry, plans, wall texts and map data are unchanged.

描画時間は隔離ChromiumのSwiftShaderで変更前と同程度（3地点、中央値）。実機は未測定です。
