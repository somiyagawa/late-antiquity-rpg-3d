    // Plain skin and its broad modelling stay on the vertices. The eyes,
    // brows, lips, whiskers and strands are drawn per pixel from the bind
    // coordinates below, so that they stay sharp in conversation.
    const hairMode=curl?3:2, faceData=[];
    const colors=L.grid.map((row,j)=>{const line=[];faceData.push(line);return row.map((p,i)=>{
      const [th,a,t]=L.meta[j][i],y=(t-cy)/hu,X=a/hu,x=Math.abs(X),front=ss(.2,.52,Math.cos(th));
      const bc=whiskers(th,X,y),hc=hairAt(th,y);
      // Jaw angle, temples, width of the cranium and left-right asymmetry.
      p[0]+=a*(.028*breadth+.024*g(y,.52,.29)-.055*g(y,1.46,.287)-.003*g(y,.22,.24));
      const chin=g(y,.056,.18);
      p[2]+=hu*chin*(.142*front-.003);
      const jaw=ss(.93,.015,y);
      p[1]+=hu*jaw*(.156*(1-front)+.25*ss(.015,.82,-Math.cos(th)));
      p[2]+=.18*hu*jaw*ss(.32,.82,-Math.cos(th));
      p[0]+=hu*.037*jaw*Math.sin(th);
      // Hair also has depth over the crown.
      p[1]+=hc*under*(curl?.0062:.0042)*ss(2.05,2.72,y);
      mhFaceShape(p,FT,X,y,front,hu);
      let col=skin;
      if(front){
        const fold=g(x,.241+.29*(.78-y),.047)*g(y,.633,.15);
        const cheek=g(x,.56,.25)*g(y,1.02,.23);
        const nose=g(x,0,.15)*g(y,.90,.13);
        const under=g(x,0,.16)*g(y,.748,.034);
        const shade=.14*fold*maturity+.20*under+.12*g(x,.22,.09)*g(y,1.17,.22)+.10*g(x,0,.25)*g(y,.36,.05);
        col=skin.map((v,k)=>v*(1+front*([.10,-.050,-.070][k]*(cheek+.7*nose)-shade+.067*g(x,0,.44)*g(y,1.851,.33))));
        const furrow=g(x,.052,.035)*g(y,1.575,.102),socket=g(x,.405,.25)*g(y,1.36,.15);
        const crease=g(y,1.828+.027*Math.cos(5*X),.05)*g(x,0,.48);
        col=dim(col,1-front*(.27*socket+maturity*(.075*furrow+.093*crease+.10*g(x,.41,.2)*g(y,1.17,.03))));
      }
      if(spec.seniorPorter&&front){
        const browFold=g(y,1.72+.04*Math.cos(4*X),.042)+g(y,1.92+.04*Math.cos(5*X),.056);
        const bag=g(y,1.16+.6*(x-.39)**2,.035)*g(x,.42,.20);
        col=dim(col,1-front*(.18*browFold+.25*bag));
      }
      let fur=bc>hc?beardC:hair;
      if(spec.seniorPorter&&(hc||bc)){
        const grey=Math.max(0,Math.cos(th*33+Math.sin(11*y)*2));
        fur=mix(fur,lin('#ac9d8b'),.08+.35*grey*grey);
      }
      if(FT.grey)fur=mix(fur,lin('#a79f93'),FT.grey*(.25+.75*ss(-.2,.9,Math.cos(th*29+Math.sin(9*y)*2.3+slip))));
      line.push([X,y,front,hairMode,hc,bc,(f?1.2:beard==='short'?.84:.97)+2*Math.floor(FT.age*20),0,...fur]);
      return col;
    })});
    mhSheet(parts.head,L.grid,{axis:()=>[0,cy+hu*1.3,zh],vcol:(j,i)=>colors[j][i],face:(j,i)=>faceData[j][i],
      tone:(j,i)=>.82+.18*ss(0,.24,(L.meta[j][i][2]-cy)/hu)});
