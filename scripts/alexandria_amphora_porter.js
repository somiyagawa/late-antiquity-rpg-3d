// A named quay porter carries a transport amphora over the left shoulder.
// The load is set upright before conversation so the established dialogue
// never asks him to speak while bearing it.  The vessel type and exact pose
// are a cautious Alexandria-specific reconstruction from Roman port imagery.
if(spec.amphoraPorter){
  const carrier=G(),b=bn(),clay='#a95f3e',slip='#d58a60',dark='#4a2920';
  carrier.name='dockworker-amphora';
  carrier.position.set(-.125,.225,.025);
  carrier.rotation.set(-.13,0,-1.08);
  torso.add(carrier);
  const body=[
    [0,-.205],[.026,-.202],[.043,-.188],[.052,-.155],[.074,-.112],
    [.082,-.055],[.076,.012],[.055,.067],[.027,.098],[.022,.135],
    [.031,.143],[.031,.153],[.014,.154],[.012,.095]
  ];
  b.add(En(body,18),clay,{p:[0,.014,0]});
  b.add(Ki(.024,.024,.006,14),dark,{p:[0,-.191,0]});
  b.add(Ki(.029,.029,.005,14),dark,{p:[0,.168,0]});
  for(const [y,r,c] of [[-.155,.052,slip],[-.053,.081,'#df9b72'],[.018,.073,slip],[.098,.029,slip]])
    b.add(ms(r,.0032,5,18),c,{p:[0,y+.014,0],r:[Math.PI/2,0,0]});
  const handle=(side)=>b.add(new Wr(new qs([
    new O(side*.026,.142,.002),new O(side*.065,.119,.006),
    new O(side*.071,.077,.004),new O(side*.052,.048,.001)
  ]),10,.0065,5,false),clay);
  handle(-1);handle(1);addBn(carrier,b);
  torso.userData.amphoraLoad=carrier;
}
