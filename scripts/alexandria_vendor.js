// A staged demonstration, not a documented Alexandrian sales ritual.
// Work in the stall frame. Only the nearest unobstructed frontage responds.
// No saved state, global timers, or change to the seeded crowd routes.
function mhMarketVisit(visible,hero,dt,people,buyerHeading){
  let chosen=null,best=Infinity,yaw=0,depth=0;
  for(const q of visible){
    const f=q.it;
    if(!q.p.trade||!f)continue;
    f.marketBlocked=false;
    f.marketCrossing=false;
    if(!hero||!f.root.visible)continue;
    const dx=hero.x-q.slot.x,dz=hero.z-q.slot.z;
    const sn=Math.sin(q.route.heading),cs=Math.cos(q.route.heading);
    const front=dx*sn+dz*cs,side=dx*cs-dz*sn;
    // The stall occupies one fine cell. Its seller stands .238 behind centre.
    if(front<.62||front>1.55||Math.abs(side)>.57)continue;
    // Only test stalls in reach. Use this frame's footprints, including
    // all three sections of passing carts, but exclude buyer and seller.
    if(people){
      const length2=dx*dx+dz*dz;
      for(const p of people){
        if(p===hero||p===q.slot)continue;
        const x=p.x-q.slot.x,z=p.z-q.slot.z;
        const along=x*dx+z*dz;
        if(along<=0||along>=length2)continue;
        const cross=x*dz-z*dx,r=p.radius+.025;
        if(cross*cross>=length2*r*r)continue;
        f.marketBlocked=true;
        // A wagon (even its narrow pole) or a close inspection
        // needs a full stop. Check beyond the first pedestrian too.
        f.marketCrossing=front>=1.08&&p.vehicle==null&&p.radius<=.11;
        if(!f.marketCrossing)break;
      }
      if(f.marketBlocked)continue;
    }
    const score=front*front+2*side*side-(f.marketFocus?.09:0);
    if(score<best){best=score;chosen=f;depth=front;yaw=Math.atan2(side,front)}
  }
  for(const q of visible){
    const f=q.it;
    if(!q.p.trade||!f)continue;
    // Compare the body, not the camera, with the outward stall normal.
    // A sidestep along the counter is still a visit. Allow brief pivots
    // and use different angles to leave and return at the threshold.
    const front=f===chosen;
    const away=(front||f.marketBlocked)&&Number.isFinite(buyerHeading)&&
      Math.cos(buyerHeading-q.route.heading)>(f.marketAway>0 ? .22 : .55);
    f.marketAway=away?Math.min(.25,(f.marketAway||0)+dt):0;
    const near=f.marketFocus=front&&(!away||(!!f.marketShowing&&f.marketAway<.22));
    // Give a stationary customer a brief chance to see the same sample
    // again. Never start or finish a lift behind someone passing by.
    const crossing=f.marketCrossing&&!chosen&&!away&&f.marketShowing&&f.marketBlend===1&&
      Math.hypot(hero.x-f.marketX,hero.z-f.marketZ)<.10;
    f.marketPause=crossing?(f.marketPause||0)+dt:0;
    const hold=crossing&&f.marketPause<.34;
    if(hold||f.marketDraw){
      const draw=f.marketDraw||0;
      f.marketDraw=hold?Math.min(1,draw+dt*4):Math.max(0,draw-dt*3);
    }
    // Let both hands settle on the counter before resuming idle work.
    // Otherwise the idle lift can take over halfway through putting it down.
    if(!near&&!hold&&(front||f.marketShowing))f.marketRest=1.8;
    else if(f.marketRest>0)f.marketRest=Math.max(0,f.marketRest-dt);
    const cover=f.marketCover||0;
    const rest=f.marketBlocked||f.marketRest>0;
    f.marketCover=cover+(+rest-cover)*(1-Math.exp(-dt*6));
    const still=near&&dt>0&&Math.hypot(hero.x-f.marketX,hero.z-f.marketZ)<dt*.36;
    if(near){f.marketX=hero.x;f.marketZ=hero.z}
    // A passing traveller gets a glance. Pause for a demonstration, then
    // sidestep to inspect the sample without restarting the gesture.
    f.marketWait=near?(still?Math.min(.5,(f.marketWait||0)+dt):0):0;
    f.marketLook=(f.marketLook||0)+(+near-(f.marketLook||0))*(1-Math.exp(-dt*6));
    f.marketYaw=(f.marketYaw||0)+((near?yaw:0)-(f.marketYaw||0))*(1-Math.exp(-dt*5));
    const show=near&&(f.marketWait>=.42||f.marketShowing);
    f.marketShowing=!!(show||hold);
    if(show&&f.marketBlend===1)f.marketRest=0;
    const trade=q.p.trade;
    if(trade==='glass'){
      // Pause to one side to see the kick-up. Keep the current view during
      // small stance corrections and return through upright on withdrawal.
      const side=Math.abs(yaw);
      f.marketBase=show&&depth<1.15&&side>.17&&
        (f.marketBase||(depth<1.02&&side>.30&&f.marketWait>=.26));
      const phase=f.marketRoll||0;
      f.marketRoll=Math.max(0,Math.min(1,phase+dt*(f.marketBase?1.35:-1.65)));
    }
    if(trade==='cloth'){
      // Pause at the near corner to have that edge raised. Let the
      // trailing hem catch up after the hands change direction.
      const edge=show&&f.marketWait>=.18?Math.sign(yaw)*mhStep(.16,.4,Math.abs(yaw)):0;
      const hand=f.marketEdge||0,hem=f.marketHem||0;
      f.marketEdge=hand+(edge-hand)*(1-Math.exp(-dt*5));
      f.marketHem=hem+(hand-hem)*(1-Math.exp(-dt*7));
    }
    const tilt=trade==='glass'||trade==='baskets'||trade==='jars';
    if(tilt||trade==='cloth'||trade==='fish'||trade==='fruit'||trade==='papyrus'){
      // Centre of the adjacent tile is 1.238 away. Approach the counter
      // to inspect the opening, weave or catch. Withdraw to end the close view.
      let aim=show?1-mhStep(.93,1.21,depth):0;
      // At a pottery stall, move off axis to see the foot instead of the inside.
      if(trade==='jars')aim*=1-2*mhStep(.14,.40,Math.abs(yaw));
      const control=tilt?'marketTip':(trade==='fish'||trade==='fruit')?'marketReach':'marketSpread';
      const value=f[control]||0;
      const next=Math.abs(aim-value)<1e-6?aim:value+(aim-value)*(1-Math.exp(-dt*5));
      f[control]=next;
    }
    if(!hold)f.marketBlend=Math.max(0,Math.min(1,(f.marketBlend||0)+dt*(show?1.05:-.83)));
  }
}
// Display a sample, check it, then place it back between the same goods.
// The phase comes from the simulation clock, including after crowd culling.
function mhMarketPose(fig,time){
  const o=fig.rig,s=fig.spec,kind=s.alexWalk.trade,stock=o.torso.userData.stock;
  if(!stock)return;
  const paper=kind==='papyrus',glass=kind==='glass',fish=kind==='fish';
  const pace=paper?9.6:glass?8.3:fish?10.5:7.1;
  const cycle=(time/(pace+(s.seed%7)*.17)+fig.idleSeed*.31)%1;
  const offer=mhStep(0,1,fig.marketBlend||0),look=fig.marketLook||0,yaw=fig.marketYaw||0;
  const lift=offer+(1-offer)*(1-(fig.marketCover||0))*mhStep(.09,.32,cycle)*(1-mhStep(.68,.90,cycle));
  const scan=mhStep(.31,.56,cycle)*(1-mhStep(.59,.82,cycle));
  const turn=lift*((1-offer)*Math.sin(2*Math.PI*(cycle-.27))+offer*(yaw+.10*Math.sin(time*1.7+fig.idleSeed)));
  // Paving .013, plinth .04 + .43/40, stand .238 fine cells back.
  // World height is independent of the individual figure's stature.
  const size=fig.root.scale.x*s.height;
  const base=(.04+.43/40-.013)*5/size, desk=(.238-1.065/8)/size;
  // Display the roll at chest height so the seller can see over it.
  const height=paper?.688:glass?.71:fish?.612:kind==='cloth'?.669:.654;
  stock.position.set((glass?.025:0)+.028*turn,base+lift*(height-base),desk+lift*((paper?.295:.282)-desk));
  stock.rotation.set(lift*(paper?-.14:glass?-.05:.18)*turn,.32*turn,(glass?.21:fish?.032:.074)*turn);
  o.body.position.set(0,.52,0);
  o.body.rotation.set(0,0,0);
  o.torso.scale.set(1,1,1);
  o.torso.rotation.set(.187-.151*lift,.052*turn,-.033*turn);
  o.head.rotation.set(.32-(paper?.35:.19)*lift+.035*scan,.16*turn+.11*(1-lift)*Math.sin(time*1.6),-.057*turn);
  if(look>.001){
    // Leave a loaded tray level. Incline the papyrus toward the viewer.
    stock.rotation.y+=offer*yaw*.42;
    stock.rotation.x-=offer*(paper?.15:fish?.035:0);
    o.torso.rotation.y+=.11*yaw;
    o.head.rotation.y=o.head.rotation.y*(1-look)+.72*yaw;
    o.head.rotation.x=o.head.rotation.x*(1-look)+look*(.028+.078*Math.sin(Math.PI*offer));
  }
  if(kind==='fruit'){
    // Keep the load level. Draw one hand in on a turn so the far wrist
    // stays in reach and the buyer can inspect the next fruit.
    const reach=(fig.marketReach||0)*mhStep(.36,.94,offer);
    const angle=stock.rotation.y*(1-reach)+reach*.64*Math.tanh(3*yaw);
    stock.rotation.set(0,angle,0);
    stock.position.z+=reach*(.042-.085*Math.abs(Math.sin(angle)));
    stock.position.y+=.034*reach;
    o.head.rotation.x+=.09*reach;
  }
  if(fish){
    // Bring the level tray forward only after the elbows have lifted it.
    // Keep both grips on the rails and retract before lowering.
    const reach=(fig.marketReach||0)*mhStep(.36,.94,offer);
    stock.rotation.x=0;
    stock.rotation.z=0;
    stock.position.z+=.036*reach;
    stock.position.y+=.046*reach;
    o.head.rotation.x+=.075*reach;
  }
  if(kind==='baskets'||kind==='jars'){
    // Pitch around the line through both palms, then face the visitor.
    // Return upright before setting down.
    const tip=(kind==='jars'?.72:.84)*(fig.marketTip||0)*mhStep(.33,.94,offer);
    const heading=stock.rotation.y;
    stock.rotation.set(tip,heading,0,'YXZ');
    const offset=.068*Math.sin(tip);
    stock.position.x-=offset*Math.sin(heading);
    stock.position.z-=offset*Math.cos(heading);
    stock.position.y+=.068*(1-Math.cos(tip));
    o.head.rotation.x+=.12*tip;
  }
  if(glass){
    // Pivot about the belly between the two hands. Keep the foot clear
    // of the counter and finish straightening before setting it down.
    const roll=mhStep(0,1,fig.marketRoll||0);
    const tip=((1-roll)*.44*(fig.marketTip||0)-1.44*roll)*mhStep(.34,.92,offer);
    const heading=stock.rotation.y*(1-offer)+yaw*offer;
    stock.rotation.set(tip,heading,0,'YXZ');
    const offset=.052*Math.sin(tip);
    stock.position.x-=offset*Math.sin(heading);
    stock.position.z-=offset*Math.cos(heading);
    stock.position.y+=.052*(1-Math.cos(tip));
    o.head.rotation.x+=.12*Math.abs(tip);
  }
  let paperShift=0;
  if(paper){
    // Spread only after lifting. Roll back in before returning to the stand.
    const roll=stock.userData.roll;
    paperShift=roll.travel*(fig.marketSpread||0)*mhStep(.34,.93,offer);
    if(roll.shift!==paperShift){
      roll.shift=paperShift;
      const {pos,rest,weights}=roll;
      for(let i=0;i<pos.count;i++)pos.setX(i,rest[i]+weights[i]*paperShift);
      pos.needsUpdate=true;
    }
  }
  const cloth=kind==='cloth';
  if(cloth){
    // Unfold only once clear of the counter. Each panel's cross-section
    // has constant length. Move the grips with the two upper corners.
    const open=(fig.marketSpread||0)*mhStep(.34,.93,offer);
    const width=1+.35*open,run=.013*width;
    const depth=Math.sqrt(.013*.013+.014*.014-run*run);
    stock.scale.set(width,1,depth/.014);
    // Roll the line between the two grips about its midpoint. A rigid
    // rotation would push the bottom of the cloth sideways like a board.
    const edge=(fig.marketEdge||0)*open;
    const roll=.26*edge+.055*turn;
    stock.rotation.set(0,stock.rotation.y,roll,'YXZ');
    const grip=.14,offset=grip*Math.sin(roll);
    stock.position.x+=offset*Math.cos(stock.rotation.y);
    stock.position.z-=offset*Math.sin(stock.rotation.y);
    stock.position.y+=grip*(1-Math.cos(roll))+.016*Math.abs(edge);
    // Change only the warp direction below the grip line. Keep its
    // world length and the pleat cross section without vertex uploads.
    const swing=.22*open*((fig.marketEdge||0)-(fig.marketHem||0));
    const x=Math.sin(roll+swing)/width,y=Math.cos(roll+swing);
    const sheet=stock.children[0];
    sheet.matrixAutoUpdate=false;
    sheet.matrix.set(1,x,0,-grip*x, 0,y,0,grip*(1-y), 0,0,1,0, 0,0,0,1);
    sheet.matrixWorldNeedsUpdate=true;
    o.head.rotation.z-=.09*edge;
  }
  // Ease the sample towards the chest before solving the two grips.
  // Fade out above the counter even if the visitor leaves mid-gesture.
  if(fig.marketDraw){
    const draw=mhStep(0,1,fig.marketDraw)*offer;
    stock.position.z-=.046*draw;
    stock.position.y-=.024*draw;
    o.head.rotation.x+=.075*draw;
  }
  // Solve the two arm segments in torso space. The elbow points down
  // and out, away from the vessel. Targets sit just outside its sides.
  const {down,to,axis,pole,lower,inv}=stock.userData.ik;
  inv.copy(o.torso.quaternion).invert();
  const a=.182,b=.193;
  for(const arm of o.arms){
    const d=arm.side;
    const x=cloth?.104*stock.scale.x+.012:glass?(d<0?.065:.031):(stock.userData.bowlGrip||.116)+paperShift;
    const y=cloth?.131:paper?.080:fish?.031:glass?(d<0?.036:.098):.068;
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
