"""Find work that is still missing from this run, including jobs lost to a hard timeout."""
import json, os, re, subprocess, time
from plan import plan,clips

def artifacts():
    endpoint=f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/runs/{os.environ['GITHUB_RUN_ID']}/artifacts?per_page=100"
    for wait in (0,8,25):
        time.sleep(wait)
        try:
            lines=subprocess.check_output(['gh','api','--paginate',endpoint,'--jq',
              '.artifacts[] | select(.expired == false and .size_in_bytes > 0) | .name'],
              text=True,timeout=240)
            return set(lines.splitlines())
        except (subprocess.CalledProcessError,subprocess.TimeoutExpired):
            if wait==25:raise

def pending(tasks,names):
    todo=[]
    for task in tasks:
        key=task['key']
        ids=list(map(int,task['ids'].split(',')))
        jpg=any('still' in clips[i-1] for i in ids)
        video='clips-'+key in names
        photo='images-'+key in names
        if video and (not jpg or photo):continue
        saved=[]
        for item in names:
            match=re.fullmatch(r'cp-'+re.escape(key)+r'-(\d+)-(\d+)-(\d+)-(\d+)',item)
            if match:
                attempt,wave,phase,units=map(int,match.groups())
                saved.append((units,attempt,wave,phase,item))
        units,_,_,_,checkpoint=max(saved,default=(0,0,0,0,''))
        todo.append(dict(task,checkpoint=checkpoint,units=units,video=video,photo=photo))
    return todo

def main():
    tasks,chosen=plan(os.getenv('IDS',''))
    wave=int(os.environ['WAVE'])
    time.sleep(8)
    todo=pending(tasks,artifacts())
    if todo:
        time.sleep(10)
        todo=pending(tasks,artifacts())
    done=len(tasks)-len(todo)
    msg=f'Pass {wave} finished. {done} of {len(tasks)} groups verified. {len(todo)} remaining.'
    print(msg)
    missing=','.join(t['ids'] for t in todo)
    with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as f:
        print('### '+msg,file=f)
        if todo:print('\nOutstanding clip groups\n\n`'+missing+'`',file=f)
        else:print(f"\n{len(chosen)} videos and {sum('still' in c for c in chosen)} images accounted for.",file=f)
    if todo and wave>=8:
        raise SystemExit('Automatic attempts exhausted. Inspect earlier logs for IDs '+missing)
    if todo and wave>=2 and len(todo)==len(tasks) and not any(t['units'] or t['photo'] or t['video'] for t in todo):
        raise SystemExit('No saved progress after two complete passes. Check setup, billing and artifact availability.')
    with open(os.environ['GITHUB_OUTPUT'],'a') as f:
        print('matrix='+json.dumps({'include':todo},separators=(',',':')),file=f)
        print('again='+str(bool(todo)).lower(),file=f)
if __name__=='__main__':main()
