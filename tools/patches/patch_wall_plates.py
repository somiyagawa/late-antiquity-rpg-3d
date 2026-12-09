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
items = []
for g in geo:
    r = rec[g['key']]; page = 'https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/%04d' % (g['plate'] + 9)
    items.append({'key': g['key'], 'plate': g['plate'], 'x': r['x'], 'y': r['y'], 'title': r['title'], 'text': r['text'], 'page': page,
                  'image': 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(plates, 'mariette', g['file']), 'rb').read()).decode()})
photos = [{'title': it['title'] + '（マリエット図版第1巻 第%d図）' % it['plate'], 'record': 'dendera_hall_plate_' + it['key'],
           'author': 'Auguste Mariette, Dendérah. Description générale du grand temple, Planches I（Paris 1870）。ハイデルベルク大学図書館の画像から切り抜き・縮小・色調整・WebP変換',
           'license': 'パブリックドメイン', 'licenseUrl': 'https://creativecommons.org/publicdomain/mark/1.0/', 'sourceUrl': it['page'], 'sourceLabel': '原図版',
           'catalogue': 'https://doi.org/10.11588/diglit.3610', 'caption': it['text'], 'image': it['image']} for it in items]
# 1. temple-photos.js
a, b = module(d, 'temple-photos.js'); js = d[a:b].decode('utf-8')
block = '  /*mh-wall-plates*/sites.push(' + json.dumps({'name': 'デンデラのハトホル神殿（マリエットの記録図）', 'zones': [], 'photos': photos}, ensure_ascii=False, separators=(',', ':')) + ');/*mh-wall-plates-end*/\n'
js = put(js, '  /*mh-wall-plates*/', '/*mh-wall-plates-end*/\n', block, '  const byZone = new Map();', after=False)
d = d[:a] + js.encode('utf-8') + d[b:]
# 2. monument-sites.js
a, b = module(d, 'monument-sites.js'); js = d[a:b].decode('utf-8')
data = [{k: it[k] for k in ('key', 'plate', 'x', 'y', 'title', 'text', 'page')} for it in items]
block = open(os.path.join(here, 'wall-plates.template.js'), encoding='utf-8').read().replace('/*DATA*/', json.dumps(data, ensure_ascii=False, separators=(',', ':')), 1)
js = put(js, '    /*mh-wall-plates*/', '    /*mh-wall-plates-end*/\n', block, '    /*mh-thebes-true-scale-end*/\n')
d = d[:a] + js.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print(len(items), 'drawings')
