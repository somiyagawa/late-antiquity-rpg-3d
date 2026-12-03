"""List the display texts that have no English yet and split them into translation chunks.
usage: python3 todo.py [N_CHUNKS]
Needs units.json (from extract.py) and i18n-en.js in this folder. Writes todo_chunkK.json files:
[{"id", "ja", "where"}]. Translate each into todo_outK.json ({id: english}, following glossary.md), then run
  python3 build_dict.py i18n-en.js todo_out1.json todo_out2.json ...
"""
import json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
n = int(sys.argv[1]) if len(sys.argv) > 1 else 1
units = json.load(open(os.path.join(here, 'units.json'), encoding='utf-8'))
txt = open(os.path.join(here, 'i18n-en.js'), encoding='utf-8').read()
d = json.loads(re.search(r'window\.I18N_EN_DICT = (\{.*\});\s*$', txt, re.S).group(1))
PH = re.compile(r'\$\{[^}]*\}|\{(?:to|from|s)\}')


def norm(ja):
    it = iter(range(99))
    return PH.sub(lambda m: '${%d}' % next(it), ja)


changed = False
for i, u in enumerate(units):
    if 'id' not in u: u['id'] = 'w%05d' % i; changed = True
if changed: json.dump(units, open(os.path.join(here, 'units.json'), 'w', encoding='utf-8'), ensure_ascii=False)
todo = [u for u in units
        if not (u['mod'] == 'furigana.js' and u['ctx'] in ('OVERRIDES', 'AFTER_NAME', 'TOKEN_FIX', 'CONTEXT_FIX'))
        and u['ja'] not in d and norm(u['ja']) not in d]
total = sum(len(u['ja']) for u in todo)
print(len(todo), 'units without English,', total, 'characters')
if not todo: sys.exit()
target, chunks, size = total / n, [[]], 0
for u in todo:
    if size > target and len(chunks) < n: chunks.append([]); size = 0
    chunks[-1].append({'id': u['id'], 'ja': u['ja'], 'where': u['mod'] + ' / ' + u['ctx']}); size += len(u['ja'])
for k, c in enumerate(chunks, 1):
    json.dump(c, open(os.path.join(here, f'todo_chunk{k}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'todo_chunk{k}.json', len(c), 'units')
