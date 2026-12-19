// v15_med_ship only. Metres in ship space before place(). Both structures
// clear the last tile edges at +/-11.1 m, including the two exit arrows.
function eastMedDeck(F){
  const tar='#392619',oak='#77492e',pine='#b98451',red='#954531';
  const floor=x=>F.sheer(x/F.Lh);
  const aft=-13.45,fore=-11.74,sill=floor(aft)+.08,top=sill+1.86;
  withMaterial(K_WOOD,()=>{
    // Raised sole, stepped down to the level part of the deck.
    slab(aft,fore,0,sill,-1.51,1.51,tar,'b');
    for(let i=0;i<2;i++)slab(fore+i*.28,fore+(i+1)*.28,0,sill*(2-i)/3,-.61,.61,oak,'b');
    slab(aft,fore,sill-.08,sill,-1.56,1.56,pine);
    slab(aft,aft+.09,sill,top,-1.5,1.5,oak);
    for(const s of [-1,1]){
      for(let i=0;i<9;i++){
        const y=sill+i*.20,c=[pine,'#a66e43','#b77947',red][i===7?3:i%3];
        slab(fore-.09,fore,y,y+.198,s<0?-1.5:.43,s<0?-.43:1.5,c);
        slab(aft,fore,y,y+.198,s*1.48-.05,s*1.48+.05,c);
      }
      for(const z of [.44,1.48])slab(fore-.12,fore+.055,sill,top,s*z-.06,s*z+.06,tar);
      slab(aft-.05,aft+.1,sill,top,s*1.48-.09,s*1.48+.09,tar);
      // Cross beams protrude just beyond the eaves.
      slab(aft-.09,fore+.13,top-.16,top,s*1.5-.07,s*1.5+.07,oak);
    }
    slab(fore-.11,fore+.06,top-.21,top,-1.6,1.6,tar);
    for(let i=0;i<14;i++){
      const z=-1.75+i*.25;
      slab(aft-.16,fore+.20,top,top+.084,z,z+.248,i%2?oak:'#956442');
    }
    // Horizontal windlass to port, forward of the walking surface.
    const x=12.18,z=-2.05,y=floor(x)+.84;
    const axle=(a,b,r,c)=>tube([[a,y,z],[b,y,z]],r,c,{n:12});
    for(const s of [-1,1]){
      const u=x+s*.49;
      slab(u-.13,u+.13,floor(u)-.07,y+.19,z-.17,z+.17,oak);
      slab(u-.15,u+.15,y+.12,y+.22,z-.19,z+.19,pine);
      axle(u-.08,u+.08,.22,tar);
      axle(x+s*.72-.06,x+s*.72+.06,.18,oak);
      tube([[x+s*.72,y-.48,z-s*.22],[x+s*.72,y+.48,z+s*.22]],.045,pine,{n:7});
    }
    axle(x-.82,x+.82,.119,tar);
    axle(x-.38,x+.38,.17,oak);
    withMaterial(K_ROPE,()=>{
      const flax='#c8a36c',turns=10;
      const coil=Array.from({length:turns*10+1},(_,i)=>{
        const a=i*Math.PI/5;
        return [x+.30-i*.006,y+.196*Math.cos(a),z-.196*Math.sin(a)];
      });
      tube(coil,.029,flax,{n:5,cap:false});
      const ax=.8*F.Lh,edge=-F.hb(.8);
      tube([coil[coil.length-1],[x-.30,y+.18,z-.28],
            [ax-1,floor(ax)+1.03,edge+.2],[ax-1,floor(ax)+1.02,edge-.16],
            [ax-1,floor(ax)+.68,edge-.16]],.03,flax);
    });
    // A low wicker travel basket is lashed against the port rail beside the
    // aft cabin. Its presence and position are a functional reconstruction;
    // it is scenery only and does not add an inventory or collision volume.
    const bx=-12.75,bz=1.88,by=floor(bx)+.08,reed='#b89158',darkReed='#82603e';
    for(let i=0;i<5;i++){
      const y0=by+i*.055,y1=y0+.035;
      slab(bx-.33,bx+.33,y0,y1,bz-.22,bz-.19,i%2?darkReed:reed);
      slab(bx-.33,bx+.33,y0,y1,bz+.19,bz+.22,i%2?darkReed:reed);
      slab(bx-.33,bx-.30,y0,y1,bz-.19,bz+.19,i%2?reed:darkReed);
      slab(bx+.30,bx+.33,y0,y1,bz-.19,bz+.19,i%2?reed:darkReed);
    }
    for(let i=-3;i<=3;i++)slab(bx+i*.09-.035,bx+i*.09+.035,by+.29,by+.32,bz-.21,bz+.21,i%2?reed:darkReed);
    withMaterial(K_ROPE,()=>{
      tube([[bx-.35,by+.34,bz],[bx+.35,by+.34,bz]],.012,'#7e5b39',{n:5});
      tube([[bx,by+.34,bz-.23],[bx,by+.34,bz+.23]],.012,'#7e5b39',{n:5});
    });
  });
}
