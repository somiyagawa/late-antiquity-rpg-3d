#!/usr/bin/env python3
"""Add display names to the English / Koine Greek / Sahidic Coptic dictionaries inside the game.

  python3 tools/patches/add_dict_entries.py IN.html OUT.html entries.json
  entries.json: {"en": {"日本語": "English"}, "grc": {"日本語": "Ἑλληνιστί"}, "cop": {"日本語": "ⲙ̄ⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ"}}

Works on bytes (the file is too large to decode); only the dictionary modules themselves are decoded.
Running it again on its own output changes nothing.
"""
import json, re, sys
src, dst, extra = sys.argv[1:]
d = open(src, 'rb').read()
add = json.load(open(extra, encoding='utf-8'))
for lang, entries in add.items():
    tag = b'<script data-offline-module="i18n-%s.js">' % lang.encode()
    assert d.count(tag) == 1, (lang, d.count(tag))
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    js = d[a:b].decode('utf-8')
    m = re.search(r'window\.I18N_%s_DICT = (\{.*\});' % lang.upper(), js, re.S)
    dic = json.loads(m.group(1))
    same = json.dumps(dic, ensure_ascii=False, separators=(',', ':')) == m.group(1)
    new = [k for k in entries if dic.get(k) != entries[k]]
    dic.update(entries)
    js = js[:m.start(1)] + json.dumps(dic, ensure_ascii=False, separators=(',', ':')) + js[m.end(1):]
    d = d[:a] + js.encode('utf-8') + d[b:]
    print(lang, 'added or changed', len(new), 'of', len(entries), '' if same else '(the module was re-serialised)')
open(dst, 'wb').write(d)
