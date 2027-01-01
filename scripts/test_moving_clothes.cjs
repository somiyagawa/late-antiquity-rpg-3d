const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const a=fs.readFileSync(require('node:path').join(__dirname,'../public/assets/modules/mihr3d-engine.js'),'utf8').replace('window.Mihr3D={','window.test={mhAnimalParts,mhAnimalPose,MH_ANIMALS,Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O,mhDressMotion,mhStep,mhAnkle};window.Mihr3D={')
const w={};
vm.runInNewContext(a,{window:w,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhAnimalParts,mhAnimalPose,MH_ANIMALS}=w.test;

const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O}=w.test;
const rigs=[['guard','mid','long'],['guard','ankle','long'],['wrap','knee','short'],['adda','ankle','elbow'],['guard','knee','short'],['alex','ankle','long'],['wrap','mid','none']];
const axes=Array.from({length:12},(_,k)=>[Math.sin(k*Math.PI/6),Math.cos(k*Math.PI/6)]);
const errors=[];
const code=fs.readFileSync(require('node:path').join(__dirname,'../public/assets/modules/game.js'),'utf8');
const start=code.indexOf('      // Gather, spring');
const travel=new Function('a','u','p','scale','clamp','let h;'+code.slice(start,code.indexOf('    }else{',start))+';return h;');
const {mhDressMotion,mhAnkle,mhStep}=w.test;
const It={fieldFigureScale:.45,id:'alexandria_polis',theme:'alexandria',grid:Array(12).fill('............')};
const pose=a.slice(a.indexOf('function mhGrip(fig,'),a.indexOf('function mhLook(dx,dy)'));
const mhFreePose=new Function('O','mhAnkle','mhStep','It','yt',pose+';return mhFreePose')(O,mhAnkle,mhStep,It,(v,a,b)=>Math.max(a,Math.min(b,v)));

for(const [kind,len,sleeve] of rigs){
 const npc=kind==='adda'?null:{id:'c4584',townsfolk:true,len:10,look:{sex:kind==='alex'?'f':'m',props:[]}};
 const city={id:'alexandria_polis',theme:'alexandria'},key=npc?'pattig':'adda';
 const s=mhDressSpec(P0(key,npc,'egypt'),city,npc,!npc);mhBearingSpec(s,city,npc,key,!npc);
 if(kind==='alex')mhAlexPedestrian(s,npc);else s.walkJoints=true;
 Object.assign(s,{len,polisPortrait:true,nearPortrait:!npc,mantle:null});
 Object.assign(s.dress,{style:kind==='wrap'?'wrap':'tunic',sleeve,foot:kind==='guard'?'boot':'sandal'});
 if(kind==='guard')s.trousers='#675432';
 const f=new Vc(s,null),o=f.rig,v=new O(),dt=1/60;
 f.root.scale.setScalar(.45);
 let z=0,ground=Infinity,feet=0;
 const limits=new Float64Array(128*12),max={shin:0,foot:0};
 for(let frame=0;frame<270;frame++){
  if(frame<150||kind==='alex')z+=dt*(kind==='alex'||frame<78?.31:2.4);
  if(frame>=150&&kind!=='alex'){
    const mode=frame<210?'climb':'air',u=((frame-150)%60)/60;
    const q={x0:0,y0:z,h0:0,rise:.45,wx:0,wy:z+.08775,x:0,y:z+.2745},p={};
    const h=travel(q,u,p,()=>.45,(x,a,b)=>Math.min(b,Math.max(a,x)));
    f.setPosition(0,h,p.y);f.update(dt,frame*dt);
    mhFreePose(f,{heading:0,vz:1.5-3*u,speed:0,mode,lipX:0,lipY:.45,lipZ:z+.18,rise:1,u,land:9,hard:0},dt);
    mhDressMotion(o);
  }else{f.setPosition(0,0,z);f.update(dt,frame*dt)}
  if(frame<24||frame%5)continue;
  f.root.updateMatrixWorld(true);
  const inv=o.skirt.matrixWorld.clone().invert(),d=o.skirt.userData.drape;
  const hem=d?.hem??(kind==='wrap'?-.36:len==='knee'?-.262:-.445);
  const p=o.skirt.children[0].geometry.attributes.position.array;
  // Slice the actual cloth triangles at .004 intervals in skirt space.
  limits.fill(0);
  for(let i=0;i<p.length;i+=9)for(let e=0;e<3;e++){
   let a=i+3*e,b=i+3*((e+1)%3);
   if(p[a+1]>p[b+1]){const tmp=b;b=a;a=tmp}
   const y=p[a+1],dy=p[b+1]-y;if(dy<1e-8)continue;
   const last=Math.min(127,Math.floor((p[b+1]-hem)*250));
   for(let j=Math.max(0,Math.ceil((y-hem)*250));j<=last;j++){
    const t=(hem+j*.004-y)/dy,x=p[a]+t*(p[b]-p[a]),zz=p[a+2]+t*(p[b+2]-p[a+2]);
    for(let k=0;k<12;k++){const q=j*12+k;limits[q]=Math.max(limits[q],x*axes[k][0]+zz*axes[k][1])}
   }
  }
  o.legs.forEach((leg,i)=>{
   const ankle=leg.knee.userData.ankle,edge=d?.edges?.[i]??hem;
   assert.ok(Number.isFinite(edge)&&ankle?.visible,kind+' ankle or hem missing');
   for(const joint of [leg.hip,leg.knee,ankle])for(const m of joint.children){
    if(!joint.visible||!m.isMesh||!m.visible)continue;
    const M=inv.clone().multiply(m.matrixWorld),pos=m.geometry.attributes.position;
    const part=joint===ankle?'foot':'shin';
    const {start,count}=m.geometry.drawRange;
    for(let j=start;j<Math.min(pos.count,start+count);j++){
     if(joint===ankle&&frame<150){feet++;ground=Math.min(ground,v.fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld).y)}
     v.fromBufferAttribute(pos,j).applyMatrix4(M);
     if(v.y<edge+.012||v.y>-.041)continue;
     const row=12*Math.round((v.y-hem)*250);
     for(let k=0;k<12;k++)max[part]=Math.max(max[part],v.x*axes[k][0]+v.z*axes[k][1]-limits[row+k]);
    }
   }
  });
 }
 f.dispose();
 assert.ok(feet&&Math.abs(ground)<.003,kind+' sole contact '+ground);
 for(const part in max)if(!(max[part]<.006))errors.push(kind+' '+len+' '+part+' '+max[part].toFixed(4));
}
assert.ok(!errors.length,errors.join(', '));
console.log('Moving hem, shins and footwear OK');
