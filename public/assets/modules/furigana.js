
/* V19: furigana. Every kanji word shown on screen gets its reading as ruby.
 * Readings come from kuromoji.js (Apache-2.0) with the IPADIC dictionary, embedded in this file as
 * <script data-kuromoji-dict> blocks, plus FURIGANA_OVERRIDES for words of this game that the
 * dictionary reads wrongly. The reading is drawn by CSS (rt::before{content:attr(data-r)}), so
 * element.textContent and innerText stay exactly the text the game wrote.
 * Text drawn into canvases (3D labels, 2D map) cannot carry ruby.
 */
const FURIGANA = (() => {
  'use strict';
  const KEY = 'adda_furigana';
  const KANJI = /[㐀-䶿一-鿿豈-﫿々〆ヶ]/;
  const KANJI_RUN = /[㐀-䶿一-鿿豈-﫿々〆ヶ]+/g;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION', 'SELECT', 'RUBY', 'RT', 'RP', 'TITLE', 'CANVAS', 'svg', 'SVG', 'CODE', 'PRE', 'NOSCRIPT', 'TEMPLATE']);
  // Words whose dictionary reading is wrong or missing in this game's sense. Surface -> hiragana.
  // A key may span several dictionary tokens; it is matched longest-first on the text before tokenising.
  const OVERRIDES = Object.assign(Object.create(null), {
    // counters and numbers (longer forms first-safe against shorter substring overrides)
    '同一人物': 'どういつじんぶつ', '同一視': 'どういつし', '同一': 'どういつ', '十一人': 'じゅういちにん', '十二人': 'じゅうににん', '二十一人': 'にじゅういちにん', '二十二人': 'にじゅうににん',
    '七十人訳': 'しちじゅうにんやく', '七十二人': 'しちじゅうににん', '一人': 'ひとり', '二人': 'ふたり', '四人': 'よにん', '1人撃破': 'ひとりげきは',
    '十八歳': 'じゅうはっさい', '二十歳': 'はたち', '三十歳': 'さんじゅっさい', '八十歳': 'はちじゅっさい',
    '一本': 'いっぽん', '八本': 'はっぽん', '四本柱': 'よんほんばしら', '一隻': 'いっせき', '一艘': 'いっそう', '一冊': 'いっさつ', '一石': 'いっせき', '一棟': 'いっとう', '一巻': 'いっかん', '一種': 'いっしゅ', '一区画': 'いっくかく',
    '一頭': 'いっとう', '一辺': 'いっぺん', '一節': 'いっせつ', '一歩': 'いっぽ', '一通': 'いっつう', '一晩': 'ひとばん', '一束': 'ひとたば', '一者': 'いっしゃ', '一言': 'ひとこと',
    '一世期': 'いっせいき', '一画面': 'いちがめん', '一画': 'いっかく', '一組': 'ひとくみ', '一袋': 'ひとふくろ', '一目': 'ひとめ', '一度目を': 'いちどめを',
    '今の一行': 'いまのいちぎょう', '短い一行': 'みじかいいちぎょう', '一行だけ': 'いちぎょうだけ', '一行ずつ': 'いちぎょうずつ', '一行を': 'いちぎょうを', '一行目': 'いちぎょうめ', '四行': 'よんぎょう', '何行': 'なんぎょう', '一行': 'いっこう',
    '二日': 'ふつか', '三日月': 'みかづき', '三日間': 'みっかかん', '三日': 'みっか', '数日': 'すうじつ', '二柱': 'ふたはしら', '三柱': 'みはしら', '八柱': 'やはしら',
    '二組': 'ふたくみ', '二通り': 'ふたとおり', '二房': 'ふたふさ', '二対': 'につい', '七対': 'ななつい', '三隅': 'みすみ', '三文字': 'さんもじ', '三百': 'さんびゃく', '六百': 'ろっぴゃく', '八百': 'はっぴゃく',
    '何百年': 'なんびゃくねん', '何千年': 'なんぜんねん', '何百': 'なんびゃく', '何千': 'なんぜん', '何本': 'なんぼん', '何語': 'なにご', '何月': 'なんがつ', '何往復': 'なんおうふく', '何スタディオン': 'なんすたでぃおん',
    '年頃': 'ねんごろ', '歩先': 'ほさき',
    '四周': 'ししゅう', '四大王国': 'しだいおうこく', '七位階': 'しちいかい', '三拍': 'さんぱく', '五拍子': 'ごびょうし', '六拍': 'ろっぱく', '十層': 'じゅっそう',
    '問目': 'もんめ', '問中': 'もんちゅう', '全問': 'ぜんもん', '十三都市': 'じゅうさんとし', '十三都': 'じゅうさんと',
    // repeated kanji
    '神々': 'かみがみ', '村々': 'むらむら', '町々': 'まちまち', '街々': 'まちまち', '星々': 'ほしぼし', '港々': 'みなとみなと', '人々': 'ひとびと', '日々': 'ひび',
    '様々': 'さまざま', '我々': 'われわれ', '国々': 'くにぐに', '島々': 'しまじま', '家々': 'いえいえ', '山々': 'やまやま', '時々': 'ときどき', '色々': 'いろいろ',
    '次々': 'つぎつぎ', '品々': 'しなじな', '代々': 'だいだい', '木々': 'きぎ', '数々': 'かずかず', '個々': 'ここ', '各々': 'おのおの', '徐々': 'じょじょ',
    '点々': 'てんてん', '転々': 'てんてん', '長々': 'ながなが', '方々': 'かたがた', '少々': 'しょうしょう', '堂々': 'どうどう', '年々': 'ねんねん',
    // architecture and archaeology
    '大列柱室': 'だいれっちゅうしつ', '列柱前室': 'れっちゅうぜんしつ', '列柱室': 'れっちゅうしつ', '大列柱廊': 'だいれっちゅうろう', '列柱廊': 'れっちゅうろう',
    '大列柱道路': 'だいれっちゅうどうろ', '大列柱通り': 'だいれっちゅうどおり', '列柱通り': 'れっちゅうどおり', '列柱': 'れっちゅう',
    '北側柱廊': 'きたがわちゅうろう', '南側柱廊': 'みなみがわちゅうろう', '東側柱廊': 'ひがしがわちゅうろう', '西側柱廊': 'にしがわちゅうろう', '支廊': 'しろう', '側廊': 'そくろう', '側列': 'そくれつ',
    '神殿前室': 'しんでんぜんしつ', '前室': 'ぜんしつ', '主室': 'しゅしつ', '神室': 'しんしつ', '小部屋': 'こべや', '荷物部屋': 'にもつべや', '館内': 'かんない', '空家': 'あきや',
    '至聖所': 'しせいじょ', '聖所': 'せいじょ', '神託所': 'しんたくじょ', '託宣所': 'たくせんじょ', '集会所': 'しゅうかいじょ', '休憩所': 'きゅうけいじょ', '避難所': 'ひなんじょ',
    '大神殿': 'だいしんでん', '生誕殿': 'せいたんでん', '葬祭殿': 'そうさいでん', '河岸神殿': 'かがんしんでん', '身廊': 'しんろう', '壁龕': 'へきがん', '地下墓所': 'ちかぼしょ', '墓所': 'ぼしょ', '墓室': 'ぼしつ', '墓廟': 'ぼびょう', '王墓': 'おうぼ',
    '塔門前': 'とうもんまえ', '冷浴室': 'れいよくしつ', '冷浴': 'れいよく', '格間': 'ごうま', '高窓': 'たかまど', '小窓': 'こまど', '小砦': 'ことりで',
    '斜路': 'しゃろ', '斜行': 'しゃこう', '灯室': 'とうしつ', '堤道': 'ていどう', '土手道': 'どてみち', '長辺': 'ちょうへん', '短辺': 'たんぺん', '四辺': 'しへん', '全幅': 'ぜんぷく', '外径': 'がいけい',
    '立面': 'りつめん', '頂部': 'ちょうぶ', '囲郭形': 'いかくけい', '囲郭': 'いかく', '囲壁内': 'いへきない', '囲壁': 'いへき', '市壁': 'しへき', '神域壁': 'しんいきへき', '石造壁': 'せきぞうへき', '両壁': 'りょうへき', '壁体': 'へきたい',
    '南西壁': 'なんせいへき', '北西壁': 'ほくせいへき', '北東壁': 'ほくとうへき', '南東壁': 'なんとうへき',
    '西壁': 'せいへき', '東壁': 'とうへき', '北壁': 'ほくへき', '南壁': 'なんぺき',
    '西側面': 'にしそくめん', '西面': 'せいめん', '柱面': 'ちゅうめん', '柱上': 'ちゅうじょう', '石面': 'せきめん',
    '奥壁': 'おくへき', '岩壁': 'がんぺき', '盲壁': 'もうへき', '盲アーケード': 'もうあーけーど', '土壁': 'つちかべ', '土塁': 'どるい', '土堤': 'どてい', '盛土': 'もりど', '土造り': 'つちづくり', '胸壁付き': 'きょうへきづき',
    '西縁': 'せいえん', '東縁': 'とうえん', '南縁': 'なんえん', '北翼': 'ほくよく', '南翼': 'なんよく',
    '北東端': 'ほくとうたん', '北西端': 'ほくせいたん', '南東端': 'なんとうたん', '南西端': 'なんせいたん', '東端': 'とうたん',
    '側柱': 'そくちゅう', '柱列': 'ちゅうれつ', '柱脚': 'ちゅうきゃく', '柱間': 'はしらま', '柱頭': 'ちゅうとう', '柱身': 'ちゅうしん', '周柱式': 'しゅうちゅうしき', '塔身': 'とうしん', '記念柱': 'きねんちゅう',
    '大円柱': 'だいえんちゅう', '南門': 'なんもん', '出口': 'でぐち', '街区': 'がいく', '細街路': 'さいがいろ',
    '壁棚': 'かべだな', '木棚': 'きだな', '保管棚': 'ほかんだな', '岩棚': 'いわだな', '石灰棚': 'せっかいだな', '穀物倉': 'こくもつぐら', '作業小屋': 'さぎょうごや', '鳩小屋': 'はとごや',
    '土器片': 'どきへん', '石片': 'せきへん', '鏡片': 'きょうへん', '器片': 'きへん', '器形': 'きけい', '巨石': 'きょせき', '巨像': 'きょぞう', '原高': 'げんこう', '復元高さ': 'ふくげんたかさ', '復元高': 'ふくげんこう', '残存高': 'ざんそんこう', '層高': 'そうこう',
    '化粧石': 'けしょういし', '板石': 'いたいし', '一枚石': 'いちまいいし', '屋根石': 'やねいし', '楣石': 'まぐさいし', '色石': 'いろいし', '石敷参道': 'いしじきさんどう', '石敷き': 'いしじき', '石敷': 'いしじき',
    '獅子頭形石樋': 'ししとうがたいしどい', '石樋': 'いしどい', '石積み': 'いしづみ', '石切り場': 'いしきりば', '石切り': 'いしきり', '石工': 'いしく', '屋根瓦': 'やねがわら', '排水溝': 'はいすいこう', '排水口': 'はいすいこう',
    '頭像': 'とうぞう', '原像': 'げんぞう', '模刻': 'もこく', '仏陀立像': 'ぶっだりゅうぞう', '仏立像': 'ぶつりゅうぞう', '仏陀': 'ぶっだ', '遺存体': 'いぞんたい', '遺存': 'いぞん', '建築相': 'けんちくそう', '岩刻': 'がんこく', '遺丘': 'いきゅう', '遺例': 'いれい', '口縁': 'こうえん', '量塊': 'りょうかい', '碑面': 'ひめん',
    '墓制': 'ぼせい', '廟前': 'びょうぜん', '奉納祠': 'ほうのうし', '北麓': 'ほくろく', '南麓': 'なんろく', '箱舟': 'はこぶね', '魚文様': 'うおもんよう', '植物文様': 'しょくぶつもんよう', '植物文': 'しょくぶつもん', '花綱': 'はなづな',
    '日干し煉瓦造り': 'ひぼしれんがづくり', '日干し煉瓦': 'ひぼしれんが', '日干煉瓦': 'ひぼしれんが', '日乾煉瓦': 'ひぼしれんが', '煉瓦造り': 'れんがづくり', '煉瓦造': 'れんがぞう',
    '半円形': 'はんえんけい', '八角形': 'はっかくけい', '円筒形': 'えんとうけい', '円錐形': 'えんすいけい', '楕円形': 'だえんけい', '立体形': 'りったいけい', '外円': 'がいえん', '方位角': 'ほういかく',
    '模式': 'もしき', '基図': 'きず', '空撮': 'くうさつ', '原写真': 'げんしゃしん', '原資料': 'げんしりょう', '未読図版': 'みどくずはん', '有孔虫': 'ゆうこうちゅう', '水硬性': 'すいこうせい', '大扉': 'おおとびら', '木の柵': 'きのさく',
    '大理石彫刻': 'だいりせきちょうこく', '石彫刻': 'せきちょうこく', '石彫': 'せきちょう', '塗膜': 'とまく', '塗色': 'としょく', '彩度': 'さいど', '黄地': 'きじ', '黄褐色': 'おうかっしょく', '下描き': 'したがき', '縦線': 'たてせん', '横線': 'よこせん',
    // places, directions and water
    '死海': 'しかい', '紅海交易港': 'こうかいこうえきこう', '紅海港': 'こうかいこう', '紅海岸': 'こうかいがん', '紅海': 'こうかい', '黒海岸': 'こっかいがん',
    '潟湖港': 'せきここう', '潟湖': 'せきこ', '塩湖': 'えんこ', '湖港': 'ここう', '内港': 'ないこう', '河口港': 'かこうこう', '輸出港': 'ゆしゅつこう', '円形港': 'えんけいこう', '両港': 'りょうこう', '湾奥': 'わんおう',
    '交易港': 'こうえきこう', '特定港': 'とくていこう', '古代港町': 'こだいみなとまち', '古代港': 'こだいこう', '大港': 'だいこう', '港町': 'みなとまち', '外海': 'がいかい',
    '海岸線': 'かいがんせん', '岸線': 'がんせん', '珊瑚礁台地': 'さんごしょうだいち', '礁台上': 'しょうだいじょう', '礁台': 'しょうだい',
    '河道': 'かどう', '古河道': 'こかどう', '流路': 'りゅうろ', '河谷': 'かこく', '河岸段丘': 'かがんだんきゅう', '氾濫原': 'はんらんげん', '両岸': 'りょうがん', '川向こう': 'かわむこう', 'ハーサ川東側': 'はーさがわひがしがわ', '地下水': 'ちかすい',
    '王都': 'おうと', '郡都': 'ぐんと', '生地': 'せいち', '東帰': 'とうき', '島外': 'とうがい', '峠道': 'とうげみち', '古道': 'こどう', '山道': 'やまみち', '砂利道': 'じゃりみち', '空地': 'あきち', '丘上': 'きゅうじょう', '丘状': 'きゅうじょう', '聖山': 'せいざん', '港景': 'こうけい',
    '小橋': 'こばし', '船着場': 'ふなつきば', '舟着き場': 'ふなつきば', '水場': 'みずば', '荷置場': 'におきば', '置場': 'おきば', '荷役場': 'にやくば', '里程標': 'りていひょう', '灌漑': 'かんがい', '植栽': 'しょくさい',
    '金角湾': 'きんかくわん', '南アラビア': 'みなみあらびあ', '上下エジプト': 'かみしもえじぷと', '上エジプト': 'かみえじぷと', '下エジプト': 'しもえじぷと', '中エジプト': 'ちゅうえじぷと', '上ヌビア': 'かみぬびあ', '下ヌビア': 'しもぬびあ', '上メソポタミア': 'かみめそぽたみあ', '下メソポタミア': 'しもめそぽたみあ', '古物市場': 'こぶつしじょう', '市場': 'いちば',
    '右奥手前': 'みぎおくてまえ', '右上': 'みぎうえ', '右下': 'みぎした', '左上': 'ひだりうえ', '左下': 'ひだりした', '一段下の': 'いちだんしたの', '一段下に': 'いちだんしたに', '上方': 'じょうほう', 'いちばん下': 'いちばんした', '下手': 'しもて',
    // ships and crafts
    '横帆': 'おうはん', '帆布': 'はんぷ', '帆装': 'はんそう', '主檣': 'しゅしょう', '絞帆環': 'こうはんかん', '絞帆': 'こうはん', '横桁': 'よこげた', '舟体': 'しゅうたい', '舟頭': 'せんどう', '船数': 'せんすう',
    '葦舟': 'あしぶね', '籠舟': 'かごぶね', '櫂舟': 'かいぶね', '川舟': 'かわぶね', '小船': 'こぶね', '葦筆': 'あしふで', '油灯': 'ゆとう', '昼光': 'ちゅうこう', '夕光': 'ゆうかげ', '窯滓': 'ようさい', '鉄滓': 'てっさい', '小壺': 'こつぼ', '小枝': 'こえだ', '大荷物': 'おおにもつ', '果物': 'くだもの',
    '緑釉': 'りょくゆう', '釉薬': 'ゆうやく', '融剤': 'ゆうざい', '墨壺': 'すみつぼ', '尖筆': 'せんぴつ', '書字板': 'しょじばん', '書板': 'しょばん', '蝋板': 'ろうばん',
    '木板': 'もくばん', '青銅板': 'せいどうばん', '青銅貨': 'せいどうか', '書名札': 'しょめいふだ', '撥弦': 'はつげん', '打弦風': 'だげんふう', '打弦': 'だげん', '打音': 'だおん',
    '紙葉': 'しよう', '写本葉': 'しゃほんよう', '各葉': 'かくよう', '陶片文書': 'とうへんぶんしょ', '封泥': 'ふうでい', '赤色珪岩': 'せきしょくけいがん', '珪岩': 'けいがん', '斑岩': 'はんがん', '硬砂岩': 'こうさがん', '砂岩': 'さがん', '花崗閃緑岩': 'かこうせんりょくがん',
    '石灰華': 'せっかいか', '細砂': 'さいさ', '細粒': 'さいりゅう', '穀粒': 'こくりゅう', '魚醤': 'ぎょしょう', '甘松': 'かんしょう', '風選': 'ふうせん', '織布': 'しょくふ', '亜麻布': 'あまぬの', '麻布': 'あさぬの', '水甕': 'みずがめ', '荷甕': 'にがめ', '木棺': 'もっかん', '大盾': 'おおだて',
    '二重冠': 'にじゅうかん', '赤冠': 'せきかん', '白冠': 'はくかん', '暗褐色': 'あんかっしょく', '帯冠': 'たいかん', '色面': 'しきめん', '琥珀色': 'こはくいろ', '標章': 'ひょうしょう', '木梁': 'きばり', '大机': 'おおづくえ',
    // people and religion
    '案内人': 'あんないにん', '受取人': 'うけとりにん', '公証人': 'こうしょうにん', '荷役人': 'にやくにん', '管理人': 'かんりにん', '差配人': 'さはいにん', '立会人': 'たちあいにん',
    '街人': 'まちびと', '隠修士': 'いんしゅうし', '在家': 'ざいけ', '宗師': 'そうし', '神官家': 'しんかんけ', '王母': 'おうぼ', '名代': 'みょうだい', '弓兵': 'きゅうへい', '大勢': 'おおぜい',
    '司教': 'しきょう', '他宗教': 'たしゅうきょう', '宗教家': 'しゅうきょうか', '宗教間': 'しゅうきょうかん', '宗教': 'しゅうきょう', '公会議': 'こうかいぎ', '律法': 'りっぽう', '捕囚': 'ほしゅう',
    '棄教者': 'ききょうしゃ', '棄教': 'ききょう', '離教': 'りきょう', '貢納': 'こうのう', '供犠令': 'くぎれい', '供犠': 'くぎ', '供物台': 'くもつだい', '供物': 'くもつ', '献香': 'けんこう', '献酒': 'けんしゅ', '祭宴': 'さいえん', '祭列': 'さいれつ',
    '聖舟': 'せいしゅう', '聖石': 'せいせき', '聖鳥': 'せいちょう', '聖牛': 'せいぎゅう', '出エジプト': 'しゅつえじぷと', '籠城': 'ろうじょう', '念話': 'ねんわ', '護符': 'ごふ', '光粒子': 'こうりゅうし',
    '蛇神': 'じゃしん', '神名': 'しんめい', '神的': 'しんてき', '渇愛': 'かつあい', '四聖諦': 'ししょうたい', '按手': 'あんしゅ', '冒瀆': 'ぼうとく', '師母': 'しぼ', '原父': 'げんぷ',
    '勅令': 'ちょくれい', '四帝': 'してい', '四分統治': 'しぶんとうち', '降伏': 'こうふく', '生没年': 'せいぼつねん', '没地': 'ぼっち', '年賜金': 'ねんしきん',
    '大鴉': 'おおがらす', '牡羊': 'おひつじ', '牡牛': 'おうし', '雄牛': 'おうし', '牝牛': 'めうし', '雌獅子': 'めじし', '前脚': 'まえあし', '右腕': 'みぎうで', '羊角': 'ようかく', '犀角': 'さいかく',
    // words, books and context phrases
    '縮約': 'しゅくやく', '筆録': 'ひつろく', '奇事集': 'きじしゅう', '巻序': 'かんじょ', '最終巻': 'さいしゅうかん', '共観福音書': 'きょうかんふくいんしょ', '行目': 'ぎょうめ',
    '初読': 'しょどく', '既読': 'きどく', '異読': 'いどく', '速読': 'そくどく', '未習': 'みしゅう', '音写': 'おんしゃ', '音価': 'おんか', '諸訳': 'しょやく', '現在形': 'げんざいけい', '年代付き': 'ねんだいづき',
    '誤答肢': 'ごとうし', '併載': 'へいさい', '同梱': 'どうこん', '世間話': 'せけんばなし', '言づて': 'ことづて', '振り仮名': 'ふりがな',
    '台詞': 'せりふ', '論勢': 'ろんせい', '章立て': 'しょうだて', '対照表': 'たいしょうひょう', '関税表': 'かんぜいひょう', '税表': 'ぜいひょう',
    '伝ヒッポリュトス': 'でんひっぽりゅとす', '帝国中': 'ていこくじゅう', '中ごろ': 'なかごろ', '正しく': 'ただしく', '集った': 'つどった', '癒やす': 'いやす', '信心深い': 'しんじんぶかい', '読書好き': 'どくしょずき',
    '角に縁取': 'かどにふちど', '縁取': 'ふちど', '花崗岩の角': 'かこうがんのかど', '最後の角': 'さいごのかど', '牝牛の角': 'めうしのつの', '犀の角': 'さいのつの',
    '空の祠': 'からのほこら', '空の籠': 'からのかご', '箱が空': 'はこがから', '袋は空': 'ぶくろはから', '（空）': '（から）', '手が空く': 'てがあく',
    '日の光': 'ひのひかり', '実に閉じ': 'みにとじ', '朝ごとに': 'あさごとに', 'を頭に': 'をかしらに',
    '市の日': 'いちのひ', '市の方': 'いちのほう', '市はどちら': 'いちはどちら', '市の立つ': 'いちのたつ', '市から市へ': 'いちからいちへ',
    '任された方': 'まかされたかた', '遣わされる方': 'つかわされるかた', '究めた方': 'きわめたかた', '祀られた方': 'まつられたかた', '亡くなった方': 'なくなったかた', '偉い方': 'えらいかた', '告げられる方': 'つげられるかた',
    '離心円': 'りしんえん', '高品質': 'こうひんしつ', '多時期': 'たじき', '現生種': 'げんせいしゅ', '被写界深度': 'ひしゃかいしんど', '錬金': 'れんきん',
    '調査印': 'ちょうさいん', '中王国': 'ちゅうおうこく', '火壇': 'かだん', '一日中': 'いちにちじゅう', '旅の方': 'たびのかた', '来た方': 'きたかた', '上手な': 'じょうずな', '上手になり': 'じょうずになり', '上手': 'かみて',
    '発見済': 'はっけんずみ', '収集済': 'しゅうしゅうずみ', '長押し': 'ながおし'
  }, window.FURIGANA_OVERRIDES || {});
  // A kanji right after a katakana name is read in its on-reading: プトレマイオス朝, エリュトゥラー海, アウグストゥス帝.
  const AFTER_NAME = {'朝': 'ちょう', '海': 'かい', '湖': 'こ', '港': 'こう', '帝': 'てい', '島': 'とう', '山': 'さん', '神': 'しん', '城': 'じょう', '宮': 'きゅう', '峡': 'きょう', '門': 'もん', '州': 'しゅう', '派': 'は', '族': 'ぞく', '家': 'け', '湾': 'わん', '谷': 'だに', '貨': 'か', '窟': 'くつ', '星': 'せい'};
  // Readings the dictionary prefers that this game never means.
  const TOKEN_FIX = {'聖': 'せい', '帝': 'てい', '陶': 'とう', '甕': 'かめ', '梁': 'はり', '札': 'ふだ', '礫': 'れき', '錘': 'おもり', '蓮': 'はす'};
  // Fallback readings for rare kanji missing from IPADIC (never overrides known compounds).
  const UNKNOWN_FALLBACK = {'貨': 'か', '鑿': 'のみ', '礁': 'しょう', '択': 'たく', '窟': 'くつ', '銛': 'もり', '椅': 'い', '珪': 'けい', '楣': 'まぐさ', '支': 'し', '径': 'けい', '献': 'けん'};
  // 'kanji|dictionary reading' -> reading, given (before, after, ctx) where ctx = {prevPos, prevWindow}.
  const HIRA_END = /[ぁ-ゖ]$/;
  const CONTEXT_FIX = {
    '手|しゅ': () => 'て',
    '後|こう': (prev, after) => /^[0-9０-９]+(?:年|世紀|〜|～|[-–])/.test(after) ? 'ご' : 'あと',
    '後|ご': (prev, after) => {
      if (/^[0-9０-９]/.test(after) || /紀元$/.test(prev) || /[一-鿿0-9０-９]$/.test(prev)) return 'ご';
      if (/その$/.test(prev)) return /^を追/.test(after) ? 'あと' : 'ご';
      if (/(?:より|よりも|すぐ|ほど)$/.test(prev) || /^(?:から|になって)/.test(after)) return 'あと';
      if (/^[のに]/.test(after)) return 'のち';
      return 'ご';
    },
    '後|のち': (prev, after) => /^[0-9０-９]+(?:年|世紀|〜|～|[-–])/.test(after) ? 'ご' : 'のち',
    '後|あと': (prev, after) => /^[0-9０-９]+(?:年|世紀|〜|～|[-–])/.test(after) ? 'ご' : 'あと',
    '前|まえ': (prev, after) => /^[0-9０-９]+(?:年|世紀|〜|～|[-–])/.test(after) ? 'ぜん' : 'まえ',
    '金|きむ': () => 'きん',
    '主|あるじ': () => 'しゅ',
    '行|くだり': () => 'ぎょう',
    '行|こう': prev => /た$/.test(prev) ? 'ぎょう' : 'こう',
    '行|おこな': (prev, after) => /^っ/.test(after) && /[でがへに「]$/.test(prev) ? 'い' : 'おこな',
    '場|じょう': prev => HIRA_END.test(prev) ? 'ば' : 'じょう',
    '間|ま': (prev, after, ctx) => {
      if (/^(?:をおいて|を置|を残|に合|もない)/.test(after)) return 'ま';
      if (/の$/.test(prev)) return 'あいだ';
      if ((ctx.prevPos === '動詞' || ctx.prevPos === '助動詞') && !/て$/.test(prev)) return 'あいだ';
      return 'ま';
    },
    '語|かたり': () => 'ご',
    '解|ほぐ': () => 'かい',
    '降|ふ': (prev, after, ctx) => /雨/.test(ctx.prevWindow) ? 'ふ' : 'くだ',
    '土|ど': () => 'つち',
    '訳|わけ': () => 'やく',
    '縁|えん': () => 'ふち',
    '端|はじ': () => 'はし',
    '端|はした': () => 'はし',
    '都|と': () => 'みやこ',
    '表|ひょう': (prev, after) => !/[一-鿿]$/.test(prev) && /^[のはに]/.test(after) ? 'おもて' : 'ひょう',
    '命|いのち': (prev, after) => /の$/.test(prev) && /^(?:で|により|によって|を受)/.test(after) ? 'めい' : 'いのち',
    '出|いずる': () => 'で',
    '出|しゅつ': (prev, after) => (/で$/.test(prev) && /^を待/.test(after)) || (/の$/.test(prev) && /^(?:だっ|で)/.test(after)) ? 'で' : 'しゅつ',
    '産|む': () => 'さん',
    '割|われ': () => 'わ',
    '並|な': (prev, after) => /^べ/.test(after) ? 'なら' : 'な',
    '全|ちょん': () => 'ぜん',
    '章|あきら': () => 'しょう',
    '君|くん': () => 'きみ',
    '室|むろ': () => 'しつ',
    '殿|しんがり': () => 'でん',
    '帳|とばり': () => 'ちょう',
    '仕|つかまつ': () => 'し',
    '罰|ばち': () => 'ばつ',
    '切|せつ': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'きり' : 'せつ',
    '家|か': prev => /の$/.test(prev) ? 'いえ' : 'か',
    '店|てん': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'みせ' : 'てん',
    '通|どおり': prev => /[0-9０-９｝}\]]$/.test(prev) ? 'つう' : 'どおり',
    '下|もと': (prev, after, ctx) => /(?:天|太陽|支配|管理|庇護|指導|命令|名|法)の$/.test(ctx.prevWindow) ? 'もと' : 'した',
    '民|みん': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'たみ' : 'みん',
    '浄|きよし': (prev, after) => /^め/.test(after) ? 'きよ' : 'きよし',
    '学|まなぶ': (prev, after) => /^び/.test(after) ? 'まな' : 'まなぶ',
    '他|た': (prev, after) => /^の/.test(after) ? 'ほか' : 'た',
    '橋|きょう': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'はし' : 'きょう',
    '谷|や': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'たに' : 'や',
    '獣|しし': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'けもの' : 'しし',
    '環|たまき': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'わ' : 'たまき',
    '杯|はい': (prev, after) => !/[一-鿿0-9０-９]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'さかずき' : 'はい',
    '辺|あたり': prev => /方の$/.test(prev) ? 'へん' : 'あたり',
    '甘|うま': (prev, after) => /^かっ/.test(after) ? 'あま' : 'うま',
    '称|とな': (prev, after) => /^え/.test(after) ? 'たた' : 'とな',
    '臭|くさ': (prev, after) => /^い[はがもをにで]/.test(after) ? 'にお' : 'くさ',
    '対|たい': prev => /[0-9０-９一二三四五六七八九十]$/.test(prev) ? 'つい' : 'たい',
    '魚|うお': (prev, after) => !/[一-鿿]$/.test(prev) && !/^[一-鿿]/.test(after) ? 'さかな' : 'うお',
    '節|ふし': () => 'せつ',
    '摘|つま': (prev, after) => /(?:ぶどう|オリーブ)$/.test(prev) && /^み/.test(after) ? 'つ' : 'つま',
    '柱|ばしら': prev => /[0-9０-９]$/.test(prev) ? 'ちゅう' : 'ばしら',
    // Normalize obsolete historical kana output by IPADIC
    '預|あづ': () => 'あず',
    '授|さづ': () => 'さず',
    '図形|づけい': () => 'ずけい'
  };
  let tokenizer = null, loading = false, enabled = readPref(), observer = null;
  const cache = new Map();
  const pending = new Map();
  let timer = 0;

  function readPref() { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } }
  function writePref(on) { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* per-viewer setting only */ } }
  const hira = s => String(s || '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

  // Split one token into [text, reading|null] pieces so that okurigana stay outside the ruby.
  function align(surface, reading) {
    if (!reading || !KANJI.test(surface)) return [[surface, null]];
    const parts = surface.split(/([㐀-䶿一-鿿豈-﫿々〆ヶ]+)/).filter(Boolean);
    if (parts.length === 1) return [[surface, reading]];
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('^' + parts.map(p => KANJI.test(p) ? '(.+?)' : esc(hira(p))).join('') + '$');
    const m = re.exec(reading);
    if (!m) return [[surface, reading]];
    let g = 1;
    return parts.map(p => KANJI.test(p) ? [p, m[g++]] : [p, null]);
  }

  const overrideKeys = () => Object.keys(OVERRIDES).sort((a, b) => b.length - a.length);
  let overrideRe = null;
  function overridePattern() {
    if (overrideRe === null) {
      const keys = overrideKeys();
      overrideRe = keys.length ? new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g') : false;
    }
    return overrideRe;
  }

  // text -> [[piece, reading|null], ...]
  function pieces(text) {
    if (cache.has(text)) return cache.get(text);
    const out = [];
    const re = overridePattern();
    let last = 0;
    const plain = (s, startOffset) => {
      if (!s) return;
      if (!KANJI.test(s)) { out.push([s, null]); return; }
      let prev = out.length ? out[out.length - 1][0] : '';
      let prevPos = '';
      let offset = startOffset;
      const toks = tokenizer.tokenize(s);
      for (let i = 0; i < toks.length; i++) {
        const t = toks[i];
        const surface = t.surface_form;
        const tokEnd = offset + surface.length;
        if (!KANJI.test(surface)) {
          out.push([surface, null]);
          prev = surface; prevPos = t.pos || ''; offset = tokEnd;
          continue;
        }
        const prevWindow = text.slice(Math.max(0, offset - 14), offset);
        const after = text.slice(tokEnd, Math.min(text.length, tokEnd + 16));
        let r = t.reading && t.reading !== '*' ? hira(t.reading) : null;
        if (/[ァ-ヺー]$/.test(prev) && AFTER_NAME[surface]) r = AFTER_NAME[surface];
        else if (TOKEN_FIX[surface]) r = TOKEN_FIX[surface];
        else if (surface === '問' && (/[0-9０-９一二三四五六七八九十何全各第\/]\s*$/.test(prevWindow) || /(?:正解|目標)\s*$/.test(prevWindow) || /^(?:正解|正答|目|中|を復習|に正答)/.test(after))) r = 'もん';
        else if (surface === '月' && r === 'つき' && /[0-9０-９一二三四五六七八九十]\s*$/.test(prevWindow)) r = 'がつ';
        else if (!r && UNKNOWN_FALLBACK[surface]) r = UNKNOWN_FALLBACK[surface];
        // Unknown words get no guessed reading; a reading must be kana only (never '々').
        if (r && !/^[ぁ-ゖー]+$/.test(r)) r = null;
        const before = prev;
        const ctx = {prevPos, prevWindow};
        const aligned = align(surface, r);
        let piecePos = offset;
        for (const [p, pr] of aligned) {
          const pieceBefore = piecePos > offset ? text.slice(offset, piecePos) : before;
          const pieceAfter = text.slice(piecePos + p.length, Math.min(text.length, piecePos + p.length + 16));
          const fix = pr && CONTEXT_FIX[p + '|' + pr];
          out.push([p, fix ? fix(pieceBefore, pieceAfter, ctx) : pr]);
          piecePos += p.length;
        }
        prev = surface; prevPos = t.pos || ''; offset = tokEnd;
      }
    };
    if (re) {
      re.lastIndex = 0; let m;
      while ((m = re.exec(text))) {
        plain(text.slice(last, m.index), last);
        out.push(...align(m[0], OVERRIDES[m[0]]));
        last = m.index + m[0].length;
      }
    }
    plain(text.slice(last), last);
    if (cache.size > 4000) cache.clear();
    cache.set(text, out);
    return out;
  }

  function skipped(el) {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (SKIP.has(e.tagName) || e.isContentEditable) return true;
      // Screen-reader-only regions keep plain text; visible live regions (notes, status lines) get ruby.
      if (e.hasAttribute && (e.hasAttribute('data-no-furigana') || /(^|\s)(srOnly|conversationSR|landmarkVisuallyHidden|visuallyHidden|sr-only)(\s|$)/.test(e.className || ''))) return true;
    }
    return false;
  }

  function rubyFor(text) {
    const ps = pieces(text);
    if (!ps.some(p => p[1])) return null;
    const frag = document.createDocumentFragment();
    let buf = '';
    for (const [p, r] of ps) {
      if (!r) { buf += p; continue; }
      if (buf) { frag.appendChild(document.createTextNode(buf)); buf = ''; }
      const ruby = document.createElement('ruby'); ruby.className = 'furi';
      ruby.appendChild(document.createTextNode(p));
      const rt = document.createElement('rt'); rt.setAttribute('data-r', r); rt.setAttribute('aria-hidden', 'true'); ruby.appendChild(rt);
      frag.appendChild(ruby);
    }
    if (buf) frag.appendChild(document.createTextNode(buf));
    return frag;
  }

  function annotate(root) {
    if (!enabled || !root) return;
    if (!tokenizer) { start(); return; }   // readings appear once the dictionary has loaded
    if (typeof I18N !== 'undefined' && I18N.lang && I18N.lang() !== 'ja') return;   // non-Japanese display: no ruby
    const nodes = [];
    if (root.nodeType === 3) { if (root.parentElement && !skipped(root.parentElement)) nodes.push(root); }
    else {
      if (root.nodeType !== 1 && root.nodeType !== 11) return;
      if (root.nodeType === 1 && skipped(root)) return;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => KANJI.test(n.nodeValue) && n.parentElement && !SKIP.has(n.parentElement.tagName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
      let n; while ((n = w.nextNode())) nodes.push(n);
    }
    for (const n of nodes) {
      if (!n.parentNode || !KANJI.test(n.nodeValue) || skipped(n.parentElement)) continue;
      const frag = rubyFor(n.nodeValue);
      if (frag) n.parentNode.replaceChild(frag, n);
    }
  }

  function strip(root = document.body) {
    if (root === document.body) {
      pending.clear();
      if (timer) { clearTimeout(timer); timer = 0; }
    }
    for (const r of [...root.querySelectorAll('ruby.furi')]) {
      const parent = r.parentNode; if (!parent) continue;
      let base = '';
      for (const c of r.childNodes) if (c.nodeType === 3) base += c.nodeValue;
      parent.replaceChild(document.createTextNode(base), r);
      parent.normalize();
    }
  }

  // Typewriters rewrite an element every frame: annotate an element only once its text has rested.
  function queue(el) { if (el) pending.set(el, performance.now()); if (!timer) timer = setTimeout(flush, 90); }
  function flush() {
    timer = 0;
    const now = performance.now();
    let touchedBattle = false;
    for (const [el, t] of [...pending]) {
      if (now - t < 80) continue;
      pending.delete(el);
      if (el.isConnected) {
        annotate(el);
        if (!touchedBattle && el.closest && el.closest('#viewBattle')) touchedBattle = true;
      }
    }
    if (observer) observer.takeRecords();
    if (touchedBattle && typeof queueBattleViewportLayout === 'function') queueBattleViewportLayout();
    if (pending.size) timer = setTimeout(flush, 90);
  }

  function watch() {
    if (observer) return;
    observer = new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'characterData') { queue(r.target.parentElement); continue; }
        for (const n of r.addedNodes) {
          if (n.nodeType === 1 && n.tagName === 'RUBY' && n.classList.contains('furi')) continue;
          if (n.nodeType === 3 || n.nodeType === 1) queue(n.nodeType === 3 ? n.parentElement : n);
        }
      }
    });
    observer.observe(document.body, {childList: true, subtree: true, characterData: true});
  }

  function setEnabled(on) {
    enabled = !!on; writePref(enabled);
    if (enabled) { annotate(document.body); if (observer) observer.takeRecords(); }
    else strip();
    syncButtons();
    if (typeof showToast === 'function') showToast(enabled ? '振り仮名を表示します' : '振り仮名を消しました');
  }
  function syncButtons() {
    for (const b of document.querySelectorAll('[data-furigana-toggle]')) {
      b.setAttribute('aria-pressed', String(enabled));
      b.textContent = enabled ? 'ふりがな：入' : 'ふりがな：切';
    }
  }

  function addButtons() {
    const style = document.createElement('style');
    style.textContent = 'ruby.furi{ruby-position:over;ruby-align:center}ruby.furi>rt{font-size:.5em;line-height:1;font-weight:normal;letter-spacing:0;opacity:.92;user-select:none}ruby.furi>rt::before{content:attr(data-r)}'
      + '#conversationText,.learnNote,#eraNote,#fieldDialogueText,.conversationLogEntry p,#battleReadingContent h3,#battleReadingContent p,#battleReadingContent .battleFullChoice,#correctAnswerText,#selectedAnswerText{line-height:2.05}'
      + '[data-furigana-toggle]{white-space:nowrap}'
      // WebKit counts the ruby row as a clamped line: boxes with ruby are cut by height, not by line count.
      + '#viewBattle #quizChoicesGrid .choice-btn>span:last-child:has(ruby.furi),#viewBattle #battleSpeakerLine:has(ruby.furi),#viewBattle #battleOutcomeTitle:has(ruby.furi),#viewField .zoneHead #localName:has(ruby.furi){display:block!important;-webkit-line-clamp:unset!important;line-clamp:unset!important;overflow:hidden!important}'
      + '#viewBattle #battleSpeakerLine:has(ruby.furi){line-height:2.05!important;max-height:4.1em!important}'
      + '#viewBattle #battleOutcomeTitle:has(ruby.furi){line-height:1.95!important;max-height:3.9em!important}'
      + '#viewField .zoneHead #localName:has(ruby.furi){line-height:1.75!important;max-height:3.5em!important}';
    document.head.appendChild(style);
    const instant = document.getElementById('conversationInstant');
    if (instant && !document.getElementById('conversationFurigana')) {
      const b = instant.cloneNode(false);
      b.id = 'conversationFurigana'; b.removeAttribute('data-action'); b.setAttribute('data-furigana-toggle', '');
      b.setAttribute('data-no-furigana', ''); b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); setEnabled(!enabled); });
      instant.parentNode.insertBefore(b, instant.nextSibling);
    }
    const menu = document.querySelector('.campConversations [data-species="mar_pattig"]');
    if (menu && !document.getElementById('campFurigana')) {
      const b = document.createElement('button');
      b.id = 'campFurigana'; b.type = 'button'; b.className = menu.className; b.setAttribute('data-furigana-toggle', ''); b.setAttribute('data-no-furigana', '');
      b.addEventListener('click', e => { e.stopPropagation(); setEnabled(!enabled); });
      menu.parentNode.insertBefore(b, menu.nextSibling);
    }
    syncButtons();
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script'); s.src = src; s.async = true;
      s.onload = resolve; s.onerror = () => reject(new Error('failed to load ' + src));
      document.head.appendChild(s);
    });
  }
  // The hosted build ships kuromoji and its 23 MB dictionary as inert <script type="application/json" data-src>
  // tags; fetch them only when readings are actually shown. The standalone file already ran them.
  function loadKuromoji() {
    if (typeof kuromoji !== 'undefined') return Promise.resolve();
    const dict = document.querySelector('script[data-offline-module="kuromoji-dict.js"][data-src]');
    const lib = document.querySelector('script[data-offline-module="kuromoji.js"][data-src]');
    if (!lib) return Promise.reject(new Error('kuromoji missing'));
    return (window.KUROMOJI_DICT || !dict ? Promise.resolve() : loadScript(dict.getAttribute('data-src'))).then(() => loadScript(lib.getAttribute('data-src')));
  }
  function start() {
    if (loading || tokenizer || !enabled) return;
    if (typeof I18N !== 'undefined' && I18N.lang && I18N.lang() !== 'ja') return;   // no readings in non-Japanese modes
    // Hosted build: fetch the reading dictionary only after the page has finished loading.
    if (!window.__furiganaGo && document.querySelector('script[data-offline-module="kuromoji-dict.js"][data-src]')) {
      if (!window.__furiganaWait) { window.__furiganaWait = 1; const go = () => setTimeout(() => { window.__furiganaGo = 1; start(); }, 3000);
        if (document.readyState === 'complete') go(); else addEventListener('load', go, {once: true}); }
      return;
    }
    loading = true;
    loadKuromoji().then(() => buildTokenizer()).catch(e => { loading = false; console.warn('[furigana]', e.message || e); });
  }
  function buildTokenizer() {
    const t0 = performance.now();
    kuromoji.builder({dicPath: 'dict/'}).build((err, tk) => {
      if (err) { loading = false; console.warn('[furigana] dictionary failed', err); return; }
      tokenizer = tk;
      window.FURIGANA_READY = true;
      console.log('[furigana] ready in ' + Math.round(performance.now() - t0) + 'ms');
      if (enabled) annotate(document.body);
      watch();
    });
  }

  function init() {
    addButtons();
    const go = () => setTimeout(start, 300);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, {once: true});
  }

  function addOverrides(map) { Object.assign(OVERRIDES, map); overrideRe = null; cache.clear(); }
  // For checks: the tokens of a text with readings.
  function analyze(text) { return tokenizer ? tokenizer.tokenize(text).map(t => ({s: t.surface_form, r: t.reading ? hira(t.reading) : null, k: t.word_type, p: t.pos})) : null; }
  function reading(text) { return pieces(text).map(([p, r]) => r ? p + '《' + r + '》' : p).join(''); }
  return {init, annotate, strip, setEnabled, enabled: () => enabled, analyze, reading, addOverrides, OVERRIDES};
})();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => FURIGANA.init(), {once: true});
else FURIGANA.init();

