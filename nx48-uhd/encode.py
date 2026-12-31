import base64,http.server,threading,os,json,sys,subprocess as sp,time,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
from contextlib import contextmanager
W,H,FPS=3840,2160,30
class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a):pass
    def do_GET(self):
        if self.path not in self.server.assets:return self.send_error(404)
        data=self.server.assets[self.path]
        self.send_response(200)
        self.send_header('Content-Type',('text/html' if self.path.endswith('.html') else 'application/javascript')+'; charset=utf-8')
        self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'")
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def do_POST(self):
        s=self.server
        left=int(self.headers.get('Content-Length',0))
        if self.path!='/frame/'+str(s.count) or not 0<left<W*H*7:return self.send_error(400)
        sample=io.BytesIO() if s.count in s.checkpoints else None
        while left:
            chunk=self.rfile.read(min(left,1048576))
            if not chunk:raise EOFError()
            block=base64.b64decode(chunk,validate=True)
            s.pipe.write(block)
            if sample is not None:sample.write(block)
            left-=len(chunk)
        if sample is not None:
            s.samples[s.count]=source_sample(sample)
        s.count+=1
        if s.count%100==0:print('Encoded input frame',s.count,flush=True)
        self.send_response(204)
        self.end_headers()
@contextmanager
def browser(item,reference=False):
    host=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
    n=item['n']
    if item['batch']=='adobe':
        host.assets={'/studio.html':b'<!doctype html><canvas></canvas><script src="/active.js"></script>','/active.js':Path(f'src/old{n}.js' if item['alpha'] and not reference else f'src/original{n}.js').read_bytes()}
    else:
        host.assets={'/studio.html':(Path('ref' if reference else 'src')/f'{n}.html').read_bytes(),'/three.js':Path('src/three.js').read_bytes()}
    th=threading.Thread(target=host.serve_forever,daemon=True)
    th.start()
    try:
        with sync_playwright() as pw:
            b=pw.chromium.launch(headless=True,executable_path=os.getenv('LOCAL_CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-accelerated-2d-canvas','--js-flags=--expose-gc'])
            page=b.new_page()
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)[:160]))
            page.goto('http://127.0.0.1:%d/studio.html'%host.server_port,timeout=120000)
            page.evaluate(Path('render.js').read_text(),dict(item=item,w=W,h=H,reference=reference))
            if errors:raise ValueError(errors)
            yield host,page
            if errors:raise ValueError(errors)
            b.close()
    finally:
        host.shutdown()
        host.server_close()
import io,random
import numpy as np
from PIL import Image

def times(count):
    if count<=12:return list(range(count))
    rng=random.Random(981)
    return sorted({0,count-1,*[int((k+.15+rng.random()*.7)*count/31) for k in range(31)]})

def reference_frames(item,idx,count,test,reference=True):
    out={}
    with browser(item,reference) as (_,p):
        last=-1
        for i in idx:
            phase=(i+.4)/count if test else i/count
            steps=i-last if item['batch']=='new' and item['n']==23 else 1
            raw=p.evaluate('([t,n])=>window.paintSample(t,n)',[phase,steps])
            im=Image.open(io.BytesIO(base64.b64decode(raw))).convert('RGBA')
            out[i]=np.array(im)
            last=i
    return out

