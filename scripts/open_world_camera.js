// Third-person camera: fixed at character height, independent of the diorama's
// site-specific sightseeing offsets. Shorten toward the player at obstructions.
function mhWalkCamera(dt, pos, width, height) {
  const scale=It?.fieldFigureScale||1, factor=height>width?1.15:1;
  const pitch=yt(C.pitchT,.04,.63), yaw=C.yaw;
  const desired=scale*yt(C.walkDist||3.6,1.9,5.8)*factor;
  const headY=pos.y+scale*.78, targetX=pos.x, targetZ=pos.z;
  const dx=-Math.sin(yaw)*Math.cos(pitch)*desired, dz=Math.cos(yaw)*Math.cos(pitch)*desired;
  const dy=Math.sin(pitch)*desired+scale*.42;
  const grid=It?.grid, blocked=(x,y,z)=>{
    if(Ie.length&&Gc(Ie,x,y,z))return true;
    const ch=grid?.[Math.round(z)]?.[Math.round(x)];
    if(ch&&'FRW#BCTHML'.includes(ch)&&y<H(x,z)+scale*1.35)return true;
    return qe?.heightAt&&y<qe.heightAt(x,z)+scale*.16;
  };
  let safe=1;
  for(let j=1;j<=24;j++){const f=j/24;if(blocked(targetX+dx*f,headY+dy*f,targetZ+dz*f)){safe=Math.max(.06,(j-1)/24-.035);break}}
  // The passable cells do not block the camera, but the lintel above
  // them hides the west relief in O or the naos in P. Stay inside when facing west.
  const fromP=pos.x>=10;
  const seated=It?.id==='temple_medinet_habu'?
    yt(1-Math.abs(pos.z-1),0,1)*yt(2.5-Math.abs(pos.x-(fromP?12.5:7.5)),0,1)*yt(2*Math.cos(yaw)-1,0,1):0;
  if(seated)safe-=seated*Math.max(0,safe-.40/desired);
  // Frame the side walls of O and both ends of P above the player.
  const sideWall=It?.id==='temple_medinet_habu'?
    yt(1-Math.abs(pos.z-1)-(Math.abs(Math.abs(pos.x-(fromP?12.5:7.5))-1.5)),0,1)*
    yt(2*Math.sign(pos.x-(fromP?12.5:7.5))*Math.sin(yaw)-1,0,1):0;
  if(sideWall)safe-=sideWall*Math.max(0,safe-.26/desired);
  // Look east from the two blind bays of P or the continuous wall of N.
  const breadBay=yt(1-Math.abs(pos.z-3)-Math.max(0,Math.abs(pos.x-1.5)-.5),0,1);
  const cloth=It?.id==='temple_medinet_habu'?
    Math.max(breadBay,yt(1-Math.abs(pos.z-1)-Math.abs(Math.abs(pos.x-12.5)-1.5),0,1))*
    yt(-1-2*Math.cos(yaw),0,1):0;
  if(cloth)safe-=cloth*Math.max(0,safe-.39/desired);
  // L and N share a blocked side cell. Face the near jamb from either side.
  // The neighbour occupies (4,3), so inspect the N face from (3,3).
  const fromN=pos.x<5;
  const vestibule=It?.id==='temple_medinet_habu'?
    yt(1-Math.abs(pos.z-3)-Math.abs(pos.x-(fromN?3:6)),0,1)*
    yt(2*Math.sign(5-pos.x)*Math.sin(yaw)-1,0,1):0;
  if(vestibule)safe-=vestibule*Math.max(0,safe-.41/desired);
  C.walkBoom=Math.min(safe,(C.walkBoom??1)+(safe-(C.walkBoom??1))*(1-Math.exp(-dt*7)));
  const d=C.walkBoom;
  o.position.set(targetX+dx*d,headY+dy*d,targetZ+dz*d);
  C.focus.copy(pos); C.look.set(targetX+Math.sin(yaw)*scale*.65,headY-scale*.22,targetZ-Math.cos(yaw)*scale*.65);
  // Keep the upper relief in frame only on the approach from the east.
  if(It?.id==='temple_medinet_habu'){
    const east=1.36*yt((pos.z-7)/2,0,1)*yt(2-Math.abs(pos.x-8),0,1);
    // Tilt up again inside the ambulatory, fading before the new lintel.
    const inner=.65*yt(2-Math.abs(pos.z-5.5)*2,0,1)*yt(1.6-Math.abs(pos.x-7.5),0,1);
    // In L the camera retracts against the east wall. Lift the lens
    // above the player's head only in the two blind side bays.
    const west=yt(1-Math.abs(pos.z-3),0,1)*yt(1-Math.abs(Math.abs(pos.x-7.5)-1.5),0,1)
      *yt(1-2*(1-Math.cos(yaw)),0,1);
    // Look back at the return face of the door from the one-cell-deep sanctuary.
    const inside=yt(1-Math.abs(pos.z-1),0,1)*yt(2.5-Math.abs(pos.x-7.5),0,1)
      *yt(-1-2*Math.cos(yaw),0,1);
    o.position.y+=.69*(west+inside)+.63*seated+.46*sideWall+.72*cloth+(fromN?.86:.58)*vestibule;
    C.look.y+=(east+inner)*Math.max(0,Math.cos(yaw))+1.10*west+1.05*seated+.74*sideWall+1.15*cloth+(fromN?1.14:1.00)*vestibule+inside*(.84+.66*yt(1.5-Math.abs(pos.x-7.5),0,1));
  }
  C.dist=desired*d;dn.visible=false;Jn.update(dt,1);On.intensity=0;
  // The blind bay is less than a tile deep. Fit the 1.68-high register
  // while looking back, then ease into the ordinary lens on turning away.
  const normalFov=height>width?69:63;
  // Look up the ramp from the approach. Restore the ordinary lens near
  // the door, on turning aside, or when the boom is forced against a wall.
  const gate=It?.id==='pharos_court'?
    yt((pos.z-2)/5,0,1)*yt(2*Math.cos(yaw)-1,0,1)*yt((C.dist/scale-1.9)/1.4,0,1):0;
  C.look.y+=gate*scale*1.69;
  const fov=normalFov+(72-normalFov)*gate+(98-normalFov)*cloth+(fromN?0:99-normalFov)*vestibule;
  if(o.fov!==fov||o.near!==.025){o.fov=fov;o.near=.025;o.updateProjectionMatrix()}
  o.lookAt(C.look);
}

// Only hide a companion while they stand between the player and the lens.
function mhWalkOccludes(follower,player) {
  if(te.active||me.e>=.01||It?.isSeaVoyage)return false;
  const x=o.position.x-player.x,z=o.position.z-player.z,length=Math.hypot(x,z);
  if(length<.01)return false;
  const a=follower.x-player.x,b=follower.z-player.z;
  const along=(a*x+b*z)/length,side=Math.abs(a*z-b*x)/length;
  return along>0 && along<length && side<.36*(It?.fieldFigureScale||1);
}
