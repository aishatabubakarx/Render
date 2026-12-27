import http.server, threading, os, json, sys, subprocess as sp, time, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
from contextlib import contextmanager
W,H,FPS=3840,2160,30
assets={'/studio.html','/day.jpeg','/night.jpeg','/water.png'}
class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a):pass
    def do_GET(self):
        if self.path not in assets:return self.send_error(404)
        super().do_GET()
    def do_POST(self):
        s=self.server
        if self.path!='/frame/'+str(s.count) or int(self.headers['Content-Length'])>W*H*5:
            return self.send_error(400)
        left=int(self.headers['Content-Length'])
        while left:
            data=self.rfile.read(min(left,524288))
            if not data:raise EOFError()
            s.pipe.write(data)
            left-=len(data)
        s.count+=1
        if s.count%100==0:print('Encoded input frame',s.count,flush=True)
        self.send_response(204)
        self.end_headers()
@contextmanager
def browser():
    host=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
    th=threading.Thread(target=host.serve_forever,daemon=True)
    th.start()
    try:
        with sync_playwright() as pw:
            b=pw.chromium.launch(headless=True,executable_path=os.getenv('LOCAL_CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
            page=b.new_page()
            page.on('pageerror',lambda e:print('JS',str(e)[:140]))
            page.goto('http://127.0.0.1:%d/studio.html'%host.server_port)
            yield host,page
            b.close()
    finally:
        host.shutdown()
        host.server_close()
def validate(path,count):
    assert 0<path.stat().st_size<3900000000
    probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))
    v,=probe['streams']
    assert (v['codec_name'],v['width'],v['height'],v['pix_fmt'],v['avg_frame_rate'],int(v['nb_frames']),v['color_space'])==('prores',W,H,'yuv422p10le','30/1',count,'bt709'),v
    assert abs(float(v['duration'])-count/FPS)<.001
    # Decode the entire file and sample frames throughout it. Brief empty keys are valid transitions.
    data=sp.check_output(['ffmpeg','-v','error','-xerror','-threads','3','-i',str(path),'-vf',f"select=not(mod(n\\,{max(count//25,1)})),scale=240:135:flags=area,format=rgb24",'-f','rawvideo','-'],timeout=600)
    N=240*135*3
    samples=[data[i:i+N] for i in range(0,len(data),N)]
    assert len(samples)>=min(count,25) and len(set(samples))>=min(2,count),'No motion detected'
    assert all(max(s)>15 for s in samples),'Empty black frame'
    assert sum(any(max(s[k::3])-min(s[k::3])>12 for k in range(3)) for s in samples)>len(samples)*.45,'Mostly empty video'
def render(item,test_frames=None):
    count=test_frames or item['sec']*FPS
    p=Path(item['file'])
    cmd=['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-f','image2pipe','-c:v','png','-threads','2','-framerate','30','-i','pipe:0','-an','-filter_threads','2','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv422p10le','-c:v','prores_aw','-profile:v','3','-vendor','apl0','-threads','4','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+write_colr',str(p)]
    start=time.monotonic()
    if item['n']==0 and item['i']==19:
        sp.run(['g++','-O3','-march=native','-ffast-math','-fopenmp','contour.cpp','-o','contour'],check=True)
        cmd[cmd.index('image2pipe'):cmd.index('-framerate')]=['rawvideo','-pixel_format','rgb24','-video_size','3840x2160']
        with sp.Popen(['./contour',str(count)],stdout=sp.PIPE,env={**os.environ,'OMP_NUM_THREADS':'3'}) as src:
            try:sp.run(cmd,stdin=src.stdout,check=True)
            finally:src.stdout.close()
            if src.wait(timeout=60):raise RuntimeError('Contour render failed')
    else:
        with browser() as (host,page):
            page.evaluate('v=>init(v)',item)
            with sp.Popen(cmd,stdin=sp.PIPE) as proc:
                host.pipe,host.count=proc.stdin,0
                try:
                    page.evaluate('n=>stream(n)',count)
                    assert host.count==count
                finally:proc.stdin.close()
                if proc.wait(timeout=100):raise RuntimeError('encoding failed')
    validate(p,count)
    print('Passed',p.name,count,'frames',p.stat().st_size,'bytes',round(time.monotonic()-start,1),'seconds',flush=True)
if __name__=='__main__':
    item=json.loads(Path('list.json').read_text())[int(sys.argv[1])-1]
    render(item,int(sys.argv[2]) if len(sys.argv)>2 else None)
