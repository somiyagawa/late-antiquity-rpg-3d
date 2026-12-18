  if(o.empory&&set){
    // The square sail is made in strips between the brails.
    const sailAt=(t,v)=>[mx+L*(.014+.113*Math.sin(t*Math.PI)*(.37+.63*Math.sin(v*Math.PI))+.006*Math.sin(39*t)*v),
      hy-v*(hy-hb)-L*.033*Math.sin(t*Math.PI)*v, Y*(2*t-1)*(.96-.061*v)];
    for(let i=0;i<24;i++)for(let j=0;j<8;j++){
      const t=i/24,u=(i+1)/24,v=j/8,w=(j+1)/8;
      const k=j===7||i===1||i===22?col(o.col):i%4===0?col('#d7b784'):linen;
      both(sailAt(t,v),sailAt(u,v),sailAt(u,w),sailAt(t,w),k);
      if(i%4===0)rod(sailAt(t,v),sailAt(t,w),L*.0015,wood);
    }
    for(const s of [0,1]){
      rod(sailAt(s,1),[xs(.19),top(.19),(.5-s)*wid(.19)],L*.0017,wood);
      rod(sailAt(s,0),[xs(.74),top(.74),(s-.5)*wid(.74)],L*.0015,wood);
    }
  }
