# エジプトと接続路の地図索引

2026年12月21日、226f42fe の登録地図と全233件の隣接先を再照合。アレクサンドリア5地図の[庭・街路と残る課題](alexandria-gardens.md)を追記。人物と会話は従来の範囲。

2026年12月20日、c3394482 の起動時に取得した `OVERWORLD_ZONES` と `INTERIOR_ZONES` を索引と再照合。全451 IDから地上側101、室内側132の計233 IDを抽出。分類はゲームの登録先による。室内側には街路や中庭も入る。地域別の見出しは検索用の `cityNodeId` であり、実際の所在地や3世紀の行政区画とは一致しない。沿岸・島嶼と周辺への接続確認のため、マルマリカ、下ヌビア、紅海と東地中海の航路も含む。新道沿いの `w_philadelphia` はファイユームの同名地から除外した。

隣接先は `exits`、`districtDoors`、`specialDoors`、`doors` の target および `parentZone` の両端を重複なく列挙。逆方向からの参照や表外への出口を含む。解禁・一方通行・船便の条件や実歩行は個別検証が必要。記録欄は改修や考証を記した文書の参照先。「要照合」には別名での改修もあり得る。表示名は現行データのままで、年代考証の根拠には用いない。

## 今回確認した範囲

- 12月20日に全233件の隣接先を再照合。前回の索引に欠けていたセラペウム地下大回廊を参道の先に追記。ゲーム内の接続は変更なし。
- `alexandria_polis` の[大通り・港・ファロス堤道](alexandria-streets.md)。前回の露店・通行人に続き、路面と護岸、案内の経路、係留位置を改修。49の対話・調査・扉への接近を検証。人物と会話は既存のまま。島の斜路と水路の時期別の姿は要検討。
- [デンデラとカルナク](temple-walls.md)の本編壁面、フィラエとテーベ西岸の既設図版の光と石肌を調整。神殿ごとの未比定の壁、残存色・欠損範囲の判定、人物と会話の演出は引き続き要照合。

### 12月20日　神殿の時刻別照明（本編の室内27地図）

[壁面と光の根拠・推定](temple-walls.md)。照明のみの変更は建物・人物・会話の完了に含めない。表の「要照合」も維持した。

- 壁面と反射光を調整した3件　`dendera_hall`、`karnak_hypostyle`、`temple_medinet_habu`。
- 列柱室・神域などの14件　`dendera_appearances`、`temple_karnak_khonsu`、`karnak_inner`、`mut_temple`、`athribis_hall`、`herakleopolis_hall`、`esna_hypostyle`、`komombo_halls`、`edfu_pronaos`、`edfu_inner_hall`、`temple_elephantine`、`khnum_temple`、`temple_narmouthis`、`temple_kellis`。
- 内陣・聖所などで光を抑えた10件　`alexandria_serapeum_cella`、`dendera_sanctuary`、`edfu_barque_sanctuary`、`tebtunis_sanctuary`、`croc_sanctuary`、`dime_soknopaiou_sanctuary`、`gebelein_shrine`、`berenike_isis_cella`、`philae_isis_cella`、`philae_isis_sanctuary`。

デンデラの供物の間に第34図のまぐさを追加。カルナクの北外壁脇の地面と空の切れを解消。エドフ聖舟聖所では二つの彩色復元図と聖舟の支持部を調整。次にエドフの前室から内陣へ、開口部、柱間と壁面の比定を個別に照合する。

## これまでの確認記録

- `alexandria_polis` の大港。[穀船と荷役人の往復に続き、東側の商船・桟橋と岸辺の船頭](alexandria-streets.md) を追加。旧 `district_alexandria_harbour` は登録を保存し、本編では全市上に人物2人と史料3件を配置。`v15_med_ship` へ直接つながる (416,283) が乗船口。戻りは旧波止場を経由して全市に復帰する。下表は登録時の接続。前回と今回で全450 ID の抽出結果は一致。
- 船頭の服・綱・注視に続き、会話画角を調整。乗船先の船尾小室と船首巻揚機、船員レオンの作業着・綱・対話姿勢を改修。旅客アンナには封緘した手紙を収めた布包み、抱える両腕、長衣・マント、専用会話画角を追加し、近くの舷側に低い籠を固定した。日英本文・選択肢・ID・保存状態は不変。実機ごとの改行と速度、ガザ側の新規改修は保留。
- `alexandria_polis` の既存 `town_alexandria_neighbour` を、夕食用の細長いメロンと浅い編籠を持つ住民へ個別化。アゴリオン (347,382) の住宅縁に漆喰戸口と摩耗した敷居を置き、対面姿勢と専用画角を追加。既存の三選択肢、`melon` 取得、ID、衝突、保存は不変。人物・籠・戸口の配置は比較復元または創作。

