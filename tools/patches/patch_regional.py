#!/usr/bin/env python3
"""Regional building traditions, trees and ground (2026-12-08).

Until now 217 outdoor zones shared eight looks, so flat-roofed mud houses, date palms and desert sand stood round the
Parthenon, along the Tiber and on the Ethiopian plateau. This patch gives the towns outside Egypt and Babylonia the
houses, trees and ground of their own regions, each with its evidence (regional-env.js: window.MH_REGION and the
entries it adds to CITY_EVIDENCE).

  python3 tools/patches/patch_regional.py IN OUT          IN: the standalone mihr-rpg-3d.html, or game.js / mihr3d-engine.js alone
  python3 tools/patches/patch_regional.py --props         bring tools/patches/real-props.js in line (the trees of the board)

mihr3d-engine.js: regional-engine.js goes in before the engine-side companions of real-props.js; four hooks:
  the ground (l0), no stacked upper storeys on houses that have their own roofs, the trees and the houses of the scatter.
game.js: profile() takes the wall and roof colours of the class; house() builds tiled houses in the tiled regions and
  regionalHouse() the basalt houses of the Hauran, Aksumite houses, round thatched houses and South Arabian tower houses;
  palm() and the shade trees of townLife() take the trees of the region; ten more trees in MR (TREES and a spire form).
regional-env.js is added as a module of its own (or replaced). Run after patch_realism.py. The patch can be run again
on its own output and stops if a marker is not found exactly once. A block or hook that is already in place with the
same text is left where it is, so that the order of the hooks of several patches at one anchor does not change. The dictionary: regional-i18n.json (add_dict_entries.py).
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body, sep=b'', after=False):
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if d.count(body) == 1: return d      # already in place: keep its position among the hooks of other patches
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        a, b = d.index(start), d.index(end) + len(end)
        while sep and d[b:b + len(sep)] == sep: b += len(sep)
        d = d[:a] + d[b:]
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + body + sep + d[k:]

def hook(d, name, anchor, code):
    a, b = b'/*mh-regional-' + name + b'*/', b'/*mh-regional-' + name + b'-end*/'
    if d.count(a + code + b) == 1: return d      # already in place: do not move it past another patch's hook
    return block(d, a, b, anchor, a + code + b, after=True)

def swap(d, old, new, what):
    if new in d and old not in d: return d
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

TREES = b"""
      cypress:{spire:1,trunk:.5,girth:.2,spread:1.3,rise:7.5,leaf:['#2f4a30','#375236','#2a422c','#3d5a3a'],card:.2,n:800,bark:'#6a5a4a'},
      poplar:{spire:1,trunk:1.7,girth:.2,spread:2.3,rise:6.2,leaf:['#8a9a5c','#9aa86a','#7d9052'],card:.17,n:700,bark:'#b9b3a2'},
      juniper:{spire:2,trunk:.8,girth:.22,spread:2.8,rise:4.6,leaf:['#44583a','#4d6140','#3c5034'],card:.19,n:760,bark:'#7a6a58'},
      cedar:{spire:3,trunk:1.4,girth:.3,spread:4.8,rise:6.6,leaf:['#3a5238','#44603f','#324a34'],card:.2,n:900,bark:'#6a584a'},
      stonepine:{trunk:4.4,girth:.24,spread:3.6,rise:1.3,leaf:['#3f5a34','#4a663a','#375030'],card:.15,n:900,bark:'#8a5f48',limbs:6,flatTop:1},
      pine:{trunk:2.8,girth:.2,spread:2.6,rise:2.6,leaf:['#4a6238','#55703f','#40583a'],card:.14,n:820,bark:'#7a5c48',limbs:5},
      oak:{trunk:1.8,girth:.3,spread:3.2,rise:2.6,leaf:['#48623a','#547040','#3f5834','#5d7846'],card:.15,n:900,bark:'#5e5346',limbs:6},
      plane:{trunk:3.0,girth:.34,spread:4.2,rise:4.0,leaf:['#6f8f4a','#7d9a52','#628244'],card:.2,n:1000,bark:'#b3ab98',limbs:6},
      fig:{trunk:2.2,girth:.4,spread:4.4,rise:3.4,leaf:['#4f6b3a','#5f7a46','#6b8650','#44603a'],card:.17,n:1000,bark:'#8a7a63',limbs:7},
      fruit:{trunk:1.1,girth:.14,spread:2.0,rise:1.8,leaf:['#5f8040','#6d8c48','#587a3c'],card:.12,n:600,bark:'#6c5a48',limbs:5},
