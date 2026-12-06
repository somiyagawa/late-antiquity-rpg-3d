"""Faster loading of the hosted build.
- build_release.py: the English, Greek and Coptic dictionaries and the English and Coptic voice-pack indexes are
  written as lazy tags (type="application/json" data-src=...), like the kuromoji dictionary.
- i18n.js: a language's dictionary (and voice pack) is fetched when that language is chosen; a saved non-Japanese
  preference fetches only that language at start-up. In the single offline file everything is inline, so nothing
  changes there.
- furigana.js: in the hosted build the 23 MB reading dictionary is fetched 3 s after the page has loaded, instead
  of while the page is still loading.
usage: python3 patch_lazyload.py IN.html OUT.html   (also patches scripts/build_release.py, tools/i18n/i18n.js,
       tools/modules/furigana.js in place when run from the project folder with --tools)
"""
import os, sys

I18N = [
    ("  const tables = { en: null, grc: null, cop: null }; // lazily compiled { exact, byFirst, templates, cache }\n",
     "  const tables = { en: null, grc: null, cop: null }; // lazily compiled { exact, byFirst, templates, cache }\n"
     "  // Hosted build: dictionaries and voice packs of the other languages are fetched only when chosen.\n"
     "  const LAZY = { en: ['i18n-en.js', 'voice-pack-en.js'], grc: ['i18n-grc.js'], cop: ['i18n-cop.js', 'voice-pack-cop.js'] };\n"
     "  const fetched = {};\n"
     "  function fetchModule(name) {\n"
     "    if (fetched[name]) return fetched[name];\n"
     "    const tag = document.querySelector('script[data-offline-module=\"' + name + '\"][data-src]');\n"
     "    if (!tag) return Promise.resolve();\n"
     "    return (fetched[name] = new Promise(done => { const s = document.createElement('script'); s.src = tag.getAttribute('data-src'); s.onload = done; s.onerror = done; document.head.appendChild(s); }));\n"
     "  }\n"
     "  function ensureLang(code) { return Promise.all((LAZY[code] || []).map(fetchModule)); }\n"
     "  function langReady(code) { return code === 'ja' || Object.keys(dictFor(code)).length > 0; }\n"),
    ("  function setLang(v) {\n    v = normaliseLang(v);\n",
     "  function setLang(v) {\n    v = normaliseLang(v);\n"
     "    if (!langReady(v)) { ensureLang(v).then(() => { tables[v] = null; if (langReady(v)) setLang(v); }); return; }\n"
     "    ensureLang(v);\n"),
    ("  function init() {\n    if (lang !== 'ja') getTable(lang);\n",
     "  function init() {\n"
     "    if (!langReady(lang)) { const want = lang; lang = 'ja'; ensureLang(want).then(() => { tables[want] = null; if (langReady(want)) setLang(want); }); }\n"
     "    else ensureLang(lang);\n"
     "    if (lang !== 'ja') getTable(lang);\n"),
]
FURI = [
    ("    if (typeof I18N !== 'undefined' && I18N.lang && I18N.lang() !== 'ja') return;   // no readings in non-Japanese modes\n    loading = true;\n",
     "    if (typeof I18N !== 'undefined' && I18N.lang && I18N.lang() !== 'ja') return;   // no readings in non-Japanese modes\n"
     "    // Hosted build: fetch the reading dictionary only after the page has finished loading.\n"
     "    if (!window.__furiganaGo && document.querySelector('script[data-offline-module=\"kuromoji-dict.js\"][data-src]')) {\n"
     "      if (!window.__furiganaWait) { window.__furiganaWait = 1; const go = () => setTimeout(() => { window.__furiganaGo = 1; start(); }, 3000);\n"
     "        if (document.readyState === 'complete') go(); else addEventListener('load', go, {once: true}); }\n"
     "      return;\n"
     "    }\n"
     "    loading = true;\n"),
]
BUILD = [
    ("    if lazy and name in ('kuromoji-dict.js', 'kuromoji.js'):\n        # FURIGANA loads these after the game starts, only when readings are enabled.\n",
     "    if lazy and name in ('kuromoji-dict.js', 'kuromoji.js', 'i18n-en.js', 'i18n-grc.js', 'i18n-cop.js', 'voice-pack-en.js', 'voice-pack-cop.js'):\n"
     "        # FURIGANA loads the kuromoji files after the page has loaded; I18N loads a language's dictionary and\n"
     "        # voice pack when that language is chosen.\n"),
]


def apply(text, pairs, where):
    for old, new in pairs:
        if new in text: raise SystemExit(f'{where}: already patched')
        n = text.count(old)
        if n != 1: raise SystemExit(f'{where}: anchor found {n}x: {old[:80]!r}')
        text = text.replace(old, new)
    return text


def module(d, name, pairs):
    tag = f'<script data-offline-module="{name}">'
    a = d.index(tag) + len(tag); b = d.index('</script>', a)
    return d[:a] + apply(d[a:b], pairs, name) + d[b:]


if __name__ == '__main__':
    if sys.argv[1] == '--tools':
        for path, pairs in [('scripts/build_release.py', BUILD), ('tools/i18n/i18n.js', I18N), ('tools/modules/furigana.js', FURI)]:
            t = open(path, encoding='utf-8').read()
            try: open(path, 'w', encoding='utf-8').write(apply(t, pairs, path)); print('patched', path)
            except SystemExit as e: print(path, e)
        sys.exit()
    src, dst = sys.argv[1:]
    d = open(src, 'rb').read().decode('utf-8')
    d = module(d, 'i18n.js', I18N)
    d = module(d, 'furigana.js', FURI)
    open(dst, 'wb').write(d.encode('utf-8'))
    print('patched', len(d))
