
/* V21: English display. The game keeps its Japanese source text; when English is chosen, every text
 * node, a few attributes (title, aria-label, placeholder, alt), the page title and canvas-drawn text are
 * looked up in window.I18N_EN_DICT (module i18n-en.js: {japanese: english}) and replaced on screen.
 * The original Japanese of each node is remembered, so switching back restores it exactly.
 * Lookup order for one line of text: exact entry → ${...} template entry → a sequence of known pieces
 * (only when the whole line is covered; otherwise the line stays Japanese). Recorded voices stay Japanese.
 */
const I18N = (() => {
  'use strict';
  const KEY = 'adda_lang';
  const JP = /[ぁ-ゖァ-ヺ一-鿿々〆ヶ]/;
  const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'PRE', 'RT']);
  const PUNCT = {'。': '. ', '、': ', ', '，': ', ', '（': ' (', '）': ') ', '「': '“', '」': '”', '『': '', '』': '', '・': ' · ', '：': ': ', '／': ' / ', '　': ' ', '！': '! ', '？': '? ', '〜': '–', '～': '–', '…': '…', '〔': '[', '〕': '] ', '【': '[', '】': '] ', '《': '“', '》': '”'};
  let lang = readPref();
  let exact = new Map(), byFirst = new Map(), templates = [];
  const cache = new Map();
  const origText = new WeakMap();      // text node -> {ja, en}
  const origAttr = new WeakMap();      // element -> {attr: {ja, en}}
  let observer = null, busy = false;

  function readPref() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'ja') return q;
      const h = String(window.location.hash || '');
      if (/(?:^|[#&?])lang=en(?:$|&)/.test(h)) return 'en';
      if (/(?:^|[#&?])lang=ja(?:$|&)/.test(h)) return 'ja';
      return localStorage.getItem(KEY) === 'en' ? 'en' : 'ja';
    } catch (e) { return 'ja'; }
  }
  function writePref(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* per-viewer setting */ } }

  function load(dict) {
    exact = new Map(); byFirst = new Map(); templates = [];
    for (const [ja, en] of Object.entries(dict || {})) {
      if (typeof en !== 'string' || !en) continue;
      const k = ja.trim();
      if (/\$\{[^}]*\}|\{(?:to|from|s)\}/.test(k)) {
        const names = [];
        const re = new RegExp('^' + k.split(/(\$\{[^}]*\}|\{(?:to|from|s)\})/).map(p => {
          if (/^(\$\{[^}]*\}|\{(?:to|from|s)\})$/.test(p)) { names.push(p); return '(.+?)'; }
          return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('') + '$', 's');
        const fixedLen = k.replace(/\$\{[^}]*\}|\{(?:to|from|s)\}/g, '').replace(/\s/g, '').length;
        if (fixedLen < 2) continue;   // a template that is only slots would match anything
        templates.push({re, names, en, fixed: k.replace(/\$\{[^}]*\}|\{(?:to|from|s)\}/g, '').length});
        continue;
      }
      exact.set(k, en);
      // pieces used to cover a line made by joining fragments; skip particles and single characters
      if (k.length >= 2 && !/^[ぁ-ゖー]{1,3}$/.test(k)) {
        const c = k[0];
        if (!byFirst.has(c)) byFirst.set(c, []);
        byFirst.get(c).push(k);
      }
    }
    for (const list of byFirst.values()) list.sort((a, b) => b.length - a.length);
    templates.sort((a, b) => b.fixed - a.fixed);
    cache.clear();
  }

  const needsSpace = (a, b) => /[A-Za-z0-9.,;:!?)”’]$/.test(a) && /^[A-Za-z0-9(“‘]/.test(b);
  function join(parts) {
    let s = '';
    for (const p of parts) { if (!p) continue; s += (s && needsSpace(s, p) ? ' ' : '') + p; }
    return s.replace(/ {2,}/g, ' ').replace(/ ([.,;:!?)\]])/g, '$1').trim();
  }

  function line(text, depth = 0) {
    const t = text.trim();
    if (!t || !JP.test(t)) return text;
    if (exact.has(t)) return exact.get(t);
    for (const tp of templates) {
      const m = tp.re.exec(t);
      if (!m) continue;
      let out = tp.en;
      tp.names.forEach((n, i) => { const v = m[i + 1]; out = out.split(n).join(JP.test(v) && depth < 3 && v !== t ? (line(v, depth + 1) ?? v) : v); });
      if (!JP.test(out)) return out;
    }
    // cover the line with known pieces, longest first
    const parts = []; let i = 0, plain = '';
    while (i < t.length) {
      const list = byFirst.get(t[i]);
      let hit = null;
      if (list) for (const k of list) if (t.startsWith(k, i)) { hit = k; break; }
      if (hit) { if (plain) { parts.push(plain); plain = ''; } parts.push(exact.get(hit)); i += hit.length; continue; }
      const c = t[i];
      if (JP.test(c)) return null;
      plain += PUNCT[c] !== undefined ? PUNCT[c] : c; i++;
    }
    if (plain) parts.push(plain);
    return join(parts);
  }

  function translate(text) {
    if (lang !== 'en' || text == null) return text;
    const s = String(text);
    if (!JP.test(s)) return s;
    if (cache.has(s)) return cache.get(s);
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    // One-character map and room markers (宿, 殿, 話 …) must stay icon-sized.
    if (s.trim().length === 1) {
      const w = exact.get(s.trim());
      const res = w ? lead + (w.length <= 4 ? w : w[0].toUpperCase()) + trail : s;
      cache.set(s, res);
      return res;
    }
    const lines = s.trim().split('\n');
    let changed = false;
    const out = lines.map(l => { const r = line(l); if (r == null) return l; if (r !== l) changed = true; return r; }).join('\n');
    const res = changed ? lead + out + trail : s;
    if (cache.size > 6000) cache.clear();
    cache.set(s, res);
    return res;
  }

  function skipped(el) {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      if (SKIP.has(e.tagName) || e.isContentEditable || (e.hasAttribute && e.hasAttribute('data-no-i18n'))) return true;
    }
    return false;
  }

  function doText(n) {
    const v = n.nodeValue;
    const rec = origText.get(n);
    if (rec && v === rec.en) return;
    if (!JP.test(v) || skipped(n.parentElement)) return;
    const en = translate(v);
    if (en !== v) { origText.set(n, {ja: v, en}); n.nodeValue = en; }
  }
  function doAttrs(el) {
    if (!el.getAttribute || skipped(el)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v || !JP.test(v)) continue;
      const en = translate(v);
      if (en === v) continue;
      const rec = origAttr.get(el) || {};
      rec[a] = {ja: v, en}; origAttr.set(el, rec);
      el.setAttribute(a, en);
    }
  }
  function walk(root) {
    if (lang !== 'en' || !root) return;
    busy = true;
    try {
      if (root.nodeType === 3) { doText(root); return; }
      if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      if (root.nodeType === 1) doAttrs(root);
      let n;
      while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
      if (document.title && JP.test(document.title)) document.title = translate(document.title);
    } finally { busy = false; if (observer) observer.takeRecords(); }
  }
  function restore() {
    const w = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { const r = origText.get(n); if (r && n.nodeValue === r.en) n.nodeValue = r.ja; origText.delete(n); continue; }
      const rec = origAttr.get(n);
      if (rec) { for (const [a, r] of Object.entries(rec)) if (n.getAttribute(a) === r.en) n.setAttribute(a, r.ja); origAttr.delete(n); }
    }
    if (titleJa) document.title = titleJa;
  }

  function watch() {
    if (observer) return;
    observer = new MutationObserver(records => {
      if (busy || lang !== 'en') return;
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
    observer.observe(document.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }

  // Canvas text (2D map labels, textures of 3D labels) is translated when it is drawn.
  function patchCanvas() {
    const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
    if (!P || P.__i18n) return;
    for (const fn of ['fillText', 'strokeText', 'measureText']) {
      const orig = P[fn];
      P[fn] = function (text, ...rest) { return orig.call(this, lang === 'en' ? translate(text) : text, ...rest); };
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
        const rec = origText.get(n);
        out += rec ? rec.ja : (n.nodeValue || '');
      }
      return out;
    }
    return String(target);
  }

  let titleJa = '';
  function setLang(v) {
    v = v === 'en' ? 'en' : 'ja';
    if (v === lang) { syncButtons(); return; }
    lang = v; writePref(v);
    document.documentElement.lang = v;
    englishLogo();
    if (v === 'en') {
      if (typeof FURIGANA !== 'undefined' && FURIGANA.strip) FURIGANA.strip();
      if (!titleJa && document.title && JP.test(document.title)) titleJa = document.title;
      walk(document.body);
    } else {
      restore();
      if (typeof FURIGANA !== 'undefined' && FURIGANA.enabled && FURIGANA.enabled()) FURIGANA.annotate(document.body);
    }
    cache.clear();
    syncButtons();
    try { window.dispatchEvent(new CustomEvent('adda-lang-change', {detail: {lang: v}})); } catch (e) {}
    try { if (typeof renderHUD === 'function') renderHUD(); } catch (e) { /* the HUD redraws on its own too */ }
    if (typeof showToast === 'function') {
      const hasEnVoice = typeof window !== 'undefined' && window.REALISTIC_VOICE_PACK_EN && Object.keys(window.REALISTIC_VOICE_PACK_EN.clips || {}).length > 0;
      showToast(v === 'en' ? (hasEnVoice ? 'Switched to English (text & voices).' : 'English display enabled.') : '日本語表示に戻しました');
    }
  }
  function syncButtons() {
    for (const b of document.querySelectorAll('[data-lang-toggle]')) {
      b.textContent = lang === 'en' ? '日本語' : 'English';
      b.setAttribute('aria-label', lang === 'en' ? '日本語表示に切り替える' : 'Switch to English');
      b.setAttribute('lang', lang === 'en' ? 'ja' : 'en');
    }
  }
  function button(id, like) {
    if (document.getElementById(id) || !like) return;
    const b = document.createElement('button');
    b.id = id; b.type = 'button'; b.className = like.className;
    b.setAttribute('data-lang-toggle', ''); b.setAttribute('data-no-i18n', ''); b.setAttribute('data-no-furigana', '');
    b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); setLang(lang === 'en' ? 'ja' : 'en'); });
    like.parentNode.insertBefore(b, like.nextSibling);
  }
  // The title logo is a picture of Japanese lettering; in English an English wordmark replaces it.
  function englishLogo() {
    if (!document.getElementById('i18nStyle')) {
      const st = document.createElement('style'); st.id = 'i18nStyle';
      st.textContent = '.addaLogoEn{display:none}html.lang-en img.addaRasterLogo{display:none!important}html.lang-en .addaLogoEn{display:block}html.lang-en [data-furigana-toggle]{display:none!important}'
        + '.addaLogoEn{font-family:Georgia,"Times New Roman",serif;line-height:1.05;color:#e8cf8f;background:linear-gradient(180deg,#fff1c4 0%,#e6c47a 48%,#b98a3e 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 9px #0009);text-align:left}'
        + '.addaLogoEn .l1{display:block;font-size:clamp(15px,1.6vw,22px);letter-spacing:.42em;font-weight:700;margin-bottom:.35em}'
        + '.addaLogoEn .l2{display:block;font-size:clamp(38px,4.6vw,66px);font-weight:700;letter-spacing:.01em}'
        + '.addaLogoEn .l3{display:block;font-size:clamp(17px,1.9vw,27px);letter-spacing:.28em;font-weight:700;margin-top:.45em}';
      document.head.appendChild(st);
    }
    for (const img of document.querySelectorAll('img.addaRasterLogo')) {
      if (img.nextElementSibling && img.nextElementSibling.classList.contains('addaLogoEn')) continue;
      const span = document.createElement('span'); span.className = 'addaLogoEn'; span.setAttribute('data-no-i18n', ''); span.setAttribute('lang', 'en');
      span.innerHTML = '<span class="l1">LATE ANTIQUITY</span><span class="l2">Egypt &amp; Mesopotamia</span><span class="l3">AN ADVENTURE RPG</span>';
      img.parentNode.insertBefore(span, img.nextSibling);
    }
    document.documentElement.classList.toggle('lang-en', lang === 'en');
  }
  function addButtons() {
    button('titleLangToggle', document.getElementById('titleCreditsBtn') || document.getElementById('titleSettingsBtn'));
    button('campLangToggle', document.getElementById('campFurigana') || document.getElementById('starterMenuButton'));
    button('conversationLangToggle', document.getElementById('conversationFurigana') || document.getElementById('conversationInstant'));
    syncButtons();
  }

  function init() {
    load(window.I18N_EN_DICT);
    patchCanvas();
    // The typewriter shows partial Japanese lines that cannot be looked up; in English show whole lines.
    // The Japanese text itself is kept, so the recorded Japanese voice still matches it.
    if (typeof conversationInstant === 'function') {
      const prevInstant = conversationInstant;
      window.conversationInstant = function () { return lang === 'en' || prevInstant.apply(this, arguments); };
    }
    addButtons();
    englishLogo();
    watch();
    if (lang === 'en') {
      document.documentElement.lang = 'en';
      titleJa = document.title;
      walk(document.body);
    }
    window.I18N_READY = true;
  }
  return {init, setLang, lang: () => lang, translate, originalText, load, stats: () => ({exact: exact.size, templates: templates.length})};
})();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => I18N.init(), {once: true});
else I18N.init();
