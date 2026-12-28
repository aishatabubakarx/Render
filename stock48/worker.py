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
import sys,random
lane=int(env('LANE') or '0')
deadline=time.monotonic()+268*60
sites=['adobe','shutterstock','pond5']
sites=sites[lane%3:]+sites[:lane%3]
class Book:
    def __init__(self):
        self.ref=f'refs/heads/nx48-lane-{lane}'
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
interrupted={'GL331_085.mov':277971411,'GL331_087.mov':244484914,'GL331_088.mov':230444778,'GL331_089.mov':284844550,'GL331_091.mov':248832712}
def targets(c):
    if c['batch']=='adobe':
        assert re.fullmatch(r'GL331_\d{3}\.mov',c['file'])
        return ['adobe']
    assert c['batch']=='new' and re.fullmatch(r'NX48_\d\d_\d\d\.mov',c['file'])
    return sites
def deliver(book,site,p):
    assert p.name.startswith('NX48_') or (site=='adobe' and p.name.startswith('GL331_'))
    key=site+'/'+p.name
    size=p.stat().st_size
    for delay in [0,10,35,90]:
        time.sleep(delay+random.random())
        if time.monotonic()>deadline+3900:return
        sent=[0];started=False
        try:
            with session(site,credentials(site),book) as (put,stat):
                if p.name in interrupted or book.data.get(key) in ('sending','retry'):
                    try:seen=stat(p.name)
                    except (FileNotFoundError,ftplib.error_perm):
                        if book.data.get(key)=='sending':
                            print(site,p.name,'Awaiting confirmation after interrupted transfer');return
                        seen=0
                    if seen in (size,interrupted.get(p.name,-1)):
                        print(site,p.name,'Full remote file present. Skipping transfer.',flush=True)
                        book.data[key]='done';return
                    if seen is None or seen>max(size,interrupted.get(p.name,0)):
                        print(site,p.name,'Unexpected remote size. Hold for review.',flush=True);return
                book.data[key]='sending'
                book.save()
                started=True
                put(p,lambda n:sent.__setitem__(0,n))
                book.data[key]='done'
                print(site,p.name,'Transfer complete. Portal processing unverified.',flush=True)
                return
        except Exception as err:
            if isinstance(err,(ValueError,sp.SubprocessError)):raise
            if book.data.get(key)=='done':return
            if sent[0]<size and started:book.data[key]='retry'
            print(site,p.name,type(err).__name__,flush=True)
def plan():
    entries=json.loads(Path('list.json').read_text())
    groups=json.loads(Path('lanes.json').read_text())
    assert len(entries)==len(set(c['file'] for c in entries))==484
    assert sorted(sum(groups,[]))==list(range(1,485)) and len(groups)==20
    assert all(c['batch']=='adobe' for c in entries[430:])
    assert sum(len(targets(c)) for c in entries)==1344
    assert {c['file'] for c in entries[430:]}>=set(interrupted)
    assert all(c['n']!=27 and (c['i']>0 or c['n'] in (1,2,3,11,14,16,39,40,47)) and c['name'] not in {'Twisted Ribbon','Emerald Christmas','Diamond rain','Rose gold waves','Hot Pink','Matrix Green'} for c in entries[:430])
    return entries,groups
def main():
    entries,groups=plan()
    assert 0<=lane<20
    book=Book()
    def missing(c):return [s for s in targets(c) if book.data.get(s+'/'+c['file'])!='done']
    items=groups[lane]
    print('Lane',lane,'clips',items,flush=True)
    for ident in items:
        if time.monotonic()>deadline:break
        c=entries[ident-1]
        p=Path(c['file'])
        todo=[s for s in missing(c) if all(credentials(s))]
        if not todo:continue
        print('Preparing',p.name,c['name'],todo,flush=True)
        try:
            remaining=int(deadline+3800-time.monotonic())
            if remaining<900:break
            cleanenv={k:v for k,v in E.items() if k in ['PATH','HOME','LANG','LC_ALL','TMPDIR','LD_LIBRARY_PATH','PLAYWRIGHT_BROWSERS_PATH','VIRTUAL_ENV']}
            try:sp.run([sys.executable,'-u','encode.py',str(ident)],env=cleanenv,check=True,timeout=min(remaining,12500))
            except (sp.CalledProcessError,sp.TimeoutExpired):
                print('Hold for retry',p.name,flush=True);continue
            book.data['bytes/'+p.name]=p.stat().st_size
            for site in todo:
                deliver(book,site,p)
                book.save()
        finally:p.unlink(missing_ok=True)
    left=[(entries[i-1]['file'],missing(entries[i-1])) for i in items if missing(entries[i-1])]
    total=sum(len(targets(entries[i-1])) for i in items)
    print('Transport receipts',total-sum(len(m) for _,m in left),'of',total,flush=True)
    if left:raise RuntimeError(left)
if __name__=='__main__':main()
