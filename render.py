#!/usr/bin/env python3
"""Render catalog.json at true 3840x2160, 30 fps, ProRes 422 HQ. Every frame is drawn by the clip's own code.
  python render.py [--ids 1,62] [--shard 0 --shards 25] [--seconds 1] [--stills DIR]"""
import argparse, base64, json, os, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
CAT = json.load(open(HERE / 'catalog.json'))
INIT = """window.__K=2;window.requestAnimationFrame=()=>0;
const P=CanvasRenderingContext2D.prototype;for(const n of ['shadowBlur','shadowOffsetX','shadowOffsetY']){const d=Object.getOwnPropertyDescriptor(P,n);Object.defineProperty(P,n,{get(){return d.get.call(this)/(this.__k||1)},set(v){d.set.call(this,v*(this.__k||1))}})}"""
SETUP = """([page,g,v])=>{c.width=3840;c.height=2160;x.__k=2;x.setTransform(2,0,0,2,0,0);
 if(page=='five'){gl.viewport(0,0,G.width,G.height);const f=SETS[g][1][v];window.__draw=u=>{x.globalAlpha=1;f(u)}}
 else if(page=='fifty'){pick(g,v);window.__draw=u=>{x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,1920,1080);[dust,snow,call,blast,petals][g](u);x.globalAlpha=1}}
 else if(page=='inv'||page=='words'||page=='more'){pick(v);window.__draw=draw}
 else if(page=='ten'){pick(v);window.__draw=u=>frame(u*15)}
 else window.__draw=u=>frame(u*15)}"""
GRAB = "u=>{__draw(u);return c.toDataURL('image/png').slice(22)}"

def launch(pw):
    args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', '--force-color-profile=srgb']
    exe = os.environ.get('CHROME')
    if exe: args += ['--no-sandbox', '--single-process', '--no-zygote']
    return pw.chromium.launch(executable_path=exe, args=args)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ids', default=''); ap.add_argument('--shard', type=int, default=0); ap.add_argument('--shards', type=int, default=1)
    ap.add_argument('--seconds', type=float, default=0); ap.add_argument('--stills', default=''); ap.add_argument('--out', default='output'); ap.add_argument('--workers', type=int, default=1)
    a = ap.parse_args()
    want = {int(i) for i in a.ids.replace(' ', '').split(',') if i}
    jobs = [c for c in CAT['clips'] if (c['id'] - 1) % a.shards == a.shard and (not want or c['id'] in want)]
    os.makedirs(a.stills or a.out, exist_ok=True)
    if a.workers > 1:
        from concurrent.futures import ThreadPoolExecutor
        run = lambda k: (k['id'], subprocess.run([sys.executable, __file__, '--ids', str(k['id']), '--out', a.out, '--seconds', str(a.seconds)]).returncode)
        bad = [i for i, code in ThreadPoolExecutor(a.workers).map(run, jobs) if code]
        if bad: raise SystemExit(f'failed clips: {bad}')
        return
    failed = []
    with sync_playwright() as pw:
        for k in jobs:
            t0 = time.time(); stem = f"{k['id']:03d}_{k['slug']}"; ff = None
            b = launch(pw)
            try:
                pg = b.new_page(); errors = []; pg.on('pageerror', lambda e: errors.append(str(e)))
                pg.add_init_script(INIT); pg.goto((HERE / 'anims' / (k['page'] + '.html')).as_uri())
                pg.evaluate(SETUP, [k['page'], k['g'], k['v']])
                grab = lambda u: base64.b64decode(pg.evaluate(GRAB, u))
                if a.stills:
                    pathlib.Path(a.stills, stem + '.png').write_bytes(grab(.6))
                else:
                    n = round((a.seconds or k['dur']) * 30); total = round(k['dur'] * 30)
                    tmp = f'{a.out}/{stem}.part.mov'
                    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-',
                        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv422p10le', '-c:v', 'prores_ks', '-profile:v', '3', '-vendor', 'apl0',
                        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', tmp], stdin=subprocess.PIPE)
                    for f in range(n):
                        png = grab(f / total); ff.stdin.write(png)
                        if f == int(n * .6):
                            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-vf', 'scale=1280:720', f'{a.out}/{stem}.jpg'], input=png)
                    ff.stdin.close()
                    if ff.wait(): raise RuntimeError('ffmpeg failed')
                    os.replace(tmp, f'{a.out}/{stem}.mov')
                if errors: raise RuntimeError(errors[0])
                print(k['id'], stem, f'ok {time.time() - t0:.1f}s', flush=True)
            except Exception as e:
                failed.append(k['id']); print(k['id'], stem, 'FAILED', repr(e)[:300], flush=True)
            finally:
                b.close()
    if failed: raise SystemExit(f'failed clips: {failed}')

if __name__ == '__main__':
    main()
