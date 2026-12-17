"""Plan bounded render waves and recover completed checkpoints from GitHub."""
import json, os, subprocess, sys, pathlib, re, shutil
from render_films import CAT, CLIPS, frames_in, PARTS
def inventory(run):
    if not run: return set()
    if not re.fullmatch('[0-9]+',run): raise ValueError('Expected numeric Actions run ID')
    url=f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/runs/{run}/artifacts?per_page=100"
    return set(subprocess.check_output(['gh','api','--paginate',url,'--jq','.artifacts[]|select(.expired==false)|.name'],text=True).splitlines())
def tasks(keys,old,now):
    result=[]
    for key in keys:
        for group in range(3):
            if f'seg-{key}-{group}' in old: continue
            row={'clip':key,'group':group}
            for i in range(8):
                n=group*8+i
                if f'cp25-{key}-{n}' not in old|now: row[f'p{i}']=n
            if len(row)>2: result.append(row)
    return result
def plan():
    ids={x.strip().upper() for x in os.getenv('FILMS','').split(',') if x.strip()}
    if ids-CLIPS.keys():sys.exit(f'Unknown IDs: {ids-CLIPS.keys()}')
    keys=[k for k in CLIPS if not ids or k in ids]
    old=inventory(os.getenv('PREVIOUS',''))
    now=inventory(os.environ['GITHUB_RUN_ID'])
    todo=tasks(keys,old,now)
    merge=[dict(clip=k,idx=CLIPS[k]['idx']) for k in keys if f"clips-{CLIPS[k]['idx']}-0" not in now]
    print(len(todo),'groups outstanding,',sum(len(x)-2 for x in todo),'checkpoints missing')
    with open(os.environ['GITHUB_OUTPUT'],'a') as o:
        for name,data in [('render',todo),('merge',merge)]:
            print(name+'='+json.dumps({'include':data or [{'clip':'skip'}]},separators=(',',':')),file=o)
            print(name+'_needed='+str(bool(data)).lower(),file=o)
def recover(key):
    prev=os.getenv('PREVIOUS','')
    if not prev:return
    old=inventory(prev)
    for group in range(3):
        legacy=f'seg-{key}-{group}'
        names=[legacy] if legacy in old else [f'cp25-{key}-{n}' for n in range(group*8,group*8+8) if f'cp25-{key}-{n}' in old]
        if not names:continue
        cmd=['gh','run','download',prev,'-D','prior']
        for name in names:cmd+=['-n',name]
        subprocess.run(cmd,check=True)
    dest=pathlib.Path('segments');dest.mkdir(exist_ok=True)
    for f in pathlib.Path('prior').rglob(f'{key}.p*.mov'):
        if frames_in(f)[0]==200: target=dest/f'{key}.legacy{int(f.stem.split(".p")[1])}.mov'
        else: target=dest/f.name
        if not target.exists():shutil.copyfile(f,target)
if __name__=='__main__':
    if len(sys.argv)==1:plan()
    else:recover(sys.argv[1])
