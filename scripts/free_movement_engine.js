// Upward surfaces around the traveller, read from the drawn geometry. Used
// for roofs and wall tops only; the walkable floor keeps the original grid.
const mhRoofs={key:'',x0:0,z0:0,n:0,res:.16,data:null};
function mhRoofBuild(cx,cz){
  const s=It?.fieldFigureScale||1,m=mhRoofs,res=m.res=s<.6?.09:.14,n=m.n=220;
  m.key=$t;m.x0=cx-n*res/2;m.z0=cz-n*res/2;
  const data=m.data&&m.data.length===n*n?m.data:(m.data=new Float32Array(n*n));data.fill(-1e9);
  if(!jt)return;
  const x1=m.x0+n*res,z1=m.z0+n*res,box=new Vn;
  jt.group.updateMatrixWorld(true);
  jt.group.traverseVisible(o=>{
    if(!o.isMesh||o.isInstancedMesh||o.name==='terrain'||o.material?.transparent||o.material===h.water)return;
    const g=o.geometry,P=g?.attributes?.position;if(!P)return;
    if(!g.boundingBox)g.computeBoundingBox();
    box.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
    if(box.max.x<m.x0||box.min.x>x1||box.max.z<m.z0||box.min.z>z1)return;
    const e=o.matrixWorld.elements,I=g.index,count=I?I.count:P.count;
    const flat=e[1]===0&&e[2]===0&&e[4]===0&&e[6]===0&&e[8]===0&&e[9]===0;
    const at=i=>{
      const a=P.getX(i),b=P.getY(i),c=P.getZ(i);
      return flat?[a*e[0]+e[12],b*e[5]+e[13],c*e[10]+e[14]]:
        [a*e[0]+b*e[4]+c*e[8]+e[12],a*e[1]+b*e[5]+c*e[9]+e[13],a*e[2]+b*e[6]+c*e[10]+e[14]];
    };
    // Reject by raw x/z before transforming the remaining corners.
    const arr=!P.isInterleavedBufferAttribute&&!P.normalized&&flat?P.array:null,step=P.itemSize;
    const lx=(m.x0-e[12])/e[0],hx=(x1-e[12])/e[0],lz=(m.z0-e[14])/e[10],hz=(z1-e[14])/e[10];
    for(let k=0;k+2<count;k+=3){
      const i=I?I.getX(k):k,j=I?I.getX(k+1):k+1,l=I?I.getX(k+2):k+2;
      if(arr){
        const a=arr[i*step],b=arr[j*step],c=arr[l*step];
        if(a<lx&&b<lx&&c<lx||a>hx&&b>hx&&c>hx)continue;
        const u=arr[i*step+2],v=arr[j*step+2],w=arr[l*step+2];
        if(u<lz&&v<lz&&w<lz||u>hz&&v>hz&&w>hz)continue;
      }
      const A=at(i),B=at(j),C3=at(l);
      const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C3[0]-A[0],vy=C3[1]-A[1],vz=C3[2]-A[2];
      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,len=Math.hypot(nx,ny,nz);
      if(!len||Math.abs(ny)<.62*len)continue;
      const c0=Math.max(0,Math.ceil((Math.min(A[0],B[0],C3[0])-m.x0)/res-.5)),c1=Math.min(n-1,Math.floor((Math.max(A[0],B[0],C3[0])-m.x0)/res-.5));
      const r0=Math.max(0,Math.ceil((Math.min(A[2],B[2],C3[2])-m.z0)/res-.5)),r1=Math.min(n-1,Math.floor((Math.max(A[2],B[2],C3[2])-m.z0)/res-.5));
      for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
        const x=m.x0+(c+.5)*res-A[0],z=m.z0+(r+.5)*res-A[2];
        const p=(x*vz-z*vx)/-ny,q=(ux*z-uz*x)/-ny;
        if(p<-1e-4||q<-1e-4||p+q>1.0001)continue;
        const y=A[1]+p*uy+q*vy,t=r*n+c;if(y>data[t])data[t]=y;
      }
    }
  });
}
function mhRoofAt(x,z){
  const m=mhRoofs,w=m.n*m.res;
  if(!jt)return null;
  if(m.key!==$t||!m.data||x<m.x0+w*.12||z<m.z0+w*.12||x>m.x0+w*.88||z>m.z0+w*.88)mhRoofBuild(Q.x,Q.z);
  const c=Math.floor((x-m.x0)/m.res),r=Math.floor((z-m.z0)/m.res);
  if(c<0||r<0||c>=m.n||r>=m.n)return null;
  const y=m.data[r*m.n+c];return y>-1e8?y:null;
}

