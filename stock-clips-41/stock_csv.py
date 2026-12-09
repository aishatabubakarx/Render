#!/usr/bin/env python3
"""Make the upload CSVs for Adobe Stock, Shutterstock and Pond5 from catalog.json + clip_meta.txt.

  python stock_csv.py [output_dir] [--fmt mov|mp4] [--owner AishatAbubakar] [--price 0] [--date 2026-11-18]

Rules followed (Adobe, Shutterstock and Pond5 help pages, Nov 2026):
  Adobe Stock   Filename,Title,Keywords,Category,Releases | filename <= 30 chars | title <= 70 chars and no commas | <= 49 keywords | category = number 1-21
  Shutterstock  Filename,Description,Keywords,Categories,Illustration,Mature Content,Editorial | description <= 200 chars | 7-50 keywords | 1-2 categories from their list
  Pond5         originalfilename,title,description,keywords,city,region,country,specifysource,modelreleased,propertyreleased,release,copyright,price,pricelarge,editorial
The words for each clip come from clip_meta.txt (written clip by clip). Read them over before you upload."""
import csv, json, os, pathlib, re, sys, datetime
HERE = pathlib.Path(__file__).resolve().parent
CAT = json.load(open(HERE / 'catalog.json', encoding='utf-8'))
BANNED = {'youtube', 'chatgpt', 'matrix style', 'instagram', 'tiktok', 'facebook', 'twitter', 'google', 'apple', 'netflix', 'disney', 'github', 'npm',
          'spacex', 'paypal', 'visa card', 'mastercard', 'whatsapp', 'snapchat', 'linkedin', 'amazon', 'samsung', 'nike', 'tesla', 'touch id', 'face id', 'iphone', 'android'}
SSCODE = {'AB': 'Abstract', 'BG': 'Backgrounds/Textures', 'BF': 'Business/Finance', 'TE': 'Technology', 'NA': 'Nature', 'SC': 'Science', 'HM': 'Healthcare/Medical', 'TR': 'Transportation',
          'HO': 'Holidays', 'FD': 'Food and Drink', 'SP': 'Sports/Recreation', 'SS': 'Signs/Symbols', 'OB': 'Objects', 'BL': 'Buildings/Landmarks', 'AW': 'Animals/Wildlife', 'PO': 'Parks/Outdoor',
          'AR': 'The Arts', 'IN': 'Industrial', 'MI': 'Miscellaneous', 'ED': 'Education', 'PE': 'People', 'IT': 'Interiors', 'VI': 'Vintage'}
CAUTION = {2: 'coin shows a B symbol that resembles a well known cryptocurrency logo: check before submitting', 11: 'radar blips show real index names (DOW, S&P, FTSE, NIKKEI, DAX, HSI, NSE): check before submitting or remove', 4: 'price numbers are random but look like a real ticker feed: low risk'}
ALIAS = {}

def load_meta():
    m = {}
    for ln in open(HERE / 'clip_meta.txt', encoding='utf-8'):
        if not ln.strip() or ln.startswith('#'): continue
        p = ln.rstrip('\n').split('|')
        assert len(p) == 6, ln[:60]
        m[int(p[0])] = dict(title=p[1].strip(), kw=[k.strip() for k in p[2].split(',') if k.strip()], adobe=int(p[3]), ss=[SSCODE[s.strip()] for s in p[4].split(',') if s.strip()], clause=p[5].strip().rstrip('.'))
    for a, b in ALIAS.items(): m[a] = m[b]
    return m
META = load_meta()

def transparent(c): return c['mode'] in ('alpha', 'luma')
def is_loop(c): return c['kind'] != 'py'
def clean(s): return re.sub(r'\s+', ' ', s.replace(',', ' ').replace('&', 'and').replace('+', 'and').replace(':', ' ').replace('/', ' ')).strip()

def title(c):
    t = clean(META[c['id']]['title'])
    low = t.lower()
    adds = []
    if 'animation' not in low: adds.append('Animation')
    if transparent(c): adds.append('Alpha Channel')
    elif 'green screen' in (c['title'] + ' ' + META[c['id']]['title']).lower() and 'green screen' not in low: adds.append('Green Screen')
    if is_loop(c): adds.append('Loop')
    for a in adds:
        if len(t) + 1 + len(a) <= 70: t += ' ' + a
    return t[:70].rsplit(' ', 1)[0] if len(t) > 70 else t

