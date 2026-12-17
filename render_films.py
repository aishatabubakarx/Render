#!/usr/bin/env python3
"""Render the 81 films to true 4K (3840x2160), 30 fps, ProRes 422 HQ .mov. There are no options: size, container and frame rate are fixed.

Each frame is drawn by the film's own code (REEL.draw at t = frame/30) and read straight from the WebGL canvas, so the picture is exactly what the code draws.
Each film is split into 24 checkpoints of 25 frames, then the parts are joined without re-encoding.

  python render_films.py plan [--ids SW01,BS05]       job list for the workflow
  python render_films.py part SW01 0 [--out DIR]      render one part of one film
  python render_films.py merge SW01 --segs DIR --out DIR   join the parts into the final file named exactly as in the CSVs
  python render_films.py verify-names                 the file names must equal the Filename column of the Adobe, Shutterstock and Pond5 CSVs
  python render_films.py check-gl                     which software GL backend the runner has
"""
import argparse, base64, csv, glob, json, os, pathlib, subprocess, sys, time
HERE = pathlib.Path(__file__).resolve().parent
CAT = json.load(open(HERE / 'catalog.json', encoding='utf-8'))
CLIPS = {c['key']: c for c in CAT['clips']}
FPS, SECONDS, PARTS = CAT['fps'], CAT['seconds'], 24
FRAMES = FPS * SECONDS
PART_FRAMES = int(os.environ.get('FILM_PART_FRAMES', FRAMES // PARTS))      # the env override is only for tests
READ_JS = """()=>{const c=document.getElementById('screen');const gl=c.getContext('webgl2')||c.getContext('webgl');
const w=c.width,h=c.height;const px=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
const err=gl.getError();if(err||gl.isContextLost())throw Error('WebGL read failed '+err);
let s='';const CH=1<<15;for(let i=0;i<px.length;i+=CH)s+=String.fromCharCode.apply(null,px.subarray(i,i+CH));return [w,h,btoa(s)]}"""

def gl_args():
    if os.environ.get('FILM_GL') == 'swiftshader':
        return ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl']
    return ['--use-gl=angle', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-webgl']      # Mesa llvmpipe: about 2x faster than SwiftShader at 4K

def renderer_name(page):
    return page.evaluate("(()=>{const g=document.createElement('canvas').getContext('webgl2');if(!g)return 'NO WEBGL';const e=g.getExtension('WEBGL_debug_renderer_info');return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'unknown'})()")

def check_gl():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=gl_args()); pg = b.new_page(); name = renderer_name(pg); b.close()
    print('GL renderer:', name)
    if 'NO WEBGL' in name: sys.exit('WebGL is not available on this machine')
    if 'llvmpipe' not in name: print('WARNING: llvmpipe not in use (slower SwiftShader fallback); every part of a film must use the same backend')

def open_film(pw, key, width):
    c = CLIPS[key]
    b = pw.chromium.launch(args=gl_args())
    pg = b.new_page(viewport={'width': 1280, 'height': 720})
    pg.add_init_script("window.offlineCapture=true")
    pg.goto((HERE / 'pages' / f"{c['page']}.html").as_uri())
    pg.wait_for_function("typeof REEL==='object'", timeout=120000)
    pg.wait_for_timeout(1500)
    pg.evaluate("document.fonts.ready.then(()=>true)")
    pg.evaluate(f'REEL.resize({width})')
    return b, pg, c

def grab(pg):
    import numpy as np
    w, h, b64 = pg.evaluate(READ_JS)
    return np.frombuffer(base64.b64decode(b64), np.uint8).reshape(h, w, 4)[::-1, :, :3]

def ffmpeg_cmd(w, h, out):
    return ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{h}', '-framerate', str(FPS), '-i', '-',
            '-c:v', 'prores_ks', '-profile:v', '3', '-pix_fmt', 'yuv422p10le', '-vendor', 'apl0',
            '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', out]

def render_part(key, part, outdir, width=None):
    from playwright.sync_api import sync_playwright
    width = width or CAT['width']
    os.makedirs(outdir, exist_ok=True)
    out = pathlib.Path(outdir) / f'{key}.p{part}.mov'
    first, last = part * PART_FRAMES, min((part + 1) * PART_FRAMES, FRAMES) if 'FILM_PART_FRAMES' not in os.environ else (part + 1) * PART_FRAMES
    t0 = time.time()
    with sync_playwright() as pw:
        b, pg, c = open_film(pw, key, width)
        print(f'{key} part {part}: frames {first}-{last - 1} on', renderer_name(pg), flush=True)
        ff = None
        for k in range(first, last):
            pg.evaluate('([i,t])=>REEL.seek(i,t)', [c['film'], k / FPS])
            a = grab(pg)
            if 30 <= k < FRAMES-30 and not a.any():
                raise RuntimeError(f'{key} unexpected black frame {k}, stopping before encoding')
            if ff is None:
                h, w = a.shape[:2]
                assert w == width and h == width * 9 // 16, f'canvas is {w}x{h}'
                ff = subprocess.Popen(ffmpeg_cmd(w, h, str(out) + '.tmp.mov'), stdin=subprocess.PIPE)
            ff.stdin.write(a.tobytes())
            if (k - first) % 20 == 0: print(f'  frame {k} ({time.time() - t0:.0f}s)', flush=True)
        ff.stdin.close(); ff.wait()
        b.close()
    if ff.returncode: sys.exit('ffmpeg failed')
    os.replace(str(out) + '.tmp.mov', out)
    print(f'{key} part {part} done: {last - first} frames in {time.time() - t0:.0f}s -> {out.name} ({out.stat().st_size / 1e6:.0f} MB)', flush=True)

def frames_in(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames,width,height', '-of', 'default=nw=1', str(path)], capture_output=True, text=True).stdout
    d = dict(l.split('=', 1) for l in r.strip().splitlines() if '=' in l)
    return int(d['nb_frames']), int(d['width']), int(d['height'])

def merge(key, segdir, outdir):
    c = CLIPS[key]; os.makedirs(outdir, exist_ok=True)
    segs = []
    for group in range(3):
        legacy = pathlib.Path(segdir) / f'{key}.legacy{group}.mov'
        if legacy.exists():
            segs.append(legacy)
        else:
            segs.extend(pathlib.Path(segdir) / f'{key}.p{p}.mov' for p in range(group*8,group*8+8))
    missing = [s.name for s in segs if not s.exists()]
    if missing: sys.exit(f'missing parts: {missing}')
    for seg in segs:
        expected = 200 if '.legacy' in seg.name else PART_FRAMES
        count, width, height = frames_in(seg)
        if count != expected or ('FILM_PART_FRAMES' not in os.environ and (width,height)!=(3840,2160)):
            sys.exit(f'Invalid checkpoint {seg}: {count} frames, {width}x{height}')
    lst = pathlib.Path(outdir) / f'{key}.list.txt'
    lst.write_text(''.join(f"file '{s.resolve()}'\n" for s in segs))
    out = pathlib.Path(outdir) / c['out']
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(out)], check=True)
    lst.unlink()
    n, w, h = frames_in(out)
    expect = PART_FRAMES * PARTS if 'FILM_PART_FRAMES' in os.environ else FRAMES
    print(f"{out.name}: {n} frames, {w}x{h}, {out.stat().st_size / 1e6:.0f} MB")
    if n != expect: sys.exit(f'expected {expect} frames, got {n}')

