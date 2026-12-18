// Rough leaf bases around the trunk. A tapered midrib carries the separate
// overlapping leaflets, with a handful of dry pinnae lower in the crown.
for(let i=0;i<19;i++){
  const v=.59+i*.148,r=.168-i*.0024;
  seg([.031*(v-.58),v,0],[.031*(v-.58),v+.11,0],r-.011,r+.014,i%3?wood:rim,9);
}
for(let j=0;j<18;j++){
  const a=j*2.4,h=3.31+(j%5)*.068,L=1.39+(j%5)*.136;
  const c=Ee(['#637a35','#4c6829','#334e2b','#849643','#496838'][j%5]);
  const at=(t,w)=>[.09+Math.cos(a)*t*L-Math.sin(a)*w,
     h+t*(1.22+j%5*.57)-t*t*(2.28+j%4*.13)-Math.abs(w)*.64,Math.sin(a)*t*L+Math.cos(a)*w];
  for(let i=0;i<7;i++)seg(at(i/7,0),at((i+1)/7,0),.035-i*.004,.031-i*.004,c,5);
  for(let i=0;i<18;i++)for(const s of [-1,1]){
    const v=.055+i*.049,w=s*(.078+.25*Math.sin(v*Math.PI))*(1+.14*Math.cos(i*43+j));
    const tip=at(v+.14,w);
    tip[1]-=.055*(1+Math.cos(i*1.61));
    const base=at(v,0),mid=at(v+.048,0),bend=at(v+.088,w*.42);
    const shade=c.map(a=>a*(1+.29*Math.sin(i*11+j)));
    m.tri(base,mid,bend,c,0);m.tri(bend,mid,tip,shade,0);
  }
}
