// The two stone temples at Karanis. The South Temple keeps the three axial
// rooms, side corridors, crocodile-bier recess and high altar recorded by
// Peterson; the North Temple keeps Boak's 33.31 x 10.61 m south-facing axis,
// two pylons, courts, lateral chapels, stairs and altar chapel. Roofs are opened
// only where the inspection camera needs to read the excavated plan.
function mhKaranisTemples(m, t) {
  const yellow=Ee('#c9b78f'), yellow2=Ee('#bba77d'), gray=Ee('#8e887c'), gray2=Ee('#756f66');
  const mud=Ee('#9d805c'), dark=Ee('#211b17'), wood=Ee('#5f4128'), sand=Ee('#c9ae82');
  const floor=Ee('#aaa08d'), soot=Ee('#352a24');
  // Normalized reading of the one-line dedication published by B. D. Meritt
  // in Boak 1933, p. 13. The 3 x 5 cells are incised into this altar only;
  // they are not a reusable pseudo-inscription. Rounded sigma/epsilon and the
  // open omega of the original are simplified; see the documentation.
  const greek3x5={
    'Σ':['111','100','111','001','111'],'Α':['010','101','111','101','101'],
    'Ρ':['110','101','110','100','100'],'Π':['111','101','101','101','101'],
    'Ι':['111','010','010','010','111'],'Ω':['010','101','101','101','111'],
    'Ν':['101','111','111','111','101'],'Ο':['010','101','101','101','010'],
    'Υ':['101','101','010','010','010'],'Ε':['111','100','110','100','111'],
    'Θ':['010','101','111','101','010'],'Η':['101','101','111','101','101'],
    'Κ':['101','110','100','110','101'],'Γ':['111','100','100','100','100']
  };
  const sarapionText='ΣΑΡΑΠΙΩΝ ΠΑΠΟΥ ΑΝΕΘΗΚΕΝ ΕΠ ΑΓΑΘΩΙ';
  const inciseGreek=(cx,base,cz,r)=>{
    const step=Math.PI*2/sarapionText.length, cellY=l(.018), ink=Ee('#4c4740');
    for(let n=0;n<sarapionText.length;n++){
      const rows=greek3x5[sarapionText[n]]; if(!rows)continue;
      for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(rows[row][col]==='1'){
        const a=-Math.PI/2+n*step+(col-1)*step*.19, da=step*.075;
        const y=base+(4-row)*cellY, y2=y+cellY*.72;
        m.quad([cx+Math.cos(a-da)*r,y,cz+Math.sin(a-da)*r],
          [cx+Math.cos(a+da)*r,y,cz+Math.sin(a+da)*r],
          [cx+Math.cos(a+da)*r,y2,cz+Math.sin(a+da)*r],
          [cx+Math.cos(a-da)*r,y2,cz+Math.sin(a-da)*r],ink,[cx,base,cz],U.dark);
      }
    }
  };
  const lowWall=(x,z,w,d,h=l(3.7),c=yellow)=>m.box(x,t,z,w,d,h,c,U.ashlar,c);
  const wallXDoor=(x,z,w,h,door=2,c=yellow)=>{
    const side=(w-l(door))/2;
    if(side>0){m.box(x,t,z-(w+ l(door))/4,l(1.0),side,h,c,U.ashlar);m.box(x,t,z+(w+l(door))/4,l(1.0),side,h,c,U.ashlar);}
    m.box(x,t+h-l(.55),z,l(1.08),l(door),l(.55),c,U.ashlar);
  };
  const wallZDoor=(x,z,w,h,door=2,c=yellow)=>{
    const side=(w-l(door))/2;
    if(side>0){m.box(x-(w+l(door))/4,t,z,side,l(1.0),h,c,U.ashlar);m.box(x+(w+l(door))/4,t,z,side,l(1.0),h,c,U.ashlar);}
    m.box(x,t+h-l(.55),z,l(door),l(1.08),l(.55),c,U.ashlar);
  };

  // South Temple of Pnepheros and Petesouchos: east entrance, axial A-B-C.
  const southStart=m.p.length;
  const sx=24,sz=-32, sh=l(5.2), east=sx+l(10), west=sx-l(10), zn=sz-l(6.5), zs=sz+l(6.5);
  m.box(sx,t-l(.18),sz,l(21),l(14),l(.18),floor,U.ashlar);
  lowWall(sx,zn,l(21),l(1.15),sh); lowWall(sx,zs,l(21),l(1.15),sh);
  lowWall(west,sz,l(1.15),l(14),sh); wallXDoor(east,sz,l(14),sh,2.25);
  // Broad axial doorways divide the three inner rooms; the side corridors stay
  // legible through lower cross walls and their high sloping-sill windows.
  for(const x of [sx+l(3.8),sx-l(2.2)])wallXDoor(x,sz,l(7.4),l(4.3),2.2,gray);
  for(const z of [sz-l(3.7),sz+l(3.7)]){
    lowWall(sx,z,l(20),l(.8),l(3.3),gray);
    for(const x of [sx+l(6.4),sx+.8,sx-l(5.6)]){
      // Door cuts are shown by dark stone thresholds rather than floating labels.
      m.box(x,t+.005,z,l(1.25),l(1.05),l(.12),dark,U.dark);
    }
  }
  // Original stone floor patches and the eastern paved approach / later raised court.
  for(const [x,w] of [[sx+l(6.8),5.1],[sx+.8,5.2],[sx-l(6.1),5.9]])
    m.box(x,t+.002,sz,l(w),l(6.2),l(.10),gray,U.ashlar);
  m.box(east+l(5.8),t-l(.10),sz,l(11.6),l(3.1),l(.16),gray,U.ashlar);
  for(let k=0;k<5;k++)m.box(east+l(11.8+k*.45),t+k*l(.18)-l(.1),sz,l(.48),l(3.2),l(.18),gray,U.ashlar);

  // B1: 0.75 x 0.50 x c.3 m recess under the north stair. The opening and
  // timber slide are certain; a crocodile bier is the excavator's interpretation.
  const bx=sx+.8,bz=sz-l(3.7);
  m.box(bx-l(.34),t+l(.03),bz-l(1.52),l(.16),l(3.0),l(.75),gray,U.ashlar);
  m.box(bx+l(.34),t+l(.03),bz-l(1.52),l(.16),l(3.0),l(.75),gray,U.ashlar);
  m.box(bx,t+l(.78),bz-l(1.52),l(.84),l(3.0),l(.18),gray,U.ashlar);
  m.box(bx,t+l(.05),bz-l(3.03),l(.50),l(.10),l(.68),dark,U.dark);
  for(const dx of [-.13,.13])m.box(bx+l(dx),t+l(.13),bz-l(1.48),l(.07),l(2.82),l(.07),wood,12);
  for(const dx of [-.13,.13])m.quad([bx+l(dx-.07),t+l(.08),bz-l(3.04)],[bx+l(dx+.07),t+l(.08),bz-l(3.04)],
    [bx+l(dx+.07),t+l(.39),bz-l(3.04)],[bx+l(dx-.07),t+l(.39),bz-l(3.04)],dark,[bx,t,bz],U.dark);
  // Stone stair over the recess, continuing to the roof level.
  for(let k=0;k<9;k++)m.box(bx+l(1.05+k*.30),t+k*l(.36),bz-l(1.35),l(.32),l(2.7),l(.36),gray,U.ashlar);

  // Room C altar: 3 m square, c.1.50 m high, with its low south access.
  const ax=sx-l(6.5),az=sz;
  m.box(ax,t,az,l(3),l(3),l(1.5),gray,U.ashlar);
  m.box(ax,t+l(1.50),az,l(3.18),l(3.18),l(.18),gray2,U.ashlar);
  m.quad([ax-l(.47),t,az+l(1.51)],[ax+l(.47),t,az+l(1.51)],[ax+l(.47),t+l(.70),az+l(1.51)],[ax-l(.47),t+l(.70),az+l(1.51)],dark,[ax,t,az],U.dark);
  // Off-centre western niche and the door from southern room X.
  m.quad([west+.01,t+l(.55),sz-l(.05)],[west+.01,t+l(.55),sz+l(1.15)],[west+.01,t+l(2.0),sz+l(1.15)],[west+.01,t+l(2.0),sz-l(.05)],dark,[sx,t,sz],U.dark);
  m.quad([sx-l(5.3),t,zs-l(.56)-.01],[sx-l(3.7),t,zs-l(.56)-.01],[sx-l(3.7),t+l(2.0),zs-l(.56)-.01],[sx-l(5.3),t+l(2.0),zs-l(.56)-.01],dark,[sx,t,sz],U.dark);
  // High corridor windows, vaulted side-room roofs and restrained surviving roof slabs.
  for(const x of [sx+l(5.5),sx-.2])m.quad([x-l(.65),t+l(3.6),zn+.01],[x+l(.65),t+l(3.6),zn+.01],[x+l(.65),t+l(4.25),zn+.01],[x-l(.65),t+l(4.25),zn+.01],dark,[x,t,sz],U.dark);
  for(const z of [zn+l(1.55),zs-l(1.55)])for(const x of [sx+l(6.5),sx+.7,sx-l(5.8)])
    m.box(x,t+l(3.35),z,l(4.3),l(2.3),l(.24),yellow2,U.ashlar);
  mhTempleFinish(m,southStart,t,'カラニス南神殿');

  // North Temple, compressed only in its 180 m relation to the South Temple;
  // the building itself follows Boak's published 33.31 x 10.61 m dimensions.
  const northStart=m.p.length;
  const nx=-10,nz=-40,nw=l(10.61),south=nz+l(16.65),north=nz-l(16.65);
  m.box(nx,t-l(.16),nz,nw,l(33.31),l(.16),gray,U.ashlar);
  // Outer and inner pylons with paved courts and a displaced fire altar.
  for(const [z,h] of [[south-l(1.4),7.2],[south-l(9.0),6.6]]){
    for(const s of [-1,1])m.frustum(nx+s*l(3.6),t,z,l(3.6),l(3.0),l(3.05),l(2.5),l(h),gray,U.ashlar,gray2,U.ashlar);
    m.box(nx,t+.004,z,l(2.0),l(2.5),l(.12),gray2,U.ashlar);
  }
  m.box(nx,t+.004,south-l(5.2),l(8.5),l(5.2),l(.10),gray,U.ashlar);
  const firez=south-l(5.2);
  m.box(nx+l(2.5),t,firez,l(.68),l(.66),l(.11),gray2,U.ashlar);
  m.frustum(nx+l(2.5),t+l(.11),firez,l(.55),l(.55),l(.44),l(.44),l(.72),gray,U.ashlar);
  m.box(nx+l(2.5),t+l(.83),firez,l(.56),l(.56),l(.10),soot,U.dark);
  // This second altar was found displaced in fallen masonry east of the
  // precinct. Its original court position cannot be recovered; placing it
  // beside the outer court is therefore an explicitly limited reconstruction.
  const sarx=nx+l(3.25), sarz=south-l(7.05), sarr=l(.29);
  m.box(sarx,t,sarz,l(.64),l(.64),l(.13),gray2,U.ashlar);
  m.box(sarx,t+l(.13),sarz,l(.58),l(.58),l(.07),gray,U.ashlar);
  m.cylinder(sarx,t+l(.20),sarz,sarr,sarr*.96,l(.67),18,gray,0,U.ashlar,gray2);
  m.cylinder(sarx,t+l(.28),sarz,sarr*1.02,sarr*1.02,l(.045),18,gray2,0,U.ashlar);
  m.cylinder(sarx,t+l(.73),sarz,sarr*1.02,sarr*1.02,l(.05),18,gray2,0,U.ashlar);
  // The excavated altar was defaced after abandonment. The missing wedge is
  // schematic, while the full published reading remains inspectable.
  m.box(sarx+l(.18),t+l(.67),sarz-l(.18),l(.22),l(.18),l(.20),dark,U.dark);
  inciseGreek(sarx,t+l(.40),sarz,sarr+l(.006));

  // Temple proper: outer court with three niche chapels, east side entrance
  // and stair, uneven inner hall, west hidden chamber and altar chapel.
  const facade=nz+l(4.7), rear=north+.2, nh=l(5.1);
  lowWall(nx-nw/2,nz-l(5.8),l(1.0),l(21.0),nh,gray);
  lowWall(nx+nw/2,nz-l(5.8),l(1.0),l(21.0),nh,gray);
  wallZDoor(nx,facade,nw,nh,2.0,gray); lowWall(nx,rear,nw,l(1.0),nh,gray);
  m.box(nx,t+.002,nz-l(5.4),nw-l(1.4),l(19.8),l(.10),gray2,U.ashlar);
  // Side chapels and their cult niches.
  for(const s of [-1,1])for(const z of [nz+l(1.3),nz-l(2.5)]){
    lowWall(nx+s*l(3.15),z,l(2.5),l(.62),l(3.25),gray);
    const wallx=nx+s*(nw/2-.01);
    m.quad([wallx,t+l(.65),z-l(.45)],[wallx,t+l(.65),z+l(.45)],[wallx,t+l(1.8),z+l(.45)],[wallx,t+l(1.8),z-l(.45)],dark,[nx,t,z],U.dark);
  }
  // East doorway and the first ascent to the surviving upper floor.
  m.quad([nx+nw/2+.01,t,nz-l(.7)],[nx+nw/2+.01,t,nz+l(1.0)],[nx+nw/2+.01,t+l(2.3),nz+l(1.0)],[nx+nw/2+.01,t+l(2.3),nz-l(.7)],dark,[nx,t,nz],U.dark);
  for(let k=0;k<8;k++)m.box(nx+l(3.2),t+k*l(.34),nz-l(1.4+k*.42),l(2.0),l(.44),l(.34),gray,U.ashlar);
  wallZDoor(nx,nz-l(5.1),nw-l(1.8),l(3.8),1.85,gray);
  // Six western steps reach a landing; the slit beside them is the hidden room.
  for(let k=0;k<6;k++)m.box(nx-l(2.8),t+k*l(.34),nz-l(7.2+k*.38),l(2.2),l(.40),l(.34),gray,U.ashlar);
  m.quad([nx-nw/2+.01,t+l(.28),nz-l(8.7)],[nx-nw/2+.01,t+l(.28),nz-l(7.65)],[nx-nw/2+.01,t+l(1.55),nz-l(7.65)],[nx-nw/2+.01,t+l(1.55),nz-l(8.7)],dark,[nx,t,nz],U.dark);
  // Great altar with the chamber inside it, rear niche and side rooms roofed by the upper floor.
  const naz=nz-l(13.3);
  m.box(nx,t,naz,l(5.7),l(4.6),l(2.25),gray,U.ashlar);
  m.box(nx,t+l(2.25),naz,l(6.1),l(5.0),l(.34),gray2,U.ashlar);
  m.quad([nx-l(2.86),t+l(.35),naz-l(.6)],[nx-l(2.86),t+l(.35),naz+l(.7)],[nx-l(2.86),t+l(1.4),naz+l(.7)],[nx-l(2.86),t+l(1.4),naz-l(.6)],dark,[nx,t,naz],U.dark);
  m.quad([nx-l(1.25),t+l(2.5),rear+.01],[nx+l(1.25),t+l(2.5),rear+.01],[nx+l(1.25),t+l(4.1),rear+.01],[nx-l(1.25),t+l(4.1),rear+.01],dark,[nx,t,naz],U.dark);
  for(const s of [-1,1])m.box(nx+s*l(4.0),t+l(3.5),naz+l(.3),l(1.65),l(5.4),l(.28),gray,U.ashlar);
  // Engaged corner columns and the only preserved temenos-wall fragment,
  // 2.75 m behind the temple and 0.95 m thick.
  for(const x of [nx-nw/2,nx+nw/2])for(const z of [facade,rear])m.cylinder(x,t,z,l(.20),l(.18),l(3.8),8,gray2,0,U.ashlar);
  m.box(nx,t,rear-l(2.75),l(8.5),l(.95),l(2.6),mud,U.brick,mud);
  for(let k=0;k<7;k++)m.box(nx-l(4.2)+k*l(1.35),t-l(.04),south+l(1.0+Jt(k,2)*1.4),l(1.0),l(.8),l(.45),sand,U.rubble);
  mhTempleFinish(m,northStart,t,'カラニス北神殿');
}

// Third-century field details. These builders share the existing monument batch,
// world scale and shadow pass. All dimensions inside a facade are in metres.
// For evidence, assumptions and exclusions see docs/landscape-3c.md.
function mhKaranisHome(mesh, cx, base, cz, row, column) {
  const seed = row * 19 + column * 83 + 31, rand = mhRng(seed);
  const tint = (c, f) => c.map(x => x * f);
  const clay = Ee(['#b39972', '#ae906d', '#a48361', '#bc9e77', '#b09169'][seed % 5], .90 + .16 * rand());
  const earth = 11, timber = 12, brown = Ee('#705034'), deep = Ee('#291e16');
  const H = 5.88 + (seed % 3) * 1.27 + rand() * .36;
  const floors = H < 6.5 ? 2 : 3, level = H / floors;
  const half = 4.5, top = base + l(H);
  const center = [cx, base + l(H / 2), cz];
  // The four faces meet on the old 9 m square footprint. Cut out actual recesses
  // and close them at depth, keeping the original non-enterable boundary.
  for (let face = 0; face < 4; face++) {
    const dx = [0, 1, 0, -1][face], dz = [1, 0, -1, 0][face];
    const p = (u, h, d = 0) => [cx + l(dz * u + dx * (half + d)), base + l(h), cz + l(dx * -u + dz * (half + d))];
    const box = (u, h, d, w, ht, dep, c, mat = timber) => {
      const a = p(u, h, d);
      mesh.box(...a, l(dx ? dep : w), l(dx ? w : dep), l(ht), c, mat);
    };
    const sheet = (x, y, X, Y, d, color, mat) => {
      if (Y > y && X > x) mesh.quad(p(x,y,d), p(X,y,d), p(X,Y,d), p(x,Y,d), color, center, mat);
    };
    const hole = (x, y, w, h, door) => {
      const X = x + w, Y = y + h, d = door ? -.23 : -.33;
      const lining = [p(x,y), p(X,y), p(X,Y), p(x,Y)], back = lining.map((_, k) => p(k===1 || k===2 ? X : x, k>1 ? Y : y, d));
      // The reveals face INTO the opening. Use one interior reference per side.
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        const ref = p(x + w * [.5,1.5,.5,-.5][j], y + h * [-.5,.5,1.5,.5][j], d / 2);
        mesh.quad(lining[j], lining[k], back[k], back[j], tint(clay,[.95,.63,.42,.69][j]), ref, earth);
      }
      sheet(x,y,X,Y,d,door ? Ee('#57402e') : Ee('#181511'),U.dark);
      const mid = x + w/2, frame = tint(brown, .84 + rand() * .28);
      for (const side of [x+.04,X-.04]) box(side, y, -.06, .08,h,.14,frame);
      box(mid, Y-.075, -.04, w+.21,.095,.18,tint(frame,1.14));
      box(mid, y, -.045, w+.07,.065,.2,frame);
      if (door) {
        // A few joined panel doors and simpler planked leaves.
        const panels = (seed % 4 === 1);
        for (let n = 0; n < (panels ? 2 : 5); n++) {
          const count = panels ? 2 : 5, size = (w-.16)/count, left = x+.08 + n*size;
          sheet(left+.008,y+.06,left+size-.008,Y-.08,d+.012,tint(frame,.78+.25*rand()),timber);
        }
        if (panels) {
          for (const a of [x+.12,mid,X-.12]) box(a,y+.055,d+.05,.075,h-.12,.08,frame);
          for (const a of [.09,.48,1.25,1.8]) box(mid,y+a,d+.048,w-.14,.09,.07,tint(frame,1.12));
        }
        box(mid,y-.02,.06,w+.3,.09,.22,Ee('#ab9875'),U.rubble);
      } else {
        const vertical = rand() > .4;
        for (const f of [.33,.66]) {
          const u = vertical ? x+w*f : mid;
          const v = vertical ? y+.04 : y+h*f;
          box(u,v,-.097,vertical ? .043 : w-.1,vertical ? h-.08 : .042,.05,frame);
        }
      }
    };
    // Vary the height and alignment of construction lifts, rough repairs and
    // upper windows. The openings sit high, tucked under the next floor.
    const entrance = face === 0 ? (rand()-.5)*1.8 : null;
    for (let storey = 0; storey < floors; storey++) {
      const y = storey*level, Y = y+level, c = tint(clay,.95+rand()*.1);
      const openings = [];
      if (entrance !== null && storey===0) openings.push([entrance-.56,.03,1.12,1.99,true]);
      if (face !== 2 || storey > 0) {
        for (const side of [-1,1]) {
          if (rand() < (face === 0 ? .14 : .42)) continue;
          const h = .37 + rand()*.22, w = .51 + rand()*.37;
          openings.push([side*(2.4+rand()*.65)-w/2,Y-.34-h-rand()*.18,w,h,false]);
        }
      }
      let left = -half;
      for (const [x,v,w,h,door] of openings.sort((a,b)=>a[0]-b[0])) {
        sheet(left,y,x,Y,0,c,earth);
        sheet(x,y,x+w,v,0,c,earth);
        sheet(x,v+h,x+w,Y,0,c,earth);
        hole(x,v,w,h,door);
        left = x+w;
      }
      sheet(left,y,half,Y,0,c,earth);
    }
    // Branch ends visible only where the mud covering is worn away.
    if (face % 2 === seed % 2) {
      const start = -3.9 + rand()*4.4;
      for (let j = 0; j < 8; j++) {
        const w = .105 + .063*rand();
        box(start+j*.275,H-.24+rand()*.048,.018,w,w,.07+.14*rand(),tint(brown,.72+.4*rand()));
      }
    }
    box(0,H,-.16,face%2 ? 8.36 : 9,.23+rand()*.13,.32,tint(clay,1.06),earth);
  }
  mesh.quad([cx-l(half),top,cz-l(half)], [cx+l(half),top,cz-l(half)], [cx+l(half),top,cz+l(half)], [cx-l(half),top,cz+l(half)], tint(clay,1.12),center,U.rubble);
  if (seed % 4 === 0) {
    const x = cx + l(2), z = cz - l(2.3);
    mesh.box(x,top,z,l(2.5),l(2.8),l(2.14),tint(clay,.94),earth,clay);
    Fh(mesh,x,top,z+l(1.415),l(.81),l(1.79),deep);
  }
  // A small upper-level dovecote near the granary. Pots belong on the inner walls.
  if (column === 0 && row === 1) {
    const x = cx+l(1.75), z = cz-l(1.9);
    for (const side of [-1,1]) {
      mesh.box(x+side*l(1.3),top,z,l(.38),l(2.98),l(2.06),clay,earth);
      mesh.box(x,top,z+side*l(1.3),l(2.22),l(.38),l(2.06),clay,earth);
    }
    for (let j=0;j<4;j++) for (let k=0;k<5;k++) {
      const y=top+l(.28+j*.43), a=x+l((k-2)*.41);
      const rim=(r,d)=>Nh(l(r),9).map(([u,v])=>[a+u,y+v,z-l(d)]);
      const ref=[a,y,z-l(1.23)], mouth=rim(.113,1.033);
      mesh.stitch(rim(.162,1.12),rim(.15,1.03),Ee('#a46846'),ref,U.rubble);
      mesh.stitch(rim(.15,1.03),mouth,Ee('#c88659'),ref,U.rubble);
      for(let b=1;b<8;b++) mesh.tri(mouth[0],mouth[b],mouth[b+1],deep,ref,U.dark);
    }
  }
}

// Phoenix dactylifera. Give nearby fronds separate pinnae, but use notched
// folded surfaces across the 230 m reach. Young crowns sit lower in each stand.
function mhDateStand(m, x, y, z, seed, height, close) {
  const R = mhRng(seed), trunk = Ee('#786244'), dry = Ee('#99815b');
  const H=l(height), radius=l(.16+.036*R()), angle=R()*6.28;
  const off=H*(.025+.068*R()), axis=t=>[x+Math.cos(angle)*off*t*t, y+H*t, z+Math.sin(angle)*off*t*t];
  const segments = close ? 13 : 3, sides=close?9:5;
  let last;
  for(let n=0;n<=segments;n++){
    const a=axis(n/segments), r=radius*(n===0?1.6:n===segments?1.75:n%2?1:1.11);
    const ring=Nh(r,sides).map(([u,v])=>[a[0]+u,a[1],a[2]+v]);
    if(n) m.stitch(last,ring,trunk.map(t=>t*(n%2?.9:1.1)),a,12);
    last=ring;
  }
  const [cx,cy,cz]=axis(1), count=close?26:16;
  for(let k=0;k<count;k++){
    const f=k/count, a=k*2.399963+angle+(R()-.5)*.37, u=Math.cos(a), v=Math.sin(a);
    const dead=f>.86, hue=dead?dry:Ee(['#697c49','#587144','#859359','#4f6742'][k%4]);
    const length=l(3.35+R()*1.5)*(dead?.79:1), spread=.4+Math.min(.6,1.5*f);
    const at=(s,b=0,d=0)=>{
      const h=length*((1.1-1.46*f)*s-(.34+.4*f)*s*s);
      return [cx+length*u*spread*s-v*b,cy+h+d,cz+length*v*spread*s+u*b];
    };
    const N=close?9:4, ref=[cx,cy-length*2,cz];
    const leaves=mhRng(seed*41+k*17);
    for(let j=0;j<N;j++){
      const s=j/N, t=(j+1)/N;
      if(!close) {
        // A single curved strip per distant frond instead of a doubled ridge.
        const w=q=>l(.44)*(.08+Math.sin(q*Math.PI)*.92);
        m.quad(at(s,-w(s)),at(t,-w(t)),at(t,w(t)),at(s,w(s)),hue,ref,U.dark);
        continue;
      }
      const width=q=>l(.066-.055*q);
      for(const side of [-1,1]){
        const c=hue.map(a=>a*(side>0?1.06:.79));
        m.quad(at(s),at(t),at(t,side*width(t),-width(t)*.36),at(s,side*width(s),-width(s)*.36),c,ref,U.dark);
      }
    }
    if(!close) continue;
    // Basal petiole, narrow obliquely attached pinnae, then a terminal V.
    // Keep 120 pinnae on each nearby green frond. Group blades further inland.
    const countPerSide = dead ? 20 : (z>-10 && z<16 ? 60 : 36);
    for(const side of [-1,1]) for(let j=0;j<countPerSide;j++){
      const q=(j+.18+leaves()*.56)/countPerSide;
      const s=.294+q*.66, phase=Math.sin(Math.PI*q);
      const reach=l((.18+.485*phase)*(.81+.28*leaves()))*(dead?.72:1);
      const halfStep=.5*(.82+leaves()*.36)*.66/countPerSide;
      const gap=side*(.76-.43*q*q)*reach;
      const rise=reach*(.4-.54*f-.12*q+.33*(leaves()-.5));
      const tip=at(s+reach*(.48+.24*q)/length,gap,rise);
      const col=hue.map(ch=>ch*(.74+.4*leaves()+(side===1?.09:0)));
      m.tri(at(s-halfStep),at(s+halfStep),tip,col,ref,U.dark);
    }
    for(const side of [-1,1])
      m.tri(at(.954),at(1),at(1.046,side*l(.07),l(.035)),hue,ref,U.dark);
  }
}

function mhTigrisShore(m,t,x0,W) {
  const R=mhRng(245), wet=Ee('#78634c'), clay=Ee('#af9470'), top=Ee('#b79d77');
  const river=t-l(1.2), x1=x0+W, below=[x0,t-8,5];
  // Keep a single water surface and the old boat datum. Suspended silt changes
  // the water colour gradually as the banks get shallower.
  const bands=[0,1.3,3.8,9,W-10,W-3,W];
  const colors=['#837c5f','#71775b','#576e60','#456964','#496b66','#686f56','#837957'].map(h=>Ee(h));
  for(let j=1;j<bands.length;j++){
    const a=x0+bands[j-1], b=x0+bands[j], pos=m.c.length;
    m.quad([a,river,-120],[b,river,-120],[b,river,130],[a,river,130],colors[j],below,U.sea);
    for(let k=pos;k<m.c.length;k+=3) if(m.p[k]===a) for(let ch=0;ch<3;ch++) m.c[k+ch]=colors[j-1][ch];
  }
  // Low irregular silt banks. Slopes extend below water so shoreline edges
  // never float. The dry lip stays at the level of the existing shore.
  for(const side of [1,-1]){
    let prev;
    for(let j=0;j<=125;j++){
      const z=-120+2*j, bank=side===1?x0:x1, edge=side===1&&z>=-4&&z<=12;
      const w=edge?.38+.08*R():.55+1.1*R()+.34*Math.sin(.37*z);
      const pt=(a,h)=>[bank+a*side,t+l(h),z];
      const row=[pt(side===1?-1.5:-2,0),pt(.10,0),pt(w*.75,-.76),pt(w,-1.11),pt(w+.38,-1.56)];
      if(prev) for(let k=0;k<4;k++) m.quad(prev[k],row[k],row[k+1],prev[k+1],(k<2?clay:wet).map(q=>q*(.95+.1*R())),below,U.rubble);
      prev=row;
    }
  }
  // The jetty retains its old extents. Stringers, cross planks, piles and rope
  // collars are a plausible reconstruction, not a claim for an excavated pier.
  for(const z of [4,6]){
    m.box(x0+2.4,t-l(.25),z,5.2,l(.28),l(.44),Ee('#543d2a'),12);
    for(const x of [x0+.6,x0+2.4,x0+4.4]){
      m.cylinder(x,t-l(1.96),z,l(.185),l(.161),l(2.74),9,Ee('#694b33'),0,12,Ee('#987959'));
      for(let j=0;j<3;j++) m.cylinder(x,t+l(.43+.058*j),z,l(.181),l(.18),l(.048),9,Ee('#b1996e'),0,U.rubble);
    }
  }
  for(let j=0;j<37;j++) {
    const x=x0-.2+(j+.5)*5.2/37;
    m.box(x,t+l(.165),5+(R()-.5)*.044,5.2/37-.006,2.37+R()*.05,l(.167+.013*R()),Ee('#927052',.75+.42*R()),12);
  }
  // Reed clumps with tapered leaves and loose panicles. Keep the boat approach
  // clear and vary the edge, including alternating pockets of open water.
  for(const [z0,width] of [[-17,4],[-9,3],[-4,1.8],[-.45,1.4],[10.9,1.9],[15.8,4.5],[23,3.4]]) {
    for(let n=0;n<width*13;n++){
      const z=z0+(R()-.5)*width, x=x0+.36+R()*.67, a=R()*6.28;
      const dir=Math.cos(a), side=Math.sin(a), lean=.09+R()*.25, h=l(1.35+R()*1.95);
      const stalk=Ee(['#7b8243','#899050','#566d40','#b09a62'][n%4],.76+.4*R());
      const p=(q,d=0,b=0)=>[x+dir*(lean*q*q+d)-side*b,river-.19+h*q,z+side*(lean*q*q+d)+dir*b];
      const ref=[x,river-4,z];
      m.quad(p(0,0,-.015),p(0,0,.015),p(1,0,.006),p(1,0,-.006),stalk,ref,U.dark);
      for(let j=0;j<5;j++){
        const s=.29+.123*j, d=(j%2?1:-1)*(.14+R()*.23), b=.027+R()*.02;
        const A=p(s), B=p(s+.13,d*.51,b), C=p(s+.13,d*.51,-b), D=p(s+.08+R()*.13,d);
        m.tri(A,B,C,stalk,ref,U.dark); m.tri(B,C,D,stalk.map(k=>k*1.15),ref,U.dark);
      }
      if(n%4===0) m.tri(p(.91,0,-.04),p(.95,0,.044),p(1.14,.045),Ee('#b69c6e'),ref,U.dark);
    }
  }
  // Complete the far bank and the near margin beyond the playable board.
  m.box(x1+22,t-.12,5,40,250,l(1.55),top,U.rubble);
  for(const [z0,z1] of [[-120,-1.4],[11.5,130]]) m.box(x0-7,t-.46,(z0+z1)*.5,11,z1-z0,.46,top,U.rubble);
  for(const z of [-104,-83,-42,-28,-16,-6,4,24,47,60,91,116]){
    for(let n=0;n<3;n++) mhDateStand(m,x1+3+4*n+R()*2,t+.58,z+R()*7,Math.floor(1e4*R()),6+R()*9,false);
  }
  for(const [x,z,h] of [[10,-5.8,10],[6,-6.3,7],[8,-11,12],[9,15,9],[5,16,13],[10,19,7.5],[6,22,10]]) {
    mhDateStand(m,x,t-.03,z,Math.floor(R()*1e4),h,true);
  }
}

// C123 is a guide to the form, not a plan of every granary. The vaulted rooms
// face the central court. The vents are depicted as dark openings.
function mhGranaryRange(m, x, y, z, width, depth, side) {
  const cross = !side, span = cross ? width : depth, len = cross ? depth : width;
  const bays = Math.round(span/l(2.6)), half = span/bays/2, spring=y+l(2.01), rise=l(1.07);
  const c = Ee('#a78961'), shadow = Ee('#34281d');
  m.box(x,y,z,width,depth,spring-y,c,11);
  const p=(u,h,w)=>cross?[x+u,h,z+w]:[x-side*w,h,z+u];
  for(let k=0;k<bays;k++) {
    const a=half*(2*k+1)-span/2, tint=c.map(v=>v*(.93+.1*Jt(k,6)));
    const cap=s=>spring+rise*Math.sqrt(Math.max(0,1-s*s));
    const outside = p(a,spring-.12,0);
    for(let b=0;b<16;b++){
      const u=b/8-1, v=u+.125, L=a+half*u, R=a+half*v;
      const high=cap(u), next=cap(v);
      m.quad(p(L,high,-len/2),p(R,next,-len/2),p(R,next,len/2),p(L,high,len/2),tint,outside,11);
      for(const face of [-1,1]){
        const d=face*len/2;
        m.quad(p(L,spring,d),p(R,spring,d),p(R,next,d),p(L,high,d),tint,outside,11);
        if (b===7) {
          const w=l(.19), h=spring+l(.47), f=d+face*l(.016);
          m.quad(p(a-w,h,f),p(a+w,h,f),p(a+w,h+l(.3),f),p(a-w,h+l(.3),f),shadow,outside,U.dark);
        }
      }
    }
    const s=l(.41), d=len/2+l(.014);
    m.quad(p(a-s,y,d),p(a+s,y,d),p(a+s,y+l(1.63),d),p(a-s,y+l(1.63),d),shadow,outside,U.dark);
  }
}

// Reconstruct a low round basket hull with a dark exterior, coiled rim and
// woven cargo baskets. No crew figures are placed on these moored boats.
function mhBasketBoat(m,x,t,z,d) {
  const r=l(d)/2, y=t-l(1.2), q=Ee('#382d23'), mat=Ee('#97744e');
  const rim=(size,h)=>Nh(size*r,24).map(([u,v])=>[x+u,y+l(h),z+v]);
  const ctr=[x,y+l(.46),z];
  for(const [a,b,c,e] of [[.71,0,.94,.28],[.94,.28,1,.78],[1,.78,.96,.93]]) {
    m.stitch(rim(a,b),rim(c,e),q,ctr,U.dark);
  }
  // The inner wall and floor catch the sky.
  const floor=rim(.78,.3);
  for(let j=1;j<23;j++) m.tri(floor[0],floor[j],floor[j+1],Ee('#594129'),[x,y-1,z],U.dark);
  m.stitch(floor,rim(.91,.94),Ee('#755437'),ctr,U.dark);
  for(let j=0;j<3;j++) m.stitch(rim(.97,.8+.055*j),rim(.985,.845+.055*j),mat,ctr,12);
  m.stitch(rim(.99,.96),rim(.91,.94),mat,ctr,12);
  for(const side of [-1,1]){
    const u=x+r*side*.29, v=z+side*r*.11, bottom=y+l(.3), h=side===1?.65:.78;
    m.cylinder(u,bottom,v,l(.28),l(.36),l(h),12,Ee('#ae8351'),0,12,Ee('#62472b'));
    for(let j=0;j<4;j++){
      m.cylinder(u,bottom+l(h*(j+.74)/4),v,l(.31+j*.02),l(.31+j*.02),l(.032),12,mat,0,12);
    }
  }
}

// Query-only overlay. Leave the ordinary game loop, settings and saves alone.
function mhFieldMeter(canvas){
  if(new URLSearchParams(location.search).get('fps')!=='1')return null;
  const badge=document.createElement('div');
  badge.style.cssText='position:fixed;top:max(4px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483646;padding:3px 8px;border-radius:5px;background:#13251fee;color:#ffedbf;font:12px/1.5 monospace;white-space:nowrap;pointer-events:none';
  badge.setAttribute('aria-hidden','true');
  document.body.append(badge);
  let start=0,count=0,timer;
  function reset(){
    start=count=0;badge.hidden=true;
    clearTimeout(timer);
  }
  reset();
  document.addEventListener('visibilitychange',reset);
  return {
    frame(){
      if(document.hidden)return;
      const now=performance.now();
      if(!start){start=now;return;}
      count++;
      if(now-start<1000)return;
      badge.textContent=(count*1000/(now-start)).toFixed(1)+' FPS · '+canvas.width+'×'+canvas.height;
      badge.hidden=false;
      count=0;start=now;
      clearTimeout(timer);timer=setTimeout(reset,2500);
    },
    dispose(){reset();document.removeEventListener('visibilitychange',reset);badge.remove();}
  };
}

// Only read pixels immediately after an explicit inspection draw, never in
// the timing loop. Sky is CSS and the clear colour has zero alpha.
function mhFrameVisible(gl){
  const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  if(!w||!h||gl.isContextLost())return false;
  const line=new Uint8Array(w*4);
  let hits=0,min=765,max=0;
  for(const y of [.28,.49,.65]){
    gl.readPixels(0,Math.floor(h*y),w,1,gl.RGBA,gl.UNSIGNED_BYTE,line);
    for(let i=0;i<line.length;i+=4){
      if(line[i+3]<128)continue;
      const sum=line[i]+line[i+1]+line[i+2];
      min=Math.min(min,sum);max=Math.max(max,sum);hits++;
    }
  }
  return gl.getError()===gl.NO_ERROR && hits>Math.min(32,w/3) && max-min>12;
}

// A small read-only field viewer. No story modules, audio or save APIs.
function mhLandscapeView(canvas,software=false) {
  const cpu=software?mhSoftwareView(canvas):null;
  const r=cpu?null:new Ac({canvas,antialias:true,alpha:true}), scene=new Gn();
  const cam=new Ai(48,1,.035,430), uniforms=jp(), mat=Jp(uniforms);
  const sun=new Qr(0xffe1b5,3.55), sky=new Ya(0xe0f2ff,0xc5ac87,1.28);
  if(r){
    r.setClearColor(0,0); r.outputColorSpace=Et; r.toneMapping=Sn;
    r.shadowMap.enabled=true; r.shadowMap.type=Ks; r.shadowMap.autoUpdate=false;
  }
  scene.fog=new Nr(0xe4ddc8,22,196);
  sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:1,far:110});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.00018; sun.shadow.normalBias=.011;
  scene.add(sun,sun.target,sky);
  let mesh, site, lastW, lastH, pedestrians, luxorFocus, plates;
  function render(){
    if(cpu)cpu.render(scene,cam,sun);
    else r.render(scene,cam);
  }
  const target=new O();
  function draw(yaw,elevation,distance,time) {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!mesh||!w||!h) return;
    if(w!==lastW||h!==lastH) {
      lastW=w;lastH=h;
      if(cpu){
        const scale=Math.min(1,760/w,460/h);
        canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
      }else{
        r.setPixelRatio(Math.min(1.7,window.devicePixelRatio||1));
        r.setSize(w,h,false);
      }
      cam.aspect=w/h;
      cam.fov=cam.aspect<1?66:48;cam.updateProjectionMatrix();
      if(r)r.getDrawingBufferSize(uniforms.uRes.value);
    }
    cam.position.setFromSphericalCoords(distance,Math.PI/2-elevation,yaw).add(target);
    if(pedestrians){pedestrians.update(time);if(r)r.shadowMap.needsUpdate=true;}
    cam.lookAt(target);uniforms.uTime.value=time;
    render();
    return true;
  }
  function focus(id,xyz,lowSun) {
    // Only the king being inspected needs the fine facial grid. Reuse
    // that mesh when toggling the sun or changing the viewing angle.
    const portrait=id==='luxor' && xyz[0]!==0 ? xyz[0] : null;
    if(site!==id || portrait!==luxorFocus) {
      luxorFocus=portrait;
      const data=new Nc();
      data.luxorFocus=portrait;
      if(id==='tt52court'||id==='tt69court'||id==='tt100court'){
        mhQurnaCourt(data,0,id);
        data.box(0,-.42,0,105,105,.41,Ee('#c5a77e'),U.rubble);
      }else if(id==='tt100end'||Object.hasOwn(MH_THEBES,id))mhWestStudy(data,id);
      else if(id==='karanis') mhKaranisSite(data,0);
      else if(id==='alexandria'||id==='alexwalk')mhCanopic(data);
      else if(id==='pharos'||id==='emporium'||id==='porters'||id==='pamoun')mhHarbourStudy(data,id);
      else if(id==='pharosterrace'){
        const zone={id:'pharos_terrace',arch3d:'pharos-terrace',octDoorFace:1,stairHead:[2,2]};
        // The field builder exposes prism(); the read-only study builder uses
        // the equivalent ring() primitive. Keep the scene geometry identical.
        data.prism=(points,y0,y1,col,mat,cap)=>data.ring(0,y0,0,points,points,y1-y0,col,{capCol:cap,mat});
        pM(zone,data);mhPharosTerraceDetails(data,zone);
      }
      else if(id==='pharoslantern'){
        const zone={id:'pharos_lantern',arch3d:'pharos-gallery',stairHead:[8,9]};
        // The field builder exposes prism(); the read-only study builder uses
        // the equivalent ring() primitive. Keep both versions on one source.
        data.prism=(points,y0,y1,col,mat,cap)=>data.ring(0,y0,0,points,points,y1-y0,col,{capCol:cap,mat});
        mM(zone,data);mhPharosLanternDetails(data,zone);
      }
      else if(id==='sphinx')mhGizaSphinxView(data);
      else if(id==='giza'||id==='saqqara')mhPyramidStudy(data,id);
      else if(id==='memphis')mhMemphisStudy(data);
      else if(id==='babylon')mhBabylonView(data);
      else if(id==='nesmeti')mhElephantineNesmeti(data,0,0,0);
      else if(id==='satet')mhElephantineSatet(data,0,0,0);
      else if(Object.hasOwn(MH_TEMPLE_VIEWS,id))mhTempleStudy(data,id);
      else if(id==='syene')mhSyeneView(data);
      else if(id==='zeugma')mhZeugmaView(data);
      else if(id==='edessa'){
        mhEdessaShops(data,0);
        // Only the isolated viewer needs a substitute for the game's
        // existing two river rows and the ground beyond the diorama.
        const earth=Ee('#b79f78');
        data.box(35,-.84,-93.5,280,200,.8,earth,U.rubble);
        data.box(35,-.84,108.5,280,200,.8,earth,U.rubble);
        data.quad([-105,-.06,6.5],[175,-.06,6.5],[175,-.06,8.5],[-105,-.06,8.5],
          Ee('#527975'),[35,-4,7.5],U.sea);
      } else if(id==='nisibis'){
        mhNisibisBank(data,0);
        data.box(0,-.89,0,480,440,.8,Ee('#b8a07b'),U.rubble);
      } else if(id==='hatra'){
        mhHatraIwans(data,0);
        data.box(0,-.825,0,480,440,.8,Ee('#b39f7f'),U.rubble);
      } else if(id==='veh'){
        mhVehArdashirSite(data,0);
        data.box(0,-.825,0,480,440,.8,Ee('#ac9571'),U.rubble);
      } else {
        mhTigrisLandingSite(data,0);
        // The playable ground is in another batch. Supply the missing land
        // behind the quay only for this isolated inspection view.
        data.box(-8,-.8,5,40,250,.776,Ee('#ac9776'),U.rubble);
      }
      if(mesh){scene.remove(mesh);mesh.geometry.dispose();}
      mesh=new Gt(data.geometry(),mat);
      mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
      plates?.dispose();
      plates={group:mesh,dispose(){}};
      // Habu has many independently decoded reliefs. Share a redraw across
      // a burst of loads, flushing synchronously on the final image. A slow
      // image must not prevent completed panels from appearing meanwhile.
      const walls=(data.mhReliefs||[]).filter(p=>p.kind==='thebes');
      let pending=walls.length, timer;
      const flush=()=>{clearTimeout(timer);render()};
      const repaint=id==='habu'?()=>{
        clearTimeout(timer);
        if(--pending===0)flush();
        else timer=setTimeout(flush,90);
      }:render;
      plates.dispose=()=>{if(timer!==undefined)clearTimeout(timer)};
      for(const p of walls)mhWestImage(p,plates,repaint,software);
      if(pedestrians){scene.remove(pedestrians.group);pedestrians.dispose();pedestrians=null;}
      if(id==='alexwalk'||id==='porters'||id==='pamoun'){
        pedestrians=id==='pamoun'?mhPamounStudy():mhAlexStreetStudy(id==='porters');
        scene.add(pedestrians.group);
      }
      site=id;
    }
    // Keep the full arc inside the shadow map in the wide view.
    const temple=Object.hasOwn(MH_TEMPLE_VIEWS,id);
    const offshore=id==='pharos'||id==='emporium'||id==='giza'||id==='saqqara'||temple;
    scene.fog.near=id==='sphinx'?60:offshore?88:22;
    scene.fog.far=id==='sphinx'?492:offshore?343:196;
    const span=id==='giza'?96:id==='coptos'?170:id==='tebtunis'?125:id==='saqqara'?(xyz[2]>100?14:72):id==='babylon'?6:id==='nesmeti'?23:id==='satet'?34:id==='sphinx'?28:temple?Math.min(65,fo(MH_TEMPLE_VIEWS[id]).W*1.1):id==='syene'?10:id==='pharos'?(xyz[2]>10?12:73):id==='emporium'?55:id==='alexwalk'||id==='porters'||id==='pamoun' ? 9 : id==='alexandria' ? 34 : id==='zeugma' ? (xyz[1]<.5 ? 6 : 39) : id==='edessa' && xyz[1]<.5 ? 3 : id==='hatra' ? 24 : id==='veh' && xyz[0]<-30 ? 29 : 17;
    const extent=id==='tt100cast'?10:Object.hasOwn(MH_THEBES,id)?(id==='habu'||id==='ramesseum'?22:4):portrait!==null?10:span;
    Object.assign(sun.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,far:offshore?320:110});
    sun.shadow.camera.updateProjectionMatrix();
    target.set(...xyz);sun.target.position.copy(target);
    const dir=uniforms.uSunDir.value;
    // East-facing halls: morning sun can reach the reliefs, evening sun is behind the roof.
    if(id==='sphinx'&&xyz[0]>8.7&&!lowSun)dir.set(6,4,.65).normalize();
    else if(id==='babylon')dir.set(-4,lowSun?1.8:5,lowSun?-4:3).normalize();
    else if(id==='ramesseum')dir.set(lowSun?4:-2,lowSun?2:6,-5).normalize();
    else if(id==='hatra')dir.set(-2.6,lowSun?2:4,lowSun?-5:6).normalize();
    else dir.set(lowSun?-4:4,lowSun?2:6,id==='emporium'?-5:5).normalize();
    sun.position.copy(target).addScaledVector(dir,offshore?148:51);
    sun.color.setHex(lowSun?0xffc387:0xffe1b5);
    sun.intensity=lowSun?3.25:3.55;sky.intensity=lowSun?.98:1.28;
    // Diffuse study light on the cutaway, including the underside of the ceiling.
    if(id==='tt52'||id==='tt52banquet'||id==='tt100cast'||id==='tt100end'){sun.intensity=lowSun?.65:1;sky.intensity=lowSun?2.15:2.7;}
    if(r)r.shadowMap.needsUpdate=true;
  }
  return {focus,draw,inspect:()=>cpu?cpu.inspect():mhFrameVisible(r.getContext())};
}

// SW quarter, Veh-Ardashir. See docs/landscape-3c.md for phasing.
// Only the assemblage is attested. Layout, profiles and colours are interpretative.
function mhVehYards(m,t) {
  const R=mhRng(26011), tau=2*Math.PI, y=t+.061;
  const tint=(c,f)=>c.map(x=>x*f);
  const ground=Ee('#b49a74'), soil=Ee('#856e51'), brick=Ee('#af7855'), dark=Ee('#281d17');
  // Low earthen apron, within the existing levelled footprint.
  m.frustum(2,t-.065,-19.6,31.4,13.6,29.4,12.4,.126,soil,U.rubble,ground,U.rubble);
  const point=(x,z,r,h,a)=>[x+l(r)*Math.cos(a),y+l(h),z+l(r)*Math.sin(a)];
  function patch(x,z,rx,rz,h,c){
    const mid=[x,y+l(h),z], ring=[];
    for(let j=0;j<17;j++){
      const a=tau*j/17, s=.84+.27*R();
      ring.push([x+l(rx*s)*Math.cos(a),mid[1],z+l(rz*s)*Math.sin(a)]);
    }
    for(let j=0;j<17;j++)m.tri(mid,ring[j],ring[(j+1)%17],c,[x,t-1,z],U.rubble);
  }
  // Revolve a profile around the vertical axis, continuing inside the lip.
  function clayBody(x,z,profile,c,n=22,scale=1){
    const radii=Array.from({length:n},()=>.98+.04*R());
    let last;
    for(const [r,h,light] of profile){
      const row=radii.map((w,k)=>point(x,z,scale*r*w,h*scale,tau*k/n));
      if(last)for(let k=0;k<n;k++){
        const j=(k+1)%n;
        m.quad(last[k],row[k],row[j],last[j],tint(c,light*(.94+.12*R())),null,U.rubble);
      }
      last=row;
    }
  }
  function well(x,z){
    patch(x,z,1.73,1.56,.009,Ee('#9d835f'));
    patch(x,z,1.3,1.14,.017,Ee('#76644d'));
    const count=16, h=.16;
    for(let course=0;course<4;course++)for(let j=0;j<count;j++){
      const a=tau*(j+.5*(course%2))/count, b=a+tau/count-.009;
      const lo=h*course,hi=lo+h-(course===3?.035*R():.004);
      const w=.94+.037*R(), inner=.62+.019*R();
      const shade=Ee(['#ab825b','#a47951','#bc9366','#ad8764'][Math.floor(4*R())],.8+.08*course);
      const quadAt=height=>[point(x,z,w,height,a),point(x,z,w,height,b),point(x,z,inner,height,b),point(x,z,inner,height,a)];
      const low=quadAt(lo), high=quadAt(hi),ref=point(x,z,.79,(hi+lo)/2,(a+b)/2);
      for(let k=0;k<4;k++){
        const next=(k+1)%4;
        m.quad(low[k],low[next],high[next],high[k],tint(shade,k===2?.38:k?.78:1),ref,U.rubble);
      }
      m.quad(...high,tint(shade,1.15),ref,U.rubble);
    }
    m.cylinder(x,y+l(.018),z,l(.67),l(.67),l(.01),32,dark,0,U.dark,dark);
    clayBody(x,z,[[.65,.59,1],[.65,.46,.35],[.65,.03,.12],[0,.03,.07]],soil,32);
  }
  function oven(x,z,s){
    patch(x,z,1.24*s,1.02*s,.01,Ee('#917455'));
    patch(x+l(.66*s),z-l(.23*s),.87*s,.5*s,.025,Ee('#746758'));
    clayBody(x,z,[[.76,0,1],[.73,.16,.71],[.65,.64,.95],[.49,1.02,1],[.418,1.09,.84],
      [.423,1.13,.64],[.325,1.13,.46],[.316,1.05,.28],[.42,.83,.14],[.51,.2,.055],[0,.2,.09]],Ee('#af6944'),24,s);
    for(let j=0;j<15;j++){
      const [u,v,w]=point(x,z,(.75+.45*R())*s,.025,5.7+R());
      m.cylinder(u,v,w,l(.018+R()*.052),l(.013),l(.018+.05*R()),5,j%3?dark:Ee('#b2a08b'),j,U.rubble);
    }
  }
  function vessel(x,z,s,red){
    clayBody(x,z,[[.127,0,1],[.126,.06,.74],[.24,.24,.9],[.267,.4,1],[.226,.53,1.08],
      [.109,.635,1],[.095,.716,.88],[.121,.726,.87],[.121,.754,1],[.079,.756,1.2],
      [.077,.71,.35],[.081,.60,.11],[0,.60,.07]],red?brick:Ee('#cd9b68'),18,s);
  }
  function drain(x,z,dir){
    let last;
    for(let j=0;j<=21;j++){
      const mid=x+dir*l(.19*Math.sin(j*.31)+j*.053),v=z-l(.76+j*.38);
      const u=.143+.043*R(), h=.154-.003*j+.034*R();
      const row=[[-.62,0],[-.34,h],[-u,h*.91],[-u*.83,.026],[u*.83,.026],[u,h*.92],[.32,h],[.6,0]]
        .map(([a,b])=>[mid+l(a),y+l(b),v]);
      if(last)for(let k=0;k<7;k++){
        const c=k===3?Ee('#574a3a'):(k===2||k===4)?soil:(k===1||k===5)?brick:ground;
        m.quad(last[k],row[k],row[k+1],last[k+1],tint(c,.85+.19*R()),[mid,y-2,v],U.rubble);
      }
      last=row;
    }
    patch(last[3][0],last[3][2],.57,.56,.008,soil);
  }
  for(const [x,z,d] of [[-5.2,-17.6,-1],[4.35,-15.85,1],[12.4,-19.1,1]]){
    well(x,z);drain(x,z,d);
    vessel(x+.65,z-.32,1.23,false);vessel(x+.84,z-.11,.91,true);
    oven(x-1.87,z+.63,.95+R()*.13);
    if(d<0)oven(x-2.89,z+.86,.77);
    for(let j=0;j<38;j++){
      const a=tau*R(),[u,v,w]=point(x,z,1.26+R()*2.63,.01,a);
      const size=l(.028+.077*R());
      m.cylinder(u,v,w,size,size*.62,size*.36,5,j%4?soil:brick,a,U.rubble);
    }
  }
}

// Seleucia, northern agora. Local metres east and south from the open
// orchestra. The separate, late Sasanian tower is deliberately absent.
function mhSeleuciaRuins(m,t,earth){
  const R=mhRng(27019), tint=(c,f)=>c.map(v=>v*f);
  const X=x=>-44+l(x), Z=z=>22+l(z), Y=h=>t+l(h);
  const clay=Ee('#986d4c'), silt=Ee('#c3a67c'), soil=Ee('#8d6f51');
  const P=(x,h,z)=>[X(x),Y(h),Z(z)];
  // Wind-softened drifts and small fans of fallen brick. Vary the heights
  // around the shoulder, keeping the feet buried in the common ground.
  function drift(x,z,w,d,h,c,n=9){
    const foot=[], rim=[], below=P(x,-1,z), peak=P(x-w*.09,h,z+d*.06);
    for(let k=0;k<n;k++){
      const a=k*2*Math.PI/n, r=.8+.31*R(), u=w*r*Math.cos(a), v=d*r*Math.sin(a);
      foot.push(P(x+u,-.09,z+v));
      rim.push(P(x+u*.54,h*(.46+.43*R()),z+v*.52));
    }
    for(let k=0;k<n;k++){
      const j=(k+1)%n;
      m.quad(foot[k],foot[j],rim[j],rim[k],c,below,U.rubble);
      m.tri(rim[k],rim[j],peak,tint(c,.97+.06*R()),below,U.rubble);
    }
  }
  // Distinct lower, middle and upper breaks in one continuous earthen
  // section. A few sheer cuts reveal the core beneath slumped deposits.
  const section=[[6,-.12],[12,.52],[15,.92],[15.55,2.2],[19,2.55],
    [21,3.04],[21.35,4.74],[25,5.2],[27,5.66],[27.6,8.9],
    [31,9.2],[33,8.32],[34,4.53],[37,2.06],[40,-.15]];
  const N=96, rows=[];
  for(let j=0;j<=N;j++){
    const a=(j/N-.5)*3.52, edge=Math.min(1,j/10,(N-j)/12);
    const notch=(k,w)=>Math.max(0,1-Math.abs(j*64/N-k)/w);
    const remain=edge*(.94-.45*notch(17,5)-.66*notch(43,6)-.34*notch(29,3)+.06*Math.sin(j*.47));
    const shift=1.16*Math.sin(j*.53)+R()*.85;
    rows.push(section.map(([r,h],k)=>{
      // The inner two scarps are often almost buried; gullies do
      // not run concentrically with the surviving outer crest.
      const buried=k<4?notch(10,7)+notch(33,12)+notch(55,9):
        k<7?notch(17,9)+notch(39,7)+notch(58,6):notch(27,6)+notch(48,6);
      const radius=r+shift+R()*.26+((k===2||k===5||k===8)?-1.55*buried:0);
      const height=j===0||j===N ? -.13 : h<0 ? h : h*remain*(.86+.25*R())*(1-.49*buried)+.05;
      return P(Math.sin(a)*radius,height,-Math.cos(a)*radius);
    }));
  }
  for(let j=0;j<N;j++){
    const f=rows[j],g=rows[j+1];
    for(let k=0;k<section.length-1;k++){
      const cut=k===2||k===5||k===8||k===11;
      const exposed=cut && (f[k+1][1]-f[k][1])>l(.8);
      const c=exposed?clay:k===0||k>11?silt:earth;
      // Increasing angle followed by increasing radius faces upwards.
      m.quad(f[k],g[k],g[k+1],f[k+1],tint(c,.88+.16*R()),null,exposed?U.brick:U.rubble);
    }
  }
  // Loose clods on the crest and discontinuous rectangular stubs,
  // rooted below the surface so they cannot hang free of the slope.
  for(let j=6;j<N-6;j++){
    if(j%14>8 || R()<.27)continue;
    const [x,h,z]=rows[j][9];
    const a=(j/N-.5)*3.52, c=Math.cos(a),s=Math.sin(a);
    const face=(w,d)=>qi(l(w),l(d)).map(([u,v])=>[u*c-v*s,u*s+v*c]);
    m.ring(x,Y(-.1),z,face(1.75,2),face(1.26,1.54),h-t+l(.35+1.45*R()),
      tint(clay,.92+R()*.21),{mat:U.brick,capCol:earth,capMat:U.rubble});
  }
  for(let j=0;j<62;j++){
    const a=R()*3.32-1.66,r=17+R()*10;
    drift(Math.sin(a)*r,-Math.cos(a)*r,2+R()*4,2+R()*4,1.38+R()*3.74,
      tint(earth,.77+.35*R()),7);
  }
  // A broken stair against the SW return, not a complete seating rake.
  drift(-24,6,9,6,1.64,earth);
  for(let k=0;k<9;k++){
    const w=2.65-R()*.5;
    m.box(X(-23.5+R()*.22),Y(-.08),Z(10.7-k*.46),l(w),l(.48),l(.3+k*.21),clay,U.brick,earth);
  }
  // The plaza remains open. No continuous paved floor or standing stoa.
  for(let k=0;k<35;k++){
    const x=R()*74-37,z=R()*41+3;
    drift(x,z,2+R()*9,1+R()*3,.06+R()*.18,tint(earth,.8+.35*R()));
  }
  for(let k=0;k<38;k++){
    const a=R()*3.55-1.775, r=9+R()*8;
    const x=Math.sin(a)*r,z=-Math.cos(a)*r;
    drift(x,z,2+R()*4,2+R()*3,.45+R()*1.64,tint(earth,.78+.33*R()));
  }
  // Broken room walls with a battered foot and irregular courses. Keep
  // the former square clear between the side ranges; reduce distant detail.
  function wall(x,z,dx,dz,h,near){
    const n=near?8:4, w=.82+.53*R();
    for(let k=0;k<n;k++){
      if(R()<.16)continue;
      const p=(k+.5)/n,u=x+p*dx,v=z+p*dz;
      const a=dx?Math.abs(dx)/n+.08:w, b=dz?Math.abs(dz)/n+.08:w;
      const rise=h*(.2+.57*R()+.23*Math.cos(p*4));
      m.frustum(X(u),Y(-.14),Z(v),l(a+.35),l(b+.35),l(a),l(b),
        l(Math.max(.22,rise+.14)),tint(clay,.9+.22*R()),U.brick,earth,U.rubble);
      if(near && k%3===0)drift(u,v,2.3,2.4,.25+.6*R(),soil);
    }
  }
  for(let col=0;col<6;col++)for(let row=0;row<4;row++){
    const x=36-62*col, z=15+row*35, near=col<2 && row<2;
    if(col===0 && row<2){
      // Low returns along the two sides of the former agora.
      for(const side of [-1,1]){
        wall(side*34,z,0,27,2.6,near);
        for(const off of [0,8,23])wall(side*34,z+off,side*13,0,1.8,near);
      }
      continue;
    }
    for(const side of [0,1]){
      wall(x-54,z+side*27,54,0,.9+R()*1.8,near);
      wall(x-side*54,z,0,27,.7+R()*2,near);
    }
    wall(x-19,z,0,13,1.8,near);
    wall(x-19,z+13,19,0,1.3,near);
  }
  // Fallen fragments concentrate along the foot of the scarps and wings.
  for(let k=0;k<210;k++){
    const a=R()*3.9-1.95,r=6+R()*8,w=.14+R()*.58;
    const x=k<130?Math.sin(a)*r:(k%2?1:-1)*(20+R()*14);
    const z=k<130?-Math.cos(a)*r:6+R()*12;
    drift(x,z,w,.68*w,w*(.43+.53*R()),tint(clay,.74+.65*R()),5);
  }
}

// Hatra. The same local +z facade is rotated east by the game. Dimensions
// inherit the site plan. Counts of stones and carved details are interpretive.
function mhHatraVaults(m,cx,y,width,height,depth,openings,stone,ochre,pale,shade,dark){
  const rand=mhRng(241+depth), tint=(c,k)=>c.map(v=>v*k);
  const P=(x,h,z)=>[cx+l(x),y+l(h),l(z)];
  function box(x,h,z,w,b,d,c,top=c){
    m.box(...P(x,h,z),l(w),l(d),l(b),c,U.ashlar,top);
  }
  function pier(lo,hi){
    box((lo+hi)/2,0,-depth/2,hi-lo,height,depth,stone,ochre);
  }
  function voussoir(A,r,a,b,rim,key){
    // Separate tapered voussoirs: recessed joints and a bevel catching light.
    const out=.22+rand()*.045;
    const ring=(inset,z)=>{
      const gap=(.011+inset)/r;
      const inner=r+inset, outer=r+rim-inset+(key ? .12 : 0);
      return [A(a+gap,inner,z),A(b-gap,inner,z),A(b-gap,outer,z),A(a+gap,outer,z)];
    };
    const core=A((a+b)/2,r+rim*.5,.07), col=tint(pale,.81+.19*rand());
    const base=ring(0,-.012),lip=ring(0,out),face=ring(.045,out+.054);
    for(let f=0;f<4;f++){
      const n=(f+1)%4;
      m.quad(base[f],base[n],lip[n],lip[f],ochre,core,U.rubble);
      m.quad(lip[f],lip[n],face[n],face[f],col,core,U.rubble);
    }
    m.quad(...face,col,core,U.rubble);
  }
  let edge=-width/2;
  // Carry the terrace into each hall. The old rear walls and column
  // positions remain at the same depth and the walking mesh is unchanged.
  box(0,-.58,-depth/2,width,.58,depth,ochre,ochre);
  for(const [x,w,h] of openings){
    const r=w/2, great=w>10, count=great?35:w>6?23:15;
    const back=great?28.5:w>6?20:11;
    pier(edge,x-r);
    edge=x+r;
    const A=(a,rho,z)=>P(x+Math.cos(a)*rho,h+Math.sin(a)*rho,z);
    const centre=P(x,h,-depth/2);
    for(let k=0;k<count;k++){
      const a=Math.PI*k/count,b=Math.PI*(k+1)/count;
      const u=A(a,r,0),v=A(b,r,0), U0=A(a,r,-depth),V0=A(b,r,-depth);
      const top=(p,z)=>[p[0],y+l(height),l(z)];
      m.quad(u,v,top(v,0),top(u,0),stone,centre,U.ashlar);
      m.quad(U0,V0,top(V0,-depth),top(U0,-depth),stone,centre,U.ashlar);
      // Soffit normals point into the hall. The vault darkens with depth.
      let left=u,right=v;
      for(let j=1;j<=6;j++){
        const z=-depth*j/6, p=A(a,r,z),q=A(b,r,z);
        m.quad(left,right,q,p,tint(stone,.78-j*.072),A((a+b)/2,2*r,z),U.ashlar);
        left=p;right=q;
      }
      voussoir(A,r,a,b,great?1.06:.62,k===(count-1)/2);
    }
    box(x,0,-back,w, h+r,1.5,shade);
    if(w<6){
      mhArchPatch(m,cx+l(x),y,l(.03),3.4,height*.46,height*.56,dark);
      const upper=(a,rho,z)=>P(x+Math.cos(a)*rho,height*.56+Math.sin(a)*rho,z);
      for(let k=0;k<11;k++)voussoir(upper,1.7,Math.PI*k/11,Math.PI*(k+1)/11,.42,k===5);
    }
    if(!great)continue;
    Fh(m,...P(x,.01,-back+.76),l(2.6),l(5.2),dark);
    // Projecting door frame and a broken rhythm of mouldings at the spring.
    for(const s of [-1,1]){
      box(x+s*1.56,0,-back+.84,.5,5.26,.26,ochre);
      for(const [dh,b,d,c] of [[-.6,.25,.36,ochre],[-.35,.18,.52,pale],[-.17,.17,.74,stone]]){
        box(x+s*(r-d*.45),h+dh,-13.86,d,b,27.72,c);
      }
      for(const z of [-5.2,-13.6,-22]){
        box(x+s*(r-.12),0,z,.28,h-.6,1.2,stone);
        box(x+s*(r-.22),0,z,.48,.62,1.58,ochre);
        box(x+s*(r-.21),h-1.09,z,.46,.49,1.54,pale);
      }
    }
    box(x,5.23,-back+.89,3.9,.56,.38,pale);
    box(x,5.79,-back+.92,4.26,.22,.5,stone);
    if(x<0){
      // Bell GB/3/1/18/1/7: heads clustered high on a pilaster.
      const wall=x+r, z=-5.2, level=h-2.45;
      box(wall-.22,level-.74,z,.55,1.48,3.82,ochre);
      box(wall-.33,level-.93,z,.73,.19,4.03,pale);
      box(wall-.32,level+.74,z,.71,.21,4.12,pale);
      for(let j=-1;j<=1;j++)mhHatraMask(m,P(wall-.49,level,z+j*1.24),j,stone);
    }
  }
  pier(edge,width/2);
  // Shallow projecting rings tied to the existing shafts and capitals.
  if(depth===30)for(const dx of [-38.05,-28.3,-10,-1.25,2.75,11.5,29.8,38.8]){
    for(const [base,z,r] of [[1.3,.1,.72],[height*.47+.7,.05,.58]]){
      let h=base;
      for(const [a,b,rise,c] of [[1.24,1.28,.12,ochre],[1.28,1.09,.13,pale],
        [1.09,1.04,.12,ochre],[1.04,1.16,.085,stone],[1.16,1,.105,pale]]){
        m.cylinder(...P(dx,h,z),l(r*a),l(r*b),l(rise),16,c,0,U.rubble);
        h+=rise;
      }
    }
  }
}

// A low relief cut on a single slab. The grid gives continuous surfaces
// from brow to nose and lips without detached eyes or painted features.
function mhHatraMask(m,[x,y,z],style,col){
  const steps=48, fade=(a,b)=>Math.exp(-a*a-b*b);
  let last;
  for(let j=0;j<=steps;j++){
    const v=j*2/steps-1,row=[];
    for(let k=0;k<=steps;k++){
      const u=k*2/steps-1, a=Math.abs(u), cheek=a-.305;
      const r=Math.hypot(u*(1.31-.16*v+style*.045),v*1.07);
      const edge=Math.max(0,1-r*r);
      let depth=.251*edge/Math.sqrt(.055+edge);
      depth+=.052*fade(cheek/.235,(v+.135)/.21);
      depth+=.059*fade(cheek/.28,(v-.275+.38*cheek)/.067);
      depth-=.065*fade(cheek/.22,(v-.122)/.108);
      depth+=.06*fade(cheek/.155,(v-.123)/.046);
      depth+=.128*fade(u/.094,(v+.01)/.31)+.106*fade(u/.142,(v+.176)/.082);
      depth-=.03*fade((a-.104)/.04,(v+.216)/.042);
      const lip=v+.414+u*u*.44+.022*style;
      depth+=.047*fade(u/.218,lip/.099)-.054*fade(u/.215,lip/.024);
      depth+=.052*fade(u/.25,(v+.66)/.139);
      if(v>.15)depth+=.088*fade((r-.828)/.153,0)*(.72+.28*Math.cos(Math.atan2(v,u)*16));
      const border=Math.min(1,(1-Math.max(a,Math.abs(v)))*16);
      row.push([x-l((.046+depth)*border),y+l(v*.69),z+l(u*.592)]);
    }
    if(last)for(let k=0;k<steps;k++){
      m.quad(last[k],last[k+1],row[k+1],row[k],col,null,U.rubble);
    }
    last=row;
  }
}


// East bank at Syene. The gridded district has water in columns 0..2
// except at z=5. Leave the crossing, the shore walk and the exits clear.
// Heights are relative to the existing river surface, not survey altitudes.
function mhSyeneBank(m,t){
  const rand=mhRng(170348), shade=(c,f)=>c.map(n=>n*f);
  const rock=['#b17a65','#bd8872','#a37063','#8e7168','#a68679'].map(c=>Ee(c));
  const grains=['#dfad91','#623f39','#c1b4a6','#3e3636','#987069'].map(c=>Ee(c));
  const wet=Ee('#513d37'), below=[0,t-15,5];
  // The fractures cut several blocks at a common oblique angle. A darker
  // skirt follows the waterline independently of each block's height.
  function block(x,z,w,d,h,lean,detail){
    const base=mhPick(rand,rock), centre=[x,t+h*.3,z];
    const shape=[[-.98,-.4],[-.64,-.91],[.2,-1],[.9,-.67],[1,.24],[.76,.88],[-.09,1],[-.82,.68]];
    const rim=shape.map(([u,v])=>[u*(.92+.1*rand()),v*(.93+.08*rand()),rand()]);
    const tilt=.23*rand()-.075,split=rand()*.29,facet=rand()>.57;
    const levels=detail?[[-.32,.84],[.018,1],[.14,.96],[.62+split,.89],[.93,facet?.79:.61],[1,facet?.57:.27]]:[[-.65,.91],[.52,1],[1,.52]];
    let prev;
    function face(a,b,c,color){
      m.tri(a,b,c,color,centre,U.granite);
      if(!detail||a[1]<t+.06)return;
      // Flecks lie on the sloping face, lifted just clear of its plane.
      const n=m.n.slice(-3);
      for(let k=0;k<6;k++){
        const u=.12+rand()*.6,v=.06+rand()*(.79-u),r=.018+rand()*.043;
        const at=(p,q)=>a.map((y,j)=>y+p*(b[j]-y)+q*(c[j]-y)+.0015*n[j]);
        m.tri(at(u-r,v),at(u+r,v-.013),at(u,v+r),mhPick(rand,grains),centre,U.granite);
      }
    }
    for(let k=0;k<levels.length;k++){
      const [rise,scale]=levels[k];
      const ring=rim.map(([u,v,j])=>{
        const y=detail&&k<3 ? rise*(k===2?.76+j*.38:1) : h*rise*(.96+.09*j+tilt*u+(split-.15)*v);
        return [x+w*(scale*(u+v*.14)+lean*rise-.08*v*v),t+y,z+d*v*scale];
      });
      if(prev)for(let a=0;a<8;a++){
        const b=(a+1)%8,c=shade(detail&&k<=2?wet:base,.82+rand()*.21+k*.024);
        face(prev[a],prev[b],ring[b],c);face(prev[a],ring[b],ring[a],c);
      }
      prev=ring;
    }
    for(let i=1;i<7;i++)face(prev[0],prev[i],prev[i+1],shade(base,1.12));
  }
  for(const [x,z,w,d,h,s] of [
    [1.69,1.36,.54,.76,1.04,.18],[.72,1.24,.53,.56,.59,-.12],
    [1.82,2.62,.48,.74,.78,.12],[.79,2.21,.51,.58,.39,.06],
    [1.52,3.39,.69,.42,.37,-.05],[.13,2.47,.26,.34,.22,.02],
    [1.59,6.83,.68,.58,.51,.09],[.74,7.56,.65,.75,.76,.08],
    [1.83,7.84,.44,.62,1.11,.11],[1.48,8.99,.7,.49,.87,.04],
    [.55,8.94,.4,.51,.46,-.06]
  ])block(x,z,w,d,h,s,true);
  for(const side of [-1,1]){
    // Shallow lenses of alluvium between projections of the bedrock.
    const silt=Ee('#9a7355');
    let last;
    for(let j=0;j<=31;j++){
      const z=5+side*(1.12+j*.108),edge=1.43+.48*Math.cos(j*.34)+.14*rand();
      const row=[[edge,t-.04,z],[edge+.28,t+.051*rand(),z],[2.42,t+.078,z]];
      if(last)for(let i=0;i<2;i++)m.quad(last[i],row[i],row[i+1],last[i+1],
        shade(silt,.82+rand()*.19),below,U.rubble);
      last=row;
    }
    for(let i=0;i<58;i++){
      const r=.027+rand()**3*.085;
      block(.13+rand()*2.09,5+side*(1.28+3.16*rand()),r,r*.82,r*.86,0,false);
    }
    for(let j=0;j<58;j++){
      const x=-.36+rand()*.79,z=5+side*(1.45+rand()*2.76);
      m.tri([x,t+.007,z],[x+.05,t+.007,z+.003],[x+.08,t+.007,z+.035+rand()*.16],
        shade(Ee('#98bab1'),.62+rand()*.37),below,U.sea);
    }
  }
}

// The playable district supplies its own ground, water, paths and houses.
// Only the inspection cutaway needs a continuation of the eastern shore.
function mhSyeneView(m){
  mhSyeneBank(m,0);
  const rand=mhRng(525),sand=Ee('#cda471'),mud=Ee('#997052'),base=[3,-4,0];
  const wash=['#366565','#427574','#568784','#77a297','#878462'].map(c=>Ee(c));
  const lanes=[-58,-9,...Array.from({length:32},(_,k)=>-6+k*.3)];
  let prev,bank;
  for(let j=0;j<=180;j++){
    const z=j*.42-34;
    const row=lanes.map((x,i)=>[x+(i===0?0:rand()*.16),0,z+.11*rand()]);
    if(prev)for(let a=0;a<row.length-1;a++){
      const mix=Math.min(3.99,Math.max(0,(row[a][0]+5)*.493+rand()*.125-.073));
      const n=Math.floor(mix),f=mix-n;
      const c=wash[n].map((v,i)=>(v*(1-f)+wash[n+1][i]*f)*(.971+rand()*.052));
      const offset=Math.min(1,Math.hypot(row[a][0]-.72,(z-1.98)*.64)*.76);
      m.quad(prev[a],prev[a+1],row[a+1],row[a],c.map(v=>v*(.55+.45*offset)),base,U.sea);
    }
    const edge=2.07+.24*Math.sin(z*.81)+.11*rand();
    const slope=[[edge-.46,-.025,z],[edge,.062,z],[2.52,.168,z],[3.22,.143,z]];
    if(bank)for(let k=0;k<3;k++)m.quad(bank[k],bank[k+1],slope[k+1],slope[k],
      [mud,Ee('#b58c61'),sand][k].map(x=>x*(.93+.08*rand())),base,U.rubble);
    bank=slope;
    prev=row;
    for(let k=0;k<13;k++){
      const x=2.2-9*rand();
      m.tri([x,.003,z],[x+.04,.003,z],[x+.06,.003,z+rand()*.27],
        wash[k%4].map(v=>v*1.48),base,U.sea);
    }
  }
  m.box(21,-.9,4,36.35,76,1.04,sand,U.rubble);
  for(let j=-7;j<=7;j++){
    const remote=9.5+rand()*4;
    m.box(remote,.135,5+j*4.6,4.9,4.6,2.02+rand()*3.03,Ee(j%2?'#bf9269':'#cfa47a'),U.brick);
    if(!j)continue;
    const z=5+j*4.55,x=5.7+rand()*1.6,h=1.9+rand()*1.3;
    const plaster=Ee(['#b68765','#d5ae80','#c79a72','#a87a56'][Math.abs(j)%4]);
    m.box(x,.14,z,3,4.18,h,plaster,U.brick);
    m.box(x,.14,z,3.04,4.21,.21,mud,U.rubble);
    m.box(x-1.44,h+.21,z,.14,4.19,.25,plaster,U.brick);
    for(let k=0;k<9;k++)m.box(x-1.55,h+.047,z-1.89+.47*k,.19,.094,.094,Ee('#62432b'),U.dark);
    for(let k=0;k<2;k++)m.box(x-1.56,.14,z-.84+(k?1:-1)*.359,.12,.09,1.31,mud,U.brick);
    for(let k=0;k<7;k++)m.box(x-1.556,.14,z-1.116+.092*k,.052,.087,1.235,
      Ee(k%2?'#61442f':'#70503a'),U.dark);
    for(let k=0;k<2;k++)m.box(x-1.597,.48+.65*k,z-.84,.04,.64,.068,Ee('#503926'),U.dark);
    for(let k=0;k<13;k++){
      const col=rand()<.5?'#a77d60':'#bd8960';
      m.box(x-1.517,.36+.082*Math.floor(k/5),z+.31+.205*(k%5)-.095*(Math.floor(k/5)%2),
        .039,.194,.079,Ee(col),U.brick);
    }
    m.box(x,h+.14,z,3.16,4.3,.13,sand,U.rubble);
    m.box(x-1.517,.14,z-.84,.04,.65,1.27,Ee('#49362b'),U.dark);
    m.box(x-1.556,1.41,z-.84,.12,.96,.078,Ee('#76533b'),U.dark);
    for(let k=0;k<3;k++)m.box(x-1.54,h-.26,z+.33+k*.43,.09,.22,.34,Ee('#483731'),U.rubble);
  }
}

// Nisibis, late spring. A possible reach east of the settlement, not a
// surveyed course. World tiles (1.85 m); the playable board ends at x=15.
function mhNisibisBank(m,t){
  const rand=mhRng(2440), tint=(c,v)=>c.map(a=>a*v), tau=Math.PI*2;
  const silt=Ee('#8e7559'), dry=Ee('#bca47d'), soil=Ee('#987950');
  const below=[35,t-25,0], wave=z=>35+1.62*Math.sin(z*.117)+.67*Math.sin(z*.29);
  const half=z=>3.16+.53*Math.sin(.18*z+2)+.24*Math.cos(.43*z)+.11*Math.sin(z*2.71)+.07*Math.cos(z*5.6);
  const shore=(z,s)=>wave(z)+s*half(z);
  const water=['#8d8765','#657f6c','#396c6a','#356160','#507567','#948961'].map(c=>Ee(c));
  // Each cross section shares its waterline with the two bank meshes.
  // The bar grows opposite the steeper cut, changing sides at the bends.
  let prev;
  for(let j=0;j<=320;j++){
    const z=-75+j*.5;
    if(Math.abs(z)>30 && j%4)continue;
    const mid=wave(z), w=half(z);
    const stream=[-1,-.79,-.38,.23,.76,1].map(q=>[mid+w*q,t,z]);
    const banks=[-1,1].map(s=>{
      const bar=.5-.48*s*Math.sin(z*.117), x=shore(z,s);
      const p=(d,h)=>[x+s*d,t+h,z];
      return [p(0,0),p(.18+bar*.42+.13*Math.sin(z*3),.08),p(.37+bar*1.22+.11*Math.sin(z*2),.12+.092*rand()),
        p(.65+bar*1.6+.16*Math.sin(z*2),.48-.25*bar+.09*rand()),p(1.4+bar*1.4+.19*Math.sin(z*2.3),.53+.105*rand()),
        [s<0?25:45,t+.49,z],[s<0?23:47,t-.17,z]];
    });
    if(prev){
      for(let k=0;k<5;k++){
        const start=m.c.length;
        m.quad(prev.stream[k],prev.stream[k+1],stream[k+1],stream[k],water[k],below,U.sea);
        for(let n=start;n<m.c.length;n+=3){
          if(m.p[n]===prev.stream[k+1][0]||m.p[n]===stream[k+1][0])
            for(let c=0;c<3;c++)m.c[n+c]=water[k+1][c];
        }
      }
      banks.forEach((b,i)=>{
        const a=prev.banks[i];
        for(let k=0;k<b.length-1;k++){
          const base=k===0?silt:k===2?soil:k===4?Ee('#a19a58'):dry;
          m.quad(a[k],b[k],b[k+1],a[k+1],tint(base,.95+.09*rand()),
            [a[k][0],t-6,z],U.rubble);
        }
      });
    }
    prev={stream,banks};
  }
  // Pebble lenses, broken reed clumps and long, fine glints on the current.
  for(let k=0;k<350;k++){
    const z=rand()*51-23,s=Math.sin(z*.117)>0?-1:1;
    const x=shore(z,s)+s*(.12+rand()*1.25),r=.028+rand()**3*.15;
    m.cylinder(x,t+.015,z,r,r*.51,.17+r*.65,5,tint(dry,.46+rand()*.64),rand()*tau,U.rubble);
  }
  for(let k=0;k<74;k++){
    const s=k%2?1:-1,z=rand()*78-36, c=Ee(k%3?'#73823c':'#909345');
    for(let j=0;j<14;j++){
      const v=z+rand()-.5,x=shore(v,s)+s*(rand()*.78-.12),a=tau*rand();
      const h=.3+.75*rand(), dx=.24*Math.cos(a),dz=.24*Math.sin(a);
      const u=[x,t-.055,v],p=[x+dx*.28,t+h*.78,v+dz*.28],q=[x+dx,t+h,v+dz];
      const b=[p[0]-dz*.15,p[1],p[2]+dx*.15],col=tint(c,.68+.54*rand());
      m.tri(u,p,b,col,null,U.rubble);m.tri(b,p,u,col,null,U.rubble);
      m.tri(p,q,b,col,null,U.rubble);m.tri(b,q,p,col,null,U.rubble);
    }
  }
  for(let j=0;j<150;j++){
    const z=rand()*44-20,d=rand()*4-2,len=.1+rand()*.54;
    m.tri([wave(z)+d,t+.006,z],[wave(z)+d+.026,t+.006,z+.12],
      [wave(z+len)+d,t+.006,z+len],Ee('#8ba699'),below,U.sea);
  }
  // Rain-fed parcels with irregular earth baulks and narrow bands of grain.
  const straw=['#c4aa55','#a69f49','#ba9a4b','#999743'].map(c=>Ee(c));
  m.frustum(59,t-.18,4,38,147,32,142,.61,soil,U.rubble,soil,U.rubble);
  for(let row=0;row<10;row++)for(let col=0;col<3;col++){
    const x=44+col*10,z=-64+row*14+rand()*.69;
    const c=straw[Math.floor(rand()*4)], height=.16+.13*rand();
    m.frustum(x+4.7,t+.42,z+6.46,9.46,13.14,9.21,12.95,height,c,U.rubble,c,U.rubble);
    for(let j=0;j<23;j++){
      const u=x+.33+j*.394;
      m.quad([u,t+.42+height,z+.12],[u+.12,t+.448+height,z+.12],
        [u+.06,t+.448+height,z+12.8],[u-.12,t+.42+height,z+12.8],
        tint(c,.76+.39*rand()),below,U.rubble);
    }
    if(col===0 && Math.abs(z)<27)for(let k=0;k<510;k++){
      const u=x+.17+rand()*1.5,v=z+.24+rand()*12.46,y=t+.41+height;
      const p=[u,y,v],q=[u+.044,y,v+.047],r=[u+.05,y+.05+.17*rand(),v+.024];
      const color=tint(c,.9+.45*rand());
      m.tri(p,q,r,color,null,U.rubble);m.tri(r,q,p,color,null,U.rubble);
    }
  }
  // Reuse the regional vegetation silhouettes in one static batch.
  const trees=['poplar','oak'].map((kind,k)=>mhRegTree(kind,243+k));
  function tree(x,z,h,kind){
    const g=trees[kind],p=g.attributes.position.array,c=g.attributes.color.array;
    const point=k=>[x+h*p[k],t+.4+h*p[k+1],z+h*p[k+2]];
    for(let k=0;k<p.length;k+=9){
      const a=point(k),b=point(k+3),d=point(k+6),color=[c[k],c[k+1],c[k+2]];
      m.tri(a,b,d,color,null,U.rubble);m.tri(d,b,a,color,null,U.rubble);
    }
  }
  for(const z of [-21,-19,-8,6,8,23])tree(42.6+rand(),z,3.2+rand()*1.5,0);
  for(const z of [-6,15,32])tree(27,z,3.4+rand()*1.2,0);
  for(const z of [-8,20])tree(63,z,3.1+rand(),1);
  trees.forEach(g=>g.dispose());
  // Compressed outskirts. Unnamed domestic yards, no later church or bridge.
  for(const z of [-25,-13,20]){
    const wall=Ee('#baa079'), render=Ee('#d8be94'), wood=Ee('#70523b');
    for(const [x,v,w,d,h] of [[26,z,2.8,5,2.43],[26.4,z+3.8,3.6,2.6,1.94]]){
      m.box(x,t-.16,v,w,d,.96,soil,U.ashlar);
      m.box(x,t+.8,v,w,d,h-.3,wall,11);
      m.box(x,t+.5+h,v,w+.14,d+.16,.13,render,U.rubble);
      for(let j=0;j<d-.25;j+=.47)m.box(x+w/2,t+.395+h,v-d/2+.25+j,.28,.108,.104,wood,12);
      for(const s of [-1,1])m.box(x,t+.63+h,v+s*(d/2-.06),w,.12,.24,wall,11);
      const front=x+w/2;
      m.box(front,t+.5,v,.042,.7,1.2,Ee('#49392b'),U.dark);
      m.box(front,t+1.7,v,.14,.94,.13,wood,12);
      for(const s of [-1,1])m.box(front,t+1.81,v+s*d*.34,.05,.36,.33,Ee('#584636'),U.dark);
    }
  }
  // Compressed northern foothills, with the valley open upstream.
  for(let layer=0;layer<3;layer++){
    let last;
    for(let j=-50;j<=50;j++){
      const x=35+j*3.4,d=Math.abs(x-35+layer*5),z=-65-layer*11;
      const h=(6+layer*3+2*Math.sin(j*.35)+rand()*1.6)*Math.min(1,d/22);
      const row=[[x,t-.35,z+8],[x,t+h*.38,z+3+rand()*2],[x,t+h,z-3],[x,t-.4,z-11]];
      if(last)for(let k=0;k<3;k++)m.quad(last[k],row[k],row[k+1],last[k+1],
        tint(Ee(['#99855e','#958a74','#918b80'][layer]),.84+.16*rand()),[x,t-30,z],U.rubble);
      last=row;
    }
  }
  // Dry tufts bunch on the high lip. Damp hollows stay greener.
  for(let j=0;j<170;j++){
    const z=rand()*32-18,s=j%3===0?1:-1;
    const x=shore(z,s)+s*(2.9+rand()*2.52),size=.08+.31*rand();
    const c=Ee(j%3?'#7c813d':'#b49f58');
    for(let k=0;k<10;k++){
      const a=rand()*tau,dx=Math.cos(a),dz=Math.sin(a),r=rand()*.24;
      const p=[x+dx*r,t+.41,z+dz*r],q=[p[0]+dz*.052,t+.51,p[2]-dx*.052];
      const tip=[p[0]+size*.62*dx,t+.6+size*rand(),p[2]+size*.62*dz];
      const leaf=tint(c,.62+.67*rand());
      m.tri(p,q,tip,leaf,null,U.rubble);m.tri(q,p,tip,leaf,null,U.rubble);
    }
  }
  // Gravel fans emerging along the waterline.
  for(let j=0;j<38;j++){
    const z=rand()*26-14,s=j%2?1:-1, x=shore(z,s)+s*(rand()*.77-.08);
    for(let k=0;k<10;k++){
      const u=x+rand()*.41-.2,v=z+rand()*1.3-.65,r=.023+rand()**2*.105;
      const cap=[u,t+.018+r*.65,v],c=tint(dry,.54+.6*rand());
      const rim=Array.from({length:5},(_,n)=>[u+1.32*r*Math.sin(n*tau/5),t-.014,v+r*Math.cos(n*tau/5)]);
      for(let n=0;n<5;n++)m.tri(rim[n],rim[(n+1)%5],cap,c,[u,t-.2,v],U.rubble);
    }
  }
  return {height:5,prim:null};
}

// Edessa after the flood of 201. No new channel or collision mesh.
// The Chronicle describes a clearance, not the plan of a workshop.
function mhEdessaShops(m,t){
  const R=mhRng(201513), tint=(c,f)=>c.map(v=>v*f);
  const dust=Ee('#bda47d'), stone=Ee('#b09a7a'), chalk=Ee('#d6c5a4');
  const wood=Ee('#765039'), beam=Ee('#593d2a'), dim=Ee('#352b26');
  const box=(x,h,z,w,b,d,c,k=11,cap=c)=>m.box(x,t+h,z,w,d,b,c,k,cap);
  // Broad beaten bank. Each course follows the previous edge down
  // to the existing north waterline (row 7 begins at z=6.5).
  m.frustum(36,t-.32,-2.25,23,13.9,22,13.5,.46,stone,U.rubble,dust,U.rubble);
  let prev;
  const rim=x=>6.48+.11*Math.sin(x*1.8)+.046*Math.sin(x*5);
  for(let j=0;j<=132;j++){
    const x=25+j/6,z=rim(x), y=t+.14;
    const row=[[x,y,4.5],[x,y-.042,5.27+.09*Math.sin(x)],
      [x,y-.064-R()*.047,z-.42-R()*.14],[x,t-.016,z-.14],[x,t-.22,z+.13]];
    if(prev)for(let k=0;k<4;k++){
      const color=[dust,Ee('#af9771'),stone,Ee('#79664f')][k];
      m.quad(prev[k],prev[k+1],row[k+1],row[k],tint(color,.96+.06*R()),null,U.rubble);
    }
    prev=row;
  }
  for(let j=0;j<270;j++){
    const x=25.25+21.5*R(),z=rim(x)-R()*.5,r=.018+.075*R()**2;
    m.cylinder(x,t-.125,z,r,r*.62,.123+r,6,tint(stone,.68+.49*R()),R(),U.rubble);
  }
  // Narrow plastered fronts, real recessed doorways and high vents.
  // Local coordinates use the existing game scale of 1.85 m per tile.
  function room(x,z,w,h,colour,open){
    const face=Ee(colour), d=3.22, front=z+.12, u=x-w/2,v=x+w/2;
    box(x,.14,z-d/2,w,.21,d+.52,stone,U.ashlar,chalk);
    box(x,.35,z-d+.1,w,h-.35,.2,face);
    for(const side of [-1,1])box(x+side*(w/2-.09),.35,z-d/2,.18,h-.35,d,face);
    const door=x-.39, left=door-.38,right=door+.38;
    for(const [a,b] of [[u,left],[right,v]]){
      box((a+b)/2,.35,z,b-a,.33,.26,stone,U.ashlar);
      box((a+b)/2,.68,z,b-a,h-.68,.24,face);
    }
    box(door,1.54,z,.76,h-1.54,.24,face);
    box(door,1.48,front,.99,.115,.18,beam,12);
    box(door,.14,front+.25,1.13,.098,.35,stone,U.ashlar,chalk);
    box(door,.234,front+.1,1,.122,.32,chalk,U.ashlar);
    for(const a of [left,right])box(a,.35,front,.067,1.15,.108,wood,12);
    box(door,.35,z-.52,.98,1.28,.06,dim,U.dark);
    for(let k=0;k<6;k++){
      const a=open?right+.11+k*.119:left+.061+k*.128;
      box(a,.36,front+(open?.092:-.16),.115,1.105,.043,tint(wood,.78+R()*.38),12);
    }
    for(const b of [.53,1.25])box(open?right+.41:door,b,front+(open?.121:-.13),.72,.061,.04,beam,12);
    for(const a of [x-.77,x+.67]){
      box(a,h-.54,front,.32,.25,.018,dim,U.dark);
      box(a,h-.575,front,.42,.042,.147,chalk,U.ashlar);
      for(const dx of [-.075,.075])box(a+dx,h-.54,front+.022,.022,.25,.022,beam,12);
    }
    box(x,h,z-d/2,w+.12,.145,d+.47,stone,11,dust);
    for(let a=u+.17;a<v-.1;a+=.36)box(a,h-.064,front+.04,.087,.082,.34,beam,12);
    box(x,h+.145,z+.095,w,.23,.16,face);
    for(const a of [u+.05,v-.05])box(a,h+.145,z-d/2,.1,.22,d,face);
    // Timber shade with alternating sun and shadow beneath a reed cover.
    if(!open)return;
    for(const a of [u+.23,v-.23]){
      box(a,.14,z+1.53,.21,.2,.21,stone,U.ashlar);
      m.cylinder(a,t+.34,z+1.53,.063,.046,1.26,9,wood,0,12);
    }
    box(x,1.59,z+1.53,w,.097,.102,wood,12);
    for(let a=u+.12;a<v;a+=.42)box(a,1.69,z+.93,.076,.07,1.67,beam,12);
    for(let j=0;j<43;j++){
      const b=z+.18+j*.037;
      if(j%16===0)continue;
      box(x,1.76,b,w-.04-R()*.13,.026,.033,tint(dust,.72+.21*R()),12);
    }
  }
  for(const args of [[27.25,.42,3.5,2.26,'#b69573',true],[31.15,.3,4.05,2.83,'#c8ae88',false],
    [35.1,.5,3.65,2.34,'#d0b899',true],[39.65,.05,3.63,2.18,'#ad8b64',false],
    [43.65,.48,4.2,2.77,'#c0a482',true]])room(...args);
  for(let j=0;j<7;j++){
    const x=26.8+2.97*j,h=2.5+R()*1.74;
    box(x,.14,-6.22,2.82,h,3.5,tint(stone,.81+R()*.39));
    box(x,h+.14,-6.22,2.94,.178,3.64,chalk);
    for(const dx of [-.61,.61])box(x+dx,h-.52,-4.46,.33,.39,.05,dim,U.dark);
  }
  // Small wares and an open mouth with dark interior, in the sheltered strip.
  function jar(x,z,s){
    const clay=tint(Ee('#ac6744'),.78+.35*R());
    const profile=[[0,.093],[.043,.109],[.22,.174],[.32,.15],[.396,.08],
      [.43,.073],[.44,.089],[.463,.089],[.463,.062],[.39,.057]];
    let last;
    for(const [h,r] of profile){
      const row=Array.from({length:18},(_,k)=>[x+s*r*Math.cos(k*Math.PI/9),t+.14+h*s,z+s*r*Math.sin(k*Math.PI/9)]);
      if(last)for(let k=0;k<18;k++){
        const n=(k+1)%18;
        m.quad(last[k],row[k],row[n],last[n],r<.065?dim:clay,null,U.rubble);
      }
      last=row;
    }
    m.cylinder(x,t+.38*s+.14,z,.058*s,.058*s,.01*s,18,dim,0,U.dark);
  }
  for(const [x,z,s] of [[33.74,1.42,1.23],[34.02,1.68,.75],[36.45,1.39,1.41],
    [43.01,1.51,.94],[29.38,1.07,1.52],[35.91,2.48,.64]])jar(x,z,s);
  // Imagined geometric work in progress. No inscription or borrowed tomb image.
  const tones=['#e3d3b2','#413732','#a45336','#be8d50'].map(c=>Ee(c));
  box(35,.14,2.73,.91,.056,.604,stone,U.rubble);
  box(35,.196,2.73,.866,.012,.561,Ee('#938574'),U.rubble);
  const unit=.015;
  for(let j=0;j<36;j++)for(let i=0;i<56;i++){
    if(i+j*.62>57+2.9*Math.sin(j*.51)+R()*1.4)continue;
    const border=Math.min(i,55-i,j,35-j);
    const ring=Math.abs((i+12)%20-9.5)+Math.abs(j-17.5);
    const k=border===1||border===4?1:border<5?0:
      ring<2?3:ring<5?2:ring<7?0:ring<8.5?1:0;
    const x=35+(i-27.5)*unit,z=2.73+(j-17.5)*unit;
    box(x+R()*.001,.207,z+R()*.001,.0135,.008+.0025*R(),.0135,tint(tones[k],.86+.24*R()),U.rubble);
  }
  for(let j=0;j<4;j++){
    const x=34.45+j*.304,z=2.25;
    box(x,.14,z,.275,.024,.191,wood,12);
    for(const s of [-1,1]){
      box(x+s*.132,.164,z,.011,.055,.19,beam,12);
      box(x,.164,z+s*.09,.26,.055,.012,wood,12);
    }
    for(let k=0;k<90;k++){
      const a=x+R()*.224-.112,b=z+R()*.143-.071;
      box(a,.164,b,.021,.017+.037*R(),.02,tint(tones[j],.8+.34*R()),U.rubble);
    }
  }
  // Shallow worn tracks taper out in the open strip. Irregular low
  // facets meet the apron instead of layering transparent decals.
  function scuff(x,z,w,d,h,c){
    const ring=Array.from({length:11},(_,j)=>{
      const a=2*Math.PI*j/11,r=.71+R()*.29;
      return [x+w*r*Math.sin(a),t+.139,z+d*r*Math.cos(a)];
    });
    for(let j=0;j<11;j++)m.tri(ring[j],ring[(j+1)%11],[x,t+.14+h,z],c,[x,t-.1,z],U.rubble);
  }
  for(const x of [26.86,30.76,34.71,39.26,43.26]){
    for(let j=0;j<24;j++){
      const z=1.1+R()*2.89;
      scuff(x+R()*.65-.32+(x===34.71?-.38*(z-1):0),z,
        .14+.28*R(),.24+.26*R(),.004+R()*.005,tint(dust,.89+.16*R()));
    }
  }
  for(let j=0;j<135;j++){
    const x=33.69+R()*2.53,z=2+R()*1.39;
    if(x>34.25 && x<35.53 && z<3.07)continue;
    const r=.004+R()**2*.012;
    scuff(x,z,r*1.4,r,r,tint(tones[j%4],.74+R()*.28));
  }
  return {height:4.6,prim:null};
}

// Zeugma. Two pontoons at board scale. The separate study view repeats
// the same hull and framing across a wider, still schematic channel.
function mhZeugmaSpan(m,t){
  mhZeugmaBoats(m,t,2,1);
  return {height:.22,prim:null};
}
function mhZeugmaBoats(m,t,count,pitch){
  const R=mhRng(5150), oak=Ee('#876044'), wet=Ee('#503a2e'), edge=Ee('#b08a5e');
  const tint=(c,f)=>c.map(v=>v*f), len=count*pitch, start=9.5-len/2;
  const plank=(x,y,z,w,d,h,col)=>m.box(x,t+y,z,w,d,h,col,12);
  for(let j=0;j<count;j++){
    const x=start+(j+.5)*pitch, col=tint(oak,.78+R()*.31);
    // Narrower upstream ends. Build inside and outside separately, plus
    // the exposed thickness of the gunwale, at each hull station.
    let prev;
    for(let k=0;k<=12;k++){
      const u=k/6-1,z=5+u*1.64, rise=Math.max(0,Math.abs(u)-.37)**2*.41;
      const w=.336*(1-.94*u**4)*(1+.13*u);
      const section=[[0,-.276],[w*.76,-.18],[w,-.067],[w,rise],
        [w*.88,rise],[w*.68,-.125],[0,-.135]];
      const row=section.map(([a,b])=>[x+a,t+b,z]);
      if(prev)for(const sign of [-1,1]){
        const side=([a,b,c])=>[x+(a-x)*sign,b,c];
        for(let i=0;i<6;i++){
          const ref=[x,t-.066,z];
          if(i>=4)ref[0]=x+sign;
          if(i===5)ref[1]=t+1;
          m.quad(side(prev[i]),side(row[i]),side(row[i+1]),side(prev[i+1]),
            [wet,wet,col,edge,oak,wet][i],ref,12);
        }
      }
      prev=row;
    }
    for(const s of [-1,1]){
      plank(x,.001,5+s*1.64,.047,.036,.176,oak);
      plank(x,-.012,5+s*.94,.574,.095,.038,col);
      // The river shader is continuous, so a floor covers it inside each hull.
      for(let n=0;n<7;n++){
        const u=(.54+n*.16)/1.64, end=u+.051;
        plank(x,-.061,5+s*u*1.64,.526*(1-.94*end**4)*(1+s*.13*u),.156,.02,tint(wet,.91+R()*.28));
      }
      for(const a of [-1,1]){
        plank(x+a*.289,-.11,5+s*.71,.042,.042,.171,wet);
        for(let r=0;r<3;r++)m.cylinder(x+a*.289,t+.007+r*.013,5+s*.71,.036,.036,.01,7,edge,0,12);
      }
    }
  }
  for(const side of [-1,1]){
    plank(9.5,-.016,5+side*.396,len+.12,.112,.037,wet);
    plank(9.5,-.025,5+side*(pitch===1?.46:.532),len+.12,.055,.047,oak);
  }
  const n=Math.round((len+.24)/.147),d=(len+.24)/n;
  for(let j=0;j<n;j++){
    const x=start-.12+(j+.5)*d;
    plank(x,.021,5,d-.004,(pitch===1?.94:1.15)+R()*.053,.022+R()*.003,tint(edge,.80+R()*.28));
    for(const s of [-1,1])m.cylinder(x,.046+t,5+s*.4,.012,.012,.003,6,wet,0,12);
  }
}

// Exposed limestone and cut benches on the western side. Keep the
// roofline fragmentary: the route is not keyed to a specific sack date.
function mhZeugmaWest(m,t){
  const R=mhRng(252253), tint=(c,f)=>c.map(v=>v*f);
  const rock=Ee('#bda782'), soil=Ee('#b49162'), lime=Ee('#dac9a6');
  const dark=Ee('#49392c'), earth=Ee('#b58d69');
  const box=(x,y,z,w,d,h,c,k=U.ashlar)=>m.box(x,t+y,z,w,d,h,c,k);
  let prev;
  for(let j=0;j<=84;j++){
    const z=j*.81-29, row=[];
    for(let i=0;i<=22;i++){
      const a=i/22, f=Math.min(1,(22-i)*.23,(42-Math.abs(j-42))*.16);
      const cut=Math.sin(z*.26+a*4)+.38*Math.sin(z*.84-a*7);
      const h=f*(Math.max(0,a-.1)*19+Math.min(1,a*2)*(cut*2+R()*.78));
      row.push([-11-i*2,t+Math.max(0,h)-.095,z]);
      if(i&&prev)m.quad(prev[i-1],prev[i],row[i],row[i-1],
        tint(cut>.41?rock:soil,.88+R()*.19),[row[i][0],t-55,z],U.bedrock);
    }
    prev=row;
  }
  for(let level=0;level<3;level++){
    const x=-14-level*5.25, y=1.06+level*3.08;
    for(let lot=0;lot<8;lot++){
      const z=-16.5+lot*6.1+level*.48, b=y+.42*R();
      // A break through the terraces leaves the approach legible.
      if(lot===3 || (level===2 && (lot===1||lot===6)))continue;
      for(let r=0;r<=level*3+1;r++){
        m.frustum(x-2.72,t+b-(r+1)*1.01,z,5.53+R()*.49,6.14,5.49+R()*.24,6.12,1.013,
          tint(rock,.79+.22*R()),U.bedrock,soil,U.rubble);
      }
      const front=x-.34-.97*R(), h=.45+R()*1.63;
      if(lot===5 && level===1)continue;
      box(front-2.08,b,z,4.26,5.34,.08,lime);
      for(const s of [-1,1]){
        box(front-2,b+.08,z+s*2.53,4.14,.22,.84,rock,U.rubble);
        box(front-2,b+.92,z+s*2.53,4.14,.22,h,earth,11);
        // Piers with small rubble infill, not continuous ashlar courses.
        for(const dz of [.63,2.42])for(let k=0;k<4;k++)
          box(front,b+.08+k*.22,z+s*dz,.34,.32,.214,tint(lime,.82+R()*.19));
        const rows=level?3:6,cols=level?3:5;
        for(let k=0;k<rows;k++)for(let r=0;r<cols;r++)
          box(front+R()*.041-.057,b+.08+k*.87/rows,z+s*(.79+1.47*(r+.5)/cols),.293,1.46/cols,.86/rows,
            tint(rock,.74+.4*R()),U.rubble);
        box(front,b+.96,z+s*1.525,.26,2.11,h,tint(earth,.94+R()*.15),11);
        if(h>1)box(front+.132,b+h+.26,z+s*1.6,.018,.34,.36,dark,U.dark);
      }
      box(front-4,b+.08,z,.21,5,.88+h,earth,11);
      if(h>1){
        box(front,b+1.24,z,.26,.96,h-.28,earth,11);
        box(front,b+1.18,z,.33,1.26,.108,dark,12);
      }
      if(h>1 && R()<.72)box(front-2,b+.96+h,z,4.71,5.42,.129,tint(soil,1.12),U.rubble);
      else for(let k=0;k<14;k++){
        const r=.07+R()*.17;
        m.cylinder(front-.8+R()*1.39,b+t+.082,z+R()*.83-.41,r,r*.71,r*.83,5,rock,R(),U.rubble);
      }
    }
  }
  // A broken apron of weathered limestone at the base of the cut.
  for(let j=0;j<130;j++){
    const z=R()*47-18,r=.038+R()**3*.29;
    if(Math.abs(z-3)<2.15)continue;
    m.cylinder(-13.97+R()**2*2.47,t-.066,z,r,r*.68,.079+r*.77,5,tint(rock,.71+R()*.43),R(),U.bedrock);
  }
  return {height:18,prim:null};
}

// Low, dry alluvium on the opposite bank. Uneven strips of stubble,
// with a clear path leading east. No mirror image of the western town.
function mhZeugmaEast(m,t){
  const R=mhRng(721), straw=Ee('#c6a25d');
  for(let i=0;i<6;i++)for(const s of [-1,1]){
    const x=33.5+i*6.8,z=5+s*17.2;
    m.frustum(x,t-.12,z,6.8,31,6.53,30.4,.18+R()*.047,Ee('#957349'),U.rubble,
      Ee(i%3===0?'#af905b':'#bea16b'),U.rubble);
    for(let j=0;j<120;j++){
      const u=x+(j%10-4.5)*.63+R()*.12,v=z+R()*29-14.5;
      for(const a of [-1,1])m.tri([u-.041,t+.054,v],[u+.041,t+.054,v+.05*a],
        [u+.092*a,t+.159+R()*.126,v+.086],straw,[u,t-.8,v],U.rubble);
    }
  }
  return {height:.3,prim:null};
}

function mhZeugmaView(m){
  mhZeugmaWest(m,0);mhZeugmaEast(m,0);
  const R=mhRng(253), sand=Ee('#b49c71'), gravel=Ee('#8e795f');
  for(const s of [-1,1]){
    m.box(9.5+s*79.9,-1,5,120,210,.966,sand,U.rubble);
    let prev;
    for(let j=0;j<=320;j++){
      const z=j*.65-99,x=9.5+s*(19+Math.min(1,Math.abs(z-5)*.16)*(.53*Math.sin(z*.82)+.32*R()));
      const row=[[9.5+s*20.3,-.026,z],[x,.012,z],[x-s*.55,-.15,z]];
      if(prev)for(let k=0;k<2;k++)m.quad(prev[k],row[k],row[k+1],prev[k+1],
        k?gravel:sand,[x,-8,z],U.rubble);
      prev=row;
    }
  }
  m.quad([-11,-.075,-99],[-11,-.075,109],[30,-.075,109],[30,-.075,-99],
    Ee('#457775'),null,U.sea);
  // Short streaks of reflected light around the bows.
  const glint=Ee('#7faaa1');
  for(let j=0;j<19;j++)for(let k=0;k<18;k++){
    const a=k%2?1:-1,x=-8.5+j*2,z=3.2+R()*1.13,u=x+a*(.14+.4*(z-3.2)+R()*.23);
    m.tri([u,-.071,z],[u+.054*a,-.071,z+.05],[u+.12*a,-.071,z+.34*R()],
      glint,[x,-1,z],U.sea);
  }
  mhZeugmaBoats(m,0,19,2);
}

// Canopic Street, around the opening position (437,402). The city renderer
// batches in 40 m units and sRGB. The inspection viewer takes metres and linear RGB.
function mhCanopicField(batch,zone){
  const m=new Nc();
  mhCanopic(m,zone);
  const kinds={2:we.rock,3:we.paving,5:we.ashlar,8:we.plaster,11:we.plaster,12:we.wood};
  for(let i=0,j=0;i<m.k.length;i++,j+=3){
    batch.a.push(87+m.p[j]/40,.013+m.p[j+1]/40,80+m.p[j+2]/40,
      m.n[j],m.n[j+1],m.n[j+2],m.c[j],m.c[j+1],m.c[j+2],kinds[m.k[i]]);
  }
}
function mhCanopic(m,zone){
  const C=zone?St:Nt, R=mhRng(25887), shade=(c,f)=>c.map(x=>x*f);
  const cream=C('#ede3cd'), sand=C('#cdbfa6'), joint=C('#92816b'), red=C('#984d38');
  const oak=C('#815136'), dark=C('#392a23'), chalk=C('#f3ecdc'), stone=C('#c9bda6');
  const box=(...a)=>m.box(...a);
  if(!zone){
    box(0,-.45,0,440,190,.45,stone,U.rubble);
    box(0,0,0,200,40,.008,joint,U.rubble);
    for(const side of [-1,1])for(const end of [-1,1]){
      box(end*175,0,side*30,70,16,12,sand,11);
      box(end*175,7.48,side*18.8,70,4,1.2,cream);
      for(let i=145;i<210;i+=10)m.cylinder(end*i,0,17.6*side,.7,.62,7.48,8,joint);
    }
  }
  // Offset courses. Break the joints and vary the tone at individual slab scale.
  // No solid curbs or replacements of the walkable surface in the collision grid.
  // In the field the travelled lane has its own joint and bump shader.
  // Retain individually chipped flags on the two verges. Never place a
  // second paving pattern over the road under the player's feet.
  for(let row=-16;row<16;row++){
    const verge=!zone||row<-11||row>=11;
    const z=row*1.25, h=.033, ref=[0,-1,z];
    let a=-100,b=a;
    while(a<100){
      const edge=a+1.38+R()*1.22, end=edge>99.55?100:edge;
      const d=end===100?end:end+.24*(R()-.5);
      const buff=shade(row<-11||row>=11?sand:stone,.91+R()*.15);
      const p=[a+.021,h,z+.019], q=[end-.021,h,z+.019];
      const r=[d-.021,h,z+1.231], s=[b+.021,h,z+1.231];
      if(end-a>.38 && R()<.18){
        const cut=.07+.21*R(), u=[d-cut,h,r[2]], v=[d-.021,h,r[2]-cut];
        if(verge){m.quad(p,q,v,u,buff,ref,U.rubble);m.tri(p,u,s,buff,ref,U.rubble);}
      }else if(verge)m.quad(p,q,r,s,buff,ref,U.rubble);
      // Close the two exposed arrises against the bedding. A single open
      // plane at grazing angles left long hairline gaps along the verge.
      if(zone&&verge){
        const down=t=>[t[0],.0001,t[2]], inside=[(a+end)*.5,0,z+.625];
        m.quad(p,q,down(q),down(p),joint,inside,U.rubble);
        m.quad(p,s,down(s),down(p),joint,inside,U.rubble);
      }
      a=end;b=d;
    }
  }
  // The isolated camera has no save state. Sample five stall positions
  // from the polis initializer. In play always consult the live grid.
  const stalls=new Set(['84,-1,1','84,1,-1','87,-1,-1','87,1,1','89,-1,-1']);
  // Preserve interruptions at cross streets. Work over the existing column
  // cores and roof, leaving distant stretches to the original city batch.
  for(let cell=84;cell<=90;cell++)for(const side of [-1,1]){
    if(zone?zone.grid[80+side]?.[cell]!=='L':cell===86)continue;
    const X=40*(cell-87), Z=side*17.6, near=Math.abs(X)<=40;
    const shaft=C((cell+side)%3===0?'#8e8d89':'#ae7162');
    const facia=(z,y,w,h,c)=>box(X,y,side*z,40,w,h,c);
    if(!zone){
      facia(18.8,7.48,4,1.2,sand);
      // Surroundings supplied by monument-sites in play.
      for(let j=-15;j<=15;j+=10){
        const x=X+j,H=10+(Math.abs(cell*3+(j+15)/10*2+side)%5)*1.48;
        const plaster=C(['#d8bc96','#d8c8b0','#e5d7b4'][(cell+j+side+18)%3]);
        box(x,0,side*30,10,16,H,plaster,11);
        box(x,H,side*30,10,16.5,.29,cream);
        box(x,0,side*21.95,10,.16,1.1,red,11);
        box(x,0,side*21.8,4,.25,3.6,dark,8);
        box(x,3.6,side*21.8,4.6,.48,.26,oak,12);
        for(const a of [-1,1]){
          box(x+a*2.04,0,side*21.68,.21,.36,3.6,sand);
          for(let k=0;k<(a===1?4:2);k++)
            box(x+a*(1.76-.46*k),0,side*21.58,.43,.16,3.55,shade(oak,.91+.04*k),12);
          for(const y of [.42,2.96])box(x+a*(a===1?1.07:1.53),y,side*21.47,a===1?1.78:.86,.1,.15,dark,12);
        }
        for(let y=5;y<H-1.5;y+=3.45)for(const u of [-3,0,3]){
          box(x+u,y,side*21.91,1.22,.22,1.53,dark,8);
          box(x+u,y-.17,side*21.8,1.51,.52,.18,cream);
          box(x+u-.31,y,side*21.74,.6,.15,1.52,oak,12);
        }
      }
    }
    facia(18.8,7.44,4.18,.25,cream);
    m.under(X,7.438,side*18.8,40,4.18,joint);
    facia(16.71,7.69,.23,.55,sand);
    facia(16.57,7.84,.07,.106,red);
    facia(16.67,8.24,.5,.15,cream);
    facia(18.64,8.63,4.96,.24,cream);
    facia(18.64,8.87,4.85,.105,C('#b67252'));
    if(near)for(let j=-19.75;j<20;j+=.5)box(X+j,8.39,side*16.55,.27,.48,.24,cream);
    for(const u of [-15,-5,5,15]){
      const x=X+u, n=near?16:10;
      const drum=(y,b,t,h,c,k=U.ashlar)=>m.cylinder(x,y,Z,b,t,h,n,c,0,k);
      box(x,.035,Z,1.96,1.96,.29,sand);
      drum(.325,.94,.86,.16,cream);
      drum(.485,.8,.74,.12,joint);
      drum(.605,.83,.71,.15,cream);
      drum(.755,.706,.608,5.44,shade(shaft,.95+R()*.09),U.granite);
      drum(6.195,.7,.73,.15,cream);
      drum(6.345,.685,1.09,.535,chalk);
      box(x,6.88,Z,1.97,1.97,.255,sand);
      box(x,7.135,Z,2.18,2.18,.305,cream);
      if(near)for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        const leaf=(r,y,t)=>[x+r*Math.cos(a+t),y,Z+r*Math.sin(a+t)];
        const o=leaf(.56,6.63,0), tip=leaf(1.135,6.88,0), root=leaf(.72,6.38,0);
        for(const sign of [-1,1])m.tri(root,leaf(1.013,6.71,sign*.2),tip,sign>0?cream:sand,o,U.ashlar);
      }
    }
    for(const u of [-1,1]){
      // L on the fine grid only. Never install a counter on a path or a doorway.
      if(zone?zone.__src?.grid?.[402+2*side]?.[5*cell+2+u]!=='L':!stalls.has([cell,side,u].join(',')))continue;
      const x=X+u*8, fabric=C(['#963f32','#386866','#a6682b'][(cell+side*2+u)%3]);
      if(!zone){
        box(x,0,16*side,6,2.8,1.08,oak,12);
        for(const a of [-3,3])for(const d of [14.2,18.6])box(x+a,0,side*d,.17,.17,d===14.2?4:4.69,oak,12);
        for(let j=-2;j<=2;j++){
          const c=j%2?red:C('#bd784a');
          m.cylinder(x+j,1.08,16*side,.19,.39,.57,10,c);
          m.cylinder(x+j,1.65,16*side,.39,.16,.21,10,c);
          m.cylinder(x+j,1.86,16*side,.14,.17,.23,10,c,0,U.ashlar,dark);
          for(const a of [-1,1]){
            box(x+j+a*.32,1.68,16*side,.061,.072,.3,c);
            box(x+j+a*.24,1.965,16*side,.211,.072,.067,c);
          }
        }
      }
      for(let j=-2.75;j<3;j+=.5)box(x+j,.06,14.56*side,.477,.13,.94,shade(oak,.8+R()*.28),12);
      box(x,1,14.51*side,6.12,.21,.09,sand);
      for(const d of [14.2,18.6]){
        const h=d===14.2?3.94:4.59;
        box(x,h,d*side,6.44,.15,.17,oak,12);
        for(const a of [-3,3])box(x+a,h+.1,d*side,.15,.15,.18,oak,12);
      }
      // Loose woven edge below the old taut canopy, striped across the warp.
      const pt=(j,d)=>[x-3.51+j*.39,4.01+.72*d+.13*(1-Math.sin(j*Math.PI/18)),side*(13.32+5.72*d)];
      for(let j=0;j<18;j++){
        const c=j%6===1||j%6===4?cream:fabric;
        const a=pt(j,0), b=pt(j+1,0);
        const hem=(p,i)=>[p[0],p[1]-.31-.04*Math.sin(i*4),p[2]+side*.04];
        m.quad(a,b,pt(j+1,1),pt(j,1),c,[x,-1,0],11);
        m.quad(a,b,hem(b,j+1),hem(a,j),c,[x,3.8,side*17],11);
      }
    }
  }
}

// Alexandria's anonymous street figures. No mutation of NPC definitions or saves.
function mhAlexPedestrian(spec,p){
  const seed=spec.seed>>>0, d=spec.dress;
  if(!d)return spec;
  const load=spec.props?.find(k=>k==='basket'||k==='jar');
  if(p.townsfolk){
    // Keep undecorated tunics too. Narrow stripes rather than assigning
    // medallions from undated/later comparanda to these passers-by.
    d.orb=null;
    if(d.clavi){
      d.clavi.w=.009+(seed%4)*.002;
      if(seed%3===0){
        spec.tunic='#e7deca';
        d.clavi.color='#aa5857';
        if(d.cuff)d.cuff=d.clavi.color;
      }
    }
  }
  // Break up repeats on the avenue without consuming the route RNG or
  // changing the colours of the soldiers, elect, guides or speaking NPCs.
  if(p.townsfolk&&/^c[0-9]+$/.test(p.id)){
    const n=Math.imul(Number(p.id.slice(1)),2654435761)>>>0;
    if((n&3)!==0){
      const linen=['#ecdcb8','#c3a986','#e2d4bb','#a56848','#b9afa2','#dfc396','#c8b897','#e6e0d0'];
      spec.tunic=linen[(n>>>14)&7];
      if(d.clavi){
        d.clavi.color=['#684337','#3d4b56','#8d453c','#71404a'][(n>>>28)&3];
        if(d.cuff)d.cuff=d.clavi.color;
      }
    }
  }
  const moving=p.len>0;
  // Same seven coarse cells as the Emporion crowd generator. The route
  // origin is in fine cells (5 per block), and stays fixed across turns.
  const porter=!!(p.townsfolk && spec.props?.length===1 && spec.props[0]==='sack'
    && Math.abs(p.x0-407)<37.5 && Math.abs(p.z0-287)<37.5);
  if(porter){
    spec.mantle=null;spec.sling=false;
    d.sleeve='short';d.cuff=null;d.belt=true;
    if(spec.head==='veil')spec.head='none';
  }
  spec.alexWalk={moving,load,porter,ankles:moving,phase:(seed%997)/997,
    step:(spec.len==='knee'?.334:spec.len==='mid'?.30:.255)*(.95+.012*(seed%9))*(porter?.88:load?.93:1)};
  return spec;
}
// One mesh, just like the old back bundle. The full end hangs behind the
// shoulder. Gathered folds lead forward to a tie just above the palm.
function mhShoulderSack(b,shX,seed){
  const cloth=['#b08956','#d2b686','#c2a077'][seed%3];
  const sack=En([[0,-.253],[.062,-.248],[.094,-.213],[.102,-.152],[.092,-.09],
    [.081,-.03],[.076,.023],[.069,.073],[.046,.114],[.019,.145],[.016,.159],
    [.029,.188],[.024,.19],[.009,.172],[0,.172]],16);
  const pos=sack.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getY(i),h=-pos.getZ(i),back=Math.max(0,-z/.253);
    const a=Math.atan2(h,x),fold=1+(.035+.12*mhStep(.07,.18,z))*Math.sin(7*a+z*9);
    pos.setXYZ(i,-shX-.038+.04*back+.028*mhStep(.05,.15,z)+x*fold,
      .361-.119*back*back-.013*mhStep(.05,.15,z)+h*fold*.89,z);
  }
  sack.computeVertexNormals();
  b.add(sack,cloth);
  for(const z of [.148,.155])b.add(ms(.018,.0034,5,12),'#764628',{p:[-shX-.01,.348,z]});
  const seam=[[-.236,.249,.084],[-.15,.32,.101],[-.03,.356,.081],[.064,.358,.072],[.131,.35,.033]];
  const pts=seam.map(([z,y,r])=>new O(-shX-.038-r+.04*Math.max(0,-z/.253)+.028*mhStep(.05,.15,z),y,z));
  b.add(new Wr(new qs(pts),12,.0028,4,false),'#917045');
  return b;
}
// Neck is fixed to the torso. Merge it to offset the cost of moving ankles.
function mhAlexDrape(parts,spec){
  // Ease below the belt only. Expanding the entire skirt opens a gap at the waist.
  if(spec.alexWalk.moving){
    const short=spec.len==='knee', skirt=parts.skirt.p;
    for(let j=0;j<skirt.length;j+=3){
      const ease=mhStep(-.03,short?-.23:-.30,skirt[j+1]);
      skirt[j+2]=skirt[j+2]*(1+ease*.34)+ease*(short?.044:.024);
    }
  }
  const a=parts.neck,b=parts.torso;
  for(let i=0;i<a.p.length;i+=3){
    b.p.push(a.p[i],a.p[i+1]+.29,a.p[i+2]-.006);
    b.n.push(a.n[i],a.n[i+1],a.n[i+2]);
    b.c.push(a.c[i],a.c[i+1],a.c[i+2]);
  }
  a.p.length=0;
}
function mhAlexLowerLeg(data,knee,mesh){
  if(!data.footStart){mesh(knee,data);return;}
  const foot={}, ankle=new ei();
  for(const k of ['p','c','n'])foot[k]=data[k].splice(data.footStart);
  for(let i=1;i<foot.p.length;i+=3)foot.p[i]+=.239;
  ankle.position.y=-.239;
  knee.add(ankle);knee.userData.ankle=ankle;
  mesh(knee,data);mesh(ankle,foot);
}
function mhAlexLoad(elbow,b,kind,add){
  const grip=new ei();
  grip.position.set(.002,-.211,.012);elbow.add(grip);elbow.userData.grip=grip;
  const curve=(pts,r,col)=>b.add(new Wr(new qs(pts.map(p=>new O(...p))),12,r,5,false),col);
  if(kind==='basket'){
    // Plaited palm leaf, open mouth, raised lip and staggered dyed strips.
    const straw='#c9a267', reed='#9c713d';
    b.add(En([[0,-.168],[.06,-.168],[.096,-.073],[.09,-.073],[.056,-.16],[0,-.16]],16),straw);
    for(const [y,r] of [[-.073,.094],[-.085,.092],[-.157,.064]])
      b.add(ms(r,.0035,4,16),reed,{p:[0,y,0],r:[Math.PI/2,0,0]});
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      b.add(En([[.071,-.142],[.083,-.111],[.091,-.091]],1,a,.31),i%2?'#905234':'#67432c');
    }
    curve([[0,-.096,-.085],[0,-.024,-.058],[0,0,0],[0,-.024,.058],[0,-.096,.085]],.006,reed);
  }else if(kind==='waterjar'){
    // A large two-handled hydria. The carrying pose below braces the body
    // with the free hand; the exact vessel and bearer are interpretive.
    const clay='#a85f3f', slip='#d28a62', dark='#5b3025';
    b.add(En([[0,-.31],[.056,-.31],[.078,-.286],[.105,-.216],[.108,-.145],
      [.096,-.088],[.058,-.035],[.034,.018],[.034,.078],[.049,.083],
      [.049,.096],[.016,.099],[.014,-.022]],18),clay,{p:[.041,0,0]});
    b.add(Ki(.032,.032,.004,14),dark,{p:[.041,.099,0]});
    for(const [y,r] of [[-.286,.059],[-.205,.104],[-.132,.108],[-.048,.063]])
      b.add(ms(r,.0035,5,18),y===-.205?'#d99a70':slip,{p:[.041,y,0],r:[Math.PI/2,0,0]});
    curve([[-.005,.062,-.028],[-.042,.025,-.058],[-.047,-.035,-.062],[-.012,-.075,-.042]],.007,clay);
    curve([[.087,.062,-.028],[.124,.025,-.058],[.129,-.035,-.062],[.094,-.075,-.042]],.007,clay);
  }else{
    // A loop through the fingers, hollow neck and a defined foot ring.
    const clay='#af6040';
    b.add(En([[0,-.119],[.032,-.119],[.033,-.111],[.047,-.088],[.05,-.059],
      [.046,-.038],[.02,-.018],[.017,.007],[.022,.01],[.022,.016],[.014,.016],[.012,-.022]],14),clay,{p:[.049,0,0]});
    b.add(Ki(.013,.013,.003,10),'#47291f',{p:[.049,-.021,0]});
    curve([[.033,.005,0],[.003,.011,0],[-.004,-.012,0],[.005,-.039,0]],.006,clay);
    for(const [y,r] of [[-.108,.035],[-.043,.048],[-.036,.045]])
      b.add(ms(r,.002,4,14),'#ce8660',{p:[.049,y,0],r:[Math.PI/2,0,0]});
  }
  add(grip,b);
}
// Local units: hip to knee .241, knee to ankle .239, ankle to ground .040.
// Advance by actual distance, independent of frame rate and the legacy animK.
// During support the foot travels backward by exactly the root's displacement.
function mhAlexPose(fig,travel,time){
  const s=fig.spec,w=s.alexWalk,o=fig.rig;
  const phase=w.phase=(w.phase+travel/(2*w.step*fig.root.scale.x*s.height))%1;
  const theta=phase*Math.PI*2, beat=Math.cos(theta), transfer=Math.sin(theta);
  const sway=Math.sin(time*.84+fig.idleSeed), moving=w.moving;
  if(moving){
    o.body.position.y=.516-.028*beat*beat;
    o.body.position.x=.012*transfer;
    o.body.rotation.set(0,0,0);
    o.torso.rotation.x=s.props?.includes('sack')?.115:.042;
    o.torso.rotation.y=.086*beat;
    o.torso.rotation.z=-.024*transfer+(w.load?.025:0);
    // Bring the folds forward over the raised knee, especially on a short tunic.
    const short=s.len==='knee';
    o.skirt.rotation.x=-(short?.055:.022)+.018*transfer;
    o.skirt.rotation.y=-.065*beat;
    o.skirt.scale.set(1,1,1+.094*beat*beat);
    for(const l of o.legs){
      const u=(phase+(l.side<0?.5:0))%1, swing=Math.max(0,2*u-1);
      const lift=Math.sin(Math.PI*swing)**2;
      const z=w.step*(u<.5?.5-2*u:swing*swing*(3-2*swing)-.5);
      const h=o.body.position.y-.04-.048*lift;
      const a=.241,b=.239;
      const bend=Math.acos(yt((h*h+z*z-a*a-b*b)/(2*a*b),-1,1));
      const pitch=-Math.atan2(z,h)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
      l.hip.rotation.set(pitch,0,0);
      l.knee.rotation.x=bend;
      const ankle=l.knee.userData.ankle;
      if(ankle)ankle.rotation.x=-pitch-bend+.18*lift;
    }
    for(const a of o.arms){
      if(a.side<0 && (s.sling||mhGait(fig).load))continue;
      const wrap=a.side>0&&s.mantle;
      a.shoulder.rotation.x=beat*a.side*(wrap?.13:.32);
      a.elbow.rotation.x=wrap?-.54:-.29+.095*transfer*a.side;
    }
    o.head.rotation.y=.14*Math.sin(.81*time+fig.idleSeed)-o.torso.rotation.y*.75;
    o.head.rotation.x=.018*Math.sin(2*theta)+.024*sway;
  }else{
    o.head.rotation.x+=.045*Math.sin(time*2.24+fig.idleSeed);
    o.torso.rotation.y=.06*sway;
    // A brief reply with a free forearm, between longer periods listening.
    // Never lift an arm carrying anything, or drive the player's rig.
    if(!s.props?.length&&!s.sling&&!s.mantle&&!w.load&&!w.porter){
      const t=time*(.76+(s.seed%11)*.029)+fig.idleSeed*5.;
      const reply=mhStep(.48,.96,Math.sin(t));
      const arm=o.arms[(s.seed>>>3)&1];
      o.head.rotation.y=.23*sway;
      o.head.rotation.x+=reply*.083*Math.cos(4*t);
      o.torso.rotation.y+=arm.side*.108*reply;
      arm.shoulder.rotation.set(-.12-.24*reply,0,arm.side*(.14+.11*reply));
      arm.elbow.rotation.x=-.16-reply*(.89+.14*Math.sin(4.3*t));
    }
  }
  if(w.porter){
    const arm=o.arms[0];
    // Both joints share the torso transform with the sack, including at rest.
    arm.shoulder.rotation.set(-.74,0,-.056);
    arm.elbow.rotation.set(-2.23,0,-.003);
    o.torso.rotation.x=.174+.013*(moving?beat*beat:sway);
    o.torso.rotation.y*=.48;
    o.torso.rotation.z=-.072+(moving?-.016*transfer:.008*sway);
    o.head.rotation.z=-.105;
    o.head.rotation.x=-.09+.055*sway;
    if(moving){
      o.arms[1].shoulder.rotation.set(.23*beat,0,.17);
      o.head.rotation.y=.095+.116*sway;
    }
  }
  if(w.load==='waterjar'){
    const left=o.arms[0],right=o.arms[1],grip=right.elbow.userData.grip;
    right.shoulder.rotation.set(-.34,0,.38);
    right.elbow.rotation.set(-1.05,0,.05);
    left.shoulder.rotation.set(-.46,0,-.34);
    left.elbow.rotation.set(-1.22,0,-.04);
    o.torso.rotation.x=.12+(moving?.018*beat*beat:.008*sway);
    o.torso.rotation.z=-.055;
    o.head.rotation.x=-.08+.025*sway;
    o.head.rotation.y=-.12+.06*sway;
    if(grip){
      grip.quaternion.copy(o.body.quaternion).multiply(o.torso.quaternion)
        .multiply(right.shoulder.quaternion).multiply(right.elbow.quaternion).invert();
      grip.rotateX(-.05);grip.rotateZ(.09);
    }
    return;
  }
  if(w.load){
    const arm=o.arms[1],grip=arm.elbow.userData.grip;
    if(!grip)return;
    arm.shoulder.rotation.set(moving?.08*beat:0,0,.31);
    arm.elbow.rotation.set(-.32,0,.038);
    // Cancel the whole upstream pitch/roll, keeping the handle in the hand.
    grip.quaternion.copy(o.body.quaternion).multiply(o.torso.quaternion)
      .multiply(arm.shoulder.quaternion).multiply(arm.elbow.quaternion).invert();
    grip.rotateX(moving?.055*transfer:.018*sway);
  }
}

// A small study using the same figures as the polis (metres in this viewer).
// Only the staging is special to this view. Two neighbours stop to talk.
function mhAlexStreetStudy(quay=false){
  const city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const cloth=new on({vertexColors:true,roughness:.9,side:oi}), group=new ei();
  const cast=(quay?[
    [4377,'m','sack',-1.1,3.8,.92,Math.PI/2],
    [4372,'m','sack',-3.35,4.88,.92,Math.PI/2],
    [5842,'f','basket',.92,2.38,-1.04,-Math.PI/2],
    [7998,'m',null,-5.64,1.97,0,1.16]
  ]:[
    [5842,'f','basket',-8.55,-10.1,1.02,1.57],
    [4464,'m','jar',-7.15,-11.4,-1.21,-1.57],
    [4081,'m',null,-11.5,-8.8,1.3,1.57],
    [7042,'m',null,-9.75,-12.3,0,1.33],
    [7278,'f','basket',-8.5,-12.1,0,-1.75]
  ]).map(([id,sex,item,x,z,v,heading])=>{
    const p={id:'c'+id,key:'pattig',name:'',townsfolk:true,len:v?14:0,look:{sex,props:item?[item]:[]}};
    if(quay){p.x0=407;p.z0=278;}
    const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
    mhBearingSpec(s,city,p,p.key,false);
    mhAlexPedestrian(s,p);
    const fig=new Vc(s,cloth,{x,y:.034,z,heading});
    fig.root.scale.setScalar(1.85);group.add(fig.root);
    return {fig,x,z,v,heading,phase:s.alexWalk.phase};
  });
  let last=0;
  function update(t){
    const dt=Math.max(0,Math.min(.1,t-last));last=t;
    for(const {fig,x,z,v,heading,phase} of cast){
      if(t===0){
        fig.spec.alexWalk.phase=phase;
        fig.heading=fig.targetHeading=heading;
        fig.prev.set(x,.034,z);
        fig.blend=fig.speed=0;
        fig.look.set(0,0);
      }
      const start=quay?-6.9:-15,span=quay?10.8:14;
      const u=((x-start+v*t)%(2*span)+2*span)%(2*span);
      fig.setPosition(start+Math.min(u,2*span-u),.034,z);
      fig.update(dt,t);
    }
  }
  return {group,update,dispose(){for(const {fig} of cast)fig.dispose();cloth.dispose();}};
}

// The Great Harbour. Metres, local +z south. The city grid stays intact.
function mhPortFront(batch){
  function at(build,x,z){
    const m=new Nc();
    build(m,St);
    const kinds={2:we.rock,3:we.paving,4:we.mudbrick,5:we.ashlar,7:we.rock,8:we.plaster,11:we.plaster,12:we.wood,16:we.rock};
    for(let i=0,j=0;i<m.k.length;i++,j+=3)
      batch.a.push(x+m.p[j]/40,.013+m.p[j+1]/40,z+m.p[j+2]/40,
        m.n[j],m.n[j+1],m.n[j+2],m.c[j],m.c[j+1],m.c[j+2],kinds[m.k[i]]);
  }
  at(mhPharosExterior,78,5);
  at(mhEmporiumQuay,81,55.5);
}
// Hairy 2006, pp. 47–49 and CEAlex, Ports d'Alexandrie, Antiquité.
// Work in metres around the sill. Keep the approach and the two door cells.
// The leaves, rebates and the passage behind the three monoliths are conjectural.
function mhPharosGate(m,C,cx,sill,face,u){
  const half=2.45,H=11.5,depth=2.1,stone=16,wood=12;
  const rose=C('#b87b66'),edge=C('#d79b80'),shadow=C('#704639'),iron=C('#473933');
  const tint=(c,s)=>c.map(v=>v*s),p=(x,y,z)=>[cx+x*u,sill+y*u,face+z*u];
  const block=(x,y,z,w,d,h,c,k=stone)=>m.box(...p(x,y,z),w*u,d*u,h*u,c,k);
  // Thin turned edges and a projecting head cast shadows on the polished faces.
  block(0,-.38,-1.2,8.5,2.4,.38,C('#a26a58'));
  for(const s of [-1,1]){
    block(s*(half+.61),0,-depth/2,1.22,depth,H,rose);
    for(const [x,d,w,c] of [[.07,.045,.12,edge],[.18,.028,.09,shadow],[.29,.075,.14,rose],
                            [.41,.10,.08,edge],[1.04,.044,.12,shadow],[1.14,.105,.105,edge]]){
      block(s*(half+x),0,d/2,w,d,H,c);
    }
  }
  block(0,H,-depth/2,7.88,depth,1.2,rose);
  m.under(...p(0,H,-depth/2),7.88*u,depth*u,shadow,stone);
  for(const [y,w,d,h,c] of [[0,5.18,.045,.13,edge],[.14,5.36,.03,.08,shadow],[.23,5.64,.075,.13,rose],
                            [.36,5.8,.1,.09,edge],[.83,7.88,.06,.1,shadow],[.93,7.88,.14,.09,rose],[1.02,7.88,.22,.18,edge]]){
    block(0,H+y,d/2,w,d,h,c);
    m.under(...p(0,H+y,d/2),w*u,d*u,shadow,stone);
  }
  // A cool return behind the threshold, with light falling off towards the turn.
  block(0,0,-7,6,.2,H,C('#201d1c'),U.dark);
  for(let j=0;j<5;j++){
    const z=-depth-j-.5, c=tint(C('#987453'),1-j*.19);
    block(0,-.24,z,5.1,1,.24,c);
    for(const s of [-1,1])block(s*2.55,0,z,.2,1,H,c,U.ashlar);
  }
  m.under(...p(0,H,-4.6),5*u,5*u,C('#3b2d28'),U.dark);
  // Inward swung leaves. Edges, planks and straps share a local hinge axis.
  for(const s of [-1,1]){
    const pt=(a,y,b)=>p(s*(2.42-.6*a-.8*b),y,-depth-.02-.8*a+.6*b);
    const board=(a,y,b,w,h,d,col,k)=>{
      const q=[pt(a,y,b),pt(a+w,y,b),pt(a+w,y+h,b),pt(a,y+h,b)];
      const ref=pt(a+w/2,y+h/2,b-d/2);
      m.quad(...q,col,ref,k);
      for(const [i,j,x] of [[0,3,a],[1,2,a+w]]){
        m.quad(q[i],q[j],pt(x,y+h,b-d),pt(x,y,b-d),tint(col,.62),ref,k);
      }
    };
    for(let j=0;j<8;j++)board(j*.304,.04,0,.302,H-.08,.14,
      tint(C('#865236'),.74+.19*Math.sin(j*8+s)),wood);
    for(const y of [.35,2.1,5.6,9.1,11]){
      board(0,y,.05,2.44,.15,.055,iron,U.bronze);
      for(const a of [.18,1.17,2.24])board(a,y+.034,.085,.08,.08,.04,C('#b08a58'),U.bronze);
    }
  }
}

// The ramp scene used a closed frustum. Leave the full reveal open to the back.
function mhPharosShell(m,x,y,z,base,top,h,c,cap,sill){
  const a=base/2,b=top/2,ref=[x,y,z],point=(s,t,v)=>[x+s*(a+(b-a)*v/h),y+v,z+t*(a+(b-a)*v/h)];
  const q=(A,B,D,E,col=c)=>m.quad(A,B,D,E,col,ref,U.ashlar);
  for(const s of [-1,1])q(point(s,-1,0),point(s,1,0),point(s,1,h),point(s,-1,h));
  q(point(-1,-1,0),point(1,-1,0),point(1,-1,h),point(-1,-1,h));
  q(point(-1,-1,h),point(1,-1,h),point(1,1,h),point(-1,1,h),cap);
  const low=sill-y,high=low+l(12),inner=(s,v)=>[x+s*l(3),y+v,point(s,1,v)[2]];
  for(const s of [-1,1])q(point(s,1,low),inner(s,low),inner(s,high),point(s,1,high));
  for(const [i,j] of [[0,low],[high,h]])q(point(-1,1,i),point(1,1,i),point(1,1,j),point(-1,1,j));
  mhPharosGate(m,Ee,x,sill,z+a,l(1));
}

// A window is a hole through nearly a metre of dressed masonry, not a pale
// panel pasted on a solid wall.  Ancient coins and the current CEAlex study
// support openings in the square stage, but do not fix their number or bays.
// The splay is therefore deliberately restrained and remains visual only:
// the grid cell is still solid for collision and save compatibility.
function mhPharosWindow(m,x,z,level=2){
  const stone=St('#c8b99b'),pale=St('#ded2b9'),shade=St('#776b5a');
  const out=x===0?[-1,0]:x===15?[1,0]:z===10?[0,1]:[0,-1];
  const along=[-out[1],out[0]],dims=out[0]?[1,.18]:[.18,1];
  m.box(x,0,z,1,.48,1,stone,we.ashlar,pale);
  m.box(x,1.82,z,1,.3,1,stone,we.ashlar,pale);
  for(const s of [-1,1])m.box(x+along[0]*s*.41,.48,z+along[1]*s*.41,
    dims[0],1.34,dims[1],stone,we.ashlar,pale);
  const pt=(a,y,d)=>[x+along[0]*a+out[0]*d,y,z+along[1]*a+out[1]*d];
  const outer={a:.29,lo:.58,hi:1.77,d:.505},inner={a:.39,lo:.49,hi:1.84,d:-.505};
  m.quad(pt(-outer.a,outer.lo,outer.d),pt(-inner.a,inner.lo,inner.d),
    pt(-inner.a,inner.hi,inner.d),pt(-outer.a,outer.hi,outer.d),shade,we.ashlar,[x,1,z]);
  m.quad(pt(outer.a,outer.lo,outer.d),pt(outer.a,outer.hi,outer.d),
    pt(inner.a,inner.hi,inner.d),pt(inner.a,inner.lo,inner.d),shade,we.ashlar,[x,1,z]);
  m.quad(pt(-outer.a,outer.lo,outer.d),pt(outer.a,outer.lo,outer.d),
    pt(inner.a,inner.lo,inner.d),pt(-inner.a,inner.lo,inner.d),pale,we.ashlar,[x,-1,z]);
  m.quad(pt(-outer.a,outer.hi,outer.d),pt(-inner.a,inner.hi,inner.d),
    pt(inner.a,inner.hi,inner.d),pt(outer.a,outer.hi,outer.d),shade,we.ashlar,[x,3,z]);
}
function mhPharosWindowSky(level){
  return St(level===2?'#88a8b1':'#a9b9b8');
}

// Interior evidence is much poorer than the doorway evidence. CEAlex's
// current research model and the medieval descriptions support vaulted rooms
// and an internal ramp, but not this exact third-century bay arrangement.
// Keep the playable grid and collisions untouched; these are visual readings.
function mhPharosInterior(m,zone){
  const stone=St('#c8b99b'),pale=St('#ded2b9'),joint=St('#81735f');
  if(zone?.id==='pharos_f2'){
    // The playable central bearing mass receives alternating joints so that
    // it reads as coursed masonry rather than a single generic stone block.
    for(let y=.34;y<2.25;y+=.37){
      const off=(Math.round(y/.37)&1)?.24:0;
      for(let x=5.52+off;x<9.5;x+=.78){
        m.box(x,y,6.49,.72,.025,.045,joint,we.ashlar);
        m.box(x,y,-.49,.72,.025,.045,joint,we.ashlar);
      }
      for(let z=.02+off;z<6.45;z+=.78){
        m.box(5.49,y,z,.045,.025,.72,joint,we.ashlar);
        m.box(9.51,y,z,.045,.025,.72,joint,we.ashlar);
      }
    }
    // Low stone copings follow both playable ramp flights.  Their slopes are
    // game circulation choices; no exact third-century section is claimed.
    for(const [xs,end] of [[[3.45,6.55],1.71],[[9.45,12.55],-1.25]])for(const x of xs)
      m.quad([x,0,-.5],[x,end,-4.5],[x,end+.31,-4.5],[x,.31,-.5],stone,we.ashlar,[7,1,-2.5]);
    return;
  }
  if(zone?.id!=='pharos_f1')return;
  const wet=St('#665f51'),water=St('#526b6b');
  // Alternating courses make the four-cell bearing mass legible as masonry,
  // rather than claiming that a solid monolithic core has survived.
  for(let y=.34;y<2.25;y+=.37){
    const off=(Math.round(y/.37)&1)?.24:0;
    for(let x=5.52+off;x<9.5;x+=.78){
      m.box(x,y,6.49,.72,.025,.045,joint,we.ashlar);
      m.box(x,y,-.49,.72,.025,.045,joint,we.ashlar);
    }
    for(let z=.02+off;z<6.45;z+=.78){
      m.box(5.49,y,z,.045,.025,.72,joint,we.ashlar);
      m.box(9.51,y,z,.045,.025,.72,joint,we.ashlar);
    }
  }
  // Southern entrance bay: a shallow barrel vault represented by eight
  // voussoir bands. Its span, springing and depth are reconstruction choices.
  const cx=7.5,z0=8.36,z1=10.47,ri=1.64,ro=1.88,spring=.72;
  const pt=(a,r,z)=>[cx+Math.cos(a)*r,spring+Math.sin(a)*r,z];
  for(let j=0;j<8;j++){
    const a=j*Math.PI/8,b=(j+1)*Math.PI/8,mid=(a+b)/2;
    const col=j%2?pale:stone,ref=[cx+Math.cos(mid)*2.4,spring+Math.sin(mid)*2.4,(z0+z1)/2];
    m.quad(pt(a,ri,z0),pt(b,ri,z0),pt(b,ri,z1),pt(a,ri,z1),col,we.ashlar,ref);
    m.quad(pt(a,ro,z0),pt(a,ri,z0),pt(a,ri,z1),pt(a,ro,z1),joint,we.ashlar,ref);
    m.quad(pt(a,ro,z0),pt(b,ro,z0),pt(b,ri,z0),pt(a,ri,z0),col,we.ashlar,ref);
  }
  for(const x of [5.72,9.28]){
    m.box(x,0,9.42,.42,1.28,2.18,stone,we.ashlar,pale);
    m.box(x,1.28,9.42,.58,.17,2.24,pale,we.ashlar);
  }
  // Worn sill, a narrow drain and restrained damp traces by the water jars.
  m.box(7.5,.004,10.18,3.15,.035,.52,pale,we.paving);
  m.box(7.5,.012,9.56,.16,.018,1.28,joint,we.rock);
  m.quad([5.74,.018,8.78],[6.82,.018,8.78],[6.62,.019,9.32],[5.62,.019,9.32],wet,we.paving,[6,-1,9]);
  m.quad([5.82,.019,8.96],[6.54,.019,8.94],[6.32,.02,9.18],[5.7,.02,9.19],water,we.paving,[6,-1,9]);
  // Low copings follow the extant game ramp. They clarify circulation but do
  // not alter its walkable surface or the stair-gate conditions.
  for(const x of [3.45,6.55]){
    m.quad([x,0,-.5],[x,1.71,-4.5],[x,2.02,-4.5],[x,.31,-.5],stone,we.ashlar,[7,1,-2.5]);
  }
}

// Roman Alexandrian coin types consistently place conch-blowing marine
// figures at the corners of the first terrace.  Their precise material,
// orientation, tail count and scale are not fixed by the tiny images.  These
// four readable silhouettes therefore follow the secure motif while keeping
// every uncertain detail conventional.  The drainage and stair copings are
// functional reconstructions and do not alter the playable grid.
function mhPharosTerraceDetails(m,zone){
  if(zone?.id!=='pharos_terrace')return;
  const stone=St('#c8b99b'),pale=St('#ded2b9'),joint=St('#81735f');
  const bronze=St('#6f674f'),bronzeHi=St('#918466'),conch=St('#d8c9a9');
  const wet=St('#67685d'),dark=St('#403c35'),n=7.5,s=5;
  const base=ds(Ot.oct0)/2/Math.cos(Math.PI/8),rot=Math.PI/8;
  // Two shallow offsets make the octagonal stage rise from a constructed
  // plinth rather than a single generic mass. Their exact profiles are not
  // preserved and are intentionally low enough to leave the south door clear.
  m.prism(xi(n,s,base*1.035,8,rot),.014,.12,stone,we.ashlar,pale);
  m.prism(xi(n,s,base*1.018,8,rot),.12,.235,pale,we.ashlar,stone);
  for(const y of [.38,.76,1.14]){
    const r=base*(1-y/ds(Ot.h2)*.08),a=xi(n,s,r+.012,8,rot);
    for(let j=0;j<8;j++)m.quad([a[j][0],y-.012,a[j][1]],
      [a[(j+1)%8][0],y-.012,a[(j+1)%8][1]],
      [a[(j+1)%8][0],y+.012,a[(j+1)%8][1]],
      [a[j][0],y+.012,a[j][1]],joint,we.ashlar,[n,y,s]);
  }
  // Shallow runnels and parapet scuppers. They are plausible maintenance
  // details for an exposed roof, not archaeologically documented fittings.
  const edge=ds(Ot.w1)/2-.18,reach=Math.max(.9,edge-base-.34),mid=base+reach/2;
  for(const sign of [-1,1]){
    m.box(n,.013,s+sign*mid,.11,.018,reach,wet,we.rock);
    m.box(n,.14,s+sign*edge,.23,.18,.1,dark,we.rock);
    m.box(n+sign*mid,.013,s,reach,.018,.11,wet,we.rock);
    m.box(n+sign*edge,.14,s,.1,.18,.23,dark,we.rock);
  }
  // Cap the three surviving sides of the ramp head without closing its
  // playable south opening.
  m.box(1.2,.5,2,.24,.12,1.82,pale,we.ashlar);
  m.box(2.8,.5,2,.24,.12,1.82,pale,we.ashlar);
  m.box(2,.5,1.2,1.82,.12,.24,pale,we.ashlar);
  function triton(x,z){
    let ox=x-n,oz=z-s,L=Math.hypot(ox,oz);ox/=L;oz/=L;
    const ax=-oz,az=ox,pt=(a,y,b=0)=>[x+ax*a+ox*b,y,z+az*a+oz*b];
    const ref=pt(0,1.55,1),y=.91;
    m.box(x,.62,z,.7,.29,.7,stone,we.ashlar,pale);
    m.box(x,.91,z,.56,.12,.56,pale,we.ashlar);
    // Paired curling tails are a deliberately legible convention: coins
    // vary between one and two tails and cannot establish the back view.
    for(const q of [-1,1]){
      m.quad(pt(q*.08,y+.43,-.02),pt(q*.12,y+.11,.01),pt(q*.39,y+.04,.08),
        pt(q*.26,y+.28,.06),bronze,we.rock,ref);
      m.tri(pt(q*.38,y+.04,.08),pt(q*.61,y+.01,.14),pt(q*.47,y+.25,.12),
        bronzeHi,ref,we.rock);
    }
    m.cylinder(x,y+.37,z,.205,.16,.48,9,bronze,0,we.rock);
    m.cylinder(x,y+.84,z,.145,.13,.25,10,bronzeHi,0,we.rock);
    const mouth=pt(0,y+1.02,.12),bell=pt(0,y+1.01,.49);
    for(const q of [-1,1]){
      m.quad(pt(q*.17,y+.73,.01),pt(q*.31,y+.55,.12),
        pt(q*.23,y+.62,.28),pt(q*.07,y+.86,.23),bronze,we.rock,ref);
      m.quad(pt(q*.07,y+.86,.23),pt(q*.23,y+.62,.28),bell,mouth,bronzeHi,we.rock,ref);
    }
    // The conch mouth is widened in the outward plane so it remains readable
    // against the sea; this does not assert an automatic acoustic mechanism.
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4,b=(k+1)*Math.PI/4;
      m.tri(mouth,pt(Math.cos(a)*.19,y+1.01+Math.sin(a)*.19,.53),
        pt(Math.cos(b)*.19,y+1.01+Math.sin(b)*.19,.53),conch,ref,we.rock);
    }
  }
  for(const x of [n-edge+.42,n+edge-.42])for(const z of [s-edge+.42,s+edge-.42])triton(x,z);
}

// Ancient texts establish a large navigational fire but do not locate its
// hearth within the summit architecture. CEAlex explicitly treats the
// position as debated. The low refractory platform below is therefore a
// comparative reconstruction: the sixth-century BCE Phanari lighthouse has
// sandstone slabs supporting an open hearth at the centre of its circular
// tower. It is not copied as direct evidence for Pharos. Fuel, hoist and mirror
// are deliberately left unspecified. The reveals and masonry joints make the
// existing cylindrical stage readable without changing its collision shell.
function mhPharosLanternDetails(m,zone){
  if(zone?.id!=='pharos_lantern')return;
  const n=7.5,s=5,a=ds(Ot.cyl)/2,o=ds(Ot.h3),f=24;
  const lime=St('#d7cdb6'),pale=St('#e7ddc7'),joint=St('#81745f');
  const sand=St('#b99467'),sandHi=St('#d2b787'),ash=St('#3c3630'),char=St('#211d19');
  const outer=xi(n,s,a*1.003,f),inner=xi(n,s,a*.84,f);
  const ref=[n,1.4,s];
  // Eight openings are already reserved by the gallery builder. Give them
  // deep sills, jambs and lintels so the wall reads as thick masonry rather
  // than a row of missing polygons. Their number and dimensions are inferred.
  for(let j=0;j<f;j++){
    if(j%3!==1)continue;
    const k=(j+1)%f;
    m.quad([inner[j][0],.55,inner[j][1]],[outer[j][0],.55,outer[j][1]],
      [outer[j][0],2.45,outer[j][1]],[inner[j][0],2.45,inner[j][1]],lime,we.ashlar,ref);
    m.quad([outer[k][0],.55,outer[k][1]],[inner[k][0],.55,inner[k][1]],
      [inner[k][0],2.45,inner[k][1]],[outer[k][0],2.45,outer[k][1]],lime,we.ashlar,ref);
    m.quad([inner[j][0],.55,inner[j][1]],[inner[k][0],.55,inner[k][1]],
      [outer[k][0],.55,outer[k][1]],[outer[j][0],.55,outer[j][1]],pale,we.ashlar,[n,-1,s]);
    m.quad([outer[j][0],2.45,outer[j][1]],[outer[k][0],2.45,outer[k][1]],
      [inner[k][0],2.45,inner[k][1]],[inner[j][0],2.45,inner[j][1]],pale,we.ashlar,[n,4,s]);
  }
  // Horizontal bedding courses stop at every opening; they describe the
  // cylindrical construction without claiming a measured ancient bond.
  for(const y of [.58,1.16,1.74,2.32])for(let j=0;j<f;j++){
    if(j%3===1)continue;
    const k=(j+1)%f;
    m.quad([outer[j][0],y-.012,outer[j][1]],[outer[k][0],y-.012,outer[k][1]],
      [outer[k][0],y+.012,outer[k][1]],[outer[j][0],y+.012,outer[j][1]],joint,we.ashlar,[n,y,s]);
  }
  // Comparative refractory hearth: ten sandstone sectors over a low curb.
  // Their radial joints keep the fire support distinct from the limestone
  // lantern wall. The actual Pharos fuel and exact fire position are unknown.
  const hr=1.18,h0=.555,h1=.625,ring=xi(n,s,hr,10,Math.PI/10);
  m.prism(ring,h0,h1,sand,we.rock,sandHi);
  for(let j=0;j<10;j++){
    const k=(j+1)%10;
    m.tri([n,h1+.002,s],[ring[j][0],h1+.002,ring[j][1]],[ring[k][0],h1+.002,ring[k][1]],
      j%2?sand:sandHi,[n,-1,s],we.rock);
    m.quad([n,h1+.003,s],[ring[j][0],h1+.003,ring[j][1]],
      [ring[j][0],h1+.014,ring[j][1]],[n,h1+.014,s],joint,we.rock,[n,-1,s]);
  }
  // A shallow ash bed and a few unidentifiable carbonised pieces. These make
  // tending the flame legible but do not assert wood, oil or papyrus as fuel.
  const ar=xi(n,s,.88,12,Math.PI/12);
  m.prism(ar,h1+.014,h1+.055,ash,we.rock,char);
  for(const [x,z,w,d] of [[7.15,4.82,.52,.16],[7.73,4.91,.44,.14],[7.48,5.25,.58,.15],[7.82,5.28,.31,.13]])
    m.box(x,h1+.056,z,w,.055,d,char,we.rock,ash);
  // Separate the circular stage from the summit drum with a restrained drip
  // course. The later Islamic dome and mosque are intentionally absent.
  m.prism(xi(n,s,a*1.035,f),o-.08,o+.035,pale,we.ashlar,lime);
}

function mhPharosExterior(m,C){
  const r=mhRng(132133), lime=C('#e6ddc6'), marble=C('#f7edd4'), core=C('#b6a583');
  const bronze=C('#786445'), dark=C('#2c2824');
  const box=(...args)=>m.box(...args), shade=(c,v)=>c.map(x=>x*v);
  const drum=(y,a,b,h,n,c)=>m.cylinder(0,y,0,a,b,h,n,c,Math.PI/n);
  // Stone podium, battered faces and a deeply shadowed ashlar surround.
  box(0,0,0,42,42,1.15,core);
  box(0,1.15,0,39,39,.65,marble);
  box(0,1.8,0,33,33,1.2,core);
  const width=y=>15-.032*(y-3);
  for(let f=0;f<4;f++){
    const dx=[1,0,-1,0][f],dz=[0,1,0,-1][f];
    const pt=(u,y,d=0)=>[dx*u-dz*(width(y)+d),y,dz*u+dx*(width(y)+d)];
    const center=[0,0,0], panel=(a,b,c,d,col)=>m.quad(a,b,c,d,col,center,U.ashlar);
    // Clip both stone courses and bedding joints behind the jambs.
    const course=(a,b,y,t,d,col)=>{
      const strip=(lo,hi,left=-15,right=15)=>{
        const L=v=>pt(Math.max(left,a*width(v)),v,d),R=v=>pt(Math.min(right,b*width(v)),v,d);
        panel(L(lo),R(lo),R(hi),L(hi),col);
      };
      if(f||t<=11||y>=22.5||a*width(t)>=3||b*width(t)<=-3)return strip(y,t);
      if(y<11)strip(y,11);
      if(t>22.5)strip(22.5,t);
      const lo=Math.max(11,y),hi=Math.min(22.5,t);
      if(a*width(hi)< -3)strip(lo,hi,-15,-3);
      if(b*width(hi)>3)strip(lo,hi,3,15);
    };
    for(let j=0;j<32;j++){
      const lo=3+j*1.61,hi=lo+1.61;
      let a=-1;
      while(a<.999){
        const b=Math.min(1,a+(.153+.056*r())*(a===-1&&j%2?.56:1));
        const y=lo+.019,t=hi-.019;
        course(a,b,y,t,0,shade(lime,.944+r()*.066));
        a=b;
      }
      course(-1,1,hi-.021,hi+.021,-.009,core);
    }
    for(let j=0;j<7;j++)for(const x of [-8.6,-4.3,0,4.3,8.6]){
      if(!f&&Math.abs(x)<5&&j<3)continue;
      const y=8.1+j*6.44;
      const slab=(a,b,base,top,d,c)=>panel(pt(a,base,d),pt(b,base,d),pt(b,top,d),pt(a,top,d),c);
      slab(x-.97,x+.97,y-.28,y+2.95,.046,core);
      slab(x-.73,x+.73,y,y+2.7,.064,dark);
      slab(x-.73,x-.5,y,y+2.7,.08,shade(core,.69));
      slab(x-1.1,x+1.1,y+2.7,y+3.06,.12,marble);
      const p=pt(x,y-.26,.2);
      box(p[0],p[1],p[2],dx?2.13:.55,dx?.55:2.13,.26,marble);
    }
  }
  mhPharosGate(m,C,0,11,15,1);
  box(0,10.6,15.5,11,1,.4,marble);
  // Linked to the game's southern approach. The city footprint compresses
  // the length. The arch openings are empty all the way through the deck.
  const pitch=2.72, top=z=>11-(z-16)*10.89/(16*pitch);
  for(let j=0;j<16;j++){
    const z=16+j*pitch, next=z+pitch, h=top(next), spring=h-1.8;
    if(spring<.25){
      box(0,-.04,z+pitch/2,10.6,pitch,h+.05,core);
    }else{
      box(0,0,z+.21,10.6,.42,spring+.02,core);
    }
    const point=(x,i)=>{
      const a=Math.PI*i/10;
      return [x,Math.max(0,spring)+Math.max(0,Math.min(1.14,spring+.1))*Math.sin(a),z+1.57-1.15*Math.cos(a)];
    };
    for(const side of [-1,1]){
      const x=side*5.3, ref=[0,1,z];
      for(let k=0;k<10;k++){
        const a=point(x,k),b=point(x,k+1);
        if(spring<.25){a[1]=b[1]=h-.02;}
        m.quad(a,b,[x,top(b[2]),b[2]],[x,top(a[2]),a[2]],k%2?lime:shade(lime,.945),ref,U.ashlar);
        if(side===1&&spring>=.25)m.quad(a,point(-x,k),point(-x,k+1),b,core,[0,h,z],U.ashlar);
      }
      const base=Math.max(0,spring);
      m.quad([x,base,z],[x,base,z+.42],[x,top(z+.42),z+.42],[x,top(z),z],lime,ref,U.ashlar);
      box(side*5.06,h-.12,z+pitch/2,.48,pitch,1.22,marble);
    }
    for(let k=0;k<4;k++){
      const u=z+pitch*k/4;
      box(0,top(u)-.23,u+pitch/8,10.02,pitch/4,.27,k%2?shade(lime,.915):lime);
    }
  }
  for(const [y,w,h,c] of [[54.52,27.8,.5,core],[55.02,29,.85,lime],[55.87,30.4,.39,core],[56.26,31.4,.74,marble]]){
    box(0,y,0,w,w,h,c);m.under(0,y,0,w,w,core);
  }
  for(const s of [-1,1]){
    box(0,57,s*15,30,.6,1.05,lime);box(s*15,57,0,.6,29,1.05,lime);
  }
  // Eight faces, then a drum and an open lantern. Dimensions track the
  // playable terrace and gallery. No mirror, medieval mosque or modern beacon.
  drum(57,9.63,9.63,.94,8,marble);
  drum(57.94,8.88,8.28,25.06,8,lime);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
    for(let j=0;j<4;j++){
      const y=60+j*5.72;
      const p=(x,t,d)=>[c*x+s*d,t,c*d-s*x],ref=[0,y,0];
      const stripe=(w,b,h,d,col)=>m.quad(p(-w,b,d),p(w,b,d),p(w,b+h,d),p(-w,b+h,d),col,ref,U.ashlar);
      const d=8.25-j*.125;
      stripe(.79,y,3.02,d,dark);stripe(1.13,y-.22,.25,d+.07,marble);
      stripe(1.04,y+3.02,.33,d+.07,core);
    }
  }
  drum(83,8.75,9.42,1.1,8,core);drum(84.1,9.54,9.54,.9,8,marble);
  drum(85,4.73,4.4,.87,24,core);drum(85.87,4.35,4.24,5.63,24,lime);
  drum(91.5,4.61,4.61,.5,24,marble);
  for(let j=0;j<10;j++){
    const a=j*.2*Math.PI,x=3.64*Math.sin(a),z=3.64*Math.cos(a);
    m.cylinder(x,92,z,.36,.29,4.2,9,marble);box(x,96,z,.86,.86,.4,core);
  }
  drum(96.4,4.85,4.85,.78,24,marble);drum(97.18,4.86,1.2,1.35,24,core);
  drum(98.53,1.22,1.22,.46,10,bronze);
  // Small silhouettes only. The identity and metal of the figure are uncertain.
  const effigy=(x,y,z,k)=>{
    const part=(h,a,b,t)=>m.cylinder(x,y+h*k,z,a*k,b*k,t*k,9,bronze,0,U.bronze);
    part(0,.72,.39,1.96);part(1.96,.41,.7,1.12);part(3.06,.27,.36,.54);part(3.6,.36,.21,.24);
    for(const s of [-1,1])box(x+s*.78*k,y+(s>0?2.72:2.32)*k,z,1.05*k,.32*k,.31*k,bronze,U.bronze);
  };
  effigy(0,99,0,1);
  m.cylinder(1.25,99,0,.082,.082,4.18,6,bronze,0,U.bronze);
  for(const x of [-14,14])for(const z of [-14,14]){
    box(x,57,z,2.25,2.25,1.25,core);effigy(x,58.25,z,.72);
  }
  // Retain the court from the previous model, opening its southern edge
  // at the approach. Coping and pilasters catch the late sun.
  for(const side of [-1,1]){
    for(const [x,z,w,d] of [[side*51,0,1.9,104],[side*29.5,51,44,1.9],[side*26,-51,52,1.9]]){
      box(x,0,z,w,d,3.5,core);box(x,3.5,z,w+.26,d+.26,.43,lime);
    }
    for(let i=-4;i<=4;i++){
      box(side*51,0,i*12.75,2.5,2.5,4.04,lime);
      box(side*51,4.04,i*12.75,2.82,2.82,.38,marble);
    }
    for(let i=0;i<=3;i++){
      const x=side*(8.5+i*10.6);
      box(x,0,51,2.51,2.7,4.07,lime);
      box(x,4.07,51,2.87,3,.38,marble);
    }
  }
  // Dark splash line and broken rock along the northern edge, outside the walk grid.
  for(let i=0;i<64;i++){
    const x=-59+i*1.86,z=-61-r()*5;
    m.cylinder(x,-3.42,z,3.3+r()*1.9,1.1+r()*1.4,2.45+r()*1.32,6,shade(core,.51+.28*r()),r(),U.granite);
  }
}

function mhEmporiumQuay(m,C){
  const R=mhRng(179), dark=C('#544536'), ash=C('#c7b493'), sand=C('#d4c6ac');
  const tint=(c,f)=>c.map(x=>x*f);
  // The straight margin immediately north of the Emporion door (407,287).
  // Keep all objects above paving within 1.4 m of the edge, before the first
  // walk centres at +4 m. The grain ship and sea sheet already exist in play.
  m.box(0,-3.55,-.26,224,.7,3.48,dark,U.ashlar);
  for(let row=0;row<5;row++){
    for(let x=-112;x<111.97;){
      const w=Math.min(112-x,1.9+R()*1.6);
      if(w>.05)m.box(x+w/2,-3.47+row*.69,-.36,.01+w-.045,.77+R()*.16,.666,
        tint(ash,(row===0?.52:row===1?.66:row===2?.77:.95)+R()*.07),U.ashlar);
      x+=w;
    }
  }
  for(let i=0;i<112;i++)m.box(-111+2*i,-.18,.33,1.97,2.62,.28,tint(sand,.88+R()*.15),U.ashlar);
  for(let row=0;row<8;row++){
    let x=-112;
    while(x<111.95){
      const b=Math.min(112,x+1.48+R()*1.25),z=1.66+row*1.22;
      m.quad([x,.032,z],[b-.038,.032,z],[b-.038,.032,z+1.18],[x,.032,z+1.18],
        tint(sand,.86+R()*.14),[x,-1,z],U.rubble);x=b;
    }
  }
  const timber=C('#755034'),rope=C('#b69568');
  for(let x=-104;x<112;x+=16){
    m.cylinder(x,.1,.29,.34,.27,1.02,10,timber,0,12);
    for(let j=0;j<4;j++)m.cylinder(x,.42+j*.069,.29,.358,.356,.055,10,rope,0,12);
    m.box(x,-2.93,-1.02,.39,.42,3.06,tint(timber,.73),12);
  }
  for(const start of [-82,-44,-21,3,46,74]){
    for(let j=0;j<7;j++){
      const x=start+j*.64,z=.42+R()*.53;
      const clay=C(['#bc724c','#b48962','#a95336'][Math.floor(R()*3)]);
      const part=(y,a,b,h,c=clay)=>m.cylinder(x,y,z,a,b,h,9,c);
      m.box(x,.1,z,.54,.56,.13,timber,12);
      part(.23,.13,.252,.56);part(.79,.252,.19,.24);part(1.03,.19,.086,.13);
      part(1.16,.086,.09,.26);part(1.42,.12,.12,.06);
      m.cylinder(x,1.477,z,.079,.079,.01,9,dark);
      for(const side of [-1,1]){
        m.box(x+side*.193,1,z,.052,.065,.36,clay);
        m.box(x+side*.144,1.31,z,.127,.065,.057,clay);
      }
    }
  }
}

// Isolated views replace the city's existing fleet and water, never duplicate them in play.
function mhHarbourStudy(m,id){
  const light=id==='pharos', R=mhRng(1722);
  const clay=Nt('#bdab8c'), lime=Nt('#e1d4b9'), roof=Nt('#b3704e'), wood=Nt('#825536'), dark=Nt('#42392e');
  const wave=Nt('#427c83'),foam=Nt('#b7d9cf'),tint=(c,f)=>c.map(x=>x*f);
  const ship=(x,z,len,h,col,sail,grain=false)=>{
    const b=mhShipMesh({kind:grain?'grain':'merchant',len:len/40,col,sail,isis:grain,top:sail==='set'?'#a53729':null});
    const c=Math.cos(h),s=Math.sin(h);
    for(let i=0;i<b.p.length;i+=3){
      m.p.push(x+40*(c*b.p[i]+s*b.p[i+2]),-2.52+40*b.p[i+1],z+40*(c*b.p[i+2]-s*b.p[i]));
      m.n.push(c*b.n[i]+s*b.n[i+2],b.n[i+1],c*b.n[i+2]-s*b.n[i]);
      m.c.push(b.c[i],b.c[i+1],b.c[i+2]);m.k.push(12);
    }
  };
  // Low facets catch the sun. Long crests break into short strips by the shore.
  const water=(i,j)=>[i*7,-2.56+.12*Math.sin(i*.67+j*1.72)+.07*Math.cos(i*1.55-j),j*3.6];
  for(let i=-39;i<39;i++)for(let j=-75;j<(light?75:1);j++){
    m.quad(water(i,j),water(i+1,j),water(i+1,j+1),water(i,j+1),tint(wave,.95+.08*R()),[i*7,-8,j*3.6],U.sea);
  }
  if(light){
    mhPharosExterior(m,Nt);
    m.box(0,-3,0,120,120,3,clay);
    m.box(-146,-3,3,172,50,3,clay);
    for(let i=0;i<79;i++){
      const x=-63-i*2.15,z=29+4*Math.sin(i*.16);
      m.cylinder(x,-4,z,7+R()*4,2.2+R()*2.8,3.2+R()*1.65,6,tint(clay,.52+R()*.32),R(),U.granite);
    }
    for(let i=0;i<12;i++){
      const x=-71-i*13,z=-10+R()*18,h=3+R()*4;
      m.box(x,0,z,11,12,h,lime,11);m.box(x,h,z,11.6,12.6,.34,clay);
      m.box(x-2,0,z+6.01,1.6,.1,2.35,dark,12);
    }
    for(const side of [-1,1])for(let i=0;i<10;i++){
      const x=side*(12+i*3.75);
      m.cylinder(x,0,41,.52,.43,4,9,lime);
      m.box(x,4,41,1.31,1.31,.46,clay);
      m.box(x,4.46,45.8,3.75,11,.52,lime);
    }
    for(let i=0;i<138;i++){
      const x=R()*122-61,z=(i%2?1:-1)*(59+R()*5);
      m.cylinder(x,-3.9,z,4+R()*4,1+R()*2,2.5+R()*2,6,tint(clay,.48+.35*R()),R(),U.granite);
    }
    for(let j=0;j<68;j++)
      m.cylinder(60+R()*5,-3.58,1.85*j-61,4.8,1.9,2+R()*2.2,6,tint(clay,.46+R()*.38),R(),U.granite);
    for(let x=-50;x<55;x+=13){
      if(Math.abs(x)<23)continue;
      const h=3.4+R()*3;
      m.box(x,0,-26,11,15,h,lime,11);m.box(x,h,-26,11.5,15.5,.4,clay);
      m.box(x,0,-18.44,2.35,.17,3,dark,12);
    }
    ship(78,10,23,.21,'#814b37','furled');
    ship(-43,73,28,-.52,'#486574','set');
  }else{
    mhEmporiumQuay(m,Nt);
    m.box(0,-3.61,90,310,180,3.61,clay);
    // Warehouse comparator on the landward side. In the game these blocks
    // already have houses and gates, so do not place new walls across them.
    for(let i=-6;i<=6;i++){
      const x=i*17,y=8+Math.floor(R()*4),z=27+R()*3;
      m.box(x,0,z,16.88,24,y,tint(lime,.82+R()*.18),11);
      m.box(x,0,z-12.1,16.94,.27,1.27,clay);
      m.box(x,y,z,17,24.64,.45,roof);
      m.box(x,y+.45,z,16.75,24,.29,lime);
      for(const dx of [-4,4]){
        m.box(x+dx,0,z-12.26,5.02,.4,4.7,dark,U.dark);
        m.box(x+dx,4.7,z-12.34,5.68,.62,.44,wood,12);
        for(let j=0;j<6;j++)m.box(x+dx-2.21+.41*j,0,z-12.55,.39,.16,4.52,tint(wood,.83+R()*.2),12);
        for(const h of [.64,3.85])m.box(x+dx-1.15,h,z-12.66,2.56,.16,.21,dark,12);
      }
      for(let j=-6;j<=6;j+=3){
        m.box(x+j,y-2,z-12.04,1.4,.14,.87,dark,U.dark);
        m.box(x+j,y-2.15,z-12.18,1.64,.46,.18,lime);
      }
      // Small projecting loading shelters, open to the water.
      if(i%3!==0){
        for(const dx of [-7.6,0,7.6]){
          m.box(x+dx,0,z-17,.37,.37,5.16,wood,12);
          m.box(x+dx,0,z-17,.68,.68,.68,clay);
          m.box(x+dx,5,z-14.7,.34,5.62,.4,dark,12);
        }
        m.box(x,4.78,z-17.1,16.22,.39,.41,wood,12);
        for(let j=0;j<18;j++){
          const a=x-8.1+.9*j;
          m.box(a+.44,5.42,z-14.98,.884,5.9,.19,tint(roof,.83+R()*.27));
        }
      }
      const h=y+3+R()*7;
      for(const dx of [-5,-2.5,0,2.5,5])m.box(x+dx,h-2,z+13.96,.81,.2,1.17,dark,12);
      m.box(x,0,z+25,15,22,h,clay,11);m.box(x,h,z+25,16,23,.43,lime);
    }
    // Lines to the mooring posts in the cutaway only. The game ship moves.
    for(const [x,u] of [[-40,.22],[8,.78],[40,.78],[56,.22]]){
      const big=x<15,len=big?54.4:25;
      const b=big?-16+len*(u-.5):42-len*(u-.5);
      const height=-2.52+len*(.05+.07*(1-u)**3+.045*u**3);
      const end=(big?-13.6:-8.6)+len*.135*Math.sin(Math.PI*(.08+.92*u))**.55;
      for(let j=0;j<8;j++){
        const p=(t,dx,dy)=>[x+(b-x)*t+dx,.58+(height-.58)*t-.32*t*(1-t)+dy,.29+(end-.29)*t];
        const a=j/8,c=(j+1)/8;
        for(const side of [-1,1]){
          const d=.041*side;
          m.quad(p(a,d,-.04),p(c,d,-.04),p(c,d,.04),p(a,d,.04),wood,p(a,0,0),12);
          m.quad(p(a,-.04,d),p(c,-.04,d),p(c,.04,d),p(a,.04,d),wood,p(a,0,0),12);
        }
      }
    }
    ship(-16,-13.6,54.4,0,'#2f4a66','furled',true);
    ship(42,-8.6,25,Math.PI,'#9b4b39','furled');
    ship(-63,-64,21,.7,'#547786','set');
    ship(25,-94,36,-.27,'#a25739','set');
  }
  for(let i=0;i<580;i++){
    const x=R()*205-102,z=light?64+R()*96:-1.2-R()*101,w=R()*2.5+.45;
    m.tri([x,-2.358,z],[x+w,-2.358,z+.16],[x+.3*w,-2.358,z+.08+R()*.125],
      tint(foam,.65+R()*.31),[x,-5,z],U.sea);
  }
}

// Existing Caesareum conversation. Only the field figures change their
// bearing. Neither the grid directions nor the dialogue state are modified.
function mhPamounFrame(view,dx,dz,gap,aspect){
  // Look across the two figures. Keep clear of the south wall at z=7
  // and take the east side of the obelisk when approached along the quay.
  const horizontal=Math.abs(dx)>=Math.abs(dz);
  const distance=Math.max(2.05,(1.06+1.56*gap)/Math.max(.48,aspect));
  view.dist=distance;
  view.pitch=Math.atan2(.57,distance);
  view.yaw=horizontal ? Math.PI-Math.sign(dx)*.29 : -Math.PI/2+Math.sign(dz)*.12;
  // The engine raises its look point .45 at full blend above the dialogue midpoint.
  view.focus.y-=.022;
}

function mhPamounFace(adda,sailor){
  const dx=sailor.pos.x-adda.pos.x,dz=sailor.pos.z-adda.pos.z;
  if(dx*dx+dz*dz<.001)return;
  adda.targetHeading=Math.atan2(dx,dz);
  sailor.targetHeading=Math.atan2(-dx,-dz);
  // Vc measures its own eye at .90, independent of display scale.
  const rise=(sailor.pos.y-adda.pos.y)+.9*(sailor.spec.height-adda.spec.height)*adda.root.scale.y;
  adda.lookTarget={x:sailor.pos.x,y:adda.pos.y+.9+rise,z:sailor.pos.z};
  sailor.lookTarget={x:adda.pos.x,y:sailor.pos.y+.9-rise,z:adda.pos.z};
}

function mhPamounPose(sailor,adda,t){
  const [grip,free]=sailor.rig.arms;
  // A steady right forearm counters the pole's local 1.20 rad inclination.
  // Keep the pole planted even after the conversation closes.
  grip.shoulder.rotation.x=-.27;
  grip.shoulder.rotation.z=-.09;
  grip.elbow.rotation.x=-.93;
  grip.elbow.rotation.z=.09;
  const say=sailor.talk;
  if(!say)return;
  const phase=t*.94+sailor.idleSeed;
  const lift=(.5+.5*Math.sin(phase*2))**3;
  const reply=(.5+.5*Math.sin(phase*2-2.58))**6;
  free.shoulder.rotation.x-=say*(.11+.45*lift);
  free.shoulder.rotation.z+=say*(.08+.21*lift);
  free.elbow.rotation.x-=say*(.37+.79*lift);
  sailor.rig.head.rotation.y+=say*.085*Math.cos(phase);
  if(adda){
    adda.rig.head.rotation.x+=say*.104*reply;
    adda.rig.torso.rotation.x+=say*.036*reply;
  }
}

// Same cast as monument-sites.js, shown on the existing cutaway quay.
function mhPamounStudy(){
  const city={id:'alexandria_caesareum',parentCity:'alexandria',theme:'alexandria'};
  const cloth=new on({vertexColors:true,roughness:.9,side:oi}),group=new ei();
  const npc={id:'alexandria_caesareum_sailor',name:'出航を待つ船乗り パムーン（創作）',role:'talk',
    look:{sex:'m',skin:'#9a6a48',hair:'#2a1c12',hairStyle:'short',beard:'short',
      tunic:'#a8916a',len:'knee',belt:'#5a3e26',mantle:null,head:'none',props:['pole']}};
  function actor(key,p,x,heading){
    const s=mhDressSpec(P0(key,p,'egypt'),city,p,!p);
    mhBearingSpec(s,city,p,key,!p);
    const fig=new Vc(s,cloth,{x,y:.034,z:3.7,heading});
    fig.root.scale.setScalar(1.85);
    group.add(fig.root);
    return fig;
  }
  const adda=actor('adda',null,-.76,Math.PI/2),sailor=actor('pattig',npc,.76,-Math.PI/2);
  sailor.talk=1;
  mhPamounFace(adda,sailor);
  let last=0;
  function update(t){
    const dt=t===0?1:Math.max(0,Math.min(.1,t-last));last=t;
    adda.update(dt,t);
    sailor.update(dt,t);
    mhPamounPose(sailor,adda,t);
  }
  return {group,update,dispose(){adda.dispose();sailor.dispose();cloth.dispose();}};
}

// CPU path for the inspection viewer only. Rasterise the same landscape and
// articulated figures, without WebGL textures, post-processing or shadow maps.
function mhSoftwareView(canvas){
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Canvas 2D unavailable');
  const light=new O(), normal=new O(), src=new Float64Array(9), screen=new Float64Array(12);
  let image,depth,w,h,painted=false;
  const wall=new Float64Array(6);
  let dressed=false;
  function triangle(i,j,k,r,g,b){
    const x=screen[i],y=screen[i+1],q=screen[i+2];
    const left=Math.max(0,Math.ceil(Math.min(x,screen[j],screen[k])));
    const right=Math.min(w-1,Math.floor(Math.max(x,screen[j],screen[k])));
    const top=Math.max(0,Math.ceil(Math.min(y,screen[j+1],screen[k+1])));
    const bottom=Math.min(h-1,Math.floor(Math.max(y,screen[j+1],screen[k+1])));
    if(left>right||top>bottom)return;
    const ax=screen[j]-x,ay=screen[j+1]-y,bx=screen[k]-x,by=screen[k+1]-y;
    const area=ax*by-bx*ay;
    if(Math.abs(area)<.001)return;
    const du=by/area,dv=-ay/area,uq=screen[j+2]-q,vq=screen[k+2]-q;
    const data=image.data;
    // Barycentric coordinates and reciprocal depth are linear in screen space.
    for(let row=top;row<=bottom;row++){
      let u=(left-x)*du-(row-y)*bx/area,v=(left-x)*dv+(row-y)*ax/area;
      for(let p=row*w+left,end=row*w+right;p<=end;p++,u+=du,v+=dv){
        if(u<0||v<0||u+v>1)continue;
        const z=q+u*uq+v*vq;
        if(z<=depth[p])continue;
        depth[p]=z;
        const t=p*4;
        let tone=1;
        if(dressed){
          // Project in world units, so seams stay attached while orbiting.
          const y=(wall[1]+wall[3]*u+wall[5]*v)/z;
          const course=Math.floor(y);
          const x=(wall[0]+wall[2]*u+wall[4]*v)/z+course*.46;
          const block=Math.floor(x);
          const fade=Math.min(1,Math.max(0,(z-.017)*35));
          const joint=y-course<.033||x-block<.015;
          const tint=(((block*103+course*197)^(course*79))&31)-15;
          tone+=fade*(tint*.0019-(joint?.104:0));
        }
        data[t]=r*tone;data[t+1]=g*tone;data[t+2]=b*tone;data[t+3]=255;
        painted=true;
      }
    }
  }
  function render(scene,cam,sun){
    w=canvas.width;h=canvas.height;
    if(!image||w!==image.width||h!==image.height){
      image=ctx.createImageData(w,h);
      depth=new Float32Array(w*h);
    }
    image.data.fill(0);depth.fill(1/cam.far);painted=false;
    scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);
    light.subVectors(sun.position,sun.target.position).normalize();
    const near=cam.near,fx=w*.5*cam.projectionMatrix.elements[0],fy=h*.5*cam.projectionMatrix.elements[5];
    function emit(i,x,y,z){
      screen[i]=(w-1)*.5+fx*x/z;screen[i+1]=(h-1)*.5-fy*y/z;screen[i+2]=1/z;
    }
    scene.traverseVisible(mesh=>{
      if(!mesh.isMesh)return;
      const geo=mesh.geometry,attr=geo.attributes,idx=geo.index?.array;
      const picture=mesh.userData.studyPixels;
      if(picture){
        // Intersect view rays with this rectangle in camera space. The
        // parent wall is already rasterised, so intervening columns occlude
        // the picture. Clipping at the eye still works at extreme zoom.
        const matrix=mesh.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,mesh.matrixWorld);
        const at=i=>new O().fromBufferAttribute(attr.position,i).applyMatrix4(matrix);
        const a=at(0),right=at(1).sub(a),up=at(5).sub(a);
        const n=new O().crossVectors(right,up).normalize(),d=n.dot(a);
        if(d>=0)return;
        right.multiplyScalar(1/right.lengthSq());up.multiplyScalar(1/up.lengthSq());
        const x0=right.dot(a),y0=up.dot(a);
        const lightLevel=.66+.34*Math.max(0,normal.fromBufferAttribute(attr.normal,0).dot(light));
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const p=y*w+x,rx=(x-(w-1)/2)/fx,ry=((h-1)/2-y)/fy;
          const q=(rx*n.x+ry*n.y-n.z)/d;
          if(q<=0||q*1.0001<depth[p]||q>1/near)continue;
          const u=(rx*right.x+ry*right.y-right.z)/q-x0;
          const v=(rx*up.x+ry*up.y-up.z)/q-y0;
          if(u<0||u>=1||v<0||v>=1)continue;
          const offset=4*(Math.floor(u*picture.width)+(picture.height-1-Math.floor(v*picture.height))*picture.width);
          const alpha=picture.data[offset+3]/255;
          for(let j=0;j<3;j++)image.data[p*4+j]=image.data[p*4+j]*(1-alpha)+picture.data[offset+j]*alpha*lightLevel;
        }
        return;
      }
      const pos=attr.position.array,col=attr.color.array,norm=attr.normal.array;
      const m=mesh.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,mesh.matrixWorld).elements;
      const count=idx?idx.length:attr.position.count;
      for(let i=0;i<count;i+=3){
        for(let a=0;a<3;a++){
          const j=(idx?idx[i+a]:i+a)*3,x=pos[j],y=pos[j+1],z=pos[j+2];
          src[a*3]=m[0]*x+m[4]*y+m[8]*z+m[12];
          src[a*3+1]=m[1]*x+m[5]*y+m[9]*z+m[13];
          src[a*3+2]=-(m[2]*x+m[6]*y+m[10]*z+m[14]);
        }
        if(Math.max(src[2],src[5],src[8])<near)continue;
        // Clip land and water triangles that extend behind the camera.
        let size=0;
        for(let a=0,b=6;a<9;b=a,a+=3){
          const z=src[a+2],prev=src[b+2];
          if((z>=near)!==(prev>=near)){
            const f=(near-prev)/(z-prev);
            emit(size,src[b]+f*(src[a]-src[b]),src[b+1]+f*(src[a+1]-src[b+1]),near);
            size+=3;
          }
          if(z>=near){emit(size,src[a],src[a+1],z);size+=3;}
        }
        if(size===9&&(Math.max(screen[0],screen[3],screen[6])<0||Math.min(screen[0],screen[3],screen[6])>=w||
           Math.max(screen[1],screen[4],screen[7])<0||Math.min(screen[1],screen[4],screen[7])>=h))continue;
        const j=(idx?idx[i]:i)*3;
        normal.fromArray(norm,j).transformDirection(mesh.matrixWorld);
        const base=.39+.13*normal.y,lit=Math.max(0,normal.dot(light))*sun.intensity*.29;
        const d=Math.min(src[2],src[5],src[8]),fog=scene.fog;
        const haze=Math.min(.88,Math.max(0,(d-fog.near)/(fog.far-fog.near)));
        const r=255*Math.sqrt(col[j]*(base+lit*sun.color.r))*(1-haze)+228*haze;
        const g=255*Math.sqrt(col[j+1]*(base+lit*sun.color.g))*(1-haze)+221*haze;
        const b=255*Math.sqrt(col[j+2]*(base+.06+lit*sun.color.b))*(1-haze)+200*haze;
        const type=attr.aMat?.array[j/3];
        dressed=(type===13||type===14||type===15)&&Math.abs(normal.y)<.78&&size===9&&
          Math.min(src[2],src[5],src[8])>=near;
        if(dressed){
          const side=Math.abs(normal.x)>Math.abs(normal.z)?2:0;
          for(let k=0;k<3;k++){
            const off=(idx?idx[i+k]:i+k)*3;
            wall[2*k]=pos[off+side]*1.85/(type===15?.58:1.67)*screen[3*k+2]-(k?wall[0]:0);
            wall[2*k+1]=pos[off+1]*1.85/(type===15?.265:.83)*screen[3*k+2]-(k?wall[1]:0);
          }
        }
        triangle(0,3,6,r,g,b);
        if(size===12)triangle(0,6,9,r,g,b);
      }
    });
    ctx.putImageData(image,0,0);
  }
  return {render,inspect:()=>painted};
}

// Dressed temple wall faces. Only tag ashlar, leaving granite, unfired
// brick, painted reliefs, cut rock and shadowed door openings intact.
// Work in the source buffers at construction time, before batching.
function mhTempleFinish(m,start,base,name) {
  if(!name || name.includes('バルカル'))return;
  const sandstone=/デンデラ|カルナク|ルクソール|エスナ|エドフ|コム・オンボ|フィラエ|メディネト・ハブ|ラメセウム/.test(name);
  const kind=sandstone?13:14;
  for(let i=start;i<m.p.length;i+=9){
    if(m.k[i/3]!==U.ashlar)continue;
    const ny=m.n[i+1], underside=ny<-.45;
    for(let j=i;j<i+9;j+=3){
      m.k[j/3]=kind;
      // Dust and reflected sand light at the foot, lost skylight below
      // projecting mouldings. Vary gently across contiguous stonework.
      const height=Math.max(0,m.p[j+1]-base);
      const foot=Math.max(0,1-height/1.35);
      const fleck=.026*Math.sin(m.p[j]*.89+m.p[j+2]*1.21+height*1.76);
      const shade=(underside?.75:1)+fleck-.15*foot;
      m.c[j]*=shade+.052*foot;
      m.c[j+1]*=shade+.012*foot;
      m.c[j+2]*=shade-.046*foot;
    }
  }
}

// No generic tiling across temples or opposing walls. Each source below is a
// specific face in the temple-photos.js records. See docs/temple-walls.md.
function mhDenderaScreens(mesh, zone) {
  // The inner face of the doorway from B to C, Mariette I, pl. 34.
  // Support the lintel on both jambs. The tile under it stays open.
  if (zone.grid[22]?.slice(10,13) === '#.#') {
    mesh.box(11,1.67,22,2.63,1.68,1.04,St('#ceb48d'),we.ashlar);
    mesh.box(11,2.29,22,2.70,.065,1.12,St('#b59a73'),we.ashlar);
    mesh.box(11,2.355,22,2.70,.13,1.17,St('#ddc49c'),we.ashlar);
  }
  // On the surveyed plan the | runs stop at the columns. Do not extend them
  // across the visitors' route (x = 10..12) or the side doors.
  const row = zone.grid[42] || '', stone = St('#d3b78d'), rim = St('#c6ad86');
  for (const match of row.matchAll(/\|+/g)) {
    const width = match[0].length, mid = match.index + (width - 1) / 2;
    mesh.box(mid, 0, 42, width, 1.91, .44, stone, we.ashlar);
    mesh.box(mid, 1.91, 42, width, .11, .54, rim, we.ashlar);
  }
}

// Beyond the navigable edge facing Sety's reliefs (-x is north).
// Keep all new terrain below, or outside, the existing path. The distant
// enclosure is an indication of mass, not a surveyed reconstruction.
function mhKarnakNorth(mesh) {
  const sand=St('#be9e74'), foot=St('#9f805f'), brick=St('#ab835b');
  mesh.box(-48,-.34,42,99.02,.27,226,sand,we.earth);
  mesh.box(.91,-.24,42,1.20,.19,111,foot,we.earth);
  for(let j=0;j<26;j++){
    const z=-50+j*7.4;
    const h=6.8+.32*Math.cos(j*1.8)+.52*Math.sin(j*.87);
    mesh.box(-79,-.10,z,6.5,h,7.42,brick.map(v=>v*(.95+.04*Math.cos(j))),we.mudbrick);
    mesh.box(-78,h-.10,z,4.38,.26,7.41,foot,we.mudbrick);
  }
  // Low, interrupted banks of earth, leaving the foreground open.
  for(let j=0;j<42;j++){
    const z=-15+j*3.02, x=-6.5-(j*17%31);
    const drop=.12+.09*(j%4), w=1.5+.5*(j%5);
    mesh.box(x,-.13,z,w,drop,3.9+(j%6),foot,we.mudbrick);
    mesh.box(x,-.13+drop,z,w*.84,.10,3.62+(j%6),sand,we.earth);
  }
}

// Centre x,z, outward normal x,z, bottom, available width/height, atlas box
// in 256 px cells, then optional source crops (left, top, width, height).
// The horizontal tangent (nz,0,-nx) always points to the viewer's right.
// Crops on one line are laid out left to right as seen from inside the room.
const MH_RECORDED_WALLS = {
  kv2_rameses_iv: [
    ['kv2',8.7,4.5,0,1,-.23,1.28,1.98,[0,0,4,4]]
  ],
  kv6_rameses_ix: [
    ['kv6',44.5,5.5,-1,0,-1.86,3.82,2.06,[0,0,8,4]]
  ],
  dendera_hall: [
    ['A_screen_r1', 14.5,41.78, 0,-1, .16,1.73,1.64, [0,0,2,2]],
    ['A_screen_r2', 17,41.78, 0,-1, .16,.83,1.64, [2,0,2,2]],
    ['A_screen_r3', 19.5,41.78, 0,-1, .16,1.80,1.64, [4,0,2,2]],
    ['A_screen_l1', 7.5,41.78, 0,-1, .16,1.73,1.64, [6,0,2,2]],
    ['A_north_return', 20.5,40.4, -1,0, .23,2.58,2.30, [0,2,2,2]],
    ['B_right', 14.5,27.5, -1,0, .43,1.94,1.52, [2,2,2,2], [[0,26,1300,808]]],
    ['C_entr_r', 14,21.5, 0,-1, .49,2.76,2.52, [4,2,2,2], [[0,21,1174,1024]]],
    ['E_back', 11,7.5, 0,1, .13,2.29,2.87, [6,2,2,2], [[25,1,1249,1671]]],
    // Omit Mariette I, pls 25–28 (reversed jamb inscriptions) and printer's labels.
    ['B_entr_r', 13.5,29.5, 0,-1, .29,3.93,2.62, [0,4,4,1], [[0,23,1005,634]]],
    ['B_entr_l', 8.5,29.5, 0,-1, .29,3.93,2.62, [4,4,4,1], [[0,42,1300,802]]],
    ['C_back_r', 13,18.5, 0,1, .72,2.94,1.58, [0,5,4,1], [[0,15,1300,584]]],
    ['C_back_l', 9,18.5, 0,1, .72,2.94,1.58, [4,5,4,1], [[0,28,1300,627]]],
    ['D_back', 9.5,14.5, 0,1, .09,1.93,1.06, [0,6,2,1], [[0,0,1300,733]]],
    ['D_back', 12.5,14.5, 0,1, .09,1.93,1.06, [2,6,2,1], [[0,842,1300,734]]],
    // Right wall viewed from the axis: the back is on the left. Left wall:
    // the entrance is on the left. Each half of pl. 42 occurs exactly once.
    ['E_right', 12.5,10.5, -1,0, .44,5.94,1.57, [4,6,4,1],
      [[0,1588,1300,672], [325,785,650,763], [0,29,1300,706]]],
    ['E_left', 9.5,10.5, 1,0, .44,5.94,1.57, [0,7,4,1],
      [[325,27,650,768], [0,866,1300,735], [0,1665,1300,674]]],
    // Match the printed a–b joins. Top half goes on the viewer's left.
    ['C_lintel', 11,21.48, 0,-1, 1.745,2.53,.45, [4,7,4,1],
      [[18,0,1198,425], [19,477,1199,424]]]
  ],
  // Plan north is -x. The open doorway at z=23..24 separates the two
  // stretches of exterior masonry. Vertical register heights are illustrative.
  karnak_hypostyle: [
    ['K_north_a', 2.5,18, -1,0, .18,6.27,3.95, [0,0,4,4]],
    ['K_north_b', 2.5,29, -1,0, .18,4.50,3.95, [4,0,4,4],
      [[0,866,1300,523], [0,1505,1300,587]], true]
  ]
};

// Select actual wall triangles, never a floating quad. The world shader
// still discards occluding fragments and lights the very same stone.
function mhWallCoordinates(geometry, panels, surface=we.ashlar) {
  const {position: p, normal: n, kind: k} = geometry.attributes;
  const uv = new Float32Array(3 * p.count), hits = panels.map(() => 0);
  for (let i = 0; i < p.count; i += 3) {
    if (k.getX(i) !== surface || Math.abs(n.getY(i)) > .001) continue;
    const nx = n.getX(i), nz = n.getZ(i);
    if (Math.max(Math.abs(nx), Math.abs(nz)) < .99999) continue;
    const bottom = Math.min(p.getY(i), p.getY(i+1), p.getY(i+2));
    const top = Math.max(p.getY(i), p.getY(i+1), p.getY(i+2));
    if (top - bottom < .5) continue;
    for (let a = 0; a < panels.length; a++) {
      const [,x,z,dx,dz,y,w,h] = panels[a];
      if (Math.abs(nx-dx) + Math.abs(nz-dz) > .001 || bottom > y || top < y+h ||
          Math.abs((p.getX(i)-x)*dx + (p.getZ(i)-z)*dz) > .002) continue;
      const along = j => (p.getX(j)-x)*dz - (p.getZ(j)-z)*dx;
      const lo = Math.min(along(i),along(i+1),along(i+2));
      const hi = Math.max(along(i),along(i+1),along(i+2));
      if (lo >= w/2 || hi <= -w/2) continue;
      for (let j = i; j < i+3; j++) {
        uv[j*3] = .5 + along(j)/w;
        uv[j*3+1] = (p.getY(j)-y)/h;
        uv[j*3+2] = a+1;
      }
      hits[a]++;
      break;
    }
  }
  return {uv,hits};
}

// Use a soft limestone-coloured bounce in the closed halls. The view
// remains lit by the scene, including the moving lamp and local shadows.
function mhInscribedInterior(zone){
  return zone?.id==='dendera_hall' || zone?.id==='karnak_hypostyle' ||
         zone?.id==='temple_medinet_habu';
}
// The indoor renderer resets both lights before each call. Keep the exterior
// sky clock but reduce its effect in the inner rooms, where the lamp dominates.
const mhTempleHalls = new Set([
  'dendera_appearances','temple_karnak_khonsu','karnak_inner','mut_temple',
  'athribis_hall','herakleopolis_hall','esna_hypostyle','komombo_halls',
  'edfu_pronaos','edfu_inner_hall','temple_elephantine','khnum_temple',
  'temple_narmouthis','temple_kellis'
]);
const mhTempleCellae = new Set([
  'alexandria_serapeum_cella','dendera_sanctuary','edfu_barque_sanctuary',
  'tebtunis_sanctuary','croc_sanctuary','dime_soknopaiou_sanctuary',
  'gebelein_shrine','berenike_isis_cella','philae_isis_cella','philae_isis_sanctuary'
]);
function mhStoneBounce(zone, sky, key, hemi){
  const carved=mhInscribedInterior(zone), inner=mhTempleCellae.has(zone.id);
  if (!carved && !inner && !mhTempleHalls.has(zone.id)) return;
  const night=sky.night, lowSun=Math.min(1,Math.abs(sky.hour-12.25)/6);
  const amber=lowSun*lowSun*(1-night);
  key.color.setRGB(1,.83-.12*amber-.09*night,.63-.18*amber-.09*night);
  key.intensity=(inner ? 1.04 : 1.35)-.36*night-.08*amber;
  hemi.color.setRGB(.46-.17*night,.48-.12*night,.55+.08*night);
  hemi.groundColor.setRGB(.22,.157,.102);
  hemi.intensity=(carved ? 1.025 : inner ? .60 : .76)-.12*night;
}

// Broad pools of reflected daylight at the doorways. Retain the existing
// shadow, lamp and surface normal passes, including on uninscribed stones.
function mhHallLight(id){
  if(id==='dendera_hall')return `
    float recess = 1.-smoothstep(9.,42.,vWPos.z);
    float shaft = vWPos.x - 11. + (vWPos.y-1.2)*.58;
    float spill = (1.-smoothstep(.28,1.65,abs(shaft))) *
                  (1.-smoothstep(.75,5.4,abs(vWPos.z-21.5)));
    float entrance = (1.-smoothstep(.5,2.8,abs(shaft))) * smoothstep(33.,41.,vWPos.z);
    diffuseColor.rgb *= mix(vec3(1.),vec3(.83,.86,.96),recess)
                       + vec3(.67,.47,.22)*(spill+entrance);
  `;
  if(id==='karnak_hypostyle')return `
    float gateLight = 1.-smoothstep(.65,4.8,abs(vWPos.z-23.5+vWPos.y*.45));
    float openCourt = 1.-smoothstep(2.5,8.,vWPos.x);
    diffuseColor.rgb *= mix(vec3(.84,.88,.99),vec3(1.14,1.11,1.03),openCourt)
                       + vec3(.59,.42,.21)*gateLight*(1.-smoothstep(3.,12.,vWPos.x));
  `;
  return '';
}

// Median paper measured on the existing crops, including the engraved
// midtone of the Description. Fill the unused atlas and padding with that
// tone too, so the mip chain never introduces a white rectangular fringe.
const MH_WALL_GROUND = {
  dendera_hall: ['#dfc499',196],
  karnak_hypostyle: ['#a08a69',138]
};

function mhWallAtlas(zoneId, panels) {
  const canvas = document.createElement('canvas');
  // Keep narrow screens on the old budget. A 384px cell gives 1.5x
  // the linear detail on larger desktops, within WebGL2's 4096 limit.
  const large = window.innerWidth >= 1200 && (window.navigator?.deviceMemory ?? 8) >= 8;
  const cell = large ? 384 : 256;
  const band = large ? 512 : window.navigator?.deviceMemory >= 4 ? 384 : 256;
  canvas.width = (zoneId==='kv2_rameses_iv'?4:8)*cell;
  canvas.height = 4*cell + (zoneId === 'dendera_hall' ? 4*band : 0);
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.fillStyle = MH_WALL_GROUND[zoneId]?.[0] || '#fff';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.imageSmoothingQuality = 'high';
  const rects = new Float32Array(4*panels.length);
  function draw(img,i) {
    const [,,,,,,w,h,[x,y,cw,ch],crops,stack] = panels[i];
    const parts = crops || [[0,0,img.width,img.height]];
    const ratio = stack ? 1 / parts.reduce((n,r) => n+r[3]/r[2],0)
                        : parts.reduce((n,r) => n+r[2]/r[3],0);
    // Uniform physical scale. Atlas texel density may differ in x and y.
    const dy0 = y < 4 ? y*cell : 4*cell+(y-4)*band;
    const cellH = ch*(y < 4 ? cell : band);
    const width = (cw*cell-12)*Math.min(1, h*ratio/w);
    const height = (cellH-12)*Math.min(1, w/(h*ratio));
    let left = (x+cw/2)*cell-width/2, top = dy0+(cellH-height)/2;
    for (const crop of parts) {
      const dx = stack ? width : width*crop[2]/crop[3]/ratio;
      const dy = stack ? height*crop[3]/crop[2]*ratio : height;
      ctx.drawImage(img,...crop,left,top,dx,dy);
      if (stack) top += dy; else left += dx;
    }
    rects.set([(cell*x+6)/canvas.width, 1-(dy0+cellH-6)/canvas.height,
               (cw*cell-12)/canvas.width, (cellH-12)/canvas.height],i*4);
  }
  return {canvas,rects,draw};
}

// The line is a guide to the cut, not a measured cross-section. Work in the
// world material before its existing normal and light passes. Let the original
// courses, pits, foot shade and grain run through the picture without a break.
function mhWallFinish(zoneId) {
  const paper = MH_WALL_GROUND[zoneId];
  if (!paper) return 'diffuseColor.rgb *= mix(vec3(1.), record, cover);'; // tombs
  // The sRGB atlas is sampled in linear light. Mariette uses thin dark
  // strokes; the Karnak engraving models both lit and shaded faces.
  const neutral = ((paper[1]/255+.055)/1.055)**2.4;
  const shaded = zoneId==='karnak_hypostyle';
  return `
          float traceDelta = ${neutral.toFixed(6)} - record.g;
          float reliefCut = clamp(traceDelta * ${shaded?'4.4':'2.85'},0.,1.);
          float reliefLight = ${shaded?'clamp(-traceDelta * 3.4,0.,1.)':'0.'};
          float reliefSize = max(length(plateDx),length(plateDy));
          float reliefWeight = cover * (1.-smoothstep(.012,.05,reliefSize));
          // A grazing highlight at the cut. Clamp the offset to this
          // panel, even on composite walls with very narrow margins.
          vec2 inset = clamp(vPlate.xy + vec2(-.00076,.00115),0.,1.);
          float flank = textureGrad(mhWallInk,rect.xy + inset*rect.zw,
                                   plateDx*rect.zw,plateDy*rect.zw).g;
          float lip = clamp((record.g-flank)*2.1,0.,1.);
          diffuseColor.rgb *= 1. + reliefWeight * (.19*reliefLight + .46*lip - .67*reliefCut);
          mhHeight += reliefWeight * (.12*reliefLight - .32*reliefCut);
          mhRough += .08 * reliefWeight * reliefCut;`;
}

function mhMountRecordedWalls(zone, ground) {
  const panels = zone.trueScale && MH_RECORDED_WALLS[zone.id];
  const tomb=zone.interiorKind==='tomb';
  if (!panels || (!tomb&&!window.TEMPLE_PHOTOS?.wallPlate) || typeof document === 'undefined') return;
  const mesh = ground.group.getObjectByName('architecture');
  if (!mesh || mesh.geometry.index) return;
  const {uv,hits} = mhWallCoordinates(mesh.geometry,panels,tomb?we.rock:we.ashlar);
  if (!hits.some(Boolean)) return;
  const controller = new AbortController();
  const dispose = ground.dispose, base = mesh.material;
  let material, texture;
  ground.dispose = () => {
    controller.abort();
    texture?.dispose();
    material?.dispose();
    dispose();
  };

  // Decode only one large plate at a time. The cutaway keeps its original
  // material if no image survives or the player has already changed rooms.
  async function mount() {
    const {canvas,rects,draw} = mhWallAtlas(zone.id,panels);
    const keys = new Set(panels.filter((_,i) => hits[i]).map(p => p[0]));
    let loaded = 0;
    for (const key of keys) {
      const url = tomb?mhWestURL(key):window.TEMPLE_PHOTOS.wallPlate(zone.id,key);
      if (!url) continue;
      let image;
      try {
        if (typeof createImageBitmap === 'function' && location.protocol !== 'file:') {
          const response = await fetch(url,{signal:controller.signal});
          if (!response.ok) continue;
          image = await createImageBitmap(await response.blob());
        } else {
          image = new Image();
          image.src = url;
          await image.decode();
        }
        if (controller.signal.aborted) return;
        panels.forEach(([name],i) => { if (key === name && hits[i]) draw(image,i); });
        loaded++;
      } catch (error) {
        if (controller.signal.aborted) return;
        console.warn('Unavailable temple record', key, error);
      } finally {
        image?.close?.();
      }
    }
    if (controller.signal.aborted || !loaded) return;
    texture = new fi(canvas);
    texture.colorSpace = Et;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    mesh.geometry.setAttribute('wallPlate',new zt(uv,3));
    material = base.clone();
    material.name = 'recorded-temple-reliefs';
    material.onBeforeCompile = shader => {
      base.onBeforeCompile(shader);
      shader.uniforms.mhWallInk = {value:texture};
      shader.uniforms.mhWallRects = {value:rects};
      shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
        attribute vec3 wallPlate;
        varying vec3 vPlate;`).replace('#include <begin_vertex>', `#include <begin_vertex>
        vPlate = wallPlate;`);
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        uniform highp sampler2D mhWallInk;
        uniform vec4 mhWallRects[${panels.length}];
        varying vec3 vPlate;`).replace('#include <roughnessmap_fragment>', `
        vec2 plateDx = dFdx(vPlate.xy), plateDy = dFdy(vPlate.xy);
        ${mhHallLight(zone.id)}
        if (vPlate.z > .5) {
          vec4 rect = mhWallRects[int(vPlate.z+.5)-1];
          vec2 edge = min(vPlate.xy,1.-vPlate.xy);
          float cover = smoothstep(0.,.005,min(edge.x,edge.y));
          vec2 st = rect.xy + clamp(vPlate.xy,0.,1.) * rect.zw;
          vec3 record = textureGrad(mhWallInk, st, plateDx*rect.zw, plateDy*rect.zw).rgb;
          ${mhWallFinish(zone.id)}
        }
        #include <roughnessmap_fragment>`);
    };
    material.customProgramCacheKey = () => base.customProgramCacheKey()+'-wall-plates-'+zone.id;
    mesh.material = material;
  }
  mount().catch(error => console.warn('Could not mount recorded wall reliefs', error));
}

// A reference link from the existing camp journal. It never spawns a door,
// enters a new zone or changes the session's historical discoveries.
function mhWestJournal(zone,ground){
  const reader={v13_thebes_west:'min',kv2_rameses_iv:'kv2',kv6_rameses_ix:'kv6',giza_sphinx:'dream',giza_plateau:'dream',dendera_temple:'dendera',dendera_hall:'dendera',
    karnak_amun:'karnak',karnak_hypostyle:'karnak',temple_karnak_khonsu:'khonsu',
    luxor_temple:'luxor',luxor_colonnade:'luxor',edfu_temple:'edfu',edfu_court:'edfu',
    temple_philae_isis:'philae',philae_isis_cella:'philae',philae_isis:'philae',
    esna_temple:'esna',esna_hypostyle:'esna',komombo_temple:'komombo',komombo_halls:'komombo',
    temple_narmouthis:'narmouthis',siwa_oracle:'siwa',antinoe_temple:'antinoe',antinoe_court:'antinoe',
    gebelein_hathor:'gebelein',gebelein_shrine:'gebelein',temple_medinet_habu:'amun/2'}[zone.id];
  const view={v13_thebes_west:'tt69',kings_valley:'kv2',kv2_rameses_iv:'kv2',
    kv6_rameses_ix:'kv6',temple_medinet_habu:'amunsouth'}[zone.id];
  if((!view&&!reader)||typeof document==='undefined')return;
  const note=document.getElementById?.('zoneHistoricalHint');
  if(!note)return;
  const link=document.createElement('a'), details=note.closest('details');
  const reading=reader?document.createElement('a'):null;
  const dyad=view==='amunsouth'?document.createElement('a'):null;
  const sanctuary=dyad?document.createElement('a'):null;
  const loaf=dyad?document.createElement('a'):null;
  const vestibule=dyad?document.createElement('a'):null;
  const cloth=dyad?document.createElement('a'):null;
  const waterRite=dyad?document.createElement('a'):null;
  const granite=dyad?document.createElement('a'):null;
  const naosWall=dyad?document.createElement('a'):null;
  const northWall=dyad?document.createElement('a'):null;
  const natron=dyad?document.createElement('a'):null;
  const seated=dyad?document.createElement('a'):null;
  const inside=dyad?document.createElement('a'):null;
  const nakht=zone.id==='v13_thebes_west'?document.createElement('a'):null;
  const rekh=nakht?document.createElement('a'):null;
  const offering=nakht?document.createElement('a'):null;
  const barks=nakht?document.createElement('a'):null;
  function label(){
    const en=(typeof I18N!=='undefined'&&I18N.lang?I18N.lang():document.documentElement.lang)==='en';
    if(reading){
      reading.href='./inscriptions.html'+(en?'?lang=en':'')+'#'+reader;
      reading.textContent=reader==='amun/2'?(en?'Compare the two titularies of Ramesses III ↗':'ラムセス3世の南北の王号を見比べる ↗'):
        en?'Inspect the source images · zoom ↗':'碑文の写真・図版を拡大 ↗';
    }
    if(!view)return;
    link.href='./landscape.html'+(en?'?lang=en':'')+'#'+view;
    if(nakht){
      barks.href='./landscape.html'+(en?'?lang=en':'')+'#habubarks';
      barks.textContent=en?'Medinet Habu · Five barks in the Sokar procession ↗':'メディネト・ハブのソカル祭の五艘の聖舟を見る ↗';
      offering.href='./landscape.html'+(en?'?lang=en':'')+'#habuoffer';
      offering.textContent=en?'Medinet Habu · Offering and royal names ↗':'メディネト・ハブの奉献図と王名を見る ↗';
      rekh.href='./landscape.html'+(en?'?lang=en':'')+'#tt100section';
      rekh.textContent=en?'Rekhmire · Passage and workshops, TT100 ↗':'レクミラ墓 TT100 の長廊と工房図を見る ↗';
      nakht.href='./landscape.html'+(en?'?lang=en':'')+'#tt52banquet';
      nakht.textContent=en?'Nakht · Banquet, farming and ceiling, TT52 ↗':'ナクト墓 TT52 の宴会図・農耕図と天井を見る ↗';
    }
    if(dyad){
      loaf.href='./landscape.html'+(en?'?lang=en':'')+'#amunloaf';
      loaf.textContent=en?'Vestibule · Bread, incense and water ↗':'前室東壁の白パンと献香・灌水を見る ↗';
      vestibule.href='./landscape.html'+(en?'?lang=en':'')+'#amunvestibule';
      vestibule.textContent=en?'Vestibule · Compare both faces of the door ↗':'前室の門を両面から見る ↗';
      cloth.href='./landscape.html'+(en?'?lang=en':'')+'#amuncloth';
      cloth.textContent=en?'Naos chamber · Clothing Amun and the recut offering table ↗':'ナオス室東壁・着衣と供物台への改刻を見る ↗';
      waterRite.href='./landscape.html'+(en?'?lang=en':'')+'#amunwater';
      waterRite.textContent=en?'Naos chamber · Two purification rites ↗':'ナオス室北壁・二つの浄めを見る ↗';
      granite.href='./landscape.html'+(en?'?lang=en':'')+'#amungranite';
      granite.textContent=en?'Naos chamber · Granite shrine and west reliefs ↗':'ナオス室西壁・花崗岩の祠と奉献図を見る ↗';
      naosWall.href='./landscape.html'+(en?'?lang=en':'')+'#amunreturn';
      naosWall.textContent=en?'Naos chamber · Milk offering and return doorway ↗':'ナオス室南壁・乳の奉献と聖所への門を見る ↗';
      northWall.href='./landscape.html'+(en?'?lang=en':'')+'#amunincense';
      northWall.textContent=en?'Sanctuary north wall · Offerings and naos doorway ↗':'聖所北壁・供物台とナオス室への門を見る ↗';
      natron.href='./landscape.html'+(en?'?lang=en':'')+'#amunnatron';
      natron.textContent=en?'Sanctuary south wall · Natron offerings ↗':'聖所南壁・ナトロンの奉献と改刻を見る ↗';
      seated.href='./landscape.html'+(en?'?lang=en':'')+'#amunseated';
      seated.textContent=en?'Sanctuary west wall · Two images of Amun ↗':'聖所西壁・背中合わせのアメン坐像を見る ↗';
      inside.href='./landscape.html'+(en?'?lang=en':'')+'#amunsanctuary';
      inside.textContent=en?'Inside the sanctuary · The erased king ↗':'聖所から見た東壁・削られた王の姿 ↗';
      sanctuary.href='./landscape.html'+(en?'?lang=en':'')+'#amunwest';
      sanctuary.textContent=en?'West wall · Amun gives life to the king ↗':'二体像室西壁・アメンの授命図と聖所の門 ↗';
      dyad.href='./landscape.html'+(en?'?lang=en':'')+'#amundyad';
      dyad.textContent=en?'Inner sanctuaries · Door to the Dyad Chamber ↗':'六奥室・二体像室の門を拡大 ↗';
      link.textContent=en?'Small Temple of Amun · East doorway reliefs ↗':'アメン小神殿の東入口の浮彫を見る ↗';
      return;
    }
    link.textContent=en?'Theban west bank · wall paintings and reliefs ↗':'テーベ西岸の壁画と浮彫を見る ↗';
  }
  link.target='_blank';link.rel='noopener';
  link.style.cssText='display:inline-block;padding:.55em 0;color:inherit;text-decoration:underline';
  label();
  details?.addEventListener('toggle',label);
  if(reading){
    reading.target='_blank';reading.rel='noopener';reading.style.cssText=link.style.cssText+';display:block';
    note.after(reading);
  }
  if(dyad){
    loaf.target='_blank';loaf.rel='noopener';loaf.style.cssText=link.style.cssText+';display:block';
    note.after(loaf);
    vestibule.target='_blank';vestibule.rel='noopener';vestibule.style.cssText=link.style.cssText+';display:block';
    note.after(vestibule);
    cloth.target='_blank';cloth.rel='noopener';cloth.style.cssText=link.style.cssText+';display:block';
    note.after(cloth);
    waterRite.target='_blank';waterRite.rel='noopener';waterRite.style.cssText=link.style.cssText+';display:block';
    note.after(waterRite);
    granite.target='_blank';granite.rel='noopener';granite.style.cssText=link.style.cssText+';display:block';
    note.after(granite);
    naosWall.target='_blank';naosWall.rel='noopener';naosWall.style.cssText=link.style.cssText+';display:block';
    note.after(naosWall);
    northWall.target='_blank';northWall.rel='noopener';northWall.style.cssText=link.style.cssText+';display:block';
    note.after(northWall);
    natron.target='_blank';natron.rel='noopener';natron.style.cssText=link.style.cssText+';display:block';
    note.after(natron);
    seated.target='_blank';seated.rel='noopener';seated.style.cssText=link.style.cssText+';display:block';
    note.after(seated);
    inside.target='_blank';inside.rel='noopener';inside.style.cssText=link.style.cssText+';display:block';
    note.after(inside);
    sanctuary.target='_blank';sanctuary.rel='noopener';sanctuary.style.cssText=link.style.cssText+';display:block';
    note.after(sanctuary);
    dyad.target='_blank';dyad.rel='noopener';dyad.style.cssText=link.style.cssText+';display:block';
    note.after(dyad);
  }
  if(view)note.after(link);
  if(nakht){
    for(const a of [nakht,rekh,offering,barks]){
      a.target='_blank';a.rel='noopener';
      a.style.cssText=link.style.cssText+';display:block';
    }
    link.after(nakht,rekh,offering,barks);
  }
  const dispose=ground.dispose;
  ground.dispose=()=>{
    details?.removeEventListener('toggle',label);
    loaf?.remove();vestibule?.remove();cloth?.remove();waterRite?.remove();granite?.remove();naosWall?.remove();northWall?.remove();natron?.remove();seated?.remove();inside?.remove();sanctuary?.remove();dyad?.remove();reading?.remove();link.remove();nakht?.remove();rekh?.remove();offering?.remove();barks?.remove();
    dispose();
  };
}

// Central portal seen from the east, south at left. ISACP 1, pls. 156, 159.
// Stay just ahead of the stone joints in amun_portal.js. The study uses
// the same aspect ratio, without the field's compressed surroundings.
function mhAmunJamb(key,x,bottom,z){
  const half=.286, top=bottom+half*5;
  return {opt:{key},corners:[[x-half,bottom,z],[x+half,bottom,z],
    [x+half,top,z],[x-half,top,z]]};
}

// ISACP 1, pls. 150–158, 248. Fold the two flanks back onto solid wall
// cells to leave the existing approach and the central portal unobstructed.
function mhAmunWing(key,x,y,z,fieldPier=false){
  return {opt:{key,fieldPier},corners:[[x,y,z],[x+2.1,y,z],[x+2.1,y+2.52,z],[x,y+2.52,z]]};
}

// Profile in drawing coordinates, from the masking wall towards the door.
// Repeat the UV at each return. Only the architectural members project:
// the depths are illustrative, not a survey of relief heights.
function mhAmunWingSurface(geometry,[x,y,z],north,fieldPier=false){
  const pos=[],uv=[], rows=[];
  function row(v,post,bay=post,onPier=true){
    const mask=(v===0||v===720)&&!post?0:.18;
    const depths=[0,mask,mask,bay,bay,post,post,bay,bay,0];
    // In play the existing front shaft at (10,5) would hide the
    // embrace. Seat the register on that shaft, below its abacus.
    if(fieldPier&&v>=176&&v<=606&&onPier)depths[5]=depths[6]=.774;
    rows.push([0,0,120,120,320,320,440,440,600,600].map((u,i)=>
      [north?600-u:u,v,depths[i]]));
  }
  row(0,0);
  for(let i=0;i<=6;i++)row(i*15,.052+.125*(1-i/6)**2);
  for(let i=0;i<=6;i++)row(90+3*i,.064+.029*Math.sin(i*Math.PI/6));
  row(108,.064);
  row(176,.064,.064,false);
  row(176,.064,.006);
  row(338,.064,.016);
  row(341,.064,.009);
  row(344,.064,.018);
  row(476,.064,.026);
  for(let i=0;i<=6;i++)row(476+34*i/6,.064,.064+.042*Math.sin(i*Math.PI/6));
  row(606,.064);
  row(606,.052,.052,false);
  row(720,.052);
  row(720,0);
  function triangle(a,b,c){
    // A change in depth need not run across the entire register.
    if(a.every((k,i)=>k===b[i])||b.every((k,i)=>k===c[i])||a.every((k,i)=>k===c[i]))return;
    for(const [u,v,d] of north?[c,b,a]:[a,b,c]){
      pos.push(x+u*.0035,y+(720-v)*.0035,z+d);
      uv.push(u/600,1-v/720);
    }
  }
  for(let j=1;j<rows.length;j++){
    const top=rows[j-1],bottom=rows[j];
    for(let i=1;i<top.length;i++){
      if(top[i][0]===top[i-1][0]&&top[i][1]===bottom[i][1])continue;
      triangle(bottom[i-1],bottom[i],top[i]);
      triangle(bottom[i-1],top[i],top[i-1]);
    }
  }
  geometry.setAttribute('position',new pt(pos,3));
  geometry.setAttribute('uv',new pt(uv,2));
}

// OIP 136 pls. 3, 14–15. The 1.06 m opening is expanded in play to
// preserve both walkable cells. In the study the lower dado follows pl. 3.
function mhDyadDoor(field){
  const cx=field?7.5:0, w=field?1.78:1.15, z=field?4.53:0, h=field?2.49:3.89;
  return {opt:{key:'amundyad',field},corners:[[cx-w,0,z],[cx+w,0,z],[cx+w,h,z],[cx-w,h,z]]};
}

// OIP 136 pl. 4 west elevation. One continuous atlas for the two scenes
// and the recessed passage, with the White Crown on the viewer's left.
function mhDyadWest(field){
  const cx=field?7.5:0,w=field?2:520/240,h=field?2.52:1110/240,z=field?2.53:0;
  return {opt:{key:'amunwest',field},corners:[[cx-w,0,z],[cx+w,0,z],[cx+w,h,z],[cx-w,h,z]]};
}

// Looking east from the sanctuary, north is to the viewer's left.
// Plate 5 and pls. 30–33. Keep the actual field opening on cells 7 and 8.
function mhSanctuaryEast(field){
  const cx=field?7.5:0,w=field?-2:1.82,h=field?2.52:3.32,z=field?1.47:0;
  return {opt:{key:'amunsanctuary',field},corners:[[cx-w,0,z],[cx+w,0,z],[cx+w,h,z],[cx-w,h,z]]};
}

// OIP 136, pls. 40–41. Main register only, south at left. In the field
// the relief sits against row 0, across the aisle from the east doorway.
function mhSanctuaryWest(field){
  const x=field?7.5:0, w=field?4:3.64, z=field?.53:0;
  const y=field?.43:0, top=y+w*380/744;
  return {opt:{key:'amunseated',field},corners:[
    [x-w/2,y,z],[x+w/2,y,z],[x+w/2,top,z],[x-w/2,top,z]]};
}

// OIP 136, pls. 5, 35 and 37. Facing south, east (+z) is at left.
// Fit both scenes between the returns without stretching the figures.
function mhSanctuarySouth(field){
  const w=field?.94:3.5, y=field?1.05:0, top=y+w*528/960;
  const pt=(u,v)=>field?[5.53,v,1-u]:[u,v,0];
  return {opt:{key:'amunnatron',field},corners:[
    pt(-w/2,y),pt(w/2,y),pt(w/2,top),pt(-w/2,top)]};
}

// The walk renderer cuts back side walls. Close the south return on the
// existing blocked cell, reusing blank stone between the two scenes.
function mhSouthSurface(geo,panel){
  const [a,b,,d]=panel.corners, pos=[], uv=[];
  function strip(lo,hi,u,v,w,h){
    for(const [y,z,s,t] of [[lo,a[2],u,v],[lo,b[2],w,v],[hi,b[2],w,h],
                            [lo,a[2],u,v],[hi,b[2],w,h],[hi,a[2],u,h]]){
      pos.push(a[0],y,z);
      uv.push(s,t);
    }
  }
  for(let i=0;i<3;i++){
    strip(i*a[1]/3,(i+1)*a[1]/3,.485,.72,.55,.81);
  }
  strip(a[1],d[1],0,0,1,1);
  strip(d[1],2.52,.485,.72,.55,.81);
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

// Room P, looking west. OIP 136, pls. 6, 49, 111–112, 142.
// Hölscher, OIP 41 fig. 15: 1.38 × 1.08 m, height 2.15 + .46 m.
// 500 drawing units per metre. Only depth is compressed
// within the one-cell walk bay. The front stays behind the player.
function mhGraniteNaos(field){
  const x=field?12.5:0,z=field?.53:0,h=field?2.52:3.6,w=h*.45;
  return {opt:{key:'amungranite',field},corners:[
    [x-w,0,z],[x+w,0,z],[x+w,h,z],[x-w,h,z]]};
}

// Single atlas, west wall at left, granite at right. The CPU ray caster
// needs a single rectangle, so composite the elevation at load time.
function mhGraniteElevation(ctx,image){
  const {width,height}=ctx.canvas;
  ctx.save();
  ctx.scale(width/1350,height/1500);
  const sx=image.width/2100,sy=image.height/1500;
  ctx.drawImage(image,0,0,1350*sx,image.height,0,0,1350,1500);
  ctx.beginPath();
  for(const [u,v] of [[330,1500],[330,480],[325,480],[325,425],[648,195],
                      [702,195],[1025,425],[1025,480],[1020,480],[1020,1500]])ctx.lineTo(u,v);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(image,1050*sx,0,1050*sx,image.height,0,0,1050,1500);
  ctx.restore();
}

function mhGraniteSurface(geo,panel){
  const [a,b,,d]=panel.corners,field=panel.opt.field,pos=[],uv=[];
  const depth=field?.145:1.296;
  // Positive z projects toward the visitor. The cavity has its own
  // reveals, soffit, sill and back. No image or door is inferred inside.
  function vertex([u,v,z,s=u+1050,t=v]){
    pos.push(a[0]+(b[0]-a[0])*u/1350,d[1]*(1-v/1500),a[2]+depth*z);
    uv.push(s/2100,1-t/1500);
  }
  function quad(...p){
    for(const i of [0,1,2,0,2,3])vertex(p[i]);
  }
  function face(l,r,t,h,z){
    quad([l,h,z],[r,h,z],[r,t,z],[l,t,z]);
  }
  quad([0,1500,0,0],[1350,1500,0,1349],[1350,0,0,1349],[0,0,0,0]);
  if(field){
    // The walk renderer cuts away the blocked row at the corners.
    for(const [l,r] of [[-497,0],[1350,1847]]){
      quad([l,1500,0,12],[r,1500,0,300],[r,0,0,300,1090],[l,0,0,12,1090]);
    }
  }
  face(330,1020,480,570,1);
  face(330,530,570,1400,1);
  face(820,1020,570,1400,1);
  face(330,1020,1400,1500,1);
  // Rebate from .58 to .52 m. The inner recess is .56 m deep.
  const lip=1-.09/1.08,back=lip-.56/1.08;
  face(530,545,570,1400,lip);
  face(805,820,570,1400,lip);
  face(545,805,570,1400,back);
  quad([545,1400,lip],[545,1400,back,1855],[545,570,back,1855],[545,570,lip]);
  quad([805,1400,back,1595],[805,1400,lip],[805,570,lip],[805,570,back,1595]);
  quad([530,1400,1],[530,1400,lip,1590],[530,570,lip,1590],[530,570,1]);
  quad([820,1400,lip,1860],[820,1400,1],[820,570,1],[820,570,lip,1860]);
  quad([530,570,back,1598,835],[820,570,back,1852,835],[820,570,1],[530,570,1]);
  quad([530,1400,1],[820,1400,1],[820,1400,back,1852,1130],[530,1400,back,1598,1130]);
  // Raised outer torus mouldings. Reuse unpainted stone on the sides.
  for(const x of [359,991]){
    const rim=[[-15,1],[-11,1.018],[0,1.03],[11,1.018],[15,1]];
    for(let i=1;i<rim.length;i++){
      const [l,z]=rim[i-1],[r,w]=rim[i];
      quad([x+l,1400,z],[x+r,1400,w],[x+r,486,w],[x+l,486,z]);
    }
  }
  for(const side of [-1,1]){
    const edge=675+345*side,eave=675+350*side,ridge=675+27*side;
    const outside=(...points)=>quad(...(side===1?points:points.reverse()));
    // Run the grain along the height, using the dark strip above the roof.
    outside([edge,1500,1,2090,185],[edge,1500,0,2090,5],
            [edge,480,0,1360,5],[edge,480,1,1360,185]);
    outside([eave,480,1.012],[eave,480,.01,1400],[eave,425,.01,1400],[eave,425,1.012]);
    outside([eave,425,1.012],[eave,425,.01,1400],[ridge,195,.01,1400],[ridge,195,1.012]);
  }
  face(325,1025,425,480,1.012);
  quad([325,425,1.012],[1025,425,1.012],[702,195,1.012],[648,195,1.012]);
  quad([648,195,1.012],[702,195,1.012],[702,195,.01],[648,195,.01]);
  quad([325,480,.01],[1025,480,.01],[1025,480,1.012],[325,480,1.012]);
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

// O north and P south (OIP 136 pls. 5–6). Preserve the blocked cell
// between the two bays. The doorway is at the east on both elevations.
function mhNaosDoor(field,fromP){
  const w=field?.94:3.53, top=field?1.89:w*1160/1260;
  const point=(u,v)=>field?(fromP?[10.53,v,1-u]:[9.47,v,1+u]):[u,v,0];
  return {opt:{key:fromP?'amunreturn':'amunincense',field},corners:[
    point(-w/2,0),point(w/2,0),point(w/2,top),point(-w/2,top)]};
}

function mhNaosDoorSurface(geo,panel){
  const fromP=panel.opt.key==='amunreturn';
  const [a,b,,d]=panel.corners, field=panel.opt.field, depth=field?.06:.22;
  const pos=[],uv=[];
  // In the narrow walk grid extend only the dado below the register.
  function vertex(u,v,recess,s=u,t=v){
    const y=!field?d[1]*(1-v/1160):v<=820?d[1]-v*.00118:
      (d[1]-820*.00118)*(1160-v)/340;
    if(field)pos.push(a[0]+(fromP?-recess:recess),y,a[2]+(b[2]-a[2])*u/1260);
    else pos.push(a[0]+(b[0]-a[0])*u/1260,y,-recess);
    uv.push(s/1260,1-t/1160);
  }
  function quad(...points){
    for(const i of [0,1,2,0,2,3])vertex(...points[i]);
  }
  function face(l,r,t,h,z=0){
    quad([l,h,z],[r,h,z],[r,t,z],[l,t,z]);
  }
  const l=fromP?130:800,r=l+330;
  face(0,1260,0,330);
  for(const [t,h] of [[330,820],[820,1160]]){
    face(0,l,t,h);
    face(r,1260,t,h);
    face(l,r,t,h,depth);
    quad([l,h,0],[l,h,depth,l-28],[l,t,depth,l-28],[l,t,0]);
    quad([r,h,depth,r+28],[r,h,0],[r,t,0],[r,t,depth,r+28]);
  }
  quad([l,330,depth,l,306],[r,330,depth,r,306],[r,330,0],[l,330,0]);
  if(field){
    // Continue the bare stone above the relief, sampling away from the door.
    const start=fromP?660:0;
    quad([0,0,0,start,1130],[1260,0,0,start+600,1130],
         [1260,-.63/.00118,0,start+600,850],[0,-.63/.00118,0,start,850]);
  }
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

function mhDyadSurface(geo,panel){
  const [a,b,,d]=panel.corners, pos=[], uv=[];
  const sanctuary=panel.opt.key==='amunsanctuary';
  const west=sanctuary||panel.opt.key==='amunwest';
  const reverse=sanctuary&&panel.opt.field;
  const [left,,z]=a, width=b[0]-left, height=d[1];
  // Parameterize both frames on the same grid, but use different
  // measured image coordinates and clear widths on either side of L.
  const jamb=panel.opt.field?width/2-Math.sign(width):width*(sanctuary?370/1040:west?400/1040:140/520);
  const innerU=u=>u<=140?u*370/140:u>=380?1040-(520-u)*370/140:370+(u-140)*1.25;
  const innerV=v=>v<=268?v*290/268:290+(v-268)*820/612;
  const across=u=>u<=140?u*400/140:u>=380?1040-(520-u)*400/140:u+260;
  const down=v=>v<=268?v*485/268:485+(v-268)*625/612;
  const x=u=>left+(u<=140?u*jamb/140:u>=380?width-(520-u)*jamb/140:
    jamb+(width-2*jamb)*(u-140)/240);
  function quad(A,B,C,D,reveal=false){
    for(const [u,v,p] of [A,B,C,A,C,D]){
      const y=sanctuary&&!reverse?innerV(v)/1110:west?down(v)/1110:v/880;
      pos.push(x(u),height*(1-y),reverse?z-p:z+p);
      // Keep bilinear samples on the stone at the edge of the cutout.
      const sampleU=u===140?137:u===380?383:Math.max(1,Math.min(519,u));
      const sampleV=v===268?265:v;
      // On the returns sample bare stone below the painted registers.
      // A single column of pixels would drag the jamb lettering into streaks.
      if(sanctuary&&reveal){
        const depth=p<0?1:0;
        if(reveal==='soffit')uv.push((25+u-140)/1040,1-(824+depth*84)/1110);
        else uv.push(((u===140?80:840)+depth*55)/1040,1-(810+(v-268)*.46)/1110);
      }else if(sanctuary)uv.push(innerU(sampleU)/1040,1-innerV(sampleV)/1110);
      else uv.push(west?across(sampleU)/1040:sampleU/520,1-(west?down(sampleV)/1110:sampleV/880));
    }
  }
  // Carved frame stands proud of the masonry. Return into the opening on
  // both sides and below the soffit. Do not bridge the opening with a face.
  const strips=sanctuary?[0,113,115,117,119,140,380,401,403,405,407,520]:
    west?[0,98,101,104,109,140,380,411,416,419,422,520]:
    [0,14,20,28,34,140,380,486,492,500,506,520];
  const profile=[0,0,.015,.048,.061,.061,.061,.061,.048,.015,0,0];
  const rows=[0,40,50,60,70,268,517,650,880];
  function point(i,v){
    return [strips[i],v,Math.min(profile[i],Math.max(0,(v-40)*.0021))];
  }
  for(let i=1;i<strips.length;i++){
    for(let j=1;j<rows.length;j++){
      const t=rows[j-1],v=rows[j];
      if(t>=268&&strips[i]===380)continue;
      quad(point(i-1,v),point(i,v),point(i,t),point(i-1,t));
    }
  }
  // Meet the existing outer reveals at z=1.56 without overlapping them.
  const back=reverse?-.09:panel.opt.field?-.97:-.35;
  quad([140,880,.061],[140,880,back],[140,268,back],[140,268,.061],'side');
  quad([380,880,back],[380,880,.061],[380,268,.061],[380,268,back],'side');
  quad([140,268,back],[380,268,back],[380,268,.061],[140,268,.061],'soffit');
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

// Room P, north wall. At the right of the walk bay +Z is east
// (plate 53). Keep the water and frieze together above the dado.
function mhPurification(field){
  const point=(u,v)=>field?[14.47,.94+v*.705,.53+u*.94]:[(u-.5)*4.24,v*3.18,0];
  return {opt:{key:'amunwater',field},corners:[
    point(0,0),point(1,0),point(1,1),point(0,1)]};
}

// OIP 136 pl. 51. Facing east, north is left. In the survey the scenes
// touch. On the grid only the two blind bays can carry a wall.
function mhClothing(field){
  const x=field?12.5:0,w=field?-3.94:3.36,z=field?1.47:0;
  const lo=field?.86:0,h=field?.94*1000/560:3;
  const pt=(u,v)=>[x+w*(u-.5),lo+h*v,z];
  return {opt:{key:'amuncloth',field},corners:[pt(0,0),pt(1,0),pt(1,1),pt(0,1)]};
}

// One draw call. Recess two horizontal bed joints on both stone faces.
// No triangles across x=12,13 or over the existing evidence marker.
function mhClothingSurface(geo,panel){
  const [a,b,,d]=panel.corners, field=panel.opt.field, pos=[],uv=[];
  const beds=[[0,0],[.325,0],[.329,1],[.333,0],[.621,0],[.625,1],[.629,0],[1,0]];
  for(let i=0;i<2;i++){
    const w=field?-.94:(b[0]-a[0])/2;
    const start=i?b[0]-w:a[0];
    function vertex(u,[v,depth],base=false){
      pos.push(start+w*u,base?0:a[1]+(d[1]-a[1])*v,a[2]+depth*(field?.004:-.009));
      uv.push((i+u)/2,base?.044:v);
    }
    for(let k=field?0:1;k<beds.length;k++){
      for(const [u,top] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
        vertex(u,beds[Math.max(0,k-1+top)],!k&&!top);
      }
    }
  }
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

// L south / N north. OIP 136 pls. 57, 59. The field grid has a solid
// separator at (5,3). Keep each recess in front of the cutaway wall.
function mhVestibule(field,back){
  const w=field?.94:back?2.14:2.2,h=w*(back?1.28:1.60);
  const at=(u,y)=>field?[back?4.36:5.64,y,3+(back?u:-u)]:[u,y,0];
  return {opt:{key:back?'amunnorthdoor':'amunvestibule',field},corners:[
    at(-w/2,0),at(w/2,0),at(w/2,h),at(-w/2,h)]};
}

function mhVestibuleSurface(geo,panel){
  const back=panel.opt.key==='amunnorthdoor',field=panel.opt.field;
  const [a,b,,d]=panel.corners,pos=[],uv=[];
  const [l,r,t,h]=back?[177,681,270,1280]:[340,750,720,1600];
  const depth=field?.115:.32,bevel=field?.012:.028;
  function point(u,v,z=0,s=u,q=v){
    const y=d[1]*(1-v/h)+(field?.68*Math.min(1,(h-v)/54):0);
    if(field)pos.push(a[0]+(back?z:-z),y,a[2]+(b[2]-a[2])*u/1000);
    else pos.push(a[0]+(b[0]-a[0])*u/1000,y,-z);
    uv.push(s/1000,1-q/h);
  }
  function quad(A,B,C,D){for(const p of [A,B,C,A,C,D])point(...p)}
  function face(x,x2,y,y2,z){quad([x,y2,z],[x2,y2,z],[x2,y,z],[x,y,z])}
  face(0,1000,0,t-8,0);
  for(const [start,end] of [[t-8,h-54],[h-54,h]]){
    face(0,l-8,start,end,0);
    face(r+8,1000,start,end,0);
  }
  // The face towards N has a wider reveal. Use unlettered strips for
  // both returns and the soffit. No conjectural door leaf or beam slots.
  for(const [w,w2,z,z2] of [[8,0,0,bevel],[0,0,bevel,depth]]){
    quad([l-w,h,z,l-9],[l-w2,h,z2,l-23],[l-w2,t-w2,z2,l-23],[l-w,t-w,z,l-9]);
    quad([r+w2,h,z2,r+23],[r+w,h,z,r+9],[r+w,t-w,z,r+9],[r+w2,t-w2,z2,r+23]);
    quad([l-w2,t-w2,z2,l,t-21],[r+w2,t-w2,z2,r,t-21],[r+w,t-w,z,r,t-9],[l-w,t-w,z,l,t-9]);
  }
  face(l,r,t,h,depth);
  if(field){
    // Continue the undecorated stone to meet the existing side walls.
    const top=h*(1-(2.52-.68)/d[1]);
    quad([0,0,0,0,h-49],[1000,0,0,l-10,h-49],[1000,top,0,l-10,h-8],[0,top,0,0,h-8]);
  }
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

// OIP 136 pls. 60–61, 126. Keep both scenes and the central name-ring
// together on the two solid cells south of the walk opening at x=3.
function mhBreadWall(field){
  const width=field?-1.94:3.36, height=Math.abs(width)*13/14;
  const pt=(u,v)=>[(field?1.5:0)+width*(u-.5),(field?.65:0)+height*v,field?3.47:0];
  return {opt:{key:'amunloaf',field},corners:[pt(0,0),pt(1,0),pt(1,1),pt(0,1)]};
}

// A shallow seam at each bed, broader and almost flush at the plaster fill.
function mhBreadSurface(geo,panel){
  const [a,b,,d]=panel.corners, field=panel.opt.field, pos=[],uv=[];
  const rows=[[520,0],[365,0],[360,.25],[355,0],[172,0],[169,1],[166,0],[0,0]];
  function vertex(u,[y,depth],base){
    const v=1-y/520;
    pos.push(a[0]+(b[0]-a[0])*u,base?0:a[1]+(d[1]-a[1])*v,a[2]+depth*(field?.005:-.009));
    uv.push(u,base?.014:v);
  }
  for(let k=field?0:1;k<rows.length;k++){
    for(const [u,top] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      vertex(u,rows[Math.max(0,k-1+top)],!k&&!top);
    }
  }
  geo.setAttribute('position',new pt(pos,3));
  geo.setAttribute('uv',new pt(uv,2));
}

function mhTempleInside(zone,ground,quality){
  mhWestJournal(zone,ground);
  if(zone.id==='temple_medinet_habu'){
    // Seventeen panels share a small interior. Bound resident textures
    // on smaller devices without resampling the study views or facsimiles.
    ground.amunLimit=quality==='low'?640:quality==='medium'?1024:1536;
    mhWestImage(mhAmunJamb('amunsouth',6,.90,7.332),ground);
    mhWestImage(mhAmunJamb('amunnorth',10,.90,7.332),ground);
    mhWestImage(mhAmunWing('amunleft',3.54,.025,4.517),ground);
    mhWestImage(mhAmunWing('amunright',9.23,.025,4.517,true),ground);
    mhWestImage(mhDyadDoor(true),ground);
    mhWestImage(mhDyadWest(true),ground);
    mhWestImage(mhSanctuaryEast(true),ground);
    mhWestImage(mhSanctuaryWest(true),ground);
    mhWestImage(mhSanctuarySouth(true),ground);
    mhWestImage(mhNaosDoor(true,false),ground);
    mhWestImage(mhNaosDoor(true,true),ground);
    mhWestImage(mhGraniteNaos(true),ground);
    mhWestImage(mhPurification(true),ground);
    mhWestImage(mhClothing(true),ground);
    for(const back of [false,true])mhWestImage(mhVestibule(true,back),ground);
    mhWestImage(mhBreadWall(true),ground);
  }
  if(zone.indoor&&zone.interiorKind==='tomb')return mhMountRecordedWalls(zone,ground);
  if(!zone.indoor||zone.interiorKind!=='temple')return;
  if(zone.archStyle!=='egypt'&&!zone.templeExpansion&&
    !['temple_kellis','temple_elephantine','temple_narmouthis','alexandria_serapeum_cella'].includes(zone.id))return;
  const a=ground.group.getObjectByName('architecture')?.geometry.attributes;
  if(!a?.color||!a.normal||!a.position||!a.kind)return;
  // Different material numbering in the world batch. Restrict to stone
  // and leave printed surfaces, floor slabs, lamps and timber untouched.
  const c=a.color.array,p=a.position.array,n=a.normal.array,k=a.kind.array;
  for(let j=0;j<k.length;j++){
    if(k[j]!==4)continue;
    const i=j*3, ny=n[i+1];
    if(ny>.78)continue;
    const foot=Math.max(0,1-Math.abs(p[i+1])/.87);
    const shade=(ny<-.55?.78:1)-foot*.18+.029*Math.sin(p[i]*1.5+p[i+2]*.7+p[i+1]*3.1);
    c[i]*=shade+.054*foot;
    c[i+1]*=shade;
    c[i+2]*=shade-.031*foot;
  }
  a.color.needsUpdate=true;
  mhMountRecordedWalls(zone,ground);
}

// Inspection only. The temple definitions are exact copies of the fifteen
// monument-sites.js model literals (checked in test_landscape.cjs) so this
// small page can run without initialising the game world or a save file.

const MH_TEMPLE_VIEWS={
  coptos:{name:'コプトスのミン・イシス神域',custom:'coptos',inspection:true,dims:{L:290,W:330,H:13},stone:'#d1b991',stone2:'#bfa47c',capital:'#d9c39a',zf:3.5},
  elephantine:{name:'エレファンティネのクヌム神殿',custom:'elephantine',inspection:true,dims:{L:120,W:35,H:15},stone:'#d2b88d',stone2:'#b99b72',capital:'#d9c39a',zf:3.5},
  dendera:{name: 'デンデラのハトホル神殿', custom:'dendera', inspection:true, dims:{W:280,L:280,H:18}, reliefs: false, stone: '#d2bb92', stone2: '#bfa47b', capital: '#dcc69f', zf: 3.5,
        hall: {W: 41, D: 25, H: 18, nx: 6, nz: 4, colH: 15, colR: 1.15, kind: 'dendera-hathor', screen: true, screenH: 7.5, roofKiosk: {dx:-10, dz:65, w:9, h:5, baseH:13, hathorPerimeter:true}},
        inner: [{W: 34, D: 20, H: 15}, {W: 34, D: 46, H: 13}]},
  karnak:{name: 'カルナクのアメン大神殿', stone: '#cdb38a', stone2: '#b9996f', capital: '#d6bf96', zf: 3.5, footY: -.04,
        pylon: {w: 113, h: 31.65, hL: 21.7, hR: 31.65, unfinished: true, t: 14.5, gate: 12, gateH: 27.5, doorW: 7.4, doorH: 19.36, batter: 5, ramp: {L: 34, H: 19}},
        court: {L: 82, W: 101, cols: 12, colH: 10, colR: 1, kind: 'bud', back: false},
        hall: {W: 103, D: 52, H: 17, nx: 16, nz: 9, colH: 15, colR: 1.8, kind: 'bud', nave: {w: 8, n: 6, adj: 7, colH: 21, colR: 1.9, H: 24}},
        inner: [{W: 70, D: 30, H: 14}, {W: 46, D: 60, H: 10}],
        ramAvenue: true, taharqoKiosk:true,
        sphinxes: [{dx: -8.3, dz: 4.6}, {dx: 8.3, dz: 4.6}, {dx: -8.3, dz: 8.3}, {dx: 8.3, dz: 8.3}]},
  luxor:{name: 'ルクソール神殿', stone: '#d0b58a', stone2: '#ba9c71', capital: '#d8c198', zf: 3.5,
        pylon: {w: 65, h: 24, t: 12, gate: 8, flags: true}, reliefs: {pylon: 'kadesh', crown: 'blue', swap: true},
        obelisks: [{dx: -10.2, dz: 4.6, h: 25}, {dx: 10.2, dz: 4.6, h: 23}], luxorKings:true, colossi:[-25,-15,-6.5,6.5,15,25].map(dx=>({dx,dz:3.3,h:Math.abs(dx)>7?11:14,standing:Math.abs(dx)>7})),
        court: {L: 57, W: 51, cols: 10, rows: 2, colH: 11, colR: .9, kind: 'bud', back: true},
        colonnade: {L: 52, n: 7, colH: 16, colR: 1.7, gap: 10},
        inner: [{W: 52, D: 45, H: 13}, {W: 36, D: 30, H: 10}]},
  abydos:{custom:'abydos', inspection:true, dims:{W:500,L:365,H:18}, name: 'アビュドスのセティ1世神殿', stone: '#ddd0b3', stone2: '#c9b996', capital: '#e4d8bd', zf: 3.5,
        court: {L: 10, W: 56}, hall: {W: 56, D: 33.5, H: 12}, inner: [{W: 56, D: 20, H: 10}, {W: 56, D: 16, H: 9}]},
  athribis:{name: 'アトリビスのレピト神殿', stone: '#d9cba8', stone2: '#c5b48f', capital: '#e0d2b0', zf: 3.5,
        hall: {W: 36, D: 16, H: 15, nx: 6, nz: 2, colH: 13, colR: 1, kind: 'hathor', screen: true, screenH: 6}, inner: [{W: 45, D: 59, H: 12}]},
  herakleopolis:{name: 'ヘラクレオポリスのヘリシェフ神殿', stone: '#d6c8a6', stone2: '#c2b28e', capital: '#ddcfab', zf: 3.5,
        pylon: {w: 35, h: 13, t: 9, gate: 6}, colossi: [{dx: -6, dz: 3.2, h: 7}, {dx: 6, dz: 3.2, h: 7}],
        court: {L: 18, W: 31, cols: 4, colH: 7, colR: .7, kind: 'bud'}, hall: {W: 33, D: 22, H: 11, nx: 6, nz: 4, colH: 9.5, colR: .8, kind: 'bud'}, inner: [{W: 24, D: 19, H: 9}]},
  gebelein:{name:'ゲベレインの東山・ハトホル神域',custom:'gebelein',inspection:true,dims:{W:277,L:365,H:29},reliefs:false,stone:'#c9b089',stone2:'#b39670',zf:3.5},
  esna:{name: 'エスナのクヌム神殿', esnaFloral:true, stone: '#c7a27e', stone2: '#b08a68', capital: '#d2b38c', zf: 3.5,
        hall: {W: 37, D: 20, H: 15, nx: 6, nz: 4, colH: 11.3, colR: .86, kind: 'open', screen: true, screenH: 6.8}, inner: [{W: 28, D: 30, H: 11}]},
  edfu:{name: 'エドフのホルス神殿', reliefs: false, stone: '#d3ba8f', stone2: '#bea277', capital: '#dcc59c', zf: 3.5,
        enclosure: {W: 54, L: 120, H: 13, stone: true, front: -12, frontWall: false, t: 2.5},
        edfuPylon: true, pylon: {w: 69.745, h: 33.53, t: 11.55, gate: 7.25},
        court: {L: 46.88, W: 42.305, cols: 12, colH: 11, colR: 1, kind: 'edfu-composite', back: false},
        hall: {W: 38, D: 20, H: 16, nx: 6, nz: 3, colH: 13, colR: 1.1, kind: 'open', screen: true, screenH: 6.5},
        inner: [{W: 34, D: 15, H: 13}, {W: 34, D: 40, H: 11}]},
  komombo:{name: 'コム・オンボの二重神殿', custom: 'komombo', dims: {W: 28.5, L: 44}, stone: '#cfb48b', stone2: '#b89b72', capital: '#d9c29a', zf: 3.5, double: 8.7,
        pylon: {w: 50, h: 18, t: 8, gate: 5}, court: {L: 30, W: 40, cols: 4, colH: 8, colR: .9, kind: 'open'},
        hall: {W: 36, D: 14, H: 13, nx: 6, nz: 2, colH: 11, colR: 1, kind: 'open', screen: true, screenH: 5.5},
        inner: [{W: 32, D: 12, H: 11}, {W: 30, D: 26, H: 9}]},
  tebtunis:{name: 'テブトゥニスのソクネブトゥニス神殿', custom:'tebtunis', inspection:true, dims:{W:250,L:350,H:14}, stone: '#d6c3a0', stone2: '#c0aa84', zf: 3.5, mud: '#a58b66',
        enclosure: {W: 60, L: 80, H: 9, front: 0, gate: 14, t: 4}, gateway: {w: 14, h: 10, t: 5},
        court: {L: 22, W: 50, cols: 0, wallH: 0.1}, hall: {W: 16, D: 12, H: 8, nx: 4, nz: 2, colH: 6.5, colR: .6, screen: true, screenH: 3.5}, inner: [{W: 16, D: 22, H: 7}],
        kiosks: [{dz: 2.9, w: 4.8, h: 4.0}, {dz: 8.1, w: 5.2, h: 4.6}]},
  crocodilopolis:{name: 'クロコディロポリスのソベク神域', custom:'crocodilopolis', inspection:true, dims:{W:300,L:320,H:12}, stone: '#d2bc95', stone2: '#bda37c', zf: 3.5, footY: .02, mud:'#9f805e'},
  soknopaiou:{name: 'ディメ／ソクノパイウ・ネソス', custom:'soknopaiou', inspection:true, dims:{W:350,L:660,H:15}, stone:'#d1ba8f', stone2:'#bda276', zf:3.5, footY:.02, mud:'#a18968'},
  antinoe:{name: 'ラメセス2世の神殿（アンティノオポリス）', stone: '#d7c6a4', stone2: '#c1ad87', zf: 3.5, antinoeTerrace:true,
        pylon: {w: 40, h: 14, t: 8, gate: 6}, court: {L: 30, W: 30, cols: 6, colH: 8, colR: .8, kind: 'bud'},
        hall: {W: 28, D: 16, H: 11, nx: 4, nz: 2, colH: 9, colR: .9}, inner: [{W: 22, D: 20, H: 9}]},
  berenike:{name: 'ベレニケのイシス神殿', reliefs: false, stone: '#ddd2bb', stone2: '#c7baa0', capital: '#e3d8c2', zf: 3.5,
        court: {L: 12, W: 24, cols: 0, wallH: 3.5}, hall: {W: 16, D: 9, H: 7, nx: 4, nz: 1, colH: 6, colR: .55}, inner: [{W: 12, D: 12, H: 6}],
        statue: {dx: -8.3, dz: 3.2, h: .71}},
  philae:{name: 'フィラエのイシス神殿', custom: 'philae', dims: {L: 77, W: 40, H: 18.1}, rearAxis:-.109, reliefs: {god: {female: true, dress: true, crown: 'throne', staff: true}}, stone: '#dccaa4', stone2: '#c6b089', capital: '#e2d2ad', zf: 3.5,
        pylon: {w: 45.5, h: 18, t: 9, gate: 6},
        court: {L: 28, W: 38, cols: 8, sides: [1], colH: 7, colR: .8, kind: 'open', wallH: 7, mammisi: {side: -1, W: 14, L: 22, H: 7.5, cols: 5}},
        pylon2: {w: 32, h: 12, t: 7, gate: 5},
        hall: {W: 22, D: 13, H: 10.5, nx: 4, nz: 2, colH: 9, colR: .9, kind: 'open', screen: true, screenH: 4},
        inner: [{W: 20, D: 12, H: 8}, {W: 16, D: 14, H: 7}]},
};

// The first pylon seen from the north. East is the viewer's left.
// Chicago House, 2017–19 field seasons, pp. 11–12. See landscape-3c.md.
function mhLuxorChannels(east){
  // In the coordinate system of the existing relief panel. Mirror the
  // two slots on the other wing, leaving the outer statues clear.
  return (east?[.434,.78]:[.22,.566]).map(c=>[c-.029,c+.029]);
}
function mhLuxorTower(m,x,y,z,w,d,tw,td,h,stone,cap,east){
  const inside=[x,y+h*.5,z], depth=l(.54);
  const pt=(u,v,inset=0,side=1)=>[x+(u-.5)*(w+(tw-w)*v),y+v*h,z+side*(d+(td-d)*v)*.5-inset];
  const face=(a,b,c,d,tint=stone,back=inside)=>m.quad(a,b,c,d,tint,back,U.ashlar);
  const rear=(u,v)=>pt(u,v,0,-1);
  face(rear(0,0),rear(1,0),rear(1,1),rear(0,1));
  for(const u of [0,1])face(rear(u,0),pt(u,0),pt(u,1),rear(u,1));
  face(rear(0,1),rear(1,1),pt(1,1),pt(0,1),cap);
  // Stop at the same height as the openings in the painted panel.
  const top=.02+.92*.9, recess=stone.map(c=>c*.55);
  const panel=(a,b)=>face(pt(a,0),pt(b,0),pt(b,top),pt(a,top));
  let last=0;
  for(const pair of mhLuxorChannels(east)){
    const [a,b]=pair.map(u=>.03+.94*u);
    panel(last,a);
    face(pt(a,0,depth),pt(b,0,depth),pt(b,top,depth),pt(a,top,depth),recess);
    for(const u of [a,b])face(pt(u,0),pt(u,0,depth),pt(u,top,depth),pt(u,top),stone,pt(u+(u===a?-.04:.04),.5,depth/2));
    face(pt(a,top),pt(b,top),pt(b,top,depth),pt(a,top,depth),cap,pt(a,1));
    last=b;
  }
  panel(last,1);
  face(pt(0,top),pt(1,top),pt(1,1),pt(0,1));
}

function mhLuxorKing(mesh,x,floor,z,v) {
  const east=v.dx===-25, west=v.dx===25, red=east||west;
  const cx=x+l(v.dx), cz=z+l(v.dz), height=l(east?12:v.h);
  const base=v.standing?.05:.06, u=(1-base)/(v.standing?23.56:19.56);
  const Y=h=>base+h*u, project=([a,b,c])=>[cx+a*height,floor+b*height,cz+c*height];
  const P=red?{body:Ee('#ac7560'),light:Ee('#c08b73'),dark:Ee('#865849')}:
    {body:Ee('#6b6967'),light:Ee('#888581'),dark:Ee('#4f4e4c')};
  const shape=templeStoneCarver(mesh,true,project,16), S=mhSculptor(mesh,project,16);
  const distant=mesh.templeOverview && (mesh.luxorFocus==null || Math.abs(mesh.luxorFocus-cx)>1);
  const loft=S.loft;
  S.loft=(axis,keys,color,o={})=>{
    // Sparse rings at a distance. Keep the brow transition on the nemes
    // and retain the fine eyelid and mouth samples on the near portrait.
    if(distant)return loft(axis,keys,color,{...o,rough:0,
      rows:Math.max(1,Math.round((o.rows||16)/4)),
      sides:o.angles?20:o.ts?12:Math.max(6,Math.round((o.sides||24)/4)),
      ts:o.ts?.filter((_,j,a)=>j%(o.angles?3:5)===0||j===a.length-1||(!o.angles&&(j===16||j===17))),angles:undefined});
    return loft(axis,keys,color,{...o,sides:Math.ceil((o.sides||24)*.88)});
  };
  const opt={rough:.016*u*height,wear:.1,beard:true,crown:west?'ptahHedjet':'double',
    faceRelief:red?mhFaceRelief:mhLuxorFace};
  // A narrow ledge at the load-bearing surface catches raking light.
  const w=(v.standing?7.2:7.36)*u, d=(east?6.8:v.standing?9:9.4)*u;
  const mid=(east?0:v.standing?.4:.9)*u;
  shape.brick(0,0,mid,w,base*.84,d,P.dark);
  shape.brick(0,base*.84,mid,w-.2*u,base*.16,d-.2*u,P.body);
  if(v.standing){
    shape.brick(0,base,-2*u,3.4*u,17.2*u,1.6*u,P.dark);
    shape.brick(0,base,-.8*u,.9*u,7.2*u,2.4*u,P.dark);
    if(east)mhLuxorCrossed(S,Y,u,P,opt);
    else mhStandingKing(S,Y,u,P,opt);
    return;
  }
  shape.brick(0,base,-.78*u,6.7*u,5.35*u,4.45*u,P.dark);
  shape.brick(0,Y(5.35),-2.75*u,6.7*u,2.6*u,.5*u,P.dark);
  mhSeatedKing(S,S,Y,u,P,{...opt,shape,rightFist:true});
  // Retain the small figure and the existing throne panels. Join the
  // lower hem to the plinth instead of leaving a gap under the figure.
  mhSmallQueen(S,-2.95*u,2.3*u,Y,u,P,opt);
  S.loft('y',[[base,-2.95*u,2.41*u,.42*u,.54*u],[Y(.24),-2.95*u,2.33*u,.4*u,.42*u],
    [Y(.45),-2.95*u,2.3*u,.42*u,.36*u]],P.body,{rows:3,sides:12});
  const a=u*height;
  for(const s of [-1,1])mhReliefFace(mesh,'sematawy',cz-.78*a,floor+Y(.3)*height,
    cx+s*3.36*a,cx+s*3.36*a,4.2*a,4.2*a,4.95*a,{seed:41+s,wear:.4,site:'ルクソール神殿'},
    s,'x',[.03,.03,.97,.97]);
}

// Compare Cincotti, Connor & Sourouzian 2022, fig. 11 left. A fuller
// upper lid and cheek, convex bridge and the dimples at the mouth.
function mhLuxorFace(x,y,k){
  const a=Math.abs(x), b=mhBell, [d,t]=mhFaceRelief(x,y,k);
  const arc=Math.max(0,1-((a-.47)/.31)**2), eyeY=1.3+.08*(a-.47);
  const lid=arc*b(y,eyeY+.133*arc,.052);
  const outline=Math.sqrt(arc)*(b(y,eyeY+.083*arc,.028)+.72*b(y,eyeY-.082*arc,.031));
  const eye=arc*b(y,eyeY,.088);
  const corner=b(a,.353,.066)*b(y,.596,.041);
  const bridge=b(x,0,.126)*b(y,1.144,.202), cheek=b(a,.53,.26)*b(y,.86,.25);
  const fold=b(a,.242+.39*(.86-y),.042)*b(y,.72,.15);
  const relief=.041*lid+.037*eye-.025*outline+.058*bridge+.044*cheek-.04*corner-.016*fold;
  return [d+k*relief,t-k*(.27*outline+.14*corner+.04*fold)];
}

function mhLuxorFist(S,Y,u,P,rough){
  // King's right hand on the thigh. The left hand retains the flat fingers.
  const section=(z,x,y,w,h)=>[z*u,x*u,Y(y),w*u,h*u];
  S.loft('z',[section(.69,-1.94,6.85,.41,.31),section(1.16,-1.79,6.88,.5,.52),
    section(1.88,-1.62,6.85,.61,.57),section(2.11,-1.58,6.82,.53,.5),
    section(2.19,-1.57,6.8,.42,.37)],P.body,{rows:14,sides:24,q:.72,cap1:true,rough,
    relief:(a,t,th)=>{const cut=mhBell(t/u,2.14,.14)*Math.max(0,Math.sin(th))*
      (.5+.5*Math.cos((a/u+1.57)*Math.PI*7));
      return {t:-.046*u*cut,tone:1-.22*cut};}});
  S.loft('z',[section(1.12,-1.42,7.14,.19,.2),section(1.62,-1.18,7.21,.21,.17),
    section(1.99,-1.12,7.07,.14,.14)],P.body,{rows:7,sides:10,cap1:true});
}

// The re-cut eastern monolith has a close-fitting kilt, parallel shins
// and hands laid across the breast. No forward stride or projecting rolls.
function mhLuxorCrossed(S,Y,u,P,opt){
  const zs=-.3*u, rough=opt.rough;
  function part(rows,color,settings){
    S.loft('y',rows.map(([y,x,z,w,d])=>[Y(y),x*u,z*u,w*u,d*u]),color,{rough,...settings});
  }
  for(const s of [-1,1]){
    const x=.92*s;
    mhColossusFoot(S,x*u,s,0,Y(.02),u,P.body,{rough});
    mhColossusLeg(S,x*u,0,Y,u,P.body,{rough});
    part([[.5,x,-.83,.43,.62],[3,x,-.95,.6,.6],[6.7,x,-.91,.74,.64]],P.dark,
      {sides:8,rows:3,q:.48});
  }
  part([[5.98,0,-.06,1.92,1.12],[7.4,0,-.14,2.01,1.21],[9.5,0,-.26,2.1,1.35],
    [10.9,0,-.3,1.73,1.2],[11.35,0,-.3,1.65,1.16]],P.body,
    {rows:18,sides:30,cap0:true,q:.77,relief:(x,t,th)=>{
      const seam=mhBell(x,0,.1*u)*Math.max(0,Math.cos(th));
      return {f:-.044*u*seam,tone:1-.11*seam};}});
  part([[11,0,-.3,1.77,1.23],[11.31,0,-.3,1.7,1.18]],P.dark,{rows:1,sides:28,q:.77});
  const chest=mhColossusTrunk(S,Y(11.3),zs,u,P,{rough});
  mhColossusHead(S,Y(16.45),zs,u,P,opt,chest);
  for(const s of [-1,1]){
    // The proper right forearm passes in front at the crossing.
    const side=(keys,settings)=>part(keys.map(([y,x,...r])=>[y,x*s,...r]),P.body,settings);
    side([[12.05,2.37,.84,.24,.28],[12.43,2.38,.75,.5,.56],
      [14.1,2.45,.14,.53,.66],[15.43,2.34,-.22,.64,.72],[16,2.06,-.27,.48,.54],
      [16.18,1.87,-.3,.21,.32]],{rows:17,sides:16,cap0:true});
    side([[12.03,2.32,.91,.23,.22],[12.38,2.04,1.06,.78,.48],[12.98,1.15,1.36,.86,.51],
      [13.65,.04,1.62-s*.32,.76,.43],[14.13,-.81,1.55,.58,.34],
      [14.65,-1.26,1.28,.4,.24],[14.91,-1.46,1.15,.22,.17]],{rows:19,sides:18,cap1:true});
    for(let j=0;j<4;j++){
      const x=-.86-.18*j, y=14.6-.09*j;
      side([[y-.37,x,1.56,.145,.12],[y,x-.23,1.46,.14,.135],
        [y+.49-.048*j,x-.57,1.12,.086,.092]],{rows:5,sides:8,cap1:true});
    }
  }
}

// Sheikh Abd el-Qurna. Local +z looks out of the cut, y=0 is the court
// floor. Construct in metres, then place the same batches on the west bank.
// Davies (1917) fig. 5 and Hartwig (2013) figs. 1.1–1.7. The talus and
// variable bedding are an interpretation, not a survey of the Roman slope.
function mhQurnaField(add){
  const en=typeof I18N!=='undefined'&&I18N.lang?.()==='en';
  const rx=-l(305),rz=5-l(60);
  add({name:en?'Tomb of Rekhmire · TT100':'レクミラ墓 TT100',x:rx,z:rz,
    view:true,r:l(16),foot:[l(26),l(25)],footY:0,
    build:(m,y)=>mhXf(m,rx,rz,-.13,b=>mhQurnaCourt(b,y,'tt100court'))});
  for(const menna of [false,true]){
    const x=-l(menna?375:310), z=5-l(menna?205:148);
    const name=menna?(en?'Tomb of Menna · TT69':'メンナ墓 TT69'):
      (en?'Tomb of Nakht · TT52':'ナクト墓 TT52');
    add({name,x,z,view:true,r:l(menna?12:8),foot:[l(18),l(18)],footY:0,
      build:(m,y)=>mhXf(m,x,z,menna?-2*Math.PI/3:-Math.PI/4,
        b=>mhQurnaCourt(b,y,menna?'tt69court':'tt52court'))});
  }
}

function mhQurnaCourt(m,base,id){
  // Dimensions in metres. TT100: Davies II, pl. VI. The side cuts diverge
  // towards the valley. Eleven metres is the cleared length, not a boundary.
  const menna=id==='tt69court', rekh=id==='tt100court';
  const [rise,H,door,lintel,width,left,right]=rekh?[1.4,4.65,.64,2.34,9.5,11,11]:
    menna?[3.8,3.36,.52,2.07,5.26,10.15,10.15]:[.85,3.02,.355,1.78,1.89,4.12,2.41];
  const spread=(s,z)=>rekh?(s<0?.34:.24)*z:0;
  const rock=Ee('#c6a477'), marl=Ee('#b7946d'), dust=Ee('#d5b786'), pale=Ee('#e2c99f');
  const brick=Ee('#96816a'), shade=Ee('#3b2c20'), dark=Ee('#190f0b');
  const pos=([x,y,z])=>[l(x),base+l(y+rise),l(z)];
  const tint=(c,f)=>c.map(v=>v*f);
  const quad=(a,b,c,d,col,inside,mat=U.bedrock)=>
    m.quad(pos(a),pos(b),pos(c),pos(d),col,pos(inside),mat);
  function block(x,y,z,w,h,d,col,mat=U.bedrock){
    m.box(l(x),base+l(y+rise),l(z),l(w),l(d),l(h),col,mat);
  }
  // Uneven, undercut ledges behind the court. Keep the doorway a real
  // recess and let the lateral cuts die out at different distances.
  const lip=x=>H+.11*Math.sin(2.7*x)+.056*Math.cos(6*x)-(menna?.9*Math.max(0,x/width)**2:0);
  const seam=[0,.14,.2,.31,.44,.49,.66,.7,.78,.9,1];
  function scarp(edge,inside,count,floor=0){
    const grid=[];
    for(let j=0;j<=count;j++){
      const [x,h,z]=edge(j/count);
      grid.push(seam.map((a,k)=>{
        const f=j&&j<count&&a<1 ? 1:0;
        const y=h*(a+f*a*(1-a)*(.05*Math.sin(7*a+x+z)+.037*(Jt(j,k)-.5)));
        const off=f*(.018+.058*Jt(j+11,k+3)+.029*(k%3===1));
        return [x-inside[0]*off,y+floor,z-inside[2]*off];
      }));
    }
    for(let j=1;j<grid.length;j++)for(let k=1;k<seam.length;k++){
      const a=grid[j-1],b=grid[j], p=a[k];
      const tone=(.86+.23*Jt(j+2,k+9))*(k===1?.78:k%3===2?.9:1);
      quad(a[k-1],b[k-1],b[k],a[k],tint(k%3?rock:dust,tone),
        [p[0]+inside[0],p[1],p[2]+inside[2]]);
    }
    return grid.map(row=>row[row.length-1]);
  }
  const level=menna?.86:0, edge=left+1.4;
  // Connect a single weathered slope to all three lips of the excavation.
  // Reuse boundary vertices, including the abrupt termination of the right cut.
  const back=[], wings=[];
  function join(row,next){
    for(let j=1;j<row.length;j++){
      const a=row[j-1],b=row[j], sag=.91+.07*Math.sin(a[0]*1.2+a[2])+.07*Jt(j,17);
      quad(a,b,next[j],next[j-1],tint(dust,sag),[a[0],a[1]-8,a[2]],U.rubble);
    }
  }
  for(const s of [-1,1]){
    const end=s<0?left:right, X=s*width, fin=menna?level:s<0?.18:.76;
    const face=scarp(f=>{
      const x=s*(door+f*(width-door));return [x,lip(x),0];
    },[0,0,-1],rekh?23:menna?18:11);
    const outer=X+s*spread(s,end);
    const rim=scarp(f=>[X+s*spread(s,end*f),lip(X)*(1-f)+fin*f,end*f],[s,0,0],menna?21:18);
    const corner=[outer,level,edge];
    quad(rim.at(-1),[outer,0,end],[outer,0,edge],corner,marl,[outer+s,0,end]);
    rim.push(corner);
    let row=rim;
    const shoulder=[corner];
    for(const d of [.16,.41,.78,1.25,1.9,2.9,4.4,6.4,9,12,16]){
      const u=Math.min(1,d/2), drop=Math.max(0,(d-5)/11)**1.6;
      const next=rim.map(([x,y,z],i)=>{
        const top=y+u*(.27+.26*Math.sin(d*.75+z*.63)+.34*(Jt(i+13,d*100)-.45));
        return [x+s*d,top*(1-drop)-(rise+1.4)*drop,z];
      });
      join(row,next);row=next;shoulder.push(next.at(-1));face.push(next[0]);
    }
    wings.push(shoulder);
    back.push(face);
  }
  const lint=scarp(f=>{const x=(2*f-1)*door;return [x,lip(x)-lintel,0]},[0,0,-1],4,lintel);
  const crest=[...back[0].reverse(),...lint.slice(1,-1),...back[1]];
  let row=crest;
  for(const d of [.35,.76,1.25,2,3,4.15,5.4,7,9.2,12,15,19,24]){
    const fall=Math.max(0,(d-11)/13)**1.3;
    const next=crest.map(([x,y],i)=>{
      const f=Math.min(1,d*.4), cut=Math.max(0,(Math.abs(x)-width-5)/11);
      const h=y+(1-cut)*(.32*d+f*(.71*Math.cos(x*.55+d*.42)+.5*Jt(i,d*100)));
      return [x,h*(1-fall)-(rise+1.4)*fall,-d];
    });
    join(row,next);row=next;
  }
  const throat=rekh?1.94:menna?1.56:1.2;
  for(const s of [-1,1]){
    const x=s*door, backX=menna||rekh?x:x-.19;
    quad([x,0,0],[backX,0,-throat],[backX,lintel,-throat],[x,lintel,0],shade,[2*x,0,0]);
  }
  if(rekh){
    // The mouth opens into a cross hall. Only model the start of the
    // axial passage here, without textures or a new playable exit.
    const span=21.59, depth=2.33, high=3.3, rear=throat+depth;
    const half=.54, soffit=2.4, middle=-throat-depth/2;
    block(0,-.16,middle,span,.16,depth,Ee('#886c50'),U.rubble);
    m.under(0,base+l(rise+high),l(middle),l(span),l(depth),shade,U.bedrock);
    for(const s of [-1,1]){
      const edge=s*span/2;
      quad([edge,0,-throat],[edge,0,-rear],[edge,high,-rear],[edge,high,-throat],shade,[2*edge,1,0]);
      block(s*(span/2+half)/2,0,-rear-.05,span/2-half,high,.1,Ee('#705139'),17);
      block(s*(span/2+door)/2,0,-throat+.04,span/2-door,high,.08,shade);
      block(s*(half+.06),0,-rear-1.3,.12,soffit,2.6,shade);
    }
    block(0,soffit,-rear-.05,half*2,high-soffit,.1,shade);
    block(0,-.16,-rear-1.3,half*2,.16,2.6,shade);
    m.under(0,base+l(rise+soffit),-l(rear+1.3),l(half*2),l(2.6),shade,U.bedrock);
    block(0,0,-rear-2.6,half*2,soffit,.04,dark,U.dark);
    // Feather the light from the existing court floor into the recessed entry.
    for(let i=0;i<14;i++){
      const f=i/14, z=-throat*f;
      block(0,.002,z-throat/28,door*2,.002,throat/14,tint(dust,1-.63*f),U.rubble);
    }
  }else if(menna)block(0,0,-throat,door*2,lintel,.04,dark,U.dark);
  if(menna||rekh){
    m.under(0,base+l(rise+lintel),-l(throat/2),l(door*2),l(throat),shade,U.bedrock);
  }else{
    mhNakhtWest(m,base+l(rise),false);
    const side=(s,f,y)=>[s*door-.19*f,y,-throat*f];
    quad(side(-1,0,lintel),side(1,0,lintel),side(1,1,lintel),side(-1,1,lintel),shade,[0,2,0]);
    quad(side(-1,1,lintel),side(1,1,lintel),side(1,1,2.02),side(-1,1,2.02),shade,[0,2,0]);
    for(let i=0;i<16;i++){
      const a=i/16,b=(i+1)/16;
      quad(side(-1,a,.003),side(1,a,.003),side(1,b,.003),side(-1,b,.003),
        tint(dust,.24+.76*(1-a)**2),[0,-1,0],U.rubble);
    }
  }
  block(0,-.19,(left-throat)/2,width*2,.19,left+throat,dust,U.rubble);
  // No modern retaining wall or stone ramp. The outer lips rise above
  // Menna's sunken floor, then fall away toward the river plain.
  block(0,-rise-1,left/2,width*2,rise+.89,left,rock,U.rubble);
  if(rekh){
    // Continue the tread under both flaring cuts. Shallow, irregular
    // fans of rock flour stop short of the passage and conceal the seams.
    for(const s of [-1,1]){
      const x=s*width, outer=x+s*spread(s,left);
      m.tri(pos([x,0,0]),pos([x,0,left]),pos([outer,0,left]),dust,pos([x,-1,0]),U.rubble);
      quad([x,0,left],[outer,0,left],[outer,0,edge],[x,0,edge],dust,[x,-1,left],U.rubble);
      for(const lateral of [false,true]){
        let last;
        for(let j=0;j<=32;j++){
          const f=j/32, z=lateral?left*f:0, a=lateral?width+spread(s,z):1.1+f*(width-1.1);
          const k=lateral?3+f*6:f*3;
          const h=(lateral?1-f:f)*(.29+.13*Math.sin(4*k)+.09*Jt(j,s+3));
          const toe=h*3.1+.06, dx=lateral?s*toe:0, dz=lateral?0:toe;
          const line=[[s*a,h,z],[s*a-dx*.36,h*.52,z+dz*.36],[s*a-dx,-.006,z+dz]];
          if(last)for(let i=0;i<2;i++){
            quad(last[i],line[i],line[i+1],last[i+1],tint(i?dust:marl,.91+.09*Jt(j,i)),[s*a,-2,z],U.rubble);
          }
          last=line;
        }
      }
    }
  }else if(menna){
    for(const s of [-1,1]){
      block(s*(width+.66)/2,0,left-2,width-.66,level,4,dust,U.rubble);
      for(let j=0;j<2;j++)for(let k=0;k<5;k++){
        block(s*(.82+k*.32),level+j*.098,left-.18,.314,.096,.28,brick);
      }
    }
    // Only the tread and riser are exposed. Vary the joints a little
    // across each row without leaving gaps down to the underlying floor.
    for(let j=0;j<12;j++){
      const z=left-4+j/3, y=level*(j+1)/12;
      const joint=k=>(k-2)*.33+(k>0&&k<4?.028*(Jt(k,j)-.5):0);
      for(let k=0;k<4;k++){
        const a=joint(k), b=joint(k+1), c=tint(brick,.86+.21*Jt(k,j+5));
        quad([a,y,z],[b,y,z],[b,y,z+1/3],[a,y,z+1/3],c,[a,0,z]);
        quad([a,y,z],[b,y,z],[b,y-level/12,z],[a,y-level/12,z],tint(c,.72),[a,y,z+.1]);
        quad([a,y+.001,z],[b,y+.001,z],[b,y+.001,z+.023],[a,y+.001,z+.023],
          tint(c,.71),[a,0,z]);
      }
    }
    // A remnant of grey mud brick and the plastered infill of the first
    // entrance. There is only one open passage.
    for(let j=0;j<10;j++)for(let i=0;i<5-Math.floor(j/4);i++){
      block(-width+.18+i*.32+(j%2)*.12,j*.098,.19,.315,.095,.14,tint(brick,.9+.18*Jt(i,j)));
    }
    block(2.22,0,.106,1.04,1.96,.065,marl,17);
    // Frayed border between chipped marl and remaining plaster.
    function border(j){
      const x=.54+j*.082;
      const y=.94+.26*Math.sin(2*x)+.17*Math.cos(6*x)+.31*(Jt(j,31)-.5);
      const top=2.27+.08*Math.cos(3*x)+.07*Math.sin(7*x)+.12*(Jt(j,7)-.5);
      return [[x,y,.146],[x,top,.146]];
    }
    for(let j=0;j<56;j++){
      const [a,b]=border(j),[c,d]=border(j+1);
      quad(a,c,d,b,pale,[a[0],1,0],17);
    }
    for(let i=0;i<65;i++){
      const x=1.73+.97*Jt(i,6), y=1.94*Jt(i,10), a=.014+.034*Jt(i,20);
      m.tri(pos([x-a,y,.141]),pos([x+a,y,.141]),pos([x,y+a,.141]),pale,null,U.bedrock);
    }
    block(0,lintel,.061,1.51,.26,.18,pale,17);
  }else{
    // Davies found only a lower left sandstone jamb fragment.
    block(-door-.13,0,.1,.26,.81,.23,Ee('#b68a54'));
    block(-door-.15,.81,.097,.22,.065,.216,Ee('#c19d67'));
  }
  block(0,-rise-1,left+.7,width*2,rise+1+level,1.4,dust,U.rubble);
  const toe=[...wings[0].reverse(),...Array.from({length:15},(_,i)=>[((i+1)/8-1)*(width+spread(i<7?-1:1,left)),level,edge]),...wings[1]];
  row=toe;
  for(const f of [.12,.25,.45,.7,1]){
    const next=toe.map(([x,y,z],i)=>[x,y*(1-f)-f*(rise+1)+f*(1-f)*.7*Jt(i,41),z+f*(menna?11:7)]);
    join(row,next);row=next;
  }
  // Angular spalls collect against the edges, leaving a bare approach.
  for(let i=0;i<(menna?244:196);i++){
    const s=i%2?1:-1, z=.05+(s<0?left:right)*(menna?.59:.94)*Jt(i,41);
    const x=s*(width+spread(s,z)-.075-(width*.69)*Jt(i,55)**3), a=.02+.165*Jt(i,65)**3;
    const ring=[[x-a,-.006,z-a*.43],[x+a*.7,-.006,z-a],[x+a,-.006,z+a*.48],[x-a*.68,-.006,z+a]];
    const peak=pos([x+a*.22,a*(.24+Jt(i,25)*.6),z-a*.14]);
    for(let k=0;k<4;k++)m.tri(pos(ring[k]),peak,pos(ring[(k+1)%4]),i%3?rock:pale,null,U.bedrock);
  }
  return {height:l(H+rise)};
}

// TT52, looking in from the court. The south end is on the left.
// Use the same rear plane and opening in the field and in the cutaway.
// x is measured from the inner end of the slanting entrance passage.
function mhNakhtWest(m,base=0,section=true){
  const south=-2.52, north=2.11, high=2.02;
  const rear=x=>.046*x; // room depth 1.635 m south, 1.42 m north
  const p=(x,y,z)=>[l(x-(section?0:.19)),base+l(y),l(z-(section?0:2.718))];
  const face=(a,b,c,d,color,inside,mat=17)=>m.quad(p(...a),p(...b),p(...c),p(...d),color,p(...inside),mat);
  const finish=Ee(section?'#d5c09d':'#886849'), floor=Ee(section?'#b49a74':'#654c36');
  const stone=Ee(section?'#a98260':'#503624'), deep=Ee('#251910');
  const wall=(x,y,d=0)=>[x,y,rear(x)+d];
  // Plastered rock edges, no freestanding door frame. The visible inner
  // splay is a shaded stop, not an entry to a newly accessible room.
  const head=1.73;
  const edge=(s,i)=>s*(.36+.018*Math.sin(i*1.4+s)+.012*Jt(i+3,s+5))-.085;
  for(const s of [-1,1]){
    const end=s<0?south:north, front=1.518;
    face(wall(end,0),wall(end,high),[end,high,front],[end,0,front],stone,[end+s,1,1]);
    face([0,0,front],[end,0,front],wall(end,0),wall(0,0),floor,[0,-1,0],U.rubble);
    if(!section){
      face([0,high,front],[end,high,front],wall(end,high),wall(0,high),deep,[0,3,0]);
      face([s*.355,0,front],[end,0,front],[end,high,front],[s*.355,high,front],stone,[0,1,2]);
    }
    const at=(i,d=0)=>wall(edge(s,i),head*i/12,d);
    for(let i=0;i<12;i++){
      const y=i*head/12, t=(i+1)*head/12;
      face(wall(end,y),at(i),at(i+1),wall(end,t),finish,[0,1,-1]);
      face(at(i),at(i+1),at(i+1,-.68),at(i,-.68),stone,[s,1,-.35]);
    }
    face(wall(end,head),at(12),wall(edge(s,12),high),wall(end,high),finish,[0,1,-1]);
    if(s===1){
      const other=edge(-1,12);
      face(wall(other,head),at(12),wall(edge(s,12),high),wall(other,high),finish,[0,1,-1]);
      face(wall(other,head),at(12),at(12,-.68),wall(other,head,-.68),deep,[0,2,0]);
    }
  }
  face(wall(-.56,0),wall(.4,0),wall(.4,0,-.68),wall(-.56,0,-.68),stone,[0,-1,0]);
  face(wall(-.56,0,-.68),wall(.4,0,-.68),wall(.4,head,-.68),wall(-.56,head,-.68),deep,[0,1,-2],U.dark);
  if(section){
    const corner=(x,y)=>p(...wall(x,y,.004));
    mhRelief(m,'thebes',[corner(-2.44,.54),corner(-.63,.54),
      corner(-.63,1.84),corner(-2.44,1.84)],{key:'tt52banquet'});
  }else{
    // Only the lower colour bands are legible in the dark from the court.
    for(const [y,h,tone] of [[.54,.025,'#46322b'],[.622,.048,'#733c28'],[.68,.016,'#3b302b']]){
      face(wall(-2.44,y,.004),wall(-.63,y,.004),wall(-.63,y+h,.004),wall(-2.44,y+h,.004),Ee(tone),[0,1,-1]);
    }
  }
}

// Section through the transverse hall, seen from the inner chamber looking
// out. The conventional north is on the viewer's left. The cut removes
// the opposite wall so that a whole register can be studied at once.
function mhNakhtHall(m){
  const p=(...v)=>v.map(l);
  const finish=Ee('#d8c4a4'), stone=Ee('#ab8864'), dusk=Ee('#8a6a4e');
  const north=-2.11, south=2.52, half=.34, high=2.02;
  const box=(x,y,z,w,h,d,tone,mat=17)=>m.box(l(x),l(y),l(z),l(w),l(d),l(h),tone,mat);
  function plate(key,lo,hi,top,height){
    mhRelief(m,'thebes',[p(lo,top-height,.003),p(hi,top-height,.003),
      p(hi,top,.003),p(lo,top,.003)],{key});
  }
  // Different widths and painted heights on either side of the doorway.
  for(const [a,b] of [[north,-half],[half,south]]){
    box((a+b)/2,0,-.12,b-a,high,.24,finish);
    box((a+b)/2,0,.004,b-a,.055,.012,dusk);
  }
  plate('tt52',.355,2.505,2,1.59);
  plate('tt52north',-2.08,-.373,2,1.20);
  // The skew is in plan. The rock passage leads toward the exterior,
  // with no new through-route or modern barrier.
  for(const side of [-half,half]){
    const a=side-.19;
    m.quad(p(side,0,-.24),p(a,0,-1.2),p(a,1.77,-1.2),p(side,1.77,-.24),
      stone,p(side*2,0,-.5),17);
  }
  box(0,1.77,-.12,2*half,high-1.77,.24,finish);
  m.under(0,l(1.77),-l(.12),l(.68),l(.24),stone,17);
  m.quad(p(-half,1.77,-.24),p(half,1.77,-.24),p(.15,1.77,-1.2),
    p(-.53,1.77,-1.2),dusk,p(0,2,-.7),17);
  box(.2,-.12,.12,5.1,.12,3.6,Ee('#bfa37d'),U.rubble);
  // Unillustrated returns show the depth of the hall. The original side
  // walls carried paintings too. Never repeat the east wall on them.
  for(const x of [north,south]){
    const z=x<0?1.42:1.635;
    m.quad(p(x,0,0),p(x,0,z),p(x,high,z),p(x,high,0),stone,p(2*x,1,0),17);
  }
  box(-.19,-.12,-2.4,3.1,3,.08,Ee('#e8dabe'),17);
  box(-.19,-.09,-1.93,2,.095,1.28,Ee('#d6b480'),U.rubble);
  for(let i=0;i<46;i++){
    const x=Jt(i,3)-.84,z=-1.94+.57*Jt(i,22),a=.024+.07*Jt(i,8);
    m.frustum(l(x),0,l(z),l(a),l(a*.77),l(a*.32),l(a*.18),l(a*.48),stone,U.rubble,finish);
  }
  box(-.19,0,-1.05,1,.045,.24,stone,U.bedrock);
  // Only the north bay is documented by this copy. The D field abuts
  // the entrance wall. The reverse x order gives the ceiling a downward normal.
  m.under(l(-1.225),l(high),l(.71),l(1.77),l(1.42),finish,17);
  mhRelief(m,'thebes',[p(-.374,2.016,1.38),p(-2.084,2.016,1.38),
    p(-2.084,2.016,.018),p(-.374,2.016,.018)],{key:'tt52ceiling'});
  const roof=x=>p(x,high-.08*Math.sin(1.18*(x+half)),1.42+.075*(x+half));
  for(let j=0;j<8;j++){
    const x=-half+(south+half)*j/8, next=-half+(south+half)*(j+1)/8;
    m.quad(p(x,high,0),p(next,high,0),roof(next),roof(x),finish,p(0,2.5,1),17);
  }
}

// Theban west bank. Study plates have their own source windows, read left
// to right as seen by the visitor. Never reflect the hieroglyphs.
const MH_THEBES={
  ld68:{ld:68,crop:[126/1517,132/2004,1275/1517,1540/2004]},
  amunsouth:{},amunnorth:{},amunleft:{},amunright:{},amundyad:{},amunwest:{},amunsanctuary:{},amunseated:{},amunnatron:{},amunincense:{},amunreturn:{},amungranite:{},amunbackwall:{},amunwater:{},amuncloth:{},amunvestibule:{},amunnorthdoor:{},amunloaf:{},
  habu:{crop:[182/2157,199/1630,1784/2157,1189/1630],ld:211},
  habubarks:{}, // East wall, south of the doorway, OIP 51 pl. 226
  habulotus:{}, // South wall, OIP 51 pls. 224–225
  habumarch:{}, // South wall, OIP 51 pl. 223
  habuhenu:{}, // South wall, OIP 51 pls. 221 and 222
  habukhnum:{}, // South wall, OIP 51 pls. 218 B and 220
  habusokar:{}, // South wall, OIP 51 pls. 218 A and 219
  habustandards:{}, // Last group on the north wall (OIP 51 pl. 203 A)
  habulibation:{ld:212,crop:[45/1706,116/2206,1598/1706,992/2206]}, // LD III 212a
  habubirds:{ld:212,crop:[36/1706,1122/2206,1598/1706,988/2206]}, // LD III 212b
  habuancestors:{ld:213,crop:[185/2183,151/1678,1805/2183,968/1678]}, // LD III 213a
  habubull:{}, // Ant. II, pl. 11, middle strip after the offering
  habuoffer:{}, // Ant. II, pl. 11, start of second strip
  habumin:{}, // Description de l’Égypte, Ant. II, pl. 11, first strip
  habuyear8:{ink:true}, // OIP 8, plate 46, cropped to the ancient frame
  ramesseum:{ink:true},
  kv2:{ink:true},
  kv6:{ink:true},
  qv66:{crop:[.016,.029,.963,.944]},
  tt52banquet:{crop:[.012,.032,.909,.798]}, // Met 15.5.19d, j–k
  tt52:{crop:[.050,.046,.911,.906]},
  tt52north:{crop:[.018,.038,.962,.941]},
  tt52ceiling:{crop:[.033,.037,.938,.913]},
  // Nina de Garis Davies, Met 30.4.77 and 30.4.89. Exclude mount and inventory number.
  tt100cast:{crop:[.012,.027,.971,.946]}, // Met 33.8.5
  tt100:{crop:[.034,.047,.928,.903]},
  tt100water:{crop:[.046,.066,.911,.856]},
  tt69:{crop:[.027,.036,.953,.934]}
};

// Min's procession, OIP 51 pl. 201. The king faces east here, so the
// nomen comes first at left. Coordinates refer to the unlettered engraving.
function mhHabuProcession(ctx){
  ctx.save();
  ctx.scale(ctx.canvas.width/1556,ctx.canvas.height/610);
  ctx.fillStyle='#8e8e8e';
  // The upper row breaks earlier. Stop before the queen, shown
  // in full in 203 A. Only the unlettered ruled field is resampled.
  const k=ctx.canvas.width/1556;
  ctx.drawImage(ctx.canvas,1210*k,0,235*k,309*k,1210,0,346,309);
  // Mask the modern index numbers, not signs from the wall.
  for(const [x,y] of [[171,17],[171,221],[565,28],[943,143],[1235,433],[1493,331]])
    ctx.fillRect(x,y,18,12);
  // Preserve the blank frames of the engraving. Consult OIP 51 pl. 201 for signs.
  ctx.restore();
}

function mhWestURL(id){
  const ld=MH_THEBES[id]?.ld;
  if(ld)return './assets/inscriptions/ld-iii-'+ld+'.jpg';
  return './assets/thebes/'+id+'.webp';
}

// First court, north portico. Murnane, United with Eternity, p. 21;
// OIP 66 pl. 32 A. Local +z faces the palace. Only the study needs
// a fine sampling of the facial relief on the central pier.
function mhHabuKing(m,t,z,P,close){
  const u=l(7.43)/23.56, Y=h=>t+l(1.46)+h*u;
  const S=mhSculptor(m,([a,b,c])=>[l(13.95)-c,b,z+a],U.ashlar);
  const {body,light,dark}=P;
  const reduced={loft(axis,keys,c,o={}){
    if(close&&o.angles)return S.loft(axis,keys,c,o);
    // Retain the sharp brow transition even at field scale.
    const ts=o.ts?.filter((_,j,a)=>j%(o.angles?3:4)===0||j===a.length-1||(!o.angles&&j===17));
    S.loft(axis,keys,c,{...o,rough:0,ts,angles:o.angles?.filter((_,j)=>j%3===0),
      rows:Math.min(close?14:7,keys.length),sides:axis==='y'?(close?18:10):6});
  }};
  mhLuxorCrossed(reduced,Y,u,P,{rough:0,wear:.2,beard:true,crown:'atef',
    faceRelief:(x,y,k)=>{
      const [d,shade]=mhFaceRelief(x,y,k);
      return [d,Math.max(.49,1-1.65*(1-shade))];
    }});

  function part(rows,c=body,sides=6,q=.86){
    S.loft('y',rows.map(([y,x,d,w,r])=>[Y(y),x*u,d*u,w*u,r*u]),c,
      {ts:rows.map(r=>Y(r[0])),sides,q,cap0:true,cap1:true});
  }
  // Rings normal to the profile in the frontal plane. Keep the hook
  // continuous as it turns back down towards the shoulder.
  function shaft(path,r,c){
    const grid=path.map(([x,y,d],j)=>{
      const a=path[Math.max(0,j-1)],b=path[Math.min(path.length-1,j+1)];
      const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
      return Array.from({length:6},(_,i)=>{
        const v=r*Math.cos(i*Math.PI/3);
        return [(x-v*Math.sin(angle))*u,Y(y+v*Math.cos(angle)),(d+r*Math.sin(i*Math.PI/3))*u];
      });
    });
    const [x,y,d]=path[1];
    S.skin(grid,c,{inside:[x*u,Y(y),d*u],cap0:true,cap1:true});
  }
  // Plumes and lateral horns, without conjectural hieroglyphs.
  part([[19,0,-.18,1.02,1],[19.56,0,-.22,1.04,1],[21.5,0,-.32,.7,.8],
    [22.45,0,-.36,.41,.55],[22.98,0,-.36,.52,.54],[23.43,0,-.36,.25,.3]],body,12);
  for(const s of [-1,1]){
    part([[19.49,.98*s,-.21,.23,.23],[20.5,1.14*s,-.27,.35,.35],
      [21.9,1.23*s,-.34,.39,.29],[22.63,1.15*s,-.38,.33,.24],
      [23.03,.88*s,-.4,.19,.14],[23.07,.63*s,-.4,.05,.07]],light,8);
    shaft([[.22*s,19.36,.78],[.94*s,19.46,.62],[1.46*s,19.8,.37],
      [1.93*s,19.75,.25],[2.25*s,19.97,.16],[2.39*s,20.26,.09]],.135,dark);
    // Small, unnamed figures flanking the legs on the same plinth.
    const x=2.82*s;
    for(const k of [-1,1]){
      const a=x+k*.205;
      part([[0,a,.12,.2,.52],[.26,a,-.08,.19,.34],[.6,a,-.19,.13,.2],
        [1.43,a,-.2,.2,.22],[2.28,a,-.22,.18,.22]],body);
      shaft([[x+k*.44,3.85,-.22],[x+k*.58,3.63,-.17],
        [x+k*.57,2.96,-.14],[x+k*.46,2.32,.04]],.134,body);
    }
    part([[s<0?1.96:.42,x,-.2,.5,.36],[2.57,x,-.23,.48,.36],
      [3.02,x,-.26,.35,.29],[3.67,x,-.26,.53,.39],
      [3.87,x,-.27,.48,.3],[4.1,x,-.25,.2,.2]],body,8);
    part([[3.97,x,-.04,.17,.2],[4.25,x,-.1,.33,.41],
      [4.64,x,-.15,.36,.39],[4.92,x,-.19,.17,.21]],light,8);
    part([[s<0?4.33:3.81,x,-.42,.41,.29],[4.6,x,-.34,.44,.39],
      [4.88,x,-.21,.35,.34],[5.03,x,-.21,.16,.19]],dark,8);
  }
  shaft([[.96,13.94,1.61],[1.4,14.69,1.25],[1.91,15.8,.94],
    [2.14,16.29,.72],[2.41,16.45,.59],[2.67,16.39,.5],
    [2.79,16.16,.46],[2.74,15.83,.49]],.145,dark);
  shaft([[-.92,13.92,1.62],[-1.42,14.69,1.24],[-2.28,16.51,.58]],.14,dark);
  for(let i=0;i<3;i++)shaft([[-2.27,16.45,.58],[-2.5-.21*i,15.93,.57],
    [-2.58-.24*i,15.07,.69],[-2.61-.25*i,14.47,.81]],.095,light);
}

// Use the actual battered plane, including the inset at the *bottom*
// of the picture. A constant horizontal scale keeps the copies undistorted.
// Medinet Habu II court. Local d runs west from the back of the pylon,
// x north. OIP 8 fig. 1, OIP 54 pp. 8–9, pls. 17 B, 20 A–B.
// Restore the middle north column predating the later church.
function mhHabuSecondCourt(m,t,rear,depth,stone,shade,cap,slope){
  const near=m.templeOverview, z=d=>-l(rear+d);
  const block=(x,y,d,w,h,len,color=stone)=>
    m.box(l(x),t+l(y),z(d),l(w),l(len),l(h),color,U.ashlar,cap);
  const shelf=27.5, roof=9.6, xs=[2.85,7.4,11.9,16.25];
  // Side openings and a rear wall framing the central hall entrance.
  for(const s of [-1,1]){
    const door=s>0?32.5:14.5, opening=s>0?1.18:1.65, h=s>0?2.92:3.1;
    const a=door-opening/2,b=door+opening/2,base=s>0?1.2:0;
    // Meet the receding inner face of the pylon above pavement level.
    const overlap=11.2*slope;
    block(s*21,0,(a-overlap)/2,2,11.2,a+overlap,shade);
    block(s*21,0,(b+depth)/2,2,11.2,depth-b,shade);
    block(s*21,h+base,door,2,11.2-h-base,opening,shade);
    if(base)block(s*21,0,door,2,base,opening);
    block(s*11.6,0,depth-.5,20.8,11.2,1,shade);
    block(s*2.63,1.2,depth-1.18,1.25,7.1,.4);
    block(s*18.1,roof,16,3.8,1.6,22);
    block(s*16.25,roof,16,2.24,1.25,22,shade);
  }
  // Anchor the Min cycle to the NE return (OIP 51 pls. 196, 203).
  // Allow for the batter at mid-register. Retain the three measured spans.
  // Read eastwards (+z) from inside. OIP 51 pls. 196–199.
  const wall=(d,y)=>[l(20),t+l(y),z(d)];
  const lo=5.88,hi=9.2;
  const incenseEnd=4.58-slope*(lo+hi)/2;
  const shrineEnd=incenseEnd+7.48,eastEnd=shrineEnd+3.8,westEnd=eastEnd+13.85;
  mhRelief(m,'thebes',[wall(westEnd,lo),wall(eastEnd,lo),
    wall(eastEnd,hi),wall(westEnd,hi)],{key:'habumin'});
  // OIP 51 pl. 200 abuts pl. 197. The king turns back towards the god.
  mhRelief(m,'thebes',[wall(eastEnd,lo),wall(shrineEnd,lo),
    wall(shrineEnd,hi),wall(eastEnd,hi)],{key:'habuoffer'});
  // From the screen bearers through the censing priest (OIP 51 pl. 201).
  mhRelief(m,'thebes',[wall(shrineEnd,lo),wall(incenseEnd,lo),
    wall(incenseEnd,hi),wall(shrineEnd,hi)],{key:'habubull'});
  // North panel ends at the last bird standard. Read south (-x) on
  // the east wall. Both surfaces share the exact battered corner.
  const east=(x,y)=>[l(x),t+l(y),z(-slope*y)];
  mhRelief(m,'thebes',[wall(incenseEnd,lo),east(20,lo),
    east(20,hi),wall(incenseEnd,hi)],{key:'habustandards'});
  // OIP 51 pls. 203 B, 205 and 207. Share the joints and keep the
  // shrine clear of the gate even at the top of the tapered tower.
  const strip=(key,a,b)=>mhRelief(m,'thebes',
    [east(a,lo),east(b,lo),east(b,hi),east(a,hi)],{key});
  // Separate excerpts, not a seamless edition. Allocate equal scale to the
  // three unmirrored crops and preserve the actual slope of the wall.
  const spans=['habuancestors','habubirds','habulibation'];
  const ratios=[1805/968,1598/988,1598/992];
  const size=15.8/ratios.reduce((a,b)=>a+b,0);
  let left=20;
  for(const [j,key] of spans.entries()){
    const right=left-ratios[j]*size;
    strip(key,left,right);
    left=right;
  }
  // Facing the pylon from the court, the barks lead left towards the gate.
  // At y=9.2 its jamb reaches x=-4.1053. Keep the king at the SE corner.
  strip('habubarks',-4.2,-20);
  // The Sokar sequence starts at the west end of the opposite wall.
  // Looking south, west (+d) is to the right. Keep the signs upright.
  const south=(d,y)=>[l(-20),t+l(y),z(d)];
  const shrineEdge=depth-1.05, trayEdge=shrineEdge-3.8;
  // Incense before the three gods continues east from the shared seam.
  const incenseEdge=trayEdge-4.8;
  // The litany and the bark on its sledge form one continuous scene.
  const barkEdge=incenseEdge-7.82;
  // Pl. 223 adjoins 221 on the east. Carry the shoulder pole across a single panel.
  const marchEdge=barkEdge-5.69;
  // Both leaves of pl. 224 share the same baseline. Leave the east corner clear.
  const lotusEdge=marchEdge-11.88;
  mhRelief(m,'thebes',[south(lotusEdge,lo),south(marchEdge,lo),
    south(marchEdge,hi),south(lotusEdge,hi)],{key:'habulotus'});
  mhRelief(m,'thebes',[south(marchEdge,lo),south(barkEdge,lo),
    south(barkEdge,hi),south(marchEdge,hi)],{key:'habumarch'});
  mhRelief(m,'thebes',[south(barkEdge,lo),south(incenseEdge,lo),
    south(incenseEdge,hi),south(barkEdge,hi)],{key:'habuhenu'});
  mhRelief(m,'thebes',[south(incenseEdge,lo),south(trayEdge,lo),
    south(trayEdge,hi),south(incenseEdge,hi)],{key:'habukhnum'});
  mhRelief(m,'thebes',[south(trayEdge,lo),south(shrineEdge,lo),
    south(shrineEdge,hi),south(trayEdge,hi)],{key:'habusokar'});
  block(0,8.3,depth-.7,6.5,2.9,1.36);
  block(0,0,(shelf+depth)/2,40,1.2,depth-shelf,shade);
  block(0,.98,shelf-.085,40,.22,.17,cap);
  // Low stepped incline, quartzite sill and free-standing door jambs.
  const stairs=12;
  for(let i=0;i<stairs;i++)block(0,0,20+(i+.5)*7.5/stairs,3.92,(i+1)*1.2/stairs,7.5/stairs);
  block(0,1.2,28.65,2.74,.08,1.28,Ee('#b78663'));
  for(const s of [-1,1]){
    block(s*1.61,1.2,28.65,.48,2.6,1.28,shade);
    block(s*4.94,0,24.4,3.36,1.12,6.2,shade);
    block(s*4.94,1.12,24.4,3.5,.23,6.25);
    for(let j=1;j<xs.length;j++){
      const x=s*(xs[j-1]+xs[j])/2,w=xs[j]-xs[j-1]-1.98;
      block(x,1.2,28.6,w,2.38,.38);
      block(x,3.58,28.6,w,.24,.62,cap);
    }
  }
  // Smooth casings, bound necks and closed buds, below square abaci.
  function bud(x,d,y){
    const h=roof-y;
    const ring=(a,b,r,R,c)=>m.cylinder(l(x),t+l(y+a),z(d),l(r),l(R),l(b-a),near?16:8,c,0,U.ashlar);
    ring(0,.34,1.37,1.31,shade);
    ring(.34,h-2.54,1.09,.94,stone);
    ring(h-2.54,h-2.23,.99,.99,shade);
    ring(h-2.23,h-1.68,.99,1.16,cap);
    ring(h-1.68,h-.54,1.16,.77,cap);
    if(near)for(let i=0;i<3;i++)ring(h-2.53+i*.10,h-2.47+i*.10,1.018,1.018,stone);
    block(x,roof-.54,d,1.7,.54,1.7);
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)bud(s*16.25,7.7+4*i,0);
    for(const x of xs)bud(s*x,32.5,1.2);
  }
  // Facing ranks of wrapped Osiride figures. Double crowns are one of
  // Hölscher's alternatives. Keep the field silhouette inexpensive.
  for(const west of [false,true]){
    const d=west?28.65:3.1, y=west?1.2:0, facing=west?1:-1;
    block(0,roof,d,34.7,1.25,2.1,shade);
    block(0,roof+1.25,west?(27+depth)/2:2.5,40,.35,west?depth-27:5);
    if(west)block(0,roof,32.5,34.7,1.25,1.95,shade);
    for(const s of [-1,1])for(const offset of xs){
      const x=s*offset;
      block(x,y,d,2,roof-y,2.45);
      // Carry the projecting west plinths to the court pavement.
      if(west)block(x,0,shelf-.865,2.04,1.2,1.73,shade);
      block(x,y,d-facing*.82,2.04,.84,4.12,shade);
      const S=mhSculptor(m,([a,b,c])=>[l(x+facing*a),t+l(y+.84+b),z(d)+facing*l(1.48+c)],U.ashlar);
      const u=(roof-y-.99)/23.6;
      const part=(rows,color=stone,n=near?10:5)=>{
        const keys=rows.map(row=>row.map(v=>v*u));
        S.loft('y',keys,color,{ts:keys.map(r=>r[0]),sides:n,q:.8,cap1:true});
      };
      part([[0,0,.72,1.5,1.92],[.9,0,.67,1.47,1.9],[1.45,0,0,1.34,1.13],
        [6,0,0,1.73,1.25],[9.5,0,0,1.95,1.36],[11.6,0,0,1.76,1.27],
        [14.8,0,0,2.48,1.35],[15.6,0,0,2.34,1.18],[16.3,0,0,.91,.93]]);
      if(!near){
        part([[16,0,0,1,.9],[18,0,.1,1.15,1.25],[20.5,0,0,1.29,1.3],[21,0,0,.99,.97],[23.5,0,0,.39,.43]]);
        continue;
      }
      const detail={loft(axis,keys,c,o){
        S.loft(axis,keys,c,{...o,rows:3,sides:7,ts:o.ts?.filter((_,i,a)=>i%4===0||i===a.length-1),
          angles:o.angles?.filter((_,i)=>i%3===0)});
      }};
      mhColossusHead(detail,16.45*u,0,u,{body:stone,dark:shade},{crown:'double',beard:true,wear:.25});
      for(const k of [-1,1]){
        part([[11.45,2*k,.64,.4,.43],[12,1.95*k,.88,.58,.6],[13,.71*k,1.33,.5,.47],
          [14.1,-.82*k,1.36,.47,.46],[14.67,-1.18*k,1.31,.37,.41]],stone,7);
        part([[11.85,k*1.51,.36,.47,.42],[13.6,k*2.12,.19,.57,.6],[15.16,k*2.07,.08,.55,.64],
          [15.68,k*1.76,.02,.4,.45]],stone,7);
      }
    }
  }
}

function mhWestTemple(m,t,id){
  const model=MH_WEST_TEMPLES[id], habu=id==='habu';
  const {court,pylon,pylon2,hall}=model;
  const rear=pylon.t+court.L+pylon2.t, gap=habu?35.4:22;
  // Recover an open second court from the old continuous roofed mass.
  // Neither the rear extent nor the existing footprint moves.
  const first=m.mhReliefs?.length||0;
  const result=Jy(m,0,t,0,{...model,court:{...court,cols:0},westCourt:gap,
    hall:{...hall,D:hall.D-gap,nz:habu?3:2,nave:habu?null:{...hall.nave,n:2}}});
  // Jy still queues generic cornice paint with reliefs:false. Keep just
  // the documented picture for this temple, without touching earlier sites.
  if(m.mhReliefs)m.mhReliefs.length=first;
  const edge=m.p.length, stone=Ee(model.stone), cap=Ee(model.capital), ochre=Ee(model.stone2);
  const dir=habu?1:-1, x=habu?-9.55:(pylon2.w+pylon2.gate)/4;
  const slope=.13*pylon2.t/pylon2.h, z0=habu?-rear+pylon2.t:-rear;
  const width=habu?10.05:19.6, ratio=habu?1.50:1280/544;
  const low=habu?3.25:2.35, high=low+width/ratio/Math.hypot(1,slope);
  const point=(side,y)=>[l(x+dir*side*width/2),t+l(y),l(z0-dir*y*slope)];
  mhRelief(m,'thebes',[point(-1,low),point(1,low),point(1,high),point(-1,high)],{key:id});
  if(habu){
    // OIP 8 pl. 46: scale 1 m under the facsimile. North tower
    // east face; 38 vertical columns and two lower horizontal lines.
    // Place the cropped plate at its measured aspect on the existing
    // battered face, without spanning the central doorway.
    const w=12.63, bottom=2.7, top=bottom+w*2125/2855/Math.hypot(1,slope);
    const q=(s,y)=>[l(11.2+s*w/2),t+l(y),l(z0-y*slope)];
    mhRelief(m,'thebes',[q(-1,bottom),q(1,bottom),q(1,top),q(-1,top)],{key:'habuyear8'});
  }
  if(habu)mhHabuSecondCourt(m,t,rear,gap,stone,ochre,cap,slope);
  else for(const s of [-1,1]){
    m.box(l(s*(pylon2.w/2-1)),t,-l(rear+gap/2),l(2),l(gap),l(9.6),ochre,U.ashlar,cap);
  }
  m.box(0,t-.06,-l(rear+gap/2),l(pylon2.w),l(gap),.065,Ee('#baa07d'),U.rubble);
  if(habu){
    const mid=-l(pylon.t+court.L/2), L=l(court.L), H=l(court.colH);
    // Roman accumulation, suggested by the conduit in the first court.
    m.box(0,t,mid,l(court.W),L,l(1.25),Ee('#c5a97f'),U.rubble);
    for(let i=0;i<8;i++){
      const z=mid+L*(.5-(i+.5)/8);
      ra(m,-l(15.7),t,z,l(court.colR),H,stone,cap,'open');
      m.cylinder(-l(15.7),t+l(1.28),z,l(1.18),l(1.18),.055,14,ochre,0,U.ashlar);
    }
    const palette={body:stone,light:cap,dark:Ee('#a38964')};
    for(let i=0;i<7;i++){
      const z=mid+L*(.5-(i+.5)/7);
      m.box(l(15.7),t,z,l(2.45),l(2.45),H,stone,U.ashlar,cap);
      m.box(l(14.65),t,z,l(4.6),l(2.54),l(1.46),ochre,U.ashlar,cap);
      // Stone backing between the projecting sculpture and its pier.
      m.box(l(14.38),t+l(1.46),z,l(.56),l(2.22),H-l(1.46),ochre,U.ashlar);
      mhHabuKing(m,t,z,palette,m.templeOverview&&i===3);
    }
    for(const s of [-1,1]){
      m.box(l(s*15.7),t+H,mid,l(2.58),L,l(1.18),ochre,U.ashlar,cap);
      m.box(l(s*18),t+H+l(1.18),mid,l(7.25),L,l(.63),stone,U.ashlar,cap);
    }
  }
  mhTempleFinish(m,edge,t,model.name);
  return result;
}

// Longitudinal section, conventional south wall. Metres along the level
// floor from the transverse hall. The opposite wall is cut away.
function mhRekhmirePassage(m,enclosed){
  const L=26.89, D=2.04, H=8.08;
  const p=(...v)=>v.map(l), ceiling=x=>3+(H-3)*x/L;
  const stone=Ee('#b99b73'), face=Ee('#e3cda7'), shade=Ee('#856647'), cut=Ee('#795d42');
  const tint=(col,f)=>col.map(c=>c*f);
  const block=(x,y,z,w,h,d,color,mat=17)=>m.box(l(x),l(y),l(z),l(w),l(d),l(h),color,mat);
  const quad=(a,b,c,d,col,inside,mat=17)=>m.quad(p(...a),p(...b),p(...c),p(...d),col,p(...inside),mat);
  block(L/2,-.25,D/2,L,.25,D,stone,U.bedrock);
  // A continuous sloping soffit, with the section edge exposed to the viewer.
  quad([0,3,0],[L,H,0],[L,H,D],[0,3,D],stone,[0,4,0],U.bedrock);
  quad([0,3,D],[L,H,D],[L,H+.28,D],[0,3.28,D],cut,[0,3,0],U.bedrock);
  quad([0,3.28,0],[L,H+.28,0],[L,H+.28,D],[0,3.28,D],shade,[0,2,0],U.bedrock);
  // Graded return light, ragged margins where the plaster meets the rock.
  function strip(i){
    const x=L*i/112,h=ceiling(x);
    return [0,.09+.18*Jt(i,3)+.075*Math.cos(x*2),h-.12-.18*Jt(i,4),h].map(y=>[x,y,0]);
  }
  let prev=strip(0);
  for(let i=1;i<=112;i++){
    const cur=strip(i), f=1-.24*i/112;
    for(let k=0;k<3;k++){
      const col=k===1?tint(face,f):tint(stone,f*(.76+.21*Jt(i,k)));
      quad(prev[k],cur[k],cur[k+1],prev[k+1],col,[0,0,-1],k===1?17:U.bedrock);
    }
    prev=cur;
  }
  // Casting scene. Approximate station and elevation only. No guessed text.
  const a=4.8,b=a+.905,y=1.54,t=y+.59;
  if(enclosed){
    // In the axial view both walls frame the terminal stela.
    quad([0,0,D],[L,0,D],[L,H,D],[0,3,D],tint(face,.82),[0,1,D+1]);
  }else mhRelief(m,'thebes',[p(a,y,.002),p(b,y,.002),p(b,t,.002),p(a,t,.002)],{key:'tt100cast'});
  // End wall, two false doors and a real recess. No invented statue.
  const mid=D/2, niche=1.04, sill=5.13, top=7.37;
  block(L+.32,0,mid,.64,sill,D,stone);
  block(L+.32,top,mid,.64,H-top,D,stone);
  for(const s of [-1,1])block(L+.32,sill,mid+s*(D+niche)/4,.64,top-sill,(D-niche)/2,stone);
  block(L+.66,sill,mid,.04,top-sill,niche,Ee('#493428'),U.dark);
  m.under(l(L+.32),l(top),l(mid),l(.64),l(niche),shade,U.bedrock);
  function door(base,w,h,col){
    // Stepped jambs and transverse lintels contained within the stated size.
    const unit=w/15;
    block(L-.02,base,mid,.04,h,w,tint(col,.62));
    for(let i=0;i<3;i++){
      const span=w-4*i*unit, x=L-.055-.018*i;
      for(const s of [-1,1])block(x,base,mid+s*(span-1.65*unit)/2,.045,h-(i+1)*2*unit,1.65*unit,col);
      block(x,base+h-(i+1)*2*unit,mid,.05,1.84*unit,span,tint(col,1.07));
    }
    block(L-.09,base+h*.54,mid,.06,h*.19,w*.44,tint(col,.91));
    block(L-.11,base+h*.515,mid,.06,.024*h,w*.61,col);
  }
  door(.1,1.75,2.88,Ee('#d7b27d'));
  door(3.18,.81,1.46,Ee('#ae6e56'));
}

function mhWestStudy(m,id){
  if(id==='tt100cast'||id==='tt100end')return mhRekhmirePassage(m,id==='tt100end');
  if(id==='tt52banquet')return mhNakhtWest(m);
  if(id==='tt52')return mhNakhtHall(m);
  if(id==='habu'||id==='ramesseum'){
    m.templeOverview=true;
    mhWestTemple(m,0,id);
    m.box(0,-.55,-35,230,250,.535,Ee('#c6aa81'),U.rubble);
    return;
  }
  if(id==='amunvestibule'||id==='amunnorthdoor'){
    const panel=mhVestibule(false,id==='amunnorthdoor');
    m.box(0,0,-.53,2*panel.corners[1][0],.36,panel.corners[2][1],Ee('#bea17c'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunloaf'){
    const panel=mhBreadWall(false);
    m.box(0,0,-.195,3.36,.35,3.12,Ee('#bea17c'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amuncloth'){
    const panel=mhClothing(false);
    m.box(0,0,-.195,3.36,.35,3,Ee('#bea17c'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunwater'){
    const panel=mhPurification(false);
    m.box(0,0,-.18,4.24,.35,3.18,Ee('#bea17c'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amungranite'||id==='amunbackwall'){
    const panel=mhGraniteNaos(false);
    panel.opt.key=id;
    m.box(0,0,-.18,3.24,.35,3.6,Ee('#baa486'),17);
    if(id==='amungranite'){
      for(const x of [-1.08,0,1.08])m.box(x,-.09,.81,1.077,1.63,.09,Ee('#b0987d'),17);
    }
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunincense'||id==='amunreturn'){
    const panel=mhNaosDoor(false,id==='amunreturn');
    m.box(0,0,-.40,3.53,.35,panel.corners[2][1],Ee('#c6ac84'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunseated'||id==='amunnatron'){
    const panel=id==='amunnatron'?mhSanctuarySouth(false):mhSanctuaryWest(false);
    m.box(0,0,-.18,panel.corners[1][0]-panel.corners[0][0],.35,panel.corners[2][1],Ee('#c6ac84'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amundyad'||id==='amunwest'||id==='amunsanctuary'){
    const sanctuary=id==='amunsanctuary',west=id==='amunwest';
    const panel=sanctuary?mhSanctuaryEast(false):west?mhDyadWest(false):mhDyadDoor(false);
    const h=panel.corners[2][1],w=panel.corners[1][0],head=sanctuary?h*820/1110:west?625/240:h*612/880;
    const gap=sanctuary?w*300/1040:west?.5:w*240/520;
    for(const side of [-1,1])m.box(side*(w+gap)/2,0,-.18,w-gap,.35,head,Ee('#c6ac84'),17);
    m.box(0,head,-.18,2*w,.35,h-head,Ee('#c6ac84'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunleft'||id==='amunright'){
    const panel=mhAmunWing(id,-1.05,.01,0);
    m.box(0,0,-.09,2.12,.17,2.54,Ee('#cdb38b'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  if(id==='amunsouth'||id==='amunnorth'){
    const panel=mhAmunJamb(id,0,.17,0);
    m.box(0,0,-.08,.61,.16,1.76,Ee('#cdb38b'),17);
    mhRelief(m,'thebes',panel.corners,panel.opt);
    return;
  }
  // Isolate just the recorded surface. Outer edges mark the limit of the
  // study, not ancient room corners. KV6 retains the field's cutaway scale.
  const royal=id==='kv6'||id==='kv2', menna=id==='tt69';
  // Independent full-scale study windows, with no invented intervening paint.
  const rekh=id==='tt100'||id==='tt100water';
  const w=id==='kv6'?3.82:id==='kv2'?1.28:l(id==='tt100'?.685:id==='tt100water'?.455:menna?1.89:.92);
  const h=id==='kv6'?w*1120/2030:id==='kv2'?1.98:l(rekh?(id==='tt100'?.48:.485):menna?1.01:.86);
  const bottom=royal?.135:l(menna?.81:1.06), top=bottom+h;
  const pad=royal?.38:l(.82), extent=w+2*pad, H=top+pad;
  const face=Ee(royal?'#dcc5a2':menna?'#dac6a1':'#ddc199'), rock=Ee('#af8f69');
  m.box(0,-.04,-.25,extent+.1,.42,H+.1,rock,U.bedrock);
  m.box(0,0,-.04,extent,.08,H,face,17);
  m.box(0,-.085,.45,extent+.24,1.75,.085,Ee('#b29876'),U.rubble);
  mhRelief(m,'thebes',[[-w/2,bottom,0],[w/2,bottom,0],[w/2,top,0],[-w/2,top,0]],{key:id});
}

// Keep the RGB samples from each source plate. Only the outside of the
// stela and the portion lost below its inscription are masked.
function mhWestImage(panel,ground,redraw,cpu=false){
  if(typeof Image==='undefined'||typeof document==='undefined')return;
  const wall=panel.opt.key==='amunbackwall';
  const id=wall?'amungranite':panel.opt.key, {crop=[0,0,1,1],ink}=MH_THEBES[id];
  const vestibule=id==='amunvestibule'||id==='amunnorthdoor';
  const wing=id==='amunleft'||id==='amunright';
  const image=new Image(), dispose=ground.dispose;
  let plane, active=true;
  ground.dispose=()=>{
    active=false;
    image.onload=image.onerror=null;
    if(plane){
      ground.group.remove(plane);
      plane.geometry.dispose();
      plane.material.map?.dispose();
      plane.material.dispose();
    }
    dispose();
  };
  image.decoding='async';
  image.onload=()=>{
    if(!active)return;
    const [x,y,w,h]=wall?[0,0,1350/2100,1]:crop, W=w*image.width,H=h*image.height;
    const copy=!!MH_THEBES[id].ld||!!ink;
    const limit=cpu?960:redraw?2048:(ground.amunLimit||1536);
    const f=copy?1:Math.min(1,limit/Math.max(W,H));
    const canvas=document.createElement('canvas');
    canvas.width=Math.round(W*f);canvas.height=Math.round(H*f);
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)return;
    if(copy){
      // Whole-pixel translation only. No interpolation on the boundaries of signs.
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(image,-Math.round(x*image.width),-Math.round(y*image.height));
    }else if(cpu&&!wall&&id==='amungranite')mhGraniteElevation(ctx,image);
    else ctx.drawImage(image,x*image.width,y*image.height,W,H,0,0,canvas.width,canvas.height);
    // Ant. II, pl. 11 left the cartouches blank. Do not fill them in.
    const procession=id==='habubull';
    if(procession)mhHabuProcession(ctx);
    // Suppress the engraver's modern figure numbers, leaving the
    // queen's empty cartouche and the omitted text columns untouched.
    if(id==='habustandards'){
      ctx.save();
      ctx.scale(canvas.width/1112,canvas.height/610);
      ctx.fillStyle='#8e8e8e';
      for(const [x,y] of [[63,13],[141,343],[269,341],[345,341],[434,340],
        [518,338],[603,338],[691,331],[858,316],[1039,317]])ctx.fillRect(x-8,y-6,17,12);
      ctx.restore();
    }
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height), data=pixels.data;
    if(id==='ld68'){
      // Only the outline and missing stone are transparent. Never use a
      // brightness threshold for the fine strokes of the hieroglyphs.
      // The lower edge is digitised from LD III 68. Leave the faint ink
      // around the broken line intact and exclude the small modern diagram.
      const edge=[[0,300],[21,300],[51,251],[88,221],[100,206],[124,196],[128,184],
        [162,180],[167,156],[146,153],[155,130],[282,129],[366,161],[476,160],
        [508,124],[534,124],[558,147],[587,153],[616,125],[650,122],[674,92],
        [703,88],[745,60],[836,60],[850,60]];
      for(let col=0;col<pixels.width;col++){
        const u=col/pixels.width,x=col/1.5;
        // Use the outermost surviving edge for a column with an overhang.
        let limit=0;
        for(let i=1;i<edge.length;i++){
          const [a,b]=edge[i-1],[d,e]=edge[i];
          if(x>=a&&x<=d)limit=Math.max(limit,b+(x-a)*(e-b)/(d-a));
        }
        for(let row=0;row<pixels.height;row++)
          if(row/pixels.height<.164*(2*u-1)**2||row>1090+limit*1.5)
            data[(row*pixels.width+col)*4+3]=0;
      }
      ctx.putImageData(pixels,0,0);
    }else if(copy){
      // Identity: never trace, recolour, threshold, or blend one plate into another.
    }else if(procession||id==='habumin'||id==='habuoffer'||id==='habustandards'){
      // The engraved plate uses both dark and light cuts. Let the
      // masonry show through the neutral field and taper the crop.
      const W=pixels.width,H=pixels.height;
      for(let row=0;row<H;row++)for(let col=0;col<W;col++){
        const i=(row*W+col)*4, relief=data[i]-142;
        const edge=Math.min(1,Math.min(col,row,W-1-col,H-1-row)/8);
        const lit=relief>0;
        data[i]=lit?255:63; data[i+1]=lit?228:40; data[i+2]=lit?174:23;
        data[i+3]=edge*Math.min(230,Math.abs(relief)*1.95);
        // Red studded cloth (pl. 202). Uneven survival is conjectural.
        if(procession&&row>H*.615&&row<H*.934&&col>W*.253&&col<W*.554){
          const u=col/W,v=row/H;
          const pigment=55+22*Math.sin(87*u+Math.sin(45*v))+14*Math.cos(38*v-56*u);
          const a=data[i+3], extra=pigment*(1-a/255);
          data[i]=(data[i]*a+163*extra)/(a+extra);
          data[i+1]=(data[i+1]*a+46*extra)/(a+extra);
          data[i+2]=(data[i+2]*a+22*extra)/(a+extra);
          data[i+3]=a+extra;
        }
      }
      ctx.putImageData(pixels,0,0);
    }else if(!wing&&!vestibule&&id!=='amungranite'){
      // Transition from the surviving paint into the undecorated study
      // surface, keeping the accession marks and paper margins outside.
      const W=pixels.width,H=pixels.height;
      for(let row=0;row<H;row++)for(let col=0;col<W;col++){
        const dist=Math.min(col,row,W-col-1,H-row-1);
        if(dist<12)data[(row*W+col)*4+3]*=dist/12;
      }
      ctx.putImageData(pixels,0,0);
    }
    let [a,b,c,d]=panel.corners;
    const geometry=new Vt();
    if(copy){
      const len=(x,y)=>Math.hypot(...x.map((n,i)=>n-y[i]));
      const r=len(a,b)/len(a,d)/(W/H);
      const inset=(x,y,f)=>x.map((n,i)=>n+(y[i]-n)*f);
      const u=Math.max(0,1-1/r)*.5, v=Math.max(0,1-r)*.5;
      [a,b,c,d]=[inset(a,b,u),inset(b,a,u),inset(c,d,u),inset(d,c,u)];
      [a,b,c,d]=[inset(a,d,v),inset(b,c,v),inset(c,b,v),inset(d,a,v)];
    }
    if((id==='amundyad'||id==='amunwest'||id==='amunsanctuary')&&!cpu)mhDyadSurface(geometry,panel);
    else if((id==='amunincense'||id==='amunreturn')&&!cpu)mhNaosDoorSurface(geometry,panel);
    else if(id==='amungranite'&&!wall&&!cpu)mhGraniteSurface(geometry,panel);
    else if(id==='amunloaf'&&!cpu)mhBreadSurface(geometry,panel);
    else if(vestibule&&!cpu)mhVestibuleSurface(geometry,panel);
    else if(id==='amuncloth'&&!cpu)mhClothingSurface(geometry,panel);
    else if(id==='amunnatron'&&panel.opt.field)mhSouthSurface(geometry,panel);
    else if(wing&&!cpu)mhAmunWingSurface(geometry,a,id==='amunright',panel.opt.fieldPier);
    else{
      geometry.setAttribute('position',new pt([...a,...b,...c,...a,...c,...d],3));
      geometry.setAttribute('uv',new pt([0,0,1,0,1,1,0,0,1,1,0,1],2));
    }
    geometry.computeVertexNormals();
    const map=cpu?null:new fi(canvas);
    if(map){map.colorSpace=Et;map.anisotropy=4;map.needsUpdate=true;}
    const solid=(copy&&id!=='ld68')||wing||id==='amunloaf'||vestibule||id==='amuncloth'||id==='amunwater'||id==='amungranite'||id==='amunreturn'||id==='amunincense'||id==='amunnatron'||id==='amunseated'||id==='amundyad'||id==='amunwest'||id==='amunsanctuary';
    const material=new on({map,roughness:1,transparent:!solid,depthWrite:solid,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
    if((id==='amunloaf'||vestibule||id==='amuncloth'||id==='amunwater'||id==='amungranite'||id==='amunreturn'||id==='amunincense'||id==='amunnatron')&&panel.opt.field&&!cpu){
      material.emissiveMap=map;
      material.emissive.setRGB(.09,.075,.06);
    }else if(id==='ld68'&&!cpu){
      // Modulate the unaltered scan with the rose granite of the support.
      material.color.setRGB(.43,.245,.18);
    }else if(copy&&redraw&&!cpu){
      material.emissiveMap=map;
      material.emissive.setRGB(.185,.185,.185);
    }
    if(!redraw&&!cpu&&/^(amun|habu|ramesseum)/.test(id)){
      const line=copy?'paper':id==='amunsouth'||id==='amunnorth'?'ink':'paint';
      mhTemplePlateFinish(material,line,MH_THEBES[id].ld);
    }
    plane=new Gt(geometry,material);
    if(cpu)plane.userData.studyPixels=pixels;
    plane.name='thebes-'+id;
    plane.receiveShadow=true;
    plane.renderOrder=1;
    ground.group.add(plane);
    redraw?.();
  };
  image.onerror=()=>{
    console.warn('Unavailable Theban wall record',id);
    if(active)redraw?.();
  };
  image.src=mhWestURL(id);
}

// In the field the first pylon on Philae and the battered walls on the
// west bank have separate UV meshes. Keep the archive textures byte-for-byte.
// Fade their supports into the lit masonry in the fragment stage alone.
function mhTemplePlateFinish(material,medium,ld) {
  const paper=medium==='paper';
  const paint=medium==='paint';
  const edfu=medium==='edfu';
  if(paper||edfu){
    material.transparent=true;
    material.depthWrite=false;
  }
  // Pigment follows the local light rather than glowing under a lintel.
  if(paint)material.emissive.multiplyScalar(.22);
  // Green-channel paper values in linear light for LD III 211–213 and
  // monochrome copies. Keep the coloured pigment in the harvest scenes.
  const neutral=ld===212?'.74':ld?'.81':'.985';
  material.customProgramCacheKey=()=>`temple-stone-${medium}-${neutral}`;
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vPlatePos;`).replace('#include <begin_vertex>',`#include <begin_vertex>
      vPlatePos = (modelMatrix * vec4(transformed,1.)).xyz;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vPlatePos;
      ${wn}`).replace('#include <map_fragment>',`#include <map_fragment>
      vec2 stonePoint = vec2(vPlatePos.x + vPlatePos.z, vPlatePos.y);
      float stonePore = mh_noise(stonePoint * 47.) - .5;
      float stoneWear = mh_noise(stonePoint * 5.1) - .5;
      ${edfu?`
      // Both Edfu colour studies have a cream ground (sRGB 241,223,179).
      // Let the masonry show through. Only the gold-coloured brushwork
      // catches a small highlight as the view or lamp moves.
      vec3 pigment = diffuseColor.rgb;
      float ink = smoothstep(.035,.20,length(pigment-vec3(.88,.738,.451)));
      float gilding = ink*smoothstep(.19,.48,pigment.r-pigment.b)
                         *smoothstep(.15,.42,pigment.g);
      diffuseColor.a *= ink*clamp(.77+.14*stonePore+.20*stoneWear,.53,.91);
      diffuseColor.rgb = mix(pigment,vec3(.31,.20,.105),.16);
      float traceInk = ink*(.36-.24*gilding);`
      :paper?`
      float traceInk = clamp((${neutral}-diffuseColor.g)*1.26,0.,1.);
      vec2 cropEdge = min(vMapUv,1.-vMapUv);
      diffuseColor.a *= traceInk * smoothstep(0.,.003,min(cropEdge.x,cropEdge.y));
      diffuseColor.rgb = mix(vec3(.127,.074,.040),diffuseColor.rgb,.22);`
      :paint?`
      float traceInk = clamp(.51-diffuseColor.g,0.,.51) * diffuseColor.a;
      diffuseColor.rgb = mix(diffuseColor.rgb,
        dot(diffuseColor.rgb,vec3(.21,.72,.07))*vec3(1.29,.96,.65),.16);`
      :`
      float traceInk = diffuseColor.a;
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.16,.09,.045),.50);`}
      diffuseColor.rgb *= 1. + .14*stonePore + .11*stoneWear;
      float plateHeight = .18*stonePore + .09*stoneWear - traceInk;
      `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      normal = mh_bump(-vViewPosition, normal, plateHeight, .0032);`);
    if(edfu)shader.fragmentShader=shader.fragmentShader
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor,.43,gilding);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor = .32*gilding;`);
  };
}

function mhTempleStudy(data,id) {
  const model=MH_TEMPLE_VIEWS[id];
  // Keep the overview capitals. Luxor reduces its own sculpture grids.
  data.templeOverview=true;
  Jy(data,0,0,0,model);
  data.box(0,-.68,0,620,620,.655,Ee('#c4a77c'),U.rubble);
}

// LD III 68, Halle scan, top at y=132. The plate includes a second scale
// drawing underneath the broken text. Never copy that miniature onto the stone.
// East-facing surface. From the east the viewer's right is north (-Z).
function mhDreamStela(m,x,y,z,k) {
  const p=(u,v,w)=>[x+u*k,y+v*k,z+w*k], rear=p(-.35,1.5,0);
  const rose=Ee('#a16753'), edge=Ee('#bc8568');
  const profile=[[-1.06,-.06],[1.06,-.06]];
  for(let j=0;j<=12;j++) {
    const a=Math.PI*j/12;
    const u=Math.cos(a);
    profile.push([1.06*u,3.60-.434*u*u]);
  }
  for(let j=0;j<profile.length;j++) {
    const [w,v]=profile[j], [b,h]=profile[(j+1)%profile.length];
    m.tri(p(0,v,w),p(0,h,b),p(0,1.6,0),rose,rear,U.rubble);
    m.quad(p(0,v,w),p(0,h,b),p(-.66,h,b),p(-.66,v,w),edge,rear,U.rubble);
    m.tri(p(-.66,v,w),p(-.66,h,b),p(-.66,1.6,0),rose,rear,U.rubble);
  }
  const half=1.056,top=3.596,bottom=top-2*half*1540/1275;
  mhRelief(m,'thebes',[p(.004,bottom,half),p(.004,bottom,-half),
    p(.004,top,-half),p(.004,top,half)],{key:'ld68'});
  for(const s of [-1,1]) {
    for(let j=0;j<4;j++)m.box(...p(-.41,.74*j-.05,s*1.41),.92*k,.68*k,.735*k,
      Ee(j%2?'#cbad84':'#bea27d'),U.ashlar);
  }
}

// Plateau sculpture in metres. Sections follow Lehner, Archaeology of an
// Image, §§5.3–4. Intermediate profiles and the survival of colour are estimates.
function mhGizaSphinx(m,x0,y0,z0) {
  const p=(x,y,z)=>[x0+l(x),y0+l(y),z0+l(z)];
  const tint=(col,f)=>col.map(c=>c*f), rand=mhRng(36077);
  const rock=Ee('#c7aa81'), casing=Ee('#d4bb94'), patch=Ee('#e0cfb1');
  const head=Ee('#b48e65'), face=Ee('#b77d5b'), shade=Ee('#85573e');
  // Sloping beds cut back at different rates. Pinch the waist between
  // haunches and elbows. Keep a narrow crest along the back.
  const sections=[[-36.27,0,4.7],[-35.8,3.1,5.9],[-34,6,8.8],[-31,7.8,10.45],
    [-27,8.65,11.65],[-23,8.3,11.5],[-19,7,11.22],[-16,5.7,11.15],
    [-13,5.15,11.2],[-10,5,11.42],[-7,5.35,11.64],[-4,5.9,11.9],
    [-1,6.6,12.15],[2,7.4,12.35],[5,7.85,12.38],[8,7.65,12.31],
    [11,7.3,12],[13,6.35,10.74],[14.8,4.6,8.9],[15.68,2.8,6.85],[16,0,5.6]];
  const beds=[[-.012,.98,.75],[.12,1,.94],[.25,.99,.97],[.28,.985,.87],
    [.31,.91,.74],[.37,.95,.96],[.42,.94,1.02],[.46,.855,.87],[.51,.88,.87],
    [.57,.94,1.06],[.62,.91,.91],[.67,.825,.78],[.73,.84,.94],[.77,.855,1.05],
    [.85,.76,.95],[.91,.71,.99],[.97,.53,1.06],[1,.31,1.08],[1.005,0,1.06]];
  for(const sign of [-1,1]) {
    let prev;
    for(const [x,w,h] of sections) {
      const row=beds.map(([y,b])=>p(x,h*(y+.01*Math.sin(x*.31+y*9)*Math.sin(y*Math.PI)),
        sign*w*b*(1+.036*(rand()-.5))));
      // Explicit winding also covers the near-vertical chest and the rump.
      if(prev)for(let j=1;j<row.length;j++) {
        const a=sign>0?prev:row,b=sign>0?row:prev;
        m.quad(a[j-1],b[j-1],b[j],a[j],tint(j<4?casing:rock,beds[j][2]*(.96+.07*rand())),
          null,j<4?U.ashlar:U.bedrock);
      }
      prev=row;
    }
  }
  // Joined superellipse rings: [height, centre x, centre z, radii x,z, tone].
  function loft(rows,col,N=16,power=.8,mat=U.bedrock) {
    const pow=a=>Math.sign(a)*Math.pow(Math.abs(a),power);
    let prev;
    for(const [y,x,z,a,b,f=1] of rows) {
      const ring=Array.from({length:N},(_,j)=>{
        const u=j*2*Math.PI/N;
        return p(x+a*pow(Math.cos(u)),y,z+b*pow(Math.sin(u)));
      });
      const c=tint(col,f);
      if(prev)for(let j=0;j<N;j++) {
        const k=(j+1)%N;
        m.quad(prev[j],ring[j],ring[k],prev[k],c,null,mat);
      } else for(let j=1;j<N-1;j++)m.tri(ring[0],ring[j],ring[j+1],c,p(x,y+1,z),mat);
      prev=ring;
    }
    const [y,x,z,,,f=1]=rows[rows.length-1];
    for(let j=1;j<N-1;j++)m.tri(prev[0],prev[j],prev[j+1],tint(col,f),p(x,y-1,z),mat);
  }
  for(const s of [-1,1]) {
    loft([[-.15,-24,s*7,9,2.5],[2,-24,s*7,9.4,2.55,.92],[3.3,-24,s*7,9.2,2.39],
      [5,-24.7,s*7,8.2,2.04,.95],[7,-25.5,s*6.6,6.6,1.93],[8.9,-26,s*5.55,4.9,1.3]],
      rock,16,.85);
    loft([[-.1,7,s*6.28,8.8,2.87],[2.5,7,s*6.28,8.6,2.97],[4.6,7.5,s*6,7.3,2.72],
      [6.1,7,s*5.86,6.6,2.1,.89],[8.3,7,s*5.2,5.2,1.9],[10.75,6.5,s*4,3.65,1.94]],
      rock,16,.81);
    loft([[-.18,22,s*4.75,13.75,3],[1.73,22,s*4.75,13.55,3,.94],
      [2.61,22,s*4.75,13.43,2.89],[3.33,21,s*4.75,12.62,2.67,1.035],
      [3.84,19,s*4.75,10.2,2.22],[4.7,13,s*4.75,5.2,2,.97]],casing,20,.39,U.ashlar);
    const toe=s===1?34.55:34.29;
    for(let j=0;j<4;j++) {
      const x=toe-(j===0||j===3?.34:0), z=s*(2.73+j*1.36);
      loft([[-.1,x,z,1.73,.77],[1.09,x,z,1.73,.78,.96],[2.27,x-.18,z,1.62,.76],
        [2.77,x-.4,z,1.42,.72],[3.06,x-1.12,z,.8,.67]],casing,10,.66,U.ashlar);
    }
    // Small pale replacement stones embedded in older facing.
    for(let r=0;r<5;r++)for(let j=0;j<7-r;j++){
      const x=22+j*.91+r*.44+(s<0?-4:0);
      m.box(...p(x,r*.365,s*(7.64-.011*r)),l(.88),l(.32),l(.35),
        tint(patch,.9+rand()*.13),U.rubble);
    }
  }
  mhDreamStela(m,x0+l(16.39),y0,z0,l(1));

  // Neck and nemes, with flared wings behind the ears and two falling lappets.
  loft([[9,10,0,4.3,4.6],[11.4,10.6,0,4.25,4.36],[13.45,11.54,0,3.64,3.4,.89],
    [14.9,11.8,0,3.54,2.93]],rock);
  loft([[12.32,11,0,3.25,3.27],[13.73,11.37,0,3.7,3.75,.9],
    [16.32,11.05,0,4.09,5.15],[17.13,10.95,0,4,4.92,.94],
    [18.24,11.45,0,4.01,3.68],[18.8,12.01,0,4.69,2.9,1.08],
    [19.43,12.3,0,3.82,2.65],[19.91,12.42,0,2.7,2.3,1.04],
    [20.05,12.64,0,1.71,1.54]],head,24,.68,U.rubble);
  for(const s of [-1,1]) {
    loft([[10.18,13.29,s*2.91,1.19,1.05],[11.12,13.31,s*3,1.36,1.24,.96],
      [13.67,13.87,s*3.16,1.36,1.13],[16.28,13.1,s*3.67,1.43,1.34,1.02],
      [17.21,12.86,s*3.08,1.14,1.36],[18.4,12.73,s*2.45,1.24,.96]],
      head,12,.57,U.rubble);
    loft([[15.56,14.8,s*2.17,.32,.28],[16.53,14.89,s*2.21,.57,.53],
      [17.29,14.9,s*2.24,.53,.49],[17.58,14.82,s*2.19,.35,.37]],
      face,12,.81,U.rubble);
  }

  // Model the relief in the face itself to let the moving sun pick out
  // the orbital rims, the bridge of the nose, philtrum, lips and chin.
  const gauss=u=>Math.exp(-u*u);
  function relief(y,z) {
    const v=Math.abs(z), eye=(v-1)/.61;
    const base=16.66-.115*v*v-.18*gauss((y-14.28)/.32);
    const brow=.22*gauss((y-17.71+.18*eye*eye)/.18)*gauss(eye*.62);
    const orbit=gauss(eye)*(-.26*gauss((y-17.15)/.43)+.21*gauss((y-17.08)/.16));
    const cheek=.16*gauss((y-16.26)/.49)*gauss((v-1.13)/.72);
    const nose=gauss(v/.38)*(.54*gauss((y-16.81)/.92)+.56*gauss((y-16.13)/.31))
      +.38*gauss((v-.4)/.23)*gauss((y-16.03)/.21);
    const line=y-15.26-.055*Math.pow(v,2);
    const lips=(.21*gauss((line-.13)/.104)+.22*gauss((line+.105)/.104))*gauss(v/.99);
    return base+brow+orbit+cheek+nose+lips+.12*gauss((y-14.63)/.23)*gauss(v/.86);
  }
  const offsets=[0,.16,.29,.46,.63,.81,1,1.18,1.35,1.53,1.75,1.97,2.225];
  const widths=offsets.slice(1).reverse().map(v=>-v).concat(offsets);
  let prev;
  for(const y of [14.34,14.47,14.65,14.89,15.03,15.15,15.26,15.39,15.51,15.74,15.91,
    16.04,16.18,16.42,16.67,16.88,17.03,17.14,17.28,17.47,17.68,17.82,18.02,18.41,18.81]) {
    const w=Math.min(1,.61+.32*(y-14.34)), row=widths.map(o=>{
      const z=o*w;
      return p(relief(y,z)-.52*Math.pow(o/2.225,8),y,z);
    });
    row.push(p(13.1,y,w*1.79),p(13.1,y,-w*1.79));
    const mid=p(14.4,16.5,0);
    if(prev)for(let j=0;j<row.length;j++) {
      const k=(j+1)%row.length;
      m.quad(prev[j],row[j],row[k],prev[k],tint(face,.97+.042*rand()),null,U.rubble);
    }
    if(!prev||y===18.81)for(let j=0;j<row.length;j++)
      m.tri(row[j],row[(j+1)%row.length],p(15,y,0),shade,mid,U.rubble);
    prev=row;
  }
  // Shallow worn edges in the stone. Avoid contrasting eyeballs.
  for(const s of [-1,1]) {
    function ridge(u,y,w) {
      return p(relief(y,u)-.52*Math.pow(u/2.225,8)+w,y,s*u);
    }
    function stroke(start,width,curve,h,color) {
      for(let j=0;j<10;j++) {
        const a=start+width*j/10,b=a+width/10;
        const edge=(z,k)=>ridge(z,curve((z-start)/width)+k,.039);
        m.quad(edge(a,0),edge(b,0),edge(b,h),edge(a,h),color,p(13,16.5,0),U.rubble);
      }
    }
    stroke(.39,1.22,t=>17.035+.115*Math.sin(Math.PI*t)+.05*t,.051,shade);
    stroke(.39,1.22,t=>17.035-.1*Math.sin(Math.PI*t)+.05*t,-.034,shade);
    stroke(.19,1.64,t=>17.61+.18*Math.sin(Math.PI*t)-.12*t,.082,shade);
    stroke(0,1.04,t=>15.26+.055*t*t,.04,shade);
  }
  loft([[18.58,15.92,0,.58,.34],[19.19,16.35,0,.46,.45],[19.97,16.2,0,.44,.32],
    [20.22,16.05,0,.25,.25]],head,12,.75,U.rubble);
  return {height:l(20.2),prim:{cx:x0,cz:z0,ax:l(26),az:l(9),y0:y0,h:l(13),tx:l(24),tz:l(7)}};
}

// The close inspection view includes the cut along the north of the hollow.
// Keep it separate from the terrain and footpaths of the playable plateau.
function mhGizaSphinxView(m) {
  mhGizaSphinx(m,0,0,0);
  mhSphinxApron(m,0,-.041,0);
  // Use the long sight lines from the playable plateau. Only the two
  // nearer pyramids enter this inspection view's far clipping distance.
  const landmarks=[];
  kp(landmarks,-l(328),-l(433),{detail:false});
  for(const item of landmarks.slice(0,2))item.build(m,0);
  m.box(-165,-.6,-99,860,770,.58,Ee('#d8bd95'),U.rubble);
  // Shallow aprons of accumulated sand against the paws and haunches.
  const R=mhRng(245);
  for(const sign of [-1,1]){
    let prev;
    for(let j=0;j<=64;j++){
      const x=-18+j*.56;
      const w=x<-8?Math.sqrt(Math.max(0,1-((x+13)/5.7)**2))*4.4:
        x<0?3.35+.68*Math.cos(.54*x):x<8?4.28+.44*Math.sin(.55*x):4.04;
      const row=[[-.42,.14],[.35,.073],[1.34,.031],[2.53,-.022]].map(([dz,y])=>
        [x,y+.05*R(),sign*(w+dz+.27*R())]);
      if(prev)for(let k=1;k<4;k++)
        m.quad(prev[k-1],row[k-1],row[k],prev[k],Ee('#d8bd95',[0,.77,.94,1][k]+.025*R()),[x,-5,0],U.rubble);
      prev=row;
    }
  }
  const rock=Ee('#caad84'), sand=Ee('#d4b88c');
  let prev;
  for(let j=0;j<=32;j++) {
    const x=-40+j*2, z=-11.7+Math.sin(j*.47)*.5;
    const h=3.95-.056*x+.23*Math.cos(.75*j);
    const row=[[-.01,z+2],[.4,z+.62],[h*.27,z+.19],[h*.36,z-.21],[h*.47,z],
      [h*.52,z-.06],[h*.66,z-.44],[h*.88,z-.21],[h,z-.45],[h+.4,z-16]].map(([y,v])=>[x,y,v]);
    if(prev)for(let k=1;k<row.length;k++)m.quad(prev[k-1],row[k-1],row[k],prev[k],
      k===1||k===9?sand:rock,[x,0,z-20],k===1||k===9?U.rubble:U.bedrock);
    prev=row;
  }
}

// Limestone paving east of the forepaws. Keep it flush with the flat
// ground reserved for the statue. No new obstacle, altar or trigger.
function mhSphinxApron(m,x,y,z){
  const rand=mhRng(199200);
  for(let row=0;row<9;row++){
    const edge=4.7+rand()*.82;
    let a=-edge;
    while(a<edge-.05){
      const b=Math.min(edge,a+1.17+rand()*.88);
      const X=x+l(36.4+row*1.01), Z=z+l(a), h=y+l(.105+rand()*.014);
      const d=l(b-a-.016), w=l(.985);
      const fade=.83+.15*rand();
      m.quad([X,h,Z],[X+w,h,Z],[X+w,h,Z+d],[X,h,Z+d],
        Ee('#dfc79f',fade),[X,h-1,Z],U.rubble);
      a=b;
    }
  }
}

// Giza, in the existing Khufu / Khafre / Menkaure footprints. Large patches
// group stones with similar weathering; the field shader supplies finer joints.
function mhCasedPyramid(mesh,x,y,z,width,height,opts={}) {
  const radius=l(width)/2, h=l(height), centre=[x,y+h*.25,z], rand=mhRng(width*100);
  const granite=opts.granite||0, rough=granite>10, foot=qi(2*radius,2*radius);
  const pale=Ee(granite?'#d9cfb6':'#e1d5b9'), rose=Ee(rough?'#ab7560':'#b48572');
  mesh.ring(x,y-l(1.8),z,foot,foot,l(1.8),(granite?rose:pale).map(a=>a*.8),
    {mat:granite?U.granite:U.casing,cap:false,center:centre});
  for(let side=0;side<4;side++){
    const ax=[0,1,0,-1][side], az=[1,0,-1,0][side];
    function point(t,v,out=0){
      const size=radius*(1-v/height), u=size*(2*t-1), w=size+l(out);
      return [x+ax*w+az*u,y+l(v),z+az*w-ax*u];
    }
    let v=0;
    while(v<height){
      const red=v<granite, next=Math.min(red?granite:height,v+(red?1:v<4?1.25:5.5));
      const count=Math.ceil(width*(1-v/height)/(red?6:v<4?3.6:11));
      let start=0;
      for(let j=0;j<count;j++){
        const end=j===count-1?1:(j+.64+rand()*.72)/count;
        const a=point(start,v), b=point(end,v), c=point(end,next), d=point(start,next);
        const dust=1-.22*Math.exp(-v/3)*(.6+.4*Math.cos(21*start+side));
        const shade=dust*(1+(rand()-.5)*(red?.30:.109));
        const color=(red?rose:pale).map(q=>q*shade);
        if(red&&rough&&rand()<.63){
          // Unfinished faces stand proud of the dressed edges. Stay within
          // the original base and leave all four arrises joined.
          const s=start+(end-start)*.11, t=end-(end-start)*.11, depth=.12+.13*rand();
          const e=point(s,v+.36,depth), f=point(t,v+.36,depth);
          mesh.quad(a,b,f,e,color.map(q=>q*.8),centre,U.granite);
          mesh.quad(e,f,c,d,color,centre,U.granite);
          mesh.tri(a,e,d,color,centre,U.granite);
          mesh.tri(b,c,f,color,centre,U.granite);
        }else if(next===height) mesh.tri(a,b,c,color,centre,U.casing);
        else mesh.quad(a,b,c,d,color,centre,red?U.granite:U.casing);
        start=end;
      }
      v=next;
    }
  }
  return {height:h,prim:{cx:x,cz:z,ax:radius,az:radius,y0:y,h,tx:0,tz:0}};
}

// Keep the six battered stages, preserving the irregular terraces between
// them. Pale surviving faces alternate with patches of exposed local stone.
function mhDjoserCourses(mesh,low,high,core,centre,stage,row){
  const middle=low.map((p,i)=>p.map((q,k)=>(q+high[i][k])*.5));
  const pale=Ee('#d9c9a7'), count=low.length;
  for(let i=0;i<count;i++){
    const j=(i+1)%count, phase=i*2*Math.PI/count;
    for(let band=0;band<2;band++){
      const a=band?middle:low, b=band?high:middle, r=2*row+band;
      const worn=Math.cos(phase*7+stage*1.32)+.45*Math.sin(phase*13+r*.5)+r*.14;
      const intact=worn<.48, shade=(.91+.17*Jt(i+stage*count,r))*(r===0?.85:1);
      mesh.quad(a[i],a[j],b[j],b[i],(intact?pale:core).map(q=>q*shade),
        centre,intact?15:U.core);
    }
  }
}

function mhPyramidStudy(mesh,id) {
  const giza=id==='giza', scale=giza?.25:1, first=mesh.p.length;
  if(giza){
    // Same builders as the playable site. Scale the entire inspection model
    // uniformly so both ends of the diagonal fit the viewer's depth range.
    const items=[];
    kp(items,0,0,{main:true,near:true});
    for(const item of items) item.build(mesh,0,()=>0);
  }else{
    Np(mesh,0,0,0,{near:true});
    zp(mesh,0,0,l(18),l(278),l(545),()=>0);
    Op(mesh,l(-154),0,l(300),57.8,43,.62);
    Op(mesh,l(202),0,l(-166),73.3,49,.5);
  }
  if(scale!==1)for(let k=first;k<mesh.p.length;k++) mesh.p[k]*=scale;
  // Only the viewer needs a substitute for the game's terrain. Shallow
  // windrows break up the ground without covering the foot of the buildings.
  const sand=Ee('#c9b18a'), below=[0,-100,0], rand=mhRng(7301);
  const ground=(x,z)=>{
    const ripple=Math.sin(x*.21+z*.36+.72*Math.sin(x*.19-z*.06));
    return [x+.68*Math.sin(.53*z+x*.36),-.038+.082*ripple+.033*Math.cos(z*.23),z+.85*Math.cos(.62*x-z*.88)];
  };
  for(let i=-27;i<27;i++)for(let j=-27;j<27;j++){
    const edge=t=>t*(3.8+.009*t*t), x=edge(i), a=edge(i+1), z=edge(j), b=edge(j+1);
    const p=ground(x,z), q=ground(a,z), r=ground(a,b), s=ground(x,b);
    const shade=.988+.021*rand()-.029*Math.cos(x*.12+z*.11);
    mesh.quad(p,q,r,s,sand.map(v=>v*shade),below,U.rubble);
  }
}

// Memphis, southern approach to Ptah. MO85 and MO1/26 are types from this
// approach, not a matched pair. The sides follow the playable gate map.
function mhPtahHedjet(S, cy, zh, u, stone, rough) {
  const rows = [[1.8, 0, 1.02], [2.12, -.03, 1.06], [2.8, -.09, 1.03],
    [3.65, -.14, .96], [4.68, -.2, .80], [5.6, -.24, .59],
    [6.06, -.26, .43], [6.35, -.25, .43], [6.68, -.22, .51],
    [6.94, -.2, .41], [7.08, -.18, .16]];
  S.loft('y', rows.map(([h,z,r]) => [cy+h*u, 0, zh+z*u, r*u, r*u, r*u]),
    stone, {rows:22, sides:26, q:1, rough, cap1:true, cap0:true});
}
function mhPtahSouth(i, x, t, z, height) {
  const base = t + l(.58);
  for (const s of [-1,1]) {
    const cx = x + s*l(10), cz = z + l(8), west = s < 0;
    // Keep within the existing statue footprints apart from a shallow
    // projecting footing. A ledge picks up the oblique light.
    i.frustum(cx,t-.05,cz, l(4.52),l(5.55),l(4.33),l(5.36),l(.39)+.05,Ee('#9a8468'),U.ashlar);
    i.box(cx,t+l(.39),cz,l(4.24),l(5.28),l(.19),Ee('#c9b593'),U.ashlar);
    if (west) {
      const start = i.c.length;
      carveLuxorColossus(i,cx,base,cz,l(height),true);
      mhLimestone(i,start);
    } else {
      const h = l(height*.87), u = .95/23.56, Y = n => .05+n*u;
      const P = {body:Ee('#a77461'),light:Ee('#b68a70'),dark:Ee('#855848')};
      const project = ([a,b,c]) => [cx+a*h,base+b*h,cz+c*h];
      const stone = templeStoneCarver(i,true,project,U.granite);
      stone.brick(0,0,.4*u,7.2*u,.05,9*u,P.dark);
      stone.brick(0,.05,-2*u,4.2*u,Y(17.2)-.05,1.6*u,P.dark);
      stone.brick(0,.05,-.8*u,.9*u,Y(7.2)-.05,2.4*u,P.dark);
      mhStandingKing(mhSculptor(i,project,U.granite),Y,u,P,
        {crown:'ptahHedjet',beard:true,wear:.14,rough:.018*u*h});
    }
  }

  // A dark joint bed and offset, individually chamfered flags. The centre
  // wears lower than the silted margins. No new walk or collision surface.
  let seed = 1852;
  const rnd = () => (seed = Math.imul(seed,1664525)+1013904223 >>> 0)/4294967296;
  const bed = Ee('#998362');
  i.box(x,t-.045,z+l(18),l(8),l(44),.074,bed,U.bedrock);
  for (let row=0;row<27;row++) {
    const za = z+l(-4+row*44/27), zb = za+l(44/27);
    const cuts = row%2 ? [-4,-2.8,-.65,1.74,4] : [-4,-1.65,1.04,4];
    let a = -4;
    for (let k=1;k<cuts.length;k++) {
      const b = k===cuts.length-1 ? 4 : cuts[k]+(rnd()-.5)*.6;
      const w=l(b-a)-.012, d=zb-za-.012, xx=x+l((a+b)/2);
      const h=.019+rnd()*.008+Math.abs(a+b)*.003;
      const tone=.88+.17*rnd(), sand=Ee('#ccb894',tone);
      i.frustum(xx,t+.028,(za+zb)/2,w,d,w-.036-rnd()*.035,d-.044,h,
        Ee('#ae9876'),U.bedrock,sand,U.bedrock);
      a=b;
    }
  }
  for (const s of [-1,1]) {
    let edge, toe, foot, bank;
    for (let j=0;j<=40;j++) {
      const zz = z+l(4+j*.9);
      const a=[x+s*l(3.6+.52*rnd()),t+.042+rnd()*.055,zz];
      const b=[x+s*l(4.8+1.2*rnd()),t-.04,zz];
      if (edge) i.quad(edge,toe,b,a,Ee('#b99f74',.92+rnd()*.11),[x,t-4,zz],U.rubble);
      edge=a; toe=b;
      // Slumped mud against the enclosure, receding behind the colossi.
      const xx=x+s*l(7.45+j*1.16), y=l(.38+.33*rnd()+.2*Math.sin(j*.7));
      const f=[xx,t+y,z+l(3.96)], g=[xx,t-.04,z+l(4.72+.73*rnd())];
      if (foot) i.quad(foot,bank,g,f,Ee('#886f50',.9+rnd()*.2),[xx,t-3,z],U.rubble);
      foot=f; bank=g;
    }
  }
}
function mhMemphisStudy(data) {
  mhMemphisPtah(data,0);
  data.box(0,-.84,-44,340,320,.82,Ee('#b49a71'),U.rubble);
}

// Egyptian Babylon. Face the east bank and return the stonework along
// the existing mouth. Use the zone's water datum and leave both crossings free.
function mhBabylonQuay(m,t) {
  const rand=mhRng(110250), tone=(c,k)=>c.map(v=>v*k);
  const shell=['#c9b28a','#c7ac86','#d6bf9a','#b7a079','#c0a47c'].map(c=>Ee(c));
  const wet=Ee('#625842'), dark=Ee('#53402c'), wood=Ee('#876447');
  // Dress the edges individually. The small upper bevels catch a raking light.
  function block(x,z,w,d,lo,h,col) {
    const W=w*.5,D=d*.5, a=.006+rand()*.012,b=.006+rand()*.011;
    const corners=(k)=>[[-W+k,-D+a],[-W+b,-D+k],[W-a,-D+k],[W-k,-D+b],
      [W-k,D-a],[W-b,D-k],[-W+a,D-k],[-W+k,D-b]];
    const ring=corners(0),bevel=.005+rand()*.004;
    m.ring(x,t+lo,z,ring,ring,h-bevel,col,{cap:false,mat:U.ashlar,shade:()=>.90+.15*rand()});
    m.ring(x,t+lo+h-bevel,z,ring,corners(bevel),bevel,tone(col,1.05),{mat:U.ashlar});
  }
  function wall(start,end,side) {
    const quay=!side, mid=(start+end)/2, width=end-start;
    const place=(u,f,w,d,y,h,c)=>quay?block(f,u,d,w,y,h,c):block(u,f,w,d,y,h,c);
    if(quay)m.box(2.33,t-.07,mid,.336,width,.289,wet,U.ashlar);
    else m.box(mid,t-.07,5+side*.474,width,.050,.289,wet,U.ashlar);
    for(let j=0;j<3;j++){
      const lo=[-.075,.046,.157][j],ht=[.118,.109,.088][j];
      let u=start;
      while(u<end-.001){
        const w=end-u<.79?end-u:.34+rand()*.23;
        const d=(quay?.418:.092)+(j===2?.026:0)+rand()*.016;
        const f=quay?2.50-d/2:5+side*(.4999-d/2);
        const c=j===0?tone(wet,.88+.24*rand()):tone(mhPick(rand,shell),j===1?.79:1);
        place(u+w/2,f,w-.004,d,lo,ht+rand()*.002,c);
        // A broken damp line under the paler, drying middle course.
        if(j===1)for(let i=0;i<4;i++){
          const v=u+i*w/4, face=quay?2.499-d:5+side*(.499-d);
          const p=(q,y)=>quay?[face,t+y,q]:[q,t+y,face];
          m.quad(p(v,.043),p(v+w/4,.043),p(v+w/4,.058+rand()*.032),p(v,.062+rand()*.022),
            tone(wet,1.06+.22*rand()),quay?[2.5,t,v]:[v,t,5+side],U.ashlar);
        }
        u+=w;
      }
    }
  }
  wall(.65,2.4,0);wall(3.18,4.5,0);wall(5.5,9.35,0);
  for(const s of [-1,1]){wall(2.5,6.43,s);wall(7.57,10.72,s);}
  // A recessed landing within the water cells, clear of the Giza exit.
  for(let k=0;k<4;k++){
    const h=.035+.07*k;
    block(1.96+.154*k,2.79,.153,.776,-.06,h+.06,k? tone(shell[k],.61+k*.112):wet);
  }
  mhBabylonSteps(m,t);
  mhBabylonLion(m,t);
  mhBabylonBags(m,t);
  mhNileTrader(m,t);
  for(const z of [1.38,3.72,8.4]){
    const x=2.23, y=t+.245;
    m.cylinder(x,y,z,.083,.071,.22,9,wood,.1,12,dark);
    m.cylinder(x,y+.211,z,.074,.069,.024,9,dark,.1,12,wood);
    for(let j=0;j<3;j++)m.cylinder(x,y+.031+j*.017,z,.09,.09,.014,12,Ee('#b19664'),0,12);
    // Hand-laid rope flattens into a spiral beside two of the posts.
    if(z===3.72||z===8.4){
      let prev;
      for(let k=0;k<=64;k++){
        const a=k*Math.PI/8,r=.048+.00142*k;
        const row=[-1,0,1].map(i=>[x+(r+i*.011)*Math.cos(a),y+(i?.002:.018),z+.299+(r+i*.011)*Math.sin(a)]);
        if(prev)for(let j=0;j<2;j++)m.quad(prev[j],prev[j+1],row[j+1],row[j],tone(Ee('#b49158'),j?.85:1),[x,t-1,z+.299],12);
        prev=row;
      }
    }
  }
}

// Only this inspection view supplies the surroundings normally drawn by the zone.
function mhBabylonView(m) {
  mhBabylonQuay(m,0);
  const rand=mhRng(11254), sand=Ee('#c9ad84'), timber=Ee('#695139'), shade=Ee('#3f3023');
  const water=['#426e6b','#527876','#738879','#657d6e'].map(c=>Ee(c));
  let prev;
  for(let j=0;j<=116;j++){
    const z=-14+j*.32;
    const row=[-60,-8,-5,-3,-1,0,1,1.7,2.3,3.3,5.4,8,14,50].map((x,k)=>[x+rand()*.14,0,z+(k%2)*.083]);
    if(prev)for(let k=0;k<row.length-1;k++){
      const col=water[k<5?0:k<7?1:k<9?2:3], light=(k===7||k>=9?.75:.96)+.08*rand();
      m.quad(prev[k],prev[k+1],row[k+1],row[k],col.map(v=>v*light),[0,-4,0],U.sea);
    }
    prev=row;
  }
  for(const side of [-1,1]){
    m.box(21.25,-.17,5+side*10.5,37.5,20,.397,sand,11);
    for(let i=0;i<8;i++){
      const x=4.35+i*2.84,z=5+side*(2.67+rand()*.65),h=1.58+rand()*1.88;
      const clay=mhPick(rand,['#b39267','#a98763','#ccb48a','#b79b73'].map(c=>Ee(c)));
      if(i===0)mhBabylonStorefront(m,side,h);
      m.box(x,.222,z,2.66,3,h,clay,11);
      m.box(x,h+.222,z,2.72,3.08,.09,timber,12);
      m.box(x,h+.31,z,2.67,3,.19,clay,11);
      for(const dz of [-.91,0,.91]){
        m.box(x-1.332,.226,z+dz,.017,.5,1.06,shade,U.dark);
        m.box(x-1.363,1.286,z+dz,.086,.67,.092,timber,12);
        for(let n=0;n<4;n++)m.box(x-1.349,.228,z+dz-.18+n*.122,.017,.114,1.02,timber,12);
      }
      for(let b=0;b<3;b++){
        const xx=x-.85+b*.85,zz=z-side*1.51;
        m.box(xx,.22+h*.61,zz,.32,.046,.36,shade,U.dark);
        m.box(xx,.22+h*.61+.36,zz,.48,.09,.062,timber,12);
      }
    }
    for(let n=0;n<38;n++){
      const x=2.71+rand()*3,z=5+side*(.59+rand()*1.2);
      m.cylinder(x,.226,z,.021+rand()*.042,.02,.01+rand()*.022,5,rand()<.5?sand:timber,rand(),U.rubble);
    }
  }
}

// Djoser. Plan offsets are metres from the pyramid centre, +z south.
// Keep all additions in the existing non-blocking precinct batch.
function mhDjoserPrecinct(m,cx,base,cz,sample){
  const R=mhRng(1962), X=x=>cx+l(x), Z=z=>cz+l(z);
  const floor=(x,z)=>sample?sample(X(x),Z(z)):base;
  const lime=Ee('#ddcfac'), pale=Ee('#e5dabb'), core=Ee('#b7a17b'), dust=Ee('#c5a775');
  const tint=(c,n)=>c.map(q=>q*n);
  const slab=(x,z,y,w,d,h,c,mat=15)=>m.box(X(x),y,Z(z),l(w),l(d),l(h),c,mat);
  const P=(x,y,z)=>[X(x),y,Z(z)];
  // Slumped edges of sand, broken chips and several bands of pale powder.
  function bank(x,z,dx,dz,width,h,n,col=dust){
    const len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len;
    let prev;
    for(let j=0;j<=n;j++){
      const f=j/n, u=x+dx*f,v=z+dz*f;
      const amp=Math.pow(Math.sin(f*Math.PI),.46), r=width*(.68+.4*R());
      const top=h*amp*(.65+.46*R());
      const row=[[-.8,-.3],[-.28,.53],[.07,1],[.53,.29],[1,-.27]].map(([q,k])=>{
        const a=u+nx*q*r,b=v+nz*q*r;
        return P(a,floor(a,b)+l(k<0?k:k*top),b);
      });
      if(prev)for(let k=1;k<5;k++)m.quad(prev[k-1],row[k-1],row[k],prev[k],
        tint(col,(k===2?.93:1)*(.96+.08*R())),P(u,floor(u,v)-4,v),U.rubble);
      prev=row;
    }
  }
  function spall(x,z,s){
    const y=floor(x,z),w=s*(.5+R()),d=s*(.41+R()*.55);
    m.frustum(X(x),y-l(.1*s),Z(z),l(w),l(d),l(w*.66),l(d*.78),l((.23+.37*R())*s),
      tint(R()<.54?lime:core,.81+.27*R()),U.rubble);
  }

  // Avoid a line of sky below the first step where its eroded mesh starts
  // above grade. This plinth stays within the original 121 x 109 m base.
  const foot=floor(0,0);
  m.frustum(cx,foot-l(1.1),cz,l(120.8),l(108.86),l(118.2),l(106.5),l(2.7),core,15);
  for(let j=0;j<9;j++){
    const x=-59+j*13, d=Math.abs(x+6.9)<23?.39:2.1;
    bank(x,54.38,13.8,.19,d,.53+R()*.58,12);
    for(let k=0;k<10;k++){
      const a=x+12*R();
      if(Math.abs(a)>16.5)spall(a,55.2+R()*2,.24+R()*.47);
    }
  }

  // Two groups of curved markers, not the separate chapels of the Sed court.
  // The clear distance from the walkable southern exit is intentional.
  for(const dir of [-1,1]){
    const mid=126.5+dir*22.5,y=floor(0,mid);
    for(const side of [-1,1]){
      const centre=side*1.87;
      for(let tier=0;tier<3;tier++){
        const lo=y+l(-.19+tier*.35),ht=.34;
        for(let j=0;j<11;j++){
          const theta=k=>Math.PI*(.055+.89*(j+k)/11);
          const r=1.73-tier*.095;
          const p=(a,b)=>[l(b*Math.cos(a)),l(dir*(b*Math.sin(a)-.5))];
          const u=theta(.008),v=theta(.99);
          const ring=[p(u,r),p(v,r),p(v,.69),p(u,.69)];
          m.ring(X(centre),lo,Z(mid),ring,ring,l(ht-R()*.03),tint(lime,.82+.17*R()),
            {mat:U.rubble,capCol:pale});
        }
      }
    }
    bank(-4.6,mid-dir*.48,8.9,.03,1.03,.52,16);
    for(let i=0;i<23;i++)spall((R()-.5)*10,mid+R()*4-2,.11+R()*.31);
  }

  // Low drifts trap limestone chips along the edge of the open court.
  // Keep the middle of the approach free of props.
  for(const side of [-1,1]){
    for(let j=0;j<6;j++){
      const x=side*(6+R()*21),z=89+R()*86;
      bank(x,z,side*(3.2+R()*7),-1.4,1.1+R()*1.3,.19+R()*.36,9,
        tint(dust,1.03+.09*R()));
      for(let k=0;k<7;k++)spall(x+side*R()*7,z-1+R()*1.6,.12+R()*.37);
    }
  }

  // Retain the 278 x 545 m game perimeter but set it farther north,
  // clearing the neighbouring pyramid of Unas. Pale masonry behind a
  // broken line of recessed limestone panels, highest at the SE passage.
  const east=139, north=-305, south=240, gate=213;
  function run(x,z,dx,dz,n){
    const len=Math.hypot(dx,dz),ax=dx/len,az=dz/len,ox=az,oz=-ax;
    for(let i=0;i<n;i++){
      const a=x+(i+.5)*dx/n, b=z+(i+.5)*dz/n, y=floor(a,b), step=len/n;
      const detail=a>138&&Math.abs(b-gate)<35;
      const h=detail?4.4+R()*3.4:1.1+R()*2.7+Math.cos(i*.64)*.69;
      const block=(along,offset,width,depth,height,c,mat)=>{
        const u=a+ax*along+ox*offset,v=b+az*along+oz*offset;
        slab(u,v,y-l(2),ax?width:depth,ax?depth:width,2+height,c,mat);
      };
      block(0,-2.92,step+.04,4.82,h,tint(lime,.78+.17*R()),15);
      block(0,-.39,step+.006,.48,h-.15,tint(lime,.85+.15*R()),15);
      if(detail||R()>.22)block(-step*.18,.31,step*.47,1.2,h+.23,lime,15);
      if(detail){
        for(const k of [-.35,-.18,0,.26,.39])
          block(k*step,k<=0?.985:.056,.35,.38,h-.22-R()*.48,pale,15);
      }
      if(i%3===1)bank(a-ax*step*1.5+ox*.8,b-az*step*1.5+oz*.8,ax*3*step,az*3*step,3.5,h*.48,6);
    }
  }
  run(-east,north,278,0,34);
  run(east,north,0,gate-4-north,76);
  run(east,gate+4,0,south-gate-4,4);
  run(east,south,-278,0,34);
  run(-east,south,0,-545,70);

  // South Tomb and its adjacent recessed chapel. Only a few courses survive
  // in this interpretation. The niched facade and protective cobra frieze
  // are documented; their exact third-century survival is not, so the frieze
  // is incomplete and never uses the modern shelter, lamps, stairs or rails.
  const sy=floor(-62,213);
  m.frustum(X(-62),sy-l(2),Z(213),l(78),l(14),l(75),l(11),l(6.1),core,U.core,lime,U.rubble);
  for(let i=0;i<25;i++){
    const x=-97+2.91*i,h=2.9+R()*1.42;
    slab(x,205.8,sy-l(1),2.95,1.8,h+1,lime);
    slab(x-.57,204.68,sy-l(1),1.15,.85,h+1.02,pale);
  }
  // Uraeus bodies, hoods and projecting heads. The count and gaps are a
  // legible estimate based on Lauer's facade drawings, not an assertion that
  // these individual blocks were standing in AD 240–270.
  for(let i=0;i<28;i++){
    if([2,7,8,14,19,23,24].includes(i))continue;
    const x=-96.7+i*2.54, y=sy+l(3.55+(i%4)*.035), z=204.26;
    m.cylinder(X(x),y,Z(z),l(.18),l(.105),l(.58),7,tint(core,.91+R()*.12),i,15);
    slab(x,z-.11,y+l(.2),.44,.18,.34,tint(lime,.9+R()*.11),15);
    slab(x,z-.25,y+l(.45),.2,.32,.16,pale,15);
  }
  bank(-99,204,77,-.06,4,2.6,38);
  bank(-125,78,4,106,12,3.4,45);
  bank(60,81,2,103,5.6,1.67,42);
  for(let j=0;j<80;j++)spall(R()<.5?55+R()*8:-127+12*R(),79+R()*116,.25+R()*1.1);

  // Main east passage, mortices and stone door leaves. Backing walls run
  // into the colonnade. A broken lintel and gaps in the roof admit light.
  const deck=floor(105,gate);
  const box=(x,z,y,w,d,h,c,mat)=>slab(x,gate+z,deck+l(y),w,d,h,c,mat);
  for(const s of [-1,1]){
    box(136.5,s*2.25,-2,5,3.5,8.3,lime);
    for(let j=0;j<3;j++)box(139.47,s*(.96+j*1.18),-1,1.08,.61,7.53-R()*.72,pale);
    box(133.81,s*.86,-.16,.38,1.24,3.62,pale);
    box(103.6,s*5.91,-1,60.7,1.52,4.02,lime);
  }
  box(136.6,0,3.62,5.25,2.14,.91,core);
  box(136.9,0,4.53,4.9,3.92,1.4,lime);
  // A staggered floor with sand advancing between the joints.
  box(105.1,0,-1,68.7,11,1.074,core,U.rubble);
  for(let i=0;i<58;i++){
    for(let j=-1;j<=1;j++)box(71.54+1.16*i+.39*(j&1),j*1.01,.012,1.15,1,.083+R()*.021,
      tint(lime,.7+.19*R()),U.rubble);
  }
  // Each attached shaft has a scalloped section, not a cylinder mapped
  // with vertical stripes. Lower surviving drums at breaks in the roof.
  for(let j=0;j<20;j++){
    const x=129-2.55*j-(j>=12?1.5:0);
    const covered=(j>=1&&j<=3)||(j>=8&&j<=10);
    for(const s of [-1,1]){
      const h=covered?6:1.27+4.49*R(),ribs=j>15?19:17;
      box(x,s*3.46,-.31,.58,3.7,h+.28,tint(core,.96+.12*R()));
      const profile=r=>Array.from({length:ribs*2},(_,i)=>{
        const a=i*Math.PI/ribs,d=l(r*(i%2?.93:1));
        return [Math.cos(a)*d,Math.sin(a)*d];
      });
      m.cylinder(X(x),deck+l(.08),Z(gate+s*1.77),l(.64),l(.59),l(.26),16,core,0,15);
      m.ring(X(x),deck+l(.33),Z(gate+s*1.77),profile(.526),profile(.526-h*.022),l(h-.33),
        tint(lime,.9+.12*R()),{mat:15,shade:i=>i%2?.89:1,capCol:core});
      if(covered){
        box(x,s*1.77,5.72,1.14,1.14,.28,pale);
        box(x,s*1.77,6,2.56,1,.55,lime);
      }else if(h<2.5)spall(x+.92,gate+s*1.36,.71);
      bank(x-1.7,gate+s*2.8,3.29,0,1.18,.78,6);
    }
    if(covered)for(let k=0;k<6;k++){
      // Split-log soffit in stone, across the aisle.
      const u=x-1.065+k*.425;
      const strip=(angle,z)=>P(u+.21*Math.sin(angle),deck+l(6.56-.19*Math.cos(angle)),gate+z);
      for(let r=0;r<4;r++){
        const a=-Math.PI/2+r*Math.PI/4,b=a+Math.PI/4;
        m.quad(strip(a,-2.53),strip(a,2.53),strip(b,2.53),strip(b,-2.53),core,P(u,deck+l(7),gate),U.rubble);
      }
      box(u,0,6.55,.428,5.08,.29,lime);
    }
  }
  // Eight attached bundle columns turn across the west end of the long hall.
  // Their group is documented in Lauer's plan; this spacing and damage state
  // are conservative visual estimates for the Roman-period visit.
  for(let j=0;j<4;j++)for(const side of [-1,1]){
    const x=75.3+side*1.42,z=gate-4.65+j*3.1,h=(j===0&&side<0)?2.75:4.6+R()*1.05;
    slab(x+side*.38,z,deck-l(.24),.62,1.18,h+.24,tint(core,.98+R()*.08),15);
    const ribs=17,profile=r=>Array.from({length:ribs*2},(_,i)=>{
      const a=i*Math.PI/ribs,d=l(r*(i%2?.93:1));return[Math.cos(a)*d,Math.sin(a)*d];
    });
    m.ring(X(x),deck+l(.08),Z(z),profile(.51),profile(.46),l(h-.08),
      tint(lime,.89+R()*.12),{mat:15,shade:i=>i%2?.89:1,capCol:core});
    if(h<3)spall(x-.72,z+.5,.63);
  }
  for(let j=0;j<78;j++)spall(140.7+R()*4,gate+(R()<.5?1:-1)*(1.1+R()*16),.17+R()*.7);
}

// Single zoomorphic mooring stone. HC3 documents a find, not a surveyed
// berth. The broad block, leonine mask, mane and neck are modelled in relief.
function mhBabylonLion(m,t){
  const base=Ee('#675345'), mane=Ee('#715944'), brow=Ee('#876f55'), shade=Ee('#463629');
  const x=2.23,z=6.14,y=t+.408;
  const p=(u,v,w)=>[x-u,y+v,z+w];
  m.frustum(x+.04,t+.241,z,.39,.235,.285,.164,.111,base,U.rubble);
  m.frustum(x+.05,t+.35,z,.29,.174,.3,.193,.113,mane,U.rubble);
  // Cross sections perpendicular to the snout.
  function round(u,v,w,a,b,c,col,N=12){
    const ctr=p(u,v,w),row=(f,k)=>{
      const q=k*Math.PI*2/N;
      return p(u+a*Math.sin(f),v+b*Math.cos(f)*Math.cos(q),w+c*Math.cos(f)*Math.sin(q));
    };
    for(let j=-3;j<3;j++)for(let k=0;k<N;k++){
      const F=j*Math.PI/6,G=(j+1)*Math.PI/6;
      m.quad(row(F,k),row(F,k+1),row(G,k+1),row(G,k),col,ctr,U.rubble);
    }
  }
  round(.119,0,0,.089,.131,.146,mane,16);
  for(let i=0;i<17;i++){
    const q=i*2*Math.PI/17;
    round(.153,.1*Math.sin(q),.115*Math.cos(q),.048,.03,.03,
      Ee(i%2?'#786047':'#68523f'),7);
  }
  round(.187,.009,0,.077,.094,.097,brow);
  for(const s of [-1,1]){
    round(.14,.089,s*.1,.039,.044,.043,mane,8);
    round(.241,.034,s*.046,.018,.014,.024,shade,8);
    round(.232,.052,s*.049,.031,.014,.037,brow,8);
    round(.24,-.031,s*.026,.041,.027,.035,brow,10);
  }
  round(.239,-.066,0,.026,.012,.05,shade,8);
  round(.23,-.078,0,.034,.016,.047,mane,9);
  round(.268,-.006,0,.019,.015,.029,base,9);
  for(let k=0;k<2;k++){
    const rim=Nh(.119,18).map(([a,b])=>[a*.91,b]);
    m.ring(x,t+.309+.018*k,z,rim,rim,.014,Ee('#b19264'),{mat:12,cap:false});
  }
}

// The exposed southwest return of the outer river wall. Keep the entire
// stair in water tiles south of the berth. The gate to the canal stays open.
function mhBabylonSteps(m,t){
  const R=mhRng(112),cx=2.5,cz=9.35, top=Ee('#d5c09e');
  for(let j=0;j<4;j++){
    const radius=.448+(3-j)*.176,hi=.026+j*.073;
    const p=(u,r)=>[-Math.cos(u)*r,Math.sin(u)*r];
    const n=j<2?7:5;
    for(let k=0;k<n;k++){
      const a=(k+.009)*Math.PI/(2*n), b=(k+.991)*Math.PI/(2*n);
      const ring=r=>[p(a,.008),p(a,r),p(b,r),p(b,.008)];
      const c=Ee(['#665e48','#958363','#aa936d','#c2a881'][j],.91+.15*R());
      m.ring(cx,t+hi-.103,cz,ring(radius),ring(radius),.096,c,{mat:U.rubble,cap:false});
      m.ring(cx,t+hi-.007,cz,ring(radius),ring(radius-.009),.007,c,
        {mat:U.rubble,capCol:j===3?top:c});
    }
    for(let k=0;k<3;k++)m.box(cx-radius+.09,t+hi-.109,cz-.22-.44*k,.178,.437,.108,
      Ee(['#716549','#a99973','#b6a27e','#cbb88a'][j]),U.rubble);
  }
}

// Dry unloading area between the moorings. Constrained to the original
// stone ledge. The sacks' seams and form are an interpretation of bagged cargo.
function mhBabylonBags(m,t){
  const R=mhRng(2670), hemp=Ee('#945f33');
  for(let i=0;i<8;i++){
    const x=2.16+.205*(i%2),z=6.67+.273*Math.floor(i/2)+R()*.021;
    const h=.25+.064*R(),y=t+.245;
    const cloth=Ee(['#c7a879','#d7bd8c','#b99760'][i%3],.9+.11*R());
    const lean=(R()-.5)*.05;
    const ring=(r,shift)=>Nh(r,11,i*.71).map(([a,b])=>[a*.81+shift,b]);
    const rows=[[0,.078,0],[.034,.113,0],[h*.57,.12,0],[h*.85,.089,lean],[h,.023,lean],[h+.034,.042,lean]];
    for(let k=1;k<rows.length;k++){
      const [lo,a,u]=rows[k-1],[hi,b,v]=rows[k];
      m.ring(x,y+lo,z,ring(a,u),ring(b,v),hi-lo,cloth,{cap:k===5,capCol:hemp,
        mat:U.rubble,shade:j=>(j%3?.97:.86)*(k===1?.64:1)});
    }
    m.cylinder(x+lean,y+h-.01,z,.033,.031,.02,9,hemp,0,U.rubble);
  }
}

// Roman Egypt, Nile side of the canal mouth. Compressed to the river tiles.
// A furled square sail on a braced yard, with a small mixed deck load.
// The stays, cargo and exact sheer are conjectural. No collision or save data.
function mhNileTrader(m,t){
  const rand=mhRng(2140),x=1.16,z=7.4;
  const p=(u,h,v)=>[x+u,t+h,z+v],timber=12,mat=U.rubble;
  const tar=Ee('#402d26'),oak=Ee('#7c4931'),rail=Ee('#aa7345');
  const flax=Ee('#ad8a59'),line=Ee('#62452e'),sail=Ee('#e0c996'),tie=Ee('#855836');
  const shade=(c,f)=>c.map(a=>a*f);
  // Axis-aligned cross sections around a 3D spar or line.
  function rod(a,b,r,col,n=5,r2=r,material=timber){
    const dir=b.map((q,i)=>q-a[i]), len=Math.hypot(...dir);
    const [u,v,w]=dir.map(q=>q/len), d=Math.hypot(u,w);
    const ca=d>1e-8?w/d:1,sa=d>1e-8?u/d:0;
    const A=[],B=[];
    for(let j=0;j<n;j++){
      const sn=Math.sin(j*2*Math.PI/n),cs=Math.cos(j*2*Math.PI/n);
      const tangent=[ca*cs-v*sa*sn,d*sn,-sa*cs-v*ca*sn];
      A.push(a.map((q,k)=>q+r*tangent[k]));
      B.push(b.map((q,k)=>q+r2*tangent[k]));
    }
    m.stitch(A,B,col,a,material);
  }
  function sag(a,b,r,fall,col=line){
    let q=a;
    for(let i=1;i<=6;i++){
      const f=i/6,g=a.map((v,k)=>v+f*(b[k]-v)-(k===1?4*f*(1-f)*fall:0));
      rod(q,g,r,col,4,r,mat);q=g;
    }
  }
  const sheer=v=>.263+(v<0?.21:.306)*Math.pow(Math.abs(v/1.67),4);
  const beam=v=>.417*(1-.96*Math.pow(Math.abs(v/1.67),v<0?2.42:3.05));
  // Smooth outer planking, distinct wetted strakes, wale and inner face.
  const planks=[tar,Ee('#4b3728'),Ee('#654431'),oak,Ee('#915d3a'),
    Ee('#a16c42'),tar,Ee('#873c28'),rail,tar,Ee('#c18b56'),oak,tar];
  for(const side of [-1,1]){
    let last;
    for(let j=0;j<=26;j++){
      const v=(j-13)*1.67/13,W=beam(v),H=sheer(v),h=H-.263;
      const section=[[0,-.132],[.78*W,-.106],[.88*W,.01],[.91*W,.054],
        [.94*W,.10],[.96*W,.15],[.975*W,.197],[.975*W,.205],[W,.232],
        [W+.011,.237],[W+.011,.264],[W-.014,.268],[W*.91,.14],[0,.10]];
      const row=section.map(([a,b])=>p(side*a,h+b,v));
      if(last)for(let i=0;i<planks.length;i++){
        const ref=i===10?p(0,-.3,v):i>=11?p(side,.36,v):p(0,h+.105,v);
        m.quad(last[i],row[i],row[i+1],last[i+1],shade(planks[i],.94+.12*rand()),ref,timber);
      }
      last=row;
    }
    // Thwarts, thole pieces, steering oars and a flared stern.
    for(let j=-5;j<=5;j++){
      const v=j*.244;
      m.box(...p(side*(beam(v)*.90),.135,v),.027,.033,sheer(v)-.12,oak,timber,rail);
    }
    const end=side*1.67;
    m.box(...p(0,sheer(end)-.37,end),.045,.046,.445,oak,timber,rail);
    const v=side*1.17,H=sheer(v);
    m.box(...p(0,H-.042,v),beam(v)*2,.138,.045,rail,timber);
    m.cylinder(...p(.147,H,v),.027,.023,.10,7,oak,0,timber);
    for(let k=0;k<3;k++)m.cylinder(...p(.147,H+.019+.013*k,v),.032,.032,.012,8,flax,0,mat);
    sag(p(.147,H+.039,v),[2.23,t+.31,side===-1?6.14:8.4],.009,.064,flax);
  }
  for(let j=-12;j<=12;j++){
    const v=.12*j;
    m.box(...p(0,.108+.65*(sheer(v)-.263),v),1.84*beam(v),.118,.024,
      shade(rail,.61+.28*rand()),timber);
  }
  // A steering oar rests against the aft quarter. A broad blade dips below water.
  m.box(...p(-.304,.257,.95),.254,.06,.055,oak,timber);
  rod(p(-.28,.611,.78),p(-.548,-.112,1.244),.016,rail,7,.022);
  rod(p(-.439,.187,1.051),p(-.558,-.137,1.26),.028,oak,5,.052);
  rod(p(-.285,.552,.81),p(-.113,.554,.81),.015,rail);
  // Low stowage: fibre sacks behind the mast and six closed pottery jars
  // secured in a rack forward of it.
  for(const sign of [-1,1]){
    m.box(...p(sign*.269,.133,.37),.026,.85,.145,oak,timber,rail);
    m.box(...p(0,.133,.37+sign*.413),.52,.026,.145,rail,timber);
  }
  for(let i=0;i<6;i++){
    const u=(i%3-1)*.15,v=-.86+Math.floor(i/3)*.19;
    const clay=Ee(i%2?'#af633d':'#bd7951',.86+.18*rand());
    const profile=[[.13,.022],[.215,.059],[.30,.067],[.328,.048],[.346,.021],[.389,.021],[.396,.029],[.411,.029]];
    for(let k=1;k<profile.length;k++){
      const [y,r]=profile[k-1],[h,s]=profile[k];
      m.ring(x+u,t+y,z+v,Nh(r,8),Nh(s,8),h-y,clay,{mat,cap:k===7,capCol:tar});
    }
    for(const a of [-1,1]){
      const elbow=p(u+a*.059,.379,v);
      rod(p(u+a*.052,.318,v),elbow,.007,clay,4,.008,mat);
      rod(elbow,p(u+a*.018,.38,v),.008,clay,4,.007,mat);
    }
  }
  for(const a of [-1,1]){
    m.box(...p(.235*a,.144,-.77),.023,.425,.126,rail,timber);
    m.box(...p(0,.144,-.77+.204*a),.45,.018,.126,oak,timber,rail);
    for(let j=0;j<4;j++){
      const u=a*.124,v=.079+.193*j,h=.361+rand()*.048;
      const bag=Ee(j%2?'#c4a372':'#cfae79',.91+.15*rand());
      const rows=[[.14,.091],[.302,.11],[h-.027,.095],[h+.011,.02],[h+.029,.043]];
      for(let k=1;k<rows.length;k++){
        const [lo,b]=rows[k-1],[hi,c]=rows[k];
        const seam=r=>Nh(r,8,.19*j).map(([X,Z])=>[X*1.14,Z*.91]);
        m.ring(x+u,t+lo,z+v,seam(b),seam(c),hi-lo,bag,
          {cap:k===4,mat,shade:i=>i%3===0?.88:1});
      }
      m.cylinder(...p(u,h+.004,v),.034,.026,.01,7,tie,0,mat);
    }
  }
  // Single mast, foot, stays. Angle the yard inboard for mooring.
  const step=-.313;
  m.box(...p(0,.132,step),.153,.155,.094,oak,timber);
  m.cylinder(...p(0,.153,step),.047,.022,1.64,10,rail,0,timber,oak);
  for(const h of [.247,.271,1.405,1.428,1.687,1.711])
    m.cylinder(...p(0,h,step),h<1?.052:.032,h<1?.052:.032,.018,8,tie,0,mat);
  const top=p(0,1.701,step), spar=(u,h=0,w=0)=>p(.535*u-.064+.845*w,1.391+.042*u+h,step+.845*u-.535*w);
  rod(p(0,1.39,step),spar(0),.028,tie,7,.03,mat);
  for(const a of [-1,1]){
    sag(top,p(0,sheer(a*1.67)+.04,a*1.67),.0065,.032);
    sag(top,p(a*beam(.244)*.9,.268,.244),.005,.018);
    sag(top,spar(a*.604),.006,.011);
    rod(spar(0),spar(a*1.09),.025,oak,8,.016);
    sag(spar(a*1.062),p(a*.214,sheer(a*1.17),a*1.17),.005,.052);
  }
  // The bunt droops between its ties. Each pleat follows the yard.
  let prev;
  for(let j=0;j<=48;j++){
    const u=(j-24)/24, puff=Math.sin(Math.PI*j/6)**2;
    const r=(.036+.025*puff)*(1-.43*u*u);
    const section=[];
    for(let k=0;k<10;k++){
      const f=k*Math.PI/5;
      section.push(spar(u,-r+.92*r*Math.sin(f),r*Math.cos(f)));
    }
    if(prev)for(let k=0;k<10;k++){
      const next=(k+1)%10;
      m.quad(prev[k],prev[next],section[next],section[k],
        shade(sail,(k%2?.88:1.03)*(.94+.08*puff)),spar(u,-r),mat);
    }
    if(j%6===0)rod(spar(u-.008,-r*.6),spar(u+.008,-r*.6),r*1.59+.003,tie,8,r*1.59+.003,mat);
    prev=section;
  }
}

// Inspection backdrop only. The game's street grid and buildings are
// supplied by the city map. Leave the canal and unloading face clear.
function mhBabylonStorefront(m,side,h){
  const wood=12, clay=11, palm=Ee('#826046'), fibre=Ee('#ba975d'), deep=Ee('#574131');
  const R=mhRng(72+side),z=5+side*2.63;
  const start=side===1?3.04:3.3;
  const block=(u,y,v,w,d,H,c,k)=>m.box(start+u,y,z+v,w,d,H,c,k);
  // Partial sunshade. Lintels, joist tails, shadows inside the woven edge.
  for(let j=-2;j<=2;j++){
    const v=j*.612, roof=1.674;
    if(!(j%2)){
      block(-.41,.22,v,.065,.067,1.41,palm,wood);
      block(-.41,.225,v,.128,.132,.15,Ee('#ad9168'),U.rubble);
    }
    block(-.19,1.61,v,.92,.069,.071,deep,wood);
    if(j===2)continue;
    for(let n=0;n<15;n++){
      if(j===1&&n>10)continue;
      const a=v+n*.0406, dip=.034*Math.sin(n*Math.PI/15);
      block(-.17,roof-dip,a,.78+.082*R(),.04,.019,fibre.map(c=>c*(.81+.26*R())),U.rubble);
    }
  }
  block(-.411,1.56,0,.09,2.63,.071,palm,wood);
  for(let k=0;k<9;k++)block(.077,h+.188,k*.355-1.4,.39,.12,.127,palm,wood);
  // Patchy upper plaster ends in a broken parapet.
  for(let i=0;i<11;i++)block(.092,h+.47,-1.34+i*.268,.19,.271,.046+.073*R(),Ee('#b19872'),clay);
}

// Floral capital shared by the true-scale exterior. Yellow and red dominate
// the surviving cleaned colour, while the exact capital-to-capital scheme is
// deliberately not claimed.
function esnaFloralCapital(emit,x,y,z,r,h,variant=0){
  const palette=['#d5a842','#a44d36','#d5a842','#4e8171'];
  for(let tier=0;tier<3;tier++){
    const petals=12+(tier===1?4:0),y0=y+h*(.04+tier*.22),y1=y+h*(.29+tier*.23);
    const inner=r*(.62+tier*.09),outer=r*(1.03+tier*.20);
    for(let k=0;k<petals;k++){
      const a=2*Math.PI*(k+(tier&1)*.5)/petals,b=2*Math.PI*(k+.72+(tier&1)*.5)/petals;
      const mid=(a+b)/2,half=.13+tier*.018,col=palette[(variant+tier+k)%palette.length];
      emit([x+Math.cos(a)*inner,y0,z+Math.sin(a)*inner],
        [x+Math.cos(b)*inner,y0,z+Math.sin(b)*inner],
        [x+Math.cos(mid+half)*outer,y1,z+Math.sin(mid+half)*outer],
        [x+Math.cos(mid-half)*outer,y1,z+Math.sin(mid-half)*outer],col);
    }
  }
}

// Esna's surviving pronaos. The 18 interior columns stand in three rows of
// six behind the six-column facade. Capitals are deliberately varied without
// claiming a one-to-one copy of every numbered capital or relief.
function mhEsnaInterior(zone,m,{xi,St,we}) {
  if(zone.id!=='esna_hypostyle')return null;
  const shaft=St('#c7a27e'), deep=St('#8f573f'), yellow=St('#d5a842');
  const red=St('#a44d36'), green=St('#4e8171'), blue=St('#3c6980');
  const accents=[yellow,red,green,blue], xs=[2,4,6,9,11,13], zs=[2,4,6,8];
  for(let row=0;row<zs.length;row++)for(let col=0;col<xs.length;col++){
    const x=xs[col],z=zs[row],base=0,h=3.05;
    m.prism(xi(x,z,.48,14),base,base+.18,shaft,we.ashlar);
    m.prism(xi(x,z,.34,16),base+.18,h-.62,shaft,we.ashlar);
    const theme=accents[(row*2+col)%accents.length];
    for(let ring=0;ring<4;ring++){
      const y=h-.62+ring*.105,r0=.39+ring*.055+((row+col+ring)%2)*.018;
      m.prism(xi(x,z,r0,16,(ring&1)*Math.PI/16),y,y+.085,
        ring===1?theme:shaft,we.ashlar,ring===2?yellow:null);
    }
    for(let petal=0;petal<12;petal++){
      const a=petal*Math.PI/6,ca=Math.cos(a),sa=Math.sin(a),y=h-.17;
      m.quad([x+ca*.26,y,z+sa*.26],[x+ca*.58,y+.02,z+sa*.58],
        [x+ca*.47,y+.27,z+sa*.47],[x+ca*.20,y+.20,z+sa*.20],
        petal%3===0?theme:shaft,we.ashlar,[x,y-.3,z]);
    }
    m.box(x,h+.02,z,1.02,.18,.98,shaft,we.ashlar,yellow);
  }
  // Six east-west architraves divide the roof into the documented seven bays.
  for(let col=0;col<xs.length;col++){
    const x=xs[col];
    m.box(x,3.04,5,.38,.30,7.15,shaft,we.ashlar,deep);
    for(let z=1.72;z<8.32;z+=.55)
      m.box(x,3.342,z,.395,.018,.21,accents[(col+Math.round(z*2))%4],we.plaster);
  }
  // Alternating painted ceiling strips suggest the six astronomical fields.
  for(const side of [-1,1])for(let bay=0;bay<3;bay++){
    const x=7.5+side*(1.18+bay*1.63);
    for(let z=1.6;z<8.45;z+=.42)
      m.box(x,3.356,z,1.22,.012,.26,(Math.round(z*10)+bay)%3===0?blue:yellow,we.plaster);
  }
  return {columns:24,facade:6,interior:18,architraves:6,ceilingFields:6};
}

// Edfu's court has thirty-two columns: twelve down each long side and
// two southern rows of four. Fauerbach found that most capitals are
// composite. The exact plant combination varies from column to column;
// these four restrained variants reproduce that variety without claiming
// a one-to-one epigraphic copy of every capital.
function mhEdfuCourtColumn(m,x,y,z,r,h,shaft,capital) {
  const variant=Math.abs(Math.round(x*91+z*137))%4;
  const shaftH=h*.735, dark=capital.map(v=>v*.82), light=capital.map(v=>Math.min(1,v*1.075));
  m.cylinder(x,y,z,r*1.10,r*.92,shaftH,12,shaft,0,U.ashlar);
  m.cylinder(x,y+shaftH,z,r*.93,r*1.04,h*.055,12,dark,0,U.ashlar);
  m.cylinder(x,y+shaftH+h*.052,z,r*1.02,r*(1.23+variant*.035),h*.073,12,capital,Math.PI/12,U.ashlar);
  const tiers=variant===3?3:2;
  for(let tier=0;tier<tiers;tier++){
    const petals=8+tier*4, y0=y+shaftH+h*(.105+tier*.055), y1=y0+h*(.105-tier*.012);
    const inner=r*(.82+tier*.08), outer=r*(1.42+tier*.15+variant*.035);
    for(let k=0;k<petals;k++){
      const a=2*Math.PI*(k+(tier&1)*.5)/petals, b=2*Math.PI*(k+.72+(tier&1)*.5)/petals;
      const mid=(a+b)/2, spread=.14-tier*.018;
      m.quad([x+Math.cos(a)*inner,y0,z+Math.sin(a)*inner],
        [x+Math.cos(b)*inner,y0,z+Math.sin(b)*inner],
        [x+Math.cos(mid+spread)*outer,y1,z+Math.sin(mid+spread)*outer],
        [x+Math.cos(mid-spread)*outer,y1,z+Math.sin(mid-spread)*outer],
        (k+tier+variant)%3?capital:light,[x,y+shaftH,z],U.ashlar);
    }
  }
  const crownY=y+h*.92;
  m.cylinder(x,crownY-h*.055,z,r*(1.45+variant*.04),r*(1.72+variant*.035),h*.07,12,capital,Math.PI/12,U.ashlar);
  m.box(x,crownY,z,r*3.65,r*3.42,h*.08,shaft,U.ashlar,light);
  return {variant,shaftH};
}

// Kom Ombo as an intact mid-third-century sanctuary, not as the cleared ruin
// visible today.  The 28.5 x 44 m inner temple follows Arnold's published
// dimensions; the forecourt has sixteen columns, and each hypostyle has ten.
// The two cult axes remain distinct through every doorway and end in paired
// sanctuaries.  River positions are interpretive: current research places the
// sanctuary on a plateau between two former Nile arms, but neither third-
// century bank line nor the landing stage has been recovered exactly.
function mhKomOmboTemple(m,x,y,z,s){
  const stone=Ee(s.stone||'#cfb48b'), edge=Ee(s.stone2||'#b89b72');
  const cap=Ee(s.capital||'#d9c29a'), dark=Ee('#2a221b');
  const earth=Ee('#a78c68'), wet=Ee('#416f72'), floor=Ee('#c6aa80');
  const T=y+l(2.35), X=v=>x+l(v), Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,c=stone,mat=U.ashlar,trim=edge)=>m.box(X(cx),yy,Z(cz),l(w),l(d),l(h),c,mat,trim);
  const column=(cx,cz,h=9,r=.72,kind='open')=>ra(m,X(cx),T,Z(cz),l(r),l(h),stone,cap,kind);
  const twinWall=(cz,w,h,doorW=2.7,axis=4.4,depth=1.35)=>{
    const cuts=[-w/2,-axis-doorW/2,-axis+doorW/2,axis-doorW/2,axis+doorW/2,w/2];
    for(let k=0;k<cuts.length-1;k+=2){const a=cuts[k],b=cuts[k+1];if(b>a)box((a+b)/2,T,cz,b-a,depth,h);}
    for(const ax of[-axis,axis]){
      box(ax,T+l(6.4),cz,doorW+1.15,depth,1.1,edge);
      m.quad([X(ax-doorW/2),T+.01,Z(cz+depth/2+.02)],[X(ax+doorW/2),T+.01,Z(cz+depth/2+.02)],
        [X(ax+doorW/2),T+l(6.35),Z(cz+depth/2+.02)],[X(ax-doorW/2),T+l(6.35),Z(cz+depth/2+.02)],dark,[X(ax),T+l(3),Z(cz+2)],U.dark);
    }
  };

  // High alluvial/desert terrace and the two channels that bounded it.
  m.frustum(x,y-.04,Z(-40),l(92),l(112),l(78),l(101),l(2.4),earth,U.rubble,floor,U.rubble);
  for(const side of[-1,1])m.quad([X(side*38),y+.035,Z(10)],[X(side*54),y+.035,Z(10)],
    [X(side*50),y+.035,Z(-94)],[X(side*35),y+.035,Z(-94)],wet,[x,y-4,Z(-40)],U.sea);
  // Low access ramps are plausible necessities; their exact courses are lost.
  for(let k=0;k<7;k++)box(0,y+l(k*.34),7.8-k*.95,17-k*.8,1.25,.34,k%2?edge:stone);

  // Three-metre stone enclosure, rectangular court and Ptolemy XII gate zone.
  box(-23,T, -35.5,3,85,4.2,edge); box(23,T,-35.5,3,85,4.2,edge);
  box(0,T,-78,49,3,4.2,edge); twinWall(7,49,9.2,3.1,4.8,2.7);
  // Sixteen columns: five on either side and three along each transverse side.
  for(const sx of[-18,18])for(let k=0;k<5;k++)column(sx,-1-k*6.1,7.7,.68);
  for(const zz of[-2,-27.5])for(const xx of[-9,0,9])column(xx,zz,7.7,.68);
  box(0,T-.02,-14.8,43,27,.18,floor,U.ashlar);
  for(const sx of[-18,18])box(sx,T+l(7.7),-14.8,3.2,28,1.05,edge);

  // The 28.5 x 44 m temple proper: pronaos and two ten-column halls.
  const sideWall=(cx,cz,d,h)=>box(cx,T,cz,1.55,d,h);
  twinWall(-29,28.5,12.7,2.75,4.35,1.55);
  sideWall(-13.72,-51,44,11.4); sideWall(13.72,-51,44,11.4);
  const row5=(zz,h=9.7)=>[-10.4,-5.2,0,5.2,10.4].forEach(xx=>column(xx,zz,h,.78,'open'));
  row5(-32.3,10.4); row5(-35.9,10.4);
  row5(-39.5,8.9); row5(-43.1,8.9);
  // Screen walls leave both processional axes open, and low side screens make
  // the dual facade legible from the court.
  for(const xx of[-7.8,0,7.8])box(xx,T,-30.05,3.2,1.0,4.8,edge);
  box(0,T+l(11.1),-36.5,28.5,15.0,1.2,edge);
  for(const zz of[-32.5,-36.1,-39.7,-43.3])box(0,T+l(9.7),zz,28.5,1.15,.9,edge);

  // Three transverse rooms, then paired bark sanctuaries within an ambulatory.
  for(const zz of[-46,-50,-54])twinWall(zz,28.5,8.7,2.45,4.35,1.25);
  twinWall(-58,28.5,8.7,2.35,4.35,1.25);
  twinWall(-73,28.5,8.7,2.35,4.35,1.25);
  // Divider and sanctuary side walls; paired dark granite pedestals survive as
  // the visual endpoints of the two axes.
  box(0,T,-65.5,1.15,15,8.7,edge);
  for(const ax of[-4.35,4.35]){
    box(ax,T+.02,-68.2,2.9,4.0,.72,Ee('#514c49'),U.granite);
    box(ax,T+.02,-71.0,6.3,2.8,6.6,stone);
  }
  box(0,T+l(8.7),-59.5,28.5,27.0,1.0,edge);
  // Roof stairs and service rooms are compressed into the east ambulatory.
  for(let k=0;k<6;k++)box(10.8,T+l(k*.58),-59.2-k*.62,4.1,1.1,.6,k%2?stone:edge);

  return {height:l(15.1),prim:{cx:x,cz:Z(-4),ax:l(25),az:l(12),y0:y,h:l(11),tx:l(8),tz:l(8)}};
}

// Philae in its original First Cataract setting, before the modern transfer
// to Agilkia.  The island outline follows the 385 x 176 m dimensions and the
// elongated form in Lyons' 1896 survey; small shoreline bends are necessarily
// interpretive.  The processional court is documented much more closely:
// Kockelmann 2012 gives 77 m / 32 columns for the west colonnade and
// 42 m / 16 columns for the unfinished east colonnade.  Trajan's kiosk is the
// documented c. 15 x 20 m, 14-column, unfinished pavilion.  The northern
// additions distinguish the measured Augustan podium temple, the Hathor
// temple's Ptolemaic rooms and Augustan twelve-column vestibule, and the
// Claudian-Neronian Harendotes shrine.  No churches, Diocletianic arch,
// modern dam waterline or Agilkia landscaping are shown.
function mhPhilaeIsland(m,x,y,z,s){
  const sandstone=Ee(s.stone||'#dccaa4'), edge=Ee(s.stone2||'#c6b089');
  const cap=Ee(s.capital||'#e2d2ad'), granite=Ee('#796b62');
  const earth=Ee('#aa8e68'), wet=Ee('#386e77'), dark=Ee('#29231d');
  const X=v=>x+l(v), Z=v=>z+l(v), Y=v=>y+l(v);
  const rel=a=>a.map(([a,b])=>[l(a),l(b)]);
  const beam=(a,b,w,h,yy=0,col=edge)=>{
    const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,nx=-dz/L*w/2,nz=dx/L*w/2;
    const p=[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]];
    const cx=p.reduce((q,v)=>q+v[0],0)/4,cz=p.reduce((q,v)=>q+v[1],0)/4;
    m.ring(X(cx),Y(yy),Z(cz),rel(p.map(v=>[v[0]-cx,v[1]-cz])),rel(p.map(v=>[v[0]-cx,v[1]-cz])),l(h),col,{mat:U.ashlar,center:[X(cx),Y(yy+h/2),Z(cz)]});
  };

  // Broad water sheet and the original island's granite/alluvial body. The
  // temple axis occupies the southern half; the long, less monumental north
  // end is retained so the island reads as a place rather than a display plinth.
  // Two centimetres above the inspection ground keeps the river visible in
  // both the WebGL world and the deterministic CPU fallback.
  m.quad([X(-245),Y(.02),Z(150)],[X(135),Y(.02),Z(150)],[X(135),Y(.02),Z(-310)],[X(-245),Y(.02),Z(-310)],wet,[x,Y(-8),Z(-60)],U.sea);
  const shore=[[-31,112],[34,108],[65,70],[82,-12],[86,-92],[70,-190],[45,-268],[-34,-274],[-66,-220],[-82,-120],[-78,-25],[-62,65]];
  const upper=shore.map(([a,b])=>[a*.91,b<0?b*.985:b*.93]);
  m.ring(x,Y(-.82),z,rel(shore),rel(upper),l(.94),earth,{mat:U.rubble,capCol:Ee('#b89b73'),center:[x,Y(-.35),z]});

  // Cataract granite at the margins.  Positions are compositional within the
  // surveyed outline, not claims for individual exposed rocks in the 250s CE.
  for(const [rx,rz,rw,rd,rh] of [[-73,30,12,17,2.6],[73,-75,15,20,3.1],[-62,-205,13,19,2.4],[58,74,10,15,2.1],[-48,94,8,11,1.8]])
    m.frustum(X(rx),Y(-.05),Z(rz),l(rw),l(rd),l(rw*.62),l(rd*.58),l(rh),granite,U.bedrock,Ee('#93847a'),U.rubble);

  // Paved trapezoidal festival court south of the first pylon.
  m.quad([X(-23),Y(.08),Z(2)],[X(23),Y(.08),Z(2)],[X(34),Y(.08),Z(78)],[X(-38),Y(.08),Z(78)],Ee('#c9af86'),[x,Y(8),Z(35)],U.ashlar);

  const column=(cx,cz,h=6.9,r=.58,kind='open')=>ra(m,X(cx),Y(.09),Z(cz),l(r),l(h),sandstone,cap,kind);
  // Western colonnade: 77 m, 32 shafts, backing wall with twelve openings.
  for(let k=0;k<32;k++){
    const f=k/31,cz=2+77*f,cx=-23-10*f;
    column(cx,cz,7.2,.62,k%4===0?'papyrus':'open');
  }
  beam([-29,1],[-40,80],1.45,6.4,.08,sandstone);
  for(let k=0;k<12;k++){
    const f=(k+.5)/12,cx=-29-11*f,cz=1+79*f;
    m.quad([X(cx-.08),Y(.15),Z(cz-1.1)],[X(cx+.08),Y(.15),Z(cz-1.1)],[X(cx+.08),Y(3.7),Z(cz-1.1)],[X(cx-.08),Y(3.7),Z(cz-1.1)],dark,[x,Y(2),z],U.dark);
  }
  beam([-23,1],[-33,79],1.25,1.0,7.15,edge);

  // Eastern colonnade: 42 m and 16 shafts.  Its abrupt southern end and lack
  // of a continuous architrave signal the ancient work's unfinished state.
  for(let k=0;k<16;k++){
    const f=k/15,cz=1+42*f,cx=23+5*f;
    column(cx,cz,6.7,.6,k<6?'open':'papyrus');
    if(k<6) m.box(X(cx),Y(6.78),Z(cz),l(2.2),l(1.15),l(.72),edge,U.ashlar);
  }
  beam([29,1],[34,43],1.25,5.9,.08,sandstone);

  // Three small sanctuaries stood behind and beside the processional court.
  // Their relationship to the colonnade follows Lyons' island survey and the
  // AEGARON plan reproduced by Kockelmann.  Heights and most lost upper work
  // remain interpretive, so the model keeps their roof-lines incomplete.

  // Arensnuphis: a Nubian sanctuary already present under Ptolemy IV, then
  // enlarged by Arqamani II and several Ptolemies.  The axial four-room form
  // and broader southern forepart follow the 1:125 AEGARON reconstruction;
  // Ptolemy VIII's added rear room and enlarged passage are kept legible.
  // Tiberian texts on the enclosure distinguish Arensnuphis in the south from
  // Osiris in the north, represented here by restrained red and blue bands.
  const rx=-49,rz=58,rw=12.2,rd=29.5;
  m.box(X(rx),Y(.10),Z(rz),l(rw+3.2),l(rd+2.8),l(.38),edge,U.ashlar);
  // Low protective temenos wall; its mud-brick texture is documented in the
  // plan, while the exact third-century height and erosion are reconstructed.
  for(const side of [-1,1])m.box(X(rx+side*(rw/2+1.25)),Y(.12),Z(rz),l(.62),l(rd+2.2),l(2.35),Ee('#9e6748'),U.mudbrick);
  m.box(X(rx),Y(.12),Z(rz-rd/2-1.1),l(rw+3.1),l(.62),l(2.35),Ee('#9e6748'),U.mudbrick);
  // Southern, wider forepart with two columns and low screen walls.
  for(const zz of [rz+rd/2-3.1,rz+rd/2-8.1])for(const xx of [rx-3.5,rx+3.5])column(xx,zz,5.5,.53,zz>rz+10?'open':'papyrus');
  for(const zz of [rz+rd/2-3.1,rz+rd/2-8.1]){
    m.box(X(rx-5.2),Y(.15),Z(zz),l(.7),l(6.4),l(5.2),sandstone,U.ashlar);
    m.box(X(rx+5.2),Y(.15),Z(zz),l(.7),l(6.4),l(5.2),sandstone,U.ashlar);
  }
  // Four successive rooms; the northernmost is the later Ptolemy VIII addition.
  for(const zz of [rz+4.6,rz-2.0,rz-8.3])m.box(X(rx),Y(.14),Z(zz),l(rw),l(.72),l(5.15),sandstone,U.ashlar);
  m.box(X(rx),Y(.14),Z(rz-rd/2+.45),l(rw),l(.75),l(5.15),sandstone,U.ashlar);
  for(const side of [-1,1])m.box(X(rx+side*(rw/2-.35)),Y(.14),Z(rz-2.1),l(.72),l(24.1),l(5.15),sandstone,U.ashlar);
  // Door openings are inset as dark lintelled slots, including the widened
  // passage to the added rear chamber.
  for(const [zz,w] of [[rz+4.6,2.1],[rz-2.0,2.35],[rz-8.3,3.25]]){
    m.box(X(rx),Y(.15),Z(zz+.03),l(w),l(.8),l(3.5),dark,U.dark);
    m.box(X(rx),Y(3.72),Z(zz+.03),l(w+1.0),l(.9),l(.55),edge,U.ashlar);
  }
  for(let j=0;j<4;j++){
    const zz=rz-12+j*7.2;
    m.quad([X(rx-rw/2+.01),Y(.75),Z(zz-1.8)],[X(rx-rw/2+.01),Y(.75),Z(zz+1.8)],[X(rx-rw/2+.01),Y(2.15),Z(zz+1.8)],[X(rx-rw/2+.01),Y(2.15),Z(zz-1.8)],j<2?Ee('#4e7182'):Ee('#934d3b'),[X(rx),Y(2),Z(rz)],U.plaster);
  }

  // Mandulis chapel, one of the sanctuaries reached through the six doors in
  // the unfinished east colonnade.  Its attested mid-second-century BCE cult
  // is represented by a modest two-room chapel rather than a monumental gate.
  const mx=39.2,mz=24.5,mw=9.0,md=10.8;
  m.box(X(mx),Y(.11),Z(mz),l(mw+1.2),l(md+1.1),l(.36),edge,U.ashlar);
  for(const side of [-1,1])m.box(X(mx+side*mw/2),Y(.13),Z(mz),l(.68),l(md),l(4.25),sandstone,U.ashlar);
  m.box(X(mx),Y(.13),Z(mz-md/2),l(mw),l(.7),l(4.25),sandstone,U.ashlar);
  m.box(X(mx),Y(.13),Z(mz+1.0),l(mw),l(.68),l(4.25),sandstone,U.ashlar);
  // West-facing doorway opens directly from the common colonnade vestibule.
  m.box(X(mx-mw/2-.03),Y(.14),Z(mz+3.4),l(.75),l(2.35),l(3.15),dark,U.dark);
  m.box(X(mx-mw/2-.02),Y(3.32),Z(mz+3.4),l(.82),l(3.1),l(.48),edge,U.ashlar);
  // Solar disk emblem is schematic, not a facsimile of a surviving relief.
  {
    const c=[X(mx-mw/2-.41),Y(2.35),Z(mz-.8)], ring=Nh(l(.62),12).map(([u,v])=>[c[0]-.012,c[1]+u,c[2]+v]);
    for(let j=0;j<12;j++)m.tri(c,ring[j],ring[(j+1)%12],Ee('#b99136'),[X(mx),Y(2.2),Z(mz)],U.plaster);
  }

  // Imhotep's small royal foundation of Ptolemy V and Cleopatra I at the
  // north end of the first east colonnade.  The compact two-room plan follows
  // Lyons' published survey; a wider outer doorway and narrower inner door
  // make the cult axis visible.  The royal birth association is documentary,
  // but the offering-table furniture is reconstructed.
  const ix=39.8,iz=48.7,iw=9.6,id=13.4;
  m.box(X(ix),Y(.11),Z(iz),l(iw+1.0),l(id+1.0),l(.42),edge,U.ashlar);
  for(const side of [-1,1])m.box(X(ix+side*iw/2),Y(.14),Z(iz),l(.72),l(id),l(4.9),sandstone,U.ashlar);
  m.box(X(ix),Y(.14),Z(iz-id/2),l(iw),l(.72),l(4.9),sandstone,U.ashlar);
  m.box(X(ix),Y(.14),Z(iz+.9),l(iw),l(.72),l(4.9),sandstone,U.ashlar);
  m.box(X(ix-iw/2-.02),Y(.15),Z(iz+4.35),l(.76),l(2.75),l(3.45),dark,U.dark);
  m.box(X(ix-iw/2-.01),Y(3.62),Z(iz+4.35),l(.85),l(3.55),l(.52),edge,U.ashlar);
  m.box(X(ix),Y(.16),Z(iz+.92),l(2.1),l(.82),l(3.15),dark,U.dark);
  m.box(X(ix),Y(3.34),Z(iz+.91),l(3.05),l(.9),l(.48),edge,U.ashlar);
  // Low altar in the inner room; no later Christian door cuts or painted
  // saints are included in the third-century state.
  m.box(X(ix+1.6),Y(.18),Z(iz-3.3),l(2.25),l(1.35),l(.92),granite,U.ashlar);
  m.box(X(ix+1.6),Y(1.1),Z(iz-3.3),l(2.65),l(1.65),l(.18),edge,U.ashlar);

  // Southern landing stair and low quay: a functional reconstruction at the
  // documented processional approach; exact 3rd-century water level is unknown.
  for(let k=0;k<7;k++)m.box(X(-3),Y(-.03+k*.13),Z(93-k*1.25),l(20-k*.65),l(1.35),l(.16),k%2?edge:sandstone,U.ashlar);
  beam([-38,79],[-28,101],1.8,2.0,-.02,edge);
  beam([-28,101],[25,103],1.8,1.8,-.02,edge);

  // Kiosk of Nectanebo I at the southwest corner of the approach (compressed
  // footprint, because its detailed elevations are outside this pass).
  for(const [cx,cz] of [[-28,87],[-20,87],[-28,99],[-20,99]])column(cx,cz,5.2,.62,'papyrus');
  beam([-30,85],[-18,85],1.1,.8,5.25,edge); beam([-30,101],[-18,101],1.1,.8,5.25,edge);

  // Trajan's kiosk, east of the Isis temple: 14 perimeter columns (five on
  // north/south, four on east/west, with shared corners) and unfinished screen
  // walls.  No hypothetical completed roof is added.
  const kx=48,kz=-22,kw=15,kd=20,kh=12.4,pts=[];
  for(let j=0;j<5;j++){const xx=kx-kw/2+j*kw/4;pts.push([xx,kz-kd/2],[xx,kz+kd/2]);}
  for(let j=1;j<3;j++){const zz=kz-kd/2+j*kd/3;pts.push([kx-kw/2,zz],[kx+kw/2,zz]);}
  m.box(X(kx),Y(.13),Z(kz),l(kw+2),l(kd+2),l(.7),edge,U.ashlar);
  for(let j=0;j<pts.length;j++)column(pts[j][0],pts[j][1],kh,.82,j%3===0?'papyrus':'open');
  for(const [[ax,az],[bx,bz]] of [[[kx-kw/2,kz-kd/2],[kx+kw/2,kz-kd/2]],[[kx-kw/2,kz+kd/2],[kx+kw/2,kz+kd/2]],[[kx-kw/2,kz-kd/2],[kx-kw/2,kz+kd/2]],[[kx+kw/2,kz-kd/2],[kx+kw/2,kz+kd/2]]])
    beam([ax,az],[bx,bz],1.15,.95,kh,edge);
  for(const zz of [kz-6.7,kz,kz+6.7]){
    m.box(X(kx-kw/2),Y(.16),Z(zz),l(1.0),l(4.4),l(3.7),sandstone,U.ashlar);
    m.box(X(kx+kw/2),Y(.16),Z(zz),l(1.0),l(4.4),l(3.7),sandstone,U.ashlar);
  }

  // Temple of Hathor east of the Isis sanctuary.  The exact lost outline is
  // not recoverable.  What is shown follows the documented sequence: two
  // Ptolemaic rooms and a two-column vestibule, a later eastern room, and an
  // Augustan forecourt with six columns on both long sides and screen walls.
  const hx=46,hz=-67;
  m.box(X(hx),Y(.11),Z(hz),l(34),l(16),l(.42),edge,U.ashlar);
  for(const side of [-1,1])for(let j=0;j<6;j++){
    const xx=31+j*4.2,zz=hz+side*6.2;
    column(xx,zz,6.2,.57,j%2?'open':'papyrus');
    if(j<5)m.box(X(xx+2.1),Y(.17),Z(zz),l(3.25),l(.55),l(2.7),sandstone,U.ashlar);
  }
  // Three successive rooms; wall heights are interpretive because the
  // sanctuary had already suffered heavy losses before modern recording.
  for(const [xx,ww] of [[57.5,5],[63,5],[68.5,5]]){
    m.box(X(xx),Y(.12),Z(hz-5.7),l(ww),l(.75),l(5.4),sandstone,U.ashlar);
    m.box(X(xx),Y(.12),Z(hz+5.7),l(ww),l(.75),l(5.4),sandstone,U.ashlar);
  }
  m.box(X(71),Y(.12),Z(hz),l(.85),l(12.1),l(5.4),sandstone,U.ashlar);
  for(const zz of [hz-2.7,hz+2.7])column(54.3,zz,5.7,.62,'open');
  // Restrained red/blue bands indicate the documented Augustan offering and
  // music programme without copying an unpublished block arrangement.
  for(let j=0;j<5;j++)for(const side of [-1,1])m.quad(
    [X(32+j*4.2),Y(.7),Z(hz+side*5.91)],[X(34+j*4.2),Y(.7),Z(hz+side*5.91)],
    [X(34+j*4.2),Y(2.15),Z(hz+side*5.91)],[X(32+j*4.2),Y(2.15),Z(hz+side*5.91)],
    j%2?Ee('#8d4d3b'):Ee('#4e6f80'),[X(45),Y(2),Z(hz)],U.plaster);

  // Harendotes (Horus the Avenger), west of the Isis temple.  Metropolitan
  // Museum blocks document four facade columns joined to the side walls by
  // screens; Claudius and Nero decorated it.  Length, roof and wall height are
  // therefore explicit reconstruction rather than measured survivals.
  const arx=-52,arz=-103;
  m.box(X(arx),Y(.11),Z(arz),l(15),l(11),l(.48),edge,U.ashlar);
  for(const zz of [arz-4.2,arz-1.4,arz+1.4,arz+4.2])column(arx+5.6,zz,5.9,.54,'open');
  m.box(X(arx-1.2),Y(.14),Z(arz-5),l(9.2),l(.72),l(5.8),sandstone,U.ashlar);
  m.box(X(arx-1.2),Y(.14),Z(arz+5),l(9.2),l(.72),l(5.8),sandstone,U.ashlar);
  m.box(X(arx-5.9),Y(.14),Z(arz),l(.72),l(10.7),l(5.8),sandstone,U.ashlar);
  for(const zz of [arz-2.8,arz,arz+2.8])m.box(X(arx+4.9),Y(.16),Z(zz),l(.6),l(2.05),l(2.35),sandstone,U.ashlar);
  beam([arx+4.9,arz-5],[arx+4.9,arz+5],1.0,.72,5.85,edge);

  // Augustus' temple in the north-east: Pfeiffer gives a 9.7 x 16.7 m,
  // 1.25 m-high podium, 7.8 x 10.1 m naos, central stair and tetrastyle
  // pronaos in antis.  Unfluted Corinthian columns on Attic bases stand below
  // a Doric triglyph architrave, preserving its deliberately hybrid order.
  const ax=32,az=-194,aw=9.7,ad=16.7;
  m.box(X(ax),Y(.1),Z(az),l(aw),l(ad),l(1.25),granite,U.ashlar);
  for(let j=0;j<5;j++)m.box(X(ax),Y(.02+j*.22),Z(az+ad/2+1.5-j*.55),l(aw*.52+j*.22),l(1.15),l(.24),j%2?edge:sandstone,U.ashlar);
  m.box(X(ax),Y(1.34),Z(az-2.0),l(7.8),l(10.1),l(.25),edge,U.ashlar);
  m.box(X(ax-aw*.42),Y(1.34),Z(az-2.0),l(.68),l(10.1),l(5.8),sandstone,U.ashlar);
  m.box(X(ax+aw*.42),Y(1.34),Z(az-2.0),l(.68),l(10.1),l(5.8),sandstone,U.ashlar);
  m.box(X(ax),Y(1.34),Z(az-7.05),l(aw*.85),l(.72),l(5.8),sandstone,U.ashlar);
  for(let j=0;j<4;j++)column(ax-aw*.36+j*aw*.24,az+5.7,5.25,.48,'open');
  beam([ax-aw*.45,az+5.7],[ax+aw*.45,az+5.7],.92,.72,6.58,edge);
  for(let j=0;j<7;j++)m.box(X(ax-aw*.39+j*aw*.13),Y(6.64),Z(az+6.18),l(.43),l(.26),l(.6),j%2?dark:edge,U.ashlar);
  m.box(X(ax),Y(.08),Z(az+12.2),l(3.5),l(3.1),l(.34),granite,U.ashlar);

  // Hadrian's Gate faces Biga and acted as the departure point for the bark
  // visiting the Abaton.  The western landing and boat make the route legible;
  // their precise third-century timber, paint and water level are unknown.
  const gx=-68,gz=-52;
  m.box(X(gx),Y(.12),Z(gz-5.1),l(3.3),l(4.2),l(7.8),sandstone,U.ashlar);
  m.box(X(gx),Y(.12),Z(gz+5.1),l(3.3),l(4.2),l(7.8),sandstone,U.ashlar);
  m.box(X(gx),Y(7.42),Z(gz),l(3.3),l(14.4),l(1.25),edge,U.ashlar);
  for(let j=0;j<6;j++)m.box(X(gx-4.2-j*.86),Y(-.02+j*.1),Z(gz),l(.92),l(10-j*.55),l(.13),j%2?edge:sandstone,U.ashlar);
  // Biga's rocky east shore and the restricted Abaton precinct. Kockelmann
  // documents a mooring chapel directly opposite Hadrian's Gate, while the
  // Abaton Decree regulates access and the recurring milk libation. Diodorus
  // 1.22.3-6 describes an Osiris tomb with 360 milk-libation vessels. Neither
  // source preserves a measured tomb plan, so the landing dimensions,
  // boundary and low grave mound below are explicitly restrained estimates;
  // no conjectural completed temple is erected over the grave.
  const biga=[[-226,-112],[-188,-125],[-155,-91],[-150,-26],[-176,16],[-220,-2],[-236,-58]];
  m.ring(X(-194),Y(-.66),Z(-56),rel(biga.map(([bx,bz])=>[bx+194,bz+56])),rel(biga.map(([bx,bz])=>[(bx+194)*.93,(bz+56)*.93])),l(.72),granite,{mat:U.bedrock,capCol:earth,center:[X(-194),Y(-.3),Z(-56)]});
  // East-facing landing: twelve shallow granite treads rise from the river to
  // a small, roofless two-pier mooring chapel. The orientation is documented;
  // tread count and lost upper work are reconstructed for legible circulation.
  const blx=-158,blz=-52;
  for(let j=0;j<12;j++)m.box(X(blx-j*.52),Y(-.03+j*.075),Z(blz),l(.62),l(8.8-j*.16),l(.14),j%2?granite:Ee('#8e8177'),U.ashlar);
  m.box(X(-166.5),Y(.13),Z(blz),l(8.4),l(9.4),l(.38),edge,U.ashlar);
  m.box(X(-170.2),Y(.18),Z(blz-4.25),l(1.0),l(.72),l(4.3),sandstone,U.ashlar);
  m.box(X(-170.2),Y(.18),Z(blz+4.25),l(1.0),l(.72),l(4.3),sandstone,U.ashlar);
  for(const zz of [blz-2.55,blz+2.55])column(-165.1,zz,4.15,.48,'open');
  m.box(X(-170.2),Y(4.26),Z(blz),l(1.0),l(9.2),l(.62),edge,U.ashlar);

  // A low boundary makes the decree's restricted sphere visible without
  // claiming an excavated wall circuit. The east gap aligns only priests and
  // the divine bark with the mooring chapel; it is not a public processional
  // route. Two uninscribed stela forms mark that threshold.
  const abx=-207,abz=-56,abw=39,abd=43;
  m.box(X(abx),Y(.08),Z(abz-abd/2),l(abw),l(.58),l(1.05),granite,U.ashlar);
  m.box(X(abx),Y(.08),Z(abz+abd/2),l(abw),l(.58),l(1.05),granite,U.ashlar);
  m.box(X(abx-abw/2),Y(.08),Z(abz),l(.58),l(abd),l(1.05),granite,U.ashlar);
  for(const zz of [abz-abd/2,abz-3.4])m.box(X(abx+abw/2),Y(.08),Z(zz),l(.58),l(abd/2-3.4),l(1.05),granite,U.ashlar);
  for(const zz of [abz-2.0,abz+2.0])m.box(X(abx+abw/2-.7),Y(.1),Z(zz),l(.65),l(1.25),l(2.05),sandstone,U.ashlar);

  // The Osiris burial is shown as a low earth-and-stone mound inside a kerb.
  // Its superstructure and exact position are unknown. All 360 small vessels
  // named by Diodorus are retained as three interpretive concentric ranks of
  // 120 rather than silently reducing the ancient number for performance.
  m.frustum(X(abx),Y(.15),Z(abz),l(13.2),l(8.9),l(10.8),l(6.8),l(1.65),Ee('#9a7c58'),U.rubble,Ee('#b59a72'),U.earth);
  m.box(X(abx),Y(.11),Z(abz-5.1),l(15.2),l(.58),l(.72),edge,U.ashlar);
  m.box(X(abx),Y(.11),Z(abz+5.1),l(15.2),l(.58),l(.72),edge,U.ashlar);
  m.box(X(abx-7.3),Y(.11),Z(abz),l(.58),l(10.8),l(.72),edge,U.ashlar);
  m.box(X(abx+7.3),Y(.11),Z(abz),l(.58),l(10.8),l(.72),edge,U.ashlar);
  const bowl=Ee('#b8895a');
  for(let j=0;j<360;j++){
    const ring=Math.floor(j/120),a=(j%120)/120*Math.PI*2;
    const rr=9.1+ring*1.28,ex=1.20,ez=.78;
    m.box(X(abx+Math.cos(a)*rr*ex),Y(.13),Z(abz+Math.sin(a)*rr*ez),l(.19),l(.19),l(.16),bowl,U.clay);
  }
  // Stone offering table and two large milk jars at the eastern ritual side.
  m.box(X(abx+3.8),Y(.19),Z(abz),l(2.3),l(1.15),l(.72),sandstone,U.ashlar);
  for(const zz of [abz-.75,abz+.75])m.frustum(X(abx+6.0),Y(.13),Z(zz),l(.62),l(.62),l(.42),l(.42),l(1.05),Ee('#a66f45'),U.clay,Ee('#c18b58'),U.clay);
  // Processional bark midway between the two islands, with low hull, shrine
  // canopy and steering oar; no sail is added to this short ritual crossing.
  const bx=-111,bz=-52;
  m.frustum(X(bx),Y(.02),Z(bz),l(12),l(3.3),l(8.6),l(2.2),l(1.1),Ee('#6c472b'),U.wood,Ee('#4d321f'),U.wood);
  for(const px of [bx-2.7,bx+2.7])for(const pz of [bz-1.0,bz+1.0])m.box(X(px),Y(.85),Z(pz),l(.24),l(.24),l(2.65),Ee('#755032'),U.wood);
  m.box(X(bx),Y(3.18),Z(bz),l(6.8),l(2.75),l(.28),Ee('#a98955'),U.wood);
  m.box(X(bx),Y(.83),Z(bz),l(2.5),l(1.65),l(1.75),Ee('#8e693c'),U.wood);
  beam([bx-5.2,bz-2.3],[bx+5.2,bz-2.3],.18,.16,.42,Ee('#684529'));
}

// The Ptolemaic-Roman temple of Khnum at Elephantine as it could still be
// used in the third century CE.  The 120 x 35 m overall footprint, sequence
// of Nectanebo II temple house -> Ptolemaic pronaos -> Roman colonnaded court
// and pylon -> huge eastern terrace follow von Pilgrim 2001, pp. 35-53.
// Column count, wall heights, individual colours and the exact nilometer turn
// are interpretive; no church or other late-antique conversion is included.
function mhElephantineKhnum(m,x,y,z,s={}){
  const sandstone=Ee(s.stone||'#d2b88d'), edge=Ee(s.stone2||'#b99b72');
  const cap=Ee(s.capital||'#d9c39a'), granite=Ee('#98766c');
  const graniteDark=Ee('#655651'), bedrock=Ee('#76655b');
  const paving=Ee('#c7ad83'), water=Ee('#376d79'), dark=Ee('#2b241e');
  const red=Ee('#9b4f38'), blue=Ee('#4f6f83'), ochre=Ee('#c59643');
  const X=v=>x+l(v), Z=v=>z+l(v), Y=v=>y+l(v);
  const inspect=!!s.inspection, riverY=inspect?.035:-2.8, cut=inspect?2.76:0;
  const col=(cx,cz,h=8.6,r=.72,kind='open')=>ra(m,X(cx),Y(.12),Z(cz),l(r),l(h),sandstone,cap,kind);
  const wall=(cx,cz,w,d,h,colr=sandstone,y0=0)=>m.box(X(cx),Y(y0),Z(cz),l(w),l(d),l(h),colr,U.ashlar,edge);
  const panel=(xx,zz,w,h,c)=>m.quad([X(xx),Y(.8),Z(zz)],[X(xx),Y(.8+h),Z(zz)],[X(xx+w),Y(.8+h),Z(zz)],[X(xx+w),Y(.8),Z(zz)],c,[X(xx+w/2),Y(2),Z(zz-2)],U.plaster);

  // The sanctuary occupies the island's highest old-town point.  A rock and
  // masonry podium makes the steep eastern bank legible without changing the
  // walkable floor level in the game.
  m.frustum(X(-61),Y(-3.6),Z(0),l(124),l(39),l(120),l(35),l(3.7),bedrock,U.bedrock,Ee('#927d6d'),U.rubble);
  m.box(X(-61),Y(-.18),Z(0),l(120),l(35),l(.22),paving,U.paving);
  // Nile on the eastern face, with cataract granite breaking the water.
  m.quad([X(5),Y(riverY),Z(-54)],[X(75),Y(riverY),Z(-54)],[X(75),Y(riverY),Z(54)],[X(5),Y(riverY),Z(54)],water,[X(0),Y(-8),Z(0)],U.sea);
  for(const [rx,rz,rw,rd,rh] of [[18,-22,8,11,3.2],[31,15,11,15,4.1],[48,-6,9,13,3.5]])
    m.frustum(X(rx),Y(-3+cut),Z(rz),l(rw),l(rd),l(rw*.55),l(rd*.58),l(rh),graniteDark,U.bedrock,granite,U.rubble);

  // Temple house begun by Nectanebo II: thick outer shell and axial chapels.
  const rear=-120, houseFront=-72, half=15;
  wall((rear+houseFront)/2,-half,houseFront-rear,2.2,10.8);
  wall((rear+houseFront)/2,half,houseFront-rear,2.2,10.8);
  wall(rear,0,2.2,30,10.8);
  for(const zz of [-10,0,10]) wall(-78,zz,12,1.5,8.8,edge);
  for(const xx of [-111,-101,-91]) wall(xx,0,1.35,25,8.2,edge);
  // Three small monolithic naoi: Nectanebo's pair was left unfinished; the
  // exact roofs are unknown, so restrained straight-sided blocks are used.
  for(const zz of [-8,0,8]){
    wall(-115,zz,4.2,5.2,2.05,graniteDark,.05);
    m.frustum(X(-115),Y(2.1),Z(zz),l(4.2),l(5.2),l(3.7),l(4.7),l(1.1),granite,U.granite,graniteDark,U.granite);
  }

  // Ptolemaic pronaos set against the older temple house.  The central stair
  // and lateral entry follow the excavated arrangement; counts are schematic.
  for(const zz of [-12,-4,4,12]) col(-65,zz,9.4,.78,zz===-12||zz===12?'papyrus':'open');
  wall(-65,-15.7,15,1.0,5.3,edge); wall(-65,15.7,15,1.0,5.3,edge);
  wall(-57,0,1.4,30,9.8,edge);
  m.quad([X(-72),Y(.08),Z(-3)],[X(-57),Y(.08),Z(-3)],[X(-57),Y(.08),Z(3)],[X(-72),Y(.08),Z(3)],paving,[X(-64),Y(-5),Z(0)],U.paving);
  for(let k=0;k<5;k++) wall(-56.4+k*.82,0,.82,7.2,.18,k%2?edge:sandstone,-.05+k*.18);

  // Roman colonnaded court.  Trajan-Hadrian-Antoninus column fragments had
  // sunken relief under plaster and polychrome; the muted bands are explicitly
  // a reconstruction, not a transcription of a surviving scene.
  const courtBack=-55,courtFront=-15;
  wall((courtBack+courtFront)/2,-17.1,courtFront-courtBack,1.0,7.2,edge);
  wall((courtBack+courtFront)/2,17.1,courtFront-courtBack,1.0,7.2,edge);
  for(let k=0;k<9;k++){
    const xx=courtBack+3+k*(courtFront-courtBack-6)/8;
    col(xx,-14,8.8,.72,k%3===0?'papyrus':'open');
    col(xx,14,8.8,.72,k%3===1?'papyrus':'open');
  }
  for(let k=0;k<6;k++){
    const xx=-53+k*7.1,c=[red,blue,ochre][k%3];
    panel(xx,-16.56,5.4,2.4,c);
  }

  // Pylon and Nectanebo II's rose-granite portal.  Wing height is deliberately
  // conservative because no secure complete elevation survives.
  for(const zz of [-10.2,10.2]){
    m.frustum(X(-10),Y(0),Z(zz),l(8.2),l(13.5),l(7.0),l(10.5),l(15),sandstone,U.ashlar,edge,U.ashlar);
    wall(-5.25,zz,.9,3.0,8.8,granite);
  }
  wall(-10,0,5.2,7.0,10.4,granite);
  m.quad([X(-12.5),Y(.02),Z(-3.45)],[X(-7.5),Y(.02),Z(-3.45)],[X(-7.5),Y(8.8),Z(-3.45)],[X(-12.5),Y(8.8),Z(-3.45)],dark,[X(-10),Y(4),Z(-8)],U.dark);

  // Augustan east-bank terrace on the escarpment.  The exact stair widths and
  // balustrade profile are reconstructed, but the monumental terrace itself is
  // documented.  Three stair flights accommodate changing river levels.
  wall(-1.5,0,13,35,3.7,edge,-3.55);
  wall(-1.5,-17,13,.8,1.1,sandstone); wall(-1.5,17,13,.8,1.1,sandstone);
  for(let k=0;k<10;k++) wall(4.0+k*.72,0,.75,9.2,.22,k%2?edge:sandstone,-2.65+k*.29);
  // Khnum nilometer south of the terrace: a descending, turning stair and
  // water basin.  Marks represent the attested record series, not facsimiles.
  wall(-1.5,22,8,1.1,2.6,edge,-2.45+cut); wall(-1.5,28,8,1.1,2.6,edge,-2.45+cut);
  for(let k=0;k<13;k++) wall(-5+k*.62,25,.65,5.2,.16,k%2?edge:sandstone,-.18-k*.19+cut);
  m.quad([X(3),Y(-2.72+cut),Z(22.5)],[X(9),Y(-2.72+cut),Z(22.5)],[X(9),Y(-2.72+cut),Z(27.5)],[X(3),Y(-2.72+cut),Z(27.5)],water,[X(0),Y(-8+cut),Z(25)],U.sea);
  for(let k=0;k<17;k++) wall(-.7,21.43,.9,.035,.035,k%5===0?dark:graniteDark,-2.3+k*.15+cut);

  return {height:l(15),prim:{cx:X(-59),cz:Z(0),ax:l(61),az:l(18),y0:Y(-3.6),h:l(18),tx:0,tz:0}};
}

// Ptolemaic-Roman Satet sanctuary and the east-bank nilometer on Elephantine.
// The c. 23 x 17.6 m temple house, two rows of four pronaos columns, kiosk
// about 6 m east, cult-terrace axis and late-imperial cult life follow
// Elephantine XXXVI (Jaritz, Laskowska-Kusztal and Niederberger 2019) and the
// DAI/SIK 52nd-season report. The 90 roofed treads, lamp niches and graduated
// scales follow Osama, El-Kady and Magdy 2016. Heights, colours and the exact
// third-century waterline are interpretive; Arabic numerals and the 1870
// restoration inscription are deliberately excluded.
function mhElephantineSatet(m,x=0,y=0,z=0){
  const stone=Ee('#d2b88d'),edge=Ee('#b79b71'),pale=Ee('#e1c99c');
  const granite=Ee('#6c5b55'),dark=Ee('#2b241e'),bed=Ee('#77665b');
  const green=Ee('#758b5b'),blue=Ee('#526f82'),red=Ee('#994e38');
  const water=Ee('#376d79'),paving=Ee('#c5aa80');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v);
  const box=(cx,cy,cz,w,d,h,c=stone,k=U.ashlar)=>m.box(X(cx),Y(cy),Z(cz),l(w),l(d),l(h),c,k,edge);
  const col=(cx,cz,floral=false)=>{
    ra(m,X(cx),Y(.08),Z(cz),l(.34),l(6.5),stone,floral?green:blue,floral?'papyrus':'open');
  };
  // A stepped rock platform makes the island's north/east descent legible.
  m.frustum(X(-2),Y(-2.25),Z(0),l(53),l(29),l(48),l(25),l(2.3),bed,U.bedrock,Ee('#917b68'),U.rubble);
  box(-2,-.04,0,48,25,.12,paving,U.paving);
  m.quad([X(24),Y(-1.78),Z(-40)],[X(58),Y(-1.78),Z(-40)],[X(58),Y(-1.78),Z(40)],[X(24),Y(-1.78),Z(40)],water,[X(40),Y(-8),Z(0)],U.sea);

  // Temple house: 23 x 17.6 m, east-facing.
  const west=-25,east=-2.0,north=-8.8,south=8.8;
  box((west+east)/2,0,north,east-west,1.15,7.2);
  box((west+east)/2,0,south,east-west,1.15,7.2);
  box(west,0,0,1.15,south-north,7.2);
  box(east,0,-5.6,1.15,6.4,7.2);box(east,0,5.6,1.15,6.4,7.2);
  // Inner sanctuary and restrained monolithic naos.
  box(-17.3,0,-6.1,1.0,5.4,5.8,edge);box(-17.3,0,6.1,1.0,5.4,5.8,edge);
  box(-22.1,.08,0,3.3,3.6,.65,granite);box(-22.1,.73,0,2.55,2.9,3.25,dark);
  // Abstract, worn pigment bands rather than invented iconographic scenes.
  for(let k=0;k<4;k++)m.quad([X(-20+k*4.1),Y(1.5),Z(north-.59)],[X(-17+k*4.1),Y(1.5),Z(north-.59)],[X(-17+k*4.1),Y(4.7),Z(north-.59)],[X(-20+k*4.1),Y(4.7),Z(north-.59)],[red,blue,green,pale][k],[X(-14),Y(2),Z(0)],U.plaster);

  // Pronaos: four facade columns and four on the inner central row.
  for(const zz of [-7.1,-2.4,2.4,7.1]){col(1.2,zz,true);col(-5.2,zz,false);}
  for(const [a,b] of [[-7.1,-2.4],[-2.4,2.4],[2.4,7.1]])box(1.2,0,(a+b)/2,.65,b-a-.75,1.85,pale);

  // All-sided kiosk approximately six metres east of the temple front.
  for(const xx of [7.1,13.1])for(const zz of [-4,4])col(xx,zz,true);
  box(10.1,6.55,-4,7.0,.9,.48,edge);box(10.1,6.55,4,7.0,.9,.48,edge);
  box(7.1,6.55,0,.9,8.9,.48,edge);box(13.1,6.55,0,.9,8.9,.48,edge);
  box(10.1,0,-4,5.1,.48,1.8,pale);box(10.1,0,4,5.1,.48,1.8,pale);

  // Cult terrace and the full 90-tread descent to the east bank.
  const start=15,end=45,steps=90,high=0,low=-4.8;
  box((start+end)/2,low,-1.45,end-start,1.0,5.0,edge);
  box((start+end)/2,low,1.45,end-start,1.0,5.0,edge);
  for(let k=0;k<steps;k++){
    const a=start+(end-start)*k/steps,b=start+(end-start)*(k+1)/steps;
    const h=high+(low-high)*(k/steps);
    box((a+b)/2,h,0,b-a+.02,2.0,.12,k%5?pale:stone);
  }
  // Roof slabs are spaced to keep the descent readable in the inspection view.
  for(let k=0;k<15;k++){
    const xx=start+(end-start)*(k+.5)/15,yy=high+(low-high)*(k+.5)/15;
    box(xx,yy+2.5,0,2.12,3.85,.32,granite);
  }
  // Cubit subdivisions and dark lamp niches. No late Arabic scale.
  for(let k=0;k<28;k++){
    const xx=start+(end-start)*(k+.5)/28,yy=high+(low-high)*(k+.5)/28;
    for(const side of [-1,1]){
      m.quad([X(xx-.28),Y(yy+.62),Z(side*.94)],[X(xx+.28),Y(yy+.62),Z(side*.94)],[X(xx+.28),Y(yy+.69),Z(side*.94)],[X(xx-.28),Y(yy+.69),Z(side*.94)],dark,[X(xx),Y(yy+.6),Z(0)],U.dark);
      if(k%7===3)m.quad([X(xx-.32),Y(yy+1.2),Z(side*.945)],[X(xx+.32),Y(yy+1.2),Z(side*.945)],[X(xx+.32),Y(yy+1.82),Z(side*.945)],[X(xx-.32),Y(yy+1.82),Z(side*.945)],dark,[X(xx),Y(yy+1.4),Z(0)],U.dark);
    }
  }
  m.quad([X(end),Y(low-.02),Z(-1.1)],[X(57),Y(low-.02),Z(-1.1)],[X(57),Y(low-.02),Z(1.1)],[X(end),Y(low-.02),Z(1.1)],water,[X(51),Y(-8),Z(0)],U.sea);
  return {height:l(7.3),prim:{cx:X(-3),cz:Z(0),ax:l(29),az:l(15),y0:Y(-4.8),h:l(12),tx:0,tz:0}};
}

// Roman Osiris-Nesmeti temple and monumental ritual staircase at the
// north-east harbour of Elephantine. Ubertini reconstructs a 6 x 9 m naos,
// a 5 x 9 m pronaos, 4 m sanctuary elevation and c. 5.6 m pronaos. The
// imperial decoration runs from Nero through Trajan (DAI/SIK 52nd report).
// The two high podia, 12-24 cubit scale and reclining Nilus reliefs are
// documented; tread count, colours, damage and the third-century waterline
// are interpretive. No sixth-century dismantling or modern reconstruction.
function mhElephantineNesmeti(m,x=0,y=0,z=0){
  const stone=Ee('#d1b487'),edge=Ee('#b8986d'),pale=Ee('#e0c89b');
  const granite=Ee('#6e5d57'),dark=Ee('#2d251f'),ochre=Ee('#ba8740');
  const blue=Ee('#536f84'),red=Ee('#965039'),green=Ee('#71895c');
  const water=Ee('#376d79'),bed=Ee('#75645a');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v);
  const box=(cx,cy,cz,w,d,h,c=stone,k=U.ashlar)=>m.box(X(cx),Y(cy),Z(cz),l(w),l(d),l(h),c,k,edge);
  const panel=(x0,x1,y0,y1,zz,c,inside=[0,2,0])=>
    m.quad([X(x0),Y(y0),Z(zz)],[X(x1),Y(y0),Z(zz)],[X(x1),Y(y1),Z(zz)],[X(x0),Y(y1),Z(zz)],c,[X(inside[0]),Y(inside[1]),Z(inside[2])],U.plaster);

  // Raised temple basement at the north edge of the old town.
  m.frustum(X(-11),Y(-1.15),Z(0),l(13.2),l(11.2),l(12.2),l(10.2),l(1.2),bed,U.bedrock,edge,U.rubble);
  box(-5.5,-.02,0,11.6,9.6,.42,edge,U.ashlar);

  // Naos: 6 x 9 m, subdivided into offering room and sanctuary.
  const west=-11,east=-5,north=-4.5,south=4.5;
  box(-8,0,north,6,.58,4,stone); box(-8,0,south,6,.58,4,stone);
  box(west,0,0,.58,9,4,stone);
  box(-7.9,0,-3.35,.50,2.3,4,edge); box(-7.9,0,3.35,.50,2.3,4,edge);
  box(east,0,-3.25,.52,2.5,4,edge); box(east,0,3.25,.52,2.5,4,edge);
  // Restrained naos and partially decorated lower registers.
  box(-9.55,.05,0,1.45,1.55,.42,granite);
  box(-9.55,.47,0,1.02,1.12,2.0,dark);
  box(-9.55,2.47,0,1.50,1.60,.22,granite);
  for(const [zz,c] of [[-4.21,red],[4.21,blue]])panel(-10.5,-8.0,1.0,2.8,zz,c,[-8,2,0]);

  // Pronaos: 5 x 9 m with two columns at the eastern front and low screens.
  box(-2.5,0,north,5,.52,2.35,pale); box(-2.5,0,south,5,.52,2.35,pale);
  for(const zz of [-2.2,2.2]){
    box(-.72,0,zz,.72,.72,.25,edge);
    ra(m,X(-.72),Y(.25),Z(zz),l(.38),l(4.95),stone,zz<0?green:blue,'open');
    box(-.72,5.20,zz,.88,.88,.38,edge);
  }
  box(-.72,0,-3.5,.56,1.45,1.65,pale);
  box(-.72,0,0,.56,2.1,1.65,pale);
  box(-.72,0,3.5,.56,1.45,1.65,pale);
  box(-2.7,5.45,-4.5,5.8,.72,.38,edge);
  box(-2.7,5.45,4.5,5.8,.72,.38,edge);
  // Only selected imperial registers are coloured; uncarved ashlar remains.
  panel(-4.72,-2.2,1.05,3.05,-4.21,ochre,[-3,2,0]);

  // External stair onto the basement.
  for(let k=0;k<6;k++)box(.05+k*.32,.02+k*.07,0,.34,3.2,.12,k%2?pale:stone);

  // Monumental processional staircase: interpretive 28 treads between
  // high northern and southern podia, descending to the Nile.
  const start=.7,end=27.7,steps=28,high=0,low=-4.2;
  for(let k=0;k<steps;k++){
    const a=start+(end-start)*k/steps,b=start+(end-start)*(k+1)/steps;
    const h=high+(low-high)*k/(steps-1);
    box((a+b)/2,h,0,b-a+.025,5.2,.16,k%4?pale:stone);
    for(const zz of [-3.8,3.8])box((a+b)/2,h-1.25,zz,b-a+.03,2.3,3.8,k%3?edge:stone);
  }

  // Major cubit divisions from 12 to 24. Minor palm/finger subdivisions are
  // omitted because their precise surviving arrangement is not secure here.
  for(let k=0;k<=12;k++){
    const xx=start+(end-start)*k/12,yy=high+(low-high)*k/12;
    for(const zz of [-2.66,2.66])panel(xx-.28,xx+.28,yy+.65,yy+.74,zz,k%4?dark:red,[xx,yy+.7,0]);
  }

  // Two abstract reclining Nilus reliefs on the inner podium faces. Their
  // placement and posture are documented; this is not a sculptural facsimile.
  for(const zz of [-2.65,2.65]){
    const xx=13.9,yy=-1.55;
    panel(xx-2.0,xx+.9,yy+.55,yy+1.15,zz,ochre,[xx,yy+.9,0]);
    panel(xx+.72,xx+1.42,yy+.92,yy+1.62,zz,ochre,[xx,yy+.9,0]);
    panel(xx-.65,xx+.15,yy+.22,yy+.72,zz,ochre,[xx,yy+.9,0]);
    panel(xx+1.02,xx+1.72,yy+1.40,yy+1.58,zz,blue,[xx,yy+.9,0]);
  }

  m.quad([X(end-.3),Y(low-.05),Z(-2.7)],[X(38),Y(low-.05),Z(-2.7)],[X(38),Y(low-.05),Z(2.7)],[X(end-.3),Y(low-.05),Z(2.7)],water,[X(33),Y(-8),Z(0)],U.sea);
  return {height:l(5.9),prim:{cx:X(3),cz:Z(0),ax:l(17),az:l(6),y0:Y(-4.2),h:l(10.2),tx:0,tz:0}};
}

// Tebtunis in the later third century. The 210 m dromos runs north from the
// Soknebtynis sanctuary. By the end of the first century CE its earlier 33 m
// breadth had been reduced to a paved central lane a little over 6 m wide,
// bounded by walls. Five deipneteria, a Greek-style peristyle house, Roman
// houses, a thesauros, two stone kiosks and lion bases follow the excavated
// plan. Their exact use and roof survival in Adda's 240–270s window remain
// uncertain, so several buildings are shown patched or partly roofless.
// The crocodile burials south of the temple are sealed: open trenches,
// excavated mummies and discarded papyri belong to modern archaeology, not
// to the third-century streetscape. The later mammisi is cautiously retained
// because excavation dates its use into the third century. Canal, crops,
// water level, roofs, colours and individual palms are interpretive. This
// remains a non-colliding backdrop and does not alter the playable route.
function mhTebtunisPrecinct(m,x=7.5,y=0,z=3.2,s={}){
  const lime=Ee(s.stone||'#d6c3a0'), lime2=Ee(s.stone2||'#c0aa84');
  const mud=Ee(s.mud||'#a58b66'), mud2=Ee('#927451'), plaster=Ee('#bda17a');
  const pave=Ee('#c8b28a'), sand=Ee('#c4a77c'), silt=Ee('#786c50');
  const field=Ee('#7c7a43'), green=Ee('#69764a'), water=Ee('#46777a');
  const wood=Ee('#67472d'), dark=Ee('#2b221b'), ochre=Ee('#a86c47');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,col=mud,mat=U.mudbrick,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const shell=(cx,cz,w,d,h,roof=true)=>{
    const t=.62;
    box(cx-w/2+t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx+w/2-t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx,0,cz-d/2+t/2,w,t,h,mud,U.mudbrick,mud2);
    box(cx-w*.22,0,cz+d/2-t/2,w*.56,t,h,mud,U.mudbrick,mud2);
    box(cx+w*.39,0,cz+d/2-t/2,w*.18,t,h,mud,U.mudbrick,mud2);
    if(roof)box(cx,h,cz,w+.18,d+.18,.28,plaster,U.mudbrick,mud);
    box(cx+w*.11,.02,cz+d/2+.02,w*.18,.16,2.15,dark,U.dark);
  };

  // Southern Fayum: a low cultivated fringe beside an irrigation canal.
  // The excavated plan fixes neither this channel nor the 3rd-c. field plots.
  m.quad([X(-125),Y(-.28),Z(130)],[X(125),Y(-.28),Z(130)],
         [X(125),Y(-.28),Z(-255)],[X(-125),Y(-.28),Z(-255)],
         sand,[x,Y(-5),z],U.rubble);
  m.quad([X(88),Y(-.21),Z(135)],[X(121),Y(-.21),Z(135)],
         [X(121),Y(-.21),Z(-245)],[X(88),Y(-.21),Z(-245)],
         water,[X(103),Y(-5),z],U.sea);
  for(let k=0;k<18;k++){
    const zz=119-k*18.8,xx=60+(k%3)*8.1;
    box(xx,-.17,zz,18.5,14.3,.08,k%4?field:green,U.rubble);
  }
  for(let k=0;k<9;k++)mhDateStand(m,X(82+(k%2)*4),Y(-.1),Z(112-k*41),721+k,7+(k%3),false);

  // The excavated 210 m axis: six-metre paved lane and late side walls.
  const north=105,south=-105,lane=6.2,length=north-south;
  box(0,-.04,(north+south)/2,lane,length,.16,pave,U.paving,lime2);
  for(const sx of [-1,1]){
    box(sx*(lane/2+.42),0,0,.78,length,1.55,mud,U.mudbrick,mud2);
    for(let zz=north-5;zz>south;zz-=13.5)
      box(sx*(lane/2+.84),1.05,zz,.16,7.8,.08,plaster,U.rubble);
  }
  // Northern entrance: documented bases are kept; unverified complete lions
  // are not invented for this late phase.
  for(const sx of [-1,1]){
    box(sx*5.7,.02,99.5,3.4,5.2,1.05,lime2,U.ashlar,lime);
    box(sx*5.7,1.07,99.2,2.25,3.4,.48,lime,U.rubble);
  }

  // Five cult dining rooms west of the dromos. A4500 is modelled at its
  // published 9.60 x 12 m and raised above the paving; the other footprints
  // are plan-scale summaries rather than claimed measurements.
  const halls=[
    [72,9.6,12,3.2],[43,8.4,9.5,3.0],[12,9.2,10.4,3.1],
    [-22,8.7,9.8,2.9],[-55,9.4,11.2,3.0]
  ];
  for(let j=0;j<halls.length;j++){
    const [zz,w,d,h]=halls[j],cx=-(lane/2+2.0+w/2);
    box(cx,.01,zz,w+1.2,d+1.5,.44,pave,U.ashlar,lime2);
    shell(cx,zz,w,d,h,false);
    for(let q=0;q<4;q++)m.cylinder(X(cx-w/2+.95+q*(w-1.9)/3),Y(.45),Z(zz+d/2+.14),l(.27),l(.24),l(h-.35),8,j===0?lime2:plaster,q,U.ashlar);
    for(let q=0;q<3;q++)box(cx-w*.27+q*w*.27,.46,zz-d*.23,.7,.7,.48,lime2,U.rubble);
    box(cx-w/2+.55,.45,zz,1.0,d-1.2,.66,plaster,U.rubble);
    box(cx+w/2-.55,.45,zz,1.0,d-1.2,.66,plaster,U.rubble);
    box(cx,.45,zz-d/2+.55,w-1.2,1.0,.66,plaster,U.rubble);
    for(let q=0;q<3;q++)box(cx+w/2+.35,.08+q*.14,zz+d*.18,1.2,2.8,.14,pave,U.ashlar);
  }

  // A large residence with a Greek-style peristyle court west of the lane.
  // The open centre makes the excavated type legible without claiming the
  // exact room-by-room third-century use.
  const px=-39,pz=21,pw=28,pd=30;
  shell(px,pz,pw,pd,5.0,false);
  for(const sx of [-1,1])for(let q=0;q<4;q++)
    m.cylinder(X(px+sx*7.4),Y(.08),Z(pz-7.5+q*5),l(.34),l(.29),l(3.4),8,plaster,q,U.ashlar);
  for(const sz of [-1,1])for(let q=0;q<3;q++)
    m.cylinder(X(px-5+q*5),Y(.08),Z(pz+sz*7.4),l(.34),l(.29),l(3.4),8,plaster,q,U.ashlar);
  box(px,.02,pz,13,14,.12,silt,U.rubble);

  // The large Ptolemaic thesauros and adjacent Roman houses. Their older
  // construction dates do not guarantee unchanged use in the 240s–270s.
  const gx=-51,gz=-31;
  shell(gx,gz,27,31,5.1,true);
  for(let q=0;q<4;q++)box(gx-9+q*6,5.32,gz,4.3,25,.18,mud2,U.mudbrick);
  const houses=[
    [13,76,11,13,6.4],[29,73,13,15,7.4],[13,48,11,13,5.7],[30,45,14,16,8.1],
    [14,17,12,15,7.0],[31,13,14,18,6.0],[13,-18,11,14,5.4],[30,-21,14,17,7.1],
    [15,-55,13,16,6.2],[32,-58,14,16,5.4]
  ];
  for(let j=0;j<houses.length;j++){
    const [cx,cz,w,d,h]=houses[j];shell(cx,cz,w,d,h,j%3!==1);
    // Only selected windows receive wood: evidence survives from a house,
    // not from every facade and not necessarily in this exact phase.
    if(j%2===0)for(const yy of [2.35,4.45])
      box(cx-w/2-.015,yy,cz-.7,.16,1.8,.92,wood,U.dark);
    if(j%3===0)box(cx+w*.1,h+.29,cz,2.4,3.2,1.0,mud2,U.mudbrick);
  }

  // Two stone kiosks on the processional lane, measured archaeologically.
  // Their lost elevations are kept deliberately modest.
  const kiosk=zz=>{
    for(const sx of [-1,1])for(const sz of [-1,1])
      m.cylinder(X(sx*2.15),Y(.18),Z(zz+sz*1.85),l(.42),l(.35),l(3.9),10,lime,sx+sz,U.ashlar);
    box(0,4.08,zz,5.6,5.0,.55,lime2,U.ashlar,lime);
    box(0,.02,zz,6.4,5.8,.18,pave,U.paving);
  };
  kiosk(57);kiosk(-46);

  // Sanctuary at the south end. The temple was Ptolemaic and embellished
  // under Augustus. Its exact condition in the later third century is not
  // documented, so the enclosure and roof are worn rather than pristine.
  const tz=-151,tw=68,td=76;
  for(const [cx,cz,w,d,h] of [[-tw/2,tz,3.2,td,5.0],[tw/2,tz,3.2,td,4.4],[-19,tz-td/2,30,3.2,4.1],[20,tz-td/2,28,3.2,3.6],[-20,tz+td/2,28,3.2,3.9],[21,tz+td/2,26,3.2,4.5]])
    box(cx,0,cz,w,d,h,mud,U.mudbrick,mud2);
  // Northern gateway and a restrained Egyptian temple house.
  for(const sx of [-1,1])box(sx*7.2,.02,tz+td/2,9.2,6.2,8.2,lime,U.ashlar,lime2);
  box(0,.02,tz+td/2+3.15,4.6,.20,5.6,dark,U.dark);
  box(0,.02,tz-6,24,31,.18,pave,U.paving);
  for(const sx of [-1,1])for(let q=0;q<3;q++)
    m.cylinder(X(sx*7),Y(.20),Z(tz+5-q*7),l(.54),l(.45),l(5.7),10,q%2?lime2:lime,q,U.ashlar);
  shell(0,tz-19,17,21,6.4,true);
  box(0,.12,tz-24,5.4,6.8,1.2,lime2,U.ashlar);

  // The later mammisi remained in use into the third century. Its exact
  // late-phase upper work is unknown, so only a compact patched sanctuary is
  // supplied beside the main temenos.
  const mx=48,mz=-147;
  box(mx,.01,mz,18,26,.20,pave,U.ashlar,lime2);
  shell(mx,mz,14,21,5.1,true);
  for(const zz of [mz-7,mz+7])for(const sx of [-1,1])
    m.cylinder(X(mx+sx*4.8),Y(.22),Z(zz),l(.38),l(.32),l(4.5),9,lime,sx,U.ashlar);

  // Closed crocodile-offering cemetery south of the temple. The enclosure
  // is documented; individual mound spacing is only a visual reconstruction.
  // No exposed mummy, papyrus roll or modern excavation trench appears.
  const cz=-225,cw=77,cd=42;
  for(const [cx,zz,w,d] of [[-cw/2,cz,2.1,cd],[cw/2,cz,2.1,cd],[0,cz-cd/2,cw,2.1],[0,cz+cd/2,cw,2.1]])
    box(cx,-.02,zz,w,d,1.35,mud2,U.mudbrick,mud);
  for(let row=0;row<3;row++)for(let q=0;q<6;q++){
    const cx=-28+q*11.2,zz=cz-11+row*11;
    m.frustum(X(cx),Y(-.16),Z(zz),l(7.1),l(4.0),l(5.4),l(2.7),l(.62+(q+row)%3*.12),sand,U.rubble,mud2,U.rubble);
  }
  return {height:l(14),prim:null};
}

// Krokodilopolis/Arsinoe in Adda's later-third-century window. The exact
// location and plan of the Middle Kingdom Sobek temple are not securely
// known. A large, repeatedly rebuilt temenos and scattered Ptolemaic and
// earlier monuments are documented, while private houses began to obstruct
// its entrance in the third-fourth centuries. Accordingly this is a robbed,
// inhabited sacred precinct, not a complete textbook pylon temple. Strabo's
// sacred-crocodile lake is retained as a walled basin, but no living crocodile
// is shown: his eyewitness account is late first century BCE and does not
// prove that the same animal cult remained active in the 240s-270s. The Bahr
// Yussef water edge, plots, building heights and the temenos outline are
// interpretive. Ramesside granite fragments are kept near the precinct; the
// fourteen Amenemhat III columns found c. 700 m south are deliberately not
// moved here. Fifth-sixth-century clearance and modern excavation are absent.
// The shared mesh returns no collision primitive, preserving every grid path.
function mhCrocodilopolisPrecinct(m,x=0,y=0,z=0,s={}){
  const lime=Ee(s.stone||'#d2bc95'), lime2=Ee(s.stone2||'#bda37c');
  const mud=Ee(s.mud||'#9f805e'), mud2=Ee('#896b4c'), plaster=Ee('#b99b73');
  const sand=Ee('#c7aa7b'), silt=Ee('#7d6a4e'), field=Ee('#747747');
  const green=Ee('#667149'), water=Ee('#45777c'), dark=Ee('#2b241d');
  const granite=Ee('#9b655d'), granite2=Ee('#744c48'), wood=Ee('#67472f');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,col=mud,mat=U.mudbrick,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const shell=(cx,cz,w,d,h,roof=false)=>{
    const t=.72,door=1.35;
    box(cx-w/2+t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx+w/2-t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx,0,cz-d/2+t/2,w,t,h,mud,U.mudbrick,mud2);
    box(cx-(w+door)/4,0,cz+d/2-t/2,(w-door)/2,t,h,mud,U.mudbrick,mud2);
    box(cx+(w+door)/4,0,cz+d/2-t/2,(w-door)/2,t,h,mud,U.mudbrick,mud2);
    box(cx,0,cz+d/2+.02,door,.18,2.0,dark,U.dark);
    if(roof)box(cx,h,cz,w+.2,d+.2,.25,plaster,U.mudbrick,mud2);
  };

  // Low Fayum ground and the southern water margin. Its precise third-century
  // distance from the sanctuary is unknown, so it remains outside the axis.
  m.quad([X(-150),Y(-.30),Z(-160)],[X(150),Y(-.30),Z(-160)],
         [X(150),Y(-.30),Z(160)],[X(-150),Y(-.30),Z(160)],sand,[x,Y(-5),z],U.rubble);
  m.quad([X(-150),Y(-.22),Z(124)],[X(150),Y(-.22),Z(124)],
         [X(150),Y(-.22),Z(160)],[X(-150),Y(-.22),Z(160)],water,[x,Y(-5),Z(140)],U.sea);
  for(let q=0;q<12;q++){
    const xx=-137+(q%6)*28,zz=99+Math.floor(q/6)*12;
    box(xx,-.18,zz,24,9,.07,q%3?field:green,U.rubble);
  }
  for(let q=0;q<10;q++)mhDateStand(m,X(-132+q*28),Y(-.11),Z(115-(q%2)*7),915+q,6+(q%3),false);

  // Large but deliberately incomplete temenos. Segmenting the wall displays
  // long-term robbing instead of inventing an intact enclosure and gate.
  for(const side of [-1,1]){
    for(const [cz,d,h] of [[-101,50,4.7],[-26,64,3.8],[40,38,4.3]])
      box(side*76,0,cz,3.2,d,h,mud,U.mudbrick,mud2);
  }
  for(const [cx,w,h] of [[-49,52,4.0],[48,50,3.5]])box(cx,0,64,w,3.2,h,mud,U.mudbrick,mud2);
  for(const [cx,w,h] of [[-49,52,4.6],[49,50,4.1]])box(cx,0,-126,w,3.2,h,mud,U.mudbrick,mud2);
  for(const [cx,cz] of [[-75,-65],[75,-3],[-36,64],[31,-126]])
    box(cx,.05,cz,5.8,7.4,.65,mud2,U.rubble);

  // Entrance of mixed limestone and reused granite. Only the low remains are
  // certain enough to show; a complete pylon and its elevation are withheld.
  for(const side of [-1,1]){
    box(side*11.5,.02,59,16,9,1.15,lime2,U.ashlar,lime);
    box(side*11.5,1.17,59,12.4,7.1,2.2,lime,U.ashlar,lime2);
    box(side*7.0,.04,52.5,2.4,3.1,.76,granite,U.granite,granite2);
  }
  box(0,-.03,57,7.0,18,.14,lime2,U.paving,lime);

  // Private dwellings narrow the old entrance. Their exact 240s-270s state
  // is reconstructed between the documented third-fourth-century termini.
  const houses=[[-35,78,18,19,4.8],[-14,79,17,22,5.5],[18,77,19,19,4.6],
    [39,80,20,24,6.1],[-32,45,20,18,4.3],[29,43,23,20,5.2],
    [-54,20,17,21,5.8],[55,17,18,22,5.0],[-59,-45,20,24,5.6],[58,-54,22,21,4.8]];
  for(let q=0;q<houses.length;q++){
    const [cx,cz,w,d,h]=houses[q];shell(cx,cz,w,d,h,q%3!==0);
    if(q%2===0)box(cx+w*.14,h+.27,cz,2.8,3.6,1.0,mud2,U.mudbrick);
    if(q<6)for(let j=0;j<3;j++)box(cx-w*.30+j*w*.30,.05,cz-d/2-.25,.8,.7,.24,lime2,U.rubble);
  }
  // The remaining lane is still traversable in the later third century.
  box(0,-.03,80,5.2,42,.15,silt,U.paving,lime2);

  // Robbed sanctuary foundations: courts and an inner temple are legible at
  // ground level, without asserting the lost Ramesside/Ptolemaic elevation.
  box(-5,-.01,-55,48,90,.18,lime2,U.paving,lime);
  for(const [cx,cz,w,d,h] of [[-29,-55,2.1,90,2.0],[19,-55,2.1,90,1.7],[-5,-99,46,2.2,2.4],[-5,-11,46,2.2,1.5]])
    box(cx,0,cz,w,d,h,lime2,U.ashlar,lime);
  // Two successive rooms and a small stone base, all kept roofless.
  for(const [cx,cz,w,d,h] of [[-5,-67,22,18,2.7],[-5,-91,18,22,3.2]]){
    box(cx-w/2,0,cz,1.8,d,h,lime,U.ashlar,lime2);
    box(cx+w/2,0,cz,1.8,d,h,lime,U.ashlar,lime2);
    box(cx,0,cz-d/2,w,1.8,h,lime,U.ashlar,lime2);
    box(cx-5.8,0,cz+d/2,w*.38,1.8,h,lime,U.ashlar,lime2);
    box(cx+5.8,0,cz+d/2,w*.38,1.8,h,lime,U.ashlar,lime2);
  }
  box(-5,.05,-95,5.2,6.0,1.05,granite,U.granite,granite2);
  for(const [cx,cz] of [[-19,-23],[9,-30],[-16,-44],[7,-48]])
    m.cylinder(X(cx),Y(.05),Z(cz),l(.72),l(.56),l(.62),10,lime2,cx,U.ashlar);

  // Strabo's lake is a source-attested feature, but this late Roman water
  // level and the basin's location within the uncertain temenos are not.
  const px=44,pz=-48,pw=31,pd=24;
  box(px,-.20,pz,pw,pd,.16,water,U.sea);
  for(const [cx,cz,w,d] of [[px-pw/2,pz,1.4,pd+2],[px+pw/2,pz,1.4,pd+2],[px,pz-pd/2,pw,1.4],[px,pz+pd/2,pw,1.4]])
    box(cx,-.04,cz,w,d,.75,lime2,U.ashlar,lime);
  for(const sx of [-1,1])for(let q=0;q<4;q++)
    box(px+sx*(pw/2+1.1),.02,pz-9+q*6,1.2,2.5,.28,lime,U.ashlar);

  // Nearby Ramesside fragments and continuous spoliation. These are not the
  // Amenemhat III columns recorded far to the south of the Sobek temenos.
  for(const [cx,cz,a,h] of [[-48,-89,1.1,4.2],[-42,-97,.85,3.0],[31,-108,1.0,3.5]]){
    m.cylinder(X(cx),Y(.03),Z(cz),l(a),l(a*.88),l(h),12,granite,cx,U.granite);
    box(cx+a*.45,.02,cz+1.2,2.4,1.8,.55,granite2,U.granite);
  }

  // Dense but low town blocks beyond the sanctuary. The spacing conveys a
  // provincial capital without claiming its unknown Roman street plan.
  const blocks=[[-119,-91,30,34],[-115,-40,34,28],[-114,7,30,31],[112,-96,35,30],
    [116,-48,30,31],[114,0,34,32],[-115,58,28,24],[113,55,31,25]];
  for(let q=0;q<blocks.length;q++){
    const [cx,cz,w,d]=blocks[q];shell(cx,cz,w,d,4.2+(q%3)*.75,q%2===0);
    if(q%2)box(cx,4.95,cz,w*.62,d*.54,.22,plaster,U.mudbrick,mud);
  }
  // A few timber lintels and pottery traces keep the inhabited phase visible.
  for(const [cx,cz] of [[-23,88],[9,88],[43,92],[-55,31],[51,31]]){
    box(cx,2.1,cz,3.1,.34,.28,wood,U.dark);
    for(let q=0;q<3;q++)m.cylinder(X(cx-1+q),Y(.04),Z(cz-1.3),l(.28),l(.18),l(.55),8,Ee(q%2?'#b36d47':'#9d5a3d'));
  }
  return {height:l(12),prim:null};
}

// Dime / Soknopaiou Nesos as Adda could have encountered it in the 240s-
// 270s: no longer the densely inhabited first- and second-century town, but
// not the excavated ruin of today. Documentary continuity breaks around 230
// CE and the settlement was abandoned by the middle of the third century.
// The 660 x 350 m mound, c. 400 m dromos raised c. 3 m, 88 x 125 m Roman
// temenos, and the three axial sanctuaries follow the Salento survey and ARCE
// conservation report. ST20 is the published 19.40 x 25 m yellow-limestone
// temple. The exact dromos width, roof survival, street facades, southern
// track and pace of abandonment are restrained reconstructions. Late Roman
// reoccupation, Byzantine stone robbing, modern pits, roads and guard house
// are absent. This remains non-colliding so the established route grid and
// saved positions are unchanged.
function mhSoknopaiouNesos(m,x=0,y=0,z=0,s={}){
  const lime=Ee(s.stone||'#d1ba8f'), yellow=Ee(s.stone2||'#bda276');
  const grey=Ee('#918d82'), mud=Ee(s.mud||'#a18968'), mud2=Ee('#8b7154');
  const sand=Ee('#c7aa7c'), drift=Ee('#d5bb8d'), plaster=Ee('#d1c09e');
  const dark=Ee('#2a231c'), sherd=Ee('#9c5c43'), sherd2=Ee('#b87752');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v),rel=a=>a.map(([u,v])=>[l(u),l(v)]);
  const box=(cx,yy,cz,w,d,h,col=mud,mat=U.mudbrick,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const shell=(cx,cz,w,d,h,roof=false)=>{
    const t=.68,door=1.25;
    box(cx-w/2+t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx+w/2-t/2,0,cz,t,d,h,mud,U.mudbrick,mud2);
    box(cx,0,cz-d/2+t/2,w,t,h,mud,U.mudbrick,mud2);
    box(cx-(w+door)/4,0,cz+d/2-t/2,(w-door)/2,t,h,mud,U.mudbrick,mud2);
    box(cx+(w+door)/4,0,cz+d/2-t/2,(w-door)/2,t,h,mud,U.mudbrick,mud2);
    box(cx,0,cz+d/2+.02,door,.15,1.9,dark,U.dark);
    if(roof)box(cx,h,cz,w+.18,d+.18,.24,plaster,U.mudbrick,mud2);
  };

  // Flat northern-Fayum desert and the oval tell. The small irregularities
  // are visual summaries of contour data, not a photogrammetric terrain mesh.
  m.quad([X(-230),Y(-.42),Z(-385)],[X(230),Y(-.42),Z(-385)],
         [X(230),Y(-.42),Z(385)],[X(-230),Y(-.42),Z(385)],
         sand,[x,Y(-6),z],U.rubble);
  const outer=[],inner=[];
  for(let k=0;k<24;k++){
    const a=Math.PI*2*k/24,noise=1+((k*17)%7-3)*.012;
    outer.push([Math.sin(a)*175*noise,Math.cos(a)*330*noise]);
    inner.push([Math.sin(a)*166,Math.cos(a)*315]);
  }
  // The horizontal extent follows the survey, but the tell relief is
  // deliberately compressed so streets and low walls remain readable in the
  // inspection camera. It is not a claim for the ancient surface elevation.
  m.ring(x,Y(-.36),z,rel(outer),rel(inner),l(.42),sand,
    {mat:U.rubble,capCol:drift,capMat:U.rubble,center:[x,Y(-.10),z]});

  // The raised processional street runs north-south. Four fill segments leave
  // two documented cross-town passages legible below the continuous paving.
  const ds=-139,dn=261,dw=10.5,base=3.0,gaps=[[-14,-8],[111,117]];
  const segments=[[ds,-14],[-8,111],[117,dn]];
  for(const [a,b] of segments)box(0,.02,(a+b)/2,dw,b-a,base,sand,U.rubble,grey);
  box(0,base,(dn+ds)/2,dw,dn-ds,.17,grey,U.paving,lime);
  for(const [a,b] of segments)for(const sx of [-1,1])
    box(sx*(dw/2-.28),.02,(a+b)/2,.56,b-a,base,mud2,U.ashlar,grey);
  for(const [a,b] of gaps){
    const cz=(a+b)/2,d=b-a;
    box(0,base,cz,dw+1.2,d+.8,.30,grey,U.ashlar,lime);
    for(const sx of [-1,1])
      m.quad([X(sx*(dw/2+.02)),Y(.04),Z(a)],[X(sx*(dw/2+.02)),Y(.04),Z(b)],
             [X(sx*(dw/2+.02)),Y(2.45),Z(b)],[X(sx*(dw/2+.02)),Y(2.45),Z(a)],
             dark,[X(sx*9),Y(1),Z(cz)],U.dark);
  }
  // Side stairs connect ordinary streets to the elevated dromos.
  for(const [cz,side] of [[32,-1],[153,1],[-72,1]]){
    for(let k=0;k<8;k++)box(side*(dw/2+1.2+k*.72),.03+k*.37,cz,1.45,4.0,.39,k%2?grey:yellow,U.ashlar);
  }

  // Monumental southern access. Only a few ancient treads survive today;
  // the complete third-century flight and the track beyond are reconstructed.
  for(let k=0;k<13;k++)box(0,.03+k*.23,dn+8.2-k*.64,dw+4.8-k*.26,.68,.24,k%3?grey:yellow,U.ashlar);
  for(let k=0;k<22;k++){
    const zz=276+k*4.4,xx=(k%3-1)*.42;
    box(xx,-.30,zz,6.4,3.8,.05,k%2?sand:drift,U.rubble);
  }

  // Kiosk/platform halfway along the dromos: the broader platform, a step
  // and five surviving column drums are documented; the lost canopy is not.
  box(0,base+.18,57,16.5,15,.52,yellow,U.ashlar,lime);
  box(0,base+.70,64.2,12.5,1.0,.26,grey,U.ashlar);
  for(const [cx,cz] of [[-4.2,54],[-2.1,54],[0,54],[2.1,54],[4.2,54]])
    m.cylinder(X(cx),Y(base+.72),Z(cz),l(.62),l(.54),l(.76),10,lime,cx,U.ashlar);

  // Roman-period domestic blocks flank orthogonal streets. Adda's phase is
  // shown with empty doorways, roof loss and windblown sand after permanent
  // settlement evidence ceased around 230, without asserting a single event.
  const blocks=[
    [-83,190,43,31],[-35,190,35,30],[42,190,37,31],[88,190,42,32],
    [-86,143,39,30],[-37,143,34,31],[41,143,36,30],[88,143,40,31],
    [-86,91,42,34],[-36,91,34,34],[39,91,34,34],[86,91,39,34],
    [-87,27,41,35],[-37,27,34,35],[39,27,34,35],[87,27,41,35],
    [-83,-42,43,34],[-35,-42,34,34],[39,-42,34,34],[86,-42,42,34]
  ];
  for(let q=0;q<blocks.length;q++){
    const [cx,cz,w,d]=blocks[q],h=3.8+(q%4)*.65;
    shell(cx,cz,w,d,h,q%5===0);
    // Interior party walls and cellars make the dense town readable.
    box(cx,0,cz,w*.74,.62,h*.72,mud2,U.mudbrick,mud);
    box(cx-w*.18,.02,cz-d*.16,.68,d*.55,h*.58,mud,U.mudbrick,mud2);
    if(q%3===1)box(cx+w*.22,h*.58,cz,3.2,4.6,1.05,mud2,U.mudbrick);
    // Sand tongues entering abandoned rooms.
    if(q%2===0)m.frustum(X(cx+w*.18),Y(.02),Z(cz+d*.18),l(5.3),l(3.4),l(3.5),l(2.0),l(.65),drift,U.rubble,sand,U.rubble);
  }
  // Pottery scatter: daily use traces, not modern spoil heaps.
  for(let q=0;q<82;q++){
    const xx=-155+((q*47)%311),zz=-105+((q*83)%330);
    if(Math.abs(xx)<10)continue;
    m.frustum(X(xx),Y(.42),Z(zz),l(.20),l(.15),l(.08),l(.06),l(.055),
      q%3?sherd:sherd2,U.rubble);
  }

  // Roman temenos, 88 x 125 m. Its high whitish mud-brick sectors preserve
  // the documented separate-construction technique and the central south gate.
  const tz=-205,tw=88,td=125,front=tz+td/2,rear=tz-td/2,wall=5.4;
  const wallSeg=(cx,cz,w,d,h)=>{
    box(cx,0,cz,w,d,h,mud,U.mudbrick,plaster);
    for(let yy=2.1;yy<h;yy+=2.1)box(cx,yy,cz,w+.05,d+.05,.07,mud2,U.mudbrick);
  };
  for(const side of [-1,1]){
    wallSeg(side*tw/2,tz+36,wall,47,13.6-(side<0?.8:0));
    wallSeg(side*tw/2,tz-29,wall,57,14.8-(side>0?.7:0));
  }
  wallSeg(-29,rear,30,wall,14.2);wallSeg(27,rear,34,wall,13.8);
  wallSeg(-28,front,32,wall,14.5);wallSeg(29,front,30,wall,13.9);
  // Reused Ptolemaic stone in the Roman-period gate, not a complete pylon.
  for(const sx of [-1,1])box(sx*6.4,0,front+1.1,7.4,8.4,8.7,yellow,U.ashlar,lime);
  box(0,6.6,front+1.1,5.4,8.4,2.1,yellow,U.ashlar,lime);
  box(0,.02,front+5.3,5.2,.15,6.4,dark,U.dark);

  // ST18, the older Ptolemaic temple, retained as the monumental approach to
  // ST20. Painted plaster is shown only as worn patches, never as invented
  // texts. Room divisions follow the axial sequence, not exact elevations.
  const room=(cz,w,d,h,col=lime)=>{
    box(-w/2,0,cz,1.35,d,h,col,U.ashlar,yellow);
    box(w/2,0,cz,1.35,d,h,col,U.ashlar,yellow);
    box(0,0,cz-d/2,w,1.35,h,col,U.ashlar,yellow);
    box(-5.2,0,cz+d/2,w*.32,1.35,h,col,U.ashlar,yellow);
    box(5.2,0,cz+d/2,w*.32,1.35,h,col,U.ashlar,yellow);
    box(0,h,cz,w+.15,d+.15,.36,yellow,U.ashlar,col);
  };
  room(-164,18,31,10.3,lime);
  for(const yy of [1.45,2.05])m.quad([X(-8.2),Y(yy),Z(-148.42)],[X(8.2),Y(yy),Z(-148.42)],
    [X(8.2),Y(yy+.13),Z(-148.42)],[X(-8.2),Y(yy+.13),Z(-148.42)],
    yy<1.8?Ee('#9b5b45'):Ee('#506d73'),[x,Y(2),Z(-140)],U.plaster);
  // Paved link court and two mud-brick auxiliary buildings.
  box(0,.02,-186,29,14,.18,grey,U.paving,lime);
  shell(-16,-186,8,11,4.2,false);shell(16,-186,8,11,4.2,false);

  // ST20, 19.40 x 25 m, in yellow limestone. It has a south and west door,
  // two staircases, a central wesekhet, offering room, vestibule and naos.
  const sw=19.4,sd=25,sc=-208;
  room(sc,sw,sd,11.2,yellow);
  for(const cz of [sc+7.5,sc+1.5,sc-5])box(-5.2,0,cz,10.4,1.1,9.2,yellow,U.ashlar,lime);
  // West side entrance.
  m.quad([X(-sw/2-.02),Y(.04),Z(sc+4.2)],[X(-sw/2-.02),Y(.04),Z(sc+1.2)],
         [X(-sw/2-.02),Y(3.2),Z(sc+1.2)],[X(-sw/2-.02),Y(3.2),Z(sc+4.2)],
         dark,[X(-18),Y(1.5),Z(sc+3)],U.dark);
  // Twin stair masses indicate access to a second level without exposing a
  // modern excavation cut.
  for(const sx of [-1,1])for(let k=0;k<8;k++)
    box(sx*6.9,.08+k*.42,sc+8.4-k*.62,2.2,1.0,.43,k%2?lime:yellow,U.ashlar);
  box(0,.05,sc-8.0,4.7,5.2,1.05,grey,U.ashlar,lime);

  // First-century contra-temple ST203 on the same axis. Its public prayer
  // hall has two columns and a central limestone/basalt chapel.
  const cc=-245;
  box(0,.02,cc,20,19,.26,yellow,U.ashlar,lime);
  for(const sx of [-1,1])for(const sz of [-1,1])
    box(sx*9.3,0,cc+sz*8.8,1.35,19,7.2,yellow,U.ashlar,lime);
  for(const sx of [-1,1])
    m.cylinder(X(sx*4.0),Y(.28),Z(cc+4.7),l(.72),l(.58),l(5.8),12,lime,sx,U.ashlar);
  box(0,.28,cc-3.6,6.2,6.8,3.8,grey,U.ashlar,yellow);
  box(0,4.08,cc-3.6,6.6,7.2,.38,yellow,U.ashlar,lime);

  // Priests' houses and the ritual meeting/banquet building inside the
  // enclosure. Fifteen plastered niches are attested; bed and painting
  // positions are omitted because the distant model cannot verify them.
  for(const [cx,cz,w,d,h] of [[-31,-181,16,22,5.6],[-31,-216,16,25,6.2],[-31,-247,16,22,5.2]])
    shell(cx,cz,w,d,h,cz!==-216);
  const bx=30,bz=-214,bw=18,bd=42;
  shell(bx,bz,bw,bd,8.0,false);
  for(let q=0;q<15;q++){
    const row=Math.floor(q/5),off=(q%5-2)*6.7;
    const yy=1.1+row*2.05;
    m.quad([X(bx-bw/2-.02),Y(yy),Z(bz+off-1.05)],[X(bx-bw/2-.02),Y(yy),Z(bz+off+1.05)],
           [X(bx-bw/2-.02),Y(yy+1.35),Z(bz+off+1.05)],[X(bx-bw/2-.02),Y(yy+1.35),Z(bz+off-1.05)],
           plaster,[X(bx-15),Y(yy),Z(bz+off)],U.plaster);
  }

  // Desert-track markers convey the site's caravan role without claiming an
  // excavated paved caravan road or reconstructing Lake Qarun's exact shore.
  for(let q=0;q<14;q++){
    const xx=-205+q*29,zz=344+(q%3)*5;
    box(xx,-.30,zz,8.5,3.6,.045,q%2?drift:sand,U.rubble);
  }
  return {height:l(15),prim:null};
}

// Coptos in the third century CE. This is a multi-precinct townscape rather
// than the former single generic temple. Excavation establishes the main
// Min/Isis temple, the middle Osiris and southern Geb precincts, a Ptolemy IV
// mammisi north-west of the main temple, a Neronian east gate still used under
// Antoninus, and Roman colonnades laid over the levelled Hellenistic enclosure.
// The Nile had shifted west and the town followed it. Exact river line, lost
// elevations, roof survival, colours and domestic blocks are restrained
// reconstructions. No later baptistery, church or modern Qift is included.
// In the game this remains a distant, non-colliding backdrop.
function mhCoptosPrecinct(m,x,y,z,s={}){
  const lime=Ee(s.stone||'#d1b991'), fossil=Ee('#bfa47c');
  const sand=Ee('#c9ae82'), mud=Ee('#947153'), mud2=Ee('#aa8461');
  const dark=Ee('#2b241d'), red=Ee('#8d5144');
  const green=Ee('#68744d'), water=Ee('#42777b'), silt=Ee('#8c795b');
  const X=v=>x+l(v),Y=v=>y+l(v),Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,col=lime,mat=U.ashlar,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const wall=(cx,cz,w,d,h=4.2)=>box(cx,0,cz,w,d,h,mud,U.mudbrick,mud2);

  // Western channel, floodplain and the westward-growing town. The river
  // line is broad because its third-century position is not fixed by the
  // excavated temple plans.
  m.quad([X(-185),Y(-.25),Z(-145)],[X(-137),Y(-.25),Z(-145)],
         [X(-137),Y(-.25),Z(145)],[X(-185),Y(-.25),Z(145)],
         water,[X(-150),Y(-5),z],U.sea);
  m.quad([X(-137),Y(-.22),Z(-145)],[X(-82),Y(-.22),Z(-145)],
         [X(-82),Y(-.22),Z(145)],[X(-137),Y(-.22),Z(145)],
         silt,[X(-105),Y(-4),z],U.rubble);
  for(let k=0;k<16;k++){
    const zz=-132+k*17.2,xx=-122+(k%3)*9;
    box(xx,-.12,zz,15.5,12.8,.12,k%4?green:sand,U.rubble);
  }
  // Low landing and storage yards. Their exact placement is inferred from
  // Coptos's trans-shipment role between Nile and Eastern Desert roads.
  for(let k=0;k<7;k++)box(-134,.02,-92+k*29,12,4,.32,fossil,U.rubble);
  for(const [cx,cz,w,d,h] of [[-104,-98,18,24,3.4],[-106,-66,21,21,4.1],[-101,-35,16,18,3.0],[-108,8,23,26,4.5],[-102,48,18,24,3.6],[-105,84,22,20,3.2]]){
    wall(cx,cz,w,d,h);box(cx,0,cz+d*.2,w*.62,1.1,h*.68,dark,U.dark);
  }
  // Jars and tied cargo make the trade route legible without adding an NPC.
  for(let k=0;k<20;k++){
    const zz=-104+(k%10)*22,xx=-121+Math.floor(k/10)*8;
    m.cylinder(X(xx),Y(.02),Z(zz),l(.62),l(.38),l(1.05+(k%3)*.14),10,k%2?red:fossil,k,U.rubble);
  }

  // Huge late-pharaonic outer enclosure containing the three temple areas.
  // Broken low runs avoid claiming an intact wall height in the third century.
  for(const [cx,cz,w,d,h] of [[-45,-126,55,3.5,4.2],[32,-126,73,3.5,5.1],[79,-90,3.5,70,4.6],[79,8,3.5,75,3.8],[79,105,3.5,42,4.7],[-2,126,162,3.5,4.0],[-82,92,3.5,68,3.5],[-82,0,3.5,77,4.4],[-82,-96,3.5,56,3.7]])
    wall(cx,cz,w,d,h);

  // Main Min and Isis temenos in the north. The Hellenistic brick wall
  // survives as a low foundation; Roman colonnades occupy its north and east
  // sides. The open west/rear ground follows Petrie's excavation notes.
  const mz=-55,front=72,rear=-67,north=-99,south=-12;
  wall((front+rear)/2,north,front-rear,3.2,1.2);
  wall((front+rear)/2,south,front-rear,3.2,1.0);
  wall(rear,(north+south)/2,3.2,south-north,1.15);
  wall(front,(north+south)/2,3.2,south-north,1.3);
  // Neronian east gateway dedicated to Isis and still used under Antoninus:
  // fossiliferous limestone jambs with deliberately low lost upper work.
  for(const zz of [mz-6.2,mz+6.2])box(81,0,zz,9.5,8.5,10.2,fossil,U.ashlar,lime);
  box(81,10.2,mz,9.5,21,1.15,lime,U.ashlar);
  m.quad([X(76.2),Y(.04),Z(mz-4.6)],[X(76.2),Y(.04),Z(mz+4.6)],
         [X(76.2),Y(7.4),Z(mz+4.6)],[X(76.2),Y(7.4),Z(mz-4.6)],dark,[X(72),Y(3),Z(mz)],U.dark);
  // North and east Roman colonnades. Column count and spacing are a plan-
  // scale reconstruction; their existence and placement are archaeological.
  for(let k=0;k<13;k++)m.cylinder(X(-55+k*9.4),Y(.08),Z(north+5.2),l(.62),l(.48),l(5.8),10,k%3?lime:fossil,k,U.ashlar);
  for(let k=0;k<8;k++)m.cylinder(X(front-5.0),Y(.08),Z(-91+k*10.2),l(.62),l(.48),l(5.8),10,k%2?lime:fossil,k,U.ashlar);
  box(1,5.88,north+5.2,119,2.0,.65,lime,U.ashlar);
  box(front-5.0,5.88,-55,2.0,77,.65,lime,U.ashlar);

  // Three successive pylon lines in front of the older temple. Their plan is
  // documented; heights are intentionally differentiated estimates.
  const pylon=(px,w,d,h,gate)=>{
    for(const zz of [mz-(gate/2+(w-gate)/4),mz+(gate/2+(w-gate)/4)])
      m.frustum(X(px),Y(.05),Z(zz),l(d),l((w-gate)/2),l(d*.78),l((w-gate)/2-1.0),l(h),fossil,U.ashlar,lime,U.rubble);
    box(px,0,mz,2.2,gate,Math.min(h*.72,7.2),dark,U.dark);
  };
  pylon(51,43,7.5,12.5,6.5);pylon(30,36,6.5,10.8,5.8);pylon(10,30,5.5,9.1,5.0);
  box(-18,.02,mz,48,31,.18,fossil,U.paving);
  for(const zz of [mz-12.2,mz+12.2])for(let k=0;k<5;k++)
    m.cylinder(X(-6-k*8),Y(.18),Z(zz),l(.72),l(.55),l(6.7),10,k%2?lime:fossil,k,U.ashlar);
  // Thutmosid/Ptolemaic-Roman temple house: sandstone rear and red-granite
  // portal elements. The roof is lowered to signal uncertain survival.
  for(const zz of [mz-15,mz+15])box(-43,0,zz,45,2.2,7.7,lime,U.ashlar,fossil);
  box(-65,0,mz,2.4,32,7.7,lime,U.ashlar,fossil);
  box(-42,0,mz-10.5,2.4,9,6.8,lime,U.ashlar);
  box(-42,0,mz+10.5,2.4,9,6.8,lime,U.ashlar);
  for(const zz of [mz-4,mz+4])box(-41,0,zz,3.2,3.2,6.3,red,U.granite,lime);
  box(-53,.12,mz,10,8,1.1,red,U.granite);

  // Ptolemy IV's mammisi at the north-west corner. Its sandstone pavement
  // survived until late antiquity; the modest lost superstructure is inferred.
  const bx=-55,bz=-109;
  box(bx,.02,bz,26,17,.22,fossil,U.paving);
  for(const zz of [bz-7,bz+7])for(let k=0;k<5;k++)
    m.cylinder(X(bx-9+k*4.5),Y(.24),Z(zz),l(.48),l(.36),l(4.6),10,k%2?lime:fossil,k,U.ashlar);
  box(bx-11.3,0,bz,2.0,17,5.2,lime,U.ashlar);
  box(bx+11.3,0,bz,2.0,17,4.2,lime,U.ashlar);

  // Middle Osiris and southern Geb sanctuaries: separate temenoi prevent the
  // former generic “one temple” reading. Elevations and internal subdivisions
  // are low-confidence, plan-scale reconstructions.
  const minor=(cz,w,d,cols,col)=>{
    const cx=-5;
    wall(cx-w/2,cz,3,d,3.1);wall(cx+w/2,cz,3,d,3.6);
    wall(cx,cz-d/2,w,3,3.0);wall(cx,cz+d/2,w,3,3.2);
    box(cx,0,cz-5,w*.5,d*.48,5.5,col,U.ashlar,lime);
    for(let k=0;k<cols;k++)m.cylinder(X(cx-w*.22+k*(w*.44/Math.max(1,cols-1))),Y(.05),Z(cz+d*.18),l(.48),l(.36),l(4.4),10,col,k,U.ashlar);
  };
  minor(31,58,48,4,fossil);minor(91,64,44,4,lime);

  // East-bound desert road leaves the Neronian gateway.
  box(119,-.08,mz,76,9,.10,sand,U.rubble);
  for(let k=0;k<10;k++)box(92+k*7.2,-.01,mz+(k%2?2.2:-2.1),4.2,1.3,.08,fossil,U.rubble);
  return {height:l(13),prim:null};
}

// Abydos at the edge of the low desert in the third century CE. The existing
// Seti I builder retains its L-shaped temple and planted Osireion mound. This
// wrapper adds the outer temenos, the cultivation/desert transition and the
// separate Ramesses II precinct c. 300 m to the north-west. Its 100 × 90 m
// enclosure, 3.25 m walls, 8 × 58 m mud-brick first pylon, 39 × 5.5 m stone
// pylon and 32.7 × 24.2 m festival court are published measurements. Lost
// third-century elevations, the ten magazines' exact placement and the state
// of the Seti temenos are deliberately low, restrained reconstructions.
function mhAbydosPrecinct(m,x,y,z,s={}){
  const lime=Ee(s.stone||'#ddd0b3'), lime2=Ee(s.stone2||'#c9b996');
  const cap=Ee(s.capital||'#e4d8bd'), mud=Ee('#89684c');
  const mud2=Ee('#a17c59'), desert=Ee('#b89c73'), silt=Ee('#766c4f');
  const field=Ee('#7b7b46'), dark=Ee('#29231d'), red=Ee('#914d3f');
  const blue=Ee('#526d75'), green=Ee('#67734a');
  const X=v=>x+l(v), Y=v=>y+l(v), Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,col=lime,mat=U.ashlar,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const core=mhSetiTemple(m,x,y,z,{...s,custom:null,seti:true,inspection:false});

  // Low desert and cultivation. The exact third-century field boundary and
  // crop pattern are unknown; only the documented topographic transition is
  // asserted. The model does not move the playable temple floor.
  m.quad([X(-95),Y(-.28),Z(95)],[X(405),Y(-.28),Z(95)],
         [X(405),Y(-.28),Z(-210)],[X(-95),Y(-.28),Z(-210)],
         desert,[X(150),Y(-5),Z(-50)],U.rubble);
  m.quad([X(-95),Y(-.24),Z(155)],[X(405),Y(-.24),Z(155)],
         [X(405),Y(-.24),Z(96)],[X(-95),Y(-.24),Z(96)],
         silt,[X(150),Y(-5),Z(125)],U.rubble);
  for(let k=0;k<20;k++){
    const xx=-82+k*24.5;
    box(xx,-.18,126+(k%2)*11,20.5,8.2,.08,k%3?field:green,U.rubble);
  }
  // The western desert shelf rises behind the two memorial temples. Its
  // individual ridges are visual reconstruction, kept below the monuments.
  for(const [cx,cz,w,d,h] of [[-56,-196,72,35,5.2],[56,-202,105,31,4.1],[185,-199,116,37,5.7],[326,-196,88,34,4.6]])
    m.frustum(X(cx),Y(-.22),Z(cz),l(w),l(d),l(w*.78),l(d*.66),l(h),desert,U.bedrock,mud2,U.rubble);

  // Seti I's temenos wall, known from the excavation plan. Its surviving
  // third-century height is not known, so broken low runs replace a complete
  // high enclosure and do not alter the established collision primitive.
  const sw=68,sf=38,sb=-188;
  for(const [cx,cz,w,d,h] of [[-sw,(sf+sb)/2,3.0,sf-sb,3.2],[sw,(sf+sb)/2,3.0,sf-sb,3.8],
    [-37,sf,56,3.0,2.7],[43,sf,45,3.0,3.4],[-34,sb,59,3.0,2.4],[39,sb,52,3.0,2.9]])
    box(cx,0,cz,w,d,h,mud,U.mudbrick,mud2);
  for(const yy of [1.1,2.2])for(const cx of [-sw,sw])
    box(cx,yy,(sf+sb)/2,3.05,sf-sb,.045,mud2,U.mudbrick);

  // Ramesses II's separate memorial temple, c. 300 m north-west (+x here).
  const rx=300,front=42,rear=-58,side=45,thick=3.25;
  box(rx-side,0,(front+rear)/2,thick,front-rear,4.5,mud,U.mudbrick,mud2);
  box(rx+side,0,(front+rear)/2,thick,front-rear,4.2,mud,U.mudbrick,mud2);
  box(rx,0,rear,90,thick,4.0,mud,U.mudbrick,mud2);
  box(rx-31.5,0,front,27,thick,3.7,mud,U.mudbrick,mud2);
  box(rx+31.5,0,front,27,thick,3.7,mud,U.mudbrick,mud2);

  // Unprecedented mud-brick first pylon: show its 8 × 58 m mass at a worn
  // low height rather than projecting the modern restoration or a full tower.
  box(rx,0,front-3.9,58,8,2.8,mud,U.mudbrick,mud2);
  box(rx,0,front-3.9,6.2,8,2.85,cap,U.ashlar,lime2);
  m.quad([X(rx-2.5),Y(.03),Z(front+.12)],[X(rx+2.5),Y(.03),Z(front+.12)],
         [X(rx+2.5),Y(2.4),Z(front+.12)],[X(rx-2.5),Y(2.4),Z(front+.12)],dark,[X(rx),Y(1),Z(front+3)],U.dark);
  // Mud-brick paving of the added outer court.
  box(rx,.01,26,50,20,.12,mud2,U.mudbrick);

  // The original outer pylon (now conventionally the second pylon), 39 m
  // wide and 5.5 m thick, with its red-granite gate. Lost height is estimated.
  const pz=13.4,pw=39,pd=5.5,gw=5.2,ph=8.4;
  for(const sx of [-1,1]){
    const ww=(pw-gw)/2,cx=rx+sx*(gw/2+ww/2);
    box(cx,0,pz,ww,pd,ph,lime,U.ashlar,lime2);
  }
  box(rx,0,pz,gw+1.3,pd,ph*.82,red,U.granite,lime2);
  m.quad([X(rx-gw/2),Y(.02),Z(pz+pd/2+.02)],[X(rx+gw/2),Y(.02),Z(pz+pd/2+.02)],
         [X(rx+gw/2),Y(5.9),Z(pz+pd/2+.02)],[X(rx-gw/2),Y(5.9),Z(pz+pd/2+.02)],dark,[X(rx),Y(2),Z(pz+6)],U.dark);

  // Festival court: the measured 32.7 × 24.2 m rectangle, three shallow
  // stairs to its west portico and restrained Osiride pillars on three sides.
  const cw=32.7,cd=24.2,cz=-1.45;
  box(rx,.02,cz,cw,cd,.16,lime2,U.paving);
  for(const sx of [-1,1])box(rx+sx*cw/2,0,cz,1.05,cd,5.8,lime,U.ashlar,lime2);
  const osiride=(cx,cz0)=>{
    box(cx,.16,cz0,1.15,1.15,4.5,lime,U.ashlar,lime2);
    box(cx,.95,cz0+.16,.56,.42,2.15,red,U.ashlar);
    m.cylinder(X(cx),Y(3.0),Z(cz0+.18),l(.34),l(.30),l(.55),10,red,0,U.ashlar);
  };
  for(const sx of [-1,1])for(let j=0;j<5;j++)osiride(rx+sx*(cw/2-1.25),cz+8.5-j*4.25);
  for(let j=0;j<6;j++)osiride(rx-13+j*5.2,cz-cd/2+1.3);
  for(const dx of [-11,0,11])for(let k=0;k<4;k++)
    box(rx+dx,.05+k*.12,cz-cd/2-1.2-k*.7,7.4,.68,.13,k%2?lime:lime2,U.ashlar);

  // Portico, two octostyle halls and the compact sanctuary range. Exact
  // lost roofs are omitted; wall and column heights are conservative.
  const column=(cx,cz0,h=5.8)=>{
    m.cylinder(X(cx),Y(.18),Z(cz0),l(.55),l(.46),l(h),12,lime,0,U.ashlar);
    box(cx,.18+h,cz0,1.28,1.28,.38,cap,U.ashlar,lime2);
  };
  for(let j=0;j<6;j++)column(rx-13+j*5.2,-15.5,5.9);
  for(const hz of [-25,-37])for(const dx of [-10.2,-3.4,3.4,10.2])column(rx+dx,hz,5.5);
  for(const sx of [-1,1])box(rx+sx*18.0,0,-34,1.15,38,7.1,lime,U.ashlar,lime2);
  box(rx,6.05,-27,36,25,.55,lime2,U.ashlar);
  box(rx,0,-52,36,12,6.8,lime,U.ashlar,lime2);
  for(const dx of [-12,-6,0,6,12])box(rx+dx,0,-52,1.0,12,6.9,lime2,U.ashlar);
  // Bright surviving bands show that Ramesside painted relief remained part
  // of the building's visual language; these are not copied inscriptions.
  for(const [col,yy] of [[red,1.15],[blue,1.55],[green,1.95]])
    m.quad([X(rx-15.8),Y(yy),Z(cz+cd/2-.54)],[X(rx+15.8),Y(yy),Z(cz+cd/2-.54)],
           [X(rx+15.8),Y(yy+.18),Z(cz+cd/2-.54)],[X(rx-15.8),Y(yy+.18),Z(cz+cd/2-.54)],col,[X(rx),Y(1.5),Z(cz+20)],U.plaster);

  // Ten large mud-brick magazines attached to the temple-palace sector.
  // Their vaulted construction and storage use are excavated; this two-row
  // placement and the preserved degree of each vault are approximate.
  const vault=(cx,cz0,w=7,d=5)=>{
    box(cx,0,cz0,w,d,2.65,mud,U.mudbrick,mud2);
    const r=w/2;
    for(let k=0;k<8;k++){
      const a=-r+k*w/8,b=-r+(k+1)*w/8;
      const ya=2.65+Math.sqrt(Math.max(0,r*r-a*a))*.42;
      const yb=2.65+Math.sqrt(Math.max(0,r*r-b*b))*.42;
      m.quad([X(cx+a),Y(ya),Z(cz0-d/2)],[X(cx+b),Y(yb),Z(cz0-d/2)],
             [X(cx+b),Y(yb),Z(cz0+d/2)],[X(cx+a),Y(ya),Z(cz0+d/2)],
             mud2,[X(cx),Y(1),Z(cz0)],U.mudbrick);
    }
  };
  for(let row=0;row<2;row++)for(let j=0;j<5;j++)
    vault(rx-31+row*8.1,-45+j*6.2);

  // Keep the original collision and entrance primitive so all established
  // movement, exits and saved positions remain byte-for-byte compatible.
  return core;
}

// Dendera in the third century CE. The 280 × 280 m mud-brick temenos,
// Domitianic/Trajanic north gate, Tiberian pronaos, Roman mammisi, earlier
// Nectanebo mammisi, sacred lake and rear Isis temple are archaeological.
// Exact wall repairs, lake water level and the secondary buildings' lost
// elevations are restrained reconstructions from the published plans.
// The fifth- to seventh-century well/fountain and Christian basilica are
// deliberately absent from Adda's landscape.
function mhDenderaPrecinct(m,x,y,z,s={}){
  const stone=Ee(s.stone||'#d2bb92'), edge=Ee(s.stone2||'#bfa47b');
  const capital=Ee(s.capital||'#dcc69f'), mud=Ee('#8b674b');
  const mudTop=Ee('#a27b59'), earth=Ee('#9b805e'), pale=Ee('#d8c59f');
  const dark=Ee('#2b231d'), water=Ee('#47767a');
  const X=v=>x+l(v), Y=v=>y+l(v), Z=v=>z+l(v);
  const box=(cx,yy,cz,w,d,h,col=stone,mat=U.ashlar,top=null)=>
    m.box(X(cx),Y(yy),Z(cz),l(w),l(d),l(h),col,mat,top);
  const column=(cx,yy,cz,h=5.6)=>{
    m.cylinder(X(cx),Y(yy),Z(cz),l(.55),l(.45),l(h),12,stone,0,U.ashlar);
    box(cx,yy+h,cz,1.25,1.25,.42,capital,U.ashlar,edge);
  };

  // Alluvial ground west of the Nile. The enclosure is kept at its measured
  // 280 m square; only the surrounding floodplain is clipped for the viewer.
  m.quad([X(-160),Y(-.25),Z(100)],[X(160),Y(-.25),Z(100)],
         [X(160),Y(-.25),Z(-220)],[X(-160),Y(-.25),Z(-220)],
         earth,[x,Y(-4),z],U.rubble);

  // Tiberius' enclosure was completed c. 23 CE after the Roman mammisi cut
  // the earlier wall. North is positive z; the main gate interrupts it.
  const front=80,rear=-200,side=140,thick=10,wallH=12.5,gateW=18;
  box(-side+.5,0,(front+rear)/2,thick,280,wallH,mud,U.mudbrick,mudTop);
  box(side-.5,0,(front+rear)/2,thick,280,wallH,mud,U.mudbrick,mudTop);
  box(0,0,rear,280,thick,wallH,mud,U.mudbrick,mudTop);
  box(-(280+gateW)/4,0,front,(280-gateW)/2,thick,wallH,mud,U.mudbrick,mudTop);
  box((280+gateW)/4,0,front,(280-gateW)/2,thick,wallH,mud,U.mudbrick,mudTop);
  // Subtle horizontal lifts make the massive mud-brick construction legible.
  for(const yy of [2.7,5.4,8.1,10.8]){
    box(-side+.5,yy,(front+rear)/2,thick+.08,280,.08,mudTop,U.mudbrick);
    box(side-.5,yy,(front+rear)/2,thick+.08,280,.08,mudTop,U.mudbrick);
  }

  // Monumental north gate (Domitian/Trajan): two stone jambs, lintel and
  // cavetto. Reliefs are not copied because this is a distant site model.
  for(const sx of [-1,1])box(sx*6.35,0,front,5.3,9,13.8,stone,U.ashlar,edge);
  box(0,10.9,front,18,9,3.0,stone,U.ashlar,edge);
  box(0,13.9,front,19.2,9.4,1.05,edge,U.ashlar,pale);
  box(0,.02,front,7.4,9,.05,dark,U.dark);
  for(let k=0;k<15;k++)box(0,.02,96-k*1.08,8.0,1.02,.08,k%3?pale:edge,U.paving);

  // The standing Hathor temple retains the existing detailed pronaos and
  // inner range. Its surveyed total is approximately 42.5 × 84.8 m.
  const core=Jy0(m,x,y,z,{...s,custom:null,inspection:false});

  // Roman mammisi beside the north approach. The documented sequence is
  // ramp, outer and inner court, two antechambers and sanctuary, surrounded
  // by an open colonnade on the sides and rear. Overall size is plan-scaled.
  const mx=62,mz=31,mw=24,md=49;
  box(mx,0,mz,mw,md,.62,pale,U.ashlar);
  for(let k=0;k<8;k++)box(mx,.03+k*.13,mz+md/2+6-k*.75,6.2,.78,.14,k%2?stone:pale,U.ashlar);
  for(const zz of [mz+16,mz+7,mz-3,mz-14]){
    box(mx-mw*.36,.62,zz,1.1,8,6.3,stone,U.ashlar,edge);
    box(mx+mw*.36,.62,zz,1.1,8,6.3,stone,U.ashlar,edge);
  }
  box(mx,.62,mz-md/2+3.5,mw*.72,7,7.1,stone,U.ashlar,edge);
  for(const side of [-1,1])for(let j=0;j<7;j++)
    column(mx+side*(mw/2+2.1),.62,mz+18-j*6.2);
  for(let j=0;j<5;j++)
    column(mx-10+j*5,.62,mz-md/2-2.2);

  // Nectanebo I's earlier mammisi was cut by the Roman rebuild. Low masonry
  // marks its distinct footprint without inventing a complete superstructure.
  const nx=49,nz=-22;
  box(nx,0,nz,18,29,.45,edge,U.rubble);
  for(const [cx,cz,w,d] of [[nx-8.2,nz,1.2,28],[nx+8.2,nz,1.2,28],[nx,nz-13.4,17,1.2],[nx,nz+13.4,17,1.2],[nx,nz-2.5,16,1]])
    box(cx,.45,cz,w,d,1.35,stone,U.ashlar,edge);

  // Sacred lake west of the main temple. Four descending ledges surround a
  // shallow basin; the third-century water line is explicitly interpretive.
  const lx=-61,lz=-74,lw=31,ld=28;
  box(lx,-2.9,lz,lw+4,ld+4,.5,edge,U.ashlar);
  for(let k=0;k<4;k++){
    const inset=k*1.15;
    box(lx,-.35-k*.62,lz,lw-inset*2,ld-inset*2,.18,stone,U.ashlar);
    box(lx,-.35-k*.62,lz+ld/2-inset,lw-inset*2,1.0,1.0,stone,U.ashlar);
    box(lx,-.35-k*.62,lz-ld/2+inset,lw-inset*2,1.0,1.0,stone,U.ashlar);
    box(lx-lw/2+inset,-.35-k*.62,lz,1.0,ld-inset*2,1.0,stone,U.ashlar);
    box(lx+lw/2-inset,-.35-k*.62,lz,1.0,ld-inset*2,1.0,stone,U.ashlar);
  }
  m.quad([X(lx-lw/2+4.7),Y(-2.72),Z(lz-ld/2+4.7)],
         [X(lx+lw/2-4.7),Y(-2.72),Z(lz-ld/2+4.7)],
         [X(lx+lw/2-4.7),Y(-2.72),Z(lz+ld/2-4.7)],
         [X(lx-lw/2+4.7),Y(-2.72),Z(lz+ld/2-4.7)],
         water,[X(lx),Y(-5),Z(lz)],U.sea);

  // Independent Isis temple behind the Hathor temple. Its Augustan fabric is
  // present in Adda's period; lost heights and column details are approximate.
  const ix=43,iz=-139,iw=19,id=31;
  box(ix,0,iz,iw,id,.55,pale,U.ashlar);
  box(ix,0,iz-8.5,iw-2,13,7.5,stone,U.ashlar,edge);
  box(ix,0,iz-15.1,iw-2,1.3,8.6,edge,U.ashlar,pale);
  for(const sx of [-5,0,5])column(ix+sx,.55,iz+11.3,6.5);
  box(ix,6.8,iz+7.8,18.2,8,.65,edge,U.ashlar);
  box(ix,0,iz+15.2,7.0,1.0,4.8,stone,U.ashlar,edge);

  // Low sanatorium rooms west of the axis; only foundations are asserted.
  for(let j=0;j<5;j++){
    box(-91+j*7.1,0,-22,6.3,11,.32,edge,U.rubble);
    box(-91+j*7.1,.32,-27.2,6.3,1.0,1.25,mud,U.mudbrick,mudTop);
  }
  return {height:Math.max(core?.height||0,l(15)),prim:{cx:x,cz:Z(-60),ax:l(145),az:l(145),y0:y,h:l(15),tx:0,tz:0}};
}

// Gebelein / Per-Hathor in the Roman period. This is a focused model of the
// northern part of Rock IIa on the Eastern Mountain, not a miniature of the
// full c. 1.5 km southern hill. The irregular ridge, wall losses, street
// remains and exact third-century heights are interpretive. Archaeological
// anchors are the summit temple area, massive north/south mud-brick walls,
// limestone foundations, reed matting every four courses, granite portal
// blocks, the eastern inscription shelf and Hathor's rock-cut chapel.
function mhGebeleinRidge(m,x,y,z,s={}){
  const bed=Ee('#a88b68'), bed2=Ee('#bea17a'), limestone=Ee('#d2bb92');
  const mud=Ee('#8f684b'), mud2=Ee('#a47b58'), reed=Ee('#66583c');
  const granite=Ee('#786b64'), dark=Ee('#28221d'), water=Ee('#3f7478');
  const X=v=>x+l(v), Y=v=>y+l(v), Z=v=>z+l(v);
  const rel=a=>a.map(([a,b])=>[l(a),l(b)]);

  // Nile-side alluvium and an eastern water strip establish the site's
  // documented relationship to the river. The precise ancient bank is lost.
  m.quad([X(-175),Y(-.22),Z(175)],[X(102),Y(-.22),Z(175)],
         [X(102),Y(-.22),Z(-190)],[X(-175),Y(-.22),Z(-190)],
         Ee('#9a805e'),[x,Y(-3),z],U.rubble);
  m.quad([X(102),Y(-.18),Z(175)],[X(175),Y(-.18),Z(175)],
         [X(175),Y(-.18),Z(-190)],[X(102),Y(-.18),Z(-190)],
         water,[X(90),Y(-4),z],U.sea);

  // Eastern Mountain: overlapping, non-conical limestone masses reproduce a
  // long ridge cut by shelves and hollows. The local segment is compressed.
  const eastLower=[[-48,88],[28,92],[50,62],[55,8],[48,-55],[38,-132],[-20,-145],[-52,-110],[-61,-35],[-58,40]];
  const eastTop=[[-27,63],[14,66],[28,42],[31,-8],[23,-69],[14,-111],[-12,-116],[-30,-83],[-37,-25],[-35,30]];
  m.ring(X(-2),Y(-.1),Z(-13),rel(eastLower),rel(eastTop),l(23.5),bed,{mat:U.bedrock,capCol:bed2,capMat:U.bedrock,center:[X(-2),Y(10),Z(-15)]});
  // Rock strata are abstracted as low ledges, not geological measurements.
  for(const [dx,dz,w,d,h] of [[-34,47,24,56,4.2],[34,18,18,62,3.7],[-28,-74,22,48,3.2],[26,-96,17,45,2.8]])
    m.frustum(X(dx),Y(4+h*.25),Z(dz),l(w),l(d),l(w*.72),l(d*.84),l(h),bed2,U.bedrock,bed,U.bedrock);

  // The second prominent mass is deliberately diagonal and irregular rather
  // than the former pair of isolated conical display mounds.
  const westLower=[[-48,66],[21,75],[48,37],[45,-45],[10,-79],[-46,-65],[-62,-12]];
  const westTop=[[-27,43],[9,47],[26,24],[24,-27],[5,-48],[-28,-41],[-38,-8]];
  m.ring(X(-103),Y(-.12),Z(82),rel(westLower),rel(westTop),l(27),bed,{mat:U.bedrock,capCol:Ee('#b69a73'),capMat:U.bedrock,center:[X(-102),Y(12),Z(80)]});
  for(const [dx,dz,w,d,h] of [[-130,115,25,44,4],[-78,80,18,50,3.4],[-121,34,22,38,3]])
    m.frustum(X(dx),Y(3),Z(dz),l(w),l(d),l(w*.68),l(d*.78),l(h),bed2,U.bedrock,bed,U.bedrock);

  // A stepped causeway climbs from the settlement side toward the summit.
  // Its route is documented; tread count and widths are reconstructed.
  for(let k=0;k<18;k++){
    const f=k/17,zz=46-73*f,yy=2.1+20.9*f,xx=-26+21*f;
    m.box(X(xx),Y(yy),Z(zz),l(7.2-f*.8),l(4.55),l(.28),k%3?limestone:bed2,U.ashlar);
  }

  // Summit precinct. Only low remains are shown because the sacred precinct
  // is poorly published and the third-century superstructure is unknown.
  const py=23.35, px=2, pz=-53;
  m.box(X(px),Y(py-.18),Z(pz),l(35),l(47),l(.55),bed2,U.rubble);
  // Limestone-chunk foundations beneath the north and south walls.
  for(const zz of [pz-22.4,pz+22.4]){
    for(let k=0;k<13;k++)m.frustum(X(px-15.5+k*2.6),Y(py-.05),Z(zz),l(2.45),l(2.3),l(2.05),l(1.95),l(.72),
      k%2?limestone:bed2,U.rubble,limestone,U.rubble);
  }
  // Massive but discontinuous mud-brick wall segments. Reed matting is shown
  // after every four brick courses as reported, without reconstructing stamps.
  const wall=(cx,cz,w,d,h)=>{
    m.box(X(cx),Y(py+.5),Z(cz),l(w),l(d),l(h),mud,U.mudbrick,mud2);
    for(let yy=1.55;yy<h;yy+=1.45)m.box(X(cx),Y(py+.5+yy),Z(cz),l(w+.08),l(d+.08),l(.055),reed,U.dark);
  };
  wall(px-9.3,pz-22.4,14.2,2.1,4.4); wall(px+12.0,pz-22.4,7.5,2.1,3.1);
  wall(px-11.6,pz+22.4,9.6,2.15,3.5); wall(px+8.2,pz+22.4,14.0,2.15,4.8);
  wall(px-16.3,pz-6.5,2.15,18.2,3.8); wall(px+16.3,pz+4.5,2.15,12.8,3.2);

  // Granite blocks probably used as door sockets, and a restrained open cult
  // focus assembled among older temple fragments. This does not assert a
  // complete Roman-period temple plan.
  for(const sx of [-1,1]){
    m.box(X(px+sx*3.8),Y(py+.52),Z(pz+12.4),l(3.2),l(3.0),l(.82),granite,U.granite);
    m.cylinder(X(px+sx*3.8),Y(py+1.34),Z(pz+12.4),l(.54),l(.54),l(.18),12,dark,0,U.dark);
  }
  m.box(X(px),Y(py+.52),Z(pz-5.5),l(11.5),l(14.5),l(.65),limestone,U.ashlar);
  for(const [cx,cz,w,d,h] of [[-4,-11,3.8,1.2,1.8],[5,-9,2.5,1.5,1.15],[-1,-1,3.4,2.2,.75]])
    m.box(X(px+cx),Y(py+1.15),Z(pz+cz),l(w),l(d),l(h),cx<0?limestone:bed2,U.ashlar);
  m.box(X(px),Y(py+1.18),Z(pz-2),l(3.4),l(2.1),l(1.15),granite,U.granite);
  m.box(X(px),Y(py+2.33),Z(pz-2),l(4.1),l(2.7),l(.19),limestone,U.ashlar);
  // Small votive stones make cult continuity visible without inventing texts.
  for(let k=0;k<11;k++){
    const xx=px-8.4+(k%6)*3.2,zz=pz+2.5+Math.floor(k/6)*3.4;
    m.box(X(xx),Y(py+1.15),Z(zz),l(.95),l(.45),l(1.35+(k%3)*.18),k%2?limestone:bed2,U.ashlar);
  }

  // Eastern rock shelf and rock-cut Hathor chapel below the summit. The five
  // panel groups and their exact inscriptions are not copied; shallow marks
  // merely distinguish the documented epigraphic zone.
  m.frustum(X(36),Y(8.2),Z(-18),l(21),l(44),l(14),l(38),l(4.1),bed2,U.bedrock,bed,U.bedrock);
  const ex=X(42.9), ez=Z(8), ey=Y(9.1);
  m.quad([ex,ey,ez-l(4.2)],[ex,ey,ez+l(4.2)],[ex,ey+l(5.1),ez+l(4.2)],[ex,ey+l(5.1),ez-l(4.2)],dark,[X(30),ey+l(2),ez],U.dark);
  for(let j=0;j<5;j++){
    const zz=Z(-29+j*8.2), yy=Y(13.0+(j%2)*1.1), xx=X(42.4);
    for(let k=0;k<3;k++)m.quad([xx,yy+l(k*.42),zz-l(1.5)],[xx,yy+l(k*.42),zz+l(1.2)],
      [xx,yy+l(k*.42+.08),zz+l(1.2)],[xx,yy+l(k*.42+.08),zz-l(1.5)],Ee('#7f4d3d'),[X(30),yy,zz],U.plaster);
  }

  // Pathyris at the western foot/slope: low mud-brick concentrations and
  // potsherd-coloured traces, not an inhabited Ptolemaic garrison. The known
  // town ended violently in 88 BCE; later occupation is unstudied.
  const houses=[[-50,28,13,10],[-34,38,11,8],[-53,8,14,9],[-35,16,10,7],[-48,-12,12,8],[-30,-5,8,7]];
  for(let j=0;j<houses.length;j++){
    const [hx,hz,w,d]=houses[j],hh=.45+(j%3)*.22;
    m.box(X(hx),Y(.05),Z(hz),l(w),l(.78),l(hh),j%2?mud:mud2,U.mudbrick);
    m.box(X(hx-w/2),Y(.05),Z(hz),l(.78),l(d),l(hh+.18),mud,U.mudbrick);
    if(j%2===0)m.box(X(hx+w/2),Y(.05),Z(hz+d*.18),l(.78),l(d*.64),l(hh),mud2,U.mudbrick);
  }
  for(let k=0;k<34;k++){
    const q=Jt(k,73),xx=-65+q*43,zz=-19+Jt(k,79)*75;
    m.frustum(X(xx),Y(.035),Z(zz),l(.18),l(.18),l(.09),l(.09),l(.06),k%2?Ee('#965d44'):Ee('#b77554'),U.rubble);
  }
  return {height:l(29),prim:{cx:X(-4),cz:Z(-30),ax:l(63),az:l(146),y0:y,h:l(27),tx:l(45),tz:l(130)}};
}
