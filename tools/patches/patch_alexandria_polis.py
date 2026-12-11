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

Since 2026-12-11 (3) the map is walked on tiles of 8 m and drawn five times larger from the plan of 40 m (renderGrid,
renderScale), with a crowd (zone.crowd); the engine and game.js get what that needs (see tools/README.md).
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
 'let K=e.__rs||1,O=(K-1)/2;d.terrainTex=tex;d.bounds=new Ut(-.5*K+O,-.5*K+O,(W-.5)*K+O,(H-.5)*K+O);d.waterLevel=lv*K;d.hasWater=!0;d.isSea=!0;X&&(d.terrainR=Math.max(d.terrainR||0,X*K));d.seaColors=o.colors?{shallowL:Nt(o.colors.shallow),deepL:Nt(o.colors.deep),foam:o.colors.foam}:null}')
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
    k = '(It&&It.trueScale&&It.openAir?Math.max(1,C.dist/10)*(It.fogScale||1):1)'
    eng = eng.replace(f0, '/*mh-fog-scale*/a.fog.near=(C.close?26/Je:40/Je)*' + k + ',a.fog.far=(C.close?175:230)/Math.sqrt(Je)*' + k, 1)
if '/*mh-floor-y*/' not in eng:
    # the engine reads the height under the walkers from the first 16 x 11 tiles of a room map only; on larger maps
    # it took the height of the tile (15, 10), which on this map is sea, and the walkers stood half sunk in the
    # paving. A zone with floorY gives the height of its whole floor.
    x0 = 'function x0(i){'; assert eng.count(x0) == 1
    eng = eng.replace(x0, x0 + '/*mh-floor-y*/if(i.floorY!=null)return()=>i.floorY;', 1)
