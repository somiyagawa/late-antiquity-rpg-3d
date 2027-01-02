// A view across the starboard rail. The ship rolls against the horizon,
// while the headland moves across the distant shore at a different rate.
function aktePassage(){
  const {sin,cos,PI}=Math;
  let seed=29;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function path(c,d,col){c.fillStyle=col;c.fill(new Path2D(d));}
  function line(c,d,col,w=1){c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(d));}
  function wash(c,x,y,u,v,...cols){
    const g=c.createLinearGradient(x,y,u,v);
    cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g;
  }
  const sun='#ffedb9',ink='#262439',rust='#a04b32';
  const sky=layer(1280,600);
  rect(sky,0,0,1280,600,wash(sky,0,20,0,560,'#567689','#f5b782','#ffe5aa','#76adb0','#246c7b','#123449'));
  const glow=sky.createRadialGradient(394,177,19,394,177,188);
  glow.addColorStop(0,'#fff3c1');glow.addColorStop(.18,'#ffd48099');glow.addColorStop(1,'#ffbd6200');
  rect(sky,0,0,1280,320,glow);
  sky.beginPath();sky.arc(394,177,20,0,PI*2);sky.fillStyle='#fffad6';sky.fill();
  for(let i=0;i<52;i++)rect(sky,rand()*1240,rand()*169+35,rand()*164,rand()*2,'#ffe9b540');
  for(let j=0;j<3;j++){
    let d='M0 289';
    for(let x=0;x<=1280;x+=8){
      const y=208+21*j+13*sin(x/81-j)+12*cos(x/117+2*j)+rand()*5;
      d+='L'+x+' '+y;
    }
    path(sky,d+'V290H0Z',['#b48779','#987471','#655969'][j]);
  }
  for(let i=0;i<160;i++){
    const x=rand()*1280,w=8+rand()*24,y=282-rand()*15;
    rect(sky,x,y,w,290-y,'#b38168');rect(sky,x,y,w*.35,290-y,'#edbe89');
    rect(sky,x-1,y-2,w+2,3,'#83504a');
    if(i%5===0)rect(sky,x+w,y-11,2,20,'#544352');
  }
  rect(sky,0,290,1280,310,wash(sky,0,290,0,563,'#ddad84','#4b9197','#216176','#112d44'));
  const cape=layer(760,326);
  path(cape,'M0 312L49 291 92 285 130 264 215 250 254 237 310 248 490 237 550 210 650 222 760 179V312Z','#564451');
  for(let i=0;i<82;i++){
    const x=rand()*730+64,y=283-.092*x+rand()*15;
    cape.save();cape.translate(x,y);cape.scale(.6+rand(),.35+rand()*.7);cape.translate(-x,-y);
    path(cape,`M${x} ${y}l4 -19 7 10 9 -12 2 14 17 -2 -5 15h-36Z`,i%3?'#524849':'#786044');cape.restore();
  }
  function ledge(x,y,w,h){
    rect(cape,x,y,w,h,'#a76a50');rect(cape,x,y,w*.23,h,'#f4c48c');
    rect(cape,x,y,w,2,sun);rect(cape,x,y+h-2,w,2,'#663942');
  }
  // A broad base and an altar-like upper structure, not a known elevation.
  for(let i=0;i<3;i++)ledge(96+6*i,267-9*i,178-i*12,9);
  ledge(137,238,98,12);ledge(143,207,86,31);ledge(134,200,104,9);
  for(let j=0;j<2;j++)ledge(136+82*j,194,18,7);
  for(let i=0;i<3;i++)ledge(330+6*i,252-9*i,98-12*i,10);
  const marble=wash(cape,360,0,399,0,sun,'#ffd897','#cf895c','#714043','#ac6856');
  for(let i=0;i<7;i++){
    rect(cape,359+i*.42,208-26*i,40-i*.84,26,marble);
    rect(cape,359+i*.42,233-26*i,40-i*.84,1,'#58364299');
  }
  ledge(357,46,44,7);ledge(353,40,52,7);
  for(let j=0;j<3;j++)for(let i=0;i<26;i++){
    const x=30*i+rand()*23,y=312-14*j-rand()*9;
    cape.save();cape.translate(x,y);cape.scale(.7+.84*rand(),.6+rand()*.93);cape.rotate(rand()*.38-.19);cape.translate(-x,-y);
    path(cape,`M${x} ${y}l8 -13 22 -6 23 5 11 14Z`,['#564053','#754742','#573748','#443142'][Math.floor(rand()*4)]);
    path(cape,`M${x} ${y}l8 -13 22 -6 -15 15Z`,rand()>.55?'#ce8457':'#945246');cape.restore();
  }
  cape.clearRect(0,312,760,14);
  cape.globalCompositeOperation='source-atop';
  for(let i=0;i<6800;i++)rect(cape,rand()*760,rand()*312,rand()*3,rand()*2,i%2?'#fff6d330':'#231d322e');
  const ripples=Array.from({length:410},()=>[rand(),rand(),rand()*2*PI]);
  function coaster(c,t){
    c.save();c.translate(92+21*t,355+2*sin(2*t));c.rotate(.022*sin(1.7*t));
    line(c,'M-55 -11L0 -107 66 -12M0 -106V0 M-52 -90L47 -78',ink,2);
    const billow=4*sin(2*t);
    path(c,`M-49 -89L44 -78Q${62+billow} -54 42 -30 Q-3 ${-43+billow} -55 -37Q-35 -56 -49 -89`,wash(c,-24,-83,0,-32,'#d98855',sun,'#de9c68'));
    for(let i=-3;i<=3;i++){
      const x=13*i;
      line(c,`M${x} ${-83+x*.12}q${14+billow} 26 0 ${46-x*.07}`,'#ac613580',1.4);
    }
    path(c,'M-78 -29Q-53 -8 53 -14L77 -23 67 -6 48 0H-48Q-70 -4 -78 -29',ink);
    line(c,'M-72 -23Q-47 -4 55 -10L72 -17',rust,4);
    line(c,'M-60 -20L-84 9','#442b39',3);
    path(c,'M-51 -16l2 -11 5 -2 4 13Z',ink);rect(c,-49,-33,5,6,ink);
    path(c,'M75 -9Q72 -3 89 -5L58 1 -102 4 -72 0 48 -1Z','#ffebc590');
    c.restore();
  }
  return (c,t,p)=>{
    const pan=110+83*p,scale=.75+.38*p,shore=313+27*p;
    const pillar=712-157*p,rock=pillar-379*scale;
    c.save();c.translate(480,270+3*sin(t*1.8));c.rotate(.012*sin(t*1.42));c.translate(-480,-270);
    c.drawImage(sky.canvas,-pan,-24);
    c.drawImage(cape.canvas,rock,shore-312*scale,760*scale,326*scale);
    // Break up the reflected sky and headland into moving strips.
    for(let i=0;i<30;i++){
      const y=i*4,dx=sin(i*2+t*2)*(3+i*.25);
      c.globalAlpha=.55*(1-i/30);
      c.drawImage(cape.canvas,0,307-y,760,4,rock+dx,shore+y,760*scale,4.2);
    }
    c.globalAlpha=1;
    for(const [u,v,a] of ripples){
      const depth=v*v,x=u*1030-35+(7+depth*22)*sin(t*.75+a)-pan*.13;
      const y=268+depth*300+depth*5*sin(2*t+a);
      if(y<shore&&x>rock+2*(shore-y))continue;
      const glint=Math.abs(x-394+pan)<(20+depth*125)*(1+.48*sin(a*3+t));
      rect(c,x,y,(.4+.24*cos(a+t*2))*(13+68*depth),1+depth*2,glint?'#ffedaaeb':a<3?'#ffdbaf66':'#08284055');
    }
    for(let i=0;i<12;i++){
      const x=92+21*t+sin(t*2+i)*6;
      rect(c,x-56+i*2,358+i*3,112-i*4,2,i<5?'#251d3380':'#ffde9270');
    }
    coaster(c,t);
    for(let i=0;i<27;i++)rect(c,rock+i*28+8*cos(t*2+i),shore+2*sin(t*2+i),21+6*sin(i+t),2,'#ffeecebd');
    c.restore();
    // Foreground rigging and gunwale stay fixed to the camera boat.
    c.save();c.translate(-104*p,0);
    path(c,'M-10 370Q465 538 1120 446V550H-10Z',wash(c,0,400,0,538,'#ae5835','#612c29','#241f33'));
    line(c,'M-10 370Q465 538 1120 446','#321d2b',21);
    line(c,'M-10 363Q465 531 1120 439','#ecaa62',7);
    line(c,'M-10 396Q465 564 1120 472','#411e28',5);
    line(c,'M203 -20L85 408M238 -20L91 408','#371f29',8);
    line(c,'M200 -20L82 408M235 -20L88 408','#d48148',2);
    for(let j=0;j<9;j++)line(c,`M${76+j*1.7} ${394-j*5}l29 9`,j%2?rust:'#f0aa5d',5);
    for(let j=0;j<14;j++){
      const y=407+8*j;
      line(c,`M-10 ${y}Q465 ${y+156} 1120 ${y+69}`,j%2?'#f69c4628':'#160d2030',1.7);
    }
    c.restore();
  };
}
