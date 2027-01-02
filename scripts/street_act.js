if(this.spec.alexWalk)mhAlexPose(this,s,t);
        else if(this.spec.walkJoints){
          const k=this.routeMotion?.pace??yt(this.speed/(.66*this.root.scale.x),0,1);
          const run=mhStep(.94,2.45,this.speed/this.root.scale.x);
          mhFootfall(this,s,e,run,k);
        }
        if(this.routeMotion?.pivot){
          // Two alternating placements and a glance into the turn.
          const {turn,pivot}=this.routeMotion;
          o.head.rotation.y+=.29*pivot*Math.sign(Math.sin(this.targetHeading-this.heading));
          for(const l of o.legs){
            const q=yt(2*turn-(l.side<0?0:1),0,1);
            const pick=Math.sin(Math.PI*q)**2;
            l.hip.rotation.x-=.24*pick;l.knee.rotation.x+=.48*pick;
            const foot=l.knee.userData.ankle;
            if(foot)foot.rotation.x-=.24*pick;
          }
        }
        if(this.streetLook!==undefined)mhStreetGlance(this,o,t,e);
        if(this.apisVisit)mhApisGesture(this,o);
