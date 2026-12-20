# アレクサンドリアの街路 / Streets of Alexandria

WebGL 2 の「徒歩視点」で市街に入ると、最初の視点はカノーポス通りの先を向きます。WASD または矢印を組み合わせて斜めに移動できます。画面をドラッグすると進行方向を変えられます。Shift で走り、F で近くの人物や物を調べます。

- **J　地図・依頼**　地図の任意の地点を押すと、近くの通行可能な街路まで金色の矢印が案内します。水域の中央など近くに道がない地点には案内できません。地図を開いている間は依頼の時計が止まります。
- **R　荷車**　十分な広さがある場所でロバの荷車に乗り降りします。W で加速、S で制動・後退、A と D で左右に曲がります。狭い曲がり角では速度を落としてください。
- **V　視点切替**　継続モードでは、徒歩視点を離れると街の依頼を一時停止し、戻った地点から道順を引き直します。
- **大港の急使**　書物商の近くで巻物を受け取り、大港の波止場へ届けます。報酬 35。
- **消えた積荷**　ガラス工房で荷物を手に入れると追跡が始まります。赤い印を避け、建物の陰で視界を6秒間切ってから港の居酒屋へ向かいます。報酬 65。
- **大通りの荷車競走**　荷車でパン屋、パネイオン、ラコティス、カノーポス通りの順に通過します。報酬 90。25 で自分の荷車の色を変更できます。

## Play

Open the city in WebGL 2 walk view. Move with WASD or arrow keys, combine directions for diagonal travel, drag to look, hold Shift to run and press F to interact. Press J to select a point on the street map or accept a job. Follow the gold road markers. R calls or dismisses the donkey cart where there is room. W accelerates, S brakes and reverses, and A/D steer. V restores the previous view. In persistent mode, leaving the city or turning off walk view suspends the active job. The job board pauses the clock.

Harbour Express pays 35 for a scroll delivery via the bookseller to the quay. Lost Cargo pays 65 for collecting goods at the glassworks, escaping sight for six seconds, then reaching the harbour tavern. Avenue Circuit pays 90 for driving past the bakery, Paneion and Rhakotis to Canopic Street. Repainting costs 25. Rewards and personal best times are included in story saves.

## 継続モード / Persistent mode

「旅の手帳」→「セーブデータ」の「継続モード」は初期設定でオンです。仲間を選んで旅を始めた後は、同じブラウザで同じ公開先を開くと自動で再開します。タイトルに戻る操作を選んだ場合はタイトルが開きます。「今すぐ保存」も使えます。

現在地と物語のほか、徒歩視点の向きと距離、市街の目的地、配達の段階と残り時間、追跡、荷車の向きと乗車状態を保存します。荷車は再開時に停車し、幅の足りない場所では徒歩に戻ります。ゲームを閉じた間は依頼の時計も止まります。街の通行人や動物の動きは再開時に描き直されます。オフにすると、次回はタイトルから始まり、物語の自動保存は続きますが、途中の依頼とカメラは復元されません。

Vercel 版と GitHub Pages 版の保存先は別です。別の公開先や端末に移るときは、セーブデータの書き出しと読み込みを使ってください。

The save panel in the journey journal includes **Persistent mode** (on by default) and **Save now**. After choosing a companion, opening the game on the same site and browser resumes the journey unless you returned to the title. This includes your walking camera, destination, delivery stage, timer, chase and cart. The cart starts at rest and requires enough road space. Job timers stop while the game is closed. Street traffic and animals are recreated. Switching this setting off keeps story autosaves but starts at the title without restoring unfinished jobs or camera angles. Export and import saves to change devices, browsers or sites. Vercel and GitHub Pages have independent storage.

## Scope and interpretation

The city grid, existing named sites, sources and story chronology remain those of the historical game. Cart construction, market goods, planters, exact stall positions, synthetic sounds, moving traffic and the three jobs are fictional designs. Distances use the plan's nominal eight metres per cell. Movement speed, rewards and countdowns are gameplay conventions. The purse uses abstract points. No historical currency, race, pursuit, workshop transaction or specific street furnishing is asserted.

## Street-level materials and lighting

The hosted WebGL 2 field adds recessed-looking windows, raised sills, shop shutters, counters, palm leaflets and painted fringes near the central avenue and harbour approach. Paving meets the soles at 0.065 game units, the slab top after the fivefold scale. The street lamps brighten nearby surfaces at night. Only three nearby oil lamps can cast light at once. The lamps, gulls, cargo and mooring lines belong to the walk-view scenery.

