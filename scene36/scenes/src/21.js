window.initialize=async function(_out,_w,_h,_i){

const W=1920,H=1080,DUR=20,TAU=Math.PI*2;
const rnd=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,fr=v=>v-Math.floor(v),seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),lerp=(a,b,u)=>a+(b-a)*u;
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let X,T,P; /* context, seconds, phase 0..1 */
/* glitter sprite: hard white core, tight coloured halo, so it keys cleanly */
const SP=new Map();
function sprite(col){let s=SP.get(col);if(s)return s;s=[cv(64,64),cv(64,64)];const [r,g,b]=col.split(',').map(Number);
 s.forEach((c,flare)=>{const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,18);
  q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.26,`rgba(${lerp(r,255,.55)|0},${lerp(g,255,.55)|0},${lerp(b,255,.55)|0},1)`);q.addColorStop(.4,`rgba(${col},.95)`);q.addColorStop(.62,`rgba(${col},.3)`);q.addColorStop(1,`rgba(${col},0)`);
  x.fillStyle=q;x.fillRect(0,0,64,64);
  if(flare){x.fillStyle='rgba(255,255,255,.95)';for(const [w,h] of[[60,2.4],[2.4,60]]){x.beginPath();x.moveTo(32-w/2,32);x.lineTo(32,32-h/2);x.lineTo(32+w/2,32);x.lineTo(32,32+h/2);x.fill()}}});
 SP.set(col,s);return s}
