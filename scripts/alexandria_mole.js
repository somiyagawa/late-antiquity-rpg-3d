// The 40 m navigation cells on the Heptastadion share one uninterrupted
// surface. Keep the collision grid and the stone foundations at both ends.
function mhMoleX(z){return 279.5+(z-164.5)*4/11}
function mhMoleCell(x,z){
  return z>=32&&z<56&&Math.abs(x*5+2-mhMoleX(z*5+2))<9;
}
function mhHasMole(grid){
  // Don't span open water on partial maps or after a future map change.
  for(let z=32;z<56;z++){
    let land=0;
    for(let x=54;x<=65;x++)if(mhMoleCell(x,z)&&grid[z]?.[x]==='.')land++;
    if(land!==3)return false;
  }
  return true;
}
function mhMoleBed(e){
  // Field batch coordinates have origin at the centre of coarse cell 0.
  const point=(x,y,z)=>[(x-2)/5,y/5,(z-2)/5],below=[60,-4,44];
  const face=(a,b,c,d,col,k)=>e.quad(a,b,c,d,col,k,below);
  const bed=St('#d0b88b'),crest=St('#ae9a75'),wash=St('#8f8063'),toe=St('#514f44');
  const rng=mhRng(26107);
  function profile(z,side){
    const at=(r,h)=>point(mhMoleX(z)+side*r,h,z);
    return [at(10.94,.065),at(11.04,.081+.035*rng()),
            at(11.12+.04*rng(),.051),at(11.22+.08*rng(),-.19),at(11.42+.18*rng(),-.46)];
  }
  // Split the ruled surface at culling boundaries. All strips share
  // the exact same edge vertices, including the joints between batches.
  const edge=(z,side)=>point(mhMoleX(z)+side*10.94,.065,z);
  for(let z=159.5;z<279.5;z+=5)
    face(edge(z,-1),edge(z,1),edge(z+5,1),edge(z+5,-1),bed,we.paving);
  for(const side of [-1,1]){
    let a=profile(159.5,side);
    for(let z=159.5;z<279.5;){
      z=Math.min(279.5,z+.44+.57*rng());
      const b=profile(z,side);
      // Salt-bleached upper strip, battered apron and dark submerged foot.
      for(const [j,col] of [crest,crest,wash,toe].entries()){
        const light=.74+.27*rng();
        face(a[j],a[j+1],b[j+1],b[j],col.map(c=>c*light),we.rock);
      }
      a=b;
    }
  }
  // Washed stones and shell ridges on the two flanks. Flat, weathered
  // fragments in the walking band, larger rocks at the lip of the breakwater.
  for(const side of [-1,1]){
    for(let z=161;z<279;z+=1.6+3.8*rng()){
      const shore=rng()>.43,r=shore?10.57+rng()*.34:4.6+4.85*rng();
      const count=4+Math.floor(7*rng());
      for(let j=0;j<count;j++){
        const t=z+(rng()-.5)*1.44,x=mhMoleX(t)+side*(r+.56*(rng()-.5));
        const big=shore && Math.abs(x-mhMoleX(t))>10.86;
        const w=big?.093+.17*rng():.023+.079*rng(),h=big?.04+.14*rng():.007+.017*rng();
        const top=point(x,.065+h,t),under=point(x,-.12,t),tone=.58+.4*rng();
        const col=crest.map(c=>c*tone),ring=[];
        for(let k=0;k<5;k++){
          const theta=k*1.25664+.31*rng();
          ring.push(point(x+w*Math.sin(theta),.061,t+w*1.34*Math.cos(theta)));
        }
        for(let k=0;k<5;k++)e.tri(ring[k],ring[(k+1)%5],top,col,we.rock,under);
      }
    }
  }
  // Low rock shelves soften the stepped bites in the island shore below
  // the yards. The outer corners are dry-cell corners, the tips under water.
  for(const [x,z,dx,dz] of [[319.5,54.5,10,13],[329.5,49.5,10,5],[339.5,44.5,10,5]]){
    const a=point(x,.065,z),b=point(x+dx,.065,z),c=point(x,.065,z+dz);
    e.tri(a,b,c,wash,we.rock,below);
    face(b,c,point(x+.49,-.38,z+dz),point(x+dx,-.38,z+.49),toe,we.rock);
  }
}

// Distance in walking units to the very same rounded course used by tap
// travel and J. Bake once as a single linear R8 field, rather than searching
// hundreds of segments per fragment. Keep distances saturated at 3 units.
function mhPharosDistance(){
  const points=mhPharosCourse(),w=560,h=1104,bytes=new Uint8Array(w*h).fill(255);
  for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j],dx=b.x-a.x,dz=b.y-a.y;
    const d2=dx*dx+dz*dz;
    if(d2<1e-10)continue;
    const x0=Math.floor((a.x-272)*4),z0=Math.floor((a.y-16)*4);
    for(let z=Math.max(0,z0-16);z<=Math.min(h-1,z0+16);z++){
      const q=16+(z+.5)*.25-a.y;
      for(let x=Math.max(0,x0-16);x<=Math.min(w-1,x0+16);x++){
        const p=272+(x+.5)*.25-a.x,t=Math.max(0,Math.min(1,(p*dx+q*dz)/d2));
        const u=p-dx*t,v=q-dz*t,i=z*w+x;
        bytes[i]=Math.min(bytes[i],Math.round(Math.sqrt(u*u+v*v)*85));
      }
    }
  }
  const tex=new os(bytes,w,h,$s);
  tex.magFilter=tex.minFilter=Ft;
  tex.needsUpdate=true;
  return tex;
}
