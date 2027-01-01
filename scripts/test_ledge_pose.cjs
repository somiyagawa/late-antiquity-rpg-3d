const vm=require('node:vm'),assert=require("node:assert/strict"),fs=require("node:fs");
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
const engine=read('public/assets/modules/mihr3d-engine.js'),window={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  'window.t={Vc,P0,mhDressSpec,mhBearingSpec,mhAnkle,mhStep,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {Vc,P0,mhDressSpec,mhBearingSpec,mhAnkle,mhStep,O}=window.t;
const yt=(x,a,b)=>Math.min(b,Math.max(a,x)),It={fieldFigureScale:1,id:'alexandria_polis',theme:'alexandria',grid:Array(12).fill('............')};
const pose=engine.slice(engine.indexOf('function mhGrip(fig,'),engine.indexOf('function mhLook(dx,dy)'));
const mhFreePose=new Function('O','mhAnkle','mhStep','It','yt',pose+';return mhFreePose')(O,mhAnkle,mhStep,It,yt);
const pl=mhDressSpec(P0('adda',null,'egypt'),It,null,true);mhBearingSpec(pl,It,null,'adda',true);pl.nearPortrait=pl.walkJoints=true;
const f=new Vc(pl,null,{heading:0});
const code=read('public/assets/modules/game.js'),src=code.slice(code.indexOf('      // Gather, spring'),code.indexOf('    }else{',code.indexOf('      // Gather, spring')));
const travel=new Function('a','u','p','scale','clamp','let h;'+src+';return h;');
let peak=0,maxSlip=0,frames=0,contact=0;
for(const s of [.45,1])for(const hz of [10,30,60,120])for(const r of [.41,.84,1.04,1.4]){
 It.fieldFigureScale=s;f.root.scale.setScalar(s);
 const a={x0:0,y0:0,h0:0,rise:r*s,wx:0,wy:.195*s,x:0,y:.61*s};
 const p={};let last=0;
 for(let j=0;j<=hz+2;j++){
  const u=Math.min(1,j/hz),h=travel(a,u,p,()=>s,yt);
  assert.ok(h>=last-1e-7&&h<=r*s+1e-7);last=h;
  f.setPosition(0,h,p.y);f.update(1/hz,j/hz);
  mhFreePose(f,{heading:0,vz:0,speed:0,mode:j<hz?'climb':'perch',lipX:0,lipY:r*s,lipZ:.4*s,rise:r,u:j<hz?u:0,land:9,hard:0},1/hz);
  f.root.updateMatrixWorld(true);
  for(const m of f.rig.arms){
   const hand=new O(0,-.193,0).applyMatrix4(m.elbow.matrixWorld);
   const goal=new O(m.side*.126*s*pl.height,s*(r+.013*pl.height),s*(.4+.021*pl.height));
   const err=hand.distanceTo(goal)/s;
   assert.ok(Number.isFinite(err),'non-finite hand');
   if(u>=.34&&u<=.51){
    maxSlip=Math.max(maxSlip,err);
    if(err<.005)contact++;
    frames++;
   }
  }
  if(j>=hz)assert.ok(Math.abs(f.rig.arms[1].shoulder.rotation.x)<.95,'reach reset');
 }
 assert.ok(Math.abs(last-r*s)<1e-6);
}
assert.equal(contact,frames,'lost grip');assert.ok(maxSlip<.001);console.log({frames,contact,maxSlip});
f.dispose();
