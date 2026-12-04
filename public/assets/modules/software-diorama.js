
/* A software projection of the same 3D meshes used by the WebGL field.
 * This is a rendering backend, not the top-down map. The camera, world units,
 * mesh colours and picking coordinates remain identical to the WebGL version.
 */
window.SOFTWARE_DIORAMA = (() => {
  'use strict';
  const CP=.81965,SP=.57287,STRIDE=30;
  const lightLength=Math.hypot(-.50,.70,-.50);
  const LX=-.50/lightLength,LY=.70/lightLength,LZ=-.50/lightLength;
  const finite=Number.isFinite;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  function create(canvas){
    if(!canvas||typeof canvas.getContext!=='function')throw Error('Software 3D canvas is missing');
    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx)throw Error('Software 3D canvas is unavailable');
    let groundSource=null,groundFaces=[],projectionKey='',pixelW=0,pixelH=0;
    const baseVisible=[],groundVisible=[],actorPool=[],visible=[],colourCache=new Map();
    const stats={groundTriangles:0,actorTriangles:0,visibleTriangles:0,baseTriangles:0,cutawayTriangles:0,frames:0};

    function materialColour(data,i){
      const nx=data[i+3],ny=data[i+4],nz=data[i+5],r=data[i+6],g=data[i+7],b=data[i+8];
      // Quantising only the lighting cache key keeps moving actors inexpensive.
      // World positions and projected vertices are never quantised.
      const key=[data[i+9],Math.round(nx*32),Math.round(ny*32),Math.round(nz*32),Math.round(r*255),Math.round(g*255),Math.round(b*255)].join(',');
      let colour=colourCache.get(key);if(colour)return colour;
      if(data[i+9]===13){
        // Diffuse light reflected off the excavation floor reaches the limestone.
        const sun=.76+.30*(nx*.66+ny*.72+nz*.18);
        const channel=c=>Math.round(clamp(c*sun,0,1)*255);
        colour='rgb('+channel(r)+','+channel(g)+','+channel(b)+')';
        if(colourCache.size>8192)colourCache.clear();
        colourCache.set(key,colour);return colour;
      }
      const lit=Math.max(0,nx*LX+ny*LY+nz*LZ),sky=.86+.14*Math.max(0,ny);
      const channel=(c,ambient,sun)=>{
        const value=Math.max(0,c*(ambient*sky+sun*lit));
        return Math.round(Math.pow(clamp(value/(value*.30+.82),0,1),.98)*255);
      };
      if(data[i+9]===14){
        // Diffuse light reflected from the sand reaches the limestone on both faces.
        const sun=.77+.14*ny+.12*nx-.10*nz;
        colour='rgb('+[r,g,b].map(c=>Math.round(255*Math.min(1,c*sun))).join(',')+')';
      }else colour='rgb('+channel(r,.39,.89)+','+channel(g,.48,.76)+','+channel(b,.50,.55)+')';
      if(colourCache.size>8192)colourCache.clear();
      colourCache.set(key,colour);return colour;
    }
    function meshFace(data,i,face,ground,index){
      face.ax=data[i];face.ay=data[i+1];face.az=data[i+2];
      face.bx=data[i+10];face.by=data[i+11];face.bz=data[i+12];
      face.cx=data[i+20];face.cy=data[i+21];face.cz=data[i+22];
      face.nx=data[i+3];face.ny=data[i+4];face.nz=data[i+5];
      face.kind=data[i+9];face.colour=materialColour(data,i);face.ground=ground;face.index=index;
      face.maxY=Math.max(face.ay,face.by,face.cy);face.minY=Math.min(face.ay,face.by,face.cy);
      // The landscape includes extremely large horizontal underlay triangles.
      // A centroid painter sort would paint those over distant buildings.
      // All low terrain is drawn first, ordered by elevation, so structures
      // and actors remain above it. Raised platforms still use the depth sort.
      face.base=ground&&face.maxY<=.075;
      face.valid=finite(face.ax)&&finite(face.ay)&&finite(face.az)&&finite(face.bx)&&finite(face.by)&&finite(face.bz)&&finite(face.cx)&&finite(face.cy)&&finite(face.cz)&&finite(face.nx)&&finite(face.ny)&&finite(face.nz);
      return face;
    }
    function prepareGround(data){
      groundSource=data;groundFaces.length=0;projectionKey='';
      if(!data)return;
      for(let i=0;i+29<data.length;i+=STRIDE)groundFaces.push(meshFace(data,i,{},true,i/STRIDE));
      stats.groundTriangles=groundFaces.length;
    }
    function projectFace(f,p){
      if(!f.valid)return false;
      // Vector from the surface toward the orthographic camera.
      if(f.nx*(-p.sa*p.cp)+f.ny*p.sp+f.nz*(p.ca*p.cp)<=.00001)return false;
      const au=p.ca*(f.ax-p.cx)+p.sa*(f.az-p.cz),av=-p.sa*(f.ax-p.cx)+p.ca*(f.az-p.cz);
      const bu=p.ca*(f.bx-p.cx)+p.sa*(f.bz-p.cz),bv=-p.sa*(f.bx-p.cx)+p.ca*(f.bz-p.cz);
      const cu=p.ca*(f.cx-p.cx)+p.sa*(f.cz-p.cz),cv=-p.sa*(f.cx-p.cx)+p.ca*(f.cz-p.cz);
      f.x1=p.ox+au*p.scale;f.y1=p.oy+(av*p.sp-(f.ay-p.cy)*p.cp)*p.scale;
      f.x2=p.ox+bu*p.scale;f.y2=p.oy+(bv*p.sp-(f.by-p.cy)*p.cp)*p.scale;
      f.x3=p.ox+cu*p.scale;f.y3=p.oy+(cv*p.sp-(f.cy-p.cy)*p.cp)*p.scale;
      f.left=Math.min(f.x1,f.x2,f.x3);f.right=Math.max(f.x1,f.x2,f.x3);
      f.top=Math.min(f.y1,f.y2,f.y3);f.bottom=Math.max(f.y1,f.y2,f.y3);
      if(f.right<-.5||f.left>p.width+.5||f.bottom<-.5||f.top>p.height+.5)return false;
      f.area=Math.abs((f.x2-f.x1)*(f.y3-f.y1)-(f.y2-f.y1)*(f.x3-f.x1));
      if(f.area<.045)return false;
      // Larger camera depth is closer (the WebGL clip-space z is its negative).
      // Sorting ascending therefore paints far faces first, near faces last.
      f.depth=((f.ay+f.by+f.cy)*p.sp+(av+bv+cv)*p.cp)/3;
      f.frontMax=Math.max((f.ay-.45)*p.sp+(av-p.focusV)*p.cp,(f.by-.45)*p.sp+(bv-p.focusV)*p.cp,(f.cy-.45)*p.sp+(cv-p.focusV)*p.cp);
      return true;
    }
    function cutaway(f,p){
      if(!f.ground||f.kind<=1.5||f.kind>=6.5||f.maxY<.6||f.frontMax<=.30)return false;
      if(f.right<p.heroX-p.holeX||f.left>p.heroX+p.holeX||f.bottom<p.heroY-p.holeY||f.top>p.heroY+p.holeY)return false;
      const nearestX=clamp(p.heroX,f.left,f.right),nearestY=clamp(p.heroY,f.top,f.bottom);
      return ((nearestX-p.heroX)/p.holeX)**2+((nearestY-p.heroY)/p.holeY)**2<1;
    }
    // Orthographic projection is affine on the flat surface of the west wall.
    // Clip per mesh triangle so actors and the Torah niche retain depth order.
    let duraWallImage=null;
    function drawDuraWallPhoto(f,p){
      if(f.kind!==15)return false;
      if(!duraWallImage){
        const url=window.TEMPLE_PHOTO_SURFACES?.dura_synagogue_hall?.exodus?.[0];
        if(!url)return false;
        duraWallImage=new Image();duraWallImage.src=url;
      }
      if(!duraWallImage.complete||!duraWallImage.naturalWidth)return false;
      const x=.578,z=2.630,top=2.52,w=1.61,h=1;
      const sx=p.ox+(p.ca*(x-p.cx)+p.sa*(z-p.cz))*p.scale;
      const sy=p.oy+((-p.sa*(x-p.cx)+p.ca*(z-p.cz))*p.sp-(top-p.cy)*p.cp)*p.scale;
      ctx.save();ctx.beginPath();ctx.moveTo(f.x1,f.y1);ctx.lineTo(f.x2,f.y2);ctx.lineTo(f.x3,f.y3);ctx.closePath();ctx.clip();
      ctx.transform(-p.sa*w*p.scale,-p.ca*p.sp*w*p.scale,0,p.cp*h*p.scale,sx,sy);
      ctx.drawImage(duraWallImage,0,0,1,1);ctx.restore();return true;
    }
    function drawFace(f,p){
      if(drawDuraWallPhoto(f,p))return;
      const clipped=cutaway(f,p);
      if(clipped){
        ctx.save();ctx.beginPath();ctx.rect(-2,-2,p.width+4,p.height+4);
        ctx.ellipse(p.heroX,p.heroY,p.holeX,p.holeY,0,0,Math.PI*2);
        ctx.clip('evenodd');stats.cutawayTriangles++;
      }
      ctx.fillStyle=f.colour;ctx.beginPath();ctx.moveTo(f.x1,f.y1);ctx.lineTo(f.x2,f.y2);ctx.lineTo(f.x3,f.y3);ctx.closePath();ctx.fill();
      // Matching strokes seal subpixel antialiasing gaps in the large terrain
      // and building meshes without thickening the small moving figure meshes.
      if(f.ground&&(f.area>8||(f.kind===13&&f.area>.25))){ctx.strokeStyle=f.colour;ctx.stroke();}
      if(clipped)ctx.restore();
    }
    function render(input){
      const width=Number(input.width),height=Number(input.height),scale=Number(input.scale);
      if(!(width>0&&height>0&&scale>0))return false;
      const dpr=clamp(Number(input.dpr)||1,.5,2),w=Math.max(1,Math.round(width*dpr)),h=Math.max(1,Math.round(height*dpr));
      if(w!==pixelW||h!==pixelH){canvas.width=pixelW=w;canvas.height=pixelH=h;projectionKey='';}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.lineWidth=.35;ctx.lineJoin='round';
      ctx.fillStyle='#182723';ctx.fillRect(0,0,width,height);
      const p={width,height,scale,cp:input.cp??CP,sp:input.sp??SP,ca:Math.cos(input.angle),sa:Math.sin(input.angle),cx:input.cx,cy:input.cy,cz:input.cz,ox:width/2,oy:height*.50};
      if(!finite(p.cx)||!finite(p.cy)||!finite(p.cz)||!finite(p.ca)||!finite(p.sa))return false;
      const fx=finite(input.focusX)?input.focusX:p.cx,fz=finite(input.focusZ)?input.focusZ:p.cz;
      p.focusV=-p.sa*(fx-p.cx)+p.ca*(fz-p.cz);
      p.heroX=p.ox+(p.ca*(fx-p.cx)+p.sa*(fz-p.cz))*scale;
      p.heroY=p.oy+(p.focusV*p.sp-(.45-p.cy)*p.cp)*scale;
      p.holeX=Math.max(6,.34*scale);p.holeY=Math.max(9,.53*scale);
      if(input.ground!==groundSource)prepareGround(input.ground);
      const key=[width,height,scale,p.sp,input.angle,p.cx,p.cy,p.cz,fx,fz].join('|');
      if(key!==projectionKey){
        baseVisible.length=0;groundVisible.length=0;
        for(const f of groundFaces)if(projectFace(f,p))(f.base?baseVisible:groundVisible).push(f);
        baseVisible.sort((a,b)=>a.maxY-b.maxY||a.depth-b.depth||a.index-b.index);
        projectionKey=key;
      }
      visible.length=groundVisible.length;
      for(let i=0;i<groundVisible.length;i++)visible[i]=groundVisible[i];
      const actors=input.actors||[],actorCount=Math.floor(actors.length/STRIDE);
      for(let n=0;n<actorCount;n++){
        const f=meshFace(actors,n*STRIDE,actorPool[n]||(actorPool[n]={}),false,groundFaces.length+n);
        if(projectFace(f,p))visible.push(f);
      }
      visible.sort((a,b)=>a.depth-b.depth||a.index-b.index);
      stats.actorTriangles=actorCount;stats.visibleTriangles=visible.length;stats.baseTriangles=baseVisible.length;stats.cutawayTriangles=0;
      for(const f of baseVisible)drawFace(f,p);
      for(const f of visible)drawFace(f,p);
      stats.frames++;return true;
    }
    return {render,stats};
  }
  return {create};
})();