"""
SPIRE = b"""
      if(T.spire){ // a straight stem with the leaves about it: a column (cypress, poplar), a cone (juniper), tiers (cedar)
        const H=m(T.rise)*s,b0=m(T.trunk)*s,R0=m(T.spread)*s*.5,cone=T.spire>1;
        withMaterial(K_BARK,()=>tube([[x,0,z],[x,b0*.6,z],[x,b0+H*.92,z]],[m(T.girth)*s*1.2,m(T.girth)*s,m(T.girth)*s*.15],k=>shade(T.bark,.88+.05*k),{n:7,cap:false}));
        withMaterial(8,()=>{for(let i=0;i<T.n;i++){
          const t=cone?Math.pow(r(),1.45):r(),a=r()*TAU,prof=T.spire===1?Math.pow(Math.sin(Math.PI*Math.min(1,t*.93+.07)),.55):T.spire===2?(1-t)*.96+.04:((1-t)*.9+.06)*(.55+.45*Math.abs(Math.sin(t*Math.PI*3.5)));
          const rr=R0*prof*(.55+.45*Math.sqrt(r())),nx=Math.cos(a),nz=Math.sin(a),p=[x+nx*rr,b0+H*t,z+nz*rr],c=m(T.card)*s*(.7+.6*r()),g=shade(T.leaf[i%T.leaf.length],.76+.4*r());
          const A=[p[0]+nz*c*.5,p[1],p[2]-nx*c*.5],B=[p[0]-nz*c*.5,p[1]+(r()-.5)*c*.3,p[2]+nx*c*.5],D=cone?[p[0]+nx*c*.95,p[1]-c*.28,p[2]+nz*c*.95]:[p[0]+nx*c*.15,p[1]+c*1.3,p[2]+nz*c*.15];
          flat(A,B,D,g,[nx,.4,nz]);flat(A,[p[0]-nx*c*.2,p[1]-c*(cone?-.3:.5),p[2]-nz*c*.2],B,shade(g,.88),[nx,.4,nz]);
        }});
        return;
      }
