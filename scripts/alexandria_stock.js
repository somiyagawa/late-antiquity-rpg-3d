// One batched item per working seller. Use the figure's scale frame, not
// a wrist, so the base can rest on the same plinth after every cycle.
if(spec.alexWalk?.trade){
  const stock=G(), b=bn(), kind=spec.alexWalk.trade;
  stock.name='market-'+kind;
  scale.add(stock);
  torso.userData.stock=stock;
  const ring=(r,y,t,c)=>b.add(ms(r,t,5,18),c,{p:[0,y,0],r:[Math.PI/2,0,0]});
  if(kind==='papyrus'){
    // Keep the horizontal fibres inside each turn. Blank stock with enlarged grain.
    // https://www.metmuseum.org/essays/papyrus-making-in-egypt
    // https://apps.lib.umich.edu/files/collections/papyrus/exhibits/writing/homer_roll.html
    // Third-century Egyptian roll comparison (Oxyrhynchos, not Alexandria)
    // https://papyri.info/current/62911
    const point=(u,v,face)=>[u*.103,.164*v,-.015+face*.00045];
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
    const bands=[0,.028,.14,.26,.279,.42,.55,.596,.71,.84,.87,1];
    for(let i=1;i<bands.length;i++){
      strip(-1,1,bands[i-1],bands[i],4,1,['#e6c48e','#efd19a','#eac993','#efd5a5'][i%4]);
    }
    for(let i=0;i<8;i++)strip(i*.25-1,i*.25-.75,0,1,1,-1,i%2?'#d3ab72':'#dfbb88');
    for(const d of [-1,1]){
      // Hollow ends. Pale cut edges surround a darker inner wall.
      const at={p:[d*.103,0,0]};
      b.add(En([[.008,0],[.015,0]],10),'#b78043',at);
      b.add(En([[.015,.164],[.008,.164]],10),'#ffdfa2',at);
      b.add(En([[.008,.164],[.008,0]],10),'#80532e',at);
      const arc=Math.PI/5;
      for(let j=0;j<10;j++){
        b.add(En([[.015,0],[.015,.164]],1,j*arc,arc),j%2?'#c99756':'#e1b774',at);
      }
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
      return ground[j];
    };
    // The shared figure material already draws both sides.
    for(let i=0;i<16;i++)for(let j=0;j<8;j++){
      const l=point(i,j),r=point(i+1,j),u=point(i,j+1),v=point(i+1,j+1);
      // Alternate both weft colours within each pleat. A stripe tied
      // to each face used to disappear at oblique viewing angles.
      if(!checks&&j===3){
        const mid=(a,b)=>a.map((v,k)=>(v+b[k])*.5);
        const m=mid(l,r),n=mid(u,v);
        for(const c of ['#a03825','#dca843'])if(!faces.has(c))faces.set(c,[]);
        faces.get('#a03825').push(...l,...m,...u,...m,...n,...u);
        faces.get('#dca843').push(...m,...r,...n,...r,...v,...n);
        continue;
      }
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
    // Keep the rails flush with the bottom of the slats. Three fish lie on their
    // sides. Modern Mugil cephalus is a shape reference only (see notes).
    for(let j=-2;j<=2;j++)b.add(nn(.188,.014,.034),j%2?'#ac7246':'#b67f50',{p:[0,.007,.034*j]});
    for(const d of [-1,1])b.add(nn(.01,.032,.17),'#855433',{p:[.099*d,.016,0]});
    const groups=new Map();
    function face(c,...pts){
      if(!groups.has(c))groups.set(c,[]);
      const xyz=groups.get(c);
      for(const p of pts)xyz.push(...p);
    }
    const back='#395e60',fin='#587577',silver='#d2ddd1';
    const skin=['#afc6c1','#e7e6d2',silver,'#829c99','#607f81',back,'#608d90','#94adab'];
    // x, thickness and depth in thousandths of figure height.
    const profile=[[-61,4,5],[-47,6,8],[-26,10,14],[0,12,17],
      [24,12,17],[43,11,15],[60,9,13],[72,6,9],[77,3,5]];
    for(let j=-1;j<=1;j++){
      const d=j?-1:1;
      const at=(x,y,z)=>[d*x*.001,.026+y*.001,j*.055+d*z*.001];
      const rows=profile.map(([x,h,r])=>Array.from({length:8},(_,i)=>
        at(x,h*Math.cos(i*Math.PI/4),r*Math.sin(i*Math.PI/4))));
      for(let i=0;i<8;i++){
        const k=(i+1)%8;
        for(let n=1;n<rows.length;n++){
          const a=rows[n-1],c=rows[n];
          face(skin[i],a[i],a[k],c[i],a[k],c[k],c[i]);
        }
        face(fin,rows[0][k],rows[0][i],at(-63,0,0));
        face('#728989',rows[8][i],rows[8][k],at(79,0,0));
      }
      // Forked tail, two separate dorsal fins, anal and folded pectoral.
      for(const s of [-1,1]){
        face(fin,at(-57,0,5*s),at(-86,-4,17*s),at(-76,-4,0),
          at(-57,0,5*s),at(-76,-4,0),at(-57,0,0));
      }
      face(back,at(15,0,-16),at(3,-3,-24),at(-3,0,-16),
        at(-22,0,-14),at(-38,-4,-21),at(-39,0,-9));
      face(fin,at(-18,0,14),at(-37,-3,20),at(-36,0,10));
      face('#527a7b',at(40,11.6,-2),at(15,12.6,1),at(38,11.6,5));
      for(const z of [-5,6]){
        for(let n=2;n<5;n++){
          const [x,h]=profile[n], [u,v]=profile[n+1];
          const mark=(a,t,l)=>at(a,t+.27-.29*Math.abs(l),l);
          face('#779996',mark(x,h,z),mark(x,h,z+1.3),mark(u,v,z),
            mark(u,v,z),mark(x,h,z+1.3),mark(u,v,z+1.3));
        }
      }
      for(let i=0;i<8;i++){
        const eye=(k,r)=>at(59+r*Math.cos(k*Math.PI/4),9.5-.13*r*Math.cos(k*Math.PI/4)-.28*Math.abs(r*Math.sin(k*Math.PI/4)-2),r*Math.sin(k*Math.PI/4)-2);
        face('#d4b36b',eye(i,4),eye(i+1,4),eye(i,2.6),eye(i+1,4),eye(i+1,2.6),eye(i,2.6));
        face('#182b32',eye(i,2.6),eye(i+1,2.6),eye(0,0));
      }
    }
    for(const [c,xyz] of groups){
      const g=new T.Geometry();
      g.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      g.computeVertexNormals();b.add(g,c);
    }
  }else if(kind==='fruit'){
    // Palm-leaf colours after Karanis KM 3364. The vessel shape and
    // arrangement are a reconstruction, not an inventory from this street.
    const dyes=['#d6aa65','#a54832','#72432c'];
    b.add(En([[0,0],[.081,0],[.099,.080],[.094,.080],[.079,.009],[0,.009]],18),'#81512e');
    const weave=dyes.map(()=>[]);
    const at=(i,j)=>{
      const a=(i+.47*j)*Math.PI/12,r=.0824+.0036*j;
      return [r*Math.cos(a),.016*j,r*Math.sin(a)];
    };
    for(let i=0;i<24;i++)for(let j=0;j<5;j++){
      const a=at(i,j),c=at(i+1,j),u=at(i,j+1),v=at(i+1,j+1);
      // Pale strips float across diagonal red and brown plaits (KM 3364).
      // Repeat a small nested rectangle three times around the basket.
      const col=i%8,edge=col<7&&(j===0||j===4||col===0||col===6);
      const inset=j===2&&col>=2&&col<=4;
      weave[edge||inset?0:(i%2?1:2)].push(...a,...u,...c,...u,...v,...c);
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
      // A differently oriented blush per fruit, baked into the batch once.
      const {position:pos,color}=b.list[b.list.length-1].attributes;
      const ca=Math.cos(a+.7),sa=Math.sin(a+.7);
      for(let i=0;i<pos.count;i++){
        const cheek=((pos.getX(i)-x)*ca+(pos.getZ(i)-z)*sa)/radius;
        const light=.74+.26*(pos.getY(i)-y)/radius;
        const tint=mhStep(-.6,.85,cheek);
        color.setXYZ(i,light*(color.getX(i)+.12*tint),
          light*color.getY(i)*(1.55-1.34*tint),light*color.getZ(i)*(1.1-.56*tint));
      }
      const point=(t,w,h)=>[x+w*Math.cos(t),y+h,z+w*Math.sin(t)];
      for(let k=0;k<6;k++){
        const t=a+k*Math.PI/3;
        const u=t+Math.PI/3;
        const base=point(t,.007,.023),next=point(u,.007,.023);
        const l=point(t,.006,.029),m=point(t+Math.PI/6,.010,.035),n=point(u,.006,.029);
        crown.push(...base,...l,...next,...next,...l,...n,
          ...base,...next,...l,...next,...n,...l,...l,...m,...n,...n,...m,...l);
      }
    }
    faces(crown,'#803621');
  }else if(kind==='baskets'){
    // Maghagha, Met 12.182.79a. Keep the 30 x 11.5 x 21 cm proportions.
    // Empty, lid off. The strand spacing and colours are interpretive.
    const halfDepth=.10*11.5/30,straight=.10-halfDepth;
    const palette=['#54331e','#855032','#ac713f','#c69254','#e6b871','#f7d495'];
    const faces=palette.map(()=>[]);
    // Two straight runs and two rounded ends. Share vertices between bands.
    function course(y,scale){
      const points=[];
      for(const d of [1,-1]){
        for(let i=0;i<10;i++)points.push([d*straight*(i/5-1)*scale,y,d*halfDepth*scale]);
        for(let i=0;i<6;i++){
          const a=i*Math.PI/6;
          points.push([d*(straight+halfDepth*Math.sin(a))*scale,y,d*halfDepth*Math.cos(a)*scale]);
        }
      }
      return points;
    }
    const levels=[[0,.86],[.006,.87],[.020,.89],[.034,.91],
      [.047,.91],[.060,.93],[.073,.96],[.088,.95],[.102,.97],
      [.121,1],[.131,.986],[.140,.96],[.140,.88],[.009,.80]];
    const rows=levels.map(([y,r])=>course(y,r));
    for(let i=0;i<32;i++){
      const k=(i+1)%32;
      faces[1].push(0,0,0,...rows[0][k],...rows[0][i]);
      faces[0].push(0,.009,0,...rows[13][i],...rows[13][k]);
      for(let j=0;j<13;j++){
        const a=rows[j],b=rows[j+1];
        const binding=j===1||j===2||j===5||j===8;
        const c=j===12?1:j===11?5:binding?4:((i+j)%3===0?1:2);
        faces[c].push(...a[i],...a[k],...b[k]);
        faces[j===12?1:binding?3:j===11?4:c+1].push(...a[i],...b[k],...b[i]);
      }
    }
    // Two transverse partitions meet the tapered lining. Highlight the
    // top edge so the cells read against the dark floor at field scale.
    for(const d of [-1,1]){
      const x=.030*d,l=x-.0025,r=x+.0025;
      const h=.133,t=halfDepth*(.8+.08*(h-.009)/.131),u=halfDepth*.8;
      for(const a of [l,r]){
        const z=a===l?1:-1;
        faces[2].push(a,.009,-u*z,a,.009,u*z,a,h,t*z,a,.009,-u*z,a,h,t*z,a,h,-t*z);
      }
      faces[5].push(l,h,t,r,h,t,r,h,-t,l,h,t,r,h,-t,l,h,-t);
    }
    faces.forEach((xyz,i)=>{
      const g=new T.Geometry();
      g.setAttribute('position',new T.Attribute(new Float32Array(xyz),3));
      g.computeVertexNormals();b.add(g,palette[i]);
    });
  }else if(kind==='glass'){
    // Met 1980.211.2 (Egypt, probably Fayum, third century CE).
    // Keep the 22.2:17.8 envelope at figure scale. The wall profile,
    // return at the mouth and green tints are interpretive.
    const radius=.125*17.8/(2*22.2);
    const wall=[[.029,.002],[.039,.009],[.047,.022],[radius,.039],
      [.048,.054],[.042,.067],[.031,.077],[.020,.083],[.016,.089],[.016,.117]];
    // Recess the underside inside a flat contact ring. Shade the inside
    // of the bore separately so the mouth reads even without transmission.
    // Shade the recess separately from the contact ring, in the same batch.
    b.add(En([[0,.011],[.014,.008]],16),'#90b871');
    b.add(En([[.014,.008],[.022,0]],16),'#537a4e');
    b.add(En([[.022,0],[.026,0]],16),'#b6ce87');
    b.add(En([[.026,0],wall[0]],16),'#658c59');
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
    // P40 comparisons and limits of the reconstruction in docs/alexandria-market.md.
    // One lower wall left bare, the other with two rows of roulette marks.
    const tooled=!!(spec.seed&8),width=tooled?1:18/19;
    const slip=tooled?'#ce784c':'#ae482b',n=20;
    const section=(points,c)=>b.add(En(points.map(([r,y])=>[r*width,y]),n),c);
    section([[0,.007],[.04,.007],[.04,0],[.049,0],[.049,.009],
      [.076,.026],[.09,.044]],tooled?'#ad5536':'#da9962');
    // Divide the wall itself into facets so the bands cannot detach or flicker.
    const shoulder=[[.09,.044],[.093,.048],[.096,.052],[.099,.056],[.102,.060]];
    if(tooled){
      const arc=2*Math.PI/n;
      for(let j=0;j<4;j++){
        const pair=shoulder.slice(j,j+2);
        if(j%2)b.add(En(pair,n),slip);
        else for(let i=0;i<n;i++){
          b.add(En(pair,1,i*arc,arc),(i+j/2)%2?'#97462c':'#e6a26b');
        }
      }
    }else section([shoulder[0],shoulder[4]],slip);
    section([[.102,.060],[.1,.09],[.109,.093],[.109,.099]],slip);
    section([[.109,.099],[.106,.102],[.096,.102],[.092,.095]],'#e09259');
    section([[.092,.095],[.093,.062],[.082,.045],[.065,.03],
      [.038,.016],[0,.016]],tooled?'#bc603c':'#953821');
    stock.userData.bowlGrip=.1015*width+.014;
  }
  addBn(stock,b);
  if(kind==='papyrus'){
    // The outermost sheet vertices share the motion of the adjacent roll.
    // Interior columns run only as far as 3/4 of the half-width. Translate
    // both cylinders rigidly and expose more blank material between them.
    const g=stock.children[0].geometry,pos=g.attributes.position;
    const weights=new Float32Array(pos.count),rest=new Float32Array(pos.count);
    for(let i=0;i<pos.count;i++){
      const x=rest[i]=pos.getX(i);
      weights[i]=Math.abs(x)>.084?Math.sign(x):x/.103;
    }
    const travel=.038;
    g.computeBoundingSphere();
    g.boundingSphere.radius+=travel;
    stock.userData.roll={pos,rest,weights,travel,shift:0};
  }
  // Reuse scratch vectors. No mesh or material creation in the frame loop.
  stock.userData.ik={down:new O(0,-1,0),to:new O(),axis:new O(),pole:new O(),lower:new O(),
    inv:torso.quaternion.clone()};
}
