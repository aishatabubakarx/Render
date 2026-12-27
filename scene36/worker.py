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
        self.ref=f'refs/heads/gl331-lane-{lane}'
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

groups=[[22, 309, 41, 259, 180, 55, 75, 253, 127, 131, 151, 118, 289], [213, 23, 42, 260, 181, 56, 76, 254, 128, 132, 152, 119, 290, 307, 194, 99], [214, 24, 43, 261, 182, 57, 77, 255, 129, 133, 153, 120, 291, 308, 195, 100], [215, 230, 21, 40, 258, 98, 58, 78, 256, 146, 125, 296, 270, 196, 101], [216, 31, 266, 1, 59, 79, 249, 257, 147, 126, 297, 271, 89, 197, 102], [217, 13, 32, 241, 3, 170, 65, 235, 138, 158, 272, 90, 198, 103], [218, 222, 14, 33, 242, 4, 171, 66, 236, 139, 159, 298, 279, 273, 91, 199, 104], [219, 223, 15, 34, 243, 5, 172, 67, 237, 140, 160, 299, 280, 274, 92, 200, 105], [220, 224, 16, 35, 244, 6, 173, 68, 238, 141, 161, 300, 281, 275, 93, 201, 106], [221, 225, 17, 36, 245, 7, 174, 69, 239, 142, 162, 301, 282, 276, 94, 202, 107], [228, 19, 38, 246, 8, 175, 70, 251, 149, 306, 287, 277, 95, 203, 108], [80, 229, 20, 39, 12, 179, 54, 74, 252, 130, 150, 288, 278, 96, 204, 109], [81, 226, 50, 240, 2, 169, 64, 234, 250, 148, 305, 286, 97, 205, 110], [82, 25, 44, 247, 9, 176, 51, 71, 143, 163, 302, 283, 191, 206, 111], [83, 26, 45, 248, 10, 177, 52, 72, 144, 164, 303, 284, 185, 192, 207, 112], [84, 227, 18, 37, 11, 178, 53, 73, 145, 165, 304, 285, 186, 193, 208, 113], [85, 27, 46, 262, 183, 60, 134, 154, 121, 292, 187, 209, 114], [86, 28, 47, 263, 166, 184, 61, 231, 135, 155, 122, 293, 268, 188, 210, 115], [87, 29, 48, 264, 167, 62, 232, 136, 156, 123, 294, 269, 189, 211, 116], [88, 30, 49, 265, 168, 267, 63, 233, 137, 157, 124, 295, 190, 212, 117]]
def main():
    entries=json.loads(Path('list.json').read_text())
    assert len(entries)==309 and 0<=lane<20 and len(groups)==20
    assert sorted(sum(groups,[]))==list(range(1,len(entries)+1))
    assert all(re.fullmatch(r'GL331_[0-9]{3}(?:_V)?\.mov',c['file']) and int(c['file'][6:9]) not in [13, 33, 53, 83, 93, 104, 124, 134, 174, 194, 204, 224, 234, 244, 254, 264, 274, 284, 286, 289, 299, 319, 329] and 5<=c['sec']<=60 for i,c in enumerate(entries,1))
    assert all(all(credentials(s)) for s in sites),'Missing upload credentials'
    assert len({c['file'] for c in entries})==len(entries)
    assert all(c['i'] or c['n'] in (*range(12),17,36) for c in entries)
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
