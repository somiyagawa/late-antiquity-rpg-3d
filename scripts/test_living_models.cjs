const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const a=fs.readFileSync(require('node:path').join(__dirname,'../public/assets/modules/mihr3d-engine.js'),'utf8').replace('window.Mihr3D={','window.test={mhAnimalParts,mhAnimalPose,MH_ANIMALS,Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O};window.Mihr3D={')
const w={};
vm.runInNewContext(a,{window:w,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhAnimalParts,mhAnimalPose,MH_ANIMALS}=w.test;

for(const k in MH_ANIMALS){
 const test=(o={})=>{
  const parts=mhAnimalParts(k,o);let tri=0;
  for(const [n,{mesh:m,parent,at}] of Object.entries(parts)){
   assert.ok(!parent||parts[parent],n);
   for(const b of [m.p,m.c,m.n])assert.ok(b.every(Number.isFinite)&&m.p.length===b.length,n);
   tri+=m.p.length/9;
  }
  assert.ok(tri>0);
  const a={kind:k,phase:.14};
  for(let j=0;j<101;j++){
   if(j<61)a.walkU=j*.016;
   const pose=mhAnimalPose(a,j*.016);
   assert.ok(Object.values(pose.rot).flat().every(Number.isFinite));
  }
  return parts;
 };
 test();
 if(MH_ANIMALS[k].rest)test({rest:true});
 if(k==='donkey')test({draught:true});
 if(k==='camel')test({load:true});
 if(k==='hen')test({cock:true});
}
const k='donkey',a1={kind:k,phase:.3},parts=mhAnimalParts(k);
let pose=null,worst=0;
for(let j=0;j<600;j++){
 a1.walkU=j*.009;
 pose=mhAnimalPose(a1,j/60).rot;
 const foot=[];
 for(const key of ['foreL','foreR','hindL','hindR']){
  const y=parts[key].at[1], [,ky,kz]=parts[key+'2'].at,alpha=pose[key][0],beta=alpha+pose[key+'2'][0];
  const p = parts[key+'2'].mesh.p;
  let low=1;
  for(let k=1;k<p.length;k+=3)low=Math.min(low,y+ky*Math.cos(alpha)-kz*Math.sin(alpha)+p[k]*Math.cos(beta)-p[k+1]*Math.sin(beta));
  foot.push(low);
 }
 worst=Math.max(worst,Math.abs(Math.min(...foot)));
}
assert.ok(worst<.005,'Donkey hoof contact height '+worst);
function measure(test,i) {
 const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O}=test;
 const key=['pattig','adda','sasanian_scholar','oasis_healer','palmyra_noble','egyptian_priest','alchemist_zosimos'][i%7];
 const p={id:'c'+(5842+i),key,townsfolk:true,len:10,look:{sex:i%2?'m':'f',props:[['jar','basket','scroll','sack','staff','pole','rope','flask','sprig','lamp','broom','net'][i%12]]}};
 const city={id:'alexandria_polis',theme:'alexandria'};
 const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,i%7===1);
 mhBearingSpec(s,city,p,p.key,false);
 if(i%4===3)mhAlexPedestrian(s,p);
 s.nearPortrait=i%2===0;
 s.polisPortrait=i%5!==0;
 s.dress.sleeve=['long','elbow','short','none'][i%4];
 if(i%8===2)s.dress.style='wrap';
 const f=new Vc(s,null);
 f.root.scale.setScalar(.45);
 f.setPosition(0,0,0);f.update(.03,.03);f.root.updateMatrixWorld(true);
 const face=f.rig.head.children[0].geometry.attributes;
 const rest=face.position.array.slice(),base=face.color.array.slice();
 assert.ok(face.mhAct?.normalized&&face.mhAct.itemSize===4);
 const packet=face.mhAct.array;let peak=0;
 for(let tick=1;tick<=12;tick++){
   f.rig.head.userData.speak(1+tick/20,1,0,true,.25,-.17);
   peak=Math.max(peak,packet[2]);
 }
 assert.ok(peak>0&&packet[0]>0&&packet[1]<0);
 f.rig.head.userData.speak(1.85,0,0,false,0,0);
 assert.ok(packet.every(v=>v===0));
 assert.ok(face.position.array.every((v,k)=>v===rest[k]));
 assert.ok(face.color.array.every((v,k)=>v===base[k]));
 let t=0;
 for(const m of f.rig.meshes){
   const a=m.geometry.attributes;
   assert(a.position.array.every(Number.isFinite));
   assert(a.normal.array.every(Number.isFinite));
   assert(a.color.array.every(Number.isFinite));
   assert(a.color.array.every(k=>k>=0));
   t+=a.position.array.length/9;
 }
 let n=f.rig.meshes.length;
 const elbow=new O(0,-.205,.03).applyMatrix4(f.rig.arms[0].elbow.matrixWorld);
 f.dispose();return {t,n,x:elbow.x,y:elbow.y,z:elbow.z};
}
for(let i=0;i<36;i++){
 const {n,t,x,y,z}=measure(w.test,i);
 assert.ok(n&&t&&[x,y,z].every(Number.isFinite));
}
console.log('Living models ·',Object.keys(MH_ANIMALS).length,'species, 600 hoof samples and 36 clothed figures OK.');
