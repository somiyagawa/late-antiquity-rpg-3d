// One batched item per working seller. Use the figure's scale frame, not
// a wrist, so the base can rest on the same plinth after every cycle.
if(spec.alexWalk?.trade){
  const stock=G(), b=bn(), kind=spec.alexWalk.trade;
  stock.name='market-'+kind;
  scale.add(stock);
  torso.userData.stock=stock;
  const ring=(r,y,t,c)=>b.add(ms(r,t,5,18),c,{p:[0,y,0],r:[Math.PI/2,0,0]});
  if(kind==='papyrus'){
    // Uninscribed sheet held between two partly rolled edges. Alternate
    // fibres and let the centre bow away from the line of tension.
    for(let i=-7;i<=7;i++){
      const x=i*.013;
      b.add(nn(.0135,.159,.0019),['#e4c087','#e6c992','#e8ca96','#e2bf86'][(i+7)%4],
        {p:[x,.082,.011*(1-(i/7)**2)],r:[0,.24*i/7,0]});
    }
    for(const d of [-1,1]){
      b.add(Ki(.015,.015,.164,12),'#d1a563',{p:[d*.103,.082,0]});
      b.add(Ki(.009,.009,.165,10),'#775330',{p:[d*.103,.082,0]});
    }
  }else if(kind==='cloth'){
    // A folded length with softly corrugated warp and a band of coloured weft.
    for(let i=-7;i<=7;i++){
      const x=i*.014,z=.014*Math.cos(i*.86);
      const strip=(y,h,c)=>b.add(nn(.0148,h,.006),c,{p:[x,y,z],r:[0,.68*Math.sin(i*.86),0]});
      strip(.017,.034,'#963b29');
      strip(.042,.016,i%2?'#e2ae48':'#9e482e');
      strip(.054,.008,'#eddaae');
      strip(.099,.082,'#9f4833');
    }
  }else if(kind==='fish'){
    for(let j=-2;j<=2;j++)b.add(nn(.197,.012,.033),'#ac7246',{p:[0,.008,.034*j]});
    for(const d of [-1,1])b.add(nn(.01,.031,.17),'#855433',{p:[.099*d,.016,0]});
    for(let j=-1;j<=1;j++){
      const d=j?-1:1;
      b.add(_i(.019,10,6),'#8dabae',{p:[d*.011,.031,j*.052],s:[3.53,.87,1.11]});
      for(const a of [-1,1])b.add(_i(.008,6,4),'#56696c',
        {p:[-d*.065,.024,j*.052+.008*a],s:[2.47,.42,.88],r:[0,d*a*.49,0]});
      b.add(_i(.0042,6,4),'#302923',{p:[d*.059,.043,j*.052]});
    }
  }else if(kind==='baskets'||kind==='fruit'){
    b.add(En([[0,0],[.064,0],[.093,.064],[.101,.083],[.094,.083],[.057,.009],[0,.009]],16),'#b98348');
    for(let j=0;j<4;j++)ring(.068+.01*j,.007+.024*j,.0038,j%2?'#e7b966':'#793320');
    if(kind==='fruit'){
      for(let j=0;j<=7;j++){
        const a=j*Math.PI/3, r=j<6?.058:0, y=j===7?.111:.074;
        const x=r*Math.cos(a),z=r*Math.sin(a);
        b.add(_i(.029,8,5),['#98321c','#c34b24','#d48538'][j%3],{p:[x,y,z]});
        b.add(Ki(.008,.005,.012,5),'#884320',{p:[x,y+.03,z]});
      }
    }
  }else if(kind==='glass'){
    // A rounded body, kicked base and short neck. Thin green reflections
    // on opaque glass avoid a separate alpha pass through the crowd.
    b.add(En([[0,.009],[.026,.001],[.042,.004],[.051,.019],[.054,.046],[.046,.064],
      [.017,.084],[.016,.118],[.022,.12],[.021,.125],[.013,.125],[.011,.095]],16),'#589d8a');
    ring(.021,.122,.003,'#c6e1bc');
    ring(.038,.005,.002,'#83bca7');
    for(const d of [-1,1])b.add(Ki(.0017,.0028,.029,5),'#b4d7b8',{p:[d*.024,.04,.046]});
  }else{
    // Hollow red slipped bowl: foot ring, flared wall and returned rim.
    b.add(En([[0,.008],[.042,.008],[.042,0],[.05,0],[.05,.009],[.081,.029],
      [.103,.071],[.108,.079],[.107,.085],[.099,.085],[.093,.070],
      [.074,.036],[.038,.017],[0,.017]],20),'#bc5631');
    ring(.105,.082,.004,'#e2a065');
    ring(.096,.059,.002,'#752f23');
  }
  addBn(stock,b);
  // Reuse scratch vectors. No mesh or material creation in the frame loop.
  stock.userData.ik={down:new O(0,-1,0),to:new O(),axis:new O(),pole:new O(),lower:new O(),
    inv:torso.quaternion.clone()};
}
