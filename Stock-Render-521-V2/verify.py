from plan import plan
from render import clips,stem,html
from pathlib import Path
from collections import Counter
import csv
tasks,chosen=plan('')
assert sorted(int(i) for r in tasks for i in r['ids'].split(','))==list(range(1,522))
assert len(set(t['key'] for t in tasks))==len(tasks)<=256
for c in clips:
 assert 'window.init4' in html(c,2160)
for typ in ['videos','images']:
 for path in Path('csv',typ).glob('*.csv'):
  rows=list(csv.reader(open(path,encoding='utf8')))[1:]
  assert [r[0] for r in rows]==[stem(c)+('.mov' if typ=='videos' else '.jpg') for c in clips if typ=='videos' or 'still' in c]
  assert len(set(r[1] for r in rows))==len(rows),path
  for r in rows:
   kw=r[3 if path.name.startswith('Pond5') else 2].split(',')
   assert 10<=len(kw)<=49 and len(set(kw))==len(kw) and len(r[0])<=30
print(len(tasks),'jobs',len(chosen),'clips',sum('still' in c for c in clips),'images')
