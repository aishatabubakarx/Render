from audit import pending
from plan import plan
from pathlib import Path
import json,os,subprocess,tempfile
tasks,chosen=plan('')
assert len(tasks)==215
keys={t['key'] for t in tasks}
assert len(keys)==215
all_names={'clips-'+k for k in keys}|{'images-'+k for k in keys}
assert pending(tasks,all_names)==[]
for item in tasks:
 key=item['key']
 names=all_names-{'clips-'+key}
 assert [x['key'] for x in pending(tasks,names)]==[key]
names={'clips-'+k for k in keys}
assert sum(len(x['ids'].split(',')) for x in pending(tasks,names))>=145
with tempfile.TemporaryDirectory() as d:
 for ids in ('','503-505','1,2,15,61-66,142-147'):
  tmp=Path(d)/'out'
  tmp.write_text('')
  subprocess.run(['python','plan.py'],env=dict(os.environ,GITHUB_OUTPUT=str(tmp),IDS=ids),check=True)
  values=dict(line.split('=',1) for line in tmp.read_text().splitlines())
  assert json.loads(values['matrix'])['include']==plan(ids)[0]
print('PASS all 215 missing-artifact cases, JPG recovery and three workflow selections')
