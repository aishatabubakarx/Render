from pathlib import Path
import os,json,re,datetime
from stock_csv import generate
clips=json.load(open('catalog.json'))['clips']
def plan(raw):
 selected=set()
 for token in raw.split(',') if raw.strip() else ['1-521']:
  if not re.fullmatch(r'\d+(-\d+)?',token.strip()):raise ValueError('Use IDs like 1,12,142-145')
  r=list(map(int,token.split('-')))
  if not 1<=r[0]<=r[-1]<=len(clips):raise ValueError(token)
  selected.update(range(r[0],r[-1]+1))
 groups=[[i] for i in range(1,62)]+[list(range(i,min(522,i+3))) for i in range(62,522,3)]
 tasks=[]
 for j,g in enumerate(groups):
  ids=sorted(selected.intersection(g))
  if ids:tasks.append(dict(key=f'{j%60}-{j//60}',ids=','.join(map(str,ids)),checkpoint='',units=0,video=False,photo=False))
 return tasks,[clips[i-1] for i in sorted(selected)]
if __name__=='__main__':
 tasks,chosen=plan(os.getenv('IDS',''))
 generate(chosen,'selected',datetime.date.today().isoformat())
 with open(os.environ['GITHUB_OUTPUT'],'a') as f:
  print('matrix='+json.dumps({'include':tasks}),file=f)
  print('photos='+str(any('still' in c for c in chosen)).lower(),file=f)
 # Plain GitHub artifacts use the physical file name. Keep both sets distinct.
 for path in Path('selected').glob('images/*.csv'):
  path.rename(path.with_name(path.stem+'_images.csv'))
