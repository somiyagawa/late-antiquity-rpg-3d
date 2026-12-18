// Local dressing of the berthed grain ship. Follow the original hull stations,
// retaining the painted panels, steering oars and the original displacement.
if(o.isis){
  const honey=col('#b58348'),cedar=col('#74422b'),tar=col('#281f1b'),ochre=col('#b64a2d');
  const t=top(.2),w=wid(.2);
  for(const s of [-1,1]){
    const deckAt=(u,y)=>[xs(u),top(u)+L*y,s*wid(u)];
    for(let i=0;i<lines.length-1;i++){
      const a=lines[i],b=lines[i+1];
      for(const [j,r,c] of [[0,.0028,honey],[1,.0019,tar],[2,.0017,honey],[3,.0014,tar]]){
        const edge=v=>[v.ring[j][0],v.ring[j][1],s*v.ring[j][2]*1.006];
        rod(edge(a),edge(b),L*r,c);
      }
    }
    for(let i=0;i<22;i++){
      const u=.06+.041*i;
      // Shoreward opening above the loading boards (u=.518).
      if(s===1&&i===11)continue;
      rod(deckAt(u,-.006),deckAt(u,.026),L*.0025,cedar);
      if(i===9||i===10||i===21)continue;
      for(const h of [.011,.023])rod(deckAt(u,h),deckAt(u+.041,h),L*.00165,h===.011?cedar:honey);
    }
    const z=s*w*.66;
    for(let i=0;i<5;i++){
      const x=xs(.136+.032*i);
      box(x,t+L*.012,z,L*.024,L*.025,L*.003,tar);
      for(const j of [-1,1])box(x+j*L*.011,t+L*.011,z*1.04,L*.004,L*.028,L*.003,wood);
      box(x,t+L*.003,z*1.03,L*.028,L*.006,L*.003,ochre);
    }
    for(const h of [.01,.039,.046])box(xs(.2),t+L*h,z*1.08,L*.17,L*.003,L*.005,honey);
    // Small arched fabric sunshade, on struts above the cabin.
    for(const u of [.124,.28])rod([xs(u),t+L*.05,z],[xs(u),t+L*.082,z],L*.0021,wood);
    for(let i=0;i<9;i++){
      const end=(j,k)=>[xs(.108+j*.021),t+L*(.099-.018*k*k-.006*Math.sin(j*Math.PI/9)),z*k*1.12];
      for(let j=0;j<3;j++)both(end(i,j/3),end(i+1,j/3),end(i+1,(j+1)/3),end(i,(j+1)/3),i%4===0?ochre:linen);
    }
    // Shrouds and transverse lashings.
    const stay=(u,h)=>deckAt(u,.003).map((x,j)=>x+([mx,hy,0][j]-x)*h);
    for(const u of [.29,.38,.45,.64,.72,.78])rod(stay(u,0),stay(u,1),L*.00099,rope);
    for(let j=1;j<=18;j++)rod(stay(.38,j*.04),stay(.45,j*.04),L*.00073,wood);
    for(const u of [.29,.78])rod([mx,hy,s*Y*.94],deckAt(u,0),L*.001,rope);
    for(let j=0;j<3;j++){
      const u=.42+j*.1,x=xs(u),z=s*wid(.5)*.45,y=top(.5)+L*.012;
      for(const h of [0,.02])box(x,y+h*L,z,.043*L,L*.004,L*.038,cedar);
      for(const dx of [-.012,.012])box(x+L*dx,y,z,.003*L,.027*L,.037*L,linen2);
      for(const dx of [-.02,.02])box(x+L*dx,y,z,.003*L,.025*L,.037*L,wood);
    }
  }
  for(let j=0;j<10;j++)box(mx,mt+L*(.04+j*.054),0,L*.021,L*.005,L*.021,honey);
}
// A coasting merchantman alongside the timber stage, not the grain ship.
if(o.boarding){
  const umber=col('#623523'),golden=col('#d69752'),red=col('#953928');
  for(const sign of [-1,1]){
    const at=(u,h)=>[xs(u),top(u)+L*h,sign*wid(u)];
    for(let j=1;j<lines.length;j++){
      const edge=(p,h)=>[p.x,p.t+L*h,sign*p.w];
      for(const [h,c] of [[0,golden],[-.012,red],[-.026,golden]])
        rod(edge(lines[j-1],h),edge(lines[j],h),L*.0026,c);
    }
    for(let i=0;i<=16;i++){
      const u=.1+i*.05;
      if(sign===1&&i===5)continue;
      rod(at(u,0),at(u,.034),L*.003,umber);
      if(i<16&&!(sign===1&&(i===4||i===5)))rod(at(u,.032),at(u+.05,.032),L*.0028,golden);
    }
    // Shrouds leave the landing gap clear. Bound folds under the yard.
    for(const u of [.28,.46,.66,.74])rod(at(u,0),[mx,hy,0],L*.0015,rope);
    for(let i=0;i<6;i++){
      const z=sign*Y*.154*i, dz=sign*Y*.077;
      const a=[mx+.01*L,hy-.012*L,z],b=[a[0],hy-.03*L,z+dz];
      rod(a,b,.009*L,linen);rod(b,[a[0],a[1],z+2*dz],.009*L,linen2);
      rod([mx,hy+.007*L,z],[mx+.022*L,hy-.022*L,z],L*.002,umber);
    }
  }
}
