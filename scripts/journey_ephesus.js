// East-facing library at the end of the street. All layers are local to the
// shot. The rear wall recedes a little behind the two orders as we crane back.
function celsusSteps(){
  const {sin,cos,PI}=Math;
  let seed=118;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    const c=el.getContext('2d');c.translate(w/2,0);return c;
  }
  const dark='#302839',light='#fff2ce',marble='#edc998',bronze='#a45e36';
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function shape(c,d,col){c.fillStyle=col;c.fill(new Path2D(d));}
  function oval(c,x,y,w,h,col){
    c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=col;c.fill();
  }
  function grad(c,x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function mould(c,x,y,w,h){
    rect(c,x,y,w,h,'#754738');rect(c,x,y,w,h*.16,light);
    rect(c,x+1,y+h*.25,w-2,h*.54,marble);
    rect(c,x+1,y+h*.59,w-2,h*.11,'#c68554');
  }
  function grain(c,n){
    c.save();c.globalCompositeOperation='source-atop';
    for(let i=0;i<n;i++)rect(c,(rand()-.5)*c.canvas.width,rand()*c.canvas.height,rand()*3,rand()*1.8,rand()<.5?'#fffada38':'#351f332a');
    c.restore();
  }
  function column(c,x,y,h,r,lower){
    c.save();c.translate(x,y);c.scale(r/10,h/174);
    const shaft=grad(c,-10,0,10,0,'#bf8357','#ffedbd','#fff5d7','#e7c392','#9e6850','#6e4741');
    shape(c,'M-8 22L8 22Q10 108 10 158H-10Q-10 108 -8 22',shaft);
    mould(c,-15,166,30,8);mould(c,-12,157,24,9);mould(c,-10,20,20,4);
    rect(c,-10,3,20,17,'#86543b');
    for(const sign of [-1,1]){
      c.save();c.scale(sign,1);
      for(let j=0;j<3;j++){
        c.save();c.translate(3*j,0);
        shape(c,'M0 20Q3 10 -2 6Q5 5 3 13L1 20',j===1?light:marble);c.restore();
      }
      oval(c,10,6,lower?4:3,4,light);oval(c,10,6,2.5,2.5,bronze);oval(c,10,6,1,1,marble);
      c.restore();
    }
    mould(c,-15,0,30,4);c.restore();
  }
  function niche(c,x){
    c.save();c.translate(x,400);
    rect(c,-20,-112,40,111,'#c59069');rect(c,-17,-108,34,106,dark);
    mould(c,-23,-116,46,6);mould(c,-20,-18,40,18);
    const stone=grad(c,-12,0,10,0,'#b78461','#ffe6b0','#e0ae7d','#81513e');
    shape(c,'M-12 -19Q-10 -32 -8 -55L-13 -59L-11 -77L-4 -81L-3 -87H3L4 -81L11 -78L13 -56L9 -51L11 -19Z',stone);
    oval(c,-1,-88,6,8,stone);oval(c,-4,-90,4,3,'#b47d57');
    shape(c,'M-10 -78Q-7 -63 9 -59Q-5 -58 -10 -78M-5 -20L-2 -53L-1 -20M6 -20L3 -48L4 -20','#9e694c');
    shape(c,'M8 -76Q9 -61 -11 -59L-9 -55Q12 -59 8 -76',light);
    c.restore();
  }
  const view=layer(1152,590), wall=layer(560,430), front=layer(580,500);
  rect(view,-576,0,1152,570,grad(view,0,0,0,380,'#305b81','#78b7c5','#f9dea4'));
  for(let i=0;i<70;i++)oval(view,rand()*1160-580,rand()*185+25,rand()*83,rand()*3,'#fff6d927');
  shape(view,'M-576 163L-515 129L-465 174L-414 158L-281 202L100 203L290 162L415 135L524 180L576 145V440H-576Z','#78969a');
  for(let i=-570;i<570;i+=8){
    const h=298+sin(i*.02)*24+rand()*33;
    rect(view,i,h,19,160,'#b27a55');rect(view,i,h,17,8,'#d59c67');
    rect(view,i,h+12,4,8,'#774642');
    rect(view,i,h+36,4,9,'#844b39');
    if(rand()<.21){
      rect(view,i-1,h,3,452-h,'#705044');
      oval(view,i,h,6,25+rand()*43,'#455951');
    }
  }
  // Side roofs frame the court, without specifying the adjoining buildings.
  for(let s of [-1,1]){
    view.save();view.scale(s,1);
    rect(view,338,255,240,215,'#614544');
    for(let j=0;j<5;j++)column(view,360+j*51,266,173,10,false);
    mould(view,326,246,252,23);mould(view,328,437,250,15);view.restore();
  }
  rect(view,-576,452,1152,138,grad(view,0,452,0,565,'#ca9569','#ffe0a1','#ad7962'));
  for(let i=-16;i<=16;i++){
    view.beginPath();view.moveTo(i*36,452);view.lineTo(i*109,590);view.strokeStyle='#815e4b77';view.stroke();
  }
  for(const y of [457,469,488,523])rect(view,-576,y,1152,1,'#774f4480');
  grain(view,4000);
  const pairs=[-210,-80,80,210],doors=[-145,0,145];
  rect(wall,-261,95,522,334,grad(wall,0,113,0,430,'#815344','#dca775','#875744','#bd8c65'));
  for(let i=0;i<17;i++){
    rect(wall,-261,111+i*19,522,1,'#60434465');
    for(let x=-254+27*(i%2);x<260;x+=54)rect(wall,x,111+i*19,1,19,'#96655080');
  }
  for(const x of doors){
    const w=x?24:32,top=x?309:293;
    for(const [y,end] of [[129,194],[254,top-11],[top,428]]){
      rect(wall,x-w-5,y-4,2*w+10,end-y+4,marble);
      rect(wall,x-w,y,2*w,end-y,grad(wall,0,y,0,end,dark,'#66403b'));
      rect(wall,x-w,y,5,end-y,'#945535');mould(wall,x-w-9,y-7,w*2+18,6);
      if(end<428)for(let k=-2;k<=2;k++)rect(wall,x+k*8,y,1,end-y,'#bd946580');
    }
  }
  mould(wall,-264,94,528,10);
  mould(wall,-264,214,528,12);
  for(const x of pairs)niche(wall,x);
  for(const x of pairs){
    for(const u of [x-35,x+35]){
      shape(wall,`M${u-9} 425l31 -176h16l-29 176z`,'#2a243468');
      shape(wall,`M${u-7} 207l19 -104h12l-17 104z`,'#422a3759');
      column(front,u,253,175,11,true);column(front,u,101,105,8,false);
    }
    mould(front,x-53,205,106,20);mould(front,x-56,225,112,29);
    for(let j=-48;j<52;j+=6)rect(front,x+j,231,3,4,'#865644');
  }
  for(const x of [-245,245])mould(front,x-13,94,26,8);
  for(const x of doors){
    const r=x?48:62;
    front.save();front.translate(x,81);mould(front,-r,0,r*2,21);
    for(const [k,col] of [[0,light],[4,bronze],[7,marble],[12,'#bb7950']]){
      const w=r-k;
      shape(front,`M${-w} 0 ${x?'Q0 '+(-55+k*3):'L0 '+(-35+k*1.8)+' L'} ${w} 0Z`,col);
    }
    oval(front,0,-6,4,4,light);front.restore();
  }
  for(let i=0;i<9;i++){
    const w=260+i*2,y=428+i*6;
    rect(front,-w,y,2*w,6,'#ab7654');rect(front,-w,y,2*w,2.5,light);
    for(let k=-4;k<=4;k++)rect(front,k*57+(i%2)*24,y,1,6,'#895a4988');
  }
  grain(front,6600);grain(wall,4100);
  // The birds crouch, spring forward, then bank past the upper windows.
  function bird(c,t,i){
    const a=t-1.2-i*.22,s=Math.max(0,a),side=i%3?1:-1;
    const x=-107+i*31+side*(s*33+11*s*s),base=477-(i%4)*6;
    const lift=s*71+8*sin(s*3), y=base-lift;
    if(y< -60||Math.abs(x)>530)return;
    oval(c,x,base+1,9*Math.exp(-s*2),2,'#38273977');
    c.save();c.translate(x,y);c.scale(side,1);
    c.scale(1+.12*s,1+.12*s);
    const flap=sin(s*(28-i*.64)-.5), wing=Math.min(1,s*13);
    if(!s){
      rect(c,-1,-3,1,3,bronze);rect(c,2,-3,1,3,bronze);
      if(a>-.22)c.translate(0,1.7*sin(-a*14));
    }else c.rotate(-.64+sin(s*2)*.13);
    const tip=wing*(18*flap-3);
    shape(c,`M3 -4 Q0 ${-5+tip} ${-12*wing} ${-5+tip} L-3 -4`,'#343241');
    shape(c,'M0 -5L-10 -3L-11 -5L-3 -6Z','#233042');
    oval(c,0,-4.7,6,3,'#5c6880');oval(c,4,-6,2.7,3.4,'#244b51');
    oval(c,5,-9,2.4,2.4,dark);oval(c,5.6,-9.5,.48,.48,light);
    shape(c,'M6 -9L9 -8L6 -8Z','#bb7346');
    shape(c,`M4 -5 Q0 ${-8+tip*.78} -6 ${-6+tip} L${-9-wing*5} ${-5+tip} Q-3 -1 4 -5`,'#243449');
    shape(c,`M3 -6 Q0 ${-9+tip*.6} -7 ${-6+tip*.86} L-4 ${-5+tip*.64}Z`,'#94a1ac');
    c.restore();
  }
  return (c,t,p)=>{
    const q=p*p*(3-2*p),zoom=2.32-1.41*q;
    c.save();c.translate(480,270);
    function plane(ctx,depth){
      const k=1+(zoom-1)*depth;
      c.save();c.scale(k,k);
      const anchor=-256-136*(1-q)*depth;
      // Keep the skyline beyond the top edge even on the final wide shot.
      c.translate(86*(1-q)*depth,ctx===view?Math.min(anchor,-271/k):anchor);
      c.drawImage(ctx.canvas,-ctx.canvas.width/2,0);
      c.restore();
    }
    rect(c,-480,-270,960,540,'#305b81');
    plane(view,.65);plane(wall,.971);plane(front,1);
    c.scale(zoom,zoom);c.translate(86*(1-q),-256-136*(1-q));
    for(let i=0;i<6;i++)bird(c,t,i);
    c.restore();
    const sun=c.createRadialGradient(40,46,5,40,46,610);
    sun.addColorStop(0,'#ffedba50');sun.addColorStop(1,'#ffd79100');
    rect(c,0,0,960,540,sun);
  };
}
