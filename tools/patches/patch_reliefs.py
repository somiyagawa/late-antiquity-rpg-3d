"""Carved reliefs on the Egyptian temple faces, flagstaffs at Luxor, and the facade of the Aelia north gate.
usage: python3 patch_reliefs.py IN.html OUT.html
Anchored patches: each anchor must match exactly once.
- engine: relief painter + mount (relief-painter.js, relief-mount.js), Aelia facade (aelia-gate.js);
  Jy records relief panels on pylons, gateways, court walls, pronaos walls and screens, inner walls;
  mhXf moves panels with backdrop copies; the panels are mounted after the monuments mesh.
- monument-sites: Luxor (Kadesh scenes, four flagstaffs), Philae (Isis on the pylon), reliefs off where nothing is known.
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


code = '\n'.join(open(os.path.join(here, f)).read() for f in ('relief-painter.js', 'relief-mount.js', 'aelia-gate.js'))
if 'function mhPaintRelief' in d: raise SystemExit('already patched')
R = 's.reliefs!==!1'
ENGINE = [
    ('function mountEdfuReliefs(zone,ground) {', code + '\nfunction mountEdfuReliefs(zone,ground) {'),
    ('geometry(){let e=new Vt;if(this.edfuCladding)e.userData.edfuCladding=this.edfuCladding;',
     'geometry(){let e=new Vt;if(this.edfuCladding)e.userData.edfuCladding=this.edfuCladding;if(this.mhReliefs)e.userData.mhReliefs=this.mhReliefs;'),
    ('function mhXf(b,ox,oz,rot,fn){let s=b.p.length,r=fn(b)||{},c=Math.cos(rot),q=Math.sin(rot);',
     'function mhXf(b,ox,oz,rot,fn){let s=b.p.length,rs=b.mhReliefs?b.mhReliefs.length:0,r=fn(b)||{},c=Math.cos(rot),q=Math.sin(rot);'
     'if(b.mhReliefs)for(let j=rs;j<b.mhReliefs.length;j++)for(let P of b.mhReliefs[j].corners){let x=P[0],z=P[2];P[0]=ox+x*c-z*q,P[2]=oz+x*q+z*c}'),
    ('mountEdfuReliefs(F,jt),', 'mountEdfuReliefs(F,jt),mountMhReliefs(F,jt),'),
    # Aelia gate: facade detail both faces; the inscription block sits over the EAST passage
    ('return i.box(e-3.75,t+l(s.side)+.25,h-.03,l(2.2),.06,l(.7),a,U.ashlar),',
     'return mhAeliaFace(i,e,t,h,-1,s),mhAeliaFace(i,e,t,f,1,s),i.box(e+3.75,t+l(s.side)+.42,h-.05,l(1.86),.1,l(.83),a,U.ashlar),'),
    # pylon towers
    ('if(I?i.box(B,t,A,L,b*.8,W,r,U.ashlar):i.frustum(B,t,A,L,b,V,Y,W,r,U.ashlar,a),',
     'if(I?i.box(B,t,A,L,b*.8,W,r,U.ashlar):i.frustum(B,t,A,L,b,V,Y,W,r,U.ashlar,a),'
     f'!I&&!v.unfinished&&{R}&&mhReliefFace(i,s.reliefs&&s.reliefs.pylon||"smite",B,t,A+b/2,A+Y/2,L,V,W,'
     '{side:(R===0?-1:1)*(s.reliefs&&s.reliefs.swap?-1:1),seed:mhSeedOf(s.name)+R,god:s.reliefs&&s.reliefs.god,crown:s.reliefs&&s.reliefs.crown,'
     '...(v.flags?{grooves:[[.215,.285],[.715,.785]],groovesTop:.97}:{})},1,"z",[.03,.02,.97,.94]),'),
    # pylon gateway: jambs and the winged disc over the door
    ('Fh(i,T,t+.01,A+b*.46+.02,L,B,c),',
     'Fh(i,T,t+.01,A+b*.46+.02,L,B,c),'
     f'!v.unfinished&&{R}&&(()=>{{let jw=(S+l(.6)-L)/2,zf=A+b*.46;for(let k of[-1,1])mhReliefFace(i,"jamb",T+k*(L/2+jw/2),t,zf,zf,jw,jw,B,{{seed:mhSeedOf(s.name)+8+k}},1,"z",[.08,.02,.92,.98]);'
     'mhReliefFace(i,"wingdisk",T,t+B,zf,zf,S+l(.6),S+l(.6),_-B,{paint:.45,wear:.4},1,"z",[.06,.12,.94,.88])})(),'),
    # free-standing gateway (Dendera, Tebtunis)
    ('i.box(e,t,S,p,b,x*.86,r,U.ashlar),ks(i,e,t+x*.86,S,p,b,a),',
     'i.box(e,t,S,p,b,x*.86,r,U.ashlar),ks(i,e,t+x*.86,S,p,b,a),'
     f'{R}&&(mhReliefFace(i,"jamb",e-p*.35,t,S+b/2,S+b/2,p*.3,p*.3,x*.84,{{seed:mhSeedOf(s.name)+3}}),mhReliefFace(i,"jamb",e+p*.35,t,S+b/2,S+b/2,p*.3,p*.3,x*.84,{{seed:mhSeedOf(s.name)+4}}),'
     'mhReliefFace(i,"wingdisk",e,t+x*.55,S+b/2,S+b/2,p*.4,p*.4,x*.3,{paint:.45,wear:.4},1,"z",[.04,.08,.96,.92])),'),
    # outer faces of the court walls
    ('for(let y of[-1,1])i.box(e+y*(x/2+l(1)),t,g-p/2,l(2.2),p,b,a,U.ashlar,r);',
     f'for(let y of[-1,1])i.box(e+y*(x/2+l(1)),t,g-p/2,l(2.2),p,b,a,U.ashlar,r),b>l(2)&&{R}&&mhReliefFace(i,"registers",g-p/2,t,e+y*(x/2+l(2.1)),e+y*(x/2+l(2.1)),p,p,b,{{n:b>l(9)?3:2,seed:mhSeedOf(s.name)+20+y}},y,"x");'),
    # second pylon
    ('i.frustum(_,t,A,T,b,L,b*.74,x,r,U.ashlar,a),ks(i,_,t+x,A,L,b*.74,a)}',
     f'i.frustum(_,t,A,T,b,L,b*.74,x,r,U.ashlar,a),ks(i,_,t+x,A,L,b*.74,a),{R}&&!s.rearAxis&&mhReliefFace(i,"smite",_,t,A+b/2,A+b*.37,T,L,x,{{side:R,seed:mhSeedOf(s.name)+90+R,god:s.reliefs&&s.reliefs.god}},1,"z",[.03,.02,.97,.94])}}'),
    # pronaos side walls
    ('i.box(e-p/2+l(1.2),t,E,l(2.4),x,b-y,a,U.ashlar),i.box(e+p/2-l(1.2),t,E,l(2.4),x,b-y,a,U.ashlar),',
     'i.box(e-p/2+l(1.2),t,E,l(2.4),x,b-y,a,U.ashlar),i.box(e+p/2-l(1.2),t,E,l(2.4),x,b-y,a,U.ashlar),'
     f'{R}&&!s.rearAxis&&[-1,1].forEach(k=>mhReliefFace(i,"registers",E,t,e+k*p/2,e+k*p/2,x,x,b-y,{{n:3,seed:mhSeedOf(s.name)+30+k}},k,"x")),'),
    # screen walls between the front columns
    ('}i.box(W,t,g-l(.6),T-A*1.6,l(1.2),l(v.screenH||v.H*.4),a,U.ashlar,r)}',
     f'}}i.box(W,t,g-l(.6),T-A*1.6,l(1.2),l(v.screenH||v.H*.4),a,U.ashlar,r),{R}&&!s.rearAxis&&mhReliefFace(i,"registers",W,t,g,g,T-A*1.6,T-A*1.6,l(v.screenH||v.H*.4),{{n:1,seed:mhSeedOf(s.name)+50+B}},1,"z",[.05,.05,.95,.97])}}'),
    # inner buildings: long side walls
    ('if(i.box(e,t,S,p,x,b,r,U.ashlar,a),ks(i,e,t+b,S,p,x,a),',
     f'if(i.box(e,t,S,p,x,b,r,U.ashlar,a),ks(i,e,t+b,S,p,x,a),{R}&&!s.rearAxis&&[-1,1].forEach(k=>mhReliefFace(i,"registers",S,t,e+k*p/2,e+k*p/2,x,x,b,{{n:b>l(9)?3:2,seed:mhSeedOf(s.name)+60+k+v.D}},k,"x")),'),
]
SITES = [
    # Luxor: Kadesh on both towers; four flagstaffs in their channels
    ("pylon: {w: 65, h: 24, t: 12, gate: 8},\n        obelisks: [{dx: -10.2, dz: 4.6, h: 25}, {dx: 10.2, dz: 4.6, h: 23}], luxorKings:true,",
     "pylon: {w: 65, h: 24, t: 12, gate: 8, flags: true}, reliefs: {pylon: 'kadesh', crown: 'blue', swap: true},\n        obelisks: [{dx: -10.2, dz: 4.6, h: 25}, {dx: 10.2, dz: 4.6, h: 23}], luxorKings:true,"),
    # Philae: the king smites before Isis
    ("model: {name: 'フィラエのイシス神殿', rearAxis:-.109,",
     "model: {name: 'フィラエのイシス神殿', rearAxis:-.109, reliefs: {god: {female: true, dress: true, crown: 'throne', staff: true}},"),
    # no decoration is documented for these reconstructions
    ("model: {name: 'ベレニケのイシス神殿',", "model: {name: 'ベレニケのイシス神殿', reliefs: false,"),
    ("model: {name: 'ゲベレインのハトホル神殿（丘の上）',", "model: {name: 'ゲベレインのハトホル神殿（丘の上）', reliefs: false,"),
]
patch('mihr3d-engine.js', ENGINE)
patch('monument-sites.js', SITES)
open(dst, 'wb').write(d.encode('utf-8'))
print('patched', len(d))
