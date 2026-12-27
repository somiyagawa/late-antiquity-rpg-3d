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
const mhBody={phase:0,run:0,go:0,air:0,climb:0,crouch:0,lean:0,heading:0};
function mhFreePose(fig,f,dt){
  const o=fig?.rig;if(!o||!f)return;
  const b=mhBody,s=It?.fieldFigureScale||1,v=f.speed/s;
  const near=(k,to,rate)=>{b[k]+=(to-b[k])*(1-Math.exp(-dt*rate))};
  const climbing=f.mode==='climb',air=f.mode==='air'||f.mode==='vault'||f.mode==='leap'||f.mode==='drop';
  near('climb',climbing?1:0,16);near('air',air?1:0,air?20:13);
  const onFoot=!climbing&&!air;
  near('go',onFoot?yt(v/1.1,0,1):0,12);near('run',onFoot?yt((v-2.4)/2.6,0,1):0,8);
  const hit=f.land<.32?Math.sin(Math.PI*Math.min(1,f.land/.32)):0;
  near('crouch',hit*(.35+.65*f.hard),30);
  const turn=Math.atan2(Math.sin(f.heading-b.heading),Math.cos(f.heading-b.heading));b.heading=f.heading;
  near('lean',dt>0?yt(turn/dt*.045,-.24,.24)*b.go:0,7);
  // Distance per full cycle grows with speed: feet do not patter at a run.
  if(!climbing)b.phase=(b.phase+f.speed*dt/(s*(1.02+.26*Math.min(v,9))))%1;
  const a=b.phase*Math.PI*2,sn=Math.sin(a),cs=Math.cos(a),r=b.run,mix=(x,y,k)=>x+(y-x)*k;
  const long=fig.spec.len!=='knee',robe=long?.62:1,swing=mix(.40,long?.68:.86,r);
  const put=(j,ax,to,k)=>{j.rotation[ax]=mix(j.rotation[ax],to,k)};
  const g=b.go*(1-b.air)*(1-b.climb);
  if(g>.002){
    for(const l of o.legs){
      const fwd=sn*l.side,rise=Math.max(0,cs*l.side);
      put(l.hip,'x',-(fwd*swing+mix(.05,.20,r)),g);
      put(l.knee,'x',mix(.10,.26,r)+rise*mix(.72,long?1.12:1.42,r)+Math.max(0,-fwd)*mix(.05,.3,r),g);
    }
    for(const m of o.arms){
      if(m.side<0&&fig.spec.props?.includes('staff'))continue;
      const back=sn*m.side;
      put(m.shoulder,'x',back*mix(.38,.74,r)+mix(0,.10,r),g*mix(.75,.96,r));
      put(m.elbow,'x',-mix(.28,1.38,r)-Math.max(0,-back)*.22,g*mix(.7,.95,r));
      put(m.shoulder,'z',m.side*mix(.09,.17,r),g*.8);
    }
    o.body.position.y=mix(o.body.position.y,.52+Math.abs(cs)*mix(.014,.046,r)-mix(.012,.030,r),g);
    put(o.torso,'x',mix(.05,.25,r),g);put(o.torso,'y',-sn*mix(.06,.15,r),g);
    put(o.body,'y',sn*mix(.05,.10,r),g);
    put(o.skirt,'x',mix(-.03,.06,r),g);
    o.skirt.scale.z=mix(o.skirt.scale.z,1+Math.abs(sn)*mix(.22,long?.72:.4,r),g);
    put(o.head,'x',-mix(.02,.17,r),g*.8);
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
  if(b.climb>.002){
    const k=b.climb,c=f.u*Math.max(2,f.rise||2)*Math.PI*1.4,top=yt((f.u-.78)/.16,0,1);
    for(const l of o.legs){
      const w=.5+.5*Math.sin(c+(l.side>0?0:Math.PI));
      put(l.hip,'x',mix(-.35-.95*w,-1.25,top),k);put(l.knee,'x',mix(.65+.95*w,1.5,top),k);
    }
    for(const m of o.arms){
      const w=.5+.5*Math.sin(c+(m.side>0?Math.PI:0));
      put(m.shoulder,'x',mix(-2.05-.75*w,-.85,top),k);put(m.elbow,'x',mix(-.95+.75*w,-.35,top),k);put(m.shoulder,'z',m.side*.16,k);
    }
    put(o.torso,'x',mix(.06,.5,top),k);put(o.head,'x',-.42*(1-top),k);
    o.skirt.scale.z=mix(o.skirt.scale.z,1.3,k);
  }
  if(b.crouch>.002){
    const k=b.crouch;
    o.body.position.y-=.15*k;
    for(const l of o.legs){l.hip.rotation.x-=.62*robe*k;l.knee.rotation.x+=1.18*robe*k}
    o.torso.rotation.x+=.36*k;
  }
  fig.root.rotation.z=-b.lean;
}
// Mouse, stick and touch look share one path, without the drag inertia.
function mhLook(dx,dy){
  C.yawT+=dx;
  if(C.walk)C.pitchT=yt(C.pitchT+dy,-.40,1.02);
  C.lookFast=De;
}