"""
GRID = b"""  // Houses of the regions on the board (mh-regional-grid): the forms that regional-engine.js gives the houses round a town.
  function regionalHouse(x,z,base,seed,wide,deep,p,style,zone,col){
    const w=.93*wide,d=.91*deep,front=z+d/2,l=x-w/2,dark='#2b2925';
    const hut=(cx,cz,r,hw,wall)=>{   // a round house of stone or mud under a cone of thatch
      withMaterial(6,()=>{cone(cx,base,cz,r,r,hw,wall,12);box(cx,base,cz+r*.97,.2,hw*.78,.05,dark);});
      withMaterial(22,()=>{cone(cx,base+hw-.06,cz,r*1.32,.02,r*1.45,'#b39a62',12);cone(cx,base+hw+r*1.2,cz,.05,.02,.16,'#8f7a4c',6);});
    };
    if(style==='hut'||(style==='aksum'&&seed>=.55)){
      if(style==='hut'&&seed<.45)return realHouse(x,z,base,seed,col,zone,wide,deep);
      const r=Math.min(w,d)*.36,wall=style==='aksum'?p.wall:'#a58d68';
      if(wide>1.5){hut(x-w*.24,z-d*.05,r,.62,wall);hut(x+w*.24,z+d*.08,r*.86,.55,wall);}else hut(x,z-d*.04,r,.62+seed*.1,wall);
      withMaterial(6,()=>{for(const s of [-1,1])box(x+s*w*.48,base,z,.04,.2,d*.96,'#8a7a5c');box(x,base,z-d*.48,w*.96,.2,.04,'#8a7a5c');});
      return;
    }
    if(style==='basalt'){   // Hauran: basalt walls, a roof of stone slabs, a stone door under a lintel with its relieving slot
      const two=seed>=.45,h1=1.22,h=two?2.12:h1;
      withMaterial(4,()=>{
        box(x,base,z,w,h,d,p.wall);box(x,base+.012,z,w+.03,.1,d+.03,p.stone);
        if(two)box(x,base+h1,z,w+.06,.05,d+.06,p.stone);
        box(x,base+h,z,w+.07,.06,d+.07,p.roof);
        const n=Math.max(4,Math.round(w*6));for(let i=0;i<n;i++)box(l+(i+.5)*w/n,base+h+.06,z,w/n-.012,.014,d+.04,i%2?p.roof:p.accent);
        box(x-.18,base+.02,front+.006,.27,.8,.03,'#4a4743');box(x-.18,base+.82,front+.012,.46,.11,.05,p.accent);box(x-.18,base+.95,front+.006,.2,.07,.02,dark);
        box(x+.24,base+.72,front+.006,.12,.15,.02,dark);
        if(two){for(const u of [-.2,.22])box(x+u,base+h1+.42,front+.006,.12,.16,.02,dark);
          const n2=6;for(let i=0;i<n2;i++)box(l+.07+i*.085,base,front+.085,.085,(i+1)*h1/n2,.15,p.stone);   // the outer stair of stone
          box(l+.07+n2*.085+.02,base+h1+.03,front+.006,.2,.6,.03,'#4a4743');}
      });
      return;
    }
    if(style==='aksum'){   // a stepped footing, walls with courses of timber and the round beam ends ("monkey heads")
      const two=seed<.14,h=two?1.78:1.18,beam='#4a3a2c',top=base+.18+h;
      withMaterial(4,()=>{box(x,base,z,w+.03,.09,d+.03,p.stone);box(x,base+.09,z,w-.01,.09,d-.01,p.stone);});
      withMaterial(6,()=>{
        box(x,base+.18,z,w-.06,h,d-.06,p.wall);
        for(let y=base+.5;y<top-.12;y+=.36){box(x,y,z,w-.035,.04,d-.035,beam);
          const n=Math.max(4,Math.round(w*7));for(let i=0;i<n;i++){const u=l+.08+(w-.16)*i/(n-1);box(u,y+.045,front-.03,.036,.036,.06,beam);box(u,y+.045,z-d/2+.03,.036,.036,.06,beam);}
          const m=Math.max(4,Math.round(d*7));for(let i=0;i<m;i++){const v=z-d/2+.08+(d-.16)*i/(m-1);for(const s of [-1,1])box(x+s*(w/2-.03),y+.045,v,.06,.036,.036,beam);}}
        box(x,top,z,w-.02,.05,d-.02,p.roof);for(const s of [-1,1])box(x+s*(w/2-.06),top+.05,z,.05,.1,d-.07,p.wall);box(x,top+.05,z-d/2+.06,w-.07,.1,.05,p.wall);box(x,top+.05,front-.06,w-.07,.1,.05,p.wall);
        const fz=front-.03;box(x,base+.18,fz+.006,.26,.62,.03,dark);for(const s of [-1,1])box(x+s*.16,base+.18,fz+.02,.05,.66,.05,beam);box(x,base+.8,fz+.02,.4,.05,.05,beam);
        for(const u of [-.3,.3]){box(x+u*w,base+.72,fz+.006,.13,.15,.02,dark);box(x+u*w,base+.69,fz+.02,.19,.03,.04,beam);box(x+u*w,base+.87,fz+.02,.19,.03,.04,beam);}
        if(two)for(const u of [-.3,0,.3]){box(x+u*w,base+1.36,fz+.006,.13,.16,.02,dark);box(x+u*w,base+1.33,fz+.02,.19,.03,.04,beam);}
      });
      return;
    }
    // the tower house of South Arabia: a stone podium, then walls of mud brick in a frame of timbers
    const h1=1.2,up=1.9+seed*.9,frame='#4c3b2c',fill='#ab926e',top=base+h1+up,ww=w-.06,dd=d-.06;
    withMaterial(4,()=>{box(x,base,z,w,h1,d,p.stone);});
    withMaterial(6,()=>{
      box(x,base+h1,z,ww,up,dd,fill);
      const nx=Math.max(3,Math.round(ww*4)),nz=Math.max(3,Math.round(dd*4));
      for(let i=0;i<=nx;i++){const u=x-ww/2+.02+(ww-.04)*i/nx;for(const s of [-1,1])box(u,base+h1,z+s*dd/2,.035,up,.035,frame);}
      for(let i=0;i<=nz;i++){const v=z-dd/2+.02+(dd-.04)*i/nz;for(const s of [-1,1])box(x+s*ww/2,base+h1,v,.035,up,.035,frame);}
      const st=Math.max(2,Math.round(up/.95));for(let k=0;k<=st;k++)box(x,base+h1+up*k/st-.02,z,ww+.04,.04,dd+.04,frame);
      for(let k=0;k<st;k++){const y=base+h1+up*(k+.38)/st;for(const u of [-.24,.24]){box(x+u*ww,y,z+dd/2+.02,.1,.2,.02,dark);box(x+u*ww,y,z-dd/2-.02,.1,.2,.02,dark);}for(const s of [-1,1])box(x+s*(ww/2+.02),y,z,.02,.2,.1,dark);}
      for(const s of [-1,1])box(x+s*(ww/2-.03),top,z,.05,.12,dd,fill);box(x,top,z-dd/2+.03,ww,.12,.05,fill);box(x,top,z+dd/2-.03,ww,.12,.05,fill);
      box(x-.15,base+.02,front+.006,.24,.72,.03,'#3a2f25');box(x-.15,base+.76,front+.012,.36,.07,.05,frame);box(x+.22,base+.78,front+.006,.07,.22,.02,dark);
    });
  }
  // end of mh-regional-grid"""
