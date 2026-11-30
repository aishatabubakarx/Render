import numpy as np, math, random, subprocess, sys, time
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
W,H=1080,1920; FPS=int(os.environ.get('FPS','30')); DUR=96.0; S=int(os.environ.get('SCALE','1'))
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','fonts')+os.sep
FN={'PlayfairDisplay[wght].ttf':'PlayfairDisplay-VF.ttf','CormorantGaramond-Italic[wght].ttf':'CormorantGaramond-Italic-VF.ttf'}
BLUE=(10,39,147); GOLD=(184,142,48); LG=(236,204,124); WHITE=(255,255,255)
def font(n,s,w=None):
    f=ImageFont.truetype(F+FN.get(n,n),int(s*S))
    if w: f.set_variation_by_axes([w])
    return f
PF=lambda s,w=700: font('PlayfairDisplay[wght].ttf',s,w)
CG=lambda s,w=600: font('CormorantGaramond-Italic[wght].ttf',s,w)
GV=lambda s: font('GreatVibes-Regular.ttf',s)
AM=lambda s: font('Amiri-Regular.ttf',s)
cl=lambda x:min(max(x,0.0),1.0)
ease=lambda x:1-(1-cl(x))**3
def eio(x): x=cl(x); return x*x*(3-2*x)
def back(x): x=cl(x); c=1.70158; return 1+(c+1)*(x-1)**3+c*(x-1)**2

# ---------- text layers ----------
def tl(text,fnt,color,track=0):
    pad=34*S; track=track*S
    if track:
        ws=[fnt.getlength(c)+track for c in text]; w=int(sum(ws))+2*pad
        asc,desc=fnt.getmetrics(); h=asc+desc+2*pad
        im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im); x=pad
        for c,wd in zip(text,ws): d.text((x,pad),c,font=fnt,fill=color+(255,)); x+=wd
        return im
    d=ImageDraw.Draw(Image.new('L',(1,1))); bb=d.textbbox((0,0),text,font=fnt)
    im=Image.new('RGBA',(bb[2]-bb[0]+2*pad,bb[3]-bb[1]+2*pad),(0,0,0,0))
    ImageDraw.Draw(im).text((pad-bb[0],pad-bb[1]),text,font=fnt,fill=color+(255,)); return im
def fit(text,mk,maxw,start,color,track=0):
    s=start
    while s>20:
        f=mk(s)
        if f.getlength(text)+track*S*len(text)<=maxw*S: break
        s-=2
    return tl(text,mk(s),color,track)
