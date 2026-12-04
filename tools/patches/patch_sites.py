"""Abydos (temple of Seti I + the Osireion), the Serapeum temple of Serapis, the catacombs of Kom el-Shoqafa.
usage: python3 patch_sites.py IN.html OUT.html   (run after patch_reliefs.py; then insert tools/modules/site-scenes.js)
- engine: mhSetiTemple / mhSerapisTemple (temples-abydos-serapeum.js); Jy hands seti models to mhSetiTemple;
  the Serapeum zone gets the temple of Serapis as its main monument.
- game.js: zones with customScene are drawn by window.MH_CUSTOM_SCENES (site-scenes.js); the Serapeum's
  grey granite colonnades get their recorded height (7.10–7.15 m, Rowe 1946).
- monument-sites: the Abydos temple dungeon and the Kom el-Shoqafa interior (sites-abydos-shoqafa.js).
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


if 'function mhSetiTemple' in d: raise SystemExit('already patched')
if 'function mhPaintRelief' not in d: raise SystemExit('run patch_reliefs.py first')
temples = open(os.path.join(here, 'temples-abydos-serapeum.js')).read()
sites = open(os.path.join(here, 'sites-abydos-shoqafa.js')).read()
patch('mihr3d-engine.js', [
    ('function mountEdfuReliefs(zone,ground) {', temples + '\nfunction mountEdfuReliefs(zone,ground) {'),
    ('function Jy(i,e,t,n,s){', 'function Jy(i,e,t,n,s){if(s.seti)return mhSetiTemple(i,e,t,n,s);'),
    ('if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){',
     'e==="v13_alex_serapeum"&&(c({build:(d,u)=>mhSerapisTemple(d,u),x:-5.5,z:5,name:"\\u30BB\\u30E9\\u30D4\\u30B9\\u306E\\u795E\\u6BBF\\uFF08\\u63A8\\u5B9A\\u5FA9\\u5143\\uFF09",'
     'view:!0,main:!0,r:l(14),height:l(22),foot:[6.5,3.6],footAt:[-5.5,5],footY:-.04}),n.unshift(n.pop()));'
     'if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){'),
])
patch('game.js', [
    ("if(zone.id==='w_tuna_galleries'){tunaCatacomb();commitGround();return;}",
     "if(zone.id==='w_tuna_galleries'){tunaCatacomb();commitGround();return;}\n"
     "    if(zone.customScene&&typeof window.MH_CUSTOM_SCENES?.[zone.customScene]==='function'){window.MH_CUSTOM_SCENES[zone.customScene]({box,quad,cone,withMaterial},zone);commitGround();return;}"),
    ("column(x,z,1.75,.134,shaft,'granite');}", "column(x,z,3.84,.2,shaft,'granite');}"),
    ("B((left+12.69)/2,1.80,z,12.69-left+.30,.18,.37,pale);", "B((left+12.69)/2,3.89,z,12.69-left+.30,.24,.44,pale);"),
    ("for(const z of [2.68,3.68,6.34,7.34])column(x,z,1.75,.14,shaft,'granite');", "for(const z of [2.68,3.68,6.34,7.34])column(x,z,3.84,.2,shaft,'granite');"),
    ("for(const z of [3.83,6.20]){column(14.73,z,2.07,.21,red,'granite');", "for(const z of [3.83,6.20]){column(14.73,z,4.6,.26,red,'granite');"),
    ("B(14.73,2.11,5.02,.56,.27,2.96,pale);", "B(14.73,4.65,5.02,.6,.32,2.96,pale);"),
])
patch('monument-sites.js', [
    ('    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo', sites + '\n    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo'),
])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
