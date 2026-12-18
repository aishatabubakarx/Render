"""Exercise recovery with real MOVs, simulated deadline and a fresh working directory."""
import tempfile,contextlib,os,shutil,io,subprocess
from pathlib import Path
from PIL import Image
from resume import render_batch,inventory,clips,stem
from audit import pending
from plan import plan

@contextlib.contextmanager
def inside(path):
    previous=Path.cwd()
    os.chdir(path)
    try:yield
    finally:os.chdir(previous)

def test():
    tasks,chosen=plan('503-505')
    assert len(tasks)==1
    task=tasks[0]
    key=task['key']
    cp=f'cp-{key}-1-1-1-480'
    nxt=pending(tasks,{cp,f'cp-{key}-1-1-2-420'})
    assert nxt[0]['checkpoint']==cp
    assert not pending(tasks,{'clips-'+key})
    group,_=plan('2')
    assert pending(group,{'clips-'+group[0]['key']})
    calls=[]
    @contextlib.contextmanager
    def frames(c,h):
        i=c['id']
        size=(h,h*16//9) if c['vertical'] else (h*16//9,h)
        def get(n):
            calls.append((i,n))
            pic=Image.new('RGBA',size,(i%256,n%256,(n//256)*177,180 if i==1 else 255))
            buf=io.BytesIO()
            pic.save(buf,'PNG')
            return buf.getvalue()
        yield get
    with tempfile.TemporaryDirectory() as folder:
        one,two=[Path(folder)/x for x in ('runner1','runner2')]
        one.mkdir();two.mkdir()
        with inside(one):
            ids=[503,504,505]
            assert not render_batch(ids,8,frames,90,clock=lambda:len(calls))
            assert inventory(ids,90)==(False,480)
            assert len(calls)==480
            shutil.make_archive(str(one/'checkpoint'),'zip','state')
        with inside(two):
            shutil.unpack_archive(one/'checkpoint.zip','state')
            assert render_batch(ids,50,frames,90,clock=lambda:len(calls))
            assert inventory(ids,90)==(True,1350)
            assert calls==[(i,n) for i in ids for n in range(450)]
            for i in ids:
                path=Path('output')/(stem(clips[i-1])+'.mov')
                data=subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-vf','scale=1:1','-pix_fmt','rgb24','-f','rawvideo','-'])
                assert len(data)==450*3
                assert all(abs(data[3*n+1]-n%256)<6 for n in range(450))
            print('PASS interruption at 480 of 1350 frames, all frames captured once and decoded in order')
            assert render_batch([1,2],60,frames,90,count=6,step=3)
            assert inventory([1,2],90,6)==(True,13)
            assert len(list(Path('images').glob('*.jpg')))==1
            print('PASS alpha, portrait and JPG')
if __name__=='__main__':test()