if '/*mh-render-grid*/' not in eng:
    # A zone with renderGrid and renderScale K is walked on its grid but drawn from renderGrid, K times larger: one tile
    # of renderGrid covers K x K tiles of the grid. The buildings keep the number of triangles of the coarse map, and the
    # walkers, drawn at their usual size against the finer grid, stand in a city K times larger (2026-12-11).
    reps = [
     ('let ne=t.buildGround(F),Ae=ne.length,J=S0(F);',
      '/*mh-render-grid*/let FR=F.renderGrid?{...F,grid:F.renderGrid,renderGrid:null,furniture:[],landmarks:[],npcs:[],districtDoors:[],specialDoors:[],__rs:F.renderScale||1,__src:F}:F;'
      'let ne=t.buildGround(FR),Ae=ne.length,J=S0(FR);'),
     ('le(ne),mhSetGround(c,ne,F),', 'le(ne),mhSetGround(c,ne,FR),FR!==F&&(c.uGroundMix.value=0),'),
     ('jt=m0({zone:F,data:ne,rasterData:Me,profile:He,mats:h,quality:ut.terrain}),Y.add(jt.group),mhBoardDetail(jt,F,h,ut.terrain,t.isBlocked),',
      'jt=m0({zone:FR,data:ne,rasterData:Me,profile:He,mats:h,quality:ut.terrain}),FR!==F&&(jt.group.scale.setScalar(FR.__rs),jt.group.position.set((FR.__rs-1)/2,0,(FR.__rs-1)/2)),'
      'Y.add(jt.group),mhBoardDetail(jt,FR,h,ut.terrain,t.isBlocked),'),
     # the view of the whole map may go further back on a large map
     (',16,220)', ',16,It.camMax||220)'),
     # under the open sky a zone may set its own camera
     ('F.openAir?(C.pitchT=.5,C.distT=10)', 'F.openAir?(C.pitchT=F.openPitch??.5,C.distT=F.openDist??10)'),
     # the marks above people and things follow the size of the figures
     ('it=Ii?Ii.pos.y+Ii.rig.height*Ii.spec.height+.3:1.25', 'it=Ii?Ii.pos.y+(Ii.rig.height*Ii.spec.height+.3)*(It?.fieldFigureScale||1):1.25'),
     ('let it=ve.y+(ae?ae(ve.x,ve.z)??0:0);', 'let it=ve.y*(It?.fieldFigureScale||1)+(ae?ae(ve.x,ve.z)??0:0);'),
     # the sky is a sphere of radius 100 about the origin, enough for the small maps; on a large map under the open sky
     # it goes with the camera, or it is seen from outside as a ball
     ('a.background=null,M.visible=!0,_.update(De,It&&It.alwaysLit', 'a.background=null,M.visible=!0,It&&It.trueScale&&It.openAir&&M.position.copy(o.position),_.update(De,It&&It.alwaysLit'),
     # the opening cut through the buildings in front of the walker may be sized for the walker (zone.cutR)
     ('c.uCut.value.set(Re.trueScale?Math.max(.4,yt(ht*1.2,.05,.78)):yt(ht*.62,.05,.5)', 'c.uCut.value.set(Re.cutR?yt(ht*Re.cutR,.04,.4):Re.trueScale?Math.max(.4,yt(ht*1.2,.05,.78)):yt(ht*.62,.05,.5)'),
     # on a large map seen from far away the near plane of the camera moves out with it, or the depth of the paving, the
     # sea and the sea floor cannot be told apart
     ('let Wt=te.b>.6?.5:.08;(o.fov!==Pt||o.near!==Wt)', 'let Wt=te.b>.6?.5:It&&It.trueScale&&It.openAir?Math.max(.08,C.dist*.012):.08;(o.fov!==Pt||o.near!==Wt)'),
     # a figure may step as if it were larger (animK), so that small figures walking slowly still move their legs
     ('let s=Math.hypot(this.pos.x-this.prev.x,this.pos.z-this.prev.z),r=e>0?s/e:0;', 'let s=Math.hypot(this.pos.x-this.prev.x,this.pos.z-this.prev.z),r=e>0?s/e*(this.animK||1):0;'),
     # the people of a crowd (zone.crowd): figures that walk to and fro on a line, or stand, near the walker only; they
     # are not persons of the game (no mark, no talk) and block nobody
     ('for(let[ve,it]of Ct)it.seen||(X.remove(it.root),it.dispose(),Ct.delete(ve));',
      '/*mh-crowd*/Re.__mhAt=Q;if(Re.crowd&&Re.crowd.length){let cr=Re.crowd,R=Re.crowdR||30,cap=Math.round((Re.crowdMax||40)*($e==="low"?.5:$e==="high"?1.3:1)),cand=[];'
      'for(let i=0;i<cr.length;i++){let p=cr[i],d=Math.max(Math.abs(p.cx-Q.x),Math.abs(p.cz-Q.z))*(Ct.has("crowd:"+p.id)?.8:1);d<=R&&cand.push([d,p])}'
      'cand.sort((a,b)=>a[0]-b[0]);for(let j=0;j<cand.length&&j<cap;j++){let p=cand[j][1],x=p.x0,z=p.z0;'
      'if(p.len>0){let u=(De*p.v/p.len+p.ph)%2;u=u<1?u:2-u;x=p.x0+(p.x1-p.x0)*u;z=p.z0+(p.z1-p.z0)*u}'
      'let it=tt("crowd:"+p.id,p.key,p,x,z);it.animK=p.k||1;it.setPosition(x,H(x,z),z);p.len>0||(it.targetHeading=p.h);it.lookTarget=null}}'
      'for(let[ve,it]of Ct)it.seen||(X.remove(it.root),it.dispose(),Ct.delete(ve));'),
    ]
    for a_, b_ in reps:
        assert eng.count(a_) == 1, a_
        eng = eng.replace(a_, b_, 1)
