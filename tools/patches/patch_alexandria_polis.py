#!/usr/bin/env python3
"""The whole city of Alexandria on one map.

  python3 tools/patches/patch_alexandria_polis.py IN.html OUT.html     (after patch_wall_plates.py)

Inserts the block of alexandria-polis.template.js into monument-sites.js after the block of patch_wall_plates.py,
with the rows and the places of tools/alexandria/polis.json (made by tools/alexandria/polis.py from G. Botti's plan
of 1898). Running it on its own output changes nothing.

It also gives the engine a sea for maps drawn as rooms: a zone with seaSheet gets the moving water of the open maps
(the same water material, waves and foam), laid over its ~ tiles, with a depth that grows with the distance from
the shore, and the colours given in seaSheet.colors (hex, as in the engine's biomes; 2026-12-11). seaSheet.extend
lays the water that far beyond the edges of the map (the depth of the edge tiles carries on), for maps seen under the open sky.
"""
import json, os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); tools = os.path.dirname(here)
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
data = json.load(open(os.path.join(tools, 'alexandria', 'polis.json')))
block = open(os.path.join(here, 'alexandria-polis.template.js'), encoding='utf-8').read().replace(
    '/*DATA*/', json.dumps({'rows': data['rows'], 'places': data['places'], 'gates': data['gates'], 'avenue': data['avenue']}, ensure_ascii=False, separators=(',', ':')), 1)
start, end = '    /*mh-alexandria-polis*/', '    /*mh-alexandria-polis-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-wall-plates-end*/\n'; assert js.count(anchor) == 1, 'run patch_wall_plates.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
out = d[:a] + js.encode('utf-8') + d[b:]
# ---- the engine: a sea sheet for room maps
etag = b'<script data-offline-module="mihr3d-engine.js">'; assert out.count(etag) == 1
ea = out.index(etag) + len(etag); eb = out.index(b'</script>', ea); eng = out[ea:eb].decode('utf-8')
SEA = (
 'function mhSeaSheet(e,c,d,h,s){/*mh-sea-sheet*/let G=e.grid,W=G[0].length,H=G.length,N=W*H,o=e.seaSheet||{},dist=new Float32Array(N).fill(1e9),q=[];'
 'for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G[y][x]!=="~"){dist[y*W+x]=0;q.push(y*W+x)}'
 'for(let k=0;k<q.length;k++){let i=q[k],x=i%W,y=i/W|0;for(let[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){let X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;let j=Y*W+X;if(dist[j]>dist[i]+1){dist[j]=dist[i]+1;q.push(j)}}}'
 'let px=new Uint8Array(N*4),dp=o.depthPerTile||.16;for(let i=0;i<N;i++){let v=Math.min(2.4,Math.max(0,dist[i]-.35)*dp);px[i*4]=Math.round(v/2.4*255);px[i*4+3]=255}'
 'let tex=new os(px,W,H,gi);tex.magFilter=Ft;tex.minFilter=Ft;tex.wrapS=tex.wrapT=gn;tex.needsUpdate=!0;h.push(tex);'
 'let lv=o.level??-.05,X=o.extend||0,geo=new yn(W+2*X,H+2*X,Math.min(W+2*X,260),Math.min(H+2*X,260));geo.rotateX(-Math.PI/2);geo.translate((W-1)/2,0,(H-1)/2);geo.computeBoundingSphere();'
 'let m=new Gt(geo,s.water);m.position.y=lv;m.receiveShadow=!0;m.name="water";m.renderOrder=2;c.add(m);h.push(geo);'
 'd.terrainTex=tex;d.bounds=new Ut(-.5,-.5,W-.5,H-.5);d.waterLevel=lv;d.hasWater=!0;d.isSea=!0;X&&(d.terrainR=Math.max(d.terrainR||0,X));d.seaColors=o.colors?{shallowL:Nt(o.colors.shallow),deepL:Nt(o.colors.deep),foam:o.colors.foam}:null}')
if '/*mh-sea-sheet*/' not in eng:
    a1 = 'function m0(i){'; assert eng.count(a1) == 1
    eng = eng.replace(a1, SEA + a1, 1)
    a2 = 'd.terrainR=1400,d.openAir=!0}return{group:c,info:d,height:()=>0,dispose:()=>h.forEach(se=>se.dispose())}}'
    assert eng.count(a2) == 1
    eng = eng.replace(a2, 'd.terrainR=1400,d.openAir=!0}e.seaSheet&&mhSeaSheet(e,c,d,h,s);return{group:c,info:d,height:()=>0,dispose:()=>h.forEach(se=>se.dispose())}}', 1)
    a3 = 'qe.biome&&(c.uShallow.value.setRGB(...qe.biome.shallowL),c.uDeep.value.setRGB(...qe.biome.deepL),c.uFoam.value=qe.biome.foam),'
    assert eng.count(a3) == 1
    eng = eng.replace(a3, a3 + 'qe.seaColors&&(c.uShallow.value.setRGB(...qe.seaColors.shallowL),c.uDeep.value.setRGB(...qe.seaColors.deepL),c.uFoam.value=qe.seaColors.foam),', 1)
if '/*mh-fog-scale*/' not in eng:
    # under the open sky the haze is set for a camera about 10 tiles away; on a large map seen whole it would hide
    # everything, so for true-scale maps under the open sky the haze recedes with the camera
    f0 = 'a.fog.near=C.close?26/Je:40/Je,a.fog.far=(C.close?175:230)/Math.sqrt(Je)'
    assert eng.count(f0) == 1
    k = '(It&&It.trueScale&&It.openAir?Math.max(1,C.dist/10):1)'
    eng = eng.replace(f0, '/*mh-fog-scale*/a.fog.near=(C.close?26/Je:40/Je)*' + k + ',a.fog.far=(C.close?175:230)/Math.sqrt(Je)*' + k, 1)
if '/*mh-floor-y*/' not in eng:
    # the engine reads the height under the walkers from the first 16 x 11 tiles of a room map only; on larger maps
    # it took the height of the tile (15, 10), which on this map is sea, and the walkers stood half sunk in the
    # paving. A zone with floorY gives the height of its whole floor.
    x0 = 'function x0(i){'; assert eng.count(x0) == 1
    eng = eng.replace(x0, x0 + '/*mh-floor-y*/if(i.floorY!=null)return()=>i.floorY;', 1)
out = out[:ea] + eng.encode('utf-8') + out[eb:]
open(dst, 'wb').write(out)
print(len(data['rows'][0]), 'x', len(data['rows']))
