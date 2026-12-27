window.initialize=async function(_out,_w,_h,_i){

const W=1920,H=1080,TAU=Math.PI*2,DUR=20;
const R=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const fr=x=>x-Math.floor(x), cl=x=>x<0?0:x>1?1:x, ss=x=>{x=cl(x);return x*x*(3-2*x)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* ---------- sprites ---------- */
const PAL={gold:['#fff6c4','#f5c451','#b9791c','#ffdf85'],rose:['#ffe6dc','#f3a58f','#b35a52','#ffcabb'],silver:['#ffffff','#cfdcf2','#8193b8','#eef4ff'],
 red:['#ff9a8a','#e3202f','#8c0a1c','#ff5a55'],green:['#2f9e5a','#0f6b3c','#07402a','#1d8049'],blue:['#bfe0ff','#3d7bf0','#16307e','#7fb4ff'],white:['#ffffff','#f2f6ff','#c7d3ea','#ffffff']};
const SP={};
function grad(q,pal){const g=q.createLinearGradient(-90,-100,90,100);PAL[pal].forEach((c,i)=>g.addColorStop(i/3,c));return g}
function sp(name,pal){const k=name+pal;if(SP[k])return SP[k];const c=mk(256,256),q=c.getContext('2d');q.translate(128,128);
 q.fillStyle=q.strokeStyle=grad(q,pal);q.lineCap='round';q.lineJoin='round';SHAPE[name](q,pal);return SP[k]=c}
function put(g,name,pal,x,y,s,rot,sx,a){if(s<1.5)return;g.save();g.globalAlpha=a==null?1:cl(a);g.translate(x,y);g.rotate(rot||0);g.scale(sx==null?1:sx,1);g.drawImage(sp(name,pal),-s,-s,s*2,s*2);g.restore()}
const poly=(q,pts)=>{q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath()};
const circ=(q,x,y,r)=>{q.beginPath();q.arc(x,y,r,0,TAU);q.fill()};
function seg(q,a,b,c,d,w){q.lineWidth=w;q.beginPath();q.moveTo(a,b);q.lineTo(c,d);q.stroke()}
const flake=(q,branches,w,tip)=>{for(let i=0;i<6;i++){q.save();q.rotate(i*TAU/6);seg(q,0,0,0,-112,w);
 branches.forEach(([y,l])=>{seg(q,0,-y,l*.8,-y-l*.6,w*.75);seg(q,0,-y,-l*.8,-y-l*.6,w*.75)});if(tip)circ(q,0,-112,tip);q.restore()}circ(q,0,0,w*1.4)};
const SHAPE={
 f0:q=>flake(q,[[45,40],[78,32]],11,0), f1:q=>flake(q,[[70,46]],9,11), f2:q=>{flake(q,[[38,22],[62,30],[88,20]],8,0);q.lineWidth=6;poly(q,[0,1,2,3,4,5].map(i=>[Math.sin(i*TAU/6)*34,-Math.cos(i*TAU/6)*34]));q.stroke()},
 star5:q=>{poly(q,[...Array(10)].map((_,i)=>{const r=i%2?48:118,a=i*Math.PI/5;return[Math.sin(a)*r,-Math.cos(a)*r]}));q.fill()},
 star8:q=>{for(const t of [0,Math.PI/4]){q.save();q.rotate(t);q.fillRect(-72,-72,144,144);q.restore()}q.globalCompositeOperation='destination-out';circ(q,0,0,34);q.globalCompositeOperation='source-over';circ(q,0,0,17)},
 moon:q=>{circ(q,0,0,112);q.globalCompositeOperation='destination-out';circ(q,48,-26,94);q.globalCompositeOperation='source-over'},
 heart:q=>{q.beginPath();q.moveTo(0,100);q.bezierCurveTo(-170,-10,-80,-140,0,-48);q.bezierCurveTo(80,-140,170,-10,0,100);q.fill()},
 bauble:(q,pal)=>{circ(q,0,14,100);q.fillStyle=grad(q,'gold');q.fillRect(-24,-112,48,30);q.lineWidth=8;q.strokeStyle='#d9a63c';q.beginPath();q.arc(0,-116,12,0,TAU);q.stroke();
   q.strokeStyle='#ffe9a8';q.lineWidth=7;q.beginPath();q.ellipse(0,14,98,28,0,0,Math.PI);q.stroke();q.fillStyle='#fff';q.beginPath();q.ellipse(-42,-26,16,30,.7,0,TAU);q.fill()},
 balloon:q=>{q.beginPath();q.ellipse(0,-12,86,108,0,0,TAU);q.fill();poly(q,[[0,92],[-16,116],[16,116]]);q.fill();q.fillStyle='#fff';q.beginPath();q.ellipse(-36,-52,13,30,.6,0,TAU);q.fill()},
 coin:q=>{circ(q,0,0,112);q.strokeStyle='#8a5a10';q.lineWidth=8;q.beginPath();q.arc(0,0,90,0,TAU);q.stroke();q.lineWidth=12;q.strokeRect(-32,-32,64,64)},
 gear:q=>{poly(q,[...Array(48)].map((_,i)=>{const r=(i%4<2)?118:96,a=i*TAU/48;return[Math.cos(a)*r,Math.sin(a)*r]}));q.fill();q.globalCompositeOperation='destination-out';
   for(let i=0;i<5;i++)circ(q,Math.cos(i*TAU/5)*56,Math.sin(i*TAU/5)*56,23);circ(q,0,0,18)},
 note:q=>{q.beginPath();q.ellipse(-30,70,46,32,-.4,0,TAU);q.fill();q.fillRect(4,-100,13,172);q.beginPath();q.moveTo(10,-100);q.bezierCurveTo(30,-50,100,-50,70,20);q.bezierCurveTo(78,-30,40,-44,10,-52);q.fill()},
 wing:q=>{q.beginPath();q.moveTo(0,0);q.bezierCurveTo(30,-130,130,-120,112,-50);q.bezierCurveTo(104,-10,50,0,0,0);q.bezierCurveTo(70,6,100,50,66,88);q.bezierCurveTo(36,112,8,60,0,0);q.fill();
   q.globalCompositeOperation='destination-out';circ(q,78,-64,15);circ(q,50,54,12);circ(q,52,-78,8)},
 leaf:q=>{q.beginPath();q.moveTo(0,-118);q.quadraticCurveTo(74,-30,0,118);q.quadraticCurveTo(-74,-30,0,-118);q.fill();q.strokeStyle='#8a5a10';seg(q,0,-90,0,110,6)},
 gift:(q,pal)=>{q.fillRect(-96,-50,192,160);q.fillRect(-108,-76,216,40);q.fillStyle=grad(q,pal=='gold'?'red':'gold');q.fillRect(-18,-76,36,186);
   for(const s of [-1,1]){q.beginPath();q.ellipse(s*34,-94,36,19,s*.45,0,TAU);q.fill()}circ(q,0,-82,17)},
 flame:q=>{const g=q.createRadialGradient(0,40,6,0,10,100);g.addColorStop(0,'#fffbe0');g.addColorStop(.4,'#ffc43a');g.addColorStop(1,'#ff5a0a');q.fillStyle=g;q.beginPath();q.moveTo(0,-118);q.bezierCurveTo(20,-50,70,0,50,60);q.bezierCurveTo(30,114,-30,114,-50,60);q.bezierCurveTo(-70,0,-20,-50,0,-118);q.fill()},
 lamp:q=>{q.beginPath();q.moveTo(-118,-6);q.quadraticCurveTo(0,30,118,-6);q.quadraticCurveTo(70,86,0,86);q.quadraticCurveTo(-70,86,-118,-6);q.fill();q.fillStyle='#8a1f4a';q.fillRect(-60,32,120,12);q.fillStyle='#ffe08a';for(let i=-2;i<3;i++)circ(q,i*30,58,7)},
 flag:q=>{poly(q,[[-90,-90],[90,-90],[0,110]]);q.fill();q.strokeStyle='#fff3c0';q.lineWidth=8;poly(q,[[-66,-72],[66,-72],[0,70]]);q.stroke()}
};
/* ---------- shared layers ---------- */
function backdrop(g,a,b){const q=g.createRadialGradient(960,540,80,960,540,1150);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)}
const soft={};
function disc(rgb){if(soft[rgb])return soft[rgb];const c=mk(64,64),q=c.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,`rgba(${rgb},.8)`);r.addColorStop(.78,`rgba(${rgb},.62)`);r.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=r;q.fillRect(0,0,64,64);return soft[rgb]=c}
/* point on the two opposite corner arcs, matching the reference layout */
function arc(side,u,off){const x=W*.56+u*W*.5+Math.sin(u*Math.PI)*-40,y=-60+Math.pow(u,1.5)*H*.82,nx=-.62,ny=.78,px=x-nx*off,py=y-ny*off;return side?[W-px,H-py]:[px,py]}
function dust(g,p,seed,rgb,pos){g.globalCompositeOperation='lighter';
 for(let i=0;i<150;i++){const n=seed+i,[x,y]=pos(n,p),r=i<34?9+22*R(n+3):1.5+3*R(n+3),tw=Math.pow(.5+.5*Math.sin(TAU*(p*(3+Math.floor(R(n+4)*9))+R(n+5))),2);
  g.globalAlpha=(i<34?.12+.5*tw:.2+.8*tw);g.drawImage(disc(rgb),x-r,y-r,r*2,r*2)}
 g.globalCompositeOperation='source-over';g.globalAlpha=1}
