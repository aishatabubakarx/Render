replace={"Balloon dog sculpture":9,"Jazz saxophone":14,"Deco rising sun":19,"Lightning bolt pop art":22}
from math import *
import random as R,glob,os,shutil
U=R.uniform;pick=R.choice
titles=[];jobs=[]
def save(t,s,o=0):
 n=replace.get(t,len(titles)+1)
 if n>len(titles):titles.append(t)
 else:titles[n-1]=t
 fn=f'{n:03}-'+t.replace(' ','-');p='SVG/'+fn+'.svg';j='JPEG/'+fn+'.jpg'
 if os.path.exists(p) and open(p).read()==s and os.path.exists(j):return
 open(p,'w').write(s);jobs.append(f'{p} {j} {o}')
for i,t in zip([1,2,11,24,35,48,52,61,65,71,78,82,88,89,92,101,105,111,119,121,131,134,145,151,153,158,161,171,185,192],"Snowy pine valley|Ice crystal border|Ruby Christmas ornaments|Emerald star garland|Confetti heart outline|Garden wedding corners|Copper maple frame|Striped balloon rise|Birthday balloon bouquet|Summer fair bunting|Confetti shower|Floating musical staff|Teal music equalizer|Live sound equalizer|Electric mesh current|City fireworks|Midnight sky rockets|Deco cinema invitation|Violet fan corners|Velvet theatre premiere|Comic speech explosion|Retro speed rays|Heart bokeh lights|Laser burst|Neon tunnel|Crossing light beams|Golden satin tide|Tropical ocean sunrise|Crescent desert night|Golden glitter oval".split('|')):
 if len(titles)+1 in replace.values():titles.append("");continue
 titles.append(t)
G='gold';W='fff8dc';D='15122f';K='101019';F='none';A='rose';B='jade';L='ice';P='plum';O='amber'
def c(x):return x if x==F else '#'+x if len(x)==6 else f'url(#{x})'
def grad(k,colors,r=False,op=False):
 tag='radialGradient' if r else 'linearGradient';a=colors.split();at='cx="32%" cy="24%" r="80%"' if r==1 else 'r="50%"' if r else 'x2="85%" y2="55%"'
 return f'<{tag} id="{k}" {at}>'+''.join(f'<stop offset="{i/(len(a)-1)}" stop-color="#{v}" stop-opacity="{1 if not op else [1,.32,.07,0][i]}"/>' for i,v in enumerate(a))+f'</{tag}>'
base=''.join(grad(k,z,r) for k,z,r in [(G,'8c4114 ffc553 fff7bb b46718 ffde77 fffbd7 d68824',0),(A,'ffedd8 ff929b e32856 820838',1),(B,'d2ffdf 47c7ae 036667 042c3a',1),(L,'ffffff a5e3ff 5475bd 273570',1),(P,'ffd7ff c575f8 7338ae 291258',1),(O,'fff7ca ffca42 f76816 a91f12',1),('silk','560d36 d92150 ff827a a10939 510830',0),('leaf','bfd686 34866b 073b40',0),('pearl','ffffff fff7ec cab3c3 786879',1)])
for k,v in [('sun','ffab36'),('mist','ffffff'),('aqua','29efff'),('pink','ff2088'),('shade','000000')]:base+=grad(k,' '.join([v]*4),2,True)
def add(x):a.append(x)
def shape(tag,attr,f,s=F,w=1,b=1):add(f'<{tag} {attr} fill="{c(f)}" stroke="{c(s)}" stroke-width="{w}" opacity="{b}"/>')
def e(x,y,r,f,h=None,s=F,w=1,b=1):shape('ellipse',f'cx="{x}" cy="{y}" rx="{r}" ry="{h or r}"',f,s,w,b)
def box(x,y,w,h,f,r=0,s=F,l=1,b=1):shape('rect',f'x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"',f,s,l,b)
def p(d,f=F,s=F,w=1,b=1):shape('path','d="M'+d+'"',f,s,w,b)
def line(x,y,X,Y,s,w=1,b=1):
 if (x==X or y==Y) and len(s)!=6:s={G:"ffd579",A:"f63666",L:"a7ddff",P:"a658dd",B:"22a995",O:"ff9932"}.get(s,s)
 p(f'{x} {y}L{X} {Y}',F,s,w,b)
def g(x,y,r=0,z=1,v=None):add(f'<g transform="translate({x} {y}) rotate({r}) scale({z} {v if v!=None else z})">')
def end():add('</g>')
def polar(i,r):return (r*cos(i),r*sin(i))
def poly(arr,f,s=F,w=1,b=1):p('L'.join('%.2f %.2f'%xy for xy in arr)+'Z',f,s,w,b)
def star(x,y,r,f=G,n=5,q=.45,rot=0):
 poly([(x+u,y+v) for i in range(2*n) for u,v in [polar(pi*i/n-pi/2+rot,r*(q if i%2 else 1))]],f)
def spark(x,y,r,f=W):
 e(x,y,r*2,'sun',b=.7);star(x,y,r,f,4,.13);e(x,y,r*.09,'ffffff')
def dust(n=160,f=W,side=0):
 for i in range(n):
  x,y=U(0,1000),U(0,H)
  if side and (x-500)**2+(y-H/2)**2>side**2:continue
  r=U(.4,3)
  if i%15==0:spark(x,y,r*5,f)
  else:e(x,y,r,f,b=U(.15,.85))
def ring(x,y,r,f=G,w=2):e(x,y,r,F,s=f,w=w)
def scene(t,pal,o=0):
 global a,H,T,J
 T=t;J=o;H=[562.5,1000,1000][o];R.seed(t);a=[];z=pal.split()
 add('<defs>'+base+grad('bg',pal,2)+'</defs>');box(0,0,1000,H,'bg')
