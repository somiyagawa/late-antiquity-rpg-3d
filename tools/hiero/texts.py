"""Hieroglyphic texts used on the temple walls, in Manuel de Codage. Sources for the royal names:
J. von Beckerath, Handbuch der aegyptischen Koenigsnamen (2nd ed. 1999), as collected with the
attestations (Lepsius, Denkmaeler; Kitchen, Ramesside Inscriptions; Calverley, Abydos) on pharaoh.se.
T = throne name (prenomen), E = birth name (nomen), H = Horus name (written in the palace-front frame on obelisks);
the Roman emperors have the title Autokrator in the first cartouche and their name in the second."""
KINGS = {
 # New Kingdom
 'seti1':      {'T': 'ra-C10A-mn', 'E': 'p:t-H-C7-i-i-N36:n', 'ja': 'セティ1世', 'src': 'Beckerath 19/2:T1 (Abydos king list 76); KRI I 25:6. Seth is the seated god (C7), as in the cartouches of the king'},
 'seti1_abydos': {'T': 'ra-C10A-mn', 'E': 'p:t-H-A43-V39-i-i-N36:n', 'ja': 'セティ1世（アビュドスの書き方）', 'src': 'Calverley, Temple of King Sethos I at Abydos I-IV'},
 'seti1_karnak': {'T': 'ra-C10A-mn', 'E': 'i-mn:n:U7-C7*i*i:n', 'ja': 'セティ1世（カルナク）', 'src': 'KRI I (Karnak, hypostyle hall, north wall)'},
 'ramesses2':  {'H': 'E1:D40-C10A-mr', 'T': 'ra-wsr-C10A-stp&n&ra', 'E': 'i-mn:n:N36-C2-ms-s-sw', 'ja': 'ラメセス2世', 'src': 'Beckerath 19/3:T9, E3'},
 'ramesses3':  {'T': 'ra-wsr-mAat-N36-i-mn:n', 'E': 'C2-ms-s-s-HqA-iwn', 'ja': 'ラメセス3世', 'src': 'Beckerath 20/2:T1, E1'},
 'amenhotep3': {'H': 'E1:D40-xa-m-C10A', 'T': 'ra:nb-mAat', 'E': 'i-mn:n:Htp-HqA-R19', 'ja': 'アメンヘテプ3世', 'src': 'Beckerath 18/9:T1, E1'},
 'thutmose1':  {'H': 'E1:D40-C10A-mr', 'T': 'ra:aA-xpr-kA', 'E': 'G26-ms-s', 'ja': 'トトメス1世', 'src': 'Beckerath 18/3 (Karnak, obelisk D); Urk. IV'},
 'hatshepsut': {'H': 'wsr-s-t-kA-kA-kA', 'T': 'ra-mAat-kA', 'E': 'i-mn:n-W9:t-F4:t-A51-Z2', 'f': 1, 'ja': 'ハトシェプスト', 'src': 'Beckerath 18/5:H, T, E; Urk. IV 356-357 (Karnak, standing obelisk, middle columns)'},
 'thutmose3':  {'H': 'E1:D40-xa:m-R19', 'T': 'ra:mn-xpr', 'E': 'G26-ms-nfr-xpr:Z2', 'ja': 'トトメス3世', 'src': 'Beckerath 18/6; Urk. IV 145'},
 'horemheb':   {'T': 'ra:Dsr-xpr:Z2-stp&n&ra', 'E': 'i-mn:n:U7-G5-n:Aa15:W3', 'ja': 'ホルエムヘブ', 'src': 'Beckerath 18/14:T1, E3'},
 'tutankhamun': {'T': 'ra-xpr-Z2:nb', 'E': 'i-mn:n-t*w*t-anx-HqA-iwn-Sma', 'ja': 'トゥトアンクアメン', 'src': 'Beckerath 18/12:T1, E2'},
 # Middle Kingdom
 'senusret1':  {'H': 'anx-ms-t-w', 'T': 'ra-xpr-kA', 'E': 'wsr-s-r:t-z:n', 'ja': 'センウセレト1世', 'src': 'Beckerath 12/2 (Heliopolis obelisk)'},
 'amenemhat3': {'T': 'ra:n-mAat', 'E': 'i-mn:n-m-HAt:t', 'ja': 'アメンエムハト3世', 'src': 'Beckerath 12/6:T1, E'},
 'amenemhat4': {'T': 'ra-U4:a-P8-w', 'E': 'i-mn:n-m-HAt:t', 'ja': 'アメンエムハト4世', 'src': 'Abydos king list 65'},
 # Late Period, Kush, Persians
 'taharqa':    {'T': 'ra-nfr-t:U15-x*w', 'E': 'N17:h-l:q', 'ja': 'タハルカ', 'src': 'Beckerath 25/6:T1, E1'},
 'amasis':     {'T': 'ra-W9-ib', 'E': 'N11-ms-zA-R24', 'ja': 'アマシス', 'src': 'Beckerath 26/5:T1, E4'},
 'darius1':    {'T': 'ra-s-t:t-w', 'E': 'N17:E23-wA-M8', 'ja': 'ダレイオス1世', 'src': 'Davies, Hibis III; Posener, Premiere domination perse 37'},
 'nectanebo1': {'T': 'ra-xpr-kA', 'E': 'n:x*t:D40-nb:f', 'ja': 'ネクタネボ1世', 'src': 'Beckerath 30/1:T; LD III 285a'},
 'nectanebo2': {'T': 'C2A\\*C9-s-nDm-ib:Z1-stp:n', 'E': 'D40-G5-W4-t:niwt', 'ja': 'ネクタネボ2世', 'src': 'Beckerath 30/3:T2 (LD III 287b: chosen of Hathor; the usual form, chosen of Onuris, needs a sign that is not in Unicode), E'},
 # Macedonians and Ptolemies
 'alexander':  {'T': 'C2-C12-stp:n:N36', 'E': 'A-l:k:z-i-n:d:r:z', 'ja': 'アレクサンドロス大王', 'src': 'Beckerath Arg./1:T1, E1'},
 'philip':     {'T': 'C2-C12-stp:n:N36', 'E': 'p:l-i-i-p:W-Aa18', 'ja': 'フィリッポス・アリダイオス', 'src': 'Beckerath Arg./2:T1, E1'},
 'ptolemy2':   {'T': 'ra-wsr-kA:Z1-i-mn:n:N36', 'E': 'p:t-wA-l:M-i-i-s', 'ja': 'プトレマイオス2世', 'src': 'Beckerath Ptol./2'},
 'ptolemy3':   {'E': 'p:t-wA-l:M-i-i-s-anx-D&(t:N16)-p:t-H-mr', 'ja': 'プトレマイオス3世', 'src': 'Beckerath Ptol./3:E (Karnak, propylon of Khonsu)'},
 'ptolemy4':   {'E': 'p:t-wA-l:M-i-i-s-anx-D&(t:N17)-st:t-mr', 'ja': 'プトレマイオス4世', 'src': 'Beckerath Ptol./4:E'},
 'ptolemy6':   {'T': 'nTr-pr:r:D54-nTr-F44:n-p:t-H-xpr:r-stp:n-C2-C12-ir:Aa11', 'E': 'p:t-wA-l:M-i-i-s-anx-D&(t:N17)-p:t-H-mr', 'ja': 'プトレマイオス6世', 'src': 'Beckerath Ptol./6:T1 (Kom Ombo), E'},
 'ptolemy8':   {'T': 'nTr-N8-nTr-F44:n-p:t-H-stp:n-ir:Aa11-C2-C12-sxm-anx', 'E': 'p:t-wA-l:M-i-i-s-anx-D&(t:N17)-p:t-H-mr-i-i', 'ja': 'プトレマイオス8世', 'src': 'Beckerath Ptol./8:T, E (Edfu)'},
 'ptolemy12':  {'E': 'p:t-wA-l:M-i-i-s-anx-D&(t:N17)-p:t-H-st-t*H8:N36', 'ja': 'プトレマイオス12世', 'src': 'Beckerath Ptol./12:E1; LD IV 49a'},
 'cleopatra7': {'E': 'q:l-i-wA-p-A-d:r-A-t:H8', 'ja': 'クレオパトラ7世', 'src': 'Beckerath Ptol./13:E; Brugsch, Thesaurus V 879', 'queen': 1},
 'caesarion':  {'T': 'p:t-wA-l:M-i-i-s-D&d-W*t:n:f-q-i-i-s-r:z', 'E': 'k-i-i-s-r:z-anx-D&(t:N17)-p:t-H-st-t*H8:N36', 'ja': 'プトレマイオス15世カエサリオン', 'src': 'Beckerath Ptol./13c:E5; Weill'},
 # Roman emperors
 'augustus':   {'T': 'A*W-t:q-r:t:r', 'E': 'q-i-i-z:r:z-anx-D&(t:N17)-p:t-H-st-t:H8-N36', 'ja': 'アウグストゥス', 'src': 'Beckerath Rom./1:T5, E13; LD IV 71a'},
 'tiberius':   {'T': 'A*W-t:q-r:t:r', 'E': 't:r-b-i-i-s-q-i-i-s-r:z-anx-D&(t:N17)-st-t:H8-p:t-H-N36', 'ja': 'ティベリウス', 'src': 'Beckerath Rom./2:E7; LD IV 74c'},
 'claudius':   {'T': 'A*W-t:q-r:t:r', 'E': 't:R7-l:z-k:r-w-d-i*i:z', 'ja': 'クラウディウス', 'src': 'Beckerath Rom./4:E1'},
 'domitian':   {'T': 'A*W-t:q-r:t:r', 'E': 't*W:M-i-i-t:nw-s', 'ja': 'ドミティアヌス', 'src': 'Beckerath Rom./11:E2'},
 'hadrian':    {'T': 'A*W-t:q-r:t:r', 'E': 'i-t:r-ir:n:z-anx-D&(t:N17)-st-t*H8:N36', 'ja': 'ハドリアヌス', 'src': 'Beckerath Rom./14:E6'},
 'valerian':   {'T': 'A*W-t:q-r:t:r', 'E': 'wA-y:r-r:i*i-n:z', 'ja': 'ウァレリアヌス', 'src': 'Mond & Myers, The Bucheum III pl. 45 (18)'},
 'blank':      {'T': '', 'E': '', 'ja': '空のままの王名枠', 'src': 'Dendera, Meroe: cartouches left empty'},
 'pharaoh':    {'T': 'pr:aA', 'E': 'pr:aA', 'ja': '「ファラオ」とだけ書く王名枠', 'src': 'Greco-Roman temples, passim'},
}
PH = {  # phrases
 'nswbit': '(sw:t)*(bit:t)', 'nbtawy': 'nb:tA:tA', 'zara': 'zA&ra', 'nbkhau': 'nb:xa:Z2', 'ntrnfr': 'nTr*nfr', 'nbirkhet': 'nb-ir:x*t',
 'dianx': 'di*anx', 'miraDt': 'mi*ra-D&(t:N17)', 'Dt': 'D&(t:N17)', 'dianxDdwas': 'di*anx-Dd*wAs',
 'protect': 'V17-anx-M16:f-nb-mi*ra-D&(t:N17)',
 'ddmdw': 'D:md-i*n', 'din': 'di:n-n:k',
 'gift1': 'anx*wAs:nb', 'gift2': 's*(n:b):nb', 'gift3': 'Aw-t:ib-nb', 'gift4': 'Dd*t:nb', 'gift5': 'n:xt-x*t:D40-nb',
 'gift6': 'tA:tA:tA-nb:Z2-N25:t*Z2-nb:t-Xr:r-S33*S33:k', 'gift7': 'q:n-n:t-D40-nb',
 'made': 'ir:n:f-m-mn:n-nw*nw*nw-f-n-i-t:f-f', 'irfdianx': 'ir:f-di*anx-D&(t:N17)',
 'made_f': 'ir:n:s-m-mn:n-nw*nw*nw-s-n-i-t:f-s', 'irsdianx': 'ir:s-di*anx-D&(t:N17)',
 # Heliopolis, obelisk of Senusret I (the same column on all four faces), after the Horus name: nsw-bity Kheperkare, nbty Ankh-mesut,
 # son of Ra Senusret, beloved of the Souls of Heliopolis, living for ever; Golden Horus Ankh-mesut, the good god Kheperkare;
 # first occasion of the sed festival; he made it, given life for ever. The wording is that of the monument; the grouping of the signs is ours.
 'helio_obelisk': '(sw:t)*(bit:t)-<ra-xpr-kA>-G16-anx-ms-t-w-zA&ra-<wsr-s-r:t-z:n>-G30-iwn-nw:niwt-mr-i-i-anx-D&(t:N17)-G8-anx-ms-t-w-nTr*nfr-<ra-xpr-kA>-zp-T8-O23:W3-ir:f-di*anx-D&(t:N17)',
 'cap_wine': 'H-n:k-D39-i-r:p-W21-n-i-t:f-f', 'cap_incense': 'ir:t-s-nTr-T:r-R7', 'cap_maat': 'H-n:k-D39-mAat-n-nb-mAat',
 'cap_adore': 'N14-A30-nTr-zp:Z1*Z1*Z1*Z1', 'cap_bread': 'r:D37-t-HD-n-i-t:f-f', 'cap_smite': 's-q:r-D40-wr:r-Z3-N25:t*Z2',
 'behdety': 'bH-d:t*niwt-nTr-aA-nb-p*t:pt',
 # the founding of a temple (Edfu, inner hall of columns): stretching the cord; giving the house to its lord
 'cap_cord': 'p:D-T9-V6', 'cap_house': 'r:D37-pr:Z1-n-nb:f',
 'htpdinsw': 'sw-t:Htp-di',
 'kadesh_date': 'M4-zp:t-Z1*Z1*Z1:Z1*Z1-N11:Z1*Z1*Z1-S-N35A-ra-ra-Z1*Z1*Z1:Z1*Z1*Z1:Z1*Z1*Z1-x:r-Hm-Z1-n-G5-E1:D40-mr-mAat',
}
GODS = {
 'amun':    {'t': 'i-mn:n-ra:Z1-nb-g*g*g-tA:tA-nb-p*t:pt', 'ja': 'アメン・ラー'},
 'amunking':{'t': 'i-mn:n-ra:Z1-sw-t:n-nTr*nTr*nTr-nb-p*t:pt', 'ja': 'アメン・ラー（神々の王）'},
 'mut':     {'t': 'mwt-t:H8-wr:r*t-nb:t-p*t:pt', 'ja': 'ムト'},
 'khonsu':  {'t': 'x:n-sw-w-m-R19-nfr-Htp:t*p', 'ja': 'コンス'},
 'rahorakhty': {'t': 'ra-G5-N27-N27-nTr-aA-nb-p*t:pt', 'ja': 'ラー・ホルアクティ'},
 'osiris':  {'t': 'st:ir-A40-xnt-n:t-imnt-t:tyw-nTr-aA-nb-Ab-b-Dw:niwt', 'ja': 'オシリス'},
 'isis':    {'t': 'st-t:H8-wr:r*t-mwt-nTr-nb:t-p*t:pt', 'ja': 'イシス'},
 'horus':   {'t': 'G5-zA-st-t:H8-zA-st:ir-A40', 'ja': 'ホルス'},
 'horusbehdety': {'t': 'G5-bH-d:t*niwt-nTr-aA-nb-p*t:pt', 'ja': 'ベフデトのホルス'},
 'hathor':  {'t': 'O10-nb:t-iwn-n:t*niwt-ir:t-ra:Z1-nb:t-p*t:pt', 'ja': 'デンデラの女主人ハトホル'},
 'ptah':    {'t': 'p:t-H-nb-mAat-sw-t:n-tA:tA-nfr-Hr:Z1', 'ja': 'プタハ'},
 'khnum':   {'t': 'Xnm-w-nTr-aA-nb-p*t:pt', 'ja': 'クヌム'},
 'neith':   {'t': 'n:t-R24-wr:r*t-mwt-nTr', 'ja': 'ネイト'},
 'sobek':   {'t': 's:b-k-I4-nb-nbw-t:niwt', 'ja': 'オンボスの主ソベク'},
 'sobekshedet': {'t': 's:b-k-I4-F30:d-t:niwt', 'ja': 'シェデトのソベク'},
 'haroeris': {'t': 'G5-wr:r-nb-nbw-t:niwt', 'ja': '大ホルス（ハロエリス）'},
 'thoth':   {'t': 'DHwty-nb-nTr-md:Z2', 'ja': 'トト'},
 'min':     {'t': 'R22:R12-E1-mwt:t*f', 'ja': 'ミン'},
 'montu':   {'t': 'mn:n-T-w-nb-R19-t:niwt', 'ja': 'モントゥ'},
 'atum':    {'t': 't-tm-m-nb-tA:tA-iwn-nw:niwt', 'ja': 'アトゥム'},
 'anubis':  {'t': 'i-n:p-w-tp-Dw:f-nb-tA-Dsr', 'ja': 'アヌビス'},
 'heryshef': {'t': 'Hr-S:f-sw-t:n-tA:tA', 'ja': 'ヘリシェフ'},
 'renenutet': {'t': 'r:n-n:t-I12-nb:t-p*t:pt', 'ja': 'レネヌテト'},
 'amunhibis': {'t': 'i-mn:n-nb-h-b-t:niwt-nTr-aA', 'ja': 'ヒビスの主アメン'},
 'amunnapata': {'t': 'i-mn:n-ra:Z1-nb-g*g*g-tA:tA-Hr:ib-Dw-wab', 'ja': '清い山に住むアメン・ラー'},
 'repit':   {'t': 'r:p-i-i-t:H8-ir:t-ra:Z1', 'ja': 'レピト'},
 'maat':    {'t': 'mAat-zA-t:ra:Z1', 'ja': 'マアト'},
 # Mandulis (Egyptian Mrwl), lord of Talmis (Trms): the name and the town spelt out sign by sign; the grouping is ours
 # Tutu of Kellis: great of strength, son of Neith
 'tutu':    {'t': 't-w-t-w-aA-F9*F9-zA-n:t-R24', 'ja': 'トゥトゥ（力の大いなる者、ネイトの息子）'},
 'mandulis': {'t': 'U7:r-w-l-nTr-aA-nb-t:r-m-s-niwt', 'ja': 'タルミスの主マンドゥリス（メルウル）'},
}
