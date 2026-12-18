          // A local working circuit in the open water between the Emporion
          // berth and the existing deep-water routes. No traveller exits.
          const circuit=round([[77.45,53.6],[78.7,52.84],[84,52.87],[85.5,53.24],[84.4,54.12],[78.6,54.05]],true);
          if(circuit.every(([x,y])=>wetP(x,y,.44)))for(const [phase,len,col] of [[.14,.61,'#933429'],[.64,.46,'#136268']]){
            fleet.push({id:'s'+fleet.length,kind:'merchant',len,sail:'set',col,empory:true,
                        path:circuit,loop:true,ph:phase,v:.123});
          }
          // Fixed ship opposite the existing Gaza route. Append after the
          // seeded fleet so the routes and appearance of other ships survive.
          fleet.push({id:'emporionEast',kind:'merchant',x:82.86,z:55.13,h:0,
                      len:.92,sail:'furled',col:'#226063',boarding:true});
