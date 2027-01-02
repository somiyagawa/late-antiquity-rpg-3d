// Exercise the actual articulated figures in the city at field scale.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,p),'utf8');
const engine=read('../public/assets/modules/mihr3d-engine.js');
for(const part of ['alexandria_stock','alexandria_vendor','street_crowd']){
  assert.ok(engine.includes(read(part+'.js')));
}
assert.ok(engine.includes("if(Re.id==='alexandria_polis')mhMarketVisit("));
assert.ok(engine.includes('mhMarketVisit(visible,cart?null:hero,dt,reserved)'));
const window={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  'window.test={Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhMarketVisit,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhMarketVisit,O}=window.test;
const city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
function checkSeller(id,trade,sex,heading){
  const p={id:'c'+id,key:'pattig',name:'',townsfolk:true,len:0,trade,look:{sex,props:[]}};
  const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
  mhBearingSpec(s,city,p,p.key,false);
  mhAlexPedestrian(s,p);
  s.polisPortrait=true;
  const f=new Vc(s,null,{heading});
  f.root.scale.setScalar(.45);
  const stock=f.rig.torso.userData.stock;
  assert.equal(stock.name,'market-'+trade);
  const mesh=stock.children[0];
  const q={it:f,p,slot:{x:407,z:287},route:{heading}};
  const hero={x:0,z:0};
  const place=(u,v)=>{hero.x=407+Math.sin(heading)*v+Math.cos(heading)*u;
    hero.z=287+Math.cos(heading)*v-Math.sin(heading)*u};
  if(trade==='papyrus')assert.ok(mesh.geometry.attributes.position.count<=840);
  let error=0;
  function checkGrip(){
    for(const arm of f.rig.arms){
      const d=arm.side,glass=trade==='glass';
      const x=glass?(d<0?.065:.031):.116;
      const y=trade==='papyrus'?.08:trade==='fish'?.031:glass?(d<0?.036:.098):.068;
      const palm=new O(0,-.193,0).applyMatrix4(arm.elbow.matrixWorld);
      const hold=new O(d*x,y,0).applyMatrix4(stock.matrixWorld);
      error=Math.max(error,hold.distanceTo(palm));
    }
  }
  for(const hz of [10,30,60]){
    const dt=1/hz;
    for(let i=0;i<=hz*7;i++){
      const t=i*dt;
      place(t<1?t-.5:t<3?.34:t<4?.34-.68*(t-3):-.34,t<5?1:-1);
      mhMarketVisit([q],hero,dt);
      f.update(dt,t);f.root.updateMatrixWorld(true);
      assert.equal(stock.children[0],mesh);
      if(i===hz/2)assert.ok(f.marketLook>.8);
      if(t<1.32)assert.equal(f.marketBlend,0);
      if(i===hz*3||i===Math.round(hz*4.8)){
        assert.equal(f.marketBlend,1);
        assert.ok(stock.position.y>.6);
        const side=t<4?1:-1;
        assert.ok(side*f.rig.head.rotation.y>.15);
        assert.ok(side*stock.rotation.y>.13);
      }
      if(i===hz*7)assert.equal(f.marketBlend,0);
      checkGrip();
    }
  }
  assert.ok(error<1e-6,'lost grip '+id+' '+trade+' '+error);
  const peer={...q,it:{root:{visible:true}},slot:{x:407+.24*Math.cos(heading),z:287-.24*Math.sin(heading)}};
  place(.20,1);
  for(let i=0;i<20;i++)mhMarketVisit([q,peer],hero,.1);
  assert.equal(peer.it.marketBlend,1);
  assert.equal(f.marketBlend,0);
  for(let i=0;i<20;i++)mhMarketVisit([peer],null,.1);
  assert.equal(peer.it.marketBlend,0);
  peer.it.root.visible=false;
  for(let i=0;i<20;i++)mhMarketVisit([peer],hero,.1);
  assert.equal(peer.it.marketBlend,0);
  // Obstacles use the same footprint records as the walk solver.
  q.slot.radius=hero.radius=.218*.45;
  const middle={radius:.0981},people=[hero,q.slot,middle];
  function block(u,v){
    middle.x=q.slot.x+Math.sin(heading)*v+Math.cos(heading)*u;
    middle.z=q.slot.z+Math.cos(heading)*v-Math.sin(heading)*u;
  }
  if(trade==='fruit'){
    assert.equal(stock.children.length,1);
    const xyz=mesh.geometry.attributes.position;
    assert.ok(xyz.count<=1584*3);
    for(let i=0;i<xyz.count;i++){
      assert.ok(Math.hypot(xyz.getX(i),xyz.getZ(i))<.102);
      assert.ok(xyz.getY(i)>=0&&xyz.getY(i)<.114);
    }
  }
  place(0,1.24);
  for(const hz of [10,30,60]){
    function hold(seconds){
      for(let i=0;i<Math.round(seconds*hz);i++){
        mhMarketVisit([q],hero,1/hz,people);
        f.update(1/hz,i/hz);f.root.updateMatrixWorld(true);
        checkGrip();
      }
    }
    block(0,.78);hold(2);
    assert.ok(f.marketBlocked&&!f.marketFocus&&!f.marketShowing);
    assert.equal(f.marketBlend,0);
    assert.ok(Math.abs(stock.position.y*f.root.scale.x*s.height-.18875)<.00001);
    block(.3,.78);hold(.3);
    assert.equal(f.marketBlend,0);
    hold(1.5);
    assert.equal(f.marketBlend,1);
    // A wheel at this offset blocks the display, a walker does not.
    block(.17,.78);hold(.2);
    assert.equal(f.marketBlend,1);
    middle.radius=.19;hold(1.6);
    assert.equal(f.marketBlend,0);
    block(0,1.6);hold(2);
    assert.equal(f.marketBlend,1);
    block(0,-.35);hold(.5);
    assert.ok(f.marketFocus);
    middle.radius=.0981;
    place(0,-1);hold(1.5);place(0,1.24);
  }
  assert.ok(error<1e-6,'lost grip while interrupted '+id+' '+trade+' '+error);
  f.dispose();
}
checkSeller(10424,'jars','m',-Math.PI/2);
checkSeller(10426,'cloth','m',-Math.PI/2);
checkSeller(10428,'fish','f',Math.PI/2);
checkSeller(10461,'glass','m',-Math.PI);
checkSeller(10462,'cloth','f',0);
checkSeller(10485,'papyrus','m',Math.PI/2);
checkSeller(10488,'glass','f',Math.PI/2);
checkSeller(10501,'fish','m',Math.PI/2);
checkSeller(10512,'jars','f',Math.PI/2);
checkSeller(10518,'baskets','m',Math.PI/2);
checkSeller(10524,'glass','f',Math.PI/2);
checkSeller(10754,'fruit','m',-Math.PI);
checkSeller(10755,'jars','f',0);
checkSeller(10757,'papyrus','m',-Math.PI);
checkSeller(10758,'jars','m',0);
checkSeller(10760,'papyrus','f',0);
console.log('Market: 16 sellers, occlusion, resumption, glance, pause, sidestep, disengage and two-hand grip at 10/30/60 Hz OK');