const cornerDust=(n,p)=>{const u=fr(R(n)+p*(n%2?1:2)*.5*2),off=(R(n+1)-.5)*R(n+2)*620;return arc(n%3==0?1:n%2,u,off)};
const sideDust=(n,p)=>{const s=n%2,x=R(n+1)*R(n+2)*430;return[s?W-x:x,fr(R(n)-p*(1+n%2))*(H+80)-40]};
const topDust=(n,p)=>[R(n+1)*W+Math.sin(TAU*(p*2+R(n)))*30,R(n+2)*R(n+6)*380+Math.sin(TAU*(p*3+R(n)))*14];
const lowDust=(n,p)=>[R(n+1)*W+Math.sin(TAU*(p*2+R(n)))*30,H-R(n+2)*R(n+6)*420-10];
function glint(g,x,y,r,a){if(a<.03)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=cl(a);g.translate(x,y);g.fillStyle='#fff3c8';
 for(let i=0;i<2;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(-r,0);g.lineTo(0,-r*.09);g.lineTo(r,0);g.lineTo(0,r*.09);g.fill()}g.beginPath();g.arc(0,0,r*.14,0,TAU);g.fill();g.restore()}
const blink=(p,n,k)=>Math.pow(Math.max(0,Math.sin(TAU*(p*(k||7)+R(n)))),10);
function cord(g,pts,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}

/* ---------- scene parts ---------- */
function flakeCorners(g,p,pal,key){
 for(let i=0;i<120;i++){const side=i%2,u=fr(R(i)+p),big=R(i+1),env=ss(u*6)*ss((1-u)*6),[x,y]=arc(side,u,(R(i+2)-.5)*R(i+3)*520+Math.sin(TAU*(p*2+R(i)))*14);
  const s=(14+58*big*big)*(key?.4+.6*env:1);put(g,'f'+i%3,pal,x,y,s,TAU*p*(i%2?1:-1)*(1+i%2)+R(i+4)*6,1,key?1:env*(.55+.45*big));
  if(!key&&i%9==0)glint(g,x,y,s*1.5,blink(p,i)*env)}}
function garland(g,p,x1,y1,x2,y2,sag,n){const pt=u=>[x1+(x2-x1)*u,y1+(y2-y1)*u+sag*4*u*(1-u)*(1+.05*Math.sin(TAU*(p*3+x1/900)))];return pt}

const S=[];
const add=(name,key,fn)=>S.push([name,key,fn]);
/* ===== dark backgrounds ===== */
add('Golden snowflake corners',0,(g,p)=>{backdrop(g,'#0b1650','#01041a');dust(g,p,100,'255,190,60',cornerDust);flakeCorners(g,p,'gold');dust(g,p,900,'255,214,120',(n,p)=>{const u=fr(R(n)+p);return arc(n%2,u,(R(n+1)-.5)*300)})});
add('Frost flakes drawing themselves',0,(g,p)=>{backdrop(g,'#07414f','#010f17');dust(g,p,200,'120,220,255',cornerDust);
 for(let i=0;i<26;i++){const side=i%2,[x,y]=arc(side,(Math.floor(i/2)+.5)/13,(R(i)-.5)*330),s=46+90*R(i+1),c=fr(p+R(i+2)),grow=ss(c/.45),out=1-ss((c-.8)/.2);
  g.save();g.translate(x,y);g.rotate(TAU*p*(i%2?.5:-.5)*2/6*3+R(i+3));g.globalAlpha=out;g.strokeStyle=i%3?'#bfefff':'#ffe3a0';g.lineCap='round';
  for(let a=0;a<6;a++){g.rotate(TAU/6);const L=s*grow;g.lineWidth=s*.05;g.beginPath();g.moveTo(0,0);g.lineTo(0,-L);g.stroke();g.lineWidth=s*.03;
   for(let b=1;b<5;b++){const at=b*s*.2,l=s*.3*(1-b*.15)*ss((grow-b*.2)*4);if(l>1){g.beginPath();g.moveTo(-l*.8,-at-l*.6);g.lineTo(0,-at);g.lineTo(l*.8,-at-l*.6);g.stroke()}}}
  g.restore();glint(g,x,y,s*.9,Math.max(0,1-Math.abs(c-.47)*9)*.9)}});
add('Hanging baubles on burgundy',0,(g,p)=>{backdrop(g,'#5a0a26','#180108');dust(g,p,300,'255,180,90',topDust);
 const xs=[60,170,300,420,540,1380,1500,1620,1750,1860],L=[520,300,620,210,120,130,230,610,330,500];
 xs.forEach((x,i)=>{const an=Math.sin(TAU*(p*(3+i%3)+R(i)))*.07,s=46+34*R(i+9),bx=x+Math.sin(an)*L[i],by=Math.cos(an)*L[i];cord(g,[[x,-10],[bx,by-s*.9]],3,'#c99a3e');put(g,'bauble',['gold','red','gold','rose'][i%4],bx,by,s,-an);glint(g,bx-s*.3,by-s*.2,s,blink(p,i,6))});
 for(let i=0;i<30;i++){const x=R(i+40)*W,y=fr(R(i+41)+p)*(H+60)-30;put(g,'f'+i%3,'gold',x,y,(8+10*R(i))*ss((Math.abs(x-960)-420)/300),TAU*p*2+i,1,.6)}});
add('New Year ribbon curls',0,(g,p)=>{backdrop(g,'#35105c','#0c0220');dust(g,p,400,'255,200,90',sideDust);
 for(let i=0;i<70;i++){const s=i%2,c=fr(R(i)+p*(1+i%2)),x0=R(i+1)*R(i+2)*480,x=(s?W-x0:x0)+Math.sin(TAU*(p*3+R(i)))*40,y=-160+c*(H+320),len=80+110*R(i+3),pal=['gold','gold','rose','silver'][i%4];
  for(let j=0;j<22;j++){const u=j/22,a=u*11+TAU*p*9+i,w=Math.cos(a),xx=x+Math.sin(a)*19,yy=y+u*len;cord(g,[[xx-w*9,yy],[xx+w*9,yy+5]],6,PAL[pal][w>0?(w>.8?0:1):2])}
  if(i%8==0)glint(g,x,y,30,blink(p,i))}});
add('Crescent and star lanterns',0,(g,p)=>{backdrop(g,'#05514a','#011513');dust(g,p,500,'255,204,100',topDust);
 [[150,330,'moon',100],[340,560,'star8',62],[500,200,'star5',46],[660,110,'star8',30],[1270,120,'star8',30],[1430,240,'star5',48],[1600,590,'star8',66],[1790,360,'moon',92]].forEach(([x,L,sh,s],i)=>{
  const an=Math.sin(TAU*(p*(2+i%3)+i*.17))*.06,bx=x+Math.sin(an)*L,by=Math.cos(an)*L;for(let j=0;j<L-s;j+=18){g.fillStyle='#d9ad4c';circ(g,x+Math.sin(an)*j,Math.cos(an)*j,j%54?2.5:5)}
  put(g,sh,'gold',bx,by,s,-an+(sh=='moon'?-.3:0));cord(g,[[bx,by+s*.95],[bx,by+s*1.7]],3,'#d9ad4c');put(g,'star5','gold',bx,by+s*1.85,s*.2,-an);glint(g,bx+s*.5,by-s*.5,s*.8,blink(p,i,5))});
 for(let i=0;i<44;i++){const s=i%2,x=R(i+60)*430;put(g,'star8','gold',s?W-x:x,H-R(i+61)*R(i+62)*330,6+14*R(i+63),TAU*p+i,1,.25+.75*blink(p,i+7,4))}});
