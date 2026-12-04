"""The twin capital on the Tigris: the wall of Veh-Ardashir and the ruins of Seleucia (w_seleucia), the Tigris with
its boats at the landing (v13_ctes_river), and the walls of Ctesiphon (ctesiphon), with records and English names.
usage: python3 patch_tigris.py IN.html OUT.html   (after patch_newsites.py; then add_en_entries.py tigris-en.json)
"""
import os, sys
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


if 'function mhRoundWall' in d: raise SystemExit('already patched')
if 'function mhObelisk' not in d: raise SystemExit('run patch_newsites.py first')
read = lambda f: open(os.path.join(here, f)).read()
J = lambda s: s.encode('unicode_escape').decode('ascii')
ITEMS = [('w_seleucia', 'mhVehArdashirSite(d,u)', 6, -12, 'ヴェー・アルダシールの城壁とセレウキアの廃墟', 13, [40, 30]),
         ('v13_ctes_river', 'mhTigrisLandingSite(d,u)', 40, 4, 'ティグリスの川と舟', 12, [40, 30]),
         ('ctesiphon', 'mhCtesiphonWallSite(d,u)', 24, 5, 'クテシフォンの城壁（推定）', 14, [20, 30])]
oc = ''.join(f'e==="{z}"&&(c({{build:(d,u)=>{b},x:{x},z:{zz},name:"{J(nm)}",view:!0,main:!0,r:{round(max(f) * .8, 1)},height:l({h}),foot:[{f[0]},{f[1]}],footAt:[{x},{zz}],footY:-.04}}),n.unshift(n.pop()));'
             for z, b, x, zz, nm, h, f in ITEMS)
patch('mihr3d-engine.js', [
    ('function mountEdfuReliefs(zone,ground) {', read('tigris-parts.js') + '\n' + read('tigris-sites.js') + '\nfunction mountEdfuReliefs(zone,ground) {'),
    ('if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){', oc + 'if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){'),
])
patch('monument-sites.js', [
    ('    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo', read('tigris-records.js') + '\n    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo'),
])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
