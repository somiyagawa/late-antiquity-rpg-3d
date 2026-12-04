"""World-city landmarks at true scale, Antioch's street view, reliefs on the Khnum gate at Elephantine.
usage: python3 patch_landmarks.py IN.html OUT.html   (after patch_reliefs.py and patch_sites.py)
- engine: landmarks-world.js (Library of Celsus, Mausoleum of Halicarnassus, Meroe pyramids, Aksum stelae)
  placed beyond the edges of w_ephesus, w_halicarnassus, w_meroe, w_aksum; reliefs on the Elephantine pylon
  and granite gate (Gy); the battle frieze scene is in relief-painter.js (re-inserted by patch_reliefs.py).
- monument-sites: the Antioch colonnade landmark view looks north along the street from its south end.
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


if 'function mhCelsusLibrary' in d: raise SystemExit('already patched')
if 'function mhSetiTemple' not in d: raise SystemExit('run patch_reliefs.py and patch_sites.py first')
code = open(os.path.join(here, 'landmarks-world.js')).read()
painter = open(os.path.join(here, 'relief-painter.js')).read()
battle = painter[painter.index('  // Greek sculptured frieze'):painter.index('  // Kom el-Shoqafa: Anubis as a Roman soldier')]
J = lambda s: s.encode('unicode_escape').decode('ascii').replace('\\u', '\\u')
ITEMS = [
    ('w_ephesus', 'mhCelsusLibrary(d,10.5,u,-3)', 10.5, -6, 'ケルススの図書館', 17, [7, 7]),
    ('w_halicarnassus', 'mhMausoleum(d,4.5,u,-14)', 4.5, -14, 'マウソロス霊廟（推定復元）', 42, [12, 11]),
    ('w_meroe', 'mhMeroePyramids(d,u,[[26,1.5,18],[31.5,7,7.1],[37,0,15],[42,8,8.9],[47,2.5,12],[29,12.5,6.6],[52,9,7]])', 38, 5, 'メロエの王のピラミッド（北の墓地）', 28, [16, 9]),
    ('w_aksum', 'mhAksumStelae(d,u,[[2.5,-3,6,1.4],[4.5,-4.5,8.5,1.7],[6.8,-3.6,4.5,1.1],[8.6,-5.5,7,1.5],[3.6,-6.8,5.2,1.2],[6.2,-7.6,9,1.8]])', 5.5, -5, 'アクスムの墓域の石碑（推定）', 10, [5, 5]),
]
oc = ''.join(f'e==="{z}"&&(c({{build:(d,u)=>{b},x:{x},z:{zz},name:"{J(nm)}",view:!0,main:!0,r:l({r}),height:l({h}),foot:[{f[0]},{f[1]}],footAt:[{x},{zz}],footY:-.04}}),n.unshift(n.pop()));'
             for z, b, x, zz, nm, h, f in [(a, b, x, zz, nm, h, f) for a, b, x, zz, nm, h, f in ITEMS] for r in [h / 2])
patch('mihr3d-engine.js', [
    ('function mountEdfuReliefs(zone,ground) {', code + '\nfunction mountEdfuReliefs(zone,ground) {'),
    ('  // Kom el-Shoqafa: Anubis as a Roman soldier', battle + '  // Kom el-Shoqafa: Anubis as a Roman soldier'),
    ('if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){', oc + 'if(e==="ctesiphon_iwan"||e==="ctesiphon_iwan_depths"){'),
    # Elephantine: the pylon towers and the granite gate of Alexander IV carry reliefs (faces look toward +x)
    ('for(let u of[-1,1])i.frustum(e,t,n+u*h/4+u*l(2),d,h/2-l(4),d*.78,h/2-l(6),f,r,U.ashlar,a);return i.box(e,t,n-l(3.6),',
     'for(let u of[-1,1])i.frustum(e,t,n+u*h/4+u*l(2),d,h/2-l(4),d*.78,h/2-l(6),f,r,U.ashlar,a),'
     'mhReliefFace(i,"smite",n+u*h/4+u*l(2),t,e+d/2,e+d*.39,h/2-l(4),h/2-l(6),f,{side:-u,seed:mhSeedOf("khnum")+u,god:{head:"ram",crown:"atef"}},1,"x",[.04,.02,.96,.94]);'
     'for(let u of[-1,1])mhReliefFace(i,"jamb",n+u*l(3.6),t,e+l(1.31),e+l(1.31),l(2.4),l(2.4),l(12.5),{seed:mhSeedOf("khnum-gate")+u},1,"x",[.06,.02,.94,.98]);'
     'mhReliefFace(i,"wingdisk",n,t+l(12.5),e+l(1.41),e+l(1.41),l(10),l(10),l(2.3),{paint:.35,wear:.4},1,"x",[.04,.12,.96,.88]);'
     'return i.box(e,t,n-l(3.6),'),
])
patch('mihr3d-engine.js', [
    # landEye[3]: an upper limit for the eye height (a street seen from a pedestrian's height, not from above)
    ('It&&It.landEye&&It.landEye[2]&&(st=Math.max(st,ne+It.landEye[2])),',
     'It&&It.landEye&&It.landEye[2]&&(st=Math.max(st,ne+It.landEye[2])),It&&It.landEye&&It.landEye[3]&&(st=Math.min(st,ne+It.landEye[3])),'),
])
patch('monument-sites.js', [
    ("{camYaw: 0, camPitch: .36, badgeType: '列柱大通り', siteArtwork: null,",
     "{camYaw: 0, camPitch: .36, landEye: [7.5, 34, 1, 4], landFovMax: 50, badgeType: '列柱大通り', siteArtwork: null,"),
])
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
