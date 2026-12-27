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

groups=[[224, 23, 43, 276, 189, 58, 78, 269, 135, 139, 159, 125, 310, 329, 204, 104], [225, 24, 44, 277, 190, 59, 79, 270, 136, 140, 160, 126, 311, 330, 205, 105], [226, 25, 45, 278, 191, 60, 80, 271, 137, 141, 161, 127, 312, 331, 206, 106], [227, 243, 22, 42, 275, 103, 61, 81, 264, 272, 154, 132, 317, 290, 93, 207, 107], [228, 13, 32, 283, 254, 1, 62, 82, 265, 273, 155, 133, 318, 291, 94, 208, 108], [229, 234, 14, 34, 256, 3, 179, 68, 249, 146, 166, 319, 299, 292, 95, 209, 109], [230, 235, 15, 35, 257, 4, 180, 69, 250, 147, 167, 320, 300, 293, 96, 210, 110], [231, 236, 16, 36, 258, 5, 181, 70, 251, 148, 168, 321, 301, 294, 97, 211, 111], [232, 237, 17, 37, 259, 6, 182, 71, 252, 149, 169, 322, 302, 295, 98, 212, 112], [233, 238, 18, 38, 260, 7, 183, 72, 253, 150, 170, 323, 303, 296, 99, 213, 113], [83, 241, 20, 40, 261, 8, 184, 53, 73, 267, 157, 328, 308, 297, 100, 214, 114], [84, 242, 21, 41, 12, 188, 57, 77, 268, 134, 138, 158, 309, 298, 101, 215, 115], [85, 239, 33, 52, 255, 2, 178, 67, 248, 266, 156, 327, 124, 307, 102, 216, 116], [86, 26, 46, 262, 9, 185, 54, 74, 151, 171, 324, 304, 194, 201, 217, 117], [87, 27, 47, 263, 10, 186, 55, 75, 152, 172, 325, 305, 195, 202, 218, 118], [88, 240, 19, 39, 274, 11, 187, 56, 76, 153, 173, 326, 306, 196, 203, 219, 119], [89, 28, 48, 279, 174, 192, 63, 244, 142, 162, 128, 313, 286, 197, 220, 120], [90, 29, 49, 280, 175, 193, 64, 245, 143, 163, 129, 314, 287, 198, 221, 121], [91, 30, 50, 281, 176, 284, 65, 246, 144, 164, 130, 315, 288, 199, 222, 122], [92, 31, 51, 282, 177, 285, 66, 247, 145, 165, 131, 316, 289, 200, 223, 123]]
def main():
    entries=json.loads(Path('list.json').read_text())
    assert len(entries)==331 and 0<=lane<20 and len(groups)==20
    assert sorted(sum(groups,[]))==list(range(1,332))
    assert all(c['file']==f"GL331_{i:03}.mov" and 5<=c['sec']<=60 for i,c in enumerate(entries,1))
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
