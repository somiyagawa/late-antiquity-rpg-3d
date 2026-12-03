"""Make four monuments closer to the real buildings (anchored patches; each anchor must match once).
usage: python3 patch_monuments.py IN.html OUT.html
- Taq Kasra (engine Hy): fill the façade spandrels beside the parabolic arch, give the arch face the brick colour,
  carry the cornice across, and soften the blind-arcade niches (they were dark like windows).
- Temple of Bel (engine Gp): gilded-bronze Corinthian capitals (bell, two leaf rings, corner volutes, abacus)
  instead of a flared funnel.
- Landmark view (engine Dt): a zone may fix the viewpoint with landEye [x, z, minimum eye height].
- Petra Khazneh: view from inside the Siq; Caesarea theatre: view from above the cavea toward stage and sea.
"""
import sys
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
    for old, new, count in pairs:
        n = js.count(old)
        if n != count: raise SystemExit(f'{name}: anchor found {n}x (want {count}): {old[:80]}')
        if new in js and new != old and count == 1: raise SystemExit(f'{name}: already patched: {new[:60]}')
        js = js.replace(old, new)
    d = d[:a] + js + d[b:]


ENGINE = [
    # landmark view: fixed viewpoint per zone
    ("let Se=ie-He*Oe,ct=ee-ge*Oe,Ce=F.y+F.height*.03,gt=qe&&qe.heightAt,st=ne+3.2;",
     "let Se=ie-He*Oe,ct=ee-ge*Oe;It&&It.landEye&&(Se=It.landEye[0],ct=It.landEye[1]);let Ce=F.y+F.height*.03,gt=qe&&qe.heightAt,st=ne+3.2;", 1),
    ("st=yt(st,ne+3.2,ne+70),te.eyeBase.set(Se,st,ct);",
     "st=yt(st,ne+3.2,ne+70),It&&It.landEye&&It.landEye[2]&&(st=Math.max(st,ne+It.landEye[2])),te.eyeBase.set(Se,st,ct);", 1),
    # Taq Kasra: arch face in brick, not a pale shell
    ("i.quad(M(w[0],w[1],e,E),M(T[0],T[1],e,E),M(_[0],_[1],e,E),M(R[0],R[1],e,E),c,[e-5,t+l(w[1]),n],U.brick)}let v=[],p=l(1.3),x=l(4.2);",
     "i.quad(M(w[0],w[1],e,E),M(T[0],T[1],e,E),M(_[0],_[1],e,E),M(R[0],R[1],e,E),o,[e-5,t+l(w[1]),n],U.brick)}"
     # spandrels: the flat façade wall between the arch extrados and the wings, up to the façade height
     "for(let E of[-1,1]){let Fh=r.facadeH,Aw=r.wallBase+r.span/2,Lc=null;for(let y=0;y<u;y++){let T=m[y],_=m[y+1];if(T[1]>=Fh)break;"
     "let h2=Math.min(_[1],Fh),w2=_[1]>Fh?T[0]+(_[0]-T[0])*(Fh-T[1])/(_[1]-T[1]):_[0];if(_[1]>=Fh)Lc=w2;"
     "i.quad([e,t+l(T[1]),n+E*l(T[0])],[e,t+l(T[1]),n+E*l(Aw)],[e,t+l(h2),n+E*l(Aw)],[e,t+l(h2),n+E*l(w2)],a,[e-5,t+l(T[1]),n],U.brick)}"
     "if(Lc!==null){i.quad([e,t+l(Fh),n+E*l(Lc)],[e,t+l(Fh),n+E*l(Aw)],[e-l(r.facadeT),t+l(Fh),n+E*l(Aw)],[e-l(r.facadeT),t+l(Fh),n+E*l(Lc)],a,[e-l(2),t,n],U.brick);"
     "i.box(e+l(.4),t+l(Fh)-l(.9),n+E*l((Lc+Aw)/2),l(1.2),l(Aw-Lc),l(.9),c,U.brick)}}"
     "let v=[],p=l(1.3),x=l(4.2);", 1),
    # blind arcades are shallow niches, not dark windows
    ("o.map(K=>K*.72)", "o.map(K=>K*.88)", 1),
    ("o.map(ce=>ce*.72)", "o.map(ce=>ce*.88)", 1),
    # Temple of Bel: gilded bronze Corinthian capitals
    ('h=Ee("#a8916a"),f=Ee("#3a3028"),d=l(r.L),u=l(r.W)', 'h=Ee("#b8954c"),f=Ee("#3a3028"),d=l(r.L),u=l(r.W)', 1),
    ("i.frustum(y,m+b-l(1.9),w,S*1.7,S*1.7,S*2.5,S*2.5,l(1.9),h,U.bronze)",
     "i.cylinder(y,m+b-l(1.9),w,S*.88,S*1.14,l(1.45),12,h,0,U.bronze),"
     "i.cylinder(y,m+b-l(1.9),w,S*1.08,S*1.16,l(.55),8,h,0,U.bronze),"
     "i.cylinder(y,m+b-l(1.38),w,S*1.18,S*1.26,l(.5),8,h,0,U.bronze),"
     "i.box(y-S*1.02,m+b-l(.9),w-S*1.02,S*.42,S*.42,l(.45),h,U.bronze),i.box(y+S*1.02,m+b-l(.9),w-S*1.02,S*.42,S*.42,l(.45),h,U.bronze),"
     "i.box(y-S*1.02,m+b-l(.9),w+S*1.02,S*.42,S*.42,l(.45),h,U.bronze),i.box(y+S*1.02,m+b-l(.9),w+S*1.02,S*.42,S*.42,l(.45),h,U.bronze),"
     "i.box(y,m+b-l(.45),w,S*2.7,S*2.7,l(.45),h,U.bronze)", 1),
]
SITES = [
    ("{camYaw: 0, camPitch: .34, landMax: 21, landFovMax: 64, badgeType: 'ナバテアの岩の墓'",
     "{camYaw: 0, camPitch: .34, landMax: 21, landFovMax: 64, landEye: [11, 24], badgeType: 'ナバテアの岩の墓'", 1),
    ("{camYaw: -1.15, camPitch: .5, badgeType: '劇場'",
     "{camYaw: -1.15, camPitch: .5, landEye: [29, 5, 12], landFovMax: 60, badgeType: '劇場'", 1),
]
patch('mihr3d-engine.js', ENGINE)
patch('monument-sites.js', SITES)
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
