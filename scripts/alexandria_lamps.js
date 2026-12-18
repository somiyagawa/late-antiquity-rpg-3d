// A few nearby flames supply the actual point lights. Fade them at the
// edge of their range and leave distant stalls with a small luminous wick.
const lamps=[],lights=Array.from({length:3},()=>{
  const lamp=new Zs(0xffa046,0,2.64,1.65);
  lamp.visible=false;root.add(lamp);return lamp;
});
const flameMat=new on({color:0xffd080,emissive:0xff892a,emissiveIntensity:3.8,side:oi});
resources.push(flameMat);
function lampAt(prop){
  const m=mhRegMesh(),wick=mhRegMesh();
  const ring=(y,h,r,s,c)=>m.seg([0,y,0],[0,y+h,0],r,s,c,0,0,10);
  ring(0,.066,.078,.143,wood);ring(.066,.033,.144,.091,brass);
  ring(.099,.03,.092,.065,rim);
  for(const a of [0,2.094,4.188]){
    m.seg([Math.cos(a)*.135,.076,Math.sin(a)*.135],[0,.44,0],.005,.005,rim,0,0,4);
  }
  ring(.44,.66,.007,.007,rim);
  wick.seg([0,.12,0],[0,.17,0],.025,.042,brass,0,0,6);
  wick.seg([0,.17,0],[.018,.286,0],.042,.003,brass,0,0,6);
  const bowl=mesh(prop,m.geo());bowl.position.set(1.25,1.73,.703);
  const flame=mesh(bowl,wick.geo(),flameMat,false);
  const pos=new O(1.25,1.92,.703).multiplyScalar(.242).applyQuaternion(prop.quaternion).add(prop.position);
  lamps.push({flame,pos});
}
function illuminate(v,time){
  const night=constantsNight();
  const near=[];
  for(const lamp of lamps){
    const dist=Math.hypot(lamp.pos.x-v.x,lamp.pos.z-v.y);
    lamp.flame.visible=night>.01&&dist<23;
    if(!lamp.flame.visible)continue;
    lamp.flame.scale.y=.98+.11*Math.sin(time*9+lamp.pos.x);
    if(dist<6)near.push({dist,lamp});
  }
  near.sort((a,b)=>a.dist-b.dist);
  lights.forEach((light,i)=>{
    const slot=near[i];light.visible=!!slot;
    if(!slot)return;
    light.position.copy(slot.lamp.pos);
    light.intensity=.68*night*Math.min(1,6-slot.dist)*(.94+.06*Math.sin(time*9+slot.lamp.pos.x));
  });
}
function constantsNight(){return Math.min(1,Math.max(0,(c.uNight.value-.008)*2.4));}
