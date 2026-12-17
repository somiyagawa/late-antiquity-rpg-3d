// The polychrome pattern is a conjectural Roman-style decoration, NOT an
// archaeological transcription of the Antonine Baths. It is self-contained
// veneer on the existing hall floor/entablature and does not alter collisions.
if(!city){
 const pale='#e3d5b4',dark='#334f4d',wine='#975e4b',gold='#bb9561';
 const flat=(x,z,w,d,c,y=.041)=>box(x,y,z,w,.003,d,c);
 // Continuous opus-sectile-inspired dark/cream border.
 for(const x of [-1.16,1.16]){
  flat(x,0,.14,5.55,dark);flat(x-.09,0,.024,5.55,gold);flat(x+.09,0,.024,5.55,gold);
  for(let j=0;j<14;j++){
   const z=-2.60+j*.40, y=.046;
   quad([x-.059,y,z],[x,y,z+.13],[x+.059,y,z],[x,y,z-.13],pale);
  }
 }
 for(const z of [-2.78,2.78])flat(0,z,2.46,.13,dark);
 // A sequence of original geometric medallions, laid flush over the tiles.
 for(const z of [-1.85,0,1.85]){
  flat(0,z,.78,.78,dark);
  flat(0,z,.70,.70,pale,.043);
  let y=.049;
  quad([-.31,y,z],[0,y,z+.31],[.31,y,z],[0,y,z-.31],wine);
  y+=.002;
  quad([-.19,y,z],[0,y,z+.19],[.19,y,z],[0,y,z-.19],gold);
  y+=.002;
  quad([-.09,y,z],[0,y,z+.09],[.09,y,z],[0,y,z-.09],dark);
 }
 // Narrow colour bands atop the existing granite columns; no additional walls.
 for(const x of [-1.36,1.36])for(let j=0;j<4;j++){
  const z=-2.76+j*1.84;
  box(x,.142,z,.54,.035,.54,gold);
  box(x,2.015,z,.65,.025,.63,dark);
 }
 // Pool coping, with a contrast stripe set into the existing edge.
 for(const x of [3.03,5.21])box(x,.14,0,.07,.007,5.70,dark);
 for(const z of [-2.90,2.90])box(4.12,.14,z,2.11,.007,.07,dark);
}
