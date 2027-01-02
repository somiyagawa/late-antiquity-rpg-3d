// A tracking shot past the tower tombs. Cache the stone courses and the
// limestone ridges separately so they pass the lens at different speeds.
function valleyOfTombs(){
  const {sin,cos,PI}=Math, tau=2*PI;
  let seed=103;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;return el.getContext('2d');
  }
  function fill(c,col,d){
    c.fillStyle=col;c.fill(new Path2D(d));
  }
  function oval(c,col,x,y,w,h,a=0){
    c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=col;c.fill();
  }
  function line(c,col,w,...points){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function wash(c,y,end,...colors){
    const g=c.createLinearGradient(0,y,0,end);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function ridge(c,col,light,peaks){
    for(let i=2;i<peaks.length;i+=2){
      const x=peaks[i-2],y=peaks[i-1],w=peaks[i]-x,h=peaks[i+1]-y;
      for(let j=0;j<8;j++){
        const l=x+w*j/8, r=l+w/8;
        const top=k=>y+h*k/8+sin(k*32+x)*5*sin(k*PI/8);
        const a=top(j), b=top(j+1);
        fill(c,col,'M'+l+' '+a+' L'+(r+1)+' '+b+'V540H'+l+'Z');
        if(h>0&&random()>.34)fill(c,light,'M'+l+' '+a+' L'+r+' '+b+'l'+(-random()*75)+' '+(6+random()*32)+'Z');
      }
    }
  }
  const sky=layer(1012,360), stone=layer(1110,410), earth=layer(1260,154);
  sky.fillStyle=wash(sky,0,330,'#284766','#789498','#e5b37f','#ffc880');sky.fillRect(0,0,1012,360);
  for(let i=0;i<92;i++)oval(sky,'#ffddac23',random()*1012,random()*201,random()*112,random()*4.5,-.065);
  const glow=sky.createRadialGradient(838,199,19,838,199,211);
  glow.addColorStop(0,'#fff8c1');glow.addColorStop(.25,'#ffd77d8e');glow.addColorStop(1,'#ffa56000');
  sky.fillStyle=glow;sky.fillRect(610,0,402,355);
  oval(sky,'#fffde0',838,199,27,27);
  ridge(sky,'#b78172','#ffd29548',[0,190,150,156,248,225,337,202,498,257,600,215,742,277,885,252,1012,178]);
  ridge(sky,'#915e5b','#efb28450',[0,172,135,215,199,197,345,270,516,280,641,244,766,303,928,276,1012,259]);
  // Elahbel, Gawlikowski fig. 133. Courses are illustrative, not a survey.
  function tower(x,y,s,veil){
    const c=stone;c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='#e7af71';c.fillRect(0,-249,93,249);
    for(let i=0;i<21;i++){
      const v=-249+12*i;
      for(let u=0;u<93;){
        const w=Math.min(93-u,15+random()*27);
        c.fillStyle=random()<.5?'#fff3b837':'#79483b28';c.fillRect(u,v,w,12);
        line(c,'#6c3c334c',.8,u,v+12,u+w,v+12,u+w,v);u+=w;
      }
    }
    fill(c,'#724745','M0 -249L-45 -234V-2L0 0Z');
    for(let j=0;j<20;j++)line(c,'#482d3936',1,-45,-233+j*11.6,0,-248+j*12.4);
    fill(c,'#693d38','M-49 -232L0 -251H97V-244H0L-49 -227Z');
    c.fillStyle='#f7ce8d';c.fillRect(-1,-253,99,6);
    for(let i=0;i<4;i++){
      const v=-75+i*10;
      c.fillStyle='#d79a62';c.fillRect(-i*4,v,93+i*8,-v);
      c.fillStyle='#fed496';c.fillRect(-i*4,v,93+i*8,2);
      c.fillStyle='#613b3e';c.fillRect(-46-i*4,v,46,-v);
    }
    for(let j=0;j<4;j++)line(c,'#7e4a394b',1,-12,-40+j*11,105,-40+j*11);
    for(const [u,v] of [[45,-222],[45,-201],[19,-180],[70,-163],[20,-144],[70,-106],[20,-92]]){
      c.fillStyle='#623935';c.fillRect(u,v,3,7);
    }
    fill(c,'#ffe2a1','M32 -151V-162A14 14 0 0 1 60 -162V-151Z');
    fill(c,'#492d33','M34 -150V-162A12 12 0 0 1 58 -162V-150Z');
    c.fillStyle='#916256';c.fillRect(37,-157,19,7);
    oval(c,'#dca16c',44,-162,3.5,5);oval(c,'#f4c08a',48,-158,7,3);
    c.fillStyle='#834b3a';c.fillRect(29,-150,34,6);
    c.fillStyle='#fdd490';c.fillRect(29,-151,34,3);
    c.fillRect(31,-42,31,42);c.fillStyle='#381f26';c.fillRect(35,-39,23,39);
    c.fillStyle='#885043';c.fillRect(35,-39,4,39);
    for(let j=0;j<3;j++)line(c,'#e7b47d',2,31-j*3,j*2,62+j*3,j*2);
    fill(c,veil,'M-46 -230L0 -250H93V-75L105 -45V0H-58V-45L-46 -75Z');
    c.restore();
  }
  ridge(stone,'#77494c','#e28e674a',[0,198,82,246,190,251,280,302,490,318,732,343,920,305,1110,289]);
  tower(190,267,.42,'#eaa47744');tower(330,319,.32,'#eda57661');
  tower(432,327,.19,'#edac7869');tower(1025,309,.38,'#e5a16f52');
  ridge(stone,'#945049','#ffa5672e',[0,282,90,271,184,264,237,268,319,319,446,326,635,350,910,344,1020,305,1110,300]);
  ridge(stone,'#a95d49','#ffc87b66',[0,272,125,299,210,323,407,346,577,320,719,351,900,333,1110,311]);
  tower(684,344,1.13,'#ffce810c');
  fill(stone,'#653940','M616 341L806 345L562 375L299 371Z');
  ridge(stone,'#c57d50','#e9a15c6e',[0,329,161,344,448,381,741,349,952,365,1110,337]);
  for(let i=0;i<2400;i++){
    stone.fillStyle=i%2?'#ffecb52e':'#49283b2e';stone.fillRect(random()*1110,369+random()*40,random()*11,1.5);
  }
  earth.fillStyle=wash(earth,0,154,'#d68b54','#ffc774','#ae6246','#59333a','#251e2a');
  earth.fillRect(0,0,1260,154);
  for(let i=0;i<1900;i++){
    const y=random()*150;
    oval(earth,i%2?'#6e353137':'#ffeaad44',random()*1260,y,random()*7+y*.038,.45+y*.008);
  }
  const scree=layer(1710,96);
  for(let i=0;i<190;i++){
    const x=i*9,y=66+19*sin(i*.14)+9*cos(i*.3)+random()*13;
    const h=3+random()**4*31, w=h*(1+random()*2);
    scree.save();scree.translate(x,y);scree.scale(w,h);
    fill(scree,'#39232f','M-1 1L-.45 -.82L.2 -1L.64 -.44L1 1V12H-1Z');
    fill(scree,'#975347','M-.45 -.82L.2 -1L.64 -.44L.11 -.86Z');
    fill(scree,'#552e36','M.11 -.86L.64 -.44L1 1Z');
    scree.restore();
  }
  // Break up flat colour with stable, extremely thin flecks of light and shadow.
  for(const c of [sky,stone]){
    c.globalCompositeOperation='source-atop';
    for(let j=0;j<16000;j++){
      c.fillStyle=j%2?'#712e3c15':'#fff0ce1a';
      c.fillRect(random()*c.canvas.width,random()*c.canvas.height,1+random()*2,1.4);
    }
  }
  // During stance the foot travels backwards at exactly the road speed.
  // The hind foot leads the forefoot on the same side by a short interval.
  function step(phase,length,lift){
    const q=phase%1, u=Math.max(0,(q-.62)/.38);
    return [length*(.31-q+u*u*(3-2*u)),lift*sin(PI*u)**2];
  }
  function camel(c,x,t,i){
    const q=t/1.32+.37*i, bob=1.7*sin(2*tau*q), nod=2.4*sin(tau*q-.7);
    const ink='#3b252a', lit=['#915138','#774638','#9b5737'][i];
    c.save();c.translate(x,435);
    oval(c,'#57253867',-48,2,98,4,-.021);
    for(const far of [1,0]){
      const tone=far?'#341f29':'#58322c';
      for(const front of [0,1]){
        const [d,h]=step(q+far*.5+(front?0:.12),86,10);
        const root=front?30:-29, foot=root+d, knee=root+d*.4+(front?2:-5)+(front?1:-1)*h*.56;
        line(c,tone,5,root,-61+bob,knee,-30-h*.45,foot,-6-h,foot+1,-2-h);
        line(c,tone,8,root,-59+bob,knee,-34-h*.45);
        oval(c,tone,foot+3,-2.1-h,5.3,2.35);
        oval(c,tone,knee,-30-h*.45,3,4);
        oval(c,tone,root+d*.1,-53+bob,8,13,-d*.012);
      }
      if(far){
        c.save();c.translate(0,bob);
        fill(c,ink,'M-38 -63Q-40 -80 -23 -82C-8 -87 -10 -108 4 -106C17 -104 15 -82 32 -81Q48 -77 38 -59C30 -46 -12 -43 -31 -51Z');
        fill(c,lit,'M-37 -68Q-37 -80 -23 -82C-8 -87 -10 -108 4 -106C17 -104 15 -82 32 -81Q46 -77 38 -66Q21 -73 7 -64T-37 -68Z');
        line(c,ink,3,-34,-73,-42,-61,-46,-42+nod);
        oval(c,ink,-46,-41+nod,2.8,6,.28);
        c.save();c.translate(29,-70);c.rotate(nod*.02);
        fill(c,ink,'M-4 -9C8 -15 14 -1 21 -5C31 -11 26 -45 40 -50L46 -45C39 -35 45 -5 29 5Q13 16 0 12Z');
        fill(c,lit,'M0 -10Q10 -12 19 -6C31 -8 27 -46 41 -50L44 -46C34 -36 39 -6 24 -1Q12 4 0 -10Z');
        fill(c,'#62362c','M39 -46L36 -56L42 -52Q49 -57 55 -51L65 -47Q69 -39 60 -39L43 -40Z');
        line(c,'#ffca80',1.6,41,-52,49,-54,63,-47);
        oval(c,'#190f1a',47,-49,1.7,1.7);
        line(c,'#df9a63',1.4,58,-49,56,-40,40,-47);
        c.restore();
        // Cloth and lashings swing less than the feet.
        c.save();c.rotate(.036*cos(tau*q));
        fill(c,i===1?'#264047':'#822d27','M-27 -87L19 -92L27 -58L-24 -54Z');
        line(c,'#e8a756',2,-24,-58,25,-62);
        for(let j=0;j<2;j++){
          const l=-23+j*23;
          c.fillStyle=j?'#bc7940':'#d39a55';c.beginPath();c.roundRect(l,-93,21,26,4);c.fill();
          c.fillStyle='#58293752';c.fillRect(l,-73,21,6);
          line(c,'#6f3930',2,l+4,-93,l+6,-67);
          line(c,'#6f3930',2,l+17,-93,l+16,-67);
          line(c,'#ffda86',1.5,l,-92,l+20,-92);
        }
        c.restore();c.restore();
      }
    }
    c.restore();
    return [x+29+56*cos(nod*.02)+41*sin(nod*.02),
      365+bob+56*sin(nod*.02)-41*cos(nod*.02)];
  }
  function guide(c,x,t){
    const q=t/.98, angle=tau*q, bob=1.1*sin(2*angle);
    c.save();c.translate(x,435);
    oval(c,'#53253666',-31,2,46,3);
    for(const side of [0,.5]){
      const [d,h]=step(q+side,86*.98/1.32,7);
      line(c,'#392331',5,0,-38+bob,d*.55+h,-20-h*.45,d,-3-h,d+5,-2-h);
    }
    c.translate(0,bob);
    fill(c,'#4d2831','M0 -69L-7 -60L-9 -39L-16 -21Q-3 -16 13 -22L8 -40L10 -59Z');
    line(c,'#b15d34',3,9,-57,6,-42,12,-23);
    line(c,'#e3a361',2,-9,-42,7,-43);
    const wrist=-8+5*sin(angle);
    line(c,'#412531',5,0,-57,-8,-44,wrist,-38);
    oval(c,'#593028',4,-69,6,9);
    fill(c,'#efbe74','M-1 -64L-6 -74Q-2 -82 9 -77L12 -71L1 -70L-6 -57L-9 -59Z');
    line(c,'#99503f',2,-5,-71,10,-74);
    c.restore();return [x+wrist,397+bob];
  }
  return function draw(c,t,p){
    const slide=286*p, lead=300+86*t/1.32-slide;
    c.lineCap='round';c.lineJoin='round';
    c.drawImage(sky.canvas,-50*p,0);
    c.drawImage(stone.canvas,-148*p,0);
    c.drawImage(earth.canvas,-slide,386);
    let hand=guide(c,lead+147,t);
    for(let i=0;i<3;i++){
      const x=lead-i*180, [u,v]=camel(c,x,t,i);
      c.beginPath();c.moveTo(u,v);c.quadraticCurveTo((hand[0]+u)/2,hand[1]+19+sin(3*t+i)*3,...hand);
      c.lineWidth=1.5;c.strokeStyle='#59342a';c.stroke();hand=[x-24,351+1.7*sin(2*tau*(t/1.32+.37*i))];
      for(let j=0;j<11;j++){
        const a=(.11*j+.75*t+.3*i)%1;
        c.globalAlpha=.16*sin(a*PI);
        oval(c,'#ffda92',x-29-80*a,432-a*(8+j*2),7+21*a,2+a*6);
      }
      c.globalAlpha=1;
    }
    // A closer scree slope frames the caravan without obscuring the feet.
    c.drawImage(scree.canvas,-732*p,444);
  };
}
