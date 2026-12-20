          // The basin and its fittings are conjectural. The four walks end
          // at the coping. Leave all raised details within the five locked tiles.
          {
            const below=[28,-1,25], joint=St('#a6967d'), wash=St('#928b6f');
            const shade=(c,f)=>c.map(k=>k*f);
            for(let side=0;side<4;side++){
              const dx=[0,1,0,-1][side], dz=[-1,0,1,0][side];
              const pt=(u,r,y)=>[28+dx*r-dz*u,y,25+dz*r+dx*u];
              const strip=(a,b,r,s,y,c)=>e.quad(pt(a,r,y),pt(b,r,y),pt(b,s,y),pt(a,s,y),c,PL,below);
              const end=[13.5,16,15,11.05][side];
              strip(-.8,.8,2.44,end,.017,joint);
              for(const d of [-1,1]){
                const u=d*.36;
                strip(d*.717,d*.786,2.44,end,.021,stone);
                for(let r=2.44;r<end;){
                  let s=r+.83+.44*hash(d*13+side,r);
                  if(end-s<.46)s=end;
                  strip(u-.351,u+.351,r+.005,s-.005,.022,shade(path,.89+.09*hash(r,d)));
                  r=s;
                }
              }
              // Damp inner face and a narrow tide mark below the overhang.
              const mid=pt(0,2.32,.39);
              const face=(r,lo,hi,c)=>e.quad(pt(-r,r,lo),pt(r,r,lo),pt(r,r,hi),pt(-r,r,hi),c,PL,mid);
              face(2.46,.072,.32,stone);
              face(2.46,.013,.072,wash);
              face(2.19,.27,.35,St('#65796a'));
              face(2.19,.35,.38,wash);
              // Mitred corners, alternating slab lengths and worn arrises.
              for(let j=0;j<7;j++){
                const bound=i=>2*i/7-1+(i&&i<7?.056*(hash(side,i)-.5):0);
                const a=bound(j), b=bound(j+1);
                const colour=shade(lime2,.9+.14*hash(j,side+1));
                const band=(r,s,y,t,c)=>e.quad(pt(a*r,r,y),pt(b*r,r,y),pt(b*s,s,t),pt(a*s,s,t),c,M,mid);
                band(2.19,2.49,.32,.32,stone);
                band(2.49,2.49,.32,.435,shade(colour,.88));
                band(2.49,2.47,.435,.45,colour);
                band(2.47,2.17,.45,.45,colour);
                band(2.17,2.15,.45,.435,colour);
                band(2.15,2.15,.435,.38,stone);
                band(2.15,2.19,.38,.38,wash);
                e.quad(pt(a*2.17,2.17,.452),pt(a*2.17+.008,2.17,.452),
                  pt(a*2.47+.008,2.47,.452),pt(a*2.47,2.47,.452),joint,PL,below);
              }
            }
            // Shallow facets catch the daylight. The still water is recessed
            // beneath the stone lip, with a darker band beside the masonry.
            const surface=(i,j)=>{
              const x=(i-8)*2.19/8, z=(j-8)*2.19/8;
              return [28+x,.326+.004*Math.sin(x*7+z*12)+.005*hash(i,j),25+z];
            };
            for(let i=0;i<16;i++)for(let j=0;j<16;j++){
              const edge=Math.min(i,j,15-i,15-j);
              const c=water.map((v,k)=>v*(.73+.12*Math.min(2,edge)+.06*hash(i,j))+(k===1?.036:0));
              e.quad(surface(i,j),surface(i+1,j),surface(i+1,j+1),surface(i,j+1),c,PL,below);
            }
            for(let j=0;j<57;j++){
              const x=26.14+3.72*hash(j,3), z=23.04+3.92*hash(j,8);
              const l=.036+.134*hash(j,11);
              e.tri([x-l,.338,z],[x,.338,z+.014],[x+l,.338,z-.009],
                j%5?St('#78a7a4'):St('#b4cfc0'),PL,below);
            }
            // An open, two-handled water jar on the south-west corner.
            const clay=St('#b36843'), dark=St('#693d2b'), pot=h.we.pottery;
            const centre=[25.72,.58,27.28];
            const ring=(i,y,r)=>[centre[0]+r*Math.cos(i*Math.PI/6),.45+y,centre[2]+r*Math.sin(i*Math.PI/6)];
            const profile=[[0,.061],[.026,.062],[.139,.119],[.201,.103],[.252,.054],[.297,.053],[.308,.065],[.326,.062],[.326,.045]];
            for(let i=0;i<12;i++){
              for(let j=1;j<profile.length;j++){
                const a=profile[j-1], b=profile[j];
                e.quad(ring(i,...a),ring(i+1,...a),ring(i+1,...b),ring(i,...b),j===5?dark:clay,pot,centre);
              }
              e.tri(ring(i,.326,.045),ring(i+1,.326,.045),ring(i,.302,0),St('#331f16'),pot,below);
            }
            for(const d of [-1,1]){
              box(25.72+d*.113,.645,27.28,.023,.093,.026,clay,pot);
              box(25.72+d*.08,.72,27.28,.08,.02,.026,clay,pot);
            }
          }