add('Diya flames corner glow',0,(g,p)=>{backdrop(g,'#47104a','#12021a');dust(g,p,600,'255,150,40',(n,p)=>{const s=n%2,x=R(n+1)*R(n+2)*640,y=H-fr(R(n)+p*(1+n%2))*760*(1-x/900);return[s?W-x:x,y]});
 for(const s of [0,1])for(let i=0;i<5;i++){const x0=95+i*165,x=s?W-x0:x0,y=H-70-Math.pow(4-i,1.7)*24,k=1-i*.08,f=1+.09*Math.sin(TAU*(p*31+i+s))+.07*Math.sin(TAU*(p*53+i*3));
  g.globalCompositeOperation='lighter';const r=g.createRadialGradient(x,y-60,0,x,y-60,190*k);r.addColorStop(0,'rgba(255,140,30,.34)');r.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=r;g.fillRect(x-200,y-260,400,400);g.globalCompositeOperation='source-over';
  put(g,'flame','gold',x+Math.sin(TAU*(p*17+i))*3,y-46*k*f,48*k*f,Math.sin(TAU*(p*23+i+s*2))*.07,.7);put(g,'lamp','gold',x,y,76*k)}
 for(const s of [0,1])for(let i=0;i<60;i++){const a=i/60*Math.PI/2,r=330+22*Math.sin(a*16+TAU*p*4);g.fillStyle=i%2?'#ffc457':'#ff5f9e';circ(g,s?W-Math.cos(a)*r:Math.cos(a)*r,Math.sin(a)*r,4+3*blink(p,i,6))}});
add('Lunar New Year coin cascade',0,(g,p)=>{backdrop(g,'#a50c14','#3a0206');dust(g,p,700,'255,205,80',cornerDust);
 for(let i=0;i<110;i++){const side=i%2,u=fr(R(i)+p*(1+(i%3==0))),[x,y]=arc(side,u,(R(i+2)-.5)*R(i+3)*430),s=18+40*R(i+1)*R(i+1),sx=Math.cos(TAU*p*(5+i%5)+i);
  put(g,'coin','gold',x,y,s*ss(u*6)*ss((1-u)*6),R(i)*2+Math.sin(TAU*(p*3+R(i)))*.5,.12+.88*Math.abs(sx));if(i%9==0)glint(g,x,y,s*1.6,Math.pow(Math.abs(sx),12)*.8)}});
add('Rose gold heart stream',0,(g,p)=>{backdrop(g,'#56102f','#170310');dust(g,p,800,'255,150,160',cornerDust);
 for(const side of [0,1])for(let j=0;j<3;j++){const pts=[];for(let i=0;i<=50;i++){const u=i/50;pts.push(arc(side,u,(j-1)*120+Math.sin(u*8-TAU*p*3+j*2)*55))}cord(g,pts,2,'rgba(255,196,180,.45)');
  for(let i=0;i<17;i++){const u=fr(i/17+p+j*.02),[x,y]=arc(side,u,(j-1)*120+Math.sin(u*8-TAU*p*3+j*2)*55),b=1+.12*Math.pow(Math.max(0,Math.sin(TAU*(p*20+i*.1))),6);
   put(g,'heart',j==1?'red':'rose',x,y,(16+26*R(i*7+j+side))*b*ss(u*7)*ss((1-u)*7),Math.sin(TAU*(p*4+i*.2))*.3)}}});
add('Clockwork New Year corners',0,(g,p)=>{backdrop(g,'#0d1f45','#020712');dust(g,p,1000,'255,190,70',(n,p)=>cornerDust(n,p));
 const G=[[1860,70,210,1],[1600,110,100,-2],[1815,360,125,-2],[1470,40,62,3],[1880,560,60,4]];
 for(const side of [0,1])G.forEach(([x,y,s,v],i)=>{const X=side?W-x:x,Y=side?H-y:y;put(g,'gear',i%2?'rose':'gold',X,Y,s,TAU*p*v+i*.3);glint(g,X+s*.5,Y-s*.3,s*.5,blink(p,i+side*9,4))});
 for(const side of [0,1]){g.save();g.translate(side?150:1770,side?930:150);g.strokeStyle='#ffe6a6';g.lineCap='round';g.lineWidth=7;g.beginPath();g.arc(0,0,88,0,TAU);g.fillStyle='#0b1736';g.fill();g.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12;cord(g,[[Math.cos(a)*68,Math.sin(a)*68],[Math.cos(a)*78,Math.sin(a)*78]],5,'#ffe6a6')}
  [[p*12,62,4],[p,42,8]].forEach(([t,l,w])=>{const a=TAU*t-Math.PI/2;cord(g,[[0,0],[Math.cos(a)*l,Math.sin(a)*l]],w,'#fff')});g.restore()}});
add('Golden melody staves',0,(g,p)=>{backdrop(g,'#1d1a66','#050520');dust(g,p,1100,'190,160,255',(n,p)=>[fr(R(n)+p)*W,(n%2?H-60-R(n+1)*R(n+2)*330:60+R(n+1)*R(n+2)*330)]);
 for(const top of [1,0]){const f=(x,l)=>(top?150:905)+l*19+Math.sin(x/250-TAU*p*(top?3:-3))*62+Math.sin(x/610+TAU*p*2)*34;
  for(let l=-2;l<3;l++){const pts=[];for(let x=-20;x<=W+20;x+=30)pts.push([x,f(x,l)]);cord(g,pts,2.5,'rgba(255,214,130,.75)')}
  for(let i=0;i<13;i++){const u=fr(i/13+p*(top?1:-1)),x=u*(W+200)-100,l=Math.floor(R(i+top*40)*5)-2;put(g,'note','gold',x,f(x,l)-24,38+14*R(i+2),Math.sin(TAU*(p*5+i*.3))*.14);glint(g,x,f(x,l),48,blink(p,i+top*20,5))}}});
add('Gilded butterfly corners',0,(g,p)=>{backdrop(g,'#082a4a','#010a16');dust(g,p,1200,'255,200,110',cornerDust);
 for(let i=0;i<30;i++){const side=i%2,u=fr(R(i)+p),w=(R(i+2)-.5)*430,[x,y]=arc(side,u,w+Math.sin(TAU*(p*3+R(i)))*46),s=(24+54*R(i+1)*R(i+1))*ss(u*6)*ss((1-u)*6),
   flap=.18+.82*Math.abs(Math.cos(TAU*p*(24+i%9)+i)),rot=(side?-2.2:.95)+Math.sin(TAU*(p*4+i*.1))*.25,pal=i%5==0?'silver':'gold';
  for(const m of [1,-1])put(g,'wing',pal,x,y,s,rot,m*flap);g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#ffe9ac';g.beginPath();g.ellipse(0,0,s*.04,s*.34,0,0,TAU);g.fill();g.restore();
  for(let t=1;t<7;t++){const q=arc(side,u-t*.008,w+Math.sin(TAU*(p*3+R(i)))*46);g.fillStyle=`rgba(255,215,130,${.5-t*.07})`;circ(g,q[0],q[1],3.5-t*.4)}}});
add('Emerald mandala corners',0,(g,p)=>{backdrop(g,'#0a5436','#02150d');dust(g,p,1300,'255,210,100',(n,p)=>{const s=n%2,a=R(n)*Math.PI/2,r=300+fr(R(n+1)+p)*420;return[s?W-Math.cos(a)*r:Math.cos(a)*r,s?H-Math.sin(a)*r:Math.sin(a)*r]});
 for(const c of [[0,0,1],[W,H,-1],[W,0,.55],[0,H,.55]]){const [cx,cy,k]=c,sc=Math.abs(k)==1?1:.55;
  [[120,12,'leaf',44],[235,20,'star8',34],[350,28,'leaf',54],[470,40,'star5',20],[560,52,'f1',26]].forEach(([r,n,sh,s],ri)=>{const rot=TAU*p*(ri%2?1:-1)*(n/4)/n,br=1+.04*Math.sin(TAU*(p*4-ri*.18));
   for(let i=0;i<n;i++){const a=i*TAU/n+rot,x=cx+Math.cos(a)*r*sc*br,y=cy+Math.sin(a)*r*sc*br;if(x>-60&&x<W+60&&y>-60&&y<H+60)put(g,sh,'gold',x,y,s*sc*(.85+.15*Math.sin(TAU*(p*5+ri*.2))),a+Math.PI/2)}});
  g.strokeStyle='rgba(255,212,120,.6)';g.lineWidth=3;for(const r of [178,292,414,520]){g.beginPath();g.arc(cx,cy,r*sc,0,TAU);g.stroke()}}});