function dot(x,y,r,col,a=1,flare=0){if(a<=.02||r<=.3)return;X.globalAlpha=a>1?1:a;const d=r*7.2;X.drawImage(sprite(col)[flare?1:0],x-d/2,y-d/2,d,d);X.globalAlpha=1}
/* blinking: whole number of cycles per loop so it repeats exactly */
const tw=(k,ph,pow=6)=>Math.pow(.5+.5*Math.sin(TAU*(P*k+ph)),pow);
function glit(x,y,r,col,k,ph,base=.45,a=1){const b=tw(k,ph);dot(x,y,r*(.75+.7*b),col,a*(base+(1-base)*b),b>.8&&r>2.2)}
function line(pts,col,w,a=1){X.globalAlpha=a;X.strokeStyle=`rgb(${col})`;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();pts.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke();X.globalAlpha=1}
function poly(pts,col,a=1){X.globalAlpha=a;X.fillStyle=`rgb(${col})`;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.fill();X.globalAlpha=1}
/* closed path sampled by arc length: returns [x,y,nx,ny] with outward normal */
function path(fn){const N=1600,p=[],L=[0];for(let i=0;i<=N;i++)p.push(fn(i/N));for(let i=1;i<=N;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 return s=>{s=fr(s)*L[N];let a=0,b=N;while(b-a>1){const m=a+b>>1;L[m]<=s?a=m:b=m}const u=(s-L[a])/(L[b]-L[a]||1),q=p[a],w=p[b],dx=w[0]-q[0],dy=w[1]-q[1],d=Math.hypot(dx,dy)||1;return[q[0]+dx*u,q[1]+dy*u,dy/d,-dx/d]}}
function rrect(x,y,w,h,r){const L=[w-2*r,Math.PI/2*r,h-2*r,Math.PI/2*r,w-2*r,Math.PI/2*r,h-2*r,Math.PI/2*r],tot=L.reduce((a,b)=>a+b);
 return path(u=>{let s=u*tot,i=0;while(i<7&&s>L[i])s-=L[i++];const v=s/(L[i]||1),c=(cx,cy,a)=>[cx+Math.cos(a+v*Math.PI/2)*r,cy+Math.sin(a+v*Math.PI/2)*r];
  return[[x+r+s,y],c(x+w-r,y+r,-Math.PI/2),[x+w,y+r+s],c(x+w-r,y+h-r,0),[x+w-r-s,y+h],c(x+r,y+h-r,Math.PI/2),[x,y+h-r-s],c(x+r,y+r,Math.PI)][i]})}
const RECT=rrect(130,110,1660,860,4),ROUND=rrect(130,110,1660,860,150);
const ELL=path(u=>[960+Math.cos(u*TAU-Math.PI/2)*860,540+Math.sin(u*TAU-Math.PI/2)*460]);
const HEART=path(u=>{const a=u*TAU,s=Math.sin(a);return[960+s*s*s*860,500-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*33]});
const off=(Pf,s,d)=>{const q=Pf(s);return[q[0]+q[2]*d,q[1]+q[3]*d]};
/* seeded particle list */
const mem={};function parts(key,n,seed){return mem[key]||(mem[key]=(()=>{const r=rnd(seed);return Array.from({length:n},(_,i)=>({i,s:(i+r()*.9)/n,a:r(),b:r(),c:r(),d:r(),e:r()}))})())}
const gauss=p=>(p.a+p.b-1);
const WHITE='236,244,255',GOLD='255,190,40',SILVER='190,205,230',ROSE='255,150,130',CHAMP='255,222,150',MAG='255,40,200',VIO='165,80,255',RED='255,35,55',PINK='255,110,175',ORANGE='255,125,10',BLUE='50,110,255',PEARL='255,240,230';

const F=[];const add=(name,use,fn)=>F.push({name,use,fn});
function dust(Pf,col,n,spread,seed,a=1){for(const p of parts('d'+seed,n,seed)){const q=Pf(p.s+Math.sin(TAU*(P+p.c))*.002),o=Math.abs(gauss(p))*spread*(p.d>.3?1:.3),dr=Math.sin(TAU*(P*(2+p.i%3)+p.e))*6;
 glit(q[0]+q[2]*(o+dr),q[1]+q[3]*(o+dr),1.2+p.d*p.d*2.6,col,6+(p.i%17),p.e,.3,a)}}

add("White diamond dust frame","Closest to your clip: photo and video border",()=>{
 for(const p of parts('a0',340,1)){const q=RECT(p.s);glit(q[0]+(p.a-.5)*5,q[1]+(p.b-.5)*5,2.4+p.c*p.c*4,WHITE,5+p.i%13,p.d,.5)}
 dust(RECT,WHITE,900,85,2)});
add("Twin gold comets","Award reveals, premium promos",()=>{
 for(const p of parts('c0',750,3)){const q=ROUND(p.s);glit(q[0]+gauss(p)*9,q[1]+gauss(p)*9,1.7+p.c,GOLD,9+p.i%7,p.d,.75)}
 for(const h of[0,.5]){const head=h+P*3;for(const p of parts('c'+h,650,4+h*10)){const back=p.a*p.a*.34,q=ROUND(head-back),f=1-back/.34,o=gauss(p)*(5+back*230);
   glit(q[0]+q[2]*o,q[1]+q[3]*o,(1+p.c*3.4)*(.4+f),GOLD,20+p.i%30,p.d,.4,f)}
  const q=ROUND(head);dot(q[0],q[1],15,GOLD,1,1);dot(q[0],q[1],8,WHITE,1,1)}});
add("Silver sound ripple","Music promos, podcast frames",()=>{
 for(let k=0;k<3;k++)for(const p of parts('s',600,5)){const amp=34*Math.sin(Math.PI*fr(p.s*4))**2*(.4+.6*Math.abs(Math.sin(TAU*(P*3+p.s*2+k/3)))),w=Math.sin(TAU*(p.s*38-P*(7+k*2))+k*2.1)*amp;
  const [x,y]=off(RECT,p.s,w+(k-1)*9);dot(x,y,[3.4,4.4,2.8][k],[BLUE,SILVER,WHITE][k],.75+.25*tw(11,p.a+k*.3,2),p.i%29==0&&tw(13,p.b)>.6)}});
add("Rose gold gather and scatter","Wedding and engagement intros",()=>{
 for(const p of parts('g',1500,6)){const q=RECT(p.s),inn=ease(seg(T,.3+p.a*3,3.3+p.a*3)),out=ease(seg(T,15+p.b*2,17.4+p.b*2)),away=(1-inn)+out;
  const side=out>0?1:1,o=gauss(p)*16*(p.c>.8?3:1),d=away*(150+p.d*380),ang=(p.e-.5)*2.4+away*2.2,nx=q[2]*Math.cos(ang)-q[3]*Math.sin(ang),ny=q[2]*Math.sin(ang)+q[3]*Math.cos(ang);
  glit(q[0]+q[2]*o+nx*d*side,q[1]+q[3]*o+ny*d,1.3+p.c*p.c*3.4,ROSE,8+p.i%19,p.e,.5,1-clamp(away*1.1-.1))}});
add("Champagne sand pour","Toasts, anniversary slideshows",()=>{
 const x0=130,x1=1790,y0=110,y1=970;
 for(const p of parts('p0',260,7)){const x=lerp(x0,x1,p.s);glit(x,y0+gauss(p)*9,1.8+p.c*2.6,CHAMP,7+p.i%11,p.d,.45)}
 for(const p of parts('p1',1100,8)){const left=p.i%2,v=fr(P*(5+p.i%3)+p.a),x=(left?x0:x1)+gauss(p)*(7+v*v*26),y=lerp(y0,y1,v*v*.35+v*.65);glit(x,y,1.2+p.c*p.c*3,CHAMP,13+p.i%17,p.d,.4,seg(v,0,.05))}
 for(const p of parts('p2',900,9)){const left=p.i%2,v=fr(P*(4+p.i%2)+p.a),run=Math.sqrt(p.b)*830*ease(Math.min(1,v*1.6)),x=(left?x0+run:x1-run),h=(1-p.b)*34*p.c,a=1-seg(v,.72,1);glit(x,y1-h+gauss(p)*7,1.3+p.c*3,CHAMP,9+p.i%23,p.d,.4,a)}
 for(const p of parts('p3',220,10)){const left=p.i%2,v=fr(P*13+p.a),x=(left?x0:x1)+(p.b-.5)*170*v,y=y1-Math.sin(v*Math.PI)*p.c*75;dot(x,y,1.5+p.d*2,CHAMP,1-v)}});
add("Magenta twin helix","Beauty, fashion and club promos",()=>{
 for(let k=0;k<2;k++)for(const p of parts('h',520,11)){const a=TAU*(p.s*30-P*6)+k*Math.PI,depth=Math.cos(a),[x,y]=off(RECT,p.s,Math.sin(a)*36);
  glit(x,y,(2.8+2*depth+p.c*1.4),k?VIO:MAG,9+p.i%11,p.a+k*.5,.65,.55+.45*(depth+1)/2)}
 dust(RECT,MAG,260,70,12,.8)});
add("Corner firework fuses","Celebrations, New Year overlays",()=>{
 const C=[[130,110],[1790,110],[1790,970],[130,970]],cols=[GOLD,RED,BLUE,MAG];
 for(const p of parts('f0',600,13)){const q=RECT(p.s);glit(q[0]+gauss(p)*7,q[1]+gauss(p)*7,1.6+p.c*1.4,CHAMP,11,p.d,.7)}
 C.forEach(([cx,cy],k)=>{for(let w=0;w<2;w++){const v=fr(P*4+k*.25+w*.5)*5;const col=cols[(k+w)%4];
   if(v<3){for(const [dx,dy,len] of[[cx<960?1:-1,0,830],[0,cy<540?1:-1,430]]){const d=ease(v/3)*len;for(let j=0;j<26;j++){const dd=d-j*9;if(dd<0)break;glit(cx+dx*dd+(dy?Math.sin(j*3+TAU*P*96)*3:0),cy+dy*dd+(dx?Math.sin(j*3+TAU*P*96)*3:0),5-j*.16,col,40,j*.13,.6,(1-j/26)*(1-seg(v,2.3,3)))}}}
   if(v<2.4){const u=v/2.4;for(const p of parts('f'+k+w,170,14+k+w*9)){const an=p.a*TAU,sp=(1-Math.pow(1-u,3))*(50+p.b*130);glit(cx+Math.cos(an)*sp,cy+Math.sin(an)*sp+u*u*40,1.4+p.c*3,p.d>.75?WHITE:col,30+p.i%30,p.e,.3,1-u*u)}}}})});
add("Orbiting stardust oval","Portrait and tribute frames",()=>{
 for(const p of parts('o',1900,15)){const lane=p.i%3,s=p.s+P*(lane+1)*(1),q=ELL(s),o=gauss(p)*(14+lane*22)+(lane-1)*26*Math.sin(TAU*(s*3+P*2));
  glit(q[0]+q[2]*o,q[1]+q[3]*o,(.9+p.c*p.c*3.6)*(1-lane*.12),[WHITE,SILVER,BLUE][lane],7+p.i%23,p.d,.35)}});
add("Beating heart glitter","Valentine and love messages",()=>{
 const b=fr(P*16),bump=(c,w)=>Math.exp(-((fr(b-c+.5)-.5)**2)*w),k=1+.035*bump(.08,130)+.02*bump(.34,220);
 const Z=(x,y)=>[960+(x-960)*k,540+(y-540)*k];
 for(const p of parts('v0',700,16)){const q=HEART(p.s),[x,y]=Z(q[0]+(p.a-.5)*8,q[1]+(p.b-.5)*8);glit(x,y,3+p.c*3.6,p.d>.5?PINK:RED,6+p.i%9,p.e,.65)}
 for(const p of parts('v1',800,17)){const v=fr(P*16+p.a*.35),q=HEART(p.s),o=v*(20+p.b*70),[x,y]=Z(q[0]+q[2]*o,q[1]+q[3]*o);glit(x,y,1+p.c*2.4,PINK,11+p.i%13,p.d,.5,(1-v)**1.5)}});
add("Sorcerer spiral ring","Magic reveals, gaming intros",()=>{
 for(const p of parts('r',2100,18)){const v=fr(P*(8+p.i%5)+p.a),s=p.s+P*4+v*.055,q=ELL(s),o=v*v*(30+p.b*95)+gauss(p)*8;
  const x=q[0]+q[2]*o,y=q[1]+q[3]*o,q2=ELL(s-.006*(1+v)),o2=o*.7;
  if(p.i%3==0)line([[x,y],[q2[0]+q2[2]*o2,q2[1]+q2[3]*o2]],p.c>.6?GOLD:ORANGE,(2+p.d*3)*(1-v*.7));
  glit(x,y,(1.2+p.c*2.6)*(1-v*.5),v<.25?CHAMP:ORANGE,25+p.i%20,p.e,.4,1-v)}});
add("Cut diamond chase","Jewellery and luxury ads",()=>{
 const n=64;for(let i=0;i<n;i++){const [x,y]=off(RECT,i/n,0),f=Math.pow(.5+.5*Math.sin(TAU*(i/n*4-P*10)),8),r=15+11*f,a=Math.sin(TAU*(P*2+i*.07))*.25;
  const pt=(dx,dy)=>[x+(dx*Math.cos(a)-dy*Math.sin(a))*r,y+(dx*Math.sin(a)+dy*Math.cos(a))*r];
  const V=[pt(-1,-.25),pt(-.55,-.75),pt(.55,-.75),pt(1,-.25),pt(0,1)],m=[pt(-.35,-.25),pt(.35,-.25)];
  poly(V,SILVER);poly([V[0],V[1],m[0]],WHITE,.95);poly([m[0],m[1],V[4]],'255,255,255',.4+.6*f);poly([m[1],V[3],V[4]],'120,150,220');poly([V[1],V[2],m[1],m[0]],'255,255,255');line([...V,V[0]],WHITE,1.5);
  if(f>.35)dot(...pt(-.4,-.5),12*f,WHITE,f,1);dot(...off(RECT,(i+.5)/n,0),3,WHITE,.4+.6*tw(9,i*.37))}});
add("Electric arc border","Energy drinks, tech and sports",()=>{
 const fl=Math.floor(P*240);
 for(let k=0;k<3;k++){const r=rnd(fl*7+k*131+5),knots=Array.from({length:97},()=>r()-.5),pts=[];
  for(let i=0;i<=576;i++){const s=i/576,j=Math.floor(i/6),u=(i%6)/6,n=lerp(knots[j%96],knots[(j+1)%96],u);const env=.35+.65*Math.pow(.5+.5*Math.sin(TAU*(s*3-P*(6+k*2)+k*.33)),2);pts.push(off(RECT,s,n*(46+k*18)*env+(r()-.5)*7))}
  line(pts,BLUE,11-k*2);line(pts,k?'150,190,255':WHITE,3.4-k*.7)}
 for(const h of[0,.33,.66]){const [x,y]=off(RECT,h+P*4,0);dot(x,y,17,BLUE,1,1);dot(x,y,9,WHITE,1,1);for(const p of parts('e',24,19)){const v=fr(P*40+p.a),an=p.b*TAU;dot(x+Math.cos(an)*v*80,y+Math.sin(an)*v*80,2.6*(1-v),WHITE,1-v)}}});
add("Climbing ember sparks","Hot deals, barbecue, fire themes",()=>{
 for(const p of parts('m0',520,20)){const x=lerp(120,1800,p.s);glit(x,975+gauss(p)*13,2+p.c*3.5,p.d>.6?GOLD:ORANGE,11+p.i%19,p.e,.5)}
 for(const p of parts('m1',1300,21)){const left=p.i%2,v=fr(P*(4+p.i%4)+p.a),lift=Math.pow(p.b,.6),x=(left?130:1790)+gauss(p)*30+Math.sin(v*9+p.c*TAU)*22*v,y=985-v*900*lift;
  glit(x,y,(1.3+p.d*3.2)*(1-v*.55),v<.3?GOLD:v<.7?ORANGE:RED,15+p.i%25,p.e,.45,1-v*v)}
 for(const p of parts('m2',340,22)){const v=fr(P*(9+p.i%5)+p.a);glit(lerp(130,1790,p.s)+Math.sin(v*11+p.c*9)*18,975-v*(40+p.b*105),1+p.d*2.4,ORANGE,30,p.e,.5,1-v)}});
add("Golden running stitch","Craft, tailoring and handmade brands",()=>{
 const n=92,sew=seg(T,.4,9),un=seg(T,15.5,19.5);
 for(const [d,o,col] of[[0,0,GOLD],[30,.5,CHAMP]])for(let i=0;i<n;i++){const u=i/n,u2=(i+.62)/n;if(u>sew||u<un)continue;const a=off(RECT,u+o/n,d),b=off(RECT,Math.min(u2,sew)+o/n,d);
  line([a,b],'170,100,0',11);line([a,b],col,7.5);line([[a[0],a[1]-1.5],[lerp(a[0],b[0],.7),lerp(a[1],b[1],.7)-1.5]],'255,250,220',2.4);dot(...a,3.5,CHAMP,.9);
  if(tw(7,i*.61+d*.1,10)>.55)dot((a[0]+b[0])/2,(a[1]+b[1])/2,7,CHAMP,1,1)}
 const h=T<12?sew:un;if((T>.4&&T<9)||(T>15.5&&T<19.5)){const q=RECT(h),an=Math.atan2(q[2],-q[3]),tip=[q[0]+Math.cos(an)*66,q[1]+Math.sin(an)*66];line([[q[0],q[1]],tip],SILVER,9);line([[q[0],q[1]],tip],WHITE,3);dot(...tip,12,WHITE,1,1)
  for(const p of parts('n',40,23)){const v=fr(P*30+p.a),a=p.b*TAU;dot(tip[0]+Math.cos(a)*v*60,tip[1]+Math.sin(a)*v*60,2.2,GOLD,1-v)}}});
add("Pearl swag drape","Bridal, baby shower, boutique",()=>{
 const sw=(x0,x1,y,dep,ph)=>{const n=Math.round((x1-x0)/19);for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),yy=y+Math.sin(u*Math.PI)*dep*(1+.12*Math.sin(TAU*(P*4+ph))),r=6+4*Math.sin(u*Math.PI);
   dot(x,yy,r,PEARL);dot(x-r*.35,yy-r*.35,r*.42,WHITE);if(tw(6,u*2+ph,12)>.6)dot(x,yy,r*1.6,WHITE,1,1)}};
 for(let k=0;k<5;k++){sw(110+k*340,450+k*340,70,82,k*.2);sw(110+k*340,450+k*340,84,38,k*.2+.5)}
 for(const x of[110,1810]){const s=Math.sin(TAU*(P*3+x*.001))*.035;for(let i=0;i<50;i++){const d=i*18.5;dot(x+Math.sin(s)*d,70+d,i%6==5?9:5.5,PEARL);if(i%6==5&&tw(5,i*.13+x,10)>.5)dot(x+Math.sin(s)*d,70+d,14,WHITE,1,1)}dot(x+Math.sin(s)*940,1018,14,ROSE,1);dot(x,70,19,PEARL,1,1)}
 for(let k=1;k<5;k++){const x=110+k*340;for(let i=1;i<6;i++)dot(x+Math.sin(TAU*(P*5+k*.3))*i*1.6,70+i*19,i==5?9:4.5,i==5?ROSE:PEARL);dot(x,70,12,PEARL,1,1)}
 for(let i=0;i<91;i++){const x=110+i*1700/90;dot(x,1018+Math.sin(i*.4+TAU*P*5)*7,5.5,PEARL,.95);if(tw(8,i*.173,14)>.55)dot(x,1018,11,WHITE,1,1)}});
