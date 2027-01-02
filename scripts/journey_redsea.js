// Red Sea, from under the yard. The brails follow the moving cloth through
// rings sewn to the reinforcing bands (Whitewright, fig. 6, Myos Hormos T331).
function redSea(c, t, p) {
  const {sin, cos, PI} = Math;
  let seed = 183;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pan = (1 - cos(PI * p)) / 2, swell = sin(1.4 * t);
  function grad(x, y, X, Y, ...colors) {
    const g = c.createLinearGradient(x,y,X,Y);
    colors.forEach((v,i) => g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  function mark(color, width, ...points) {
    c.beginPath();
    for(let i=0;i<points.length;i+=2) c.lineTo(points[i],points[i+1]);
    if (width) { c.lineWidth=width; c.strokeStyle=color; c.stroke(); }
    else { c.fillStyle=color; c.fill(); }
  }
  function disc(x,y,r,color) {
    c.beginPath(); c.arc(x,y,r,0,PI*2); c.fillStyle=color; c.fill();
  }

  c.save();
  c.translate(480,335+5*swell+28*(1-pan));
  c.rotate(.021*sin(1.16*t)+.007*sin(2.6*t));
  c.translate(-480,-335);
  const sx = 785-124*pan, sy = 237+10*p;
  c.fillStyle=grad(0,-50,0,340,'#26334e','#775575','#dc7868','#ffbb67','#ffe2a1');
  c.fillRect(-50,-90,1060,440);
  for(let i=0;i<55;i++){
    const x=rand()*1300-100-150*pan+t*2, y=rand()*270, w=15+rand()*180;
    mark('#663c582c',0,x-w,y,x-w*.24,y-rand()*13,x+w*.4,y-3,x+w,y,x,y+3);
    mark('#ffc6866b',0,x-w,y,x+w,y,x,y+3);
  }
  const haze=c.createRadialGradient(sx,sy,16,sx,sy,205);
  haze.addColorStop(0,'#fff6a5'); haze.addColorStop(.28,'#ffae4780'); haze.addColorStop(1,'#ff7c3000');
  disc(sx,sy,205,haze); disc(sx,sy,26,'#fffdd4');

  // Slipping headlands at three distinct distances.
  for(let k=0;k<3;k++){
    const ink=['#c57560','#955059','#513251'][k];
    let x=-50-pan*(118+38*k), y=308;
    for(let ridge=0;ridge<82;ridge++) {
      const X=x+6+rand()*28;
      const Y=Math.min(336,311+k*12-(27+19*cos(ridge*.23+2*k))*
        (.35+1.1*Math.abs(cos(.057*ridge)))*(.46+rand()*.55)-rand()*5);
      mark(ink,0,x-1,y,X,Y,X,338,x-1,338);
      const ledge = X-(X-x)*rand();
      if (Y>y) mark('#ffbb7038',0,x,y,X,Y,ledge,Y+5);
      x=X; y=Y;
    }
  }
  c.fillStyle=grad(0,335,0,534,'#db8166','#68516b','#304560','#172a43');
  c.fillRect(-50,335,1060,270);
  // The projected wavelength grows towards the moving hull.
  for(let i=0;i<690;i++){
    const z=(rand()+.055*t)%1, d=z*z;
    const x=rand()*1170-80-144*pan+110*pan*rand()+18*d*sin(i+2*t);
    const y=335+246*d, w=(4+45*d)*(.3+rand()), h=.7+6*d;
    const lit=Math.abs(x-sx)<(16+z*190)*rand();
    const a=.6+.4*sin(2.7*t+i);
    mark(lit?(a>.66?'#fff0a3':'#ff9f57'):(i%4?'#1729445c':'#ffd1a542'),0,
         x-w,y,x-.3*w,y-h*a,x+w,y,x+.2*w,y+h*.12);
  }
  for(let i=0;i<110;i++){
    const z=(rand()+.055*t)%1;
    const x=sx+(rand()-.5)*(42+90*z)+5*sin(i+t*2), y=336+246*z*z;
    const w=(4+18*z)*(.51+.48*sin(t*3+i));
    mark('#ffdd837d',0,x-w,y,x,y-1.9*z-.6,x+w,y);
  }
  c.restore();

  c.save();
  c.translate(50-211*pan, 10*cos(t*.81)-26*pan);
  c.rotate(.007*sin(t*1.6));
  c.lineCap='round'; c.lineJoin='round';
  const tar='#251d29';
  function rope(x,y,X,Y,w) {
    mark(tar,w,x,y,X,Y);
    mark('#c77a4c',w*.18,x+w*.32,y,X+w*.32,Y);
  }
  rope(598,39,966,548,4);
  rope(613,36,974,551,2.4);
  rope(154,-100,434,564,6);
  // Cotton billows away from the mast. Keep the head tied to the yard.
  function cloth(u,v){
    const gust=sin(2.3*t-6*v+3*u);
    const lift=sin(u*PI);
    return [u*752-158+(41+9*gust)*sin(PI*v)+22*v,
      -104+144*u+v*(428-71*u)-lift*v*(62+11*gust)+v*3*sin(u*38-3*t)];
  }
  function band(v){
    const pts=[];
    for(let j=0;j<=48;j++)pts.push(...cloth(j/48,v));
    return pts;
  }
  const linen=grad(88,254,593,100,'#563145','#bc6549','#ffbc67','#ffe398');
  mark(linen,0,...cloth(0,0),...cloth(1,0),...Array.from({length:16},(_,j)=>cloth(1,j/16)).flat(),
       ...Array.from({length:49},(_,j)=>cloth(1-j/48,1)).flat());
  for(let i=0;i<8;i++){
    // Narrow fold highlights on the lee side of each brail.
    const at=(v,du)=>cloth((i+du)/8,v);
    for(let j=0;j<24;j++) {
      const v=j/24,V=(j+1)/24;
      const fold=grad(...at(v,0),...at(v,1),'#6d243e6e','#ffae5100','#fff2b13d','#882d3f25');
      mark(fold,0,...at(v,0),...at(v,1),...at(V,1),...at(V,0));
    }
  }
  for(let j=1;j<=6;j++){
    const edge=band(j/6);
    mark('#69273791',j===6?8:5,...edge);
    mark('#ffda7b9c',1,...edge);
  }
  for(let i=1;i<=8;i++){
    const line=[];
    for(let j=0;j<=6;j++){
      const [x,y]=cloth(i/8,j/6);
      line.push(x,y);
      if(j<6) line.push(...cloth(i/8,(j+.5)/6));
      if(j>0){disc(x,y,4,'#693138');disc(x+1,y-1,2,'#ffbb68');}
    }
    mark(i===8?tar:'#643034',i===8?5:2,...line);
  }
  const [a,b]=cloth(1,1);
  rope(a,b,1021,525,5); rope(a,b,1028,534,2);
  rope(-118,-96,637,48,16);
  for(let i=0;i<=8;i++){
    const [x,y]=cloth(i/8,0);
    for(let j=0;j<3;j++) mark(tar,3,x+3*j,y-9,x-4+3*j,y+10);
  }
  const wood=grad(126,10,169,8,'#150f25','#482638','#663036','#f69e57');
  mark(wood,0,131,-80,156,-80,202,649,143,649);
  for(let j=0;j<10;j++) rope(139,317+5*j,184,311+5*j,5);
  // Curved timber bulwark and foreground standing rigging.
  for(let j=0;j<3;j++){
    const line=[];
    for(let i=-2;i<=13;i++)line.push(i*100,422+43*j+76*sin(.22*i));
    mark(j===0?'#da7747':'#6c3940',48,...line);
    mark(j===0?'#351f2a':'#1d1727',41,...line);
  }
  for(let x=1300;x>1180;x-=58)rope(x-449,-81,x,518,11);
  c.restore();
}
