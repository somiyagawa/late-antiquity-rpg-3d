        // Small conjectural work yards on Pharos. Only reserve actual house
        // footprints, before the resident and animal path generators run.
        // Keep all original five-tile grid centres and cross streets open.
        z.pharosYards=[];
        for(const [x,y,face] of [
          [278,143,1],[290,138,3],[275,130,1],[288,123,3],[293,120,0],
          [273,108,1],[280,103,1],[290,100,3],[298,110,2],[300,108,0],
          [280,90,1],[293,85,3],[295,70,0],[303,78,2],[308,70,0],
          [313,60,1],[308,53,0],[315,48,1],[323,48,3],[333,38,0],
          [345,33,0],[358,30,0],[373,30,0],[380,28,0],[410,33,3]
        ]){
          if(![y,y+1].every(j=>z.grid[j]?.slice(x,x+2)==='..'))continue;
          if([...z.npcs,...z.furniture,...z.landmarks,...z.districtDoors].some(q=>Math.abs(q.x-x-.5)<2&&Math.abs(q.y-y-.5)<2))continue;
          for(const j of [y,y+1])z.grid[j]=z.grid[j].slice(0,x)+'LL'+z.grid[j].slice(x+2);
          z.pharosYards.push([x+.5,y+.5,face]);
        }
