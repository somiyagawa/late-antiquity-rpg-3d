// Low street-side stock beside the fictional apprentice. The rack and the
// exact corner are reconstruction; closed rolls, containers and blank title
// tags make the activity legible without inventing a Greek inscription.
function bookCorner(){
  const stall=It.bookStall;
  if(!stall)return;
  const m=mhRegMesh(),wood=Ee('#795033'),edge=Ee('#3f2d22');
  const paper=[Ee('#ddc58f'),Ee('#ecd9a8'),Ee('#cdb27b')];
  plank(m,0,.54,0,2.86,.16,.92,wood);
  plank(m,0,.98,.38,2.96,.72,.12,edge);
  for(const x of [-1.33,1.33])plank(m,x,.58,0,.12,.92,1.02,edge);
  const roll=(x,y,z,len,k)=>{
    m.seg([x-len/2,y,z],[x+len/2,y,z],.082,.082,paper[k%3],0,0,12);
    m.seg([x-len/2-.012,y,z],[x-len/2+.008,y,z],.087,.087,edge,0,0,12);
    const tx=x+len/2+.09;
    plank(m,tx,y-.18,z+.015,.18,.29,.025,paper[(k+1)%3]);
    m.seg([x+len/2,y,z],[tx,y-.03,z+.012],.009,.006,edge,0,0,5);
  };
  for(let row=0;row<3;row++)for(let col=0;col<4;col++)
    roll(-.88+col*.58,.71+row*.21,.22,row%2?.39:.43,row*4+col);
  // Two cylindrical capsae, shown closed; their exact material and fittings
  // are not asserted for third-century Alexandria.
  for(const [x,c] of [[-1.77,0],[1.74,1]]){
    m.seg([x,.08,-.09],[x,.74,-.09],.31,.33,paper[c],0,0,16);
    m.seg([x,.75,-.09],[x,.79,-.09],.35,.35,edge,0,0,16);
    m.seg([x,.21,-.09],[x,.24,-.09],.34,.34,edge,0,0,16);
  }
  const prop=mesh(root,m.geo());
  prop.position.set(stall.x,H(stall.x,stall.y),stall.y);
  prop.rotation.y=Math.PI/2;
  prop.scale.setScalar(stall.scale);
  streetDetails.push(prop);
}
bookCorner();
