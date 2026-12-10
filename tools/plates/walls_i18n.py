"""Adds the strings of walls-built.json (plates.py) to wall_plates_i18n_src.json and writes
../patches/wall-plates-i18n.json. Strings already there are kept as they are."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = json.load(open(os.path.join(HERE, 'wall_plates_i18n_src.json')))
SUF = ['マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。',
       " Line drawings from Mariette's Dendérah, plates vol. I (1870); examine the record to see them.",
       ' Γραμμικαὶ εἰκόνες ἐκ τοῦ Μαριέττου «Δενδερά», τόμος πινάκων Α΄ (1870)· ἐξέτασον ἵνα αὐτὰς ἴδῃς.',
       ' Ϩⲉⲛⲥⲁϩ ⲛ̄ϩⲉⲛⲥⲙⲟⲧ ⲛⲉ ⲉⲃⲟⲗ ϩⲙ̄ ⲡϫⲱⲱⲙⲉ ⲛ̄Ⲙⲁⲣⲓⲉⲧⲧⲉ «Ⲇⲉⲛⲇⲉⲣⲁ», ⲡϫⲱⲱⲙⲉ ⲛ̄ⲡⲓⲛⲁⲝ 1 (1870)· ϣⲓⲛⲉ ⲛ̄ⲥⲱⲟⲩ ϫⲉ ⲉⲕⲉⲛⲁⲩ ⲉⲣⲟⲟⲩ.']
for w in json.load(open(os.path.join(HERE, 'walls-built.json'))):
    n = w['plates']; ja = '・'.join(map(str, n)); en = ', '.join(map(str, n)); one = len(n) == 1
    pt = ['（マリエット図版第1巻 第%s図）' % ja, ' (Mariette, plates vol. I, %s %s)' % ('pl.' if one else 'pls.', en),
          ' (Μαριέττου πίνακες Α΄, %s %s)' % ('πίναξ' if one else 'πίνακες', en), ' (Ⲙⲁⲣⲓⲉⲧⲧⲉ, ⲡⲓⲛⲁⲝ 1, %s)' % en]
    for key, vals in [(w['title'][0], w['title'][1:]), (w['text'][0], w['text'][1:]), (w['period'][0], w['period'][1:]),
                      (w['text'][0] + SUF[0], [w['text'][i] + SUF[i] for i in (1, 2, 3)]),
                      (w['title'][0] + pt[0], [w['title'][i] + pt[i] for i in (1, 2, 3)])]:
        src.setdefault(key, list(vals))
json.dump(src, open(os.path.join(HERE, 'wall_plates_i18n_src.json'), 'w'), ensure_ascii=False, indent=1)
out = {l: {k: v[i] for k, v in src.items()} for i, l in enumerate(['en', 'grc', 'cop'])}
json.dump(out, open(os.path.join(HERE, '..', 'patches', 'wall-plates-i18n.json'), 'w'), ensure_ascii=False, indent=1)
print(len(src), 'strings')
