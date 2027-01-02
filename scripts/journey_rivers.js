// The far bank is a fixed painting, generated once per shot. The camera, water,
// oars, rigging, birds and near bank move independently in screen space.
function riverScene(place) {
  const sea=place==='alexandria', nile=place==='memphis';
  const {sin,cos,PI}=Math, W=1200, H=348, sun=sea?359:nile?818:702;
  const back=document.createElement('canvas');
  back.width=W; back.height=H;
  const g=back.getContext('2d');
  let seed=13;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  function poly(c,color,...pts){
    c.fillStyle=color; c.beginPath(); c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.fill();
  }
  function stroke(c,color,width,...pts){
    c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.stroke();
  }
  function oval(c,color,x,y,w,h,r=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,r,0,PI*2);c.fill();
  }
  function grad(c,y,z,...colors){
    const v=c.createLinearGradient(0,y,0,z);
    colors.forEach((color,i)=>v.addColorStop(i/(colors.length-1),color));
    return v;
  }
  function glow(c,x,y,r,light,edge){
    const v=c.createRadialGradient(x,y,0,x,y,r);
    v.addColorStop(0,light);v.addColorStop(1,edge);
    c.fillStyle=v;c.fillRect(x-r,y-r,2*r,2*r);
  }
  function palm(c,x,y,h,ink,lean,t=0){
    const X=x+h*lean, Y=y-h;
    poly(c,ink,x-h*.033,y,X-1,Y,X+h*.023,Y,x+h*.034,y);
    for(let i=0;i<15;i++){
      const side=i%2?1:-1, u=i/14;
      const dx=h*side*(.13+.27*sin(u*PI)), dy=h*(.85*u-.26);
      c.save();c.translate(X,Y);c.rotate(.035*sin(t*1.4+i*.73));
      const count=h>200?27:10;
      c.beginPath();c.moveTo(0,0);
      c.quadraticCurveTo(dx*.48,-h*(.21-u*.11),dx,dy);
      c.lineWidth=h*.011;c.strokeStyle=ink;c.stroke();
      c.beginPath();
      for(let k=1;k<=count;k++){
        const q=k/count, a=dx*q, b=dy*q*q-h*(.42-u*.22)*q*(1-q);
        const length=h*(.018+.095*sin(q*PI))*(1+.17*sin(k*13+i*3));
        c.moveTo(a,b);c.quadraticCurveTo(a+side*length*.32,b+length*.35,a+side*length*.45,b+length);
        c.lineTo(a-dx/count*1.8,b-h*.007);
      }
      c.fillStyle=ink;c.fill();
      c.restore();
    }
  }
  // Keep the close palm off the per-frame path.
  const near=document.createElement('canvas');
  if(!sea){
    near.width=500;near.height=700;
    palm(near.getContext('2d'),307,690,459,'#162425',-.14);
  }
  const sky=sea?['#194967','#5c9baf','#bed4cb','#ffe0a4']:nile?
    ['#3a6874','#98b2a7','#f2c78d','#fff1be']:['#27314d','#955768','#ef8857','#ffdf93'];
  g.fillStyle=grad(g,0,H,...sky);g.fillRect(0,0,W,H);
  const sy=sea?170:nile?158:252;
  glow(g,sun,sy,255,'#fff2b999','#ffcf6800');
  glow(g,sun,sy,80,'#fff8cacc','#ffc36800');
  oval(g,'#fffad8',sun,sy,sea?19:32,sea?19:32);
  for(let i=0;i<85;i++){
    const x=rnd()*W,y=53+rnd()*225,w=22+rnd()*136;
    oval(g,'#ffebbe28',x,y,w,1+4*rnd(),-.038);
    oval(g,'#ffe9bd24',x+w*.55,y-5,w*.6,2+rnd()*5,-.03);
  }
  // Fine, stable pigment in the sky, never regenerated on individual frames.
  for(let i=0;i<17500;i++){
    g.fillStyle=i%2?'#fffbe312':'#2520300d';g.fillRect(rnd()*W,rnd()*H,1.5,1.5);
  }
  if(nile){
    for(const [x,y,w] of [[635,227,134],[831,202,159],[485,256,92]]){
      poly(g,'#bd906d',x-w,324,x,y,x+w,324);
      poly(g,'#936964',x-w,324,x,y,x-24,324);
    }
    glow(g,763,299,254,'#fdeaab99','#ffe8a100');
  }
  for(let i=0;i<110;i++){
    const x=rnd()*W, h=6+27*rnd(),y=H-19-h-8*sin(x/54);
    g.fillStyle=sea?'#819697':nile?'#b48a66':'#ac6855';
    g.fillRect(x,y,8+rnd()*38,H-y);
    if(!sea&&rnd()<.27)palm(g,x,H-15,54+rnd()*20,g.fillStyle,-.12+rnd()*.27);
    if(sea&&i%5===0)stroke(g,'#675954',1,x,y+20,x-4,y-30);
  }
  if(sea){
    // High light on the right when entering the Great Harbour.
    g.save();g.translate(825,H);
    for(let i=-5;i<11;i++){
      const x=i*26,y=-10-rnd()*12;
      poly(g,'#59636a',x-36,0,x-20,y,x+1,y-4,x+35,0);
      poly(g,'#b89975',x-36,0,x-20,y,x+1,y-4,x-12,y+5);
    }
    function tier(y,h,w,bevel,rows){
      const top=y-h;
      poly(g,'#fce7b4',-w,y,-w+bevel,top,w-bevel,top,w,y);
      poly(g,'#ac8970',w*.3,y,w*.3-bevel/2,top,w-bevel,top,w,y);
      g.fillStyle='#886b58';g.fillRect(-w,top-3,2*w,6);
      g.fillStyle='#fff1c9';g.fillRect(-w-2,top-6,2*w+4,5);
      for(let r=0;r<rows;r++)for(const j of [-.61,-.06,.57]){
        g.fillStyle=j===.57?'#594953':'#896955';
        g.fillRect(j*w-2,top+(r+.45)*h/rows,4,7);
      }
      stroke(g,'#fff6d8',2,-w,y,-w+bevel,top);
    }
    tier(-13,26,65,3,0);tier(-42,131,43,6,6);tier(-178,53,24,1,2);
    for(let i=-2;i<=2;i++)stroke(g,i<1?'#fff5ce':'#a07b65',4,i*7,-236,i*7,-258);
    poly(g,'#987255',-21,-258,0,-272,21,-258);
    oval(g,'#66544c',0,-282,2.2,2.4);
    poly(g,'#66544c',-4,-271,-2,-281,2,-281,4,-271);
    glow(g,-4,-246,32,'#fffdeeb0','#fff3ab00');
    g.restore();
    for(let x=66;x<378;x+=24){
      const y=H-29-rnd()*32;
      g.fillStyle='#766957';g.fillRect(x,y,24,H-y);
      g.fillStyle='#e6b87d';g.fillRect(x,y,14,H-y);
      g.fillStyle='#664540';g.fillRect(x+3,y+5,4,7);
    }
  }else if(nile){
    g.fillStyle='#634442';g.fillRect(295,288,46,60);
    for(const x of [205,327]){
      poly(g,'#a76949',x,345,x+13,239,x+92,239,x+104,345);
      poly(g,'#dc9c60',x+18,345,x+29,239,x+92,239,x+104,345);
      poly(g,'#f6c27e',x+15,246,x+6,234,x+97,234,x+91,246);
      for(const k of [40,75])stroke(g,'#956448',3,x+k,260,x+k,340);
    }
    for(let i=0;i<30;i++)palm(g,rnd()*W,H,26+rnd()*58,i%3?'#4d5741':'#76623f',.3*rnd()-.15);
  }else{
    // Short mud-brick curtains and projecting towers at Veh Ardashir.
    for(let i=0;i<10;i++){
      const x=i*87, y=240+Math.pow((x-330)/52,2);
      g.fillStyle='#7c4546';g.fillRect(x,y+20,88,H-y);
      g.fillStyle='#c36e4d';g.fillRect(x,y+20,88,3);
      for(let j=0;j<8;j++)g.fillRect(x+j*11,y+15,6,6);
      g.fillStyle='#633c41';g.fillRect(x-17,y,34,H-y);
      g.fillStyle='#994d43';g.fillRect(x+6,y,11,H-y);
      g.fillStyle='#e3854b';g.fillRect(x+14,y,4,H-y);
      for(let j=0;j<4;j++)g.fillRect(x-16+j*10,y-6,6,6);
      for(let j=0;j<3;j++)stroke(g,'#402b3c',2,x-10+j*10,y+9,x-10+j*10,y+17);
    }
    glow(g,sun,sy,210,'#ffbb57cd','#fb9b5600');
    for(let i=0;i<25;i++)palm(g,rnd()*W,H,24+rnd()*82,'#4c3540',rnd()*.3-.15);
  }
  g.fillStyle=sea?'#414e54':nile?'#484439':'#432b35';
  g.fillRect(0,H-5,W,6);
  for(let i=0;i<520;i++){
    const x=rnd()*W; oval(g,g.fillStyle,x,H-4,3+9*rnd(),2+rnd()*6);
  }
  const glints=Array.from({length:475},()=>[rnd(),rnd(),rnd()]);
  function boat(c,x,y,s,t,sail){
    const ink=sea?'#3d2f30':nile?'#472f29':'#281e2b';
    c.save();c.translate(x,y+sin(t*1.83)*1.6);c.scale(nile?-s:s,s);c.rotate(sin(t*1.39)*.022);
    // Lateen rigs are not assumed. A transverse yard, with the belly of the
    // cloth and the slack of its foot changing under a gust.
    if(sail){
      stroke(c,ink,5,0,-12,-4,-173);
      stroke(c,ink,1.5,-82,-28,-4,-170,86,-28);
      stroke(c,ink,2,-76,-149,-4,-170,69,-157);
      const uv=(u,v)=>[-75+145*u+sin(v*PI)*(11+3*sin(t*2+u))+v*(11-14*u),
        -147-9*u+v*97+sin(u*PI)*v*(14+4*sin(t*1.6))];
      for(let i=0;i<10;i++){
        const a=i/10,b=a+.1;
        c.fillStyle=grad(c,-157,-34,i%2?'#f8deab':'#ffeec8',i%2?'#e09c59':'#e9b16b','#a45c40');
        c.beginPath();
        for(let j=0;j<=9;j++)c.lineTo(...uv(a,j/9));
        for(let j=9;j>=0;j--)c.lineTo(...uv(b,j/9));
        c.fill();
        stroke(c,'#865133',1.1,...uv(a,0),...uv(a,.25),...uv(a,.5),...uv(a,.75),...uv(a,1));
      }
      for(const v of [.08,.56,.93]){
        c.strokeStyle='#92523aab';c.lineWidth=v===.93?5:1.8;c.beginPath();
        for(let j=0;j<=10;j++)c.lineTo(...uv(j/10,v));c.stroke();
      }
      stroke(c,ink,4,-80,-149,75,-158);
      for(const i of [0,1])stroke(c,ink,1.5,...uv(i,1),i?82:-89,-27);
      poly(c,'#af4730',-4,-171,27,-169+sin(5*t)*3,-4,-162);
      poly(c,ink,-87,-22,-76,-45,-46,-46,-37,-22);
      stroke(c,'#bd7242',3,-80,-45,-47,-46);
      stroke(c,ink,4,-70,-27,-92,5);
      oval(c,ink,-94,6,9,3,-.94);
    }
    // One articulated stroke per cycle. The blade trails through the water
    // on the pull, then lifts forward; hands follow the shaft about its pivot.
    const phase=t*2.55, pull=-sin(phase), reach=cos(phase);
    const dx=sail?44:-11, ax=dx-8*pull;
    const end=dx+42*pull, level=-1+10*reach;
    const hx=dx-13*pull,hy=-30-4*reach;
    poly(c,ink,dx-10,-16,ax-5,-41,ax+6,-42,dx+10,-17);
    oval(c,ink,ax-2,-47,5,6,-.18);
    stroke(c,ink,4,ax-4,-38,ax-13,-31,hx-3,hy);
    stroke(c,ink,4,ax+4,-38,ax+11,-33,hx+4,hy+3);
    stroke(c,'#dfa25d',1.6,ax+3,-42,dx+8,-23);
    c.fillStyle=grad(c,-37,0,'#a46643',ink,ink);
    c.beginPath();c.moveTo(-102,-45);c.bezierCurveTo(-93,-18,41,-18,103,-37);
    c.quadraticCurveTo(92,-13,64,0);c.lineTo(-63,0);c.quadraticCurveTo(-94,-4,-102,-45);c.fill();
    c.strokeStyle='#efb96c';c.lineWidth=2.4;c.beginPath();c.moveTo(-100,-41);
    c.bezierCurveTo(-77,-17,30,-16,101,-34);c.stroke();
    stroke(c,'#aa5034',3,-85,-14,-64,-10,37,-9,88,-21);
    if(sail){
      oval(c,'#eab76b',82,-23,5,3,-.32);oval(c,ink,83,-23,2,2);
      stroke(c,ink,4,99,-34,107,-43);
    }else{
      stroke(c,ink,4,hx,hy,end,level);
      stroke(c,"#bd824d",1.2,hx+1,hy,end+1,level);
      stroke(c,ink,6,dx+34*pull,level-5,end,level);
      if(reach>0)oval(c,'#f9ce87ab',end,2,15*reach,1.75);
    }
    c.restore();
    for(let i=0;i<16;i++){
      const f=(i/16+t*.36)%1;
      oval(c,'#fff2c576',x+(nile?1:-1)*(81+f*125)*s,y+sin(7*i+t)*4+f*7,20*s*(1-f),1.4);
      oval(c,'#2b1d2580',x+(i%2?1:-1)*sin(i*78+t)*47*s,y+4+i*i*.34,(68-3*i)*s,2.7);
      if(sail)oval(c,'#f7c58177',x+sin(i*15+t)*15,y+37+i*6,26+(i%5)*6,2);
    }
  }
  function reeds(c,x,t,h){
    c.save();c.translate(x,560);c.scale(h,h);
    for(let i=0;i<43;i++){
      const a=sin(i*82)*154,b=-135-113*sin(i*17),wind=21*sin(t*1.27+i*.13);
      const ink=i%3?'#142127':'#2f3028';
      c.fillStyle=ink;c.beginPath();c.moveTo(a-5,0);
      c.quadraticCurveTo(a-5,b*.6,a+wind+i%7*16-34,b);
      c.quadraticCurveTo(a+7,b*.45,a+4,0);c.fill();
      if(i%4===0)oval(c,ink,a+wind+i%7*16-34,b,3,15,.18);
    }
    c.restore();
  }
  return (c,t,p)=>{
    const ease=p*p*(3-2*p), dolly=p*.62+ease*.38;
    const pan=sea?33+158*dolly:nile?208-180*dolly:18+187*dolly;
    const scale=1+.078*dolly;
    c.save();c.translate(480,336+(sea?4:1.5)*sin(1.69*t));c.scale(scale,scale);c.translate(-480,-H);
    c.drawImage(back,-pan,0);
    c.fillStyle=grad(c,H,H+219,...(sea?['#82b1af','#237281','#12304c']:nile?
       ['#d5b581','#538379','#152d31']:['#eca269','#933f41','#211f31']));
    c.fillRect(-1,H-.5,964,232);
    c.globalAlpha=sea?.35:.47;
    for(let k=0;k<82;k++){
      const d=k*1.3+.018*k*k, drift=sin(t*2+k*2.4)*(2+d*.048)+cos(t*3.1+k)*2;
      c.drawImage(back,pan+drift,H-3-d*.88,960,3,0,H+d,960,2+.036*k);
    }
    c.globalAlpha=1;
    for(const [u,v,w] of glints){
      const z=v*v, x=u*960+sin(t*1.3+u*17)*z*12, y=H+2+218*z+sin(5*t+w*68)*1.8;
      const spark=Math.abs(x+pan-sun)<13+z*130+w*44;
      c.fillStyle=spark?'#fff5bcda':w<.6?'#fce9bf56':'#12363855';
      c.fillRect(x,y,3+z*34*(.6+.4*sin(w*53+3*t)),spark?1+z*2:.7+z);
    }
    for(let j=0;j<8;j++){
      const x=1040-1020*p+sin(j*14)*143,y=137+cos(j*6.6)*31+22*sin(j*8+t*.67);
      const flap=sin(t*5+j),s=1.4-.105*j;
      c.save();c.translate(x,y);c.scale(s,s);
      poly(c,'#36303a',-12,7*flap,-5,5*flap-3,0,0,5,5*flap-3,12,7*flap,5,5*flap-1,0,3,-5,5*flap-1);
      c.restore();
    }
    if(sea)boat(c,132+369*p,406,1.23,t,true);
    else if(nile)boat(c,783-255*p,395,.90,t,true);
    else boat(c,217+449*p,405,1.39,t,false);
    c.restore();
    if(sea){
      // Passing the headland, close to the camera.
      for(let i=0;i<9;i++){
        const x=956+42*i-155*dolly, y=440+29*sin(i*4);
        poly(c,'#233037',x-66,564,x,y,x+56,y+7,x+123,552);
        poly(c,'#886856',x-66,549,x,y,x+55,y+7,x-5,y+29);
      }
    }else{
      c.drawImage(near,(nile?734+461*dolly:200-396*dolly)-307,-123);
      reeds(c,nile?81+167*dolly:73-201*dolly,t,1.04);
      reeds(c,1135-290*dolly,t+6,.7);
    }
  };
}

