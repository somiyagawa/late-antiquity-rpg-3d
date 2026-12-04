    // ---- The twin capital on the Tigris: records for the monuments added beyond the map edges
    const TG = {
      vehCRAST: {title: 'トリノ大学考古学調査センター（CRAST）「Veh Ardashir」', url: 'https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/'},
      vehSimpson: {title: 'St John Simpson によるヴェー・アルダシールの論考（パラッツォ・マダーマ美術館紀要 2012–13）', url: 'https://gestione.fondazionetorinomusei.it/media/2023/05/simpson_2.pdf'},
      selCRAST: {title: 'トリノ大学考古学調査センター（CRAST）「Seleucia」', url: 'https://www.centroscavitorino.it/en/siti-di-scavo/seleucia-2/'},
      selKelsey: {title: 'ケルシー博物館「Seleucia on the Tigris, Iraq」発掘の記録', url: 'https://prod.lsa.umich.edu/kelsey/research/past-field-projects/seleucia-tigris-iraq-1927-32-1936-37.html'},
      dio71: {title: 'カッシウス・ディオ『ローマ史』71巻（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/71*.html'},
      hdt194: {title: 'ヘロドトス『歴史』1.194（Perseus）', url: 'http://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=1:chapter=194'},
      kelek: {title: 'サイエンス・ミュージアム・グループ「アッシリアの皮の筏（ケレク）の模型」', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co8038163/model-of-an-assyrian-kelek-or-raft-of-inflated-ox-hides-one-of-three-models-of-babylonian-vessels-of-skin'},
      amm24: {title: 'アンミアヌス・マルケリヌス『歴史』24巻（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/24*.html'}
    };
    const selZ = Z('w_seleucia');
    if (selZ) {
      Object.assign(selZ, {landEye: [7.5, 12, 8, 16], landFovMax: 62});
      rec(selZ, 'veh_wall', 2, 4, '円い町の城壁', 'アルダシール1世がセレウキアの向かいに建てたヴェー・アルダシールは、およそ700 ha のほぼ円形の町だった。日干し煉瓦の城壁は厚さ10 m で、30〜35 m ごとの直線の区間をつなぎ、つなぎ目を細長い半円形の塔が隠している。いま残る高さは最大4 m で、もとの高さと門の形はここでは推定である。', TG.vehCRAST, '3世紀前半の創建', 'temple');
      rec(selZ, 'veh_open', 12, 8, 'まだ空き地の多い新しい町', 'トリノ大学の調査団が発掘した南西の地区では、最初の時期には井戸や排水溝やかまどのある空き地が広がり、日干し煉瓦の家が建ったのはそのあとだった。住まいは3世紀後半から5世紀後半まで続く。アッダーの時代の新しい町は、まだ建てている途中だった。', TG.vehCRAST, '3世紀後半〜5世紀', 'archive');
      rec(selZ, 'tell_umar', 2, 8, 'テル・ウマルの劇場の丘', 'セレウキアの西のテル・ウマルは、底辺94 × 79 m、高さ13 m の丘で、セレウコス朝の時代には劇場だった。パルティア時代の終わりまで手を加えて使われたらしい。上に建つ大きな塔はずっと後のホスロー2世の時代のものなので、ここでは表していない。', TG.selCRAST, '前3世紀〜パルティア時代', 'temple');
      rec(selZ, 'abandoned', 13, 3, '見捨てられた旧市街', 'カッシウス・ディオ『ローマ史』71.2は、アウィディウス・カッシウスがセレウキアを焼いたと記す。ミシガン大学の調査によれば、町は200年ごろ、パルティア時代の終わりに見捨てられた。アッダーが見るセレウキアは、崩れた街区の広がる廃墟である。', TG.selKelsey, '165年の略奪・200年ごろの放棄', 'archive');
    }
    const rivZ = Z('v13_ctes_river');
    if (rivZ) {
      Object.assign(rivZ, {landEye: [7.5, 9, 4, 8], landFovMax: 60});
      rec(rivZ, 'quffa', 4, 6, '盾のように丸い舟', 'ヘロドトス『歴史』1.194は、川を下ってバビロンへ荷を運ぶ舟が「盾のように丸く」、柳の枠に獣の皮を張って造られ、二人が櫂で操ると記す。流れに逆らっては上れないので、着いたら舟を解いて皮をろばに積んで帰った。のちのティグリスの丸い籠舟（クッファ）は、その流れをくむ。', TG.hdt194, '前5世紀の記述', 'archive');
      rec(rivZ, 'kelek', 8, 8, '皮袋の筏', '膨らませた牛の皮の上に木を組んだ筏（ケレク）は、前700年ごろのセンナケリブの宮殿（ニネヴェ）の浮彫にも描かれている。', TG.kelek, '前8世紀〜', 'archive');
      rec(rivZ, 'canal', 8, 3, '王の運河', 'アンミアヌス・マルケリヌス『歴史』24.6.1–2は、ユーフラテスとティグリスを結ぶ運河をナアルマルカ、「王の川」と呼ぶ。363年には干上がっていたが、掘り直すと船団は30スタディオン下ってティグリスに出た。川幅とここに見える舟の数は推定である。', TG.amm24, '4世紀の記述', 'archive');
    }
    const ctZ = Z('ctesiphon');
    if (ctZ) rec(ctZ, 'walls', 13, 8, 'クテシフォンの城壁', 'アンミアヌス・マルケリヌス『歴史』24.6.13は、363年にユリアヌス帝がクテシフォンの城壁の周りに迫ったことを、24.7.1はこの町が「その位置だけで攻め落とせない」ことを記す。東の地図の外に見える城壁の線、高さ、塔の間隔は推定である。', TG.amm24, '4世紀の記述（城壁の形は推定）', 'temple');