if '/*mh-herd*/' not in eng:
    # Animals of a large map (zone.herd), drawn near the walker only, as the crowd of people (2026-12-11 (4)). A room map
    # (an interior) may have a few animals too. The animals are those of the engine (MH_ANIMALS, mhAnimalParts,
    # mhAnimalPose); an animal with a line walks to and fro on it and moves its legs as it goes.
    HERD = (
     "// Animals of a map seen as a room (zone.herd), drawn near the walker only, as the crowd of people (2026-12-11):\n"
     "// [{id, kind, x0, z0, x1, z1, len, cx, cz, v, ph, h, s, rest, lying, cock, load}] in the tiles of the walking grid.\n"
     "// An animal with a line (len > 0) walks to and fro on it at v tiles a second; the others stand, feed or lie, facing h.\n"
     "// K is the scale at which the group of the map is drawn (renderScale); s is one metre (zone.herdScale by default).\n"
     "function mhHerdAttach(group, zone, mat, T, K, sink) {\n"
     "  const list = zone.herd; if (!list || !list.length || !mat) return;\n"
     "  const box = new T.Group(); box.name = 'herd'; box.scale.setScalar(1 / K); box.position.set(-(K - 1) / (2 * K), 0, -(K - 1) / (2 * K)); group.add(box);\n"
     "  const made = {}, live = zone.__mhHerd = new Map(), R = zone.herdR || 26, cap = zone.herdMax || 26, S = zone.herdScale || 1 / 1.85, y0 = zone.floorY != null ? zone.floorY : .014;\n"
     "  const geometry = mesh => { const g = new T.Geometry(); g.setAttribute('position', new T.Attribute(mesh.p, 3)); g.setAttribute('normal', new T.Attribute(mesh.n, 3)); g.setAttribute('color', new T.Attribute(mesh.c, 3));\n"
     "    g.setAttribute('sway', new T.Attribute(new Float32Array(mesh.p.length / 3), 1)); g.computeBoundingSphere(); sink.push(g); return g; };\n"
     "  const build = (sp, k) => {\n"
     "    const kind = sp.kind, A = MH_ANIMALS[kind], walks = sp.len > 0;\n"
     "    const rest = !walks && !!A.rest && (sp.rest !== undefined ? !!sp.rest : kind === 'dog' ? !!sp.lying : kind !== 'camel' && !!A.sits);\n"
     "    const variant = (k * 7 + 3) % (A.coats ? A.coats.length : 1), load = kind === 'camel' && !rest && !!sp.load, cock = !!sp.cock;\n"
     "    const key = [kind, rest, variant, load, cock].join('|');\n"
     "    const parts = made[key] || (made[key] = Object.fromEntries(Object.entries(mhAnimalParts(kind, {rest, variant, load, cock})).map(([n, q]) => [n, {...q, geo: geometry(q.mesh)}])));\n"
     "    const root = new T.Group(), node = {};\n"
     "    for (const [n, q] of Object.entries(parts)) { const g = new T.Group(), m = new T.Mesh(q.geo, mat); m.castShadow = !A.small || n === 'body'; m.receiveShadow = !A.small; g.add(m); g.position.set(q.at[0], q.at[1], q.at[2]); node[n] = g; }\n"
     "    for (const [n, q] of Object.entries(parts)) (q.parent ? node[q.parent] : root).add(node[n]);\n"
     "    const hold = new T.Group(); hold.add(root); hold.scale.setScalar(sp.s || S); hold.position.set(sp.x0, y0, sp.z0); hold.rotation.y = sp.h || 0; box.add(hold);\n"
     "    return {kind, phase: (k * 1.618) % 6.283, rest, lift: rest ? A.rest.lift : 0, asleep: rest && kind === 'dog' && k % 2 === 0, root, node, hold, sp, walks};\n"
     "  };\n"
     "  const pick = (px, pz) => {\n"
     "    const cand = [];\n"
     "    for (let i = 0; i < list.length; i++) { const p = list[i], d = Math.max(Math.abs(p.cx - px), Math.abs(p.cz - pz)) * (live.has(p.id) ? .8 : 1); if (d <= R && MH_ANIMALS[p.kind]) cand.push([d, i]); }\n"
     "    cand.sort((a, b) => a[0] - b[0]); const keep = new Set(), per = {}, kmax = zone.herdKindMax || {};   // at most kmax[kind] of a kind, so that the nearest are not all donkeys\n"
     "    for (let j = 0; j < cand.length && keep.size < cap; j++) { const i = cand[j][1], p = list[i]; per[p.kind] = (per[p.kind] || 0) + 1; if (per[p.kind] > (kmax[p.kind] || cap)) continue;\n"
     "      keep.add(p.id); if (!live.has(p.id)) live.set(p.id, build(p, i)); }\n"
     "    for (const [id, a] of live) if (!keep.has(id)) { box.remove(a.hold); live.delete(id); }\n"
     "  };\n"
     "  const dg = new T.Geometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['color', 3], ['sway', 1]]) dg.setAttribute(n, new T.Attribute(new Float32Array(3 * k), k)); sink.push(dg);\n"
     "  const driver = new T.Mesh(dg, mat); driver.frustumCulled = false; driver.position.set(0, -1, 0); box.add(driver);\n"
     "  let last = -1;\n"
     "  driver.onBeforeRender = (r, sc, cam) => {\n"
     "    const t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;\n"
     "    if (t - last > .3 || last < 0) {   // where the walker is (the engine leaves it on the zone; else where the camera looks)\n"
     "      let at = zone.__mhAt, px, pz;\n"
     "      if (at) { px = at.x; pz = at.z; }\n"
     "      else if (cam && cam.isPerspectiveCamera) { const m = cam.matrixWorld.elements; if (m[9] > 1e-3) { const k = m[13] / m[9]; px = m[12] - m[8] * k; pz = m[14] - m[10] * k; } else { px = m[12]; pz = m[14]; } }\n"
     "      if (px !== undefined) { last = t; pick(px, pz); }\n"
     "    }\n"
     "    for (const a of live.values()) {\n"
     "      const sp = a.sp;\n"
     "      if (a.walks) { let u = (t * sp.v / sp.len + (sp.ph || 0)) % 2; const back = u >= 1; u = back ? 2 - u : u; const g = back ? -1 : 1;\n"
     "        a.hold.position.set(sp.x0 + (sp.x1 - sp.x0) * u, y0, sp.z0 + (sp.z1 - sp.z0) * u); a.hold.rotation.y = Math.atan2((sp.x1 - sp.x0) * g, (sp.z1 - sp.z0) * g);\n"
     "        a.walkU = t * sp.v / (sp.s || S) * .55; }\n"
     "      const P = mhAnimalPose(a, t);\n"
     "      for (const n in P.rot) { const g = a.node[n]; if (g) g.rotation.set(P.rot[n][0], P.rot[n][1], P.rot[n][2]); }\n"
     "      if (a.walks) { a.root.position.set(0, P.lift, 0); a.root.rotation.y = 0; } else { a.root.position.set(P.dx, P.lift, P.dz); a.root.rotation.y = P.yaw; }\n"
     "      if (a.node.body) a.node.body.scale.set(1 + P.breath, 1 + P.breath, 1);\n"
     "    }\n"
     "  };\n"
     "}\n")
    a1 = 'function mhAnimalsAttach(group, zone, mat, T) {'; assert eng.count(a1) == 1
    eng = eng.replace(a1, HERD + a1, 1)
    # an animal on a line moves its legs as it goes (walkU: the distance gone, in strides)
    a2 = '  const chew = gate(s(t * .17 + p * 1.3))'; assert eng.count(a2) == 1
    eng = eng.replace(a2, '  if (a.walkU !== undefined) { speed = 1; u = a.walkU; graze = 0; }   /*mh-herd*/\n' + a2, 1)
    a3 = 'e.seaSheet&&mhSeaSheet(e,c,d,h,s);return{group:c,'; assert eng.count(a3) == 1
    eng = eng.replace(a3, 'e.seaSheet&&mhSeaSheet(e,c,d,h,s);try{let HZ=e.__src||e;HZ.herd&&mhHerdAttach(c,HZ,s.scatter,{Group:ei,Mesh:Gt,Geometry:Vt,Attribute:pt},e.__rs||1,h)}catch(mhE){console.warn("[herd]",mhE)}return{group:c,', 1)
