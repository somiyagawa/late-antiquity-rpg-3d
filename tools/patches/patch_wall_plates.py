#!/usr/bin/env python3
"""The recorded scenes of the walls: Mariette's drawings of the hypostyle hall of Dendera.

  python3 tools/patches/patch_wall_plates.py IN.html OUT.html     (after patch_thebes_true_scale.py)

1. temple-photos.js: one more site, "デンデラのハトホル神殿（マリエットの記録図）", whose pictures are the WebP files of
   tools/plates/mariette/ (made by tools/plates/dendera_mariette.py; embedded as data URLs, which the release build
   moves to assets/illustrations/), each tied to a record. Its zones list is empty, so no wall is covered with them:
   in the cut-away view the walls are drawn low, and a picture standing on them would float.
2. monument-sites.js: the block of wall-plates.template.js, inserted after the block of patch_thebes_true_scale.py:
   a record on the floor in front of each drawn wall (tools/plates/mariette-records.json: place, title, text), whose
   panel shows the drawing.
Running it on its own output changes nothing.
"""
import base64, json, os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); plates = os.path.join(os.path.dirname(here), 'plates')
d = open(src, 'rb').read()
def module(d, name):
    tag = ('<script data-offline-module="%s">' % name).encode(); assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); return a, d.index(b'</script>', a)
def put(js, start, end, block, anchor, after=True):
    if start in js:
        i = js.index(start); j = js.index(end, i) + len(end); return js[:i] + block + js[j:]
    assert js.count(anchor) == 1, anchor
    k = js.index(anchor) + (len(anchor) if after else 0); return js[:k] + block + js[k:]
geo = json.load(open(os.path.join(plates, 'mariette.json'))); rec = json.load(open(os.path.join(plates, 'mariette-records.json')))
PERIOD = 'ローマ時代（1世紀）の浮彫・1870年の図'
AUTHOR = 'Auguste Mariette, Dendérah. Description générale du grand temple, Planches I（Paris 1870）。ハイデルベルク大学図書館の画像から切り抜き・縮小・色調整・WebP変換'
def b64(f): return 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
items = []
for g in geo:  # the first seven: one tableau each (dendera_mariette.py)
    r = rec[g['key']]; page = 'https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/%04d' % (g['plate'] + 9)
    items.append({'zone': 'dendera_hall', 'key': g['key'], 'x': r['x'], 'y': r['y'], 'title': r['title'], 'page': page,
                  'desc': r['text'] + 'マリエット『デンデラ』図版第1巻（1870年）第%d図の線画で、調べると図を見られる。' % g['plate'],
                  'cite': 'Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. %d' % g['plate'], 'period': PERIOD,
                  'photo': r['title'] + '（マリエット図版第1巻 第%d図）' % g['plate'], 'caption': r['text'], 'author': AUTHOR,
                  'doi': 'https://doi.org/10.11588/diglit.3610', 'image': b64(os.path.join(plates, 'mariette', g['file']))})
built = os.path.join(plates, 'walls-built.json')
for w in (json.load(open(built)) if os.path.exists(built) else []):  # whole walls: several plates (plates.py)
    pls = '・'.join(str(n) for n in w['plates'])
    items.append({'zone': w['zone'], 'key': w['key'], 'x': w['at'][0], 'y': w['at'][1], 'title': w['title'][0], 'page': w['page'],
                  'desc': w['text'][0] + 'マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。',
                  'cite': w['cite'] + ', pl. ' + ', '.join(str(n) for n in w['plates']), 'period': w['period'][0],
                  'photo': w['title'][0] + '（マリエット図版第1巻 第' + pls + '図）', 'caption': w['text'][0], 'author': w['author'],
                  'doi': w['doi'], 'image': b64(os.path.join(plates, 'walls', w['file']))})
photos = [{'title': it['photo'], 'record': it['zone'] + '_plate_' + it['key'], 'author': it['author'], 'license': 'パブリックドメイン',
           'licenseUrl': 'https://creativecommons.org/publicdomain/mark/1.0/', 'sourceUrl': it['page'], 'sourceLabel': '原図版',
           'catalogue': it['doi'], 'caption': it['caption'], 'image': it['image']} for it in items]
# 1. temple-photos.js
a, b = module(d, 'temple-photos.js'); js = d[a:b].decode('utf-8')
block = '  /*mh-wall-plates*/sites.push(' + json.dumps({'name': 'デンデラのハトホル神殿（マリエットの記録図）', 'zones': [], 'photos': photos}, ensure_ascii=False, separators=(',', ':')) + ');/*mh-wall-plates-end*/\n'
js = put(js, '  /*mh-wall-plates*/', '/*mh-wall-plates-end*/\n', block, '  const byZone = new Map();', after=False)
d = d[:a] + js.encode('utf-8') + d[b:]
# 2. monument-sites.js
a, b = module(d, 'monument-sites.js'); js = d[a:b].decode('utf-8')
data = [{k: it[k] for k in ('zone', 'key', 'x', 'y', 'title', 'desc', 'page', 'cite', 'period')} for it in items]
block = open(os.path.join(here, 'wall-plates.template.js'), encoding='utf-8').read().replace('/*DATA*/', json.dumps(data, ensure_ascii=False, separators=(',', ':')), 1)
js = put(js, '    /*mh-wall-plates*/', '    /*mh-wall-plates-end*/\n', block, '    /*mh-thebes-true-scale-end*/\n')
d = d[:a] + js.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print(len(items), 'records')
