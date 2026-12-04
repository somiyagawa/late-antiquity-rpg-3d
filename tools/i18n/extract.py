"""Extract the Japanese display strings of the game into translation units.
usage: python3 extract.py GAME.html OUTDIR
Writes OUTDIR/units.json: [{"ja": text, "mod": module, "ctx": const/function name, "phase": 1|2}]
Strings are split at HTML tags; JS escapes are decoded; template literals keep ${...} verbatim.
"""
import html, json, re, sys
src, out = sys.argv[1], sys.argv[2]
d = open(src, encoding='utf-8').read()
J = re.compile(r'[ぁ-んァ-ヶ一-龯々]')
SKIP = {'kuromoji-dict.js', 'kuromoji.js', 'voice-pack.js', 'voice-pack-en.js', 'voice-pack-cop.js', 'study-art.js', 'field-paintings.js', 'people-portraits.js', 'mihr3d-engine.js',
        'i18n.js', 'i18n-en.js', 'i18n-grc.js', 'i18n-cop.js', 'game-juice.js'}
PHASE1_MODULES = {'game.js', 'prologue.js', 'battle-reactions.js', 'battle-feedback.js', 'field-rules.js', 'light-meal.js', 'map-geography.js',
                  'narrative-era.js', 'web-app.js', 'realistic-voices.js', 'furigana.js', 'modal-accessibility.js'}
PHASE2_CONSTS = {'ARCH_PLAN_DATA', 'DISTRICT_CONTENT', 'CITY_EVIDENCE', 'CODEX_ARTICLES', 'LANDSCAPE_CAPTIONS', 'DISTRICT_LAYOUTS', 'HISTORICAL_PLACES', 'SANCTUARY_ROOMS'}


def decode_js(s):
    def rep(m):
        e = m.group(1)
        if e.startswith('u{'): return chr(int(e[2:-1], 16))
        if e.startswith('u'): return chr(int(e[1:], 16))
        if e.startswith('x'): return chr(int(e[1:], 16))
        return {'n': '\n', 't': '\t', 'r': '', 'b': '', 'f': '', 'v': '', '0': '\0'}.get(e, e)
    return re.sub(r'\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)', rep, s, flags=re.S)


def pieces(text):
    """Split at markup, return display fragments that contain Japanese."""
    res = []
    for part in re.split(r'<[^<>]*>', text):
        part = html.unescape(part)
        for line in re.split(r'\n{2,}', part):
            t = line.strip()
            if t and J.search(t): res.append(t)
    return res


lit = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`", re.S)
units = {}


def add(t, mod, ctx, phase):
    if t not in units: units[t] = {'ja': t, 'mod': mod, 'ctx': ctx, 'phase': phase}
    elif phase < units[t]['phase']: units[t].update(mod=mod, ctx=ctx, phase=phase)


def scan_js(name, js):
    i, n, q, ctx = 0, len(js), None, ''
    decl = re.compile(r'(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)')
    line_start_ctx = {}
    # remember the nearest preceding declaration for each literal
    decls = [(m.start(), m.group(1)) for m in decl.finditer(js)]
    di = 0
    while i < n:
        c = js[i]
        if js.startswith('//', i):
            j = js.find('\n', i); i = n if j < 0 else j; continue
        if js.startswith('/*', i):
            j = js.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c in '\'"`':
            m = lit.match(js, i)
            if not m: i += 1; continue
            while di < len(decls) and decls[di][0] < i: ctx = decls[di][1]; di += 1
            raw = m.group(1) if m.group(1) is not None else m.group(2) if m.group(2) is not None else m.group(3)
            if raw and J.search(raw):
                text = decode_js(raw) if c != '`' else decode_js(raw)
                phase = 1 if name in PHASE1_MODULES and ctx not in PHASE2_CONSTS else 2
                for p in pieces(text): add(p, name, ctx, phase)
            i = m.end(); continue
        i += 1


for m in re.finditer(r'<script data-offline-module="([^"]+)">(.*?)</script>', d, re.S):
    if m.group(1) in SKIP: continue
    scan_js(m.group(1), m.group(2))
page = re.sub(r'<script[^>]*>.*?</script>', '', d, flags=re.S)
page = re.sub(r'<style[^>]*>.*?</style>', '', page, flags=re.S)
for t in re.findall(r'>([^<>]+)<', page):
    for p in pieces(t): add(p, 'index.html', 'html', 1)
for a in re.findall(r'(?:aria-label|title|placeholder|alt|content)="([^"]*)"', page):
    for p in pieces(a): add(p, 'index.html', 'attr', 1)
for t in re.findall(r'<title>([^<]*)</title>', d):
    for p in pieces(t): add(p, 'index.html', 'title', 1)
U = list(units.values())
json.dump(U, open(out + '/units.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
for ph in (1, 2):
    sel = [u for u in U if u['phase'] == ph]
    print('phase', ph, len(sel), 'units', sum(len(u['ja']) for u in sel), 'chars')
