// Run with Node from any directory. Exercises the shipped builders and viewer
// against the bundled math, scene and material classes. It needs no saved game.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {createHash} = require('node:crypto');
const {join} = require('node:path');
const vm = require('node:vm');
const root = join(__dirname,'..');
const read = p => readFileSync(join(root,p),'utf8');
const hash = text => createHash('sha256').update(text).digest('hex');
const manifest = JSON.parse(read('build-manifest.json'));
const name = 'mihr3d-engine.js';
const engine = read('public/assets/modules/'+name);
const html = read('public/landscape.html');
assert.equal(hash(engine),manifest.modules[name].hosted_sha256);
assert.equal(hash(read('public/index.html')),manifest.index_sha256);
assert.ok(read('public/index.html').includes(name+'?v='+hash(engine).slice(0,12)));
assert.ok(html.includes(name+'?v='+hash(engine).slice(0,12)));
new vm.Script(html.split('<script>')[1].split('</script>')[0]);
const anchor = 'window.Mihr3D={';
assert.equal(engine.split(anchor).length,2);
const window = {};
const context = {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance};
const extract = 'window.test={mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,mhHatraIwans,mhNisibisBank,mhEdessaShops,mhZeugmaSpan,mhZeugmaWest,mhZeugmaEast,mhZeugmaView,mhCanopicField,mhPortFront,mhHarbourStudy,mhAlexPedestrian,Vc,P0,mhDressSpec,mhBearingSpec,O,Xh,S0,Oc,kh,mhXf,Nc,Jp,jp};';
vm.runInNewContext(engine.replace(anchor,extract+anchor),context);
const {mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,mhHatraIwans,mhNisibisBank,mhEdessaShops,mhZeugmaSpan,mhZeugmaWest,mhZeugmaEast,mhZeugmaView,mhCanopicField,mhPortFront,mhHarbourStudy,mhAlexPedestrian,Vc,P0,mhDressSpec,mhBearingSpec,O,Xh,S0,Oc,kh,mhXf,Nc,Jp,jp} = window.test;
for(const [id,build] of Object.entries({karanis:mhKaranisSite,v13_ctes_river:mhTigrisLandingSite,w_seleucia:mhVehArdashirSite,ctesiphon:mhCtesiphonWallSite,w_hatra:mhHatraIwans,w_nisibis:mhNisibisBank,w_edessa:mhEdessaShops})){
  const a=new Nc(), b=new Nc();
  build(a,0);build(b,0);
  for (const k of ['p','n','c','k']) {
    assert.equal(a[k].length,a.k.length*(k==='k'?1:3));
    assert.ok(a[k].every(Number.isFinite));
    assert.deepEqual(a[k],b[k]);
  }
  if(id==='w_edessa'){
    let mosaic=0;
    for(let j=0;j<a.p.length;j+=3){
      const x=a.p[j], y=a.p[j+1], z=a.p[j+2];
      assert.ok(x>24.4 && z<6.8);
      if(z>3.3)assert.ok(y<.18);
      if(x>34.55 && x<35.45 && z>2.45 && z<3.02 &&
        y>.21 && y<.23 && a.k[j/3]===3)mosaic++;
    }
    assert.ok(mosaic>5000);
  } else if(id==='w_nisibis'){
    let water=0;
    for(let j=0;j<a.p.length;j+=3){
      const x=a.p[j], y=a.p[j+1], z=a.p[j+2];
      assert.ok(x>16 || z<-50);
      if(a.k[j/3]===10){
        assert.ok(x>25 && x<45 && y>=0 && y<.01 && a.n[j+1]>.99);
        water++;
      }
    }
    assert.ok(water>3000);
  } else if(id==='w_seleucia'){
    assert.ok(a.k.includes(8) && a.k.includes(3));
    assert.ok(a.p.some((n,i)=>i%3===0 && n>-5.8 && n<-5 && a.p[i+1]>.35 && a.p[i+2]<-17));
  } else if(id==='w_hatra'){
    // Count the three facing relief grids and check the cylindrical intrados
    // above the centre of the southern hall, independent of ashlar colour.
    let faces=0, ceiling=0;
    for(let j=0;j<a.p.length;j+=3){
      const x=a.p[j]*1.85, y=a.p[j+1]*1.85, z=a.p[j+2]*1.85;
      if(x<-27.48 && x>-28.2 && z<-3 && z>-7.3 && y>10.4 && y<12.1 &&
        a.k[j/3]===3 && a.n[j]<0)faces++;
      if(z<0 && z>-25 && y>19 && Math.abs(x+34.4)<3 && a.n[j+1]<-.8){
        assert.ok(Math.abs(Math.hypot(x+34.4,y-13.7)-7.4)<1e-4);
        ceiling++;
      }
    }
    assert.ok(faces>=3*48*48*6 && ceiling>100);
    const placed=new Nc();
    mhXf(placed,-9,5,-Math.PI/2,m=>build(m,0));
    assert.ok(placed.p.every((v,j)=>j%3!==0 || v<-4.6));
  } else if(id==='ctesiphon'){
    assert.ok(a.k.includes(4));
  } else {
    assert.ok(a.k.includes(12));
    assert.ok(a.k.includes(id==='karanis'?11:10));
  }
  assert.ok(a.k.length/3<50000);
  const g=a.geometry();
  assert.ok(Number.isFinite(g.boundingSphere.radius));
  assert.equal(g.getAttribute('aMat').count,g.getAttribute('position').count);
  g.dispose();
  console.log(id,a.k.length/3,'triangles');
}
// The ruins must stay west of the walking board, clear of the curtain,
// with the surviving high core north of the low open orchestra.
const ruins=new Nc(), offset=new Nc();
mhSeleuciaRuins(ruins,0,[.5,.4,.3]);
mhSeleuciaRuins(offset,2,[.5,.4,.3]);
let high=0, low=0;
for(let i=0;i<ruins.p.length;i+=3){
  const x=ruins.p[i], y=ruins.p[i+1], z=ruins.p[i+2];
  assert.ok(x<-12 && z>-1);
  assert.ok(Math.abs(offset.p[i+1]-y-2)<1e-8);
  if(z<12 && y>3 && ruins.k[i/3]===4)high++;
  if(Math.hypot(x+44,z-22)<3){
    assert.ok(y<.6);
    low++;
  }
}
assert.ok(high>50 && low>0);
assert.ok(html.includes('data-key="seleucia"') && html.includes("seleucia:['veh'"));
// Test registration via the shipped scene planner, including the blend
// margin beyond the model. No changes to exits, view list or collisions.
// The playable road keeps its two wet columns, its level path and both
// exits. Only the viewer expands the span and supplies its own water.
// The capital's hall renderer uses two grids. The street west of the
// opening is free on both sides, and a stall exists only on the fine grid.
{
  const grid=Array(82).fill(' '.repeat(91));
  grid[79]=grid[81]=' '.repeat(84)+'LL.LLLL';
  grid[80]=' '.repeat(84)+'.......';
  const fine=[];
  fine[400]='.'.repeat(436)+'L';
  const zone={id:'alexandria_polis',grid,arch3d:'hall',archStyle:'mouseion',__src:{grid:fine}};
  const snapshot=JSON.stringify(zone);
  const batch=new Xh();
  mhCanopicField(batch,zone);
  const a=batch.a;
  assert.ok(a.length%30===0 && a.length/30<28000 && a.every(Number.isFinite));
  let shafts=0,cloth=0,paving=0;
  for(let i=0;i<a.length;i+=10){
    const x=(a[i]-87)*40,y=(a[i+1]-.013)*40,z=(a[i+2]-80)*40;
    if(y>.05)assert.ok(x<=-60+1e-5 || x>=-20-1e-5);
    if(a[i+9]===9)shafts++;
    if(a[i+9]===6){assert.ok(x>-12 && x<-4 && z<-13);cloth++;}
    if(a[i+9]===2){assert.ok(y>0 && y<.05);paving++;}
  }
  assert.ok(shafts && cloth && paving);
  const baseline=S0({...zone,id:'another_hall'});
  const shipped=S0(zone);
  assert.equal(shipped.length-baseline.length,a.length);
  assert.equal(JSON.stringify(zone),snapshot);
  const monument='monument-sites.js', sites=read('public/assets/modules/'+monument);
  assert.equal(hash(sites),manifest.modules[monument].hosted_sha256);
  assert.ok(read('public/index.html').includes(monument+'?v='+hash(sites).slice(0,12)));
  assert.ok(sites.includes('if (h.portFront) h.portFront(e); else'));
  const port=new Xh();
  mhPortFront(port);
  const q=port.a;
  assert.ok(q.length%30===0 && q.length/30<30000 && q.every(Number.isFinite));
  let summit=0,edge=0,west=Infinity,east=-Infinity;
  for(let i=0;i<q.length;i+=10){
    const x=q[i],y=(q[i+1]-.013)*40,z=q[i+2];
    if(z<20){
      summit=Math.max(y,summit);edge=Math.max(edge,z);
      if(y>0 && z>=3.5)assert.ok(x>76.5 && x<79.5 && z<6.5);
    }else{
      west=Math.min(west,x);east=Math.max(east,x);
      if(y>.11)assert.ok(z<55.5351);
      assert.ok(z>55.46 && z<55.80);
    }
  }
  assert.ok(summit>103 && summit<104 && edge>6.48);
  assert.ok(Math.abs((east-west)*40-224)<.001);
  window.MH_TRUE_SCALE={alexandria_polis:(b,z,h)=>h.portFront(b)};
  assert.equal(S0(zone).length,shipped.length+q.length);
  delete window.MH_TRUE_SCALE;
  assert.equal(JSON.stringify(zone),snapshot);
  console.log('Pharos + quay',q.length/30,'triangles',summit,'m');
  console.log('alexandria_polis',a.length/30,'extra triangles with one stall');
}
for(const key of ['alexandria','alexmarket']){
  assert.ok(html.includes('data-key="'+key+'"') && html.includes(key+':['+"'alexandria'"));
}
for(const id of ['pharos','emporium']){
  assert.ok(html.includes('data-key="'+id+'"') && html.includes(id+':['+"'"+id+"'"));
  const mesh=new Nc();
  mhHarbourStudy(mesh,id);
  assert.ok(mesh.k.length>0 && mesh.k.length/3<46000);
  for(const a of [mesh.p,mesh.n,mesh.c,mesh.k])assert.ok(a.every(Number.isFinite));
  console.log(id,mesh.k.length/3,'triangles');
}
// A loaded pedestrian at the actual field scale. Check the sole's world
// position through a support phase and the tilt of the load at both rates.
function walkAt(hz,kind){
  const p={id:'c5842',key:'pattig',townsfolk:true,len:10,look:{sex:'f',props:[kind]}};
  const before=JSON.stringify(p),city={id:'alexandria_polis',theme:'alexandria'};
  const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
  mhBearingSpec(s,city,p,p.key,false);
  assert.ok(!s.alexWalk);
  const old=new Vc(s,null), cost=old.rig.meshes.length;
  old.dispose();
  mhAlexPedestrian(s,p);
  const f=new Vc(s,null);
  assert.equal(JSON.stringify(p),before);
  assert.ok(!s.dress.orb && f.rig.meshes.length<=cost);
  const foot=f.rig.legs[1].knee.userData.ankle, grip=f.rig.arms[1].elbow.userData.grip;
  assert.ok(foot && grip && grip.children.length===1);
  f.root.scale.setScalar(.45);
  s.alexWalk.phase=0;
  let contact;
  for(let j=0;j<=hz;j++){
    const t=j/hz;
    f.setPosition(0,0,t*2*s.alexWalk.step*.45*s.height);
    f.update(1/hz,t);
    f.root.updateMatrixWorld(true);
    const sole=new O(0,-.04,0).applyMatrix4(foot.matrixWorld);
    assert.ok(Number.isFinite(sole.y) && sole.y>-.0001);
    const up=new O(0,1,0).transformDirection(grip.matrixWorld);
    assert.ok(up.y>.997);
    if(j===0)contact=sole.z;
    if(t<.5)assert.ok(Math.abs(sole.y)<.0001 && Math.abs(sole.z-contact)<.0001);
    if(Math.abs(t-.75)<.02)assert.ok(sole.y>.01);
  }
  const angle=f.rig.legs[1].hip.rotation.x;
  f.dispose();return angle;
}
for(const kind of ['jar','basket'])assert.ok(Math.abs(walkAt(30,kind)-walkAt(60,kind))<1e-6);
assert.ok(html.includes('data-key="alexwalk"') && html.includes("alexwalk:['alexwalk'"));
console.log('Alexandria foot contact, grip, mesh count and 30/60 Hz stride checks passed.');
// The hand stays on the tied neck through loading and toe-off. Test in
// world space, with the same field-scale transform as a crowd actor.
function shoulderAt(hz,sex,moving){
  const city={id:'alexandria_polis',theme:'alexandria'};
  const p={id:'c4377',key:'pattig',name:'',townsfolk:true,x0:407,z0:278,len:moving?10:0,look:{sex,props:['sack']}};
  const before=JSON.stringify(p);
  function make(x0){
    const q={...p,x0};
    const s=mhDressSpec(P0(q.key,q,'egypt'),city,q,false);
    mhBearingSpec(s,city,q,q.key,false);
    return mhAlexPedestrian(s,q);
  }
  const s=make(407), other=make(445);
  assert.ok(s.alexWalk.porter && !other.alexWalk.porter);
  assert.ok(!s.mantle && !s.sling && s.dress.sleeve==='short');
  const f=new Vc(s,null), old=new Vc(other,null);
  assert.equal(f.rig.meshes.length,old.rig.meshes.length);
  old.dispose();
  f.root.scale.setScalar(.45);
  const arm=f.rig.arms[0],foot=f.rig.legs[1].knee.userData.ankle;
  s.alexWalk.phase=0;
  let planted;
  for(let i=0;i<=hz;i++){
    const t=i/hz;
    f.setPosition(0,0,moving?t*2*s.alexWalk.step*.45*s.height:0);
    f.update(1/hz,t);
    f.root.updateMatrixWorld(true);
    const palm=new O(0,-.205,0).applyMatrix4(arm.elbow.matrixWorld);
    const cord=new O(arm.shoulder.position.x-.01,.348,.152).applyMatrix4(f.rig.torso.matrixWorld);
    const gap=palm.distanceTo(cord)/(.45*s.height);
    assert.ok(gap>.012 && gap<.029,'palm-to-cord distance '+gap);
    if(moving && t<.5){
      const sole=new O(0,-.04,0).applyMatrix4(foot.matrixWorld);
      if(!i)planted=sole.z;
      assert.ok(Math.abs(sole.y)<.0001 && Math.abs(sole.z-planted)<.0001);
    }
  }
  assert.equal(JSON.stringify(p),before);
  f.dispose();
}
for(const sex of ['m','f'])for(const hz of [30,60])for(const moving of [true,false])shoulderAt(hz,sex,moving);
assert.ok(html.includes('data-key="porters"') && html.includes("porters:['porters'"));
console.log('Emporion shoulder grip, crowd scope, mesh count and sole contact OK');
const crossing=Oc({id:'w_road_zeugma'});
assert.deepEqual(Array.from(crossing.items,o=>o.build),[mhZeugmaSpan,mhZeugmaWest,mhZeugmaEast]);
for(const o of crossing.items){
  const m=new Nc();
  o.build(m,0);
  assert.ok(!m.k.includes(10));
  if(o.foot)assert.ok(o.x+o.foot[0]+9<0 || o.x-o.foot[0]-9>15);
  let bows=0,sterns=0,deck=0;
  for(let j=0;j<m.p.length;j+=3){
    const x=m.p[j],y=m.p[j+1],z=m.p[j+2];
    if(o.build===mhZeugmaWest)assert.ok(x<-10);
    else if(o.build===mhZeugmaEast)assert.ok(x>29);
    else{
      assert.ok(x>=8.37 && x<=10.63 && z>3.3 && z<6.7);
      if(Math.abs(z-5)<=.5){
        assert.ok(y<.05);
        if(y>.04 && m.n[j+1]>.99)deck++;
      }else{
        assert.ok(x>8.5 && x<10.5 || y<.03);
        if(y>.1 && z<4)bows++;
        if(y>.1 && z>6)sterns++;
      }
    }
  }
  if(o.build===mhZeugmaSpan)assert.ok(deck>80 && bows && sterns);
}
const zb=kh(crossing,()=>0);
assert.equal(zb.prims.length+zb.items.length,0);
console.log('w_road_zeugma',zb.geometry.getAttribute('position').count/3,'triangles');
assert.ok(zb.geometry.getAttribute('position').count/3<35000);
zb.geometry.dispose();
{
  const m=new Nc();
  mhZeugmaView(m);
  assert.ok(m.k.includes(10) && m.k.length/3<50000);
  for(const k of ['p','n','c','k'])assert.ok(m[k].every(Number.isFinite));
}
for(const key of ['zeugma','pontoons']){
  assert.ok(html.includes('data-key="'+key+'"') && html.includes(key+':['+"'zeugma'"));
}
const ed=Oc({id:'w_edessa'}), shops=ed.items.find(o=>o.build===mhEdessaShops);
assert.ok(shops && shops.ground && shops.x-shops.foot[0]-9>15);
assert.ok(!Oc({id:'w_road_zeugma'}).items.some(o=>o.build===mhEdessaShops));
const eBatch=kh(ed,()=>0);
assert.equal(eBatch.prims.length,0);
assert.equal(eBatch.items.length,0);
eBatch.geometry.dispose();
for(const key of ['edessa','tesserae']){
  assert.ok(html.includes('data-key="'+key+'"') && html.includes(key+':['+"'edessa'"));
}
const plan=Oc({id:'w_nisibis'});
const bank=plan.items.find(o=>o.build===mhNisibisBank);
assert.ok(bank && bank.ground && bank.x-bank.foot[0]-9>15);
assert.ok(!Oc({id:'w_road_singara'}).items.some(o=>o.build===mhNisibisBank));
const batch=kh(plan,()=>0);
assert.equal(batch.prims.length,0);
assert.equal(batch.items.length,0);
batch.geometry.dispose();
assert.ok(html.includes('data-key="nisibis"') && html.includes("nisibis:['nisibis'"));
const shader = {uniforms:{},vertexShader:'#include <common>',fragmentShader:'#include <common>\n#include <color_fragment>\n#include <map_fragment>'};
const mat=Jp(jp());
mat.onBeforeCompile(shader);
assert.ok(shader.fragmentShader.includes('kind == 11') && shader.fragmentShader.includes('kind == 12'));
mat.dispose();
let frames=0;
class Probe {
  constructor(){this.shadowMap={}}
  setClearColor(){} setPixelRatio(){} setSize(){}
  getDrawingBufferSize(v){v.set(900,600)}
  render(scene,camera){
    assert.ok(camera.position.toArray().every(Number.isFinite));
    assert.ok(scene.children.some(c=>c.geometry?.getAttribute('aMat')));
    frames++;
  }
}
context.Probe=Probe;context.window={};
const ctor='const r=new Ac({canvas,antialias:true,alpha:true}), scene=new Gn();';
assert.equal(engine.split(ctor).length,2);
vm.runInNewContext(engine.replace(ctor,ctor.replace('new Ac(','new Probe(')),context);
const view=context.window.Mihr3D.createLandscape({clientWidth:900,clientHeight:600});
for(const site of ['karanis','tigris','veh','hatra','nisibis','edessa','zeugma','alexandria','alexwalk','pharos','emporium','porters','karanis']){
  for(const low of [false,true]) {
    view.focus(site,[1,2,3],low);view.draw(.3,.2,8,0);
    if(site==='zeugma'){
      view.focus(site,[-.72,.04,5.36],low);view.draw(.41,.5,3,0);
    }
    if(site==='veh'){
      view.focus(site,[-45,1,20],low);view.draw(.8,.4,34,0);
    }
  }
}
assert.equal(frames,30);
for(const key of ['hatra','masks']){
  assert.ok(html.includes('data-key="'+key+'"') && html.includes(key+':['+"'hatra'"));
}
console.log('Mesh, material injection, manifest and camera checks passed.');
