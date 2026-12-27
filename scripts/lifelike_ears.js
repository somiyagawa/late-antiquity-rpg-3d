    // The ears: a shell with its rolled rim, the hollow and the lobe.
    for (const s of [-1, 1]) {
      const covered = (spec.head === 'veil' || (hasHair && (hs === 'long' || (f && hs === 'bun'))));
      if(!covered){
        const n=detailed?18:10, vs=detailed?[0,.22,.42,.55,.68,.8,.9,1,1.04]:[0,.42,.62,.8,1,1.04];
        const G=vs.map((v,j)=>mhRing(n).map(q=>{
          const c=Math.cos(q),up=Math.sin(q),low=mhStep(-.15,-.95,up);
          // Egg-shaped outline, broad above, drawn in to the lobe.
          const back=c*(.205-.095*low)*v, high=up*(.37-.02*low)*v;
          const end=j===vs.length-1;
          let out=.035+.15*mhStep(-.22,.24,back);
          out+=-.085*mhBell(v,.12,.36)*(1-.8*low)+.028*mhBell(v,.62,.12)*(1-low)-.022*mhBell(v,.79,.08)*(1-low)+.045*mhBell(v,.94,.09)*(1-.4*low);
          if(end)out-=.12;
          return [s*hu*(.885+out*(1+.12*FT.age))*(1+.034*FT.wid),cy+hu*(1.21+high*(1+.10*FT.age)),zh+hu*(-.20-back-.10*high)];
        }));
        mhSheet(parts.head,G,{axis:()=>[s*hu*.6,cy+hu*1.21,zh-hu*.2],vcol:(j,i)=>{
          const v=vs[j],up=Math.sin(i*2*Math.PI/n);
          return dim(mix(skin,lin('#a4503e'),.12),1-.50*mhBell(v,.1,.3)*(up<-.5?.4:1)-.26*mhBell(v,.79,.07)-(j===vs.length-1?.3:0));
        }});
      }
