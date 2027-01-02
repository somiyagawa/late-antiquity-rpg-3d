// Dendera, from the entrance screen to the central bay. Geometry is local
// to the film. Build three painted surfaces only when a shot is requested.
function denderaPronaos(){
  const tau=2*Math.PI, ink='#182931', gold='#f0c782', blue='#246478';
  let seed=73;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function tile(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;
    const c=el.getContext('2d');c.translate(w/2,0);
    return c;
  }
  function paint(c,d,color,border=ink,width=1.5){
    const path=new Path2D(d);
    if(color){c.fillStyle=color;c.fill(path);}
    if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke(path);}
  }
  function block(c,x,y,w,h,color){
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  function wash(c,x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function oval(c,x,y,w,h,col){
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=col;c.fill();
  }
  function pair(c,half){
    c.save();half();c.scale(-1,1);half();c.restore();
  }
  function fleck(c,n){
    const {width:w,height:h}=c.canvas;
    c.save();c.globalCompositeOperation='source-atop';
    for(let i=0;i<n;i++)block(c,rand()*w-w/2,rand()*h,rand()*3,rand()*2,rand()>.5?'#ffe9a435':'#1b122329');
    c.restore();
  }
  function frieze(c,x,y,w,h){
    block(c,x,y,w,h,ink);
    for(let i=0;i<w-6;i+=11)block(c,x+i+1,y+2,9,h-4,[blue,gold,'#9f412e',gold][(i/11)%4]);
  }
  // Sistrum-shaped capital. A naos rises above the striped wig.
  const a=tile(360,760);
  block(a,-110,275,220,490,'#d29c59');
  for(let y=286;y<760;y+=155){
    frieze(a,-110,y,220,13);
    for(let i=-3;i<=3;i++){
      a.save();a.translate(i*32,y+16);
      paint(a,'M-13 135V14A13 13 0 0 1 13 14V135Z','#d7ad71','#664830');
      for(let j=0;j<4;j++){
        a.translate(0,29);
        paint(a,'M0 0Q-19 -18 0 -23Q19 -18 0 0','#387476');
        paint(a,'M-9 -14L0 -3L9 -14M0 -21V-2',null,gold);
      }
      a.restore();
    }
  }
  block(a,-110,275,220,490,wash(a,-110,0,110,0,'#231a1b50','#ffdd7c41','#4c282156','#181523d9'));
  block(a,-166,0,332,92,'#bb8248');
  pair(a,()=>{
    for(let x=50;x<160;x+=28){
      block(a,x,0,23,87,'#744226');
      block(a,x+2,0,18,83,'#e5b877');
      block(a,x+6,1,11,78,blue);
    }
    paint(a,'M120 91Q171 134 148 242L167 308Q117 340 51 311L0 290V76Z','#382632');
    paint(a,'M49 91Q121 63 134 127L143 249Q143 291 165 305Q94 327 51 294Z',blue);
    for(let i=0;i<7;i++)paint(a,'M'+(51+9*i)+' 96Q'+(65+i*11)+' 158 '+(70+i*11)+' 247l'+(3+i)+' 51',null,'#e2bb78',3);
    // Projecting bovine ears.
    paint(a,'M61 151Q102 116 163 137Q142 192 79 183Z','#f2c17b');
    paint(a,'M85 157Q110 135 150 141Q121 173 85 174Z','#975040');
    paint(a,'M93 163Q114 147 133 149L101 166Z','#632d26');
  });
  block(a,-49,0,98,91,ink);
  block(a,-40,0,80,83,'#864128');
  block(a,-33,0,66,78,ink);
  frieze(a,-160,0,320,10);
  paint(a,'M-10 73Q-2 52 -13 39Q-16 16 0 19Q15 19 10 40Q1 57 14 73Z',gold);
  oval(a,0,21,9,9,'#c24524');
  for(let j=0;j<4;j++)block(a,-6,35+j*6,12,3,blue);
  paint(a,'M-89 137Q-98 77 0 79Q98 77 89 137L74 222Q65 257 20 281Q0 289 -20 281Q-65 257 -74 222Z',
    wash(a,-88,147,80,207,'#f2be74','#ffe1a0','#da965c','#794132'),'#713b2b',3);
  pair(a,()=>{
    paint(a,'M0 96Q61 100 94 143L99 111Q76 70 0 70',ink,null);
    for(let i=0;i<4;i++)paint(a,'M0 '+(74+6*i)+'Q65 '+(74+6*i)+' 93 '+(111+8*i),null,i%2?gold:blue,4);
    paint(a,'M9 159Q34 132 80 148L91 144L80 153Q40 144 9 159',ink,null);
    paint(a,'M15 174Q37 150 65 165L86 160L63 171Q37 188 15 174Z','#ffe6b2',ink,3);
    oval(a,41,170,8,8,ink);oval(a,38,168,2,2,'#fff0c3');
    paint(a,'M21 175Q56 187 78 168L53 200Z','#7a371d35',null);
    paint(a,'M8 162L18 210Q20 221 2 216',null,'#87452b',2);
    oval(a,11,214,5,2,'#603425');
  });
  paint(a,'M-4 165L-12 207Q-8 214 3 208Z','#ffdc8c',null);
  paint(a,'M-32 232L-8 228L0 230L8 228L32 232Q0 257 -32 232','#ab4b32','#743424');
  paint(a,'M-30 232Q0 238 30 232',null,'#512127',2);
  paint(a,'M-16 252Q0 256 17 252',null,'#9f5a34',2);
  a.globalCompositeOperation='source-atop';
  block(a,-180,0,360,365,wash(a,-85,60,74,258,'#291e2b8c','#fffac00a','#331b267c'));
  fleck(a,6300);

  // A band of spread wings along the axis. Each feather is fixed in
  // the stone. The changing angle of view, not the relief, supplies motion.
  const b=tile(780,888);
  block(b,-390,0,780,888,'#a97945');
  block(b,-318,0,636,888,'#154c61');
  pair(b,()=>{
    friezeSide(244);friezeSide(317);
    function friezeSide(x){
      b.save();b.translate(x,0);b.rotate(Math.PI/2);frieze(b,0,0,888,13);b.restore();
    }
    for(let y=0;y<888;y+=18)for(let x=253;x<307;x+=18){
      b.save();b.translate(x,y+8);
      for(let k=0;k<5;k++){block(b,-.75,0,1.5,7,gold);b.rotate(tau/5)}
      b.restore();
    }
    for(let y=0;y<888;y+=74){
      paint(b,'M335 '+y+'l18 60l18 -60l-18 33Z',blue);
    }
  });
  for(let i=0;i<6;i++){
    b.save();b.translate(0,148*i+74);
    block(b,-231,-74,462,148,'#cb9f68');
    frieze(b,-231,-74,462,12);
    pair(b,()=>{
      const bend=i%2?33:21;
      for(let j=17;j>=0;j--){
        const x=j*10+25,y=-18-bend*j/18;
        paint(b,'M'+x+' '+y+'l11 -2l18 81q-4 6 -12 4Z',j%3?ink:blue,'#ddb476',1.4);
      }
      for(let j=0;j<18;j++){
        const x=j*10+25,y=-18-bend*j/18;
        paint(b,'M'+(x+12)+' '+(y+27)+'l8 32',null,'#d2ac7188',1);
      }
      b.scale(1,i%2?1:.72);
      paint(b,'M13 -25Q63 -7 218 -54L207 -16Q91 14 15 4Z',blue,gold,3);
      paint(b,'M17 -15Q75 -1 214 -42',null,'#bc5535',6);
      for(let k=1;k<=15;k++)oval(b,k*12+17,-6-k*k*.077,3,3,gold);
    });
    if(i%2){
      paint(b,'M-13 9L-24 63H24L13 9Z',blue);
      paint(b,'M-7 -31Q-28 -48 -47 -27L-27 -28Q-3 -15 -23 -5Q-23 34 0 37Q26 29 22 -8L5 -19L7 -34Z',gold);
      oval(b,-26,-35,3,3,ink);
      paint(b,'M-45 -28L-37 -28L-46 -22Z',ink);
      pair(b,()=>{
        paint(b,'M12 20L27 44L37 45M10 39L14 60',null,ink,2);
        oval(b,33,46,6,6,ink);oval(b,33,46,4,4,gold);
      });
    }else{
      paint(b,'M-24 -12Q-36 -45 -8 -45L-31 -46Q-35 -57 -9 -56Q11 -58 12 -39Q47 -30 15 11C0 33 33 32 28 51Q21 65 -24 46Q20 54 6 39Q-22 21 -24 -12Z','#b0542d');
      oval(b,-12,-51,2,2,ink);
      paint(b,'M-12 -7L-7 13Q0 33 16 40Q1 23 9 8L13 -12Z',gold);
      for(let j=0;j<4;j++)block(b,-6,6+j*4,12,1,ink);
    }
    oval(b,0,-17,17,17,ink);oval(b,0,-17,14,14,'#d75a26');
    b.restore();
  }
  fleck(b,13000);
  const roof=tile(1210,790);
  block(roof,-605,0,1210,790,'#754b33');
  for(let i=-2;i<=2;i++){
    roof.save();roof.translate(i*328,0);roof.drawImage(b.canvas,-164,0,328,790);roof.restore();
  }
  block(roof,-605,0,1210,790,'#18253290');

  function pillar(c,x,y,s,angle){
    c.save();c.translate(x,y);c.transform(s,0,angle*s,s,0,0);
    c.fillStyle='#392427';c.fillRect(-165,-52,330,69);
    c.drawImage(a.canvas,-180,0);
    c.restore();
  }
  const distance=tile(1152,540);
  distance.translate(-576,0);
  distance.drawImage(roof.canvas,-20,-143);
  for(let i=-1;i<5;i++)pillar(distance,i*286+63,62,.56,(1-i)*.06);
  block(distance,0,0,1152,540,'#19182b86');
  function hall(c,t){
    const r=t/4.6;
    c.drawImage(distance.canvas,-80+44*r,0);
    for(let i=-1;i<3;i++)pillar(c,i*480+142+95*r,9+94*r,.99,(.7-i)*.09);
    block(c,0,0,960,540,wash(c,0,0,940,0,'#cd8b4b60','#241d275e','#071925ab'));
    pillar(c,373+206*r,-117+125*r,1.7,-.06);
  }
  function above(c,t){
    const r=(t-4.5)/4.5;
    c.drawImage(roof.canvas,-121,-110);
    c.save();c.translate(480,270);c.rotate(.095-.12*r);
    c.scale(1.09-.12*r,1.09-.12*r);
    c.drawImage(b.canvas,-390,-314-214*r);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      for(let j=-1;j<=1;j++){
        c.save();c.translate(252,j*425+104-254*r);
        c.rotate(-Math.PI/2);pillar(c,0,0,.91,j*.24);
        c.restore();
      }
      c.restore();
    }
    c.restore();
  }
  const vignette=a.createRadialGradient(490,228,110,480,260,565);
  vignette.addColorStop(0,'#120e1900');vignette.addColorStop(1,'#050c1ad9');
  // Keep the full-frame lighting gradients out of the animation loop.
  const light=tile(525,270);
  light.translate(-262.5,0);light.scale(.5,.5);
  for(let i=0;i<4;i++){
    const x=40+i*91;
    block(light,0,0,1050,540,wash(light,x,0,x+143,-100,'#ffde8b00','#ffdf9715','#ffe29700'));
  }
  const shades=[tile(480,270),tile(480,270)];
  shades.forEach((d,i)=>{
    d.translate(-240,0);d.scale(.5,.5);
    block(d,0,0,960,540,i?wash(d,0,80,960,205,'#0e1e2fcc','#3325383a','#ffca6a1a','#091827b9'):wash(d,160,80,760,360,'#ffcc7255','#ffdea100','#0d162675'));
    block(d,0,0,960,540,vignette);
  });
  return (c,t)=>{
    if(t<4.5)hall(c,t);else above(c,t);
    c.drawImage(light.canvas,-36+21*Math.sin(.54*t),0,1050,540);
    c.save();
    for(let i=1;i<85;i++){
      const x=(i*131+11*Math.sin(i+t*.7)+947)%960,y=(i*83+t*(2+i%8))%540;
      c.globalAlpha=.55*Math.sin(t*.53+i)**2;
      oval(c,x,y,.45+i%4*.39,.45+i%4*.39,'#ffda93');
    }
    c.restore();
    c.drawImage(shades[t<4.5?0:1].canvas,0,0,960,540);
    const dip=Math.max(0,1-Math.abs(t-4.5)/.27);
    if(dip){c.save();c.globalAlpha=dip;block(c,0,0,960,540,ink);c.restore();}
  };
}