def rule(halfw,color=GOLD):
    halfw=halfw*S; w=halfw*2+60*S; h=44*S; im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im); c=w//2
    for x in range(30*S,w-30*S):
        al=int(255*max(0,1-(abs(x-c)/halfw)**2.2)); d.line((x,h//2,x,h//2+2*S-1),fill=color+(al,))
    d.polygon([(c,h//2-10*S),(c+10*S,h//2),(c,h//2+10*S),(c-10*S,h//2)],fill=color+(255,))
    for sg in (-1,1):
        d.polygon([(c+sg*30*S,h//2-4*S),(c+sg*34*S,h//2),(c+sg*30*S,h//2+4*S),(c+sg*26*S,h//2)],fill=color+(255,))
    return im
def starim(R,n=8,k=.62,color=GOLD,al=70,wd=3):
    R=R*S; Z=int(R*2+20*S); im=Image.new('RGBA',(Z,Z),(0,0,0,0)); d=ImageDraw.Draw(im)
    for rr,kk in ((R,k),(R*.7,k+.08)):
        pts=[(Z/2+math.cos(i/(n*2)*6.2832-1.5708)*(rr if i%2==0 else rr*kk),Z/2+math.sin(i/(n*2)*6.2832-1.5708)*(rr if i%2==0 else rr*kk)) for i in range(n*2)]
        d.line(pts+[pts[0]],fill=color+(al,),width=wd*S)
    d.ellipse((Z/2-R*.95,Z/2-R*.95,Z/2+R*.95,Z/2+R*.95),outline=color+(al,),width=2*S)
    return im
def banner(lines,w=880,h=560):
    w,h=w*S,h*S; pad=40*S; im=Image.new('RGBA',(w+2*pad,h+2*pad),(0,0,0,0))
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((pad,pad+18*S,pad+w,pad+h+18*S),50*S,fill=(0,10,70,150)); im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(20*S)))
    yy=np.linspace(0,1,h)[:,None,None]; xx=np.linspace(-1,1,w)[None,:,None]
    c=np.array([20,60,205])*(1-yy)+np.array([6,26,120])*yy; c=c*(1-.18*xx**2)+25*(1-xx**2)*np.exp(-((yy-.4)/.3)**2)
    body=Image.fromarray(np.clip(c,0,255).astype(np.uint8)).convert('RGBA')
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),46*S,fill=255)
    im.paste(body,(pad,pad),m); d=ImageDraw.Draw(im)
    d.rounded_rectangle((pad,pad,pad+w-1,pad+h-1),46*S,outline=(226,188,100,255),width=5*S)
    d.rounded_rectangle((pad+18*S,pad+18*S,pad+w-19*S,pad+h-19*S),32*S,outline=(226,188,100,200),width=2*S)
    return im
def paste_c(base,lay,cx,cy): base.alpha_composite(lay,(int(cx-lay.width/2),int(cy-lay.height/2)))

# ---------- static background ----------
def make_bg():
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    r=np.sqrt(((xx-540)/540)**2+((yy-960)/960)**2); k=np.clip(r/1.2,0,1)[...,None]
    base=np.array([22,66,214],np.float32)*(1-k)+np.array([5,22,100],np.float32)*k
    pat=Image.new('L',(W,H),0); d=ImageDraw.Draw(pat); cell=108
    for gy in range(-1,H//cell+2):
        for gx in range(-1,W//cell+2):
            cx,cy=gx*cell+cell/2,gy*cell+cell/2
            for rot in (45,0):
                d.polygon([(cx+math.cos(math.radians(rot+90*i))*cell*.56,cy+math.sin(math.radians(rot+90*i))*cell*.56) for i in range(4)],outline=255,width=2)
    pa=np.asarray(pat.filter(ImageFilter.GaussianBlur(1)),np.float32)[...,None]/255
    base=base+pa*.2*np.array([110,150,255],np.float32)
    def contour(m,S=2):
        L,Rr,bot=75+m,1005-m,1850-m; pts=[(L,bot)]
        for i in range(241):
            x=L+(Rr-L)*i/240; u=(x-540)/465; pts.append((x,48+m*1.3+372*abs(u)**1.8))
        pts.append((Rr,bot)); im=Image.new('L',(W*S,H*S),0); ImageDraw.Draw(im).polygon([(a*S,b*S) for a,b in pts],fill=255)
        return im.resize((W,H),Image.LANCZOS)
    M0=contour(0); M0a=np.asarray(M0,np.float32)/255
    rng=np.random.default_rng(7)
    def nz(sc):
        a=rng.random((H//sc+2,W//sc+2)).astype(np.float32); return np.asarray(Image.fromarray((a*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)/255
    f=nz(300)*.45+nz(150)*.3+nz(70)*.18+nz(35)*.07
    f=(f-f.min())/(f.max()-f.min()); v=np.exp(-((f-.5)/.013)**2)[...,None]; cloud=(nz(180)-.5)[...,None]
    mar=np.array([252,253,255],np.float32)-v*.3*np.array([70,55,28],np.float32)-cloud*np.array([7,6,3],np.float32)
    side=np.clip((np.abs(xx-540)-350)/60,0,1)[...,None]
    mar=mar*(1-.10*pa*side)+np.array(BLUE,np.float32)*.10*pa*side
    sh=np.asarray(M0.filter(ImageFilter.GaussianBlur(28)),np.float32)[...,None]/255
    base=base*(1-.5*sh*(1-M0a[...,None]))
    out=base*(1-M0a[...,None])+mar*M0a[...,None]
    for m,m2,al in ((0,5,1),(22,24.5,.85)):
        a=(np.asarray(contour(m),np.float32)-np.asarray(contour(m2),np.float32))/255*al
        out=out*(1-a[...,None])+np.array([208,168,78],np.float32)*a[...,None]
    return np.clip(out,0,255).astype(np.uint8),M0a
BG,PM=make_bg()
YY,XX=np.mgrid[0:H,0:W].astype(np.float32); DIAG=XX*.5+YY*.866

# ---------- curtains ----------
def corner(t,a,b,p,ph,cw,ch):
    y,x=np.mgrid[0:ch,0:cw].astype(np.float32)
    aa=a*(1+.05*math.sin(t*1.1+ph)); bb=b*(1+.05*math.sin(t*.9+ph*1.7))
    ang=np.arctan2(y/bb,x/aa); L=((x/aa)**p+(y/bb)**p)*(1+.05*np.sin(ang*5+t*1.2+ph))
    d=(1-L)*min(aa,bb)/p; al=np.clip(d+.5,0,1)
    s=(x/aa*.9+y/bb*1.1)*13-t*.9+ph; bt=.5+.5*np.sin(s+1.2*np.sin(ang*3+t*.5)); bt=bt[...,None]
    col=np.array([6,26,125],np.float32)*(1-bt)+np.array([38,86,230],np.float32)*bt+np.power(bt,7)*95
    col=col*(.62+.38*np.clip(L,0,1)[...,None])
    g=np.clip(3-np.abs(d+7),0,1)+np.clip(1.7-np.abs(d+24),0,1); g=np.clip(g,0,1)[...,None]
    gl=(.72+.28*np.sin(ang*8-t*2.2+ph))[...,None]
    rgb=col*(1-g)+np.array([232,192,100],np.float32)*gl*g
    return rgb,np.maximum(al[...,None],g)
def put(fr,rgb,al,x0,y0):
    h,w=al.shape[:2]; reg=fr[y0:y0+h,x0:x0+w].astype(np.float32); fr[y0:y0+h,x0:x0+w]=np.clip(reg+(rgb-reg)*al,0,255).astype(np.uint8)
def draw_corners(fr,t):
    rgb,al=corner(t,210,400,1.7,0.0,300,540); put(fr,rgb,al,0,0); put(fr,rgb[:,::-1],al[:,::-1],W-300,0)
    rgb,al=corner(t,420,360,1.7,2.1,560,480); rgb,al=rgb[::-1],al[::-1]; put(fr,rgb,al,0,H-480); put(fr,rgb[:,::-1],al[:,::-1],W-560,H-480)
def openp(t):
    if t<1.0: return 0.0
    if t<91.6: return eio((t-1.0)/3.2)
    return 1-eio((t-91.6)/3.0)
def draw_drapes(fr,t,o):
    xb=W/2*(1-o); wid=min(W//2,int(xb+120)+1)
    xe=xb+(10+34*o*(1-o))*np.sin(YY[:,:1]/110+t*1.4)
    x=XX[:,:wid]; y=YY[:,:wid]; dist=xe-x
    al=np.clip(dist+.5,0,1)[...,None]
    s=x/52+.6*np.sin(y/260+t*.4+x/200); bt=(.5+.5*np.sin(s))[...,None]
    col=np.array([5,22,105],np.float32)*(1-bt)+np.array([40,92,235],np.float32)*bt+np.power(bt,6)*70
    col=col*(.7+.3*np.clip(dist/80,0,1)[...,None])
    g=np.clip(np.clip(4-np.abs(dist-4),0,1)+np.clip(2-np.abs(dist-24),0,1),0,1)[...,None]
    rgb=col*(1-g)+np.array([232,192,100],np.float32)*(.8+.2*np.sin(y/40-t*3))[...,None]*g; al=np.maximum(al,g)
    shd=(np.clip(1-(x-xe)/60,0,1)*(x>xe)*.5)[...,None]
    for side in (0,1):
        sl=slice(0,wid) if side==0 else slice(W-wid,W)
        r_,a_,s_=(rgb,al,shd) if side==0 else (rgb[:,::-1],al[:,::-1],shd[:,::-1])
        reg=fr[:,sl].astype(np.float32)*(1-s_); reg=reg+(r_-reg)*a_; fr[:,sl]=np.clip(reg,0,255).astype(np.uint8)

# ---------- sparkles ----------
_sp={}
def sprite(sz,col):
    k=(sz,col)
    if k not in _sp:
        n=sz*2+1; y,x=np.mgrid[-sz:sz+1,-sz:sz+1].astype(np.float32); r=np.sqrt(x*x+y*y)/sz
        a=np.exp(-(r*2.2)**2)+.7*np.exp(-(np.abs(x)/(sz*.07))**2)*np.exp(-(np.abs(y)/(sz*.8))**2)+.7*np.exp(-(np.abs(y)/(sz*.07))**2)*np.exp(-(np.abs(x)/(sz*.8))**2)
        im=np.zeros((n,n,4),np.uint8); im[...,:3]=col; im[...,3]=np.clip(a*255,0,255); _sp[k]=im
    return _sp[k]
rnd=random.Random(5)
AMB=[(rnd.uniform(90,990),rnd.uniform(0,H+200),rnd.uniform(18,55),rnd.choice([6,8,10,13]),rnd.uniform(0,6.28),rnd.uniform(1.5,4)) for _ in range(85)]
BURSTS=[]
def mkburst(t,x,y,n=80):
    r=random.Random(int(t*10)); BURSTS.append((t,[(r.uniform(0,6.283),r.uniform(160,780),r.choice([8,11,15,20])) for _ in range(n)],x,y))
mkburst(2.7,540,900,110); mkburst(22.9,540,960,90); mkburst(33.4,540,950,100); mkburst(84.2,540,860,90)
def draw_sparks(fr,t):
    for x,y0,vy,sz,ph,sp in AMB:
        y=(y0-vy*t)%(H+200)-100; xx=x+20*math.sin(t*.5+ph); a=.25+.75*abs(math.sin(t*sp+ph))
        blit(fr,sprite(sz,(240,205,110)),xx,y,a)
    for t0,ps,bx,by in BURSTS:
        tau=t-t0
        if tau<0 or tau>2.6: continue
        for a,v,sz in ps:
            blit(fr,sprite(sz,(245,212,120)),bx+math.cos(a)*v*tau*(1-.12*tau),by+math.sin(a)*v*tau*(1-.12*tau)+170*tau*tau,max(0,1-tau/2.6)*(.6+.4*math.sin(tau*14+v)))

# ---------- compositing ----------
def blit(fr,im,cx,cy,a=1.0,mask=None):
    h,w=im.shape[:2]; x0=int(round(cx-w/2)); y0=int(round(cy-h/2))
    X0,Y0,X1,Y1=max(x0,0),max(y0,0),min(x0+w,fr.shape[1]),min(y0+h,fr.shape[0])
    if X1<=X0 or Y1<=Y0: return
    sub=im[Y0-y0:Y1-y0,X0-x0:X1-x0]; al=sub[...,3:4].astype(np.float32)*(a/255.0)
    if mask is not None: al=al*mask[:,X0-x0:X1-x0]
    reg=fr[Y0:Y1,X0:X1].astype(np.float32); fr[Y0:Y1,X0:X1]=(reg+(sub[...,:3].astype(np.float32)-reg)*al).astype(np.uint8)
class E:
    def __init__(s,im,cx,cy,t0,t1,mode,din):
        s.im=im; s.arr=np.asarray(im); s.cx,s.cy,s.t0,s.t1,s.mode,s.din=cx,cy,t0,t1,mode,din
els=[]
def add(im,cx,cy,t0,t1,mode='up',din=1.3): els.append(E(im,cx*S,cy*S,t0,t1,mode,din))
def addl(im,xl,cy,t0,t1,mode='up',din=1.3): add(im,xl+im.width/(2*S)-34,cy,t0,t1,mode,din)
def draw_el(fr,e,t):
    if t<e.t0 or t>e.t1+1.0: return
    ain=ease((t-e.t0)/e.din); aout=1-ease((t-e.t1)/.9); a=ain*aout
    if a<=.004: return
    h,w=e.arr.shape[:2]; m=e.mode; dy=((1-ain)*34-(1-aout)*22)*S
    if m=='wipe':
        pr=eio((t-e.t0)/e.din); edge=pr*(w+160*S)-80*S; mk=np.clip((edge-np.arange(w))/(80*S),0,1)[None,:,None].astype(np.float32)
        blit(fr,e.arr,e.cx,e.cy,aout,mk)
        if 0<pr<1: blit(fr,sprite(44*S,(255,225,140)),e.cx-w/2+edge,e.cy,aout*(1-abs(pr-.5)*1.2))
    elif m=='wipe_r':
        pr=eio((t-e.t0)/e.din); edge=pr*(w+160*S)-80*S; mk=np.clip((edge-np.arange(w)[::-1])/(80*S),0,1)[None,:,None].astype(np.float32)
        blit(fr,e.arr,e.cx,e.cy,aout,mk)
        if 0<pr<1: blit(fr,sprite(44*S,(255,225,140)),e.cx+w/2-edge,e.cy,aout*(1-abs(pr-.5)*1.2))
    elif m=='cwipe':
        pr=eio((t-e.t0)/e.din); mk=np.clip((pr*(w/2+40*S)-np.abs(np.arange(w)-w/2))/(40*S),0,1)[None,:,None].astype(np.float32)
        blit(fr,e.arr,e.cx,e.cy+dy*.3,aout,mk)
    elif m=='pop':
        sc=.5+.5*back((t-e.t0)/e.din); im=e.im.resize((max(2,int(w*sc)),max(2,int(h*sc))),Image.BICUBIC)
        blit(fr,np.asarray(im),e.cx,e.cy,a)
    elif m=='star':
        im=e.im.rotate(t*5,resample=Image.BICUBIC); blit(fr,np.asarray(im),e.cx,e.cy,a)
    else: blit(fr,e.arr,e.cx,e.cy+dy,a)

# ---------- scenes ----------
def S0():
    a,b=3.9,11.2; ar='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
    add(fit(ar,AM,800,170,BLUE),540,600,a,b,'wipe_r',2.4)
    add(rule(330),540,780,a+1.8,b,'cwipe',1.6)
    add(tl('“And proclaim the blessings',CG(80),BLUE),540,900,a+2.6,b); add(tl('of your Lord.”',CG(80),BLUE),540,1000,a+3.2,b)
    add(tl('(Qur’an 93:11)',CG(60),GOLD),540,1120,a+4.0,b); add(rule(330),540,1240,a+4.4,b,'cwipe',1.6)
def S1():
    a,b=11.9,22.0
    add(tl('The Families of:',CG(86),BLUE),540,520,a,b)
    add(fit('Magaji Abudu Lateju',PF,780,100,BLUE),540,680,a+1.0,b)
    add(tl('&',GV(210),GOLD),540,880,a+2.0,b,'pop',1.2)
    add(tl('Late Alhaji Issa',PF(88),BLUE),540,1080,a+3.0,b); add(tl('Akande Alata',PF(88),BLUE),540,1190,a+3.4,b)
    add(rule(300),540,1300,a+4.4,b,'cwipe',1.5)
    add(fit('cordially invite you to the',GV,780,130,BLUE),540,1420,a+5.0,b,'wipe',2.0)
def S2():
    a,b=22.6,33.4; w=880; h=560; im=banner(None,w,h)
    lay=Image.new('RGBA',im.size,(0,0,0,0)); lay.alpha_composite(im)
    paste_c(lay,fit('Walimatul-Quran',PF,780,112,WHITE),lay.width/2,lay.height/2-150*S)
    paste_c(lay,tl('and',GV(130),LG),lay.width/2,lay.height/2)
    paste_c(lay,fit('Aqdun Nikkah',PF,780,120,WHITE),lay.width/2,lay.height/2+150*S)
    add(starim(560,8,.6,GOLD,60),540,960,a,b,'star',2); add(lay,540,960,a+.3,b,'cwipe',1.8)
    add(fit('of their children',GV,720,160,BLUE),540,1420,a+3.4,b,'wipe',2.2); add(rule(330),540,1560,a+5.6,b,'cwipe',1.5); add(rule(330),540,540,a+2.2,b,'cwipe',1.5)
def S3():
    a,b=32.7,47.0
    add(starim(520,8,.62,GOLD,55),540,950,a,b,'star',2)
    add(fit('Maryam Wuraola',GV,860,230,BLUE),540,720,a+.2,b,'wipe',2.6)
    add(tl('&',GV(220),GOLD),540,940,a+2.4,b,'pop',1.2)
    add(fit('Muhammad Abdulrahman',GV,880,230,BLUE),540,1170,a+3.2,b,'wipe',3.0)
    add(rule(330),540,1380,a+5.6,b,'cwipe',1.6); add(rule(330),540,520,a+.2,b,'cwipe',1.6)
def icon(kind):
    K=2*S; Z=150*K; im=Image.new('RGBA',(Z,Z),(0,0,0,0)); d=ImageDraw.Draw(im); c=BLUE+(255,)
    k=lambda *v: tuple(x*K for x in v)
    if kind=='cal':
        d.rounded_rectangle(k(12,26,138,140),14*K,outline=c,width=8*K); d.rectangle(k(12,26,138,62),fill=c)
        for x in (48,102): d.line(k(x,10,x,40),fill=c,width=8*K)
        for r in range(2):
            for q in range(3): d.rectangle(k(34+q*35,80+r*30,48+q*35,92+r*30),fill=c)
    elif kind=='clock':
        d.ellipse(k(10,10,140,140),outline=c,width=9*K); d.line(k(75,75,75,36),fill=c,width=8*K); d.line(k(75,75,104,92),fill=c,width=8*K)
    else:
        d.polygon([k(75,142),k(26,80),k(124,80)],fill=c); d.ellipse(k(22,12,128,118),fill=c); d.ellipse(k(52,42,98,88),fill=(255,255,255,255))
    return im.resize((150*S,150*S),Image.LANCZOS)
def S4():
    a,b=47.7,59.0; xl=300
    def row(kind,cy,lab,lines,t0):
        add(icon(kind),175,cy,t0,b,'pop',1.0)
        addl(tl(lab,GV(104),BLUE),xl,cy-120,t0+.3,b)
        for i,(txt,mk,mw,st,col) in enumerate(lines):
            im=fit(txt,mk,mw,st,col); addl(im,xl,cy-20+i*78,t0+.8+i*.4,b)
    row('cal',560,'Date:',[('Saturday, 2 January 2027',PF,650,60,BLUE),('(Yaumul Sabt, 24 Rajab 1448 AH)',CG,650,56,BLUE)],a)
    row('clock',960,'Time:',[('10:00 AM',PF,650,86,BLUE)],a+2.6)
    row('pin',1330,'Venue:',[('Magaji Abudu Lateju Compound,',PF,650,56,BLUE),('Oja-Oba, Ilorin.',PF,650,56,BLUE)],a+5.0)
    add(rule(160),540,1560,a+6.5,b,'cwipe',1.5)
def S5():
    a,b=59.7,67.4
    add(rule(330),540,640,a,b,'cwipe',1.5)
    add(fit('Reception follows immediately at',GV,800,120,BLUE),540,800,a+.7,b,'wipe',2.2)
    add(tl('the Emir’s Palace,',PF(92),BLUE),540,1000,a+2.0,b); add(tl('Oja-Oba, Ilorin.',PF(92),BLUE),540,1120,a+2.5,b)
    add(rule(330),540,1280,a+3.3,b,'cwipe',1.5)
def boxim(w,h):
    w,h=w*S,h*S; im=Image.new('RGBA',(w+40*S,h+40*S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((20*S,20*S,20*S+w,20*S+h),26*S,outline=BLUE+(255,),width=3*S,fill=(240,245,255,150)); d.rounded_rectangle((32*S,32*S,8*S+w,8*S+h),20*S,outline=GOLD+(200,),width=2*S); return im
def S6():
    a,b=68.0,83.5
    pil=Image.new('RGBA',(420*S,110*S),(0,0,0,0)); d=ImageDraw.Draw(pil); d.rounded_rectangle((8*S,8*S,412*S,100*S),46*S,fill=BLUE+(255,),outline=(210,170,80,255),width=4*S)
    paste_c(pil,tl('TOASTS',PF(54),WHITE,track=10),210*S,55*S); add(pil,540,420,a,b,'pop',1.2)
    def toast(cy,h,t0,title,lines):
        add(boxim(860,h),540,cy,t0,b,'cwipe',1.6); top=cy-h/2
        add(tl(title,GV(104),GOLD),540,top+85,t0+.7,b)
        for i,l in enumerate(lines): add(fit(l,CG,760,62,BLUE),540,top+178+i*58,t0+1.4+i*.55,b)
    toast(730,480,a+.6,'The Bride:',['By the mercy of Ar-Rahman,','I found Abdul Rahman,','a servant of the Most Merciful…','And in his presence,','I found home.'])
    toast(1290,560,a+5.8,'The Groom:',['Grateful for the gift of you,','for the heart that loves me,','and for the woman I am blessed','to love.','Today, tomorrow, and in all','the years to come.'])
def S7():
    a,b=84.0,91.6
    add(starim(500,8,.62,GOLD,55),540,960,a,b,'star',2)
    add(fit('Maryam & Muhammad',GV,800,190,BLUE),540,620,a+.2,b,'wipe',2.2)
    add(rule(330),540,780,a+1.6,b,'cwipe',1.5)
    add(tl('C O L O U R   C O D E  :',CG(60),GOLD),540,930,a+2.2,b)
    add(fit('White and Royal Blue',PF,780,104,BLUE),540,1080,a+2.8,b)
    add(fit('#HISDecree27  |  #HISperfectplan',PF,780,58,BLUE),540,1250,a+3.8,b)
    add(rule(330),540,1380,a+4.6,b,'cwipe',1.5)
for s in (S0,S1,S2,S3,S4,S5,S6,S7): s()

def frame(t):
    fr=BG.copy(); o=openp(t)
    ph=(t-5)%9
    if t>4.5 and ph<2.6 and o>.99:
        pos=-250+ph/2.6*(W*.5+H*.866+500); band=np.exp(-((DIAG-pos)/120)**2)*.32*PM
        fr=np.clip(fr.astype(np.float32)+band[...,None]*(255-fr),0,255).astype(np.uint8)
    draw_corners(fr,t)
    draw_sparks(fr,t)
    if o<.999: draw_drapes(fr,t,o)
    fl=max(0,1-abs(t-3.0)/.9)*.6
    if fl>0:
        rr=np.sqrt(((XX-540)/540)**2+((YY-960)/960)**2); fr=np.clip(fr.astype(np.float32)+np.exp(-(rr*1.6)**2)[...,None]*fl*255,0,255).astype(np.uint8)
    if S>1: fr=np.asarray(Image.fromarray(fr).resize((W*S,H*S),Image.LANCZOS)).copy()
    for e in els: draw_el(fr,e,t)
    img=Image.fromarray(fr); z=1+.045*t/DUR
    img=img.transform((W*S,H*S),Image.AFFINE,(1/z,0,(540-540/z)*S,0,1/z,(960-960/z)*S),Image.BILINEAR)
    f=min(1,t/.8,(DUR-t)/1.4)
    if f<1: img=Image.fromarray((np.asarray(img,np.float32)*max(0,f)).astype(np.uint8))
    return img

def cli(name,frame_fn,fps,dur):
    """range <out.mp4> <start> <end>  |  stills <outdir> <frame,frame,...>"""
    if sys.argv[1]=='stills':
        os.makedirs(sys.argv[2],exist_ok=True)
        for i in [int(x) for x in sys.argv[3].split(',')]:
            frame_fn(i/fps).convert('RGB').save(f'{sys.argv[2]}/{name}_{i:05d}.jpg',quality=95); print('still',i,flush=True)
    else:
        out,a,b=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); os.makedirs(os.path.dirname(out) or '.',exist_ok=True)
        cmd=['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W*S}x{H*S}','-r',str(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','13','-pix_fmt','yuv420p',
             '-g',str(fps),'-keyint_min',str(fps),'-sc_threshold','0','-bf','2','-video_track_timescale','90000',out]
        p=subprocess.Popen(cmd,stdin=subprocess.PIPE); t0=time.time()
        for i in range(a,b):
            p.stdin.write(frame_fn(i/fps).tobytes())
            if (i-a)%10==0: print('frame',i,f'{i-a+1}/{b-a}',round(time.time()-t0),'s',flush=True)
        p.stdin.close(); p.wait(); print('done')

if __name__=='__main__': cli('invitation',frame,FPS,DUR)
