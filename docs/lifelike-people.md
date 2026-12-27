# 人物の写実化 / Lifelike people

`scripts/lifelike_people.py` と `lifelike_*.js` `lifelike_face.glsl` が、公開版の `mihr3d-engine.js` に写実表現の層の後で当てる可逆の層です。原本は変わりません。

- 顔：目・まぶた・眉・唇・鼻孔を頂点の色でなく画素ごとに描きます。座標は変形前の顔面座標なので、会話で口やまぶたが動いてもずれません。まばたきは `mhG.w` で閉じます。
- 髪とひげ：直毛は筋、巻き毛は房として描き、生え際を毛の形で終えます。
- 形：頭頂、鼻、口、耳、首とうなじ、肩の傾き、襟、帯、腿、足の指を直しました。帯や腿が衣から突き出る不具合も含みます。
- 布：ベールを一枚の連続した布にし、円形・方形の文様を同心の輪で描きます。`alexandria_light` の布の横縞と、頭部への誤適用を除きました。
- `mhF.w` は 0=手足、1=布その他（属性なしの既定値）、2=直毛の頭、3=巻き毛の頭、4=髪だけの部品。

衣装の種類・色・文様の選択は変えていません。顔立ち、毛流れ、ひだは一般的な演出で、実在の人物の肖像ではありません。

Dress, colours and ornament choices are unchanged. Faces, hair and folds are generic rendering, not portraits of historical persons.

描画時間（隔離ChromiumのSwiftShader、中央値、ms）：アレクサンドリア 1119→1184、ケリス 445→481、メンフィス 447→442。実機は未測定です。
