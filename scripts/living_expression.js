// Capture just the skin vertices needed for a conversation the first time
// this person speaks. The geometry belongs to this rig, never to the crowd.
function mhExpression(mesh,unit,chin,skin){
  const {position,color}=mesh.geometry.attributes;
  const v=position.array,c=color.array,points=[];
  for(let i=0;i<v.length;i+=3){
    const x=Math.abs(v[i])/unit,y=(v[i+1]-chin)/unit;
    if(v[i+2]<.009||x>.87||y>1.63)continue;
    const front=mhStep(.009,.032,v[i+2]);
    const eye=mhStep(.287,.16,Math.abs(x-.405))*mhStep(.24,.084,Math.abs(y-1.31))*front;
    // The chin follows the lower lip on a shallow arc towards the neck.
    const jaw=mhStep(.585,.447,y)*mhStep(.78,.22,x)*front;
    if(!eye&&!jaw)continue;
    const seam=mhBell(y,.52,.033)*mhStep(.29,.18,x)*front;
    const lash=mhBell(y,1.362,.025);
    points.push({i,eye,jaw,seam,y:v[i+1],z:v[i+2],r:c[i],g:c[i+1],b:c[i+2],
      lid:eye*(1.298-y)*unit*.83,tone:.82-.62*lash});
  }
  let active=false,last=-1;
  return (t,amount,seed)=>{
    if(amount<.015){if(!active)return;amount=0}
    else if(active&&t>=last&&t-last<1/30)return;
    active=amount>0;last=t;
    const phase=t+seed,beat=(phase%3.51)-1.35;
    const blink=amount*mhStep(.122,.018,Math.abs(beat)*(beat<0?1.42:.87));
    const pause=mhStep(-.85,-.16,Math.sin(phase*2.86)+.22*Math.sin(phase*6.02));
    const open=amount*pause*(.46+.32*Math.sin(phase*19.3)+.21*Math.sin(phase*27.9));
    for(const p of points){
      const i=p.i,a=blink*p.eye,b=1-a-.84*p.seam*open,f=p.tone*a;
      v[i+1]=p.y+blink*p.lid-.098*unit*p.jaw*open;
      v[i+2]=p.z-.024*unit*p.jaw*open+.013*unit*a;
      c[i]=p.r*b+skin[0]*f;c[i+1]=p.g*b+skin[1]*f;c[i+2]=p.b*b+skin[2]*f;
    }
    position.needsUpdate=color.needsUpdate=true;
  };
}