if '/*mh-fleet*/' not in eng:
    # Ships of a large map (zone.fleet), moored, at anchor and under way (2026-12-11 (6)): alexandria-fleet.js
    fleet = open(os.path.join(here, 'alexandria-fleet.js'), encoding='utf-8').read()
    a1 = 'function mhAnimalsAttach(group, zone, mat, T) {'; assert eng.count(a1) == 1
    eng = eng.replace(a1, '/*mh-fleet*/\n' + fleet + a1, 1)
    a2 = 'HZ.herd&&mhHerdAttach(c,HZ,s.scatter,{Group:ei,Mesh:Gt,Geometry:Vt,Attribute:pt},e.__rs||1,h)'; assert eng.count(a2) == 1
    eng = eng.replace(a2, a2 + ';HZ.fleet&&mhFleetAttach(c,HZ,s.scatter,{Group:ei,Mesh:Gt,Geometry:Vt,Attribute:pt},h)', 1)
out = out[:ea] + eng.encode('utf-8') + out[eb:]
# ---- the game: what a map of half a million tiles needs
gtag = b'<script data-offline-module="game.js">'; assert out.count(gtag) == 1
ga = out.index(gtag) + len(gtag); gb = out.index(b'</script>', ga); gam = out[ga:gb].decode('utf-8')
if '/*mh-mesh-grid*/' not in gam:
    reps = [
     # the coarse grid of a zone drawn at a scale is built with its own size
     ("buildMesh(zone){const savedT=triangles,savedM=material;buildGround(zone);const out=groundMesh;zoneKey='';triangles=savedT;material=savedM;return out;}",
      "buildMesh(zone){const savedT=triangles,savedM=material,gw=GRID_W,gh=GRID_H;/*mh-mesh-grid*/if(zone.__rs)mhGridFor(zone);try{buildGround(zone)}finally{GRID_W=gw;GRID_H=gh}const out=groundMesh;zoneKey='';triangles=savedT;material=savedM;return out;}"),
     # the travel marks of a large map are found once, not in every frame
     ("    for (let z = 0; z < GRID_H; z++) for (let x = 0; x < GRID_W; x++) if ('^<>v'.includes(zone.grid[z][x])) markers.push({ x, z, y: .55, symbol: '旅', color: '#adf1df' });",
      "    for (const [x, z] of mhTravelTiles(zone)) markers.push({ x, z, y: .55, symbol: '旅', color: '#adf1df' });"),
     ("  function frameData() {\n",
      "  const mhTravelCache = new WeakMap();\n"
      "  function mhTravelTiles(zone) {   // the cache is used on large maps only, so the small ones behave as before\n"
      "    const g = zone.grid, find = () => { const t = []; for (let z = 0; z < GRID_H; z++) for (let x = 0; x < GRID_W; x++) if ('^<>v'.includes(g[z][x])) t.push([x, z]); return t; };\n"
      "    if (GRID_W * GRID_H <= 40000) return find();\n"
      "    let c = mhTravelCache.get(g); if (!c || c.w !== GRID_W || c.h !== GRID_H) { c = {w: GRID_W, h: GRID_H, t: find()}; mhTravelCache.set(g, c); } return c.t;\n"
      "  }\n"
      "  function frameData() {\n"),
     # a walk is found on flat arrays (the same breadth-first order and the same paths as before); the routes of the guide,
     # asked for many places at once from the same place, share one search
     ("function guideWalkPath(zone,tx,ty,sx=state.px,sy=state.py){",
      "function guideWalkPath(zone,tx,ty,sx=state.px,sy=state.py){/*mh-fast-path*/\n"
      " if(tx<0||tx>=GRID_W||ty<0||ty>=GRID_H)return null;\n"
      " if(tx===sx&&ty===sy)return [{x:sx,y:sy}];\n"
      " const W=GRID_W,H=GRID_H,N=W*H,now=performance.now(),S=sy*W+sx;let m=guideWalkPath.memo;\n"
      " if(!m||m.zone!==zone||m.grid!==zone.grid||m.S!==S||m.W!==W||m.H!==H||now-m.t>250){\n"
      "  const seen=new Uint8Array(N),prev=new Int32Array(N).fill(-1),q=new Int32Array(N),hard=zone.renderScale?'~#L':'';let qn=0;seen[S]=1;q[qn++]=S;\n"
      "  for(let i=0;i<qn;i++){const c=q[i],cx=c%W,cy=(c-cx)/W;\n"
      "   for(const [dx,dy]of [[0,-1],[0,1],[-1,0],[1,0]]){\n"
      "    const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(seen[k])continue;\n"
      "    if(prev[k]<0)prev[k]=c;\n"
      "    if((hard&&hard.includes(zone.grid[y][x]))||isBlockedTile(zone,x,y)||gateDestination(zone,x,y)||(typeof walkAvoidTile==='function'&&walkAvoidTile(zone,x,y)))continue;\n"
      "    seen[k]=1;q[qn++]=k;}}\n"
      "  m=guideWalkPath.memo={zone,grid:zone.grid,S,W,H,t:now,prev};\n"
      " }\n"
      " const T=ty*W+tx;if(m.prev[T]<0)return null;const path=[];for(let c=T;c!==S;c=m.prev[c])path.push({x:c%W,y:(c-c%W)/W});path.push({x:sx,y:sy});return path.reverse();\n"
      "}\n"
      "function mhOldGuideWalkPath(zone,tx,ty,sx=state.px,sy=state.py){"),
     # the plan in the guide of a map drawn at a scale: its coarse grid around the walker
     ("function localGuideMap(zone,points,selected,path){",
      "function mhScaledGuideMap(zone,points,selected,path){\n"
      " const K=zone.renderScale,g=zone.renderGrid,w=408,h=304,cell=11,cx=w/2,cy=150,X=x=>cx+(x-state.px)*cell/K,Y=y=>cy+(y-state.py)*cell/K;\n"
      " const fill=t=>t==='~'||t==='='?'#6a9698':t==='#'||t==='W'?'#88775e':'LFBMHC'.includes(t)?'#b7a181':'#d6c7a4';\n"
      " const c0=Math.floor((state.px-K/2)/K-cx/cell)-1,c1=Math.ceil((state.px-K/2)/K+(w-cx)/cell)+1,r0=Math.floor((state.py-K/2)/K-cy/cell)-1,r1=Math.ceil((state.py-K/2)/K+(h-cy)/cell)+1;\n"
      " let base='';\n"
      " for(let r=Math.max(0,r0);r<=Math.min(g.length-1,r1);r++){const row=g[r];for(let c=Math.max(0,c0);c<=Math.min(row.length-1,c1);){const col=fill(row[c]);let e=c+1;while(e<=Math.min(row.length-1,c1)&&fill(row[e])===col)e++;\n"
      "  base+='<rect x=\"'+X(c*K-.5).toFixed(1)+'\" y=\"'+Y(r*K-.5).toFixed(1)+'\" width=\"'+((e-c)*cell+.3).toFixed(1)+'\" height=\"'+(cell+.3).toFixed(1)+'\" fill=\"'+col+'\"/>';c=e;}}\n"
      " const line=path?.length>1?'<polyline points=\"'+path.map(p=>X(p.x).toFixed(1)+','+Y(p.y).toFixed(1)).join(' ')+'\" fill=\"none\" stroke=\"#f5d38e\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>':'';\n"
      " let marks='';\n"
      " for(const p of points){const chosen=p.id===selected?.id,x=X(p.x),y=Y(p.y);if(!chosen&&(x<-10||y<-10||x>w+10||y>h+10))continue;\n"
      "  const px=Math.max(12,Math.min(w-12,x)),py=Math.max(30,Math.min(h-22,y)),symbol=p.site?'名所':p.kind==='exit'?'門':p.kind==='building'?'入':p.kind==='person'?'人':p.kind==='object'?'箱':p.done?'✓':'◇';\n"
      "  marks+=`<g role=\"button\" tabindex=\"0\" data-action=\"guide-select\" data-guide-id=\"${escapeHTML(p.id)}\" aria-label=\"${escapeHTML(p.title)}\" aria-pressed=\"${chosen}\" class=\"guideMapPoint\"><circle cx=\"${px.toFixed(1)}\" cy=\"${py.toFixed(1)}\" r=\"${chosen?11:9}\" fill=\"${chosen?'#e4c18a':'#152b2c'}\" stroke=\"${chosen?'#fff3c4':p.done?'#a4b78d':'#c9bf9d'}\" stroke-width=\"${chosen?2:1}\"/><text x=\"${px.toFixed(1)}\" y=\"${(py+4).toFixed(1)}\" text-anchor=\"middle\" fill=\"${chosen?'#102224':'#ece6ce'}\" font-size=\"${symbol.length>1?8:11}\" aria-hidden=\"true\">${symbol}</text></g>`;\n"
      " }\n"
      " return `<svg viewBox=\"0 0 ${w} ${h}\" class=\"guideMap\" role=\"group\" aria-label=\"${escapeHTML(zone.shortTitle||zone.title)}の探索用略図\"><g aria-hidden=\"true\" pointer-events=\"none\">${base}</g><text x=\"385\" y=\"18\" fill=\"#d8c9a1\" font-size=\"12\" text-anchor=\"end\">北</text>${line}${marks}<circle cx=\"${cx}\" cy=\"${cy}\" r=\"6\" fill=\"#fff7df\" stroke=\"#263432\" stroke-width=\"2\" pointer-events=\"none\"/><text x=\"16\" y=\"302\" fill=\"#b7c5b5\" font-size=\"11\">白丸：現在地　金の線：選んだ目的地までの道　1マス40 m</text></svg>`;\n"
      "}\n"
      "function localGuideMap(zone,points,selected,path){if(zone.renderScale&&zone.renderGrid)return mhScaledGuideMap(zone,points,selected,path);"),
     # a map drawn at a scale falls back to its own place of arrival, not to the corner of the grid
     ("    function findSafeZoneSpawn(zone) {\n",
      "    function findSafeZoneSpawn(zone) {\n      if(zone.renderScale&&zone.spawn&&!isBlockedTile(zone,zone.spawn.x,zone.spawn.y))return {x:zone.spawn.x,y:zone.spawn.y};\n"),
    ]
    for a_, b_ in reps:
        assert gam.count(a_) == 1, a_
        gam = gam.replace(a_, b_, 1)
    out = out[:ga] + gam.encode('utf-8') + out[gb:]