// A restrained, centred title reveal above the passing skiff.
function riverTitle(c,t){
  if(t<6.2)return;
  const a=Math.min(1,(t-6.2)/1.35);
  c.save();
  c.globalAlpha=a*a*(3-2*a);
  const shade=c.createLinearGradient(0,0,0,350);
  shade.addColorStop(0,'#0c1728d9');shade.addColorStop(.53,'#251c319e');shade.addColorStop(1,'#33203100');
  c.fillStyle=shade;c.fillRect(0,0,960,350);
  c.translate(480,138+12*(1-a));
  c.fillStyle='#ffdc9e';c.textAlign='center';
  c.shadowColor='#160f1f';c.shadowBlur=9;c.shadowOffsetY=2;
  c.font='26px Georgia,serif';c.fillText('L A T E',0,-36);
  c.font='72px Georgia,serif';c.fillStyle='#fff4d7';c.fillText('ANTIQUTY',0,34);
  c.font='23px Georgia,serif';c.fillStyle='#ffdc9e';c.fillText('R P G',0,79);
  for(const side of [-1,1]){
    c.fillRect(53*side,71,side*132*a,1.6);
    c.save();c.translate((59+132*a)*side,72);c.rotate(Math.PI/4);c.fillRect(-3,-3,6,6);c.restore();
  }
  c.restore();
}
