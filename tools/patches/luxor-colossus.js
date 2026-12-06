function carveLuxorColossus(mesh,cx,floor,cz,height,standing){
  // Ramesses II before the pylon of Luxor: two seated colossi beside the gate, four standing ones along the towers.
  // Proportions on the 18-square grid; height = base to the tip of the double crown (about 15.5 m for the seated pair).
  const rose=Ee('#aa8471'),warm=Ee('#b58e76'),dark=Ee('#977264');
  const shape=templeStoneCarver(mesh,true,([x,y,z])=>[cx+x*height,floor+y*height,cz+z*height],U.dark);
  // sections are ellipses squared a little, so that limbs read as cut stone; axis 'y' runs upward, 'z' forward
  const ring=(axis,[t,a,b,ra,rb],sides,sq)=>Array.from({length:sides},(_,j)=>{
    const g=j*2*Math.PI/sides,f=v=>Math.sign(v)*Math.pow(Math.abs(v),sq),u=a+ra*f(Math.cos(g)),w=b+rb*f(Math.sin(g));
    return axis==='y'?[u,t,w]:[u,w,t];});
  const tube=(axis,stations,color=rose,sides=14,sq=.8)=>shape.join(stations.map(s=>ring(axis,s,sides,sq)),color,stations.map(([t,a,b])=>axis==='y'?[a,t,b]:[a,b,t]));
  const base=standing?.05:.06,u=standing?.041:.049; // one grid square
  const Y=n=>base+n*u;                               // height of the n-th square above the soles
  // head, nemes, beard and double crown; cy = chin, zc = depth of the neck axis
  const head=(cy,zc)=>{
    tube('y',[[cy-u*.9,0,zc-u*.1,u*.95,u*.9],[cy+u*.2,0,zc-u*.05,u*.9,u*.88]],warm,12,.9);                 // neck
    tube('y',[[cy-u*.05,0,zc+u*.42,u*.5,u*.55],[cy+u*.45,0,zc+u*.34,u*.92,u*.98],[cy+u*1.0,0,zc+u*.26,u*1.08,u*1.12],[cy+u*1.6,0,zc+u*.2,u*1.08,u*1.12],[cy+u*2.2,0,zc+u*.12,u*.98,u*1.05]],warm,16,.92); // face
    tube('y',[[cy+u*.78,0,zc+u*1.36,u*.2,u*.1],[cy+u*.95,0,zc+u*1.42,u*.24,u*.22],[cy+u*1.38,0,zc+u*1.3,u*.13,u*.14]],rose,8,1);                    // nose
    tube('y',[[cy+u*.42,0,zc+u*1.27,u*.26,u*.05],[cy+u*.5,0,zc+u*1.28,u*.34,u*.06],[cy+u*.58,0,zc+u*1.26,u*.26,u*.04]],dark,8,1);                   // mouth
    for(const s of [-1,1]){
      tube('y',[[cy+u*1.2,s*u*.5,zc+u*1.22,u*.24,u*.05],[cy+u*1.29,s*u*.5,zc+u*1.23,u*.3,u*.06],[cy+u*1.37,s*u*.5,zc+u*1.2,u*.24,u*.04]],dark,8,1);   // eyes
      tube('y',[[cy+u*.8,s*u*1.12,zc+u*.2,u*.12,u*.28],[cy+u*1.25,s*u*1.16,zc+u*.2,u*.14,u*.34],[cy+u*1.65,s*u*1.12,zc+u*.2,u*.1,u*.24]],warm,8,1);   // ears before the cloth
      // lappets of the nemes on the chest
      tube('y',[[cy-u*1.9,s*u*1.25,zc+u*.95,u*.55,u*.22],[cy-u*.8,s*u*1.35,zc+u*.7,u*.58,u*.3],[cy+u*.3,s*u*1.5,zc+u*.2,u*.5,u*.55]],dark,10,.7);
    }
    tube('y',[[cy+u*1.72,0,zc+u*.16,u*1.14,u*1.2],[cy+u*2.0,0,zc+u*.12,u*1.12,u*1.17],[cy+u*2.7,0,zc+u*.02,u*.95,u*1.0]],dark,16,.9);                // the band across the brow
    tube('y',[[cy-u*1.5,0,zc+u*.95,u*.2,u*.17],[cy-u*.9,0,zc+u*.95,u*.27,u*.21],[cy-u*.05,0,zc+u*.8,u*.24,u*.2]],dark,8,.9);                    // the royal beard
    // the cloth: wide wings behind the ears, drawn in over the crown of the head
    tube('y',[[cy+u*.1,0,zc-u*.35,u*2.2,u*.75],[cy+u*.9,0,zc-u*.3,u*2.15,u*.95],[cy+u*1.9,0,zc-u*.2,u*1.75,u*1.15],[cy+u*2.5,0,zc-u*.1,u*1.3,u*1.2],[cy+u*2.8,0,zc,u*1.0,u*1.05]],dark,16,.72);
    tube('y',[[cy+u*1.8,0,zc+u*1.32,u*.12,u*.1],[cy+u*2.3,0,zc+u*1.38,u*.17,u*.16],[cy+u*2.75,0,zc+u*1.25,u*.1,u*.12]],rose,8,1);                 // uraeus
    // the double crown: the red crown with its tall back, the white crown rising out of it
    tube('y',[[cy+u*2.55,0,zc-u*.05,u*1.28,u*1.3],[cy+u*3.5,0,zc-u*.15,u*1.42,u*1.4],[cy+u*4.0,0,zc-u*.2,u*1.5,u*1.45]],rose,16,.9);
    tube('y',[[cy+u*3.6,0,zc-u*1.3,u*.55,u*.3],[cy+u*5.4,0,zc-u*1.55,u*.45,u*.24],[cy+u*6.75,0,zc-u*1.7,u*.3,u*.16]],rose,10,.8);
    tube('y',[[cy+u*3.9,0,zc+u*.05,u*1.0,u*1.0],[cy+u*5.0,0,zc,u*.92,u*.92],[cy+u*6.0,0,zc-u*.05,u*.7,u*.7],[cy+u*6.55,0,zc-u*.05,u*.42,u*.42],[cy+u*6.8,0,zc-u*.05,u*.5,u*.5],[cy+u*7.0,0,zc-u*.05,u*.3,u*.3]],warm,14,1);
  };
  if(standing){
    shape.brick(0,0,0,.30,base,.36,dark);
    shape.brick(0,base,-.092,.15,Y(17.2)-base,.05,dark);                                                   // back pillar
    for(const s of [-1,1]){
      const x=s*.058,z=s===1?.062:-.012;                                                                   // the left leg advanced
      tube('z',[[z-.045,x,base+u*.5,u*.75,u*.5],[z+.02,x,base+u*.5,u*.9,u*.5],[z+.085,x,base+u*.36,u*.95,u*.36],[z+.12,x,base+u*.22,u*.85,u*.2]],warm,10,.7);
      tube('y',[[Y(.9),x,z-.012,u*.62,u*.75],[Y(2.6),x,z-.02,u*.78,u*.95],[Y(4.3),x,z-.022,u*.9,u*1.1],[Y(5.4),x,z-.012,u*.76,u*.9],[Y(6.1),x,z-.006,u*.84,u*.95],[Y(7.6),x,z*.7-.004,u*1.05,u*1.15],[Y(9.3),x,z*.3,u*1.25,u*1.3]],rose,14,.85);
    }
    // the pleated kilt with its stiff front panel
    tube('y',[[Y(7.1),0,.02,u*2.75,u*1.95],[Y(9.5),0,.006,u*2.6,u*1.75],[Y(11.0),0,0,u*2.35,u*1.55],[Y(11.4),0,0,u*2.3,u*1.5]],dark,16,.75);
    tube('y',[[Y(6.9),0,.085,u*.95,u*.2],[Y(9.0),0,.075,u*.7,u*.25],[Y(11.0),0,.055,u*.3,u*.25]],warm,8,.6);
    tube('y',[[Y(11.3),0,0,u*2.1,u*1.4],[Y(12.8),0,.004,u*2.35,u*1.5],[Y(14.2),0,.008,u*2.8,u*1.7],[Y(15.3),0,.004,u*3.05,u*1.7],[Y(16.0),0,-.002,u*2.9,u*1.45],[Y(16.4),0,-.006,u*1.6,u*1.1]],rose,18,.9);
    for(const s of [-1,1]){
      tube('y',[[Y(8.2),s*u*3.3,.02,u*.6,u*.7],[Y(9.0),s*u*3.35,.018,u*.7,u*.85],[Y(9.8),s*u*3.4,.012,u*.6,u*.75],[Y(11.8),s*u*3.45,.004,u*.76,u*.95],[Y(14.0),s*u*3.5,0,u*.9,u*1.1],[Y(15.4),s*u*3.4,-.002,u*.95,u*1.05],[Y(16.0),s*u*3.0,-.004,u*.6,u*.8]],warm,12,.85);
    }
    head(Y(16.35),-.012);
    return;
  }
  // ---- seated
  shape.brick(0,0,.03,.36,base,.5,dark);
  shape.brick(0,base,-.07,.33,Y(5.3)-base,.3,dark);                                                        // the block throne
  shape.brick(0,Y(5.3),-.2,.33,u*2.2,.04,dark);                                                            // its low back
  shape.brick(0,base,.0,.335,u*.5,.44,rose);
  for(const s of [-1,1]){
    const x=s*u*1.25;
    tube('z',[[.055,x,base+u*.55,u*.75,u*.55],[.12,x,base+u*.55,u*.92,u*.55],[.2,x,base+u*.4,u*.98,u*.4],[.245,x,base+u*.25,u*.9,u*.22]],warm,10,.7);          // feet
    tube('y',[[Y(.9),x,.095,u*.66,u*.8],[Y(2.6),x,.088,u*.86,u*1.02],[Y(4.2),x,.09,u*.98,u*1.14],[Y(5.3),x,.1,u*.84,u*.98],[Y(6.0),x,.108,u*.95,u*1.02],[Y(6.5),x,.1,u*.9,u*.85]],rose,14,.85); // shins and knees
    tube('z',[[-.05,x,Y(5.75),u*1.4,u*1.05],[.02,x,Y(5.75),u*1.3,u*1.0],[.08,x,Y(5.72),u*1.1,u*.92],[.125,x,Y(5.6),u*.95,u*.85]],dark,14,.8);             // thighs under the kilt
    // upper arm down the flank, forearm along the thigh, the hand laid flat on it
    tube('y',[[Y(8.6),s*u*3.25,-.018,u*.66,u*.78],[Y(9.8),s*u*3.35,-.03,u*.76,u*.95],[Y(10.8),s*u*3.4,-.038,u*.88,u*1.08],[Y(11.6),s*u*3.3,-.04,u*.92,u*1.02],[Y(12.0),s*u*2.95,-.04,u*.6,u*.8]],warm,12,.85);
    tube('z',[[-.03,s*u*3.2,Y(8.5),u*.72,u*.78],[.03,s*u*2.85,Y(7.9),u*.66,u*.66],[.08,s*u*2.3,Y(7.3),u*.6,u*.52],[.1,s*u*2.0,Y(7.05),u*.56,u*.4]],warm,12,.85);
    tube('z',[[.09,s*u*1.9,Y(6.92),u*.62,u*.24],[.14,s*u*1.7,Y(6.86),u*.64,u*.2],[.175,s*u*1.55,Y(6.78),u*.5,u*.13]],warm,10,.7);
  }
  tube('y',[[Y(5.4),0,-.045,u*2.75,u*2.0],[Y(6.6),0,-.05,u*2.45,u*1.75],[Y(7.4),0,-.05,u*2.2,u*1.5]],dark,16,.78);                                         // lap of the kilt
  tube('y',[[Y(7.3),0,-.05,u*2.1,u*1.4],[Y(8.8),0,-.046,u*2.3,u*1.5],[Y(10.2),0,-.042,u*2.75,u*1.7],[Y(11.3),0,-.044,u*3.05,u*1.7],[Y(12.0),0,-.048,u*2.9,u*1.45],[Y(12.4),0,-.052,u*1.6,u*1.1]],rose,18,.9);
  // the queen, knee-high beside the right leg
  const qx=-u*3.1,qz=.14;
  tube('y',[[base+u*.5,qx,qz,u*.5,u*.45],[Y(2.4),qx,qz,u*.46,u*.42],[Y(3.6),qx,qz,u*.56,u*.46],[Y(4.2),qx,qz,u*.36,u*.34],[Y(4.5),qx,qz,u*.44,u*.44],[Y(5.1),qx,qz,u*.36,u*.38],[Y(6.2),qx,qz,u*.2,u*.2]],warm,10,.9);
  head(Y(12.35),-.06);
}
