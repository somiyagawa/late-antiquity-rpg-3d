// Exercise the actual articulated figures in the city at field scale.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,p),'utf8');
const engine=read('../public/assets/modules/mihr3d-engine.js');
assert.ok(engine.includes(read('alexandria_stride.js')));
const window={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  'window.test={Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O}=window.test;
const city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
function check(hz,id,item,sex,len,heading){
  const p={id:'c'+id,key:'pattig',name:'',townsfolk:true,len:10,x0:407,z0:278,
    look:{sex,props:item?[item]:[]}};
  const original=JSON.stringify(p);
  const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
  mhBearingSpec(s,city,p,p.key,false);
  s.len=len;
  mhAlexPedestrian(s,p);
  s.polisPortrait=true;
  const f=new Vc(s,null,{heading}),w=s.alexWalk;
  assert.ok(w.streetWalker);
  f.root.scale.setScalar(.45);
  w.phase=0;
  const planted=[];
  let tip=0,heel=0,high=0;
  for(let i=0;i<hz;i++){
    const t=i/hz,d=t*2*w.step*.45*s.height;
    f.setPosition(d*Math.sin(heading),0,d*Math.cos(heading));
    f.update(1/hz,t);
    f.root.updateMatrixWorld(true);
    for(const leg of f.rig.legs){
      const foot=leg.knee.userData.ankle;
      const at=z=>new O(0,-.04,z).applyMatrix4(foot.matrixWorld);
      const toe=at(.122),back=at(-.038),u=(t+(leg.side<0?.5:0))%1;
      assert.ok(Math.min(toe.y,back.y)>-1e-6);
      // The actual shoe or bare foot differs slightly from the nominal
      // sandal pivot. Check the mesh in addition to the two contact probes.
      const vertices=foot.children[0].geometry.attributes.position;
      const m=foot.matrixWorld.elements;
      let floor=Infinity;
      for(let j=0;j<vertices.count;j++){
        floor=Math.min(floor,m[1]*vertices.getX(j)+m[5]*vertices.getY(j)+m[9]*vertices.getZ(j)+m[13]);
      }
      assert.ok(floor>-.001 && (u>=.5||floor<.001));
      if(u<.5){
        if(!planted[leg.side])planted[leg.side]=toe;
        assert.ok(toe.distanceTo(planted[leg.side])<1e-6,'slipping '+id+' @ '+t);
        assert.ok(Math.max(toe.y,back.y)<1e-6,'floating '+id+' @ '+t);
      }else{
        tip=Math.max(tip,back.y-toe.y);
        heel=Math.max(heel,toe.y-back.y);
        high=Math.max(high,Math.min(toe.y,back.y));
      }
    }
    if(item==='basket'||item==='jar'){
      const grip=f.rig.arms[1].elbow.userData.grip;
      assert.ok(new O(0,1,0).transformDirection(grip.matrixWorld).y>.997);
    }
    if(item==='staff'){
      const tip=new O(0,-.92,.03).applyMatrix4(f.rig.arms[0].elbow.matrixWorld);
      assert.ok(tip.y>0,'staff through the street');
    }
    if(item==='sack'){
      const arm=f.rig.arms[0],palm=new O(0,-.205,0).applyMatrix4(arm.elbow.matrixWorld);
      const tie=new O(arm.shoulder.position.x-.01,.348,.152).applyMatrix4(f.rig.torso.matrixWorld);
      assert.ok(palm.distanceTo(tie)<.03*.45*s.height);
    }
  }
  assert.ok(tip>.009&&heel>.003&&high>.008);
  assert.equal(JSON.stringify(p),original);
  f.dispose();
}
for(const hz of [10,30,60]){
  check(hz,5842,'basket','f','ankle',Math.PI/2);
  check(hz,4464,'jar','m','mid',Math.PI);
  check(hz,4377,'sack','m','knee',-Math.PI/2);
  check(hz,4081,null,'m','knee',0);
  check(hz,9120,'staff','m','ankle',.87);
}
console.log('Alexandria walkers: planted feet in three axes, toe-off, heel strike and grip at 10/30/60 Hz OK');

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
  let low=Infinity,high=0,error=0;
  for(let i=0;i<260;i++){
    f.update(.05,i*.05);
    f.root.updateMatrixWorld(true);
    assert.equal(stock.children[0],mesh);
    const base=new O().applyMatrix4(stock.matrixWorld).y;
    low=Math.min(low,base);
    high=Math.max(high,base);
    for(const arm of f.rig.arms){
      const d=arm.side,glass=trade==='glass';
      const x=glass?(d<0?.065:.031):trade==='jars'?.1015*(s.seed&8?1:18/19)+.014:.116;
      const y=trade==='cloth'?.131:trade==='papyrus'?.08:trade==='fish'?.031:glass?(d<0?.036:.098):.068;
      const palm=new O(0,-.193,0).applyMatrix4(arm.elbow.matrixWorld);
      const hold=new O(d*(trade==='cloth'?.104+.012/stock.scale.x:x),y,0).applyMatrix4(stock.matrixWorld);
      error=Math.max(error,hold.distanceTo(palm));
    }
  }
  assert.ok(Math.abs(low-.18875)<1e-6 && high>low+.02,'missed counter '+id);
  assert.ok(error<1e-6,'lost grip '+id+' '+trade);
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
console.log('Alexandria sellers: counter height, lift and two handholds on all 16 figures OK');
