    /*mh-new-towns*/
    // Paraetonium and Catabathmus Maior on the coast road between Alexandria and Cyrene; Talmis and Pselchis in the Dodekaschoinos.
    {
      const srcP = {title: 'Wikipedia, Mersa Matruh（古代のパライトニオン）', url: W('Mersa_Matruh')};
      const par = city({id: 'w_paraetonium', name: 'パライトニオン', ancient: 'Paraitonion / Paraetonium（現マルサ・マトルーフ）', region: 'マルマリカの港', area: '北アフリカ', lat: 31.353, lng: 27.237, profile: 'africa',
        sub: 'シーワへの道が海を離れる港', layout: {seed: 171, sea: [{side: 'up', w: 3}], green: 2},
        desc: 'アレクサンドリアの西の海岸でいちばんの港。アレクサンドロス大王はここから砂漠へ入り、シーワのアンモンの神託所へ向かったと伝えられます。東の道はアレクサンドリア方面へ、西の道はカタバトモスを経てキュレネへ。', ref: srcP, dx: 0, dy: -14});
      rec(par, 'siwa_road', [5, 7], 'シーワへ向かう道', 'アリアノスとディオドロスは、アレクサンドロス大王が海岸沿いにパライトニオンまで進み、そこから南の砂漠へ入ってアンモンの神託所へ向かったと記す。', srcP, '前331年の記事');
      const srcC = {title: 'Wikipedia, Sallum（古代のカタバトモス・マイオル）', url: W('Sallum')};
      const cat = city({id: 'w_catabathmus', name: 'カタバトモス・マイオル', ancient: 'Katabathmos Megas / Catabathmus Maior（現サッルーム）', region: 'エジプトとキュレナイカの境', area: '北アフリカ', lat: 31.55, lng: 25.16, profile: 'africa',
        sub: '高原が海へ落ちる「大きな下り坂」', layout: {seed: 172, sea: [{side: 'up', w: 3}], green: 1},
        desc: '「カタバトモス」は下り坂の意味。リビアの高原が海へ向かって急に落ちる場所で、古代の地理書はここをエジプトとキュレナイカの境に数えました。東の道はパライトニオンへ、西の道はマルマリカの海岸を経てキュレネへ。', ref: srcC, dx: 0, dy: 16});
      rec(cat, 'border', [10, 3], '境とされた坂', 'サルスティウス『ユグルタ戦記』19は、カタバトモスをエジプトとアフリカを分ける場所と述べる。ストラボンやプリニウスもこの坂を地方の境に挙げる。', srcC, '前1世紀〜1世紀の地理書');
      const srcD = {title: 'Wikipedia, Temple of Dakka（プセルキスのトト神殿）', url: W('Temple_of_Dakka')};
      const pse = city({id: 'w_pselchis', name: 'プセルキス', ancient: 'Pselchis（現ダッカ）', region: '下ヌビア（ドデカスコイノス）', area: 'ヌビア', lat: 23.19, lng: 32.76, profile: 'nubia', theme: 'egypt', bg: 'egypt',
        sub: 'プヌブスのトト神の神殿', layout: {seed: 173, temple: [4, 2], green: 2},
        desc: 'ドデカスコイノスの町。メロエの王アルカマニ（エルガメネス）とプトレマイオス4世が建て、アウグストゥスの時代に増築されたトト神の神殿がある。総督ペトロニウスがここでメロエの軍を破ったとストラボンは伝える。ナイルは東の街道の向こう。', ref: srcD, dx: -14, dy: 0, anchor: 'end'});
      rec(pse, 'thoth', [4, 4], 'プヌブスのトトの神殿', '神殿は川と平行に南北の軸を持ち、塔門（高さ約12 m）が本殿から離れて立つ。メロエの王とプトレマイオス朝の王が同じ神殿に名を残している。', srcD, '前3世紀〜1世紀');
      const srcK = {title: 'Wikipedia, Temple of Kalabsha（タルミスのマンドゥリス神殿）', url: W('Temple_of_Kalabsha')};
      const tal = city({id: 'w_talmis', name: 'タルミス', ancient: 'Talmis（現カラブシャ）', region: '下ヌビア（ドデカスコイノス）', area: 'ヌビア', lat: 23.55, lng: 32.87, profile: 'nubia', theme: 'egypt', bg: 'egypt',
        sub: 'マンドゥリス神の神殿（カラブシャ神殿）', layout: {seed: 174, temple: [4, 2], green: 2},
        desc: 'ドデカスコイノスの町。アスワンの南およそ50 km、ナイルの西岸にある。ヌビアの太陽神マンドゥリス（エジプト語でメルウル）の神殿は、アウグストゥスの時代にアメンヘテプ2世の古い聖所の上に建てられた。下ヌビアで最も大きい独立した神殿だが、浮彫は仕上がらないまま残った。東の道はナイルの街道へ、西の道は南のプセルキスへ。', ref: srcK, dx: 14, dy: 0});
      rec(tal, 'mandulis', [4, 4], 'マンドゥリスの神殿', '砂岩の神殿は長さ約76 m、幅約22 m。塔門は神殿の軸に対して少し斜めに立ち、三方に柱廊のある前庭、列柱室、二つの前室と聖所が続く。浮彫の王はアウグストゥスで、塔門と前庭の壁は彫られないまま残った。', srcK, '前1世紀末〜1世紀');
      rec(tal, 'besarion', [9, 6], '豚を追い出す布告', 'オンボスとエレファンティネの長官アウレリウス・ベサリオンは、神事のために豚をタルミスから追い出すよう命じた。布告は、前庭と列柱室を仕切る壁にギリシア語で刻まれている。', srcK, '249年ごろ');
    }
    /*mh-new-towns-end*/
