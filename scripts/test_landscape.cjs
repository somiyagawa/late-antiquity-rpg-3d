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
const monuments = read('public/assets/modules/monument-sites.js');
const evidence = read('docs/landscape-3c.md');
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
const extract = 'window.test={zy,mhPharosExterior,Ee,mhBreadWall,mhBreadSurface,mhVestibule,mhVestibuleSurface,mhClothing,mhClothingSurface,mhPurification,mhGraniteNaos,mhGraniteSurface,mhNaosDoor,mhNaosDoorSurface,mhSouthSurface,mhSanctuarySouth,mhSanctuaryWest,mhSanctuaryEast,mhDyadWest,mhDyadDoor,mhDyadSurface,mhAmunWingSurface,mhAmunWing,mhAmunJamb,mhQurnaCourt,mhWestStudy,mhWestTemple,mhWestJournal,mhLuxorKing,kp,Ny,mhSoknopaiouNesos,mhCrocodilopolisPrecinct,mhTebtunisPrecinct,mhCoptosPrecinct,mhAbydosPrecinct,mhDenderaPrecinct,mhGebeleinRidge,mhElephantineKhnum,mhElephantineSatet,mhElephantineNesmeti,mhDjoserPrecinct,mhBabylonQuay,mhNileTrader,mhBabylonSteps,mhBabylonLion,mhPhilaeIsland,mhEsnaInterior,mhEdfuCourtColumn,xi,St,we,mhGizaSphinx,mhTempleInside,mhTempleStudy,MH_TEMPLE_VIEWS,mhKaranisTemples,mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,mhHatraIwans,mhNisibisBank,mhEdessaShops,mhZeugmaSpan,mhZeugmaWest,mhZeugmaEast,mhZeugmaView,mhCanopicField,mhPortFront,mhHarbourStudy,mhAlexPedestrian,Vc,P0,mhDressSpec,mhBearingSpec,O,Xh,S0,Oc,kh,mhXf,Nc,Jp,jp};';
vm.runInNewContext(engine.replace(anchor,extract+anchor),context);
const {mhKaranisTemples,mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,mhHatraIwans,mhNisibisBank,mhEdessaShops,mhZeugmaSpan,mhZeugmaWest,mhZeugmaEast,mhZeugmaView,mhCanopicField,mhPortFront,mhHarbourStudy,mhAlexPedestrian,Vc,P0,mhDressSpec,mhBearingSpec,O,Xh,S0,Oc,kh,mhXf,Nc,Jp,jp} = window.test;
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
  if(global.gc)global.gc();
}
// Karanis uses one builder in the playable site and inspection views. Check
// the measured South-Temple recess/altar and the North-Temple dimensions,
// while retaining cutaway materials and a mobile-safe triangle budget.
{
  const m=new Nc(),u=1/1.85;
  mhKaranisTemples(m,0);
  assert.ok(m.k.includes(12)&&m.k.includes(14)&&m.k.includes(3));
  assert.ok(m.k.length/3>1000&&m.k.length/3<3000);
  let southAltar=0,northFloor=0;
  for(let j=0;j<m.p.length;j+=3){
    const x=m.p[j],y=m.p[j+1],z=m.p[j+2],kind=m.k[j/3];
    if(Math.abs(x-(24-6.5*u))<1.7*u&&Math.abs(z+32)<1.7*u&&y>1.47*u&&y<1.7*u)southAltar++;
    if(x>-10-5.31*u&&x<-10+5.31*u&&z>-40-16.66*u&&z<-40+16.66*u&&y<.01)northFloor++;
  }
  const nicheTimber=m.k.filter(kind=>kind===12).length;
  assert.ok(southAltar>6&&northFloor>6&&nicheTimber>6);
  assert.match(engine,/mhKaranisTemples\(i, t\)/);
  assert.match(engine,/ΣΑΡΑΠΙΩΝ ΠΑΠΟΥ ΑΝΕΘΗΚΕΝ ΕΠ ΑΓΑΘΩΙ/);
  for(const key of ['karanissouth','karanisniche','karanisnorth','karanisaltar']){
    assert.ok(html.includes('data-key="'+key+'"'));
    assert.ok(html.includes(key+':['+"'karanis'"));
  }
}
// The ruins must stay west of the walking board, clear of the curtain,
// with the surviving high core north of the low open orchestra.
{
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
}
if(global.gc)global.gc();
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
  let shafts=0,cloth=0,paving=0,banners=0,tiles=0;
  for(let i=0;i<a.length;i+=10){
    const x=(a[i]-87)*40,y=(a[i+1]-.013)*40,z=(a[i+2]-80)*40;
    if(y>.05)assert.ok(x<=-60+1e-5 || x>=-20-1e-5);
    if(a[i+9]===9)shafts++;
    // Material 6 is shared by the stall, hanging banners and roof tiles.
    // Keep the exact original canopy footprint and count separately.
    if(a[i+9]===6){
      if(y>8.9){
        assert.ok(y<9.1 && Math.abs(z)>16 && Math.abs(z)<21.1 && Math.abs(x)<=60);
        tiles++;
      }else if(Math.abs(Math.abs(z)-15.88)<.39){
        const cell=87+Math.round(x/40);
        const centre=40*(cell-87)+((cell+Math.sign(z))%2===0?-5:15);
        assert.ok(Math.abs(x-centre)<1.25 && y>3.2 && y<7.3);
        banners++;
      }else{
        assert.ok(x>-12 && x<-4 && z<-13);
        cloth++;
      }
    }
    if(a[i+9]===2){assert.ok(y>0 && y<.05);paving++;}
  }
  assert.ok(shafts && paving);
  assert.equal(cloth,18*2*6);
  assert.equal(banners,12*(12*8*6+24*6));
  assert.equal(tiles,4*40*6);
  console.log('Canopic street',a.length/30,'triangles');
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
// In both meshes a ray along the ramp must pass the old wall and hit the
// recessed passage. Test at several heights including the former windows.
assert.ok(html.includes('data-key="pharosgate"') && html.includes("pharosgate:['pharos'"));
assert.ok(html.includes('data-key="pharosterrace"') && html.includes("pharosterrace:['pharosterrace'"));
assert.ok(html.includes('data-key="pharoslantern"') && html.includes("pharoslantern:['pharoslantern'"));
for(const court of [true,false]){
  const m=new Nc(),u=court?1/1.85:1,sill=court?11.1:11;
  if(court)window.test.zy(m,0,0,0,{}, {door:true,parts:{ramp:false}});
  else window.test.mhPharosExterior(m,window.test.Ee);
  console.log(court?'Pharos court':'Pharos exterior',m.k.length/3,'triangles');
  assert.ok(m.p.every(Number.isFinite)&&m.k.length/3<(court?2100:12200));
  for(const y of [.3,1.75,4.3,7.2,10.9]){
    const hits=[];
    for(let i=0;i<m.p.length;i+=9){
      const [x0,y0,z0,x1,y1,z1,x2,y2,z2]=m.p.slice(i,i+9).map(t=>t/u);
      const d=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);
      if(Math.abs(d)<1e-8)continue;
      const a=((y1-y2)*(-x2)+(x2-x1)*(y+sill-y2))/d;
      const b=((y2-y0)*(-x2)+(x0-x2)*(y+sill-y2))/d;
      if(a>=0&&b>=0&&a+b<=1)hits.push(a*z0+b*z1+(1-a-b)*z2);
    }
    assert.ok(Math.abs(Math.max(...hits)-8.1)<1e-5,'blocked Pharos entrance '+[court,y,Math.max(...hits)]);
  }
  for(const x of [-2.45,2.45])for(const z of [15,12.9])for(const y of [0,11.5]){
    assert.ok(m.k.some((k,i)=>k===16&&Math.hypot(m.p[i*3]/u-x,m.p[i*3+1]/u-y-sill,m.p[i*3+2]/u-z)<1e-5));
  }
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
if(global.gc)global.gc();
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
if(global.gc)global.gc();
{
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
if(global.gc)global.gc();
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
const syene=Oc({id:'elephantine_q_syene',parentCity:'elephantine'});
assert.equal(syene.items.length,1);
assert.ok(syene.items[0].ground&&!syene.items[0].foot);
assert.ok(!Oc({id:'elephantine'}).items.some(r=>r.build===syene.items[0].build));
{
  const a=new Nc(),b=new Nc();
  syene.items[0].build(a,-.21);syene.items[0].build(b,-.21);
  assert.deepEqual(a.p,b.p);
  assert.ok(a.p.every(Number.isFinite)&&a.c.every(Number.isFinite)&&a.k.every(Number.isFinite));
  assert.ok(a.k.length/3<13000);
  for(let i=0;i<a.p.length;i+=3){
    assert.ok(Math.abs(a.p[i+2]-5)>1 && a.p[i]<2.5 && a.p[i]>-.5);
    assert.ok(a.p[i+2]>.5 && a.p[i+2]<9.5);
  }
  console.log('Syene granite bank, clear crossing,',a.k.length/3,'triangles');
}
if(global.gc)global.gc();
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
assert.ok(shader.fragmentShader.includes('kind == 16'));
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
const ctor='const r=cpu?null:new Ac({canvas,antialias:true,alpha:true}), scene=new Gn();';
assert.equal(engine.split(ctor).length,2);
vm.runInNewContext(engine.replace(ctor,ctor.replace('new Ac(','new Probe(')),context);
const view=context.window.Mihr3D.createLandscape({clientWidth:900,clientHeight:600});
for(const site of ['karanis','tigris','veh','hatra','nisibis','edessa','zeugma','alexandria','alexwalk','pharos','emporium','porters','pamoun','syene','karanis']){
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
assert.equal(frames,34);
for(const key of ['hatra','masks']){
  assert.ok(html.includes('data-key="'+key+'"') && html.includes(key+':['+"'hatra'"));
}
console.log('Mesh, material injection, manifest and camera checks passed.');
}
if(global.gc)global.gc();


// Check the six first-pylon figures independently of the camera and the
// decimated gallery. Coordinates below are in each king's sculptural grid.
{
  const {mhLuxorKing,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const kings=MH_TEMPLE_VIEWS.luxor.colossi;
  assert.deepEqual(Array.from(kings,v=>v.dx),[-25,-15,-6.5,6.5,15,25]);
  let tris=0;
  for(const v of kings){
    const m=new Nc(), east=v.dx===-25, h=east?12:v.h, base=v.standing?.05:.06;
    const u=(1-base)*h/(v.standing?23.56:19.56);
    mhLuxorKing(m,0,0,0,v);
    tris+=m.k.length/3;
    assert.ok(m.k.every(k=>k===16));
    assert.ok(m.n.every(Number.isFinite)&&m.c.every(Number.isFinite));
    assert.equal(m.c[0]>m.c[1]*1.3,Math.abs(v.dx)===25,'granite ends');
    const toes=[-Infinity,-Infinity];
    let crown=0,crossing=0,fist=0,top=0;
    for(let j=0;j<m.p.length;j+=3){
      const x=(m.p[j]*1.85-v.dx)/u, y=(m.p[j+1]*1.85-base*h)/u, z=(m.p[j+2]*1.85-v.dz)/u;
      assert.ok(Math.abs(m.p[j]*1.85)>4 && Number.isFinite(y+z),'8 m passage clear');
      top=Math.max(top,m.p[j+1]*1.85);
      if(y>.04&&y<.45&&Math.abs(x)>.16)toes[+(x>0)]=Math.max(toes[+(x>0)],z);
      if(y>20.3&&y<20.8)crown=Math.max(crown,Math.abs(x));
      if(y>13.2&&y<14&&Math.abs(x)<.38&&z>1.85)crossing++;
      if(x<-.9&&y>7.19&&y<7.5&&z>1.25)fist++;
    }
    assert.ok(Math.abs(top-h)<.05);
    assert.equal(toes[1]-toes[0]>1.8,v.standing&&!east,'advanced left foot');
    assert.equal(crossing>0,east,'crossed forearms');
    if(v.standing)assert.equal(crown>1.14,v.dx!==25,'double vs white crown');
    else assert.ok(fist>0,'closed right hand');
  }
  assert.ok(tris<143296);
  for(const x of [null,-13.51,-8.11,-3.51,13.51]){
    const m=new Nc();m.luxorFocus=x;mhTempleStudy(m,'luxor');
    assert.ok(m.k.length/3<(x===null?21000:42000));
    assert.ok(m.k.filter(k=>k===16).length/3>(x===null?10000:26000));
    const panels=m.mhReliefs.filter(p=>p.kind==='kadesh');
    assert.equal(panels.length,2);
    for(const panel of panels)assert.equal(panel.opt.grooves.length,2);
  }
  console.log('Luxor six kings, hands, crowns, strides, gate clearance and gallery budgets OK ·',tris,'triangles');
}

// Inspect the production monument builders, including their unmodified
// collision proxies. These are separate from the isolated gallery floors.
{
  const {kp,Ny,mhGizaSphinx,mhTempleInside,mhTempleStudy,MH_TEMPLE_VIEWS}=window.test;
  const a=new Nc(), unit=1/1.85;
  const {prim}=mhGizaSphinx(a,0,0,0);
  const approach=new Nc();
  assert.deepEqual(Ny(approach,0,0,0).prim,prim);
  assert.ok(approach.k.length>a.k.length);
  assert.ok(Math.abs(prim.ax-26*unit)<1e-6 && Math.abs(prim.az-9*unit)<1e-6);
  const lo=[Infinity,Infinity,Infinity],hi=lo.map(v=>-v);
  for(let i=0;i<a.p.length;i++){
    const d=i%3;
    lo[d]=Math.min(lo[d],a.p[i]);hi[d]=Math.max(hi[d],a.p[i]);
  }
  for(const [actual,m] of [[hi[0]-lo[0],72.55],[hi[2]-lo[2],19.1],[hi[1],20.22]])
    assert.ok(Math.abs(actual/unit-m)<.04,actual/unit);
  assert.ok(a.k.length/3<8000);
  const items=[];
  kp(items,0,0,{detail:false});
  assert.equal(items.length,4);
  for(const [i,width] of [230.3,215.3,103.4].entries()){
    const p=new Nc(), body=items[i].build(p,0);
    assert.ok(Math.abs(body.prim.ax-width*.5*unit)<1e-6);
    assert.ok(p.k.includes(0)&&p.k.includes(2)===(i>0));
    assert.ok(p.p.every(Number.isFinite)&&p.c.every(Number.isFinite));
  }
  const sites=read('public/assets/modules/monument-sites.js');
  assert.equal(Object.keys(MH_TEMPLE_VIEWS).length,18);
  for(const [id,model] of Object.entries(MH_TEMPLE_VIEWS)){
    const start=engine.indexOf('  '+id+':{',engine.indexOf('const MH_TEMPLE_VIEWS={'))+id.length+3;
    let end=start+1,level=1;
    while(level&&end<engine.length){
      const char=engine[end++];
      level+=(char==='{')-(char==='}');
    }
    assert.ok(model.name&&(['elephantine','coptos','tebtunis'].includes(id)||sites.includes('model: '+engine.slice(start,end)+',')),id);
    const mesh=new Nc();
    mhTempleStudy(mesh,id);
    assert.ok(mesh.k.includes(13)||mesh.k.includes(14),id);
    assert.ok(mesh.p.every(Number.isFinite)&&mesh.c.every(Number.isFinite),id);
    assert.ok(html.includes('data-key="'+id+'"'),id);
  }
  const attrs={kind:{array:[4,5]},position:{array:[0,0,0,0,0,0]},
    normal:{array:[0,0,1,0,0,1]},color:{array:[1,1,1,1,1,1]}};
  const ground={group:{getObjectByName:()=>({geometry:{attributes:attrs}})}};
  const zone={indoor:true,interiorKind:'temple',archStyle:'egypt'};
  mhTempleInside({...zone,archStyle:'roman'},ground);
  assert.ok(attrs.color.array.every(x=>x===1));
  mhTempleInside(zone,ground);
  assert.ok(attrs.color.array[0]<1&&attrs.color.array.slice(3).every(x=>x===1));
  console.log('Giza footprint, Sphinx dimensions, 17 temple models and indoor stone checks passed.');
}

// Esna's hall keeps the documented 24-column count while its custom mesh
// replaces the generic repeated capitals without touching movement tiles.
{
  const {mhEsnaInterior,xi,St,we,Xh,MH_TEMPLE_VIEWS}=window.test;
  const mesh=new Xh();
  const result=mhEsnaInterior({id:'esna_hypostyle'},mesh,{xi,St,we});
  for(const [key,value] of Object.entries({columns:24,facade:6,interior:18,architraves:6,ceilingFields:6}))
    assert.equal(result[key],value);
  assert.ok(mesh.a.length>20000&&mesh.a.length<350000);
  const bad=mesh.a.findIndex(x=>!Number.isFinite(x));
  assert.equal(bad,-1,JSON.stringify(mesh.a.slice(Math.max(0,bad-8),bad+8)));
  assert.deepEqual([MH_TEMPLE_VIEWS.esna.hall.W,MH_TEMPLE_VIEWS.esna.hall.D,MH_TEMPLE_VIEWS.esna.hall.H],[37,20,15]);
  console.log('Esna 24-column hall, architraves and ceiling fields OK');
}

// Edfu keeps the surveyed court and gateway proportions. Composite capitals
// replace only its 32 court columns; no mast is added to the pylon grooves.
{
  const {mhEdfuCourtColumn,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.edfu;
  assert.deepEqual([model.court.L,model.court.W,model.court.cols,model.court.kind],
    [46.88,42.305,12,'edfu-composite']);
  const col=new Nc(),result=mhEdfuCourtColumn(col,0,0,0,.54,5.95,[.7,.6,.4],[.8,.7,.5]);
  assert.ok(result.variant>=0&&result.variant<4&&col.k.length/3>150&&col.k.length/3<5000);
  assert.ok(col.p.every(Number.isFinite)&&col.c.every(Number.isFinite));
  const temple=new Nc();mhTempleStudy(temple,'edfu');
  assert.ok(temple.k.length/3>8000&&temple.k.length/3<50000,temple.k.length/3);
  assert.match(engine,/clear=l\(5\.34\).*doorH=l\(14\.21\).*bridgeTop=l\(21\.46\)/s);
  console.log('Edfu surveyed court, composite capitals and pylon passage OK');
}

// Kom Ombo is a purpose-built dual sanctuary rather than the generic pylon
// model. Both former river channels remain visible around the raised plateau.
{
  const {mhTempleStudy,MH_TEMPLE_VIEWS,Nc,we}=window.test;
  const model=MH_TEMPLE_VIEWS.komombo;
  assert.equal(model.custom,'komombo');
  assert.deepEqual([model.dims.W,model.dims.L,model.double],[28.5,44,8.7]);
  const temple=new Nc();mhTempleStudy(temple,'komombo');
  assert.ok(temple.p.length>9000,'Kom Ombo custom temple should contain the dual court and halls');
  assert.match(engine,/for\(const side of\[-1,1\]\)m\.quad.*U\.sea/s,
    'Kom Ombo should retain both river channels');
  console.log('Kom Ombo dual temple, court, halls and river terrace OK');
}

// Philae uses the dimensions of the old island rather than Agilkia. Its two
// processional colonnades and the fourteen-column kiosk are part of the same
// custom model used by both the playable temple and the inspection page.
{
  const {mhPhilaeIsland,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  assert.equal(MH_TEMPLE_VIEWS.philae.custom,'philae');
  const island=new Nc();mhPhilaeIsland(island,0,0,0,MH_TEMPLE_VIEWS.philae);
  assert.ok(island.k.length/3>3500&&island.k.length/3<30000,island.k.length/3);
  assert.ok(island.p.every(Number.isFinite)&&island.n.every(Number.isFinite));
  const temple=new Nc();mhTempleStudy(temple,'philae');
  assert.ok(temple.k.length>island.k.length,'surveyed Isis temple must remain inside the island setting');
  assert.match(engine,/for\(let k=0;k<32;k\+\+\).*for\(let k=0;k<16;k\+\+\)/s);
  assert.match(engine,/for\(let j=0;j<5;j\+\+\).*for\(let j=1;j<3;j\+\+\)/s);
  assert.match(engine,/const hx=46,hz=-67/);
  assert.match(engine,/for\(const side of \[-1,1\]\)for\(let j=0;j<6;j\+\+\)/);
  assert.match(engine,/const arx=-52,arz=-103/);
  assert.match(engine,/const ax=32,az=-194,aw=9\.7,ad=16\.7/);
  assert.match(engine,/const gx=-68,gz=-52/);
  assert.match(engine,/const blx=-158,blz=-52/);
  assert.match(engine,/const abx=-207,abz=-56,abw=39,abd=43/);
  assert.match(engine,/for\(let j=0;j<360;j\+\+\)/);
  assert.match(engine,/const rx=-49,rz=58,rw=12\.2,rd=29\.5/);
  assert.match(engine,/const mx=39\.2,mz=24\.5,mw=9\.0,md=10\.8/);
  assert.match(engine,/const ix=39\.8,iz=48\.7,iw=9\.6,id=13\.4/);
  assert.match(monuments,/アレンスヌフィス神殿/);
  assert.match(monuments,/マンドゥリス礼拝堂/);
  assert.match(monuments,/イムホテプ神殿/);
  assert.match(monuments,/アバトンの墓域/);
  for(const id of ['philaenorth','philaehathor','philaeharendotes','philaebiga','philaebigalanding','philaeabaton','philaelibations','philaearensnuphis','philaemandulis','philaeimhotep'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Old Philae island, colonnades, southern chapels, north temples and Biga Abaton OK · ${island.k.length/3} triangles`);
}

// Gebelein is a clipped section of the Eastern Mountain, not two generic
// cones or a conjectural complete temple. Archaeological anchors remain
// separately legible in the shared playable/gallery builder.
{
  const {mhGebeleinRidge,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.gebelein;
  assert.equal(model.custom,'gebelein');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[277,365,29]);
  const site=new Nc();mhGebeleinRidge(site,0,0,0,model);
  assert.ok(site.k.length/3>1500&&site.k.length/3<30000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=5,'ridge, brick, stone, water and dark surfaces remain distinct');
  const gallery=new Nc();mhTempleStudy(gallery,'gebelein');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.match(engine,/for\(let yy=1\.55;yy<h;yy\+=1\.45\)/);
  assert.match(monuments,/PAM 27\/1, pp\. 235–244/);
  assert.match(monuments,/PAM 28\/2, pp\. 215–237/);
  for(const id of ['gebeleinprecinct','gebeleinrockshelf','gebeleinfoot'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Gebelein ridge, precinct, rock shelf and foot remains OK · ${site.k.length/3} triangles`);
}

// Coptos replaces the generic single temple with a non-colliding, shared
// multi-precinct model for the game backdrop and inspection page.
{
  const {mhCoptosPrecinct,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.coptos;
  assert.equal(model.custom,'coptos');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[330,290,13]);
  const site=new Nc(),result=mhCoptosPrecinct(site,0,0,0,model);
  assert.equal(result?.prim,null,'distant Coptos backdrop must not change collision');
  assert.ok(site.k.length/3>2500&&site.k.length/3<50000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=5,'water, brick, stone, paving and dark openings remain distinct');
  const gallery=new Nc();mhTempleStudy(gallery,'coptos');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.match(engine,/const mz=-55,front=72,rear=-67,north=-99,south=-12/);
  assert.match(engine,/pylon\(51,43,7\.5,12\.5,6\.5\);pylon\(30,36,6\.5,10\.8,5\.8\);pylon\(10,30,5\.5,9\.1,5\.0\)/);
  assert.match(engine,/const bx=-55,bz=-109/);
  assert.match(engine,/minor\(31,58,48,4,fossil\);minor\(91,64,44,4,lime\)/);
  assert.match(engine,/mhCoptosPrecinct\(d,-l\(190\),u,5\.5-l\(70\),MH_TEMPLE_VIEWS\.coptos\)/);
  assert.match(evidence,/Nero.*year 9|Néron.*an 9|ネロ9年/i);
  assert.match(evidence,/Ptolemy IV|プトレマイオス4世/i);
  assert.doesNotMatch(engine.slice(engine.indexOf('function mhCoptosPrecinct'),engine.indexOf('// Abydos at')),/baptistery|church|basilica/i);
  for(const id of ['coptos','coptosgate','coptosmammisi','coptostemenoi','coptosriver'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Coptos riverfront, Roman gate, mammisi and three precincts OK · ${site.k.length/3} triangles`);
}

// Tebtunis uses the excavated north-south town plan rather than the former
// generic gate and an anachronistically opened crocodile tomb. The shared
// model remains a non-colliding backdrop on road_fayum_south.
{
  const {mhTebtunisPrecinct,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.tebtunis;
  assert.equal(model.custom,'tebtunis');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[250,350,14]);
  const site=new Nc(),result=mhTebtunisPrecinct(site,0,0,0,model);
  assert.equal(result?.prim,null,'Tebtunis backdrop must not change collision');
  assert.ok(site.k.length/3>3500&&site.k.length/3<50000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=5,'water, earth, masonry, paving and dark openings retain distinct surface classes');
  const gallery=new Nc();mhTempleStudy(gallery,'tebtunis');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.match(engine,/const north=105,south=-105,lane=6\.2,length=north-south/);
  assert.match(engine,/\[72,9\.6,12,3\.2\]/);
  assert.match(engine,/const px=-39,pz=21,pw=28,pd=30/);
  assert.match(engine,/const mx=48,mz=-147/);
  assert.match(engine,/const cz=-225,cw=77,cd=42/);
  assert.match(engine,/mhTebtunisPrecinct\(d,7\.5,u,3\.2,MH_TEMPLE_VIEWS\.tebtunis\)/);
  assert.doesNotMatch(engine,/build:\(d,u\)=>mhTebtunisSite\(d,u\)/);
  assert.match(evidence,/210 m|210メートル/);
  assert.match(evidence,/9\.60.{0,10}12 m|9\.60×12 m/);
  for(const id of ['tebtunis','tebtunisdromos','tebtunisdeipneteria','tebtunishouses','tebtunissanctuary','tebtuniscemetery'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Tebtunis dromos, dining halls, town, sanctuary and sealed cemetery OK · ${site.k.length/3} triangles`);
}

// Crocodilopolis no longer asserts a complete, known Sobek-temple plan. The
// production court and inspection page share a robbed temenos with entrance
// encroachment, an empty sacred pool and the Bahr Yussef town edge.
{
  const {mhCrocodilopolisPrecinct,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.crocodilopolis;
  assert.equal(model.custom,'crocodilopolis');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[300,320,12]);
  const site=new Nc(),result=mhCrocodilopolisPrecinct(site,0,0,0,model);
  assert.equal(result?.prim,null,'Crocodilopolis mesh must preserve the court grid collision');
  assert.ok(site.k.length/3>1500&&site.k.length/3<50000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=5,'canal, earth, mud brick, stone and granite remain distinct');
  const gallery=new Nc();mhTempleStudy(gallery,'crocodilopolis');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.match(engine,/const px=44,pz=-48,pw=31,pd=24/);
  assert.match(engine,/const houses=\[\[-35,78,18,19,4\.8\]/);
  assert.match(engine,/for\(const \[cx,cz,w,d,h\] of \[\[-29,-55,2\.1,90,2\.0\]/);
  assert.match(engine,/crocodilopolis:mhCrocodilopolisPrecinct/);
  assert.doesNotMatch(engine.slice(engine.indexOf('function mhCrocodilopolisPrecinct'),engine.indexOf('// Coptos in')),/church|basilica|baptistery/i);
  assert.match(evidence,/3〜4世紀.{0,40}民家|third-fourth centuries/i);
  assert.match(evidence,/700 m|700メートル/);
  assert.match(monuments,/今ここに同じ祭儀が続くとは、軽々しくは言えない/);
  for(const id of ['crocodilopolis','crocodilopolisentry','crocodilopolissanctuary','crocodilopolispool','crocodilopoliscanal'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Crocodilopolis robbed temenos, encroaching houses, pool and canal edge OK · ${site.k.length/3} triangles`);
}

// Soknopaiou Nesos is shown at the end of permanent settlement rather than
// as a prosperous second-century town. The playable branch and inspection
// views share the raised dromos, Roman temenos and three axial temples.
{
  const {mhSoknopaiouNesos,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.soknopaiou;
  assert.equal(model.custom,'soknopaiou');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[350,660,15]);
  const site=new Nc(),result=mhSoknopaiouNesos(site,0,0,0,model);
  assert.equal(result?.prim,null,'Soknopaiou backdrop must preserve the route-grid collision');
  assert.ok(site.k.length/3>3000&&site.k.length/3<50000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=4,'rubble, mud brick, ashlar/paving and dark openings remain distinct');
  const gallery=new Nc();mhTempleStudy(gallery,'soknopaiou');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.match(engine,/const ds=-139,dn=261,dw=10\.5,base=3\.0/);
  assert.match(engine,/const tz=-205,tw=88,td=125/);
  assert.match(engine,/const sw=19\.4,sd=25,sc=-208/);
  assert.match(engine,/for\(let q=0;q<15;q\+\+\)/);
  assert.match(engine,/soknopaiou:mhSoknopaiouNesos/);
  assert.doesNotMatch(engine.slice(engine.indexOf('function mhSoknopaiouNesos'),engine.indexOf('// Coptos in')),/mhChurch|mhBasilica|mhMonastery|mhGuardhouse/);
  assert.match(monuments,/定住を示す証拠は230年頃に途切れ/);
  assert.match(monuments,/dime_soknopaiou_sanctuary/);
  for(const id of ['soknopaiou','soknopaioudromos','soknopaioutemenos','soknopaioutemples','soknopaioutown'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Soknopaiou Nesos dromos, declining town, temenos and axial temples OK · ${site.k.length/3} triangles`);
}

// Abydos keeps Seti I's established temple/collision primitive while adding
// the measured Ramesses II precinct and the low-desert setting around it.
{
  const {mhAbydosPrecinct,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.abydos;
  assert.equal(model.custom,'abydos');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[500,365,18]);
  const site=new Nc(),result=mhAbydosPrecinct(site,0,0,0,model);
  assert.ok(site.k.length/3>4500&&site.k.length/3<300000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(result?.prim&&result.prim.ax<50,'existing Seti collision primitive remains focused on the playable court');
  assert.ok(new Set(site.k).size>=6,'limestone, granite, brick, plaster, bedrock and paving remain distinct');
  const gallery=new Nc();mhTempleStudy(gallery,'abydos');
  assert.ok(gallery.k.length/3>4500&&gallery.k.length/3<300000,gallery.k.length/3);
  assert.match(engine,/const rx=300,front=42,rear=-58,side=45,thick=3\.25/);
  assert.match(engine,/const pz=13\.4,pw=39,pd=5\.5,gw=5\.2,ph=8\.4/);
  assert.match(engine,/const cw=32\.7,cd=24\.2,cz=-1\.45/);
  assert.match(engine,/for\(let row=0;row<2;row\+\+\)for\(let j=0;j<5;j\+\+\)/);
  assert.match(monuments,/100×90 mの囲域/);
  assert.match(monuments,/神殿宮殿に接する大倉庫/);
  assert.doesNotMatch(engine.slice(engine.indexOf('function mhAbydosPrecinct'),engine.indexOf('// Dendera in the third century CE')),/basilica|church|monastery/i);
  for(const id of ['abydosprecinct','abydosseti','abydosramesses','abydosstores'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Abydos low desert, Seti temenos and Ramesses II precinct OK · ${site.k.length/3} triangles`);
}

// Dendera's playable exterior and inspection view share one precinct model.
// The church and Byzantine well/fountain must remain absent in the 3rd c.
{
  const {mhDenderaPrecinct,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.dendera;
  assert.equal(model.custom,'dendera');
  assert.deepEqual([model.dims.W,model.dims.L,model.dims.H],[280,280,18]);
  const site=new Nc();mhDenderaPrecinct(site,0,0,0,model);
  // The existing Hathor-pronaos mesh is deliberately rich; the added
  // precinct itself is a low-poly shell and keeps the combined model bounded.
  assert.ok(site.k.length/3>200000&&site.k.length/3<240000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.ok(new Set(site.k).size>=5,'mud-brick, ashlar, rubble, dark and water surfaces remain distinct');
  assert.match(engine.slice(engine.indexOf('function mhDenderaPrecinct'),engine.indexOf('// Gebelein / Per-Hathor')),/U\.mudbrick[\s\S]*U\.sea/);
  const gallery=new Nc();mhTempleStudy(gallery,'dendera');
  assert.ok(gallery.k.length/3>3500&&gallery.k.length/3<10000,gallery.k.length/3);
  assert.ok(site.k.length>gallery.k.length,'playable temple retains high-detail Hathor capitals');
  assert.match(engine,/const front=80,rear=-200,side=140,thick=10,wallH=12\.5,gateW=18/);
  assert.match(engine,/const mx=62,mz=31,mw=24,md=49/);
  assert.match(engine,/const lx=-61,lz=-74,lw=31,ld=28/);
  assert.match(engine,/const ix=43,iz=-139,iw=19,id=31/);
  assert.doesNotMatch(engine.slice(engine.indexOf('function mhDenderaPrecinct'),engine.indexOf('// Gebelein / Per-Hathor')),/basilica|fountain|church/i);
  for(const id of ['denderaprecinct','denderagate','denderamammisi','denderalake','denderaisis'])
    assert.ok(html.includes(`data-key="${id}"`),id);
  console.log(`Dendera enclosure, gate, mammisia, lake and Isis temple OK · ${site.k.length/3} triangles`);
}

// Elephantine uses one 120 × 35 m Khnum-sanctuary model in the playable site
// and the gallery.  It includes the east-bank terrace and a separate river
// stair without adding a later church to the third-century setting.
{
  const {mhElephantineKhnum,mhTempleStudy,MH_TEMPLE_VIEWS,Nc}=window.test;
  const model=MH_TEMPLE_VIEWS.elephantine;
  assert.equal(model.custom,'elephantine');
  assert.deepEqual([model.dims.L,model.dims.W,model.dims.H],[120,35,15]);
  const site=new Nc();mhElephantineKhnum(site,0,0,0,model);
  assert.ok(site.k.length/3>2000&&site.k.length/3<40000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  const gallery=new Nc();mhTempleStudy(gallery,'elephantine');
  assert.ok(Math.abs(gallery.k.length-site.k.length)<100);
  assert.doesNotMatch(engine,/mhElephantineKhnum[\s\S]{0,9000}(?:church|basilica|聖堂)/i);
  console.log('Elephantine 120×35 m sanctuary, east terrace and nilometer stair OK');
}

// Satet's main-game zone and inspection model keep the published dimensions,
// eight pronaos columns and all ninety treads. Later Arabic/1870 additions are
// mentioned only as exclusions, never drawn as third-century details.
{
  const {mhElephantineSatet,Nc}=window.test;
  const site=new Nc();mhElephantineSatet(site,0,0,0);
  assert.ok(site.k.length/3>1000&&site.k.length/3<42000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.match(monuments,/const SAT = \{x0: 54, x1: 65, y0: 31, y1: 40/);
  assert.match(monuments,/const SNIL = \{x0: 74, x1: 101, steps: 90\}/);
  assert.match(monuments,/siteHeights: Array\.from\(\{length: PH\}/);
  assert.match(monuments,/for \(let k = 0; k < SNIL\.steps; k\+\+\)/);
  assert.match(monuments,/const satZ = \[32\.2, 34\.7, 37\.3, 39\.8\]/);
  assert.match(monuments,/アラビア数字とケディヴ・イスマーイール期の修復銘は後代/);
  assert.ok(html.includes('data-key="satetnilometer"'));
  console.log('Satet 23×17.6 m temple, eight-column pronaos and 90-step nilometer OK');
}

// The north-east harbour keeps Ubertini's 6×9 m naos plus 5×9 m
// pronaos and distinguishes the ritual monumental stair from the Satet
// corridor nilometer. Later demolition and modern anastylosis stay excluded.
{
  const {mhElephantineNesmeti,Nc}=window.test;
  const site=new Nc();mhElephantineNesmeti(site,0,0,0);
  assert.ok(site.k.length/3>1200&&site.k.length/3<42000,site.k.length/3);
  assert.ok(site.p.every(Number.isFinite)&&site.n.every(Number.isFinite));
  assert.match(monuments,/const NES = \{x0: 84\.5, x1: 90, y0: 8\.75, y1: 13\.25, split: 87\.5/);
  assert.match(monuments,/const STAIR = \{x0: 90\.5, x1: 104, y0: 8, y1: 14, steps: 28\}/);
  assert.match(monuments,/内陣6×9 m、前室5×9 m/);
  assert.match(monuments,/12〜24キュビト/);
  assert.match(monuments,/6世紀の神殿解体・護岸への転用、現代の移築復元、ヌビア村、手すりは置いていません/);
  assert.ok(html.includes('data-key="monumentalstair"')&&html.includes('data-key="nilusrelief"'));
  console.log('Osiris-Nesmeti 11×9 m temple and ritual monumental stair OK');
}

// The new scenery must stay clear of the playable court, the towpath
// and the crossing. Test the same geometry at non-zero water elevation.
{
  const {mhDjoserPrecinct,mhBabylonQuay,mhNileTrader,mhBabylonSteps,mhBabylonLion}=window.test;
  const check=(build,args,maxTriangles,visit)=>{
    const mesh=new Nc();
    assert.equal(build(mesh,...args)?.prim,undefined);
    assert.ok(mesh.k.length>0&&mesh.k.length/3<maxTriangles,
      `${build.name}: ${mesh.k.length/3} triangles (budget ${maxTriangles})`);
    for(const k of ['p','n','c','k'])assert.ok(mesh[k].every(Number.isFinite));
    for(let i=0;i<mesh.p.length;i+=3)visit(mesh.p[i],mesh.p[i+1],mesh.p[i+2]);
  };
  const markers=[0,0],pairs=new Set();
  check(mhDjoserPrecinct,[0,0,0],32000,(x,y,z)=>{
    assert.ok(Math.abs(x)>8||z<54.5/1.85+.75||z>54.5/1.85+10.45,'court walk');
    const u=x*1.85,v=z*1.85;
    if(Math.abs(u)<3.7&&y>.32){
      for(const [i,mid] of [104,149].entries())if(Math.abs(v-mid)<1.4)markers[i]++;
    }
    if(Math.abs(y*1.85-.33)<1e-5&&Math.abs(Math.abs(v-213)-1.77)<.6)
      for(let i=0;i<20;i++)if(Math.abs(u-(129-2.55*i-(i>=12?1.5:0)))<.56)
        pairs.add(i+(v>213?20:0));
  });
  assert.equal(pairs.size,40);
  assert.ok(markers.every(n=>n>100));
  const water=.7,levels=new Set();
  check(mhBabylonQuay,[water],18000,(x,y,z)=>{
    assert.ok(x<=2.50001||(z>=4.5&&z<=5.5&&(x<=6.43001||x>=7.56999)),'bridge and banks');
  });
  check(mhBabylonSteps,[water],650,(x,y,z)=>{
    if(z>9.35)levels.add(Math.round((y-water)*1000));
  });
  assert.ok([26,99,172,245].every(h=>levels.has(h)));
  check(mhBabylonLion,[water],2700,(x,y,z)=>assert.ok(y>=water+.24&&Math.abs(z-6.14)<.15));
  check(mhNileTrader,[water],6000,(x,y,z)=>assert.ok(x<=2.5&&x>0&&z>5.5&&z<9.35));
  console.log('Saqqara markers, 40 engaged shafts, Babylon steps, cargo and crossings OK');
}

// Run actual fallback rasterisation, including rigs and the near-plane clip,
// on every preset without needing a browser, a driver, a GPU or a save file.
const views=vm.runInNewContext('('+html.split('const presets=')[1].split('};')[0]+'})');
let pixels;
const canvas={clientWidth:600,clientHeight:320,getContext(type){
  assert.equal(type,'2d');
  return {
    createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
    putImageData:img=>{pixels=img.data}
  };
}};
const soft=context.window.Mihr3D.createLandscape(canvas,true);
for(const [k,[site,eye,at]] of Object.entries(views)){
  if(global.gc)global.gc();
  soft.focus(site,at,false);
  const [x,y,z]=eye.map((n,i)=>n-at[i]),d=Math.hypot(x,y,z);
  const draw=t=>soft.draw(Math.atan2(x,z),Math.asin(y/d),d,t);
  assert.ok(draw(0)&&soft.inspect(),k);
  let count=0;
  for(let i=3;i<pixels.length;i+=4)if(pixels[i])count++;
  assert.ok(count>pixels.length/40,k);
  if(k==='pamoun'){
    const first=hash(pixels);draw(1.6);
    assert.notEqual(first,hash(pixels));
  }
}
console.log(Object.keys(views).length,'CPU views rendered, Pamoun animation OK');

// Three distinct forecourts on the actual west bank. No new collision
// primitive, duplicate main landmark or image download while walking.
{
  const west=Oc({id:'v13_thebes_west',parentCity:'thebes'});
  const courts=west.items.filter(o=>/TT(52|69|100)$/.test(o.name));
  assert.equal(courts.length,3);
  const [rekh,nakht,menna]=courts;
  assert.ok(rekh.name.endsWith('TT100')&&rekh.z>nakht.z);
  assert.ok(menna.x<nakht.x&&menna.z<nakht.z);
  assert.ok(!Oc({id:'thebes'}).items.some(o=>/TT(52|69|100)$/.test(o.name)));
  for(const item of courts){
    assert.ok(!item.main&&item.view);
    const b=new Nc(),result=item.build(b,1.4);
    assert.equal(result.prim,null);
    assert.ok(!b.mhReliefs?.length);
    assert.ok(b.p.every(Number.isFinite)&&b.n.every(Number.isFinite)&&b.c.every(Number.isFinite));
    assert.ok(b.k.length/3>1000&&b.k.length/3<7500,item.name+' triangle budget');
    console.log('Thebes',item.name,b.k.length/3,'triangles');
  }
  // Check the section in metres, including the two ceiling endpoints,
  // wall facing, image size and the closed axial view without a second image.
  for(const id of ['tt100cast','tt100end']){
    const b=new Nc();
    window.test.mhWestStudy(b,id);
    const vertex=(x,y,z)=>b.p.some((v,i)=>i%3===0&&Math.hypot(v*1.85-x,b.p[i+1]*1.85-y,b.p[i+2]*1.85-z)<1e-5);
    for(const z of [0,2.04])assert.ok(vertex(0,3,z)&&vertex(26.89,8.08,z));
    assert.ok(b.p.every(Number.isFinite)&&b.n.every(Number.isFinite)&&b.k.length/3<1500);
    if(id==='tt100cast'){
      assert.equal(b.mhReliefs.length,1);
      const {corners:[a,r,,u],opt}=b.mhReliefs[0];
      assert.equal(opt.key,id);
      assert.ok(Math.abs((r[0]-a[0])*1.85-.905)<1e-5&&Math.abs((u[1]-a[1])*1.85-.59)<1e-5);
      assert.equal(readFileSync(join(root,'public/assets/thebes',id+'.webp')).toString('ascii',8,12),'WEBP');
    }else assert.ok(!b.mhReliefs?.length);
  }
  const mouth=new Nc();
  window.test.mhQurnaCourt(mouth,0,'tt52court');
  const hasPoint=(x,y,z)=>mouth.p.some((v,i)=>i%3===0&&
    Math.hypot(v*1.85-x,mouth.p[i+1]*1.85-y-.85,mouth.p[i+2]*1.85-z)<1e-5);
  assert.ok(hasPoint(-.545,1.78,-1.2)&&hasPoint(.165,1.78,-1.2));
  assert.ok(hasPoint(-2.71,0,-2.718-.046*2.52)&&hasPoint(1.92,0,-2.718+.046*2.11));
  assert.ok(!hasPoint(.355,0,-1.22)&&!hasPoint(-.355,0,-1.18));
  const westWall=new Nc();
  window.test.mhWestStudy(westWall,'tt52banquet');
  assert.equal(westWall.mhReliefs.length,1);
  const [{corners:[a,b,c,d],opt}]=westWall.mhReliefs;
  assert.equal(opt.key,'tt52banquet');
  assert.ok(a[0]<b[0]&&b[0]<0&&a[2]<b[2]&&c[1]===d[1]&&d[1]>a[1]);
  assert.ok(Math.abs((b[0]-a[0])*1.85-1.81)<1e-5&&Math.abs((d[1]-a[1])*1.85-1.30)<1e-5);
  assert.ok(westWall.p.every(Number.isFinite)&&westWall.n.every(Number.isFinite));
  assert.equal(readFileSync(join(root,'public/assets/thebes/tt52banquet.webp')).toString('ascii',8,12),'WEBP');
  const hall=new Nc();
  window.test.mhWestStudy(hall,'tt52');
  const plates=hall.mhReliefs;
  assert.deepEqual(Array.from(plates,p=>p.opt.key),['tt52','tt52north','tt52ceiling']);
  for(const {opt,corners} of plates){
    assert.ok(html.includes('data-key="'+opt.key+'"'));
    assert.equal(readFileSync(join(root,'public/assets/thebes',opt.key+'.webp')).toString('ascii',8,12),'WEBP');
    const [a,r,,t]=corners;
    if(opt.key==='tt52ceiling'){
      assert.ok(corners.every(v=>v[0]<0&&v[1]===a[1]));
      assert.ok(r[0]<a[0]&&t[2]<a[2]&&a[1]>plates[1].corners[2][1]);
    }else{
      assert.ok(corners.every(v=>opt.key==='tt52'?v[0]>0:v[0]<0));
      assert.ok(r[0]>a[0]&&t[1]>a[1]);
    }
  }
}

// Check the west bank as built and rotated into the real map. A mirrored
// plate would invert the direction of the inscriptions on the rear face.
for(const id of ['tt100','tt100water','tt69','qv66','kv2','kv6','amunsouth','amunnorth','amunleft','amunright','amundyad','amunwest','amunsanctuary','amunseated','amunnatron','amunincense','amunreturn','amungranite','amunbackwall','amunwater','amuncloth','amunvestibule','amunnorthdoor','amunloaf','habu','ramesseum']){
  const b=new Nc();
  const {mhWestStudy,mhWestTemple}=window.test;
  mhWestStudy(b,id);
  const p=b.mhReliefs.find(r=>r.kind==='thebes');
  assert.equal(b.mhReliefs.length,id==='habu'?15:1);
  assert.equal(p.opt.key,id);
  assert.ok(b.p.every(Number.isFinite)&&b.n.every(Number.isFinite)&&b.c.every(Number.isFinite));
  assert.ok(b.k.length/3<85000,id+' triangle budget');
  const [a,r,,t]=p.corners, dir=id==='ramesseum'?-1:1;
  assert.ok((r[0]-a[0])*dir>0&&t[1]>a[1]);
  if(id==='amunvestibule'||id==='amunnorthdoor'){
    const back=id==='amunnorthdoor';
    for(const field of [true,false]){
      const buf={},panel=window.test.mhVestibule(field,back);
      assert.equal(panel.opt.key,id);
      window.test.mhVestibuleSurface({setAttribute:(k,v)=>buf[k]=v.array},panel);
      const xyz=buf.position;
      assert.equal(xyz.length,field?234:216);
      assert.ok(buf.uv.every(v=>v>=0&&v<=1));
      if(!field)continue;
      assert.ok(back?xyz[5]>xyz[2]:xyz[5]<xyz[2]);
      for(let i=0;i<xyz.length;i+=3){
        assert.ok(back?xyz[i]<4.5&&xyz[i]>4.3:xyz[i]>5.5&&xyz[i]<5.7);
        assert.equal(Math.round(xyz[i+2]),3);
      }
    }
  }
  if(id==='amunloaf'){
    for(const field of [true,false]){
      const buf={},panel=window.test.mhBreadWall(field);
      window.test.mhBreadSurface({setAttribute(k,v){buf[k]=v.array}},panel);
      assert.equal(buf.position.length,field?144:126);
      assert.ok(buf.uv.every(v=>v>=0&&v<=1));
      if(field){
        assert.ok(panel.corners[0][0]>panel.corners[1][0]);
        for(let i=0;i<buf.position.length;i+=3){
          assert.ok(buf.position[i]>.5&&buf.position[i]<2.5);
          assert.ok(buf.position[i+2]>3.46&&buf.position[i+2]<3.5);
        }
      }
    }
  }
  if(id==='amuncloth'){
    for(const field of [true,false]){
      const buf={},panel=window.test.mhClothing(field);
      window.test.mhClothingSurface({setAttribute:(k,v)=>buf[k]=v.array},panel);
      const xyz=buf.position;
      assert.equal(xyz.length,field?288:252);
      for(let i=0;i<xyz.length;i+=9){
        const x=xyz[i],u=buf.uv[i/3*2];
        assert.ok(field?xyz[i+3]<=x:xyz[i+3]>=x);
        if(!field)continue;
        for(let j=i;j<i+9;j+=3){
          assert.equal(Math.round(xyz[j]),i<144?14:11);
          assert.ok(xyz[j+2]>1.46&&xyz[j+2]<1.5);
        }
        assert.ok(i<144?u<=.5:u>=.5);
      }
    }
  }
  if(id==='amunwater'){
    const [west,east,top]=window.test.mhPurification(true).corners;
    assert.ok(west[0]===14.47&&east[0]===west[0]&&west[2]>.5&&east[2]<1.5&&east[2]>west[2]);
    assert.ok(Math.abs((top[1]-west[1])/(east[2]-west[2])-.75)<1e-6);
    assert.match(html,/amunwater:\[53,189\],amunnemset:\[55,191\],amunrebus:\[137,275\]/);
  }
  if(id==='amungranite'){
    for(const field of [true,false]){
      const buf={},panel=window.test.mhGraniteNaos(field);
      window.test.mhGraniteSurface({setAttribute:(k,v)=>buf[k]=v.array},panel);
      const xyz=buf.position;
      assert.ok(xyz.length===(field?68:64)*9&&xyz.every(Number.isFinite));
      assert.ok(buf.uv.length===xyz.length*2/3&&buf.uv.every(v=>v>=0&&v<=1));
      const z=xyz.filter((_,i)=>i%3===2);
      assert.ok(new Set(z).size>=6);
      if(field){
        assert.ok(Math.min(...z)>.529&&Math.max(...z)<.68);
        assert.ok(xyz.every((v,i)=>i%3===0?v>10.52&&v<14.48:i%3!==1||v>=0&&v<=2.521));
      }else assert.ok(Math.max(...z)>1);
    }
    assert.match(html,/amungranite:\[111,249\],amunredink:\[112,250\],amunsand:\[49,185\]/);
  }
  if(id==='amunincense'||id==='amunreturn'){
    const fromP=id==='amunreturn';
    for(const field of [false,true]){
      const buf={},panel=window.test.mhNaosDoor(field,fromP);
      assert.equal(panel.opt.key,id);
      if(field)assert.equal(panel.corners[0][2]>panel.corners[1][2],fromP);
      window.test.mhNaosDoorSurface({setAttribute:(k,v)=>buf[k]=v},panel);
      const xyz=buf.position.array,uv=buf.uv.array;
      assert.equal(xyz.length,(field?13:12)*18);
      assert.equal(uv.length,xyz.length*2/3);
      assert.ok(uv.every(v=>v>=0&&v<=1));
      assert.ok(xyz.every(Number.isFinite));
      const depth=xyz.filter((_,i)=>i%3===(field?0:2));
      assert.ok(Math.abs(Math.min(...depth)-(field?(fromP?10.47:9.47):-.22))<1e-5);
      assert.ok(Math.abs(Math.max(...depth)-(field?(fromP?10.53:9.53):0))<1e-5);
      if(field)assert.ok(xyz.every((v,i)=>i%3===1?v>=0&&v<=2.521:i%3!==2||v>.529&&v<1.471));
    }
    assert.match(html,/amunportal:\[45,181\],amunmilk:\[47,183\]/);
    assert.match(html,/amunbowls:\[38,174\],amunnaos:\[43,179\]/);
  }
  if(id==='amunnatron'){
    const [l,h,,up]=window.test.mhSanctuarySouth(true).corners;
    const buf={};
    window.test.mhSouthSurface({setAttribute:(k,v)=>buf[k]=v},window.test.mhSanctuarySouth(true));
    assert.equal(buf.position.array.length,90);
    assert.equal(buf.uv.array.length,60);
    assert.ok(buf.position.array.every((v,i)=>i%3===0?Math.abs(v-5.53)<1e-5:v>=0&&v<2.53));
    assert.ok(l[0]===5.53&&l[0]===h[0]&&l[2]<=1.47&&h[2]>=.53&&l[2]>h[2]);
    assert.ok(Math.abs((up[1]-l[1])/(l[2]-h[2])-(t[1]-a[1])/(r[0]-a[0]))<1e-6);
    assert.match(html,/amunpellets:\[35,171\],amuncattle:\[37,173\]/);
  }
  if(id==='amunseated'){
    const [l,h,,up]=window.test.mhSanctuaryWest(true).corners;
    assert.ok(l[0]===5.5&&h[0]===9.5&&l[2]>.5&&l[2]<.55&&up[1]<2.52);
    assert.ok(Math.abs((up[1]-l[1])/4-(t[1]-a[1])/(r[0]-a[0]))<1e-6);
    assert.match(html,/amunseated:\[41,177\]/);
  }
  if(id==='amundyad'||id==='amunwest'||id==='amunsanctuary'){
    const inner=id==='amunsanctuary';
    const west=id==='amunwest';
    for(const field of [true,false]){
      const geo={},door=inner?window.test.mhSanctuaryEast(field):west?window.test.mhDyadWest(field):window.test.mhDyadDoor(field);
      window.test.mhDyadSurface({setAttribute(k,v){geo[k]=v.array}},door);
      const {position:q,uv}=geo;
      assert.ok(q.length/9<200&&q.length/9>20&&uv.every(t=>t>=0&&t<=1));
      const center=field?7.5:0, gap=field?1:inner?1.82*300/1040:west?.5:1.15*240/520;
      if(inner&&field){
        assert.deepEqual([door.corners[0][0],door.corners[1][0]],[9.5,5.5]);
        assert.ok(q.every((n,i)=>i%3!==2||n>=1.40&&n<=1.561));
        assert.ok(q[3]<q[0] && uv[2]>uv[0]);
      }
      if(west){
        assert.equal(door.corners[0][2],field?2.53:0);
        if(field)assert.deepEqual([door.corners[0][0],door.corners[1][0]],[5.5,9.5]);
      }
      for(let i=0;i<q.length;i+=9){
        const xs=[q[i],q[i+3],q[i+6]];
        if(Math.min(q[i+1],q[i+4],q[i+7])<door.corners[2][1]*(inner&&!field?820/1110:west||inner?625/1110:612/880)-.001)
          assert.ok(Math.max(...xs)<=center-gap+.001||Math.min(...xs)>=center+gap-.001);
      }
    }
  }
  if(id==='amunleft'||id==='amunright'){
    const north=id==='amunright', x=north?9.23:3.54;
    const panel=window.test.mhAmunWing(id,x,.025,4.517,north), attrs={};
    window.test.mhAmunWingSurface({setAttribute(k,v){attrs[k]=v.array}},panel.corners[0],north,panel.opt.fieldPier);
    const {position,uv}=attrs;
    assert.ok(position.length/9<500&&Math.max(...position.filter((_,i)=>i%3===2))>4.68);
    assert.equal(uv.length*3,position.length*2);
    for(let i=0;i<position.length/3;i++){
      const [u,v]=uv.slice(i*2,i*2+2),[X,Y,Z]=position.slice(i*3,i*3+3);
      assert.ok(u>=0&&u<=1&&v>=0&&v<=1&&Z>4.516);
      if(Z>=4.7)assert.ok(north&&Math.abs(X-10)<.22&&Y>.4&&Y<2&&Z>5.28&&Z<5.30);
      if(north&&i%3===0&&Y>1&&Y<1.9){
        const xs=[X,position[i*3+3],position[i*3+6]];
        if(Math.min(...xs)>9.72&&Math.max(...xs)<10.28&&Math.max(...xs)-Math.min(...xs)>.4)
          assert.ok(Z>5.28);
      }
      assert.ok(Math.abs(X-x-u*(r[0]-a[0]))<1e-5&&Math.abs(Y-.025-v*(t[1]-a[1]))<1e-5);
      assert.ok(north?X>9.06&&X<11.5:X>3.5&&X<6.94);
    }
  }
  if(id==='amunsouth'||id==='amunnorth'){
    const x=id==='amunsouth'?6:10;
    const panel=window.test.mhAmunJamb(id,x,.90,7.332);
    for(const [i,[u,y,z]] of panel.corners.entries()){
      assert.ok(Math.abs(u-x-p.corners[i][0])<1e-6&&Math.abs(u-x)<.29);
      assert.ok(y>.89&&y<2.36&&z>7.3275&&z<7.34);
    }
    assert.ok(Math.abs((t[1]-a[1])/(r[0]-a[0])-2.5)<1e-5);
  }
  if(id.startsWith('tt100')){
    const [width,height]=id==='tt100'?[.685,.48]:[.455,.485];
    assert.ok(Math.abs((r[0]-a[0])*1.85-width)<1e-5&&Math.abs((t[1]-a[1])*1.85-height)<1e-5);
  }
  const control=id==='amunbackwall'?'amunsand':id;
  const asset=id==='amunbackwall'?'amungranite':id;
  assert.ok(html.includes('data-key="'+control+'"'));
  assert.equal(readFileSync(join(root,'public/assets/thebes',asset+'.webp')).toString('ascii',8,12),'WEBP');
  if(id==='habu'||id==='ramesseum'){
    const placed=new Nc();
    mhXf(placed,-23,7,-Math.PI/2,m=>mhWestTemple(m,1.4,id));
    if(id==='habu'){
      const text=b.mhReliefs.find(r=>r.opt.key==='habuyear8');
      const moved=placed.mhReliefs.find(r=>r.opt.key==='habuyear8');
      assert.ok(text&&moved&&placed.mhReliefs.length===15);
      const sokar=b.mhReliefs.find(r=>r.opt.key==='habusokar');
      const south=placed.mhReliefs.find(r=>r.opt.key==='habusokar');
      assert.ok(south&&Math.abs(sokar.w*1.85-3.8)<1e-5);
      sokar.corners.forEach(([x,y,z],i)=>{
        assert.ok(Math.abs(x*1.85+20)<1e-5);
        assert.ok(Math.abs(-z*1.85-54-([0,3].includes(i)?30.55:34.35))<1e-5);
        assert.ok(Math.abs(y*1.85-(i<2?5.88:9.2))<1e-5);
        const [a,h,c]=south.corners[i];
        assert.ok(Math.hypot(a+23-z,h-1.4-y,c-7+x)<1e-5);
      });
      assert.equal(readFileSync(join(root,'public/assets/thebes/habusokar.webp')).toString('ascii',8,12),'WEBP');
      const incense=b.mhReliefs.find(r=>r.opt.key==='habukhnum');
      const fieldIncense=placed.mhReliefs.find(r=>r.opt.key==='habukhnum');
      for(const [panel,tray] of [[incense,sokar],[fieldIncense,south]]){
        assert.deepEqual(panel.corners[1],tray.corners[0]);
        assert.deepEqual(panel.corners[2],tray.corners[3]);
      }
      assert.ok(Math.abs(incense.w*1.85-4.8)<1e-5);
      assert.ok(Math.abs(incense.corners[0][2]*1.85+79.75)<1e-5);
      assert.equal(readFileSync(join(root,'public/assets/thebes/habukhnum.webp')).toString('ascii',8,12),'WEBP');
      const bark=b.mhReliefs.find(r=>r.opt.key==='habuhenu');
      const fieldBark=placed.mhReliefs.find(r=>r.opt.key==='habuhenu');
      for(const [panel,neighbour] of [[bark,incense],[fieldBark,fieldIncense]]){
        assert.deepEqual(panel.corners[1],neighbour.corners[0]);
        assert.deepEqual(panel.corners[2],neighbour.corners[3]);
      }
      assert.ok(Math.abs(bark.w*1.85-7.82)<1e-5);
      assert.ok(Math.abs(bark.corners[0][2]*1.85+71.93)<1e-5);
      assert.equal(readFileSync(join(root,'public/assets/thebes/habuhenu.webp')).toString('ascii',8,12),'WEBP');
      const march=b.mhReliefs.find(r=>r.opt.key==='habumarch');
      const fieldMarch=placed.mhReliefs.find(r=>r.opt.key==='habumarch');
      for(const [panel,neighbour] of [[march,bark],[fieldMarch,fieldBark]]){
        assert.deepEqual(panel.corners[1],neighbour.corners[0]);
        assert.deepEqual(panel.corners[2],neighbour.corners[3]);
      }
      assert.ok(Math.abs(march.w*1.85-5.69)<1e-5);
      assert.ok(Math.abs(march.corners[0][2]*1.85+66.24)<1e-5);
      assert.equal(readFileSync(join(root,'public/assets/thebes/habumarch.webp')).toString('ascii',8,12),'WEBP');
      for(const [mesh,next] of [[b,march],[placed,fieldMarch]]){
        const lotus=mesh.mhReliefs.find(r=>r.opt.key==='habulotus');
        assert.deepEqual(lotus.corners[1],next.corners[0]);
        assert.deepEqual(lotus.corners[2],next.corners[3]);
        assert.ok(Math.abs(lotus.w*1.85-11.88)<1e-5);
      }
      assert.equal(readFileSync(join(root,'public/assets/thebes/habulotus.webp')).toString('ascii',8,12),'WEBP');
      const min=b.mhReliefs.find(r=>r.opt.key==='habumin');
      const field=placed.mhReliefs.find(r=>r.opt.key==='habumin');
      assert.ok(min&&field&&Math.abs(min.w*1.85-13.85)<1e-5);
      const [west,east,,upper]=min.corners;
      assert.ok(west[2]<east[2]&&upper[1]>west[1]);
      min.corners.forEach(([x,y,z],i)=>{
        const d=-z*1.85-54;
        assert.ok(Math.abs(x*1.85-20)<1e-5&&d>15&&d<29.4&&y*1.85>4.12&&y*1.85<9.6);
        const [a,b,c]=field.corners[i];
        assert.ok(Math.hypot(a+23-z,b-1.4-y,c-7+x)<1e-5);
      });
      assert.equal(readFileSync(join(root,'public/assets/thebes/habumin.webp')).toString('ascii',8,12),'WEBP');
      const offer=b.mhReliefs.find(r=>r.opt.key==='habuoffer');
      const placedOffer=placed.mhReliefs.find(r=>r.opt.key==='habuoffer');
      assert.deepEqual(offer.corners[0],east);
      assert.deepEqual(offer.corners[3],min.corners[2]);
      assert.ok(offer.corners[1][2]>east[2]&&Math.abs(offer.w*1.85-3.8)<1e-5);
      offer.corners.forEach(([x,y,z],i)=>{
        const [a,h,c]=placedOffer.corners[i];
        assert.ok(Math.hypot(a+23-z,h-1.4-y,c-7+x)<1e-5);
        assert.ok(Math.abs(x*1.85-20)<1e-5&&Math.abs(y*1.85-(i<2?5.88:9.2))<1e-5);
      });
      assert.equal(readFileSync(join(root,'public/assets/thebes/habuoffer.webp')).toString('ascii',8,12),'WEBP');
      const bull=b.mhReliefs.find(r=>r.opt.key==='habubull');
      const placedBull=placed.mhReliefs.find(r=>r.opt.key==='habubull');
      assert.deepEqual(bull.corners[0],offer.corners[1]);
      assert.deepEqual(bull.corners[3],offer.corners[2]);
      assert.ok(bull.corners[1][2]>bull.corners[0][2]&&Math.abs(bull.w*1.85-7.48)<1e-5);
      bull.corners.forEach(([x,y,z],i)=>{
        const [a,h,c]=placedBull.corners[i];
        assert.ok(Math.hypot(a+23-z,h-1.4-y,c-7+x)<1e-5);
        assert.ok(Math.abs(x*1.85-20)<1e-5&&Math.abs(y*1.85-(i<2?5.88:9.2))<1e-5);
      });
      assert.equal(readFileSync(join(root,'public/assets/thebes/habubull.webp')).toString('ascii',8,12),'WEBP');
      const north=b.mhReliefs.find(r=>r.opt.key==='habustandards');
      const eastWall=b.mhReliefs.find(r=>r.opt.key==='habuancestors');
      assert.deepEqual(north.corners[0],bull.corners[1]);
      assert.deepEqual(north.corners[3],bull.corners[2]);
      assert.deepEqual(north.corners[1],eastWall.corners[0]);
      assert.deepEqual(north.corners[2],eastWall.corners[3]);
      assert.ok(north.corners[1][2]>north.corners[0][2]&&eastWall.corners[1][0]<eastWall.corners[0][0]);
      const sheetScale=15.8/(1805/968+1598/988+1598/992);
      assert.ok(Math.abs(eastWall.w*1.85-sheetScale*1805/968)<1e-5);
      const [a0,a1,a2]=north.corners;
      assert.ok(Math.abs(((a1[2]+a2[2])/2-a0[2])*1.85-4.58)<1e-5);
      const birds=b.mhReliefs.find(r=>r.opt.key==='habubirds');
      assert.deepEqual(eastWall.corners[1],birds.corners[0]);
      assert.deepEqual(eastWall.corners[2],birds.corners[3]);
      assert.ok(Math.abs(birds.w*1.85-sheetScale*1598/988)<1e-5);
      const libation=b.mhReliefs.find(r=>r.opt.key==='habulibation');
      assert.deepEqual(birds.corners[1],libation.corners[0]);
      assert.deepEqual(birds.corners[2],libation.corners[3]);
      for(const [x,y] of libation.corners.slice(1,3)){
        assert.ok(Math.abs(x*1.85-4.20)<1e-5);
        assert.ok(x*1.85>3.5+1.25*y*1.85/19);
      }
      const barks=b.mhReliefs.find(r=>r.opt.key==='habubarks');
      assert.ok(Math.abs(barks.w*1.85-15.8)<1e-5);
      assert.ok(Math.abs(barks.w/barks.h-2048/432)<.02);
      assert.ok(barks.corners[0][0]>barks.corners[1][0]);
      for(const [x,y] of barks.corners){
        assert.ok(-x*1.85>3.5+1.25*y*1.85/19&&-x*1.85<=20.00001);
      }
      for(const panel of [north,eastWall,birds,libation,barks]){
        const key=panel.opt.key;
        const fieldPanel=placed.mhReliefs.find(r=>r.opt.key===key);
        panel.corners.forEach(([x,y,z],i)=>{
          const [a,h,c]=fieldPanel.corners[i];
          assert.ok(Math.hypot(a+23-z,h-1.4-y,c-7+x)<1e-5);
          assert.ok(Math.abs(y*1.85-(i<2?5.88:9.2))<1e-5);
          if(panel===north)assert.ok(Math.abs(x*1.85-20)<1e-5);
          else assert.ok(Math.abs(z*1.85+54-y*1.85*.13*9/19)<1e-5);
        });
        assert.equal(readFileSync(join(root,'public/assets/thebes',key+'.webp')).toString('ascii',8,12),'WEBP');
      }
      assert.ok(Math.abs(text.w*1.85-12.63)<1e-5);
      assert.ok(Math.abs(text.h/text.w-2125/2855)<1e-5);
      assert.ok(text.corners.every(([x,y,z])=>x*1.85>3.5&&x*1.85<21&&Math.abs(z*1.85+45+y*1.85*.13*9/19)<1e-5));
      assert.ok(text.corners[0][1]*1.85>1.25&&text.corners[1][0]>text.corners[0][0]);
      moved.corners.forEach(([x,y,z],i)=>{
        const [u,v,w]=text.corners[i];
        assert.ok(Math.hypot(x+23-w,y-1.4-v,z-7+u)<1e-5);
      });
      assert.equal(readFileSync(join(root,'public/assets/thebes/habuyear8.webp')).toString('ascii',8,12),'WEBP');
      for(const view of ['habupiers','habuking','habuyear8','habuyear8base','habusecond','habuterrace','habumin','habumindetail','habuoffer','habuoffernames','habubull','habubullcloth','habubullking','habusokar','habusokartray','habusokarthrone','habukhnum','habukhnumcup','habukhnumgods','habuhenu','habuhenuking','habuhenubark','habumarch','habumarchpole','habumarchking','habulotus','habulotusbud','habulotushorus','habulotusking','habubarks','habubarksgods','habubarksnames','habubarksking','habulibation','habulibationkings','habulibationshrine','habubirds','habubirdscut','habubirdsflight','habustandards','habustandardsqueen','habuancestors']){
        assert.ok(html.includes('data-key="'+view+'"')&&html.includes(view+":['habu',"));
      }
      // Check both small figures at all seven stations. Sample below
      // the elbows, above the plinth and in front of the backing stone.
      for(const mesh of [b,placed]){
        const hits=new Set();
        for(let j=0;j<mesh.p.length;j+=3){
          const [a,h,c]=mesh.p.slice(j,j+3);
          const x=(mesh===b?a:7-c)*1.85, y=(mesh===b?h:h-1.4)*1.85;
          const z=(mesh===b?c:a+23)*1.85;
          if(x<13.80||x>14.08||y<2.6||y>3.07)continue;
          const i=Math.floor((-z-11)*7/34), offset=z+11+(i+.5)*34/7;
          if(i>=0&&i<7&&Math.abs(Math.abs(offset)-.89)<.14)hits.add(2*i+(offset>0?1:0));
        }
        assert.equal(hits.size,14);
        // Check the complete pre-church peristyle in both coordinate frames.
        const vertices=new Set();
        const key=(...p)=>p.map(v=>Math.round(v*1000)).join(',');
        for(let j=0;j<mesh.p.length;j+=3){
          const [a,h,c]=mesh.p.slice(j,j+3);
          const d=-(mesh===b?c:a+23)*1.85-54;
          if(d>0&&d<36)vertices.add(key((mesh===b?a:7-c)*1.85,(mesh===b?h:h-1.4)*1.85,d));
        }
        for(const s of [-1,1]){
          for(let i=0;i<5;i++)assert.ok(vertices.has(key(s*16.25+.85,9.06,7.7+i*4+.85)));
          for(const X of [2.85,7.4,11.9,16.25]){
            const x=X*s;
            assert.ok(vertices.has(key(x+.85,9.06,33.35)));
            assert.ok(vertices.has(key(x+1,9.6,3.1+1.225)));
            assert.ok(vertices.has(key(x+1,9.6,28.65+1.225)));
            assert.ok(vertices.has(key(x+1.02,0,25.77)));
          }
          assert.ok(vertices.has(key(s*1.37,1.28,29.29)));
        }
      }
      assert.ok(placed.k.length/3<50000&&placed.k.length<b.k.length);
      console.log('Habu field',placed.k.length/3,'triangles');
    }
    const q=placed.mhReliefs.find(r=>r.kind==='thebes');
    q.corners.forEach(([x,y,z],i)=>{
      const [u,v,w]=p.corners[i];
      assert.ok(Math.hypot(x+23-w,y-1.4-v,z-7+u)<1e-5);
    });
    assert.ok(engine.includes('q=>mhWestTemple(q,u,"'+id+'")'));
  }
  console.log('Thebes',id,b.k.length/3,'triangles, plate orientation OK');
}

// Feed a controlled foreground clock to the actual diagnostic UI. No test
// result here is a device speed measurement.
for(const backend of ['webgl','cpu']){
  let now=1,serial=0,reads=0,visible=true;
  const raf=new Map(),nodes={},listeners={};
  const node=k=>nodes[k]??={dataset:{},setAttribute(){},addEventListener:(k,v)=>{listeners[k]=v}};
  const classes=new Set();
  node('section').classList={toggle(name,on){if(on)classes.add(name);else classes.delete(name);return on}};
  node('canvas').getContext=()=>backend==='webgl'?{}:null;
  const ctx={
    requestAnimationFrame:f=>{raf.set(++serial,f);return serial},cancelAnimationFrame:id=>raf.delete(id),
    URLSearchParams,location:{hash:'#pamoun',search:'?check=1'},performance:{now:()=>now},console,
    ResizeObserver:class{observe(){}},
    document:{querySelector:node,querySelectorAll:()=>[],documentElement:{},addEventListener:(k,v)=>{listeners[k]=v}},
    window:{addEventListener:(k,v)=>{listeners[k]=v},Mihr3D:{createLandscape:(c,cpu)=>{
      assert.equal(cpu,backend==='cpu');
      return {focus(){},draw(){return true},inspect(){reads++;return visible}};
    }}}
  };
  function step(n){
    for(let i=0;i<n;i++){now+=20;const work=[...raf.values()];raf.clear();work.forEach(f=>f(now))}
  }
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx);
  // The performance meter also refreshes on every visibility change.
  // A caption belongs to a site and language, never to a meter refresh.
  node('#temples').querySelector=()=>ctx.location.hash==='#esna'?{}:null;
  for(const k of ['tt52mouth','tt52banquet','tt52trio','tt52harp']){
    ctx.location.hash='#'+k;listeners.hashchange();
    assert.ok(html.includes('data-key="'+k+'"')&&!node('#westAngles').hidden);
    assert.equal(classes.has('cutaway'),k!=='tt52mouth');
    assert.equal(node('#plate').hidden,k==='tt52mouth');
    if(k!=='tt52mouth')assert.equal(node('#plate').href,'./assets/thebes/tt52banquet.webp');
  }
  ctx.location.hash='#tt52north';listeners.hashchange();
  assert.ok(classes.has('cutaway'));
  assert.equal(node('#plate').href,'./assets/thebes/tt52north.webp');
  for(const k of ['tt100mouth','tt100section','tt100end','tt100cast']){
    ctx.location.hash='#'+k;listeners.hashchange();
    assert.equal(node('#plate').hidden,k!=='tt100cast');
    assert.equal(classes.has('cutaway'),k!=='tt100mouth');
    assert.ok(!node('#westAngles').hidden);
  }
  assert.equal(node('#plate').href,'./assets/thebes/tt100cast.webp');
  ctx.location.hash='#tt100water';listeners.hashchange();
  assert.equal(node('#plate').href,'./assets/thebes/tt100water.webp');
  ctx.location.hash='#tt100court';listeners.hashchange();
  assert.ok(node('#plate').hidden&&!node('#westAngles').hidden);
  for(const view of ['habusecond','habuterrace']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&node('#plate').hidden);
  }
  for(const view of ['habuoffer','habuoffernames']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habuoffer.webp');
  }
  for(const view of ['habubull','habubullcloth','habubullking']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habubull.webp');
  }
  for(const view of ['habustandards','habustandardsqueen','habuancestors']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,view==='habuancestors'?'./assets/inscriptions/ld-iii-213.jpg':'./assets/thebes/habustandards.webp');
  }
  for(const view of ['habubirds','habubirdscut','habubirdsflight']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/inscriptions/ld-iii-'+(view==='habubirdsflight'?213:212)+'.jpg');
  }
  for(const view of ['habulibation','habulibationkings','habulibationshrine']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/inscriptions/ld-iii-212.jpg');
  }
  for(const view of ['habusokar','habusokartray','habusokarthrone']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habusokar.webp');
  }
  for(const view of ['habukhnum','habukhnumcup','habukhnumgods']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habukhnum.webp');
  }
  for(const view of ['habuhenu','habuhenuking','habuhenubark']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habuhenu.webp');
  }
  for(const view of ['habumarch','habumarchpole','habumarchking']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habumarch.webp');
  }
  for(const view of ['habulotus','habulotusbud','habulotushorus','habulotusking']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habulotus.webp');
  }
  for(const view of ['habubarks','habubarksgods','habubarksnames','habubarksking']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habubarks.webp');
  }
  for(const view of ['habumin','habumindetail']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habumin.webp');
  }
  for(const view of ['habuyear8','habuyear8base']){
    ctx.location.hash='#'+view;listeners.hashchange();
    assert.ok(!node('#westAngles').hidden&&!node('#plate').hidden);
    assert.equal(node('#plate').href,'./assets/thebes/habuyear8.webp');
  }
  ctx.location.hash='#tt69court';listeners.hashchange();
  assert.ok(!classes.has('cutaway')&&node('#plate').hidden);
  ctx.location.hash='#esna';listeners.hashchange();
  const checkCaption=phrase=>assert.equal(node('#note').textContent.split(phrase).length,2);
  checkCaption('地形と彫刻を簡略化した建築模型');
  node('#lang').onclick();checkCaption('Architectural study');
  node('#lang').onclick();
  ctx.location.hash='#pamoun';listeners.hashchange();
  assert.ok(!node('#note').textContent.includes('地形と彫刻を簡略化した建築模型'));
  step(60);ctx.document.hidden=true;listeners.visibilitychange();step(350);
  assert.equal(reads,0);
  ctx.document.hidden=false;listeners.visibilitychange();step(260);
  assert.equal(reads,0);
  step(30);assert.equal(reads,1);
  assert.equal(node('output').dataset.status,backend+'-ok');
  assert.match(node('output').textContent,/50\.0 FPS/);
  node('#lang').onclick();assert.match(node('output').textContent,/Image detected/);
  visible=false;node('#check').onclick();step(290);
  assert.equal(node('output').dataset.status,'blank');
  assert.doesNotMatch(node('output').textContent,/FPS/);
  node('#check').onclick();listeners.webglcontextlost();step(5);
  assert.equal(node('output').dataset.status,'error');
  assert.equal(raf.size,0);
}
{
  const links=[],ground={dispose(){}};
  let toggle;
  const details={addEventListener(k,f){toggle=f},removeEventListener(k,f){assert.equal(f,toggle);toggle=null}};
  const note={closest:()=>details,after(...items){links.push(...items)}};
  context.document={documentElement:{lang:'ja'},getElementById:()=>note,
    createElement:()=>({style:{},after:note.after,remove(){this.removed=true}})};
  window.test.mhWestJournal({id:'v13_thebes_west'},ground);
  assert.equal(links.length,6);
  assert.equal(links[0].href,'./inscriptions.html#min');
  assert.equal(links[5].href,'./landscape.html#habubarks');
  assert.match(links[5].textContent,/五艘の聖舟/);
  assert.equal(links[4].href,'./landscape.html#habuoffer');
  context.document.documentElement.lang='en';
  toggle();
  assert.equal(links[4].href,'./landscape.html?lang=en#habuoffer');
  assert.match(links[4].textContent,/Medinet Habu/);
  assert.equal(links[5].href,'./landscape.html?lang=en#habubarks');
  assert.match(links[5].textContent,/Five barks/);
  ground.dispose();
  assert.ok(!toggle&&links.every(a=>a.removed));
  const requests=[];
  context.Image=class {set src(url){requests.push(this);this.url=url}};
  const room={dispose(){}};
  window.test.mhTempleInside({id:'temple_medinet_habu'},room,'low');
  assert.equal(room.amunLimit,640);
  assert.equal(links.at(-1).href,'./landscape.html?lang=en#amunsouth');
  assert.deepEqual(requests.map(r=>r.url),['./assets/thebes/amunsouth.webp','./assets/thebes/amunnorth.webp',
    './assets/thebes/amunleft.webp','./assets/thebes/amunright.webp','./assets/thebes/amundyad.webp','./assets/thebes/amunwest.webp','./assets/thebes/amunsanctuary.webp','./assets/thebes/amunseated.webp','./assets/thebes/amunnatron.webp','./assets/thebes/amunincense.webp','./assets/thebes/amunreturn.webp','./assets/thebes/amungranite.webp','./assets/thebes/amunwater.webp','./assets/thebes/amuncloth.webp','./assets/thebes/amunvestibule.webp','./assets/thebes/amunnorthdoor.webp','./assets/thebes/amunloaf.webp']);
  assert.equal(links.at(-13).href,'./landscape.html?lang=en#amunloaf');
  assert.equal(links.at(-12).href,'./landscape.html?lang=en#amunvestibule');
  assert.equal(links.at(-11).href,'./landscape.html?lang=en#amuncloth');
  assert.equal(links.at(-10).href,'./landscape.html?lang=en#amunwater');
  assert.equal(links.at(-9).href,'./landscape.html?lang=en#amungranite');
  assert.equal(links.at(-8).href,'./landscape.html?lang=en#amunreturn');
  assert.equal(links.at(-7).href,'./landscape.html?lang=en#amunincense');
  assert.equal(links.at(-6).href,'./landscape.html?lang=en#amunnatron');
  assert.equal(links.at(-5).href,'./landscape.html?lang=en#amunseated');
  assert.equal(links.at(-4).href,'./landscape.html?lang=en#amunsanctuary');
  assert.equal(links.at(-3).href,'./landscape.html?lang=en#amunwest');
  assert.equal(links.at(-2).href,'./landscape.html?lang=en#amundyad');
  room.dispose();
  assert.ok(requests.every(r=>r.onload===null&&r.onerror===null));
  delete context.Image;
  delete context.document;
}
console.log('Visibility, timing, language, blank frame and context loss checks passed.');

// WebGL readback accepts opaque scene variation, never the CSS sky or a
// lost context. The optional field counter must retire with the engine.
{
  const helpers=engine.slice(engine.indexOf('function mhFieldMeter('),engine.indexOf('// A small read-only field viewer.'));
  let now=50,timer,removed=false;
  const badge={style:{},setAttribute(){},remove(){removed=true}};
  const env={URLSearchParams,location:{search:''},performance:{now:()=>now},setTimeout:f=>(timer=f),clearTimeout:()=>{},
    document:{body:{append(){}},createElement:()=>badge,addEventListener(){},removeEventListener(){}}};
  vm.runInNewContext(helpers,env);
  assert.equal(env.mhFieldMeter({}),null);
  env.location.search='?fps=1';
  const meter=env.mhFieldMeter({width:800,height:400});
  for(let i=0;i<41;i++){meter.frame();now+=25}
  assert.match(badge.textContent,/40\.0 FPS · 800×400/);
  timer();assert.ok(badge.hidden);meter.dispose();assert.ok(removed);
  const gl={drawingBufferWidth:100,drawingBufferHeight:60,isContextLost:()=>false,getError:()=>0,NO_ERROR:0,
    readPixels:(x,y,w,h,f,t,line)=>line.fill(255)};
  assert.equal(env.mhFrameVisible(gl),false);
  gl.readPixels=(x,y,w,h,f,t,line)=>{line.fill(255);line[0]=0};
  assert.ok(env.mhFrameVisible(gl));
  gl.isContextLost=()=>true;assert.equal(env.mhFrameVisible(gl),false);
}
