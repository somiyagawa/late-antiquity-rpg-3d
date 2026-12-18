          // Low-cost silhouettes for distant courts, groves and gardens.
          const tree=(x,z,s=1)=>{
            const h=(.115+.05*hash(x,z))*s;
            e.prism(xi(x,z,.016*s,5),0,h+.036*s,shade,M);
            for(let i=0;i<5;i++){
              const a=i*2.4+x,r=i?.068*s:0,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;
              const y=h+(.03+.05*hash(i,x+z)+(i?0:.067))*s;
              const mid=[X,y,Z],ring=xi(X,Z,(.063+.033*hash(x+i,z))*s,6,a);
              const c=St(['#7e954f','#557340','#778443','#657e3f','#516b38'][i]);
              for(let j=0;j<6;j++){
                const p=k=>[ring[k][0],y+.014*s*Math.sin(k*19+i),ring[k][1]];
                e.tri(p(j),p((j+1)%6),[X,y+.076*s,Z],c,FO,mid);
                e.tri(p(j),p((j+1)%6),[X,y-.069*s,Z],green,FO,mid);
              }
            }
          };
          const palm=(x,z,s=1)=>{
            const h=(.248+hash(x,z)*.105)*s;
            e.prism(xi(x,z,.013*s,6),0,h,shade,M);
            for(let j=0;j<13;j++){
              const a=j*2.4+x+z,c=St(['#4d6836','#70873b','#9ca554'][j%3]);
              const point=(t,w)=>[x+s*(.15*t*Math.cos(a)-w*Math.sin(a)),h+s*t*(.12+j%3*.054-t*.193),z+s*(.15*t*Math.sin(a)+w*Math.cos(a))];
              for(const d of [-.024,.024]){
                e.tri(point(0,0),point(.45,d),point(.45,0),c,FO,[x,-1,z]);
                e.tri(point(.45,d),point(1,0),point(.45,0),c,FO,[x,-1,z]);
              }
            }
          };