/* ===== green screen (flat key, hard edges, no glow) ===== */
add('Snowflake corners, green screen',1,(g,p)=>{flakeCorners(g,p,'gold',1);for(let i=0;i<120;i++){const u=fr(R(i+500)+p),[x,y]=arc(i%2,u,(R(i+501)-.5)*460);g.fillStyle=PAL.gold[i%2?1:3];circ(g,x,y,(3+7*R(i+502))*ss(u*5)*ss((1-u)*5))}});
add('Bauble garland top border, green screen',1,(g,p)=>{for(let k=0;k<4;k++){const pt=garland(g,p,k*480,10,(k+1)*480,10,150),pts=[];for(let i=0;i<=24;i++)pts.push(pt(i/24));cord(g,pts,14,'#c8901f');
  for(let i=1;i<24;i++){const [x,y]=pt(i/24);put(g,'leaf','gold',x,y,30,(i%2?.9:-.9)+Math.sin(TAU*(p*4+i))*.12)}
  for(let i=1;i<6;i++){const [x,y]=pt(i/6),an=Math.sin(TAU*(p*(4+i%3)+R(k*9+i)))*.13,L=30+70*R(k*7+i),bx=x+Math.sin(an)*L,by=y+Math.cos(an)*L;cord(g,[[x,y],[bx,by]],4,'#c8901f');put(g,'bauble',i%2?'red':'gold',bx,by+40,38+12*R(k+i),-an)}}
 for(let k=0;k<=4;k++)put(g,'star5','gold',Math.min(1880,Math.max(40,k*480)),38,44,Math.sin(TAU*(p*3+k*.2))*.2)});
add('Golden fir frame with fairy lights, green screen',1,(g,p)=>{
 const path=(x1,y1,x2,y2,n,seed)=>{for(let i=0;i<=n;i++){const u=i/n,x=x1+(x2-x1)*u,y=y1+(y2-y1)*u,base=Math.atan2(y2-y1,x2-x1);
   for(let j=0;j<9;j++){const a=base+(j%2?1:-1)*(.45+R(seed+i*11+j)*.8)+Math.sin(TAU*(p*3+i*.3))*.03,L=44+52*R(seed+i*7+j+1);cord(g,[[x,y],[x+Math.cos(a)*L,y+Math.sin(a)*L]],7,['#c8901f','#ffd36a','#a86f18'][j%3])}}};
 path(0,34,W,34,70,1);path(W-34,0,W-34,H,42,900);path(W,H-34,0,H-34,70,1800);path(34,H,34,0,42,2700);
 const P=2*(W+H-152);let n=0;for(let s=0;s<P;s+=118,n++){let x,y,a=W-76,b=H-76;if(s<a){x=38+s;y=38}else if(s<a+b){x=W-38;y=38+s-a}else if(s<2*a+b){x=W-38-(s-a-b);y=H-38}else{x=38;y=H-38-(s-2*a-b)}
  y+=Math.sin(s/90)*22;const on=Math.sin(TAU*(p*14+n/3))>0,c=['#ff2b3a','#ffd23a','#3a8bff','#ff6ad5'][n%4];g.fillStyle=on?c:'#7a5a20';circ(g,x,y,13);if(on){g.fillStyle='#fff';circ(g,x-4,y-4,4.5)}
  if(n%5==0)put(g,'bauble',n%2?'gold':'red',x,y,34,Math.sin(TAU*(p*4+n))*.1)}});
add('Gold and rose balloon columns, green screen',1,(g,p)=>{for(let i=0;i<34;i++){const side=i%2,c=fr(R(i)+p*(1+(i%5==0))),x0=70+R(i+1)*R(i+2)*400,x=(side?W-x0:x0)+Math.sin(TAU*(p*4+R(i)))*24,y=H+200-c*(H+430),s=52+46*R(i+3),an=Math.sin(TAU*(p*5+i*.3))*.1;
  const pts=[];for(let j=0;j<=14;j++)pts.push([x+Math.sin(j*.7-TAU*p*10+i)*8,y+s*.9+j*10]);cord(g,pts,3,'#c8901f');put(g,'balloon',['gold','rose','gold','red','silver'][i%5],x,y,s,an)}});
add('Corner confetti bursts, green screen',1,(g,p)=>{for(let i=0;i<300;i++){const side=i%2,c=fr(p*4+side*.5+R(i)*.06),t=c*2.2,a=-1.57+(side?-1:1)*(.18+R(i+1)*.62),v=700+950*R(i+2),
   drag=(1-Math.exp(-1.7*t))/1.7,x=(side?W+10:-10)+Math.cos(a)*v*drag,y=H+10+Math.sin(a)*v*drag*1.25+270*t*t,flip=Math.cos(TAU*p*(30+i%20)+i),pal=['gold','gold','red','silver','rose','blue'][i%6];
  if(y>H+40||c>.9)continue;const s=9+9*R(i+3);if(i%11==0)put(g,'star5',pal,x,y,s*2.2,t*3+i,.2+.8*Math.abs(flip));else{g.save();g.translate(x,y);g.rotate(t*4*(i%2?1:-1)+i);g.fillStyle=PAL[pal][flip>0?1:2];g.fillRect(-s,-s*.55*flip,s*2,s*1.1*flip||1);g.restore()}}});
add('Ribbon bow lower third, green screen',1,(g,p)=>{const open=ss((p-.04)/.2)-ss((p-.82)/.14),Y=850,X0=210,X1=210+1500*open;
 if(open>.002){const band=(off,h,c)=>{g.fillStyle=c;g.beginPath();for(let x=X0;x<=X1;x+=10)g.lineTo(x,Y+off+Math.sin(x/180-TAU*p*6)*10*((x-X0)/1500));for(let x=X1;x>=X0;x-=10)g.lineTo(x,Y+off+h+Math.sin(x/180-TAU*p*6)*10*((x-X0)/1500));g.fill()};
  band(-66,132,'#c01328');band(-52,10,'#ffd36a');band(42,10,'#ffd36a');
  const ye=Y+Math.sin(X1/180-TAU*p*6)*10*((X1-X0)/1500);g.fillStyle='#c01328';poly(g,[[X1-2,ye-66],[X1+100,ye-66],[X1+48,ye],[X1+100,ye+66],[X1-2,ye+66]]);g.fill()}
 const k=ss(p/.07)*(1-ss((p-.95)/.05)),br=1+.05*Math.sin(TAU*p*8);
 for(const s of [-1,1]){g.save();g.translate(X0,Y);g.scale(k*br,k*br);g.fillStyle='#d9a12c';poly(g,[[0,0],[s*70,150],[s*40,135],[s*18,170],[-s*10,20]]);g.fill();
  g.fillStyle=grad(g,'gold');g.beginPath();g.moveTo(0,0);g.bezierCurveTo(s*60,-150,s*220,-110,s*170,-20);g.bezierCurveTo(s*150,40,s*60,40,0,0);g.fill();g.fillStyle='#8a5a10';g.beginPath();g.ellipse(s*100,-42,44,22,-s*.35,0,TAU);g.fill();g.restore()}
 g.fillStyle='#f5c451';circ(g,X0,Y,38*k);
 for(let i=0;i<10;i++){const u=fr(i/10+p*2);put(g,'star5','gold',X0+u*1500*open,Y-105-24*Math.sin(TAU*(p*4+i*.2)),20*Math.sin(u*Math.PI)*open,TAU*p*3+i)}});
add('Bouncing gift parade, green screen',1,(g,p)=>{for(let i=0;i<14;i++){const u=fr(i/14+p),x=u*(W+420)-210,h=Math.abs(Math.sin(Math.PI*(p*24+i*.5))),sq=1-.14*Math.pow(1-h,4),s=62+34*R(i),pal=['red','gold','blue','rose','silver'][i%5];
  g.save();g.translate(x,H-26-h*90*(.5+R(i+1)));g.rotate((h-.5)*.12*(i%2?1:-1));g.scale(2-sq,sq);put(g,'gift',pal,0,-s*.86,s);g.restore()}
 for(let i=0;i<40;i++){const u=fr(R(i+9)+p*2);put(g,'star5','gold',fr(i/40+p)*W,H-250-150*R(i+10)-Math.sin(u*TAU)*30,(7+12*R(i+11))*Math.sin(u*Math.PI),TAU*p*3+i)}});
