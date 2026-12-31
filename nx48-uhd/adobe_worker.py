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
    assert site=='adobe'
    prefix='ADOBE_SFTP'
    host=env(prefix+'_HOST')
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
                        assert re.fullmatch(r'AD3_(NX48R_\d\d_\d\d|GL331_\d{3})\.mov',path.name)
                        s.put(str(path),path.name,callback=lambda n,total:cb(n),confirm=True)
                    yield put,lambda name:s.stat(name).st_size
import sys,random
lane=int(env('LANE') or '0')
deadline=time.monotonic()+255*60
sites=['adobe']
class Book:
    def __init__(self):
        self.ref=f'refs/heads/nx48-adobe-v3-lane-{lane}'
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
def targets(c):
    if c['batch']=='adobe':
        assert re.fullmatch(r'GL331_\d{3}\.mov',c['file'])
        return ['adobe']
    assert c['batch']=='new' and re.fullmatch(r'NX48R_\d\d_\d\d\.mov',c['file'])
    return sites

def plan():
    records=json.loads(Path('list.json').read_text())
    lanes=json.loads(Path('lanes.json').read_text())
    approved=json.loads(Path('allowed-alpha.json').read_text())
    assert len(records)==len({c['file'] for c in records})==484
    assert len(lanes)==20 and sorted(sum(lanes,[]))==list(range(1,485))
    assert all(c['batch']=='new' for c in records[:430])
    assert all(c['batch']=='adobe' for c in records[430:])
    assert len(approved)==265 and set(approved)=={c['file'] for c in records if c['alpha']}
    assert sum(c['green_screen'] for c in records)==36 and sum(c['vertical'] for c in records)==20
    for c in records:
        n=c['n']
        if c['batch']=='new':
            assert n!=27 and (c['i']>0 or n in (1,2,3,11,14,16,39,40,47))
            assert c['name'] not in {'Twisted Ribbon','Emerald Christmas','Diamond rain','Rose gold waves','Hot Pink','Matrix Green'}
            assert (Path('src')/f'{n}.html').exists() and (Path('ref')/f'{n}.html').exists()
            assert c['green_screen']==(n in (5,20,24,33))
            if c['green_screen']:
                assert not c['alpha'] and '#0eca42' in Path(f'src/{n}.html').read_text()
        else:
            assert Path(f'src/original{n}.js').exists()
            if c['alpha']:assert Path(f'src/old{n}.js').exists()
    counts={site:sum(site in targets(c) for c in records) for site in sites}
    assert counts=={'adobe':484}
    print('Inventory verified',counts,flush=True)
    # Prioritize the verified clock and the eight previously oversized clips.
    for row in lanes:
        row.sort(key=lambda n:0 if n==354 else 1 if n in (51,55,477,478,479,480,481,483) else 2)
    assert len(set('AD3_'+c['file'] for c in records))==484
    assert all(targets(c)==['adobe'] for c in records)
    return records,lanes

def send_one(book,site,p):
    key=site+'/'+p.name
    assert not book.data.get(key) in ('sending','done')
    for delay in (0,12,45):
        if time.monotonic()>deadline+4550:return
        time.sleep(delay+random.random())
        try:
            with session(site,credentials(site),book) as (put,stat):
                # Persist the intent before opening a remote file. No automatic replay on uncertain completion.
                book.data[key]='sending'
                book.save()
                put(p,lambda sent:None)
                book.data[key]='done'
                book.save()
                print('Transfer confirmed',site,p.name,flush=True)
                return
        except Exception as e:
            print('Delivery issue',site,p.name,type(e).__name__,flush=True)
            if isinstance(e,(ValueError,sp.SubprocessError)):raise
            if book.data.get(key)=='sending':return
            if book.data.get(key)=='done':return

def main():
    entries,lanes=plan()
    assert 0<=lane<20
    assert all(credentials('adobe')),'Missing Adobe credentials'
    book=Book()
    items=[entries[i-1] for i in lanes[lane]]
    # Check only interrupted transfers from this revision. A missing file
    # might already be processing on the portal, so never resend it blindly.
    for c in items:
        for site in targets(c):
            name='AD3_'+c['file']
            key=site+'/'+name
            if book.data.get(key)!='sending':continue
            expected=book.data.get('bytes/'+name)
            if not expected:continue
            try:
                with session(site,credentials(site),book) as (_,stat):
                    seen=stat(name)
            except Exception as e:
                print('Awaiting portal confirmation',key,type(e).__name__,flush=True)
                continue
            if seen==expected:
                book.data[key]='done'
            elif seen is not None and 0<=seen<expected and name.startswith('AD3_'):
                book.data[key]='partial'
            else:continue
            print('Recovered transfer state',key,book.data[key],flush=True)
            book.save()
    def pending(c):
        return [s for s in targets(c) if book.data.get(s+'/AD3_'+c['file']) not in ('done','sending')]
    def todo(c):
        return pending(c) and book.data.get('attempt/AD3_'+c['file'],0)<3
    envsafe={k:v for k,v in E.items() if k in ['PATH','HOME','LANG','LC_ALL','TMPDIR','LD_LIBRARY_PATH','PLAYWRIGHT_BROWSERS_PATH','VIRTUAL_ENV']}
    for c in sorted(items,key=lambda c:book.data.get('attempt/AD3_'+c['file'],0)):
        if not todo(c):continue
        if time.monotonic()>deadline:break
        src=Path('masters')/c['file']
        p=src.with_name('AD3_'+src.name)
        assert not src.exists()
        assert not p.exists()
        k='attempt/'+p.name
        book.data[k]=book.data.get(k,0)+1
        book.save()
        try:
            print('Rendering',p.name,c['name'],flush=True)
            try:
                sp.run([sys.executable,'-u','adobe_encode.py',str(entries.index(c)+1)],env=envsafe,check=True,timeout=min(14400,max(240,int(deadline+4080-time.monotonic()))))
            except (sp.CalledProcessError,sp.TimeoutExpired):
                print('HELD before delivery',p.name,flush=True)
                continue
            src.rename(p)
            assert 0<p.stat().st_size<3900000000
            book.data['bytes/'+p.name]=p.stat().st_size
            for site in pending(c):
                if not all(credentials(site)):
                    print('Missing connection settings',site,flush=True)
                    continue
                send_one(book,site,p)
        finally:
            p.unlink(missing_ok=True)
            src.unlink(missing_ok=True)
            src.with_suffix('.fit.mov').unlink(missing_ok=True)
    unresolved=[(c['file'],s,book.data.get(s+'/AD3_'+c['file'],'held')) for c in items for s in targets(c) if book.data.get(s+'/AD3_'+c['file'])!='done']
    print('Outstanding',unresolved,flush=True)
    if env('GITHUB_STEP_SUMMARY'):
        with open(env('GITHUB_STEP_SUMMARY'),'a') as f:
            print('### Adobe lane',lane,file=f)
            print(len(items)-len(unresolved),'of',len(items),'transfers confirmed.',file=f)
            for name,_,reason in unresolved:print('- AD3_'+name,reason,file=f)
    if unresolved:
        if not any(todo(c) for c in items):
            print('Review needed. No automatic retransmission of uncertain transfers.',flush=True)
        raise RuntimeError('Delivery incomplete. See holds above.')
if __name__=='__main__':main()