The ship uses the existing grain vessel's hull, deck and painted panels. Cabin fittings, shade, extra rigging, railings, ropes and their colours are visual interpretations. The sea uses distance-filtered ripples, sky colour and a local darkening near the moored hull. Near the quays a reduced-resolution planar pass reflects the fleet, including its rigging and sails, with ripple distortion. It shares the boat meshes and skips the city geometry. Two additional coasters follow a short harbour circuit. The painted friezes, hanging cloth, balconies and sailing routes are conjectural. Faces and folds vary with the existing character seed. None of these artistic choices establishes the appearance of a particular inhabitant, house or ship.

The most useful checks are the stalls around (432, 401) by day and night, the grain ship at (406, 282), and a view across the harbour towards the west at dusk. Drag and zoom while moving and check the footing, ropes, water and horizon. The previous city grid, period, texts and routes are unchanged.

At the Mouseion-side booksellers' corner (about 407,352), the existing fictional apprentice now cradles three closed papyrus rolls instead of the generic bound-book prop. Blank hanging title tags and a low roll rack make his task of locating stock visible. One hand remains free for speech, and the close camera keeps the speaker, gesture and rolls above the Japanese or English dialogue panel. The rack, individual, stock and exact corner are reconstruction; no title or ancient shop sign is invented.

## Returning to Alexandria

The hosted field resolves the original Alexandria, Great Harbour, Brucheion and book market entries onto one street grid. The original boards remain the source of conversation and discovery IDs. Their thirteen people and fourteen records retain those IDs on the streets. Exits from the inn, letter house, lighthouse and ship now lead back near their street entrances. Individual rooms, sanctuaries, lighthouse approaches and voyages still have their own maps. The city exit menu offers four directional routes plus the voyage to Maiuma. The local plan only draws tiles in the camera viewport.

Zoom and landmark inspection temporarily leave walk view. Entering the next area resumes a previously active walk camera. Reset restores walking. The V key still saves an explicit preference. Switching to the plan and back does not overwrite it.

## Maintenance

The hosted build adds `scripts/alexandria.py` after the walk-view edits and then applies `scripts/alexandria_visual.py` and `scripts/alexandria_links.py`. Run `node scripts/test_alexandria_links.cjs` for the street projection and return paths. Restoration undoes these layers in reverse order. Run `node scripts/test_alexandria_visual.cjs` to check the generated ship geometry, material injection, light reset and floor height. `scripts/alexandria_streets.js` owns movement, pathfinding, traffic and local records. `scripts/alexandria_traffic.js` runs inside the renderer and reuses the articulated donkey model. The manual controls retain continuous coordinates while updating the story's grid coordinates. Story routing and doorway checks still use the original addresses.

Run `node scripts/test_alexandria_streets.cjs` for the movement, route and job tests. For a complete street check, pass a JSON export of the runtime city's grid, npcs and furniture arrays with x and y coordinates. The test also runs with its small obstruction case and an open synthetic city. Other checks are `node scripts/test_open_world.cjs`, `node scripts/test_temple_walls.cjs` and `node scripts/test_landscape.cjs`.

## 2026-12-18　エンポリオンの船積み / Loading at the Emporion

本編 WebGL 2 の徒歩視点で J → 大港の波止場（407,287）へ。さらに北へ進み、（406,280）から北西に船腹を見る。岸の壺と穀袋の間から、船縁の開口を通って甲板の量器までを一続きにした。船には乗り移れない。見学ページの大港と荷担ぎは別の構図で、この往復は本編に限る。

