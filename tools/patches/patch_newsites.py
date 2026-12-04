"""New Egyptian sites: districts with true-scale monuments (Tebtunis town, Narmouthis dromos, Naukratis,
Athribis in the Delta, Akoris) and the temple of Repit at Athribis in Upper Egypt.
usage: python3 patch_newsites.py IN.html OUT.html   (after the earlier patches are in the game)
- engine: site-parts.js (reusable parts) + sites-egypt-*.js (one builder per site), placed through Oc.
- monument-sites: sites-new-*.js (siteDistrict helper, zones, records, people).
- the English names of the monuments are added with add_en_entries.py from newsites-en.json.
"""
import glob, os, sys
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1:]
d = open(src, 'rb').read().decode('utf-8')


def block(name):
    tag = f'<script data-offline-module="{name}">'
    a = d.index(tag) + len(tag)
    return a, d.index('</script>', a)


def patch(name, pairs):
    global d
    a, b = block(name)
    js = d[a:b]
    for old, new in pairs:
        n = js.count(old)
        if n != 1: raise SystemExit(f'{name}: anchor found {n}x: {old[:90]}')
        js = js.replace(old, new)
    d = d[:a] + js + d[b:]


if 'function mhObelisk' in d: raise SystemExit('already patched')
if 'function mhCelsusLibrary' not in d: raise SystemExit('earlier patches missing')
read = lambda f: open(os.path.join(here, f)).read()
engine_code = read('site-parts.js') + '\n' + '\n'.join(read(os.path.basename(f)) for f in sorted(glob.glob(os.path.join(here, 'sites-egypt-*.js'))))
sites_code = '\n'.join(read(os.path.basename(f)) for f in sorted(glob.glob(os.path.join(here, 'sites-new-*.js'))))
J = lambda s: s.encode('unicode_escape').decode('ascii')
# zone, builder, x, z, name, height (m), foot half-size [x, z] in tiles
ITEMS = [
    ('tebtunis_town', 'mhTebtunisSite(d,u)', 7.5, -30, 'テブトゥニスの参道と町', 12, [30, 45]),
    ('narmouthis_dromos', 'mhNarmouthisSite(d,u)', 7.5, -125, 'ナルムーティスの参道と神域の門', 12, [40, 110]),
    ('naukratis', 'mhNaukratisSite(d,u)', 9, -20, 'ナウクラティスのギリシア人の神域', 14, [40, 50]),
    ('athribis_delta', 'mhAthribisDeltaSite(d,u)', 6.5, -10, 'アトリビスの浴場（推定）', 14, [30, 30]),
    ('akoris', 'mhAkorisSite(d,u)', 7.5, -16, 'アコリスの崖の神殿', 32, [40, 30]),
]
ITEMS += [tuple(x) for x in __import__('json').load(open(os.path.join(here, 'newsites-items.json')))] if os.path.exists(os.path.join(here, 'newsites-items.json')) else []
oc = ''.join(f'e==="{z}"&&(c({{build:(d,u)=>{b},x:{x},z:{zz},name:"{J(nm)}",view:!0,main:!0,r:{round(max(f) * .8, 1)},height:l({h}),foot:[{f[0]},{f[1]}],footAt:[{x},{zz}],footY:-.04}}),n.unshift(n.pop()));'
             for z, b, x, zz, nm, h, f in ITEMS)
patch('mihr3d-engine.js', [
    ('function mountEdfuReliefs(zone,ground) {', engine_code + '\nfunction mountEdfuReliefs(zone,ground) {'),
    ('if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){', oc + 'if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){'),
])
patch('monument-sites.js', [
    ('    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo', sites_code + '\n    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo'),
])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d), 'items', len(ITEMS))
