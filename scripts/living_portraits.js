    // The camera can approach named characters. Keep the sampling cost on
    // walk-by figures comparable to the old rig, with finer rows at the eyes.
    const g=mhBell, ss=mhStep, detailed=spec.nearPortrait;
    const seed=Number(spec.seed)||0, variation=k=>Math.sin((seed%65521)*k+2*k);
    const bridge=variation(5.3), breadth=variation(3.7), lips=variation(2.7);
    const maturity=spec.seniorPorter?1.22:spec.quayHand?.95:.15+.38*(1+variation(2.1));
    const curl=hs==='curly', slip=variation(7.1);
    const whiskers=(th,X,y)=>beardCov(th,X,y)*ss(1.45,1.19,y)*(.77+.23*ss(.38,.54,Math.abs(X)));
    const rows=[0,.068,.14,.215,.285,.35,.402,.447,.48,.504,.521,.544,.573,.604,.655,.714,.762,.791,.825,.87,.928,1.01,1.085,1.16,1.211,1.242,1.258,1.275,1.294,1.312,1.33,1.349,1.366,1.382,1.405,1.43,1.47,1.506,1.55,1.584,1.623,1.676,1.76,1.88,2.01,2.12,2.2,2.29,2.41,2.54,2.66,2.75,2.8,2.82];
    const ys=rows.filter((_,i)=>detailed||![3,9,13,20,27,30,33,38,42,52].includes(i)).map(y=>cy+hu*y);
    const az=[0];
    for(let a=1;a<=(detailed?20:13);a++)az.push(44*a/(detailed?20:13));
    az.push(...(detailed?[50,57,66,75,86,99,115,130,146,162]:[51,60,70,81,94,109,127,146,164]));
    const angles=[...az.slice(1).reverse().map(a=>-a),...az,180].map(a=>a*Math.PI/180);
    const hairAt=(th,Y)=>hairCov(th,Y+.045*Math.sin(7*th+slip)+.023*Math.sin(16*th)+.07*maturity*Math.abs(Math.sin(2*th)));
    const strand=(th,Y)=>Math.sin(th*18+Y*5+slip+1.65*Math.sin(Y*12+th*7));
    // Only hair and beard grow along the radius. Send the bridge and malar
    // planes forward, so sockets and brows never distort the side profile.
    const L=mhLoft(hk,ys,angles,{relief:(th,t,a)=>{
      const Y=(t-cy)/hu,X=a/hu,h=hairAt(th,Y),b=whiskers(th,X,Y);
      let relief=b*beardT*(.74+.075*Math.sin(X*31+Y*18));
      if(h)relief+=(1-b)*h*(curl?.0062:.0042)*(1+(curl?.33:.12)*strand(th,Y)+.1*Math.cos(th*11-Y*8))*ss(2.83,2.59,Y);
      return relief;
    },lift:(th,t,a)=>{
      const c=Math.cos(th);
      if(c<.12)return 0;
      const X=a/hu,x=Math.abs(X),y=(t-cy)/hu;
      const d=mhLivingFace(X,y,!f)+.019*g(x,0,.25)*g(y,.33,.055);
      const orbit=g(x,.43,.21),malar=g(x,.53,.225),tip=g(x,0,.136);
      const eye=1.29+.025*(x-.41);
      const cut=(.025+.015*maturity)*g(x,.244+.26*(.8-y),.068)*g(y,.647,.165);
      const chin=(.094+.027*breadth)*g(x,0,.37)*g(y,.205,.199);
      const plane=(.058+.019*slip)*malar*g(y,1.051,.237)-.044*malar*g(y,.688,.21);
      const bridgeRise=(-.058+.035*bridge)*tip*g(y,.962,.21);
      const bulb=.076*g(x,0,.119)*g(y,.929,.077)+.039*g(x,.152,.056)*g(y,.858,.061);
      const slant=.063*orbit*g(y,eye,.106)-.031*orbit*g(y,eye+.144,.052)+.016*g(x,.419,.193)*g(y,1.382,.021);
      const philtrum=.017*(g(x,.061,.038)-g(x,0,.03))*g(y,.673,.063);
      const bow=.019*g(x,.084,.044)*g(y,.584,.049)+.041*g(x,0,.2)*g(y,.486,.079);
      return hu*ss(.12,.59,c)*(faceK*d+chin+plane-cut+bridgeRise+bulb+slant+philtrum+bow);
    }});
    const white=lin('#c2afa0'), iris=lin('#54341c'), lash=lin('#27160e');
    const lipC=mix(skin,lin('#903f37'),.29+.07*lips);
    const colors=L.grid.map((row,j)=>row.map((p,i)=>{
      const [th,a,t]=L.meta[j][i],y=(t-cy)/hu,X=a/hu,x=Math.abs(X),front=ss(.2,.52,Math.cos(th));
      // Jaw angle, temples, width of the cranium and left-right asymmetry.
      p[0]+=a*(.028*breadth+.024*g(y,.52,.29)-.055*g(y,1.46,.287)-.003*g(y,.22,.24));
      const chin=g(y,.056,.18);
      p[2]+=hu*chin*(.142*front-.003);
      const jaw=ss(.93,.015,y);
      p[1]+=hu*jaw*(.156*(1-front)+.25*ss(.015,.82,-Math.cos(th)));
      p[2]+=.18*hu*jaw*ss(.32,.82,-Math.cos(th));
      p[0]+=hu*.037*jaw*Math.sin(th);
      let col=skin;
      if(front){
        const fold=g(x,.241+.29*(.78-y),.047)*g(y,.633,.15);
        const cheek=g(x,.56,.25)*g(y,1.046,.21);
        const base=g(x,0,.22)*g(y,.768,.042);
        const shade=.173*fold*maturity+.28*base+.15*g(x,.22,.09)*g(y,1.15,.25)+.125*g(x,0,.27)*g(y,.36,.046);
        col=skin.map((v,k)=>v*(1+front*([.115,-.056,-.088][k]*cheek-shade+.067*g(x,0,.44)*g(y,1.851,.33))));
        const nostril=g(x,.126,.055)*g(y,.797,.027);
        const furrow=g(x,.052,.035)*g(y,1.575,.102);
        const crease=g(y,1.828+.027*Math.cos(5*X),.05)*g(x,0,.48);
        col=dim(col,1-front*(.82*nostril+maturity*(.12*furrow+.093*crease)));
        const seam=.52+.008*g(x,.085,.05)-.009*g(x,.255,.073)+.009*lips*g(x,.235,.076);
        const w=ss(.303,.205,x),line=g(y,seam,.013)*w;
        col=mix(col,lipC,w*g(y,seam,.069)*front);
        col=dim(col,1-front*(.74*line+.29*g(x,.262,.041)*g(y,.505,.026)));
        const u=(x-.405)/.188,au=Math.abs(u),k=Math.max(0,1-u*u);
        const corner=1.295+.018*u+.007*slip*Math.sign(X);
        const hi=corner+.079*Math.pow(k,.71),lo=corner-.045*Math.pow(k,.88);
        const socket=g(x,.405,.255)*g(y,1.355,.167);
        col=dim(col,1-.39*front*socket);
        if(au<1.4){
          const h=ss(1.23,.72,au);
          const lower=g(y,lo-.043,.025),crease=g(y,hi+.058,.022);
          col=dim(col,1+front*h*(.13*lower-.31*crease-.24*g(y,lo-.082,.026)*maturity));
          const d=Math.hypot(x-.4,y-1.311);
          const rim=ss(.084,.067,d),pupil=ss(.046,.027,d);
          let eye=mix(white,dim(iris,.52+.69*g(d,.055,.022)),rim);
          eye=dim(eye,(1-.86*pupil)*(.46+.39*ss(0,.069,hi-y)));
          const glint=g(X,Math.sign(X)*.401+.022,detailed?.014:.023)*g(y,1.33,.013);
          eye=mix(eye,white,glint*.8);
          col=mix(col,eye,front*ss(-.003,.01,Math.min(hi-y,y-lo))*ss(1,.88,au));
          col=mix(col,lash,h*front*(.96*g(y,hi,.016)+.41*g(y,lo,.01)));
        }
        const arch=1.498+.068*g(x,.508,.246)-.052*g(x,.775,.114)+.015*slip*Math.sign(X);
        const brow=g(y,arch,.042+.014*g(x,.24,.16))*ss(.126,.22,x)*ss(.785,.595,x);
        col=mix(col,hair,brow*front*.93);
      }
      if(spec.seniorPorter&&front){
        const browFold=g(y,1.72+.04*Math.cos(4*X),.042)+g(y,1.92+.04*Math.cos(5*X),.056);
        const bag=g(y,1.16+.6*(x-.39)**2,.035)*g(x,.42,.20);
        col=dim(col,1-front*(.18*browFold+.25*bag));
      }
      const bc=whiskers(th,X,y),hc=hairAt(th,y);
      if(bc){
        const tuft=.5+.5*Math.sin(44*th+11*y+2*Math.sin(8*th-y*18));
        col=mix(col,dim(beardC,.84+.76*tuft),bc*(beard==='short'?.68+.19*tuft:.94));
      }
      if(hc){
        const tuft=strand(th,y);
        col=mix(col,dim(hair,1+.45*tuft+.24*Math.cos(y*22-th*5)),hc);
      }
      if(spec.seniorPorter&&(hc||bc)){
        const grey=Math.max(0,Math.cos(th*33+Math.sin(11*y)*2));
        col=mix(col,lin('#ac9d8b'),Math.max(hc,bc)*(.08+.35*grey*grey));
      }
      return col;
    }));
    mhSheet(parts.head,L.grid,{axis:()=>[0,cy+hu*1.3,zh],vcol:(j,i)=>colors[j][i],
      tone:(j,i)=>.82+.18*ss(0,.24,(L.meta[j][i][2]-cy)/hu)});