add('Snowbank and falling snow, green screen',1,(g,p)=>{
 for(let i=0;i<240;i++){const x=R(i)*W+Math.sin(TAU*(p*(2+i%3)+R(i+1)))*34,y=fr(R(i+2)+p*(1+i%3))*(H+60)-30,s=4+8*R(i+3);if(i%8==0)put(g,'f'+i%3,'white',x,y,s*3.4,TAU*p*2+i);else{g.fillStyle='#fff';circ(g,x,y,s*.7)}}
 [['#c4d6f2',890,46,0],['#e4eefc',950,38,2],['#ffffff',1010,28,4]].forEach(([c,Y,A,o])=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,Y+Math.sin(x/210+o)*A+Math.sin(x/83+o*2)*A*.35);g.lineTo(W,H);g.fill()});
 for(let i=0;i<26;i++){const x=R(i+700)*W;g.fillStyle='#8fb4e8';const b=blink(p,i+3,9);if(b>.2){const y=990+R(i+701)*70,r=16*b;poly(g,[[x-r,y],[x,y-r*.22],[x+r,y],[x,y+r*.22]]);g.fill();poly(g,[[x,y-r],[x+r*.22,y],[x,y+r],[x-r*.22,y]]);g.fill()}}});
Object.assign(PAL,{orange:['#ffe0a0','#ff9a1f','#c44d00','#ffbe4d'],pink:['#fff0f5','#ffb3cc','#e0608f','#ffd0e0'],purple:['#e8d0ff','#9b5de5','#4a1d8a','#c39bff'],brown:['#c98d5a','#8a4f2a','#4e2812','#a86b3c'],black:['#4a3a5c','#1e1230','#0a0512','#33244a']});
const ell=(q,x,y,a,b,r)=>{q.beginPath();q.ellipse(x,y,a,b,r||0,0,TAU);q.fill()};
Object.assign(SHAPE,{
 petal:q=>{q.beginPath();q.moveTo(0,110);q.bezierCurveTo(-110,30,-90,-110,-12,-92);q.lineTo(0,-70);q.lineTo(12,-92);q.bezierCurveTo(90,-110,110,30,0,110);q.fill()},
 blossom:q=>{for(let i=0;i<5;i++){q.save();q.rotate(i*TAU/5);ell(q,0,-58,44,58);q.restore()}q.fillStyle='#ffd36a';circ(q,0,0,26);q.fillStyle='#b9791c';for(let i=0;i<8;i++)circ(q,Math.cos(i*TAU/8)*40,Math.sin(i*TAU/8)*40,6)},
 marigold:(q,pal)=>{for(let k=0;k<4;k++){const r=112-k*24;q.fillStyle=PAL[pal][[2,1,3,1][k]];for(let i=0;i<16;i++){const a=i*TAU/16+k*.2;circ(q,Math.cos(a)*(r-20),Math.sin(a)*(r-20),22)}}circ(q,0,0,26)},
 maple:q=>{poly(q,[[0,-118],[20,-66],[52,-80],[42,-28],[104,-54],[88,-14],[118,0],[62,38],[72,64],[14,52],[8,70],[-8,70],[-14,52],[-72,64],[-62,38],[-118,0],[-88,-14],[-104,-54],[-42,-28],[-52,-80],[-20,-66]]);q.fill();seg(q,0,40,0,118,10)},
 egg:(q,pal)=>{q.beginPath();q.moveTo(0,-112);q.bezierCurveTo(60,-112,96,0,92,30);q.bezierCurveTo(86,140,-86,140,-92,30);q.bezierCurveTo(-96,0,-60,-112,0,-112);q.fill();q.save();q.clip();q.fillStyle='#fff';for(const y of [-30,50]){q.beginPath();for(let x=-100;x<=100;x+=25)q.lineTo(x,y+((x/25)%2?14:-14));q.lineWidth=12;q.strokeStyle='#fff';q.stroke()}for(let i=-3;i<4;i++)circ(q,i*30,10,9);q.restore()},
 pumpkin:q=>{for(const [x,a] of [[-52,52],[52,52],[-24,56],[24,56],[0,52]]){ell(q,x,16,a,84);q.beginPath();q.ellipse(x,16,a,84,0,0,TAU);q.strokeStyle='#a83c00';q.lineWidth=4;q.stroke()}q.fillStyle='#4a2a10';q.fillRect(-12,-100,24,36);
   q.fillStyle='#fff2a0';poly(q,[[-58,0],[-20,0],[-39,-34]]);q.fill();poly(q,[[58,0],[20,0],[39,-34]]);q.fill();poly(q,[[-60,36],[-30,52],[-12,38],[6,56],[28,40],[60,34],[30,76],[-28,78]]);q.fill()},
 bat:q=>{q.beginPath();q.moveTo(0,-30);q.lineTo(14,-52);q.lineTo(22,-24);q.quadraticCurveTo(70,-70,124,-30);q.quadraticCurveTo(96,-22,92,14);q.quadraticCurveTo(66,-4,52,30);q.quadraticCurveTo(32,8,0,42);q.quadraticCurveTo(-32,8,-52,30);q.quadraticCurveTo(-66,-4,-92,14);q.quadraticCurveTo(-96,-22,-124,-30);q.quadraticCurveTo(-70,-70,-22,-24);q.lineTo(-14,-52);q.fill();q.fillStyle='#ffb020';circ(q,-10,-16,5);circ(q,10,-16,5)},
 cap:q=>{poly(q,[[0,-70],[118,-22],[0,26],[-118,-22]]);q.fill();q.beginPath();q.moveTo(-64,4);q.lineTo(-64,56);q.quadraticCurveTo(0,100,64,56);q.lineTo(64,4);q.lineTo(0,30);q.fill();q.strokeStyle='#ffd36a';seg(q,0,-22,96,-10,8);seg(q,96,-10,100,62,8);q.fillStyle='#ffd36a';ell(q,100,78,14,26)},
 tag:q=>{poly(q,[[-70,-66],[0,-116],[70,-66],[70,112],[-70,112]]);q.fill();q.globalCompositeOperation='destination-out';circ(q,0,-72,13);q.globalCompositeOperation='source-over';q.strokeStyle='#fff3c0';q.lineWidth=8;q.strokeRect(-52,-38,104,130);q.fillStyle='#fff3c0';poly(q,[...Array(10)].map((_,i)=>{const r=i%2?17:42,a=i*Math.PI/5;return[Math.sin(a)*r,26-Math.cos(a)*r]}));q.fill()},
 cane:q=>{const path=()=>{q.beginPath();q.moveTo(30,110);q.lineTo(30,-52);q.arc(-14,-52,44,0,Math.PI,true);q.lineTo(-58,-20)};q.lineWidth=36;q.strokeStyle='#fff';path();q.stroke();q.setLineDash([22,24]);q.strokeStyle='#e3202f';path();q.stroke();q.setLineDash([])},
 mint:q=>{q.fillStyle='#fff';circ(q,0,0,112);q.fillStyle='#e3202f';for(let i=0;i<8;i++){q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(70,-30,Math.cos(i*TAU/8)*104,Math.sin(i*TAU/8)*104);q.arc(0,0,104,i*TAU/8,i*TAU/8+.4);q.quadraticCurveTo(50,20,0,0);q.fill()}}
});
const fade=u=>ss(u*6)*ss((1-u)*6);
const CORN=[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]];
const bez=(a,b,c,u)=>[(1-u)*(1-u)*a[0]+2*u*(1-u)*b[0]+u*u*c[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*b[1]+u*u*c[1]];
/* ===== more dark ===== */
add('Peacock plume corner fans',0,(g,p)=>{backdrop(g,'#0a3550','#020d18');dust(g,p,1500,'80,220,200',cornerDust);
 for(const [cx,cy,sx,sy] of [[0,H,1,-1],[W,0,-1,1]]){const open=.75+.25*Math.sin(TAU*p*2);for(let i=0;i<13;i++){const a=Math.PI/4+(i-6)*.125*open+Math.sin(TAU*(p*4+i*.13))*.02,L=430+110*(i%2),dx=Math.cos(a)*sx,dy=Math.sin(a)*sy,an=Math.atan2(dy,dx);
   cord(g,[[cx,cy],[cx+dx*L,cy+dy*L]],4,'#d9a63c');for(let j=3;j<22;j++){const u=j/24,x=cx+dx*L*u,y=cy+dy*L*u;for(const m of [-1,1])cord(g,[[x,y],[x+Math.cos(an+m*.75)*(10+16*u),y+Math.sin(an+m*.75)*(10+16*u)]],2.5,j%3?'#1fa890':'#d9a63c')}
   g.save();g.translate(cx+dx*L,cy+dy*L);g.rotate(an);[['#d9a63c',62,44],['#12806f',48,34],['#2f6fe0',30,23],['#08124a',15,13]].forEach(([c,a2,b],k)=>{g.fillStyle=c;ell(g,k*4,0,a2,b)});g.restore();glint(g,cx+dx*L,cy+dy*L,44,blink(p,i+sx*20,5))}}});
add('Growing gold vine corners',0,(g,p)=>{backdrop(g,'#123f2a','#03130b');dust(g,p,1600,'255,210,110',cornerDust);
 const grow=ss(p/.38)-ss((p-.78)/.21);
 CORN.forEach(([cx,cy,sx,sy],c)=>{for(const [b,m,e,ph] of [[[0,30],[330,190],[760,40],0],[[30,0],[190,300],[40,600],.4]]){const pt=u=>{const q=bez(b,m,e,u),w=Math.sin(u*9+c+ph+TAU*p*2)*16*u;return[cx+sx*(q[0]+w*.4),cy+sy*(q[1]+w)]},pts=[];
   for(let i=0;i<=40;i++)pts.push(pt(i/40*grow));if(grow>.01)cord(g,pts,6,'#d9a63c');
   for(let i=1;i<14;i++){const u=i/14,k=ss((grow-u)*7);if(k<=0)continue;const [x,y]=pt(u);put(g,'leaf','gold',x+sx*(i%2?18:-6),y+sy*(i%2?-6:18),(38-u*14)*k,Math.atan2(sy,sx)+(i%2?.3:2.4));
    if(i%4==1){put(g,'blossom','white',x,y,40*k*(1-u*.4),TAU*p+i);glint(g,x,y,40*k,blink(p,i+c,6))}}}})});
add('Unfolding paper fan corners',0,(g,p)=>{backdrop(g,'#8c0f2a','#2c030c');dust(g,p,1700,'255,190,90',cornerDust);
 [[0,H,-Math.PI/2,520,0],[W,H,Math.PI,520,.25],[0,0,0,370,.5],[W,0,Math.PI/2,370,.75]].forEach(([cx,cy,a0,r,ph],c)=>{const o=.55+.45*(.5-.5*Math.cos(TAU*(p*2+ph*.4))),n=14,span=Math.PI/2*o;
  for(let i=0;i<n;i++){const a=a0+i*span/n,b=a0+(i+1)*span/n;g.fillStyle=i%2?'#f0b840':'#d9932a';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a,b);g.fill();
   g.strokeStyle='#a3122c';g.lineWidth=r*.09;g.beginPath();g.arc(cx,cy,r*.82,a,b);g.stroke();g.strokeStyle='#fff0b8';g.lineWidth=5;g.beginPath();g.arc(cx,cy,r*.66,a,b);g.stroke();cord(g,[[cx,cy],[cx+Math.cos(a)*r,cy+Math.sin(a)*r]],3,'#7a4a10')}
  g.fillStyle='#ffd36a';circ(g,cx,cy,r*.13);glint(g,cx+Math.cos(a0+span)*r,cy+Math.sin(a0+span)*r,50,blink(p,c,8))})});
