// Main-city walkers only. Keep the route, cadence, bag grip and carrier poses
// of mhAlexPose. Work in the rig's local units (ankle .040 above the sole).
function mhAlexStride(fig,phase,beat,transfer,time,sway){
  const s=fig.spec,w=s.alexWalk,o=fig.rig,seed=s.seed>>>0;
  const sack=s.props?.includes('sack'), laden=sack||w.load;
  const pace=fig.routeMotion?.pace??1, swingScale=w.step/.334, short=s.len==='knee';
  const lean=w.load?.033:sack?.118:.044;
  const shift=(laden?.014:.019)*transfer+(w.load?-.004:0);
  // On shorter steps there is less difference in height between passing
  // over the supporting foot and reaching out at heel strike.
  const pelvis=(laden?.510:.514)-.034*swingScale*swingScale*beat*beat;
  o.body.position.set(shift,pelvis,0);
  o.body.rotation.set(0,0,0);
  o.torso.rotation.set(lean+.009*transfer*beat,
    (laden?.061:.091)*(beat+.16*transfer),-.033*transfer+(w.load?.034:0));
  o.skirt.rotation.set(-(short?.056:.027)+.018*transfer,
    -.078*beat+.024*transfer,.019*transfer);
  o.skirt.scale.set(1,1,1+.10*beat*beat);
  for(const l of o.legs){
    const u=(phase+(l.side<0?.5:0))%1;
    // Subtract the actual root advance throughout the cycle. Move one full
    // stride in world space only while airborne, with no velocity jump.
    const swing=Math.max(0,2*u-1);
    const advance=swing*swing*(3-2*swing);
    const z=pace*w.step*(.5-2*u+2*advance);
    // The heel rises before the toes leave the paving. Let the toe clear
    // when the shin comes forward, then show the heel for the next landing.
    const arc=Math.sin(Math.PI*swing), lift=pace*arc*arc;
    const tip=lift*(.115+.43*Math.cos(Math.PI*swing));
    const edge=tip>0?.122:-.038;
    const ankleY=.04*Math.cos(tip)+edge*Math.sin(tip)+(short?.035:.027)*lift;
    // Counter the weight shift at the hip and ankle so that both transverse
    // and longitudinal coordinates of the supporting sandal remain fixed.
    const down=pelvis-ankleY, across=l.side*.009*lift-shift;
    const roll=Math.atan2(across,down),h=Math.sqrt(down*down+across*across);
    const a=.241,b=.239;
    const bend=Math.acos(yt((h*h+z*z-a*a-b*b)/(2*a*b),-1,1));
    const pitch=-Math.atan2(z,h)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
    l.hip.rotation.set(pitch,0,roll,'ZXY');
    l.knee.rotation.x=bend;
    const foot=l.knee.userData.ankle;
    if(foot){
      foot.rotation.set(-pitch-bend,0,-roll);
      if(tip)foot.rotateX(tip);
    }
  }
  for(const a of o.arms){
    const side=a.side;
    if(side<0&&(s.sling||mhGait(fig).load||w.porter))continue;
    if(side>0&&w.load)continue; // grip is posed after this pass
    if(side<0&&s.props?.includes('staff')){
      // A long shaft is rigidly attached to the forearm. Carry it on a
      // diagonal instead of swinging its tip down through the pavement.
      a.shoulder.rotation.set(.12+.04*beat,0,-.12);
      a.elbow.rotation.x=-1.14-.035*beat;
      continue;
    }
    const wrap=side>0&&s.mantle;
    const carrying=s.props?.includes(side<0?'scroll':'codex');
    const reach=carrying?.085:wrap?.14:(.28+.012*(seed%7))*swingScale;
    // The upper arm lags behind the weight transfer. Elbows straighten
    // behind the hip, bend towards the chest; keep books close to the body.
    const swing=side*(beat+.20*transfer);
    a.shoulder.rotation.set((carrying?-.17:.098)+reach*swing,
      carrying?side*.19:0,side*((laden?.15:.115)+.021*swing));
    a.elbow.rotation.x=carrying?-.94:wrap?-.51:-.30+side*(.122*beat-.086*transfer);
  }
  // Occasional glances with stable forward gaze between them. Compensate
  // for trunk twist and load, without touching speaking characters.
  const glance=mhStep(.76,.99,Math.sin(time*(.68+.025*(seed%9))+fig.idleSeed));
  o.head.rotation.set(-.6*lean+.024*sway+.035*transfer*beat+glance*(w.load?.10:.025),
    .05*sway+((w.load||seed%2) ? .37 : -.37)*glance-.81*o.torso.rotation.y,
    -.67*o.torso.rotation.z);
}
