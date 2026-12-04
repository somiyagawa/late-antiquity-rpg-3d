"""Street life in the city maps (town-life.js) and a damp band at the foot of mud-brick house fronts.
usage: python3 patch_townlife.py IN.html OUT.html
"""
import os, sys
here = os.path.dirname(os.path.abspath(__file__))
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


if 'function townLife(' in d: raise SystemExit('already patched')
code = open(os.path.join(here, 'town-life.js')).read()
patch('game.js', [
    ('  function realHouse(x,z,base,seed,col,zone,wide=1,deep=1){', code + '  function realHouse(x,z,base,seed,col,zone,wide=1,deep=1){'),
    ('      taperedBlock(x,base,z,w,G,d,taper,col);\n',
     "      taperedBlock(x,base,z,w,G,d,taper,col);\n      if(mud)box(x,base+.004,front+.003,w*.996,mt(.5+seed*.3),.012,seed>.5?'#8a7458':'#7f6b50'); // damp at the foot of the wall\n"),
    ('cityDetails(zone);detailDressing(zone,p);districtWayposts(zone,p);', 'cityDetails(zone);detailDressing(zone,p);districtWayposts(zone,p);townLife(zone,p);'),
])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