- `thebes` → `v13_thebes_west`。西岸にある葬祭殿第二中庭で東壁のミン祭末尾、南壁西端の供物盆（図218 A・219）に続き、三神への献香（図218 B・220）、連祷とヘヌ船（図221・222）、ソカル神の行列（図223）の東隣にネフェルテム標章と綱を握る王（図224・225）を配置。塔門の南翼に[女神たちの舟と王名枠（図226）](thebes-walls.md)を追加。450 IDの前回抽出結果と今回の名称・所属・出口・扉等の抽出結果は一致。地形、小神殿 `temple_medinet_habu`、王家の谷 `kings_valley` への分岐、人物・会話の既存状態を維持。東壁の長文・各室の露出範囲・人物の接地と視線・会話演出は未完。
- `temple_medinet_habu` 本編。聖舟室回廊の東入口に両開き扉のための段差・奉献図・丸縁・有翼日輪を追加。徒歩入場時の視線を調整。中央両脇柱の[授命図と王名枠](thebes-walls.md)を追加。続いて左右の側柱、両端を覆う側壁、欄壁、南の閉塞石の残存図像を追加。両翼は通路の奥に移設。下段王号は略図から除き、[南](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#amun/2)・[北](https://late-antiquity-rpg-3d.vercel.app/inscriptions.html#amun/3)の拡大図へ接続。上段修復銘・両端の断片は未収録。六奥室では中央の[二体像室の門](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amundyad)のまぐさと両脇柱を追加し、徒歩の画角を調整。続いて[二体像室西壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunwest)に白冠と赤冠の授命図、聖所への門を配置。[聖所内側の東壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunsanctuary)には北の二重冠、南の王像抹消と灰白色の塗り直しを表現。王名は原図参照。[聖所西壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunseated)のアメン坐像、花束、香炉と牛頭を追加。[聖所南壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunnatron)にはナトロン奉献と供物への改刻を追加。[聖所北壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunincense)に改刻後の供物台とナオス室への門を追加。[ナオス室南壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunreturn)に聖所への門と乳の奉献、ケケル文様を追加。[P室西壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amungranite)に桃色花崗岩のナオス、献香と砂の奉献を追加。[P室北壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunwater)に二つの浄めと蛇の帯を追加。[P室東壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amuncloth)の着衣と改刻後の供物台、北行する蛇の帯を通路両脇に配置。[L室とN室の門](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunvestibule)は両面に供物・日輪・銘文欄と見込みを追加。地図の隔壁は維持。[前室N東壁](https://late-antiquity-rpg-3d.vercel.app/landscape.html#amunloaf)には白パン奉献と献香・灌水を一続きに置き、中央の王名抹消を区別。次は前室南壁の水の奉献（図62–63・127）。P室の碑文実写・六室の間取り・二体像の残存状態・他の壁面と人物2名・会話は未改修。
- [景観の進捗](landscape-3c.md) ／ [神殿と墓室](temple-walls.md) ／ [西岸の個別記録](thebes-walls.md) ／ [本編視点](open-world-view.md)。他地点の街・景観・人物・会話の完了判定は今回変更しない。

## `myoshormos`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `myoshormos` | 8. ミュオス・ホルモス | 地上 | `district_myoshormos_quay` `house_myoshormos` `inn_myoshormos` `myoshormos_lagoon` `redsea_ship` `road_redsea_coast` `wadi_hammamat` | 要照合 |
| `district_myoshormos_quay` | 潟湖の荷揚げ場 | 地上 | `myoshormos` `room_myoshormos_warehouse` | 要照合 |
| `redsea_ship` | 紅海を渡る船の甲板 | 地上 | `aila` `myoshormos` | 要照合 |
| `road_redsea_coast` | 紅海西岸の道 | 地上 | `berenike` `myoshormos` | 要照合 |
| `berenike_isis` | ベレニケのイシス神殿 | 地上 | `berenike` `berenike_isis_cella` | 要照合 |
| `inn_myoshormos` | 8. ミュオス・ホルモス・旅人の宿 | 室内 | `myoshormos` | 要照合 |
| `house_myoshormos` | 8. ミュオス・ホルモス・書簡を預かる家 | 室内 | `myoshormos` | 要照合 |
| `room_myoshormos_warehouse` | 港の荷物部屋 | 室内 | `district_myoshormos_quay` | 要照合 |
| `myoshormos_lagoon` | ミュオス・ホルモス — 潟湖の港 | 室内 | `myoshormos` | 要照合 |
| `berenike_isis_cella` | ベレニケ — イシス神殿の内陣 | 室内 | `berenike_isis` | 要照合 |

## `elephantine`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `elephantine` | 7. エレファンティネ | 地上 | `district_elephantine_sacred` `elephantine_abu` `elephantine_khnum` `elephantine_q_syene` `house_elephantine` `inn_elephantine` `temple_elephantine` | [景観](landscape-3c.md) |
| `district_elephantine_sacred` | 神域の参道 | 地上 | `elephantine` | 要照合 |
| `elephantine_khnum` | クヌム神殿 — 川岸のテラス | 地上 | `elephantine` `khnum_nilometer` `khnum_temple` | [景観](landscape-3c.md) |
| `road_thebes_aswan` | 上エジプトのナイル街道 — テーベからアスワンへ | 地上 | `edfu_temple` `elephantine_q_syene` `esna_temple` `gebelein_hathor` `hierakonpolis` `komombo_temple` `road_berenike_edfu` `thebes` | [景観](landscape-3c.md) |
| `road_berenike_edfu` | 東方砂漠の隊商路 — ベレニケからエドフへ | 地上 | `berenike` `road_thebes_aswan` | 要照合 |
| `hierakonpolis` | ヒエラコンポリス（ネケン） | 地上 | `road_thebes_aswan` | 要照合 |
| `gebelein_hathor` | ゲベレインのハトホルの丘 | 地上 | `gebelein_shrine` `road_thebes_aswan` | [景観](landscape-3c.md) |
| `esna_temple` | エスナのクヌム神殿 | 地上 | `esna_hypostyle` `road_thebes_aswan` | [景観](landscape-3c.md) |
| `edfu_temple` | エドフのホルス神殿 | 地上 | `edfu_court` `road_thebes_aswan` | [景観](landscape-3c.md) |
| `komombo_temple` | コム・オンボの二重神殿 | 地上 | `komombo_halls` `road_thebes_aswan` | [景観](landscape-3c.md) |
| `road_cataract` | 第一急湍の脇の道 — シュエネーからフィラエへ | 地上 | `elephantine_q_syene` `philae` | [景観](landscape-3c.md) |
| `philae_isis` | フィラエのイシス神殿 | 地上 | `philae` `philae_isis_cella` | [景観](landscape-3c.md) |
| `elephantine_q_syene` | エレファンティネ — 対岸のシエネ | 地上 | `elephantine` `road_cataract` `road_thebes_aswan` `temple_philae_isis` | [景観](landscape-3c.md) |
| `inn_elephantine` | 7. エレファンティネ・旅人の宿 | 室内 | `elephantine` | 要照合 |
| `house_elephantine` | 7. エレファンティネ・書簡を預かる家 | 室内 | `elephantine` | 要照合 |
| `temple_elephantine` | 7. エレファンティネ・クヌム神殿 | 室内 | `elephantine` | 要照合 |
| `temple_philae_isis` | フィラエ — 列柱の並ぶ長い前庭 | 室内 | `elephantine_q_syene` `philae` | 要照合 |
| `khnum_temple` | クヌム神殿 — 列柱室と聖所 | 室内 | `elephantine_khnum` | 要照合 |
| `khnum_nilometer` | クヌム神殿の水位計 | 室内 | `elephantine_khnum` | 要照合 |
| `gebelein_shrine` | ゲベレイン — 丘の上の聖域 | 室内 | `gebelein_hathor` | 要照合 |
| `esna_hypostyle` | エスナ — 24本の柱の列柱室 | 室内 | `esna_temple` | [景観](landscape-3c.md) |
| `edfu_court` | エドフ — 列柱の中庭 | 室内 | `edfu_pronaos` `edfu_temple` | [景観](landscape-3c.md) |
| `edfu_barque_sanctuary` | エドフ — 聖舟聖所 | 室内 | `edfu_inner_hall` | 要照合 |
| `edfu_inner_hall` | エドフ — 内側の列柱室 | 室内 | `edfu_barque_sanctuary` `edfu_pronaos` | 要照合 |
| `edfu_pronaos` | エドフ — 前室（大列柱室） | 室内 | `edfu_court` `edfu_inner_hall` | 要照合 |
| `elephantine_abu` | エレファンティネ — 島の南の古い町 | 室内 | `elephantine` | [景観](landscape-3c.md) |
| `komombo_halls` | コム・オンボ — 二つの軸の列柱室 | 室内 | `komombo_temple` | [景観](landscape-3c.md) |
| `philae_isis_cella` | フィラエ — イシス神殿の列柱室 | 室内 | `philae_isis` `philae_isis_sanctuary` | 要照合 |
| `philae_isis_sanctuary` | フィラエ — イシス神殿の奥の部屋と至聖所 | 室内 | `philae_isis_cella` | 要照合 |

## `panopolis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `panopolis` | 6. パノポリス | 地上 | `house_panopolis` `inn_panopolis` `panopolis_min` `road_lyco_pano` `road_nile_thebes` | 要照合 |
| `road_lyco_pano` | 中エジプトのナイル街道 — リュコポリスからパノポリスへ | 地上 | `athribis_temple` `lycopolis` `panopolis` | 要照合 |
| `athribis_temple` | アトリビスのレピト神殿 | 地上 | `athribis_hall` `road_lyco_pano` | 要照合 |
| `inn_panopolis` | 6. パノポリス・旅人の宿 | 室内 | `panopolis` | 要照合 |
| `house_panopolis` | 6. パノポリス・書簡を預かる家 | 室内 | `panopolis` | 要照合 |
| `athribis_hall` | アトリビスのレピト神殿 — 列柱室 | 室内 | `athribis_temple` | 要照合 |
| `panopolis_min` | パノポリス — ミンの神殿の町 | 室内 | `panopolis` | 要照合 |

## `lycopolis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `lycopolis` | 5. リュコポリス | 地上 | `house_lycopolis` `inn_lycopolis` `lycopolis_gebel` `road_koma` `road_lyco_pano` `route_oasis` | 要照合 |
| `road_koma` | ナイル西岸の街道 — コマ村付近 | 地上 | `akoris` `antinoopolis` `herakleopolis_temple` `koma_tombs` `lycopolis` `narmouthis` `w_hermopolis` `w_oxyrhynchus` | 要照合 |
| `akoris` | アコリス（テヘナ・エル＝ゲベル） | 地上 | `road_koma` | 要照合 |
| `herakleopolis_temple` | ヘラクレオポリスのヘリシェフ神殿 | 地上 | `herakleopolis_hall` `road_koma` | 要照合 |
| `antinoe_temple` | アンティノオポリスのラメセス2世神殿 | 地上 | `antinoe_court` `antinoopolis` | 要照合 |
| `inn_lycopolis` | 5. リュコポリス・旅人の宿 | 室内 | `lycopolis` | 要照合 |
| `house_lycopolis` | 5. リュコポリス・書簡を預かる家 | 室内 | `lycopolis` | 要照合 |
| `koma_tombs` | コマ村の墓地 — 墓の回廊 | 室内 | `koma_tomb_inner` `road_koma` | 要照合 |
| `koma_tomb_inner` | コマ村の墓地 — アントニオスの籠る墓 | 室内 | `koma_tombs` | 要照合 |
| `herakleopolis_hall` | ヘラクレオポリスのヘリシェフ神殿 — 列柱室 | 室内 | `herakleopolis_temple` | 要照合 |
| `lycopolis_gebel` | リュコポリス — 西の岩山の墓域 | 室内 | `lycopolis` | 要照合 |
| `antinoe_court` | アンティノオポリス — 古い神殿の中庭 | 室内 | `antinoe_temple` | 要照合 |

## `kellis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `route_oasis` | 第3街道：リビア西方砂漠・大オアシス路 | 地上 | `kellis` `lycopolis` `w_kharga` | 要照合 |
| `kellis` | 4. ケリス | 地上 | `district_kellis_courts` `house_kellis` `inn_kellis` `kellis_enclosure` `road_oases` `route_oasis` `temple_kellis` | 要照合 |
| `district_kellis_courts` | 住居街区の中庭 | 地上 | `kellis` `room_kellis_textile` | 要照合 |
| `road_oases` | 西方砂漠のオアシス路 | 地上 | `kellis` `siwa_oasis` | 要照合 |
| `inn_kellis` | 4. ケリス・旅人の宿 | 室内 | `kellis` | 要照合 |
| `house_kellis` | 4. ケリス・書簡を預かる家 | 室内 | `kellis` | 要照合 |
| `temple_kellis` | 4. ケリス・トゥトゥ神殿 | 室内 | `kellis` | 要照合 |
| `room_kellis_textile` | 織物を営む家 | 室内 | `district_kellis_courts` | 要照合 |
| `kellis_enclosure` | ケリス — トゥトゥ神殿の囲い | 室内 | `kellis` | 要照合 |

## `narmouthis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `narmouthis` | 3. ナルムティス | 地上 | `district_narmouthis_procession` `house_narmouthis` `inn_narmouthis` `narmouthis_dromos` `road_fayum_south` `road_illahun` `road_koma` `temple_narmouthis` `w_oxyrhynchus` | 要照合 |
| `district_narmouthis_procession` | 神殿の前庭 | 地上 | `narmouthis` | 要照合 |
| `road_fayum_south` | ファイユーム盆地南部の道 | 地上 | `fayum` `narmouthis` `tebtunis_temple` `tebtunis_town` | [景観](landscape-3c.md) |
| `tebtunis_town` | テブトゥニスの町とワニの墓地 | 地上 | `road_fayum_south` | [景観](landscape-3c.md) |
| `narmouthis_dromos` | ナルムーティスの参道 | 地上 | `narmouthis` `narmouthis_sanctuary` | 要照合 |
| `tebtunis_temple` | テブトゥニスのソクネブトゥニス神殿 | 地上 | `road_fayum_south` `tebtunis_sanctuary` | [景観](landscape-3c.md) |
| `inn_narmouthis` | 3. ナルムティス・旅人の宿 | 室内 | `narmouthis` | 要照合 |
| `house_narmouthis` | 3. ナルムティス・書簡を預かる家 | 室内 | `narmouthis` | 要照合 |
| `temple_narmouthis` | 3. ナルムティス・レネヌテトとソベクの神殿 | 室内 | `narmouthis` | 要照合 |
| `narmouthis_sanctuary` | ナルムティス — レネヌテトとソベクの神殿 | 室内 | `narmouthis_dromos` | 要照合 |
| `tebtunis_sanctuary` | テブトゥニス — 神殿の中庭と書庫 | 室内 | `tebtunis_temple` | 要照合 |

## `memphis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `memphis` | 2. メンフィス／サッカラ | 地上 | `house_memphis` `inn_memphis` `memphis_ptah_south` `memphis_q_west` `road_babylon` `road_delta_east` `road_delta_west` `road_illahun` | [景観](landscape-3c.md) |
| `saqqara_court` | サッカラ — 階段ピラミッドの南の大中庭 | 地上 | `memphis_q_west` | [景観](landscape-3c.md) |
| `road_illahun` | ファイユームの谷口からメンフィスへ | 地上 | `memphis` `narmouthis` | 要照合 |
| `road_delta_west` | デルタ西縁の街道 | 地上 | `alexandria` `alexandria_polis` `canopus` `memphis` `naukratis` `scetis` | 要照合 |
| `road_babylon` | ナイルに沿ってバビロンへ | 地上 | `babylon` `heliopolis` `memphis` | 要照合 |
| `naukratis` | ナウクラティス | 地上 | `road_delta_west` | 要照合 |
| `athribis_delta` | デルタのアトリビス | 地上 | `road_delta_east` | 要照合 |
| `heliopolis` | ヘリオポリス（オン） | 地上 | `road_babylon` | 要照合 |
| `memphis_q_west` | メンフィス — 西の砂漠の縁 | 地上 | `memphis` `road_fayum` `saqqara_court` `saqqara_serapeum` | 要照合 |
| `inn_memphis` | 2. メンフィス／サッカラ・旅人の宿 | 室内 | `memphis` | 要照合 |
| `house_memphis` | 2. メンフィス／サッカラ・書簡を預かる家 | 室内 | `memphis` | 要照合 |
| `saqqara_serapeum` | サッカラ — セラペイオンの参道 | 室内 | `memphis_q_west` `saqqara_serapeum_vaults` | 要照合 |
| `saqqara_serapeum_vaults` | サッカラ — セラペウム地下大回廊 | 室内 | `saqqara_serapeum` | [景観](landscape-3c.md) |
| `memphis_ptah_south` | メンフィス — プタハ神殿の南の門 | 室内 | `memphis` | [景観](landscape-3c.md) |

## `pelusium`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `pelusium` | 9. ペルシウム | 地上 | `house_pelusium` `inn_pelusium` `lake_delta_north` `pelusium_theatre` `road_delta_east` `v15_sinai_road` | [景観](landscape-3c.md) |
| `v15_sinai_road` | 北シナイの海岸街道 | 地上 | `pelusium` `v15_gaza_port` | 要照合 |
| `road_delta_east` | デルタ東縁の街道 | 地上 | `athribis_delta` `memphis` `pelusium` | 要照合 |
| `inn_pelusium` | 9. ペルシウム・旅人の宿 | 室内 | `pelusium` | 要照合 |
| `house_pelusium` | 9. ペルシウム・書簡を預かる家 | 室内 | `pelusium` | 要照合 |
| `pelusium_theatre` | ペルシウム — 劇場と水の聖所の町 | 室内 | `pelusium` | 要照合 |

## `alexandria`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `alexandria` | 1. アレクサンドリア | 地上 | `alexandria_polis` `alexandria_q_brucheion` `alexandria_q_rhakotis` `alexandria_rhakotis` `district_alexandria_harbour` `house_alexandria` `inn_alexandria` `lake_delta_north` `pharos_court` `road_delta_west` `w_piraeus` | [景観](landscape-3c.md) |
| `district_alexandria_harbour` | 海港の波止場 | 地上 | `alexandria` `alexandria_polis` `v15_med_ship` | [全市の桟橋・船頭](alexandria-streets.md) |
| `v13_alex_bookmarket` | 書物商の小路 | 地上 | `alexandria_q_brucheion` | 要照合 |
| `v13_alex_serapeum` | セラペイオンの回廊 | 地上 | `alex_shoqafa` `alexandria_q_rhakotis` `alexandria_rhakotis` | 要照合 |
| `v15_med_ship` | 東地中海を渡る船 | 地上 | `district_alexandria_harbour` `v15_gaza_port` | [甲板・レオン](alexandria-streets.md) |
| `pharos_court` | ファロス大灯台 — 入口への斜路 | 地上 | `alexandria` `alexandria_polis` `pharos_f1` `pharos_f2` `pharos_lantern` `pharos_terrace` | [南門・敷居・通路の見込み](landscape-3c.md#2026-12-19ファロス大灯台の門)、[水甕運搬人](landscape-3c.md#2026-12-19ファロス大灯台方形層の入口階)。会話カメラは残る |
| `alexandria_mouseion` | ムーセイオン — 列柱の散歩道 | 地上 | `alexandria_q_brucheion` `mouseion_oikos` | 要照合 |
| `lake_delta_north` | デルタ北岸の潟湖を渡る舟 | 地上 | `alexandria` `alexandria_polis` `pelusium` | 要照合 |
| `road_libya_coast` | リビア海岸の道 | 地上 | `alexandria_polis` `alexandria_q_rhakotis` `alexandria_rhakotis` `siwa_oasis` `w_paraetonium` | 要照合 |
| `canopus` | カノポス | 地上 | `road_delta_west` | 要照合 |
| `alexandria_q_rhakotis` | アレクサンドリア — ラコティス（西の旧市街） | 地上 | `alexandria` `road_libya_coast` `v13_alex_serapeum` | [景観](landscape-3c.md) |
| `alexandria_q_brucheion` | アレクサンドリア — ブルケイオン（王宮地区） | 地上 | `alexandria` `alexandria_mouseion` `alexandria_mouseion_court` `alexandria_polis` `library_alexandria` `v13_alex_bookmarket` | [景観](landscape-3c.md) |
| `inn_alexandria` | 1. アレクサンドリア・旅人の宿 | 室内 | `alexandria` | 要照合 |
| `house_alexandria` | 1. アレクサンドリア・書簡を預かる家 | 室内 | `alexandria` | 要照合 |
| `library_alexandria` | アレクサンドリア大図書館・総合閲覧室 | 室内 | `alexandria_mouseion_court` `alexandria_q_brucheion` `library_court` `library_rolls` `library_translation` | 要照合 |
| `library_rolls` | アレクサンドリア大図書館・巻物書庫 | 室内 | `library_alexandria` `library_scribes` | 要照合 |
| `library_scribes` | アレクサンドリア大図書館・写字室 | 室内 | `library_rolls` | 要照合 |
| `library_translation` | アレクサンドリア大図書館・翻訳の間 | 室内 | `library_alexandria` `library_mathematics` | 要照合 |
| `library_mathematics` | アレクサンドリア大図書館・数学と天文の部屋 | 室内 | `library_translation` | 要照合 |
| `library_court` | アレクサンドリア大図書館・列柱の中庭 | 室内 | `library_alexandria` `library_lecture` `library_vault` | 要照合 |
| `library_lecture` | アレクサンドリア大図書館・講義室 | 室内 | `library_court` | 要照合 |
| `library_vault` | アレクサンドリア大図書館・保管室 | 室内 | `library_court` | 要照合 |
| `pharos_f1` | ファロス大灯台 — 方形層・入口の階 | 室内 | `pharos_court` `pharos_f2` | [入口ヴォールト・中央支持体・内斜路](landscape-3c.md#2026-12-19ファロス大灯台方形層の入口階)。上階・全側室・会話カメラは残る |
| `pharos_f2` | ファロス大灯台 — 方形層・窓の階 | 室内 | `pharos_court` `pharos_f1` `pharos_terrace` | [壁厚のある開口・内法・採光・上下斜路の縁石](landscape-3c.md#2026-12-19ファロス大灯台方形層の窓の階)。窓数・3世紀平面・会話カメラは残る |
| `pharos_terrace` | ファロス大灯台 — 方形層の屋上 | 室内 | `pharos_court` `pharos_f2` `pharos_lantern` | [四隅の法螺貝トリトン・八角層基壇・屋上排水](landscape-3c.md#2026-12-19ファロス大灯台方形層の屋上)。像の尾数・向き・材質・寸法、排水位置、会話カメラは推定または未確認 |
| `pharos_lantern` | ファロス大灯台 — 灯室の回廊 | 室内 | `pharos_court` `pharos_terrace` | [厚壁開口・円筒組積・比較復元の砂岩火床](landscape-3c.md#2026-12-19ファロス大灯台の円筒灯室)。火の位置・燃料・運搬、開口寸法、頂像との関係は未確認 |
| `mouseion_oikos` | ムーセイオン — 会食の大広間 | 室内 | `alexandria_mouseion` `alexandria_mouseion_court` `mouseion_stacks` | 要照合 |
| `mouseion_stacks` | ムーセイオン — 書架の回廊 | 室内 | `alexandria_mouseion_court` `mouseion_oikos` `mouseion_scriptorium` | 要照合 |
| `mouseion_scriptorium` | ムーセイオン — 写字と校訂の間 | 室内 | `alexandria_mouseion_court` `mouseion_hall` `mouseion_stacks` | 要照合 |
| `mouseion_hall` | ムーセイオン — 祭司の間 | 室内 | `alexandria_mouseion_court` `mouseion_scriptorium` | 要照合 |
| `alex_shoqafa` | コム・エル＝シュカーファの地下墓 | 室内 | `alexandria_serapeum_court` `v13_alex_serapeum` | 要照合 |
| `alexandria_polis` | アレクサンドリア — 街の全図 | 室内 | `alexandria` `alexandria_caesareum` `alexandria_gymnasium` `alexandria_house_bakery` `alexandria_house_birds` `alexandria_house_christian` `alexandria_house_fisher` `alexandria_house_glass` `alexandria_house_insula` `alexandria_house_linen` `alexandria_house_school` `alexandria_house_tavern` `alexandria_mouseion_court` `alexandria_paneion` `alexandria_q_brucheion` `alexandria_rhakotis` `alexandria_sema` `alexandria_serapeum_court` `alexandria_theatre` `district_alexandria_harbour` `lake_delta_north` `pharos_court` `road_delta_west` `road_libya_coast` `w_piraeus` | [景観](landscape-3c.md) [庭・街路](alexandria-gardens.md) |
| `alexandria_serapeum_court` | セラペイオン — セラピスの神域 | 室内 | `alex_shoqafa` `alexandria_polis` `alexandria_rhakotis` `alexandria_serapeum_cella` | 要照合 |
| `alexandria_serapeum_cella` | セラピスの神殿 — 神室 | 室内 | `alexandria_serapeum_court` | 要照合 |
| `alexandria_mouseion_court` | ムセイオン — 王宮の中の学びの神域 | 室内 | `alexandria_polis` `alexandria_q_brucheion` `library_alexandria` `mouseion_hall` `mouseion_oikos` `mouseion_scriptorium` `mouseion_stacks` | [庭・街路](alexandria-gardens.md) |
| `alexandria_sema` | セーマ — 王たちとアレクサンドロスの墓所 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_caesareum` | カイサレイオン — 大港に向かうカエサルの神域 | 室内 | `alexandria_polis` | [景観](landscape-3c.md) [庭・街路](alexandria-gardens.md) |
| `alexandria_gymnasium` | ギュムナシオン — 1スタディオンを超える柱廊 | 室内 | `alexandria_polis` | [庭・街路](alexandria-gardens.md) |
| `alexandria_theatre` | 劇場 — 王の港の上の観客席 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_rhakotis` | ラコティス — セラペイオンの丘の下の古い街 | 室内 | `alexandria` `alexandria_polis` `alexandria_serapeum_court` `road_libya_coast` `v13_alex_serapeum` | 要照合 |
| `alexandria_paneion` | パネイオン — 人の手で築いた松かさの丘 | 室内 | `alexandria_paneion_top` `alexandria_polis` | [庭・街路](alexandria-gardens.md) |
| `alexandria_paneion_top` | パネイオンの頂 — 街じゅうを見下ろす | 室内 | `alexandria_paneion` | 要照合 |
| `alexandria_house_birds` | 鳥のモザイクの家 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_insula` | 三階建ての家の一階 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_bakery` | パン屋 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_glass` | アポロニオスのガラス工房 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_linen` | 亜麻布を織る家 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_tavern` | 港の居酒屋 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_school` | 読み書きの教室 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_christian` | 信徒の集まる家 | 室内 | `alexandria_polis` | 要照合 |
| `alexandria_house_fisher` | 漁師の家 | 室内 | `alexandria_polis` | 要照合 |

## `thebes`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `thebes` | テーベ／ルクソール | 地上 | `house_thebes` `inn_thebes` `luxor_temple` `road_nile_thebes` `road_thebes_aswan` `thebes_q_karnak` `v13_thebes_west` | [景観](landscape-3c.md) [壁面](temple-walls.md) [西岸](thebes-walls.md) |
| `road_nile_thebes` | 上エジプトのナイル街道 | 地上 | `abydos_seti` `coptos_crossroads` `dendera_temple` `panopolis` `ptolemais_hermiou` `thebes` | 要照合 |
| `coptos_crossroads` | コプトス付近の分岐 | 地上 | `mons_porphyrites` `road_nile_thebes` `wadi_hammamat` | [景観](landscape-3c.md) |
| `v13_thebes_west` | テーベ西岸の道 | 地上 | `kings_valley` `temple_medinet_habu` `thebes` | [西岸](thebes-walls.md) |
| `dendera_temple` | デンデラのハトホル神殿 | 地上 | `dendera_hall` `road_nile_thebes` | [景観](landscape-3c.md) |
| `karnak_amun` | カルナクのアメン大神殿 | 地上 | `karnak_hypostyle` `mut_temple` `thebes_q_karnak` | 要照合 |
| `luxor_temple` | ルクソール神殿 | 地上 | `luxor_colonnade` `thebes` `thebes_dromos_3` | [景観](landscape-3c.md) |
| `abydos_seti` | アビュドスのセティ1世神殿 | 地上 | `abydos_osireion` `road_nile_thebes` | [景観](landscape-3c.md) |
| `ptolemais_hermiou` | プトレマイス・ヘルミウ | 地上 | `road_nile_thebes` | 要照合 |
| `mons_porphyrites` | モンス・ポルフュリテス | 地上 | `coptos_crossroads` | 要照合 |
| `kings_valley` | 王家の谷 | 地上 | `kv2_rameses_iv` `kv6_rameses_ix` `v13_thebes_west` | [西岸](thebes-walls.md) |
| `thebes_q_karnak` | テーベ — カルナク（北の神域） | 地上 | `karnak_amun` `temple_karnak_khonsu` `temple_thebes` `thebes` | 要照合 |
| `inn_thebes` | テーベ／ルクソール・旅人の宿 | 室内 | `thebes` | 要照合 |
| `house_thebes` | テーベ／ルクソール・書簡を預かる家 | 室内 | `thebes` | 要照合 |
| `temple_thebes` | テーベ／ルクソール・神域の読解室 | 室内 | `thebes_q_karnak` | 要照合 |
| `temple_karnak_khonsu` | カルナク・コンス神殿 | 室内 | `thebes_q_karnak` | 要照合 |
| `temple_medinet_habu` | メディネト・ハブのアメン小神殿 | 室内 | `v13_thebes_west` | [西岸](thebes-walls.md) |
| `dendera_hall` | デンデラのハトホル神殿 — 神殿の内部 | 室内 | `dendera_appearances` `dendera_roof_kiosk` `dendera_temple` | [壁面](temple-walls.md) |
| `dendera_appearances` | デンデラ — 顕現の間と供物の間 | 室内 | `dendera_hall` `dendera_sanctuary` | 要照合 |
| `dendera_sanctuary` | デンデラ — 中央の間と至聖所 | 室内 | `dendera_appearances` | 要照合 |
| `karnak_hypostyle` | カルナク — 第一中庭と大列柱室 | 室内 | `karnak_amun` `karnak_inner` | [壁面](temple-walls.md) |
| `luxor_colonnade` | ルクソール神殿 — 神殿の内部 | 室内 | `luxor_temple` | [景観](landscape-3c.md) |
| `abydos_osireion` | オシレイオン — セティ1世の記念墓 | 室内 | `abydos_seti` | 要照合 |
| `dendera_roof_kiosk` | デンデラ — 神殿の屋上 | 室内 | `dendera_hall` | 要照合 |
| `kv6_rameses_ix` | ラメセス9世の墓（KV 6） | 室内 | `kings_valley` | [西岸](thebes-walls.md) |
| `kv2_rameses_iv` | ラメセス4世の墓（KV 2） | 室内 | `kings_valley` | [西岸](thebes-walls.md) |
| `karnak_inner` | カルナク — 第三塔門の奥 | 室内 | `karnak_hypostyle` | 要照合 |
| `mut_temple` | ムトの神域 — ムト神殿 | 室内 | `karnak_amun` `thebes_dromos_1` `thebes_dromos_2` `thebes_dromos_3` | 要照合 |
| `thebes_dromos_1` | スフィンクス参道（ムトの神域側） | 室内 | `mut_temple` `thebes_dromos_2` | 要照合 |
| `thebes_dromos_2` | スフィンクス参道（中ほど） | 室内 | `mut_temple` `thebes_dromos_1` `thebes_dromos_3` | 要照合 |
| `thebes_dromos_3` | スフィンクス参道（ルクソール側） | 室内 | `luxor_temple` `mut_temple` `thebes_dromos_2` | 要照合 |

## `babylon`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `babylon` | バビロン河港／後の城塞地区 | 地上 | `babylon_fort` `giza_plateau` `house_babylon` `inn_babylon` `library_babylon` `road_babylon` | [景観](landscape-3c.md) |
| `babylon_fort` | バビロン城塞・約300年以降の比較復元 | 地上 | `babylon` | [景観](landscape-3c.md) |
| `giza_plateau` | ギザ台地 — 大ピラミッドの南東隅 | 地上 | `babylon` `giza_sphinx` | [景観](landscape-3c.md) |
| `giza_sphinx` | ギザ — 大スフィンクスの岩窟 | 地上 | `giza_plateau` | 要照合 |
| `inn_babylon` | バビロン河港／後の城塞地区・旅人の宿 | 室内 | `babylon` | 要照合 |
| `house_babylon` | バビロン河港／後の城塞地区・書簡を預かる家 | 室内 | `babylon` | 要照合 |
| `library_babylon` | バビロン河港／後の城塞地区・河港の書記室 | 室内 | `babylon` | 要照合 |

## `fayum`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `fayum` | ファイユーム／プトレマイス・エウエルゲティス | 地上 | `croc_temple` `house_fayum` `inn_fayum` `library_fayum` `road_fayum` `road_fayum_south` `temple_dime_soknopaios` `v13_fayum_gardens` | [景観](landscape-3c.md) |
| `road_fayum` | ファイユームの水路街道 | 地上 | `dime_soknopaiou` `fayum` `karanis` `memphis_q_west` | [景観](landscape-3c.md) |
| `v13_fayum_gardens` | 水路沿いの果樹園 | 地上 | `fayum` | 要照合 |
| `karanis` | カラニス | 地上 | `road_fayum` | [景観](landscape-3c.md) |
| `croc_temple` | クロコディロポリスのソベク神域 | 地上 | `croc_sanctuary` `fayum` | [景観](landscape-3c.md) |
| `dime_soknopaiou` | ディメ／ソクノパイウ・ネソス | 地上 | `dime_soknopaiou_sanctuary` `road_fayum` | [景観](landscape-3c.md) |
| `inn_fayum` | ファイユーム／プトレマイス・エウエルゲティス・旅人の宿 | 室内 | `fayum` | 要照合 |
| `house_fayum` | ファイユーム／プトレマイス・エウエルゲティス・書簡を預かる家 | 室内 | `fayum` | 要照合 |
| `library_fayum` | ファイユーム／プトレマイス・エウエルゲティス・住居の文書室 | 室内 | `fayum` | 要照合 |
| `temple_dime_soknopaios` | ディメ・ソクノパイオス神殿跡 | 室内 | `fayum` | 要照合 |
| `croc_sanctuary` | クロコディロポリス — ソベクの聖所 | 室内 | `croc_temple` | 要照合 |
| `dime_soknopaiou_sanctuary` | ソクノパイウ・ネソス — ST20神殿 | 室内 | `dime_soknopaiou` | [景観](landscape-3c.md) |

## `wadi_hammamat`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `wadi_hammamat` | ワディ・ハンママート | 地上 | `coptos_crossroads` `myoshormos` | 要照合 |

## `siwa_oasis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `siwa_oasis` | シーワ・オアシス | 地上 | `road_libya_coast` `road_oases` `siwa_oracle` | 要照合 |
| `siwa_oracle` | シーワ — アンモンの託宣所 | 室内 | `siwa_oasis` | 要照合 |

## `scetis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `scetis` | スケティス（ナトロンの谷） | 地上 | `road_delta_west` | 要照合 |

## `berenike`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `berenike` | ベレニケ | 地上 | `berenike_isis` `road_berenike_edfu` `road_redsea_coast` `w_redsea_south` | 要照合 |

## `antinoopolis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `antinoopolis` | アンティノオポリス | 地上 | `antinoe_temple` `road_koma` `w_amarna` | 要照合 |

## `philae`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `philae` | フィラエ島 | 地上 | `philae_isis` `road_cataract` `temple_philae_isis` `w_road_lower_nubia` | [景観](landscape-3c.md) |
| `w_road_lower_nubia` | 下ヌビアのナイル（ドデカスコイノス） | 地上 | `philae` `w_road_middle_nile` `w_talmis` | 要照合 |

## `w_oxyrhynchus`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_oxyrhynchus` | オクシリンコス | 地上 | `house_w_oxyrhynchus` `inn_w_oxyrhynchus` `narmouthis` `road_koma` | [景観](landscape-3c.md) |
| `inn_w_oxyrhynchus` | オクシリンコス・旅人の宿 | 室内 | `w_oxyrhynchus` | 要照合 |
| `house_w_oxyrhynchus` | オクシリンコス・書簡を預かる家 | 室内 | `w_oxyrhynchus` | 要照合 |

## `w_hermopolis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_hermopolis` | ヘルモポリス（アシュムネイン） | 地上 | `house_w_hermopolis` `inn_w_hermopolis` `road_koma` `w_amarna` `w_tuna_el_gebel` | [景観](landscape-3c.md) |
| `inn_w_hermopolis` | ヘルモポリス（アシュムネイン）・旅人の宿 | 室内 | `w_hermopolis` | 要照合 |
| `house_w_hermopolis` | ヘルモポリス（アシュムネイン）・書簡を預かる家 | 室内 | `w_hermopolis` | 要照合 |

## `w_tuna_el_gebel`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_tuna_el_gebel` | トゥナ・エル＝ゲベルのネクロポリス | 地上 | `w_hermopolis` `w_tuna_galleries` | 要照合 |
| `w_tuna_galleries` | トキのミイラの地下回廊 | 地上 | `w_tuna_el_gebel` | 要照合 |

## `w_amarna`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_amarna` | アマルナ遺跡 | 地上 | `antinoopolis` `w_hermopolis` | 要照合 |

## `w_kharga`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_kharga` | カルガ・オアシス（ヒビス） | 地上 | `house_w_kharga` `inn_w_kharga` `route_oasis` | 要照合 |
| `inn_w_kharga` | カルガ・オアシス（ヒビス）・旅人の宿 | 室内 | `w_kharga` | 要照合 |
| `house_w_kharga` | カルガ・オアシス（ヒビス）・書簡を預かる家 | 室内 | `w_kharga` | 要照合 |

## `w_paraetonium`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_paraetonium` | パライトニオン | 地上 | `house_w_paraetonium` `inn_w_paraetonium` `road_libya_coast` `w_catabathmus` | 要照合 |
| `inn_w_paraetonium` | パライトニオン・旅人の宿 | 室内 | `w_paraetonium` | 要照合 |
| `house_w_paraetonium` | パライトニオン・書簡を預かる家 | 室内 | `w_paraetonium` | 要照合 |

## `w_catabathmus`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_catabathmus` | カタバトモス・マイオル | 地上 | `house_w_catabathmus` `inn_w_catabathmus` `w_paraetonium` `w_road_marmarica` | 要照合 |
| `inn_w_catabathmus` | カタバトモス・マイオル・旅人の宿 | 室内 | `w_catabathmus` | 要照合 |
| `house_w_catabathmus` | カタバトモス・マイオル・書簡を預かる家 | 室内 | `w_catabathmus` | 要照合 |

## `w_pselchis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_pselchis` | プセルキス | 地上 | `house_w_pselchis` `inn_w_pselchis` `w_talmis` | 要照合 |
| `inn_w_pselchis` | プセルキス・旅人の宿 | 室内 | `w_pselchis` | 要照合 |
| `house_w_pselchis` | プセルキス・書簡を預かる家 | 室内 | `w_pselchis` | 要照合 |

## `w_talmis`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_talmis` | タルミス | 地上 | `house_w_talmis` `inn_w_talmis` `w_pselchis` `w_road_lower_nubia` | 要照合 |
| `inn_w_talmis` | タルミス・旅人の宿 | 室内 | `w_talmis` | 要照合 |
| `house_w_talmis` | タルミス・書簡を預かる家 | 室内 | `w_talmis` | 要照合 |

## `w_cyrene`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_road_marmarica` | マルマリカの海岸 | 地上 | `w_catabathmus` `w_cyrene` | 要照合 |

## `w_aksum`

| 地図ID | 表示名 | 登録 | 隣接先・親子関係 | 記録 |
|---|---|---|---|---|
| `w_redsea_south` | 紅海の南への航路 | 地上 | `berenike` `w_road_adulis` | 要照合 |
