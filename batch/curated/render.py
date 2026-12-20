import base64,json,os,sys,subprocess,io,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
alpha=os.getenv('ALPHA')=='true'
clips=json.load(open('catalog.json'))['clips']
def launch(p):
 return p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def scene(b,c,h):
 pg=b.new_page()
 pg.set_content('<canvas></canvas>')
 pg.add_script_tag(content=Path('anims/studio.js').read_text())
 pg.evaluate("""([id,h,alpha])=>{
 const cv=document.querySelector("canvas");cv.width=h*16/9;cv.height=h
 window.snap=t=>{paint(cv,id,t,alpha?'alpha':'#00ff00');return cv.toDataURL("image/png")}
 }""",[c['id'],h,alpha])
 return pg
def snap(pg,n):
 return base64.b64decode(pg.evaluate('n=>snap(n/30)',n).split(',')[1])
def stem(c):return f"{c['id']:03d}_{c['slug']}"
def encode(c,path,frames,count,h):
 fmt='yuva444p10le' if alpha else 'yuv444p10le'
 cmd=['ffmpeg','-loglevel','error','-y','-framerate','30','-f','image2pipe','-c:v','png','-i','pipe:0','-vf','scale=out_color_matrix=bt709:out_range=tv,format='+fmt,'-c:v','prores_ks','-profile:v','4444','-vendor','apl0','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-threads','4',str(path)]
 with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
  for frame in frames:p.stdin.write(frame)
  p.stdin.close()
  if p.wait():raise RuntimeError('encoder failed')
 info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams'][0]
 expected=[h*16//9,h]
 if c['vertical']:expected.reverse()
 assert [info['width'],info['height']]==expected and int(info['nb_frames'])==count and info['avg_frame_rate']=='30/1' and info['codec_name']=='prores' and '444' in info['pix_fmt'] and ('yuva' in info['pix_fmt'])==alpha,info
def run(ids,h=2160,count=600,out='output'):
 dest=Path(out);dest.mkdir(exist_ok=True)
 with sync_playwright() as p:
  b=launch(p)
  for i in ids:
   c=clips[i-1];name=stem(c);print(name,flush=True)
   pg=scene(b,c,h)
   def stream():
    for n in range(count):
     data=snap(pg,n)
     if n%30==0:print(name,n,flush=True)
     yield data
   tmp=Path(name+'.part.mov')
   encode(c,tmp,stream(),count,h)
   tmp.replace(dest/(name+'.mov'));pg.close()
  b.close()
if __name__=='__main__':
 import argparse
 a=argparse.ArgumentParser()
 a.add_argument('--ids',required=True);a.add_argument('--res',type=int,default=2160);a.add_argument('--seconds',type=int,default=20);a.add_argument('--out',default='output');a.add_argument('--fps',type=int,default=30)
 args=a.parse_args()
 run(list(map(int,args.ids.split(','))),args.res,args.seconds*30,args.out)
