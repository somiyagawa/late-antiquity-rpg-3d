
/* Archaeological reconstruction paintings are loaded only when requested. */
// The reconstruction series shares the gallery's zoom, keyboard and source controls.
// Keep the paintings lazy. Opening the map must not fetch the entire series.
const CITY_VIEWS = (() => {
  const rows = [
    {
      "id": "alexandria",
      "image": "./assets/scenes/city-alexandria-bcfe6f7fa4b1.jpg",
      "cityName": [
        "アレクサンドリア",
        "Alexandria"
      ],
      "title": [
        "海から望むファロスの灯台",
        "The Pharos from the sea"
      ],
      "caption": [
        "アンフォラを積んだ船が港口に近づく。船べりから見上げると、灯台の角に小さな像が見える。",
        "From a ship laden with amphorae, two men look up at the lighthouse. Small figures stand at the corners of its lower stage."
      ],
      "evidence": [
        "ローマ期のアレクサンドリア鋳造貨には、頂上の立像や、角に配されたトリトンを伴う灯台が表される。",
        "Coins struck at Roman Alexandria show the lighthouse with a standing figure on top and Tritons at the corners."
      ],
      "interpretation": [
        "貨幣の小さな図像から正確な寸法は読めない。各層の比率、斜路の形、対岸の建物は推定した。",
        "Coins give little sense of scale. The proportions of the stages, the ramp and the distant waterfront are conjectural."
      ],
      "sources": [
        [
          "Centre d’Études Alexandrines · The Pharos on coins",
          "https://pharos.cealex.org/ressources-documentaires/iconographie-antique/the-coins/"
        ]
      ]
    },
    {
      "id": "memphis",
      "image": "./assets/scenes/city-memphis-f7b748df9ce3.jpg",
      "cityName": [
        "メンフィス／サッカラ",
        "Memphis · Saqqara"
      ],
      "title": [
        "耕地から見たサッカラ",
        "Saqqara across the fields"
      ],
      "caption": [
        "陶工の作業場から畑とナツメヤシの木立を越えて、台地にそびえる階段ピラミッドを望む。",
        "Beyond a potter’s workshop, fields and date palms give way to the plateau and the distinctive outline of the Step Pyramid."
      ],
      "evidence": [
        "メンフィスの西にはサッカラの墓域が広がる。ジェセル王の階段ピラミッドは古王国第3王朝の建造物で、旅の時代にはすでに古い遺構だった。",
        "The necropolis of Saqqara lies west of Memphis. Djoser’s Step Pyramid dates to the Third Dynasty of the Old Kingdom and was already ancient by the time of this journey."
      ],
      "interpretation": [
        "台地までの距離を縮めた。窯場の位置や畑の区画、外装石の残り方は推定である。",
        "The distance to the plateau is compressed. The workshop, field boundaries and survival of the pyramid casing are conjectural."
      ],
      "sources": [
        [
          "UCL Digital Egypt · Memphis",
          "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html"
        ],
        [
          "Ministry of Tourism and Antiquities · Step Pyramid Complex of Djoser",
          "https://egymonuments.gov.eg/en/monuments/the-step-pyramid-complex-of-djoser"
        ]
      ]
    },
    {
      "id": "narmouthis",
      "image": "./assets/scenes/city-narmouthis-3f43635114d6.jpg",
      "cityName": [
        "ナルムティス",
        "Narmouthis · Medinet Madi"
      ],
      "title": [
        "獅子とスフィンクスの参道",
        "Lions and sphinxes on the processional way"
      ],
      "caption": [
        "獅子像の横を通り過ぎると、左右のスフィンクスが神域の門へと道を導く。",
        "Beyond a reclining lion, rows of sphinxes lead the eye towards the gateway of the sacred precinct."
      ],
      "evidence": [
        "メディネト・マーディの発掘で、南北に延びる参道（ドロモス）と、その沿道の獅子像やスフィンクスが確認された。",
        "Excavation at Medinet Madi revealed a north–south processional road, or dromos, with statues of lions and sphinxes."
      ],
      "interpretation": [
        "3世紀に残っていた像の数や表面の状態は分からない。門と像の間隔を縮め、行き交う人を描き加えた。",
        "The number and condition of the statues in the third century are uncertain. The spacing is compressed and the figures are imagined."
      ],
      "sources": [
        [
          "Università di Pisa · Medinet Madi",
          "https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/"
        ]
      ]
    },
    {
      "id": "kellis",
      "image": "./assets/scenes/city-kellis-c05acf1e7c07.jpg",
      "cityName": [
        "ケリス",
        "Kellis · Ismant el-Kharab"
      ],
      "title": [
        "トトゥ神殿の前庭",
        "The forecourt of Tutu"
      ],
      "caption": [
        "日干し煉瓦の壁に沿って柱が並ぶ。前庭の先に石造の聖所の暗い入口が見える。",
        "Columns flank a courtyard bounded by mudbrick. Beyond them a shadowed doorway opens into the stone sanctuary."
      ],
      "evidence": [
        "ダフラ・オアシスのケリスでは、トトゥ神殿の石造聖所と、柱を伴う前庭の遺構が調査された。",
        "At Kellis in Dakhla Oasis, excavators documented a stone sanctuary and the remains of a columned forecourt in the temple of Tutu."
      ],
      "interpretation": [
        "柱頭の細部、壁の高さ、屋根の残り方は推定。参拝者の姿と背後の家並みは想像で補った。",
        "Column capitals, wall heights and the extent of the roofing are conjectural. The visitors and the houses beyond the court are imagined."
      ],
      "sources": [
        [
          "Monash University · Ancient Kellis, Main Temple",
          "https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple"
        ]
      ]
    },
    {
      "id": "lycopolis",
      "image": "./assets/scenes/city-lycopolis-b19ca6c5cb7d.jpg",
      "cityName": [
        "リュコポリス",
        "Lycopolis · Asyut"
      ],
      "title": [
        "耕地の向こうの岩窟墓",
        "Rock tombs beyond the fields"
      ],
      "caption": [
        "屋上から緑の耕地を見渡す。砂漠の斜面には黒い四角がいくつも並ぶ。",
        "From a rooftop the eye travels across green fields to rows of dark rectangles in the desert hillside."
      ],
      "evidence": [
        "アシュートの西、ゲベル・アシュート・アル＝ガルビーの石灰岩の斜面には、異なる高さに岩窟墓が掘られている。",
        "In the limestone hillside of Gebel Asyut al-Gharbi, west of Asyut, tombs were cut into the rock at several levels."
      ],
      "interpretation": [
        "どの墓口が当時見えていたかは不確かである。耕地の幅を縮め、水路や荷運びの列を加えた。",
        "It is uncertain which tomb entrances were visible at the time. The fields are compressed and the channel and pack train are imagined."
      ],
      "sources": [
        [
          "The Asyut Project · Gebel Asyut al-Gharbi",
          "https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Gebel-Asyut-al-gharbi/index.html"
        ]
      ]
    },
    {
      "id": "panopolis",
      "image": "./assets/scenes/city-panopolis-5fb388017d2b.jpg",
      "cityName": [
        "パノポリス",
        "Panopolis · Akhmim"
      ],
      "title": [
        "ミン神域への道",
        "The way to the sanctuary of Min"
      ],
      "caption": [
        "日よけの下で女性が布を広げる。その先の大きな門をくぐると、もう一つの門が見える。",
        "A woman unfolds cloth in the shade. Beyond her, one gateway frames a second on the way into the precinct."
      ],
      "evidence": [
        "現在のアフミームはミン神信仰の中心地だった。プトレマイオス朝・ローマ期の神殿への参道の一部が確認されている。",
        "At modern Akhmim, an important centre of the cult of Min, part of the approach to a Ptolemaic and Roman temple survives."
      ],
      "interpretation": [
        "門の数や高さ、立像と布を扱う店の位置は創作。3世紀の街路をこの通りに復元できる資料はない。",
        "The number and height of the gates and the positions of the statue and cloth stall are conjectural. The third-century street plan remains uncertain."
      ],
      "sources": [
        [
          "UCL Digital Egypt · Ninth Upper Egyptian nome",
          "https://www.ucl.ac.uk/museums-static/digitalegypt/geo/nomeu9.html"
        ]
      ]
    },
    {
      "id": "elephantine",
      "image": "./assets/scenes/city-elephantine-decc4fde73d9.jpg",
      "cityName": [
        "エレファンティネ",
        "Elephantine"
      ],
      "title": [
        "ナイルに下りる階段",
        "Steps down to the Nile"
      ],
      "caption": [
        "花崗岩の丸い岩の間を小舟が進む。神域の石造テラスから、階段が水面まで延びている。",
        "Boats pass between rounded granite boulders. A staircase descends from a stone terrace to the river."
      ],
      "evidence": [
        "第1急湍に位置する島の神域にはクヌム神殿とサテト神殿があった。河岸のテラスと水辺に下りる階段が調査されている。",
        "The island sanctuary at the First Cataract included temples of Khnum and Satet. Archaeologists have recorded a riverside terrace and steps down to the water."
      ],
      "interpretation": [
        "神殿正面と階段の位置関係を縮めて描いた。水位と船着場の人々は推定。",
        "The distance between the temple front and the steps is compressed. The river level and landing scene are imagined."
      ],
      "sources": [
        [
          "Paths · Elephantine",
          "https://paths-erc.eu/sacri-lapides-aegypti/elephantine/"
        ],
        [
          "Swiss Institute · Elephantine",
          "https://www.swissinst.ch/html/elephantine.html"
        ]
      ]
    },
    {
      "id": "myoshormos",
      "image": "./assets/scenes/city-myoshormos-84d8568aa591.jpg",
      "cityName": [
        "ミュオス・ホルモス",
        "Myos Hormos"
      ],
      "title": [
        "船の去った潟湖",
        "The lagoon after the ships"
      ],
      "caption": [
        "細い砂州が外海と静かな水面を分ける。岸辺の壺の破片のそばを水鳥が歩く。",
        "A spit separates the quiet lagoon from the open sea. Wading birds pick their way past fragments of jars."
      ],
      "evidence": [
        "クサイル・アル＝カディームのローマ期の港は潟湖を利用した。発掘資料からは3世紀半ば頃に居住が途絶えたと考えられる。",
        "The Roman harbour at Quseir al-Qadim occupied a lagoon. Excavated material suggests that settlement ceased around the middle of the third century."
      ],
      "interpretation": [
        "岸線は時代とともに変わった。水深、桟橋の形や残された建物の状態を想像している。",
        "The shoreline shifted over time. The water depth, shape of the landing and condition of the buildings are conjectural."
      ],
      "sources": [
        [
          "Lucy Blue (2007) · Locating the Harbour",
          "https://onlinelibrary.wiley.com/doi/10.1111/j.1095-9270.2007.00151.x"
        ],
        [
          "McDonald (2024) · The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period",
          "https://journals.sagepub.com/doi/10.1177/03075133241273454"
        ]
      ]
    },
    {
      "id": "pelusium",
      "image": "./assets/scenes/city-pelusium-6712f79ba074.jpg",
      "cityName": [
        "ペルシウム",
        "Pelusium · Tell el-Farama"
      ],
      "title": [
        "デルタ東端の船着場",
        "A landing in the eastern Delta"
      ],
      "caption": [
        "葦の茂る水路に帆を畳んだ船が着き、二人が両耳の付いたアンフォラを受け渡す。",
        "With the sail furled beside a reed bed, two workers pass a two-handled amphora between boat and shore."
      ],
      "evidence": [
        "ペルシウムはナイルのペルシオン支流の河口近くにあった港町で、東部デルタの水路と地中海を結んだ。",
        "Pelusium was a port near the mouth of the Pelusiac branch of the Nile, linking the waterways of the eastern Delta with the Mediterranean."
      ],
      "interpretation": [
        "古代の河道と海岸線は変化してきた。船着場の位置や倉庫の外観、荷の種類は仮定である。",
        "The channels and coastline have shifted. The location of this landing, the warehouses and the cargo are speculative."
      ],
      "sources": [
        [
          "4CARE · Pelusium",
          "https://4care-skos.mf.no/4care-sites/46/"
        ]
      ]
    },
    {
      "id": "palmyra",
      "image": "./assets/scenes/city-palmyra-77be5d4c427d.jpg",
      "cityName": [
        "タドモル／パルミラ",
        "Palmyra · Tadmor"
      ],
      "title": [
        "列柱の上の人々",
        "Figures above the colonnade"
      ],
      "caption": [
        "柱の日陰で語り合う二人の頭上に、街の人々を顕彰する像が並ぶ。",
        "Two men stop to talk in the shade. Honorific statues look out over the street from brackets high on the columns."
      ],
      "evidence": [
        "オアシス都市パルミラの大列柱道路には、人物像を載せるために柱から張り出した台座がある。",
        "On the Great Colonnade at the oasis city of Palmyra, brackets projecting from the columns supported honorific statues."
      ],
      "interpretation": [
        "像の顔立ちや材質は推定。奥のラクダの列は、隊商交易と街との結びつきを表した。",
        "The statues’ features and materials are uncertain. The passing camels evoke the city’s caravan trade."
      ],
      "sources": [
        [
          "UNESCO · Site of Palmyra",
          "https://whc.unesco.org/en/list/23/"
        ],
        [
          "The Metropolitan Museum of Art · Palmyra",
          "https://www.metmuseum.org/essays/palmyra"
        ]
      ]
    },
    {
      "id": "dura",
      "image": "./assets/scenes/city-dura-cef0e66b594c.jpg",
      "cityName": [
        "ドゥラ・エウロポス",
        "Dura-Europos"
      ],
      "title": [
        "包囲戦のあとの西壁",
        "The western wall after the siege"
      ],
      "caption": [
        "戸口が並ぶ通りに人影はない。壁の内側を埋める土の斜面の下には、何が残ったのだろう。",
        "Empty doorways line the street. What survived beneath the sloping bank of earth inside the wall?"
      ],
      "evidence": [
        "サーサーン軍の包囲に備え、ローマ側は西壁に沿って盛土を築いた。その下に埋まったシナゴーグの壁画が残った。都市は256年頃の陥落後に放棄された。",
        "Roman defenders banked earth against the western wall during the Sasanian siege. The fill preserved paintings in the buried synagogue. The city was abandoned after its fall around AD 256."
      ],
      "interpretation": [
        "旅の年代に合わせて無人の街路を描いた。陥落から数年後の屋根や壁の傷み方、路上に残る物は推定。",
        "The empty street reflects the date of the journey. The condition of the roofs, walls and abandoned objects a few years later is imagined."
      ],
      "sources": [
        [
          "Yale University Art Gallery · Synagogue",
          "https://duraeuropos.artgallery.yale.edu/Synagogue"
        ],
        [
          "Yale University Art Gallery · Dura-Europos",
          "https://duraeuropos.artgallery.yale.edu/"
        ]
      ]
    },
    {
      "id": "kirkuk",
      "image": "./assets/scenes/city-kirkuk-d54b278f528d.jpg",
      "cityName": [
        "カルハー／キルクーク",
        "Kirkuk · Bēṯ Selōḵ"
      ],
      "title": [
        "ハーサ川の浅瀬から",
        "The shallows of the Khasa"
      ],
      "caption": [
        "ブドウを摘んだ人々が小川に沿って歩く。向こうには平たい頂の丘が見える。",
        "Grape pickers walk along a stream. Across the shallows a flat-topped mound rises above the plain."
      ],
      "evidence": [
        "キルクークの旧市街はハーサ川を望むテル（集落の重層で生じた丘）にある。ベート・セロークの名はシリア語文献に伝わる。",
        "The old settlement at Kirkuk occupies a tell overlooking the Khasa. Syriac texts preserve the name Bēṯ Selōḵ."
      ],
      "interpretation": [
        "後世の城塞の外観は用いず、丘の上の家並みと川辺の収穫風景を想像した。3世紀の町の平面は不明である。",
        "The houses on the mound and the vineyard are speculative. The later citadel gives little indication of the layout in the third century."
      ],
      "sources": [
        [
          "Encyclopaedia Iranica · Bēṯ Selōḵ",
          "https://www.iranicaonline.org/articles/bet-selok/"
        ],
        [
          "UNESCO · Citadel of Kirkuk",
          "https://whc.unesco.org/en/tentativelists/6522/"
        ]
      ]
    },
    {
      "id": "ctesiphon",
      "image": "./assets/scenes/city-ctesiphon-34c0c2dbb100.jpg",
      "cityName": [
        "クテシフォン",
        "Ctesiphon · Weh-Ardashir"
      ],
      "title": [
        "ヴェー・アルダシールの城壁沿い",
        "Outside the walls of Weh-Ardashir"
      ],
      "caption": [
        "葦の束をロバの背に載せる二人。その先には丸い塔が次々に張り出す。",
        "Two men load reeds onto a donkey. Beyond them, rounded towers project from the long wall."
      ],
      "evidence": [
        "クテシフォン都市群の一角、ティグリス西岸のヴェー・アルダシールでは、直線状の日干し煉瓦の壁と半円形の塔が発掘された。",
        "At Weh-Ardashir, on the west bank of the Tigris in the Ctesiphon complex, excavators found straight sections of mudbrick wall joined by semicircular towers."
      ],
      "interpretation": [
        "塔の高さや壁の上端は推定。水路と葦を運ぶ人々は物語のために描いた。",
        "Tower heights and wall tops are estimates. The channel and the reed carriers are imagined."
      ],
      "sources": [
        [
          "Centro Ricerche Archeologiche e Scavi di Torino · Veh Ardashir",
          "https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/"
        ]
      ]
    }
  ];
  const read = pair => pair[document.documentElement.lang.startsWith('ja') ? 0 : 1];
  const series = () => read(['都市風景', 'City views']);
  const items = rows.map(row => ({
    cityView: true, key: 'city_view_' + row.id, cityId: row.id, landmarkIds: [],
    image: row.image, width: 1536, height: 1024,
    get cityName(){return read(row.cityName);},
    get title(){return read(row.title);},
    get caption(){return read(row.caption);},
    get alt(){return this.cityName + ' · ' + this.caption;},
    get period(){return read(['紀元後262年頃','c. AD 262']);},
    get medium(){return series() + read([' · AIによる復元想像図',' · AI reconstruction']);},
    get evidence(){return [read(row.evidence)];},
    get imagination(){return [read(row.interpretation)];},
    sources: row.sources.map(([title,url]) => ({title,url,evidence:''}))
  }));
  const byCity = new Map(items.map(item => [item.cityId,item]));
  function markup(cityId) {
    const item = byCity.get(cityId);
    if (!item) return '';
    return '<figure class="cityPlate" data-no-i18n><button type="button" aria-haspopup="dialog" aria-controls="landmarkGalleryModal" data-gallery-action="open" data-gallery-key="' + item.key + '">' +
      '<img loading="lazy" decoding="async" width="1536" height="1024" src="' + item.image + '" alt="' + escapeHTML(item.alt) + '">' +
      '<span>' + read(['拡大して史料を見る','Enlarge and view sources']) + ' ↗</span></button>' +
      '<figcaption><strong>' + escapeHTML(item.title) + '</strong> · ' + item.medium + '<br>' + escapeHTML(item.caption) + '</figcaption></figure>';
  }
  function select(cityId) {
    const item = byCity.get(cityId);
    const button = document.getElementById('cityArtThumb');
    const documentArt = document.getElementById('cityDocumentArt');
    button.hidden = !item;
    if(documentArt && documentArt.dataset.place !== cityId + '/' + document.documentElement.lang) {
      documentArt.innerHTML = markup(cityId);
      documentArt.dataset.place = cityId + '/' + document.documentElement.lang;
    }
    if (!item) return;
    button.dataset.galleryKey = item.key;
    button.title = series() + ' · ' + item.cityName + ' · ' + item.title;
    button.setAttribute('aria-label',button.title);
    const image = document.getElementById('nodePortraitImg');
    if(image.getAttribute('src') !== item.image) image.src = item.image;
    image.alt = item.title;
  }
  return {items, select, markup, series};
})();

