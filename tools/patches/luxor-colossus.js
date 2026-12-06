function carveLuxorColossus(mesh,cx,floor,cz,height,standing){
  // Ramesses II before the pylon of Luxor: two seated colossi beside the gate (grey granodiorite), four standing ones
  // along the towers (red granite). Proportions on the 18-square grid of the Egyptian canon; height = base to the tip
  // of the double crown (about 15.5 m for the seated pair). The king wears the royal head-cloth under the double crown.
  const P=standing?{body:Ee('#a8806c'),light:Ee('#b48c77'),dark:Ee('#946f60')}:{body:Ee('#7c7772'),light:Ee('#8b8680'),dark:Ee('#66615d')};
  const shape=templeStoneCarver(mesh,true,([x,y,z])=>[cx+x*height,floor+y*height,cz+z*height],U.dark);
  const tube=mhColossusTube(shape);
  const base=standing?.05:.06,u=standing?.041:.049; // one grid square
  const Y=n=>base+n*u;                               // height of the n-th square above the soles
  if(standing){
    shape.brick(0,0,0,.30,base,.36,P.dark);
    shape.brick(0,base,-.092,.15,Y(17.0)-base,.05,P.dark);                                                 // back pillar
    for(const s of [-1,1]){
      const x=s*.052,z=s===1?.062:-.012;                                                                   // the left leg advanced
      tube('z',[[z-.04,x,base+u*.5,u*.62,u*.5],[z+.02,x,base+u*.5,u*.76,u*.5],[z+.085,x,base+u*.36,u*.84,u*.36],[z+.122,x,base+u*.22,u*.74,u*.2]],P.light,12,.75);
      tube('y',[[Y(.8),x,z-.012,u*.5,u*.62],[Y(1.7),x,z-.016,u*.56,u*.7],[Y(3.4),x,z-.022,u*.8,u*.98],[Y(4.6),x,z-.018,u*.78,u*.95],[Y(5.5),x,z-.01,u*.68,u*.84],[Y(6.1),x,z-.006,u*.8,u*.9],[Y(7.6),x,z*.7-.004,u*.98,u*1.1],[Y(9.3),x,z*.3,u*1.1,u*1.2]],P.body,14,.9);
      mhColossusBlob(tube,x,Y(5.95),z+u*.72,u*.42,u*.4,u*.24,P.body);                                      // the kneecap
      tube('y',[[Y(1.3),x,z+u*.5,u*.1,u*.1],[Y(3.4),x,z+u*.72,u*.13,u*.14],[Y(5.2),x,z+u*.66,u*.1,u*.1]],P.light,6,1);   // the edge of the shin
      mhColossusToes(tube,x,s,z+.118,base+u*.2,u,P.light);
    }
    shape.brick(0,base,.02,.03,Y(7.0)-base,.07,P.dark);                                                    // the stone left between the legs
    // the pleated kilt with its stiff front panel, the belt, the trunk
    tube('y',[[Y(7.0),0,.02,u*2.25,u*1.75],[Y(9.4),0,.008,u*2.1,u*1.55],[Y(10.9),0,0,u*1.85,u*1.3],[Y(11.35),0,0,u*1.75,u*1.2]],P.dark,16,.8);
    tube('y',[[Y(6.8),0,.082,u*.9,u*.18],[Y(9.0),0,.07,u*.66,u*.22],[Y(11.0),0,.05,u*.3,u*.22]],P.light,8,.6);
    tube('y',[[Y(11.25),0,0,u*1.78,u*1.22],[Y(11.6),0,0,u*1.7,u*1.18]],P.dark,16,.85);
    tube('y',[[Y(11.55),0,0,u*1.62,u*1.1],[Y(12.6),0,.002,u*1.6,u*1.08],[Y(13.8),0,.004,u*1.95,u*1.2],[Y(14.9),0,.005,u*2.25,u*1.25],[Y(15.7),0,.002,u*2.3,u*1.12],[Y(16.15),0,0,u*1.9,u*.95],[Y(16.45),0,-.002,u*1.0,u*.8]],P.body,18,.82);
    for(const s of [-1,1]){                                                                                // arms held to the sides, the fists closed on the roll
      tube('y',[[Y(8.5),s*u*2.74,.016,u*.5,u*.6],[Y(9.0),s*u*2.76,.014,u*.46,u*.56],[Y(10.4),s*u*2.76,.008,u*.5,u*.62],[Y(12.3),s*u*2.74,.004,u*.5,u*.64],[Y(14.6),s*u*2.7,0,u*.6,u*.76],[Y(15.5),s*u*2.62,0,u*.66,u*.8],[Y(16.0),s*u*2.4,0,u*.6,u*.7],[Y(16.25),s*u*2.0,0,u*.4,u*.5]],P.light,12,.9);
      tube('y',[[Y(7.75),s*u*2.74,.02,u*.4,u*.5],[Y(8.1),s*u*2.74,.022,u*.5,u*.62],[Y(8.55),s*u*2.74,.018,u*.46,u*.56]],P.light,10,.8);
    }
    mhColossusChest(tube,Y(16.0),0,u,P);
    for(const s of [-1,1]){ mhColossusBlob(tube,s*u*2.74,Y(7.75),.03,u*.5,u*.5,u*.62,P.light); tube('z',[[-.006,s*u*2.74,Y(7.75),u*.22,u*.22],[.066,s*u*2.74,Y(7.75),u*.22,u*.22]],P.dark,8,1); }  // the fists closed on the roll
    mhColossusHead(tube,Y(16.45),-.004,u,P,{crown:'double',beard:true});
    return;
  }
  // ---- seated
  shape.brick(0,0,.03,.36,base,.5,P.dark);
  shape.brick(0,base,-.075,.33,Y(5.35)-base,.29,P.dark);                                                   // the block throne
  shape.brick(0,Y(5.35),-.205,.33,u*2.4,.035,P.dark);                                                      // its low back
  shape.brick(0,base,.0,.335,u*.5,.44,P.body);
  mhSeatedKing(shape,tube,tube,Y,u,P,{crown:'double',beard:true});
  // the queen, knee-high beside the right leg: sheath dress, tripartite wig, the tall plumes
  const qx=-u*2.75,qz=.15,Q=P.light;
  tube('y',[[base+u*.5,qx,qz,u*.42,u*.36],[Y(1.6),qx,qz,u*.36,u*.32],[Y(2.9),qx,qz,u*.46,u*.38],[Y(3.5),qx,qz,u*.4,u*.34],[Y(4.1),qx,qz,u*.5,u*.36],[Y(4.45),qx,qz,u*.3,u*.28]],Q,10,.9);
  tube('y',[[Y(4.4),qx,qz,u*.24,u*.24],[Y(4.75),qx,qz+u*.03,u*.3,u*.32],[Y(5.2),qx,qz+u*.02,u*.28,u*.3]],Q,10,.95);
  tube('y',[[Y(3.9),qx,qz-u*.08,u*.5,u*.3],[Y(4.8),qx,qz-u*.06,u*.46,u*.36],[Y(5.3),qx,qz,u*.36,u*.36]],P.dark,10,.8);
  tube('y',[[Y(5.3),qx,qz,u*.3,u*.14],[Y(6.0),qx,qz,u*.34,u*.12],[Y(6.5),qx,qz,u*.2,u*.1]],Q,8,.8);
  // the union of the Two Lands on the sides of the throne
  for(const s of [-1,1]) mhReliefFace(mesh,'sematawy',cz-.075*height,floor+(base+u*.3)*height,cx+s*.1665*height,cx+s*.1665*height,.26*height,.26*height,(Y(5.25)-base-u*.3)*height,{seed:41+s,wear:.4,site:'ルクソール神殿'},s,'x',[.03,.03,.97,.97]);
}
// A limb or a trunk as a run of sections: ellipses squared a little, so that they read as cut stone.
// axis 'y' runs upward, 'z' forward; a station is [along, centre, centre, radius, radius].
function mhColossusTube(shape){
  const ring=(axis,[t,a,b,ra,rb],sides,sq)=>Array.from({length:sides},(_,j)=>{
    const g=j*2*Math.PI/sides,f=v=>Math.sign(v)*Math.pow(Math.abs(v),sq),p=a+ra*f(Math.cos(g)),w=b+rb*f(Math.sin(g));
    return axis==='y'?[p,t,w]:[p,w,t];});
  return (axis,stations,color,sides=14,sq=.8)=>shape.join(stations.map(s=>ring(axis,s,sides,sq)),color,stations.map(([t,a,b])=>axis==='y'?[a,t,b]:[a,b,t]));
}
// The body of a seated king on the grid of the canon: soles 0, knees 6, seat 5.3, waist 7.4, shoulders 12 squares,
// the shoulders six squares wide with the arms. The lower legs stand upright before the throne, the forearms lie on
// the thighs and the hands rest flat near the knees. tube cuts the lower part, top the part above the lap (the
// northern colossus of Memnon is rebuilt from the waist up). P = {body, light, dark}, o.upper = colours of the top.
function mhSeatedKing(shape,tube,top,Y,u,P,o={}){
  const T=o.upper||P,zs=-.052;                                                                             // zs: the axis of the trunk
  for(const s of [-1,1]){
    const x=s*u*1.22;
    tube('z',[[.05,x,Y(.52),u*.62,u*.5],[.12,x,Y(.54),u*.78,u*.54],[.19,x,Y(.42),u*.86,u*.42],[.232,x,Y(.3),u*.82,u*.28]],P.light,12,.75);                                        // foot
    mhColossusToes(tube,x,s,.228,Y(.2),u,P.light);
    tube('y',[[Y(.75),x,.092,u*.5,u*.62],[Y(1.6),x,.088,u*.56,u*.7],[Y(3.2),x,.086,u*.78,u*.95],[Y(4.3),x,.09,u*.8,u*.95],[Y(5.1),x,.098,u*.68,u*.82],[Y(5.7),x,.106,u*.82,u*.9],[Y(6.25),x,.1,u*.86,u*.78]],P.body,14,.9); // shin and knee
    mhColossusBlob(tube,x,Y(5.74),.106+u*.7,u*.44,u*.4,u*.24,P.body);                                    // the kneecap
    tube('y',[[Y(1.2),x,.088+u*.62,u*.1,u*.1],[Y(3.2),x,.086+u*.86,u*.13,u*.14],[Y(4.9),x,.094+u*.76,u*.1,u*.1]],P.light,6,1);                                               // the edge of the shin
    mhColossusBlob(tube,x,Y(.85),.092-u*.05,u*.6,u*.3,u*.66,P.light);                                      // the ankle
    tube('z',[[-.07,x,Y(6.0),u*1.3,u*1.0],[0,x,Y(6.0),u*1.2,u*.98],[.07,x,Y(5.98),u*1.05,u*.92],[.118,x,Y(5.9),u*.9,u*.84]],P.dark,14,.85);                                       // thigh under the kilt
    top('y',[[Y(8.35),s*u*2.72,zs+.012,u*.46,u*.56],[Y(9.2),s*u*2.74,zs+.004,u*.52,u*.66],[Y(10.6),s*u*2.7,zs,u*.6,u*.76],[Y(11.5),s*u*2.62,zs,u*.66,u*.8],[Y(12.0),s*u*2.4,zs,u*.6,u*.7],[Y(12.25),s*u*2.0,zs,u*.4,u*.5]],T.light,12,.9); // upper arm
    mhColossusBlob(tube,s*u*2.72,Y(8.42),zs-.004,u*.52,u*.5,u*.6,P.light);                                 // the elbow
    tube('z',[[zs-.012,s*u*2.72,Y(8.5),u*.5,u*.52],[zs+.04,s*u*2.5,Y(8.05),u*.5,u*.5],[.05,s*u*2.05,Y(7.45),u*.46,u*.42],[.085,s*u*1.75,Y(7.2),u*.42,u*.3]],P.light,12,.9);       // forearm on the thigh
    // the hand laid flat on the thigh: the back of the hand, four fingers, the thumb along the inside
    const hx=s*u*1.56,hy=Y(7.06);
    tube('z',[[.078,s*u*1.72,Y(7.14),u*.48,u*.22],[.112,hx,hy,u*.52,u*.19],[.134,hx,hy-u*.02,u*.5,u*.15]],P.light,10,.7);
    for(let n=0;n<4;n++){ const fx=hx+s*(n-1.5)*u*.25, len=[.046,.054,.05,.04][n]; tube('z',[[.13,fx,hy-u*.02,u*.115,u*.12],[.13+len*.6,fx,hy-u*.07,u*.11,u*.11],[.13+len,fx,hy-u*.14,u*.085,u*.08]],P.light,6,1); }
    tube('z',[[.098,hx-s*u*.56,hy-u*.02,u*.14,u*.13],[.128,hx-s*u*.62,hy-u*.08,u*.13,u*.12],[.146,hx-s*u*.6,hy-u*.13,u*.1,u*.09]],P.light,6,1);
  }
  shape.brick(0,Y(.5),.085,u*1.2,Y(5.4)-Y(.5),.05,P.dark);                                                 // the stone left between the legs
  tube('y',[[Y(5.5),0,zs+.004,u*2.5,u*1.9],[Y(6.6),0,zs,u*2.3,u*1.7],[Y(7.35),0,zs,u*1.85,u*1.3]],P.dark,16,.8);                                                                // lap of the kilt
  // the royal kilt: the pleated tab that hangs between the thighs, its border lighter
  tube('z',[[.0,0,Y(6.72),u*.74,u*.4],[.07,0,Y(6.62),u*.64,u*.4],[.118,0,Y(6.46),u*.52,u*.36],[.132,0,Y(6.2),u*.46,u*.3]],P.dark,8,.7);
  tube('y',[[Y(4.7),0,.128,u*.3,u*.1],[Y(5.6),0,.132,u*.4,u*.12],[Y(6.3),0,.13,u*.46,u*.14]],P.body,8,.6);
  top('y',[[Y(7.25),0,zs,u*1.8,u*1.22],[Y(7.6),0,zs,u*1.72,u*1.18]],T.dark,16,.85);                                                                                             // the belt
  mhColossusBlob(top,0,Y(7.42),zs+u*1.2,u*.42,u*.17,u*.1,T.light,8);                                       // its clasp with the king's name
  top('y',[[Y(7.55),0,zs,u*1.62,u*1.1],[Y(8.6),0,zs+.002,u*1.6,u*1.08],[Y(9.8),0,zs+.004,u*1.95,u*1.2],[Y(10.9),0,zs+.005,u*2.25,u*1.25],[Y(11.7),0,zs+.002,u*2.3,u*1.12],[Y(12.15),0,zs,u*1.9,u*.95],[Y(12.45),0,zs-.002,u*1.0,u*.8]],T.body,18,.82);
  mhColossusChest(top,Y(12.0),zs,u,T);
  return mhColossusHead(top,Y(12.45),zs-.004,u,T,o);
}
// A rounded mass (kneecap, shoulder, cheek): an ellipsoid cut as a short run of sections.
function mhColossusBlob(tube,x,y,z,rx,ry,rz,color,sides=10){
  tube('y',[-1,-.72,-.3,.3,.72,1].map(t=>{ const k=Math.max(.16,Math.sqrt(1-t*t)); return [y+ry*t,x,z,rx*k,rz*k]; }),color,sides,1);
}
// The five toes at the front of a foot; x = the middle of the foot, s = which foot (the great toe lies inward).
function mhColossusToes(tube,x,s,z,y,u,color){
  for(let n=0;n<5;n++){ const tx=x-s*u*.56+s*n*u*.27, r=u*[.19,.15,.14,.13,.11][n], len=[.034,.03,.026,.021,.016][n];
    tube('z',[[z,tx,y,r,r*.95],[z+len*.65,tx,y-u*.02,r*.95,r*.85],[z+len,tx,y-u*.06,r*.6,r*.5]],color,6,1); }
}
// The chest: the two flat masses of the breast, the round of the shoulders, the navel. ys = the level of the shoulders.
function mhColossusChest(top,ys,zs,u,P){
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  for(const s of [-1,1]){
    mhColossusBlob(top,s*u*1.06,ys-u*1.12,zs+u*.93,u*1.0,u*.6,u*.36,P.body,12);                          // breast
    mhColossusBlob(top,s*u*2.52,ys-u*.28,zs,u*.8,u*.66,u*.84,P.light,12);                                  // shoulder
    mhColossusBlob(top,s*u*1.25,ys+u*.12,zs-u*.1,u*1.0,u*.3,u*.7,P.body,10);                               // the slope from the neck
  }
  mhColossusBlob(top,0,ys-u*3.7,zs+u*1.04,u*.1,u*.12,u*.08,mix(P.body,P.dark,.8),6);                       // navel
  top('y',[[ys-u*3.4,0,zs+u*1.04,u*.05,u*.06],[ys-u*2.3,0,zs+u*1.12,u*.06,u*.06],[ys-u*1.3,0,zs+u*1.2,u*.05,u*.05]],mix(P.body,P.dark,.5),6,1); // the furrow down the trunk
}
// Head of a king: the face, the head-cloth (wings behind the ears, lappets on the chest, the band over the brow,
// the cobra), the beard, and above it the double crown where o.crown says so. The features are of the same stone,
// a shade apart, as light falls on carving. cy = the chin, zc = the axis of the neck. Returns the top.
function mhColossusHead(top,cy,zc,u,P,o={}){
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),L=P.light,D=P.dark,cloth=mix(P.body,D,.45),stripe=mix(P.body,D,.95);
  top('y',[[cy-u*.9,0,zc-u*.05,u*.72,u*.72],[cy+u*.25,0,zc,u*.66,u*.7]],L,12,.95);                         // neck
  top('y',[[cy-u*.02,0,zc+u*.5,u*.42,u*.46],[cy+u*.35,0,zc+u*.4,u*.8,u*.9],[cy+u*.95,0,zc+u*.3,u*.98,u*1.04],[cy+u*1.6,0,zc+u*.24,u*1.0,u*1.06],[cy+u*2.2,0,zc+u*.16,u*.96,u*1.0],[cy+u*2.6,0,zc+u*.1,u*.8,u*.85]],L,16,.95); // face
  if(o.face!==false){
    mhColossusBlob(top,0,cy+u*.16,zc+u*.98,u*.4,u*.24,u*.3,L);                                             // chin
    top('y',[[cy+u*.84,0,zc+u*1.3,u*.2,u*.1],[cy+u*.98,0,zc+u*1.42,u*.2,u*.2],[cy+u*1.25,0,zc+u*1.36,u*.14,u*.16],[cy+u*1.62,0,zc+u*1.24,u*.11,u*.12]],L,8,1);   // nose
    top('y',[[cy+u*.53,0,zc+u*1.29,u*.3,u*.07],[cy+u*.6,0,zc+u*1.31,u*.28,u*.08],[cy+u*.67,0,zc+u*1.28,u*.2,u*.05]],L,8,1);                          // upper lip
    top('y',[[cy+u*.4,0,zc+u*1.27,u*.2,u*.05],[cy+u*.46,0,zc+u*1.3,u*.25,u*.08],[cy+u*.52,0,zc+u*1.28,u*.27,u*.05]],L,8,1);                          // lower lip
    top('y',[[cy+u*.515,0,zc+u*1.31,u*.3,u*.03],[cy+u*.54,0,zc+u*1.32,u*.31,u*.03]],mix(L,D,.75),8,1);                                               // the line of the mouth
    for(const s of [-1,1]){
      mhColossusBlob(top,s*u*.52,cy+u*.8,zc+u*.96,u*.42,u*.44,u*.36,L);                                    // cheek
      mhColossusBlob(top,s*u*.17,cy+u*.9,zc+u*1.32,u*.12,u*.1,u*.12,L,6);                                  // wing of the nose
      mhColossusBlob(top,s*u*.5,cy+u*1.3,zc+u*1.17,u*.27,u*.1,u*.09,mix(L,[1,1,1],.12),8);                 // the eye
      top('y',[[cy+u*1.37,s*u*.5,zc+u*1.2,u*.3,u*.05],[cy+u*1.41,s*u*.5,zc+u*1.21,u*.32,u*.05]],mix(L,D,.7),8,1);                                    // its upper lid
      top('y',[[cy+u*1.21,s*u*.5,zc+u*1.19,u*.26,u*.04],[cy+u*1.24,s*u*.5,zc+u*1.2,u*.28,u*.04]],mix(L,D,.45),8,1);                                  // lower lid
      top('y',[[cy+u*1.52,s*u*.52,zc+u*1.16,u*.3,u*.07],[cy+u*1.6,s*u*.52,zc+u*1.18,u*.36,u*.08],[cy+u*1.67,s*u*.52,zc+u*1.15,u*.28,u*.05]],L,8,1);  // brow
    }
  }
  for(const s of [-1,1]) top('y',[[cy+u*.85,s*u*1.04,zc+u*.3,u*.1,u*.24],[cy+u*1.3,s*u*1.08,zc+u*.3,u*.12,u*.3],[cy+u*1.7,s*u*1.04,zc+u*.3,u*.09,u*.2]],L,8,1);  // ear before the cloth
  // the head-cloth, cut in bands so that its stripes show: the wings behind the ears, drawn in over the crown of the head
  const band=(st,n,sides,sq)=>{ for(let k=0;k<n;k++){ const at=t=>{ const f=t*(st.length-1),i=Math.min(st.length-2,Math.floor(f)),g=f-i; return st[i].map((v,j)=>v+(st[i+1][j]-v)*g); };
    top('y',[at(k/n),at((k+1)/n)],k%2?stripe:cloth,sides,sq); } };
  band([[cy-u*.35,0,zc-u*.3,u*2.3,u*.6],[cy+u*.5,0,zc-u*.28,u*2.28,u*.8],[cy+u*1.5,0,zc-u*.2,u*1.9,u*1.05],[cy+u*2.3,0,zc-u*.1,u*1.4,u*1.15],[cy+u*2.85,0,zc,u*1.02,u*1.08],[cy+u*3.0,0,zc,u*.7,u*.75]],14,16,.7);
  for(const s of [-1,1]) band([[cy-u*2.3,s*u*1.15,zc+u*1.3,u*.5,u*.16],[cy-u*1.2,s*u*1.25,zc+u*1.14,u*.52,u*.2],[cy-u*.3,s*u*1.4,zc+u*.66,u*.5,u*.4],[cy+u*.4,s*u*1.55,zc+u*.14,u*.45,u*.5]],9,10,.7);  // lappets on the chest
  top('y',[[cy+u*2.0,0,zc+u*.18,u*1.04,u*1.1],[cy+u*2.28,0,zc+u*.15,u*1.02,u*1.08]],L,16,.95);             // the band over the brow
  top('y',[[cy+u*2.05,0,zc+u*1.2,u*.1,u*.08],[cy+u*2.5,0,zc+u*1.26,u*.16,u*.14],[cy+u*2.9,0,zc+u*1.12,u*.09,u*.1]],L,8,1);                           // the cobra
  mhColossusBlob(top,0,cy+u*2.62,zc+u*1.26,u*.2,u*.24,u*.1,L,8);                                           // its hood
  if(o.beard) top('y',[[cy-u*1.35,0,zc+u*.98,u*.2,u*.16],[cy-u*.8,0,zc+u*.98,u*.25,u*.2],[cy-u*.02,0,zc+u*.86,u*.22,u*.18]],D,8,.85);
  if(o.crown!=='double') return cy+u*3.0;
  // the double crown: the red crown with its tall back, the white crown rising out of it
  top('y',[[cy+u*2.75,0,zc-u*.02,u*1.12,u*1.16],[cy+u*3.6,0,zc-u*.1,u*1.3,u*1.3],[cy+u*4.3,0,zc-u*.16,u*1.42,u*1.4]],P.body,16,.95);
  top('y',[[cy+u*4.0,0,zc-u*1.25,u*.5,u*.26],[cy+u*5.6,0,zc-u*1.5,u*.42,u*.22],[cy+u*6.9,0,zc-u*1.66,u*.28,u*.14]],P.body,10,.8);
  top('y',[[cy+u*4.1,0,zc+u*.02,u*.98,u*.98],[cy+u*5.1,0,zc-u*.02,u*.94,u*.94],[cy+u*6.0,0,zc-u*.06,u*.74,u*.74],[cy+u*6.6,0,zc-u*.07,u*.46,u*.46],[cy+u*6.85,0,zc-u*.07,u*.5,u*.5],[cy+u*7.05,0,zc-u*.07,u*.3,u*.3]],L,14,1);
  return cy+u*7.05;
}
