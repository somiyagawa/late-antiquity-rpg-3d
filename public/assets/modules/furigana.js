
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
  // A key may span several dictionary tokens; it is matched on the text before tokenising.
  const OVERRIDES = Object.assign(Object.create(null), {
    // counters and numbers
    '一人物': 'いちじんぶつ', '一人': 'ひとり', '二人': 'ふたり', '一本': 'いっぽん', '一隻': 'いっせき', '一頭': 'いっとう', '一辺': 'いっぺん',
    '一節': 'いっせつ', '一歩': 'いっぽ', '一通': 'いっつう', '一行だけ': 'いちぎょうだけ', '一行を': 'いちぎょうを', '一行': 'いっこう', '一晩': 'ひとばん', '一束': 'ひとたば', '一者': 'いっしゃ', '二日': 'ふつか',
    '二柱': 'ふたはしら', '七十人訳': 'しちじゅうにんやく', '七十二人': 'しちじゅうににん', '問目': 'もんめ', '問中': 'もんちゅう', '全問': 'ぜんもん',
    // repeated kanji
    '神々': 'かみがみ', '村々': 'むらむら', '町々': 'まちまち', '街々': 'まちまち', '星々': 'ほしぼし', '港々': 'みなとみなと', '人々': 'ひとびと', '日々': 'ひび',
    '様々': 'さまざま', '我々': 'われわれ', '国々': 'くにぐに', '島々': 'しまじま', '家々': 'いえいえ', '山々': 'やまやま', '時々': 'ときどき', '色々': 'いろいろ',
    '次々': 'つぎつぎ', '品々': 'しなじな', '代々': 'だいだい', '木々': 'きぎ', '数々': 'かずかず', '個々': 'ここ', '各々': 'おのおの', '徐々': 'じょじょ',
    '点々': 'てんてん', '転々': 'てんてん', '長々': 'ながなが', '方々': 'ほうぼう', '少々': 'しょうしょう', '堂々': 'どうどう', '年々': 'ねんねん',
    // architecture and archaeology
    '列柱廊': 'れっちゅうろう', '列柱': 'れっちゅう', '至聖所': 'しせいじょ', '聖所': 'せいじょ', '神託所': 'しんたくじょ', '託宣所': 'たくせんじょ',
    '大神殿': 'だいしんでん', '生誕殿': 'せいたんでん', '葬祭殿': 'そうさいでん', '身廊': 'しんろう', '壁龕': 'へきがん', '墓室': 'ぼしつ', '墓廟': 'ぼびょう', '王墓': 'おうぼ',
    '斜路': 'しゃろ', '斜行': 'しゃこう', '灯室': 'とうしつ', '堤道': 'ていどう', '土手道': 'どてみち', '長辺': 'ちょうへん', '短辺': 'たんぺん', '四辺': 'しへん',
    '立面': 'りつめん', '頂部': 'ちょうぶ', '囲郭': 'いかく', '囲壁': 'いへき', '市壁': 'しへき', '西壁': 'せいへき', '東壁': 'とうへき', '北壁': 'ほくへき', '南壁': 'なんぺき',
    '奥壁': 'おくへき', '岩壁': 'がんぺき', '盲壁': 'もうへき', '土壁': 'つちかべ', '西縁': 'せいえん', '東縁': 'とうえん', '北翼': 'ほくよく', '南翼': 'なんよく', '東端': 'とうたん',
    '側柱': 'そくちゅう', '柱列': 'ちゅうれつ', '柱脚': 'ちゅうきゃく', '柱間': 'はしらま', '柱頭': 'ちゅうとう', '周柱式': 'しゅうちゅうしき', '塔身': 'とうしん', '記念柱': 'きねんちゅう',
    '大円柱': 'だいえんちゅう', '南門': 'なんもん', '街区': 'がいく', '石片': 'せきへん', '器片': 'きへん', '器形': 'きけい', '巨石': 'きょせき', '巨像': 'きょぞう', '原高': 'げんこう',
    '頭像': 'とうぞう', '仏立像': 'ぶつりゅうぞう', '遺存体': 'いぞんたい', '遺丘': 'いきゅう', '遺例': 'いれい', '口縁': 'こうえん', '量塊': 'りょうかい', '碑面': 'ひめん',
    '墓制': 'ぼせい', '廟前': 'びょうぜん', '奉納祠': 'ほうのうし', '北麓': 'ほくろく', '箱舟': 'はこぶね', '魚文様': 'うおもんよう', '煉瓦造': 'れんがづくり',
    '八角形': 'はっかくけい', '円筒形': 'えんとうけい', '円錐形': 'えんすいけい', '楕円形': 'だえんけい', '立体形': 'りったいけい', '外円': 'がいえん',
    '模式': 'もしき', '基図': 'きず', '空撮': 'くうさつ', '有孔虫': 'ゆうこうちゅう', '水硬性': 'すいこうせい', '主室': 'しゅしつ', '大扉': 'おおとびら',
    // places and water
    '死海': 'しかい', '紅海': 'こうかい', '潟湖': 'せきこ', '塩湖': 'えんこ', '湖港': 'ここう', '内港': 'ないこう', '河口港': 'かこうこう', '輸出港': 'ゆしゅつこう',
    '河道': 'かどう', '古河道': 'こかどう', '氾濫原': 'はんらんげん', '両岸': 'りょうがん', '王都': 'おうと', '島外': 'とうがい', '峠道': 'とうげみち', '港景': 'こうけい',
    '船着場': 'ふなつきば', '水場': 'みずば', '荷置場': 'におきば', '置場': 'おきば', '荷役場': 'にやくば', '里程標': 'りていひょう', '灌漑': 'かんがい', '植栽': 'しょくさい',
    // ships and crafts
    '横帆': 'おうはん', '帆装': 'はんそう', '主檣': 'しゅしょう', '絞帆': 'こうはん', '舟体': 'しゅうたい', '油灯': 'ゆとう', '昼光': 'ちゅうこう',
    '緑釉': 'りょくゆう', '釉薬': 'ゆうやく', '融剤': 'ゆうざい', '墨壺': 'すみつぼ', '尖筆': 'せんぴつ', '書字板': 'しょじばん', '書板': 'しょばん', '蝋板': 'ろうばん',
    '木板': 'もくばん', '青銅板': 'せいどうばん', '青銅貨': 'せいどうか', '書名札': 'しょめいふだ', '撥弦': 'はつげん', '打弦': 'だげん', '打音': 'だおん', '石彫': 'せきちょう',
    '紙葉': 'しよう', '写本葉': 'しゃほんよう', '各葉': 'かくよう', '封泥': 'ふうでい', '斑岩': 'はんがん', '硬砂岩': 'こうさがん', '花崗閃緑岩': 'かこうせんりょくがん',
    '石灰華': 'せっかいか', '細砂': 'さいさ', '穀粒': 'こくりゅう', '魚醤': 'ぎょしょう', '甘松': 'かんしょう', '風選': 'ふうせん', '織布': 'しょくふ', '荷甕': 'にがめ',
    '暗褐色': 'あんかっしょく', '帯冠': 'たいかん', '色面': 'しきめん', '琥珀色': 'こはくいろ', '標章': 'ひょうしょう', '木梁': 'きばり', '大机': 'おおづくえ',
    // people and religion
    '案内人': 'あんないにん', '受取人': 'うけとりにん', '公証人': 'こうしょうにん', '荷役人': 'にやくにん', '街人': 'まちびと', '隠修士': 'いんしゅうし',
    '司教': 'しきょう', '宗教': 'しゅうきょう', '公会議': 'こうかいぎ', '律法': 'りっぽう', '捕囚': 'ほしゅう', '棄教': 'ききょう', '貢納': 'こうのう', '供犠': 'くぎ', '献香': 'けんこう',
    '蛇神': 'じゃしん', '神名': 'しんめい', '神的': 'しんてき', '渇愛': 'かつあい', '四聖諦': 'ししょうたい', '按手': 'あんしゅ', '冒瀆': 'ぼうとく', '師母': 'しぼ', '原父': 'げんぷ',
    '勅令': 'ちょくれい', '四帝': 'してい', '四分統治': 'しぶんとうち', '降伏': 'こうふく', '生没年': 'せいぼつねん', '没地': 'ぼっち', '年賜金': 'ねんしきん',
    '大鴉': 'おおがらす', '牡羊': 'おひつじ', '牡牛': 'おうし', '牝牛': 'めうし', '羊角': 'ようかく',
    // words and books
    '縮約': 'しゅくやく', '筆録': 'ひつろく', '奇事集': 'きじしゅう', '巻序': 'かんじょ', '最終巻': 'さいしゅうかん', '共観福音書': 'きょうかんふくいんしょ', '行目': 'ぎょうめ',
    '初読': 'しょどく', '既読': 'きどく', '誤答肢': 'ごとうし', '併載': 'へいさい', '同梱': 'どうこん', '何往復': 'なんおうふく', '世間話': 'せけんばなし',
    '離心円': 'りしんえん', '高品質': 'こうひんしつ', '多時期': 'たじき', '現生種': 'げんせいしゅ', '被写界深度': 'ひしゃかいしんど', '錬金': 'れんきん',
    '調査印': 'ちょうさいん', '中王国': 'ちゅうおうこく', '火壇': 'かだん', '一日中': 'いちにちじゅう', '旅の方': 'たびのかた', '来た方': 'きたかた', '上手な': 'じょうずな', '上手になり': 'じょうずになり', '上手': 'かみて'
  }, window.FURIGANA_OVERRIDES || {});
  // A kanji right after a katakana name is read in its on-reading: プトレマイオス朝, エリュトゥラー海, アウグストゥス帝.
  const AFTER_NAME = {'朝': 'ちょう', '海': 'かい', '湖': 'こ', '港': 'こう', '帝': 'てい', '島': 'とう', '山': 'さん', '神': 'しん', '城': 'じょう', '宮': 'きゅう', '峡': 'きょう', '門': 'もん', '州': 'しゅう', '派': 'は', '族': 'ぞく', '家': 'け', '湾': 'わん', '谷': 'だに'};
  // Readings the dictionary prefers that this game never means.
  const TOKEN_FIX = {'聖': 'せい', '帝': 'てい', '陶': 'とう'};
  // 'kanji|dictionary reading' -> reading, given the text just before it.
  const HIRA_END = /[ぁ-ゖ]$/;
  const CONTEXT_FIX = {
    '手|しゅ': () => 'て', '後|こう': () => 'あと', '後|ご': prev => /より$/.test(prev) ? 'あと' : 'ご', '金|きむ': () => 'きん', '主|あるじ': () => 'しゅ', '行|くだり': () => 'ぎょう',
    '場|じょう': prev => HIRA_END.test(prev) ? 'ば' : 'じょう',
    '間|ま': prev => /の$/.test(prev) ? 'あいだ' : 'ま',
    '語|かたり': () => 'ご', '解|ほぐ': () => 'かい', '降|ふ': () => 'くだ'
  };
  let tokenizer = null, loading = false, failed = false, enabled = readPref(), observer = null;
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
    const plain = s => {
      if (!s) return;
      if (!KANJI.test(s)) { out.push([s, null]); return; }
      let prev = out.length ? out[out.length - 1][0] : '';
      for (const t of tokenizer.tokenize(s)) {
        const surface = t.surface_form;
        if (!KANJI.test(surface)) { out.push([surface, null]); prev = surface; continue; }
        let r = t.reading && t.reading !== '*' ? hira(t.reading) : null;
        if (/[ァ-ヺー]$/.test(prev) && AFTER_NAME[surface]) r = AFTER_NAME[surface];
        else if (TOKEN_FIX[surface]) r = TOKEN_FIX[surface];
        else if (surface === '問' && /[0-9０-９一二三四五六七八九十何全各]$/.test(prev)) r = 'もん';
        // Unknown words get no guessed reading; a reading must be kana only (never '々').
        if (r && !/^[ぁ-ゖー]+$/.test(r)) r = null;
        const before = prev;
        out.push(...align(surface, r).map(([p, pr]) => pr && CONTEXT_FIX[p + '|' + pr] ? [p, CONTEXT_FIX[p + '|' + pr](before)] : [p, pr]));
        prev = surface;
      }
    };
    if (re) {
      re.lastIndex = 0; let m;
      while ((m = re.exec(text))) { plain(text.slice(last, m.index)); out.push(...align(m[0], OVERRIDES[m[0]])); last = m.index + m[0].length; }
    }
    plain(text.slice(last));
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
    if (!tokenizer || !enabled || !root) return;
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
    for (const r of [...root.querySelectorAll('ruby.furi')]) {
      const parent = r.parentNode; if (!parent) continue;
      parent.replaceChild(document.createTextNode(r.firstChild ? r.firstChild.nodeValue : ''), r);
      parent.normalize();
    }
  }

  // Typewriters rewrite an element every frame: annotate an element only once its text has rested.
  function queue(el) { if (el) pending.set(el, performance.now()); if (!timer) timer = setTimeout(flush, 90); }
  function flush() {
    timer = 0;
    const now = performance.now();
    for (const [el, t] of [...pending]) {
      if (now - t < 80) continue;
      pending.delete(el);
      if (el.isConnected) annotate(el);
    }
    if (observer) observer.takeRecords();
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
    if (enabled && !tokenizer) start();
    else if (enabled) { annotate(document.body); if (observer) observer.takeRecords(); }
    else strip();
    syncButtons();
    if (typeof showToast === 'function') showToast(enabled ? '振り仮名を表示します' : '振り仮名を消しました');
  }
  function syncButtons() {
    for (const b of document.querySelectorAll('[data-furigana-toggle]')) {
      b.setAttribute('aria-pressed', String(enabled));
      b.textContent = enabled && failed ? 'ふりがな：未読込' : enabled ? 'ふりがな：入' : 'ふりがな：切';
      b.title = enabled && failed ? '辞書を読み込めませんでした。一度「切」にしてから「入」にすると再試行します。' : '振り仮名の表示を切り替える';
    }
  }

  function addButtons() {
    const style = document.createElement('style');
    style.textContent = 'ruby.furi{ruby-position:over;ruby-align:center}ruby.furi>rt{font-size:.5em;line-height:1;font-weight:normal;letter-spacing:0;opacity:.92;user-select:none}ruby.furi>rt::before{content:attr(data-r)}'
      + '#conversationText,.learnNote,#eraNote,#fieldDialogueText,.conversationLogEntry p{line-height:2.05}'
      + '[data-furigana-toggle]{white-space:nowrap}';
    document.head.appendChild(style);
    const instant = document.getElementById('conversationInstant');
    if (instant && !document.getElementById('conversationFurigana')) {
      const b = instant.cloneNode(false);
      b.id = 'conversationFurigana'; b.removeAttribute('data-action'); b.setAttribute('data-furigana-toggle', '');
      b.setAttribute('data-no-furigana', ''); b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); setEnabled(!enabled); });
      instant.parentNode.insertBefore(b, instant.nextSibling);
    }
    const menu = document.getElementById('starterMenuButton');
    if (menu && !document.getElementById('campFurigana')) {
      const b = document.createElement('button');
      b.id = 'campFurigana'; b.type = 'button'; b.className = menu.className; b.setAttribute('data-furigana-toggle', ''); b.setAttribute('data-no-furigana', '');
      b.addEventListener('click', e => { e.stopPropagation(); setEnabled(!enabled); });
      menu.parentNode.insertBefore(b, menu.nextSibling);
    }
    syncButtons();
  }

  const pendingScripts = new Map();
  function loadDependency(name, available) {
    if (available()) return Promise.resolve();
    if (pendingScripts.has(name)) return pendingScripts.get(name);
    const entry = document.querySelector('script[data-offline-module="' + name + '"][data-src]');
    if (!entry) return Promise.reject(new Error(name + ' is unavailable'));
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      // A slow optional download must leave gameplay responsive and allow a later retry.
      const timeout = setTimeout(() => finish(false), 180000);
      function finish(ok) {
        clearTimeout(timeout);
        script.onload = script.onerror = null;
        script.remove();
        if (ok && available()) resolve();
        else reject(new Error('Could not load ' + name));
      }
      script.onload = () => finish(true);
      script.onerror = () => finish(false);
      script.fetchPriority = 'low';
      script.src = entry.dataset.src;
      document.head.appendChild(script);
    }).finally(() => pendingScripts.delete(name));
    pendingScripts.set(name, promise);
    return promise;
  }

  async function start() {
    if (!enabled || loading || tokenizer) return;
    loading = true;
    failed = false;
    syncButtons();
    try {
      await Promise.all([
        loadDependency('kuromoji-dict.js', () => !!window.KUROMOJI_DICT),
        loadDependency('kuromoji.js', () => typeof window.kuromoji?.builder === 'function')
      ]);
      if (!enabled) return;
      tokenizer = await new Promise((resolve, reject) => {
        kuromoji.builder({dicPath: 'dict/'}).build((err, tk) => err ? reject(err) : resolve(tk));
      });
      window.FURIGANA_READY = true;
      if (enabled) annotate(document.body);
      watch();
    } catch (err) {
      failed = true;
      console.warn('[furigana] dictionary unavailable', err);
    } finally {
      loading = false;
      syncButtons();
    }
  }

  function init() {
    addButtons();
    if (window.requestIdleCallback) window.requestIdleCallback(start, {timeout: 1500});
    else setTimeout(start, 150);
  }

  function addOverrides(map) { Object.assign(OVERRIDES, map); overrideRe = null; cache.clear(); }
  // For checks: the tokens of a text with readings.
  function analyze(text) { return tokenizer ? tokenizer.tokenize(text).map(t => ({s: t.surface_form, r: t.reading ? hira(t.reading) : null, k: t.word_type, p: t.pos})) : null; }
  function reading(text) { return pieces(text).map(([p, r]) => r ? p + '《' + r + '》' : p).join(''); }
  return {init, annotate, strip, setEnabled, enabled: () => enabled, analyze, reading, addOverrides, OVERRIDES};
})();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => FURIGANA.init(), {once: true});
else FURIGANA.init();