const landmarkGallery = (() => {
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
      id:'papyrus_iliad', key:'scene_sidonfold', image:'./assets/scenes/sidonfold-ed4654bd93.jpg',
      related:['scene_eastporch'],
      title:['ヘカベが選んだ衣','The robe Hecuba chose'],
      period:['3世紀のアレクサンドリアで読む『イリアス』第6歌。物語の舞台はトロイア。','Troy in Iliad 6, as imagined by a reader in third-century Alexandria'],
      alt:['木箱の中でたわむ青い衣を両手が持ち上げる。縁には金色の菱形と花形が交互に並ぶ。','Two hands lift a heavy blue robe from a wooden chest. Gold-coloured diamonds alternate with rosettes along the border.'],
      caption:['衣が何枚も重なるいちばん下で、星のように輝く一枚。トロイアの王妃ヘカベは、町を守ってほしいと願い、女神アテナに捧げるためにこの衣を選びます。','At the bottom of a pile of robes, one shines like a star. Hecuba, queen of Troy, chooses it as a gift for Athena in the hope that the goddess will protect the city.'],
      evidence:['詩によれば、シドンの女たちが作った衣のうち、これが最も大きく、模様もひときわ美しいものでした。祭司テアノが女神の膝に衣を置いて祈りますが、アテナは願いを退けます。','In the poem this is the largest and most richly patterned of the robes made by women of Sidon. The priestess Theano lays it on the knees of the goddess and prays. Athena refuses her plea.'],
      limits:['星の輝きは詩の比喩です。青い羊毛、金色の模様や木箱は想像で補いました。布を扱う手つきの参考にした壺絵は前6世紀のアッティカの作です。','The starlight is a simile. The blue wool, golden pattern and chest are imagined. The vase painting used to study how hands handle cloth comes from sixth-century BCE Attica.'],
      source:['ホメロス『イリアス』6.286–311','Homer, Iliad 6.286–311'],
      url:'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0012.tlg001.butlernagy2020-eng2/book:6/',
      note:['ヘカベの選択からテアノの祈りまで。Perseus 英訳。','From the choice of the robe to the prayer of Theano. English translation on Perseus.'],
      textTitle:['メトロポリタン美術館 31.11.10','The Metropolitan Museum of Art, 31.11.10'],
      textUrl:'https://www.metmuseum.org/art/collection/search/253348',
      textNote:['アマシスの画家に帰属するレキュトス。羊毛の加工や布を畳む場面を比較。','A lekythos attributed to the Amasis Painter. Compare the scenes of working wool and folding cloth.']
    },
    {
      id:'w_athens_parthenon', key:'scene_eastporch', image:'./assets/scenes/eastporch-c45fb6ff1f.jpg',
      cityId:'w_athens', city:['アテネ','Athens'], photoKey:'plate_w_athens_parthenon',
      related:['scene_sidonfold','plate_w_athens_parthenon'],
      title:['パルテノン神殿の東玄関を見上げる','Looking up at the east porch of the Parthenon'],
      period:['アテネのアクロポリス、3世紀中ごろの想像図','The Acropolis of Athens, imagined in the mid-third century CE'],
      alt:['手前の太い柱の奥に、溝を刻んだ大理石の柱が並ぶ。格天井の下の浮彫で、大人と子どもが布の両端を持つ。','Beyond a massive foreground column stand fluted marble columns. In a relief below the coffered ceiling, an adult and a child hold opposite ends of a cloth.'],
      caption:['外側の列柱をくぐり、東の入口の上に目を向けてください。帯のように続く浮彫の中央で、男性と子どもが手にしているのは、折り畳んだ一枚の布です。','Step inside the outer colonnade and look above the east entrance. At the centre of a continuous band of sculpture, a man and a child hold a folded cloth between them.'],
      evidence:['東フリーズ第5ブロックの布は、パンアテナイア祭でアテナ・ポリアスの古い木像に捧げるペプロスと解釈されています。神殿内にあった巨大なアテナ・パルテノス像とは別の像です。','The cloth on east frieze block V is often interpreted as the Panathenaic peplos for the ancient wooden image of Athena Polias. That image was distinct from the colossal Athena Parthenos inside the temple.'],
      limits:['『イリアス』のトロイアでの奉納とは別の場面です。布の位置がわかるように人物の数や姿勢、彫刻の比率を変えています。青い地色や光の差し方は推定です。','This is a different offering from the one at Troy in the Iliad. The figures, poses and proportions of the relief are simplified to bring out the cloth. The blue background and lighting are conjectural.'],
      source:['アクロポリス博物館、パルテノン東フリーズ第5ブロック断片','Acropolis Museum, Parthenon east frieze, block V, fragment'],
      url:'https://www.theacropolismuseum.gr/en/parthenon-east-frieze-block-5-v-fragment',
      note:['中央の人物と布、祭礼と木像に関する解釈。','The central figures, the cloth and its interpretation in relation to the festival and wooden image.'],
      textTitle:['アクロポリス修復局（YSMA）「パルテノン神殿」','Acropolis Restoration Service (YSMA), The Parthenon'],
      textUrl:'https://www.ysma.gr/en/monuments/parthenon/',
      textNote:['外周のドリス式列柱、前室とイオニア式フリーズの位置、後世の改変。','The outer Doric colonnade, porch, position of the Ionic frieze and later alterations.']
    },
    {
      id:'papyrus_frogs', key:'scene_versepan', image:'./assets/scenes/versepan-2946f1f43c.jpg',
      related:['scene_oxseats'],
      title:['詩の一行はどれほど重い？','How much does a line of verse weigh?'],
      period:['前405年にアテナイで上演された『蛙』を、3世紀のアレクサンドリアで読む想像図','Imagining a reader in third-century Alexandria with Frogs, first performed in Athens in 405 BCE'],
      alt:['指先が青銅の天秤を中央でつるす。両端から鎖で下げた二枚の丸い皿は空なのに、左が低い。','Fingers suspend a bronze balance at its midpoint. Both round pans hang empty on chains, yet the left one dips.'],
      caption:['両方の皿が空なのに、左が下がっています。アイスキュロスが詠んだのはスペルケイオス川。川を丸ごと載せたから、ぬれた羊毛のように詩が重くなった、とディオニュソスは言います。','Both pans are empty. Why does the left one sink? Aeschylus has named the river Spercheius. He put a whole river in the pan, jokes Dionysus, making his verse heavier like wool soaked in water.'],
      evidence:['喜劇『蛙』では、アイスキュロスとエウリピデスが一句ずつ声に出し、言葉の重みを競います。絵の手本はヘルクラネウム出土の青銅製の等臂天秤。長さ53.3 cmの竿の両端に、同心円を刻んだ皿をつるします。','In Frogs, Aeschylus and Euripides speak a line each to test the weight of their words. The bronze balance from Herculaneum used as a model has a 53.3 cm beam with equal arms. Each pan bears concentric circles.'],
      limits:['手本は紀元1世紀のイタリアの品です。初演の小道具の形はわかりません。実物の鎖は失われ、現在のひもは現代のものです。鎖の形、左を下げる演出、港を望む部屋は想像です。','The model comes from first-century Italy. It cannot tell us what the original stage prop looked like or place this balance in Alexandria. Modern cords replace lost chains. The links, the choice of the left pan and the harbour view are imagined.'],
      source:['アリストパネス『蛙』1365–1369、1378–1388行','Aristophanes, Frogs 1365–1369 and 1378–1388'],
      url:'https://www.greekmythology.com/sources/aristophanes/frogs/scales',
      note:['ギリシア語本文。天秤を使う提案と、川を詠む最初の勝負。','Greek text of the challenge and the first contest, with the river verse.'],
      textTitle:['ルーヴル美術館 ED 3007（Br 5223）','Musée du Louvre, ED 3007 (Br 5223)'],
      textUrl:'https://collections.louvre.fr/ark:/53355/cl010258467',
      textNote:['出土地、竿の長さ、各皿の四つの環と失われた鎖。','Findspot, beam length, four rings on each pan and missing chains.'],
      additionalSources:[{
        title:['『蛙』Hall・Geldart 校訂本（1907年）','Frogs, ed. Hall and Geldart (1907)'],
        url:'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0019.tlg009.perseus-grc2/card:1309/',
        note:['1365–1369行。詩を言葉の重みで試す趣向。','Lines 1365–1369 introduce the test by weight.']
      }]
    },
    {
      id:'w_oxyrhynchus_theatre', key:'scene_oxseats', image:'./assets/scenes/oxseats-97101289a4.jpg',
      cityId:'w_oxyrhynchus', city:['オクシリンコス','Oxyrhynchus'], photoKey:'plate_w_oxyrhynchus_theatre',
      related:['scene_versepan','plate_w_oxyrhynchus_theatre'],
      title:['オクシリンコスの劇場の地下通路','Under the seats at Oxyrhynchus'],
      period:['中部エジプトのオクシリンコス、3世紀中ごろの想像図','Oxyrhynchus in Middle Egypt, imagined in the mid-third century'],
      alt:['半円を描く石の客席。左の暗い通路から二人が出てくる。右の舞台の奥に赤みを帯びた柱が並ぶ。','Two spectators emerge from a shaded passage on the left. Curving stone benches face a stage backed by rose-coloured columns on the right.'],
      caption:['左手の二人は、どこを通って来たのでしょう。客席の下には通路がありました。実測図に切り替えて、扇形に並ぶ客席と、まっすぐな舞台の位置を確かめてみましょう。','How did the two spectators on the left get here? Passages ran beneath the seats. Switch to the excavation plan and find the fan of seating opposite the straight stage.'],
      evidence:['ピートリーが1922年に一部を発掘しました。劇場の直径は約120 m。半円形の客席とその下の通路があり、現地には花崗岩の柱が残っていました。柱が舞台を飾っていた可能性があります。','Petrie partially excavated this theatre in 1922. It measured about 120 m across, with passages beneath semicircular seating. Granite columns survived on site and may have framed the stage.'],
      limits:['通路の出口と階段の位置、座席の段数、舞台の床や扉、柱の配置と背後の町並みは推定です。『蛙』と見比べられますが、この劇場での同作の上演は未確認です。','The passage opening, stairs, number of rows, stage floor, doors, column arrangement and townscape are conjectural. The link to Frogs invites comparison. A performance of that play here is unconfirmed.'],
      source:['ユニヴァーシティ・カレッジ・ロンドン「オクシリンコスの劇場」','University College London, Oxyrhynchus, the theatre'],
      url:'https://www.ucl.ac.uk/museums-static/digitalegypt/oxyrhynchus/theatre.html',
      note:['客席の形、客席下の通路、花崗岩の柱と舞台の復元。','Seating, tunnels, granite columns and proposed stage decoration.'],
      textTitle:['オックスフォード大学「発掘と出土品」劇場の項','University of Oxford, Site Excavations and Finds, The Theatre'],
      textUrl:'https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds',
      textNote:['部分発掘の年、直径約400フィートという概算と平面図。','Year of partial excavation, approximate diameter of 400 feet and plan.']
    },
    {
      id:'papyrus_elements', key:'scene_circinus', image:'./assets/scenes/circinus-9818e1b349.jpg',
      related:['scene_portbend'],
      title:['蝋板に円を刻むコンパス','A compass tracing a circle in wax'],
      period:['3世紀のアレクサンドリアで、前300年ごろの『原論』を読む想像図','Reading the Elements (c. 300 BCE) in third-century Alexandria, imagined'],
      alt:['指でつまんだ金属のコンパス。左の針を蝋板に立て、右の針で円を刻む。窓の向こうには港と灯台が見える。','Fingers grip the hinge of a metal compass. The left point anchors it in wax while the right traces a circle. A lighthouse overlooks the harbour beyond.'],
      caption:['針の間を開いたまま、左の針を円周に移してみましょう。右の針も円周に置くと、針と針を結ぶ直線が、円にぴったり収まる正六角形の一辺になります。','Keep the opening fixed. Move the left point onto the circle and bring the right point down on the circle too. The straight line between the tips is one side of a regular hexagon inscribed in the circle.'],
      evidence:['『原論』第4巻命題15は、円周上の一点を中心に同じ半径の円をもう一つ描きます。命題の系によれば、内接する正六角形の一辺は円の半径と等しくなります。','In Book IV, proposition 15, Euclid draws a second circle of the same radius with its centre on the first circle. The corollary gives the length of each side of the inscribed regular hexagon as the radius.'],
      limits:['平たい二本の脚はポンペイの出土品を参考にしました。エジプトに伝わる学習用の蝋板には掛け算の表があります。この板に円を描く場面、青銅色の仕上げ、港を望む部屋は創作です。','The two flat legs follow a find from Pompeii. A school tablet from Egypt preserves multiplication tables. Drawing a circle on wax here, the bronze finish and the room above the harbour are imagined.'],
      source:['エウクレイデス『原論』第4巻命題15とその系','Euclid, Elements IV.15 and corollary'],
      url:'https://mathcs.clarku.edu/~djoyce/elements/bookIV/propIV15.html',
      note:['正六角形の作図と証明。D. E. Joyce 版。','Construction and proof, edited by D. E. Joyce.'],
      textTitle:['ナポリ国立考古学博物館 76679、ガリレオ博物館解説、7頁','Naples, National Archaeological Museum 76679, Museo Galileo notes, p. 7'],
      textUrl:'https://brunelleschi.imss.fi.it/esplora/compasso/dswmedia/risorse/testi_completi_eng.pdf#page=7',
      textNote:['1世紀のポンペイから出土した両針のコンパス。建築や壁面装飾にも使われた道具です。','A first-century two-point compass from Pompeii, a tool also used in building and wall decoration.'],
      additionalSources:[{
        title:['大英図書館 Add MS 34186（P.Lond.Lit. 253）','British Library, Add MS 34186 (P.Lond.Lit. 253)'],
        url:'https://searcharchives.bl.uk/catalog/032-002025171',
        note:['2世紀のエジプトのギリシア語練習帳。木製の蝋板二枚を合わせたものです。','A pair of wooden wax tablets with Greek school exercises from second-century Egypt.']
      }]
    },
    {
      id:'w_rome_portus', key:'scene_portbend', image:'./assets/scenes/portbend-9a3f5c38ba.jpg',
      cityId:'w_rome', city:['ローマ','Rome'], photoKey:'plate_w_rome_portus',
      related:['scene_circinus','plate_w_rome_portus'],
      title:['ポルトゥスの岸壁と倉庫','Quays and warehouses at Portus'],
      period:['ローマの外港ポルトゥス、3世紀中ごろの想像図','Portus, the seaport of Rome, imagined in the mid-third century'],
      alt:['帆を畳んだ木造船が岸壁に綱でつながれ、壺の脇を荷担ぎが歩く。石の岸壁に沿って赤瓦の倉庫が奥へ折れ曲がる。','A wooden ship with its sail furled lies moored by a porter and rows of jars. Tiled warehouses follow the angle of the stone quay.'],
      caption:['船をつなぐ綱の先から、岸壁の縁を奥へたどってください。途中で向きが変わります。衛星画像に切り替えると、こうした角が内港をぐるりと囲む様子を上から見渡せます。','Follow the mooring lines to the quay and trace its edge into the distance. See where it changes direction? Switch to the satellite image to find the corners all around the inner harbour.'],
      evidence:['トラヤヌス帝が2世紀初めに加えた六角形の内港は約33ヘクタール。船を着けられる場所が増えました。港では外洋船の荷を小船に積み替え、ティベリス川をさかのぼってローマへ運びました。','Trajan added a hexagonal inner basin of about 33 hectares early in the second century, making room for more ships to berth. At Portus, cargo passed from seagoing vessels to smaller craft for the journey up the Tiber to Rome.'],
      limits:['倉庫の並び、岸壁の長さ、係船柱、船と積荷は模式的に描きました。『原論』の正六角形と形を比べられますが、設計者がこの命題を使ったかは不明です。','The warehouse layout, quay lengths, mooring posts, ship and cargo are schematic. Compare the outline with the hexagon in the Elements. We do not know whether the designers used this proposition.'],
      source:['オスティア・アンティカ考古学公園「クラウディウスとトラヤヌスの港」','Ostia Antica Archaeological Park, Imperial Harbours of Claudius and Trajan'],
      url:'https://ostiaantica.cultura.gov.it/en/sites/imperial-harbours-of-claudius-and-trajan/',
      note:['内港の面積と形、倉庫群、ローマへ荷を運ぶ船の役割。','Basin area and shape, warehouse complexes and the vessels that carried goods to Rome.'],
      textTitle:['同公園「ポルトゥスの皇帝宮殿」','Ostia Antica Archaeological Park, The Imperial Palace of Portus'],
      textUrl:'https://ostiaantica.cultura.gov.it/en/the-imperial-palace-of-portus/',
      textNote:['六角形の内港が築かれ、荷役の中心が移った経緯。','How port activity shifted towards the new hexagonal basin.']
    },
    {
      id:'papyrus_sappho', key:'scene_chelys', image:'./assets/scenes/chelys-e4344118dd.jpg',
      related:['scene_amman'],
      title:['亀の甲を胴にした竪琴','A lyre with a tortoise shell'],
      period:['レスボス島のサッフォー、紀元前600年ごろ。古代ギリシアの竪琴の想像図','Sappho of Lesbos, around 600 BCE. An imagined Greek lyre'],
      alt:['茶色の亀甲に淡い色の皮を張った竪琴。右手が細い撥を弦に当てている。','A hand holds a slender pick against the strings of a lyre. Pale hide stretches over a mottled brown tortoise shell.'],
      caption:['撥の先から弦を下へたどると、小さな横木が見えます。これが駒です。弦をはじくと、駒を通して皮に振動が伝わり、丸い甲を胴にした竪琴が響きます。','Follow the strings down from the tip of the pick to the small bar resting on the hide. This is the bridge. It carries the vibrations of the plucked strings to the hide stretched over the hollow shell.'],
      evidence:['巻物の冒頭はアフロディテへの祈りです。亀甲の竪琴を指す χελύνναν が出てくるのは、サッフォーの別の詩「ティトノスの歌」です。『ヘルメス讃歌』には神が亀の甲に牛皮を張る場面があります。','The roll opens with a prayer to Aphrodite. It is another poem by Sappho, the Tithonus poem, that names a tortoiseshell lyre (χελύνναν). In the Hymn to Hermes the god stretches oxhide over a shell.'],
      limits:['腕木の曲線、皮の留め方、撥の形は想像です。サッフォー自身の楽器の姿や、この祈りを歌うときの伴奏は特定できません。','The curves of the arms, hide fastenings and shape of the pick are imagined. These sources cannot identify Sappho’s own instrument or the accompaniment to the prayer.'],
      source:['サッフォー断片58–59、H. Waddell 解説','Sappho, fragments 58–59, notes by H. Waddell'],
      url:'https://dcc.dickinson.edu/sappho/frag-58-59',
      note:['「ティトノスの歌」第2行末の語と、二つのパピルスが伝える本文。','The word ending line 2 of the Tithonus poem and the text preserved by two papyri.'],
      textTitle:['ホメロス風讃歌第4歌「ヘルメス讃歌」39–54行','Homeric Hymn 4 to Hermes, lines 39–54'],
      textUrl:'https://www.theoi.com/Text/HomericHymns2.html',
      textNote:['亀甲、牛皮、横木と羊腸の弦七本が登場する竪琴の起源神話。','The myth of the first lyre describes the shell, oxhide, crossbar and seven sheep-gut strings.'],
      additionalSources:[{
        title:['メトロポリタン美術館 23.6.79「踊るベスと楽人たち」','The Met 23.6.79, Dancing Bes alongside seated group of musicians'],
        url:'https://www.metmuseum.org/art/collection/search/551321',
        note:['撥で竪琴を弾く姿の比較例。サッフォーより後のプトレマイオス朝エジプトの土製像です。','A later parallel for playing with a pick, a terracotta group from Ptolemaic Egypt.']
      }]
    },
    {
      id:'w_philadelphia_theatre', key:'scene_amman', image:'./assets/scenes/amman-d8ace52956.jpg',
      cityId:'w_philadelphia', city:['フィラデルフィア（現アンマン）','Philadelphia (Amman)'],
      related:['scene_chelys'],
      title:['広場を囲む二つの劇場','Two theatres by the forum'],
      period:['ローマ属州アラビア、現ヨルダン。3世紀の広場を想像','Roman Arabia, present-day Jordan. An imagined third-century forum'],
      alt:['列柱の間を人々が歩く石敷きの広場。右の丘に大劇場の客席が広がり、左に小さな半円形の劇場が立つ。','People cross the paved forum between colonnades. A large fan of seats rises up the hillside at right. A smaller semicircular theatre stands at left.'],
      caption:['広場の左右で、客席の下にあるものを見比べてください。右の大劇場は丘の斜面を利用しています。左の小劇場オデイオンでは、平地に石灰岩を積み上げて客席を支えました。','Compare what lies beneath the seats. The large theatre on the right uses the slope of the hill. For the smaller odeon on the left, builders raised the seating from level ground on courses of limestone.'],
      evidence:['広場南側の大劇場はほぼ北向き、オデイオンは西向きで、二つの軸はほぼ直角です。広場の三方には柱廊がありました。','The theatre on the south side faced just west of north. The odeon faced west, almost at right angles to the theatre. Porticoes lined three sides of the forum.'],
      limits:['二つの客席を見渡せるように視点を高くし、建物の間隔を縮めました。壁の高さや開口部、屋根の扱い、人通りは推定です。ここでサッフォーの歌が演じられたという記録は示していません。','The elevated view and compressed distances reveal both seating areas. Wall heights, openings, roof treatment and passers-by are conjectural. The comparison does not establish a performance of Sappho here.'],
      source:['A. Hadidi「アンマン＝フィラデルフィアのローマ都市計画」SHAJ 4、296–297頁','A. Hadidi, Amman-Philadelphia: Aspects of Roman Urbanism, SHAJ 4, pp. 296–297'],
      url:'https://publication.doa.gov.jo/uploads/publications/19/SHAJ_4-295-298.pdf#page=3',
      note:['広場の柱廊、二つの建物の方位と客席の造り方。','Porticoes, orientation and construction of the two auditoria.'],
      textTitle:['ノートルダム大学建築図書館「オデイオンに至る列柱街路の遺構」','Notre Dame Architecture Library, Remains of the colonnaded street leading to the odeium'],
      textUrl:'https://marble.nd.edu/item/809ac060-af17-48d6-a4f5-e4379f5217b2',
      textNote:['1910年ごろの写真の解説。2世紀の大劇場と客席の修復に言及しています。','The catalogue entry for a photograph from around 1910 dates the theatre to the second century and notes restoration of the seating.']
    },
    {
      id:'papyrus_pneumatica', key:'scene_coinflow', image:'./assets/scenes/coinflow-1653641df8.jpg',
      related:['scene_belwater','study-palmyra_bel_court_court'],
      title:['硬貨一枚で水が流れる箱','One coin starts the flow'],
      period:['アレクサンドリアのヘロン『気体装置』、紀元1世紀','Hero of Alexandria, Pneumatics, first century CE'],
      alt:['手が青銅色の箱の細い口に硬貨をかざし、管から素焼きの鉢に水が流れている。','A hand holds a coin over a slot in a bronze-coloured chest. Water runs from a pipe into an earthenware bowl.'],
      caption:['硬貨が落ちると、箱の中で何が動くのでしょう。受け皿が下がると、てこの反対側でふたが上がり、管から水が出ます。硬貨が皿から滑り落ちると、ふたは元に戻ります。','What moves inside the chest? The coin pushes a plate down. The opposite end of a lever lifts a lid and water flows through a pipe. When the coin slips off, the lid drops back.'],
      evidence:['ヘロンは五ドラクマの硬貨を例に挙げます。ふたは空の皿より重く、硬貨を載せた皿より軽くするのが仕掛けの要点です。','Hero specifies a five-drachma coin. The lid must weigh more than the empty plate but less than the plate with the coin on it.'],
      limits:['挿入直前と水が流れる時を一図にまとめました。青銅の外装、植物文様、受け鉢は想像です。特定の神殿で出土した装置の写生ではありません。','The picture combines insertion and discharge. The bronze casing, palmettes and bowl are imagined. The design comes from a text, not a machine excavated at a particular temple.'],
      source:['ヘロン『気体装置』ウッドクロフト英訳 第21項、37頁・図21','Hero, Pneumatics, trans. B. Woodcroft, no. 21, p. 37, fig. 21'],
      url:'https://www.gutenberg.org/cache/epub/77400/pg77400-images.html#Sec_21',
      note:['投入口、てこの皿とふたの重さ、給水の始まりと止まり方。','The slot, relative weights of plate and lid, and how the flow starts and stops.']
    },
    {
      id:'palmyra_bel_court_court', key:'scene_belwater', image:'./assets/scenes/belwater-27d6ed45c5.jpg',
      cityId:'palmyra', city:['パルミラ','Palmyra'], photoKey:'study-palmyra_bel_court_court',
      related:['scene_coinflow','study-palmyra_bel_court_court'],
      title:['ベール神殿の水盤から見た列柱','The colonnades from the basin at Bel’s sanctuary'],
      period:['シリア、パルミラ。紀元1〜2世紀に整備された神域を3世紀の姿で想像','Palmyra, Syria. A third-century view imagined from the first- and second-century sanctuary'],
      alt:['石の縁をめぐらせた水盤に柱が映る。右の階段の上に神殿の高い列柱、奥に中庭を囲む柱廊が続く。','Columns reflect in a stone basin. Tall columns rise above the steps at right. A lower portico runs across the far side of the court.'],
      caption:['水面に映った柱を目でたどってみましょう。右の階段を上がった先は神殿の基壇です。奥の低い柱廊は、広い中庭の縁に沿って建っていました。','Follow the reflections up from the water. The steps at right lead to the temple podium. The low portico in the distance marks the edge of the court.'],
      evidence:['一辺約200メートルの神域には、紀元32年に奉献された神殿のほか、祭壇、会食の場、水盤がありました。水盤は供物を捧げる前の清めに使われたと解釈されています。','The precinct, about 200 metres on each side, included the shrine dedicated in 32 CE, an altar, a banqueting space and a basin. Scholars interpret the basin as a place for purification before an offering.'],
      limits:['水盤の縁の曲線、水位、人物と視点は想像です。ヘロンの仕掛けと比べられるのは神域での水の使い方です。この中庭に硬貨式の装置があったことを示す資料は確認できません。','The curve of the rim, water level, visitors and viewpoint are imagined. The comparison concerns water in ritual settings. The evidence cited here does not place Hero’s coin device at Palmyra.'],
      source:['A. M. スミス2世『ローマ時代のパルミラにおけるアイデンティティ、共同体、国家形成』（2004年）','Andrew M. Smith II, Identity, Community, and State Formation at Roman Palmyra (2004)'],
      url:'https://api.drum.lib.umd.edu/server/api/core/bitstreams/f9a8ecdd-e169-4200-b1eb-da13d4fb77da/content#page=144',
      note:['神殿の基壇とコリント式の柱、中庭の水盤と祭壇の遺構。','The podium, Corinthian columns and remains of the courtyard basin and altar.'],
      textTitle:['M. Gawlikowski「パルミラの神々」（1990年）','M. Gawlikowski, Les dieux de Palmyre (1990)'],
      textUrl:'https://doi.org/10.11588/propylaeumdok.00004967',
      textNote:['神域の広さ、柱廊、神殿の奉献年、清めの水盤と会食の建物。','Dimensions, porticoes, dedication, basin and banquet building.']
    },
    {
      id:'papyrus_thomas', key:'scene_splitlog', image:'./assets/scenes/splitlog-6e4a234ed1.jpg',
      related:['scene_oxmounds','plate_w_oxyrhynchus_logia'],
      title:['石を上げる、木を割る','Lift a stone, split a log'],
      period:['オクシリンコスのギリシア語写本、紀元200年頃（推定）','Greek manuscript from Oxyrhynchus, around 200 CE (estimated)'],
      alt:['石のそばに、くさびを打ち込んだ丸太がある。割れ目から木の白い繊維がのぞく。','A wedge opens a log beside a stone. Pale fibres show inside the split.'],
      caption:['石を持ち上げるのと、木を割るのと、どちらが先でしょうか。オクシリンコスのギリシア語写本では石が先。ナグ・ハマディのコプト語写本では木が先です。','Which comes first, lifting the stone or splitting the wood? The Greek copy from Oxyrhynchus puts the stone first. The Coptic copy from Nag Hammadi starts with the wood.'],
      evidence:['ギリシア語の冊子の一葉 P.Oxy. I 1 では、語録30の後半で、ひとりの相手にこの二つの動作を促します。コプト語の語録77では、複数の人に向けた言葉になっています。','On the Greek codex leaf P.Oxy. I 1 the two actions follow the opening lines of saying 30 and address one person. In the Coptic version they occur in saying 77 and address more than one person.'],
      limits:['語録は木を割る道具を指定していません。くさびの使い方はローマの詩から借り、材質や石との位置関係は想像で補いました。','The saying names no tool. A Roman poem suggests the use of a wedge. Its material and the position of the stone are imagined.'],
      source:['I. Miroshnikov『トマスによる福音書とプラトン』第2章','I. Miroshnikov, The Gospel of Thomas and Plato, ch. 2'],
      url:'https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/18/03/90/18/2018039018/2018039018.pdf#page=76',
      note:['石と木の順序、語録の配列、命令形の単数と複数を対照。','Comparison of order, context and the number of the imperatives.'],
      textTitle:['ボドリアン図書館 MS. Gr. th. e. 7 (P)','Bodleian Library, MS. Gr. th. e. 7 (P)'],
      textUrl:'https://digital.bodleian.ox.ac.uk/objects/4faa79a7-de92-4b0e-99ce-359203cdf724/',
      textNote:['オクシリンコス出土のギリシア語写本 P.Oxy. I 1。','The Greek papyrus leaf P.Oxy. I 1 from Oxyrhynchus.'],
      additionalSources:[{title:['ウェルギリウス『農耕詩』1巻144行','Virgil, Georgics 1.144'],url:'https://socratos.org/read/phi0690.phi002/1.121',note:['くさびで木を割る描写。エジプトの出土品とは区別。','A literary parallel for splitting wood with wedges, not an Egyptian find.']}]
    },
    {
      id:'w_oxyrhynchus_logia', key:'scene_oxmounds', image:'./assets/scenes/oxmounds-deb449bad2.jpg',
      cityId:'w_oxyrhynchus', city:['オクシリンコス','Oxyrhynchus'], photoKey:'plate_w_oxyrhynchus_logia',
      related:['scene_splitlog','plate_w_oxyrhynchus_logia'],
      title:['町外れに残ったパピルス','Papyrus at the edge of town'],
      period:['中エジプト、ローマ時代のオクシリンコス','Oxyrhynchus, Middle Egypt, Roman period'],
      alt:['籠を傾ける人の足もとに、壺の取っ手や陶片に交じって薄いパピルス片が落ちている。奥に平屋根の家々と列柱の通りが延びる。','A man tips a basket. Pale papyrus scraps lie among potsherds and broken jar handles above a town of flat roofs and colonnades.'],
      caption:['壺の取っ手の間に、薄い書き付けが見えます。町の人が捨てた手紙や役所の記録は、地下水が届かない乾いた場所で、何世紀も土に埋もれて残りました。','Look between the broken jar handles for scraps of writing. In dry deposits above the water table, discarded letters and official records survived for centuries.'],
      evidence:['発掘図にはパピルスが多く出た廃棄物の丘が記録されています。市内ではペトリーが二列の石灰岩の柱を調査しました。写本の写真からは、冊子の一葉に残るギリシア文字を確かめられます。','Excavation plans mark the refuse mounds that yielded many papyri. In town, Petrie investigated a double row of limestone columns. The manuscript photograph shows Greek writing on a surviving codex leaf.'],
      limits:['籠を運ぶ人と町の見通しは想像です。手前の紙片は、語録の一葉が捨てられた瞬間や正確な出土地点を示すものではありません。','The basket carrier and sightline are imagined. The scraps do not locate the findspot of the sayings leaf or show how it was discarded.'],
      source:['オックスフォード大学「古紙の町」','University of Oxford, Waste Paper City'],
      url:'https://oxyrhynchus.site.ox.ac.uk/waste-paper-city',
      note:['町の文書の種類と、廃棄物の中でパピルスが残った条件。','Types of writing discarded in town and conditions for preservation.'],
      textTitle:['オックスフォード大学「発掘と出土品」','University of Oxford, The Site: Excavations and Finds'],
      textUrl:'https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds',
      textNote:['発掘地図のローマ期の丘と、列柱の調査記録。','Roman mounds on the excavation plan and field observations on the colonnade.']
    },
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
  const recordKeys = {
    w_hermopolis_tuna: 'plate_w_tuna_el_gebel_sanctuary',
    w_tuna_el_gebel_sanctuary: 'plate_w_tuna_el_gebel_sanctuary',
    w_tuna_galleries_ibises: 'plate_w_tuna_galleries_ibises',
    w_tuna_galleries_vessels: 'plate_w_tuna_galleries_vessels',
    w_oxyrhynchus_theatre: 'plate_w_oxyrhynchus_theatre',
    w_oxyrhynchus_logia: 'plate_w_oxyrhynchus_logia',
    w_amarna_boundary: 'plate_w_amarna_boundary',
    w_amarna_temple: 'plate_w_amarna_temple',
    w_amarna_letters: 'plate_w_amarna_letters',
    w_athens_parthenon: 'plate_w_athens_parthenon',
    w_athens_cella_athena: 'plate_w_athens_cella_athena',
    w_rome_pantheon: 'plate_w_rome_pantheon',
    w_rome_severan_arch: 'plate_w_rome_severan_arch',
    w_athens_agora: 'plate_w_athens_agora',
    w_rome_portus: 'plate_w_rome_portus',
    lm_ctes_round: 'weh_ardashir_river',
    lm_alex_pharos: 'pharos', lm_pel_fort: 'pelusium_theatre',
    lm_pal_bel: 'palmyra_bel', lm_dura_synagogue: 'dura_synagogue',
    lm_ele_khnum: 'elephantine_khnum', lm_ele_nilometer: 'elephantine_khnum',
    lm_narm_croc: 'medinet_madi', lm_narm_ostraca: 'medinet_madi',
    lm_kel_tutu: 'kellis_tutu', lm_myos_pier: 'myos_hormos',
    lm_thebes_luxor: 'thebes_luxor', lm_babylon_riverside: 'babylon_riverside',
    lm_fayum_arsinoe: 'fayum_arsinoe', lm_wadi_hammamat: 'wadi_hammamat',
    lm_fayum_water: 'fayum_waterworks', lm_road_fayum: 'fayum_waterworks',
    lm_babylon_fort: 'babylon_fort_compare', lm_babylon_fort_gate: 'babylon_fort_compare',
    lm_babylon_fort_masonry: 'babylon_fort_compare', lm_babylon_fort_time: 'babylon_fort_compare',
    lm_redsea_rigging: 'redsea_rigging', lm_redsea_water: 'redsea_voyage',
    lm_redsea_route: 'redsea_voyage', lm_aila_houses: 'aila_port',
    lm_aila_pottery: 'aila_pottery', lm_aila_imports: 'aila_port'
  };
  const cityArtwork = {
    alexandria: 'pharos', pelusium: 'pelusium_theatre', palmyra: 'palmyra_bel',
    dura: 'dura_synagogue', elephantine: 'elephantine_khnum', narmouthis: 'medinet_madi',
    kellis: 'kellis_tutu', myoshormos: 'myos_hormos', thebes: 'thebes_luxor',
    babylon: 'babylon_riverside', babylon_fort: 'babylon_fort_compare', fayum: 'fayum_arsinoe',
    wadi_hammamat: 'wadi_hammamat', redsea_ship: 'redsea_voyage', aila: 'aila_port'
  };
  // Every discovery has an illustration. Related scenery and writing-table
  // illustrations are labelled as context, never as a recovered artefact.
  function artKeyForDiscovery(data = {}) {
    const photo=recordKeys[data.id];
    if (photo?.startsWith('plate_') && sceneByRecord.get(data.id)?.photoKey!==photo) return photo;
    const scene=sceneByRecord.get(data.id);
    if(scene)return scene.key;
    const exact = [data.studyId, data.artId, data.id, (data.id||'').replace(/^conversation-/, '')].map(studyRowFor).find(Boolean);
    if (exact) return exact.key;
    if (data.artworkKey) return data.artworkKey;
    if (recordKeys[data.id]) return recordKeys[data.id];
    if (/^library_(alexandria|rolls|scribes|translation|mathematics|court|lecture|vault)(_|$)/.test(data.id || '')) return 'alexandria_reading_house';
    const words = [data.id, data.title, data.description, data.kind].filter(Boolean).join(' ');
    let city = data.cityId;
    if (!city && typeof OVERWORLD_ZONES !== 'undefined') {
      const zone = Object.values(OVERWORLD_ZONES).find(z => (z.landmarks || []).some(l => l.id === data.id));
      if (zone) city = zone.id;
    }
    if (!city && typeof INTERIOR_ZONES !== 'undefined') {
      const zone = Object.values(INTERIOR_ZONES).find(z => (z.furniture || []).some(f => f.id === data.id));
      if (zone) city = zone.parentCity;
    }
    if (/陶器|土器|窯|pottery/.test(words)) return 'aila_pottery';
    if (/帆装|索具|滑車|絞帆|rigging/.test(words)) return 'redsea_rigging';
    if (/パピルス|書付|書簡|帳簿|筆記|写本|文字|図書|receipt|manifest|ledger/.test(words)) return 'papyrus_records';
    if (/灌漑|用水路|農地|堤|waterworks/.test(words)) return 'fayum_waterworks';
    if (cityArtwork[city]) return cityArtwork[city];
    if (/wadi|hammamat|desert|採石|砂漠|監視塔/.test(words + ' ' + (city || ''))) return 'wadi_hammamat';
    if (/nile|ナイル|河岸/.test(words + ' ' + (city || ''))) return 'fayum_waterworks';
    return 'papyrus_records';
  }
  const byId = id => document.getElementById(id);
  let cataloguePromise, catalogue, index = 0, returnFocus = null, previewVersion = 0;
  let requestedKey = null, zoomed = false;
  let filteredItems = [];
  const isOpen = () => !byId('landmarkGalleryModal').classList.contains('hidden');

  function loadCatalogue() {
    if (!cataloguePromise) {
      cataloguePromise = Promise.resolve({"schemaVersion":1,"caption":"史料を手がかりに、失われた姿や当時の営みを想像した挿絵です。人物・配置・天候・光には物語上の演出を含みます。","landmarks":[{"key":"pharos","title":"ファロス大灯台","cityId":"alexandria","cityName":"アレクサンドリア","period":"ヘレニズム・ローマ期の建築を参照した3世紀の想像図","caption":"古代貨幣が伝える三段の塔。窓の数・各層の比率・頂部の細部は、なお復元上の課題です。","landmarkIds":["lm_alex_pharos"],"evidence":["古代図像には三つの主要な量塊を積むシルエットが繰り返される。","ファロス島東端と海に面した立地。"],"imagination":["方形の下層・八角形の中層・円形の上層は復元案として描く。","細部の寸法、開口部、頂部、表面色を確定した復元と扱わない。","夕景、波の反射、霞、光の強弱。"],"alt":"海から眺めるファロス大灯台。方形・八角形・円形の塔が重なり、夕光が海に映る幻想復元画。","image":"./assets/illustrations/29b98558d16da463aac865dffaec0bcbfe47c642863632e1a6c5c4f4cff84251.webp","sources":[{"title":"Isabelle Hairy, Ancient Sources, CEAlex Pharos Project","url":"https://pharos.cealex.org/documentary-resources/","locator":"Ancient Testimonies; Perspectives of the First Phase","evidence":"貨幣・模型による三段構成と、比率・開口数の不確実性。"}],"width":1672,"height":941},{"key":"pelusium_theatre","title":"ペルーシオンのローマ劇場","cityId":"pelusium","cityName":"ペルーシオン","period":"紀元後2〜3世紀の劇場を参照","caption":"発掘された半円形のローマ劇場を参考にした想像図。楕円形の闘技場ではありません。","landmarkIds":["lm_pel_fort"],"evidence":["半円形の客席、オルケストラ、舞台棟のあるローマ劇場。","発掘では舞台棟の平面、出入口付近の舗装・排水系統を確認。"],"imagination":["客席上部の高さ・段数、舞台正面の立面、彩色は推定。","舗装・煉瓦の報告から材質感を参照するが、完存状態を断定しない。","夕日の射し込み、観客の気配、舞台の布。"],"alt":"半円形の階段状客席が舞台棟に向かう、ペルーシオンのローマ劇場の幻想復元画。","image":"./assets/illustrations/9b1a96ce0ba428cf184b058c9f61b3166817ca089779bbb41d4c5dc9a0de1216.webp","sources":[{"title":"Krzysztof Jakubiak, Tell Farama (Pelusium): Report on the Third and Fourth Seasons, PAM 17 (2007), 125–135","url":"https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2007-tom-17/polish_archaeology_in_the_mediterranean-r2007-t17-s125-135.pdf","locator":"pp.125–129; figs.1–4","evidence":"劇場の舞台棟、出入口、舗装・排水遺構。"},{"title":"4CARE, Pelusium","url":"https://4care-skos.mf.no/4care-sites/46/","locator":"Theatre; archaeological remains","evidence":"劇場の2〜3世紀年代と、要塞・教会の後世の年代の区別。"}],"width":1672,"height":941},{"key":"palmyra_bel","title":"パルミラのベル神殿","cityId":"palmyra","cityName":"パルミラ","period":"32年奉献、2世紀に整えられた境内を参照","caption":"列柱に囲まれた長方形の神殿。長辺側の入口と、胸壁をめぐらせた平らな屋上が特徴です。","landmarkIds":["lm_pal_bel"],"evidence":["オアシス縁辺の広い列柱回廊付き境内と中央の周柱式神殿。","西の長辺に入口、高窓、胸壁付き屋上テラス。"],"imagination":["彩色、備品、人物配置、特定時点の修繕状態。","砂塵を透かす黄金の光、夕空、布の動き。"],"alt":"広い列柱回廊の境内に立つ、平らな屋上と胸壁を持つベル神殿の幻想復元画。","image":"./assets/illustrations/de2b49760618965dcc4c1fda815f8d46e337b932518c28bb503b32de46dfe1f4.webp","sources":[{"title":"Ministère de la Culture, The Temple of Bel","url":"https://archeologie.culture.gouv.fr/palmyre/en/temple-bel","locator":"A traditional local layout; Almost two centuries of construction work","evidence":"平面・長辺入口・屋上の特徴と、19〜175年の整備段階。"}],"width":1671,"height":941},{"key":"dura_synagogue","title":"ドゥラ・エウロポスのシナゴーグ","cityId":"dura","cityName":"ドゥラ・エウロポス","period":"244／245年の改築・装飾を参照","caption":"西壁のトーラー祠堂、壁画の三段構成、彩色天井板を参考にした室内の想像図です。","landmarkIds":["lm_dura_synagogue"],"evidence":["住宅を転用した集会施設を244／245年に拡張・装飾。","西壁の祠堂、三段の物語壁画、木梁が支える彩色粘土天井板。"],"imagination":["失われた部分の装飾、光源、室内の道具と人物。壁画そのものの精密複製ではない。","ランプの柔らかい明かりと空気中の光。"],"alt":"壁画と彩色天井板に囲まれ、西壁のトーラー祠堂を望むシナゴーグ室内の幻想復元画。","image":"./assets/illustrations/14d18a176f7b7d598872ea227df59d84985465a755498f876d47fa027cb1d4bc.webp","sources":[{"title":"Yale University Art Gallery, Synagogue — Dura-Europos: Excavating Antiquity","url":"https://duraeuropos.artgallery.yale.edu/Synagogue","locator":"Unearthing the Synagogue; Visualizing the Synagogue Wall Paintings","evidence":"改築年代、礼拝室・祠堂・壁画・天井の構成。"}],"width":1672,"height":941},{"key":"elephantine_khnum","title":"エレファンティネのクヌム神域","cityId":"elephantine","cityName":"エレファンティネ","period":"プトレマイオス・ローマ期の神域を参照","caption":"ナイルに臨む河岸テラスと列柱の神殿。地形・遺構を手がかりに、失われた上部構造を想像しています。","landmarkIds":["lm_ele_khnum","lm_ele_nilometer"],"evidence":["島の高所に神域があり、ローマ期には河岸テラス・階段が整備された。","クヌム神殿前室には植物形の柱頭を持つ列柱と彩色の痕跡。"],"imagination":["河岸から見た全景の上部構造と建物相互の見え方。","柱頭や彩色の組合せ、船や儀礼用具。","ナイルの反射光、朝霧、遠景の色調。"],"alt":"ナイルから望む河岸の階段とテラス、その奥の列柱を持つクヌム神域の幻想復元画。","image":"./assets/illustrations/0e7ed0cf76fa3911b2ecdcf0fd7e9bb184be8cb6fa8a03e22c15c610b0ffa03a.webp","sources":[{"title":"Valeria Parisi, Elephantine, PAThs / Sacri Lapides Aegypti","url":"https://paths-erc.eu/sacri-lapides-aegypti/elephantine/","locator":"Introduction; Hellenistic Period; Roman Period","evidence":"神域、列柱前室、ローマ期河岸テラスと階段、建築段階。"},{"title":"DAI / Swiss Institute, Elephantine 49th Season (2019–2020)","url":"https://swissinst.ch/downloads/Report%20on%20the%2049th%20Season%202019-2020.pdf","locator":"2.1.2 and site plans; 2.3","evidence":"遺跡の平面再測量、プトレマイオス・ローマ期建築部材研究。"}],"width":1672,"height":941},{"key":"medinet_madi","title":"ナルムーティスの神殿参道","cityId":"narmouthis","cityName":"ナルムーティス（メディネト・マーディー）","period":"中王国の神殿とプトレマイオス・ローマ期の増築を参照","caption":"南側のキオスクから、スフィンクスの参道と神域の南門へ。神殿の北にあるローマ期列柱広場とは異なる空間です。","landmarkIds":["lm_narm_croc","lm_narm_ostraca"],"evidence":["小規模な中王国神殿を後代の増築が包む。","日乾煉瓦の神域壁、南側の参道・キオスク。キオスクから北へ進むと神域の南門・神殿があり、さらに北には別のローマ期列柱広場。"],"imagination":["未残存の上部と彩色、植栽、人物。","砂に差す光と静けさ、風に舞う塵。"],"alt":"ナルムーティスの南側キオスクから、スフィンクスの参道と神域の南門を望む幻想復元画。","image":"./assets/illustrations/c2f31484f18a1454858e98a068092b71f6e1ce4acb8a3fe34f0043aa4b3c2df9.webp","sources":[{"title":"Università di Pisa, Medinet Madi","url":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/","locator":"Site introduction; 1995–1997 Missions","evidence":"南側参道・キオスク、中王国神殿、北側ローマ期ストアの区別。"},{"title":"Edda Bresciani / Flora Silvano, Egitto, la regione del Fayum, Università di Pisa Athenet 28 (2009)","url":"https://old.unipi.it/athenet/28/art_4.htm","locator":"Descrizione del tempio e del dromos","evidence":"神殿の前室から南方向に参道がキオスクへ続くこと、および北側ストアの区別。"}],"width":1672,"height":941},{"key":"kellis_tutu","title":"ケリスのトトゥ神殿","cityId":"kellis","cityName":"ケリス","period":"1〜3世紀に営まれた神殿を参照","caption":"砂岩の聖所と列柱前庭。エジプト式の装飾と古典式の意匠が出会う、オアシスの神殿です。","landmarkIds":["lm_kel_tutu"],"evidence":["砂岩の聖所、列柱前廊・前庭、複数の小祠、囲壁からなる比較的小さな複合体。","カヴェット形軒蛇腹や漆喰のコリント式柱頭など、エジプト式・古典式の意匠が併存。"],"imagination":["多くを失った上部構造、全体の彩色、家具と儀礼用具。","オアシスの夕光、木陰、砂塵。"],"alt":"砂岩の聖所と列柱前庭を持つ、オアシスの小規模なトトゥ神殿の幻想復元画。","image":"./assets/illustrations/90bdd65a779dc3010d5d21af9de756e1c4ec21211fe3b1db0cb8d62f8dff4c55.webp","sources":[{"title":"Monash University, Ancient Kellis — Main Temple","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple","locator":"Main Temple complex; architecture and third-century modifications","evidence":"神殿平面、砂岩・装飾、存続年代と3世紀の改変。"}],"width":1672,"height":941},{"key":"myos_hormos","title":"ミュオス・ホルモスの水際","cityId":"myoshormos","cityName":"ミュオス・ホルモス","period":"ローマ前期の港湾遺構と3世紀の衰退を参照","caption":"潟と倉庫の港景を参考にした想像図。3世紀には活動が縮小しており、最盛期の繁栄を示す場面ではありません。","landmarkIds":["lm_myos_pier"],"evidence":["島・マングローブを伴う、波を避けられる潟の港湾環境。","アンフォラを用いた基盤、石と水硬性セメントの護岸、日乾煉瓦の倉庫。"],"imagination":["港湾各部分の同時点の残存状態、船数、荷物の配置。","廃絶時期の細部には議論がある。3世紀半ばの繁栄を保証しない。","静かな赤い夕空、わずかな船影、水面のきらめき。"],"alt":"静かな潟の水際に、日乾煉瓦の倉庫と少数の船が見えるミュオス・ホルモスの幻想復元画。","image":"./assets/illustrations/cabea627e6c57cfb5ab28d743bb7c0632bcfd6493366c274c3e2c4934f494986.webp","sources":[{"title":"Ross I. Thomas, Port communities and the Erythraean Sea trade, BMSAES 18 (2012), 169–199","url":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf","locator":"pp.174–179","evidence":"港の環境、倉庫・護岸・アンフォラ基盤と物質文化。"},{"title":"Brandon McDonald, The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, JEA 110 (2024)","url":"https://doi.org/10.1177/03075133241273454","locator":"Myos Hormos","evidence":"2世紀後半以降の縮小、3世紀前半の限られた活動と廃絶。"}],"width":1672,"height":941},{"key":"thebes_luxor","title":"テーベ・ルクソールの神域","cityId":"thebes","cityName":"テーベ","period":"新王国以来の神殿建築を参照した3世紀の想像景観","caption":"二本のオベリスクと塔門、大列柱を手がかりにしたルクソール神殿。河岸・街区の配置、彩色と光には想像を含みます。","evidence":["神殿は北のカルナクに向けて開き、ナイル東岸に位置する。","塔門前には二本のオベリスク。大列柱は七本ずつ二列。"],"imagination":["3世紀の保存状態・彩色・周辺建物・河岸の見え方。","神殿と川の距離・遠近を絵画として圧縮している。","彫像の全数や列柱の本数を計測できる実測図ではありません。"],"alt":"テーベ・ルクソールの神域の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Egypt Ministry of Tourism and Antiquities, Luxor Temple","url":"https://egymonuments.gov.eg/monuments/luxor-temple","evidence":"神殿の北向き軸線、ラムセス2世の塔門・2本のオベリスク、大列柱。軍営化は3世紀末以降。"}],"landmarkIds":["lm_thebes_luxor"],"image":"./assets/illustrations/aca5dc4361435fd93c0861d5269a4baba46b0c7cce37a260525b2781fe16a790.webp","width":1672,"height":941},{"key":"babylon_riverside","title":"バビロンの河港と運河","cityId":"babylon","cityName":"バビロン河港","period":"約110年に整備された河港・運河を参照する3世紀景観。大城塞は約300年。","caption":"トラヤヌス期の港湾・運河遺構を手がかりにした想像図。現在知られる大城塞は後世の姿として区別しています。","evidence":["トラヤヌス期の河港と運河入口に大きな石造壁があった。","現存の大城塞はディオクレティアヌス期、約300年の建設。"],"imagination":["失われた3世紀の港町家屋と荷役場・船・人々の配置。","城塞以前の地区全体の精密復元ではない。"],"alt":"バビロンの河港と運河の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Peter Sheehan, Babylon of Egypt: The Archaeology of Old Cairo and the Origins of the City, AUC Press","url":"https://aucpress.com/9789774167317/","evidence":"約110年の運河入口・河港と約300年の大城塞を区別する発掘成果。"},{"title":"ARCE, Old Cairo: Archaeological Monitoring Activity","url":"https://arce.org/project/old-cairo-archaeological-monitoring-activity/","evidence":"初期ローマ河港遺構と旧カイロの調査。現存城塞は302年との説明。"}],"landmarkIds":["lm_babylon_riverside"],"image":"./assets/illustrations/7e9dc457a42d424a7339d697152bc52ee1f61718ded7d137067eea1b949880ca.webp","width":1672,"height":941},{"key":"fayum_arsinoe","title":"ファイユームの州都と水路","cityId":"fayum","cityName":"プトレマイス・エウエルゲティス","period":"ローマ期の水利・居住遺構を参照。3世紀名はプトレマイス・エウエルゲティス。","caption":"後にアルシノエと呼ばれる州都。日乾煉瓦の街区と水利設備を参考に、失われた景観を想像しています。","evidence":["発掘されたローマ期の水路・井戸・貯水槽と、再利用された日乾煉瓦の部屋群。","古い石柱片を水利施設などへ再利用した痕跡。"],"imagination":["運河と街区全体の位置関係・建物の高さ・植栽。","限られた調査区から都市全体の平面は確定できない。"],"alt":"ファイユームの州都と水路の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Università di Firenze, Arsinoe 1964–65","url":"https://www.mostreipv.unifi.it/p7.html","evidence":"ローマ期水路・浴場・井戸・貯水槽、再利用された日乾煉瓦室群。全市の復元ではない。"},{"title":"Ilaria Cariddi et al., Preliminary Report on the Project Arsinoe 3D, Current Research in Egyptology 2022 (2023)","url":"https://iris.cnr.it/handle/20.500.14243/520633","evidence":"3世紀の都市名プトレマイス・エウエルゲティスと後代アルシノエを区別。論文の索引本文で確認。全巻PDFは取得容量超過。"}],"landmarkIds":["lm_fayum_arsinoe"],"image":"./assets/illustrations/0133ea2986189f1cdafb6b6a9fb5985a4d65b9dcff68da4d9e6bab656c9448d3.webp","width":1672,"height":941},{"key":"wadi_hammamat","title":"ワディ・ハンママートの街道","cityId":"wadi_hammamat","cityName":"ワディ・ハンママート","period":"長期の採石景観とローマ期街道。3世紀には活動が縮小する拠点もある。","caption":"採石場と古い岩刻を抜ける砂漠路。小規模な監視塔を参考にしていますが、道の連なりや旅人は想像です。","evidence":["暗色のグレイワッケを採る岩山と乾いた谷。","コプトスとミュオス・ホルモスを結ぶ未舗装の街道、井戸拠点と小さな監視塔。"],"imagination":["特定年の塔・井戸の稼働状態と隊商。","岩刻は読める偽碑文として作らず、多時期の存在を示す。"],"alt":"ワディ・ハンママートの街道の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Elizabeth Bloxam / Ian Shaw, The Wadi Hammamat Project","url":"https://www.wadi-hammamat-project.co.uk/","evidence":"グレイワッケ採石場・集落・作業場・道・岩刻の複合景観。先史からローマ期に及ぶ。"},{"title":"Bérangère Redon / Louis Manière, The Towers on the Roman Coptos–Myos Hormos Road in Egypt, JEA 111 (2025)","url":"https://doi.org/10.1177/03075133251375477","evidence":"小規模な監視塔と道路の可視領域。連続した烽火通信網と断定しない。"},{"title":"Hélène Cuvigny (ed.), La route de Myos Hormos, IFAO, 2nd ed. (2006)","url":"https://www.ifao.egnet.net/publications/catalogue/9782724703405/","evidence":"コプトスと港を結ぶ街道、井戸を備える駐屯拠点・公用郵便、ウェスパシアヌス期〜3世紀初頭のネットワーク。"},{"title":"Brandon McDonald, The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, JEA 110 (2024)","url":"https://doi.org/10.1177/03075133241273454","evidence":"2世紀後半〜3世紀に進む活動縮小。すべての拠点を同時に稼働させない。"}],"landmarkIds":["lm_wadi_hammamat"],"image":"./assets/illustrations/ed7869074ce1e9b88b2e5a036c0f9574827c17bc325babae886f859e78f1b19e.webp","width":1672,"height":941},{"key":"redsea_voyage","title":"紅海を渡る船","cityId":"redsea_ship","cityName":"紅海の船旅","period":"ローマ期の帆装資料を参照する比較航海。アッダーの実証旅程ではない。","caption":"出土した帆布・絞帆環・索具を参考にした船の想像復元。甲板配置と乗船場面は物語上の設定です。","evidence":["ミュオス・ホルモスのローマ期出土品には絞帆環、帆布、滑車部材、デッドアイがある。","これらは地中海式の絞帆できる横帆を支持する。"],"imagination":["船体寸法・甲板配置・旅客と乗船場面。","アッダーの航海、Myosからの定期便・無料運賃は実証されていない。"],"alt":"紅海を渡る船の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Julian Whitewright, Roman Rigging Material from the Red Sea Port of Myos Hormos, IJNA 36/2 (2007), 282–292","url":"https://doi.org/10.1111/j.1095-9270.2007.00150.x","evidence":"発掘で得た帆装部材と横帆の検討。"},{"title":"Lucy Blue, Locating the Harbour: Myos Hormos/Quseir al-Qadim, IJNA 36/2 (2007), 265–281","url":"https://doi.org/10.1111/j.1095-9270.2007.00151.x","evidence":"潟の港とローマ期・イスラーム期の区別、コプトスからの東部砂漠路。"}],"landmarkIds":["lm_redsea_water","lm_redsea_route"],"image":"./assets/illustrations/4b2b68b65fc5a3d8363e6d90547ead495fe7955e553978a21b6fb6459a721e0d.webp","width":1672,"height":941},{"key":"aila_port","title":"アエラの港町","cityId":"aila","cityName":"アエラ（現アカバ）","period":"紀元後2〜3世紀の住宅・陶業資料を参照","caption":"3世紀まで使われた住宅と交易資料を参考にしたアエラの港町。海岸の細部とアッダーの訪問は物語上の想像です。","evidence":["住宅地区に石・日乾煉瓦の建物。","窯滓と焼損陶器から陶器生産を確認。","エジプト・ガザからの陶器やガラスなどの輸入品。"],"imagination":["3世紀の波止場全体の実測復元ではない。海岸線・船着場・倉庫・市街の画面上の配置は比較資料による想像。","アッダーが当地へ航海した証拠、ミュオス・ホルモスとの定期直航、便数・航海日数・料金は未確認。"],"alt":"アエラの港町の考古学的知見を参考にした幻想復元画。精密な実測復元図ではない。","sources":[{"title":"Alexandra Retzleff, A Nabataean and Roman Domestic Area at the Red Sea Port of Aila, BASOR 331 (2003), 45–65","url":"https://doi.org/10.2307/1357759","evidence":"2〜3世紀の住宅、建材、陶業、エジプトなどからの輸入品。"},{"title":"S. Thomas Parker, Nabataean and Roman coarse ware cooking pottery from Aila (Aqaba, Jordan), PAM 30/2 (2021), 655–680","url":"https://doi.org/10.31338/uw.2083-537X.pam30.2.02","evidence":"1〜5世紀初頭の層位資料と3世紀半ばの器形変化。"}],"landmarkIds":["lm_aila_houses","lm_aila_imports"],"image":"./assets/illustrations/92468be69883b8f31126097f6354e27d6d6019d60f321ccb30bec69e5c995f83.webp","width":1672,"height":941},{"key":"papyrus_records","title":"パピルスと書記の道具","cityId":"fayum","cityName":"ローマ期エジプト","period":"ローマ期の出土筆記具と2〜3世紀の書簡を参照","caption":"葦ペン、パピルス、結束と封泥を参考にした学習用の挿絵。特定の出土文書やその文字面の複製ではありません。","evidence":["オクシュリュンコス出土のローマ期葦ペンが残る。","ローマ期の私信には折り畳んだパピルスを繊維で結び、小さな粘土封泥で閉じる例がある。"],"imagination":["机上の道具の組合せ、巻物・折り畳み文書の配置と室内光。","文面・所有者・制作場所は特定しない。生成した文字を古文書の実文と扱わない。"],"alt":"パピルスと書記の道具を解説する学習用挿絵。出土品の写真・特定資料の複製ではない。","sources":[{"title":"The Metropolitan Museum of Art, Pen, 05.4.164","url":"https://www.metmuseum.org/art/collection/search/568203","evidence":"EEFの1904–05年オクシュリュンコス発掘で出土した葦ペン。所蔵資料の年代は30BCE–364CE。"},{"title":"University of Oxford, The Oxyrhynchus Papyri: Daily Life","url":"https://oxyrhynchus.site.ox.ac.uk/daily-life","evidence":"Letter Writingおよび217/18年頃の私信。折り畳み、繊維の結束、封泥。"}],"landmarkIds":[],"image":"./assets/illustrations/11a45f66625c7d18fdbee025a4d760647c71418ed0c071b9303c23149ab535b4.webp","width":1672,"height":941},{"key":"fayum_waterworks","title":"ファイユームの水を分ける","cityId":"fayum","cityName":"ファイユーム","period":"プトレマイオス・ローマ期の灌漑・都市水利を参照。3世紀の一施設を確定復元したものではない。","caption":"水路と堤を維持する営みを示す学習用の挿絵。水門の形、畑との位置関係や人物は比較資料からの想像です。","evidence":["カラニス周辺には古い水路の痕跡と繰り返し改修された流路・土堤が確認される。","州都の調査区ではローマ期の陶管、水路、井戸、貯水槽が発掘された。"],"imagination":["一つの場面にまとめた土の水路、堤、畑、簡素な水門の配置。","個別の水門の機構・寸法・3世紀の存続状態は確定しない。州都とカラニスを同一地点としない。"],"alt":"ファイユームの水を分けるを解説する学習用挿絵。出土品の写真・特定資料の複製ではない。","sources":[{"title":"R. James Cook, A Rediscovered Agricultural Hinterland of Karanis, in Karanis Revealed, Kelsey Museum (2014), 149–152","url":"https://lsa.umich.edu/content/dam/kelsey-assets/kelsey-publications/pdfs/karanis-revealed.pdf","evidence":"古水路の調査、支流、流路と土堤の改修。各部分の年代は一様ではない。"},{"title":"Università di Firenze, Arsinoe 1964–65","url":"https://www.mostreipv.unifi.it/p7.html","evidence":"ローマ期の都市水利施設と部屋群の再利用。"}],"landmarkIds":[],"image":"./assets/illustrations/5bce1c1893cab8eaa281d7e6e2cc86b8b472e2d1ecb74092b94c953a8347e70d.webp","width":1672,"height":941},{"key":"redsea_rigging","title":"横帆を絞る索具","cityId":"myoshormos","cityName":"紅海の帆船","period":"前1世紀末〜後3世紀半ばのミュオス・ホルモス出土帆装材を参照","caption":"帆布・絞帆環・滑車部材を手がかりにした学習用の挿絵。一隻の船の索具を完全に復元した図ではありません。","evidence":["発掘では帆布、絞帆環、滑車部材、デッドアイが確認された。","帆を絞ることのできる横帆とロープの扱いを比較する資料となる。"],"imagination":["索具の組合せ、横桁や甲板との位置関係、縄の太さと操作する人物。","個別出土品から船体全体の寸法や実際のアッダー乗船を導くことはできない。"],"alt":"横帆を絞る索具を解説する学習用挿絵。出土品の写真・特定資料の複製ではない。","sources":[{"title":"Julian Whitewright, Roman Rigging Material from the Red Sea Port of Myos Hormos, IJNA 36/2 (2007), 282–292","url":"https://doi.org/10.1111/j.1095-9270.2007.00150.x","evidence":"発掘で得た帆装部材と横帆の検討。"}],"landmarkIds":["lm_redsea_rigging"],"image":"./assets/illustrations/376ba6b47127711b033ed420377ffad28d644b3609fa9b892b32ece088a4b2fe.webp","width":1672,"height":941},{"key":"aila_pottery","title":"アエラの陶器づくり","cityId":"aila","cityName":"アエラ（現アカバ）","period":"2〜3世紀の住宅・陶業資料を参考にした比較場面","caption":"焼き損じや窯滓が示すアエラの陶業を参考にした学習用の挿絵。工房の平面、窯の外観と作業場面は想像です。","evidence":["3世紀末まで使われた石・日乾煉瓦の住宅地区が発掘された。","焼き損じと窯滓、地域的な陶器の形は現地での陶器生産を示唆する。"],"imagination":["工房の配置・窯の上部構造・職人と道具の組合せ。","描かれた壺すべてを3世紀アエラの特定器形や出土番号に同定しない。"],"alt":"アエラの陶器づくりを解説する学習用挿絵。出土品の写真・特定資料の複製ではない。","sources":[{"title":"Alexandra Retzleff, A Nabataean and Roman Domestic Area at the Red Sea Port of Aila, BASOR 331 (2003), 45–65","url":"https://doi.org/10.2307/1357759","evidence":"2〜3世紀の住宅、建材、陶業、エジプトなどからの輸入品。"},{"title":"S. Thomas Parker, Nabataean and Roman coarse ware cooking pottery from Aila (Aqaba, Jordan), PAM 30/2 (2021), 655–680","url":"https://doi.org/10.31338/uw.2083-537X.pam30.2.02","evidence":"1〜5世紀初頭の層位資料と3世紀半ばの器形変化。"}],"landmarkIds":["lm_aila_pottery"],"image":"./assets/illustrations/7acfc4e7f08b8f910b6676b04f6c93209eca8b1e29570bc3acbce6d9fae39a05.webp","width":1672,"height":941},{"key":"babylon_fort_compare","title":"後世比較：バビロン城塞の水門","cityId":"babylon_fort","cityName":"バビロン城塞・別年代の比較地区","period":"約300年・4世紀初頭のディオクレティアヌス期城塞。3世紀中葉の主人公の旅とは別年代。","caption":"ナイルと運河の接点を守る双円塔の想像復元。約300年の城塞を比較する図で、3世紀中葉の河港や別位置にある南門とは区別します。","evidence":["南西壁の二つの大きな円塔は、ナイルとトラヤヌス運河の合流入口を挟む。","城塞には石と焼成煉瓦を組み合わせた構築が用いられた。","後に懸垂教会が載る南門は、双円塔の水門とは異なる陸上門である。"],"imagination":["塔の上部、胸壁、開口部の細部、河岸の見え方と人物。","特定の復元案を確定した古代の姿として扱わない。水門の鎖や内部彫像は描かなくてよい。"],"alt":"約300年のバビロン城塞で運河入口を挟む双円塔を描いた別年代の比較想像図。南門の図ではない。","sources":[{"title":"Peter Sheehan et al., Reconstruction of the Diocletianic Fortress in Babylon of Egypt: Sources and Reconstruction Argumentation, Virtual Archaeology (2018), 224–233","url":"https://www.academia.edu/37391135/Reconstruction_of_the_Diocletianic_fortress_in_Babylon_of_Egypt_sources_and_reconstruction_argumentation","evidence":"著者公開論文。南西壁の双円塔・運河入口と、東側囲郭の南門を区別。石と焼成煉瓦、復元上の不確実性。"},{"title":"Dmitry A. Karelin, The Reconstruction of the Diocletianic Fortress in Babylon of Egypt: Architectural Decorations and Details (2019), 180–188","url":"https://doi.org/10.18688/aa199-1-17","evidence":"双円塔・水門、別位置にある南門、遺存する建築装飾を検討。"},{"title":"Peter Sheehan, Babylon of Egypt, AUC Press","url":"https://aucpress.com/9789774167317/","evidence":"トラヤヌス期の港湾・運河と、約300年のディオクレティアヌス城塞の年代区別。"},{"title":"ARCE, Old Cairo: Archaeological Monitoring Activity","url":"https://arce.org/project/old-cairo-archaeological-monitoring-activity/","evidence":"現存大城塞の建設を302年と説明。初期ローマ河港と後世城塞を分ける調査。"}],"landmarkIds":["lm_babylon_fort","lm_babylon_gate","lm_babylon_masonry","lm_babylon_time"],"image":"./assets/illustrations/55f2c83ec1dd406f5f9177fe7149a1e6614904511ac2d2c6fc1935c843bad22a.webp","width":1672,"height":941},{"key":"alexandria_reading_house","title":"アレクサンドリアの読書施設","cityId":"alexandria","cityName":"アレクサンドリア","period":"3世紀中葉を舞台にした創作の施設","caption":"列柱の中庭と書庫を備えた、ゲーム内の大図書館の想像画。王立図書館・ムセイオン・セラペイオンの復元ではありません。","landmarkIds":[],"evidence":["古代エジプトの書物の流通・筆記文化を背景資料として参照。","王立図書館とセラペイオンに関わる蔵書を区別する。"],"imagination":["建物の平面・規模・家具・人々・植栽・光を創作。","この施設が3世紀の特定の場所に実在したとは主張しない。"],"alt":"列柱の中庭に面した書棚と筆写の卓。巻物や冊子を読む人々を描いた創作の読書施設。","image":"./assets/illustrations/f541e6bb48b5ebb08673ba22041055aec7726c92862caba5ccfc377703adb611.webp","width":1672,"height":941,"sources":[{"title":"UCL Digital Egypt — Groups of books in Hellenistic Greek and Roman Egypt","url":"https://www.ucl.ac.uk/museums-static/digitalegypt/writing/library/greek.html","evidence":"書物の貸借・複写・流通に関わる比較資料。"},{"title":"McKenzie, Gibson & Reyes, JRS 94 (2004)","url":"https://doi.org/10.2307/4135011","evidence":"セラペイオンの建築段階と391年以降の変化。創作施設の復元根拠ではない。"}]}]}).then(data => {
        if (!Array.isArray(data.landmarks) || !data.landmarks.length) throw new Error('Empty reconstruction catalogue.');
        for (const place of [
          {
            "key": "weh_ardashir_river",
            "cityId": "ctesiphon",
            "cityName": "クテシフォン",
            "title": "ティグリス河畔のヴェー・アルダシール",
            "period": "3世紀・サーサーン朝初期",
            "alt": "朝日を映す川の向こうに、低い家々を囲む土色の市壁が見える。",
            "caption": "ティグリス川を挟んで隣り合った町々の一つ、ヴェー・アルダシールを対岸から望む想像図。",
            "landmarkIds": [
              "lm_ctes_round"
            ],
            "evidence": [
              "ティグリス河畔には複数の市街があり、クテシフォンの対岸にはアルダシール1世が建設したヴェー・アルダシールがあった。"
            ],
            "imagination": [
              "川筋の曲がり方、市壁の塔の間隔、家の位置、舟が行き交う朝の光を絵のために構成した。"
            ],
            "sources": [
              {
                "title": "Encyclopaedia Iranica, Madāʾen",
                "url": "https://www.iranicaonline.org/articles/madaen-sasanian-metropolitan-area/",
                "locator": "クテシフォンに面した西岸の市街",
                "evidence": "両岸に展開した都市群とヴェー・アルダシールの位置。"
              },
              {
                "title": "Jens Kröger, Ctesiphon",
                "url": "https://www.iranicaonline.org/articles/ctesiphon/",
                "locator": "初期サーサーン朝と都市遺跡",
                "evidence": "都市の歴史と発掘地点の年代。"
              }
            ],
            "width": 1672,
            "height": 941
          },
          {
            "key": "kirkuk_khasa",
            "cityId": "kirkuk",
            "cityName": "カルハー／キルクーク",
            "title": "カルハーの丘とハーサ川",
            "period": "3世紀中葉を想定した地域景観",
            "alt": "浅い流れと礫の河床。丘のふもとに家々が並び、手前の岸では荷駄のそばで壺を扱う人々がいる。",
            "caption": "ハーサ川の河床から丘を見上げる。キルクーク周辺の地形を手がかりに、土造りの家々と川辺の荷役を描いた。",
            "landmarkIds": [],
            "evidence": [
              "カルハー・デ・ベート・スロークは現在のキルクークにあたる。市の丘はハーサ川の谷を見下ろす。"
            ],
            "imagination": [
              "3世紀の街並みの細部には不明な点が多い。住居や畑の配置、人やロバの姿、陶器の形と天候は想像で補った。"
            ],
            "sources": [
              {
                "title": "Michael G. Morony, Bēṯ Selōḵ",
                "url": "https://www.iranicaonline.org/articles/bet-selok/",
                "locator": "カルハーの地名と初期史",
                "evidence": "現在のキルクークとの対応。初期の都市史を伝える主要史料は後世に成立した。"
              },
              {
                "title": "イラク政府提出資料「Kirkuk Citadel」",
                "url": "https://whc.unesco.org/en/tentativelists/6522/",
                "locator": "UNESCO世界遺産暫定リスト、Description",
                "evidence": "平地に立つ丘とハーサ川の谷の位置関係。"
              }
            ],
            "width": 1599,
            "height": 900
          }
        ]) {
          data.landmarks.push({...place, image: regionalImageSource(place.cityId)});
        }
        data.landmarks.push(...[{"key":"plate_w_oxyrhynchus_theatre","record":"w_oxyrhynchus_theatre","cityId":"w_oxyrhynchus","cityName":"オクシリンコス","title":"オクシリンコスの劇場実測図","medium":"資料図版","period":"","width":672,"height":863,"study":true,"caption":"半円形の客席と舞台を測った発掘図面。黒い部分が調査で確認された壁体を示します。","evidence":["1922年の発掘で、客席の曲線、舞台の遺構、柱の部材が確認されました。"],"imagination":["部分発掘から得られた平面です。模型では見学しやすいように街区を縮め、座席の段数・建物の高さや細部を補っています。"],"alt":"劇場の平面図。左に円弧を描く客席、右に細長い舞台。","credit":"W. M. F. Petrie, Tombs of the Courtiers and Oxyrhynkhos（1925年）、図版XXXVIII。オックスフォード大学公開画像。","imageUrl":"https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds","fileTitle":"図版・所蔵資料","sources":[{"title":"W. M. F. Petrie, Tombs of the Courtiers and Oxyrhynkhos（1925年）、図版XXXVIII。オックスフォード大学公開画像。","url":"https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds","evidence":"半円形の客席と舞台を測った発掘図面。黒い部分が調査で確認された壁体を示します。"}],"image":"./assets/illustrations/028f24691a62902d4dd49425cdc4a8bf850b491c1abe45d873cb8e93ad4a5f96.webp"},{"key":"plate_w_oxyrhynchus_logia","record":"w_oxyrhynchus_logia","cityId":"w_oxyrhynchus","cityName":"オクシリンコス","title":"ギリシア語で書かれたイエスの語録","medium":"資料図版","period":"","width":941,"height":1480,"study":true,"caption":"P.Oxy. I 1 の片面。1897年の初刊に掲載された写真。","evidence":["オクシリンコスで出土したパピルス冊子の一葉。両面にギリシア語の語録が続く。","コプト語で伝わる『トマスによる福音書』の語録と対応し、語順や配列に違いもある。"],"imagination":["街でこの葉を調べる場所と、語録を読む住人は、ゲームのために設定した。"],"alt":"左側の一部がかすれ、右端が細かく欠けた縦長のパピルス。ギリシア語の字が横に並ぶ。","credit":"B. P. Grenfell・A. S. Hunt『Logia Iesou』ロンドン、1897年、Recto 図版（パブリックドメイン）。原資料はボドリアン図書館蔵、MS. Gr. th. e. 7 (P)。","imageUrl":"https://digital.bodleian.ox.ac.uk/objects/4faa79a7-de92-4b0e-99ce-359203cdf724/","fileTitle":"図版・所蔵資料","sources":[{"title":"B. P. Grenfell・A. S. Hunt『Logia Iesou』ロンドン、1897年、Recto 図版（パブリックドメイン）。原資料はボドリアン図書館蔵、MS. Gr. th. e. 7 (P)。","url":"https://digital.bodleian.ox.ac.uk/objects/4faa79a7-de92-4b0e-99ce-359203cdf724/","evidence":"P.Oxy. I 1 の片面。1897年の初刊に掲載された写真。"}],"image":"./assets/illustrations/ecf02aee1ef1cb4aa69dc953996046cf728920aadc5de86b6267a4d43e63418a.webp"}]);
        data.landmarks.push(...[{"key":"plate_w_amarna_boundary","record":"w_amarna_boundary","cityId":"w_amarna","cityName":"アマルナ遺跡","title":"岩壁に刻まれた境界碑U","medium":"資料図版","period":"","width":1040,"height":1560,"study":true,"caption":"ナイル東岸、王墓の谷の入口の北に残る碑面を見上げた写真。2006年撮影。","evidence":["現地の碑は高さ7.6メートル。碑文の下の両脇には、岩から彫り出した王家の群像の一部が今も残る。","碑文にあるアクエンアテンの布告は、アケトアテンの境界を定め、囲まれた土地をアテン神に捧げている。"],"imagination":["3世紀にどれだけ文字が読み取れたかは分からない。ゲームの碑面は現代の写真をもとにし、崖まで歩く距離を縮めた。"],"alt":"石灰岩の崖に刻まれた縦長の碑面。淡い岩肌に横書きの文字が幾段も並び、所々に石が剥がれた跡がある。","credit":"Einsamer Schütze 撮影（2006年9月16日）、Wikimedia Commons、CC BY-SA 3.0。図版は縮小してWebP化。3D碑面は同じ写真を切り抜き、遠近と色調を補正した。加工版もCC BY-SA 3.0。","imageUrl":"https://commons.wikimedia.org/wiki/File:Amarna_boundary_stela_U_01.JPG","fileTitle":"図版・所蔵資料","sourceUrl":"https://commons.wikimedia.org/wiki/File:Amarna_boundary_stela_U_01.JPG","sourceTitle":"資料解説","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sources":[{"title":"岩壁に刻まれた境界碑U","url":"https://commons.wikimedia.org/wiki/File:Amarna_boundary_stela_U_01.JPG","evidence":"ナイル東岸、王墓の谷の入口の北に残る碑面を見上げた写真。2006年撮影。"}],"image":"./assets/illustrations/94d08920c056c53003fb8ae7e6dae2b11c84a24604e435bf6597651c48805b2b.webp"},{"key":"plate_w_amarna_temple","record":"w_amarna_temple","cityId":"w_amarna","cityName":"アマルナ遺跡","title":"大アテン神殿から出た供物一覧の断片","medium":"資料図版","period":"","width":1320,"height":1460,"study":true,"caption":"神殿南壁の外にある穴から1891〜1892年の発掘で出土した、赤色珪岩の石碑片。高さ23センチ。","evidence":["神殿跡の石膏の基礎には、石材を取り去ったあとも壁の輪郭が残った。発掘調査団は2012年から、現地で建物の位置を新しい石で示している。","中央市街の南、別の遺構コム・エル＝ナナには、紀元5〜6世紀のキリスト教修道院跡がある。アッダーが旅する3世紀より後の建物である。"],"imagination":["探索画面の低い基礎は、発掘で分かった平面をもとに描いた。3世紀に地上へ露出していた面積や高さは推定できない。"],"alt":"表面を縦線と横線で区切った赤褐色の石片。それぞれの区画に、ヒエログリフや数を表す縦棒が刻まれている。","credit":"The Metropolitan Museum of Art, Harris Brisbane Dick Fund, 1957（57.180.37a）。同館のOpen Access写真、CC0。","imageUrl":"https://www.metmuseum.org/art/collection/search/549686","fileTitle":"図版・所蔵資料","sourceUrl":"https://www.metmuseum.org/art/collection/search/549686","sourceTitle":"資料解説","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sources":[{"title":"大アテン神殿から出た供物一覧の断片","url":"https://www.metmuseum.org/art/collection/search/549686","evidence":"神殿南壁の外にある穴から1891〜1892年の発掘で出土した、赤色珪岩の石碑片。高さ23センチ。"}],"image":"./assets/illustrations/1a153ee546f055e1608bca12001ea96002bf56c75b97e6c8ef0de9dc81211f89.webp"},{"key":"plate_w_amarna_letters","record":"w_amarna_letters","cityId":"w_amarna","cityName":"アマルナ遺跡","title":"アマルナ文書 EA 15","medium":"資料図版","period":"","width":1170,"height":1560,"study":true,"caption":"アッシリア王アッシュル・ウバリトからエジプト王への外交書簡。粘土板の高さ7.7センチ、幅5.5センチ。","evidence":["この手紙は外交に用いられたアッカド語のアッシリア方言で書かれている。宛先のエジプト王はアクエンアテンと考えられる。","この粘土板はアマルナ出土とみられる。現在はメトロポリタン美術館に収蔵されている。"],"imagination":["中央市街に設けた調査地点で、現代の所蔵写真を開ける。アッダーが訪れた場所や、この一枚を手にしたという記録はない。"],"alt":"角の丸い褐色の粘土板。表面に葦の筆のくさび形の跡が重なり、横に何行も続いている。","credit":"The Metropolitan Museum of Art, Rogers Fund, 1924（24.2.11）。同館のOpen Access写真、CC0。","imageUrl":"https://www.metmuseum.org/art/collection/search/544695","fileTitle":"図版・所蔵資料","sourceUrl":"https://www.metmuseum.org/art/collection/search/544695","sourceTitle":"資料解説","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sources":[{"title":"アマルナ文書 EA 15","url":"https://www.metmuseum.org/art/collection/search/544695","evidence":"アッシリア王アッシュル・ウバリトからエジプト王への外交書簡。粘土板の高さ7.7センチ、幅5.5センチ。"}],"image":"./assets/illustrations/18c833f00003c9453ca2df144f22df03d973344d9f659b695d2ca6c99a8d275c.webp"}]);
        data.landmarks.push(...[{"record":"w_athens_parthenon","key":"plate_w_athens_parthenon","cityId":"w_athens","title":"南東から見たパルテノン神殿","medium":"現地・所蔵資料の写真","period":"","width":1280,"height":773,"study":true,"caption":"段状の基壇の上に、縦溝を彫った大理石の柱が並ぶ。東正面と南側の列柱が出会う角が見える。","evidence":["短辺には8本、長辺には17本の外柱が立つ。東から入る神室が、アテナ像を安置した広い部屋だった。"],"imagination":["写真は2008年の修復工事中の様子。古代の屋根や破風の群像、彩色はゲームの立体模型で補った。"],"alt":"南東から見たパルテノン神殿。段状の基壇の上に、縦溝を彫った大理石の柱が並ぶ。東正面と南側の列柱が出会う角が見える。","sourceUrl":"https://www.ysma.gr/en/monuments/parthenon/","sourceTitle":"アクロポリス修復局「パルテノン神殿」","sources":[{"title":"アクロポリス修復局「パルテノン神殿」","url":"https://www.ysma.gr/en/monuments/parthenon/","evidence":""},{"title":"神殿彫刻の顔料分析（Verriほか、2023年）","url":"https://doi.org/10.15184/aqy.2023.130","evidence":""}],"image":"./assets/illustrations/2fe77f6b8a73f2557d2459bb3a16256975a6d6462ce06e1d68a52cbd79b7238f.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:South-East_view_of_the_Parthenon.jpg","fileTitle":"撮影画像の原典","credit":"Yair Haklai 撮影（2008年）。表示用にWebP化。","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","relatedPlates":["plate_parthenon_east_frieze","plate_parthenon_plan"]},{"record":"w_athens_parthenon","key":"plate_parthenon_east_frieze","cityId":"w_athens","title":"神殿東面のフリーズ ― 布を扱う人々","medium":"現地・所蔵資料の写真","period":"","width":1780,"height":968,"study":true,"caption":"右では大人と子どもが大きな布を手にし、左では女性たちが腰掛けを運んでいる。","evidence":["東フリーズ第V板の中央にあたる。布をアテナ・ポリアスに捧げる衣「ペプロス」と見る有力な解釈がある。"],"imagination":["写真には現存する石の表面と欠損が写る。立体模型にはこの群像を東の前室の柱上に置いた。"],"alt":"神殿東面のフリーズ ― 布を扱う人々。右では大人と子どもが大きな布を手にし、左では女性たちが腰掛けを運んでいる。","sourceUrl":"https://parthenonfrieze.gr/en/explore-the-frieze/east-frieze/","sourceTitle":"アクロポリス博物館・修復局「東フリーズ」","sources":[{"title":"アクロポリス博物館・修復局「東フリーズ」","url":"https://parthenonfrieze.gr/en/explore-the-frieze/east-frieze/","evidence":""}],"image":"./assets/illustrations/88f607c5480c070289e2b5ed181d66d665f287aff6d853256b89242b94ce023d.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:Peplos_scene_BM_EastV_cropped.JPG","fileTitle":"撮影画像の原典","credit":"Twospoonfuls 撮影（2008年）。図版と模型は写真を縮小して使用。","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},{"record":"w_athens_parthenon","key":"plate_parthenon_plan","cityId":"w_athens","title":"パルテノン神殿の実測平面図","medium":"建築実測図","period":"18世紀後半の建築実測図","width":1500,"height":710,"study":true,"caption":"外周の丸い印をたどると列柱の並び方が分かる。内側には前室と神室を囲む壁の線が描かれている。","evidence":["ジェームズ・スチュアートとニコラス・レヴェットによる『アテネの古代建築』に収められた、18世紀後半の図版。","短辺で8本、長辺で17本。四隅の柱は両方の辺に含まれる。"],"imagination":["この古い実測図は刊行当時の調査に基づく。ゲームで訪れる室内と、神像の立つ位置を読むための手がかりにした。"],"alt":"パルテノン神殿の実測平面図。外周の丸い印をたどると列柱の並び方が分かる。内側には前室と神室を囲む壁の線が描かれている。","sourceUrl":"https://www.ysma.gr/en/monuments/parthenon/","sourceTitle":"アクロポリス修復局「パルテノン神殿」","sources":[{"title":"アクロポリス修復局「パルテノン神殿」","url":"https://www.ysma.gr/en/monuments/parthenon/","evidence":""}],"image":"./assets/illustrations/ced2af0e2c68df475a823f2ed4eeda6cf9e225b125fa31c8539d7dfe29827048.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:The_plan_of_the_Parthenon_-_Stuart_James_%26_Revett_Nicholas_-_1787.jpg","fileTitle":"撮影画像の原典","credit":"James Stuart・Nicholas Revett『The Antiquities of Athens』所収。図版をWebP化。","license":"パブリックドメイン","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"},{"record":"w_athens_cella_athena","key":"plate_w_athens_cella_athena","cityId":"w_athens","title":"神室に立つアテナ・パルテノス","medium":"資料をもとにした復元想像図","period":"3世紀半ばを想定","width":1536,"height":1024,"study":true,"caption":"入口から光が届く神室に、黄金の衣と象牙の肌をもつ女神が立つ。右の手のひらに小さな勝利の女神ニケが載る。","evidence":["失われた巨像の材質と姿勢は古代の記述に伝わる。ローマ期の模刻には、ニケを持つ右手と左手側の盾が残る。"],"imagination":["顔立ち、金の反射、照明や色味は推定。隣の図版で、アテネ出土の大理石の模刻と比較できる。"],"alt":"神室に立つアテナ・パルテノス。入口から光が届く神室に、黄金の衣と象牙の肌をもつ女神が立つ。右の手のひらに小さな勝利の女神ニケが載る。","sourceUrl":"https://museum.classics.cam.ac.uk/collections/casts/varvakeion-athena-parthenos","sourceTitle":"ケンブリッジ大学古典考古学博物館「ヴァルヴァケイオンのアテナ」","sources":[{"title":"ケンブリッジ大学古典考古学博物館「ヴァルヴァケイオンのアテナ」","url":"https://museum.classics.cam.ac.uk/collections/casts/varvakeion-athena-parthenos","evidence":""},{"title":"アクロポリス修復局「パルテノン神殿」","url":"https://www.ysma.gr/en/monuments/parthenon/","evidence":""}],"image":"./assets/illustrations/000928b9a16625db6b15d8f86b404a620a761f6e93bc3a10690b14913d58b355.webp","cityName":"アテネ","credit":"ゲーム用復元想像図（AI生成）。","relatedPlates":["plate_varvakeion_athena","plate_athena_shield"]},{"record":"w_athens_cella_athena","key":"plate_varvakeion_athena","cityId":"w_athens","title":"古代の模刻 ― ヴァルヴァケイオンのアテナ","medium":"現地・所蔵資料の写真","period":"紀元3世紀前半","width":999,"height":1850,"study":true,"caption":"ローマ帝政期に大理石で小さく写した像。アテネ国立考古学博物館所蔵、番号129。","evidence":["女神の右手にはニケ、左側には丸い盾と蛇が見える。右腕の下には細い支柱がある。"],"imagination":["古代の模刻から原像の姿勢を推定できる。小像の支柱や細かな形を、そのまま原像の構造と断定することはできない。"],"alt":"古代の模刻 ― ヴァルヴァケイオンのアテナ。ローマ帝政期に大理石で小さく写した像。アテネ国立考古学博物館所蔵、番号129。","sourceUrl":"https://museum.classics.cam.ac.uk/collections/casts/varvakeion-athena-parthenos","sourceTitle":"ケンブリッジ大学古典考古学博物館「ヴァルヴァケイオンのアテナ」","sources":[{"title":"ケンブリッジ大学古典考古学博物館「ヴァルヴァケイオンのアテナ」","url":"https://museum.classics.cam.ac.uk/collections/casts/varvakeion-athena-parthenos","evidence":""}],"image":"./assets/illustrations/ece190e31b3eb02fcdb0b3af06fbdd2639e3f6aa87ed10245dee3fbd34f068a6.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:Athena_Varvakeion_-_front-_NAMA_129.jpg","fileTitle":"撮影画像の原典","credit":"Dorieo (Jerónimo Roure Pérez), Wikimedia Commons (License CC-BY-SA 4.0)。表示用に縮小・WebP化。","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},{"record":"w_athens_cella_athena","key":"plate_athena_shield","cityId":"w_athens","title":"アテナの盾の浮彫 ― ストラングフォードの盾","medium":"現地・所蔵資料の写真","period":"","width":1284,"height":1223,"study":true,"caption":"中央のゴルゴンの顔を囲んで、アマゾンたちとの戦いが表される。写真はモスクワのプーシキン美術館にある石膏複製。","evidence":["この石膏のもとになったローマ期の大理石の模刻は、大英博物館所蔵（1864,0220.18）。失われた盾の図柄を伝える手がかりになる。"],"imagination":["ゲームでは写真から現存部分の起伏を取り出し、曲面と金属の色調に合わせた。原像の盾の正確な色合いは伝わらない。"],"alt":"アテナの盾の浮彫 ― ストラングフォードの盾。中央のゴルゴンの顔を囲んで、アマゾンたちとの戦いが表される。写真はモスクワのプーシキン美術館にある石膏複製。","sourceUrl":"https://www.britishmuseum.org/collection/object/G_1864-0220-18","sourceTitle":"大英博物館「ストラングフォードの盾」","sources":[{"title":"大英博物館「ストラングフォードの盾」","url":"https://www.britishmuseum.org/collection/object/G_1864-0220-18","evidence":""},{"title":"ケンブリッジ大学古典考古学博物館「ヴァルヴァケイオンのアテナ」","url":"https://museum.classics.cam.ac.uk/collections/casts/varvakeion-athena-parthenos","evidence":""}],"image":"./assets/illustrations/5e272c999ad57dc957f8523c79a70d621dadd91211fe452f94ca3ab80c10b0eb.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:Strangfrod_shield_pushkin.jpg","fileTitle":"撮影画像の原典","credit":"shakko 撮影（2009年）。図版はWebP化。3Dの盾には石膏複製の一部を切り抜き、金属調に色を変えて使用。","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},{"record":"w_rome_pantheon","key":"plate_w_rome_pantheon","cityId":"w_rome","title":"パンテオンの天窓を仰ぐ","medium":"現地・所蔵資料の写真","period":"","width":1280,"height":720,"study":true,"caption":"中央の天窓から光が入り、その周囲を輪のように格天井が取り巻く。","evidence":["円堂の内径と、床から天窓までの高さはともに約43メートル。天井のくぼみは上へ向かうほど小さくなる。"],"imagination":["写真は現在の円蓋を真下から見上げたもの。ゲームの模型は内部の構造を見通せるように一部を切り開いた。"],"alt":"パンテオンの天窓を仰ぐ。中央の天窓から光が入り、その周囲を輪のように格天井が取り巻く。","sourceUrl":"https://direzionemuseiroma.cultura.gov.it/pantheon/","sourceTitle":"ローマ国立博物館局「パンテオン」","sources":[{"title":"ローマ国立博物館局「パンテオン」","url":"https://direzionemuseiroma.cultura.gov.it/pantheon/","evidence":""}],"image":"./assets/illustrations/23d19fc468bf82700953f7a6421d3851abc2ee35516dc43b763bdc2e23e64669.webp","cityName":"ローマ","imageUrl":"https://commons.wikimedia.org/wiki/File:Interior_oculus_of_the_Rome_Pantheon.jpg","fileTitle":"撮影画像の原典","credit":"T. Le Berre 撮影（2019年）。表示用に縮小・WebP化。","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},{"record":"w_rome_severan_arch","key":"plate_w_rome_severan_arch","cityId":"w_rome","title":"ローマの広場に立つセウェルスの凱旋門","medium":"現地・所蔵資料の写真","period":"","width":1800,"height":1348,"study":true,"caption":"西側から望む三連の門。幅の広い中央のアーチと、両脇の小さいアーチの上に碑文が渡る。","evidence":["203年に奉献された。大きな浮彫にはローマとパルティアの戦争が表されている。"],"imagination":["現在の門を撮影した写真。ゲーム模型の浮彫には、この写真から抜き出した部分も使用した。"],"alt":"ローマの広場に立つセウェルスの凱旋門。西側から望む三連の門。幅の広い中央のアーチと、両脇の小さいアーチの上に碑文が渡る。","sourceUrl":"https://colosseo.it/evento/l-arco-di-settimio-severo-si-racconta-il-cantiere-di-manutenzione-straordinaria/","sourceTitle":"コロッセオ考古学公園「セプティミウス・セウェルスの凱旋門」","sources":[{"title":"コロッセオ考古学公園「セプティミウス・セウェルスの凱旋門」","url":"https://colosseo.it/evento/l-arco-di-settimio-severo-si-racconta-il-cantiere-di-manutenzione-straordinaria/","evidence":""}],"image":"./assets/illustrations/4ba3433706f58071607c9fa0b57af3bd2c8136c830642c3dbef36c475e76645c.webp","cityName":"ローマ","imageUrl":"https://commons.wikimedia.org/wiki/File:Septimius_Severus_arch.jpg","fileTitle":"撮影画像の原典","credit":"Jensens 撮影（2008年）。表示用に縮小・WebP化。","license":"パブリックドメイン","licenseUrl":"https://commons.wikimedia.org/wiki/File:Septimius_Severus_arch.jpg#Licensing","relatedPlates":["plate_severan_arch_plinth"]},{"record":"w_rome_severan_arch","key":"plate_severan_arch_plinth","cityId":"w_rome","title":"凱旋門の柱の台座に彫られた人々","medium":"現地・所蔵資料の写真","period":"","width":1314,"height":1850,"study":true,"caption":"柱を受ける四角い台座に、人の体や衣の折り目が浮き出している。","evidence":["門に近づくと、アーチの上の大きな場面に加えて、柱の足元にも捕虜や兵士を表す人物像が並ぶことがわかる。"],"imagination":["模型の台座に現地写真の一部を抜き出して配した。欠損の程度は、撮影時の石の状態による。"],"alt":"凱旋門の柱の台座に彫られた人々。柱を受ける四角い台座に、人の体や衣の折り目が浮き出している。","sourceUrl":"https://colosseo.it/evento/l-arco-di-settimio-severo-si-racconta-il-cantiere-di-manutenzione-straordinaria/","sourceTitle":"コロッセオ考古学公園「セプティミウス・セウェルスの凱旋門」","sources":[{"title":"コロッセオ考古学公園「セプティミウス・セウェルスの凱旋門」","url":"https://colosseo.it/evento/l-arco-di-settimio-severo-si-racconta-il-cantiere-di-manutenzione-straordinaria/","evidence":""}],"image":"./assets/illustrations/4b4ba04c9b5f3401121c76a5dc3ca484bdbafc79ebec37f9968a80a8d244dd96.webp","cityName":"ローマ","imageUrl":"https://commons.wikimedia.org/wiki/File:Arch_of_Septimius_Severus_-_Rome,_Italy_-_DSC01610.jpg","fileTitle":"撮影画像の原典","credit":"Daderot 撮影（2019年）。図版は縮小・WebP化、台座の模型には部分を使用。","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},{"record":"w_athens_agora","key":"plate_w_athens_agora","cityId":"w_athens","title":"アレオパゴスの丘から見たアゴラ","medium":"現地・所蔵資料の写真","period":"","width":1780,"height":1187,"study":true,"caption":"丘の下に広場が開ける。ヘファイストス神殿と、復元されたアッタロスの柱廊が見える。","evidence":["アゴラは市場であり、市民の集まる行政の中心でもあった。発掘で得られた重りや計量器は、ものを測って取引した営みを伝える。"],"imagination":["2019年の遺跡の写真。写っている現代の市街や後世の建物を、3世紀の地図には描いていない。"],"alt":"アレオパゴスの丘から見たアゴラ。丘の下に広場が開ける。ヘファイストス神殿と、復元されたアッタロスの柱廊が見える。","sourceUrl":"https://www.ascsa.edu.gr/excavations/athenian-agora/about-the-excavations","sourceTitle":"アテネ・アメリカ古典学研究所「アゴラ発掘」","sources":[{"title":"アテネ・アメリカ古典学研究所「アゴラ発掘」","url":"https://www.ascsa.edu.gr/excavations/athenian-agora/about-the-excavations","evidence":""}],"image":"./assets/illustrations/a0eb8419749624c4b001343dc662611fcb867fe8a1d8fe0bec699da830dc6b48.webp","cityName":"アテネ","imageUrl":"https://commons.wikimedia.org/wiki/File:Panoramic_view_of_the_archaeological_site_of_the_Ancient_Agora_from_the_Areopagus.jpg","fileTitle":"撮影画像の原典","credit":"George E. Koronaios 撮影（2019年）。表示用に縮小・WebP化。","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},{"record":"w_rome_portus","key":"plate_w_rome_portus","cityId":"w_rome","title":"宇宙から見たローマの港ポルトゥス","medium":"衛星観測画像","period":"","width":1780,"height":1768,"study":true,"caption":"ティベリス川の河口近くに、直線で六角形に区切られた水面が見える。トラヤヌス帝が整備した内港の跡だ。","evidence":["外洋船の積荷はこの港と運河を経てティベリス川に入り、川を上ってローマに届いた。"],"imagination":["2014年のASTER衛星画像。植生などの違いを見分けるため、実際の景色とは異なる色で表示している。海岸線も古代から移動した。"],"alt":"宇宙から見たローマの港ポルトゥス。ティベリス川の河口近くに、直線で六角形に区切られた水面が見える。トラヤヌス帝が整備した内港の跡だ。","sourceUrl":"https://ostiaantica.cultura.gov.it/en/sites/imperial-harbours-of-claudius-and-trajan/","sourceTitle":"オスティア・アンティカ考古学公園「皇帝たちの港」","sources":[{"title":"オスティア・アンティカ考古学公園「皇帝たちの港」","url":"https://ostiaantica.cultura.gov.it/en/sites/imperial-harbours-of-claudius-and-trajan/","evidence":""},{"title":"NASA Earth Observatory「古代ローマの港湾都市」","url":"https://science.nasa.gov/earth/earth-observatory/ancient-romes-port-city-85488/","evidence":""}],"image":"./assets/illustrations/e7bb7b0ff52bca225c971c25ab9df785a32977028f00a1add524d45e22548c2e.webp","cityName":"ローマ","imageUrl":"https://commons.wikimedia.org/wiki/File:Portus,_Italy_(ASTER).jpg","fileTitle":"撮影画像の原典","credit":"NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team（2014年）。表示用に縮小・WebP化。","license":"NASA/JPL 画像利用条件","licenseUrl":"https://www.jpl.nasa.gov/jpl-image-use-policy/"}]);
        data.landmarks.push(...[{"key":"plate_w_tuna_galleries_ibises","record":"w_tuna_galleries_ibises","title":"布に包まれたトキと埋葬壺（復元図）","medium":"考古資料にもとづく想像図","width":1536,"height":1024,"caption":"細長い包みを手前に、蓋をした素焼きの壺を奥に描いた。トキの包みを間近で見るための復元図。","evidence":["トゥナの発掘調査によると、プトレマイオス朝後期の一画では、壺を積んだ最上段に布を巻いたトキのミイラがそのまま横たえられていた。長さが約80センチに達するものや、金箔を貼った木製のくちばしを添えたものもあった。","発掘した容器や棺に納められていた鳥の数から、ミュンヘン大学の調査チームは、墓地全体に葬られたアフリカクロトキを100万羽以上と推定している。"],"imagination":["包みを見分けやすいよう、図では一部を手前の岩棚に並べた。包帯の巻き方、光の向き、壺の個数と配置は作画上の推定。"],"alt":"岩をくり抜いた地下の一室。手前の岩棚に布を巻いたトキの細長い包みが十数体並び、奥に赤褐色の壺が重なる復元図。","sources":[{"title":"現地の発掘写真を見る（図2、205頁）","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=3","evidence":"トゥナの地下回廊で、土器が積み重なったまま発見された様子。"},{"title":"トゥナのC回廊・A-33支廊で見つかったトキのミイラ（図15、213頁）","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=11","evidence":"発掘されたミイラの布の巻き方と輪郭がわかる写真。"},{"title":"A. von den Driesch ほか、ヘルモポリスの聖鳥の発掘報告、228頁","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=26","evidence":"壺の上に納められたトキのミイラの長さと、木製のくちばしについて。"},{"title":"ミュンヘン大学の動物考古学調査","url":"https://www.palaeo.vetmed.uni-muenchen.de/f_palaeoanatomie/afrika/aegypten_tuna/index.html","evidence":"埋葬された聖鳥の種と、墓地全体の規模の推定。"},{"title":"トゥナ出土のトキのミイラに使われた布と巻き方（Tarek ほか、315–321頁）","url":"https://www.sidestone.com/openaccess/9789088907722.pdf#page=319","evidence":"大エジプト博物館が所蔵するトゥナ出土例には、横に帯を渡したものや、斜めに交差させたものがある。"}],"credit":"ゲーム用復元画（AI生成）","sourceUrl":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=26","sourceTitle":"ミイラの発掘報告","fieldPhotos":[{"url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=11","title":"トゥナ出土のミイラを見る（PDF・図15）"},{"url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=3","title":"現地の埋葬壺の写真を見る（PDF・図2）"}],"cityId":"w_tuna_el_gebel","cityName":"トゥナ・エル＝ゲベル","study":true,"image":"./assets/illustrations/6cf36bb469a9f1f11c149adb4dad4d21f72c4affbc3d8db1929ab44872e07431.webp","period":"","relatedPlates":["plate_tuna_comparison_ibis","plate_w_tuna_galleries_vessels"],"compareInGallery":true},{"record":"w_tuna_el_gebel_sanctuary","key":"plate_w_tuna_el_gebel_sanctuary","title":"トゥナ・エル・ゲベルの動物墓地入口","medium":"現地写真","period":"2004年3月撮影","caption":"砂地に低い建物が立ち、二つの戸口が見える。ここはアシュムネインの西に広がる動物墓地の現在の入口。地下には、トト神の聖鳥アフリカクロトキと聖獣ヒヒを葬った回廊が続く。","alt":"日差しを受けた砂地と、岩山の手前に並ぶ低い建物。正面に暗い入口が見える。","evidence":["古代のヘルモポリスから西へおよそ10 kmの砂漠に墓地がある。","発掘調査で、岩盤を掘った地下の四つの回廊群と、動物を納めた壺や棺が確認された。"],"imagination":["ゲームの地上から地下へ下りる道と灯火の位置は、現地に残る構造をもとに組み直した。"],"sources":[{"title":"フロスマン＝シュッツェによる動物墓地の発掘報告","url":"https://www.persee.fr/doc/bsfe_0037-9379_2014_num_190_1_1222?pageId=T1_10","evidence":""},{"title":"ドイツ・エジプト調査隊による遺跡紹介","url":"https://tuna-el-gebel.com/en/site.html","evidence":""}],"credit":"撮影 Roland Unger（2004年）。縮小・WebP変換。","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:TunaGebelAnimalNecropolis.jpg","imageUrl":"https://upload.wikimedia.org/wikipedia/commons/a/a5/TunaGebelAnimalNecropolis.jpg","sourceTitle":"Roland Unger／Wikimedia Commons","width":1780,"height":1187,"cityId":"w_tuna_el_gebel","cityName":"トゥナ・エル＝ゲベル","study":true,"image":"./assets/illustrations/104e7440c0f913c54b606327461e746f49870264b0ab2c4422e5f39e31dfeccc.webp","relatedPlates":["plate_tuna_excavated_ibis"],"compareInGallery":true},{"record":"w_tuna_galleries_ibises","key":"plate_tuna_comparison_ibis","title":"アビュドス出土のトキのミイラ","medium":"出土品の写真（比較資料）","period":"紀元前400年頃～紀元後100年頃","caption":"長さ41 cmの鳥を亜麻布で包んでいる。1912～13年、アビュドスのトキ墓地で出土した。トゥナの地下で見た包みと形や布の重なりを比べられる。","alt":"細い一端から厚くなる、褐色の亜麻布に包まれたトキ。側面に黒っぽい筋がある。","evidence":["染めた亜麻布と染めていない亜麻布を用いている。","メトロポリタン美術館によるX線写真の再調査で、中に保存状態のよいトキが確認された。"],"imagination":[],"sources":[{"title":"トゥナのC回廊・A-33支廊で見つかったトキのミイラ（図15、213頁）","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=11","evidence":"発掘されたミイラの布の巻き方と輪郭がわかる写真。"},{"title":"メトロポリタン美術館所蔵 13.186.8","url":"https://www.metmuseum.org/art/collection/search/552096","evidence":""},{"title":"トゥナなどで採取した聖鳥を調べた研究","url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0223964","evidence":""},{"title":"トゥナ・エル・ゲベルの地下回廊C・A-33で見つかったトキの実写（図15・213頁）","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=11","evidence":""}],"credit":"The Metropolitan Museum of Art, New York, Gift of Egypt Exploration Fund, 1913（13.186.8）。縮小・WebP変換。","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Sacred_animal_mummy_of_an_ibis_MET_LC-13_186_8_EGDP023850.jpg","imageUrl":"https://upload.wikimedia.org/wikipedia/commons/d/dc/Sacred_animal_mummy_of_an_ibis_MET_LC-13_186_8_EGDP023850.jpg","sourceTitle":"The Metropolitan Museum of Art／Wikimedia Commons","width":1780,"height":1187,"fieldPhotos":[{"url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=11","title":"トゥナ出土のミイラを見る（PDF・図15）"}],"cityId":"w_tuna_el_gebel","cityName":"トゥナ・エル＝ゲベル","study":true,"image":"./assets/illustrations/149edc3570ef8ff4e39e67cae8c580e3d7f7e34401be2fa074739dd4a275e5f9.webp","relatedPlates":["plate_w_tuna_galleries_ibises","plate_w_tuna_galleries_vessels"],"compareInGallery":true},{"record":"w_tuna_galleries_vessels","key":"plate_w_tuna_galleries_vessels","title":"アビュドス出土のトキの埋葬壺","medium":"出土品の写真（比較資料）","period":"紀元前400年頃～紀元後100年頃","caption":"赤褐色の細長い土器にトキのミイラを納めた例。1912～13年にアビュドスのトキ墓地で出土した。トゥナでも土器を使って鳥を埋葬した。","alt":"丸みのある細長い壺を金属製の台で支え、その右下に外した栓が置かれる。","evidence":["メトロポリタン美術館の所蔵番号は13.186.4a–c。","トゥナでは、壺を積み重ねた地下の回廊と、壁面を掘って設けた埋葬用のくぼみが調査されている。"],"imagination":[],"sources":[{"title":"現地の発掘写真を見る（図2、205頁）","url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=3","evidence":"トゥナの地下回廊で、土器が積み重なったまま発見された様子。"},{"title":"メトロポリタン美術館所蔵 13.186.4a–c","url":"https://www.metmuseum.org/art/collection/search/552293","evidence":""},{"title":"フロスマン＝シュッツェによる動物墓地の発掘報告","url":"https://www.persee.fr/doc/bsfe_0037-9379_2014_num_190_1_1222?pageId=T1_10","evidence":""},{"title":"シュタインマンによる現地の埋葬容器の実測","url":"https://www.ibaes.de/ibaes4/steinmann/text.pdf","evidence":""},{"title":"トゥナの壺が現地に残る地下回廊の実写（図6・163頁）","url":"https://books.ub.uni-heidelberg.de/propylaeum/catalog/view/1362/2330/123790#page=90","evidence":""}],"credit":"撮影 Gustavo Camps／The Metropolitan Museum of Art, New York, Gift of Egypt Exploration Fund, 1913（13.186.4a–c）。縮小・WebP変換。","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Sacred_animal_mummy_of_an_ibis_inside_a_jar_MET_13.186.4a-c_EGDP010292.jpg","imageUrl":"https://upload.wikimedia.org/wikipedia/commons/b/b4/Sacred_animal_mummy_of_an_ibis_inside_a_jar_MET_13.186.4a-c_EGDP010292.jpg","sourceTitle":"The Metropolitan Museum of Art／Wikimedia Commons","width":1233,"height":1850,"fieldPhotos":[{"url":"https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=3","title":"現地の埋葬壺の写真を見る（PDF・図2）"}],"cityId":"w_tuna_el_gebel","cityName":"トゥナ・エル＝ゲベル","study":true,"image":"./assets/illustrations/3a8aefdcde432359f6a7eebae20d1287d423c508c040a4df42ec6e93d7a84c65.webp","relatedPlates":["plate_w_tuna_galleries_ibises","plate_tuna_comparison_ibis"],"compareInGallery":true},{"record":"w_tuna_el_gebel_sanctuary","key":"plate_tuna_excavated_ibis","title":"トゥナ出土のトキ像","medium":"出土品の写真","period":"プトレマイオス朝時代（紀元前323～30年頃）","caption":"前に折りたたんだ脚、細長く湾曲するくちばし、丸みのある木の胴。トト神の聖鳥が休む姿を、木と青銅で表した。東京国立博物館がトゥナ出土と記録する作品。","alt":"長く曲がる黒褐色のくちばしと、黄褐色の木の胴をもつトキ像を真横から見た写真。脚を前に折り、台の上に身を低くしている。","evidence":["東京国立博物館の所蔵番号はTJ-4832。エジプト文化情報省が寄贈した。","アフリカクロトキは文字と知恵の神トトを表す動物の一つで、聖域には鳥の像もミイラも奉納された。"],"imagination":[],"sources":[{"title":"東京国立博物館の所蔵品解説と出土地","url":"https://www.tnm.jp/modules/r_collection/index.php?colid=TJ4832&controller=dtl&lang=ja","evidence":""},{"title":"国立文化財機構の所蔵品データと別角度の写真","url":"https://colbase.nich.go.jp/collection_items/tnm/TJ-4832?locale=ja","evidence":""}],"credit":"撮影 Firedrop（2013年）。東京国立博物館所蔵 TJ-4832。縮小・WebP変換。","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","sourceUrl":"https://commons.wikimedia.org/wiki/File:Ibis%2C_Wooden_body_with_copper-bronze_parts%2C_Ptolemaic_period%2C_304-30_B.C._profile.tiff","imageUrl":"https://upload.wikimedia.org/wikipedia/commons/0/05/Ibis%2C_Wooden_body_with_copper-bronze_parts%2C_Ptolemaic_period%2C_304-30_B.C._profile.tiff","sourceTitle":"Firedrop／Wikimedia Commons","width":1280,"height":853,"cityId":"w_tuna_el_gebel","cityName":"トゥナ・エル＝ゲベル","study":true,"image":"./assets/illustrations/9c9f9799e1bf775be7b8fa6ebb4cb1c25d0afa43e1f3671e4b1c227ced634b6d.webp","relatedPlates":["plate_w_tuna_el_gebel_sanctuary"],"compareInGallery":true}]);
        data.landmarks.push(...FIELD_PAINTINGS.values(), ...studyCatalogue.items, ...scenes, ...CITY_VIEWS.items);
        catalogue = data;
        return data;
      }).catch(error => { cataloguePromise = null; throw error; });
    }
    return cataloguePromise;
  }

  function makeImage(item, className) {
    const image = document.createElement('img');
    image.className = className;
    image.alt = item.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = item.width;
    image.height = item.height;
    image.src = item.image;
    return image;
  }

  function makeButton(label, action, key) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.dataset.galleryAction = action;
    if (key) button.dataset.galleryKey = key;
    return button;
  }

  function setZoom(value) {
    zoomed = value;
    const viewport = byId('landmarkImageViewport');
    viewport.classList.toggle('is-zoomed', value);
    viewport.scrollTo?.({top: 0, left: 0, behavior: 'instant'});
    const button = byId('landmarkZoomButton');
    button.setAttribute('aria-pressed', String(value));
    button.textContent = value ? '全体を見る' : '細部を見る';
    byId('landmarkZoomHint').textContent = value ? '絵の中をスクロールすると、細部を見渡せます。' : '';
  }

  function paragraphs(target, items) {
    target.replaceChildren(...items.map(text => {
      const p = document.createElement('p'); p.textContent = text; return p;
    }));
  }

  function render() {
    const item = catalogue.landmarks[index];
    const citySeries = item.cityView && ['都市風景','city views'].includes(byId('studyGalleryFilter').value.trim().toLowerCase());
    const count = citySeries ? CITY_VIEWS.items.length : catalogue.landmarks.length;
    const position = citySeries ? CITY_VIEWS.items.indexOf(item) + 1 : index + 1;
    byId('landmarkGalleryPlace').textContent = item.cityName;
    byId('landmarkGalleryTitle').textContent = item.title;
    byId('landmarkGalleryPeriod').textContent = [item.medium,item.period].filter(Boolean).join('　｜　');
    byId('landmarkGalleryCaption').textContent = item.caption;
    const interpretation=byId('landmarkGalleryInterpretation');
    if(item.study) interpretation.innerHTML=studyCreditMarkup(item);
    else interpretation.textContent=catalogue.caption;
    if (item.compareInGallery) {
      const views = document.createElement('span');
      views.setAttribute('role', 'group');
      views.setAttribute('aria-label', item.scene ? (sceneEnglish()?'Related illustrations':'関連する挿絵') : 'この埋葬に関係する図版');
      views.style.cssText = 'display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem';
      for (const key of item.relatedPlates) {
        const related = catalogue.landmarks.find(plate => plate.key === key);
        if (related) {
          const button = makeButton(related.title, 'open', key);
          button.style.minHeight = '44px';
          if(item.scene){
            button.style.maxWidth='100%';
            button.style.whiteSpace='normal';
            button.style.overflowWrap='anywhere';
          }
          views.append(button);
        }
      }
      for (const fieldPhoto of item.fieldPhotos || []) {
        const photo = document.createElement('a');
        photo.href = fieldPhoto.url;
        photo.target = '_blank';
        photo.rel = 'noopener noreferrer';
        photo.textContent = fieldPhoto.title;
        photo.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;text-decoration:underline';
        views.append(photo);
      }
      interpretation.append(views);
    }
    byId('landmarkImaginationHeading').textContent=item.study?'年代・図版を読む手がかり':'推定と想像で補ったこと';
    byId('landmarkGalleryCounter').textContent = `${position} / ${count}`;
    byId('landmarkGalleryAnnounce').textContent = `${position} / ${count}　${item.title}`;
    paragraphs(byId('landmarkEvidence'), item.evidence);
    paragraphs(byId('landmarkImagination'), item.imagination);
    byId('landmarkSources').replaceChildren(...item.sources.filter(source => /^https?:\/\//i.test(source.url)).map(source => {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = source.title;
      const note = document.createElement('p'); note.textContent = source.evidence;
      row.append(link, note);
      return row;
    }));
    const image = makeImage(item, 'landmarkPainting');
    const imageStatus = byId('landmarkImageStatus');
    byId('landmarkZoomButton').disabled = true;
    imageStatus.textContent = '図版を読み込んでいます…';
    imageStatus.classList.remove('hidden');
    image.addEventListener('load', () => {
      if (byId('landmarkImageViewport').contains(image)) {
        imageStatus.classList.add('hidden');
        byId('landmarkZoomButton').disabled = false;
      }
    }, {once: true});
    image.addEventListener('error', () => {
      if (byId('landmarkImageViewport').contains(image)) imageStatus.textContent = '画像を読み込めませんでした。別の図版を選ぶか、開き直してください。';
    }, {once: true});
    byId('landmarkImageViewport').replaceChildren(image);
    setZoom(false);
    byId('landmarkGalleryBody').scrollTop = 0;
    byId('landmarkGalleryContent').classList.remove('hidden');
    byId('landmarkGalleryLoading').classList.add('hidden');
    // Browsing from the title must never create or modify a save.
    if (byId('prologueModal').classList.contains('hidden')) FIELD_RULES.rewardReading('gallery:' + item.key);
    updatePicker();
  }

  async function open(key) {
    if (!isOpen()) returnFocus = document.activeElement;
    requestedKey = key || null;
    if (typeof haltNavigation === 'function') haltNavigation();
    if (typeof stopCurrentSpeech === 'function') stopCurrentSpeech();
    const modal = byId('landmarkGalleryModal');
    modal.classList.remove('hidden');
    byId('landmarkGalleryTitle').textContent = '旅の図版集';
    byId('landmarkGalleryPlace').textContent = '旅先の景観';
    byId('landmarkGalleryLoading').classList.remove('hidden');
    byId('landmarkGalleryLoading').textContent = '図版を開いています…';
    byId('landmarkGalleryContent').classList.add('hidden');
    for (const id of ['studyGalleryFilter', 'landmarkGallerySelect', 'landmarkGalleryPrevious', 'landmarkGalleryNext', 'landmarkGalleryUnread']) byId(id).disabled = true;
    requestAnimationFrame(() => { if (isOpen()) byId('landmarkGalleryClose').focus({preventScroll: true}); });
    try {
      const data = await loadCatalogue();
      if (!isOpen()) return;
      let selected = data.landmarks.findIndex(item => item.key === requestedKey);
      if (selected < 0 && !requestedKey && typeof getCurrentZone === 'function') {
        const zone = getCurrentZone();
        const painting = fieldPaintingForZone(zone);
        selected = painting
          ? data.landmarks.findIndex(item => item.key === painting.key)
          : data.landmarks.findIndex(item => item.cityId === (zone.parentCity || zone.id));
      }
      index = selected < 0 ? 0 : selected;
      byId('studyGalleryFilter').value = data.landmarks[index].cityView ? CITY_VIEWS.series() : '';
      byId('studyGalleryFilter').disabled = false;
      render();
    } catch {
      if (isOpen()) byId('landmarkGalleryLoading').textContent = '資料を読み込めませんでした。閉じてから、もう一度開いてください。';
    }
  }

  function close() {
    if (!isOpen()) return;
    byId('landmarkGalleryModal').classList.add('hidden');
    if (typeof haltNavigation === 'function') haltNavigation();
    const target = returnFocus;
    returnFocus = null;
    requestAnimationFrame(() => {
      if (!isOpen() && target?.isConnected && target.getClientRects().length && !target.closest('[inert]')) target.focus({preventScroll: true});
    });
  }

  function updatePicker() {
    if (!catalogue || !isOpen()) return;
    const query = byId('studyGalleryFilter').value.trim().toLocaleLowerCase();
    const current = catalogue.landmarks[index];
    const series = query === 'city views' || query === '都市風景';
    const sequence = series && current.cityView ? CITY_VIEWS.items : catalogue.landmarks;
    byId('landmarkGalleryCounter').textContent = (sequence.indexOf(current) + 1) + ' / ' + sequence.length;
    filteredItems = series ? CITY_VIEWS.items : query ? catalogue.landmarks.filter(item =>
      [item.title, item.cityName, item.medium, item.period, item.caption].join(' ').toLocaleLowerCase().includes(query)
    ) : catalogue.landmarks;
    const read = new Set(state.readingHistory);
    const options = filteredItems.map(item => {
      const status = read.has('gallery:' + item.key) ? '既読' : '未読';
      return new Option(status + '　' + item.title + (item.cityName ? '　｜　' + item.cityName : ''), item.key);
    });
    const containsCurrent = filteredItems.includes(current);
    if (!containsCurrent) {
      const prompt = new Option(filteredItems.length ? '検索結果から図版を選ぶ' : '該当する図版はありません', '');
      prompt.disabled = true;
      options.unshift(prompt);
    }
    const select = byId('landmarkGallerySelect');
    select.replaceChildren(...options);
    select.value = containsCurrent ? current.key : '';
    select.disabled = !filteredItems.length;
    byId('studyGalleryFilterStatus').textContent = query ? filteredItems.length + '件' : '';
    const focused = document.activeElement;
    const canStep = filteredItems.length > (containsCurrent ? 1 : 0);
    byId('landmarkGalleryPrevious').disabled = !canStep;
    byId('landmarkGalleryNext').disabled = !canStep;
    byId('landmarkGalleryUnread').disabled = !filteredItems.some(item => !read.has('gallery:' + item.key));
    if (!select.disabled && focused?.disabled && focused.closest('.landmarkGalleryFooter')) select.focus({preventScroll:true});
  }

  function step(direction, unreadOnly = false) {
    if (!catalogue || !isOpen() || !filteredItems.length) return;
    const count = filteredItems.length;
    const read = unreadOnly ? new Set(state.readingHistory) : null;
    let at = filteredItems.indexOf(catalogue.landmarks[index]);
    if (at < 0 && direction < 0) at = 0;
    for (let i = 0; i < count; i++) {
      at = (at + direction + count) % count;
      const item = filteredItems[at];
      if (read?.has('gallery:' + item.key)) continue;
      const next = catalogue.landmarks.indexOf(item);
      if (index !== next) { index = next; render(); }
      return;
    }
  }

  async function preview(data) {
    const version = ++previewVersion;
    const slot = byId('discoveryReconstruction');
    if (window.TEMPLE_PHOTOS?.showDiscovery(slot, data.id)) return;
    if (data.sanctuaryPainting) {
      const image=new Image(), caption=document.createElement('figcaption');
      image.className='discoveryReconstructionImage'; image.src=data.sanctuaryPainting; image.alt=data.title+'の彩色復元図';
      caption.className='discoveryReconstructionFooter'; caption.textContent='聖舟聖所の彩色復元図。修復で確認された部分をもとにした描き起こし。';
      slot.replaceChildren(image,caption); slot.setAttribute('aria-label',image.alt); slot.classList.remove('hidden'); return;
    }
    if (data.studyIds?.length) {
      slot.classList.remove('hidden');
      slot.setAttribute('aria-label', '話題別の図と史料');
      slot.innerHTML='<div class="studyTopicImages">'+data.studyIds.map(id=>studyFigureMarkup(id)).join('')+'</div>';
      return;
    }
    if(data.personPortrait){
      const figure=document.createElement('figure'),img=document.createElement('img'),label=document.createElement('figcaption');
      figure.className='studySourcePerson';img.src=data.personPortrait;img.alt=data.title.split(' — ')[0]+'を表したゲームの人物画';
      label.textContent='会話中の人物のために描いた創作の姿。';
      figure.append(img,label);slot.replaceChildren(figure);slot.setAttribute('aria-label',img.alt);slot.classList.remove('hidden');return;
    }
    slot.replaceChildren(); slot.classList.add('hidden');
    if (data.id === 'manichaean_meal') {
      const image = PROLOGUE.setPainting(document.createElement('img'), 'elect');
      image.className = 'discoveryReconstructionImage';
      slot.setAttribute('aria-label', '聴聞者による施しの想像画');
      slot.append(image); slot.classList.remove('hidden');
      return;
    }
    slot.setAttribute('aria-label', 'この項目の図版');
    // Conversation evidence is a reading panel, not a newly found landmark.
    // Do not attach an unrelated default painting to a cloth or coin source.
    if (data.kind === '会話から学ぶ文化と出来事' && !studyRowFor(data.studyId) && !studyRowFor(data.id)) return;
    if (!sceneByRecord.has(data.id) && !recordKeys[data.id] && !data.artworkKey && !data.studyId && !data.artId && window.TEMPLE_PHOTOS?.showSiteContext(slot,data.id)) return;
    const key = artKeyForDiscovery(data);
    const exactSubject = Boolean(recordKeys[data.id]);
    const previousStudy=studyRowFor(data.id);
    try {
      const data = await loadCatalogue();
      if (version !== previewVersion) return;
      const item = data.landmarks.find(item => item.key === key);
      if (!item) return;
      const button = makeButton('図版を開く', 'open', key);
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', 'landmarkGalleryModal');
      button.setAttribute('aria-label', item.title + 'の図版を開く');
      const image = makeImage(item, 'discoveryReconstructionImage');
      const picture = makeButton('', 'open', key);
      picture.className = 'discoveryReconstructionPicture';
      picture.setAttribute('aria-label', item.title + 'の図版を拡大する');
      picture.setAttribute('aria-haspopup', 'dialog');
      picture.setAttribute('aria-controls', 'landmarkGalleryModal');
      picture.append(image);
      const caption = document.createElement('p');
      caption.textContent = exactSubject
        ? '史料をもとにした幻想復元画'
        : '関連する景観・営みの想像画。発見した資料そのものの再現ではありません。';
      const footer = document.createElement('div'); footer.className = 'discoveryReconstructionFooter'; footer.append(caption, button);
      if(item.study) {
        caption.textContent=item.caption;
        caption.insertAdjacentHTML('beforeend',studyCreditMarkup(item));
      }
      if(item.scene){
        const english=sceneEnglish();
        const originalStudy=(item.photoKey&&data.landmarks.find(p=>p.key===item.photoKey))||previousStudy;
        button.textContent=english?'Enlarge':'拡大する';
        picture.setAttribute('aria-label',english?'Enlarge · '+item.title:item.title+'を拡大する');
        button.setAttribute('aria-label',picture.getAttribute('aria-label'));
        caption.style.cssText='color:#e7e0cb;font-size:.94rem;line-height:1.65;flex:1 1 auto;min-width:0';
        footer.style.flexWrap='wrap';
        if(item.sourceUrl){
          caption.style.flexBasis='100%';
          footer.style.gap='.5rem';
          button.style.minHeight='44px';
        }
        button.style.fontSize='.9rem';
        slot.setAttribute('aria-label',item.title);
        if(originalStudy){
          const label=item.photoKey==='plate_w_oxyrhynchus_theatre'?(english?'Excavation plan':'実測図を見る'):item.photoKey==='plate_w_rome_portus'?(english?'Satellite image':'衛星画像を見る'):item.photoKey==='plate_w_oxyrhynchus_logia'?(english?'View papyrus':'パピルスの写真を見る'):item.photoKey?(english?'Site photograph':'遺跡の写真を見る'):item.key==='scene_prostas'?(english?'Compare the colonnade':'列柱の中庭と比べる'):(english?'Study image':'資料図版を見る');
          const compare=makeButton(label,'open',originalStudy.key);
          compare.setAttribute('aria-haspopup','dialog');
          compare.setAttribute('aria-controls','landmarkGalleryModal');
          compare.style.fontSize='.9rem';
          if(item.sourceUrl)compare.style.minHeight='44px';
          footer.append(compare);
        }
        image.addEventListener('error',()=>{
          if(version!==previewVersion||!slot.contains(picture))return;
          if(originalStudy){
            image.src=originalStudy.image;image.alt=originalStudy.alt;
            picture.dataset.galleryKey=originalStudy.key;
            picture.setAttribute('aria-label',originalStudy.alt||originalStudy.title);
            button.remove();
            caption.textContent=originalStudy.caption;
          }else{slot.replaceChildren();slot.classList.add('hidden')}
        },{once:true});
      }
      if(item.relatedPlates?.length){
        footer.style.flexWrap='wrap';
        footer.style.justifyContent='flex-start';
        caption.style.flexBasis='100%';
      }
      for (const relatedKey of item.relatedPlates || []) {
        if(item.photoKey===relatedKey)continue;
        const related = data.landmarks.find(plate => plate.key === relatedKey);
        if (!related) continue;
        const compare = makeButton(related.title, 'open', relatedKey);
        if(item.scene){
          compare.style.minHeight='44px';
          compare.style.maxWidth='100%';
          compare.style.whiteSpace='normal';
          compare.style.overflowWrap='anywhere';
        }
        compare.setAttribute('aria-haspopup', 'dialog');
        compare.setAttribute('aria-controls', 'landmarkGalleryModal');
        footer.append(compare);
      }
      slot.append(picture, footer); slot.classList.remove('hidden');
    } catch { /* The original source card remains available when art data fails. */ }
  }

  function key(event) {
    if (!isOpen()) return false;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) close();
    } else if (['ArrowLeft', 'ArrowRight'].includes(event.key) && !event.target.closest('select,input,textarea') && !(zoomed && event.target.closest('#landmarkImageViewport'))) {
      event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1);
    }
    return true;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-gallery-action]');
    if (!button || button.disabled) return;
    switch (button.dataset.galleryAction) {
      case 'open': open(button.dataset.galleryKey); break;
      case 'close': close(); break;
      case 'previous': step(-1); break;
      case 'next': step(1); break;
      case 'unread': step(1, true); break;
      case 'zoom': setZoom(!zoomed); break;
    }
  });
  byId('studyGalleryFilter').addEventListener('input', updatePicker);
  byId('landmarkGallerySelect').addEventListener('change', event => {
    if (!catalogue) return;
    const next = catalogue.landmarks.findIndex(item => item.key === event.target.value);
    if (next >= 0) { index = next; render(); }
  });
  return {open, close, preview, key, isOpen, artKeyForDiscovery, loadCatalogue, hasScene:id=>sceneByRecord.has(id)};
})();

landmarkGallery.loadCatalogue().then(({landmarks}) => {
  for (const record of landmarks) {
    if (CITY_LANDSCAPE[record.cityId] !== record.key) continue;
    BATTLE_SCENERY[record.key] = record.image;
    LANDSCAPE_CAPTIONS[record.key] = [record.title, record.alt];
  }
});
function renderDiscoveryReconstruction(data) { landmarkGallery.preview(data); }
function landmarkGalleryKey(event) { return landmarkGallery.key(event); }

