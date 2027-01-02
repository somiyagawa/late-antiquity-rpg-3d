// One batched item per working seller. Use the figure's scale frame, not
// a wrist, so the base can rest on the same plinth after every cycle.
if(spec.alexWalk?.trade){
  const stock=G(), b=bn(), kind=spec.alexWalk.trade;
  stock.name='market-'+kind;
  scale.add(stock);
  torso.userData.stock=stock;
  const ring=(r,y,t,c)=>b.add(ms(r,t,5,18),c,{p:[0,y,0],r:[Math.PI/2,0,0]});
  if(kind==='papyrus'){
    // Recto fibres run along the roll, verso across. The blank sample,
    // enlarged grain and two rolled ends are conjectural, not a facsimile.
    // https://www.metmuseum.org/essays/papyrus-in-ancient-egypt
    // Third-century Egyptian roll comparison (Oxyrhynchos, not Alexandria)
    // https://papyri.info/current/62911
    const point=(u,v,face)=>[u*.097,.0025+.159*v,.011*(1-u*u)+face*.00085];
    function strip(l,r,a,h,n,face,colour){
      const xyz=[];
      for(let j=0;j<n;j++){
        const x=l+(r-l)*j/n,y=l+(r-l)*(j+1)/n;
        const p=point(x,a,face),q=point(y,a,face),t=point(x,h,face),w=point(y,h,face);
        if(face>0)xyz.push(...p,...q,...t,...q,...w,...t);
        else xyz.push(...p,...t,...q,...q,...t,...w);
      }
      const geo=new T.Geometry();
      geo.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      geo.computeVertexNormals();b.add(geo,colour);
    }
    const bands=[0,.053,.14,.26,.31,.42,.56,.62,.71,.84,.94,1];
    for(let i=1;i<bands.length;i++){
      strip(-1,1,bands[i-1],bands[i],4,1,['#dfba7f','#ecd19f','#e7c68d','#f2d8a8'][i%4]);
    }
    for(let i=0;i<8;i++)strip(i*.25-1,i*.25-.75,0,1,1,-1,i%2?'#d3ab72':'#dfbb88');
    for(const d of [-1,1]){
      b.add(Ki(.015,.015,.164,12),'#d1a563',{p:[d*.103,.082,0]});
      b.add(Ki(.009,.009,.165,10),'#775330',{p:[d*.103,.082,0]});
    }
  }else if(kind==='cloth'){
    // Karanis, KM 11567 (striped weft band) and KM 22561 (double-faced
    // wool taqueté). Enlarge the repeats for field scale. Each crease has
    // the same horizontal run and absolute depth, so the seller can open
    // the sheet by flattening the folds without stretching its weft.
    const checks=!!(spec.seed&8),faces=new Map();
    const levels=checks?[0,.017,.034,.051,.068,.085,.102,.119,.136]:
      [0,.006,.026,.029,.052,.055,.095,.131,.136];
    const folds=[0,.014,0,-.014];
    const ground=['#79543a','#9e7652','#c09a67',null,'#c09a67','#a17a54','#a47e58','#855f41'];
    const point=(i,j)=>[(i-8)*.013,levels[j]+.009*((i-8)/8)**2,folds[i%4]];
    const colour=(i,j)=>{
      if(checks)return ((i>>1)+j)%2?'#982f2b':'#252c47';
      return ground[j]||(i%2?'#dca843':'#a03825');
    };
    // The shared figure material already draws both sides.
    for(let i=0;i<16;i++)for(let j=0;j<8;j++){
      const l=point(i,j),r=point(i+1,j),u=point(i,j+1),v=point(i+1,j+1);
      const c=colour(i,j);
      if(!faces.has(c))faces.set(c,[]);
      faces.get(c).push(...l,...r,...u,...r,...v,...u);
    }
    for(const [c,xyz] of faces){
      const g=new T.Geometry();
      g.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      g.computeVertexNormals();b.add(g,c);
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
  }else if(kind==='fruit'){
    // Palm-leaf colours after Karanis KM 3364. The vessel shape and
    // arrangement are a reconstruction, not an inventory from this street.
    const dyes=['#ac713f','#d6aa65','#a54832','#72432c'];
    b.add(En([[0,0],[.081,0],[.099,.080],[.094,.080],[.079,.009],[0,.009]],18),'#81512e');
    const weave=[[],[],[],[]];
    const at=(i,j)=>{
      const a=(i+.47*j)*Math.PI/12,r=.0824+.0036*j;
      return [r*Math.cos(a),.016*j,r*Math.sin(a)];
    };
    for(let i=0;i<24;i++)for(let j=0;j<5;j++){
      const a=at(i,j),c=at(i+1,j),u=at(i,j+1),v=at(i+1,j+1);
      weave[j===2?(i%3?2:1):(i+j)%4===0?3:(i+j)%2].push(...a,...u,...c,...u,...v,...c);
    }
    function faces(xyz,colour){
      const g=new T.Geometry();
      g.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      g.computeVertexNormals();b.add(g,colour);
    }
    weave.forEach((xyz,i)=>faces(xyz,dyes[i]));
    ring(.097,.080,.004,'#d8a965');
    // Seven on the floor, three nested in the gaps between triplets.
    // A fruit in the upper layer touches the three below, not their centres.
    const radius=.026, pitch=2*radius, offset=pitch/Math.sqrt(3);
    const rise=Math.sqrt(pitch*pitch-offset*offset);
    const colours=['#983623','#b74a2b','#ca7136','#a73c24','#c99441'];
    const crown=[];
    for(let j=0;j<10;j++){
      const top=j>=7;
      const a=top?Math.PI/6+(j-7)*2*Math.PI/3:j*Math.PI/3;
      const r=top?offset:j?pitch:0;
      const x=r*Math.cos(a),z=r*Math.sin(a),y=.009+radius+(top?rise:0);
      b.add(_i(radius,8,6),colours[j%5],{p:[x,y,z]});
      if(!top)continue; // lower calyces turned out of sight
      const point=(t,w,h)=>[x+w*Math.cos(t),y+h,z+w*Math.sin(t)];
      for(let k=0;k<6;k++){
        const t=a+k*Math.PI/3;
        const l=point(t,.006,.024),m=point(t+Math.PI/6,.010,.035),n=point(t+Math.PI/3,.006,.024);
        crown.push(...l,...m,...n,...n,...m,...l);
      }
    }
    faces(crown,'#803621');
  }else if(kind==='baskets'){
    b.add(En([[0,0],[.064,0],[.093,.064],[.101,.083],[.094,.083],[.057,.009],[0,.009]],16),'#b98348');
    for(let j=0;j<4;j++)ring(.068+.01*j,.007+.024*j,.0038,j%2?'#e7b966':'#793320');
  }else if(kind==='glass'){
    // Met 1980.211.2 (Egypt, probably Fayum, third century CE).
    // Keep the 22.2:17.8 envelope at figure scale. The wall profile,
    // return at the mouth and green tints are interpretive.
    const radius=.125*17.8/(2*22.2);
    const wall=[[.029,.002],[.039,.009],[.047,.022],[radius,.039],
      [.048,.054],[.042,.067],[.031,.077],[.020,.083],[.016,.089],[.016,.117]];
    // Recess the underside inside a flat contact ring. Shade the inside
    // of the bore separately so the mouth reads even without transmission.
    b.add(En([[0,.011],[.014,.008],[.022,0],[.026,0],wall[0]],16),'#4d7252');
    b.add(En(wall,16),'#89ad70');
    b.add(En([wall[9],[.021,.120],[.021,.123],[.019,.125],[.014,.125],[.012,.122]],16),'#c3d991');
    b.add(En([[.012,.122],[.012,.09],[.019,.079],[0,.072]],16),'#385943');
    // Interpolate within the lathe facets. Highlights follow the swollen
    // shoulder rather than projecting straight rods past the silhouette.
    function gleam(segment,first,widths,colour){
      const xyz=[],a=segment*Math.PI/8,c=a+Math.PI/8;
      const edge=(j,d)=>{
        const [r,h]=wall[first+j],t=.5+d*widths[j];
        return [(r+.00018)*((1-t)*Math.sin(a)+t*Math.sin(c)),h,
                (r+.00018)*((1-t)*Math.cos(a)+t*Math.cos(c))];
      };
      for(let j=1;j<widths.length;j++){
        const l=edge(j-1,-1),r=edge(j-1,1),u=edge(j,-1),v=edge(j,1);
        xyz.push(...l,...r,...u,...r,...v,...u);
      }
      const g=new T.Geometry();
      g.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      g.computeVertexNormals();b.add(g,colour);
    }
    gleam(-2,2,[.02,.12,.18,.23,.13,.03],'#edf4ce');
    gleam(2,1,[.03,.09,.12,.04],'#cfe3a9');
    gleam(-1,8,[.06,.16],'#e6f2c1');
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
