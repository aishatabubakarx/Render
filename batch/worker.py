import os, json, subprocess as sp, re, time, ssl, ftplib, hashlib, base64, tempfile, zipfile, shutil
from pathlib import Path
from contextlib import contextmanager
E=os.environ
def env(k): return E.get(k,'').strip()
def run(*args,timeout=150):
    return sp.check_output(args,text=True,timeout=timeout).strip()
def retry(fn):
    for delay in [0,8,25]:
        time.sleep(delay)
        try: return fn()
        except (OSError,sp.SubprocessError,ftplib.Error,EOFError):
            if delay==25: raise
def credentials(site):
    prefix={'adobe':'ADOBE_SFTP','shutterstock':'SHUTTERSTOCK','pond5':'POND5'}[site]
    host=env(prefix+'_HOST') or {'shutterstock':'ftps.shutterstock.com','pond5':'ftp.pond5.com'}.get(site,'')
    return re.sub('^(sftp|ftps|ftp)://','',host).strip('/'),env(prefix+'_USER'),env(prefix+'_PASS')
@contextmanager
def session(site,creds,book):
    host,user,pw=creds
    if site=='adobe':
        import paramiko,socket
        with socket.create_connection((host,22),timeout=60) as sock:
            with paramiko.Transport(sock) as t:
                t.start_client(timeout=60)
                key=t.get_remote_server_key()
                fingerprint='SHA256:'+base64.b64encode(hashlib.sha256(key.asbytes()).digest()).decode().rstrip('=')
                pinned=env('ADOBE_SFTP_FINGERPRINT') or book.data.get('host_key')
                if pinned and pinned!=fingerprint:raise ValueError('Adobe host key changed')
                if not pinned:
                    book.data['host_key']=fingerprint
                    book.save()
                t.auth_password(user,pw)
                t.set_keepalive(30)
                with paramiko.SFTPClient.from_transport(t) as s:
                    s.get_channel().settimeout(150)
                    def put(path,cb):
                        s.put(str(path),path.name,callback=lambda n,total:cb(n),confirm=True)
                    yield put,lambda name:s.stat(name).st_size
    else:
        with ftplib.FTP_TLS(context=ssl.create_default_context(),timeout=150) as ftp:
            ftp.connect(host,21)
            ftp.login(user,pw)
            ftp.prot_p()
            def send(path,cb):
                with path.open('rb') as f:ftp.storbinary('STOR '+path.name,f,262144,callback=lambda block:cb(f.tell()))
            ftp.voidcmd('TYPE I')
            yield send,ftp.size
from PIL import Image
import sys,random
lane=int(env('LANE') or '0')
deadline=time.monotonic()+270*60
sites=['adobe','shutterstock','pond5']
sites=sites[lane%3:]+sites[:lane%3]
hashes=json.loads(Path('hashes.json').read_text())
assert len(hashes)==len(set(hashes.values()))==384
items=[]
for d in ('fixed','borders','curated'):
    for c in json.loads(Path(d,'catalog.json').read_text())['clips']:
        items.append((d,c['id'],f"{d}_{c['id']:03}_{c['slug']}.mov"))
for i,f in enumerate(hashes):
    prefix='revel' if i<200 else 'festival' if i<374 else 'gala'
    items.append((prefix,f,prefix+'_'+Path(f).stem+'.jpg'))
assert len(set(t[2] for t in items))==464
items=items[lane::20]
def prepare():
    Path('SVG').mkdir(exist_ok=True)
    run('node','draw.js','1','200')
    run('node','gala.js')
    run(sys.executable,'design.py')
    run('g++','-O3','export.cpp','-o','export','-l:librsvg-2.so.2','-l:libcairo.so.2','-l:libgdk_pixbuf-2.0.so.0')
    for f,h in hashes.items():
        if hashlib.sha256(Path(f).read_bytes()).hexdigest()!=h:raise ValueError(f)