add("Violet echo pulses","Countdown screens, tech launches",()=>{
 for(let k=0;k<5;k++){const v=fr(P*10+k/5),gx=lerp(175,14,v),gy=lerp(150,14,v),a=Math.sin(v*Math.PI),n=300;const Pf=mem['q'+k+'_'+Math.floor(v*60)]||rrect(gx,gy,W-2*gx,H-2*gy,40+v*30);
  const pts=[];for(let i=0;i<=200;i++){const q=Pf(i/200);pts.push([q[0],q[1]])}if(a>.12)line(pts,k%2?VIO:MAG,1.5+a*8);
  for(let i=0;i<34;i++){const q=Pf(i/34+P*(k%2?1:-1));glit(q[0],q[1],3+a*2,VIO,13,i*.29,.5,a)}}
 for(const [x,y,sx,sy] of[[170,145,1,1],[1750,145,-1,1],[1750,935,-1,-1],[170,935,1,-1]]){line([[x,y+90*sy],[x,y],[x+90*sx,y]],VIO,9);line([[x,y+90*sy],[x,y],[x+90*sx,y]],WHITE,3);dot(x,y,9+4*tw(20,0,2),WHITE,1,1)}});
add("Holographic sequin flip","Party, pop and cosmetics promos",()=>{
 const cols=[PINK,VIO,BLUE,SILVER,MAG];for(let row=0;row<3;row++){const n=104-row*4;for(let i=0;i<n;i++){const [x,y]=off(RECT,(i+row*.5)/n,(row-1)*29),a=TAU*(i/n*5-P*7)+row*.9,c=Math.cos(a),r=13;
   X.fillStyle=`rgb(${cols[((i+row*2)%5+(c<0?2:0))%5]})`;X.beginPath();X.ellipse(x,y,r,Math.max(1.5,r*Math.abs(c)),row*.4,0,TAU);X.fill();
   if(c>.3){X.fillStyle='rgba(255,255,255,.75)';X.beginPath();X.ellipse(x-4,y-4*c,4,3*c,-.6,0,TAU);X.fill()}
   if(Math.pow(Math.max(0,Math.sin(a+.9)),30)>.7&&i%3==0)dot(x,y,10,WHITE,1,1)}}});