- 地誌の根拠はストラボン『地理誌』[17.1.9 末尾](https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:17.1.9/)。大港沿いのエンポリオンと倉庫群。アッダーの時代より古く、3世紀の個々の船席は特定できない。
- 比較資料はオスティア出土の[《Isis Geminiana》壁画、ヴァティカン美術館解説第1–3段落](https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/sala-delle-nozze-aldobrandine/affresco-raffigurante-limbarcazione-isis-geminiana.html)。墓室の第2期装飾に属し、3世紀前半。渡し板で袋を運ぶ人物と、船上で量器に注ぐ別の人物を描く。イタリアの河船であり、ルキアノス『船』5に取材した既存の海船とは別船。人名・銘文・容積単位は移植しない。
- Geoffrey Rickman, [*The Corn Supply of Ancient Rome* (1980), PDF p. 145, n. 49 前後](https://www.ostia-antica.org/fulltext/rickman/rickman-1980.pdf#page=145) は船上での計量に言及。計量後の再袋詰め・船倉へのばら積みは両説を残し、画面では扱わない。
- 西暦240〜270年代の平時にあり得る荷扱いという推定。作業の時季、停泊位置、渡し板の三枚組と滑り止め、袋の色と数、量器の形は未確定。模型では一人が運搬と計量を兼ね、岸での袋の交換を短縮する。既存の地図縮尺と拡大された通行人に合わせており、実測寸法や所要時間の復元ではない。船体、岸壁、肩荷の先行考証は [大港の外観と荷担ぎ](landscape-3c.md) を参照。

In WebGL 2 walk view, follow J → Great Harbour. Stand near (406,280) and look northwest. One worker carries a full sack up the boards, tips it over a measure and returns with a flattened bag. This combines separate roles shown on an early third-century Italian riverboat fresco. The Alexandrian berth, gangway construction and timing are conjectural. The gangway is scenery. No boarding route, job, dialogue or saved state is added.

## 2026-12-18　大港の東側の乗船口

本編で J → 大港。穀物の積み込み場から東へ進み、(416,281) から北を見る。青緑の舷側の切れ目に桟橋の板を渡し、陸からも船の位置を読めるようにした。水際の杭を暗くし、上部に綱を巻いた。乗船操作は従来の (416,283)「海路・ガザのマイウマへ」。桟橋は水上の描画で、通行可能な地図マスは増やしていない。

- A. de Graauw, [Ancient Ports, vol. III, p. 19, “Alexandria Magnus Portus”](https://www.ancientportsantiques.com/wp-content/uploads/Documents/AUTHORS/AdG/AncientPortsVol-III-Structures.pdf#page=19) の岸壁分類第1項は、杭または石積みの支柱に載る木造床を挙げる。これは工法の候補。アンティロドス島東端の二列の杭は前400年頃とされ、上を埋められた別の遺構。ローマ期の大型ブロック下の板も施工用。どちらもこの乗船口の遺構とは扱わない。
- [Museo Torlonia, MT 431, Relief with Merchant Ship](https://www.museotorlonia.org/torlonia-collection/relief-merchant-ship) 解説第1・3段落。ポルトゥス出土、比較による3世紀前半の推定。四角帆を扱う船員と片肩の衣の舵手が見える。帆桁と帆をまとめる作業の参考。図の帆は展開途中で、ここでは接岸中の状態を想定。ローマの組合・奉献銘は移さない。
- 西暦240〜270年代に可能な構成として推定。ガザ便専用の埠頭や時刻表を示す史料は未確認。東西の位置関係、縮尺、杭3対・床板22枚、綱のたるみ、船体の赤と黄の帯、服色・袖・履物は作画上の選択。船頭の既存の台詞に合わせ (410,284) で綱を束ねる姿とし、会話対象時に互いを向く処理を追加。五巻きの綱は腕の傾きと逆に回し、鉛直に下げる。片肩衣の忠実な再現ではない。
- 船は既存の船団に最後に加え、他船の乱数順を維持。桟橋は距離で消える静的メッシュ1件、船頭の綱も1件。乗船先の甲板、会話画面の表情・身振りと日英改行は別途検証する。

In the main walk view, look north from (416,281) east of the grain ship. The new landing marks the existing sea route at (416,283). Its piles and the moored ship are conjectural. The Portus relief is comparative evidence only.

## 大港の船頭から東地中海船へ（2026年12月18日）

アッダーの旅（西暦240〜270年代）。全市の (410,285) から北隣の岸辺の船頭に話し、(416,283) の乗船口から `v15_med_ship` へ。甲板西端 (2,5) は波止場経由で全市、東端 (13,5) はマイウマ。船の方位はゲーム内のもの。船上の史料3件と既存会話・条件は維持。

- **装備の存在は確度高、組合せは推定。** ルキアノス『船または願い』[第5節、サミッポスの描写（Fowler 英訳）](https://corpus.arkhaion.art/en/thesauros/literature/satire/724/read?bolum=3&sayfa=1&version=1461)。2世紀の文学作品で、大型穀物船イシス号の反り上がる船尾、船尾の小室、錨、巻き上げ装置に言及する。装備の種類のみを比較し、3世紀の本船をイシス号と同定せず、同じ規模・航路・配置も想定しない。
- **模型上の補間。** 船尾甲板の反りに合わせた段床に、奥行1.71 m、幅約3 mの小室一つ。暗い戸口、梁、横板、赤い帯、板葺きの平屋根を設けた。船首左舷の支柱に横軸を通し、十巻きの綱から既存の錨へ綱を渡した。寸法、巻数、色、錨との接続、運用状態は創作。1マス1.85 mの既存換算。海路の他船には加えない。
- **衣装の比較に限る。** [Museo Torlonia, MT 431, Relief with merchant ship](https://www.museotorlonia.org/torlonia-collection/relief-merchant-ship)、船尾の舵手と年代欄。ポルトゥスの浮彫は比較編年で3世紀前半の可能性。舵手は片肩のチュニカを着け、帆を扱う二人とは異なる。レオンは舵手と特定せず、半袖・膝丈の赤褐色の作業着、帯、手に下げる綱は演出。会話時の顔の向きも既存の人物表現を利用。
- **会話。** 岸辺の船頭は全市の縮尺に合わせ、横幅・二人の距離と接近方向から画角を決める。船客アンナは顔、両手、包み、舷側と海が字幕上に残る専用画角にした。日英の文面は不変。端末ごとの改行と実機速度は継続確認。

On the eastern Mediterranean crossing, look aft for the raised cabin and forward to port for the windlass. Lucian, *Navigium* 5, attests the equipment on a different vessel. Placement, scale, colours and the sailor’s clothes are conjectural.

### 船客アンナの手紙と手荷物（2026-12-19）

`v15_med_ship` の既存話者 `v15_med_ship_passenger`（甲板 5,4）を、汎用の籠を持つ治療者から船客として区別した。踝丈のチュニカ、腕に掛けるパッラ型マント、まとめ髪、サンダルを与え、折畳んだ手紙を想定した小包を両前腕で胸に抱える。発話時も左腕は包みを支え、右手だけをわずかに開く。船尾小室脇の左舷には低い編籠を綱で固定し、専用画角には顔、両手、包み、舷側と海を残す。既存の日本語・英語、三選択肢、人物・場面ID、経路、衝突、保存形式は変えていない。

- **同時代の一次資料**　[Metropolitan Museum of Art, 25.8](https://www.metmuseum.org/art/collection/search/251788) はエジプト出土の3世紀初頭のギリシア語パピルス書簡。日常の購入品を兄弟へ頼む内容で、3世紀エジプトにおける小型パピルス手紙の現物例。アンナ本人・海上運搬・アレクサンドリア宛の証拠ではない。
- **折畳み・宛名・封緘**　Oxford の [Oxyrhynchus Papyri, “Daily Life”](https://oxyrhynchus.site.ox.ac.uk/daily-life) は、ローマ期の私信を細長く折畳み、パピルス繊維で結び、小さな粘土封印を置き、外に宛名を書く通常形を解説する。西暦217/218年頃の実例では外面の宛名、紐、封印と受渡人の指示を説明する。[papyri.info, SB XIV 12107 / TM 30916](https://papyri.info/current/30916) は3世紀のオクシュリュンコス書簡で、外面に直交して書かれた宛名を保存する。
- **衣服の比較**　[ISAW, *Shroud of a Woman Wearing a Fringed Tunic*](https://isaw.nyu.edu/exhibitions/design-identity/highlights/images/shroud-of-a-woman-wearing-a-fringed-tunic/view) はアンティノオポリス出土、2〜3世紀頃の女性像で、広い袖のチュニカと腕に掛けたマントを描く。富裕な葬送像を日常の船客の身分表示として移植せず、衣服の組合せだけを比較した。
- **復元と創作**　アンナ、台詞、アレクサンドリアの家族、海路、布の防湿包み、服色、両腕の位置、編籠の形・固定位置は創作または機能的復元。封印の模様、宛名、差出人名は描かない。布包みは既存台詞「潮で濡らさないよう」に合わせた外装で、パピルス文書そのものの出土状態とは断定しない。籠は背景小物で取得・衝突できない。

Approach Anna at (5,4) on `v15_med_ship`. Her long tunic and arm-draped mantle are based only on a late second- or early third-century Egyptian comparison. Roman Egyptian letter folding, fibre ties, exterior addresses and seals are documented; Anna, the cloth weather wrap, basket, colours, route and carrying pose are reconstruction. Dialogue and saves are unchanged.

### アゴリオンの近隣住民（2026-12-19）

全市図 (347,382) の `town_alexandria_neighbour` は、夕食へ戻るという既存台詞と `melon` の取引を保ったまま個別化した。左腕の浅いヤシ葉風籠には細長い家用の `Cucumis melo`、右手には譲る小さい実を持つ。会話中も籠を支え、右前腕だけを相手へ開く。背後の住宅縁に、褪せた彩色基壇、漆喰、暗い見込み、敷居、部分的に開く木戸を追加した。戸口は視覚背景だけで、室内・衝突・出入口を増やさない。人物の性別・衣・籠・果実・戸口は創作または比較復元。根拠と確度は[街路と河岸の復元記録](landscape-3c.md)に記録した。

Approach the resident at (347,382). Her face, offered fruit, supported basket and residential threshold remain above either language’s dialogue panel. The long household fruit follows comparative evidence for ancient `Cucumis melo`; the woman, meal, basket contents, doorway and hand-over are reconstruction. Dialogue, item state and saves are unchanged.

## 人と動物 / People and animals

港では波止場の荷運び人（402, 297）の近くで **F** を押します。通常時は双耳の運搬壺を左肩に載せ、短い上衣と帯、肩荷を支える左腕、重心を前に置く立ち方が見えます。会話に入ると壺を足元へ立て、相手へ顔と視線を向けます。徒歩視点の会話カメラは、表情だけでなく手と接地した壺を同時に収めます。大港の船頭との会話は船と岸も見える構図を保ちます。**R** で乗れる荷車のロバと、籠を背負うロバでは馬具が違います。人物の容貌、表情、衣のひだ、毛色や動物のしぐさは演出です。

Approach the dockworker at (402, 297). At work he braces a two-handled transport jar on his left shoulder. Press **F**: he sets it upright by his feet, turns his face and gaze to Adda, and the conversation camera retains his hands, footing and load. The boatman retains a wider shot showing the quay. Compare the harness on a cart donkey (**R**) with the panniers on a pack animal. The jar type, exact handling sequence, faces, expressions, drapery, coat patterns and animal movements are interpretations.

### 波止場の運搬壺（2026-12-19）

- 比較図像はトルローニア美術館 [*Relief of a Port Scene*, MT 428](https://www.museotorlonia.org/torlonia-collection/relief-port-scene)。3世紀の大理石浮彫で、商船から壺を運ぶ二人と記録係三人を描く。作品解説は港をおそらくポルトゥスとするので、アレクサンドリアの固有風俗や人物の直接証拠にはしない。
- オスティア考古公園 [“Grain and Bread in Ancient Ostia”](https://ostiaantica.cultura.gov.it/en/trails/grain-and-bread/) は、波止場・船間の積み降ろしを担う `saccarii` と、短い上衣・丸帽子・肩荷の小像を解説する。画面では職名や組合所属、帽子を移植せず、短衣と肩で荷を支える比較に限った。
- 壺は型式・産地・内容物を特定しない。肩から足元へ下ろす動作、左手の位置、帯と履物、人物の年齢・髪・髭、（402,297）の荷役レーンはゲーム上の復元・創作。既存の人物ID、台詞、選択肢、衝突、保存状態は変更しない。

Run `node scripts/test_living_models.cjs` to check geometry, expressions and hoof contact, `node scripts/test_persistent_mode.cjs` for save behaviour and `node scripts/test_alexandria_streets.cjs` for jobs and travel.

## 灯台までの道 / The walk to Pharos

カノーポス通りか大港で **J** を押し、地図から「ファロス大灯台」を選びます。街路の鉢植えを過ぎると、堤の両岸には岩と浜草が続きます。島の北東で網干し場を右手に見ながら東に進み、塔の東側（402, 22）から斜路に入ります。[島の漁師町の見学](../public/landscape.html#pharoswalk)は同じ植物と漁具を使った別アングルの模型です。

地形の基準は既存のボッティの復元図に沿ったゲーム内地図です。樹種、植栽、岩、網、日除けと島の作業小屋25棟は、歩行時に場所を見分けるための演出です。3世紀の植生調査や建物の発掘平面を再現したものではありません。

Press **J** on Canopic Street or at the Great Harbour and select **Pharos**. Follow the pots towards the causeway, pass the rocky margins and patches of grass, then turn east past the drying nets. Approach the ramp from the east at (402, 22). The fishing-quarter study reuses the plants and fishing gear in a separate composition.

The shoreline follows the existing game grid derived from Botti’s reconstructed plan. Plant species and locations, rocks, nets, awnings and 25 work buildings are imagined landmarks for navigation. Their placements are conjectural.

Run `node scripts/test_alexandria_shore.cjs` to check geometry, buffer boundaries, building plots and routes. Pass a field grid export with its `lots` array from `z.pharosYards` for both approaches including the city walls.

## 2026年12月20日　大通りの路面からファロスの堤道へ

`alexandria_polis` の本編。カノポス大通り (437,402) では、車道の暗い多角形の石、轍に沿う磨き、路肩の小さな補修石と明るい矩形の歩道を描き分けた。大港の波止場 (407,287) では潮をかぶる縁と砂のたまる継ぎ目が続く。道ごとの向きと縁からの距離は起動時に一枚の単チャンネル画像にまとめ、石一個ごとの描画は行わない。以下は市内の比較例で、3世紀の特定の交差点の実測復元ではない。

- Maḥmūd Bey el-Falaki, [*Mémoire sur l'antique Alexandrie* (1872), pp. 18–23](https://bdd.cealex.org/diffusion/etud_anc_alex/LVR_000021_w.pdf#page=19)。大通りの試掘と約14 mという幅を路面の広がりの参考にした。
- A. Adriani, [*Annuario del Museo Greco-Romano* I (1934), p. 93, nos 114, 116](https://bdd.cealex.org/diffusion/etud_anc_alex/LVR_000089_w.pdf#page=89)。南北街路の多角形玄武岩舗装と2世紀の改修説。これを東西大通りと同一視せず、車道の質感の参考にした。
- G. Majcherek, [“Excavations in Alexandria in 1990–91”, *PAM* III (1992), pp. 8–10, fig. 1, sector U](https://pcma.uw.edu.pl/wp-content/uploads/pam/PAM_1991_III/444.pdf#page=5)。中央が高い車道、ドロマイトの敷石、端部の小石、溝、矩形石灰岩の歩道を参照。補修の全段階や後期の舗装をアッダーの時代に固定しない。

### ヘプタスタディオン

[ストラボン『地理誌』17.1.6](https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0099.tlg001.perseus-eng4/section%3A17.1.6/)は島西寄りの堤道と橋を架けた二つの通水部を記す。S. Feuser, [“Triumph over Nature? Ecological Dependencies and Landscape Modifications in Mediterranean Port Cities”, fig. 1 と注14–16](https://doi.org/10.1515/9783112217764-008) の浅瀬・盛土とその上の道を参照。3世紀の護岸断面や通水部の正確な位置・存続は未確定。今回は現行地図の経路を維持し、橋の位置や列柱廊は創作していない。

- 市側から J で灯台を指定。従来は40 m単位の陸地が階段状に突き出していた。中央部の72区画を連続する路面と両側の斜面に置換。低い岩棚、濡れた石積み、砕ける水際を沿わせた。直線の方位、両端の曲がり、断面、幅、路面の摩耗と潮位はゲーム上の推定。係留船11隻は新しい護岸にかからない沖へ移した。
- 既存の通行判定内に案内・タップ移動を収め、島の作業場から灯台前 (402,22) までの曲がり角を丸めた。粗い地図の陸地が不足する場合は元の地形を使う。見た目の斜面全体が通行範囲ではない。馬車・会話・保存・イベント用の判定は維持。
- `node scripts/test_alexandria_pharos_walk.cjs` で両方向・両起点・低頻度と通常頻度の歩行、扉と案内を検査。`test_alexandria_visual.cjs` は本編の堤道、`test_alexandria_compat.cjs` は軽量表示の接続を検査する。

On the playable map the road across the shoal and its sloping stone banks follow one axis. Guidance bends through the yards within the old walking grid. The street surfaces draw on different Alexandrian excavations. The third-century width, wear, quay profile and survival of Strabo’s two passages are uncertain.