// Whole-body poses for the traveller. Angles are blended over the standing
// and talking poses, so conversation gestures return when he stops.
// Fixed contact in world coordinates. The elbow points outwards and
// down, so it can fold behind the shoulder during the pull.
function mhGrip(fig,arm,f,k){
  const o=fig.rig,side=arm.side;
  const ik=fig.grip||(fig.grip={to:new O(),axis:new O(),elbow:new O(),lower:new O(),
    down:new O(0,-1,0),q:fig.root.quaternion.clone(),b:fig.root.quaternion.clone()});
  const {to,axis,elbow,lower,down,q,b}=ik;
  const cs=Math.cos(f.heading),sn=Math.sin(f.heading),s=fig.root.scale.x*fig.spec.height;
  to.set(f.lipX+s*(side*.126*cs+.021*sn),f.lipY+.013*s,f.lipZ+s*(.021*cs-side*.126*sn));
  o.torso.worldToLocal(to).sub(arm.shoulder.position);
  const len=to.length(),d=yt(len,.028,.3748);
  if(len<.001)return;
  axis.copy(to).normalize();
  elbow.set(.72*side,-.46,-.74);
  elbow.addScaledVector(axis,-elbow.dot(axis)).normalize();
  const a=.182,r=.193,h=(a*a+d*d-r*r)/(2*d);
  elbow.multiplyScalar(Math.sqrt(Math.max(0,a*a-h*h))).addScaledVector(axis,h);
  lower.copy(axis).multiplyScalar(d).sub(elbow).normalize();
  q.setFromUnitVectors(down,elbow.normalize());
  lower.applyQuaternion(b.copy(q).invert());
  b.setFromUnitVectors(down,lower);
  arm.shoulder.quaternion.slerp(q,k);
  arm.elbow.quaternion.slerp(b,k);
}
const mhBody={phase:0,run:0,go:0,air:0,climb:0,crouch:0,lean:0,heading:0};
function mhFreePose(fig,f,dt){
  const o=fig?.rig;if(!o||!f)return;
  const b=mhBody,s=It?.fieldFigureScale||1,v=f.speed/s;
  const near=(k,to,rate)=>{b[k]+=(to-b[k])*(1-Math.exp(-dt*rate))};
  const climbing=f.mode==='climb',air=f.mode==='air'||f.mode==='vault'||f.mode==='leap'||f.mode==='drop';
  // Phase is defined by the trajectory. No stale reach on the perch frame.
  b.climb=climbing?mhStep(0,.095,f.u)*(1-mhStep(.835,1,f.u)):0;
  near('air',air?1:0,air?20:13);
  for(const m of o.arms){
    const roll=m.elbow.userData.handRoll;
    if(roll)roll.visible=!(climbing&&f.u>.065&&f.u<.91);
    if(m.wasGripping){
      m.elbow.rotation.set(m.elbow.rotation.x,0,0,'XYZ');
      m.shoulder.rotation.y=0;m.wasGripping=false;
    }
  }
  const onFoot=!climbing&&!air;
  near('go',onFoot?yt(v/.66,0,1):0,12);near('run',onFoot?mhStep(.94,2.45,v):0,8);
  const hit=f.land<.32?Math.sin(Math.PI*Math.min(1,f.land/.32)):0;
  near('crouch',hit*(.35+.65*f.hard),30);
  const turn=Math.atan2(Math.sin(f.heading-b.heading),Math.cos(f.heading-b.heading));b.heading=f.heading;
  near('lean',dt>0?yt(turn/dt*.045,-.24,.24)*b.go:0,7);
  const r=b.run,mix=(x,y,k)=>x+(y-x)*k;
  const long=fig.spec.len!=='knee',robe=long?.62:1;
  const put=(j,ax,to,k)=>{j.rotation[ax]=mix(j.rotation[ax],to,k)};
  const g=b.go*(1-b.air)*(1-b.climb);
  // Vc has already advanced the feet once. Reuse its phase, and blend
  // out the grounded pose before the existing vault and climb layers.
  const cs=Math.cos((fig.stepPhase||0)*Math.PI*2);
  if(g>.002){
    put(o.torso,'x',mix(.047,.215,r),g);
    put(o.skirt,'x',mix(-.032,.045,r),g);
    o.skirt.scale.z=mix(o.skirt.scale.z,1+Math.abs(cs)*mix(.18,long?.49:.36,r),g);
    put(o.head,'x',-mix(.02,.14,r),g*.8);
  }
  for(const l of o.legs){
    const foot=l.knee.userData.ankle;
    if(foot)put(foot,'x',.15*b.air,b.air+b.climb-b.air*b.climb);
  }
  if(b.air>.002){
    const k=b.air*(1-b.climb),up=f.mode==='vault'?1:yt(.5+f.vz/(6*s),0,1);
    for(const l of o.legs){
      const lead=l.side>0;
      put(l.hip,'x',(lead?-mix(.55,1.15,up):mix(.05,.42,up))*robe,k);put(l.knee,'x',lead?mix(.5,1.35,up):mix(.35,.85,up),k);
    }
    for(const m of o.arms){
      if(f.mode==='vault'&&m.side>0){put(m.shoulder,'x',-1.05,k);put(m.elbow,'x',-.15,k)}
      else{put(m.shoulder,'x',m.side>0?-.75:.55,k);put(m.elbow,'x',-.65,k)}
      put(m.shoulder,'z',m.side*mix(.62,.38,up),k);
    }
    put(o.torso,'x',f.mode==='vault'?.42:.14,k);
    o.skirt.scale.z=mix(o.skirt.scale.z,1.42,k);
  }
  if(b.crouch>.002&&onFoot){
    // Compress at the knees while preserving the supporting ankle.
    const k=b.crouch,drop=.122*k;
    o.body.position.y-=drop;
    for(const l of o.legs){
      const p=l.hip.rotation.x,j=p+l.knee.rotation.x,r=l.hip.rotation.z;
      const h=.241*Math.cos(p)+.239*Math.cos(j);
      mhAnkle(l,h*Math.cos(r)-drop,-.241*Math.sin(p)-.239*Math.sin(j),h*Math.sin(r));
    }
    o.torso.rotation.x+=.31*k;
    o.head.rotation.x-=.17*k;
  }
  fig.root.rotation.z=0;
  o.torso.rotation.z-=b.lean*(1-b.climb);
  o.head.rotation.z+=.58*b.lean*(1-b.climb);
  if(climbing){
    const k=b.climb,u=f.u,high=mhStep(.43,1.03,f.rise);
    const brace=mhStep(.01,.105,u)*(1-mhStep(.105,.24,u));
    const pull=mhStep(.24,.59,u)*(1-mhStep(.59,.94,u));
    const shift=mhStep(.45,.73,u)*(1-mhStep(.735,.98,u));
    const size=fig.root.scale.x*fig.spec.height;
    const reach=((f.lipX-fig.pos.x)*Math.sin(f.heading)+(f.lipZ-fig.pos.z)*Math.cos(f.heading))/size;
    const rise=(f.lipY-fig.pos.y)/size;
    const height=.514-.093*brace-.064*pull-.058*shift;
    o.body.position.y=mix(o.body.position.y,height,k);
    o.body.position.x=mix(o.body.position.x,.034*shift,k);
    put(o.torso,'x',.085+.20*brace+.51*pull+.43*(1-high)*(1-mhStep(.51,.89,u)),k);
    put(o.torso,'y',-.085*shift,k);
    put(o.torso,'z',-.064*shift,k);
    put(o.head,'x',-.31*high*(1-pull)+.102*pull,k);
    put(o.head,'y',.072*shift,k);
    o.skirt.scale.z=mix(o.skirt.scale.z,1.12+.33*pull,k);
    put(o.skirt,'x',-.21*pull,k);
    for(const l of o.legs){
      if(l.support)l.support.live=false;
      const lead=l.side>0;
      const tuck=mhStep(lead?.21:.38,lead?.53:.71,u);
      const step=mhStep(lead?.505:.695,lead?.685:.88,u);
      const cross=mhStep(.79,.96,u);
      const up=(lead?.254:.153)*tuck*(1-step);
      const lift=mix(up,(Math.max(0,rise)+.042*(1-step)),step);
      const z=mix((lead?.114:-.128)*tuck,mix(reach+(lead?.115:.052),lead?.034:-.034,cross),step);
      const x=l.hip.rotation.x,y=l.knee.rotation.x,r=l.hip.rotation.z;
      mhAnkle(l,Math.max(.025,height-.04-lift),z,-.034*shift,(lead?.18:.46)*tuck*(1-step));
      put(l.hip,'x',x,1-k);put(l.hip,'z',r,1-k);put(l.knee,'x',y,1-k);
      const foot=l.knee.userData.ankle;
      if(foot)foot.rotation.x=-l.hip.rotation.x-l.knee.rotation.x+k*(lead?.18:.46)*tuck*(1-step);
    }
    for(const m of o.arms){
      const a=m.side>0?0:.035;
      const grip=mhStep(.085+a,.29+a,u)*(1-mhStep(.53+a,.716+a,u));
      put(m.shoulder,'x',.31*brace-.45*shift,k);
      put(m.shoulder,'z',m.side*(.14+.33*shift),k);
      put(m.elbow,'x',-.39-.37*shift,k);
      if(grip>.0001){mhGrip(fig,m,f,grip);m.wasGripping=true}
    }
  }
}
// Mouse, stick and touch look share one path, without the drag inertia.
function mhLook(dx,dy){
  C.yawT+=dx;
  if(C.walk)C.pitchT=yt(C.pitchT+dy,-.40,1.02);
  C.lookFast=De;
}
