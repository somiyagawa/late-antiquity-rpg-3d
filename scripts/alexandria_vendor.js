// Display a sample, check it, then place it back between the same goods.
// The phase comes from the simulation clock, including after crowd culling.
function mhMarketPose(fig,time){
  const o=fig.rig,s=fig.spec,kind=s.alexWalk.trade,stock=o.torso.userData.stock;
  if(!stock)return;
  const paper=kind==='papyrus',glass=kind==='glass',fish=kind==='fish';
  const pace=paper?9.6:glass?8.3:fish?10.5:7.1;
  const cycle=(time/(pace+(s.seed%7)*.17)+fig.idleSeed*.31)%1;
  const lift=mhStep(.09,.32,cycle)*(1-mhStep(.68,.90,cycle));
  const scan=mhStep(.31,.56,cycle)*(1-mhStep(.59,.82,cycle));
  const turn=lift*Math.sin(2*Math.PI*(cycle-.27));
  // Paving .013, plinth .04 + .43/40, stand .238 fine cells back.
  // World height is independent of the individual figure's stature.
  const size=fig.root.scale.x*s.height;
  const base=(.04+.43/40-.013)*5/size, desk=(.238-1.065/8)/size;
  const height=paper?.804:glass?.71:fish?.612:kind==='cloth'?.732:.654;
  stock.position.set((glass?.025:0)+.028*turn,base+lift*(height-base),desk+lift*((paper?.295:.282)-desk));
  stock.rotation.set(lift*(paper?-.14:glass?-.05:.18)*turn,.32*turn,(glass?.21:fish?.032:.074)*turn);
  o.body.position.set(0,.52,0);
  o.body.rotation.set(0,0,0);
  o.torso.scale.set(1,1,1);
  o.torso.rotation.set(.187-.151*lift,.052*turn,-.033*turn);
  o.head.rotation.set(.32-(paper?.35:.19)*lift+.035*scan,.16*turn+.11*(1-lift)*Math.sin(time*1.6),-.057*turn);
  // Solve the two arm segments in torso space. The elbow points down
  // and out, away from the vessel. Targets sit just outside its sides.
  const {down,to,axis,pole,lower,inv}=stock.userData.ik;
  inv.copy(o.torso.quaternion).invert();
  const a=.182,b=.193;
  for(const arm of o.arms){
    const d=arm.side;
    const x=paper?.116:glass?(d<0?.065:.031):.116;
    const y=paper?.080:fish?.031:glass?(d<0?.036:.098):.068;
    to.set(d*x,y,0).applyQuaternion(stock.quaternion).add(stock.position)
      .sub(o.body.position).applyQuaternion(inv).sub(arm.shoulder.position);
    const dist=Math.min(a+b-.0001,to.length());
    axis.copy(to).normalize();
    pole.set(d*.49,-1,-.24);
    pole.addScaledVector(axis,-pole.dot(axis)).normalize();
    const reach=(a*a+dist*dist-b*b)/(2*dist);
    pole.multiplyScalar(Math.sqrt(Math.max(0,a*a-reach*reach))).addScaledVector(axis,reach);
    lower.copy(to).sub(pole).normalize();
    arm.shoulder.quaternion.setFromUnitVectors(down,pole.normalize());
    arm.elbow.quaternion.copy(arm.shoulder.quaternion).invert();
    lower.applyQuaternion(arm.elbow.quaternion);
    arm.elbow.quaternion.setFromUnitVectors(down,lower);
  }
}
