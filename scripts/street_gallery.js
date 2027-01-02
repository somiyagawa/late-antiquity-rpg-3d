  // Supplemental narrative scenes. Keep documentary plates and study rows
  // intact. Only the selected card creates an image element.
  const sceneByRecord = new Map();
  const scenes = [];
  const sceneEnglish = () => !document.documentElement.lang.startsWith('ja');
  function sceneRecords(ids) {
    const found=[];
    if(typeof INTERIOR_ZONES==='undefined')return found;
    const zones=Object.values(INTERIOR_ZONES);
    for(const id of ids){
      const zone=zones.find(z=>id.startsWith(z.id+'_')&&z.furniture?.some(f=>f.id===id));
      const lore=zone?.furniture.find(f=>f.id===id)?.lore;
      if(lore?.sourceUrl&&!found.some(q=>q.url===lore.sourceUrl))
        found.push({url:lore.sourceUrl,title:lore.sourceTitle,evidence:lore.title});
      const row=studyRowFor(id);
      if(row?.sourceUrl&&!found.some(q=>q.url===row.sourceUrl))
        found.push({url:row.sourceUrl,title:row.sourceTitle,evidence:row.title});
    }
    return found;
  }
  const subjects = [
    ["avenue","./assets/scenes/avenue-a7e183eb68.jpg","alexandria_polis_streets alexandria_polis_avenue alexandria_q_rhakotis_street","柱廊のある大通り","The colonnaded avenue","柱の影を歩く人と、車の通る日なたを見比べよう。","Compare the shaded footway with the sunlit road where the cart passes."],
    ["market","./assets/scenes/market-b6791c1b3e.jpg","alexandria_polis_people","市場でイチジクを選ぶ","Choosing figs at the market","天幕の下で客が実を確かめる。通りを行き交う人々の服装にも注目。","A buyer inspects a fig beneath an awning. Look at the different clothes worn by passers-by."],
    ["houses","./assets/scenes/houses-c92c9f9957.jpg","alexandria_polis_houses alexandria_rhakotis_houses","石造りの家の屋上","Roofs of stone houses","手前の平らな屋根の向こうに、半円筒形のヴォールトが見える。","Beyond the flat terrace, a barrel vault curves over the next building."],
    ["obelisks","./assets/scenes/obelisks-d014764bc2.jpg","alexandria_polis_caesareum alexandria_caesareum_obelisks alexandria_caesareum_sebasteum","港の二本のオベリスク","Two obelisks by the harbour","船の帆柱と石の塔を見比べよう。碑文は描いていない。","Compare the stone shafts with the masts beyond. The inscriptions are omitted."],
    ["causeway","./assets/scenes/causeway-d5cc5a076d.jpg","alexandria_polis_heptastadion lm_alex_canopus pharos_terrace_heptastadion district_alexandria_harbour_record_district_record_alexandria_causeway","島へ渡る堤道","The causeway to Pharos","塔へ向かう道の両側に水面が広がる。橋の構造は省略した。","Water lies on both sides of the road to the lighthouse. Bridge details are omitted."],
    ["quay","./assets/scenes/quay-58ed68a7bb.jpg","alexandria_polis_emporium district_alexandria_harbour_record_district_record_alexandria_grain","大港の倉と荷役","Warehouses on the Great Harbour","船から肩に荷を担ぐ人と、荷を記録する人を探そう。","Follow a sack from the ship to the porter. Can you spot the clerk keeping count?"],
    ["ship","./assets/scenes/ship-55b80aa080.jpg","alexandria_polis_isis_ship v15_med_ship_sail","横帆を張る穀物船","A grain ship under sail","大きな横帆と、船尾の舵櫂に注目。イシス号の船形は推定。","Notice the square sail and the steering oar at the stern. The shape of the Isis is conjectural."],
    ["palace","./assets/scenes/palace-cabbf53c22.jpg","alexandria_polis_palaces alexandria_polis_antirrhodos alexandria_polis_lochias alexandria_q_brucheion_palaces","王宮と船着き場","Palaces by the water","水際から丘へと続く建物。個々の宮殿の位置や形は想像で補った。","The view rises from the landing to a series of terraces. The positions and forms of individual palaces are imagined."],
    ["teacher","./assets/scenes/teacher-75c5ba0a92.jpg","alexandria_polis_philosophers alexandria_polis_anatolius alexandria_mouseion_court_exedra alexandria_gymnasium_exedra learn_alex_philosopher_ammonius","木陰の問答","A lesson in the shade","指を折って論点を示す教師と、巻物を膝に置く聞き手。特定の人物の肖像ではない。","A teacher counts off an argument on his fingers while a listener holds a roll. These are imagined people."],
    ["books","./assets/scenes/books-0185fc56da.jpg","v13_alex_bookmarket_record_0 v13_alex_bookmarket_record_1 library_rolls_v13_record_1","書店で巻物を受け取る","At the bookseller’s stall","売り手が手渡す巻物の紐と、奥の筒形の書箱を見てみよう。","Look for the cord around the roll and the upright cases behind the bookseller."],
    ["dining","./assets/scenes/dining-7824beca12.jpg","alexandria_polis_mouseion_strabo alexandria_polis_mouseion_caracalla alexandria_mouseion_court_oikos alexandria_mouseion_court_table mouseion_oikos_mess","ムセイオンの食卓","Dining at the Mouseion","パンとオリーブを囲んで話す学者たち。献立と席の並びは創作。","Scholars talk over bread and olives. The menu and seating are imagined."],
    ["scribe","./assets/scenes/scribe-958015c17e.jpg","alexandria_mouseion_court_east alexandria_caesareum_library alexandria_serapeum_court_library library_scribes_v13_record_0 mouseion_scriptorium_aristophanes","写す人と照合する人","Copying and checking a roll","窓から入る光が筆先を照らす。文字の形や本文は再現していない。","Light falls across a reed pen while a second reader checks a roll. The marks do not reproduce a text."],
    ["court","./assets/scenes/court-e13530ba17.jpg","alexandria_polis_serapeum_plan alexandria_polis_serapeum_ammianus alexandria_serapeum_court_plan alexandria_serapeum_court_temple alexandria_serapeum_court_ammianus v13_alex_serapeum_record_0","セラペイオンの中庭から","The Serapeum courtyard","白い柱廊の奥に赤い石の柱が並ぶ。破風の彫刻と港の見え方は創作。","Red columns stand beyond the pale portico. The pediment sculpture and view of the harbour are imagined."],
    ["statue","./assets/scenes/statue-16e9f874f3.jpg","alexandria_polis_serapis_origin alexandria_polis_serapis_statue alexandria_serapeum_cella_statue_clement","セラピスの坐像","An imagined statue of Serapis","頭上の筒形の飾りと青黒い像の表面に注目。材質や大きさは推定。","Notice the cylindrical headdress and the blue-black surface. The size and materials are conjectural."],
    ["water","./assets/scenes/water-47b24482f2.jpg","alexandria_polis_serapeum_nilometer alexandria_serapeum_court_nilometer","水面へ下りる階段","Steps to the water","水が上がると何段目まで隠れるだろう。階段の寸法と測り方は想像で補った。","How many steps would disappear as the water rose? The stair dimensions and measuring method are imagined."],
    ["tombs","./assets/scenes/tombs-b93e67fbb6.jpg","alexandria_polis_gabbari alexandria_polis_necropolis","岩壁の奥の埋葬室","Burial niches in the rock","横長の穴が何段も並んでいる。ガッバリの特定の墓の再現ではない。","Rows of long burial niches line the passage. This scene does not represent a particular tomb at Gabbari."],
    ["theatre","./assets/scenes/theatre-4df3758a46.jpg","alexandria_polis_theatre alexandria_theatre_place alexandria_theatre_seats alexandria_theatre_audience alexandria_theatre_kitharode alexandria_theatre_logeion","港を望む劇場","A theatre above the harbour","弧を描く客席から竪琴弾きに視線が集まる。海への眺望と舞台は推定。","The curved seating draws attention to a lyre player. The stage and the sightline to the sea are conjectural."],
    ["gymnasium","./assets/scenes/gymnasium-ab2e30254c.jpg","alexandria_polis_gymnasium alexandria_gymnasium_beautiful alexandria_gymnasium_paradromis alexandria_gymnasium_palaestra","ギュムナシオンを走る人々","Runners at the gymnasium","柱廊の陰と日なたの走路。服装と走路の位置は想像で補った。","Two runners pass a shaded colonnade. Their clothing and the track’s position are imagined."],
    ["sema","./assets/scenes/sema-6639652e52.jpg","alexandria_polis_sema alexandria_sema_enclosure alexandria_sema_sealed alexandria_sema_ptolemaeum","王墓の閉ざされた扉","The closed doors of the royal tombs","扉の前で歩みを止める人々。墓所の所在地も外観も確定できない。","Visitors pause before a gate. The location and appearance of the royal tombs remain uncertain."],
    ["paneion","./assets/scenes/paneion-5a79b39b1b.jpg","alexandria_polis_paneion alexandria_paneion_top_view alexandria_paneion_strabo","高みから見渡す街","A view from the Paneion","通りを目でたどると港が見える。地形と建物の位置は模式的に描いた。","Follow the avenue towards the harbour. The terrain and buildings are freely arranged."],
    ["ostraca","./assets/scenes/ostraca-824401b778.jpg","narmouthis_sanctuary_ostraca lm_narm_ostraca","陶片に筆を走らせる","Writing on a potsherd","土器の破片を手に、葦筆で書きつける。出土文書の文字は再現していない。","A writer steadies a potsherd and uses a reed pen. No excavated text is reproduced.","narmouthis","ナルムティス","Narmouthis"],
    ["tablets","./assets/scenes/tablets-4a3b0dbffc.jpg","kellis_enclosure_books","冊子の木の葉を作る","Making wooden leaves for a codex","薄い板の端にある綴じ穴に注目。工具の使い方は推定。","Look for the binding holes along the edges of the thin boards. The working technique is conjectural.","kellis","ケリス","Kellis"],
    ["linen","./assets/scenes/linen-02dc29a216.jpg","panopolis_min_linen","糸を紡ぎ、亜麻布を織る","Spinning and weaving linen","手前の紡錘と機に張った経糸を探そう。機の形式は一例。","Look for the spindles and the taut warp threads. This is one possible loom arrangement.","panopolis","パノポリス","Panopolis"],
    ["letter","./assets/scenes/letter-f8af6702e9.jpg","kellis_enclosure_makarios kellis_enclosure_pamour","オアシスに届いた手紙","A letter reaches the oasis","折り畳んだ手紙を紐で留めている。後の時代の書簡をもとにした場面。","A cord holds the folded letter shut. The scene draws on later correspondence.","kellis","ケリス","Kellis"],
    ["glass","./assets/scenes/glass-c5b010198e.jpg","alexandria_house_glass_letter","炉の前でガラスを吹く","Blowing glass at the furnace","吹き竿の先で膨らむガラスと、冷えた器の色を見比べよう。","Compare the glowing glass at the end of the blowpipe with the cooled vessels on the bench."],
    ["care","./assets/scenes/care-1d478f400f.jpg","alexandria_polis_christians learn_alex_reader_plague","病人に水を運ぶ","Bringing water to the sick","病床に寄り添い、水を差し出す場面。手紙に登場する特定の人物を描いたものではない。","A woman offers water at a bedside. The figures are imagined, without identifying anyone in the letter."],
    ["lesson","./assets/scenes/lesson-d842bb8c05.jpg","alexandria_polis_manichaeans","灯火のもとで教えを聞く","Listening by lamplight","小さな集まりで白衣の語り手に耳を傾ける人々。服装と場所は推定。","Listeners gather around a speaker in white. The clothing and meeting place are conjectural."],
    ["poseidium","./assets/scenes/poseidium-7ab7ddafbe.jpg","alexandria_polis_poseidium","海へ張り出すポセイディオン","The projecting Poseidion","神殿から長い突堤の先へと目を移そう。ティモニオンの外観と距離は推定。","Follow the mole past the temple to its tip. The Timonion’s appearance and the distances are conjectural."],
    ["kibotos","./assets/scenes/kibotos-20732002cc.jpg","alexandria_polis_kibotos","キボートスの舟と船倉","Boats in the Kibotos","船倉の前から奥の運河へ、小舟の通れる水路をたどってみよう。","Trace the channel from the ship sheds to the canal in the distance."],
    ["grid","./assets/scenes/grid-c95fe730b4.jpg","alexandria_polis_map","街路を上から眺める","The street grid from above","直角に交わる道に注目。街並みの想像図で、ボッティの地図や測量図とは異なる。","Look for streets crossing at right angles. This imagined cityscape takes liberties with the street widths and shoreline shown on Botti’s plan."],
    ["mosaic","./assets/scenes/mosaic-41b9dc9b08.jpg","alexandria_house_birds_mosaic","足もとの鳥たち","Birds underfoot","小さな石の色と向きで羽毛を表す。鳥の種類と並びは創作。","Look at the colours and angles of the little stones forming the feathers. The choice and arrangement of birds are imagined."],
    ["mithras","./assets/scenes/mithras-5722535727.jpg","alexandria_polis_mithras","灯火に照らされた聖所","A lamplit sanctuary","通路を挟む長い腰掛けに注目。一般的なミトラス神域を参考にした想像図。当地の平面は不明。","Notice the benches facing each other across the aisle. This imagined Mithraic sanctuary follows a general type. The local plan is unknown."],
    ["question","./assets/scenes/question-30b2d67419.jpg","alexandria_polis_mouseion_hadrian","問いを受けた教師たち","The scholars hear a question","のちに書かれた伝記の逸話から、教師たちが答えを考える一瞬を想像した。","A scene inspired by a later biography. The scholars pause to consider their answer."],
    ["siege","./assets/scenes/siege-1f754ced02.jpg","alexandria_polis_pyrucheium","包囲下の街を出る","Leaving a besieged district","夜のうちに避難する人々。包囲の年は不明で、門と道筋は想像で補った。","Families leave under cover of darkness. The year is uncertain, and the gate and route are imagined."],
    ["school","./assets/scenes/school-ac913b8e49.jpg","alexandria_house_school_tablet library_scribes_v13_record_2","蝋板に書く","Writing on wax","木枠の中の蝋と、文字を刻む尖筆に注目。練習文は再現していない。","Notice the wax inside the wooden frame and the pointed stylus. The exercise text is omitted."]
  ];
  for(const [slug,url,records,ja,en,description,detail,cityId='alexandria',cityJa='アレクサンドリア',cityEn='Alexandria'] of subjects){
    const ids=records.split(' '),key='scene_'+slug;
    const item={
      key,cityId,ids,image:url,width:756,height:500,study:true,scene:true,
      get title(){return sceneEnglish()?en:ja},
      get cityName(){return sceneEnglish()?cityEn:cityJa},
      get alt(){return this.title+' — '+this.caption},
      get caption(){return sceneEnglish()?detail:description},
      get medium(){return sceneEnglish()?'Imagined scene':'想像図'},
      get period(){return sceneEnglish()?'Roman Egypt':'ローマ期のエジプト'},
      get credit(){return sceneEnglish()?'Imagined scene · AI illustration':'想像図・AIによる挿絵'},
      get evidence(){return [this.caption]},
      get imagination(){return [sceneEnglish()?
        'The people, colours and arrangement are artistic choices. See the discovery record for the date and evidence.':
        '人物・配色・配置は創作を含みます。時代と根拠は発見の記録で確認できます。']},
      get sources(){return sceneRecords(ids)}
    };
    scenes.push(item);
    for(const id of ids)sceneByRecord.set(id,item);
  }
  // A literary scene and a domestic comparison. Dates belong to the
  // evidence and need not coincide with the date of the player's visit.
  const closeStudies = [
    {
      id:'papyrus_john', key:'scene_ropebed', image:'./assets/scenes/ropebed-048be634b3.jpg',
      related:['scene_durafont','study-lm_dura_church'],
      title:['池のほとりの寝台','A bed beside the pool'],
      period:['エルサレムを舞台とする物語と3世紀のシリアの壁画','A story set in Jerusalem and a third-century painting from Syria'],
      alt:['石敷きの上に、短い脚のついた木枠の寝台。帯を縦横に渡した寝床の端に赤い布がある。','A short-legged wooden bed on stone paving. A red cloth lies at one end of a lattice of woven straps.'],
      caption:['病人を支えていた寝台を、今度はその人が持ち上げて歩きます。ドゥラの壁画を右から左にたどると、横たわる姿と寝台を運ぶ姿が一枚の中に見えます。','First the bed supports the man. Then he carries it away. Read the Dura painting from right to left to see him twice, lying down and then walking with his bed.'],
      evidence:['断片P52に残るのは第18章です。この絵の題材となった第5章8〜9節には、寝床（κράβαττον）を持ち上げる動作が出てきます。格子の手がかりはドゥラの洗礼室北壁に描かれた寝台です。','P52 preserves part of chapter 18. The scene here comes from chapter 5. John 5:8–9 describes lifting the bed (κράβαττον). The grid comes from the bed depicted on the north wall of the baptistery at Dura.'],
      limits:['壁画をヨハネ第5章の場面とみるのは一説です。本文は寝台の構造を記しません。木枠に帯を張る作り方、布と池畔の舗装は想像です。','Identifying the mural with John 5 is one interpretation. The text gives no construction details. The straps stretched over wood, the cloth and the paving are conjectural.'],
      source:['『ヨハネによる福音書』5章2〜9節（SBLGNT）','John 5:2–9, SBL Greek New Testament'],
      url:'https://www.thekoinebible.com/text/sblgnt/john/05.html',
      note:['池の場所と、寝床を取り上げて歩く場面。','The setting by the pool and the man taking up his bed and walking.'],
      textTitle:['イェール大学美術館 1932.1202「中風の人の癒やし」','Yale University Art Gallery 1932.1202, Christ Healing the Paralytic'],
      textUrl:'https://isaw.nyu.edu/exhibitions/edge-of-empires/highlights/christ-healing-paralytic',
      textNote:['ニューヨーク大学古代世界研究所の展覧会解説。同じ人物を二度描く構成と聖書の典拠候補。','The NYU ISAW exhibition entry discusses the repeated figure and a possible biblical source.'],
      additionalSources:[{title:['L. W. Hurtado「P52と聖名略記」','L. W. Hurtado, P52 and the Nomina Sacra'],url:'https://era.ed.ac.uk/retrieve/1470/P52_TB_article.pdf#page=1',note:['冒頭で断片の表裏に残る第18章の箇所を特定。','The introduction identifies passages from chapter 18 on both sides of the fragment.']}]
    },
    {
      id:'lm_dura_church', key:'scene_durafont', image:'./assets/scenes/durafont-d88a6eeec5.jpg',
      cityId:'dura', city:['ドゥラ・エウロポス','Dura-Europos'], photoKey:'study-lm_dura_church', related:['scene_ropebed','study-lm_dura_church'],
      title:['星空の下の洗礼槽','A font beneath a painted sky'],
      period:['シリア、ドゥラ・エウロポス、3世紀中頃','Dura-Europos, Syria, mid-third century CE'],
      alt:['小部屋の奥の長方形の水槽を、柱で支えた天蓋が覆う。青地に白い点を散らした天蓋の下に羊飼いの絵がある。','At the end of a small room, columns support a canopy over a rectangular basin. A shepherd is painted beneath the white-dotted blue vault.'],
      caption:['水槽の上を見上げてみましょう。天蓋の内側から部屋の天井へ、濃い青地に白い星のような点が続きます。同じ町のミトラス神殿にも、よく似た星空がありました。','Look up from the basin. White dots like stars speckle the deep blue of both the vault and the ceiling. A similar sky appeared in the town’s Mithraeum.'],
      evidence:['第6室の西壁に沿って、防水仕上げの槽が設けられました。1932年の発掘写真にはその上の「善き羊飼い」が残り、向かって右の北壁には病人の癒やしが描かれていました。','A waterproofed basin stood against the west wall of Room 6. A 1932 excavation photograph shows the Good Shepherd above it. The healing scene occupied the north wall, to the viewer’s right.'],
      limits:['この部屋を洗礼室とみる通説に沿った復元です。壁画の欠けた部分、色の鮮やかさ、光の入り方と水位は推定です。','This view follows the prevailing interpretation of the room as a baptistery. Missing areas of paint, colour intensity, lighting and water level are reconstructed.'],
      source:['イェール大学美術館「キリスト教施設」','Yale University Art Gallery, Christian Building'],
      url:'https://duraeuropos.artgallery.yale.edu/christian-building',
      note:['洗礼室の平面図、天蓋と壁画の発掘写真、各壁の図像。','Plan, excavation photographs of the canopy and paintings, and placement of scenes.'],
      textTitle:['C. Leon Angelo・J. Silver（2024）ドゥラのキリスト教施設、279〜281頁','C. Leon Angelo and J. Silver (2024), The Christian Building in Context, pp. 279–281'],
      textUrl:'https://doi.org/10.1017/S1047759424000126',
      textNote:['第6室の改造、天井と天蓋の青地と白点、同市の祭祀空間との比較。','Changes to Room 6, white dots on blue on both ceiling and vault, and parallels in local cult buildings.']
    },
    {
      id:'papyrus_thoth', key:'scene_votivebird', image:'./assets/scenes/votivebird-0f0f826df1.jpg',
      related:['plate_tuna_excavated_ibis','scene_tunasteps'],
      title:['木の胴に羽を描く','Painting feathers on wood'],
      period:['エジプト、紀元前600〜30年の像を参考に','After an Egyptian figure dated 600–30 BCE'],
      alt:['工房の台で、青銅の長いくちばしが光るトキ像。白い胴の細い黒線が尾で密になり、手前に筆と顔料皿がある。','A bronze bill catches the light on a workshop bench. Fine dark strokes gather at the tail of a white ibis figure. A brush and dish of pigment lie in front.'],
      caption:['白い胴から尾へ、細い筆の線を追ってみよう。木に亜麻布をかぶせ、下地を塗って白く彩色し、その上に羽を描いています。頭には光を反射する青銅を使いました。','Follow the fine strokes towards the tail. The maker covered wood with linen, applied a ground and white paint, then painted in the feathers. Bronze gives the head its sheen.'],
      evidence:['『トトの書』で「知を愛する者」と語り合う神は、トトと考えられています。トトの聖鳥トキの像は神域や墓域に奉納されました。彩色はメトロポリタン美術館の像を参考にしました。','The divine partner of the one who loves knowledge in the Book of Thoth is probably Thoth. Figures of his sacred ibis were dedicated at sanctuaries and burial grounds. The painted finish here follows evidence from The Met.'],
      limits:['写本より古い像を手がかりに、失われた彩色と工房を想像しました。巻物に描かれた場面ではありません。比較写真はトゥナ出土の別の像です。','This earlier sculpture inspired a reconstruction of its worn paint and an imagined workshop. The scene is not an illustration from a manuscript. The comparison photograph shows a different ibis from Tuna.'],
      source:['メトロポリタン美術館「トキ」53.185a','The Met, Ibis, 53.185a'],
      url:'https://www.metmuseum.org/art/collection/search/546053',
      note:['全長47 cm。頭と胴の材質、布と下地の層、尾に集まる細い羽の表現。','Length 47 cm. The separate materials, linen and gesso layers and fine feathers concentrated at the tail.'],
      textTitle:['ジョンズ・ホプキンズ大学『古代エジプトのトトの書』（2005年）','Johns Hopkins University, The Ancient Egyptian Book of Thoth (2005)'],
      textUrl:'https://neareast.jhu.edu/faculty-books/the-ancient-egyptian-book-of-thoth/',
      textNote:['デモティック写本の年代と、対話相手をトトとする解釈。','Graeco-Roman witnesses and the proposed identification of the divine speaker.'],
      additionalSources:[{title:['東京国立博物館「鴇像」TJ-4832','Tokyo National Museum, Ibis, TJ-4832'],url:'https://www.tnm.jp/modules/r_collection/index.php?colid=TJ4832&controller=dtl&lang=ja',note:['トゥナ出土の木と青銅の像。奉納の習慣と比較写真の出土地。','Dedication of ibis figures and the provenance of the wood and bronze example in the comparison photograph.']}]
    },
    {
      id:'w_hermopolis_tuna', key:'scene_tunasteps', image:'./assets/scenes/tunasteps-bca8590ffa.jpg',
      cityId:'w_hermopolis', city:['ヘルモポリス','Hermopolis'], photoKey:'plate_w_tuna_el_gebel_sanctuary',
      related:['scene_votivebird','plate_w_tuna_el_gebel_sanctuary','study-w_hermopolis_tuna'],
      title:['地下回廊の階段はどこへ？','Where do the underground steps lead?'],
      period:['ヘルモポリス西方、トゥナ・エル＝ゲベル、プトレマイオス朝初期','Tuna el-Gebel, west of Hermopolis, early Ptolemaic period'],
      alt:['地下回廊に灯火を持つ人が立つ。石灰岩の階段の先に、幾重もの枠の中に座ったヒヒの絵があり、脇に石の供物台がある。','A lamp bearer stands in a rock-cut corridor. Limestone steps lead to a painting of a seated baboon within nested frames. A stone offering table stands nearby.'],
      caption:['小さな階段を上った先には、扉のような枠が幾重にも重なります。ヒヒを描いた壁の向こうにあるのは、動物のミイラを納めて封じたくぼみです。手前には供物を置く台があります。','At the top of the steps, painted frames suggest a series of doorways. Behind the baboon painting lies a sealed recess for an animal mummy. An offering table stands in front.'],
      evidence:['地下回廊では壁のくぼみを日干し煉瓦で閉じ、表面を塗り固めた例があります。C区の通路には滑らかに仕上げた石灰岩の階段が残り、封鎖面の装飾には台座に座るヒヒやトキが知られます。','Some recesses were closed with mudbrick and plastered. Smooth limestone stairs survive in gallery C. Painted closures could show a baboon or ibis on a pedestal.'],
      limits:['C区の階段と、複数の場所で確認された装飾や祭祀設備を組み合わせました。特定の壁画の復元ではなく、段数、色、灯火と人物は想像です。','This combines stairs in gallery C with decoration and fittings from several installations. The painting, step count, colours, lamps and visitor are imagined.'],
      source:['K. A. Schlüter「トゥナ・エル＝ゲベルのオシリス動物墓地」図1〜3','K. A. Schlüter, The Burial Ground for Osiris-(NN)-Animals at Tuna el-Gebel, figs. 1–3'],
      url:'https://www.sidestone.com/openaccess/9789088907722.pdf#page=307',
      note:['通路C-B西壁の調査図、階段が残る壁龕W38・W40の写真、封鎖面の装飾。','Survey of the west wall of C-B, photographs of steps at niches W38 and W40 and discussion of painted closures.'],
      textTitle:['M. C. Flossmann-Schütze、トゥナ調査40年、BSFE 190（2014年）','M. C. Flossmann-Schütze, 40 ans de recherches à Touna el-Gebel, BSFE 190 (2014)'],
      textUrl:'https://www.persee.fr/doc/bsfe_0037-9379_2014_num_190_1_1222?pageId=T1_10',
      textNote:['初期プトレマイオス朝の地下祭祀空間と供物台。','Early Ptolemaic cult spaces and offering tables in the galleries.']
    },
    {
      id:'papyrus_pindar', key:'scene_reins', image:'./assets/scenes/reins-e302b927e8.jpg',
      related:['scene_cyreneshaft','study-w_cyrene_zeus'],
      title:['御者の手に残った手綱','Reins in the charioteer’s hand'],
      period:['デルフォイ、紀元前462年のピュティア祭','Delphi, Pythian Games of 462 BCE'],
      alt:['白い衣を着た御者が右手で平たい革の手綱を束ねる。馬に向かって張った帯の端が、手元で波打って垂れている。','A driver in white gathers flat leather reins in his right hand. The straps stretch taut towards the horses and fall in loose curves behind his fist.'],
      caption:['馬の方へぴんと張った手綱に注目。御者はこれを引いたり緩めたりして馬を操ります。ピンダロスは、激しい競走を終えても手綱が傷一つ負わなかったと歌いました。','Follow the taut reins towards the horses. By taking up the slack or letting it out, the driver guides his team. Pindar marvels that the reins survived the race undamaged.'],
      evidence:['この図の題材は、巻頭に掲げた詩とは別の「ピュティア祝勝歌」第5歌です。キュレネ王アルケシラオスの勝利をたたえ、御者カッロトスと、無事に競走を終えて奉納された馬具を歌います。','This scene comes from Pythian 5, a different ode from the opening quoted on the roll. It celebrates King Arcesilas of Cyrene, naming the driver Carrhotus and describing the equipment dedicated after the race.'],
      limits:['衣のひだと右手の手綱は、別の勝利を記念したデルフォイの青銅御者像を参考にしました。革の色や本数、握り方、遠景の神殿は想像です。','The folds of the tunic and reins in the right hand draw on the bronze Charioteer at Delphi, commemorating a different victory. The leather colour, strap count, grip and distant temple are conjectural.'],
      source:['ピンダロス「ピュティア祝勝歌」第5歌、20〜40行','Pindar, Pythian 5, lines 20–40'],
      url:'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0033.tlg002.perseus-eng3:5/',
      note:['D. A. Svarlien 英訳。御者の名、手綱と奉納の描写。','D. A. Svarlien’s translation names the driver and describes the reins and dedication.'],
      textTitle:['フォキス考古局「デルフォイの御者」','Ephorate of Antiquities of Phocis, The Charioteer of Delphi'],
      textUrl:'https://www.e-delphi.gr/en-gb/museum/selectedexhibits/%CF%84hecharioteer.aspx',
      textNote:['ポリュザロス奉納の青銅像。長いキトンと右手に残る手綱を参照。','The long chiton and surviving reins of the bronze dedicated by Polyzalos.']
    },
    {
      id:'w_cyrene_zeus', key:'scene_cyreneshaft', image:'./assets/scenes/cyreneshaft-1e9bc8b7c3.jpg',
      cityId:'w_cyrene', city:['キュレネ','Cyrene'], related:['scene_reins'],
      title:['ゼウス神殿の二色の大理石','Two marbles at the temple of Zeus'],
      period:['キュレネ、紀元後2世紀半ばの神室修復','Cyrene, restoration of the cella in the mid-second century CE'],
      alt:['緑の縞がうねる太い柱が、白い石の柱礎に立つ。外套をまとった人が柱の脇を通り、左奥には丘の町が見える。','Thick columns veined in green rise from pale marble bases. A cloaked visitor walks past, with the hillside town visible to the left.'],
      caption:['緑の縞を下までたどると、白い石に切り替わります。柱を支えるこの石が柱礎です。丸く張り出す二つの帯の間に、深いくぼみが影を落としています。','Follow the green veins down the shaft to the change of stone. The pale block supporting the shaft is its base. Look for the shadow in the hollow between the two rounded mouldings.'],
      evidence:['キュレネの北東の丘に建つ神殿です。ローマ時代の神室修復には、柱身にチポリーノ大理石、柱礎にはプロコンネソス産の大理石が使われました。研究報告の図10にアッティカ式の柱礎が載っています。','The temple stood on the northeastern hill of Cyrene. The Roman restoration of its inner chamber used cipollino shafts and bases of marble from Proconnesos. Figure 10 of the study shows an Attic base.'],
      limits:['石材の違いを見せるために神室の入口に柱を配した想像図です。柱間、石目、人物の大きさと町の眺めは推定です。キュレネ王の戦車競走の勝利から約600年後にあたります。','The doorway setting illustrates the contrast of materials. The spacing, veining, human scale and view are conjectural. This repair came about six centuries after the chariot victory of the king of Cyrene.'],
      source:['Rekowska ほか（2026）キュレナイカの大理石、図10','Rekowska et al. (2026), marble in Cyrenaica, fig. 10'],
      url:'https://bop.unibe.ch/PR/article/download/12490/16597?inline=1',
      note:['神室の修復年代、柱身と柱礎に使った石の区別。','Date of the cella restoration and the different marbles of shaft and base.'],
      textTitle:['Goodchild・Reynolds・Herington（1958）「キュレネのゼウス神殿」','Goodchild, Reynolds and Herington (1958), The Temple of Zeus at Cyrene'],
      textUrl:'https://www.cambridge.org/core/journals/papers-of-the-british-school-at-rome/article/abs/temple-of-zeus-at-cyrene/DFF420FCF06084153F0958CF41F0D530',
      textNote:['冒頭に神殿の位置と神室の発掘経緯。','The opening paragraph locates the temple and traces the excavation of its cella.']
    },
    {
      id:'papyrus_pinakes', key:'scene_sillybos', image:'./assets/scenes/sillybos-5886ce3c33.jpg',
      related:['scene_ephesushall','study-w_ephesus_celsus'],
      title:['巻物を開かずに読む書名札','A title tag on a closed roll'],
      period:['ローマ期エジプトの比較例（1〜3世紀）','Roman Egypt, first to third centuries CE, for comparison'],
      alt:['机の上のパピルス巻物から細い札が垂れ、墨で ΙΛΙΑΔΟϹ と Β が二段に記されている。奥の筒には巻物が立つ。','A narrow label drapes over a papyrus roll. ΙΛΙΑΔΟϹ and Β appear in ink on separate lines. More rolls stand in a case behind it.'],
      caption:['札の Β は「二」。目当ての作品をカリマコスの書誌で調べたら、今度は巻物の山から『イリアス』第2歌を探してみよう。外に書名札があれば、一巻ずつ開かずに選べます。','Β means two. Once you have looked up a work in the bibliography of Callimachus, how do you pick out Book 2 of the Iliad? A title tag lets you identify the roll without opening it.'],
      evidence:['巻物の外には、パピルスや羊皮紙の札を貼るか結びました。オクシュリュンコス出土の書名札の一つには、ヘルマルコス『エンペドクレス論駁』第9巻とあります。','Papyrus or parchment tags could be glued or tied to rolls. One surviving tag from Oxyrhynchus identifies Book 9 of Against Empedocles by Hermarchus.'],
      limits:['前3世紀の『ピナケス』より後の資料を使った作例です。『イリアス』第2歌と日付を記す実物は幅広く、読書メモの可能性があります。図の細い札、書体と二行の配置は創作です。','These examples postdate the third-century BCE Pinakes. The broad slip naming Iliad 2 with a date may have been a reading note. The narrow label with this wording, script and line break is imagined.'],
      source:['オックスフォード大学「書記と学者」書名と札の節','Oxford, Scribes and Scholars, Book Titles and Tags'],
      url:'https://oxyrhynchus.site.ox.ac.uk/scribes-and-scholars',
      note:['書名札（シッリュボス）の材質、留め方と、読書メモとの区別。','Materials and attachment of a sillybos and its distinction from a reading note.'],
      textTitle:['書名札 P.Oxy. XLVII 3318','Title tag, P.Oxy. XLVII 3318'],
      textUrl:'https://papyri.info/current/59981',
      textNote:['1〜2世紀のパピルス製の札。作品名と巻数。','First- or second-century papyrus title tag with book number.'],
      additionalSources:[{
        title:['『イリアス』の紙片 P.Oxy. XXXI 2605','Iliad slip, P.Oxy. XXXI 2605'],
        url:'https://papyri.info/current/60895',
        note:['3世紀のオクシュリュンコス。用途は未確定。','Third-century Oxyrhynchus. Its purpose is uncertain.']
      }]
    },
    {
      id:'w_ephesus_celsus', key:'scene_ephesushall', image:'./assets/scenes/ephesushall-bfd776d279.jpg',
      cityId:'w_ephesus', city:['エフェソス','Ephesus'], related:['scene_sillybos'],
      title:['ケルスス図書館の高い書架','Raised shelves in the Library of Celsus'],
      period:['エフェソス、2世紀の室内を想定','Ephesus, imagined second-century CE interior'],
      alt:['大理石の床で待つ読者の前で、係の人が柱の立つ高い台に上がり、壁のくぼみに収めた棚から巻物を取り出す。','A reader waits on the marble floor. An attendant on a raised platform between columns takes a roll from a shelf recessed into the wall.'],
      caption:['二人の足元を見比べてください。書架の前には、床から約94センチも高い台が続いていました。台の上に立てば、壁の奥に並ぶ巻物にも手が届きます。','Compare where the two men stand. A platform about 94 cm above the floor ran along the walls. Standing on it brings the rolls in the recesses within reach.'],
      evidence:['大広間の三方に柱を支える台が巡り、下段には南北の壁に各三つ、西壁に四つの長方形の壁龕がありました。図は側壁の一部です。','A continuous podium supported columns on three sides of the hall. The lower tier had three rectangular recesses on each side wall and four on the west wall. This view shows part of a side wall.'],
      limits:['大理石の色と模様、木棚の段数、蔵書の量、係の人が読者のために本を取る場面は推定です。エジプトの書名札は比較資料です。','The marble colours and veining, wooden shelving, number of rolls and service by an attendant are conjectural. The Egyptian title tag is a comparison.'],
      source:['M. Mamoli『古代図書館の復元理論に向けて』第3.1.10節','M. Mamoli, Towards a Theory of Reconstructing Ancient Libraries, §3.1.10'],
      url:'https://repository.gatech.edu/bitstreams/0dfbc56d-eafd-461e-b995-ef33c92946e0/download#page=181',
      note:['図3.31〜34。広間の平面、壁龕、台の断面と柱の痕跡。','Figs. 3.31–34. Hall plan, wall niches, podium section and evidence for the columns.']
    },
    {
      id:'papyrus_odyssey', key:'scene_distaff', image:'./assets/scenes/distaff-49a58554e4.jpg',
      related:['scene_dyeport','study-w_tyre_purple'],
      title:['ヘレネの金の糸紡ぎ棒と銀の籠','Helen’s gold distaff and silver basket'],
      period:['『オデュッセイア』第4歌の物語世界','The world of Odyssey 4'],
      alt:['金縁の銀の籠に白い糸のかせが詰まり、金の棒が斜めに渡る。棒の先には濃い紫の羊毛がくくりつけてあり、籠の下に小さな車輪が見える。','A gold rod lies across pale skeins in a gold-rimmed silver basket on little wheels. A tuft of dark violet fleece is tied to one end.'],
      caption:['籠の中にあるのは紡いだ糸。金の棒にあるのは、これから糸にする羊毛です。『オデュッセイア』は、エジプトのテーバイに住むアルカンドレがヘレネに贈った道具をこう描きます。','The basket holds spun yarn. The gold distaff holds wool still to be spun. In the Odyssey, these are gifts to Helen from Alkandre of Thebes in Egypt.'],
      evidence:['第4歌125～135行で、侍女ピュローが運ぶ銀の籠には車輪と金の縁があります。籠に渡した ἠλακάτη は、紡ぐときに羊毛を支える棒です。','In lines 125–135 Phylo brings a silver basket with wheels and a gold rim. The ἠλακάτη laid across it supports the wool during spinning.'],
      limits:['詩の描写をもとにした想像図です。籠の編み目や車輪の形は推定です。ἰοδνεφές をここでは暗いすみれ色で表しました。染料も産地も詩からは分かりません。テュロスの工房は別の時代の比較例です。','The basket pattern and wheels are imagined. Dark violet is one interpretation of ἰοδνεφές. The poem identifies neither the dye nor its origin. The Tyrian workshop is a later comparison.'],
      source:['ホメロス『オデュッセイア』4.125–135','Homer, Odyssey 4.125–135'],
      url:'https://dcc.dickinson.edu/homer-odyssey/iv-100-146',
      note:['ギリシア語本文で贈り主、籠の材質と縁、糸と羊毛の位置を確認。','Greek text for the donor, metals, yarn and wool.'],
      textTitle:['『中リデル』ἠλακάτη の項','Middle Liddell, s.v. ἠλακάτη'],
      textUrl:'https://atlas.perseus.tufts.edu/dictionaries/entry/urn:cite2:scaife-viewer:dictionary-entries.atlas_v1:middle-liddell.perseus-eng2-n14639/',
      textNote:['ホメロスでの用法は、紡ぐ前の羊毛を載せる棒。','The Homeric sense is a distaff for holding unspun wool.']
    },
    {
      id:'w_tyre_purple', key:'scene_dyeport', image:'./assets/scenes/dyeport-b5f4168d5e.jpg',
      cityId:'w_tyre', city:['テュロス','Tyre'], related:['scene_distaff'],
      title:['テュロスの港で羊毛を試し染めする','Testing a tuft of wool by the harbour at Tyre'],
      period:['紀元3世紀頃の想像図。技法は1世紀の記述による','Imagined third-century CE scene using a first-century account'],
      alt:['石造の家々と帆船が並ぶ岸辺。日よけの下で職人が鍋から赤紫の羊毛を棒で引き上げる。手前の籠には白い羊毛と棘のある巻貝。','Stone houses and a moored sailing ship line the quay. Under an awning a dyer lifts red-purple wool from a vat with a stick. Baskets hold white fleece and spiny sea snails.'],
      caption:['鍋から上げたひと房を、日なたにかざす職人。大プリニウスによると、染め液の出来は洗った羊毛を浸して試しました。彼がたたえたテュロスの紫は、一見黒っぽく、光にかざすと輝く色です。','The dyer holds a tuft to the light. Pliny describes testing the bath with freshly washed fleece. The Tyrian purple he prized looked almost black at first glance but gleamed in the light.'],
      evidence:['ストラボンはテュロスの二つの港、高い家々、多くの染色工房を記します。3世紀の地元の貨幣にも巻貝が見えます。','Strabo describes two harbours, tall houses and many dye works in Tyre. A murex shell appears on a local third-century coin.'],
      limits:['工房の位置や道具の形、職人のしぐさ、色合いは推定です。大プリニウスの記す鉛鍋の加熱設備は省略しました。ヘレネの羊毛を貝紫と特定する根拠はありません。','The waterfront location, tools, gesture and shades are conjectural. The heating system for Pliny’s lead vessel is omitted. The dye used for Helen’s wool is unknown.'],
      source:['ストラボン『地理書』16.2.23','Strabo, Geography 16.2.23'],
      url:'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:16.2.23/',
      note:['港と市街、沿岸の貝、染色業の規模。','Harbours, buildings, local shellfish and the scale of dyeing.'],
      textTitle:['大プリニウス『博物誌』9.133–135','Pliny, Natural History 9.133–135'],
      textUrl:'https://www.attalus.org/pliny/hn9b.html#133',
      textNote:['洗った羊毛での試し染めと、光によって変わる色の見え方。','Trial dip with washed fleece and the effect of light on the colour.'],
      additionalSources:[{
        title:['ローマ属州貨幣集成 IX 2034','Roman Provincial Coinage IX 2034'],
        url:'https://rpc.ashmus.ox.ac.uk/coins/9/2034',
        note:['テュロス鋳貨の裏面右に巻貝。皇帝の同定には異説があります。工房の配置は示しません。','A murex at right on the reverse of a Tyrian coin. The imperial attribution is disputed. The coin does not show a workshop plan.']
      }]
    },
    {
      id:'papyrus_appian', key:'scene_egadi', image:'./assets/scenes/egadi-71d6be1b8d.jpg',
      related:['scene_cothon'],
      title:['軍船の舳先を覆う青銅の衝角','A bronze ram on a warship’s bow'],
      period:['前3世紀のシチリア西方沖の出土品を参考に','After a third-century BCE find off western Sicily'],
      alt:['浜に上げた船の木の舳先を青銅が包む。右に突き出た先端では、三段の横板を中央の縦板がつなぐ。','Bronze encases the wooden bow of a beached ship. At the right, a vertical rib joins three projecting horizontal blades.'],
      caption:['先端を数えてみましょう。敵船の船体に打ちつける衝角には、横に張り出す板が三段あります。アッピアノスが描くカルタゴの軍港を考える手がかりです。','Count the three horizontal blades at the front. The crew drove this ram into an enemy hull. Imagine the warships housed in the harbour Appian describes at Carthage.'],
      evidence:['シチリア西方のエガディ諸島沖で発見された衝角第3号には、三段の板を縦に貫くように傷が並びます。上部には鋳造前に原型に刻んだポエニ文字の銘があります。','On Egadi ram 3, from the sea west of Sicily, notches line up across all three fins. Its Punic inscription was cut into the wax before casting.'],
      limits:['出土地点はカルタゴ港ではありません。船首への取り付け方や浜辺は想像し、損傷や銘は省きました。前241年の海戦と『ポエニ戦争』96節の港には時代の隔たりがあります。','The find comes from Sicily’s waters, not the harbour of Carthage. The mounting and beach are conjectural. Damage and lettering are omitted. The battle of 241 BCE predates the harbour scene in Appian, Punic Wars 96.'],
      source:['RPM海洋財団「エガディ第3号衝角」','RPM Nautical Foundation, Egadi 3 Ram'],
      url:'https://rpmnautical.org/findings/egadi-3-ram/',
      note:['引き揚げ時の写真、先端の傷と銘文。','Recovery photographs, damage to the fins and the inscription.'],
      textTitle:['アッピアノス『ポエニ戦争』96節','Appian, Punic Wars 96, trans. H. White'],
      textUrl:'https://moderntranslationproject.com/appian/roman-history/white-1912/book-8/',
      textNote:['軍港と島の船渠を描写します。衝角の形は出土品からとりました。','Appian describes the docks around the basin and island. The ram’s shape comes from archaeology.'],
      additionalSources:[{title:['エガディ諸島沖の調査報告（2021年）','Egadi Islands field season, 2021'],url:'https://rpmnautical.org/2021-egadi-field-season-press-release/',note:['前241年の海戦の位置と青銅製衝角の発見。','Location of the battle of 241 BCE and finds of bronze rams.']}]
    },
    {
      id:'w_carthage_cothon_quay', key:'scene_cothon', image:'./assets/scenes/cothon-5b36e01a71.jpg',
      cityId:'w_carthage', city:['カルタゴ','Carthage'], related:['scene_egadi'],
      title:['カルタゴの円形港を渡る','Crossing the circular harbour at Carthage'],
      period:['ローマ時代、3世紀のカルタゴを想定','Roman Carthage, imagined in the third century CE'],
      alt:['左手前の連絡路から中央島へ。円い列柱の輪の内側に、赤い屋根の神殿と八角形の建物が並ぶ。水路の向こうには工房が連なる。','A causeway at lower left leads to an island. A circular colonnade encloses a red-roofed temple and an octagonal building. Workshops line the far shore.'],
      caption:['北岸から連絡路を目でたどると、列柱に囲まれた広場に着きます。かつて軍船が並んだ島です。島に渡って「中央島の列柱広場」を調べると、現在の写真も見られます。','Follow the causeway from the north quay to a plaza ringed by columns. Warships once lined this island. Cross over and examine the island plaza to see a modern photograph.'],
      evidence:['北岸では岸壁と通りの間に工房跡が見つかりました。島には紀元2世紀後半以降、列柱が巡る広場が造られ、中央に神殿と八角形の建物が立ちました。','Excavators found workshops between the quay and streets on the north shore. From the later second century CE or after, the island had a colonnaded plaza with a temple and an octagonal structure.'],
      limits:['発掘成果に基づく模型を参考に、建物を大きく、柱を少なく描きました。対岸の工房は北岸の例を移したものです。屋根、舟、人の姿は推定で、広場の用途にも諸説があります。','The buildings are enlarged and columns fewer than in the archaeological model. The opposite shore borrows workshops from the north quay. Roofs, boat and people are conjectural. The function of the plaza remains debated.'],
      source:['H・ハースト「カルタゴの港」55頁、図5','H. Hurst on the harbours of Carthage, p. 55, fig. 5'],
      url:'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/NorthAfrica/Carthage-Hurst2010.pdf#page=7',
      note:['中央島の復元模型と北岸の発掘記録。','Reconstruction model of the island and excavations on the north shore.'],
      textTitle:['アッピアノス『ポエニ戦争』96節','Appian, Punic Wars 96, trans. H. White'],
      textUrl:'https://moderntranslationproject.com/appian/roman-history/white-1912/book-8/',
      textNote:['ローマ期の広場より前の軍港と船渠を伝えます。','An account of the naval basin and docks before the Roman plaza.']
    },
    {
      id:'papyrus_galen', key:'scene_specillum', image:'./assets/scenes/specillum-b7bb9fa898.jpg',
      related:['scene_hallenstrasse'],
      title:['薬を練る青銅のへら','A bronze spatula for mixing medicine'],
      period:['ローマ時代、紀元1〜2世紀の器具','Roman instrument, first to second century CE'],
      alt:['暗緑色の石板に細長い青銅の棒が斜めに置かれ、平たい左端に淡い黄色の軟膏がつく。右端は丸く膨らむ。','A slender bronze rod lies across a dark green stone. Pale ointment clings to its flat left end. The right end has a rounded swelling.'],
      caption:['『自著について』にはガレノスが書いた本が並びます。では、医師の仕事場には本のほかに何があったのでしょう。別の著作で彼は、192年のローマの火災で蔵書とともに薬や医療器具も失ったと語ります。','In On My Own Books, Galen lists his writings. What else did a physician keep? In another work, On Avoiding Distress, he recalls losing medicines and medical instruments along with books in the fire at Rome in 192 CE.'],
      evidence:['両端を見比べてください。長さ11.8 cmの青銅器（スペキルム）は、一端がへら状で、反対側が丸くなっています。こうした器具には、探り針のほか、薬や化粧料、顔料を混ぜたり塗ったりする用途も考えられます。','Compare the ends of this 11.8 cm bronze specillum. One is flat, the other rounded. Such tools may have served as probes or to mix and apply medicines, cosmetics and pigments.'],
      limits:['ガレノスの所持品とは確認できず、アレクサンドリア出土とも断定できません。石板で軟膏を練る場面は用途の一例を想像したものです。器や巻物の配置、金属の光沢も推定です。','Neither ownership by Galen nor an Alexandrian findspot is established. Mixing ointment on a stone is one possible use. The arrangement of the pot and roll and the bronze finish are imagined.'],
      source:['メトロポリタン美術館 17.230.96','The Met, 17.230.96'],
      url:'https://www.metmuseum.org/art/collection/search/250623',
      note:['青銅製のスペキルムの写真、寸法と用途の候補。','Photograph, dimensions and possible uses of the bronze specillum.'],
      textTitle:['Gill・Whitmarsh・Wilkins 編『Galen and the World of Knowledge』序論','Gill, Whitmarsh and Wilkins, eds., Galen and the World of Knowledge, introduction'],
      textUrl:'https://doi.org/10.1017/CBO9780511770623.003',
      textNote:['ガレノスが悲嘆についての著作で述べた火災と損失。','The fire and losses described in Galen’s account of avoiding distress.']
    },
    {
      id:'w_pergamon_galen', key:'scene_hallenstrasse', image:'./assets/scenes/hallenstrasse-58bc80434d.jpg',
      cityId:'w_pergamon', city:['ペルガモン','Pergamon'], photoKey:'study-w_pergamon_galen',
      related:['scene_specillum','study-w_pergamon_galen'],
      title:['泉と店が並ぶアスクレピオスの参道','Shops and a fountain on the Sacred Way'],
      period:['ペルガモン、紀元3世紀中頃の想像図','Pergamon, imagined in the mid-third century CE'],
      alt:['石畳の両側に列柱が続く。右手で女性が壺に水をくみ、左の店の前を杖をついた人々が歩く。遠くに丘の上の市街。','Columns line a paved street. A woman fills a jug on the right. Visitors with walking sticks pass a shop on the left. The hilltop city rises in the distance.'],
      caption:['ガレノスの故郷で、医神アスクレピオスの神域から町を振り返ってみましょう。杖をついてこちらへ歩く人たちの先には、神域の正門へ下りる階段があります。写真では門の先の中庭と劇場が見えます。','Look back towards Galen’s hometown from the sanctuary end of the road. The visitors coming towards you will descend steps to the gateway of Asklepios, god of healing. The photograph shows the courtyard and theatre beyond.'],
      evidence:['ローマ帝政期に、神域に近い約120 mが列柱のある通りに整えられました。石を敷いた広場のような道に店が並び、泉もありました。','In the Roman imperial period the last 120 metres of the approach became a colonnaded street. Shops and a fountain bordered this broad paved space.'],
      limits:['泉の位置と水口の形、店の商品、屋根や柱の細部、遠景の建物は推定です。水をくむ女性や参拝者は架空の人物です。','The placement and spout of the fountain, the merchandise, roof and column details and distant buildings are conjectural. The visitors and the woman filling her jug are imagined.'],
      source:['C. G. Williamson「ペルガモンのアスクレピエイオン」','C. G. Williamson, The Asklepieion of Pergamon'],
      url:'https://www.degruyterbrill.com/document/doi/10.1515/9783112274149-012/pdf#page=28',
      note:['305〜306頁、図9a〜c。列柱通りの長さ、店と泉、市街への眺めと正門への階段。','Pages 305–306, fig. 9a–c. Street length, shops, fountain, view towards the city and steps to the entrance.'],
      textTitle:['トルコ文化観光省「ベルガマのアスクレピオン遺跡」','Turkish Ministry of Culture and Tourism, Bergama Asklepion'],
      textUrl:'https://muze.gov.tr/muzeler/bergama-asklepion-orenyeri',
      textNote:['参道と正門、中庭、劇場の位置関係。','The approach, gateway, courtyard and theatre.']
    },
    {
      id:'papyrus_dyskolos', key:'scene_comedylamp', image:'./assets/scenes/comedylamp-6e4465cf0b.jpg',
      related:['scene_bostra'],
      title:['喜劇役者の姿をした吊りランプ','A hanging lamp shaped like a comic actor'],
      period:['ローマ時代、紀元2世紀の土製ランプ','Roman terracotta lamp, second century CE'],
      alt:['横たわる仮面の役者を赤橙色の粘土で表したランプ。腰の上に吊り輪があり、足元の灯芯に火がともる。','An orange clay lamp depicts a reclining masked actor. A loop rises over his waist. A wick burns at his feet.'],
      caption:['役者の足元と頭の先を見比べてください。どちらの端にも灯芯を出す口があります。腰の上に突き出した輪は、ランプを吊るすためのものです。','Look beyond the actor’s feet and then past his head. Each end has a nozzle for a wick. The loop above his waist lets the lamp hang.'],
      evidence:['全長16.7 cmの型作りのランプです。喜劇の仮面は舞台を離れ、暮らしの道具も飾りました。一方、『気むずかし屋』を伝えるボドメル・パピルス第4番は、メナンドロスの喜劇三作を綴じた冊子本の一部です。','The mould-made lamp is 16.7 cm long. A comic mask could decorate a household object far from the stage. The text of Dyskolos survives in Papyrus Bodmer IV, part of a bound papyrus book of three comedies by Menander.'],
      limits:['この役者をクネモンと特定する根拠はありません。アレクサンドリア出土とも確認できません。表情と衣のひだを描き起こし、片側だけに火をともし、背景に巻物を添えました。巻物は冊子本の写しではありません。','The mask does not identify Knemon. An Alexandrian findspot is unconfirmed. The expression and folds are interpreted. The single flame and background roll are imagined. The roll does not represent the Bodmer codex.'],
      source:['メトロポリタン美術館 17.194.1810','The Met, 17.194.1810'],
      url:'https://www.metmuseum.org/art/collection/search/250236',
      note:['収蔵記録と写真で、仮面、二つの灯口、材質と寸法を確認。','Catalogue and photograph of the mask, paired nozzles, clay and dimensions.'],
      textTitle:['ジュネーヴ大学 Bodmer Lab「メナンドロス冊子本」','University of Geneva, Bodmer Lab, Menander Codex'],
      textUrl:'https://bodmerlab.unige.ch/constellations/menandre',
      textNote:['パピルス第4・25・26番が一冊をなすこと。','Papyri Bodmer IV, XXV and XXVI form a single volume.']
    },
    {
      id:'w_bostra_theatre', key:'scene_bostra', image:'./assets/scenes/bostra-86e5e79ddf.jpg',
      cityId:'w_bostra', city:['ボストラ','Bostra'], photoKey:'study-w_bostra_theatre',
      related:['scene_comedylamp','study-w_bostra_theatre'],
      title:['ボストラの舞台に開く三つの扉','Three stage doors at Bostra'],
      period:['アラビア州、紀元3世紀中頃の想像図','Province of Arabia, imagined in the mid-third century CE'],
      alt:['三層の明るい列柱と三つの出入口を背に、二人が腰掛けを運ぶ。低い舞台の正面に角形と丸いくぼみが交互に並ぶ。','Two men carry a stool before three tiers of pale columns and three doorways. Rectangular and rounded recesses alternate along the low stage front.'],
      caption:['右の扉へ腰掛けを運ぶ二人の足元から、舞台の縁をたどってみましょう。低い壁のくぼみは角形、半円形と交互に続きます。客席の写真に切り替えると、役者が向き合った空間がわかります。','Follow the edge of the stage below the men carrying a stool towards the right door. Its low wall alternates rectangular and semicircular recesses. Switch to the photograph of the seating to see what the actors faced.'],
      evidence:['客席に向かって開く扉は三つ。背後の壁の曲線に沿って大理石の列柱が三層に重なりました。柱頭や梁の装飾から、舞台背面の装飾はセウェルス朝期（193〜235年）とされています。','Three doors faced the audience. Three tiers of marble columns followed the curves of the stage wall. The capitals and entablature date its decoration to the Severan period (193–235 CE).'],
      limits:['現存する柱などをもとに部分的に復元されたのは最下層です。図の柱の本数、上層の細部、像の配置、色彩と作業風景は推定です。この劇場で『気むずかし屋』が上演されたかはわかりません。','Only part of the lowest order has been reconstructed from surviving columns. The column count, upper details, placement of statues, colours and stagehands are conjectural. A performance of Dyskolos here is unconfirmed.'],
      source:['フランス文化省「ボスラの劇場」','French Ministry of Culture, Théâtre de Bosra'],
      url:'https://archeologie.culture.gouv.fr/bosra/fr/theatre',
      note:['建築解説の舞台前面と背面の構造、列柱と装飾の年代。','Architectural description of the stage front, rear wall, colonnades and dating of the decoration.']
    },
    {
      id:'papyrus_epictetus', key:'scene_strigil', image:'./assets/scenes/strigil-916de1c287.jpg',
      related:['scene_ancyra'],
      title:['浴場へ持っていく垢かきと油瓶','A scraper and oil flask for the baths'],
      period:['ローマ時代、紀元1〜2世紀の道具と2世紀の教え','Roman implements of the first and second centuries CE and a second-century teaching'],
      alt:['布に載せた青銅の垢かきは、長い輪の柄から溝のある先が曲がって伸びる。右に青緑色の丸いガラス瓶。','A bronze scraper rests on a cloth. A curved channel extends from its long loop handle. A round blue-green glass flask stands to the right.'],
      caption:['浴場で水をかけられたり、人に押されたりしたら？　『提要』第4節は、出かける前にそんな場面を思い浮かべておくよう勧めます。入浴とともに、自分の心を整えておくことも目的なのです。','What if someone splashes or shoves you at the baths? In section 4 of the Enchiridion, Epictetus advises picturing such moments before leaving home. One aim is to bathe. Another is to keep your composure.'],
      evidence:['青緑色の瓶で油を運び、肌に塗った油をストリギリスと呼ぶ道具でぬぐい取りました。参考にした青銅製の垢かきは長さ22.8 cm。長方形の輪になった柄の中央に横棒があります。','Bathers carried oil in flasks, applied it to the skin and scraped it off with a strigil. The bronze example is 22.8 cm long. A crosspiece divides the rectangular loop of its handle.'],
      limits:['第4節にこの道具の記述はありません。別々の収蔵品を組み合わせ、曲がり具合や金具を簡略化しました。背景は想像で、アレクサンドリアやアンキュラの出土品とは確認できません。','Section 4 does not describe these tools. The scene pairs two separate objects, simplifying the curve and fittings. The setting is imagined. Neither findspot is established here as Alexandria or Ancyra.'],
      source:['エピクテトス『提要』第4節','Epictetus, Enchiridion, section 4'],
      url:'https://classics.mit.edu/Epictetus/epicench.html',
      note:['入浴の前に心の準備をするたとえ。','The bathhouse example of preparing the mind before acting.'],
      textTitle:['メトロポリタン美術館 97.24','The Met, bronze strigil 97.24'],
      textUrl:'https://www.metmuseum.org/art/collection/search/246704',
      textNote:['一体で作られた柄と先端、柄の中央の仕切り。','One-piece construction and the crosspiece in the handle.'],
      additionalSources:[{
        title:['メトロポリタン美術館 17.194.191','The Met, glass aryballos 17.194.191'],
        url:'https://www.metmuseum.org/art/collection/search/249435',
        note:['ガラス瓶の両耳と青銅の提げ手、油と垢かきの使い方。','Glass loops, bronze bail and the use of oil with a strigil.']
      }]
    },
    {
      id:'w_ankyra_baths', key:'scene_ancyra', image:'./assets/scenes/ancyra-37faa198b9.jpg',
      cityId:'w_ankyra', city:['アンキュラ','Ancyra'], photoKey:'study-w_ankyra_baths',
      related:['scene_strigil','study-w_ankyra_baths'],
      title:['アンキュラの大浴場へ続く柱廊','The portico leading to the baths at Ancyra'],
      period:['ガラティア、紀元3世紀中頃の想像図','Galatia · imagined view in the mid-third century CE'],
      alt:['葉飾りの柱が並ぶ日陰を二人が歩く。一人は腕に布を掛け、もう一人は腰に油瓶を下げている。右に土の運動場が広がる。','Two visitors walk in the shade of columns with leafy capitals. One carries a cloth and the other wears an oil flask at his belt. The exercise yard opens to the right.'],
      caption:['二人の持ち物に注目してみましょう。浴場へ向かう柱廊の脇には、パライストラと呼ばれる運動場がありました。一辺が約95 mもある正方形の広場です。','Look at what the two visitors carry. Beside the walk to the baths lay a palaestra, an open exercise court measuring about 95 metres on each side.'],
      evidence:['出土貨幣などから、大浴場はカラカラ帝の時代（211〜217年）の建設と考えられています。運動場の四辺を囲む柱廊には縦溝のない柱とコリント式の柱頭が使われました。','Coins and other finds suggest construction under Caracalla (211–217 CE). Porticoes with smooth shafts and Corinthian capitals surrounded all four sides of the court.'],
      limits:['列柱の一部を描き、奥行きを縮めています。浴場正面の窓や屋根、壁の色、人物の服装と持ち物は推定です。『提要』の浴場をこの場所に特定することはできません。','The view shows part of the colonnade with compressed depth. Windows, roofs, colours, clothing and belongings are conjectural. The bath in the Enchiridion cannot be identified with this site.'],
      source:['トルコ文化観光省「アンカラのローマ浴場」','Turkish Museums, Ankara Roman Bath'],
      url:'https://turkishmuseums.kprod.kultur.gov.tr/museum/detail/1948-ankara-roman-bath/1948/4',
      note:['運動場の規模と位置、出土貨幣による年代推定。','Dimensions and location of the court and dating based on coins.'],
      textTitle:['Z. Tanrıverdi、アンカラのローマ浴場の建材研究（2018年）','Z. Tanrıverdi, Archaeometric Investigation of the Construction Materials of Roman (Caracalla) Bath in Ankara (2018)'],
      textUrl:'https://etd.lib.metu.edu.tr/upload/12622897/index.pdf#page=84',
      textNote:['第3.3節、図3.8〜3.9。平面と柱廊の構造。','Section 3.3, figs. 3.8–3.9. Plan and colonnade.']
    },
    {
      id:'papyrus_herodotus2', key:'scene_baris', image:'./assets/scenes/baris-9cb0b88f91.jpg',
      related:['scene_traianus'],
      title:['貨物船バリスの板を継ぐ','Joining the planks of a baris'],
      period:['前5世紀の記述とナイルデルタの出土例','A fifth-century BCE account and a Nile Delta wreck'],
      alt:['褐色の船板を積み重ねた上に、平たいほぞが三つ突き出す。次の板を両手で支えて穴を合わせるところ。','Three flat wooden tenons project from the top edge of the brown hull. Two hands guide the next plank into place.'],
      caption:['板の縦の継ぎ目を目で追うと、上下の段で位置がずれています。ヘロドトスは短いアカシア材をこうして並べる様子を、煉瓦積みにたとえました。','Follow the upright seams. Each falls between those in the row below. Herodotus compared this arrangement of short acacia planks to courses of bricks.'],
      evidence:['トニス・ヘラクレイオンの第17号船では、板の縁に四角い穴を掘り、長いほぞを何段もの板に通していました。図で見えるのは先端だけです。内側の継ぎ目にはパピルスを詰めて水を防ぎました。','On Ship 17 at Thonis-Heracleion, long wooden tenons ran through rectangular channels in the edges of several courses of planks. Only the tips show here. Papyrus sealed the seams inside.'],
      limits:['ほぞの位置と間隔、作業の手順、岸辺は想像です。第17号船は古代の比較例です。別図に描いたローマ期の河港の小舟に同じ工法を想定していません。','The spacing of the tenons, the working sequence and the riverbank are imagined. Ship 17 is an early comparison. The boat in the Roman harbour scene need not share this construction.'],
      source:['A. Belov「バリス型船の航行域について」第4段落','A. Belov, A Note on the Navigation Space of the Baris-Type Ships from Thonis-Heracleion, para. 4'],
      url:'https://www.ancientportsantiques.com/wp-content/uploads/Documents/ETUDESarchivees/Navires/Documents/Belov2014-BarisShip.pdf#page=3',
      note:['第17号船の調査と、長さが2 mに達するほぞの解釈。','Ship 17 and the interpretation of tenons reaching two metres in length.'],
      textTitle:['ヘロドトス『歴史』第2巻96節','Herodotus, Histories 2.96'],
      textUrl:'https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/2.96.1-2.96.5',
      textNote:['アカシア材の並べ方、目張りと川の流れを使った航行。','Arrangement of acacia timbers, caulking and navigation with the current.']
    },
    {
      id:'lm_babylon_riverside', key:'scene_traianus', image:'./assets/scenes/traianus-b4003187b5.jpg',
      cityId:'babylon', city:['バビロン河港','Babylon in Egypt'], related:['scene_baris'],
      title:['水位に合わせたバビロン河港の石段','The stepped quay at Babylon in Egypt'],
      period:['エジプト、紀元3世紀中頃の想像図','Egypt · imagined view in the mid-third century CE'],
      alt:['ナイル河港で石段が弧を描いて運河の奥へ続く。舟の上と段の上に立つ二人が両耳の壺を手渡す。','Curving stone steps lead into a canal at the Nile harbour. Two workers pass a jar with two handles between a boat and the steps.'],
      caption:['川の水が今より一段上まで来たら、どこで壺を受け取るでしょう。トラヤヌス帝の時代に整備された岸壁には、水位が変わっても舟に近づける石段がありました。','If the water rose one step, where would you stand to take the jar? Steps in the quay built under Trajan allowed people to reach boats as the river level changed.'],
      evidence:['現在のオールド・カイロで、運河入口の石壁と、角が丸く段をなす岸壁が見つかりました。ナイル側の段の高さは一段約40 cm、運河の幅は約40 mと報告されています。','Excavations in Old Cairo revealed stone walls at the canal entrance and a rounded, stepped quay corner. The Nile frontage had rises of about 40 cm. The reported canal width is about 40 m.'],
      limits:['曲がり角と運河を一つの眺めにまとめました。段数、倉庫、舟、荷役と水位は推定です。河港を囲む大城塞は紀元300年頃の建設なので描いていません。','The view combines the quay corner and canal. The step count, warehouses, boat, cargo handling and water level are conjectural. The fortress around the harbour dates to about 300 CE and is omitted.'],
      source:['P. Sheehan、紅海研究会議録第5集、第12章','P. Sheehan, Proceedings of Red Sea Project V, chapter 12'],
      url:'https://www.academia.edu/24678520/BAR_International_Series_2346_2012_Navigated_Spaces_Connected_Places_Proceedings_of_Red_Sea_Project_V',
      note:['図12.3・12.6。石段と港の南西隅、運河の幅。','Figs. 12.3 and 12.6. Steps, southwest corner of the harbour and canal width.'],
      textTitle:['P. Sheehan『エジプトのバビロン』概要','P. Sheehan, Babylon of Egypt, abstract'],
      textUrl:'https://academic.oup.com/cairo-scholarship-online/book/15452',
      textNote:['紀元110年頃の河港と300年頃の要塞を区別。','Harbour around 110 CE and fortress around 300 CE.']
    },
    {
      id:'papyrus_isis', key:'scene_sistrum', image:'./assets/scenes/sistrum-c975a391b5.jpg',
      related:['scene_abaton'],
      title:['猫を頂く弓形のシストルム','An arc sistrum crowned by a cat'],
      period:['紀元1〜2世紀、エジプトまたはイタリアの比較例','First to second century CE · Egypt or Italy'],
      alt:['片手で握った銅合金の楽器。猫の下で横棒が3本、弓形の枠を貫き、薄い円盤が左右にずれている。','A hand grips a copper-alloy rattle. Three wires pass through an arch beneath a cat. Thin discs sit at different points along the wires.'],
      caption:['柄を振ると、横棒を滑る金属の円盤がぶつかって鳴ります。プルタルコスは、こうして物を揺り動かす音に、自然の営みを目覚めさせる力を読み取りました。','Shake the handle and metal discs slide along the wires and clatter together. Plutarch heard in this shaking the power to stir nature back into motion.'],
      evidence:['高さ20.6 cmの作例には横棒が3本残ります。第63節が火・土・水・空気に結びつける「四つの動くもの」を、そのまま横棒の本数とはみなせません。','Three wires survive on this 20.6 cm example. The four moving parts that Plutarch associates with fire, earth, water and air in section 63 need not be a count of wires.'],
      limits:['円盤は失われており、形・数・位置と手の動きは推定です。親子の猫と鴨の頭をかたどった棒の端は簡略化しました。アレクサンドリア出土とは確認できません。','The discs are lost. Their shape, number and positions and the grip are conjectural. The cat with kittens and duck-head wire ends are simplified. No Alexandrian findspot is known.'],
      source:['メトロポリタン美術館 19.5','The Met, Sistrum 19.5'],
      url:'https://www.metmuseum.org/art/collection/search/545681',
      note:['銅合金の枠、横棒の写真と、音を出す部品の復元根拠。','Photograph of the copper-alloy frame and wires, with parallels for the missing sound discs.'],
      textTitle:['プルタルコス『イシスとオシリスについて』第63節','Plutarch, On Isis and Osiris, section 63'],
      textUrl:'https://moderntranslationproject.com/plutarch/on-isis-and-osiris/babbitt/text/',
      textNote:['四元素の解釈。人面の猫や女神の顔など、本文の装飾はこの作例と異なります。','The four elements. The human-faced cat and faces of goddesses in the account differ from this object.']
    },
    {
      id:'philae_hadrian', key:'scene_abaton', image:'./assets/scenes/abaton-d158b0e5f1.jpg',
      cityId:'philae', city:['フィラエ','Philae'], photoKey:'study-philae_hadrian',
      related:['scene_sistrum','study-philae_hadrian'],
      title:['フィラエの門からビガ島へ','From the gate at Philae to Biga'],
      period:['3世紀の想像図。通路の浮彫は紀元117〜180年頃','Third-century view · reliefs of about 117–180 CE'],
      alt:['浮彫のある石壁の間を二人が西に進む。柱の間から、青い川の向こうの岩島と小さな礼拝所が見える。','Two figures walk west between stone walls with reliefs. Between the columns, a small chapel stands on a rocky island across the blue river.'],
      caption:['柱の間から対岸の舟着き場を探してみましょう。イシスの聖舟の行列はここを発ち、ビガ島の聖域アバトンにあるオシリスの墓へ向かいました。','Look between the columns for the landing across the river. The procession of the sacred bark of Isis set out here for the tomb of Osiris in the Abaton sanctuary on Biga.'],
      evidence:['ハドリアヌスの門は両側に未完の浮彫を残す通路です。西口には今は失われた列柱の玄関があり、移築前はビガ島の舟着き場の礼拝所と向かい合っていました。','Hadrian’s Gate is a passage lined with unfinished reliefs. A columned porch once stood at the west exit. Before relocation the gate faced a mooring chapel on Biga.'],
      limits:['柱の本数や形、屋根の範囲、浮彫の配置と色、川岸、礼拝所の姿と人物は推定です。比較写真の紀元394年の銘文はアッダーの旅より後に刻まれました。','The columns, roof extent, relief arrangement and colours, shoreline, chapel design and people are conjectural. The inscription in the comparison photograph dates to 394 CE, after Adda’s journey.'],
      source:['H. Kockelmann「フィラエ」図1のI・図6','H. Kockelmann, Philae, figs. 1 (I) and 6'],
      url:'https://escholarship.org/content/qt1456t8bn/qt1456t8bn.pdf#page=7',
      note:['門の位置と構造、ビガ島への行列と後代の銘文。','Location and structure of the gate, procession to Biga and later inscription.']
    },
    {
      id:'papyrus_athpol', key:'scene_klepsydra', image:'./assets/scenes/klepsydra-633a22119e.jpg',
      related:['scene_tholos'],
      title:['弁論の時間を測る水時計','A water clock for court speeches'],
      period:['前400年ごろのアテネの器と前4世紀後半の記述','Athens · vessel around 400 BCE, account from the late fourth century BCE'],
      alt:['赤褐色の土器。縁の下に丸い穴があり、底近くの青銅管から受け鉢へ細く水が流れる。','A reddish clay pail has a round hole below the rim. A thin stream flows from a bronze tube near the base into a basin.'],
      caption:['上の穴で水位をそろえ、下の管から水を流します。弁論の途中で書記が法文を読むとき、係が管を手でふさいで時計を止める場合もありました。','The upper hole sets the water level. Water runs out through the lower tube. In some trials an attendant covered the tube by hand while the clerk read a law aloud.'],
      evidence:['器の「Χ Χ」は容量2コエスの印です。出土品P 2084を復元して約6.4リットルの水を流すと、平均約6分で空になりました。『アテナイ人の国制』第67章では、訴額などに応じて水の割当量が変わります。','The marks Χ Χ indicate two choes. Tests of the restored vessel P 2084 gave an average of about six minutes for 6.4 litres to drain. In chapter 67 the water allowance varies with the amount at stake and other factors.'],
      limits:['把手の形、木の台、受け鉢は推定です。上部の部族名は省きました。この器が本文の裁判で使われたかは分かりません。','The handles, bench and collecting basin are conjectural. The tribal name is omitted. We cannot tie this vessel to the proceedings described in the text.'],
      source:['アテネのアゴラ発掘報告 第28巻、78頁 M 1','The Athenian Agora XXVIII, p. 78, M 1'],
      url:'https://www.ascsa.edu.gr/uploads/media/oa_ebooks/oa_agora/Agora_XXVIII.pdf#page=101',
      note:['P 2084の出土地点、注水量、青銅管と排水実験。','Findspot, capacity, bronze tube and timed drainage tests of P 2084.'],
      textTitle:['『アテナイ人の国制』第67章','Constitution of the Athenians, chapter 67'],
      textUrl:'https://www.teseopress.com/athenianconstitution/chapter/part-67/',
      textNote:['弁論の時間配分、水を止める場合と止めない場合。','Speech allowances and the circumstances in which the flow was stopped or kept running.']
    },
    {
      id:'w_athens_agora', key:'scene_tholos', image:'./assets/scenes/tholos-acfd124fc1.jpg',
      cityId:'w_athens', city:['アテネ','Athens'], photoKey:'plate_w_athens_agora',
      related:['scene_klepsydra','plate_w_athens_agora'],
      title:['アゴラの円形食堂トロス','The Tholos, round dining hall of the Agora'],
      period:['前400年ごろのアテネ（旅より約7世紀前）','Athens around 400 BCE, nearly seven centuries before the journey'],
      alt:['円錐形の瓦屋根を載せた白い円形の建物。広場に面した木の扉の前で、外套をまとった人々が話している。','A circular white building under a conical tiled roof. Men in mantles talk by the wooden doors facing the square.'],
      caption:['広場の南西に立つ丸い建物では、当番の評議員50人が公費で食事をとりました。水時計が見つかった井戸は、この建物の敷地を囲む壁から南東へわずか約2メートルのところです。','The fifty councillors on duty dined at public expense in this round hall in the southwest Agora. A well just two metres southeast of the precinct wall yielded the water clock.'],
      evidence:['発掘された円形の基礎は直径約18メートル。トロスには重さや容量の基準器を保管した記録もあります。','Excavation revealed a circular foundation about 18 metres across. Records also attest to the storage of standard weights and measures in the Tholos.'],
      limits:['屋根の復元には異説があります。ここでは瓦葺きで頂部を金属で覆う案を採用し、扉は見やすく広げました。壁の高さや色、人物は推定です。井戸の位置から水時計の使用場所までは確定できません。','Roof reconstructions differ. This view uses tiles with a metal cap and widens the entrance for clarity. Wall height, colour and figures are inferred. The well does not establish where the clock was used.'],
      source:['アテネのアゴラ発掘報告「1934年の調査」','Athenian Agora excavations, The Campaign of 1934'],
      url:'https://www.ascsa.edu.gr/uploads/media/hesperia/146457.pdf#page=6',
      note:['図4と本文。円形の遺構、評議員の食事と基準器の保管。井戸は関連図の発掘報告第28巻78頁を参照。','Fig. 4 and text on the circular remains, public meals and official standards. For the well see Agora XXVIII, p. 78, linked from the water clock.'],
      textTitle:['ヘレニズム世界財団「トロスの復元案」','Foundation of the Hellenic World, Tholos or Skias'],
      textUrl:'https://www.athens-agora.gr/project/index.php?lang_id=en&pid=14&view=ekdpar',
      textNote:['古典期の入口、軒飾り、屋根の復元をめぐる諸説。','Classical doorway, antefixes and alternative roof reconstructions.']
    },
    {
      id:'papyrus_plants', key:'scene_cord', image:'./assets/scenes/cord-87a46b40c5.jpg',
      related:['scene_niche'],
      title:['パピルスの外皮で綱をなう','Twisting papyrus rind into rope'],
      period:['前4世紀末ごろの記述に基づくエジプトの想像図','Egypt, imagined from a late fourth-century BCE account'],
      alt:['三角形の切り口に白い髄が見える。両手で細い束をより合わせ、右に綱を巻き取る。','Cut stems show a triangular cross-section and white pith. Two hands twist narrow bundles together beside a coil of rope.'],
      caption:['手前の茎からはがした外皮と、指先でよる細い帯を見比べてみよう。巻物の材料になった草は、荷を縛る綱にもなりました。','Compare the rind peeling from the stem with the thin strips between the fingers. The plant used for book rolls could also make rope for tying up loads.'],
      evidence:['テオフラストスはパピルスの茎が三角形であることを記し、外皮から作る品に帆、むしろ、綱を挙げます。','Theophrastus describes triangular stems and lists sails, mats and ropes among the products made from the rind.'],
      limits:['手の動き、束の太さ、作業台は推定です。数世紀後のアレクサンドリアにこの写本を置いたのは物語上の設定です。','The grip, strand thickness and workbench are conjectural. The presence of this copy in Alexandria centuries later is fictional.'],
      source:['テオフラストス『植物誌』4.8.4','Theophrastus, Enquiry into Plants 4.8.4'],
      url:'https://plato-scroll.netlify.app/s/enquiry-into-plants/',
      note:['A. F. Hort 英訳、第4巻第8章。エジプトの水生植物の形と利用。','A. F. Hort translation, Book IV, chapter 8. The form and uses of Egyptian water plants.']
    },
    {
      id:'district_kellis_courts_record_district_record_kellis_shelf', also:['room_kellis_textile_record_district_record_kellis_shelf'],
      key:'scene_niche', image:'./assets/scenes/niche-6e7bbdd84d.jpg', cityId:'kellis', city:['ケリス','Kellis'],
      related:['scene_kellisrow','scene_cord'],
      title:['壁龕に渡したヤシの葉軸','Palm ribs across a wall recess'],
      period:['ダフラ・オアシスのケリス、第3号住居（4世紀の比較資料）','House 3, Kellis, Dakhleh Oasis · fourth-century CE comparison'],
      alt:['土壁のアーチ形のくぼみを白い縁が囲む。横に並べた葉軸の上に土器、下に布を入れた籠がある。','A white border outlines an arched recess in an earthen wall. Pots sit on parallel palm ribs above a basket of folded cloth.'],
      caption:['鉢の下には細い棒が何本も並んでいます。壁のくぼみにヤシの葉軸を渡すと、籠の上にも物を置けます。','Look at the slender rods laid side by side beneath the bowl. Palm ribs span the recess, making a second storage space above the basket.'],
      evidence:['第3号住居第2室にはヤシの葉軸の棚が原位置に残っていました。ケリスでは壁の収納部を白い石膏で縁取った例もあります。','A palm-rib shelf survived in place in Room 2 of House 3. White gypsum plaster outlined storage features at Kellis.'],
      limits:['葉軸をナツメヤシとした点、器と籠の取り合わせ、戸口の位置は推定です。アッダーの旅より後の住居資料を参照しました。','The identification as date palm, the grouping of pots and basket and the doorway position are inferred. The comparison postdates Adda’s journey.'],
      source:['モナシュ大学「古代ケリス」第1〜3号住居','Monash University, Ancient Kellis, Houses 1, 2 and 3'],
      url:'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3',
      note:['第3号住居第2室の棚と壁龕内の葉軸の発掘写真。','Excavation photographs of the shelf in Room 2 and palm ribs inside a recess in House 3.'],
      textTitle:['G. E. Bowen「ケリス第3号住居の文書と出土状況」','G. E. Bowen, The Environment Within'],
      textUrl:'https://www.monash.edu/__data/assets/pdf_file/0011/1683074/the-environment-within-the-archaeological-context-of-the-texts-from-house-3-at-kellis-in-egypts-dakhleh-oasis.pdf#page=2',
      textNote:['232頁。壁の収納部と石膏の縁取り。','Page 232, built-in storage and gypsum plaster edging.']
    },
    {
      id:'lm_kel_loom', key:'scene_kellisrow', image:'./assets/scenes/kellisrow-13f6eea4bb.jpg', cityId:'kellis', city:['ケリス','Kellis'],
      related:['scene_niche'],
      title:['三軒の戸口が並ぶ南の通り','Three doorways on the south street'],
      period:['ダフラ・オアシスのケリス、第1〜3号住居（4世紀の比較資料）','Houses 1–3, Kellis, Dakhleh Oasis · fourth-century CE comparison'],
      alt:['日干し煉瓦の家々に沿って道が延びる。手前の戸口に半円形の段があり、奥に旅人と荷を負ったロバが見える。','A street runs past mudbrick houses. A rounded step leads to the nearest door. Walkers and a laden donkey appear farther along.'],
      caption:['隣の家を訪ねるには、一度この道へ出ます。三軒は壁を共有していても、家から家へ直接通じる戸はありませんでした。','To visit a neighbour, step out onto the street. The three houses shared walls, but no doorway led directly from one home into the next.'],
      evidence:['発掘平面図では、三軒に一つずつある入口がいずれも南の通りに面し、第3号住居の前には丸みのある段が描かれています。','The excavation plan shows one entrance per house, all on the street to the south, and a rounded step outside House 3.'],
      limits:['戸口の間隔は画面に合わせて縮めました。壁の高さや色、屋根の見え方、通行人とロバは推定です。旅の時代より後の比較図です。','Distances are compressed. Wall heights, colours, rooflines, passers-by and the donkey are imagined. This comparison postdates the journey.'],
      source:['G. E. Bowen「ケリス第3号住居の文書と出土状況」','G. E. Bowen, The Environment Within'],
      url:'https://www.monash.edu/__data/assets/pdf_file/0011/1683074/the-environment-within-the-archaeological-context-of-the-texts-from-house-3-at-kellis-in-egypts-dakhleh-oasis.pdf#page=2',
      note:['231〜232頁、図1。南の通りと三軒の平面図。','Pages 231–232, fig. 1. South street and plans of the three houses.'],
      textTitle:['モナシュ大学「古代ケリス」第1〜3号住居','Monash University, Ancient Kellis, Houses 1, 2 and 3'],
      textUrl:'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3',
      textNote:['第1号住居の入口、第2号住居の敷居、第3号住居の廊下の写真。','Photographs of the entrance to House 1, the threshold of House 2 and the corridor in House 3.']
    },
    {
      id:'papyrus_measure', key:'scene_skaphe', image:'./assets/scenes/skaphe-84523ec081.jpg',
      related:['scene_syene'],
      title:['器の底の短い影','A short shadow in the bowl'],
      period:['前3世紀のアレクサンドリアを想定','Alexandria, third century BCE, imagined'],
      alt:['石の半球形の器の底に棒が立つ。棒の根元から右へ短い影が伸びている。','An upright rod casts a short shadow to the right on the curved floor of a stone bowl.'],
      caption:['夏至の正午。棒の根元から影の先まで、器の内側の弧をたどってみよう。クレオメデスが伝える計算では、この弧が円周の50分の1です。','At noon on the summer solstice, trace the curve from the foot of the rod to the tip of its shadow. In the calculation reported by Cleomedes, this arc spans one fiftieth of a circle.'],
      evidence:['エラトステネスの測定法を伝える説明では、同じ子午線上にあるとしたシエネで棒の影が消えると仮定します。両市の距離を5,000スタディオンとすると、地球一周はその50倍、25万スタディオンです。','The account of Eratosthenes’ method places Syene on the same meridian and assumes no shadow there. The distance between the cities, taken as 5,000 stades, gives a circumference of 50 times that distance, or 250,000 stades.'],
      limits:['二つの仮定は近似です。原著は失われ、25万2,000スタディオンという別伝もあります。石灰岩の器と青銅の棒、刻線、港を望む観測場所は想像です。図から角度は測れません。','Both assumptions are approximations. The original work is lost. Another tradition gives 252,000 stades. The limestone bowl, bronze rod, incisions and harbour setting are imagined. The picture is not to scale.'],
      source:['D. R. Dicks「エラトステネス」','D. R. Dicks, “Eratosthenes”'],
      url:'https://mathshistory.st-andrews.ac.uk/DSB/Eratosthenes.pdf#page=2',
      note:['『科学者伝記事典』、半球形の器（スカフェー）と影の弧、地球の周長をめぐる伝承。','Dictionary of Scientific Biography. The hemispherical bowl (skaphē), shadow arc and variant estimates.']
    },
    {
      id:'elephantine_q_syene_border', key:'scene_syene', image:'./assets/scenes/syene-a103498542.jpg',
      cityId:'elephantine',city:['シエネ','Syene'],related:['scene_skaphe'],
      title:['シエネの屋上から島を望む','From a rooftop in Syene'],
      period:['前1世紀末ごろの上エジプト','Upper Egypt, late first century BCE'],
      alt:['手前は東岸のシエネ。舟が横切るナイルの向こうに、花崗岩の岸とエレファンティネ島の家並みが見える。','From Syene on the east bank, a woman looks across the Nile towards a boat, granite outcrops and the houses of Elephantine Island.'],
      caption:['手前の屋根はシエネ、舟の向こうはエレファンティネ島。ストラボンが夏至の太陽と結び付けた井戸は、手前の町にあります。','The near roofs belong to Syene. Beyond the boat lies Elephantine Island. Strabo places the well associated with the summer solstice in the nearer town.'],
      evidence:['ストラボンはシエネの前に浮かぶ島にクヌム神殿と水位計があったと記します。島でナイルの増水を測る井戸と、シエネで夏至を示す井戸を区別して読みましょう。','Strabo places a temple of Khnum and a Nile gauge on the island facing Syene. The well used to measure the rising Nile on the island is distinct from the solstice well at Syene.'],
      limits:['ストラボンの時代を想定した眺めです。岸の形、川幅、家と神殿の配置、渡し舟や人物は想像です。二つの井戸の位置は描き込んでいません。','The view imagines Strabo’s time. The shoreline, channel width, layout of houses and temple, boat and people are conjectural. Neither well is located in this view.'],
      source:['ストラボン『地理書』17.1.48','Strabo, Geography 17.1.48'],
      url:'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4/section:17.1.48/',
      note:['島と町の位置関係、ナイルの水位計と夏至の井戸。','Island and town, the Nile gauge and the solstice well.'],
      textTitle:['D. Katzjäger「古代末期のエレファンティネ島」','D. Katzjäger, “Late antiquity on Elephantine Island, Upper Egypt”'],
      textUrl:'https://www.archaeopresspublishing.com/ojs/index.php/RCRF/article/view/2161',
      textNote:['島と東岸の町の地理を参照。後代の土器はこの図の復元に用いていません。','For the island and the east bank. The later pottery is not used to reconstruct this scene.']
    },
    {
      id:'papyrus_theocritus15', key:'scene_adonia', image:'./assets/scenes/adonia-2dd5670930.jpg',
      title:['アドニス祭の布に見入る二人','Two friends at the Adonia'],
      period:['前3世紀前半の詩の世界','A poem of the early third century BCE'],
      alt:['赤と青の衣をまとった二人が、布に表された踊り手を見上げている。','Two women in red and blue look up at a dancing figure on a hanging textile.'],
      caption:['テオクリトス『牧歌』第15歌で、ゴルゴとプラクシノアは布の人物が今にも動きそうだと感心します。踊り手の図柄は想像です。','In Theocritus’ Idyll 15, Gorgo and Praxinoa marvel at figures on cloth that seem to move. The dancer is imagined.'],
      evidence:['アレクサンドリアの王宮でアドニス祭を見物する二人。ゴルゴが布に目を留め、プラクシノアが糸を作った人や図柄を描いた人の腕をたたえます。','At the royal Adonia in Alexandria, Gorgo draws attention to the cloth. Praxinoa praises those who spun the thread and designed the figures.'],
      limits:['アッダーの旅より約五百年前の物語です。詩は布の人物を踊り手とは特定していません。花の縁取り、糸の色、布の掛け方も創作です。','The poem takes us back about five centuries before Adda’s journey. It does not identify a dancer. The floral border, thread colours and way the cloth hangs are imagined.'],
      source:['テオクリトス『牧歌』第15歌（フォーダム大学・英訳）','Theocritus, Idyll 15 · Fordham University'],
      url:'https://sourcebooks.fordham.edu/ancient/250theocritus15.asp',
      note:['門を抜けた二人が、アドニスの姿に目を移す直前の対話。','Look for the exchange after the women pass through the gate, just before they notice Adonis.']
    },
    {
      id:'library_court_v13_record_0', key:'scene_prostas', image:'./assets/scenes/prostas-cbb4cc399b.jpg',
      title:['中庭の一辺に張り出す柱廊','A porch on one side of the courtyard'],
      period:['ローマ期のアレクサンドリア','Roman Alexandria'],
      alt:['日なたの中庭から、正面の二本の柱とその奥の薄暗い広間を望む。左に階段がある。','Two columns frame a shaded hall across a sunlit court. A stair rises at the left.'],
      caption:['中庭のどの辺に日陰ができるでしょう。コーム・エル＝ディッカの住宅で見つかった北側の広間前の柱廊を手がかりに、読書の場を想像しました。','Where does the shade fall? The porch in front of the north hall of a house at Kom el-Dikka inspired this imagined reading space.'],
      evidence:['M地区の住宅では、屋根のない中庭に南北から二つの広間が面していました。北の広間の前に張り出す柱廊を発掘者はプロスタスと呼びます。','In the house in Sector M, two halls faced each other across an open courtyard. The excavator calls the projecting porch of the north hall a prostas.'],
      limits:['発掘されたのは住宅です。ここを読書施設と結びつける設定、読者の姿、柱の高さ、壁の彩色、階段の見え方は想像で補いました。','The excavation documents a house. The reading facility, its visitors, the height of the columns, the wall colours and the view of the stairs are conjectural.'],
      source:['G. Majcherek「コーム・エル＝ディッカ発掘報告 1999/2000」','G. Majcherek, Kom el-Dikka Excavations, 1999/2000'],
      url:'https://pcma.uw.edu.pl/wp-content/uploads/pam/PAM_2000_XII/41.pdf#page=10',
      note:['PAM XII、29・32頁。北側の柱と広間、中庭の平面に関する記述。','PAM XII, pp. 29 and 32. Columns, north hall and courtyard plan.']
    },
    {
      id:'papyrus_periplus', key:'scene_pepper', image:'./assets/scenes/pepper-f915f0f5ad.jpg',
      cityId:'berenike',city:['ベレニケ','Berenike'],related:['scene_gatewell'],
      title:['土に埋めた黒胡椒の壺','A buried jar of black pepper'],
      period:['ローマ支配初期ごろのベレニケ','Berenike, around the early Roman period'],
      alt:['土の床から口縁だけを出した素焼きの壺。手のひらに黒い胡椒の粒が並び、奥の壺には木蓋がある。','A hand holds black peppercorns over the exposed rim of a clay jar sunk into the floor. A wooden lid covers a second jar.'],
      caption:['『エリュトラー海案内記』第56節がインドの輸出品に挙げる胡椒。紅海の港ベレニケでは、床に埋めた壺の底に7.55 kgの黒胡椒が残っていました。','Section 56 of the Periplus lists pepper among exports from India. At Berenike on the Red Sea, excavators found 7.55 kg of black pepper at the bottom of a jar sunk into a courtyard floor.'],
      evidence:['手前のモデルはインド製の壺361。高さ65 cm、口径35.5 cmで、床のすぐ上に縁が出ていました。奥の壺362には木蓋が残り、中は空でした。','The foreground jar is based on Indian-made jar 361, 65 cm tall with a rim 35.5 cm across. Only the rim rose above the floor. Jar 362 retained its wooden lid but was empty.'],
      limits:['この胡椒を運んだ船や、壺に貯えた目的は分かりません。掌に取るしぐさは創作で、粒は見やすく大きめに描きました。','The ship that carried this pepper and the purpose of the deposit are unknown. The gesture is imagined and the peppercorns are enlarged for clarity.'],
      source:['ベレニケ発掘報告 1999/2000','Berenike 1999/2000 · Excavation report'],
      url:'https://escholarship.org/content/qt6jp428dr/qt6jp428dr.pdf?t=qb1stn#page=96',
      note:['第10トレンチ、第XIIIc期、図版4-37〜40。壺361と362の出土状況。','Trench 10, subphase XIIIc, plates 4–37 to 4–40. Find contexts of jars 361 and 362.'],
      textTitle:['『エリュトラー海案内記』第56節','Periplus of the Erythraean Sea §56'],
      textUrl:'https://en.wikisource.org/wiki/Page:The_Periplus_of_the_Erythr%C3%A6an_Sea.djvu/55',
      textNote:['W. H. Schoff 英訳。輸出品の列挙と胡椒の産地。','W. H. Schoff’s translation lists exports and the region producing pepper.']
    },
    {
      id:'berenike_port', key:'scene_gatewell', image:'./assets/scenes/gatewell-879ec3c046.jpg',
      cityId:'berenike',city:['ベレニケ','Berenike'],related:['scene_pepper'],
      title:['城門の下の井戸','The well under the gate'],
      period:['前3世紀後半のベレニケ','Berenike, second half of the third century BCE'],
      alt:['石で塞いだ門の前で、一人が板の開口部から縄を引き上げる。左の貯水槽のそばでもう一人が壺を抱える。','A man draws a rope through a gap in the planks by a blocked gateway. Another holds a jar beside a water basin on the left.'],
      caption:['正面の石積みを見てみましょう。かつての門を塞ぎ、岩盤に掘った井戸を広げて、港町に水を供給する施設に造り替えました。','Look for the outline of a doorway in the stonework. Builders closed the gate and enlarged a rock-cut well to supply the port with water.'],
      evidence:['改築後の井戸は約2.0×3.9 mの長方形です。井戸の東西を石膏・硬石膏の石材で囲み、近くに水を貯める槽を設けていました。','The enlarged well measured about 2.0 by 3.9 m. Walls of gypsum and anhydrite blocks flanked it to the east and west. Nearby basins stored water.'],
      limits:['アッダーの旅より約五百年前の港です。石材の痕跡から発掘者は木の床か覆いを推定しています。板の開口部、縄で水をくむ姿、壁の高さ、遠景は想像です。','This port predates Adda’s journey by about five centuries. The excavators infer a wooden floor or cover from the stone supports. The hatch, rope work, wall heights and distant view are imagined.'],
      source:['M. A. Woźniak ほか「プトレマイオス朝のベレニケ」','M. A. Woźniak et al., Ptolemaic Berenike'],
      url:'https://ajaonline.org/wp-content/uploads/2021/03/aja.125.2.wozniak.pdf#page=23',
      note:['AJA 125（2021年）、269〜271頁、図15〜17。門と井戸の平面・断面図。','AJA 125 (2021), pp. 269–271, figs. 15–17. Gate plan and well section.']
    }
  ];
  for(const row of closeStudies){
    const read=k=>row[k][sceneEnglish()?1:0];
    const item={
      key:row.key, photoKey:row.photoKey, ids:[row.id,...(row.also||[])], cityId:row.cityId||'alexandria', relatedPlates:row.related, compareInGallery:!!row.related, image:row.image, width:768, height:512,
      study:true, scene:true, sourceUrl:row.url,
      get cityName(){return row.city?read('city'):(sceneEnglish()?'Alexandria':'アレクサンドリア')},
      get medium(){return sceneEnglish()?'Imagined scene':'想像図'},
      get credit(){return sceneEnglish()?'Imagined scene · AI illustration':'想像図・AIによる挿絵'},
      get title(){return read('title')},get alt(){return read('alt')},
      get period(){return read('period')},get caption(){return read('caption')},
      get evidence(){return [read('evidence')]},get imagination(){return [read('limits')]},
      get sourceTitle(){return read('source')},
      get sources(){
        const refs=[{title:this.sourceTitle,url:row.url,evidence:read('note')}];
        if(row.textUrl)refs.push({title:read('textTitle'),url:row.textUrl,evidence:read('textNote')});
        for(const ref of row.additionalSources||[]){
          const lang=sceneEnglish()?1:0;
          refs.push({title:ref.title[lang],url:ref.url,evidence:ref.note[lang]});
        }
        return refs;
      }
    };
    for(const id of item.ids){
      if(sceneByRecord.has(id))throw Error('Repeated discovery image: '+id);
      sceneByRecord.set(id,item);
    }
    scenes.push(item);
  }
