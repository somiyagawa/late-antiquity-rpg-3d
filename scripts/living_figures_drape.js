// Reuse the tunic's cross sections. Ease cloth over the shoulder blades
// and under the belt, with creases running outwards from the waist.
const clothPhase=((Number(spec.seed)||0)%97)*.45;
function bodyTone(loft,skirt){
  const tones=[];
  for(let j=0;j<loft.grid.length;j++){
    const shade=[],row=loft.grid[j];
    for(let i=0;i<row.length;i++){
      const q=row[i], t=q[1], th=loft.meta[j][i][0],x=Math.abs(q[0]);
      const c=Math.cos(th),side=Math.abs(Math.sin(th));
      const waist=mhBell(t,.071,.018);
      const crease=Math.cos(th*9+clothPhase+Math.sin(th*3)*.8+(t-.07)*22);
      let value=1;
      if(skirt){
        // A hem drawn up in uneven scallops over the legs. Its low edge
        // stays above the original ground clearance, even when walking.
        const edge=mhBell(t,hemY,.085);
        q[1]+=edge*(.0045+.0029*Math.sin(th*5+clothPhase)+.0015*Math.cos(9*th));
        value-=.17*mhBell(t,hemY+.003,.008);
      }else{
        const scapula=mhBell(x,.055,.028)*mhBell(t,.218,.044);
        const armpit=mhBell(x,.102*bw,.035)*mhBell(t,.197,.053);
        const clavicle=mhBell(t,.26+.16*x,.015);
        if(c<0)q[2]-=.0038*scapula;
        if(c>0)q[2]+=.0027*clavicle*mhBell(x,.046,.033);
        q[1]-=.005*side*mhBell(t,.269,.03);
        value-=.28*armpit+.14*mhBell(x,0,.048)*mhBell(t,.279,.029);
      }
      if(!bare&&d.belt!==false){
        const gathers=mhBell(t,.11,.051)+.7*mhBell(t,.031,.023);
        const amplitude=.033*crease*gathers;
        q[0]*=1+amplitude;q[2]*=1+amplitude;
        value*=1-.21*waist+.105*crease*gathers;
      }
      shade.push(value);
    }
    tones.push(shade);
  }
  return (j,i)=>tones[j][i];
}