GRID_TREE_OLD = b"M.tree(x,z,levant?'olive':meso?'tamarisk':desert?'acacia':'sycamore',k+s%11);"
GRID_TREE_NEW = b"M.tree(x,z,(window.MH_REGION&&window.MH_REGION.gridTree(zone,k+s%11))||(levant?'olive':meso?'tamarisk':desert?'acacia':'sycamore'),k+s%11);"

def patch_props(d):
    """The part of real-props.js (MR): the same in the game and in the source file tools/patches/real-props.js."""
    d = hook(d, b'trees', b'    const TREES={', TREES)
    d = hook(d, b'spire', b"      const T=TREES[kind]||TREES.sycamore,r=rng(seed*7.7+x*5.3+z*9.1),th=m(T.trunk)*s,ends=[];", SPIRE)
    return swap(d, GRID_TREE_OLD, GRID_TREE_NEW, 'the shade trees of townLife')

def patch_game(d):
    d = patch_props(d)
    d = hook(d, b'profile', b'  function profile(zone){',
             b"if(window.MH_REGION&&!profile.k){profile.k=1;try{return window.MH_REGION.profile(zone,profile(zone));}finally{profile.k=0;}}")
    an = b'  function house(x,z,base,seed,col,zone,wide=1,deep=1){\n'
    d = block(d, b'  // Houses of the regions on the board (mh-regional-grid)', b'  // end of mh-regional-grid', an, GRID, sep=b'\n')
    d = hook(d, b'house', an,
             b"{const R=window.MH_REGION,rt=R?R.tiled(zone):0;if(rt)return classicalStreetHouse(x,z,base,wide,deep,profile(zone),rt===2);"
             b"const rs=R&&R.gridHouse&&window.__mh3dMesh?R.gridHouse(zone):null;if(rs)return regionalHouse(x,z,base,seed,wide,deep,profile(zone),rs,zone,col);}")
    d = hook(d, b'palm', b'  function palm(x,z,h,seed) {\n',
             b"if(window.__mh3dMesh&&window.MH_REGION){const rk=window.MH_REGION.gridTree(MR.zone,seed,true);if(rk)return MR.tree(x,z,rk,seed);}")
    return d