add("Amber honeycomb circuit","Business, science and data videos",()=>{
 const R=40,dx=R*Math.sqrt(3),cells=[];for(let j=0;j<18;j++)for(let i=0;i<29;i++){const x=60+i*dx+(j%2)*dx/2,y=60+j*R*1.5,e=Math.min(x,W-x)<230||Math.min(y,H-y)<165;if(!e)continue;const edge=Math.min(x-40,W-40-x,y-40,H-40-y);if(edge<0)continue;cells.push([x,y,edge,i*31+j])}
 for(const [x,y,edge,id] of cells){const r=rnd(id+9),keep=r();if(keep>.92-edge/170)continue;const an=Math.atan2((y-540)/540,(x-960)/960)/TAU,f=Math.pow(.5+.5*Math.cos(TAU*(an*2-P*6+r()*.08)),10),g=tw(3+id%5,r(),12);
  const h=Array.from({length:7},(_,k)=>{const a=k*TAU/6+TAU/12;return[x+Math.cos(a)*(R-5),y+Math.sin(a)*(R-5)]});if(f>.4||g>.6)poly(h,f>g?GOLD:ORANGE);line(h,f>.4?CHAMP:GOLD,3+2*f);if(f>.8&&keep<.2)dot(x,y,10,WHITE,f,1)}});
