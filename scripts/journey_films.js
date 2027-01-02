// Journey films share the prologue dialog, its field pause and modal focus trap.
// No film sets a save key, advances a reading or requires a video download.
const films = (() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const shown=new Set();
  const lang=()=>typeof I18N==='undefined'?'ja':I18N.lang();
  const tr=(ja,en,grc,cop)=>({ja,en,grc,cop}[lang()]||en);
  const title=()=>tr('旅の映像集','Journey films','Εἰκόνες τῆς ὁδοῦ','Ⲛ̄ϩⲓⲕⲱⲛ ⲛ̄ⲧⲉϩⲓⲏ');
  const back=()=>tr('戻る','Back','Ἐπάνοδος','Ⲕⲟⲧⲕ̄');
  const scenes={
    tigris:{
      name:['ティグリス河畔','The Tigris','Ὁ Τίγρης','Ⲡⲓⲉⲣⲟ Ⲡⲧⲓⲅⲣⲓⲥ'],
      lines:[
        ['三世紀中ごろ、メソポタミア。','Mesopotamia, mid-third century.','Μεσοποταμία, περὶ τὰ μέσα τοῦ γʹ αἰῶνος.','Ⲙⲉⲥⲟⲡⲟⲧⲁⲙⲓⲁ, ⲧⲙⲏⲧⲉ ⲙ̄ⲡⲙⲉϩϣⲟⲙⲛ̄ⲧ ⲛ̄ⲁⲓⲱⲛ.'],
        ['アッダーは書を著し、知恵を武器とした。','Addā wrote books. Wisdom was his weapon.','Ὁ Ἀδδᾶς βιβλία ἔγραψεν. Ὅπλον αὐτοῦ ἡ σοφία.','Ⲁ Ⲁⲇⲇⲁ ⲥϩⲁⲓ ⲛ̄ϩⲉⲛϫⲱⲱⲙⲉ. Ⲧⲥⲟⲫⲓⲁ ⲧⲉ ⲡⲉϥϩⲟⲡⲗⲟⲛ.']
      ],
      note:['中期ペルシア語の宣教史断片 M 2 I は、アッダーが書を著し、知恵を武器としたと伝える。対岸の城壁はヴェー・アルダシールで発掘された日干し煉瓦の壁と半円形の塔を参考にした。川筋や舟、時刻は想像による。','The Middle Persian fragment M 2 I describes Addā writing books and taking wisdom as his weapon. Excavations at Veh Ardashir inform the mud-brick wall and its semicircular towers. The river course, boat and time of day are imagined.'],
      links:[['M 2 I, § h.2',SRC.m2.u],['CRAST · Veh Ardashir','https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/']]
    },
    alexandria:{
      name:['アレクサンドリア','Alexandria','Ἀλεξάνδρεια','Ⲣⲁⲕⲟⲧⲉ'],
      lines:[
        ['大港へ入る船の右手に、ファロスの塔が立つ。','To starboard, the Pharos marks the Great Harbour.','Ἐκ δεξιῶν ὁ Φάρος ἐν τῇ εἰσόδῳ τοῦ μεγάλου λιμένος.','Ⲡⲫⲁⲣⲟⲥ ϩⲓ ⲟⲩⲛⲁⲙ ϩⲙ̄ ⲡⲣⲟ ⲙ̄ⲡⲛⲟϭ ⲛ̄ⲗⲓⲙⲏⲛ.'],
        ['アッダーはアレクサンドリアにたどり着いた。','Addā reached Alexandria.','Ὁ Ἀδδᾶς ἦλθεν εἰς Ἀλεξάνδρειαν.','Ⲁ Ⲁⲇⲇⲁ ⲡⲱϩ ⲉⲢⲁⲕⲟⲧⲉ.']
      ],
      note:['M 2 I はアッダーの到達を伝える。港口右手の塔はアレクサンドリア研究センターの調査、帆船と塔の取り合わせは188/189年の当地の貨幣による。船での到着、塔の細部と光は演出。','M 2 I records Addā’s arrival. CEAlex locates the lighthouse to the right on entry. An Alexandrian coin of 188/189 depicts a ship and tower. Arrival by sea, the tower details and light are conjectural.'],
      links:[['M 2 I, § h.2',SRC.m2.u],['CEAlex · Pharos','https://pharos.cealex.org/les-fouilles-archeologiques/'],['RPC IV.4, 3539','https://rpc.ashmus.ox.ac.uk/coins/4.4/3539']]
    },
    memphis:{
      name:['メンフィス','Memphis','Μέμφις','Ⲙⲛ̄ϥⲉ'],
      lines:[
        ['ナイルをさかのぼる。','We sail upstream on the Nile.','Ἀναπλέομεν τὸν Νεῖλον.','Ⲧⲛ̄ⲣ̄ϩⲱⲧ ⲉϩⲣⲁⲓ ϩⲓϫⲙ̄ ⲡⲓⲉⲣⲟ.'],
        ['川の向こうに、王たちの墓が見える。','Across the river, the tombs of kings come into view.','Πέραν τοῦ ποταμοῦ φαίνονται οἱ τάφοι τῶν βασιλέων.','Ⲛ̄ⲧⲁⲫⲟⲥ ⲛ̄ⲛ̄ⲣ̄ⲣⲱⲟⲩ ⲟⲩⲟⲛϩ ⲉⲃⲟⲗ ϩⲓ ⲡⲓⲕⲣⲟ ⲙ̄ⲡⲓⲉⲣⲟ.']
      ],
      note:['ストラボンはバビュロン付近から対岸に見えるピラミッドと、メンフィスの神殿を記した。ゲームより前の記述で、神殿と王墓を同じ画面に収めた構図や三世紀の岸辺は想像による。','Strabo describes pyramids visible across the river near Babylon and temples at Memphis. His account predates the game. The combined view of gateway and royal tombs and the third-century shore are imagined.'],
      links:[['Strabo 17.1.30–33','https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4:17.1/']]
    },
    palmyra:{
      name:['パルミラ','Palmyra','Πάλμυρα','Ⲡⲁⲗⲙⲩⲣⲁ'],
      lines:[
        ['ラクダが一頭、また一頭と通り過ぎる。','One by one, the camels pass.','Αἱ κάμηλοι παρέρχονται μία μετὰ μίαν.','Ⲛ̄ϭⲁⲙⲟⲩⲗ ⲙⲟⲟϣⲉ ⲟⲩⲁ ⲙⲛ̄ⲛ̄ⲥⲁ ⲟⲩⲁ.'],
        ['あの塔は、一族の墓だ。','That tower is a family tomb.','Ὁ πύργος ἐκεῖνος τάφος ἐστὶ μιᾶς οἰκίας.','Ⲡⲉⲓⲡⲩⲣⲅⲟⲥ ⲡⲉ ⲡⲧⲁⲫⲟⲥ ⲛ̄ⲟⲩⲅⲉⲛⲟⲥ.']
      ],
      note:['パルミラの「墓の谷」には一族を葬る塔墓が並んだ。手前の塔の段状の基壇とアーチ形の壁龕は、紀元103年にエラハベルと兄弟たちが建てた墓の記録を参考にした。当地の関税碑文には荷を運ぶラクダも登場する。三世紀の隊商と塔を同じ視野に収めた構図、道筋、荷姿や光は想像による。','Family tombs rose above Palmyra’s Valley of the Tombs. The stepped base and arched niche of the nearest tower follow the tomb built by Elahbel and his brothers in 103 CE. The Palmyrene tariff mentions loaded camels. The view combining a third-century caravan and the towers, the route, packs and light are imagined.'],
      links:[['Getty · Valley of the Tombs','https://www.getty.edu/research/exhibitions_events/exhibitions/palmyra/valley_of_tombs.html'],['Gawlikowski (2021) · pp. 39, 160–161, fig. 133','https://fundacja.irsa.com.pl/wp-content/uploads/2021/12/Gawlikowski-Tadmor-Palmyra.pdf#page=162']]
    },
    dendera_hall:{
      name:['デンデラの前室','Dendera · The pronaos','Ὁ πρόναος ἐν Τεντύροις','Ⲡⲣ̄ⲡⲉ ⲛ̄Ⲁⲑⲱⲣ'],
      lines:[
        ['ハトホルが四方を見つめる。','Hathor looks in all four directions.','Ἡ Ἁθὼρ πρὸς τὰ τέσσαρα μέρη βλέπει.','Ⲁⲑⲱⲣ ϭⲱϣⲧ ⲉⲡⲥⲁ ϥⲧⲟⲟⲩ.'],
        ['見上げると、石に刻まれた翼。','Look up. Wings carved in stone.','Ἀνάβλεψον. Πτέρυγες ἐν λίθῳ γεγλυμμέναι.','Ϥⲓ ⲛ̄ⲛⲉⲕⲃⲁⲗ ⲉϩⲣⲁⲓ. Ϩⲉⲛⲧⲛϩ ⲛ̄ⲱⲛⲉ.']
      ],
      note:['デンデラのハトホル神殿では、ローマ時代に完成した前室の柱頭に、牛の耳をもつ女神の顔が四面に刻まれた。中央通路の天井にはハゲワシとコブラが並び、天文図はその両側にある。S. Cauville『Le temple de Dendera』（1990年）29・36頁参照。三世紀の彩色や光は想像による。翼の並びを簡略化し、銘文は省いた。','In the Roman-period pronaos at Dendera, four faces of the cow-eared Hathor look out from each capital. Vultures and cobras run along the central ceiling, with astronomical scenes to either side. See S. Cauville, Le temple de Dendera (1990), pp. 29 and 36. The colours and light in the third century are imagined. The winged figures are simplified and inscriptions omitted.'],
      links:[['S. Cauville Colin · Dendara (2024), §§ 1–7','https://journals.openedition.org/baefe/pdf/12987#page=2'],['Smithsonian · Eliot Elisofon, EEPA 1973-001 (PDF, 63 MB)','https://sirismm.si.edu/EADpdfs/EEPA.1973-001.pdf#page=11001']]
    },
    w_rome:{
      name:['ティベリス川をローマへ','Up the Tiber to Rome','Ἀνὰ τὸν Τίβεριν εἰς Ῥώμην','Ⲉϩⲣⲱⲙⲏ ϩⲓ ⲡⲓⲉⲣⲟ'],
      lines:[
        ['三人が岸から舟を曳く。','Three men tow a boat from the bank.','Τρεῖς ἄνδρες ἕλκουσι τὸ πλοῖον ἀπὸ τῆς ὄχθης.','Ϣⲟⲙⲛⲧ ⲛ̄ⲣⲱⲙⲉ ⲥⲉⲥⲱⲕ ⲙ̄ⲡϫⲟⲓ.'],
        ['流れに逆らい、麦をローマへ。','Against the current, grain for Rome.','Ἀνάγουσι τὸν σῖτον εἰς Ῥώμην.','Ⲥⲉϥⲓ ⲛ̄ⲥⲟⲩⲟ ⲉϩⲣⲱⲙⲏ.']
      ],
      note:['ローマ出土の河神像《ティベリス》（紀元75〜150年ごろか）の台座には、短衣姿の三人が舟を曳き、船上で一人が櫂を持つ姿がある。麦の輸送と船首寄りの曳航用の柱は、4世紀末〜5世紀初めに放棄されたフィウミチーノ1号船の復元を参考にした。浮彫の積荷は特定できない。三世紀の川岸、麦袋の並べ方、綱の長さ、歩調と夕景は想像による。','On the base of the Tiber statue from Rome (possibly AD 75–150), three men in tunics tow a boat while a fourth holds an oar aboard. Grain transport and the forward towing mast draw on the reconstruction of Fiumicino 1, abandoned in the late fourth or early fifth century. The relief does not establish the cargo. The third-century riverbank at dusk, arrangement of grain sacks, rope lengths and gait are imagined.'],
      links:[['Louvre · Le Tibre, Ma 593','https://collections.louvre.fr/ark:/53355/cl010278935'],['Parco archeologico di Ostia antica · Fiumicino 1','https://ostiaantica.cultura.gov.it/i-relitti-di-fiumicino/']]
    },
    w_ephesus:{
      name:['エフェソスの図書館','Library of Ephesus','Ἡ ἐν Ἐφέσῳ βιβλιοθήκη','Ⲡⲙⲁ ⲛ̄ⲛ̄ϫⲱⲱⲙⲉ ϩⲛ̄ Ⲉⲫⲉⲥⲟⲥ'],
      lines:[
        ['九段の階段から、鳩が飛び立つ。','Doves rise from the nine steps.','Περιστεραὶ ἀπὸ τῶν ἐννέα βαθμῶν ἀναπέτονται.','Ϩⲉⲛϭⲣⲟⲟⲙⲡⲉ ⲥⲉϩⲏⲗ ⲉϩⲣⲁⲓ̈.'],
        ['父ケルススの墓の上に、息子が図書館を建てた。','A son built this library over the tomb of his father, Celsus.','Ὁ υἱὸς ὑπὲρ τὸν τοῦ Κέλσου τάφον βιβλιοθήκην ᾠκοδόμησεν.','Ⲁ ⲡϣⲏⲣⲉ ⲕⲱⲧ ⲙ̄ⲡⲙⲁ ⲛ̄ⲛ̄ϫⲱⲱⲙⲉ ϩⲓϫⲙ̄ ⲡⲧⲁⲫⲟⲥ ⲙ̄ⲡⲉϥⲉⲓⲱⲧ ⲕⲉⲗⲥⲟⲥ.']
      ],
      note:['2世紀、アクィラは父ケルススを記念し、その墓室の上に図書館を建てた。大理石の正面は幅21 m、高さ16 m余り。1970〜78年に古材と補材で再建された姿をもとに、九段の階段、上下各八本の柱、中央の三角破風と左右の弧形の破風を描いた。3世紀半ばを想定し、後代の噴水施設は描いていない。像の欠損部、周囲の建物、色、鳩と朝の光は想像で補った。','In the second century Aquila built the library over the burial chamber of his father Celsus in his honour. Its marble front measures 21 m across and over 16 m high. The nine steps, eight columns on each level and triangular pediment between two curved ones follow the façade rebuilt in 1970–78 with ancient and new material. The scene imagines the mid-third century, before the later fountain. Missing parts of statues, neighbouring buildings, colours, doves and morning light are conjectural.'],
      links:[['ÖAW · Celsus Library','https://www.oeaw.ac.at/en/news/preserving-world-cultural-heritage-austrian-researchers-start-conservation-of-the-celsus-library-in-ephesos'],['Open University · Fig. 4','https://www.open.edu/openlearn/mod/oucontent/view.php?extra=longdesc_id9&id=21412&printable=1']]
    },
    w_piraeus:{
      name:['ピレウス入港','Entering Piraeus','Εἴσπλους εἰς Πειραιᾶ','Ⲉϩⲟⲩⲛ ⲉⲡⲉⲓⲣⲁⲓⲉⲩⲥ'],
      lines:[
        ['右手の岬に、白い柱が見える。','A pale column rises on the headland to starboard.','Ἐν δεξιᾷ ἐπὶ τῆς ἄκρας κίων λευκὸς φαίνεται.','Ⲟⲩⲥⲧⲩⲗⲟⲥ ⲛ̄ⲟⲩⲟⲃϣ ϩⲓ ⲧⲉⲛⲟⲩⲛⲁⲙ.'],
        ['この岸にテミストクレスの墓があるという。','They say the tomb of Themistocles lies on this shore.','Ἐνθάδε φασὶ τὸν Θεμιστοκλέους τάφον εἶναι.','Ⲥⲉϫⲱ ⲙ̄ⲙⲟⲥ ϫⲉ ⲡⲧⲁⲫⲟⲥ ⲛ̄ⲑⲉⲙⲓⲥⲧⲟⲕⲗⲏⲥ ϩⲙ̄ ⲡⲉⲓⲙⲁ.']
      ],
      note:['2世紀のパウサニアスはピレウスの三港のうち最大の港のそばに墓があると記す。プルタルコス『テミストクレス伝』32が引く説では、大きな基壇に祭壇のような上部が載る。港口南側のアクテ半島に残る石積みをその墓とみる説を採ったが、比定も埋葬の有無も確定しない。近くの溝のない柱は1952年に七つの柱身材で再建された。3世紀半ばの姿を想像し、柱の位置や頂部、墓の上部、船と遠景を補った。','Pausanias places the tomb by the largest of the three harbours in the second century. Plutarch, Themistocles 32, reports a large base with an altar-like structure. We follow one proposal locating it at the masonry on Akte, south of the entrance. Both the identification and the burial remain uncertain. A nearby unfluted column was reassembled from seven drums in 1952. Its placement and top, the upper part of the tomb, vessels and skyline are imagined for the mid-third century.'],
      links:[['Pausanias 1.1.2','https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0525.tlg001.chs-nagy2018-eng1/section:1.1.2/'],['P. W. Wallace · Fig. 3, Pl. 111, pp. 455, 459–460','https://www.ascsa.edu.gr/uploads/media/hesperia/147386.pdf']]
    },
    redsea_ship:{
      name:['紅海','Red Sea','Ἡ Ἐρυθρὰ θάλασσα','Ⲧⲉⲣⲩⲑⲣⲁ ⲑⲁⲗⲁⲥⲥⲁ'],
      lines:[
        ['風を受けて帆がふくらむ。','The sail fills with wind.','Ὁ ἄνεμος πληροῖ τὸ ἱστίον.','Ⲡⲧⲏⲩ ⲙⲟⲩϩ ⲛ̄ⲟⲩϩⲱⲧ.'],
        ['帆を絞る綱が、木の環を通っている。','The brails run through wooden rings.','Τὰ σχοινία διὰ ξυλίνων κρίκων διέρχεται.','Ⲛ̄ⲛⲟⲩϩ ⲥⲓⲛⲉ ϩⲓⲧⲛ̄ ϩⲉⲛϩⲁⲗⲁⲕ ⲛ̄ϣⲉ.']
      ],
      note:['ミュオス・ホルモス出土の帆布片 T331 には補強帯と木製の環が残る。出土層は一世紀末から二世紀初め。三世紀の船上への応用、綱の配置と沿岸の夕景は復元案。','Sail fragment T331 from Myos Hormos preserves reinforcement and a wooden brail ring. Its deposit dates to the late first or early second century. Its use on a third-century vessel, the rigging layout and coastal sunset are conjectural.'],
      links:[['Whitewright · fig. 6, pp. 152–154','https://eprints.soton.ac.uk/417816/1/Whitewright_2018_HEROM_6.2.1_eerste_proef.pdf#page=16']]
    }
  };
  const css=`
#prologueRoot.isFilm:not(.hidden){display:block;overflow:auto;background:#0a141b}
#prologueRoot.isFilm>:not(.jf){display:none!important}
.jf{position:relative;min-height:100%;color:#fff1d1;background:radial-gradient(ellipse at 42% 35%,#233c42,#09151e 78%);display:grid;align-content:center;justify-items:center;box-sizing:border-box;isolation:isolate}
.jf *{box-sizing:border-box}
.jf button,.jf a{color:inherit;cursor:pointer;touch-action:manipulation}
.jf button{min-height:44px;background:#12232c;border:1px solid #b7955969;padding:6px 13px;border-radius:4px;font:500 14px/1.35 var(--serif,serif)}
.jf button:hover,.jf button:focus-visible{background:#273d41;border-color:#edcb8d}
.jf :focus-visible{outline:2px solid #ffda91;outline-offset:2px}
.jf .jfEnd{color:#11222a;background:#f3ce8a;border-color:#ffdb96;margin-left:auto}
.jf .jfEnd:hover,.jf .jfEnd:focus-visible{background:#ffe6af}
.jf h2{margin:0;font-size:clamp(21px,3.2vw,40px);line-height:1.35;font-weight:500;letter-spacing:.07em}
.jf small{display:block;color:#f7d9a1;letter-spacing:.19em;font:600 12px/1.9 Georgia,serif}
.jf .jfShelf{width:min(960px,92vw,120dvh);padding:14px 0}
.jf .jfShelf header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px}
.jf .jfList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.jf .jfList button{position:relative;padding:0;overflow:hidden;text-align:left;line-height:1.6;font-size:clamp(15px,2.2vw,21px)}
.jf .jfList span{display:flex;align-items:center;padding:9px 14px;gap:12px}
.jf .jfList span::before{content:"▶";color:#efc589;font:12px sans-serif}
.jf .jfList small{margin-left:auto;letter-spacing:.04em}
.jf canvas{width:100%;height:auto;display:block;aspect-ratio:16/9}
.jf .jfPlayer{width:min(100vw,calc((100dvh - 74px) * 1.77778));min-width:min(100vw,300px);position:relative}
.jf .jfScreen{position:relative;overflow:hidden;background:#0a141b}
.jf .jfLabel,.jf .jfCaption{position:absolute;left:0;right:0;text-shadow:0 2px 5px #0009;pointer-events:none}
.jf .jfLabel{top:0;padding:2.7% 4.5% 5%;background:linear-gradient(#03131cd9,transparent)}
.jf .jfCaption{bottom:0;text-align:center;padding:7% 3% 3.2%;margin:0;font:500 clamp(15px,2.18vw,28px)/1.5 var(--serif,serif);background:linear-gradient(transparent,#071219ef);text-wrap:balance}
.jf .jfTrack{background:#bfc8c339;height:3px}
.jf .jfTrack i{display:block;transform-origin:left;height:100%;background:#f8ca85}
.jf #jfRestart{min-width:44px}
.jf .jfTools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 2px max(10px,env(safe-area-inset-bottom))}
.jf .jfTools time{font:14px Georgia,serif;color:#e8cea3;white-space:nowrap}
.jf .jfNote{position:absolute;inset:0;overflow:auto;padding:6% 7%;background:#091920f5;z-index:1;line-height:1.7;font-size:clamp(15px,1.65vw,20px)}
.jf .jfNote a{display:inline-block;margin-right:20px;min-height:42px;text-decoration:underline;text-underline-offset:4px;color:#fbd494}
.jf .jfNote button{display:block;margin:12px 0}
@media(max-width:680px),(max-aspect-ratio:1/1){
 .jf .jfLabel,.jf .jfCaption{position:static;background:none}
 .jf .jfLabel{padding:14px 16px}
 .jf .jfCaption{padding:13px 10px;min-height:5em;font-size:clamp(16px,3vw,21px);display:grid;place-items:center}
 .jf .jfTools{padding:10px 7px max(10px,env(safe-area-inset-bottom));gap:5px}
 .jf .jfTools button{padding:6px 9px;font-size:13px}
 .jf .jfTools time{display:none}
 .jf .jfPlayer{width:100%}
}
@media(max-width:570px){
 .jf .jfShelf{width:min(90vw,395px)}
 .jf .jfList{grid-template-columns:1fr;gap:10px}
 .jf .jfList button{display:grid;grid-template-columns:41% 1fr;align-items:center}
 .jf .jfList span{display:block;padding:3px 9px;font-size:15px;overflow-wrap:anywhere}
 .jf .jfList span::before{display:none}
}
@media(max-height:480px) and (orientation:landscape){
 .jf .jfPlayer{width:min(100vw,calc((100dvh - 59px) * 1.77778));min-width:0}
 .jf .jfLabel,.jf .jfCaption{position:absolute}
 .jf .jfLabel{padding:2% 4%;background:linear-gradient(#03131cd9,transparent)}
 .jf .jfLabel h2{font-size:19px}
 .jf .jfLabel small{font-size:10px}
 .jf .jfCaption{padding:6% 2% 2%;background:linear-gradient(transparent,#071219ef);min-height:0;font-size:15px}
 .jf .jfTools{padding:5px 1px;gap:4px}
 .jf .jfTools button{padding:4px 8px;font-size:13px}
 .jf .jfTools time{display:none}
 .jf .jfShelf{width:min(94vw,185dvh);padding:10px 0}
 .jf .jfList button{display:grid;grid-template-columns:44% 1fr;align-items:center}
 .jf .jfList span{display:block;padding:3px 7px;font-size:14px}
 .jf .jfList span::before{display:none}
}
`;
  let pane=null, leave=null;
  const renderer=id=>id==='w_piraeus'?aktePassage():
    id==='w_ephesus'?celsusSteps():
    id==='w_rome'?tiberTow():
    id==='dendera_hall'?denderaPronaos():
    id==='palmyra'?valleyOfTombs():id==='redsea_ship'?redSea:riverScene(id);
  const duration=id=>id==='tigris'?12:9;
  const clock=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
  function mount(){
    build();
    haltNavigation();
    if(!document.getElementById('jfStyle')){
      const style=document.createElement('style');
      style.id='jfStyle';style.textContent=css;document.head.append(style);
    }
    const prior=document.activeElement, label=root.getAttribute('aria-label');
    const hidden=root.classList.contains('hidden');
    pane=document.createElement('section');
    pane.className='jf';pane.dataset.noI18n='';pane.dataset.noFurigana='';
    pane.addEventListener('keydown',e=>{
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();if(!e.repeat)leave?.();}
    });
    root.append(pane);root.setAttribute('aria-label',title());
    root.classList.add('isFilm');root.classList.remove('hidden');
    root.scrollTop=0;
    return ()=>{
      pane.remove();pane=null;leave=null;
      root.setAttribute('aria-label',label);root.classList.remove('isFilm');
      if(hidden)root.classList.add('hidden');
      if(prior?.isConnected&&!prior.closest('[inert]'))prior.focus({preventScroll:true});
    };
  }
  function focus(el){
    queueMicrotask(()=>{if(el.isConnected)el.focus({preventScroll:true});});
  }
  function gallery(selected){
    if(pane||visible())return;
    const clear=mount();
    leave=clear;
    pane.innerHTML=`<div class="jfShelf"><header><div><small>LATE ANTIQUTY RPG</small><h2>${title()}</h2></div><button type="button">${back()}</button></header><div class="jfList"></div></div>`;
    pane.querySelector('button').onclick=clear;
    for(const [id,scene] of Object.entries(scenes)){
      const item=document.createElement('button');
      item.type='button';item.dataset.film=id;
      item.innerHTML=`<canvas width="416" height="234" aria-hidden="true"></canvas><span>${tr(...scene.name)}<small>${clock(duration(id))}</small></span>`;
      pane.querySelector('.jfList').append(item);
      const c=item.querySelector('canvas').getContext('2d');
      if(c){
        c.scale(416/960,416/960);
        renderer(id)(c,4.8,.53);
      }
      item.onclick=()=>{clear();play(id,()=>gallery(id),true);};
    }
    focus(pane.querySelector('[data-film="'+(selected||'tigris')+'"]'));
  }
  function play(id,done,manual=false){
    if(pane)return;
    const scene=scenes[id];
    if(!scene||(!manual&&reduced.matches)){done();return;}
    const clear=mount(), total=duration(id);
    const label=tr(...scene.name);
    const info=tr('史料','Sources','Πηγαί','Ⲛ̄ⲡⲏⲅⲏ');
    pane.innerHTML=`<div class="jfPlayer" data-playing="${id}">
      <div class="jfScreen">
        <header class="jfLabel"><small>${id==='tigris'?'I   ·   MESOPOTAMIA':'LATE ANTIQUTY RPG'}</small><h2>${label}</h2></header>
        <canvas width="960" height="540" aria-hidden="true"></canvas>
        <p class="jfCaption" aria-live="polite" aria-atomic="true"></p>
      </div>
      <div class="jfTrack"><i></i></div>
      <div class="jfTools">
        <button type="button" id="jfPause"></button>
        <button type="button" id="jfRestart" aria-label="${tr('最初から再生','Replay','Πάλιν','Ⲟⲛ')}">↺</button>
        <button type="button" id="jfInfo">${info}</button>
        <time></time>
        <button type="button" class="jfEnd">${manual?back():tr('スキップ','Skip','Παράλειψον','Ⲥⲓⲛⲉ')}</button>
      </div>
      <aside class="jfNote" hidden><h2>${label} · ${info}</h2>
        <p lang="${lang()==='ja'?'ja':'en'}">${tr(...scene.note)}</p>
        ${scene.links.map(([name,url])=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}
        <button type="button">${back()}</button>
      </aside></div>`;
    const q=s=>pane.querySelector(s),canvas=q('canvas'),c=canvas.getContext('2d',{alpha:false});
    if(!c){clear();done();return;}
    const pause=q('#jfPause'),infoButton=q('#jfInfo'),note=q('aside'),tools=q('.jfTools');
    const heading=q('.jfLabel'),caption=q('.jfCaption'),time=q('time'),progress=q('i');
    let elapsed=0, start=null, raf=0, paused=false, finished=false, line=-1, second=-1;
    let draw;
    function finish(){
      if(finished)return;
      finished=true;cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange',scheduleFrame);
      reduced.removeEventListener?.('change',reduce);
      clear();done();
    }
    function paint(){
      const p=elapsed/total;
      c.save();
      try{
        draw(c,elapsed,p);
        if(id==='tigris'){
          riverTitle(c,elapsed);
          heading.style.opacity=String(Math.min(1,Math.max(0,6.2-elapsed)));
        }
        const fade=Math.max(0,1-elapsed/.46,1-(total-elapsed)/.42);
        if(fade>0){c.globalAlpha=fade;c.fillStyle='#09151d';c.fillRect(0,0,960,540);}
      }finally{c.restore();}
      progress.style.transform='scaleX('+p+')';
      const next=Number(p>=.5);
      if(next!==line){line=next;caption.textContent=tr(...scene.lines[line]);}
      if(second!==Math.floor(elapsed)){second=Math.floor(elapsed);time.textContent=clock(second)+' / '+clock(total);}
    }
    function frame(now){
      if(finished)return;
      if(start===null)start=now-elapsed*1000;
      // Shader compilation on a cold start must not swallow a shot.
      if(now-start-elapsed*1000>120)start=now-(elapsed+.12)*1000;
      const next=(now-start)/1000;
      if(next>=total){finish();return;}
      // 24 fps ceiling, independent of display refresh and game simulation.
      if(Math.floor(next*24)>Math.floor(elapsed*24)){
        elapsed=next;
        try{paint();}catch(error){console.warn('Film playback',error);finish();return;}
      }
      raf=requestAnimationFrame(frame);
    }
    function scheduleFrame(){
      cancelAnimationFrame(raf);start=null;
      pause.textContent=paused?tr('再生','Play','Συνέχισον','Ⲃⲱⲕ ⲉⲧϩⲏ'):tr('一時停止','Pause','Στῆθι','Ⲁϩⲉⲣⲁⲧⲕ̄');
      if(!finished&&!paused&&!document.hidden&&note.hidden)raf=requestAnimationFrame(frame);
    }
    function reduce(){if(reduced.matches){paused=true;scheduleFrame();}}
    function hideNote(){
      note.hidden=true;tools.inert=false;focus(infoButton);scheduleFrame();
    }
    leave=()=>note.hidden?finish():hideNote();
    infoButton.onclick=()=>{
      note.hidden=false;tools.inert=true;note.scrollTop=0;focus(note.querySelector('button'));scheduleFrame();
    };
    note.querySelector('button').onclick=hideNote;
    pause.onclick=()=>{paused=!paused;scheduleFrame();};
    q('#jfRestart').onclick=()=>{elapsed=0;paused=false;paint();scheduleFrame();};
    q('.jfEnd').onclick=finish;
    document.addEventListener('visibilitychange',scheduleFrame);
    reduced.addEventListener?.('change',reduce);
    focus(pause);
    try{draw=renderer(id);paint();scheduleFrame();}
    catch(error){console.warn('Film unavailable',error);finish();}
  }
  function intro(options={}){
    if(pane||visible())return;
    // Quick start, continuing a save, and resuming a prologue page stay instant.
    if(!options.journey||state.prologuePage||reduced.matches){open(options);return;}
    stopCurrentSpeech();stopAmbientBgm();
    play('tigris',()=>open(options));
  }
  function harbour(){
    if(!journey||reduced.matches){close();return;}
    clearTimeout(timer);hush();window.REALISTIC_VOICE?.stop();
    shown.add('alexandria');
    play('alexandria',close);
  }
  function install(){
    const more=document.querySelector('#openingCover .mihrMore');
    if(more){
      const button=document.createElement('button');
      button.type='button';button.className='mihrOption';button.id='jfGallery';
      button.setAttribute('aria-haspopup','dialog');button.dataset.noI18n='';button.dataset.noFurigana='';
      const refresh=()=>{button.textContent='▷  '+title();};
      refresh();window.addEventListener('adda-lang-change',refresh);
      button.onclick=()=>gallery();more.append(button);
    }
    // Keep the existing zone chain, including redirects and refused entries.
    // Map travel switches to the field only after enterZone returns.
    const travel=window.enterZone;
    if(typeof travel!=='function')return;
    window.enterZone=function(zone,x,y,announce){
      const previous=state.zoneId,city=announce?getCurrentZone()?.cityNodeId:null;
      const result=travel.apply(this,arguments);
      const arrived=state.zoneId;
      const id=arrived==='alexandria_polis'?'alexandria':arrived==='palmyra_q_bel'?'palmyra':arrived;
      // All three approach roads also carry Palmyra's cityNodeId.
      // Count the road into town, but never a return from its own quarters.
      const approach=id==='palmyra'&&(city!=='palmyra'||
        ['route_syria','road_via_nova','v15_syrian_crossroads'].includes(previous));
      // Only the two outer doorways reveal the pronaos. Returning from
      // the hall of appearances is not a new discovery.
      const entrance=previous==='dendera_temple'&&arrived==='dendera_hall';
      // Piraeus west pier via Portus or east pier to Ephesus.
      // A return from a house or inn is not a fresh voyage.
      const sailing=previous==='w_piraeus'&&(arrived==='w_rome'||arrived==='w_ephesus');
      // Only the inbound Alexandrian sailing passes Akte in this shot.
      const landfall=arrived==='w_piraeus'&&(previous==='alexandria_polis'||previous==='alexandria');
      if(announce&&previous!==arrived&&(landfall||sailing||entrance||approach||
         (city!==id&&['alexandria','memphis','redsea_ship'].includes(id)))){
        queueMicrotask(()=>{
          if(pane||shown.has(id)||reduced.matches||state.zoneId!==arrived||
             state.currentTab!=='field'||fieldPaused()||document.hidden)return;
          shown.add(id);
          play(id,()=>{if(!fieldPaused())updateAmbientBgm();});
        });
      }
      return result;
    };
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
  return {intro,harbour,active:()=>!!pane,exit:()=>pane?leave?.():close()};
})();
