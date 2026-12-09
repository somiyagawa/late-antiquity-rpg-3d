import json,re,sys
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/'
ms=open(R+'public/assets/modules/monument-sites.js',encoding='utf-8').read()
m=re.search(r"      scope: '(神殿の平面は[^']*)',",ms); scope=m.group(1)
pyl='第一塔門の外面の両翼では、プトレマイオス12世ネオス・ディオニュソスが敵を打ち据える。中央の門はネクタネボ1世、西翼の門はプトレマイオス6世の時代のもの。現代の案内では幅約45.5 m・高さ約18 m。'
oldk='第一塔門（幅約45.5 m・高さ約18 m）と第二塔門（幅約32 m・高さ約12 m）の寸法は記録に基づき、前庭・生誕殿・前室・聖所の大きさ、柱の数、柱の間隔、二つの塔門を結ぶ軸の角度は、島の平面図を参照した概略です。メロエの使節パサンは実在の人物ですが、アッダーとの対面と台詞は創作です。神官・巡礼の人物と会話は創作です。'
olds={}
for lang in ['en','grc','cop']:
    js=open(R+f'tools/i18n/i18n-{lang}.js',encoding='utf-8').read()
    dic=json.loads(re.search(r'window\.I18N_%s_DICT = (\{.*?\});\n'%lang.upper(),js,re.S).group(1)); olds[lang]=dic[oldk]
tail={'en':olds['en'][olds['en'].index('The Meroitic envoy'):],'grc':olds['grc'][olds['grc'].index('Ὁ ἐκ Μερόης'):],'cop':olds['cop'][olds['cop'].index('Ⲡⲉⲡⲣⲉⲥⲃⲉⲩⲧⲏⲥ'):]}
E=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'i18n_src.json'),encoding='utf-8'))
S=E.pop('SCOPE'); E[scope]=[S[i]+tail[l] for i,l in enumerate(['en','grc','cop'])]
for k in E: assert k in ms, k[:40]
out={lang:{k:v[i] for k,v in E.items()} for i,lang in enumerate(['en','grc','cop'])}
json.dump(out,open(R+'tools/patches/philae-temple-i18n.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('ok',len(E))