add('Marigold toran strings',0,(g,p)=>{backdrop(g,'#5c1230','#1c030e');dust(g,p,1800,'255,160,40',topDust);
 for(let k=0;k<5;k++){const x1=k*384,x2=x1+384,pt=u=>[x1+384*u,14+120*4*u*(1-u)*(1+.06*Math.sin(TAU*(p*3+k*.2)))];for(let i=0;i<=15;i++){const [x,y]=pt(i/15);put(g,'marigold',i%2?'orange':'gold',x,y,31,i+TAU*p*(i%2?1:-1))}}
 for(let k=0;k<=5;k++){const x=Math.min(1884,Math.max(36,k*384)),n=k==0||k==5?15:k==2||k==3?3:6,sw=Math.sin(TAU*(p*3+k*.23))*n*3;
  for(let i=0;i<n;i++)put(g,'marigold',i%2?'gold':'orange',x+sw*Math.pow(i/n,2),40+i*48,27,i);const ex=x+sw,ey=40+n*48;put(g,'leaf','gold',ex,ey+20,34,sw*.004);glint(g,ex,ey,46,blink(p,k,7))}});
add('Golden koi corner ponds',0,(g,p)=>{backdrop(g,'#08305e','#010b1c');dust(g,p,1900,'120,200,255',cornerDust);
 [[230,860,1],[1690,220,-1]].forEach(([cx,cy,d],c)=>{for(let k=0;k<5;k++){const c2=fr(p*3+k/5);g.strokeStyle=`rgba(150,210,255,${.35*(1-c2)})`;g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,60+c2*460,40+c2*300,0,0,TAU);g.stroke()}
  for(let k=0;k<3;k++){const head=TAU*(p*d*1+k/3)+c,rx=300-k*45,ry=200-k*30,at=i=>{const a=head-d*i*.052,w=Math.sin(i*.55-TAU*p*16+k)*i*1.5;return[cx+Math.cos(a)*(rx+w),cy+Math.sin(a)*(ry+w)]};
   for(let i=20;i>=0;i--){const [x,y]=at(i),r=i<4?18+i*3:30*(1-i/25);g.fillStyle=['#ffc23a','#fff1d0','#ff7a2a'][(k+(i>5&&i<11?1:0))%3];circ(g,x,y,r)}
   const t=at(23),t0=at(20);g.fillStyle='rgba(255,200,90,.75)';poly(g,[t0,[t[0]+18,t[1]-26],at(27),[t[0]-18,t[1]+26]]);g.fill();
   const f=at(5),a=head-d*.26;for(const m of [-1,1]){g.fillStyle='rgba(255,220,130,.7)';ell(g,f[0]+Math.cos(a)*m*34,f[1]+Math.sin(a)*m*34,24,10,a+m*.5)}
   const h=at(0);g.fillStyle='#1a0a00';circ(g,h[0]+Math.cos(head)*9,h[1]+Math.sin(head)*9,4);circ(g,h[0]-Math.cos(head)*9,h[1]-Math.sin(head)*9,4);glint(g,h[0],h[1],40,blink(p,k+c*9,5))}})});
add('Art deco sunburst corners',0,(g,p)=>{backdrop(g,'#14224a','#03060f');dust(g,p,2000,'255,200,90',cornerDust);
 for(const [cx,cy,a0] of [[0,H,-Math.PI/2],[W,0,Math.PI/2],[0,0,0],[W,H,Math.PI]]){const k=(cx==0)==(cy==H)?1:.55;
  for(let i=0;i<=12;i++){const a=a0+i*Math.PI/24,L=k*(520+170*(i%2)+90*Math.sin(TAU*(p*4-i/12))),dx=Math.cos(a),dy=Math.sin(a);cord(g,[[cx+dx*150*k,cy+dy*150*k],[cx+dx*L,cy+dy*L]],i%2?9:4,'#e2ae4a');g.fillStyle='#ffe29a';circ(g,cx+dx*(L+22),cy+dy*(L+22),i%2?10:6);glint(g,cx+dx*(L+22),cy+dy*(L+22),42,blink(p,i+cx+cy,6))}
  [150,118,86].forEach((r,i)=>{g.strokeStyle=i%2?'#fff0bd':'#d99f35';g.lineWidth=12;g.beginPath();g.arc(cx,cy,r*k,0,TAU);g.stroke()});
  const c=fr(p*5);g.strokeStyle=`rgba(255,230,160,${1-c})`;g.lineWidth=4;g.beginPath();g.arc(cx,cy,k*(160+c*520),a0,a0+Math.PI/2);g.stroke()}});
