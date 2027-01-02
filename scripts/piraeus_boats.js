// Piraeus. The boat mesh moves as one rigid body. Only the short line
// between the quay post and the moving stem changes shape each frame.
function mhPierBoats(group,deck,water,material,sink){
  const {sin,cos,exp}=Math;
  function mesh(geo,name){
    const part=new Gt(geo,material);
    part.name=name;part.receiveShadow=true;group.add(part);sink.push(geo);
    return part;
  }
  function berth({side,data}){
    const hull=mesh(d0(data,Array.from({length:data.length/30},(_,i)=>i*30)),'pier-boat');
    hull.castShadow=true;
    const tip=new O(),segments=8,sides=6;
    const geo=new Vt(),indices=[],count=(segments+1)*sides;
    const positions=new pt(new Float32Array(count*3),3),normals=new pt(new Float32Array(count*3),3);
    const colors=new pt(new Float32Array(count*3),3);
    const kind=new pt(new Float32Array(count).fill(46),1);
    for(let i=0;i<=segments;i++)for(let j=0;j<sides;j++){
      const a=i*sides+j,b=i*sides+(j+1)%sides;
      colors.setXYZ(a,.61,.38,.14);
      if(i<segments)indices.push(a,b,a+sides,b,b+sides,a+sides);
    }
    geo.setIndex(indices);geo.setAttribute('position',positions);geo.setAttribute('normal',normals);
    geo.setAttribute('color',colors);geo.setAttribute('kind',kind);
    const line=mesh(geo,'pier-line');
    // The dynamic strip is tiny and its bounding sphere would go stale.
    line.frustumCulled=false;
    const post=7+.44*side;
    function rope(sag){
      tip.set(-side*1.25,.61,0).applyQuaternion(hull.quaternion).add(hull.position);
      const dx=tip.x-post,dy=tip.y-.38,dz=tip.z-9.16,L=Math.hypot(dx,dz);
      const ux=dz/L,uz=-dx/L;
      for(let i=0;i<=segments;i++){
        const t=i/segments,x=post+dx*t,y=.38+dy*t-4*sag*t*(1-t),z=9.16+dz*t;
        const slope=dy-4*sag*(1-2*t),len=Math.hypot(L,slope);
        for(let j=0;j<sides;j++){
          const k=i*sides+j,a=j*Math.PI/3,b=sin(a)/len;
          const nx=ux*cos(a)-dx*slope*b/L,ny=L*b,nz=uz*cos(a)-dz*slope*b/L;
          positions.setXYZ(k,x+.017*nx,y+.017*ny,z+.017*nz);
          normals.setXYZ(k,nx,ny,nz);
        }
      }
      positions.needsUpdate=normals.needsUpdate=true;
    }
    let age=10;
    return {side,pull(){if(age>=3)age=0},tick(dt,time){
      age+=dt;
      const sea=time*2.33+side*1.4;
      // Take up slack, draw in, then leave a small damped surge.
      const u=Math.min(1,Math.max(0,(age-.16)/.85)),r=Math.max(0,age-1.01);
      const pull=u*u*(3-2*u)*exp(-1.55*r)*cos(3*r);
      hull.position.set(7+side*(2.14+.026*sin(sea)-.235*pull),
        water+.024*sin(sea+.45),9.53+.018*cos(sea*.67)-.095*pull);
      hull.rotation.set(.037*sin(sea*.77),.019*sin(.63*sea)+side*.027*pull,
        side*(.018*cos(sea)+.037*pull));
      rope(.112*(1-Math.min(1,age/.16)*exp(-1.9*r))+.009*(1+sin(sea)));
    }};
  }
  const boats=deck.hulls.map(berth);
  deck.hulls.length=0;
  deck.pull=side=>boats.find(b=>b.side===side)?.pull();
  sink.push({dispose(){deck.pull=null}});
  function update(dt,time){for(const b of boats)b.tick(dt,time)}
  update(0,0);
  return update;
}