add("Tumbling gold star trail","Kids, ratings, school awards",()=>{
 const star=(x,y,r,a,col,al)=>{const pts=Array.from({length:10},(_,k)=>{const q=a+k*TAU/10,d=k%2?r*.45:r;return[x+Math.cos(q)*d,y+Math.sin(q)*d]});poly(pts,col,al);line([...pts,pts[0]],'255,248,200',2,al);line([pts[0],[x,y],pts[4]],'255,248,200',1.5,al*.8)};
 for(const p of parts('t0',700,24)){const q=ROUND(p.s+P*2),o=gauss(p)*75;glit(q[0]+q[2]*o,q[1]+q[3]*o,1+p.c*2,CHAMP,9+p.i%13,p.d,.25)}
 for(let i=0;i<36;i++){const s=i/36+P*2,[x,y]=off(ROUND,s,Math.sin(TAU*(i*.17+P*6))*24),r=i%3==0?34:i%3==1?20:13;star(x,y,r,TAU*(P*(i%2?6:-6)+i*.1),i%4==3?ORANGE:GOLD,1);if(tw(9,i*.31,9)>.55)dot(x,y-r*.5,9,WHITE,1,1)}});
add("Red glitter ribbon stream","Christmas and sale frames",()=>{
 for(const p of parts('w',3600,25)){const lane=p.i%2,s=p.s+P*(lane?1:-1),q=RECT(s),a=TAU*(s*7+(lane?-P*4:P*5))+lane*2,width=12+34*Math.abs(Math.sin(a*.5)),o=Math.sin(a)*30+gauss(p)*width;
  glit(q[0]+q[2]*o,q[1]+q[3]*o,1.4+p.c*p.c*3.2,lane?(p.d>.85?GOLD:RED):RED,8+p.i%29,p.e,.55)}
 for(const p of parts('w2',130,26)){const q=RECT(p.s);glit(q[0]+q[2]*gauss(p)*80,q[1]+q[3]*gauss(p)*80,4+p.c*3,p.d>.5?WHITE:GOLD,5+p.i%7,p.e,0)}});

let BGC='#00ff00';
function render(ctx,i,t){T=((t%DUR)+DUR)%DUR;P=T/DUR;X=ctx;const k=ctx.canvas.width/W;X.setTransform(k,0,0,k,0,0);X.fillStyle=BGC;X.fillRect(0,0,W,H);F[i].fn()}

const S=F;

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*20;_g.save();render(_g,_i,_t);_g.restore();}
}