#!/usr/bin/env python3
"""Interiors at true scale: maps larger than 16 x 11 tiles, the temple of Hathor at Dendera (inside and roof) from its
plans, and the royal tombs KV 2 and KV 6 in a new zone, the Valley of the Kings, reached from the west bank at Thebes.

  python3 tools/patches/patch_true_scale.py IN.html OUT.html

1. game.js (true-scale-text.txt): GRID_W / GRID_H follow the zone shown; functions given a zone use its size.
2. mihr3d-engine.js: the interior builder (vM) and the height lookup (v0) read the size of the grid instead of 16 x 11;
   a hook MH_TRUE_SCALE[zone id] draws what does not sit on whole tiles (the kiosk columns on the roof of Dendera, the
   sarcophagus of KV 2, the pit of KV 6); the Hathor columns of the Dendera interior take their radius from the zone.
3. monument-sites.js: the block of tools/truescale/true-scale-sites.template.js, with the rows made by
   tools/dendera/naos_grid.py, roof_grid.py and tools/truescale/tombs.py, inserted before the temple of Kom Ombo.
Each change is checked to apply exactly once; running the script on its own output changes nothing.
"""
import json, os, subprocess, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); tools = os.path.dirname(here)
tmp = dst + '.pairs'
subprocess.run([sys.executable, os.path.join(here, 'patch_text_pairs.py'), src, tmp, os.path.join(here, 'true-scale-text.txt')], check=True)
d = open(tmp, 'rb').read(); os.remove(tmp)

def module(d, name):
    tag = b'<script data-offline-module="%s">' % name.encode()
    assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    return a, b

def once(text, old, new, where):
    if new in text and old not in text: return text
    assert text.count(old) == 1, (where, text.count(old), old[:60])
    return text.replace(old, new)

# ------------------------------------------------------------------ engine
a, b = module(d, 'mihr3d-engine.js'); js = d[a:b].decode('utf-8')
i = js.index('function vM(i,e){'); j = js.index('function xM(', i); body = js[i:j]
if 'mhGW' not in body:
    for old, new, n in [
        ('n=i.grid,s=(p,x)=>x>=0&&x<11&&p>=0&&p<16?n[x][p]:"#"', 'n=i.grid,mhGW=n[0].length,mhGH=n.length,s=(p,x)=>x>=0&&x<mhGH&&p>=0&&p<mhGW?n[x][p]:"#"', 1),
        ('for(let p=0;p<11;p++)for(let x=0;x<16;x++)', 'for(let p=0;p<mhGH;p++)for(let x=0;x<mhGW;x++)', 3),
        ('x===15?[1,0]:p===10?[0,1]', 'x===mhGW-1?[1,0]:p===mhGH-1?[0,1]', 1),
        ('p===10?[0,1]:x===0?[-1,0]:x===15?[1,0]', 'p===mhGH-1?[0,1]:x===0?[-1,0]:x===mhGW-1?[1,0]', 1)]:
        assert body.count(old) == n, (old, body.count(old)); body = body.replace(old, new)
    body = body.replace('function vM(i,e){', 'function vM(i,e){if(window.MH_TRUE_SCALE&&window.MH_TRUE_SCALE[i.id])window.MH_TRUE_SCALE[i.id](e,i,{xi,St,we,carveDenderaCapital});', 1)
    js = js[:i] + body + js[j:]
js = once(js, 'r<0||r>=n.length||s<0||s>=16', 'r<0||r>=n.length||s<0||s>=n[r].length', 'v0')
js = once(js, """  const capitalHeight=1.04, spring=A+b-capitalHeight;
  e.prism(xi(p,x,.42,12),A,A+.22,St('#c9ad82'),we.ashlar);
  e.prism(xi(p,x,.33,16),A+.22,spring,S,we.ashlar);
  carveDenderaCapital(e,false,p,spring,x,.40,capitalHeight);""", """  const cr=(i.colRByRow&&i.colRByRow[x])||i.colR||.33, capitalHeight=i.colR?cr*3.15:1.04, spring=A+b-capitalHeight;
  e.prism(xi(p,x,cr*1.27,12),A,A+.22,St('#c9ad82'),we.ashlar);
  e.prism(xi(p,x,cr,16),A+.22,spring,S,we.ashlar);
  carveDenderaCapital(e,false,p,spring,x,cr*1.21,capitalHeight);""", 'dendera column')
# the overview (全景) frames the whole of a true-scale map instead of the 16 x 11 field
js = once(js, 'Me=yt(Math.max(8.4/rt/Math.max(J,.5),6.2/rt)*1.02,16,60),He=Math.max(C.pitch,.92),ge=new O(7.5,0,5)',
          'Me=It&&It.trueScale?yt(Math.max((It.grid[0].length/2+.4)/rt/Math.max(J,.5),(It.grid.length/2+.7)/rt)*1.02,16,220):yt(Math.max(8.4/rt/Math.max(J,.5),6.2/rt)*1.02,16,60),He=Math.max(C.pitch,.92),ge=It&&It.trueScale?new O((It.grid[0].length-1)/2,0,(It.grid.length-1)/2):new O(7.5,0,5)', 'overview')
d = d[:a] + js.encode('utf-8') + d[b:]

# ------------------------------------------------------------------ monument sites
data = {'naos': json.load(open(os.path.join(tools, 'dendera', 'naos_grid.json'))),
        'roof': json.load(open(os.path.join(tools, 'dendera', 'roof_grid.json'))),
        **json.load(open(os.path.join(tools, 'truescale', 'tombs.json')))}
block = open(os.path.join(tools, 'truescale', 'true-scale-sites.template.js'), encoding='utf-8').read()
block = block.replace('/*DATA*/', json.dumps(data, ensure_ascii=False, separators=(',', ':')))
a, b = module(d, 'monument-sites.js'); js = d[a:b].decode('utf-8')
if '/*mh-true-scale*/' in js:
    s = js.index('    /*mh-true-scale*/'); e = js.index('/*mh-true-scale-end*/\n', s) + len('/*mh-true-scale-end*/\n')
    js = js[:s] + block + js[e:]
else:
    anchor = "    templeDungeon({id: 'komombo_temple',"
    assert js.count(anchor) == 1
    js = js.replace(anchor, block + '\n' + anchor)
d = d[:a] + js.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print('ok', dst, len(d))