def plan(ids):
    keys = [c['key'] for c in CAT['clips'] if not ids or c['key'] in ids]
    tasks = [dict(clip=k, part=p, idx=CLIPS[k]['idx']) for k in keys for p in range(PARTS)]
    print(json.dumps(dict(render=dict(include=tasks), merge=dict(include=[dict(clip=k, idx=CLIPS[k]['idx']) for k in keys]), n_tasks=len(tasks), n_clips=len(keys))))

def verify_names():
    names = [c['out'] for c in CAT['clips']]; bad = 0
    files = sorted(glob.glob(str(HERE / 'csv' / '*' / '*.csv')))
    ok_all = set(names)
    for f in files:
        rows = list(csv.DictReader(open(f, encoding='utf-8-sig'))); fn = [r['Filename'] for r in rows]
        extra, miss = set(fn) - ok_all, (ok_all - set(fn)) if 'ALL' in f else set()
        flag = 'OK' if not extra and not miss and len(fn) == len(set(fn)) else 'MISMATCH'
        if flag != 'OK': bad += 1
        print(f'{flag}: {os.path.relpath(f, HERE)} ({len(fn)} rows)' + (f' unknown names: {sorted(extra)[:3]}' if extra else '') + (f' missing: {sorted(miss)[:3]}' if miss else ''))
    long = [n for n in names if len(n) > 30]
    print(f'{len(names)} file names; identical to the CSV Filename column on every platform: {not bad}')
    if long: print(f'NOTE: {len(long)} names are longer than 30 characters (Adobe Stock CSV limit): {long[:3]} ...')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); sub = ap.add_subparsers(dest='cmd')
    s = sub.add_parser('plan'); s.add_argument('--ids', default='')
    s = sub.add_parser('part'); s.add_argument('clip'); s.add_argument('part', type=int); s.add_argument('--out', default='segments'); s.add_argument('--width', type=int, default=0)
    s = sub.add_parser('merge'); s.add_argument('clip'); s.add_argument('--segs', default='segments'); s.add_argument('--out', default='output')
    sub.add_parser('verify-names'); sub.add_parser('check-gl')
    a = ap.parse_args()
    if a.cmd == 'plan': plan({x for x in a.ids.replace(' ', '').split(',') if x})
    elif a.cmd == 'part': render_part(a.clip, a.part, a.out, a.width or None)
    elif a.cmd == 'merge': merge(a.clip, a.segs, a.out)
    elif a.cmd == 'verify-names': verify_names()
    elif a.cmd == 'check-gl': check_gl()
    else: ap.print_help()
