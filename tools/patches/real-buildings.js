/*mh-bld*/
  // ---- Architecture for the 3D field (2026-12-08) ------------------------------------------------------------------
  // The buildings of the single towns are put together from a few shared pieces: cones for everything round, columns,
  // arches, domes, vaults, boulders. For the 3D engine these pieces are made here with their own normals, so that a
  // shaft is round and a vault is curved instead of faceted; the flat renderer keeps the old pieces.
  // - cone(): everything of seven or more sides is turned smooth, with as many sides as its size needs.
  // - column(): a plinth, a base with a torus, a shaft with entasis, a necking, an echinus and an abacus.
  // - realColumn() (the great colonnades, 9.5 m): Attic base, plain shaft with entasis, a Corinthian capital with two
  //   rows of acanthus and corner volutes, and the console for a statue. The carving is suggested, not copied from a
  //   particular capital.
  // - Egyptian temple masonry (realF): a torus roll under the cornice and down the corners, and a cavetto cornice.
  // - rock(): boulders with rounded, uneven forms instead of five-sided pyramids.
  (()=>{
    const M=MR,{tri,turn,tube,ball,sheet,col,shade,rng,m,TAU}=M._,K_STONE=13;
    M.cone=(x,y,z,r,rt,h,color,seg,stretch,shift)=>{
      const big=Math.max(r,rt),n=Math.max(seg,big>.25?28:big>.06?18:12),c=col(color),sl=(r-rt)/(h||1e-6),up=[0,1,0];
      const P=(rad,ang,lv,off)=>[x+Math.cos(ang)*rad+off,lv,z+Math.sin(ang)*rad*stretch];
      const N=ang=>{const nx=Math.cos(ang),nz=Math.sin(ang)/stretch,L=Math.hypot(nx,sl,nz)||1;return [nx/L,sl/L,nz/L];};
      for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n,p=P(r,a,y,0),q=P(r,b,y,0),u=P(rt,a,y+h,shift),v=P(rt,b,y+h,shift),na=N(a),nb=N(b);
        tri(q,p,u,nb,na,na,c,c,c);tri(q,u,v,nb,na,nb,c,c,c);
        if(rt)tri([x+shift,y+h,z],v,u,up,up,up,c,c,c);}
      return true;
    };
    M.dome=(x,y,z,r,h,color)=>{const P=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push([r*Math.cos(a),h*Math.sin(a)]);}turn(x,y,z,P,color,{n:28});};
    M.rock=(x,z,seed,stone)=>withMaterial(9,()=>{const R=.32+seed*.16,H=.18+seed*.28,r=rng(seed*77+x*3+z*5);
      ball(x+seed*.03,0,z,R,H*1.15,R*.75,stone,{lat0:-.15,n:14,rows:8,lump:.16,seed:seed*20});
      ball(x+R*.6*(r()-.3),0,z+R*.45*(r()-.5),R*.55,H*.7,R*.5,shade(stone,.93),{lat0:-.15,n:10,rows:6,lump:.2,seed:seed*31+2});});
    M.column=(x,z,h,c,y=0)=>{box(x,y,z,.25,.06,.25,c);
      withMaterial(K_STONE,()=>{turn(x,y+.06,z,[[.105,0],[.118,.012],[.105,.026],[.098,.034],[.094,.04]],c,{n:20});
        const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([.091-.013*t*t+.004*Math.sin(t*Math.PI),.1+(h-.26)*t]);}
        turn(x,y,z,P,c,{n:20});
        turn(x,y,z,[[.078,h-.16],[.086,h-.15],[.08,h-.14],[.085,h-.125],[.105,h-.085],[.125,h-.055],[.128,h-.04]],c,{n:20});});
      box(x,y+h-.04,z,.27,.05,.27,c);};
    M.bigColumn=(x,z,c,ox,oz)=>{const h=m(9.5),r=m(.475),pl=m(.3),bh=m(.36),y0=pl+bh,y1=h-m(1.2);
      box(x,0,z,r*2.75,pl,r*2.75,c);
      withMaterial(K_STONE,()=>{
        turn(x,pl,z,[[r*1.34,0],[r*1.42,bh*.14],[r*1.34,bh*.3],[r*1.2,bh*.36],[r*1.14,bh*.5],[r*1.2,bh*.64],[r*1.27,bh*.74],[r*1.2,bh*.9],[r*1.04,bh]],c,{n:24});
        const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push([r*(1-.14*t*t+.012*Math.sin(t*Math.PI)),y0+(y1-y0)*t]);}
        turn(x,0,z,P,k=>shade(c,.97+.03*((k>>1)%2)),{n:24});
        turn(x,0,z,[[r*.86,y1],[r*.93,y1+m(.03)],[r*.87,y1+m(.07)],[r*.84,y1+m(.1)],[r*.86,y1+m(.5)],[r*.98,y1+m(.85)],[r*1.2,y1+m(1.02)]],c,{n:24});
        for(let tier=0;tier<2;tier++)for(let i=0;i<8;i++){ // two rows of acanthus leaves, their tips turned down
          const a=(i+tier*.5)*TAU/8,ca=Math.cos(a),sa=Math.sin(a),yb=y1+m(.1+tier*.3),lh=m(.44),rr=r*(.87+tier*.02),w=r*.3,G=[];
          for(let j=0;j<=4;j++){const t=j/4,out=rr+r*(.03+.3*t*t*t),yy=yb+lh*t-(j===4?m(.07):0),hw=w*(1-.55*t);
            G.push([[x+ca*out-sa*hw,yy,z+sa*out+ca*hw],[x+ca*(out+r*.03),yy,z+sa*(out+r*.03)],[x+ca*out+sa*hw,yy,z+sa*out-ca*hw]]);}
          sheet(G,shade(c,tier?1:.93));}
        for(let i=0;i<4;i++){const a=(i+.5)*TAU/4,ca=Math.cos(a),sa=Math.sin(a),pts=[]; // the volutes at the corners
          for(let j=0;j<=10;j++){const t=j/10,ang=t*4.4,rad=m(.13)*(1-t*.75),o=r*1.36+Math.cos(ang)*rad-m(.13);pts.push([x+ca*o,y1+m(.86)+Math.sin(ang)*rad,z+sa*o]);}
          tube(pts,m(.035),c,{n:5});}
      });
      box(x,h-m(.17),z,r*2.75,m(.16),r*2.75,c);
      box(x+ox*r*1.15,m(6.2),z+oz*r*1.15,ox?r*1.1:r*1.3,m(.5),oz?r*1.1:r*1.3,c);
      box(x+ox*r*1.25,m(6.05),z+oz*r*1.25,ox?r*.8:r*1.05,m(.15),oz?r*.8:r*1.05,c);
    };
    M.arch=(x,z,w,h,d,color)=>{const r=w*.38,spring=h*.5,roof=h+.12,front=z+d/2,back=z-d/2,n=28,sf=col('#a7805c');
      for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n,ax=x+r*Math.cos(a),bx=x+r*Math.cos(b),ay=spring+r*Math.sin(a),by=spring+r*Math.sin(b);
        quad([ax,ay,front],[bx,by,front],[bx,roof,front],[ax,roof,front],color,(i%2?.97:1));
        quad([bx,by,back],[ax,ay,back],[ax,roof,back],[bx,roof,back],color);
        const na=[-Math.cos(a),-Math.sin(a),0],nb=[-Math.cos(b),-Math.sin(b),0];
        tri([ax,ay,back],[bx,by,back],[bx,by,front],na,nb,nb,sf,sf,sf);tri([ax,ay,back],[bx,by,front],[ax,ay,front],na,nb,na,sf,sf,sf);}
      for(const sign of [-1,1])box(x+sign*(r+w/2)/2,0,z,w/2-r,roof,d,color);
      box(x,roof,z,w+.06,.08,d+.06,color);};
    M.vault=(x,y,z,w,d,h,color)=>withMaterial(6,()=>{const n=18,P=[[],[]];
      for(let i=0;i<=n;i++){const a=Math.PI*i/n,px=x+Math.cos(a)*w*.5,py=y+Math.sin(a)*h;P[0].push([px,py,z-d*.5]);P[1].push([px,py,z+d*.5]);
        if(i){const q=Math.PI*(i-1)/n,qx=x+Math.cos(q)*w*.5,qy=y+Math.sin(q)*h;face([x,y,z+d*.5],[qx,qy,z+d*.5],[px,py,z+d*.5],color);face([x,y,z-d*.5],[px,py,z-d*.5],[qx,qy,z-d*.5],color);}}
      sheet(P,color);});
    // The crown of Egyptian temple masonry: the torus roll and the hollow cornice above it. w: width of the block at
    // the ground, taper: its width at the top as a part of that, H: height of the wall.
    M.cavetto=(x,H,z,w,taper,stone,trim)=>{const hw=w*taper/2,ch=m(.8),tor=m(.1),out=m(.36),ring=[[-1,-1],[1,-1],[1,1],[-1,1]];
      withMaterial(K_STONE,()=>{
        for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4];
          tube([[x+a[0]*hw,H-tor,z+a[1]*hw],[x+b[0]*hw,H-tor,z+b[1]*hw]],tor,trim,{n:8});
          tube([[x+a[0]*w/2,0,z+a[1]*w/2],[x+a[0]*hw,H-tor,z+a[1]*hw]],tor*.8,stone,{n:6});
          const G=[];for(let j=0;j<=7;j++){const t=j/7*Math.PI/2,o=hw+out*(1-Math.cos(t)),yy=H+ch*.84*Math.sin(t);G.push([[x+a[0]*o,yy,z+a[1]*o],[x+b[0]*o,yy,z+b[1]*o]]);}
          sheet(G,(j)=>shade(stone,.94+.012*j));}
      });
      box(x,H+ch*.84,z,2*(hw+out),ch*.16,2*(hw+out),trim);
    };
  })();
/*mh-bld-end*/
