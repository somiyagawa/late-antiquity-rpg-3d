// Staged shop fronts on the existing house planes. Keep the existing footprints,
// doors and shop spans. Use the same units as the frontage generator.
if ((Math.abs(cx-84)<7&&cz>55&&cz<81)||(Math.abs(cz-80)<2.25&&Math.abs(cx-87)<23)||(Math.abs(cx-81)<11&&cz>54&&cz<60)){
  const colour=hash(k,33), shutters=St(['#395c57','#705040','#9a6243','#4c5961','#755744'][Math.floor(colour*5)%5]);
  const stripe=St(['#9f5138','#356166','#966443','#7e402f','#736543'][k%5]);
  const stone=St('#d5c3a4'),recess=St('#231e19'),lintel=St('#66503d'),reedGold=St('#bd9659');
  const slab=(u,y,v,w,h,d,col)=>{
    const p=P0(u,y,v);
    e.box(p[0],p[1],p[2],nz?w:d,h,nz?d:w,col,M);
  };
  const shadow=(u,w,y,h,v=.01)=>q(u-w/2,u+w/2,y,y+h,recess,v);
  // A double cornice catches the afternoon light. Small roof parapets break
  // up the silhouette without adding a storey.
  slab(0,ht-.014,.004,half*2+.01,.012,.024,stone);
  slab(0,ht-.003,.006,half*2+.014,.006,.032,sillC);
  if(colour>.33)slab(0,ht,-.003,half*2,.019,.014,fac[k%6]);
  if(ht>.16)q(-half,half,.095,.102,stripe,.007);
  q(-half,half,.006,.018,stripe,.006);
  for(const side of [-1,1]){
    const a=side*(half-.009);
    slab(a,.004,.003,.017,ht-.017,.015,stone);
    slab(a,.004,.006,.025,.018,.019,sillC);
  }
  for(const lv of [.14,.235,.335,.435]){
    if(ht<=lv+.05)continue;
    for(const u of win){
      const a=u*half;if(enter&&lv<.15&&Math.abs(a)<.07)continue;
      shadow(a,.031,lv,.042,.007);
      slab(a,lv-.005,.011,.049,.005,.025,sillC);
      slab(a,lv+.042,.008,.044,.006,.017,stone);
      const shut=hash(k+Math.round(100*u),Math.round(lv*1000))<.34;
      for(const side of [-1,1]){
        const x=a+side*(shut?.0078:.023);
        slab(x,lv+.001,.009,.014,.04,.005,shutters);
        for(const yy of [.008,.032])q(x-.007,x+.007,lv+yy,lv+yy+.003,lintel,.0125);
      }
      if(!shut){
        q(a-.0013,a+.0013,lv,lv+.042,reedGold,.009);
        q(a-.015,a+.015,lv+.029,lv+.031,reedGold,.009);
      }
    }
  }
  // Shallow balconies and shade cloth at upper windows. The sill stays
  // above the ground-level entrances, with no new collision footprints.
  if(ht>.195&&half>=.2&&(shop||colour>.54)){
    const u=half*(win[k%win.length]),w=Math.min(.148,half*.58);
    slab(u,.128,.034,w+.014,.009,.072,stone);
    slab(u,.133,.064,w+.01,.004,.007,lintel);
    slab(u,.158,.066,w+.012,.004,.006,shutters);
    for(let j=-4;j<=4;j++){
      const a=u+j*w/8;
      slab(a,.137,.065,.004,.022,.004,j%2?shutters:lintel);
      if(j%4===0)slab(a,.12,.032,.006,.01,.062,lintel);
    }
    for(const s of [-1,1])slab(u+s*w/2,.136,.066,.005,.055,.005,lintel);
    for(let j=0;j<9;j++){
      const a=u-w/2+w*j/9,b=a+w/9,dy=.004*Math.sin(Math.PI*j/9);
      e.quad(P0(a,.199,.002),P0(b,.199,.002),P0(b,.193-dy,.071),P0(a,.193-dy,.071),
             j%4===0?sillC:stripe,PL,[cx,-1,cz]);
    }
    if(colour>.35){
      const c=colour>.65?stripe:shutters;
      q(u-.034,u+.017,.111,.16,c,.070);
      for(const y of [.115,.121,.152])q(u-.034,u+.017,y,y+.002,reedGold,.071);
    }
  }
  if(!shop&&!enter){
    const u=(hash(k,7)-.5)*half;
    // Long, low workshop walls. Use the side opposite the wooden door.
    // Frontage depth is kept within the unused 2 m of the original lot.
    if(half===.45&&ht===.11){
      const [gx,,gz]=P0(u<0?.26:-.26,0,0);
      axPlanted.push(['workshop',5*gx+2,5*gz+2,Math.atan2(nx,nz),.125/.242]);
      // The workshop has a half-height enclosure on two sides. Carry the
      // continuous cornice on piers over open bays, and seat the door frame.
      slab(u,.003,-.011,.088,.094,.024,stone);
      for(const d of [-1,1]){
        const width=half-d*u-.044, centre=u+d*(.044+width/2);
        slab(centre,.042,-.003,width,.009,.028,stone);
        const bays=Math.ceil(width/.108);
        for(let j=1;j<bays;j++){
          const post=u+d*(.044+width*j/bays);
          slab(post,.05,-.002,.012,.047,.019,fac[k%6]);
          slab(post,.089,.001,.019,.008,.023,sillC);
        }
      }
    }
    slab(u,.086,.009,.067,.009,.022,stone);
    for(const s of [-1,1])slab(u+.025*s,0,.009,.006,.087,.013,sillC);
    for(let j=0;j<4;j++)q(u-.021+.0106*j,u-.0115+.0106*j,.002,.084,j%2?lintel:doorC,.008);
    for(const y of [.013,.064])q(u-.021,u+.021,y,y+.004,winC,.009);
  }
  if(shop)for(const u of half>.3?[-.5,.5]:[0]){
    const x=u*half;
    // The painted edge, cords and shelves project beyond the flat awning.
    for(const s of [-1,1]){
      slab(x+s*.109,0,.009,.009,.09,.014,lintel);
      slab(x+s*.119,.004,.108,.004,.07,.004,doorC);
    }
    slab(x,.033,.016,.209,.005,.026,reedGold);
    slab(x,.060,.016,.209,.004,.026,reedGold);
    for(let j=0;j<8;j++){
      const a=x-.092+j*.026;
      slab(a,.038,.021,.012,.012+hash(j,k)*.007,.01,j%2?stone:stripe);
      if(j%3!==0)slab(a,.064,.021,.009,.013,.012,j%2?reedGold:sillC);
    }
    for(let j=0;j<12;j++){
      const a=x-.13+j*.26/12,b=a+.26/12;
      const c=j%4===0?stone:stripe,low=.063+.002*Math.sin(j*1.57);
      e.quad(P0(a,low,.111),P0(b,low,.111),P0(b,.073,.111),P0(a,.073,.111),c,PL,inside);
      if(j%4===0)e.quad(P0(a,.101,.01),P0(b,.101,.01),P0(b,.073,.111),P0(a,.073,.111),sillC,PL,[cx,-1,cz]);
    }
  }
}
