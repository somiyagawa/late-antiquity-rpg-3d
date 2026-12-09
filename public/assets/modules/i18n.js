
/* V24: Quadrilingual display (Japanese / English / Koine Greek / Sahidic Coptic).
 * The game keeps its Japanese source text; when English ('en'), Koine Greek ('grc'), or
 * Sahidic Coptic ('cop') is chosen, every text node, key attributes (title, aria-label,
 * aria-description, placeholder, alt), the page title, CSS pseudo-labels and canvas-drawn text
 * are looked up in window.I18N_EN_DICT / I18N_GRC_DICT / I18N_COP_DICT and replaced on screen.
 * Original Japanese of each node is preserved, so switching freely among ja / en / grc / cop is exact & instant.
 */
const I18N = (() => {
  'use strict';
  const KEY = 'adda_lang';
  const LANGS = ['ja', 'en', 'grc', 'cop'];
  const JP = /[ぁ-ゖァ-ヺ一-鿿々〆ヶ]/;
  const ATTRS = ['title', 'aria-label', 'aria-description', 'placeholder', 'alt'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'PRE', 'RUBY', 'RT', 'RP']);
  const PUNCT_EN = {'。': '. ', '、': ', ', '，': ', ', '（': ' (', '）': ') ', '「': '“', '」': '”', '『': '', '』': '', '・': ' · ', '：': ': ', '／': ' / ', '｜': ' | ', '　': ' ', '！': '! ', '？': '? ', '〜': '–', '～': '–', '…': '…', '〔': '[', '〕': '] ', '【': '[', '】': '] ', '《': '“', '》': '”', '＋': '+', '－': '−'};
  const PUNCT_GRC = {'。': '. ', '、': ', ', '，': ', ', '（': ' (', '）': ') ', '「': '«', '」': '»', '『': '«', '』': '»', '・': ' · ', '：': ': ', '／': ' / ', '｜': ' | ', '　': ' ', '！': '! ', '？': '· ', '〜': '–', '～': '–', '…': '…', '〔': '[', '〕': '] ', '【': '[', '】': '] ', '《': '«', '》': '»', '＋': '+', '－': '−'};
  const PUNCT_COP = {'。': '. ', '、': ', ', '，': ', ', '（': ' (', '）': ') ', '「': '«', '」': '»', '『': '«', '』': '»', '・': ' · ', '：': ': ', '／': ' / ', '｜': ' | ', '　': ' ', '！': '! ', '？': '? ', '〜': '–', '～': '–', '…': '…', '〔': '[', '〕': '] ', '【': '[', '】': '] ', '《': '«', '》': '»', '＋': '+', '－': '−'};

  let lang = readPref();
  const tables = { en: null, grc: null, cop: null }; // lazily compiled { exact, byFirst, templates, cache }
  // Hosted build: dictionaries and voice packs of the other languages are fetched only when chosen.
  const LAZY = { en: ['i18n-en.js', 'voice-pack-en.js'], grc: ['i18n-grc.js', 'voice-pack-grc.js'], cop: ['i18n-cop.js', 'voice-pack-cop.js'] };
  const fetched = {};
  const settled = {};
  let langReqSeq = 0;
  function fetchModule(name) {
    if (fetched[name]) return fetched[name];
    const tag = document.querySelector('script[data-offline-module="' + name + '"][data-src]');
    if (!tag) { settled[name] = true; return Promise.resolve(); }
    return (fetched[name] = new Promise(done => {
      const fin = () => { settled[name] = true; done(); };
      const s = document.createElement('script');
      s.src = tag.getAttribute('data-src');
      s.onload = fin;
      s.onerror = fin;
      document.head.appendChild(s);
    }));
  }
  function ensureLang(code) { return Promise.all((LAZY[code] || []).map(fetchModule)); }
  function langReady(code) {
    if (code === 'ja') return true;
    if (Object.keys(dictFor(code)).length === 0) return false;
    for (const mod of (LAZY[code] || [])) {
      if (document.querySelector('script[data-offline-module="' + mod + '"][data-src]') && !settled[mod]) return false;
    }
    return true;
  }
  const origText = new WeakMap();         // text node -> { ja, cur }
  const origAttr = new WeakMap();         // element -> { attr: { ja, cur } }
  let observer = null, busy = false;
  let titleJa = '';

  function normaliseLang(v) {
    if (v === 'en' || v === 'grc' || v === 'cop' || v === 'ja') return v;
    if (v === 'el' || v === 'gr' || v === 'koine') return 'grc';
    if (v === 'coptic' || v === 'sah' || v === 'sahidic') return 'cop';
    return 'ja';
  }

  function readPref() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q) return normaliseLang(q.toLowerCase());
      const h = String(window.location.hash || '');
      const hm = h.match(/(?:^|[#&?])lang=([a-z]+)(?:$|&)/i);
      if (hm) return normaliseLang(hm[1].toLowerCase());
      const saved = localStorage.getItem(KEY);
      return saved ? normaliseLang(saved) : 'ja';
    } catch (e) { return 'ja'; }
  }
  function writePref(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function compileDict(dict) {
    const exact = new Map(), byFirst = new Map(), templates = [];
    for (const [ja, tr] of Object.entries(dict || {})) {
      if (typeof tr !== 'string' || !tr) continue;
      const k = ja.trim();
      if (/\$\{[^}]*\}|\{(?:to|from|s)\}/.test(k)) {
        const names = [];
        const re = new RegExp('^' + k.split(/(\$\{[^}]*\}|\{(?:to|from|s)\})/).map(p => {
          if (/^(\$\{[^}]*\}|\{(?:to|from|s)\})$/.test(p)) { names.push(p); return '(.+?)'; }
          return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('') + '$', 's');
        const fixed = k.replace(/\$\{[^}]*\}|\{(?:to|from|s)\}/g, '');
        const fixedLen = fixed.replace(/\s/g, '').length;
        // Keep any template that has at least 1 Japanese char (e.g. 声 ${0}, ${0}件, ${0}倍)
        if (fixedLen < 1 || (fixedLen < 2 && !JP.test(fixed))) continue;
        templates.push({ re, names, tr, fixed: fixed.length });
        continue;
      }
      exact.set(k, tr);
      if (k.length >= 2 && !/^[ぁ-ゖー]{1,3}$/.test(k)) {
        const c = k[0];
        if (!byFirst.has(c)) byFirst.set(c, []);
        byFirst.get(c).push(k);
      }
    }
    for (const list of byFirst.values()) list.sort((a, b) => b.length - a.length);
    templates.sort((a, b) => b.fixed - a.fixed);
    return { exact, byFirst, templates, cache: new Map() };
  }

  function dictFor(code) {
    if (code === 'en') return window.I18N_EN_DICT || {};
    if (code === 'grc') return window.I18N_GRC_DICT || {};
    if (code === 'cop') return window.I18N_COP_DICT || {};
    return {};
  }

  function getTable(code) {
    if (code !== 'en' && code !== 'grc' && code !== 'cop') return null;
    if (!tables[code]) tables[code] = compileDict(dictFor(code));
    return tables[code];
  }

  function load(dict, code = 'en') {
    tables[code] = compileDict(dict);
  }

  const WORD_END = /[A-Za-z0-9\u0370-\u03FF\u1F00-\u1FFF\u2C80-\u2CFF\u0304.,;:!?)”’»]$/;
  const WORD_START = /^[A-Za-z0-9\u0370-\u03FF\u1F00-\u1FFF\u2C80-\u2CFF(“‘«]/;
  const needsSpace = (a, b) => WORD_END.test(a) && WORD_START.test(b);
  function join(parts) {
    let s = '';
    for (const p of parts) { if (!p) continue; s += (s && needsSpace(s, p) ? ' ' : '') + p; }
    return s.replace(/ {2,}/g, ' ').replace(/ ([.,;:!?)\]»])/g, '$1').replace(/([(\[«]) /g, '$1').trim();
  }

  function translateLine(text, code, tbl, depth = 0) {
    const t = text.trim();
    if (!t || !JP.test(t)) return text;
    if (tbl.exact.has(t)) return tbl.exact.get(t);

    // 1. Template match
    for (const tp of tbl.templates) {
      const m = tp.re.exec(t);
      if (!m) continue;
      let out = tp.tr;
      tp.names.forEach((n, i) => {
        const v = m[i + 1];
        const tv = JP.test(v) && depth < 4 && v !== t ? (translateLine(v, code, tbl, depth + 1) ?? v) : v;
        out = out.split(n).join(tv);
      });
      if (!JP.test(out)) return out;
    }

    // 2. Clause / delimiter decomposition (handles runtime + concatenations like "A。B", "A ｜ B", "A：B", "A　B")
    if (depth < 4) {
      const SPLITTERS = [
        { re: /(?<=。)\s+/, sep: ' ' },
        { re: /(?<=。)(?=[^」』）\]])/, sep: ' ' },
        { re: /\s*[｜|]\s*/, sep: ' | ' },
        { re: /\s+／\s+/, sep: ' / ' },
        { re: /\s+·\s+/, sep: ' · ' },
        { re: /\s+—\s+/, sep: ' — ' },
        { re: /　+/, sep: ' ' },
        { re: /(?<=[^\s])・(?=[^\s])/, sep: ' · ' },
      ];
      for (const sp of SPLITTERS) {
        if (!sp.re.test(t)) continue;
        const pieces = t.split(sp.re);
        if (pieces.length < 2) continue;
        let ok = true;
        const mapped = pieces.map(p => {
          const pt = p.trim();
          if (!pt) return '';
          if (!JP.test(pt)) return pt;
          const r = translateLine(pt, code, tbl, depth + 1);
          if (r == null || JP.test(r)) { ok = false; return pt; }
          return r;
        });
        if (ok) return mapped.filter(Boolean).join(sp.sep);
      }

      // 3. Colon split: "Label：Value"
      const colIdx = t.indexOf('：');
      if (colIdx > 0 && colIdx < t.length - 1) {
        const left = t.slice(0, colIdx).trim(), right = t.slice(colIdx + 1).trim();
        const tl = JP.test(left) ? translateLine(left, code, tbl, depth + 1) : left;
        const tr = JP.test(right) ? translateLine(right, code, tbl, depth + 1) : right;
        if (tl != null && tr != null && !JP.test(tl) && !JP.test(tr)) return tl + ': ' + tr;
      }

      // 4. Parenthetical suffix: "X（Y）"
      const parM = t.match(/^(.+?)（([^（）]+)）$/);
      if (parM) {
        const tl = JP.test(parM[1]) ? translateLine(parM[1], code, tbl, depth + 1) : parM[1];
        const tr = JP.test(parM[2]) ? translateLine(parM[2], code, tbl, depth + 1) : parM[2];
        if (tl != null && tr != null && !JP.test(tl) && !JP.test(tr)) return tl + ' (' + tr + ')';
      }

      // 5. Structural Japanese connectors ("AのB" -> "B of A", "AとB" -> "A and B", "A、B" -> "A, B")
      const noM = t.match(/^([^の、。]{2,})の([^の、。]{1,})$/);
      if (noM) {
        const ta = translateLine(noM[1], code, tbl, depth + 1);
        const tb = translateLine(noM[2], code, tbl, depth + 1);
        if (ta != null && tb != null && !JP.test(ta) && !JP.test(tb)) {
          return code === 'cop' ? (tb + ' ⲛ̄ⲧⲉ ' + ta) : code === 'grc' ? (tb + ' (' + ta + ')') : (tb + ' of ' + ta);
        }
      }
      const toM = t.match(/^([^と、。]{2,})と([^と、。]{2,})$/);
      if (toM) {
        const ta = translateLine(toM[1], code, tbl, depth + 1);
        const tb = translateLine(toM[2], code, tbl, depth + 1);
        if (ta != null && tb != null && !JP.test(ta) && !JP.test(tb)) {
          return ta + (code === 'cop' ? ' ⲙⲛ̄ ' : code === 'grc' ? ' καὶ ' : ' and ') + tb;
        }
      }
      if (t.includes('、')) {
        const parts = t.split('、');
        if (parts.length >= 2) {
          let ok = true;
          const mapped = parts.map(p => {
            const pt = p.trim();
            if (!pt) return '';
            if (!JP.test(pt)) return pt;
            const r = translateLine(pt, code, tbl, depth + 1);
            if (r == null || JP.test(r)) { ok = false; return pt; }
            return r;
          });
          if (ok) return mapped.filter(Boolean).join(', ');
        }
      }
    }

    // 6. Longest-first token cover (including exact 1-char tokens when bounded by non-JP/punct)
    const punct = code === 'cop' ? PUNCT_COP : code === 'grc' ? PUNCT_GRC : PUNCT_EN;
    const parts = []; let i = 0, plain = '';
    while (i < t.length) {
      const list = tbl.byFirst.get(t[i]);
      let hit = null;
      if (list) for (const k of list) if (t.startsWith(k, i)) { hit = k; break; }
      if (hit) { if (plain) { parts.push(plain); plain = ''; } parts.push(tbl.exact.get(hit)); i += hit.length; continue; }
      const c = t[i];
      if (JP.test(c)) {
        const one = tbl.exact.get(c);
        const prevJp = i > 0 && JP.test(t[i - 1]);
        const nextJp = i + 1 < t.length && JP.test(t[i + 1]);
        if (one !== undefined && !prevJp && !nextJp) {
          if (plain) { parts.push(plain); plain = ''; }
          if (one) parts.push(one);
          i++;
          continue;
        }
        return null;
      }
      plain += punct[c] !== undefined ? punct[c] : c; i++;
    }
    if (plain) parts.push(plain);
    return join(parts);
  }

  function translate(text, targetLang) {
    const code = targetLang || lang;
    if (code === 'ja' || text == null) return text;
    const s = String(text);
    if (!JP.test(s)) return s;
    const tbl = getTable(code);
    if (!tbl) return s;
    if (tbl.cache.has(s)) return tbl.cache.get(s);
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    const trimmed = s.trim();
    if (trimmed.length === 1) {
      const w = tbl.exact.get(trimmed);
      const res = w ? lead + (w.length <= 6 ? w : w[0].toUpperCase()) + trail : s;
      tbl.cache.set(s, res);
      return res;
    }
    const lines = trimmed.split('\n');
    let changed = false;
    const out = lines.map(l => {
      const r = translateLine(l, code, tbl, 0);
      if (r == null) return l;
      if (r !== l) changed = true;
      return r;
    }).join('\n');
    const res = changed ? lead + out + trail : s;
    if (tbl.cache.size > 8000) tbl.cache.clear();
    tbl.cache.set(s, res);
    return res;
  }

  function skipped(el) {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      if (SKIP.has(e.tagName) || e.isContentEditable || (e.hasAttribute && e.hasAttribute('data-no-i18n'))) return true;
    }
    return false;
  }

  function doText(n) {
    if (lang === 'ja' || skipped(n.parentElement)) return;
    const v = n.nodeValue;
    const rec = origText.get(n);
    const sourceJa = (rec && v === rec.cur) ? rec.ja : v;
    if (!JP.test(sourceJa)) return;
    const tr = translate(sourceJa, lang);
    if (tr !== v) {
      origText.set(n, { ja: sourceJa, cur: tr });
      n.nodeValue = tr;
    }
  }
  function doAttrs(el) {
    if (lang === 'ja' || !el.getAttribute || skipped(el)) return;
    const rec = origAttr.get(el) || {};
    let touched = false;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const entry = rec[a];
      const sourceJa = (entry && v === entry.cur) ? entry.ja : v;
      if (!JP.test(sourceJa)) continue;
      const tr = translate(sourceJa, lang);
      if (tr === v) continue;
      rec[a] = { ja: sourceJa, cur: tr };
      el.setAttribute(a, tr);
      touched = true;
    }
    if (touched) origAttr.set(el, rec);
  }

  function walk(root) {
    if (lang === 'ja' || !root) return;
    busy = true;
    try {
      if (root.nodeType === 3) { doText(root); return; }
      if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      if (root.nodeType === 1) doAttrs(root);
      let n;
      while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
      if (titleJa) document.title = translate(titleJa, lang);
      else if (document.title && JP.test(document.title)) { titleJa = document.title; document.title = translate(titleJa, lang); }
    } finally { busy = false; if (observer) observer.takeRecords(); }
  }

  function restore() {
    busy = true;
    try {
      const w = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n;
      while ((n = w.nextNode())) {
        if (n.nodeType === 3) {
          const r = origText.get(n);
          if (r && n.nodeValue === r.cur) n.nodeValue = r.ja;
          origText.delete(n);
          continue;
        }
        const rec = origAttr.get(n);
        if (rec) {
          for (const [a, r] of Object.entries(rec)) {
            if (n.getAttribute(a) === r.cur) n.setAttribute(a, r.ja);
          }
          origAttr.delete(n);
        }
      }
      if (titleJa) document.title = titleJa;
    } finally { busy = false; if (observer) observer.takeRecords(); }
  }

  function watch() {
    if (observer) return;
    observer = new MutationObserver(records => {
      if (!document.getElementById('prologueLangToggle') && document.getElementById('plVoice')) addButtons();
      if (busy || lang === 'ja') return;
      busy = true;
      try {
        for (const r of records) {
          if (r.type === 'characterData') doText(r.target);
          else if (r.type === 'attributes') doAttrs(r.target);
          else for (const n of r.addedNodes) {
            if (n.nodeType === 3) doText(n);
            else if (n.nodeType === 1) {
              doAttrs(n);
              const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let m;
              while ((m = w.nextNode())) { if (m.nodeType === 3) doText(m); else doAttrs(m); }
            }
          }
        }
      } finally { busy = false; observer.takeRecords(); }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // Canvas text (2D map labels, textures of 3D labels) is translated when it is drawn.
  function patchCanvas() {
    const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
    if (!P || P.__i18n) return;
    for (const fn of ['fillText', 'strokeText', 'measureText']) {
      const orig = P[fn];
      P[fn] = function (text, ...rest) { return orig.call(this, lang !== 'ja' ? translate(text, lang) : text, ...rest); };
    }
    P.__i18n = true;
  }

  function originalText(target) {
    if (!target) return '';
    if (target.nodeType === 3) {
      const rec = origText.get(target);
      return rec ? rec.ja : (target.nodeValue || '');
    }
    if (target.nodeType === 1) {
      let out = '';
      const w = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        let skip = false;
        for (let p = n.parentElement; p && p !== target; p = p.parentElement) {
          if (p.tagName === 'RT' || p.tagName === 'RP') { skip = true; break; }
        }
        if (skip) continue;
        const rec = origText.get(n);
        out += rec ? rec.ja : (n.nodeValue || '');
      }
      return out;
    }
    return String(target);
  }

  function setLang(v) {
    v = normaliseLang(v);
    const seq = ++langReqSeq;
    if (!langReady(v)) {
      ensureLang(v).then(() => {
        if (seq !== langReqSeq) return;
        tables[v] = null;
        if (langReady(v)) setLang(v);
      });
      return;
    }
    ensureLang(v);
    if (v === lang) { syncButtons(); return; }
    lang = v; writePref(v);
    document.documentElement.lang = v;
    applyLogosAndClasses();
    if (v === 'ja') {
      restore();
      if (typeof FURIGANA !== 'undefined' && FURIGANA.enabled && FURIGANA.enabled()) FURIGANA.annotate(document.body);
    } else {
      if (typeof FURIGANA !== 'undefined' && FURIGANA.strip) FURIGANA.strip();
      if (!titleJa && document.title && JP.test(document.title)) titleJa = document.title;
      walk(document.body);
    }
    syncButtons();
    try { window.dispatchEvent(new CustomEvent('adda-lang-change', { detail: { lang: v } })); } catch (e) {}
    try { if (typeof renderHUD === 'function') renderHUD(); } catch (e) {}
    try {
      if (typeof state !== 'undefined' && state) {
        if (state.currentTab === 'battle' && typeof renderBattleState === 'function') renderBattleState();
        else if (state.currentTab === 'map' && typeof renderMap === 'function') renderMap();
      }
    } catch (e) {}
    if (typeof showToast === 'function') {
      if (v === 'en') {
        const hasEnVoice = typeof window !== 'undefined' && window.REALISTIC_VOICE_PACK_EN && Object.keys(window.REALISTIC_VOICE_PACK_EN.clips || {}).length > 0;
        showToast(hasEnVoice ? 'Switched to English (text & voices).' : 'English display enabled.');
      } else if (v === 'grc') {
        const hasGrcVoice = typeof window !== 'undefined' && window.REALISTIC_VOICE_PACK_GRC && Object.keys(window.REALISTIC_VOICE_PACK_GRC.clips || {}).length > 0;
        showToast(hasGrcVoice ? 'Μετετράπη εἰς τὴν Κοινὴν Ἑλληνικήν (Koine Greek — Modern Greek neural voices).' : 'Μετετράπη εἰς τὴν Κοινὴν Ἑλληνικήν (Koine Greek).');
      } else if (v === 'cop') {
        const hasCopVoice = typeof window !== 'undefined' && window.REALISTIC_VOICE_PACK_COP && Object.keys(window.REALISTIC_VOICE_PACK_COP.clips || {}).length > 0;
        showToast(hasCopVoice ? 'Ⲁϥⲕⲧⲟ ⲉⲧⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ ⲛ̄ⲥⲁϩⲓⲇ (Sahidic Coptic — reconstructed 3rd–4th c. speech).' : 'Ⲁϥⲕⲧⲟ ⲉⲧⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ ⲛ̄ⲥⲁϩⲓⲇ (Sahidic Coptic).');
      } else {
        showToast('日本語表示に戻しました');
      }
    }
  }

  function syncButtons() {
    for (const b of document.querySelectorAll('[data-lang-toggle]')) {
      for (const code of LANGS) {
        const seg = b.querySelector('[data-seg="' + code + '"]');
        if (seg) seg.classList.toggle('isActive', lang === code);
      }
      b.dataset.langState = lang;
      b.setAttribute('aria-label',
        lang === 'en' ? 'Language: English (日本語 / EN / Κοινή / Ⲕⲏⲙⲉ)' :
        lang === 'grc' ? 'Γλῶσσα: Κοινὴ Ἑλληνική (日本語 / EN / Κοινή / Ⲕⲏⲙⲉ)' :
        lang === 'cop' ? 'Ⲧⲁⲥⲡⲉ: Ⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ ⲛ̄ⲥⲁϩⲓⲇ (日本語 / EN / Κοινή / Ⲕⲏⲙⲉ)' :
        '言語切替：日本語 / English / コイネー・ギリシア語 / コプト語サイード方言（Ⲕⲏⲙⲉ）');
      b.title = '日本語 / English / Κοινὴ Ἑλληνική / Ⲕⲏⲙⲉ (Sahidic Coptic)';
    }
  }

  function nextLang(cur) {
    return LANGS[(LANGS.indexOf(cur) + 1) % LANGS.length];
  }

  function makeLangPill(id, extraClass = '') {
    const b = document.createElement('button');
    b.id = id;
    b.type = 'button';
    b.className = ('i18nLangPill ' + extraClass).trim();
    b.setAttribute('data-lang-toggle', '');
    b.setAttribute('data-no-i18n', '');
    b.setAttribute('data-no-furigana', '');
    b.innerHTML =
      '<span class="langSeg" data-seg="ja">日本語</span>' +
      '<span class="langSep" aria-hidden="true">/</span>' +
      '<span class="langSeg" data-seg="en">EN</span>' +
      '<span class="langSep" aria-hidden="true">/</span>' +
      '<span class="langSeg" data-seg="grc">Κοινή</span>' +
      '<span class="langSep" aria-hidden="true">/</span>' +
      '<span class="langSeg" data-seg="cop">Ⲕⲏⲙⲉ</span>';
    b.addEventListener('click', e => {
      e.stopPropagation();
      e.preventDefault();
      const seg = e.target && e.target.closest ? e.target.closest('[data-seg]') : null;
      const chosen = seg ? seg.getAttribute('data-seg') : null;
      // a compact switch (the header on a narrow screen shows only the language in use): a tap moves to the next one
      const compact = b.classList.contains('isHeader') && window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
      if (chosen && LANGS.includes(chosen) && !(compact && chosen === lang)) {
        setLang(chosen);
      } else {
        setLang(nextLang(lang));
      }
    });
    return b;
  }

  function button(id, like, pos = 'after', extraClass = '') {
    if (document.getElementById(id) || !like || !like.parentNode) return null;
    const b = makeLangPill(id, extraClass);
    if (pos === 'before') like.parentNode.insertBefore(b, like);
    else if (pos === 'append') like.appendChild(b);
    else like.parentNode.insertBefore(b, like.nextSibling);
    return b;
  }

  function applyLogosAndClasses() {
    if (!document.getElementById('i18nStyle')) {
      const st = document.createElement('style'); st.id = 'i18nStyle';
      st.textContent =
        '.addaLogoEn,.addaLogoGrc,.addaLogoCop{display:none}' +
        'html:not(.lang-en) .addaLogoEn,html:not(.lang-grc) .addaLogoGrc,html:not(.lang-cop) .addaLogoCop{display:none!important}' +
        'html.lang-en img.addaRasterLogo,html.lang-grc img.addaRasterLogo,html.lang-cop img.addaRasterLogo{display:none!important}' +
        'html.lang-en .addaLogoEn{display:block}' +
        'html.lang-grc .addaLogoGrc{display:block}' +
        'html.lang-cop .addaLogoCop{display:block}' +
        'html.lang-en [data-furigana-toggle],html.lang-grc [data-furigana-toggle],html.lang-cop [data-furigana-toggle]{display:none!important}' +
        'html.lang-en #viewBattle #quizChoicesGrid .choice-btn[data-truncated="true"]:after{content:"Full"}' +
        'html.lang-grc #viewBattle #quizChoicesGrid .choice-btn[data-truncated="true"]:after{content:"Ὅλον"}' +
        'html.lang-cop #viewBattle #quizChoicesGrid .choice-btn[data-truncated="true"]:after{content:"Ⲧⲏⲣϥ̄"}' +
        'html.lang-grc{--serif:"Gentium Plus","Palatino Linotype","Palatino","Cardo","New Athena Unicode","Noto Serif","Times New Roman",Georgia,serif}' +
        'html.lang-grc body{font-family:"Gentium Plus","Palatino Linotype","Palatino","Noto Serif","Helvetica Neue",Arial,sans-serif}' +
        'html.lang-cop{--serif:"Antinoou","Noto Sans Coptic","Segoe UI Historic","New Athena Unicode","Apple Symbols",Georgia,serif}' +
        'html.lang-cop body{font-family:"Antinoou","Noto Sans Coptic","Segoe UI Historic","New Athena Unicode","Apple Symbols",sans-serif}' +
        '.addaLogoEn,.addaLogoGrc,.addaLogoCop{font-family:var(--serif,"Gentium Plus","Palatino Linotype",Georgia,serif);line-height:1.08;color:#e8cf8f;background:linear-gradient(180deg,#fff1c4 0%,#e6c47a 48%,#b98a3e 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 9px #0009);text-align:left}' +
        '.addaLogoEn .l1,.addaLogoGrc .l1,.addaLogoCop .l1{display:block;font-size:clamp(15px,1.6vw,22px);letter-spacing:.3em;font-weight:700;margin-bottom:.35em}' +
        '.addaLogoEn .l2,.addaLogoGrc .l2,.addaLogoCop .l2{display:block;font-size:clamp(34px,4.2vw,62px);font-weight:700;letter-spacing:.01em}' +
        '.addaLogoEn .l3,.addaLogoGrc .l3,.addaLogoCop .l3{display:block;font-size:clamp(16px,1.8vw,25px);letter-spacing:.2em;font-weight:700;margin-top:.45em}' +
        '.i18nLangPill{display:inline-flex;align-items:center;gap:2px;padding:4px 6px;min-height:34px;border-radius:999px;border:1px solid #d7c39a77;background:rgba(16,27,27,.84);color:#e9dfc8;font:600 11px/1 "Antinoou","Noto Sans Coptic","Segoe UI Historic","Apple Symbols",sans-serif;letter-spacing:.01em;cursor:pointer;white-space:nowrap;flex:none;backdrop-filter:blur(8px);transition:background .15s,border-color .15s}' +
        '.i18nLangPill:hover{background:rgba(32,52,49,.94);border-color:#efd69b}' +
        '.i18nLangPill .langSeg{padding:3px 5px;border-radius:999px;opacity:.68;transition:all .15s}' +
        '.i18nLangPill .langSeg.isActive{opacity:1;background:#d9bc7c;color:#14211f;font-weight:700}' +
        '.i18nLangPill .langSep{opacity:.38;font-size:9.5px}' +
        '.i18nLangPill.isOpening{position:absolute;z-index:13;top:max(28px,env(safe-area-inset-top));right:max(274px,calc(env(safe-area-inset-right) + 242px));min-height:44px;padding:4px 8px;font-size:11px}' +
        '.i18nLangPill.isHeader{min-height:32px;padding:3px 5px;font-size:10px;margin-left:auto}' +
        '.i18nLangPill.isBattle{min-height:36px;padding:4px 6px;margin-left:auto;margin-right:8px}' +
        '.i18nLangPill.isReader{min-height:36px;padding:4px 6px;margin-left:auto}' +
        '.i18nLangPill.isPrologue{min-height:38px;padding:4px 6px}' +
        '.i18nLangPill.isField{min-height:36px;padding:4px 6px;box-shadow:0 2px 10px #0006}' +
        '@media (max-width:767px){.i18nLangPill.isOpening{top:max(14px,env(safe-area-inset-top));right:max(180px,calc(env(safe-area-inset-right) + 170px));min-height:34px;padding:2px 4px;font-size:9.5px}.i18nLangPill.isHeader{padding:2px 4px;font-size:9px;min-height:28px}.i18nLangPill .langSeg{padding:2px 4px}}';
      document.head.appendChild(st);
    }
    for (const img of document.querySelectorAll('img.addaRasterLogo')) {
      if (!img.parentNode.querySelector('.addaLogoEn')) {
        const en = document.createElement('span');
        en.className = 'addaLogoEn'; en.setAttribute('data-no-i18n', ''); en.setAttribute('lang', 'en');
        en.innerHTML = '<span class="l1">LATE ANTIQUITY</span><span class="l2">Egypt &amp; Mesopotamia</span><span class="l3">AN ADVENTURE RPG</span>';
        img.parentNode.insertBefore(en, img.nextSibling);
      }
      if (!img.parentNode.querySelector('.addaLogoGrc')) {
        const gr = document.createElement('span');
        gr.className = 'addaLogoGrc'; gr.setAttribute('data-no-i18n', ''); gr.setAttribute('lang', 'grc');
        gr.innerHTML = '<span class="l1">ὙΣΤΕΡΑ ΑΡΧΑΙΟΤΗΣ</span><span class="l2">Αἴγυπτος καὶ Μεσοποταμία</span><span class="l3">ἹΣΤΟΡΙΚΗ ΠΕΡΙΗΓΗΣΙΣ</span>';
        img.parentNode.insertBefore(gr, img.nextSibling);
      }
      if (!img.parentNode.querySelector('.addaLogoCop')) {
        const cp = document.createElement('span');
        cp.className = 'addaLogoCop'; cp.setAttribute('data-no-i18n', ''); cp.setAttribute('lang', 'cop');
        cp.innerHTML = '<span class="l1">ⲦϨⲀⲈ Ⲛ̄ⲦⲘⲚ̄ⲦⲀⲢⲬⲀⲒⲞⲤ</span><span class="l2">Ⲕⲏⲙⲉ ⲙⲛ̄ Ⲙⲉⲥⲟⲡⲟⲧⲁⲙⲓⲁ</span><span class="l3">ⲠⲘⲞⲞϢⲈ Ⲛ̄ϨⲒⲤⲦⲞⲢⲒⲀ</span>';
        img.parentNode.insertBefore(cp, img.nextSibling);
      }
    }
    document.documentElement.classList.toggle('lang-en', lang === 'en');
    document.documentElement.classList.toggle('lang-grc', lang === 'grc');
    document.documentElement.classList.toggle('lang-cop', lang === 'cop');
  }

  function addButtons() {
    button('openingLangToggle', document.getElementById('openingSound'), 'before', 'isOpening');
    button('titleLangToggle', document.getElementById('titleCreditsBtn') || document.getElementById('titleSettingsBtn'), 'after');
    const gameHeader = document.querySelector('#gameConsoleRoot > header.gameHeader');
    if (gameHeader && !document.getElementById('headerLangToggle')) {
      gameHeader.appendChild(makeLangPill('headerLangToggle', 'isHeader'));
    }
    button('fieldLangToggle', document.getElementById('fieldGuideBtn'), 'after', 'isField');
    button('battleLangToggle', document.getElementById('battleExitButton'), 'before', 'isBattle');
    button('conversationLangToggle', document.getElementById('conversationFurigana') || document.getElementById('conversationInstant'), 'after');
    button('prologueLangToggle', document.getElementById('plVoice'), 'after', 'isPrologue');
    button('campAudioLangToggle', document.getElementById('campSound') || document.getElementById('campVoice'), 'after');
    button('readerLangToggle', document.getElementById('readerCloseBtn'), 'before', 'isReader');
    button('starterLangToggle', document.getElementById('starterChoiceClose'), 'before', 'isReader');
    button('voiceLangToggle', document.getElementById('voiceSettingsTitle'), 'after');
    syncButtons();
  }

  function init() {
    if (!langReady(lang)) {
      const want = lang;
      lang = 'ja';
      const seq = ++langReqSeq;
      ensureLang(want).then(() => {
        if (seq !== langReqSeq) return;
        tables[want] = null;
        if (langReady(want)) setLang(want);
      });
    } else ensureLang(lang);
    if (lang !== 'ja') getTable(lang);
    patchCanvas();
    if (typeof conversationInstant === 'function') {
      const prevInstant = conversationInstant;
      window.conversationInstant = function () { return lang !== 'ja' || prevInstant.apply(this, arguments); };
    }
    addButtons();
    applyLogosAndClasses();
    watch();
    if (lang !== 'ja') {
      document.documentElement.lang = lang;
      titleJa = document.title;
      walk(document.body);
    }
    window.I18N_READY = true;
  }

  return {
    init, setLang, lang: () => lang, translate, originalText, load,
    t: (s, code) => translate(s, code || lang),
    stats: (code = 'en') => {
      const tbl = getTable(code);
      return tbl ? { exact: tbl.exact.size, templates: tbl.templates.length } : { exact: 0, templates: 0 };
    },
  };
})();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => I18N.init(), { once: true });
else I18N.init();

