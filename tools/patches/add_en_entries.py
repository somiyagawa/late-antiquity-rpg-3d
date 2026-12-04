"""Add entries to the English dictionary inside the game without replacing the module.
usage: python3 add_en_entries.py IN.html OUT.html entries.json   ({"日本語": "English"})"""
import json, re, sys
src, dst, extra = sys.argv[1:]
d = open(src, 'rb').read().decode('utf-8')
tag = '<script data-offline-module="i18n-en.js">'
a = d.index(tag) + len(tag); b = d.index('</script>', a)
js = d[a:b]
m = re.search(r'window\.I18N_EN_DICT = (\{.*\});', js, re.S)
dic = json.loads(m.group(1)); add = json.load(open(extra, encoding='utf-8'))
new = [k for k in add if k not in dic]; dic.update(add)
js = js[:m.start(1)] + json.dumps(dic, ensure_ascii=False, separators=(',', ':')) + js[m.end(1):]
open(dst, 'wb').write((d[:a] + js + d[b:]).encode('utf-8'))
print('added', len(new), 'of', len(add))