add('Origami crane flight',0,(g,p)=>{backdrop(g,'#3d1556','#0f0319');dust(g,p,2100,'255,180,200',cornerDust);
 for(let i=0;i<20;i++){const side=i%2,u=fr(R(i)+p),[x,y]=arc(side,u,(R(i+2)-.5)*420),s=(34+50*R(i+1))*fade(u),f=Math.sin(TAU*p*(30+i%8)+i),pal=['gold','rose','gold','silver'][i%4];
  g.save();g.translate(x,y);g.rotate(side?.5:.6);g.scale(side?-s/100:s/100,s/100);const tri=(c,pts)=>{g.fillStyle=PAL[pal][c];poly(g,pts);g.fill()};
  tri(2,[[-10,0],[40,0],[20,-120*f-20]]);tri(1,[[-60,10],[50,10],[0,45]]);tri(3,[[-60,10],[-140,-50],[-30,14]]);tri(1,[[40,10],[120,-60],[60,14]]);tri(0,[[120,-60],[150,-48],[108,-44]]);tri(0,[[-28,6],[38,8],[-20,-130*f-6]]);g.restore();
  if(i%4==0)glint(g,x,y,s,blink(p,i))}});
add('Swirling rose petals',0,(g,p)=>{backdrop(g,'#6a0a3c','#1c0210');dust(g,p,2200,'255,170,180',cornerDust);
 for(const side of [0,1]){const cx=side?1700:220,cy=side?190:890;for(let i=0;i<80;i++){const k=R(i+side*99),a=k*TAU+TAU*p*(1+i%3),r=60+430*R(i+side*99+1)+40*Math.sin(TAU*(p*2+k)),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.7;
   put(g,'petal',['red','pink','rose','red'][i%4],x,y,13+30*R(i+3),a+TAU*p*3,Math.sin(TAU*p*(5+i%6)+i)*.85+.15*(i%2?1:-1),1-ss((r-380)/110))}
  put(g,'blossom','pink',cx,cy,90,TAU*p);put(g,'blossom','gold',cx+(side?-95:95),cy+(side?20:-20),48,-TAU*p);glint(g,cx,cy,120,blink(p,side,5))}});
add('Candy cane and peppermint corners',0,(g,p)=>{backdrop(g,'#0f5a63','#03191d');dust(g,p,2300,'200,255,255',cornerDust);
 for(let i=0;i<46;i++){const side=i%2,u=fr(R(i)+p),[x,y]=arc(side,u,(R(i+2)-.5)*430),s=(34+52*R(i+1))*fade(u);put(g,i%3?'mint':'cane','white',x,y,s,i%3?TAU*p*(3+i%3)*(i%2?1:-1):R(i+4)*6+Math.sin(TAU*(p*4+R(i)))*.6);if(i%7==0)glint(g,x,y,s*1.4,blink(p,i))}});
add('Graduation cap toss',0,(g,p)=>{backdrop(g,'#12338f','#030a2a');dust(g,p,2400,'255,205,90',sideDust);
 for(let i=0;i<22;i++){const side=i%2,c=fr(p*3+R(i)),x0=60+R(i+1)*430+c*150,x=side?W-x0:x0,y=H+150-Math.sin(c*Math.PI)*(560+520*R(i+2));put(g,'cap','black',x,y,56+34*R(i+3),(side?-1:1)*(c*5-2.5))}
 for(let i=0;i<130;i++){const side=i%2,x0=R(i+50)*R(i+51)*520,y=fr(R(i+52)+p*(1+i%2))*(H+40)-20;g.save();g.translate(side?W-x0:x0,y);g.rotate(TAU*p*3+i);g.fillStyle=PAL.gold[i%4];g.fillRect(-9,-5*Math.cos(TAU*p*14+i),18,10*Math.cos(TAU*p*14+i));g.restore()}});
add('Spring egg meadow corners',0,(g,p)=>{backdrop(g,'#7b63c9','#2b1c5c');dust(g,p,2500,'255,230,255',lowDust);
 for(const side of [0,1]){for(let i=0;i<11;i++){const x0=40+i*66+R(i+side*31)*30,s=(84-i*5),hop=Math.pow(Math.max(0,Math.sin(TAU*(p*8+i*.13+side*.5))),2)*34;put(g,'egg',['pink','gold','blue','orange','silver'][(i+side*2)%5],side?W-x0:x0,H-s*.8-hop-Math.max(0,4-i)*18,s,Math.sin(TAU*(p*6+i*.2))*.14)}
   for(let i=0;i<12;i++){const x0=R(i+side*70)*520,y=R(i+side*71)*330*(1-x0/650)+20;put(g,'blossom',['white','pink'][i%2],side?W-x0:x0,y,16+30*R(i+72),TAU*p*(i%2?1:-1)+i,1)}}
 for(let i=0;i<24;i++){const u=fr(R(i+80)+p),[x,y]=arc(i%2,u,(R(i+81)-.5)*300);put(g,'petal','pink',x,y,14*fade(u),TAU*p*3+i,Math.cos(TAU*p*7+i))}});
add('Pumpkin lanterns and bats',0,(g,p)=>{backdrop(g,'#3a1266','#0c0218');dust(g,p,2600,'255,130,20',lowDust);
 for(const side of [0,1])for(let i=0;i<5;i++){const x0=[120,300,190,470,610][i],x=side?W-x0:x0,s=[150,105,70,80,56][i],y=H-s*.85-(i==2?170:0)+Math.sin(TAU*(p*4+i*.2+side*.5))*7,f=.8+.2*Math.sin(TAU*(p*37+i+side*3));
  g.globalCompositeOperation='lighter';g.globalAlpha=.3*f;g.drawImage(disc('255,120,0'),x-s*2,y-s*2,s*4,s*4);g.globalAlpha=1;g.globalCompositeOperation='source-over';put(g,'pumpkin','orange',x,y,s,Math.sin(TAU*(p*3+i))*.04)}
 for(let i=0;i<26;i++){const side=i%2,u=fr(R(i)+p*(1+i%2)),[x,y]=arc(side,u,(R(i+2)-.5)*400+Math.sin(TAU*(p*5+i*.1))*40);put(g,'bat','black',x,y,(34+50*R(i+1))*fade(u),Math.sin(TAU*(p*6+i*.3))*.2,.45+.55*Math.abs(Math.cos(TAU*p*(36+i%9)+i)))}
 g.fillStyle='#ffdf8a';circ(g,150,160,80);g.fillStyle='#3a1266';circ(g,188,138,70)});
/* ===== more green screen ===== */
add('Red paper lantern strings, green screen',1,(g,p)=>{
 [[90,4],[250,3],[405,2],[1515,2],[1670,3],[1830,4]].forEach(([x,n],c)=>{const an=Math.sin(TAU*(p*(3+c%2)+c*.19))*.06,at=d=>[x+Math.sin(an)*d,Math.cos(an)*d];cord(g,[[x,-10],at(n*165+40)],5,'#c8901f');
  for(let i=0;i<n;i++){const [X,Y]=at(110+i*165),s=i==n-1?74:62;g.save();g.translate(X,Y);g.rotate(-an);g.fillStyle='#d3152b';ell(g,0,0,s,s*.82);g.strokeStyle='#ff8f6a';g.lineWidth=3;for(const k of [.72,.4]){g.beginPath();g.ellipse(0,0,s*k,s*.82,0,0,TAU);g.stroke()}
   g.fillStyle='#f0b840';g.fillRect(-s*.45,-s*.95,s*.9,s*.2);g.fillRect(-s*.45,s*.75,s*.9,s*.2);g.fillStyle='#ffd36a';circ(g,0,0,s*.17);if(i==n-1)for(let t=-3;t<=3;t++)cord(g,[[t*6,s*.95],[t*9+Math.sin(TAU*(p*7+c+t*.1))*10,s*.95+62]],4,'#f0b840');g.restore()}})});
add('Autumn leaf whirl corners, green screen',1,(g,p)=>{
 for(const side of [0,1]){const cx=side?1760:160,cy=side?130:950;for(let i=0;i<70;i++){const k=R(i+side*199),a=k*TAU+TAU*p*(1+i%2),r=50+420*R(i+side*199+1);put(g,'maple',['orange','red','gold','brown'][i%4],cx+Math.cos(a)*r,cy+Math.sin(a)*r*.62,(22+44*R(i+3))*(1-.5*r/470),a+TAU*p*2,.3+.7*Math.abs(Math.cos(TAU*p*(3+i%4)+i)))}}
 for(let i=0;i<22;i++){const u=fr(R(i+7)+p),[x,y]=arc(i%2,u,(R(i+8)-.5)*240);put(g,'maple',['orange','red','gold'][i%3],x,y,34*fade(u),TAU*p*4+i,Math.cos(TAU*p*6+i))}});
