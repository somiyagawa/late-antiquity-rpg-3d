"""Reliefs with inscriptions that can be read, and the colossi of Luxor.
usage: python3 patch_real_reliefs.py IN OUT
IN is mihr-rpg-3d.html (or mihr3d-engine.js alone). Works on bytes, so the 800 MB file needs no decoding.

1. Replaces the relief painter inside mihr3d-engine.js with relief-painter-v2.js: figures on the squared grid of
   the Egyptian canon, hieroglyphic texts set in quadrats, the cartouches of the kings who decorated each temple
   (built from tools/hiero/, see the README there).
2. Tells every carved panel which temple it belongs to (the temple builder Jy names its temple while it runs;
   panels of sites without a temple model are looked up by zone id).
3. Replaces carveLuxorColossus with luxor-colossus.js (seated and standing colossi of Ramesses II) and lets
   templeStoneCarver take a surface material and hand out its ring joiner.
4. Obelisks become single stones with an inscribed column on each face (Horus name, titulary, dedication);
   the stelae of Aksum lose their masonry joints.

Each marker must occur exactly once; otherwise nothing is written. Running it again replaces both blocks again.
"""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
def load(name):
    b = open(os.path.join(here, name), 'rb').read().rstrip(b'\n')
    assert b'</script' not in b.lower(), name
    return b
def once(marker):
    marker = marker.encode() if isinstance(marker, str) else marker
    n = d.count(marker)
    if n != 1: raise SystemExit('marker found %d times: %r' % (n, marker[:70]))
    return d.index(marker)
def swap(start, stop, new, keep_gap=b'\n\n'):
    global d
    a, b = once(start), once(stop)
    assert a < b
    d = d[:a] + new + keep_gap + d[b:]
swap('// Carved wall decoration for temple faces that have no site photograph.',
     '// Draws one wall picture. Returns a canvas whose alpha carries the carving', load('relief-painter-v2.js'))
swap('function carveLuxorColossus(mesh,cx,floor,cz,height,standing){',
     '\nfunction innerFloralCapital(mesh,x,base,z,height,luxor){', load('luxor-colossus.js'), b'\n')
steps = [
  # every panel remembers the temple whose builder recorded it
  ("  list.push({kind, corners: corners.map(p => p.slice()), w, h, opt});",
   "  list.push({kind, corners: corners.map(p => p.slice()), w, h, opt: mhReliefSite && !opt.site ? {...opt, site: mhReliefSite} : opt});"),
  # the temple builder names its temple while it runs
  ("function Jy(i,e,t,n,s){if(s.seti)return mhSetiTemple(i,e,t,n,s);",
   "function Jy(i,e,t,n,s){const mhPrevSite=mhReliefSite;mhReliefSite=s.name;try{return Jy0(i,e,t,n,s)}finally{mhReliefSite=mhPrevSite}}\nfunction Jy0(i,e,t,n,s){if(s.seti)return mhSetiTemple(i,e,t,n,s);"),
  # panels of sites without a temple model are looked up by zone
  ("    const key = r.kind + '|' + (r.opt.seed || 0) + '|' + Math.round(W / 32) + 'x' + Math.round(H / 32) + '|' + JSON.stringify(r.opt);",
   "    const key = r.kind + '|' + (r.opt.seed || 0) + '|' + Math.round(W / 32) + 'x' + Math.round(H / 32) + '|' + zone.id + '|' + JSON.stringify(r.opt);"),
  ("      tex = new fi(mhPaintRelief(r.kind, r.opt.seed || 1, W, H, r.opt)); tex.colorSpace = Et;",
   "      tex = new fi(mhPaintRelief(r.kind, r.opt.seed || 1, W, H, {...r.opt, zone: zone.id})); tex.colorSpace = Et;"),
  # the stone carver: optional surface material, and the ring joiner for sections along any axis
  ("function templeStoneCarver(mesh, outdoor, project) {\n  const surface = outdoor ? U.bedrock : we.rock;",
   "function templeStoneCarver(mesh, outdoor, project, material) {\n  const surface = material ?? (outdoor ? U.bedrock : we.rock);"),
  ("  return {quad,loft,brick,curl};\n}", "  return {quad,loft,brick,curl,join};\n}"),
  # obelisks are single stones: no masonry joints, and a column of hieroglyphs on each face
  ('i.frustum(p,t+l(1.2),x,b,b,b*.66,b*.66,l(v.h)*.93,Ee("#b07d6a"),U.granite),i.ring(p,t+l(1.2)+l(v.h)*.93,x,',
   'i.frustum(p,t+l(1.2),x,b,b,b*.66,b*.66,l(v.h)*.93,Ee("#b07d6a"),U.dark),mhObeliskFaces(i,p,t+l(1.2),x,b,b*.66,l(v.h)*.93),i.ring(p,t+l(1.2)+l(v.h)*.93,x,'),
  ("  i.frustum(x, t + l(1.4), z, W, W, W * .66, W * .66, H * .92, stone, U.granite);",
   "  i.frustum(x, t + l(1.4), z, W, W, W * .66, W * .66, H * .92, stone, U.dark); mhObeliskFaces(i, x, t + l(1.4), z, W, W * .66, H * .92);"),
  # the stelae of Aksum are rough-dressed monoliths, not coursed masonry
  ("    i.frustum(x, t + l(.4), z, W, D, W * .72, D * .8, H - W * .5, gran, U.granite, gran2);",
   "    i.frustum(x, t + l(.4), z, W, D, W * .72, D * .8, H - W * .5, gran, U.rubble, gran2);"),
  ("[x - Math.cos(a0) * r, yb + Math.sin(a0) * W * .5, z + D * .4], gran, [x, yb, z], U.granite);",
   "[x - Math.cos(a0) * r, yb + Math.sin(a0) * W * .5, z + D * .4], gran, [x, yb, z], U.rubble);"),
  ("[x - Math.cos(a1) * r, yb + Math.sin(a1) * W * .5, z + s2 * D * .4], gran, [x, yb, z - s2], U.granite); }",
   "[x - Math.cos(a1) * r, yb + Math.sin(a1) * W * .5, z + s2 * D * .4], gran, [x, yb, z - s2], U.rubble); }"),
]
for old, rep in steps:
    old, rep = old.encode(), rep.encode()
    if rep in d: print('already applied:', old[:50].decode()); continue
    i = once(old); d = d[:i] + rep + d[i + len(old):]
open(dst, 'wb').write(d)
print('wrote', dst, len(d))