def source_sample(stream):
    # Compare before/after encoding at the same scale, including partial opacity.
    with Image.open(stream) as image:
        assert image.size==(W,H),'unexpected input size'
        return np.asarray(image.convert('RGBA').convert('RGBa').resize((W//8,H//8),Image.Resampling.BOX))

def verify_sample(src,decoded,frame):
    a=src.astype('float32')
    b=decoded.astype('float32')
    assert a.shape==b.shape and a.shape[2]==4
    delta=b-a
    rgb=np.abs(delta[:,:,:3])
    alpha=np.abs(delta[:,:,3])
    white=np.abs(delta[:,:,:3]-delta[:,:,3:])
    # With premultiplied RGB, any neutral background lies between these two tests.
    if alpha.mean()>1.5 or (alpha>12).mean()>.005:
        raise ValueError(('unexpected alpha change',frame,float(alpha.mean())))
    for label,err in [('black/preview',rgb),('white',white)]:
        high=err.max(axis=2)
        if err.mean()>4 or (high>64).mean()>.001:
            raise ValueError(('composite drift',label,frame,float(err.mean())))
        # A narrow bright streak can disappear in a global average.
        if high.shape[0]%10==0 and high.shape[1]%10==0:
            worst=high.reshape(high.shape[0]//10,10,high.shape[1]//10,10).mean(axis=(1,3)).max()
            if worst>28:raise ValueError(('local color drift',label,frame,float(worst)))

def validate(path,item,count,test=False,samples=None):
    global W,H
    W,H=(2160,3840) if item['vertical'] else (3840,2160)
    w,h=(270,480) if item['vertical'] else (480,270)
    v,=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams']
    assert (v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],int(v['nb_frames']),v['color_space'])==('prores',W,H,'30/1',count,'bt709')
    assert abs(float(v['duration'])-count/FPS)<.001 and v['codec_tag_string']=='ap4h'
    assert v['pix_fmt'] in (('yuva444p12le','yuva444p10le') if item['alpha'] else ('yuv444p12le','yuv444p10le'))
    idx=times(count)
    sel='+'.join(f'eq(n\\,{i})' for i in idx)
    # Decode RGB without applying alpha again. This also tests previews that omit alpha.
    vf=f'select={sel},scale=iw:ih:in_color_matrix=bt709:out_range=pc,format=rgba,scale={w}:{h}:flags=area,format=rgba'
    raw=sp.check_output(['ffmpeg','-v','error','-xerror','-threads','3','-i',str(path),'-filter_threads','2','-vf',vf,'-fps_mode','passthrough','-f','rawvideo','-'],timeout=1200)
    data=np.frombuffer(raw,np.uint8).reshape((len(idx),h,w,4))
    rgb=data[:,:,:,:3];alpha=data[:,:,:,3]
    assert (rgb.max(axis=(1,2,3))-rgb.min(axis=(1,2,3))>9).mean()>=.60,'empty frames'
    assert len(set(x.tobytes() for x in rgb))>=min(4,len(idx)),'no motion'
    if item['alpha']:
        if samples is None or set(samples)!=set(idx):
            raise ValueError('Missing pre-encode samples')
        for j,i in enumerate(idx):verify_sample(samples[i],data[j],i)
        print('Verified RGB, alpha and composites at',len(idx),'frames',flush=True)
        assert alpha.min()<8 and (alpha.max(axis=(1,2))>=5).mean()>=.45 and ((alpha>0)&(alpha<255)).any(),'wrong alpha'
    else:
        assert alpha.min()>=253,'unexpected transparency'
    if item['green_screen']:
        green=(np.abs(rgb.astype('int16')-[14,202,66]).max(axis=3)<=4).mean(axis=(1,2))
        assert np.median(green)>.25,'missing reference green'
    at=list(range(len(idx))) if test else [3,10,16,23,29]
    refs=reference_frames(item,[idx[i] for i in at],count,test)
    if item['alpha']:
        # Check the actual matte against a second rendering, including partial opacity.
        source=reference_frames(item,[idx[i] for i in at],count,test,False)
        for j in at:
            expected=source[idx[j]].astype('float32')
            matte=expected[:,:,3]
            decoded=alpha[j].astype('float32')
            error=np.abs(matte-decoded)
            assert error.mean()<3 and np.mean(error>20)<.02,('matte drift',idx[j],error.mean())
            white=(rgb[j].astype('float32')+255-decoded[:,:,None]).clip(0,255)
            white_ref=expected[:,:,:3]*matte[:,:,None]/255+255-matte[:,:,None]
            assert np.abs(white-white_ref).mean()<5,('light background mismatch',idx[j])
            if item['file']=='NX48R_42_02.mov':
                trail=(matte>6)&(matte<50)&(expected[:,:,1]>200)
                assert trail.sum()>50 and np.median(np.abs(rgb[j][:,:,1][trail]-matte[trail]))<4,'clock trail'
        print('Verified matte and white composite',item['file'],flush=True)
    pairs=[];results=[]
    for j in at:
        b=refs[idx[j]].astype('float32')
        b=b[:,:,:3]*b[:,:,3:4]/255
        a=rgb[j].astype('float32')
        diff=np.abs(a-b)
        if item['alpha']:
            if (diff.max(axis=2)>64).mean()>=.01:
                raise ValueError(('source highlight mismatch',idx[j]))
            if item['batch']=='new' and item['n']==6 and (diff.mean()>.6 or (diff.max(axis=2)>48).mean()>.001):
                raise ValueError(('ribbon highlight mismatch',idx[j],float(diff.mean())))
        mae=diff.mean()
        signal=np.maximum(a,b).mean()
        results.append([idx[j],round(float(mae),3),round(float(signal),3)])
        pairs.append(np.concatenate([b.astype('uint8'),rgb[j]],axis=1))
    print('Source comparison frame, MAE, brightness',results,flush=True)
    dest=Path('comparisons');dest.mkdir(exist_ok=True)
    Image.fromarray(np.concatenate(pairs,axis=0)).save(dest/(path.stem+'.jpg'),quality=90,subsampling=0)
    # Compare over black to the original background, with only the agreed green substituted.
    assert all(err<=min(6.,.65+.20*light) for _,err,light in results),'source appearance mismatch'
    return results

def tag_alpha(path):
    # The MOV contains one video stream. Set QuickTime preBlackAlpha in its vmhd.
    with path.open('r+b') as f:
        end=path.stat().st_size
        for kind in (b'moov',b'trak',b'mdia',b'minf',b'vmhd'):
            while True:
                pos=f.tell()
                assert pos+8<=end,kind
                size=int.from_bytes(f.read(4),'big')
                key=f.read(4)
                if size==1:size=int.from_bytes(f.read(8),'big')
                assert f.tell()<=pos+size<=end
                if key==kind:
                    end=pos+size
                    break
                f.seek(pos+size)
        assert end-f.tell()==12 and f.read(4)==bytes.fromhex('00000001')
        offset=f.tell()
        assert f.read(2) in (b'\0\0',b'\x01\x02')
        f.seek(offset)
        f.write(b'\x01\x02')
        f.seek(offset)
        assert int.from_bytes(f.read(2),'big')==258

def render(item,test_frames=None):
    global W,H
    W,H=(2160,3840) if item['vertical'] else (3840,2160)
    count=test_frames or round(item['sec']*FPS)
    assert item['alpha']==(item['file'] in json.loads(Path('allowed-alpha.json').read_text()))
    assert not (item['green_screen'] and item['alpha'])
    dst=Path('proofs' if test_frames else 'masters')
    dst.mkdir(exist_ok=True)
    p=dst/item['file']
    if p.exists():raise FileExistsError(p)
    print('Begin',p.name,W,H,count,item['name'],flush=True)
    start=time.monotonic()
    alpha=item['alpha']
    # PNG canvas opacity is 8-bit. Avoid redundant high bits in the largest mattes.
    dense=item['file'] in {'NX48R_08_06.mov','NX48R_08_10.mov','GL331_306.mov','GL331_308.mov','GL331_309.mov','GL331_314.mov','GL331_315.mov','GL331_328.mov'}
    pix='yuva444p10le' if alpha else 'yuv444p10le'
    common=['-an','-filter_threads','2','-c:v','prores_ks','-profile:v','4','-alpha_bits',('8' if dense else '16') if alpha else '0','-vendor','apl0','-threads','4','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+write_colr']
    cmd=['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-f','image2pipe','-c:v','png','-threads','2','-framerate','30','-i','pipe:0','-vf',('format=gbrap,premultiply=inplace=1,format=gbrap,' if alpha else '')+f'scale=flags=lanczos+accurate_rnd+full_chroma_inp:out_color_matrix=bt709:out_range=tv,format={pix}',*common,str(p)]
    with browser(item) as (host,page):
        with sp.Popen(cmd,stdin=sp.PIPE) as proc:
            host.pipe,host.count=proc.stdin,0
            host.checkpoints=set(times(count)) if alpha else set()
            host.samples={}
            try:
                for k in range(0,count,12):
                    page.evaluate('args=>window.nxStream(args)',[k,min(k+12,count),count,bool(test_frames)])
                assert host.count==count
            finally:proc.stdin.close()
            if proc.wait(timeout=240):raise RuntimeError('encoding failed')
    if p.stat().st_size>=3900000000:
        # Re-encode each candidate directly from the first master. Never cascade.
        small=p.with_suffix('.fit.mov')
        fit=common.copy()
        if alpha:fit[fit.index('-alpha_bits')+1]='8'
        for rate in [min(1350,int(3.72e9*8/count/32400)),680,450]:
            try:
                sp.run(['ffmpeg','-v','error','-y','-threads','3','-i',str(p),'-pix_fmt',pix,*fit,'-bits_per_mb',str(rate),str(small)],check=True,timeout=4200)
                print('Size check',rate,small.stat().st_size,flush=True)
                if 0<small.stat().st_size<3900000000:
                    small.replace(p)
                    break
            finally:small.unlink(missing_ok=True)
    assert p.stat().st_size<3900000000,'oversize delivery file'
    if alpha:tag_alpha(p)
    metrics=validate(p,item,count,bool(test_frames),host.samples)
    assert p.stat().st_size<3900000000,'oversize delivery file'
    print('Verified',p.name,count,'frames',p.stat().st_size,'bytes',round(time.monotonic()-start,1),'seconds',flush=True)
    return metrics
if __name__=='__main__':
    item=json.loads(Path('list.json').read_text())[int(sys.argv[1])-1]
    render(item,int(sys.argv[2]) if len(sys.argv)>2 else None)
