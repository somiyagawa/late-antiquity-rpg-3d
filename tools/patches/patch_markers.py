"""Entrances to famous places are marked 名所 (instead of 門 for a site reached through a map edge, or 殿 for a
temple inside a city); plain exits keep 門. Applies to the 3D field badges and to the area guide map.
usage: python3 patch_markers.py IN.html OUT.html
"""
import sys
src, dst = sys.argv[1:]
d = open(src, 'rb').read().decode('utf-8')


def patch(name, pairs):
    global d
    tag = f'<script data-offline-module="{name}">'
    a = d.index(tag) + len(tag); b = d.index('</script>', a)
    js = d[a:b]
    for old, new in pairs:
        n = js.count(old)
        if n != 1: raise SystemExit(f'{name}: anchor found {n}x: {old[:90]}')
        js = js.replace(old, new)
    d = d[:a] + js + d[b:]


SITE = "(z=>!!z&&(z.monumentSite||z.templeModel||z.siteEntrance||z.customScene))(resolveGameZone(d.target))"
patch('game.js', [
    ("for (const d of zone.districtDoors || []) markers.push({ x: d.x, z: d.y, y: 1.0, symbol: d.edgeGate ? '門' : '↗', color: '#dce7bd' });",
     f"for (const d of zone.districtDoors || []) markers.push({{ x: d.x, z: d.y, y: 1.0, symbol: {SITE} ? '名所' : d.edgeGate ? '門' : '↗', color: '#dce7bd' }});"),
    ("symbol:def.kind==='temple'?'殿':'書'}];", "symbol:def.kind==='temple'?'名所':'書'}];"),
    ("for(const d of zone.districtDoors||[])add('district:'+d.target,d.x,d.y,d.title,'building',false,resolveGameZone(d.target)?.indoor?'部屋の中へ入る':'地区を歩く');",
     f"for(const d of zone.districtDoors||[]){{add('district:'+d.target,d.x,d.y,d.title,'building',false,resolveGameZone(d.target)?.indoor?'部屋の中へ入る':'地区を歩く');if({SITE})points[points.length-1].site=true;}}"),
    ("for(const d of zone.specialDoors||[])add('door:'+d.target,d.x,d.y,d.title,'building',false,d.kind==='temple'?'神殿の中へ入る':'書庫の中へ入る');",
     "for(const d of zone.specialDoors||[]){add('door:'+d.target,d.x,d.y,d.title,'building',false,d.kind==='temple'?'神殿の中へ入る':'書庫の中へ入る');if(d.kind==='temple')points[points.length-1].site=true;}"),
    ("symbol=p.kind==='exit'?'門':p.kind==='building'?'入':",
     "symbol=p.site?'名所':p.kind==='exit'?'門':p.kind==='building'?'入':"),
    ('font-size="11" aria-hidden="true">${symbol}</text></g>`;',
     'font-size="${symbol.length>1?8:11}" aria-hidden="true">${symbol}</text></g>`;'),
])
# badge sprites are cached; include the display language so a language switch redraws them
patch('mihr3d-engine.js', [('sprite(e,t,n){let s=e+"|"+t+"|"+n+"|"+this.dpr,',
    'sprite(e,t,n){let s=e+"|"+t+"|"+n+"|"+this.dpr+"|"+(typeof I18N!=="undefined"&&I18N.lang?I18N.lang():""),')])
patch('regions-expansion.js', [("symbol:kind==='temple'?'殿':'書'}]", "symbol:kind==='temple'?'名所':'書'}]")])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