def patch_engine(d):
    an = b'// Engine-side companions of real-props.js (2026-12-08)'
    assert d.count(an) == 1, 'run patch_realism.py first'
    d = block(d, b'// Regional building traditions, trees and ground (2026-12-08).', b'// end of the regional traditions', an, read('regional-engine.js').rstrip(b'\n'), sep=b'\n')
    d = hook(d, b'biome', b'function l0(i,e){', b'if(!l0.mhBusy){l0.mhBusy=1;try{let q=mhRegBiome(i,e,l0,Nt);if(q)return q}finally{l0.mhBusy=0}}')
    d = hook(d, b'stack', b'[t?.mode]??.4,U2=[];', b'P2=mhRegStack(e,P2);')
    old = b'for(let k of[0,1,2])w(lM(k),c.scatter,z.filter(X=>X.v===k));return{group:u,disposables:g}}'
    new = (b'/*mh-regional-scatter*/mhRegTrees({zone:e,biome:n,info:s,sample:r,heightAt:a,q:M,rnd:m,pick:y,taken:R,slope:T,inst:w,mats:c,seed:h,houses:z});'
           b'for(let k of[0,1,2])w(mhRegHouse(e,t,k)||lM(k),c.scatter,z.filter(X=>X.v===k));/*mh-regional-scatter-end*/return{group:u,disposables:g}}')
    return swap(d, old, new, 'the houses of the scatter')

def within(d, name, probe, fn):
    """Patch one module: inside its <script data-offline-module="..."> of the standalone file, or a module file itself."""
    tag = b'data-offline-module="' + name + b'"'
    if d.count(tag) == 1:
        a = d.index(b'>', d.index(tag)) + 1; b = d.index(b'</script>', a)
        assert d[a:b].count(probe) == 1, (name, 'the module in this file is not the one expected')
        return d[:a] + fn(d[a:b]) + d[b:]
    if d.count(probe) == 1: return fn(d)
    print('note: no', name.decode(), 'in this file'); return d

def module(d, name, body):
    """Add or replace a module of the standalone file (after history-conversations.js, as insert_modules.py does)."""
    assert b'</script' not in body.lower()
    tag = b'<script data-offline-module="' + name + b'">'; blk = tag + b'\n' + body.rstrip(b'\n') + b'\n</script>'
    if d.count(tag) == 1:
        a = d.index(tag); b = d.index(b'</script>', a) + len(b'</script>'); return d[:a] + blk + d[b:]
    an = b'<script data-offline-module="history-conversations.js">'
    if d.count(an) != 1: print('note: not a standalone file;', name.decode(), 'is not added'); return d
    at = d.index(b'</script>', d.index(an)) + len(b'</script>')
    return d[:at] + b'\n' + blk + d[at:]

if sys.argv[1:] == ['--props']:
    p = os.path.join(here, 'real-props.js'); d = patch_props(open(p, 'rb').read()); open(p, 'wb').write(d); print('written', p, len(d)); sys.exit()
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
d = within(d, b'game.js', b"function townLife(zone,p){", patch_game)
d = within(d, b'mihr3d-engine.js', b'float mhHeight = 0., mhRough = .9, mhBump = 0.;', patch_engine)
d = module(d, b'regional-env.js', read('regional-env.js'))
open(dst, 'wb').write(d)
print('written', dst, len(d))
