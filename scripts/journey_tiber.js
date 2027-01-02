// Lower Tiber, looking across the towpath. The camera picks up the men
// first, then widens along their three lines to the boat against the current.
function tiberTow(){
  const {sin,cos,PI}=Math, tau=2*PI;
  let seed=593;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function sheet(w,h){
    const a=document.createElement('canvas');a.width=w;a.height=h;
    return a.getContext('2d');
  }
  function wash(c,y,to,...stops){
    const g=c.createLinearGradient(0,y,0,to);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g;
  }
  function box(c,color,x,y,w,h){
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  function oval(c,color,x,y,w,h,r=0){
    c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fillStyle=color;c.fill();
  }
  function shape(c,color,d){c.fillStyle=color;c.fill(new Path2D(d));}
  function line(c,color,w,...pts){
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  const far=sheet(1130,210), shore=sheet(1600,190);
  box(far,wash(far,0,194,'#465670','#d49276','#ffdd99','#ffeac0'),0,0,1130,210);
  const halo=far.createRadialGradient(550,119,7,550,119,175);
  halo.addColorStop(0,'#fff5bb');halo.addColorStop(1,'#ffd67800');
  box(far,halo,0,0,1130,210);
  oval(far,'#fffbd4',550,119,23,23);
  for(let i=0;i<90;i++)oval(far,'#ffe7ab24',rand()*1130,49+rand()*81,rand()*78,rand()*2);
  for(let i=0;i<2;i++){
    for(let x=0;x<1130;x++){
      const y=148+18*i+10*sin(x*.015+i)+6*cos(x*.033)+rand()*2;
      box(far,i?'#aa7769':'#ce9174',x,y,1,210-y);
    }
  }
  // Low warehouses and umbrella pines in the dusk.
  for(let x=0;x<1130;x+=41){
    const y=157+rand()*27;
    box(far,'#875759',x,y,41,40);
    box(far,'#edac72',x,y,8,40);
    line(far,'#663f44',4,x-1,y,x+42,y);
    for(let j=0;j<4;j++)box(far,'#5a404a',x+11+j*8,y+4,4,7);
  }
  for(let i=0;i<61;i++){
    const x=rand()*1130,y=100+rand()*85;
    if(Math.abs(550-x)<130)continue;
    const col=i%3?'#533f49':'#775058';
    line(far,col,3,x,204,x+3,y+12,x-13,y);
    line(far,col,2,x+3,y+12,x+13,y);
    for(let j=0;j<10;j++)oval(far,col,x+rand()*32-16,y+rand()*7,7+rand()*9,4+rand()*5);
  }
  for(let i=0;i<760;i++)oval(far,'#3f3643',1130*rand(),191+rand()*16,13,rand()*14);
  box(shore,wash(shore,0,190,'#956136','#e2a663','#ad6944','#4a3341'),0,8,1600,185);
  for(let i=0;i<4600;i++){
    const x=rand()*1600,y=rand()*190;
    oval(shore,i%2?'#82393233':'#ffde9536',x,y,rand()*12,rand()*1.8);
    if(y<14)line(shore,'#725235',2,x,y+3,x+rand()*11-4,y-rand()*23);
  }
  // Static construction of the lighter. Waterline at y=170, mast at x=332.
  const boat=sheet(428,190);
  box(boat,'#442331',328,6,9,142);
  box(boat,'#e79c52',335,6,2,135);
  for(let i=0;i<9;i++)box(boat,'#66362a',322,19+i*14,21,3);
  line(boat,'#723f30',2,58,128,332,13,407,110);
  line(boat,'#402531',1,109,126,332,19);
  for(let j=0;j<2;j++)for(let i=0;i<10;i++){
    const x=87+i*23+j*4,y=115+j*17+rand()*4-3;
    boat.save();boat.translate(x,y);boat.rotate(rand()*.55-.26);boat.translate(-x,-y);
    oval(boat,'#5e342e',x,y,13,17,.25);
    oval(boat,j?'#93502f':'#b36634',x+1,y-2,11,15,.25);
    oval(boat,'#efaa58',x+5,y-11,7,3,-.4);
    line(boat,'#532a23',3,x+3,y-15,x+6,y-18);
    line(boat,'#713b29',1.5,x-6,y+6,x-4,y-5,x+3,y-14);
    line(boat,'#dc884b',1,x+3,y-13,x+5,y-3,x+3,y+9);
    boat.restore();
  }
  shape(boat,wash(boat,108,171,'#ac5b31','#66372d','#321e29'),
    'M8 86 Q29 128 74 130 Q300 138 416 103 Q410 144 362 171 L54 171 Q13 152 8 86');
  for(let j=0;j<4;j++){
    boat.beginPath();boat.moveTo(19+j*6,114+j*12);
    boat.quadraticCurveTo(57,163+j*5,404-7*j,118+j*12);
    boat.strokeStyle='#28192a99';boat.lineWidth=2;boat.stroke();
  }
  shape(boat,'#ffc073','M8 86 Q29 128 74 130 Q300 138 416 103 L416 109 Q298 142 73 134 Q30 132 8 86');
  for(let i=0;i<11;i++)box(boat,'#371e24',64+i*29,128-13*(i/10)**2,6,26);
  for(let j=0;j<4;j++)box(boat,'#c79051',326,7+3*j,14,2);
  for(let x=68;x<=296;x+=76){
    line(boat,'#38232c',2,x,134,x+19,96,x+42,133);
    line(boat,'#efa457',.8,x+1,134,x+20,96,x+43,133);
  }
  // The stance foot stays fixed on the path. Swing has a separate toe lift.
  // Solve a two-link leg to that ankle, keeping the knee forward.
  const speed=50;
  function walker(c,t,i,x,y,mx,my){
    const ph=t*.9+i*.36;
    const rise=1.65*cos(2*tau*ph);
    const hip=-47+rise, neck=hip-33;
    const cloth=['#e1b876','#b55636','#f2d399'][i];
    const dark=['#815036','#6c2b27','#9e6645'][i];
    c.save();c.translate(x,y);
    oval(c,'#5228367a',-31,-1,61,3,.04);
    function leg(q,lit){
      const a=q%1, u=Math.max(0,(a-.6)/.4);
      const fx=(.3-a+u*u*(3-2*u))*speed/.9;
      const fy=-4-9*sin(PI*u);
      const h=fy-hip, k=Math.sqrt(Math.max(0,24*24/(fx*fx+h*h)-.25));
      const kx=fx/2+h*k,ky=hip+h/2-fx*k;
      line(c,'#482333',10,0,hip,kx,ky,fx,fy);
      line(c,lit?'#ae5737':'#7e3a2a',7,1,hip,kx+1,ky,fx+1,fy);
      line(c,'#542831',5,fx-2,fy+1,fx+9,fy+1+2*sin(PI*u));
      if(lit)line(c,'#ffb865',1.6,kx+4,ky,fx+4,fy-2);
    }
    leg(ph+.5,false);leg(ph,true);
    c.translate(0,hip);
    shape(c,dark,'M-15 16 L-10 -5 L8 -31 Q17 -43 29 -31 L12 2 L17 14 Q3 20 -15 16');
    shape(c,cloth,'M-11 13 L-6 -6 L11 -31 Q17 -38 26 -30 L12 -3 L15 11 L6 15 L3 3 L1 14 Z');
    shape(c,dark,'M-5 -10 L19 -28 L1 -8 L14 -12 L-6 -5Z');
    line(c,'#4f2730',4,-7,-6,14,-2);
    line(c,'#efb275',1,-7,-7,13,-4);
    line(c,'#773728',6,21,-26,22,-10,12,-8);
    line(c,'#79352a',10,21,-31,30,-42);
    oval(c,'#a34d30',33,-42,7.8,10,.35);
    shape(c,'#e18c53','M39 -45 L42 -39 L40 -39 L37 -33 L34 -33 L37 -42Z');
    shape(c,'#38202a','M24 -37 Q19 -48 28 -53 Q40 -57 43 -45 L35 -46 L31 -41 L29 -43 L29 -38Z');
    line(c,'#ffca76',1.6,29,-53,37,-52,42,-47);
    line(c,'#3b2230',1.7,36,-43,39,-43);
    line(c,'#592637',1.1,36,-37,39,-37);
    line(c,'#ffd993',1,5,10,14,7);
    line(c,'#7c4036',1,8,-4,11,9);
    // Shoulder loop and a braced hand on the line behind the shoulder.
    line(c,'#563128',4,12,-35,25,-25,23,-20);
    line(c,'#f4cd87',2,12,-35,25,-25,23,-20);
    // Place the grip on the same quadratic as the towline. Compute it
    // from the shoulder end so it follows the pitch and bob of the mast.
    const dx=mx-x-14,dy=my-y-neck+2;
    const u=24/Math.hypot(dx,dy), sag=10+sin(t*4+i);
    const grip=14+u*dx, hand=-35+u*dy+2*u*(1-u)*sag;
    line(c,'#66302c',9,16,-28,2,-21,grip,hand);
    line(c,'#bb6441',6,16,-29,2,-22,grip,hand);
    line(c,dark,14,16,-29,10,-24);
    line(c,cloth,9,16,-31,10,-26);
    oval(c,'#e2995c',grip,hand,4,5);
    line(c,'#6d3429',1.4,grip-2,hand,grip+1,hand-1);
    c.restore();
    return [x+14,y+neck-2];
  }
  const river=wash(far,195,375,'#af7662','#e19d67','#987266','#405767','#243949');
  const shade=sheet(480,270);
  const corners=shade.createRadialGradient(250,140,75,242,139,274);
  corners.addColorStop(0,'#270e2300');corners.addColorStop(1,'#1c112580');
  box(shade,corners,0,0,480,270);
  const waves=Array.from({length:580},()=>[rand()*1200,rand(),rand()*tau]);
  return (c,t)=>{
    const a=Math.min(1,Math.max(0,(t-.85)/5.9));
    const r=a*a*(3-2*a), zoom=2.38-1.38*r;
    c.save();
    c.translate(480,270);c.scale(zoom,zoom);
    c.translate(-699+219*r-110*r*(1-r),-368+98*r);
    c.lineCap='round';c.lineJoin='round';
    c.drawImage(far.canvas,-t*10,0);
    box(c,river,0,205,960,170);
    const bx=95-4*t,by=136+1.3*sin(t*2.2);
    oval(c,'#4928359c',bx+216,by+177,197,19);
    c.save();
    c.globalAlpha=.27;
    for(let j=0;j<23;j++){
      const off=sin(4*t-j*.79)*(3+j*.83);
      c.drawImage(boat.canvas,0,167-j*4,428,4,bx+off,by+170+1.86*j,428,2);
    }
    c.restore();
    for(const [start,z,phase] of waves){
      const x=(start+1200-t*(16+z*45))%1200-120;
      const y=207+z*151+2*sin(phase+3*t);
      const glint=Math.abs(x-(550-t*10))<32+z*88;
      box(c,glint?'#fff3b997':phase>3?'#ffc68461':'#33223e4a',x,y,3+z*(16+13*cos(phase+2*t)),.45+z*1.2);
    }
    c.save();c.translate(bx,by);
    // Helmsman leans into a steering oar, not a rowing stroke.
    oval(c,'#42232a',54,78,5,7);
    shape(c,'#7c3a2c','M49 84 L57 83 L67 119 L41 121Z');
    line(c,'#e09e5e',3,46,115,51,86,56,85);
    line(c,'#492430',4,54,88,69,98,83,93+3*sin(t*1.8));
    c.save();c.translate(43,134);c.rotate(.045*sin(1.8*t));
    line(c,'#432333',4,-36,45,48,-48);
    line(c,'#eea961',1,-37,43,48,-49);
    line(c,'#4f2f32',9,-36,45,-24,31);c.restore();
    c.drawImage(boat.canvas,0,0);
    for(let i=0;i<22;i++){
      const f=(t*.73+i*.427)%1;
      box(c,'#ffda949c',365-79*f-6*i,171+f*11+sin(i+t*4),24*(1-f),1.3);
    }
    c.restore();
    c.drawImage(shore.canvas,-speed*t,353);
    for(let i=0;i<3;i++){
      const x=823-i*132,y=395+i*22;
      const mx=bx+332,my=by+9+i*3;
      const [sx,sy]=walker(c,t,i,x,y,mx,my);
      c.beginPath();c.moveTo(mx,my);
      c.quadraticCurveTo((mx+sx)/2,(my+sy)/2+10+sin(t*4+i),sx,sy);
      c.lineWidth=3;c.strokeStyle='#472536';c.stroke();
      c.lineWidth=1.25;c.strokeStyle='#ffd17c';c.stroke();
    }
    c.restore();
    c.drawImage(shade.canvas,0,0,960,540);
  };
}