def render(d,i,name):
    p=Path(name)
    if name.endswith('.mov'):
        src=Path(d,'output',name[len(d)+1:])
        sp.run([sys.executable,'render.py','--ids',str(i)],cwd=d,check=True,timeout=7200)
        src.replace(p)
    else:
        w,h=map(int,re.search(r'width="(\d+)" height="(\d+)"',Path(i).read_text()[:300]).groups())
        if w==h:
            w=h=3840
            Path('square.svg').write_text(Path(i).read_text().replace('width="3000" height="3000"','width="3840" height="3840"',1))
            i='square.svg'
        if d=='gala':
            run('inkscape',i,'--export-width=3840','--export-filename=still.png')
            Image.open('still.png').convert('RGB').save(p,quality=98,subsampling=0)
        else:run('./export',i,name,'2' if w==h else str(int(w<h)))
        with Image.open(p) as im:
            assert im.size==(w,h) and max(im.size)==3840 and min(im.size)>=2160 and im.convert('L').getextrema()[0]+8<im.convert('L').getextrema()[1]
    return p
class Book:
    def __init__(self):
        self.ref=f'refs/heads/stock464-lane-{lane}'
        self.data={'host_key':'SHA256:He3/iar+1trnBj2W47D2vfNZTYIMOdkXylfaKnrnOQc'}
        self.parent=None
        run('git','config','user.name','github-actions[bot]')
        run('git','config','user.email','41898282+github-actions[bot]@users.noreply.github.com')
        if retry(lambda:run('git','ls-remote','origin',self.ref)):
            retry(lambda:run('git','fetch','--depth=1','origin',self.ref))
            self.parent=run('git','rev-parse','FETCH_HEAD')
            self.data=json.loads(run('git','show',self.parent+':state.json'))
    def save(self):
        Path('state.json').write_text(json.dumps(self.data,sort_keys=True))
        blob=run('git','hash-object','-w','state.json')
        tree=sp.check_output(['git','mktree'],input=f'100644 blob {blob}\tstate.json\n',text=True).strip()
        self.parent=run('git','commit-tree',tree,'-m','Save stock delivery progress',*(['-p',self.parent] if self.parent else []))
        retry(lambda:run('git','push','-q','origin',self.parent+':'+self.ref))
def deliver(book,site,p):
    key=site+'/'+p.name
    size=p.stat().st_size
    for delay in [0,10,35,90]:
        time.sleep(delay+random.random())
        if time.monotonic()>deadline+1800:return
        sent=[0];started=False
        try:
            with session(site,credentials(site),book) as (put,stat):
                if book.data.get(key)=='sending':
                    seen=stat(p.name)
                    if seen==size:book.data[key]='done';return
                    if seen is None or seen>size:return
                book.data[key]='sending'
                book.save()
                started=True
                put(p,lambda n:sent.__setitem__(0,n))
                book.data[key]='done'
                print(site,p.name,'done',flush=True)
                return
        except Exception as err:
            if isinstance(err,(ValueError,sp.SubprocessError)):raise
            if book.data.get(key)=='done':return
            if sent[0]<size and started:book.data[key]='retry'
            print(site,p.name,type(err).__name__,flush=True)
def main():
    assert all(all(credentials(s)) for s in sites),'Check account secrets'
    book=Book()
    def missing(n):return [s for s in sites if book.data.get(s+'/'+n)!='done']
    if not any(missing(n) for _,_,n in items):return
    prepare()
    for d,i,n in items:
        if time.monotonic()>deadline:break
        todo=missing(n)
        if not todo:continue
        print('Preparing',n,flush=True)
        p=render(d,i,n)
        for s in todo:
            deliver(book,s,p)
            book.save()
        p.unlink()
    left=[(n,missing(n)) for _,_,n in items if missing(n)]
    if left:raise RuntimeError(left)
    print('Verified receipts',len(items)*3)
if __name__=='__main__':main()
