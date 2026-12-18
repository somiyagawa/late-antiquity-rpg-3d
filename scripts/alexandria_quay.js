// Details outside the traffic lanes. Kept together for distance culling.
const berth=mhRegMesh(),hemp=Ee('#b38d57'),pitch=Ee('#483326');
const line=(a,b,r,c)=>berth.seg(a,b,r,r,c,0,0,6);
for(const side of [-1,1]){
  const x=side*4.46;
  line([x,-.37,.19],[x,.253,.19],.063,pitch);
  line([x,.236,.19],[x,.28,.19],.079,wood);
  for(let j=0;j<3;j++)line([x,.145+j*.021,.19],[x,.166+j*.021,.19],.072,hemp);
  for(const offset of [0,.083]){
    const at=u=>[x*(1-u)+side*(2.53+offset)*u,.176+u*.217-.12*Math.sin(u*Math.PI),.19-2.17*u];
    for(let k=0;k<10;k++)line(at(k/10),at((k+1)/10),.008,offset?wood:hemp);
  }
  const coil=u=>[x+side*.29+Math.cos(u)*(.063+u*.003),.075,.216+Math.sin(u)*(.059+u*.003)];
  for(let k=0;k<64;k++)line(coil(k*.391),coil((k+1)*.391),.008,hemp);
}
for(const x of [-7,-2.4,1.7,7.61,11.3]){
  for(let i=0;i<3;i++){
    const u=x+i*.28;
    plank(berth,u,.159,.18,.26,.21,.24,i%2?light:wood);
    for(const h of [.081,.232])plank(berth,u,h,.18,.27,.022,.255,rim);
    for(const d of [-.105,.105])plank(berth,u+d,.158,.18,.023,.215,.268,hemp);
    line([u-.108,.093,.306],[u+.108,.22,.306],.016,light);
  }
}
const dock=mesh(root,berth.geo());dock.position.set(405,.015,280.5);streetDetails.push(dock);

// A flock lower over the water than the engine's high, distant birds.
const gulls=new ei(),feather=Ee('#f3efdf'),tip=Ee('#434752');
root.add(gulls);
for(let k=0;k<9;k++){
  const bird=new ei();gulls.add(bird);
  for(const side of [-1,1]){
    const m=mhRegMesh(),a=[0,0,.027],b=[0,0,-.046],c=[side*.075,.026,.013],d=[side*.084,.022,-.02];
    m.tri(a,b,c,feather,0);m.tri(c,b,d,feather,0);
    m.tri(c,d,[side*.153,-.003,-.04],tip,0);
    m.tri([0,.006,.053],[side*.016,0,-.064],[0,-.008,-.028],feather,0);
    mesh(bird,m.geo(),lit,false);
  }
}
function fly(v,t){
  gulls.visible=v.y<322&&Math.abs(v.x-405)<54;
  if(!gulls.visible)return;
  gulls.children.forEach((bird,i)=>{
    const a=t*(.14+i*.007)+i*2.4;
    bird.position.set(405+(10+i)*Math.sin(a),1.03+i*.23+.26*Math.sin(a*3),269+5*Math.cos(a)+i*.4);
    bird.rotation.y=Math.atan2((10+i)*Math.cos(a),-5*Math.sin(a));
    bird.rotation.z=-.23*Math.cos(a);
    const tilt=Math.sin(t*7+i)*.49*Math.max(0,Math.cos(t*.79+i));
    bird.children[0].rotation.z=-tilt;bird.children[1].rotation.z=tilt;
  });
}
