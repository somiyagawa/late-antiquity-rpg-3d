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

## 2026-12-20 夜　売り台の手元と通行人の接地

本編の同じ二街路で、既設の露店のうち次の16か所を調整した。数字は `alexandria_polis` の細分座標で、現地の店の所在地を示すものではない。

| 商い | カノーポス通り | 大港への道 |
|---|---|---|
| 陶器 | (423,400) (436,400) | (404,291) (410,311) |
| パピルス | (438,404) (446,400) | (410,301) |
| ガラス器 | — | (408,299) (410,303) (405,323) |
| ザクロ | (421,404) | — |
| 織物 | — | (404,293) (406,295) |
| 魚 | — | (410,291) (410,308) |
| 編み籠 | — | (410,316) |

出発点のすぐ南東で、商人が両端の巻いた無地のパピルスを胸の高さで広げるのを見られる。港へ向かう道では、瓶の胴と首を左右の手で支えて傾けたり、魚の載った盆を水平に近い姿勢で持ち上げたりする。前回の10店に作業台を加え、残る6店は商品も作り分けた。港側11店の日よけは前縁を上げ、横木の間で布をたるませた。

### 根拠と年代の限界

- 大プリニウス『博物誌』13.78–81、特に [13.81（Bostock・Riley訳、第3巻、13巻25章、p.191）](https://www.gutenberg.org/files/59131/59131-h/59131-h.htm)。1世紀に紙の斑点は目視でき、糊継ぎ部分の難点には書いて初めて分かるものもあったと記す。紙面を見直す演技の着想に限る。これで全ての瑕疵を見分けたとはしていない。
- [P.Oxy. I 116, l. 12](https://papyri.info/ddbdp/p.oxy%3B1%3B116)（2世紀、オクシュリュンコス、TM 28408）の ῥόας εἴκοσι πέντε はザクロ25個。私信の発送品目を参考にした。店での数量、収穫時期、産地や262年の当該街路への入荷は不明。
- ミシガン大学ケルシー博物館 [Investigating Color in Roman Egypt, Textile & Basketry Case Studies](https://sites.lsa.umich.edu/color-roman-egypt/textiles-baskets/)、KM 11567 の赤と黄の緯糸による帯、KM 3364 のヤシ葉の編みと赤・淡褐色・濃褐色の配色を参照。カラニス出土でともに2–4世紀。262年より遅い可能性があり、色と技法の比較に限定。籠の器形、布の使い方、日よけの縞や染料は当地で実証できない。
- ストラボン『地理誌』[16.2.25](https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:16.2.25/) はアレクサンドリアでのガラス職人の談話を伝える。安価な器の価格記事はローマの話。J. V. Spedding, [*‘To See a World in a Grain of Sand’: Glass from Nubia and the Ancient Mediterranean*](https://www.archaeopress.com/Archaeopress/DMS/05456CBB7C9E4B3C8A931451F38E441A/9781803274492-sample.pdf#page=34), Archaeopress, 2023, pp. 18–19 の往来と小売についての議論を参照。瓶の売り方と店の位置は推定。透過描画の増加を避け、青緑の器面に細い明色の反射を入れた。
- C. Adams, [“Natural Resources in Roman Egypt: Extraction, Transport, and Administration”](https://doi.org/10.2143/BASP.50.0.3206287), *BASP* 50 (2013), pp. 275–276, “Fish and Fishing”。鮮魚・保存魚と漁業史料の偏りを参照。魚種、保存法、水揚げ地点を特定せず、台に小魚を並べる様子は演出とした。

### 実装と残作業

売り台の奥端から商人の中心までの間隔を地図換算で約1.8 mから約0.50 mに縮めた。接客中の位置、持ち方、指の曲げ方、商品を戻す間隔、客の立ち位置は創作。匿名の群衆の表示数上限を保ち、至近の商人を優先した。売買機能や新しい会話は追加していない。地図の通行判定、馬車、保存、経路の乱数列は維持した。

`node scripts/test_alexandria_stride.cjs` で16人の両手の目標点と台の高さ、歩行5条件の靴底、爪先・踵、荷物を検査。直進を10・30・60 Hzで試し、片足の接地中は前後・左右の位置を固定した。着衣の全頂点や指先ごとの接触、折り返しの瞬間までは保証しない。次は港の荷運び人が向きを変える時の踏み替え、遠方の街区、実機でのフレーム時間を調べる。エジプトの他の訪問地・人物・会話の進捗は据え置き。

### 2027-01-02　カノーポス通りのザクロ売りと16店の応対

出発点から西へ8歩、南へ1歩、西へ3歩、南へ1歩、西へ4歩、北へ1歩、西へ1歩で (421,403) に着く。南にあるザクロの店の前で足を止める。間を人や荷車が横切ると、商品を台へ下ろし始める。通り過ぎてからそのまま待つと、再び両手で持ち上げる。16店で共通の演出で、通行人や荷車が必ず通るとは限らない。接触判定用の平面上の範囲を利用するため、人の身長や荷物の高さによる見通しの違いは表現していない。

- [P.Oxy. I 116、12行](https://papyri.info/editions/p.oxy/1/116) の ῥόας εἴκοσι πέντε と[年代・出土地](https://papyri.info/hgv/28408)を確認した。2世紀のオクシュリュンコスの手紙にある25個という記録から、3世紀のアレクサンドリアでの店の位置や販売単位は決められない。
- [ケルシー博物館 KM 3364](https://sites.lsa.umich.edu/color-roman-egypt/textiles-baskets/) は2〜4世紀のカラニスの籠の断片。ヤシ葉の編みと赤・淡褐色・濃褐色の配色を参考にした。籠の形と斜めの帯、実を下段7個と上段3個に分けた積み方は創作。実に残る[萼の裂片](https://www.botanybrisbane.com/plants/lythraceae/punica/punica-granatum/)は現生のザクロに倣い、上段の実で見えるようにした。

At (421,403), pause to face the pomegranate seller to the south. A passer-by or cart crossing the line to a stall interrupts its display. Wait for the view to clear to see the goods again. All sixteen stalls use footprints, so the response ignores the height of a person or load. The exchange is fictional.

The second-century Oxyrhynchos letter mentions 25 pomegranates. It cannot establish a shop location or unit of sale in third-century Alexandria. A basket fragment from Karanis (KM 3364, second to fourth centuries) informs the palm weave and colours. The shape, pattern and arrangement of seven fruits below three are conjectural. Modern fruit provides a comparison for the persistent calyx.

### 2027-01-02　港へ向かう道でガラス瓶の口を見る

(406,323) または (411,303) から西、(408,298) から南を向く。台の正面で待ち、商人が瓶を持ち上げてから連続移動で少し近づくと、胴と頸を支えたまま口がこちらへ約25度傾く。一歩引くと立て直す。人や荷車が間に入った場合も、台に置く前に傾きを戻す。瓶底の凹みの周囲に平らな接地面を設けた。反射は胴の曲面に沿う明色の面で近似した。実際の透過や屈折は計算しない。

- [メトロポリタン美術館 1980.211.2](https://www.metmuseum.org/art/collection/search/551172) はエジプトの紀元3世紀のガラス瓶で、ファイユーム出土の可能性がある。収蔵記録の22.2 × 17.8 cmから高さと幅の比を採り、底の凹みと同館が解説する日用ガラスの黄緑系の色を参考にした。現状の記録では写真を確認できず、頸、縁、器壁の断面は推定。人物に応じて大きさが変わる。内容物は決めていない。
- [ストラボン『地理誌』16.2.25](https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:16.2.25/) はアレクサンドリアで聞いたガラス職人の話を記す。物語より古く、262年のこの通りでの販売を裏づける資料ではない。店の位置、見せ方、傾ける角度はゲーム上の創作である。

Face west at (406,323) or (411,303), or south at (408,298). Wait until the seller lifts the flask and move closer to inspect the mouth. Back up to see it held upright. An interruption also rights the flask before it touches the counter. Highlights follow the curve of the body without simulating transmission or refraction.

The third-century Egyptian flask in The Met (1980.211.2), possibly from the Fayum, supplies the height-to-width ratio and recessed base. The museum discusses yellow-green household glass. The record had no image available for this check. The neck, rim and wall profile are conjectural, size varies with the figure and the contents are unspecified. Strabo records hearing glassworkers in Alexandria long before the story. Neither source attests these particular stalls or sales gestures in 262 CE.

### 2027-01-02　大港へ向かう道で織物を広げてもらう

(406,296) で北を向くと赤と濃紺の市松、(403,293) で東を向くと褐色の地に赤と黄の縞帯がある。正面で立ち止まり、商人が見本を上げたら、連続移動で台に寄る。両手が左右に開いてひだが浅くなり、見える幅が最大で約35％広がる。引くと布を寄せ、通行人に遮られると台に下ろす。ひだの斜面の長さを保つ簡略モデルで、糸ごとの伸縮や指先の接触は計算していない。

- ミシガン大学ケルシー博物館の[織物の調査記録](https://sites.lsa.umich.edu/color-roman-egypt/textiles-baskets/)を照合。KM 11567 は山羊毛の織物で、経糸を二本ずつ組にし、赤と黄の緯糸を交互に打ち込んだ帯がある。KM 22561 は羊毛の両面織（taqueté）。黒く見える部分には濃い藍色の糸が使われている。
- いずれもファイユームのカラニス出土で紀元2～4世紀。[同館の出土品・税簿の解説](https://exhibitions.kelsey.lsa.umich.edu/galleries/Exhibits/Karanis83/KaranisExcavation/TheRuralEconomy.html)には、カラニスの機織り職人や羊毛売りが登場する。両断片が262年のアレクサンドリアで流通した証拠はない。地色と文様を参考にし、柄の大きさ、布全体の形、露店の位置と応対はゲーム用に補った。

Face north at (406,296) for red and dark blue checks or east at (403,293) for red and yellow stripes on brown. Wait for the seller to lift the sample, then move closer. The folds flatten as the hands move apart, increasing the visible width by up to 35%. Step back to let the seller gather the cloth. A passer-by can interrupt the display. The model preserves the length across each fold but does not simulate individual yarns or fingertips.

The Kelsey Museum identifies paired warps and alternating red and yellow wefts on goat hair (KM 11567) and dark indigo rather than black in the wool taqueté checks (KM 22561). Both fragments come from Karanis in the Fayum and date to the second through fourth centuries CE. The Karanis tax rolls mention weavers and wool sellers. These records cannot establish the sale of either textile in Alexandria in 262. The enlarged patterns, shapes of the samples, shop locations and gestures are interpretive.

## 2027-01-02　大港への道で魚を近くから見る

(411,308) と (411,291) で西を向く。売り手が盆を持ち上げたら、連続移動で台にもう一歩寄る。売り手は盆を水平に保ったまま少し上げ、こちらへ差し出す。横に動けば盆ごと向きを変え、後ろへ引けば手元に戻す。人や荷車が間に入るといったん台に下ろす。売買や所持品の変更はない。

- C. Adams, [Natural Resources in Roman Egypt, Fish and Fishing](https://livrepository.liverpool.ac.uk/3004639/1/Natural_Resources_BASP_FINAL.pdf#page=15) は、パピルスに残る私信や会計記録に鮮魚と保存魚が見えることを述べる。
- [European Journal of Archaeology 26 (2023), p. 328 付近](https://doi.org/10.1017/eaa.2022.50) はエジプト沿岸にもボラ科が分布すると述べる。論文の出土資料はイスラーム期初期のカルメル海岸のもので、この市場の証拠には用いていない。
- [FAO の現生ボラ Mugil cephalus の記載](https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_flatheadgreymullet.htm) を参考に、青緑の背、銀白色の腹、体側の縦帯と二つの背びれを表現した。紀元262年のアレクサンドリアでの魚種・産地・保存状態は特定できない。三尾を互い違いに置く木の盆、帯の太さ、店の位置と商人の応対は演出。魚は盆に固定し、滑りは計算していない。

Face west at (411,308) or (411,291). Wait for the seller to lift the tray, then walk closer in continuous movement. The seller raises the level tray and extends it towards you. Sidestep to turn the display or back away to let the seller draw it in. A passer-by or cart can interrupt the display.

Adams discusses fresh and preserved fish in Roman Egyptian letters and accounts. The Carmel study is used only for the distribution of grey mullets along the Egyptian coast. Its early Islamic finds do not document Roman Alexandria. The blue-green back, silvery belly, stripes and two dorsal fins follow the FAO description of a modern flathead grey mullet. Species, origin and preservation in Alexandria in 262 CE are uncertain. The three alternating fish, enlarged markings, tray, stalls and gestures are interpretive. The fish do not slide on the tray.

## 2027-01-02　籠店で瓶の仕切りを見る

大港へ向かう途中、(411,316) で西を向く。売り手が籠を持ち上げたら、連続移動で台に近寄る。売り手が両手で籠の口をこちらに傾ける。明るい二本の縁が見えたら、その間と両脇の三つの区画を見比べてみよう。左右に動くと籠の向きが変わり、下がると口が上を向く。通行人や荷車が間に入ると、籠を起こしてから下ろす。売買や持ち物の変更はない。

- [メトロポリタン美術館 12.182.79a](https://www.metmuseum.org/art/collection/search/551146) は中エジプトのマガーガ出土、紀元2〜3世紀の編み籠。高さ21、幅30、奥行11.5 cm。二つの把手のある瓶が二本、区画にぴったり収まっていた。もう一本は小さすぎ、同館は元の組み合わせではなかった可能性を指摘する。上からかぶせる編み蓋もあった。
- [正面](https://collectionapi.metmuseum.org/api/collection/v1/iiif/551146/2193981/main-image)の幅広い斜めの帯と細かい編み目、[上面](https://collectionapi.metmuseum.org/api/collection/v1/iiif/551146/2194063/main-image)の丸い両端と横仕切りを参照。外寸の比を保ち、仕切りを見せるために蓋と瓶を省いた。編み目の大きさ、色、仕切りの厚さは表示用に調整した。紀元262年のアレクサンドリアで同型の籠が売られたかは分からない。店の場所、見せ方、角度は創作。

Face west at (411,316) on the way to the Great Harbour. Wait for the seller to lift the basket, then approach the counter in continuous movement. Look for two pale partition edges and the three spaces they divide. Sidestep to change the angle, or step back to let the seller turn the opening upwards. The seller rights the basket before lowering it when someone passes between you.

The Met dates basket 12.182.79a from Maghagha in Middle Egypt to the second or third century CE. Two twin-handled bottles fitted the compartments. A third was too small and may have belonged elsewhere. The model follows the 21 × 30 × 11.5 cm height, width and depth ratios and the museum photographs of the alternating bindings, rounded ends and partitions. The lid and bottles are omitted for inspection. Weave scale, colours and divider thickness are simplified. Neither the sale of this type in Alexandria in 262 nor the shop location and handling are documented.

## 2027-01-02　陶器店で鉢の内側と高台を見比べる

開始地点からは (436,401) で北を向く。店員が鉢を持ち上げたら、連続移動で台に近づくと内側が見える。そのまま左右どちらかに半歩ずれると、手の間で鉢を向こうに傾けて高台を見せる。一歩下がると水平に戻す。ここで見えるのは胴の下半に化粧土を掛けない鉢。(423,401) で北を向くと、胴に二列のルレット文がある鉢と比較できる。港へ向かう途中でも (411,311) で西を向くと二列の文様、(403,291) で東を向くと素地の色が見える。

- **出土例**　G. Majcherek [コーム・エル＝ディッカ発掘報告](https://bibliotekanauki.pl/articles/1728959.pdf#page=11)（PAM 24/1、図8.3）は排水路から出たキプロス産シギッラータ P40 型鉢のエジプト製模倣品を記載する。周辺で年代を定められる遺物の多くは紀元2～3世紀。
- **比較資料**　同遺跡の[キプロス産資料の目録](https://www.academia.edu/17009436/Cypriot_Sigillata_from_Kom_el_Dikka_Excavations_in_Alexandria_Found_Before_1986)7番（口径18 cm、下胴部に化粧土なし）と8番（約19 cm、淡いつや消しの化粧土と二列の回転印文）を仕上げの参考にした。外側に折り返す口縁は別地域の [Ashkelon 2](https://static.squarespace.com/static/511ab908e4b0343281bc021c/511ab992e4b0c532a1f1d4a6/511ab992e4b0c532a1f1d4ad/1313583751667/Ashkelon_2.pdf#page=53) p.39 の P40 型と比較した。
- **復元**　紀元262年に両種が店頭に並んだか、模倣品も同じ表面処理だったかは不明。口径比を保ちつつ拡大し、高台、深さ、配色は推定した。刻みを明暗で表し、店舗の配置と店員の動作はゲーム用に構成した。

Face north at (436,401) for the bare lower body or (423,401) for two bands of rouletting. On the harbour route, face west at (411,311) for the bands or east at (403,291) for the bare clay. Let the seller lift the bowl. Move closer in continuous mode to see inside, then sidestep to see the foot. Step back to level the bowl.

Majcherek records Egyptian imitations of Cypriot Sigillata P40 in a sewer at Kom el-Dikka. Most datable finds in the area belong to the second and third centuries CE. The two finishes follow separate Cypriot comparanda from the site, catalogue nos. 7 and 8. The folded rim draws on the P40 description from Ashkelon. Neither the exact finish of Egyptian copies nor sale of these two variants in Alexandria in 262 is established. The bowls preserve the approximate 18 to 19 rim diameter ratio at enlarged scale. Depth, ring feet, colours, light and dark marks representing impressions, stall locations and handling are illustrative.

## 2027-01-02　パピルス店で紙面を見比べる

開始地点から東へ一歩、南へ一歩進み、(438,403) から南を向く。立ち止まると商人が胸の高さに見本を上げる。連続移動で台に寄ると、両手の間隔が広がって横の繊維が見える。一歩引くと両端を巻き戻す。(446,401) から北、港への道の (411,301) から西でも試せる。通行人が間を横切ると、紙を寄せてから台に下ろす。

- [ミシガン大学 P.Mich. inv. 2](https://apps.lib.umich.edu/files/collections/papyrus/exhibits/writing/homer_roll.html) は2世紀の『イリアス』第18歌。複数の欄のうち、読んでいない部分を左右に巻く扱い方を参照した。[P.Oxy. LVII 3900](https://papyri.info/current/62911) は3世紀のエジプトで書かれ、オクシュリュンコスから出土したトゥキュディデスの巻物。
- [メトロポリタン美術館の製法解説](https://www.metmuseum.org/essays/papyrus-making-in-egypt) に従い、内側に横、外側に縦の繊維を示した。帯の色差と紙の厚さは誇張した。無地の見本、店の位置、両手を同時に開く動作は創作で、紀元262年のアレクサンドリアの販売方法は不明。巻き径の微小な変化は省いた。

From the start, take one step east and one south, then face south at (438,403). Pause for the seller to lift a sample to chest height. Approach in continuous movement to expose more of the horizontal fibres. Step back to see the ends wound in. A passer-by interrupts the display. Also try facing north at (446,401) or west at (411,301).

The University of Michigan describes how a reader could keep unused columns rolled up on either side of a second-century Iliad. P.Oxy. LVII 3900 attests a third-century Egyptian roll from Oxyrhynchus. The fibre directions follow the Met’s description of the inside and outside of a roll. The bands and thickness are exaggerated and the rolled diameter is held constant. The blank sample, stalls and two-handed sales gesture are speculative for Alexandria in 262 CE.

### 2027-01-02　ザクロの籠を左右から見る

カノーポス通りの (421,403) で南を向き、売り手が籠を上げるまで待つ。連続移動で台に近づくと籠を少し高く差し出す。台に沿って左右へ動くと片腕を引き、籠を傾けずに回す。実に残る萼と、片側の赤みが見える。一歩引けば胸元に戻す。

- [P.Oxy. I 116.12](https://papyri.info/ddbdp/p.oxy;1;116) は[2世紀のオクシュリュンコス](https://papyri.info/hgv/28408)でザクロに言及する手紙。[カラニスの籠片 KM 3364](https://sites.lsa.umich.edu/color-roman-egypt/textiles-baskets/)（2〜4世紀）の斜めの赤・褐色の編み地に淡色の長方形が重なる意匠を小さく簡略化した。籠片の用途がザクロの販売だったかは不明。
- [Pekmezci & Erkan, “Pomegranate”, p. 500](https://smfarm.cfans.umn.edu/sites/smfarm.cfans.umn.edu/files/2021-03/CommercialStorageHndbk66.pdf#page=511) は現生果の萼と果皮の色の比較に用いた。262年のアレクサンドリアの品種は特定できない。実の数、配色、店と売り手の動きは創作。

Face south at (421,403) on Canopic Street. Wait for the seller to lift the basket, then approach in continuous mode. Sidestep along the counter to see the calyces and the blush on the fruit. The seller draws one arm back to turn the load while keeping it level. Step back to end the close view.

P.Oxy. I 116.12 mentions pomegranates at second-century Oxyrhynchos. The pale nested rectangles over red and brown diagonal plaits simplify a pattern on KM 3364, a second- to fourth-century basket fragment from Karanis. Its use for selling fruit is unknown. Pekmezci and Erkan describe the calyx and rind of modern fruit. The cultivar in Alexandria in 262 CE is unknown. The number and colouring of the fruit, the stall and the handling are imagined.

### 2027-01-02　店を向く、背を向ける

カノーポス通りの (421,403) から南のザクロ売りを向いて待つ。見本が上がったら台に沿って横に動き、次に通りへ引き返す。売り手は籠を台まで下ろし、すぐには持ち上げない。向き直って立ち止まると再び見せる。16店とも主人公の体の向きに反応する。カメラだけ回したときや、一瞬振り向いたときは中断しない。

[G. Majcherek によるコム・エル＝ディッカ2018年調査報告](https://pamjournal.publisherspanel.com/article/136877/null) は、アレクサンドリアの2〜3世紀の建物に住居と商業の機能が併存した可能性を指摘し、通りに開く店舗を報告している。これを街路から店に近づく場面の参考にした。ゲーム内の店と遺構の位置関係、売り手が客の向きで応対を変える所作や間の取り方は創作。紀元262年の接客習慣を伝える資料ではない。

Face south at (421,403) and wait for the pomegranate seller to lift the basket. Move sideways along the counter, then turn back towards the street. The seller lowers the basket and lets it rest. Turn towards the stall and pause for another look. All sixteen sellers respond to the character’s body orientation. Turning the camera alone or pivoting briefly leaves the display uninterrupted.

G. Majcherek, [Alexandria Kom el-Dikka. Excavations and preservation work in the 2018 season](https://doi.org/10.31338/uw.2083-537X.pam28.2.02), reports shops opening onto the street in a second- to third-century Alexandrian building that may have combined domestic and commercial uses. This informs the approach from the street. The locations, gestures and timing are speculative for 262 CE.

### 2027-01-02　ガラス瓶の底を確かめる

港へ向かう道の (406,323)・(411,303) から西、または (408,298) から南を向く。売り手が瓶を上げたら、連続移動で台に近づく。正面から口を見たあと、台に沿って左右どちらかへ少し移動して止まると、売り手は胴と頸を支えたまま底をこちらへ向ける。中央のくぼみと、その周りで台に接する明るい輪を見比べられる。正面に戻ると再び口が見える。

[メトロポリタン美術館 1980.211.2](https://www.metmuseum.org/art/collection/search/551172) で確認できるのは、エジプトの3世紀の作例に底のくぼみがあること。ファイユーム出土の可能性があり、アレクサンドリア出土とはいえない。[ストラボン『地理誌』16.2.25](https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:16.2.25/) は当地のガラス職人の話を伝えるが、時代が早い。くぼみの深さ、接地部の幅と明暗は推定で、空の見本を傾ける所作は観察のための演出である。

Face west at (406,323) or (411,303), or south at (408,298) on the harbour road. Approach in continuous mode once the flask is raised. Inspect the mouth, then move a little to either side along the counter and pause. The seller supports the body and neck while showing the underside. Look for the depression inside the pale ring that rests on the counter. Return to the centre to see the mouth again.

The Met records an indented base for the third-century Egyptian flask 1980.211.2, possibly from the Fayum. Its provenance cannot be assigned to Alexandria. Strabo, Geography 16.2.25, reports a much earlier conversation with Alexandrian glassworkers. The depth of the recess, width of the bearing surface and shading are reconstructed. Turning an empty sample is an invented way to examine the form.

### 2027-01-02　店先を人が横切るとき

港へ向かう道の (406,323) から西のガラス店を向き、台まで一歩のところで待つ。瓶が上がった後、間を人がさっと横切ると、売り手は両手を胸元に引き、視線を手元に落とす。前が空けば持ち上げ直さずに見せる。客が立ち去ったり、荷車が間に入ったり、遮りが長引いたりすると台へ下ろす。16店に共通する動作で、台に身を寄せて品物を調べているときは、遮られるとすぐに下ろし始める。

[ストラボン『地理誌』17.1.8](https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:17.1.8/) はアレクサンドリアに騎馬や車の通れる街路があったと記す。これは物語より古い記述。[G. Majcherek のコム・エル＝ディッカ2018年調査](https://pamjournal.publisherspanel.com/article/136877/null) では2〜3世紀の建物で街路に面して開く店が確認された。両者を街路と商いが接する場面の参考にした。紀元262年にこの場所でガラスが売られたかは不明。人の通り方と売り手の所作、短い通過を見分ける0.34秒はゲームの演出。

Face west at (406,323) on the harbour road and wait one step from the glass counter. Once the flask is up, a passer-by briefly crossing your view makes the seller draw both hands towards the chest and look down. The display resumes without another lift. Leaving, a passing wagon or a longer obstruction prompts the seller to put the sample down. This applies at all sixteen stalls. During close inspection any obstruction triggers immediate withdrawal.

Strabo, Geography 17.1.8, describes Alexandrian streets suitable for riders and wheeled traffic, well before the story. G. Majcherek’s report on the 2018 Kom el-Dikka season identifies shops opening onto the street in a second- to third-century building. These sources inform the street setting. The glass stall here in 262 CE, the traffic, the gestures and the 0.34-second pause threshold are speculative.

### 2027-01-02　織物の端を見せてもらう

大港への道で、(403,293) から東の縞帯、または (406,296) から北の市松の店に向く。台に近づき、左右どちらかに少しずれて止まると、商人がこちらに近い端を高く掲げる。正面に戻れば両手がそろう。布は手の動きに少し遅れて垂れる。手と裾の動きは簡略化した演出で、当時の売り方は不明。

[ケルシー博物館の調査](https://sites.lsa.umich.edu/color-roman-egypt/textiles-baskets/)によると、カラニス出土の山羊毛布片 KM 11567 の帯には赤と黄の緯糸が交互に打ち込まれ、赤には茜が使われた。ひだの両斜面に二色が見えるようにした。羊毛の KM 22561 は赤と深い藍の市松。どちらも2～4世紀の比較資料で、アレクサンドリアの店での取り扱い、縞の幅、ひだの数は推定。糸の構造や市松の裏面の配色までは再現していない。

Face east at (403,293) for stripes or north at (406,296) for checks. Approach the counter and pause to either side. The seller raises the nearer edge. Return to the centre to level the hands. The hem follows with a slight delay. The motion is a simplified interpretation of gravity and an imagined exchange.

The Kelsey Museum identifies alternating yellow and madder-red wefts in the band of goat hair fragment KM 11567. Both colours now appear on each slope of a pleat. Wool fragment KM 22561 informs the red and deep indigo checks. These second- to fourth-century parallels come from Karanis. Sale in Alexandria, stripe width and pleating are conjectural. The model omits individual yarns and the colour reversal on the back of the checks.
