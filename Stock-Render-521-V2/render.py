import base64,json,os,sys,subprocess,io,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
clips=json.load(open('catalog.json'))['clips']
def launch(p):
 return p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def html(c,h):
 s=(Path('anims')/c['file']).read_text().replace('requestAnimationFrame(tick)','0').replace('console.error(SCENES[cur][0],e)','(()=>{throw e})()')
 w=h*16//9
 if c['vertical']:w,h=h,w
 init='veil=false;' if c['id']==1 else f"show({c['idx']});"
 if c['id']>61:init=f"wide={str(not c['vertical']).lower()};cur={c['idx']};"
 s=s.replace('function draw(){','function draw(){if(!window.ready4)return;')
 return s.replace('window.__seek=', '''
 window.init4=()=>{
 playing=false;window.nativeShadows=typeof K==='function'&&String(K).includes('canvas.width');
 '''+init+f'''
 cv.width={w};cv.height={h};
 if(typeof gl!=="undefined")gl.viewport(0,0,cv.width,cv.height);
 if(typeof prog!=="undefined"&&!prog)throw Error("Shader failed");
 '''+'''
 const ratio=Math.min(cv.width,cv.height)/1080;
 if(ratio!==1&&!window.nativeShadows)for(const k of ["shadowBlur","shadowOffsetX","shadowOffsetY"]){
 const proto=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(proto,k);
 Object.defineProperty(proto,k,{configurable:true,get(){return d.get.call(this)/(this.canvas===cv?ratio:1)},set(x){d.set.call(this,this.canvas===cv?x*ratio:x)}})}
 };
 window.snap=s=>{window.ready4=true;t=s;draw();return cv.toDataURL("image/png")};
 window.__seek=''')
def scene(b,c,h):
 pg=b.new_page(color_scheme='dark',viewport={'width':480,'height':270})
 pg.set_content(html(c,h))
 pg.evaluate('init4()')
 return pg
def snap(pg,n):
 return base64.b64decode(pg.evaluate('n=>snap(n/30)',n).split(',')[1])
def stem(c):return f"{c['id']:03d}_{c['slug']}"
def encode(c,path,frames,count,h):
 alpha=c['mode']=='alpha'
 fmt='yuva444p10le' if alpha else 'yuv422p10le'
 cmd=['ffmpeg','-loglevel','error','-y','-framerate','30','-f','image2pipe','-c:v','png','-i','pipe:0','-vf','scale=out_color_matrix=bt709:out_range=tv,format='+fmt,'-c:v','prores_ks','-profile:v','4444' if alpha else '3','-vendor','apl0','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-threads','4',str(path)]
 with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
  for frame in frames:p.stdin.write(frame)
  p.stdin.close()
  if p.wait():raise RuntimeError('encoder failed')
 info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams'][0]
 expected=[h*16//9,h]
 if c['vertical']:expected.reverse()
 assert [info['width'],info['height']]==expected and int(info['nb_frames'])==count and info['avg_frame_rate']=='30/1' and info['codec_name']=='prores' and ('yuva' in info['pix_fmt'])==alpha,info
def run(ids,h=2160,count=450,out='output'):
 dest=Path(out);dest.mkdir(exist_ok=True)
 photos=Path('images');photos.mkdir(exist_ok=True)
 with sync_playwright() as p:
  b=launch(p)
  for i in ids:
   c=clips[i-1];name=stem(c);print(name,flush=True)
   pg=scene(b,c,h)
   def stream():
    for n in range(count):
     data=snap(pg,n)
     if n%30==0:print(name,n,flush=True)
     if n==c.get('still') and h==2160:
      im=Image.open(io.BytesIO(data)).convert('RGB')
      assert im.size in [(3840,2160),(2160,3840)]
      im.save(photos/(name+'.jpg'),quality=98,subsampling=0,icc_profile=srgb())
     yield data
   tmp=Path(name+'.part.mov')
   encode(c,tmp,stream(),count,h)
   tmp.replace(dest/(name+'.mov'));pg.close()
  b.close()
def srgb():
 from PIL import ImageCms
 return ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
if __name__=='__main__':
 import argparse
 a=argparse.ArgumentParser()
 a.add_argument('--ids',required=True);a.add_argument('--res',type=int,default=2160);a.add_argument('--seconds',type=int,default=15);a.add_argument('--out',default='output');a.add_argument('--fps',type=int,default=30)
 args=a.parse_args()
 run(list(map(int,args.ids.split(','))),args.res,args.seconds*30,args.out)