add('Golden laurel awards frame, green screen',1,(g,p)=>{const grow=ss(p/.3)-ss((p-.84)/.15);
 for(const s of [-1,1]){const pt=u=>{const a=Math.PI/2+u*2.35;return[960-s*Math.cos(a)*700,510+Math.sin(a)*440]},pts=[];for(let i=0;i<=50;i++)pts.push(pt(i/50*grow));if(grow>.01)cord(g,pts,9,'#c8901f');
  for(let i=1;i<=22;i++){const u=i/23,k=ss((grow-u)*8);if(k<=0)continue;const [x,y]=pt(u),q=pt(u+.01),an=Math.atan2(q[1]-y,q[0]-x)+Math.PI/2;for(const m of [-1,1]){const t=an+m*.65+Math.sin(TAU*(p*5+i*.13))*.07;put(g,'leaf','gold',x+Math.sin(t)*40*k,y-Math.cos(t)*40*k,(52-u*20)*k,t)}}}
 for(let i=0;i<5;i++){const k=ss((p-.28-i*.035)/.05)*(1-ss((p-.86)/.1)),b=k*(1+.25*Math.sin(Math.PI*cl((p-.28-i*.035)/.12)));put(g,'star5','gold',960+(i-2)*130,942-(2-Math.abs(i-2))*14,(62-Math.abs(i-2)*9)*b,Math.sin(TAU*(p*4+i*.2))*.12)}});
add('Candle lower border, green screen',1,(g,p)=>{
 for(let i=0;i<15;i++){const x=80+i*126,h=90+170*R(i+3),w=30+10*R(i+4),top=H-60-h,c=['#e9dcc0','#c01830','#f0b840'][i%3],f=1+.1*Math.sin(TAU*(p*29+i*.37))+.07*Math.sin(TAU*(p*47+i*.71));
  g.fillStyle=c;g.fillRect(x-w,top,w*2,h);ell(g,x,top,w,11);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+w*.35,top,w*.65,h);g.fillStyle=c;ell(g,x-w*.6,top+22,8,24+10*R(i));cord(g,[[x,top],[x,top-18]],4,'#3a2410');put(g,'flame','gold',x,top-18-38*f,44*f,Math.sin(TAU*(p*19+i))*.08,.7)}
 for(let i=0;i<34;i++){const x=i*59;put(g,i%2?'bauble':'star5',i%4?'gold':'red',x,H-36,34+10*R(i),Math.sin(TAU*(p*3+i*.2))*.15)}});
add('Cherry blossom branches, green screen',1,(g,p)=>{
 for(const s of [0,1]){const P=(x,y)=>s?[W-x,H*.0+y]:[x,y],sw=Math.sin(TAU*(p*3+s*.3))*14;
  [[[-20,40],[380,190],[760,90+sw],22],[[180,110],[260,330],[520,410+sw],13],[[390,140],[560,40],[640,-10+sw],9],[[-20,240],[150,330],[210,620+sw],14]].forEach(([a,b,c,w],k)=>{const pts=[];for(let i=0;i<=24;i++){const q=bez(a,b,c,i/24);pts.push(P(q[0],q[1]))}cord(g,pts,w,'#5a2c18');
   for(let i=3;i<=24;i+=2){const q=bez(a,b,c,i/24),o=R(k*40+i+s),xy=P(q[0]+(o-.5)*56,q[1]+(R(k*41+i)-.5)*56);put(g,'blossom',o>.5?'pink':'white',xy[0],xy[1],24+24*o,o*6+Math.sin(TAU*(p*4+o))*.2)}})}
 for(let i=0;i<60;i++){const x=R(i)*W*.42,c=fr(R(i+1)+p*(1+i%2)),side=i%2,X=x+c*220+Math.sin(TAU*(p*4+R(i)))*40;put(g,'petal','pink',side?W-X:X,c*(H+60)-30,13+10*R(i+2),TAU*p*3+i,Math.cos(TAU*p*7+i))}});
add('Party horns and streamers, green screen',1,(g,p)=>{
 [[0,330,.25],[0,700,-.2],[0,1010,-.75],[W,330,Math.PI-.25],[W,700,Math.PI+.2],[W,1010,Math.PI+.75]].forEach(([x,y,a],i)=>{const c=fr(p*8+i*.17),o=c<.6?Math.sin(c/.6*Math.PI):0,dir=Math.cos(a)>0?1:-1;
  g.save();g.translate(x,y);g.rotate(a);const col=['#e3202f','#3d7bf0','#f5c451'][i%3];g.fillStyle=col;poly(g,[[-10,-44],[170,-14],[170,14],[-10,44]]);g.fill();g.fillStyle='#fff';for(let k=0;k<3;k++)poly(g,[[20+k*50,-38+k*9],[40+k*50,-34+k*9],[30+k*50,34-k*9],[10+k*50,38-k*9]]),g.fill();
  const L=60+330*o,pts=[];for(let j=0;j<=40;j++){const u=j/40,curl=(1-o)*u*u*9;pts.push([170+u*L*Math.cos(curl*.5),Math.sin(curl)*60*u])}cord(g,pts,26,['#ffd23a','#ff6ad5','#e3202f'][i%3]);cord(g,pts,7,'#fff');
  if(o>.5)for(let k=0;k<14;k++){const d=(c-.15)*520,an=(R(i*20+k)-.5)*1.5;g.fillStyle=PAL[['gold','red','blue','pink'][k%4]][1];g.save();g.translate(170+Math.cos(an)*(d+L*.7),Math.sin(an)*d*1.3);g.rotate(k+d*.02);g.fillRect(-9,-5,18,10);g.restore()}g.restore()})});
add('Swinging sale tags, green screen',1,(g,p)=>{
 for(let i=0;i<14;i++){const x=70+i*137,edge=Math.abs(i-6.5)/6.5,L=60+260*edge*edge+70*(i%2),an=Math.sin(TAU*(p*(4+i%3)+R(i)))*.14,s=58+16*R(i+2),bx=x+Math.sin(an)*L,by=Math.cos(an)*L;cord(g,[[x,-10],[bx,by]],4,'#c8901f');
  g.save();g.translate(bx,by);g.rotate(-an);put(g,'tag',['red','gold','red','black'][i%4],0,s*.66,s,0,.78+.22*Math.cos(TAU*(p*5+i*.2)));g.restore()}
 for(let i=0;i<60;i++){const side=i%2,x0=R(i+9)*R(i+10)*360,y=fr(R(i+11)+p)*(H+40)-20;put(g,'star5',i%3?'gold':'red',side?W-x0:x0,y,8+14*R(i+12),TAU*p*3+i,Math.cos(TAU*p*8+i))}});
add('Spinning pinwheel border, green screen',1,(g,p)=>{
 for(let i=0;i<13;i++){const x=80+i*147,r=70+40*R(i),y=H-130-150*R(i+1)-(i%2)*40,rot=TAU*p*(5+i%4)*(i%2?1:-1),sw=Math.sin(TAU*(p*3+i*.15))*10;cord(g,[[x,H+10],[x+sw,y]],9,'#c8901f');
  g.save();g.translate(x+sw,y);g.rotate(rot);for(let k=0;k<6;k++){g.rotate(TAU/6);const pal=['red','gold','blue','pink','orange','purple'][(k%2?i:i+2)%6];g.fillStyle=PAL[pal][1];poly(g,[[0,0],[r,0],[r*.55,r*.55]]);g.fill();g.fillStyle=PAL[pal][2];poly(g,[[0,0],[r*.55,r*.55],[r*.2,r*.42]]);g.fill()}g.fillStyle='#fff';circ(g,0,0,11);g.restore()}
 for(let i=0;i<30;i++){const u=fr(R(i+5)+p*2);put(g,'star5','gold',fr(i/30+p)*W,H-340-150*R(i+6),15*Math.sin(u*Math.PI),TAU*p*4+i)}});

function render(g,i,p){g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=S[i][1]?'#00ff00':'#000';g.fillRect(0,0,W,H);g.save();S[i][2](g,p);g.restore()}

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*20;_g.save();render(_g,_i,_u);_g.restore();}
}