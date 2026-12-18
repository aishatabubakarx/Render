"""Run an interruptible part of a job. All files in state are committed atomically."""
from pathlib import Path
from contextlib import contextmanager
import os, time, subprocess, json, io, argparse, shutil
from PIL import Image
from render import clips, launch, scene, snap, encode, stem, srgb, sync_playwright

FRAMES = 450
STEP = 30
STATE = Path('state')

def valid_video(path,c,count,h):
    if not path.is_file(): return False
    try:
        s=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0',
            '-show_streams','-of','json',str(path)]))['streams'][0]
        wh=[h*16//9,h]
        if c['vertical']: wh.reverse()
        return (s['codec_name']=='prores' and int(s['nb_frames'])==count
            and s['avg_frame_rate']=='30/1' and [s['width'],s['height']]==wh
            and ('yuva' in s['pix_fmt'])==(c['mode']=='alpha')
            and abs(float(s['duration'])-count/30)<0.001)
    except (subprocess.CalledProcessError,KeyError,ValueError,IndexError):
        return False

def valid_photo(path,c,h):
    if not path.is_file():return False
    try:
        with Image.open(path) as im:
            im.load()
            return im.size==((h,h*16//9) if c['vertical'] else (h*16//9,h))
    except OSError:return False

def join(parts,final,c,count,h):
    listing=Path('concat.txt')
    listing.write_text(''.join("file '"+str(p.resolve())+"'\n" for p in parts))
    tmp=Path('joining.mov')
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(listing),
        '-map','0:v:0','-c','copy',str(tmp)],check=True)
    if not valid_video(tmp,c,count,h):raise RuntimeError(f'Invalid assembled file {final}')
    tmp.replace(final)
    for path in parts:path.unlink(missing_ok=True)

@contextmanager
def browser_frames(c,h):
    with sync_playwright() as p:
        b=launch(p)
        try:
            page=scene(b,c,h)
            yield lambda n:snap(page,n)
        finally:b.close()

def render_batch(ids,minutes,source=browser_frames,h=2160,count=FRAMES,step=STEP,clock=time.monotonic):
    end=clock()+minutes*60
    STATE.mkdir(exist_ok=True)
    for i in ids:
        c=clips[i-1]
        name=stem(c)
        final=STATE/(name+'.mov')
        jpg=STATE/(name+'.jpg')
        complete=valid_video(final,c,count,h)
        photo='still' in c and not valid_photo(jpg,c,h)
        if complete and not photo:
            print('Restored',final,flush=True)
            continue
        if clock()>=end:return False
        parts=[]
        with source(c,h) as capture:
            if photo:
                frame=Image.open(io.BytesIO(capture(c['still']))).convert('RGB')
                frame.save('photo.jpg',quality=98,subsampling=0,icc_profile=srgb())
                if not valid_photo(Path('photo.jpg'),c,h):raise RuntimeError('Invalid JPG')
                Path('photo.jpg').replace(jpg)
            if complete:continue
            for start in range(0,count,step):
                n=min(step,count-start)
                path=STATE/f'{i:03d}-{start:03d}-{n:03d}.part.mov'
                parts.append(path)
                if valid_video(path,c,n,h):continue
                if clock()>=end:return False
                print(f'{name} frames {start} to {start+n-1}',flush=True)
                tmp=Path('working.mov')
                encode(c,tmp,(capture(k) for k in range(start,start+n)),n,h)
                tmp.replace(path)
        join(parts,final,c,count,h)
    return True

def inventory(ids,h=2160,count=FRAMES):
    progress=0
    finished=True
    for i in ids:
        c=clips[i-1]
        name=stem(c)
        if valid_video(STATE/(name+'.mov'),c,count,h):progress+=count
        else:
            finished=False
            for file in STATE.glob(f'{i:03d}-*.part.mov'):
                n=int(file.name.split('-')[-1].split('.')[0])
                if valid_video(file,c,n,h):progress+=n
                else:file.unlink()
        if 'still' in c:
            if valid_photo(STATE/(name+'.jpg'),c,h):progress+=1
            else:finished=False
    if finished:
        for i in ids:
            c=clips[i-1]
            for ext,folder in [('mov','output'),('jpg','images')]:
                if ext=='jpg' and 'still' not in c:continue
                src=STATE/(stem(c)+'.'+ext)
                dest=Path(folder)/src.name
                dest.parent.mkdir(exist_ok=True)
                dest.unlink(missing_ok=True)
                os.link(src,dest)
    return finished,progress

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('mode',choices=['work','inspect'])
    parser.add_argument('ids')
    parser.add_argument('--minutes',type=float,default=100)
    args=parser.parse_args()
    ids=list(map(int,args.ids.split(',')))
    if args.mode=='work':
        if not render_batch(ids,args.minutes):print('Checkpoint time reached')
    else:
        done,progress=inventory(ids)
        print('Verified units:',progress,'Complete:',done)
        with open(os.environ['GITHUB_OUTPUT'],'a') as f:
            print('done='+str(done).lower(),file=f)
            print('progress='+str(progress),file=f)
