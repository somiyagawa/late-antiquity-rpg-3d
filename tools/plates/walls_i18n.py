"""Adds the strings of walls-built.json (plates.py) to wall_plates_i18n_src.json and writes
../patches/wall-plates-i18n.json. Strings already there are kept as they are."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = json.load(open(os.path.join(HERE, 'wall_plates_i18n_src.json')))
for w in json.load(open(os.path.join(HERE, 'walls-built.json'))):
    n = w['plates']; ja = '・'.join(map(str, n)); en = ', '.join(map(str, n)); one = len(n) == 1
    SUF, P = w['short'], w['pt']
    pt = ['（%s 第%s図）' % (P[0], ja), ' (%s, %s %s)' % (P[1], 'pl.' if one else 'pls.', en),
          ' (%s, %s %s)' % (P[2], 'πίναξ' if one else 'πίνακες', en), ' (%s, %s)' % (P[3], en)]
    for key, vals in [(w['title'][0], w['title'][1:]), (w['text'][0], w['text'][1:]), (w['period'][0], w['period'][1:]),
                      (w['text'][0] + SUF[0], [w['text'][i] + SUF[i] for i in (1, 2, 3)]),
                      (w['title'][0] + pt[0], [w['title'][i] + pt[i] for i in (1, 2, 3)])]:
        src.setdefault(key, list(vals))
for v in json.load(open(os.path.join(HERE, 'walls.json')))['sources'].values():
    if v.get('author_tr'): src.setdefault(v['author'], v['author_tr'])
json.dump(src, open(os.path.join(HERE, 'wall_plates_i18n_src.json'), 'w'), ensure_ascii=False, indent=1)
out = {l: {k: v[i] for k, v in src.items()} for i, l in enumerate(['en', 'grc', 'cop'])}
json.dump(out, open(os.path.join(HERE, '..', 'patches', 'wall-plates-i18n.json'), 'w'), ensure_ascii=False, indent=1)
print(len(src), 'strings')
