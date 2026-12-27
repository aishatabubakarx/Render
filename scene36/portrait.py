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
deadline=time.monotonic()+255*60
sites=['adobe','shutterstock','pond5']
sites=sites[lane%3:]+sites[:lane%3]
class Book:
    def __init__(self):
        self.ref=f'refs/heads/gl331-vertical-{lane}'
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
        if time.monotonic()>deadline+4500:return
        sent=[0];started=False
        try:
            with session(site,credentials(site),book) as (put,stat):
                if book.data.get(key) in ('sending','retry'):
                    try:seen=stat(p.name)
                    except (FileNotFoundError,ftplib.error_perm):
                        if book.data[key]=='sending':
                            print(site,p.name,'Unconfirmed prior transfer, verify remotely');return
                        seen=0
                    if seen==size:book.data[key]='done';return
                    if seen is None or seen>size:return
                book.data[key]='sending'
                book.save()
                started=True
                put(p,lambda n:sent.__setitem__(0,n))
                book.data[key]='done'
                print(site,p.name,'transfer complete, portal processing unverified',flush=True)
                return
        except Exception as err:
            if isinstance(err,(ValueError,sp.SubprocessError)):raise
            if book.data.get(key)=='done':return
            if sent[0]<size and started:book.data[key]='retry'
            print(site,p.name,type(err).__name__,flush=True)

groups=[[1, 21], [2, 22], [3, 23], [4, 24], [5, 25], [6, 26], [7, 27], [8, 28], [9, 29], [10, 30], [11], [12], [13], [14], [15], [16], [17], [18], [19], [20]]
def main():
    entries=json.loads(Path('list.json').read_text())
    assert len(entries)==30 and 0<=lane<len(groups)
    assert sorted(sum(groups,[]))==list(range(1,len(entries)+1))
    assert all(re.fullmatch(r'GL331_[0-9]{3}_V\.mov',c['file']) and c['vertical'] and ((c['n']==36 and c['i']==0) or (c['n']==37 and 1<=c['i']<=29)) and 5<=c['sec']<=60 for i,c in enumerate(entries,1))
    assert all(all(credentials(s)) for s in sites),'Missing upload credentials'
    book=Book()
    def missing(n):return [s for s in sites if book.data.get(s+'/'+n)!='done']
    items=groups[lane]
    print('Lane',lane,'clips',items)
    for ident in items:
        if time.monotonic()>deadline:break
        c=entries[ident-1]
        p=Path(c['file'])
        todo=missing(p.name)
        if not todo:continue
        print('Preparing',p.name,c['name'],flush=True)
        try:
            remaining=int(deadline+3900-time.monotonic())
            if remaining<900:break
            cleanenv={k:v for k,v in E.items() if not k.startswith(('ADOBE_','POND5_','SHUTTERSTOCK_','GITHUB_','ACTIONS_','GH_','GIT_'))}
            try:sp.run([sys.executable,'-u','encode.py',str(ident)],env=cleanenv,check=True,timeout=min(remaining,10500))
            except (sp.CalledProcessError,sp.TimeoutExpired):
                print('Hold for retry',p.name);continue
            book.data['bytes/'+p.name]=p.stat().st_size
            for site in todo:
                deliver(book,site,p)
                book.save()
        finally:p.unlink(missing_ok=True)
    left=[(i,missing(entries[i-1]['file'])) for i in items if missing(entries[i-1]['file'])]
    print('Transport receipts',len(items)*3-sum(len(m) for _,m in left),'of',len(items)*3,flush=True)
    if left:raise RuntimeError(left)
if __name__=='__main__':main()
