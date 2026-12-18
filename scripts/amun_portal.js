// East entrance to the ambulatory, not the outer pylon. ISACP 1, pls. 150,
// 166, 168. Keep the two existing grid piers and shorten the vertical scale.
function amunEastPortal(stone) {
  const sand='#cdb38b', lip='#dfc59b', shadow='#846749', core='#af926a';
  for(const s of [-1,1]){
    const x=8+s*2;
    // Recessed reveals of the double door against the existing square posts.
    box(x-s*.352,.112,7.09,.15,2.255,.43,core);
    box(x-s*.362,.112,7.258,.185,2.255,.15,lip);
    box(x,.112,7.294,.58,2.26,.046,sand);
    for(const y of [.61,1.21,1.84])box(x,y,7.321,.58,.012,.013,core);
    box(x,2.36,7.32,.72,.12,.064,lip);
  }
  // Four blocks, receding underside and rounded torus. No surviving metal
  // facing assumed. The lower Eighteenth Dynasty disk had been recut.
  box(8,2.36,7.34,4.63,.45,.092,shadow);
  for(let j=0;j<4;j++)box(6.26+j*1.16,2.37,7.39,1.15,.436,.076,j===2?sand:lip);
  for(let j=0;j<6;j++){
    const at=a=>[2.866-.072*Math.cos(a),7.412+.072*Math.sin(a)];
    const [y,z]=at(j*Math.PI/6),[v,w]=at((j+1)*Math.PI/6);
    quad([5.62,y,z],[10.38,y,z],[10.38,v,w],[5.62,v,w],lip);
  }
  // A concave profile, flared ends and distinct feather tiers on its face.
  const depth=y=>7.429+.22*y*y, point=(x,y,d=0)=>[8+x,2.933+.66*y,depth(y)+d];
  for(let j=0;j<6;j++){
    const a=j/6,b=(j+1)/6,w=2.36+.21*a*a,v=2.36+.21*b*b;
    quad(point(-w,a),point(w,a),point(v,b),point(-v,b),sand);
    for(const s of [-1,1]){
      const p=point(s*w,a),q=point(s*v,b),r=[q[0],q[1],6.70],t=[p[0],p[1],6.70];
      if(s===1)quad(p,t,r,q,core);else quad(p,q,r,t,core);
    }
  }
  box(8,2.73,7.012,4.72,.86,.71,stone);
  box(8,3.59,7.20,5.21,.088,.98,lip);
  function oval(x,y,rx,ry,d,color,n=12){
    const pt=a=>point(x+rx*Math.cos(a),y+ry*Math.sin(a),d);
    for(let j=0;j<n;j++)face(point(x,y,d+.012),pt(j*2*Math.PI/n),pt((j+1)*2*Math.PI/n),color);
  }
  for(const s of [-1,1]){
    const panel=(a,b,c,d,color)=>s===1?quad(a,b,c,d,color):quad(d,c,b,a,color);
    for(let j=0;j<5;j++){
      const x=s*(2.05+j*.058);
      panel(point(x,0,.011),point(x+s*.018,0,.011),point(x+s*.054,1,.011),point(x+s*.028,1,.011),core);
    }
    for(let row=0;row<3;row++){
      const count=[23,17,12][row];
      for(let j=0;j<count;j++){
        const f=j/count,g=(j+.88)/count;
        const feather=(t,top)=>{
          const x=.146+t*(top?1.79:1.92)+.038*row;
          const y=top ? .51+.15*row+.14*t : .066+.248*row+(.50-.10*row)*t**3;
          return point(s*x,y,.019+row*.024+(top?0:.012));
        };
        const a=feather(f,false),b=feather(g,false),c=feather(g,true),d=feather(f,true);
        panel(a,b,c,d,j%3===1?lip:sand);
        const under=p=>[p[0],p[1]-.015,p[2]-.012];
        panel(under(a),under(b),b,a,shadow);
        panel(b,[b[0]+s*.012,b[1],b[2]-.005],[c[0]+s*.009,c[1],c[2]-.005],c,core);
      }
    }
    // Raised cobras flanking the sun, tails bent back towards its rim.
    const bends=[[.19,.43],[.26,.22],[.32,.21],[.36,.30],[.34,.59],[.31,.66],[.37,.73],[.43,.72]];
    for(let j=1;j<bends.length;j++){
      const [x,y]=bends[j-1],[u,v]=bends[j],r=j===4 ? .052 : .027;
      const a=Math.atan2(v-y,u-x),dx=r*Math.sin(a),dy=-r*Math.cos(a);
      panel(point(s*(x+dx),y+dy,.115),point(s*(u+dx),v+dy,.115),
        point(s*(u-dx),v-dy,.115),point(s*(x-dx),y-dy,.115),shadow);
    }
    oval(s*.343,.49,.033,.177,.133,lip,8);
  }
  oval(0,.557,.252,.384,.104,shadow,24);
  oval(0,.568,.226,.345,.147,'#c39b64',24);
  // Small-scale relief silhouetted against stone-coloured highlights.
  // Outer wine offerings, inner Maat scenes. No invented text in the gaps.
  function stroke(x,y,u,v,r,color){
    const angle=Math.atan2(v-y,u-x),a=r*Math.sin(angle),b=-r*Math.cos(angle);
    const pt=(x,y)=>[x,y,7.442];
    quad(pt(x+a,y+b),pt(u+a,v+b),pt(u-a,v-b),pt(x-a,y-b),color);
  }
  function figure(x,s,seat,crown,offer){
    const y=seat ? 2.375 : 2.39, ink='#937453',h=y+(seat ? .128 : .168);
    const line=(a,b,c,d,r=.012)=>stroke(x+s*a,h+b,x+s*c,h+d,r,ink);
    line(-.01,0,0,.104,.035);
    line(0,.105,.006,.159,.027);
    line(.012,.129,.038,.119,.009);
    if(crown==='plumes')for(const a of [-.02,.014])line(a,.16,a,.264,.011);
    if(crown==='sun')line(0,.167,0,.212,.025);
    if(seat){
      line(-.04,-.012,.077,-.012,.031);
      line(.077,0,.082,-.108,.021);
      line(-.038,-.041,-.038,-.11,.019);
    }else{
      line(-.013,0,-.022,-.15,.019);
      line(0,0,.056,-.15,.016);
    }
    line(.0,.085,.053,.041);
    line(.053,.041,.116,offer ? .102 : .058);
    if(offer)line(.106,.122,.138,.122,.015);
  }
  for(const s of [-1,1]){
    const x=t=>8+s*t;
    figure(x(2.08),-s,false,'sun',false);
    figure(x(1.86),-s,false,'',true);
    figure(x(1.48),s,s===1,s===1?'':'plumes',false);
    figure(x(1.25),s,false,'sun',false);
    figure(x(.87),-s,false,'',true);
    figure(x(.46),s,true,'plumes',false);
    figure(x(.19),s,false,'sun',false);
    stroke(x(1.064),2.39,x(1.064),2.79,.009,core);
  }
}