def keywords(c):
    m = META[c['id']]; low = (c['title'] + ' ' + m['title']).lower(); out = []
    def add(k):
        k = k.strip().lower()
        if k and k not in out and not any(b in k for b in BANNED) and len(k) > 1: out.append(k)
    for k in m['kw']: add(k)
    if transparent(c):
        for k in ('alpha channel', 'transparent background', 'overlay', 'isolated', 'no background'): add(k)
    if 'green screen' in low:
        for k in ('green screen', 'chroma key'): add(k)
    for k in ('animation', 'motion graphics', 'motion design', 'video', 'background'): add(k)
    if is_loop(c):
        for k in ('loop', 'seamless loop', 'looping animation'): add(k)
    add('4k')
    return out[:49]

def description(c, limit=200, extra=True):
    m = META[c['id']]; t = clean(m['title'])
    tr = ', with a transparent alpha channel' if transparent(c) else ''
    loop = f"Seamless {c['dur']} second loop" if is_loop(c) else f"{c['dur']} second animation"
    d = f"{t}: {m['clause']}{tr}. {loop} in 4K."
    if len(d) > limit: d = f"{t}: {m['clause']}{tr}. {loop}."
    if len(d) > limit: d = f"{t}: {m['clause']}. {loop}."
    if len(d) > limit: d = f"{t}: {m['clause']}."
    return d[:limit].rstrip(' ,;:')

def fname(c, fmt): return f"{c['id']:03d}_{c['slug']}.{'mov' if transparent(c) or fmt == 'mov' else 'mp4'}"
def write(path, header, rows):
    with open(path, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, quoting=csv.QUOTE_MINIMAL); w.writerow(header); w.writerows(rows)

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    def opt(n, d=''): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
    fmt = opt('--fmt', 'mov'); owner = opt('--owner', 'AishatAbubakar'); price = opt('--price', ''); out = args[0] if args else 'output'
    date = opt('--date') or datetime.date.today().isoformat()
    os.makedirs(out, exist_ok=True)
    clips = CAT['clips']; missing = [c['id'] for c in clips if c['id'] not in META]
    assert not missing, f'no metadata written for clips {missing}'
    groups = {}
    for c in clips: groups.setdefault(clean(META[c['id']]['title']).lower(), []).append(c['id'])
    ad, ss, p5, rv = [], [], [], []
    for c in clips:
        f = fname(c, fmt); kw = keywords(c); t = title(c); d = description(c); m = META[c['id']]
        ad.append([f, t, ','.join(kw), m['adobe'], ''])
        ss.append([f, d, ','.join(kw[:50]), ','.join(m['ss'][:2]), 'Yes', 'No', 'No'])
        p5.append([f, t[:80], description(c, 400), ','.join(kw[:50]), '', '', '', '', '', '', '', '', price, '', 'no'])
        same = [i for i in groups[clean(m['title']).lower()] if i != c['id']]
        rv.append([c['id'], f, c['title'], t, len(kw), m['adobe'], '|'.join(m['ss'][:2]), 'yes' if transparent(c) else 'no', c['dur'], ('same content as clip ' + ', '.join(map(str, same))) if same else '', CAUTION.get(c['id'], '')])
    write(f'{out}/{owner}_{date}.csv', ['Filename', 'Title', 'Keywords', 'Category', 'Releases'], ad)
    write(f'{out}/Shutterstock_{date}.csv', ['Filename', 'Description', 'Keywords', 'Categories', 'Illustration', 'Mature Content', 'Editorial'], ss)
    write(f'{out}/Pond5_{date}.csv', ['originalfilename', 'title', 'description', 'keywords', 'city', 'region', 'country', 'specifysource', 'modelreleased', 'propertyreleased', 'release', 'copyright', 'price', 'pricelarge', 'editorial'], p5)
    write(f'{out}/metadata_review_{date}.csv', ['number', 'filename', 'clip_name', 'title', 'keyword_count', 'adobe_category', 'shutterstock_categories', 'transparent', 'loop_seconds', 'duplicate_check', 'check_before_submitting'], rv)
    print(len(clips), 'clips |', out)