def done():
 w,h=[(3840,2160),(2160,3840),(3000,3000)][J]
 assert ''.join(a).count('<g ')==a.count('</g>'),T
 save(T,f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 1000 {H}" preserveAspectRatio="none" stroke-linecap="round" stroke-linejoin="round">'+''.join(a)+'</svg>',J)
def spoke(x,y,n,fn,r=0):
 for i in range(n):g(x,y,r+360*i/n);fn(i);end()
def petal(f='leaf',l=100,w=32):
 p(f'0 0Q{-2*w} {-l*.55} 0 {-l}Q{2*w} {-l*.55} 0 0',f);line(0,0,0,-l*.85,W,1,.5)
def bloom(x,y,r,f,n=9):
 g(x,y,0,r/100);spoke(0,0,n,lambda i:e(0,-50,245/n,f,50));e(0,0,25,G);spoke(0,0,13,lambda i:e(0,-19,3,'8f4718'));end()
def branch(x,y,r,z,f='leaf'):
 g(x,y,r,z);p('0 0Q-35 -160 0 -310',F,G,3)
 for i in range(10):
  g(-16*sin(pi*i/11),-24*i-15,(-1)**i*(66-i*3));petal(f,115-i*4,22);end()
 petalAt(0,-290,10,65,f);end()
def petalAt(x,y,r,l,f,w=.26):g(x,y,r);petal(f,l,l*w);end()
def heart(x,y,z,f=A,r=0):
 g(x,y,r,z);p('0 84C-178 -40 -53 -129 0 -55C53 -129 178 -40 0 84',f);p('0 84C-178 -40 -53 -129 0 -55Z','ffffff',b=.16);end()
def bow(x,y,z,f='silk',r=0):
 g(x,y,r,z)
 for d in [-1,1]:
  g(0,0,0,d,1);p('0 0Q48 37 52 151L86 111L132 129Q91 21 0 0',f);p('0 0C134 -148 162 -60 139 16Q111 76 0 0',f,G,1);p('9 0Q129 -44 137 18Q97 55 9 0','400c24',b=.45);end()
 box(-22,-24,44,50,f,13,G,2);end()
def candle(x,y,h,f,w=22):
 box(x-w/2,y-h,w,h,f,4)
 for i in range(8):line(x-w/2,y-h+i*h/8+12,x+w/2,y-h+i*h/8,W,3,.8)
 line(x,y-h,x,y-h-13,K,3);e(x,y-h-24,75,'sun');g(x,y-h);p('0 -9Q-21 -12 3 -53Q19 -8 0 -9',O);e(0,-20,4,W,9);end()
def gift(x,y,w,h,f,b=G,r=0):
 g(x,y,r);e(0,h/2,w*.72,'shade',w*.17,b=.55);box(-w/2,-h/2,w,h,f,5);box(-w/2,-h/2,w,h*.26,K,b=.28);box(-w*.54,-h/2,w*1.08,h*.2,f,4);box(-w*.09,-h/2,w*.18,h,b);bow(0,-h/2,w/480,b);end()
night='273665 070d26'; wine='a01d3a 32091e'; pine='12615c 02232e'; cream='fffdf3 f8deba'; blush='fff2e8 ffb7bc';vio='542777 140926';sky='4faddb 15478a'
def conf(n=100):
 for i in range(n):
  g(U(0,1000),U(0,H),U(0,360));box(0,0,U(3,9),U(10,21),pick([G,A,B,L,W]),2);end()
def arc(x,y,r,start,stop,f,w):
 p('L'.join('%.1f %.1f'%(x+u,y+v) for i in range(121) for u,v in [polar(radians(start+(stop-start)*i/120),r)]),F,f,w)
scene('Midnight five minutes to twelve',night);dust()
for r,f in [(302,G),(294,K),(287,G),(274,'bg')]:e(238,409,r,f)
spoke(238,409,60,lambda i:line(0,-264,0,-231 if i%5==0 else -251,G,6 if i%5==0 else 2))
for r,l in [(-30,221),(-2,157)]:g(238,409,r);poly([(-10,0),(0,-l),(10,0),(0,43)],G);end()
e(238,409,14,G);spark(238,117,39);done()
scene('Parcel tower under snow',pine,2);dust(360)
for i in range(8):gift(90+i*119,960-U(0,44),118,U(77,184),pick([A,B,G]),W,U(-8,8))
for i in range(4):gift(804-i*9,760-160*i,300-44*i,164,[G,A,W,B][i],[A,G,B,G][i],[-3,6,-7,9][i])
done()
scene('Birthday buttercream layer cake',blush);conf(70)
for i in range(3):
 w=425-i*92;y=548-110*i;box(680-w/2,y-112,w,112,[A,'ffbf89','ffedf0'][i],12);box(680-w/2,y-112,w,36,W,12)
 for j in range(12):e(680-w/2+w*(j+.5)/12,y-90,w/24,W,U(19,48))
for x in range(590,771,45):candle(x,216,74,B)
done()
scene('Candlelight vigil', '431e25 0f0918');dust(55,G)
for i in range(14):
 x=U(0,1000);y=U(520,602);h=U(80,223);box(x-42,y-h,84,h+60,G,7);e(x,y-h,42,W,9);e(x,y-h-24,130,'sun');e(x,y-h-23,9,W,23)
done()
scene('Ribbon cutting ceremony',wine);dust(110,G);box(0,360,1000,92,'silk',0,G,3)
g(735,359,-13)
for d in (-1,1):
 g(0,0,d*22);e(0,-117,34,F,56,G,15);line(0,-61,0,0,G,14);poly([(-10,0),(10,0),(0,184)],'pearl');end()
e(0,0,12,G);end();done()
scene('Wrapped satin present flat lay','fff4ea f6c9b7',2);box(170,0,93,1000,'silk');box(0,693,1000,91,'silk');bow(214,741,1.53,'silk',-17);done()
scene('Wedding rings intertwined',cream);branch(980,588,-34,1.1);branch(30,5,117,.85)
for x in [438,562]:ring(x,288,106,G,18);spark(x,181,29)
arc(438,288,106,34,69,G,18);done()
scene('Valentine love letter', 'ffdbce ed7f87',2)
g(500,596,-10);box(-337,-170,674,417,'be153a',26);poly([(-330,-165),(0,-446),(330,-165)],'bc2446');box(-281,-337,562,510,W,14);poly([(-337,-162),(0,91),(337,-162),(337,240),(-337,240)],'ff737a');poly([(-337,240),(0,8),(337,240)],'ff9392');heart(0,69,.96);end();done()
scene('Paper hearts on strings','fffaf4 fccbc5')
for i in range(9):
 x=i*116+38;y=[215,137,79,89,77,86,111,174,292][i];line(x,0,x,y,G,2);heart(x,y,U(.4,.74),pick([A,G,'silk']),U(-15,15))
done()
scene('Cupid arrow trail',wine);dust(155)
p('0 509C295 587 762 58 394 149C172 214 630 580 919 111',F,G,4);heart(405,278,.78,G,-18);poly([(863,140),(937,87),(916,174),(905,132)],G);spark(904,134,28);done()
scene('Golden engagement solitaire',vio,2);dust(180)
ring(500,590,263,G,34);ring(500,590,248,W,3)
for i in range(7):poly([(327+49*i,206),(376+49*i,206),(500,363)],['87cdfb',L,W,'c4edff'][i%4])
poly([(327,206),(398,133),(602,133),(670,206)],L,W,4);spark(404,135,85);done()
scene('Rose petals in champagne glass', '591648 180d21');dust(75,G)
for x,r in [(174,15),(435,-15)]:
 g(x,298,r);p('-76 -202Q-87 -25 0 0Q87 -25 76 -202Z',F,W,4);p('-68 -139Q-57 -18 0 -8Q57 -18 68 -139Z',G);line(0,0,0,178,W,5);e(0,178,64,G,6)
 for i in range(20):e(U(-34,34),U(-132,-71),U(1,5),W)
 end()
for i in range(11):petalAt(U(15,532),U(474,560),U(0,360),58,A,.41)
done()
scene('Pink bubble gum machine','fee9c6 f5ae83',2);box(310,614,380,256,A,47);box(262,847,476,68,'silk',30);e(500,394,303,'pearl');e(500,390,286,'ffefdd')
for i in range(280):
 x,y=polar(U(0,6.28),sqrt(R.random())*252)
 if y>-90:e(500+x,394+y,34,pick([B,A,O,L,P]))
arc(500,394,265,203,248,'ffffff',19);box(353,77,294,56,A,27);ring(500,749,67,G,18);box(435,735,130,27,G,12);done()
scene('Caramel candy shop awning','fff5d7 ffd2bc')
for i in range(10):box(i*100,-90,100,228,[A,W][i%2],50)
for i in range(4):
 x=72+i*126;y=345+i%2*63;line(x,y,x+18,600,W,10);e(x,y,74,W)
 spoke(x,y,9,lambda j:p('0 0Q-25 -43 0 -74L23 -70Q-18 -30 0 0',A))
done()
scene('Ice cream summer party','b3fff1 41c9c7');conf(55);g(791,326,14);poly([(-121,0),(121,0),(0,308)],'eaa353')
for i in range(10):
 for d in [-1,1]:line(d*(119-12*i),i*30,-d*(64-6*i),151+i*15,'ffda92',4)
for x,y,f in [(-57,-43,'pearl'),(57,-43,B),(0,-139,A)]:e(x,y,89,f)
e(0,-235,23,A);p('0 -250Q-6 -282 25 -304',F,'leaf',5);end();done()
scene('Sprinkled donut photo frame',blush,2);ring(500,500,323,'c86b34',271);ring(500,489,324,A,246)
for i in range(360):
 x,y=polar(U(0,6.28),U(223,425));g(x+500,y+490,U(0,360));box(-5,-14,10,28,pick([W,B,G,'fff1ad','ffffff']),5);end()
done()
scene('Movie night popcorn bucket','2e225c 0b1024');dust(96);g(225,362,-11)
for i in range(100):e(U(-146,146),U(-173,-54),U(13,32),pick([W,'ffda87','pearl']))
for i in range(9):poly([(-179+i*40,-83),(-139+i*40,-83),(-87+i*25,226),(-112+i*25,226)],[A,W][i%2])
star(0,45,87,G);end();done()
scene('Vintage film reel strip','555265 13111b')
g(514,290,-14);box(-750,-136,1500,272,K)
for i in range(-3,4):box(i*281-134,-101,268,202,'pearl',7)
for i in range(-27,28):
 for j in [-124,114]:box(i*24,j,15,10,W,2)
end();done()
scene('Directors clapper slate',cream,2);g(508,585,-5,.89);box(-394,-173,788,561,K,22)
for y in [-42,118,252]:line(-346,y,346,y,W,4)
for x in [-132,132]:line(x,119,x,249,W,4)
for i in range(2):
 g(-394,-172,-19*i);box(0,-103*i,788,103,K,5)
 for j in range(6):poly([(71+j*116,-103*i),(130+j*116,-103*i),(77+j*116,103-103*i),(18+j*116,103-103*i)],W)
 end()
e(-358,-170,17,G);end();done()
scene('Marquee arrow on brick wall','692441 180d25')
for i in range(13):
 for j in range(-1,9):box(j*128+64*(i%2),i*46,124,42,K,4,b=.28)
g(717,274,-9);p('-219 -77H21V-174L241 0L21 174V77H-219Z','silk',G,10)
for y in [-50,50]:
 for x in range(-190,77,41):spark(x,y,19);e(x,y,8,W)
for x in range(90,207,38):e(x,0,10,W);e(x,0,55,'sun')
end();done()
scene('Vinyl record sleeve','ffae52 f84f54',2)
for r in range(412,119,-6):e(492,501,r,[K,'282535'][r%4//2])
e(492,501,138,'ffb749');e(492,501,21,K);g(887,84,12);box(-14,0,28,474,'pearl');box(-32,438,64,114,K,11);end();done()
scene('Piano recital keys',vio);dust(80);g(470,435,7)
for i in range(-10,11):box(i*61,0,59,235,'pearl',6)
for i in range(-10,11):
 if i%7 in [1,2,4,5,6]:box(i*61-18,0,36,143,K,6,'363042',3)
end();done()
scene('Retro cassette mixtape','ff86a9 a32caf');g(505,282,-9);box(-358,-207,716,414,D,24,G,3);box(-325,-175,650,252,W,14)
for i,f in enumerate(['ff4774','ff8847','ffc141']):box(-325,-77+i*46,650,46,f)
box(-224,-68,448,128,K,60)
for x in [-157,157]:ring(x,-5,44,W,12);spoke(x,-5,6,lambda i:box(-5,-39,10,13,W))
poly([(-239,204),(-195,112),(195,112),(239,204)],'483764')
for x in [-130,-78,78,130]:e(x,167,10,K)
end();done()
scene('Festival headphones','2f2262 10091c',2);dust(220)
for r,f,w in [(361,K,77),(382,G,9),(340,P,19)]:arc(500,486,r,160,380,f,w)
for d in [-1,1]:
 g(500+d*326,616,19*d);box(-106,-172,212,344,K,82,G,7);box(-68,-160,136,320,P,66);box(-44,-150,88,300,D,39);end()
done()
scene('Disco mirror ball','612e94 170d33');dust(150);line(721,0,721,139,G,5);e(721,303,205,D)
for j in range(-10,10):
 for i in range(-10,10):
  def globe(u,v):return (721+206*sin(u*pi/20)*cos(v*pi/20),303+206*sin(v*pi/20))
  poly([globe(i,j),globe(i+.93,j),globe(i+.93,j+.93),globe(i,j+.93)],pick([L,P,'6647bd','e59aff',W,'806aca']))
for x,y in [(590,206),(830,354),(706,460)]:spark(x,y,73)
done()
scene('Retro microphone spotlight',night);e(232,244,380,'aqua');line(231,361,231,562,G,21);arc(231,276,128,0,180,G,14);box(125,60,212,295,'pearl',102)
for i in range(8):box(149,132+24*i,164,13,K,6)
box(224,102,14,212,G);done()
scene('Carnival drum rolls','fff6cb ffaf66',2);conf(85);g(500,612,-8);box(-323,-140,646,364,'silk')
for i in range(5):p(f'{-321+i*129} -135l65 347 64 -347',F,G,12)
e(0,218,323,G,57);e(0,-134,329,W,93,G,18)
for d in [-1,1]:line(108*d,-185,371*d,-460,'95452b',23);e(108*d,-185,43,G)
end();done()
scene('Trumpet fanfare',wine);dust(98,G);g(460,326,-15);box(-217,-25,451,117,F,55,G,23);line(-334,-26,207,-26,G,28);p('80 -12Q286 3 358 112V-164Q287 -45 80 -41Z',G);e(360,-26,27,'7f4322',137,G,7)
for x in [-130,-67,-4]:box(x,-92,23,144,G);box(x-10,-106,43,14,G,6)
end();done()
scene('Concert speaker stack','462998 120b1c');dust()
for x,y,w,h in [(7,166,349,477),(695,157,219,463)]:box(x,y,w,h,K,21,P,5)
for x in [96,263]:e(x,219,26,L)
for i,r in enumerate([145,87,46]):
 x=[180,805,812][i];y=[389,432,262][i]
 for m,f in [(1.13,K),(1.04,P),(1,D),(.85,'36324f'),(.82,K),(.37,L)]:e(x,y,r*m,f)
done()
scene('Festival wristband tickets',pine);g(340,324,-17)
for j in range(2):
 box(-225+j*238,-151,237,302,'ffca75',22);box(-205+j*238,-131,197,262,F,11,'9c4032',3);star(-108+j*238,-32,77,'a43431')
 for i in range(37):line(-188+j*238+i*4.5,70,-188+j*238+i*4.5,107,K,U(1,4))
end();done()
scene('Gala winners podium',night);dust(103,G)
for x,h in [(226,123),(500,225),(774,87)]:box(x-133,562-h,266,h,G);e(x,562-h,133,W,18)
star(500,193,104,G);spark(503,99,39);done()
scene('Champions trophy',wine,2);dust(270,G)
for x in [262,738]:e(x,337,132,F,143,G,35)
box(458,531,84,220,G);box(286,732,428,59,G,21);box(231,777,538,111,K,14,G,7);p('219 178H781Q763 606 500 606Q237 606 219 178',G);e(500,179,282,'78451b',32,G,14);star(500,376,112,'a05c21');spark(742,176,59);done()
scene('Gold award medal ribbon',night)
for x,r in [(118,26),(322,-26)]:g(x,0,-r);box(-46,-99,92,379,'silk',0,G,4);end()
ring(220,216,33,G,9);e(220,359,136,G);ring(220,359,117,'975515',5);star(220,359,92,G);spark(136,255,41);done()
scene('Laurel honor seal',pine,2)
for d in [-1,1]:
 g(500,512,0,d,1);arc(0,0,345,-53,86,G,5)
 for i in range(16):
  x,y=polar(radians(84-i*8.5),345)
  for j in [-1,1]:petalAt(x,y,84-i*8.5+j*32,106,G,.16)
 end()
for i in [-1,0,1]:star(500+i*108,198+abs(i)*32,58-abs(i)*23)
done()
scene('Royal crown invitation',vio);dust(90,G);g(500,163,0,.68);p('-165 -84L-76 -6L0 -126L76 -6L165 -84L127 76H-127Z',G);box(-132,83,264,29,G,9)
for x in [-165,0,165]:e(x,-84 if x else -126,16,'pearl')
star(0,4,47,P,4,.47);end();done()
scene('Red carpet arrival',night);dust(80);poly([(418,241),(582,241),(982,562),(18,562)],'silk',G,4)
for d in [-1,1]:
 for i in range(6):
  z=.16*1.45**i;x=500+d*(83+63*i);y=254+i*19+i*i*7
  if i:p(f'{X} {Y}Q{(x+X)/2} {y-115*z} {x} {y-193*z}',F,G,z*12)
  X,Y=x,y-193*z;e(x,y,46*z,G,9*z);box(x-9*z,Y,18*z,y-Y,G);e(x,Y,25*z,G)
done()
scene('Masquerade ball mask',vio);dust(190);g(500,272)
for d in [-1,1]:
 g(0,0,0,d,1);p('0 -59Q148 -178 382 -138C289 -95 352 146 112 87L0 145Z',G);p('48 -29Q138 -93 239 -66Q177 42 48 -29',D)
 for i in range(24):e(13+i*13,-61-85*sin(i*.069),5,P)
 end()
star(0,-48,72,P,4);end();done()
scene('Bow tie black tie dinner','343240 0b0d14',2);poly([(215,0),(785,0),(500,816)],'pearl')
for d in [-1,1]:
 g(500,0,0,d,1);poly([(258,0),(427,247),(300,270),(375,338),(0,864)],'292834',G,3);p('0 189Q225 -10 202 335Z','silk');end()
box(450,144,100,108,A,23)
for y in [355,466,577]:e(500,y,18,K)
done()
scene('Grand opening ribbon rosette',cream);g(762,283,-12)
for d in [-1,1]:g(0,0,22*d);p('-49 0H49V270L0 221L-49 270Z','silk');end()
spoke(0,0,37,lambda i:poly([(0,0),(-18,-163),(0,-184),(17,-153)],A));e(0,0,128,G);e(0,0,116,W);end();done()
scene('Checkered race finish', '373646 101017')
for i in range(21):
 for j in range(4):
  def flag(u,v):return (u*50,359+v*55+55*cos(u*.47))
  poly([flag(i,j),flag(i+1,j),flag(i+1,j+1),flag(i,j+1)],[K,W][(i+j)%2])
for y in [74,98,124]:line(0,y,560-y*2,y,A,10)
done()
def fir(x,y,h,f):
 g(x,y,0,h/300);box(-9,-58,18,61,'6a3e32')
 for i in range(4):
  m=124-i*21;poly([(-m,-27-47*i),(0,-156-47*i),(m,-27-47*i)],f)
 end()
def snow(n=260):
 for i in range(n):e(U(0,1000),U(0,H),U(.5,4),W,b=U(.25,.91))
def flake(x,y,r,f):
 g(x,y,0,r/100)
 def arm(i):
  line(0,0,0,-99,f,4)
  for y in [-26,-59,-74]:p(f'-17 {y-17}l17 17 17 -17',F,f,4)
 spoke(0,0,6,arm);ring(0,0,21,f,4);end()
scene('Christmas tree of light',pine);dust(150)
for i in range(1400):
 t=U(0,1);x=737+207*t*sin(t*43)+U(-8,8);y=85+t*427+U(-8,8);e(x,y,U(.6,4),G)
 if i%75==0:spark(x,y,17)
star(737,65,41);done()
scene('Snow globe keepsake',night,2);snow();e(500,431,364,L,s=W,w=6);e(500,431,348,'bg');e(500,601,272,W,77)
for x,h in [(367,231),(542,358),(665,168)]:fir(x,597,h,B)
snow(210);arc(500,431,322,210,258,W,9);box(231,703,538,134,'silk',35);box(188,810,624,63,G,27);done()
scene('Holly berries on linen',cream)
for x,y,r in [(0,0,123),(1000,562,-58)]:
 for i in range(5):petalAt(x,y,r+i*15-25,263-i*11,'leaf')
 for i in range(12):e(abs(x-U(32,145)),abs(y-U(25,105)),U(16,30),A)
done()
scene('Candy cane stripes','fffbec ffebd5',2)
for i in range(-6,12):
 g(i*135,-180,28);box(0,0,58,1680,'silk');box(69,0,9,1680,A);end()
done()
scene('Poinsettia centerpiece',wine);dust(100,G)
for z,r,f in [(2.5,0,B),(2,19,'silk'),(1.44,0,A),(.91,22,'f1494d')]:
 g(247,298,r,z);spoke(0,0,8,lambda i:petal(f));end()
for i in range(26):e(U(214,280),U(268,327),10,G)
done()
scene('Twinkling fairy lights','33304d 08071c')
for j in range(3):
 p(f'-10 {20+j*38}Q500 {319-j*135} 1010 {10+j*48}',F,K,4)
 for i in range(16):
  t=(i+.5)/16;x=-10+1020*t;y=(20+j*38)*(1-t)**2+2*(1-t)*t*(319-j*135)+(10+j*48)*t*t
  box(x-6,y,12,16,K);e(x,y+29,65,'sun');e(x,y+29,10,pick([W,G,A,B]),16)
done()
scene('Winter village windows','416996 182442');snow();e(806,100,64,W)
for i in range(12):
 x=i*86;h=U(69,165);box(x,534-h,86,h,pick([D,'385081','934259']));poly([(x-8,534-h),(x+43,476-h),(x+93,534-h)],W)
 for j in range(2):
  for k in range(2):box(x+14+j*39,554-h+27*k,15,19,G)
box(0,528,1000,40,W);done()
scene('Christmas stocking',pine,2);snow();g(498,471,14);p('-126 -259H165V153Q161 311 -170 367C-410 422 -396 111 -133 96Z','silk');box(-166,-320,370,145,'pearl',39);flake(18,4,94,W);end();done()
scene('Bell and bow greeting',wine);dust(92)
g(768,210,-16);e(0,189,41,G);p('-173 181C-53 56 -171 -87 0 -102C171 -87 53 56 173 181Z',G);e(0,178,178,'94551d',21,G,10);bow(0,-99,.91,B);end();done()
scene('Cut crystal snowflake','b4def2 3860a2',2);snow(300)
for i in range(3):flake(500,500,428-i*105,[W,L,W][i])
spoke(500,500,6,lambda i:star(0,-325,71,W,4,.2),30);done()
scene('Gingerbread cookie tray','7f3930 3b2025')
for x,y,r in [(136,167,-12),(827,403,22),(900,61,-23),(56,578,0)]:
 g(x,y,r);e(0,-51,48,'b56632',s=W,w=4)
 for j in [-1,1]:p(f'{j*81} -3L0 18L{j*47} 101',F,'b56632',53);e(j*17,-60,5,K)
 arc(0,-47,18,16,164,W,4)
 for k in range(3):e(0,10+24*k,9,[B,A,W][k])
 end()
done()
scene('Reindeer silhouette',night,2);snow();e(500,472,344,W)
for d in [-1,1]:
 g(500,532,0,d,1);p('0 281Q77 250 94 63L150 -33L0 -64Z','542536');petalAt(111,-15,63,172,'542536')
 for i in range(4):p(f'79 -29Q{260+i*43} -136 {116+i*74} {-411+i*52}',F,'542536',19)
 e(65,61,12,W);end()
e(500,212+532,62,A,47);done()
scene('Ribbon wreath of pine',cream,2)
for i in range(72):
 x,y=polar(i*pi/36,348);g(500+x,500+y,i*5)
 for j in [-1,1]:petalAt(0,0,30*j,125,pick(['leaf',B,'194f44']),.16)
 if i%3==0:e(0,0,17,A)
 end()
bow(500,811,1.03);done()
scene('Ski lift in alpine mist','ffdfb4 d78886');e(257,286,83,W)
for i in range(3):poly([(0,565)]+[(j*125,U(176,347)+i*98) for j in range(9)]+[(1000,565)],['c78496','674975','272549'][i])
line(0,260,1000,8,K,6)
for x in [132,479,821]:
 y=260-x*.252;line(x,y,x,y+67,K,6);box(x-47,y+60,94,77,A,17);box(x-39,y+70,78,37,D,6)
done()
scene('Nordic knitted sweater trim',wine)
for i in range(8):flake(70+i*123,135,41,W)
for i in range(23):
 for j in range(5):
  for y in [32,447]:star(i*46,y+j*21,10,W if abs(i%6-3)==abs(j-2) else 'bf4855',4,.61)
done()
scene('Moonlit jack o lantern','592563 110d27');dust(85);g(228,351,-7);box(-17,-214,43,98,'leaf',10)
for x in [-96,96,-47,47,0]:e(x,0,94,O,165-abs(x)*.35)
for x in [-76,76]:star(x,-40,50,K,3,.5)
p('-121 29L-61 55V80L-29 87V64L36 63V84L61 78V56L119 28Q0 204 -121 29',K);end();done()
scene('Spider silk invitation','412756 0a0b17')
for r in range(45,453,41):
 for i in range(8):
  x,y=polar(i*pi/16,r);u,v=polar((i+1)*pi/16,r);p(f'{x} {y}Q{(x+u)*.43} {(y+v)*.43} {u} {v}',F,'d2caef',1.6)
  line(0,0,x,y,'d2caef',1.2)
line(350,151,350,390,W,1);e(350,404,19,G,27)
for i in range(4):
 for d in [-1,1]:p(f'350 {395+i*6}l{d*36} {-30+i*16} {16*d} 22',F,G,4)
done()
scene('Bat colony at dusk','ffba51 d94a28');e(715,270,204,'ffdc83')
for i in range(31):
 g(i*34,500-i*14+U(-110,110),U(-36,21),U(.16,.78));p('-108 -51Q-41 -62 -12 -12L-10 -39L0 -28L10 -39L12 -12Q41 -62 108 -51Q56 -26 70 11Q17 -9 0 43Q-17 -9 -70 11Q-56 -26 -108 -51',K);end()
done()
scene('Witch hat and magic dust',vio);dust(270,G);g(727,332,13);e(0,83,235,K,62,G,4);p('-155 82Q-109 -182 96 -277Q38 -162 155 82',K);box(-132,6,264,51,P);box(-47,-5,94,73,F,8,G,13);end();done()
scene('Ghost party pattern','4e3794 211342',2)
for j in range(5):
 for i in range(5):
  g(i*220+60+j%2*94,j*214+67,U(-24,24),.8);p('-82 71V-14A82 82 0 0 1 82 -14V71L42 41L0 78L-42 41Z',W);e(-26,-21,10,K,19);e(26,-21,10,K,19);end()
done()
scene('Autumn wheat harvest',cream)
for j in range(14):
 g(U(0,370),600,U(-33,22),U(.56,1.1));line(0,0,0,-403,'ba782d',4)
 for i in range(15):petalAt(0,-234-i*11,(-1)**i*31,68,G,.16)
 end()
done()
scene('Acorns and oak leaves','ffefc1 eead68')
for i in range(13):
 g(40+i*37,U(315,556)+i*7,U(-52,52),U(.47,.94));petalAt(0,20,-58,155,'leaf');e(0,0,48,'a95523',76);e(0,-46,56,'622c25',34);line(0,-68,9,-103,'622c25',10);end()
done()
scene('Sunflower sunshine','ffed9b f5a634')
for x,y,r in [(904,451,251),(709,559,125),(996,182,82)]:
 bloom(x,y,r,G,26);e(x,y,r*.43,'653122')
 for i in range(120):
  u,v=polar(2.4*i,r*.036*sqrt(i));e(x+u,y+v,r*.021,'a75b28')
done()
scene('Enchanted mushroom house','15405a 07152a',2);dust(225,G);e(503,792,400,'leaf',77)
p('322 832Q425 568 369 411H620Q569 586 698 832Z','pearl');box(450,618,113,213,'763643',56,G,6);e(528,747,9,G);e(489,555,41,G,s='954c28',w=7)
p('139 474Q504 -201 861 474Z',A);e(500,473,361,'ffb88d',31)
for x,y,r in [(499,228,45),(328,364,33),(645,319,28),(537,407,21),(730,415,19)]:e(x,y,r,W)
for i in range(28):petalAt(U(182,812),U(791,846),U(-58,58),U(38,131),B)
done()
scene('Spring Easter egg nest','f9ffd4 b5ebe4')
for j in range(28):petalAt(U(0,1000),594,U(-38,38),U(55,166),'leaf')
for i in range(7):
 g(102+i*136,488+U(-29,34),U(-25,25));e(0,0,66,[P,L,A,B,O,'pearl',G][i],96);p('-62 -8l21 20 21 -20 21 20 21 -20 21 20 19 -20',F,W,6)
 for x in [-29,0,29]:e(x,-32,6,W)
 end()
done()
scene('Bunny ear portrait frame',blush,2)
for d in [-1,1]:
 g(500+d*167,273,d*17);e(0,0,91,W,227);e(0,-9,55,'ffadba',176);end()
e(500,615,329,W);e(500,615,284,'bg');bloom(697,381,92,A);done()
scene('Lucky clover shower',pine);dust(172,G)
for i in range(20):
 x=U(0,1000);g(x,abs(x-511)*.7+U(78,245),U(0,91),U(.1,.53));spoke(0,0,4,lambda j:heart(0,-80,1,G if i==9 else B));end()
done()
scene('Rainbow over fluffy clouds','cff7ff 78cafa')
for i,f in enumerate(['ff6771','ff9148','ffda64','69cea2','639ce2','ab89ec']):arc(504,519,453-i*29,180,360,f,30)
for i in range(44):e(U(0,1000),U(500,595),U(44,101),W)
done()
scene('Kites at the spring fair',sky);snow(44)
for x,y,z in [(235,156,1),(698,278,.6),(878,104,.4)]:
 g(x,y,18,z);p('0 126Q-172 310 60 436',F,W,3)
 for i in range(4):poly([(0,0),[(0,-92),(92,0),(0,126),(-92,0)][i],[(-92,0),(0,-92),(92,0),(0,126)][i]],[A,G,B,W][i])
 end()
done()
scene('Paper windmill garden','ffebcf ffb6ac');line(743,253,743,563,W,13);spoke(743,253,4,lambda i:p('0 0Q-101 -10 -158 -152L-6 -149Z',[B,G,A,L][i]),29);e(743,253,23,G);done()
scene('Cherry blossom bough','fff1ed bbe6e4')
for j in range(6):
 x=U(300,780);y=U(5,282);p(f'0 310Q142 {y-18} {x} {y}',F,'572d38',8-j)
 for i in range(13):
  t=U(.29,1);bloom(284*t*(1-t)+x*t*t,310*(1-t)**2+2*t*(1-t)*(y-18)+y*t*t+U(-21,21),U(9,32),pick(['fff5e9','ff9eb4','ffc8cb']),5)
done()
scene('Bohemian pampas arch','fff8ee e4bd9e',2);box(210,104,580,1088,'b76d53',290);box(236,132,528,998,'fff8e8',264)
for j in range(18):
 g(206,1030,U(-24,31),U(.6,1.23));line(0,0,0,-574,'b8875b',3)
 for i in range(100):petalAt(0,-286-i*2.86,U(-28,28),U(42,109),pick(['eace99','c49562','fff2da']),.045)
 end()
done()
scene('Art nouveau water lily',pine);e(500,470,366,B,53)
for i in range(-5,6):petalAt(500,449,i*15,299-abs(i)*19,'pearl',.21)
for i in range(-3,4):petalAt(500,456,i*20,151,A)
done()
scene('Butterfly flight',cream);p('0 519C518 448 19 178 242 217S522 466 784 162',F,'ac6933',2)
def butterfly(x,y,z,r,f):
 g(x,y,r,z)
 for d in [-1,1]:
  g(0,0,0,d,1);p('0 0C118 -211 233 -164 124 -3C183 133 39 134 0 0',f,K,8)
  for i in range(7):line(0,0,119-i*9,-91+i*26,K,3)
  for i in range(6):e(144-i*2,-117+i*20,4,W)
  p('0 0Q4 -63 37 -76',F,K,3);end()
 e(0,0,8,K,58);end()
butterfly(789,161,.79,19,O);butterfly(493,371,.32,-24,B);done()
scene('Bee and honeycomb','fff2c1 ffc65a')
for i in range(9):
 for j in range(4):
  if i+j<8:star(85*i,100*j+50*(i%2),54,'ffad27',6,.865,pi/6)
g(735,316,29);e(0,-67,52,W,96);e(-76,-74,59,W,79);e(0,0,107,O,71)
for i in [-48,-3,42]:box(i,-63,21,126,K,10)
e(92,-4,49,K);e(110,-21,8,W);end();done()
scene('Lavender tied bouquet','eeeaff b2afd2',2)
for i in range(36):
 g(500,700,U(-37,37),U(.62,1.15));line(0,200,0,-502,'435f56',4)
 for j in range(17):e((-1)**j*10,-336-11*j,U(7,15),P,22)
 end()
bow(500,693,1.26,G);done()
scene('Dandelion wishes',sky);p('182 562Q165 363 264 240',F,W,5)
for i in range(143):
 r=U(0,6.28);x,y=polar(r,U(89,159));u,v=(0,0) if i<116 else (U(121,620),U(-88,101))
 g(264+u,241+v,degrees(r)+90,.98 if i<116 else .62);line(0,0,0,-hypot(x,y),W,1)
 for j in range(9):line(0,-hypot(x,y),j*5-20,-hypot(x,y)-16+abs(j-4)*2,W,1)
 end()
done()
scene('Eucalyptus wax seal stationery','f6f0da b9cab5');g(591,283,-6);box(-302,-206,620,426,'637565',7);box(-310,-216,620,426,W,7);box(-293,-199,586,392,F,4,G,2);end();branch(137,557,13,1.32);e(296,411,68,'silk');ring(296,411,53,G,2);petalAt(267,445,42,82,G);done()
scene('Orchid cascade',vio);p('880 0Q1142 152 623 551',F,G,5)
for i in range(9):
 t=i/9;x=880*(1-t)**2+2284*(1-t)*t+623*t*t;y=304*t*(1-t)+551*t*t;bloom(x-65,y,102-i*6,P,5);bloom(x-69,y,45-i*2,W,3)
done()
scene('Potted succulents shelf','fdf6db b1d7c0')
box(0,489,1000,77,'bd795c')
for x,h in [(94,170),(288,102),(858,217)]:
 for j in range(-4,5):petalAt(x,498-h*.58,j*16,h*(1-abs(j)/13),B)
 poly([(x-81,485-h*.68),(x+81,485-h*.68),(x+55,489),(x-55,489)],'c6583b');box(x-87,477-h*.68,174,26,'e18753',6)
done()
scene('Poppy meadow at sunrise','ffe9c5 ffc0a2')
for j in range(50):
 x=U(0,1000);y=U(285,557);p(f'{x} {y}q47 135 22 311',F,'4b6653',3);r=U(12,55);bloom(x,y,r,A,5);e(x,y,r*.28,D)
done()
scene('Tropical monstera shadows',pine)
for x,y,r in [(15,0,139),(1020,490,-43),(970,630,-74)]:
 g(x,y,r,1.1);line(0,0,0,-395,G,3)
 for i in range(9):
  for d in [-1,1]:petalAt(0,-49-i*38,d*(64-i*5),197-i*14,'leaf',.23)
 end()
done()
scene('Hibiscus hula lei','fff2a2 f59772',2)
for i in range(31):
 x,y=polar(i*2*pi/31,367);bloom(500+x,500+y,92,[A,W,O][i%3],5)
done()
scene('Rose gold terrarium', 'f6ece7 e2beb9',2)
for r in [450,424,394]:poly([(500+x,500+y) for i in range(6) for x,y in [polar(i*pi/3-pi/2,r)]],F,G,6)
branch(249,730,21,.7);branch(231,731,124,1)
for x,y,r in [(228,752,112),(399,819,81),(145,588,63)]:
 e(x,y,r,A)
 for j in range(15):arc(x,y,r*(1-j*.06),j*64,155+j*64,'ffa3a4',6)
done()
scene('Peacock eye feather','144958 061d32');g(91,573,35)
for i in range(86):
 for d in [-1,1]:p(f'0 {-i*5}q{d*U(65,155)} -26 {d*U(91,133)} -182',F,pick([G,B,'46afa3']),1.6)
line(0,0,0,-542,G,5)
for r,f in [(103,B),(81,G),(60,'0079aa'),(36,D)]:e(0,-502,r,f,r*1.4)
end();done()
scene('Summer beach umbrella','fff2bb eac391',2);p('640 0Q524 247 748 500T644 1000H1000V0','36bbbf',W,20);e(377,460,301,'shade')
for i in range(12):poly([(329,380)]+[(329+x,380+y) for j in range(13) for x,y in [polar(pi*(i+j/12)/6,288)]],[A,W][i%2])
e(329,380,22,G);done()
scene('Sailboats regatta',sky);box(0,432,1000,148,'116892')
for x,z in [(133,.54),(742,1),(469,.23)]:
 g(x,450,0,z);p('-140 -22H140L103 14H-95Z',D);p('-118 -36H0V-351Z',W);p('15 -281V-36H142Z',A);end()
for i in range(65):e(U(0,1000),U(467,562),U(4,39),W,1,b=.6)
done()
scene('Seaside lighthouse beacon',night);dust(116);poly([(774,126),(0,289),(0,3)],W,b=.15);poly([(593,562),(755,435),(1000,413),(1000,562)],K)
for i in range(6):box(691+i*6,412-i*49,161-12*i,50,[W,'b83145'][i%2])
box(727,91,89,78,G);poly([(708,91),(771,42),(831,91)],K);e(772,125,132,'sun');spark(773,124,27);done()
scene('Palm sunset postcard','ffb542 d63f71');e(513,299,212,'ffdf92')
for j in range(14):box(0,307+21*j,1000,4+j,'d63f71')
for x,d in [(116,1),(974,-1)]:
 g(x,551,0,d,1);p('0 71Q176 -100 112 -383Q228 -115 61 71',K)
 for i in range(8):g(112,-379,45*i);p('0 0Q109 -111 222 37Q118 -31 0 0',K);end()
 end()
done()
scene('Seashell collectors border','fff3da f4c8a3')
for i in range(11):
 g(90*i+35,U(459,554),U(-32,32),U(.42,.87));spoke(0,0,1,lambda j:None)
 for k in range(11):g(0,0,-62+12*k);e(0,-62,29,pick(['pearl','ffb495']),65);end()
 e(0,-2,21,'pearl',12);end()
done()
scene('Tropical citrus pattern','ffdf5c f1902b',2)
for i in range(4):
 for j in range(4):
  g(115+i*263,102+j*263+i%2*99,U(0,180));e(0,0,121,W);f=pick(['ff9f15','fa6c4c','a4cd43']);spoke(0,0,10,lambda k:p('5 -16L5 -112Q38 -112 61 -93Z',f));end()
done()
scene('Watermelon picnic flag','fef6cc a5e2ce')
for i in range(5):
 g(102+i*201,78,(-1)**i*22)
 for r,f in [(104,'027656'),(96,W),(89,A)]:p(f'-{r} 0A{r} {r} 0 0 0 {r} 0Z',f)
 for k in range(7):x,y=polar(.36+k*.4,62);e(x,y,3,K,6)
 end()
done()
scene('Pineapple poolside','94f6e5 26bfcc');g(755,360,14)
for j in range(-4,5):petalAt(0,-114,13*j,215-abs(j)*19,'leaf')
e(0,0,124,G,171)
for i in range(-4,5):
 for j in range(-3,4):
  if i*i+j*j*1.7<20:star(j*34,i*34,18,'b86e12',4,.59)
end();done()
scene('Life ring ocean rescue','36cfca 006686',2)
for i in range(20):p(f'0 {i*54}'+('q25 -27 50 0t50 0'*10),F,W,3,.4)
ring(500,500,412,W,9);ring(500,500,304,'pearl',183)
for i in range(4):arc(500,500,304,i*90-19,i*90+19,A,184)
done()
scene('Beach flip flops','fff1c2 e7b171');star(850,422,91,O)
for x,y,r in [(172,299,-18),(374,255,8)]:
 g(x,y,r);box(-84,-178,168,356,B,84);p('-78 9L0 -111L77 9',F,W,17);bloom(0,-111,36,O,6);end()
done()
scene('Underwater jellyfish ballet','05828b 002539')
for i in range(58):ring(U(0,1000),U(0,562),U(1,12),'79ced8',1)
for x,y,z in [(220,173,1),(395,259,.53),(75,314,.31)]:
 g(x,y,0,z)
 for i in range(14):p(f'{i*13-88} 0q107 83 26 164t18 {U(91,201)}',F,L,U(1,6))
 p('-151 0C-156 -214 151 -214 151 0Q0 43 -151 0',P);e(0,4,150,L,23);end()
done()
scene('Pearl in oyster',vio,2);dust(180)
for i in range(-7,8):g(500,673,i*8);e(0,-264,76,'pearl',291);end()
e(500,693,391,P,121);e(500,605,158,'pearl');spark(431,509,58);done()
scene('Snorkel coral reef',pine)
def coral(l,k):
 if k<1:return
 line(0,0,0,-l,'f88073',k*4)
 for d in [-1,1]:g(0,-l,U(13,46)*d);coral(l*.75,k-1);end()
for x in [86,292,863,971]:g(x,581);coral(U(60,147),6);end()
for i in range(13):
 g(68+i*66,172+78*sin(i*.41),-9,U(.21,.56));e(0,0,58,G,32);poly([(-48,0),(-99,-36),(-99,36)],G);e(34,-3,5,D);end()
done()
scene('Surfboard rental','ffcf88 ff6c68');e(265,266,174,'ffebac')
for i in range(3):
 g(129+116*i,365,[-13,3,17][i]);e(0,0,68,[B,W,A][i],252);line(0,-242,0,193,G,5);p('-65 -34L0 31L65 -34',F,D,14);end()
done()
scene('Sandcastle summer vacation','fff1b2 edb875')
for i,h in enumerate([241,353,241]):
 x=542+i*141;box(x,498-h,131,h,'c48245')
 for j in range(3):box(x+j*48,464-h,35,55,'c48245')
 box(x+46,534-h,42,77,'8f4a27',21)
box(729,364,66,138,'85431e',33);line(748,128,748,17,D,5);poly([(748,17),(828,44),(748,68)],A)
for i in range(4):e(U(504,927),534,212,'efbc78',47)
star(519,478,67,O);done()
scene('Balloon dog sculpture','9eeafa 3bc0dc',2);e(500,785,396,'shade',52)
for x,y,w,h,r in [(716,403,67,162,46),(623,645,67,146,17),(385,639,66,150,9),(487,507,226,81,0),(318,385,73,164,-16),(249,303,136,69,0),(319,194,58,120,23),(417,650,69,142,-17),(710,643,73,144,-16)]:
 g(x,y,r);e(0,0,w,A,h);e(-w*.45,-h*.42,w*.13,W,h*.24,b=.61);end()
done()
scene('Jazz saxophone',vio);dust(114);g(248,249,-15);p('-98 -195Q-17 -256 -17 -148V118C-17 267 158 236 142 82',F,G,56);p('119 109Q126 50 44 -24L242 -57Q167 39 168 98Z',G);e(143,-39,101,'754122',18,G,6)
for y in range(-114,129,36):e(-42,y,13,G,s=W,w=2)
end();done()
scene('Deco rising sun','103338 03171f')
for i in range(43):
 u,v=polar(pi+i*pi/42,760);line(500,481,500+u,481+v,G,2)
e(500,486,196,G)
for j in range(8):
 w=54+j*65;box(500-w,370+j*26,2*w,214,'06252a',0,G,3)
done()
scene('Lightning bolt pop art','ec3092 991f77',2)
for j in range(31):
 for i in range(31):e(33*i,33*j,1+j*.39,D)
for x,f in [(46,K),(0,'ffe128')]:g(x,0);p('504 79H799L553 407H748L205 939L403 536H202Z',f,K,18);end()
done()
def tall(t,pal):
 scene(t,pal,1);g(0,0,0,1,.5625);box(0,0,1000,1778,'bg')
def finish():end();done()
tall('Ramadan lantern greeting',pine);snow(230)
for x,y,z in [(219,412,.72),(707,588,1.04),(483,258,.38)]:
 line(x,0,x,y,G,6);g(x,y,0,z);ring(0,0,37,G,7);e(0,301,383,'sun');p('-171 148Q-81 110 0 21Q97 118 171 148Z',G);box(-133,149,266,314,G);box(-114,166,228,281,'ffefae')
 for j in [-66,66]:line(j,149,j,461,G,12)
 star(0,307,63,G,8,.59);box(-161,456,322,41,G,14);end()
finish()
scene('Eid mosque skyline','502766 120c32');dust(132)
for x,h in [(113,300),(204,213),(746,185),(909,365)]:
 box(x-16,562-h,32,h,'45315c');line(x-16,562-h,x-16,562,G,2);box(x-26,600-h,52,13,G);poly([(x-23,562-h),(x,501-h),(x+23,562-h)],G)
for x,r in [(61,119),(361,97),(534,158),(795,75),(988,128)]:
 g(x,554,0,r/120);p('-115 0V-64Q-125 -118 0 -185Q125 -118 115 -64V40H-115Z','171230',G,1.5);line(0,-184,0,-212,G,3);star(0,-218,11);end()
done()
scene('Eight point mosaic tile',pine,2)
for j in range(5):
 for i in range(5):
  x=i*250;y=j*250;star(x,y,176,G,8,.55);star(x,y,164,B,8,.54);star(x,y,74,G,8,.78);star(x,y,61,D,8,.78);ring(x+125,y+125,42,G,5)
done()
tall('Golden palace arch',night);dust(215)
for d in [-1,1]:
 g(500,0,0,d,1)
 for j in range(9):p(f'0 {104+j*19}Q{532-j*10} 407 {489-j*13} 699V1810',F,G,4 if j%3 else 13)
 end()
finish()
scene('Diwali oil lamps',vio);dust(136,G)
for x,y,z in [(105,498,.57),(914,509,.67),(521,456,1),(298,540,.53),(733,507,.48)]:
 g(x,y,0,z);p('-172 -50Q0 173 172 -50Z',O);e(0,-54,172,G,32);e(0,-109,196,'sun');p('0 -43Q-87 -43 17 -219Q84 -59 0 -43',O);e(0,-81,17,W,48);end()
done()
scene('Festival rangoli floral mandala',wine,2)
for j,f in enumerate([O,A,P,G,B,W]):
 g(500,500,j*12,(460-j*68)/100);spoke(0,0,24-j*3,lambda i:petal(f,100,13+j*2));end()
e(500,500,54,G);done()
scene('Holi powder splash','fff8e7 ffe6cf')
for x,y,f in [(21,239,'f42d74'),(396,599,'03bfbf'),(1032,182,'ff9f10'),(804,601,'7642d7')]:
 for i in range(535):
  u,v=polar(U(0,6.28),U(0,281));e(x+u,y+v,U(.7,21)*(1-hypot(u,v)/303),f,b=U(.32,.94))
done()
scene('Lunar new year fan',wine);dust(97,G)
for i in range(23):
 g(740,497,-83+i*4.72);poly([(-19,-424),(20,-424),(0,0)],G if i%2 else 'd32b32');line(0,0,0,-171,G,5);end()
e(740,497,14,G);done()
tall('Red lucky envelopes','ffc741 ed6523');conf(150)
for x,y,r in [(378,852,-17),(662,1044,18)]:
 g(x,y,r);box(-206,-373,412,746,'silk',27,G,6);p('-190 -346Q0 -39 190 -346Z',A,G,4);e(0,-203,81,G);box(-30,-233,60,60,'a30d23');end()
finish()
scene('Bamboo ink wash','fffdea d9d6b9')
for x,r in [(667,15),(886,3),(964,-10)]:
 g(x,597,r)
 for i in range(5):
  box(-14,-i*144,28,140,'leaf',6)
  for d in [-1,1]:petalAt(0,-i*144,69*d,128,'173e38',.12)
 end()
done()
scene('Origami crane flight','ffeece f9a37e');e(675,254,167,'e44e43');g(469,315);poly([(-299,-48),(0,0),(261,-218),(92,69)],W);poly([(-87,28),(-75,-264),(95,38)],'pearl');poly([(0,0),(287,-69),(105,103)],W);poly([(-177,1),(-245,-167),(-318,-133),(-263,-130),(-93,32)],W);end();done()
scene('Koi fish yin yang','58c4c4 10618a',2)
for i in range(10):ring(500,500,180+i*36,'7fceca',2)
for d in [0,180]:
 g(500,500,d);p('-39 -386C-491 -319 -369 263 -179 224Q-35 208 -174 -11Q-276 -196 -39 -386',W if d else D);p('-57 -365Q93 -318 135 -413L11 -389L47 -461Z',A);e(-197,143,61,A,42);e(-251,180,12,G);petalAt(-262,59,-80,131,O);end()
done()
scene('Moon festival rabbit',night);dust();e(731,264,214,G);e(731,264,204,'ffe8bc')
for x,r in [(686,-18),(730,11)]:g(x,235,r);e(0,0,23,D,86);end()
e(725,310,66,D);e(757,394,87,D,76);e(836,421,33,D);e(696,292,6,W);done()
scene('Sakura paper parasol','ffebec ffbeac');g(170,496);e(0,0,374,'silk');spoke(0,0,38,lambda j:line(0,0,0,-374,'672133',4));ring(0,0,305,G,4);e(0,0,32,G);end()
for i in range(15):bloom(U(181,549),U(88,326),U(12,31),W,5)
done()
scene('Cinco de Mayo papel picado','33cbcd 007483')
for i in range(6):
 g(i*174+63,61+48*sin(i*.67));box(-78,-69,156,181,['ff4362','ffbb22','f372d3'][i%3],18);spoke(0,19,8,lambda j:e(0,-38,8,'008ba0',18));e(0,19,13,'008ba0')
 for j in range(6):e(j*24-60,104,12,['ff4362','ffbb22','f372d3'][i%3])
 end()
done()
scene('Carnival maracas','ffb634 f45d42',2);conf(156)
for x,r,f in [(641,36,B),(358,-36,A)]:
 g(x,343,r);box(-38,0,76,618,G,37);e(0,0,151,f,214);box(-148,-39,296,78,W);p('-145 24l48 -48 48 48 48 -48 48 48 48 -48 48 48',F,f,14);end()
done()
scene('Cactus fiesta','ffd782 f48b6c')
for x,h in [(144,397),(349,188),(933,287)]:
 g(x,599,0,h/400);box(-49,-426,98,452,B,49)
 for d in [-1,1]:p(f'0 -135q{d*126} 0 {d*126} -137',F,'12645a',62)
 for j in range(51):e(U(-35,35),U(-394,-25),3,W)
 bloom(-24,-415,44,A,6);end()
done()
scene('Patriotic waving stripes','fff8ec ffdccc')
for i in range(7):p(f'0 {265+i*49}C407 {120+i*49} 560 {444+i*49} 1080 {268+i*49}V580H0Z',['b81e39',W][i%2])
p('0 0H448Q371 281 0 412Z','183472')
for i in range(7):
 for j in range(7-i):star(39+i*53,39+j*47,18,W)
done()
scene('Olympic style olive torch'.replace('Olympic style olive','Victory'),night);dust(135,G);g(241,285,14);p('-77 12H77L23 330H-23Z',G);p('0 0Q-162 -51 -84 -176L-41 -99L11 -241Q96 -168 68 -87L104 -127Q144 -21 0 0',O);petalAt(0,-14,-6,132,W);end();done()
scene('Graduation mortarboard',pine);conf(68);g(686,226,9);box(-142,-12,284,141,K,32,G,3);poly([(-248,0),(0,-112),(248,0),(0,112)],D,G,5);p('0 0L191 37V202',F,G,7);e(0,0,14,G);p('191 173L161 263H220Z',G);end();done()
scene('Diploma tied in silk','fff5d1 edc39b');g(490,285,-22);box(-364,-73,728,146,'pearl',48);e(327,0,43,W,73);e(333,0,29,'b39c77',49);box(-51,-73,102,146,'silk');bow(0,0,.97);end();done()
scene('School pencil rainbow','fbefc3 f8ca66')
for i in range(18):
 g(32+i*56,299+88*cos(.39*i));box(-24,0,48,400,[A,L,B,P,O,W][i%6]);poly([(-24,0),(24,0),(0,-78)],'ffdfbb');poly([(-8,-52),(8,-52),(0,-78)],K);end()
done()
tall('Book club reading stack','ffd7bb d48077')
for i in range(7):
 g(500+U(-72,72),1684-i*112);box(-344,-72,688,111,[B,P,A,D][i%4],45);box(-302,-57,647,81,W,31);box(-271,-45,584,5,'ebcda2');end()
box(363,824,179,167,B,49);ring(553,903,49,B,23);e(453,833,88,'573131',21,W,5);finish()
scene('Teacher chalkboard','245852 102a2b');box(11,11,978,540,F,4,'b9824b',22)
for i in range(25):line(U(69,200),U(200,420),U(620,905),U(129,397),W,U(4,29),.018)
box(712,519,117,19,W,6);e(116,466,69,A);petalAt(119,407,54,71,'leaf');done()
scene('Baby shower crescent cradle','f7e8ff b9b9eb');snow(87);p('224 65C-79 299 267 712 506 279Q201 420 224 65',G)
for x,y in [(338,188),(457,81),(597,157),(861,98)]:line(x,0,x,y,W,3);star(x,y,39,W)
for x in range(0,546,70):e(x,U(494,568),93,W)
done()
scene('Baby footprints keepsake','fff9ec f9cba9',2)
for d in [-1,1]:
 g(500+d*173,554+d*55,16*d,d,1);p('-61 203C-114 102 -11 112 -89 -28C-235 -271 167 -254 115 -41C42 95 106 226 -61 203',B)
 for i in range(5):e(-112+i*56,-248+i*i*5,37-i*5,B,53-i*7)
 end()
done()
scene('Nursery hanging mobile','fff2db c0e4dc');line(297,0,297,82,'91573e',4);line(66,91,521,74,G,10)
for i,y in enumerate([295,176,353,216,310]):
 x=71+i*111;line(x,91-i*4,x,y,'885543',3)
 if i%2:star(x,y,46)
 else:e(x,y,56,[A,O,B,P,L][i],65);box(x-18,y+74,36,31,G,5)
done()
scene('Toy building blocks','ffd3a2 ff9770')
for j in range(3):
 for i in range(3-j):
  g(114+142*i+j*71,472-j*145);box(-71,-72,142,144,[B,A,L,O][i+j],14);box(-56,-58,112,116,W,9);star(0,0,45,[B,A,L,O][i+j],3+i+j,.55);end()
done()
scene('Teddy bear hug',blush,2)
for x in [304,696]:e(x,259,115,'965835');e(x,259,76,'f1bd93')
e(500,674,228,'bd7044');e(500,366,259,'cf8753',231);e(500,444,129,'ffdfad',88)
for x in [403,597]:e(x,324,23,K);e(x-6,318,6,W)
e(500,407,39,K,26);arc(500,436,47,17,163,K,6);heart(500,691,1.59)
for x in [296,704]:e(x,678,106,'d49663');e(x,843,116,'ad643e',92);e(x,845,81,'ffd5a2',62)
done()
scene('Puppy paw trail','fff3dc e0c495')
for i in range(10):
 g(i*105+42,492-353*(i/10)**3+(-1)**i*47,-115 if i<6 else -137,U(.37,.66));e(0,28,59,'643833',49)
 for j in range(4):e(-71+j*47,-47+24*abs(j-1.5),20,'643833',33)
 end()
done()
scene('Black cat with yarn','ffbd61 fd7455');e(787,438,121,K,177);p('632 285L661 98L738 179L817 179L911 98L927 285Q785 433 632 285',K)
for x in [719,837]:e(x,246,27,G,17);e(x,246,6,K,17)
p('739 539Q483 547 570 395',F,K,42);e(475,474,86,A)
for i in range(7):arc(476+i*5,476,83-i*6,123,251,'ff9292',3)
done()
scene('Dog bone birthday pattern','9fdddf 56bacb',2)
for i in range(5):
 for j in range(6):
  g(99+i*201,81+j*168,(-1)**(i+j)*31,.68);box(-91,-27,182,54,W)
  for d in [-1,1]:
   for k in [-1,1]:e(d*85,k*23,31,W)
  heart(0,0,.26);end()
done()
scene('Space birthday rocket',night);dust(234);g(731,239,36);p('-48 126L0 383L48 126',O);p('-123 181Q-97 -85 0 -55Q97 -85 123 181L0 124Z',A);p('-47 131Q-101 -95 0 -225Q101 -95 47 131Z','pearl');p('-39 -155L0 -225L39 -155Z',A);e(0,-42,43,L,s=G,w=8);end();done()
scene('Saturn ring orbit',vio);dust(245);g(337,283,-23);e(0,0,198,O);p('-321 0C-321 -103 321 -103 321 0S-321 103 -321 0',F,G,23);e(0,0,198,O);p('-321 0C-321 103 321 103 321 0',F,G,23);end();e(896,106,38,L);done()
tall('Shooting star wish',night);dust(211)
for i in range(35):p(f'833 224Q{230+i*7} 352 {-221+i*5} 1466',F,G,U(.5,3),U(.15,.8))
star(828,219,116,G,5,.47,.42);spark(802,208,87);finish()
scene('Zodiac night dial',night,2);dust(209)
for r in [321,337,441,455]:ring(500,500,r,G,3)
spoke(500,500,144,lambda i:line(0,-440,0,-339 if i%12==0 else -426,G,2));spoke(500,500,12,lambda i:star(0,-382,23,G,6,.44),15);done()
scene('Moon phase calendar strip','202e4b 050d20');dust(83)
for i in range(9):
 x=i*111+56;e(x,156,46,W)
 if i!=4:
  d=1 if i<4 else -1;g(x,156,0,d,1);p('0 -46A46 46 0 0 0 0 46Q'+str(89-i*25 if d==1 else 89-(8-i)*25)+' 0 0 -46',D);end()
done()
scene('Northern lights over mountains',night);snow(163)
for j in range(130):
 p(f'0 {147+j}C300 {490-j*2} 538 {-79+j} 1000 {201+j}',F,'68ffd9',2,.14*sin(j*pi/130))
for i in range(2):poly([(0,566)]+[(j*50,U(311,487)+i*76) for j in range(21)]+[(1000,566)],[D,K][i])
done()
tall('Hot air balloon escape','ffdfa7 e9908f')
for x,y,z in [(336,492,1.19),(821,776,.55),(539,1208,.34)]:
 g(x,y,0,z);p('-89 158L-42 328H42L89 158',F,D,6);box(-51,316,102,72,'9b5238',11)
 for w,f in [(206,A),(149,W),(69,A)]:e(0,0,w,f,226)
 end()
finish()
scene('Paper airplane looping route','b9efff 4b9adf')
add('<g stroke-dasharray="12 14">');p('0 471C761 348 391 81 275 236S471 584 751 193',F,W,5);end();p('578 129L942 58L758 307L721 203Z',W);poly([(721,203),(942,58),(692,264)],'7b91be');done()
scene('Vintage vacation suitcase',cream);g(725,326,7);box(-78,-219,156,73,F,21,'713428',19);box(-228,-175,456,325,'ad5835',33,G,8)
for x in [-153,132]:box(x,-175,30,325,'63352a');box(x-6,-13,42,56,F,5,G,7)
e(19,-32,78,B);star(19,-32,58,W);end();done()
scene('Compass rose adventure','ffeec0 c38b55',2)
for i in range(8):ring(500,500,311+i*14,'74382a',3)
spoke(500,500,120,lambda i:line(0,-405,0,-356 if i%5 else -318,D,2))
def needle(i):
 h=[478,275,176,275][i%4];poly([(-52,-85),(0,-h),(0,0)],D);poly([(52,-85),(0,-h),(0,0)],G)
spoke(500,500,16,needle);e(500,500,68,G);done()
scene('Football pitch kickoff','28865d 064736')
for i in range(5):box(i*210,0,105,562,W,b=.05)
box(38,31,924,500,F,0,W,4);line(500,31,500,531,W,4);ring(500,281,106,W,4)
for x in [38,818]:box(x,144,144,274,F,0,W,4)
e(500,281,54,'pearl');star(500,281,21,K,5,.81);spoke(500,281,5,lambda i:star(0,-42,12,K,5,.81));done()
scene('Basketball court splash','f97a28 b72d26',2);e(500,500,427,O,s=K,w=15);g(500,500,28);line(-421,0,421,0,K,17);line(0,-421,0,421,K,17)
for d in [-1,1]:g(0,0,0,d,1);p('289 -312Q-23 0 289 312',F,K,17);end()
end();done()
scene('Tennis championship serve','4196ca 0d4a87');p('0 179H1000M222 0V562M222 401H1000',F,W,11);e(227,238,183,'shade',82);e(248,168,112,'caf43c');g(248,168,-24)
for d in [-1,1]:g(0,0,0,d,1);p('62 -90Q-16 0 62 90',F,W,8);end()
end();done()
scene('Billiards tournament rack',pine,2)
for j in range(5):
 for i in range(j+1):e(500+169*(i-j/2),181+146*j,84,K if (i,j)==(1,2) else [A,P,B,L,O,G][(i+j)%6]);e(476+169*(i-j/2),154+146*j,25,W)
done()
scene('Archery bullseye win',cream)
for i in range(10):e(714,278,258-25*i,[W,K,L,A,G][i//2])
line(714,278,352,81,D,10);p('426 120L357 44L284 41L352 118Z',A);done()
scene('Bowling strike',vio);conf(58)
for x,r in [(425,-39),(704,-9),(838,28)]:
 g(x,282,r);p('-58 144Q-92 77 -32 -35C-119 -231 119 -231 32 -35Q92 77 58 144Z','pearl');box(-42,-74,84,26,A);end()
e(584,402,139,P)
for x,y in [(525,333),(581,324),(568,377)]:e(x,y,17,D)
done()
scene('Casino dice roll',wine);dust(80,G)
for x,y,r,n in [(244,227,-16,5),(538,326,17,2)]:
 g(x,y,r);box(-122,-122,244,244,'pearl',38)
 for u,v in [(-68,-68),(68,68),(0,0),(-68,68),(68,-68)][:n]:e(u,v,22,'912539')
 end()
done()
scene('Playing card suits',pine);dust(70,G)
for i in range(4):
 g(500,752,-27+18*i);box(-119,-662,238,395,W,17,G,4);g(0,-531,0,.53)
 if i==0:star(0,0,105,A,4,.55)
 if i==1:
  for x,y in [(0,-47),(-51,18),(51,18)]:e(x,y,51,K)
  poly([(0,0),(-21,111),(21,111)],K)
 if i==2:heart(0,0,1)
 if i==3:heart(0,0,1,K,180);poly([(0,0),(-23,104),(23,104)],K)
 end();end()
done()
scene('Pearl necklace drape','6a2a50 1c1024')
for j in range(3):
 for i in range(43):
  x=25*i-28;y=-100+(222+j*72)*sin(i*pi/42+.26*j);e(x,y+4,14,'shade');e(x,y,12,'pearl')
spark(245,190,34);done()
scene('Black marble gold seams','282834 08090d')
def crack(x,y,r,n):
 for i in range(n):
  t=r+U(-.84,.84);X=x+cos(t)*U(4,23);Y=y+sin(t)*U(4,23)
  line(x,y,X,Y,G,U(.3,2.4),.81);line(x+4,y+6,X+4,Y+6,W,6,.06)
  if i%12==0 and n>20:crack(x,y,t+.57,18)
  x,y=X,Y
for x in [-50,60,516,772]:crack(x,-4,.94,95)
done()
tall('Luxury cosmetic display','f7e2ca cb8e76');e(500,863,423,'mist');box(121,244,758,1381,'c78270',379);box(147,275,706,1367,'bg',353);box(0,1343,1000,460,'e4b395');e(486,1485,664,'shade',159,b=.43);box(179,1117,642,350,'pearl');e(500,1467,321,'pearl',71);e(500,1117,321,W,71);branch(945,1407,-19,1.33);finish()
scene('Obsidian floating cubes',night);dust(80)
def cube(x,y,z):
 g(x,y,0,z);p('0 0L-90 -49L0 -98L90 -49Z',G);p('0 0L90 -49V50L0 99Z',D,G,2);p('0 0L-90 -49V50L0 99Z','35355c',G,2);end()
for x,y,z in [(825,291,1.63),(603,173,.68),(555,437,.43),(139,454,.82),(936,72,.33)]:cube(x,y,z)
done()
scene('Gold foil folded corners','191823 090913')
for d in [0,180]:
 g(500,281,d)
 for j in range(11):poly([(-500,-282),(-500+401-j*31,-282),(-500,109-j*31)],G if j in [0,4,6] else '252337',K,3)
 end()
done()
scene('Sculpted paper canyon','ffecba f79b68',2)
for i,f in enumerate(['79274b','b93755','ef5754','ff8862','ffbc69','ffe6a2']):
 def curve(t):
  r=(711-i*90)*(1+.11*cos(t*3+i*.36)+.097*sin(t*5+i*.28));return 465+r*cos(t),498+r*sin(t)
 pts=[curve(j*pi/180) for j in range(360)];poly([(x+9,y+17) for x,y in pts],'44142d',b=.29);poly(pts,f)
done()
scene('Silk pleated ballroom backdrop','ae2650 2f071f')
for i in range(20):
 g(50*i,0);p('0 0H52Q12 219 52 562H0Q-43 211 0 0','silk',b=.62);end()
e(489,475,511,'shade',344);e(513,523,346,'shade',38);e(520,507,299,G,24);poly([(240,0),(441,0),(819,509),(216,509)],W,b=.14);done()
scene('Silver sequins cascade','292142 090a14')
for i in range(600):
 x=U(0,1000);y=562-(R.random()**3)*(125+310*(x/1000)**2);r=U(2,12);e(x,y,r,'pearl',U(1,r),b=U(.4,1))
 if i%38==0:spark(x,y,20)
done()
scene('Holographic bubbles','defafc c6b3fb')
for x,y,r in [(76,199,177),(272,50,49),(784,442,89),(959,322,153),(677,545,41),(166,503,63)]:
 e(x,y,r,P,b=.23);ring(x,y,r,L,5);arc(x,y,r*.91,198,261,W,r*.053);arc(x,y,r*.93,21,107,'81fcff',r*.075);e(x-r*.35,y-r*.45,r*.39,'mist')
done()
scene('Neon heart sign','52115d 150c27',2)
for w,b in [(122,.07),(76,.13),(35,.22),(19,1),(7,1)]:
 g(500,507,0,4.16);p('0 84C-178 -40 -53 -129 0 -55C53 -129 178 -40 0 84',F,'fff2fe' if w==7 else 'ff269d',w/4,b);end()
done()
scene('Digital rain matrix','004349 071021')
for x in range(0,1000,19):
 for i in range(R.randrange(2,42)):
  box(x,15*i,8,U(2,12),pick(['12f8d4','96fbea','14a696']),1,b=U(.05,.89))
done()
scene('Blue data globe',night);dust(90);e(763,298,245,'aqua',b=.32);ring(763,298,224,L,2)
for j in range(1,12):
 y=224*cos(pi*j/12);e(763,298+y,224*sin(pi*j/12),F,6,L,1);e(763,298,224*sin(pi*j/24),F,224,L,1)
for j in range(10):
 g(763,298,U(0,180));arc(0,0,244+j*6,10,124,L,1);e(241+j*6,42,6,W);end()
done()
scene('Futuristic grid horizon','391577 070824');dust(91)
for i in range(-22,23):line(500+i*22,318,500+i*122,563,'a043ff',1.4)
for i in range(17):line(0,319+i*i,1000,319+i*i,'c25dff',1.5)
e(500,318,651,'pink',86);line(0,318,1000,318,W,2);done()
scene('Prism light spectrum','24223c 070915');p('391 423L581 93L771 423Z',F,L,6);line(0,303,469,286,W,6);line(469,286,672,251,W,6)
for i,f in enumerate(['ff445b','ff9d21','ffe949','42e59e','4fcaff','6c63ff','be6fff']):poly([(672,249),(1000,232+i*31),(1000,264+i*31)],f)
done()
scene('Liquid metal torus',vio,2)
for j in range(350):
 t=j*pi/175;x,y=polar(t,294+36*sin(5*t));g(500+x,500+y,degrees(t));e(0,0,111+42*sin(t*3),'pearl',47);end()
done()
scene('Op art twisting checkerboard','fffbeb e6ded1',2)
for i in range(25):
 for j in range(25):
  def twist(x,y):
   x=x*48-600;y=y*48-600;r=hypot(x,y);t=atan2(y,x)+2*exp(-r*r/90000);return (500+r*cos(t),500+r*sin(t))
  poly([twist(i,j),twist(i+1,j),twist(i+1,j+1),twist(i,j+1)],[K,W][(i+j)%2])
done()
scene('Memphis party shapes','ffef99 ffbd4e')
for i in range(12):
 g(i*88,71+426*(i%2),i*67)
 if i%3==0:ring(0,0,38,'ec376a',21)
 if i%3==1:p('-60 10l24 -36 24 36 24 -36 24 36',F,D,12)
 if i%3==2:star(0,0,62,B,3,.5)
 end()
for i in range(11):
 for j in range(7):e(15+i*13,199+13*j,3,K)
done()
scene('Golden particle vortex',night,2)
for i in range(1250):
 r=U(160,708);x,y=polar(r*.009+i%5*1.257+U(-.15,.15),r);e(500+x,500+y,U(.5,5),G)
 if i%50==0:spark(500+x,500+y,25)
done()
scene('Night market string pennants'.replace('Night market string pennants','Neon open doorway'),'331155 090b24')
poly([(647,412),(804,412),(1022,562),(172,562)],P)
for w,b in [(93,.06),(63,.15),(27,.5),(13,1),(4,1)]:p('647 412V96H804V412',F,'fa58ff' if w>4 else W,w,b)
poly([(647,96),(758,139),(758,461),(647,412)],D,'fa58ff',3);e(735,288,5,W);done()
tall('Meteor confetti party popper',vio);dust(200);g(272,1413,33);p('-156 -218L0 295L156 -218Z',G);e(0,-218,156,D,39,G,8)
for j in range(14):p(f'0 -217q{U(-421,444)} -347 {U(-764,322)} {U(-959,-290)}',F,pick([G,A,B,L]),U(3,9))
end()
for i in range(140):
 x=U(0,1000);y=U(48,1084);star(x,y,U(5,32),pick([G,W,L,A,B]),pick([4,5,6]),.46,U(0,3))
finish()
