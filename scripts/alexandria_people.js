// Soft gathering at the belt and finer pleats below it. Work in bind space
// so the existing cloth motion, rig, foot contacts and hand props survive.
if(spec.polisPortrait){
  const phase=((Number(spec.seed)||0)%101)*.841;
  for(const part of [parts.torso,parts.skirt]){
    const {p,n,c}=part,lower=part===parts.skirt;
    if(!lower&&(armor||d.style==='wrap'))continue;
    for(let i=0;i<p.length;i+=3){
      const x=p[i],y=p[i+1],z=p[i+2],r=Math.hypot(x,z);
      if(r<.043)continue;
      const a=Math.atan2(x,z),u=lower?y/hemY:y/.29;
      const gather=mhBell(y,0,.046);
      const t=13*a+phase+1.4*Math.sin(4*a+u*2)+u*1.14;
      const fold=Math.sin(t)+.39*Math.sin(2*t+.4)+.25*Math.sin(23*a-4*u);
      const amount=(lower?.0026:.0017)*Math.min(1,Math.abs(y)*18);
      const ridge=(Math.cos(t)+.48*Math.cos(2*t+.4))*amount*9/r;
      p[i]+=amount*fold*x/r;p[i+2]+=amount*fold*z/r;
      n[i]-=ridge*z/r;n[i+2]+=ridge*x/r;
      const shade=(1-.20*gather)*(1+.10*fold-.12*Math.max(0,-fold));
      const hem=lower?mhBell(y,hemY+.014,.005):0;
      const collar=lower?0:mhBell(y,.262,.046)*mhBell(x,0,.067);
      for(let k=0;k<3;k++)c[i+k]*=shade*(1-.28*collar-hem*(.19+.09*k));
    }
  }
}
