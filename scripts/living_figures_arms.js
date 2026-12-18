// Shape the limb in its own bind space. The independent elbow and shoulder
// pivots keep the original grip, gait and carrying animations.
const fabricLong = coverU && sleeve === 'long';
const phase = ((Number(spec.seed)||0)%89)*.71 + s*1.3;
function shapeArm(loft,upperArm,cloth){
  const shade=[];
  for(let j=0;j<loft.grid.length;j++){
    const row=loft.grid[j],rowShade=[];
    for(let i=0;i<row.length;i++){
      const a=row[i], t=a[1], th=loft.meta[j][i][0];
      const outer=s*Math.sin(th),front=Math.cos(th), inward=Math.max(0,-outer);
      let value=1;
      if(upperArm){
        // Deltoid flares at the outside, tapers down the upper arm.
        const cap=mhBell(t,-.017,.034), taper=mhBell(t,-.062,.024);
        const biceps=mhBell(t,-.099,.039), hollow=mhBell(t,-.151,.022);
        a[0]+=s*.0035*cap;
        a[0]*=1+.084*cap-.056*taper+.046*biceps-.066*hollow;
        a[2]*=1+.103*cap+.12*biceps-.054*hollow;
        a[2]+=.0025*biceps-.002*hollow;
        // Fall of the shoulder from collar to upper arm.
        a[1]-=.004*outer*mhBell(t,.008,.032);
        value-=.24*inward*mhBell(t,-.044,.082)+.12*hollow*Math.max(0,front);
        if(!cloth&&coverU)value-=.28*mhBell(t,sleeve==='elbow'?-.15:-.074,.032);
      }else{
        // Broad extensor mass and raised wrist bones, flatter on the inside.
        const bulge=mhBell(t,-.048,.033), joint=mhBell(t,-.128,.012);
        a[0]+=s*(.0026*bulge+.0013*joint);
        a[0]*=1+.10*bulge+.08*joint;
        a[2]*=1+.135*bulge+.075*joint;
        a[2]+=.0023*bulge;
        value-=.14*inward+.08*mhBell(t,-.009,.021);
      }
      if(cloth){
        const seam=upperArm?-.17:-.135;
        const crease=mhBell(t,seam,.046)*Math.cos((t-seam)*145+front*1.4+outer);
        const ripple=Math.sin(4*th+.8*Math.sin(t*36+phase)+phase);
        const drape=1+.046*ripple+.075*crease;
        a[0]*=drape;a[2]*=drape;
        value*=1+.071*ripple+.098*crease;
      }
      rowShade.push(value);
    }
    shade.push(rowShade);
  }
  return (j,i)=>shade[j][i];
}
