// Decorative textiles only in the live arcade. Retain the column spacing,
// the open cross streets, and all dimensions in the study viewer.
if(zone){
  const gilt=C('#d3a554'),carmine=C('#9f3424'),indigo=C('#234c65'),lapis=C('#346979');
  const dye=(cell+(side+1))%3===0?indigo:carmine;
  facia(16.51,7.66,.065,.31,dye);
  facia(16.5,7.94,.086,.048,gilt);
  facia(16.52,8.03,.06,.075,lapis);
  // Only the exposed top plane of the roof tiles. At street level
  // the copper edge is more visible than the backs of individual tiles.
  if(near)for(let i=-19.5;i<20;i++){
    const corner=(u,v)=>[X+i+u,8.996,side*v];
    m.quad(corner(-.48,16.22),corner(.48,16.22),corner(.48,21.02),corner(-.48,21.02),
           shade(red,1.11+.13*Math.sin(i*7)),[X,8,side*18.6],11);
  }
  for(const dx of [-15,-5,5,15]){
    const x=X+dx;
    if(near){
      // Thin bands share the shaft's silhouette. Omit buried end caps.
      const band=(y,r,h,c)=>{
        const at=(k,v)=>[x+r*Math.cos(k*Math.PI/8),y+v,Z+r*Math.sin(k*Math.PI/8)];
        for(let k=0;k<16;k++)m.quad(at(k,0),at(k+1,0),at(k+1,h),at(k,h),c,[x,y,Z],U.ashlar);
      };
      band(.84,.728,.14,dye);band(6.03,.633,.116,gilt);
    }
    if(dx!==((cell+side)%2===0?-5:15))continue;
    // A double hem and a small sunburst woven into a creased cloth.
    const z=side*15.88,ref=[x,5,Z];
    box(x,7.21,z,2.42,.084,.101,oak,12);
    for(const sign of [-1,1])box(x+sign*.84,7.18,side*16.54,.087,1.4,.1,oak,12);
    function drape(t,v,lift=0){
      const wave=Math.sin(9*t+.77*v)+.45*Math.sin(17*t-.2*v);
      return [x+t+.052*v*Math.cos(v),7.21-v-.06*wave*(v/4),
              z-side*(lift+.083*wave+.109*Math.sin(v*1.12))];
    }
    const panel=(a,b,v,w,c)=>m.quad(drape(a,v),drape(b,v),drape(b,w),drape(a,w),c,ref,11);
    const rows=[0,.1,.19,.8,1.9,3.47,3.57,3.71,3.79];
    for(let j=0;j<12;j++){
      const t=(j-6)*.165;
      for(let i=1;i<rows.length;i++){
        const trim=j===1||j===10||i===2||i===6||i===8;
        panel(t,t+.165,rows[i-1],rows[i],shade(trim?gilt:dye,.94+.125*Math.sin(j*1.1)));
      }
    }
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12,b=a+Math.PI/12;
      const at=(v,r)=>drape(r*Math.cos(v),1.47+r*Math.sin(v),.112);
      m.tri(at(a,0),at(a,.325),at(b,.325),gilt,ref,11);
      m.tri(at(a,.36),at((a+b)/2,i%2?.45:.57),at(b,.36),chalk,ref,11);
    }
  }
}
