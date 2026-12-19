// Inside O0. Local coordinates of cart parts are metres, +z is the pole.
let polisFleet=null;
function mhTrafficRig(){
 const root=new ei(),resources=[],carts=[],rides=[],watches=[];
 Y.add(root);
 const lit=new on({vertexColors:true,roughness:.88,side:oi});
 const gold=new on({vertexColors:true,roughness:.6,side:oi,emissive:0xe59d28,emissiveIntensity:.68});
 const scarlet=new on({color:0xf15b41,side:oi,emissive:0xb32914,emissiveIntensity:.6});
 const wood=Ee('#995430'),light=Ee('#d09859'),rim=Ee('#4c3828'),brass=Ee('#edba61'),ivory=Ee('#fff5b1');
 const mesh=(parent,geo,mat=lit,shadow=true)=>{
   resources.push(geo);const m=new Gt(geo,mat);m.castShadow=shadow;m.receiveShadow=shadow;parent.add(m);return m;
 };
 function plank(a,x,y,z,w,h,d,c){
   const pts=Array.from({length:8},(_,k)=>[x+(k&1?w:-w)/2,y+(k&2?h:-h)/2,z+(k&4?d:-d)/2]);
   for(const [u,v,b,l] of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]]){
     a.tri(pts[u],pts[v],pts[b],c,0);a.tri(pts[u],pts[b],pts[l],c,0);
   }
 }
 // Optional street scenery, arranged as stage dressing at the edge of the
 // paving. Separate meshes let the camera drop small detail a block away.
 const streetDetails=[];
 function market(x,z,angle,k){
   const m=mhRegMesh(),clay=Ee('#b65732'),sand=Ee('#ecce8b'),flax=Ee('#f2dda4');
   const cloth=Ee(['#256472','#ae432a','#b47729','#734052'][k%4]);
   const seg=(a,b,r,s,c,n=8)=>m.seg(a,b,r,s,c,0,0,n);
   function jar(x,z,y,s,c){
     const ring=(h,r,u,v)=>seg([x,y+h*s,z],[x,y+u*s,z],r*s,v*s,c,10);
     ring(0,.08,.27,.21);ring(.27,.21,.47,.19);ring(.47,.19,.61,.07);ring(.61,.07,.73,.072);ring(.72,.085,.76,.09);
     seg([x,y+.36*s,z],[x,y+.4*s,z],.215*s,.213*s,sand,10);
     for(const d of [-1,1]){
       const pt=[x+d*.21*s,y+.62*s,z];
       seg([x+d*.07*s,y+.69*s,z],pt,s*.022,s*.028,c);seg(pt,[x+d*.17*s,y+.44*s,z],.028*s,.02*s,c);
     }
   }
   if(k%3!==2){
     // Cloth cut into strips with a shallow sag and a scalloped leading edge.
     for(const s of [-1,1]){
       seg([1.53*s,0,0],[1.53*s,2.96,0],.062,.044,wood);
       seg([1.53*s,2,0],[1.53*s,2.8,.81],.035,.035,light);
       seg([1.53*s,2.81,-.8],[1.53*s,2.81,.81],.043,.043,wood);
     }
     for(let i=0;i<12;i++){
       const l=-1.62+i*.27,r=l+.27,c=i%6===0||i%6===5?flax:cloth;
       const top=(u,d)=>[u,2.83-.22*(1-(u/1.62)**2)+d*.045,d];
       for(const [u,v] of [[-.82,.83],[.83,-.82]]){
         m.tri(top(l,u),top(l,v),top(r,u),c,0);m.tri(top(l,v),top(r,v),top(r,u),c,0);
       }
       const end=top(l+.135,.83);end[1]-=.24;
       m.tri(top(l,.83),end,top(r,.83),c,0);
     }
     plank(m,0,.4,.08,2.8,.78,.78,wood);plank(m,0,.85,.08,2.93,.12,.86,light);
     for(let j=-4;j<=4;j++)plank(m,j*.30,.41,.49,.026,.76,.025,light);
     for(let j=-1;j<=1;j++){
       const u=j*.85;
       if(k%3===0){jar(u,.16,.91,.93,clay);jar(u+.31,-.07,.91,.65,flax)}
       else{
         plank(m,u,.96,0,.78,.1,.62,sand);
         for(let a=0;a<4;a++)for(let b=0;b<3;b++){
           const h=u-.27+a*.18,v=-.2+b*.19,c=[Ee('#a83d25'),Ee('#77933d'),Ee('#f2a137')][j+1];
           seg([h,1,v],[h,1.09,v],.055,.086,c);seg([h,1.09,v],[h,1.17,v],.086,.015,c);
         }
       }
     }
     jar(-1.95,.13,0,1.24,clay);jar(-2.35,.25,0,.9,sand);
   }else{
     seg([0,0,0],[0,.51,0],.37,.49,clay,12);
     seg([0,.51,0],[0,.58,0],.51,.52,flax,12);
     seg([0,.57,0],[.09,3.47,0],.166,.119,light,11);
     for(let j=0;j<15;j++){
       const a=j*2.4,h=3.3+(j%4)*.09,L=1.56+(j%5)*.144,c=Ee(['#59723c','#657a37','#335c39'][j%3]);
       const at=(t,w)=>[.09+Math.cos(a)*t*L-Math.sin(a)*w,h+t*1.58-t*t*(2.3-j%4*.39)-Math.abs(w)*.5,Math.sin(a)*t*L+Math.cos(a)*w];
       for(let i=0;i<8;i++){
         const t=i/8,u=t+.125;seg(at(t,0),at(u,0),.029,.019,c);
         for(const sign of [-1,1]){
           const w=sign*(.04+.27*Math.sin(t*3.14));
           m.tri(at(t,0),at(u,w),at(u+.045,0),c,0);
         }
       }
     }
     jar(.8,.1,0,1.4,clay);jar(1.21,-.15,0,1,sand);
   }
   const prop=mesh(root,m.geo());prop.position.set(x,H(x,z),z);prop.rotation.y=angle;prop.scale.setScalar(.242);streetDetails.push(prop);
 }
 for(const [x,z,a,k] of [[432,400.48,0,2],[429,400.5,0,0],[425,403.58,2,1],[421,400.52,0,5],[416,400.51,0,4],[410,403.6,2,2],[401,400.48,0,3],[397,403.6,2,7],[446,403.61,2,8],[452,400.44,0,1],[460,403.61,2,6],[469,400.44,0,11],[476,403.57,2,4],[405.36,391,1,1],[408.69,381,-1,5],[405.39,372,1,3],[408.63,361,-1,1],[405.39,353,1,8],[408.62,342,-1,6],[405.38,327,1,10],[408.67,319,-1,2],[405.39,308,1,0],[411,289.54,2,1],[416,289.53,2,3],[420,285.45,0,11],[400,289.58,2,2],[404,285.49,0,0]]){
   if(It.grid[Math.round(z)]?.[Math.round(x)]==='.')market(x,z,a*Math.PI/2,k);
 }
 function wheel(){
   const a=mhRegMesh();
   for(const s of [-1,1]){
     const at=(i,r,x=s*.68)=>[x,Math.sin(Math.PI*i/16)*r,Math.cos(Math.PI*i/16)*r];
     for(let i=0;i<32;i++){
       a.seg(at(i,.46),at(i+1,.46),.05,.05,rim,0,0,8);
       a.seg(at(i,.43),at(i+1,.43),.028,.028,light);
       if(i%4===0)a.seg(at(i,.044),at(i,.43),.029,.021,wood);
     }
     a.seg([s*.56,0,0],[s*.78,0,0],.108,.078,brass,0,0,10);
   }
   return a.geo();
 }
 const wheelGeo=wheel();
 const parts=Object.entries(mhAnimalParts('donkey',{variant:1})).map(([name,q])=>{
   const g=new Vt();
   for(const [attr,vals] of [['position',q.mesh.p],['normal',q.mesh.n],['color',q.mesh.c]])g.setAttribute(attr,new pt(vals,3));
   g.computeBoundingSphere();resources.push(g);return {name,at:q.at,parent:q.parent,g};
 });
 function build(){
   const base=new ei(),animal=new ei(),node={},box=mhRegMesh();
   root.add(base);base.scale.setScalar(.242);base.add(animal);animal.position.z=1.85;
   for(const part of parts){
     const piece=new ei();node[part.name]=piece;piece.position.set(...part.at);mesh(piece,part.g);
   }
   for(const {name,parent} of parts)(parent?node[parent]:animal).add(node[name]);
   for(let k=0;k<8;k++)plank(box,0,.56,-.72+.2*k,1.17,.09,.192,k%2?wood:light);
   for(const s of [-1,1]){
     plank(box,s*.54,.86,0,.075,.55,1.6,wood);
     plank(box,s*.54,1.155,0,.092,.055,1.66,brass);
     box.seg([s*.53,.6,.35],[s*.38,1.02,2.27],.05,.04,light);
     box.seg([s*.22,1.52,.22],[s*.19,1.37,2.94],.013,.013,rim);
     for(const z of [-.73,0,.72])plank(box,s*.59,.85,z,.055,.61,.06,rim);
   }
   plank(box,0,.82,-.78,1.16,.48,.062,wood);plank(box,0,1.08,-.78,1.2,.045,.085,brass);
   plank(box,0,.975,.73,1.14,.78,.07,wood);plank(box,0,1.37,.73,1.18,.05,.09,brass);
   const axle=mesh(base,wheelGeo);axle.position.y=.5;mesh(base,box.geo());
   const stripe=mhRegMesh();
   plank(stripe,0,.88,-.821,1.12,.23,.04,[1,1,1]);
   for(const s of [-1,1])plank(stripe,s*.59,.94,0,.016,.22,1.55,[1,1,1]);
   const cloth=lit.clone(),panel=mesh(base,stripe.geo(),cloth);resources.push(cloth);
   return {base,node,axle,panel,kind:'donkey',phase:.51};
 }
 function pose(k,v,t,color){
   const a=carts[k]||(carts[k]=build());
   a.base.visible=true;a.base.position.set(v.x,H(v.x,v.y)+.003,v.y);a.base.rotation.y=v.h;
   a.panel.material.color.set(['#b33520','#087b78','#69489a','#d3901a'][color%4]);
   a.axle.rotation.x=v.roll/(.242*.5);a.walkU=v.roll*1.87;
   const r=mhAnimalPose(a,t);
   for(const [n,rot] of Object.entries(r.rot))if(a.node[n])a.node[n].rotation.set(...rot);
 }
 const stripe=mhRegMesh(),circle=mhRegMesh();
 for(const s of [-1,1])stripe.seg([s*.135,0,-.08],[0,0,.048],.024,.026,ivory);
 const pathGeo=stripe.geo(),arrows=Array.from({length:14},()=>mesh(root,pathGeo,gold,false));
 for(let k=0;k<48;k++){
   const at=j=>[Math.cos(j*Math.PI/24)*.76,0,Math.sin(j*Math.PI/24)*.76];
   circle.seg(at(k),at(k+1),.043,.043,brass);
 }
 const ring=mesh(root,circle.geo(),gold,false);
 const alert=mhRegMesh();plank(alert,0,.14,0,.07,.2,.07,ivory);plank(alert,0,-.02,0,.07,.07,.07,ivory);
 const alertGeo=alert.geo();
 function update(v,time){
   root.visible=!!v;rides.length=0;if(!v)return;
   for(const obj of streetDetails)obj.visible=Math.hypot(obj.position.x-v.x,obj.position.z-v.y)<42;
   for(const a of carts)if(a)a.base.visible=false;
   if(v.cart)pose(0,{x:v.x,y:v.y,h:v.heading,roll:v.motion},time,v.paint);
   v.wagons.forEach((w,k)=>{
     pose(k+1,w,time,1+k);
     const driver=tt('polis:driver'+k,'pattig',{id:'polisd'+k,townsfolk:true,look:{sex:'m',props:[]}},w.x,w.y);
     driver.setPosition(w.x,H(w.x,w.y)+.143,w.y);rides.push([driver,w.h]);
   });
   for(const w of watches)w.visible=false;
   v.guards.forEach((g,k)=>{
     const guard=tt('polis:guard'+k,'pattig',{id:'polisg'+k,townsfolk:true,look:{sex:'m',props:[]}},g.x,g.y);
     guard.setPosition(g.x,H(g.x,g.y),g.y);
     const badge=watches[k]||(watches[k]=mesh(root,alertGeo,scarlet,false));
     badge.visible=true;badge.position.set(g.x,H(g.x,g.y)+.6,g.y);
   });
   for(let k=0;k<arrows.length;k++){
     const a=arrows[k],p=v.route[k+1],n=v.route[k+2];a.visible=!!n;
     if(n){a.position.set(p.x,H(p.x,p.y)+.033,p.y);a.rotation.y=Math.atan2(n.x-p.x,n.y-p.y);a.scale.setScalar(.86+.16*Math.cos(time*5-k*.88))}
   }
   ring.visible=!!v.goal&&v.route.length<35;
   if(ring.visible)ring.position.set(v.goal.x,H(v.goal.x,v.goal.y)+.048+.018*Math.sin(time*3),v.goal.y);
 }
 // Remove the vehicle translation before the character animation samples
 // it as a footstep. The arms still need their driving pose after the update.
 function steady(fig,h){
   fig.prev.copy(fig.pos);fig.heading=fig.targetHeading=h;
   fig.blend=fig.speed=0;
 }
 function driverPose(fig,h){
   fig.root.rotation.y=h;fig.root.position.y=H(fig.pos.x,fig.pos.z)+.145;
   for(const arm of fig.rig.arms){arm.shoulder.rotation.x=-.74;arm.elbow.rotation.x=-.34}
 }
 return {update,prepare(v,gt){if(v?.cart)steady(gt,v.heading);for(const [a,b] of rides)steady(a,b)},
   seat(v,gt){if(v?.cart)driverPose(gt,v.heading);for(const [a,b] of rides)driverPose(a,b)},
   dispose(){Y.remove(root);for(const q of new Set(resources))q.dispose();lit.dispose();gold.dispose();scarlet.dispose()}};
}