# ---- the music of Alexandria (2026-12-11 (5)): a piece written for the game for the city and the lighthouse, and the
# same tune played softly in its houses and inns (alexandria-music.js); the Mouseion and the Library keep their music
ga = out.index(gtag) + len(gtag); gb = out.index(b'</script>', ga); gam = out[ga:gb].decode('utf-8')
if '/*mh-alex-music*/' not in gam:
    music = open(os.path.join(here, 'alexandria-music.js'), encoding='utf-8').read()
    reps = [
     ('// end of the ancient music\n', '/*mh-alex-music*/\n' + music + '// end of the ancient music\n'),
     ('/*mh-ancient-tracks*/...MH_ANCIENT_TRACKS/*mh-ancient-tracks-end*/', '/*mh-ancient-tracks*/...MH_ANCIENT_TRACKS/*mh-ancient-tracks-end*/,...MH_ALEX_MUSIC'),
     ('/*mh-ancient-scene*/const mhAncient=mhAncientScene(zone);', '/*mh-ancient-scene*/const mhAlex=mhAlexScene(zone);if(mhAlex)return mhAlex;const mhAncient=mhAncientScene(zone);'),
     ('/*mh-ancient-arrange-end*/', '/*mh-ancient-arrange-end*/if(SOUNDTRACKS[track.mode]&&SOUNDTRACKS[track.mode].alex){mhAlexArrange(track,SOUNDTRACKS[track.mode],step,at,note,drum,brush);return;}'),
    ]
    for a_, b_ in reps:
        assert gam.count(a_) == 1, a_
        gam = gam.replace(a_, b_, 1)
    out = out[:ga] + gam.encode('utf-8') + out[gb:]
    # the count of the tracks in the help of the music menu
    old = '<p class="musicHelp">全19曲。自動を選ぶと、地図を開いたときや、船に乗ったときにも曲が切り替わります。「古代の楽譜から」とある7曲は、残された楽譜を現代の読みに従って鳴らしたもので、速さ・楽器・伴奏は推定です。フルリ人の讃歌は楽譜の読み方そのものが定まっていないので、2つの読みを入れ、選んだときだけ鳴らします。ほかの12曲はこのゲームのための新作で、古代音楽の復元ではありません。'.encode('utf-8')
    new = '<p class="musicHelp">全21曲。自動を選ぶと、地図を開いたときや、船に乗ったときにも曲が切り替わります。「古代の楽譜から」とある7曲は、残された楽譜を現代の読みに従って鳴らしたもので、速さ・楽器・伴奏は推定です。フルリ人の讃歌は楽譜の読み方そのものが定まっていないので、2つの読みを入れ、選んだときだけ鳴らします。ほかの14曲（アレクサンドリアの2曲を含む）はこのゲームのための新作で、古代音楽の復元ではありません。'.encode('utf-8')
    assert out.count(old) == 1
    out = out.replace(old, new, 1)
# ---- the door of a house that can be entered is marked 家 on the map, not 名所 (2026-12-11 (6))
ga = out.index(gtag) + len(gtag); gb = out.index(b'</script>', ga); gam = out[ga:gb].decode('utf-8')
if '/*mh-home-door*/' not in gam:
    a_ = "(resolveGameZone(d.target)) ? '名所' : d.edgeGate ? '門' : '↗'"
    assert gam.count(a_) == 1, a_
    gam = gam.replace(a_, "(resolveGameZone(d.target)) ? (resolveGameZone(d.target).interiorKind === 'home'/*mh-home-door*/ ? '家' : '名所') : d.edgeGate ? '門' : '↗'", 1)
    out = out[:ga] + gam.encode('utf-8') + out[gb:]
open(dst, 'wb').write(out)
print(len(data['rows'][0]), 'x', len(data['rows']))
