"""Check RGB values of the actual wall textures before illumination.

Run with Playwright against a local server rooted at public/ or against a
published version. Supply a Chromium executable in CHROMIUM if needed.
"""
import os
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip('/') if len(sys.argv)>1 else 'http://127.0.0.1:8000'
# source number, x, y, width, height. All measured in the full Halle scans.
rects = [[211,182,199,1784,1189],[212,45,116,1598,992],[212,36,1122,1598,988],
         [213,185,151,1805,968],[68,126,132,1275,1540]]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
        args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':1080,'height':800})
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("""
      window.copies=new Map();
      const draw=CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
        const result=draw.call(this,src,...args);
        if(src.src?.includes('/ld-iii-')){
          copies.set(src.src.split('/').pop()+':'+(-args[1]), [src,this.canvas,args]);
        }
        return result;
      };
    """)
    page.goto(base+'/landscape.html#habulibation')
    page.wait_for_function('copies.size===4',timeout=90000)
    page.evaluate("location.hash='dreamtext'")
    page.wait_for_function('copies.size===5',timeout=90000)
    for spec in rects:
        result=page.evaluate("""([n,x,y,w,h])=>{
          const [im,texture,args]=copies.get('ld-iii-'+n+'.jpg:'+y);
          if(texture.width!==w||texture.height!==h||args.length!==2||args[0]!==-x)throw Error('Wrong crop');
          const full=document.createElement('canvas');
          full.width=im.naturalWidth; full.height=im.naturalHeight;
          const ctx=full.getContext('2d',{willReadFrequently:true});
          ctx.drawImage(im,0,0);
          const source=ctx.getImageData(x,y,w,h).data;
          const dest=texture.getContext('2d').getImageData(0,0,w,h).data;
          let different=0, visible=0;
          for(let i=0;i<source.length;i+=4){
            if(!dest[i+3])continue;
            visible++;
            if(source[i]!==dest[i]||source[i+1]!==dest[i+1]||source[i+2]!==dest[i+2])different++;
          }
          return [visible,different];
        }""",spec)
        total=spec[3]*spec[4]
        assert result[0]==(1555796 if spec[0]==68 else total) and result[1]==0,(spec,result)
        print(spec, result[0], 'visible pixels verified')
    assert not errors, errors
    browser.close()
