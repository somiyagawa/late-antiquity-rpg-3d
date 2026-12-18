# アレクサンドリアの街路 / Streets of Alexandria

WebGL 2 の「徒歩視点」で市街に入ると、最初の視点はカノーポス通りの先を向きます。WASD または矢印を組み合わせて斜めに移動できます。画面をドラッグすると進行方向を変えられます。Shift で走り、F で近くの人物や物を調べます。

- **J　地図・依頼**　地図の任意の地点を押すと、近くの通行可能な街路まで金色の矢印が案内します。水域の中央など近くに道がない地点には案内できません。地図を開いている間は依頼の時計が止まります。
- **R　荷車**　十分な広さがある場所でロバの荷車に乗り降りします。W で加速、S で制動・後退、A と D で左右に曲がります。狭い曲がり角では速度を落としてください。
- **V　視点切替**　市街を離れるか徒歩視点を切り替えると、その時点の依頼と案内は終了します。報酬と最速記録は本編のセーブとは別に、同じブラウザの同じサイトに保存します。
- **大港の急使**　書物商の近くで巻物を受け取り、大港の波止場へ届けます。報酬 35。
- **消えた積荷**　ガラス工房で荷物を手に入れると追跡が始まります。赤い印を避け、建物の陰で視界を6秒間切ってから港の居酒屋へ向かいます。報酬 65。
- **大通りの荷車競走**　荷車でパン屋、パネイオン、ラコティス、カノーポス通りの順に通過します。報酬 90。25 で自分の荷車の色を変更できます。

## Play

Open the city in WebGL 2 walk view. Move with WASD or arrow keys, combine directions for diagonal travel, drag to look, hold Shift to run and press F to interact. Press J to select a point on the street map or accept a job. Follow the gold road markers. R calls or dismisses the donkey cart where there is room. W accelerates, S brakes and reverses, and A/D steer. V restores the previous view. Leaving the street map for a different zone or turning off walk view ends the active job. The job board pauses the clock.

Harbour Express pays 35 for a scroll delivery via the bookseller to the quay. Lost Cargo pays 65 for collecting goods at the glassworks, escaping sight for six seconds, then reaching the harbour tavern. Avenue Circuit pays 90 for driving past the bakery, Paneion and Rhakotis to Canopic Street. Repainting costs 25. Rewards and personal best times use browser storage on the current site, separate from story saves.

## Scope and interpretation

The city grid, existing named sites, sources and story chronology remain those of the historical game. Cart construction, market goods, planters, exact stall positions, synthetic sounds, moving traffic and the three jobs are fictional designs. Distances use the plan's nominal eight metres per cell. Movement speed, rewards and countdowns are gameplay conventions. The purse uses abstract points. No historical currency, race, pursuit, workshop transaction or specific street furnishing is asserted.

## Street-level materials and lighting

The hosted WebGL 2 field adds recessed-looking windows, raised sills, shop shutters, counters, palm leaflets and painted fringes near the central avenue and harbour approach. Paving meets the soles at 0.065 game units, the slab top after the fivefold scale. The street lamps brighten nearby surfaces at night. Only three nearby oil lamps can cast light at once. The lamps, gulls, cargo and mooring lines belong to the walk-view scenery.

The ship uses the existing grain vessel's hull, deck and painted panels. Cabin fittings, shade, extra rigging, railings, ropes and their colours are visual interpretations. The sea uses distance-filtered ripples, sky colour and a local darkening near the moored hull. It does not trace mirror images of individual objects. Faces and folds vary with the existing character seed. None of these artistic choices establishes the appearance of a particular inhabitant, house or ship.

The most useful checks are the stalls around (432, 401) by day and night, the grain ship at (406, 282), and a view across the harbour towards the west at dusk. Drag and zoom while moving and check the footing, ropes, water and horizon. The previous city grid, period, texts and routes are unchanged.

## Maintenance

The hosted build adds `scripts/alexandria.py` after the walk-view edits and then applies `scripts/alexandria_visual.py`. Restoration undoes these layers in reverse order. Run `node scripts/test_alexandria_visual.cjs` to check the generated ship geometry, material injection, light reset and floor height. `scripts/alexandria_streets.js` owns movement, pathfinding, traffic and local records. `scripts/alexandria_traffic.js` runs inside the renderer and reuses the articulated donkey model. The manual controls retain continuous coordinates while updating the story's grid coordinates. Story routing and doorway checks still use the original addresses.

Run `node scripts/test_alexandria_streets.cjs` for the movement, route and job tests. For a complete street check, pass a JSON export of the runtime city's grid, npcs and furniture arrays with x and y coordinates. The test also runs with its small obstruction case and an open synthetic city. Other checks are `node scripts/test_open_world.cjs`, `node scripts/test_temple_walls.cjs` and `node scripts/test_landscape.cjs`.
