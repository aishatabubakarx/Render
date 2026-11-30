import numpy as np, math, random, subprocess, sys, time
from PIL import Image, ImageDraw, ImageFilter
import invitation as R
from invitation import W,H,FPS,S,tl,fit,GV,PF,CG,AM,rule,starim,banner,paste_c,blit,sprite,E,draw_el,eio,cli
DUR=94.0; WH=(255,255,255); LG=(240,208,128); NAVY=(0,12,70)
def sh(im):
    a=im.split()[3]; s=Image.new('RGBA',im.size,NAVY+(0,)); s.putalpha(a.filter(ImageFilter.GaussianBlur(9*S)).point(lambda v:int(v*.8)))
    return Image.alpha_composite(s,im)
els=[]
def add(im,cx,cy,t0,t1,mode='up',din=1.3,shadow=True): els.append(E(sh(im) if shadow else im,cx*S,cy*S,t0,t1,mode,din))
def addl(im,xl,cy,t0,t1,mode='up',din=1.3,shadow=True): add(im,xl+im.width/(2*S)-34,cy,t0,t1,mode,din,shadow)

# ---------- city layers ----------
def city(Wd,Hd,seed,col,hmin,hmax,hero=False,win=True,S=2):
    rnd=random.Random(seed); im=Image.new('RGBA',(Wd*S,Hd*S),(0,0,0,0)); d=ImageDraw.Draw(im); c=col+(255,); B=Hd*S; gold=(255,206,110,240)
    def windows(x,w,top,rows):
        if not win: return
        n=max(1,int(w/(40*S)))
        for r in range(rows):
            for q in range(n):
                if rnd.random()<.5:
                    wx=x+(q+.5)*w/n-5*S; wy=top+(r+1)*34*S
                    if wy<B-30*S: d.rounded_rectangle((wx,wy,wx+10*S,wy+18*S),4*S,fill=gold)
    def minaret(cx,h,wd):
        d.rectangle((cx-wd,B-h,cx+wd,B),fill=c); d.rectangle((cx-wd*1.6,B-h*.78,cx+wd*1.6,B-h*.78+9*S),fill=c)
        d.rectangle((cx-wd*1.25,B-h-18*S,cx+wd*1.25,B-h),fill=c)
        d.pieslice((cx-wd*1.3,B-h-18*S-wd*1.6,cx+wd*1.3,B-h-18*S+wd*1.6),180,360,fill=c)
        d.line((cx,B-h-18*S-wd*1.6,cx,B-h-18*S-wd*1.6-36*S),fill=c,width=3*S)
        d.ellipse((cx-6*S,B-h-18*S-wd*1.6-48*S,cx+6*S,B-h-18*S-wd*1.6-36*S),fill=c)
    x=-20*S
    while x<Wd*S:
        w=rnd.randint(70,150)*S; h=rnd.randint(hmin,hmax)*S; k=rnd.random()
        if k<.3:
            d.rectangle((x,B-h,x+w,B),fill=c); r=w//2-4*S; d.pieslice((x+w/2-r,B-h-r,x+w/2+r,B-h+r),180,360,fill=c)
            d.line((x+w/2,B-h-r,x+w/2,B-h-r-26*S),fill=c,width=3*S); windows(x,w,B-h,max(1,h//(70*S)))
        elif k<.45: minaret(x+w/2,int(h*1.5),9*S)
        else:
            d.rectangle((x,B-h,x+w,B),fill=c)
            for q in range(0,w,16*S): d.rectangle((x+q,B-h-8*S,x+q+9*S,B-h),fill=c)
            windows(x,w,B-h,max(1,h//(70*S)))
        x+=w+rnd.randint(-10,20)*S
    if hero:
        cx=Wd*S//2; bw=560*S; bh=300*S; rr=190*S
        d.rectangle((cx-bw/2,B-bh,cx+bw/2,B),fill=c); d.pieslice((cx-rr,B-bh-rr,cx+rr,B-bh+rr),180,360,fill=c)
        d.rectangle((cx-26*S,B-bh-rr-16*S,cx+26*S,B-bh-rr),fill=c); d.line((cx,B-bh-rr-16*S,cx,B-bh-rr-70*S),fill=c,width=4*S)
        d.ellipse((cx-8*S,B-bh-rr-86*S,cx+8*S,B-bh-rr-70*S),fill=c)
        for sx in (-1,1):
            r2=80*S; px=cx+sx*(bw/2-r2+16*S); d.pieslice((px-r2,B-bh-r2,px+r2,B-bh+r2),180,360,fill=c)
            minaret(cx+sx*(bw/2+70*S),700*S,12*S)
        for i in range(5):
            wx=cx-bw/2+(i+.5)*bw/5-22*S; d.rectangle((wx,B-bh+95*S,wx+44*S,B-bh+190*S),fill=gold); d.pieslice((wx,B-bh+73*S,wx+44*S,B-bh+117*S),180,360,fill=gold)
        d.rectangle((cx-46*S,B-170*S,cx+46*S,B),fill=gold); d.pieslice((cx-46*S,B-216*S,cx+46*S,B-124*S),180,360,fill=gold)
    return im.resize((Wd,Hd),Image.LANCZOS)
FAR=np.asarray(city(1700,520,1,(84,124,232),190,420,win=False))
MID=np.asarray(city(1700,720,2,(26,66,192),150,390))
NEAR=np.asarray(city(1700,950,3,(6,24,112),90,240,hero=True))

# ---------- sky ----------
ys=np.arange(H)
def grad(st): return np.stack([np.interp(ys,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],1).astype(np.float32)
NIGHT=grad([(0,(2,6,38)),(900,(7,26,115)),(1650,(20,58,185)),(1920,(30,80,210))])
DAWN=grad([(0,(22,62,200)),(800,(45,100,230)),(1400,(120,168,250)),(1700,(250,244,232)),(1920,(255,250,242))])
rn=random.Random(11)
STARS=[(rn.uniform(0,W),rn.uniform(0,1300),rn.choice([3,4,5,7]),rn.uniform(0,6.28),rn.uniform(1,3)) for _ in range(130)]
def cloudim(seed):
    r=random.Random(seed); im=Image.new('RGBA',(560,220),(255,255,255,0)); a=Image.new('L',(560,220),0); d=ImageDraw.Draw(a)
    for _ in range(8): x=r.randint(80,420); y=r.randint(70,140); w=r.randint(70,140); d.ellipse((x-w,y-w*.4,x+w,y+w*.4),fill=r.randint(120,200))
    a=a.filter(ImageFilter.GaussianBlur(18)); im.putalpha(a); return np.asarray(im)
CL=[(np.asarray(Image.merge('RGBA',(*[Image.new('L',(560,220),255)]*3,Image.fromarray(cloudim(s)[...,3])))),r.uniform(0,1500),rn.uniform(200,1100),rn.uniform(8,22)) for s,r in ((i,random.Random(i)) for i in range(6))]
mm=Image.new('L',(260,260),0); dd=ImageDraw.Draw(mm); dd.ellipse((20,20,240,240),fill=255); dd.ellipse((70,0,270,215),fill=0)
MOON=Image.new('RGBA',(260,260),(255,244,214,0)); MOON.putalpha(mm.filter(ImageFilter.GaussianBlur(1.2))); MOON=np.asarray(MOON)
LAN=[(rn.uniform(60,1020),rn.uniform(0,H+300),rn.uniform(26,48),rn.choice([12,15,18,22]),rn.uniform(0,6.28)) for _ in range(30)]
PAL={'g':(255,212,110),'w':(255,255,255),'b':(170,205,255)}
FW=[(30.0,300,560,'g'),(31.2,790,470,'w'),(32.6,520,380,'b'),(36.0,250,720,'g'),(38.0,840,640,'w'),
    (84.0,540,520,'g'),(85.3,230,420,'w'),(86.6,860,430,'b'),(88.0,540,330,'g'),(89.5,350,600,'w'),(90.5,760,560,'g')]
FWP=[]
for i,(t0,x,y,p) in enumerate(FW):
    r=random.Random(i*7+3); FWP.append([(2*math.pi*j/48+r.uniform(-.05,.05),r.uniform(430,500),r.choice([10,13])) for j in range(48)]+[(r.uniform(0,6.28),r.uniform(160,330),9) for _ in range(34)])

def camf(t):
    ts=[0,1.2,14,40,46,58,66,82,94]; vs=[430,430,30,30,110,50,0,0,300]
    for i in range(len(ts)-1):
        if t<=ts[i+1]: return vs[i]+(vs[i+1]-vs[i])*eio((t-ts[i])/(ts[i+1]-ts[i]))
    return vs[-1]

# ---------- text scenes ----------
def boxim2(w,h):
    w,h=w*S,h*S; im=Image.new('RGBA',(w+40*S,h+40*S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((20*S,20*S,20*S+w,20*S+h),26*S,fill=(8,30,130,190),outline=LG+(255,),width=3*S); d.rounded_rectangle((32*S,32*S,8*S+w,8*S+h),20*S,outline=LG+(150,),width=2*S); return im
def icon2(kind):
    K=2*S; Z=150*K; im=Image.new('RGBA',(Z,Z),(0,0,0,0)); d=ImageDraw.Draw(im); c=LG+(255,)
    k=lambda *v: tuple(x*K for x in v)
    if kind=='cal':
        d.rounded_rectangle(k(12,26,138,140),14*K,outline=c,width=8*K); d.rectangle(k(12,26,138,62),fill=c)
        for x in (48,102): d.line(k(x,10,x,40),fill=c,width=8*K)
        for r in range(2):
            for q in range(3): d.rectangle(k(34+q*35,80+r*30,48+q*35,92+r*30),fill=c)
    elif kind=='clock':
        d.ellipse(k(10,10,140,140),outline=c,width=9*K); d.line(k(75,75,75,36),fill=c,width=8*K); d.line(k(75,75,104,92),fill=c,width=8*K)
    else:
        d.polygon([k(75,142),k(26,80),k(124,80)],fill=c); d.ellipse(k(22,12,128,118),fill=c); d.ellipse(k(52,42,98,88),fill=(0,0,0,0))
    return im.resize((150*S,150*S),Image.LANCZOS)
def S0():
    a,b=1.2,9.0
    add(fit('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',AM,800,170,LG),540,560,a,b,'wipe_r',2.4)
    add(rule(330,LG),540,730,a+1.8,b,'cwipe',1.6)
    add(tl('“And proclaim the blessings',CG(80),WH),540,850,a+2.6,b); add(tl('of your Lord.”',CG(80),WH),540,950,a+3.2,b)
    add(tl('(Qur’an 93:11)',CG(60),LG),540,1070,a+4.0,b)
def S1():
    a,b=9.6,19.5
    add(tl('The Families of:',CG(86),WH),540,470,a,b); add(fit('Magaji Abudu Lateju',PF,780,100,WH),540,620,a+1.0,b)
    add(tl('&',GV(210),LG),540,820,a+2.0,b,'pop',1.2)
    add(tl('Late Alhaji Issa',PF(88),WH),540,1010,a+3.0,b); add(tl('Akande Alata',PF(88),WH),540,1120,a+3.4,b)
    add(rule(300,LG),540,1230,a+4.4,b,'cwipe',1.5); add(fit('cordially invite you to the',GV,780,130,WH),540,1340,a+5.0,b,'wipe',2.0)
def S2():
    a,b=20.0,31.0; im=banner(None,880,560)
    paste_c(im,fit('Walimatul-Quran',PF,780,112,WH),im.width/2,im.height/2-150*S); paste_c(im,tl('and',GV(130),LG),im.width/2,im.height/2); paste_c(im,fit('Aqdun Nikkah',PF,780,120,WH),im.width/2,im.height/2+150*S)
    add(starim(560,8,.6,LG,70),540,820,a,b,'star',2); add(im,540,820,a+.3,b,'cwipe',1.8,False)
    add(fit('of their children',GV,720,170,WH),540,1260,a+3.4,b,'wipe',2.2)
def S3():
    a,b=31.5,46.0
    add(starim(520,8,.62,LG,80),540,880,a,b,'star',2)
    add(fit('Maryam Wuraola',GV,860,230,WH),540,640,a+.2,b,'wipe',2.6); add(tl('&',GV(220),LG),540,870,a+2.4,b,'pop',1.2)
    add(fit('Muhammad Abdulrahman',GV,880,230,WH),540,1100,a+3.2,b,'wipe',3.0); add(rule(330,LG),540,1280,a+5.6,b,'cwipe',1.6)
def S4():
    a,b=46.5,58.0; xl=300
    def row(kind,cy,lab,lines,t0):
        add(icon2(kind),175,cy,t0,b,'pop',1.0); l=tl(lab,GV(104),LG); addl(l,xl,cy-120,t0+.3,b)
        for i,(txt,mk,mw,st,col) in enumerate(lines):
            im=fit(txt,mk,mw,st,col); addl(im,xl,cy-20+i*78,t0+.8+i*.4,b)
    row('cal',480,'Date:',[('Saturday, 2 January 2027',PF,650,60,WH),('(Yaumul Sabt, 24 Rajab 1448 AH)',CG,650,56,WH)],a)
    row('clock',840,'Time:',[('10:00 AM',PF,650,86,WH)],a+2.6)
    row('pin',1180,'Venue:',[('Magaji Abudu Lateju Compound,',PF,650,56,WH),('Oja-Oba, Ilorin.',PF,650,56,WH)],a+5.0)
def S5():
    a,b=58.5,66.0
    add(rule(330,LG),540,560,a,b,'cwipe',1.5); add(fit('Reception follows immediately at',GV,800,120,WH),540,720,a+.7,b,'wipe',2.2)
    add(tl('the Emir’s Palace,',PF(92),WH),540,920,a+2.0,b); add(tl('Oja-Oba, Ilorin.',PF(92),WH),540,1040,a+2.5,b); add(rule(330,LG),540,1170,a+3.3,b,'cwipe',1.5)
def S6():
    a,b=66.5,82.0
    pil=Image.new('RGBA',(420*S,110*S),(0,0,0,0)); d=ImageDraw.Draw(pil); d.rounded_rectangle((8*S,8*S,412*S,100*S),46*S,fill=(8,30,130,235),outline=LG+(255,),width=4*S)
    paste_c(pil,tl('TOASTS',PF(54),WH,track=10),210*S,55*S); add(pil,540,380,a,b,'pop',1.2,False)
    def toast(cy,h,t0,title,lines):
        add(boxim2(860,h),540,cy,t0,b,'cwipe',1.6,False); top=cy-h/2; add(tl(title,GV(104),LG),540,top+85,t0+.7,b,shadow=False)
        for i,l in enumerate(lines): add(fit(l,CG,760,62,WH),540,top+178+i*58,t0+1.4+i*.55,b,shadow=False)
    toast(690,480,a+.6,'The Bride:',['By the mercy of Ar-Rahman,','I found Abdul Rahman,','a servant of the Most Merciful…','And in his presence,','I found home.'])
    toast(1250,560,a+5.8,'The Groom:',['Grateful for the gift of you,','for the heart that loves me,','and for the woman I am blessed','to love.','Today, tomorrow, and in all','the years to come.'])
def S7():
    a,b=82.5,92.0
    add(starim(500,8,.62,LG,80),540,820,a,b,'star',2)
    add(fit('Maryam & Muhammad',GV,800,190,WH),540,560,a+.2,b,'wipe',2.2); add(rule(330,LG),540,720,a+1.6,b,'cwipe',1.5)
    add(tl('C O L O U R   C O D E  :',CG(60),LG),540,860,a+2.2,b); add(fit('White and Royal Blue',PF,780,104,WH),540,1000,a+2.8,b)
    add(fit('#HISDecree27  |  #HISperfectplan',PF,780,58,LG),540,1160,a+3.8,b); add(rule(330,LG),540,1290,a+4.6,b,'cwipe',1.5)
for s in (S0,S1,S2,S3,S4,S5,S6,S7): s()

# ---------- frame ----------
def frame(t):
    k=eio((t-22)/12); cam=camf(t)
    fr=np.empty((H,W,3),np.uint8); fr[:]=(NIGHT*(1-k)+DAWN*k).astype(np.uint8)[:,None,:]
    sa=max(0,1-k*.95)
    for x,y,sz,ph,sp in STARS: blit(fr,sprite(sz,(255,255,255)),x,y+cam*.1,sa*(.3+.7*abs(math.sin(t*sp+ph))))
    ma=max(0,1-k*1.1)
    if ma>0: blit(fr,sprite(150,(190,210,255)),810,330+cam*.12-t*1.2,ma*.3); blit(fr,MOON,810,330+cam*.12-t*1.2,ma)
    for im,x0,y0,v in CL: blit(fr,im,(x0+v*t)%(W+700)-350,y0+cam*.18,.22+.28*k)
    if k>.01:
        sy=1720-330*k+cam*.55; blit(fr,sprite(520,(255,240,200)),540,sy,k*.38); blit(fr,sprite(260,(255,236,170)),540,sy,k*.95)
    blit(fr,FAR,540+40*math.sin(t*.07),1760-260+cam*.3,1)
    blit(fr,MID,540+80*math.sin(t*.06+1),1850-360+cam*.6,1)
    blit(fr,NEAR,540+50*math.sin(t*.05+2),1930-475+cam,1)
    for x,y0,v,sz,ph in LAN:
        y=(y0-v*t)%(H+300)-150; xx=x+30*math.sin(t*.4+ph); a=min(1,t/6)*(.7+.3*math.sin(t*3+ph))
        blit(fr,sprite(sz,(255,196,92)),xx,y,a*.85); blit(fr,sprite(max(3,sz//3),(255,244,214)),xx,y,a)
    for (t0,x,y,p),ps in zip(FW,FWP):
        tau=t-t0
        if tau<0 or tau>2.6: continue
        col=PAL[p]
        if tau<.5: blit(fr,sprite(240,col),x,y,.5*(1-tau/.5))
        for a_,v,sz in ps:
            for dt,al in ((0,1),(.07,.45)):
                u=max(0,tau-dt); d_=v*(1-math.exp(-2.2*u))/2.2
                blit(fr,sprite(sz if dt==0 else 7,col),x+math.cos(a_)*d_,y+math.sin(a_)*d_+130*u*u,al*max(0,1-tau/2.6)*(.65+.35*math.sin(tau*16+v)))
    if S>1: fr=np.asarray(Image.fromarray(fr).resize((W*S,H*S),Image.LANCZOS)).copy()
    for e in els: draw_el(fr,e,t)
    img=Image.fromarray(fr); z=1+.07*t/DUR
    img=img.transform((W*S,H*S),Image.AFFINE,(1/z,0,(540-540/z)*S,0,1/z,(960-960/z)*S),Image.BILINEAR)
    f=min(1,t/.8,(DUR-t)/1.5)
    if f<1: img=Image.fromarray((np.asarray(img,np.float32)*max(0,f)).astype(np.uint8))
    return img

if __name__=='__main__': cli('animation',frame,FPS,DUR)
