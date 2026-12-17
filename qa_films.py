#!/usr/bin/env python3
"""Glitch scan: for every film render 10 windows of 3 consecutive frames (at 640 px wide) and look for blank frames, black-outs and sudden jumps.
  python qa_films.py [--budget 240] [--out DIR]     resumes where it stopped; results in DIR/qa.jsonl"""
import argparse, json, os, pathlib, sys, time
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import render_films as R
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('--budget', type=int, default=240); ap.add_argument('--out', default='/tmp/batch/qa'); a = ap.parse_args()
out = pathlib.Path(a.out); (out / 'thumbs').mkdir(parents=True, exist_ok=True)
done = {json.loads(l)['key'] for l in open(out / 'qa.jsonl')} if (out / 'qa.jsonl').exists() else set()
T0 = time.time(); TIMES = [0.5, 3, 6, 199/30, 9, 12, 399/30, 15, 17.5, 19.4]
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    for page in ('sea', 'sw', 'bs', 'ms'):
        todo = [c for c in R.CAT['clips'] if c['page'] == page and c['key'] not in done]
        if not todo: continue
        b, pg, c0 = R.open_film(pw, todo[0]['key'], 640)
        for c in todo:
            if time.time() - T0 > a.budget: break
            fr, tt = [], []
            for t0 in TIMES:
                k0 = round(t0 * R.FPS)
                for j in range(3):
                    pg.evaluate('([i,t])=>REEL.seek(i,t)', [c['film'], (k0 + j) / R.FPS]); fr.append(R.grab(pg).astype(np.float32)); tt.append((k0 + j) / R.FPS)
            means = [float(f.mean()) for f in fr]
            diffs = [float(np.abs(fr[i + 1] - fr[i]).mean()) for i in range(len(fr) - 1) if i % 3 != 2]       # only within a window
            mid = fr[TIMES.index(9) * 3]; Image.fromarray(mid.astype(np.uint8)).resize((320, 180), Image.LANCZOS).save(out / 'thumbs' / f"{c['key']}.jpg", quality=85)
            med = float(np.median(diffs)) + 1e-6
            rec = dict(key=c['key'], page=page, mean_min=round(min(means), 1), mean_max=round(max(means), 1), diff_med=round(med, 3), diff_max=round(max(diffs), 2), spike=round(max(diffs) / med, 1),
                       dead=[round(t, 2) for t, m in zip(tt, means) if m < 1.0 and 1 < t < 19], nonfinite=bool(any(not np.isfinite(f).all() for f in fr)))
            open(out / 'qa.jsonl', 'a').write(json.dumps(rec) + '\n'); print(rec, flush=True)
        b.close()
print('done films:', sum(1 for _ in open(out / 'qa.jsonl')), 'of', len(R.CAT['clips']))
