// Project the route door north to the quay. No new walkable cells.
function eastLanding(){
  const m=mhRegMesh(),oak=Ee('#83522f'),wet=Ee('#422d20'),tan=Ee('#c39961');
  const beam=(a,b,r,c)=>m.seg(a,b,r,r,c,0,0,8);
  const timber=(...args)=>plank(m,...args);
  const cord=(a,b,dip)=>{
    const pt=t=>a.map((q,k)=>q+(b[k]-q)*t-(k===1?dip*4*t*(1-t):0));
    for(let j=0;j<9;j++)beam(pt(j/9),pt((j+1)/9),.006,tan);
  };
  // Water at -.25. Cross beams bear on paired piles. A dark band at
  // splash height breaks the exposed lengths below the boards.
  for(const z of [-.18,-.66,-1.14]){
    for(const x of [-.206,.206]){
      const post=(y,h,r,c)=>beam([x,y,z],[x,h,z],r,c);
      post(-.54,-.166,.034,wet);post(-.166,.177,.033,oak);
      m.seg([x,.177,z],[x,.18,z],.033,0,tan,0,0,8);
      for(let j=0;j<4;j++)post(.096+.01*j,.106+.01*j,.037,j%2?tan:light);
      beam([x,-.15,z],[x*.14,.033,z],.018,oak);
    }
    timber(0,.026,z,.48,.038,.052,wet);
  }
  for(const x of [-.134,.134])timber(x,.055,-.64,.042,.027,1.34,oak);
  const boards=['#be8c57','#a77649','#c09362','#ab8156','#b38556'].map(c=>Ee(c));
  for(let i=0;i<22;i++){
    const z=.012-i*.06,half=.171+.004*Math.sin(i*4);
    timber(0,.079,z,2*half,.021,.058,boards[i%5]);
    for(const x of [-.134,.134])timber(x,.09,z,.007,.002,.007,wet);
    timber(.055*Math.sin(i),.0899,z+.012,.13,.001,.002,oak);
  }
  // Lines return to two timber bitts at the ship's rail. The last board
  // overlaps the gunwale. Coordinates relative to (415.68,0,279.5).
  for(const [side,x,y,z] of [[-1,-.76,.154,-1.47],[1,1.54,.076,-1.43]]){
    beam([x,y-.034,z],[x,y+.088,z],.019,wet);
    cord([side*.206,.118,-1.14],[x,y+.054,z],.059);
  }
  const stage=mesh(root,m.geo());
  stage.position.set(415.68,0,279.5);
  streetDetails.push(stage);
}
eastLanding();
