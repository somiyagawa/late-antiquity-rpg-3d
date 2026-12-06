#!/usr/bin/env python3
"""Turn library-scrolls.txt into the two files the game uses.

  python3 tools/patches/library_scrolls_gen.py            writes library-scrolls-data.js and library-scrolls-i18n.json
  python3 tools/patches/library_scrolls_gen.py --check    also asks Wikipedia whether every article given as a source exists
  python3 tools/patches/library_scrolls_gen.py --openings looks for the first words of every opening in the Greek Wikisource
                                                          (found = the wording is attested there; not found proves nothing)

A Japanese string that the game's dictionaries (tools/i18n/i18n-*.js) already translate differently keeps its old translation.
The Coptic display has no translations of its own for the titles: it shows the Greek title in Coptic letters
(a mechanical letter-for-letter change, not a Sahidic translation).
"""
import json, os, re, subprocess, sys, unicodedata, urllib.parse
here = os.path.dirname(os.path.abspath(__file__))
groups, rolls, cur = [], {}, None
for line in open(os.path.join(here, 'library-scrolls.txt'), encoding='utf-8'):
    line = line.rstrip('\n')
    if line.startswith('@'):
        k, ja, en, grc, ids = [x.strip() for x in line[1:].split('|')]
        groups.append({'id': k, 'ja': ja, 'en': en, 'grc': grc, 'rolls': ids.split()})
    elif re.match(r'#\w+$', line): cur = rolls[line[1:]] = {}
    elif cur is not None and re.match(r'[a-zA-Z]: ', line): cur[line[0]] = line[3:].strip()
    elif not line.strip(): cur = None if cur == {} else cur
for g in groups:
    for r in g['rolls']: assert r in rolls, r
for k, r in rolls.items():
    for f in 'Gwtpde': assert f in r, (k, f)
    for f in 'tp': assert r[f].count(' | ') == 1, (k, f)

COP = dict(zip('αβγδεζηθικλμνξοπρστυφχψω', 'ⲁⲃⲅⲇⲉⲍⲏⲑⲓⲕⲗⲙⲛⲝⲟⲡⲣⲥⲧⲩⲫⲭⲯⲱ'))
def coptic(greek):
    out = []
    for word in greek.split(' '):
        d = unicodedata.normalize('NFD', word)
        rough = '̔' in d[:3]
        w = ''.join(c for c in d if not unicodedata.combining(c)).replace('ς', 'σ').replace('΄', '').replace('᾽', '')
        t = ''.join((COP[c.lower()].upper() if c.isupper() else COP[c]) if c.lower() in COP else c for c in w)
        if rough: t = ('Ϩ' + t[0].lower() + t[1:]) if t[:1].isupper() else 'ϩ' + t
        out.append(t)
    return ' '.join(out)

data = {'groups': {g['id']: {'label': g['ja'], 'rolls': g['rolls']} for g in groups}, 'rolls': {}}
en, grc, cop = {}, {}, {}
for g in groups: en[g['ja']] = g['en']; grc[g['ja']] = g['grc']; cop[g['ja']] = coptic(g['grc'])
for k, r in rolls.items():
    t, te = r['t'].split(' | '); p, pe = r['p'].split(' | ')
    data['rolls'][k] = {x: y for x, y in {'g': r.get('g', ''), 'i': r.get('i', ''), 'q': 1 if r.get('q') else '', 'w': r['w'], 't': t, 'p': p, 'd': r['d']}.items() if y}
    en[t] = te; en[p] = pe; en[r['d']] = r['e']; grc[t] = r['G']
    if 'g' in r: cop[t] = coptic(r['G'])
ui = json.load(open(os.path.join(here, 'library-scrolls-ui.json'), encoding='utf-8'))
for lang, d in (('en', en), ('grc', grc), ('cop', cop)): d.update(ui.get(lang, {}))
# A translation the game already has is left as it is: such entries are not written to library-scrolls-i18n.json.
for lang, d in (('en', en), ('grc', grc), ('cop', cop)):
    have = os.path.join(here, '..', 'i18n', 'i18n-%s.js' % lang)
    if not os.path.exists(have): continue
    m = re.search(r'window\.I18N_%s_DICT = (\{.*\});' % lang.upper(), open(have, encoding='utf-8').read(), re.S)
    dic = json.loads(m.group(1)); kept = [k for k in d if k in dic and dic[k] != d[k]]
    for k in kept: del d[k]
    if kept: print(lang, 'keeps the translation it already has for:', '、'.join(kept))
js = '/*mh-library-scroll-data*/\nconst LIBRARY_SCROLL_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n/*mh-library-scroll-data-end*/\n'
open(os.path.join(here, 'library-scrolls-data.js'), 'w', encoding='utf-8').write(js)
json.dump({'en': en, 'grc': grc, 'cop': cop}, open(os.path.join(here, 'library-scrolls-i18n.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(rolls), 'rolls in', len(groups), 'groups;', sum(1 for r in rolls.values() if 'i' in r), 'with opening words; en', len(en), 'grc', len(grc), 'cop', len(cop))
used = [r for g in groups for r in g['rolls']]
print('not on a shelf:', [k for k in rolls if k not in used])

if '--check' in sys.argv:
    titles = sorted({r['w'] for r in rolls.values()}); bad = []
    for i in range(0, len(titles), 40):
        q = urllib.parse.urlencode({'action': 'query', 'titles': '|'.join(titles[i:i + 40]), 'format': 'json'})
        out = subprocess.run(['curl', '-s', '-m', '40', 'https://en.wikipedia.org/w/api.php?' + q], capture_output=True, text=True).stdout
        try: res = json.loads(out)
        except ValueError: sys.exit('Wikipedia did not answer: ' + out[:120].replace('\n', ' '))
        for pg in res['query']['pages'].values():
            if 'missing' in pg or 'invalid' in pg: bad.append(pg.get('title'))
        for n in res['query'].get('normalized', []): print('  normalised', n)
    print('Wikipedia articles checked:', len(titles), 'missing:', bad)

if '--openings' in sys.argv:
    import time
    found, lost = [], []
    for k, r in rolls.items():
        if 'i' not in r: continue
        words = [w for w in re.sub(r"[.,;·]", '', r['i']).split() if len(w) > 1][:4]
        q = urllib.parse.urlencode({'action': 'query', 'list': 'search', 'srsearch': '"' + ' '.join(words) + '"', 'srlimit': '1', 'format': 'json'})
        out = subprocess.run(['curl', '-s', '-m', '40', 'https://el.wikisource.org/w/api.php?' + q], capture_output=True, text=True).stdout
        try: hits = json.loads(out)['query']['search']
        except (ValueError, KeyError): sys.exit('Wikisource did not answer: ' + out[:120].replace('\n', ' '))
        (found if hits else lost).append(k + ('=' + hits[0]['title'] if hits else '')); time.sleep(1.2)
    print('openings found in the Greek Wikisource:', len(found)); print(' ', '; '.join(found)); print('not found there:', lost)
