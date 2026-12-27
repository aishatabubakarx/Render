window.initialize=async function(_out,_w,_h,_i){

const W=1920,H=1080,DUR=20,TAU=Math.PI*2;
const rnd=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, seg=(t,a,b)=>clamp((t-a)/(b-a)), ease=x=>x*x*(3-2*x);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* single-stroke rounded tube alphabet on a 4 x 6 grid */
const F={A:"M0 6L0 2Q0 0 2 0Q4 0 4 2L4 6M0 3.5L4 3.5",B:"M0 0L0 6L2.5 6Q4 6 4 4.5Q4 3 2.5 3L0 3M2.5 3Q3.7 3 3.7 1.5Q3.7 0 2.3 0L0 0",C:"M4 1Q3.4 0 2 0Q0 0 0 2L0 4Q0 6 2 6Q3.4 6 4 5",D:"M0 0L0 6L1.8 6Q4 6 4 3.8L4 2.2Q4 0 1.8 0L0 0",E:"M4 0L0 0L0 6L4 6M0 3L3 3",F:"M4 0L0 0L0 6M0 3L3 3",G:"M4 1Q3.4 0 2 0Q0 0 0 2L0 4Q0 6 2 6Q4 6 4 4L4 3.3L2.3 3.3",H:"M0 0L0 6M4 0L4 6M0 3L4 3",I:"M0 0L0 6",J:"M4 0L4 4Q4 6 2 6Q0 6 0 4.4",K:"M0 0L0 6M4 0L0 3.6M1.4 2.5L4 6",L:"M0 0L0 6L4 6",M:"M0 6L0 0L2.5 3.2L5 0L5 6",N:"M0 6L0 0L4 6L4 0",O:"M2 0Q4 0 4 2L4 4Q4 6 2 6Q0 6 0 4L0 2Q0 0 2 0",P:"M0 6L0 0L2.3 0Q4 0 4 1.7Q4 3.4 2.3 3.4L0 3.4",Q:"M2 0Q4 0 4 2L4 4Q4 6 2 6Q0 6 0 4L0 2Q0 0 2 0M2.5 4.5L4.3 6.3",R:"M0 6L0 0L2.3 0Q4 0 4 1.7Q4 3.3 2.3 3.3L0 3.3M2 3.3L4 6",S:"M4 1Q3.4 0 2 0Q0 0 0 1.6Q0 3 2 3Q4 3 4 4.4Q4 6 2 6Q.6 6 0 5",T:"M0 0L4 0M2 0L2 6",U:"M0 0L0 4Q0 6 2 6Q4 6 4 4L4 0",V:"M0 0L2 6L4 0",W:"M0 0L1.3 6L2.75 1.8L4.2 6L5.5 0",X:"M0 0L4 6M4 0L0 6",Y:"M0 0L2 3L4 0M2 3L2 6",Z:"M0 0L4 0L0 6L4 6",
"0":"M2 0Q4 0 4 2L4 4Q4 6 2 6Q0 6 0 4L0 2Q0 0 2 0","1":"M.8 1.4L2.4 0L2.4 6","2":"M0 1.4Q.3 0 2 0Q4 0 4 1.7Q4 3 2.4 4L0 6L4 6","4":"M3 6L3 0L0 4.2L4 4.2","5":"M3.8 0L.4 0L.2 2.7Q1 2.2 2 2.2Q4 2.2 4 4.1Q4 6 2 6Q.6 6 0 5","6":"M3.6.5Q3 0 2 0Q0 0 0 3L0 4Q0 6 2 6Q4 6 4 4.2Q4 2.6 2 2.6Q.4 2.6 0 3.8","7":"M0 0L4 0L1.5 6","%":"M1 0Q2 0 2 1.2Q2 2.4 1 2.4Q0 2.4 0 1.2Q0 0 1 0M4 0L0 6M3 3.6Q4 3.6 4 4.8Q4 6 3 6Q2 6 2 4.8Q2 3.6 3 3.6","!":"M.5 0L.5 4M.5 5.6L.5 6","&":"M4 6L1 2Q.3 0 1.8 0Q3.2 0 3 1.5L.8 3Q0 3.8 0 4.6Q0 6 1.8 6Q3 6 4 3.6",".":"M.3 5.7L.3 6"};
const GW={M:5,W:5.5,I:.01,"!":1,".":.6};
/* path string -> list of dense polylines */
function parse(d){const out=[];let p=null,cur;const re=/([MLQ])([^MLQ]*)/g;let m;
 while(m=re.exec(d)){const n=m[2].match(/-?(\d*\.)?\d+/g).map(Number);
  if(m[1]==='M'){p=[[n[0],n[1]]];out.push(p);cur=p[0]}
  else if(m[1]==='L'){const [x,y]=n,N=8;for(let i=1;i<=N;i++)p.push([cur[0]+(x-cur[0])*i/N,cur[1]+(y-cur[1])*i/N]);cur=[x,y]}
  else{const [a,b,x,y]=n;for(let i=1;i<=10;i++){const u=i/10,v=1-u;p.push([v*v*cur[0]+2*v*u*a+u*u*x,v*v*cur[1]+2*v*u*b+u*u*y])}cur=[x,y]}}
 return out}
/* letters centred at cx,cy with cap height h */
function text(s,cx,cy,h,sp=1.7){const u=h/6;let w=0;const ch=[...s];
 ch.forEach((c,i)=>{w+=(c===' '?2.4:(GW[c]??4))+(i<ch.length-1?sp:0)});
 let x=cx-w*u/2;const L=[];ch.forEach(c=>{if(c!==' '&&F[c]){L.push({c,x,w:(GW[c]??4)*u,s:parse(F[c]).map(pl=>pl.map(([a,b])=>[x+a*u,cy-h/2+b*u]))})}x+=((c===' '?2.4:(GW[c]??4))+sp)*u});
 return L}
const flat=L=>L.flatMap(l=>l.s);
const circ=(x,y,r,a0=0,a1=TAU,ry=r)=>Array.from({length:49},(_,i)=>{const a=a0+(a1-a0)*i/48;return[x+Math.cos(a)*r,y+Math.sin(a)*ry]});
const svg=(d,x,y,s,rot=0)=>parse(d).map(pl=>pl.map(([a,b])=>{const c=Math.cos(rot),n=Math.sin(rot);return[x+(a*c-b*n)*s,y+(a*n+b*c)*s]}));

function trace(g,S,prog=1){let tot=0;const lens=S.map(p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);tot+=l;return l});
 let left=tot*prog,tip=null;g.beginPath();
 for(let k=0;k<S.length&&left>0;k++){const p=S[k];g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d>left){const f=left/d;tip=[p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f];g.lineTo(...tip);left=0;break}left-=d;g.lineTo(p[i][0],p[i][1]);tip=p[i]}}
 return tip}
const rgb=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`, lite=(c,k=.75)=>c.map(v=>Math.round(v+(255-v)*k));
/* ---------- renderer state ---------- */
let X,GX; const glow=cv(480,270), g4=glow.getContext('2d'), g8c=cv(160,90), g8=g8c.getContext('2d'), g16c=cv(48,27), g16=g16c.getContext('2d');
/* neon tube: col rgb, width, power 0..1, progress 0..1, hollow double-line */
function neon(S,col,w,pw=1,pr=1,hollow=false){
 X.lineCap='round';X.lineJoin='round';
 /* unlit glass is always there */
 trace(X,S,1);X.strokeStyle='rgba(0,0,0,.45)';X.lineWidth=w*1.5;X.save();X.translate(0,w*.55);X.stroke();X.restore();
 X.strokeStyle='rgba(190,200,215,.20)';X.lineWidth=w;X.stroke();
 X.strokeStyle='rgba(20,20,28,.55)';X.lineWidth=w*.55;X.stroke();
 if(pw<=.01||pr<=0)return null;
 const tip=trace(X,S,pr);X.globalAlpha=pw;
 X.strokeStyle=rgb(col,1);X.lineWidth=w;X.stroke();
 X.strokeStyle=rgb(lite(col,hollow?.55:.82),1);X.lineWidth=w*(hollow?.62:.42);X.stroke();
 if(hollow){X.strokeStyle=rgb(col.map(v=>v*.16|0),1);X.lineWidth=w*.34;X.stroke()}
 X.globalAlpha=1;
 g4.lineCap='round';g4.lineJoin='round';trace(g4,S,pr);g4.strokeStyle=rgb(col,pw);g4.lineWidth=w*1.7;g4.stroke();
 return tip}
function fillGlow(path,col,a){X.fillStyle=rgb(col,a);path(X);X.fill();g4.fillStyle=rgb(col,a);path(g4);g4.fill()}
function dot(x,y,r,col,a=1){fillGlow(g=>{g.beginPath();g.arc(x,y,r,0,TAU)},col,a)}
function spark(x,y,col,s=1){dot(x,y,9*s,[255,255,255]);dot(x,y,20*s,col,.6)}
function bloom(){
 g8.clearRect(0,0,160,90);g8.drawImage(glow,0,0,160,90);g16.clearRect(0,0,48,27);g16.drawImage(g8c,0,0,48,27);
 X.save();X.setTransform(X.canvas.width/W,0,0,X.canvas.width/W,0,0);X.globalCompositeOperation='lighter';X.imageSmoothingQuality='high';
 X.globalAlpha=.42;X.drawImage(glow,0,0,W,H);X.globalAlpha=.55;X.drawImage(g8c,0,0,W,H);X.globalAlpha=.42;X.drawImage(g16c,0,0,W,H);X.restore()}
/* hand drawn chalk line that boils 6 times a second (120 frames = seamless) */
function chalk(S,t,col=[240,240,232],w=4,a=.85,seed=1,pr=1){
 const k=Math.floor((t%DUR)*6);
 for(let pass=0;pass<2;pass++){const r=rnd(seed*977+k*13+pass);
  const J=S.map(p=>p.map(([x,y])=>[x+(r()-.5)*3.2,y+(r()-.5)*3.2]));
  trace(X,J,pr);X.lineCap='round';X.strokeStyle=rgb(col,a*(pass?.4:.75));X.lineWidth=pass?w*1.7:w*.8;X.stroke()}}
/* chalk icon library, drawn about 100px around 0,0 */
const I={
 star:"M0 -45L12 -14L45 -14L19 7L28 40L0 20L-28 40L-19 7L-45 -14L-12 -14L0 -45",
 heart:"M0 40Q-60 0 -40 -28Q-18 -48 0 -18Q18 -48 40 -28Q60 0 0 40",
 bolt:"M10 -50L-22 8L2 8L-10 50L26 -10L2 -10L10 -50",
 note:"M-18 28Q-40 20 -34 38Q-24 50 -12 34L-12 -36L32 -46L32 22Q10 12 14 30Q22 44 32 22",
 bulb:"M-14 24L-14 14Q-34 0 -30 -20Q-24 -44 0 -44Q24 -44 30 -20Q34 0 14 14L14 24L-14 24M-12 34L12 34M-8 43L8 43",
 cup:"M-32 -10L-26 36Q0 48 26 36L32 -10L-32 -10M31 0Q52 -2 46 14Q42 24 28 22M-14 -20Q-24 -34 -12 -44M10 -20Q0 -34 12 -46",
 gift:"M-36 -12L36 -12L36 40L-36 40L-36 -12M-42 -26L42 -26L42 -12L-42 -12L-42 -26M0 -26L0 40M0 -26Q-30 -56 -28 -34Q-24 -24 0 -26Q30 -56 28 -34Q24 -24 0 -26",
 bag:"M-32 -16L32 -16L38 44L-38 44L-32 -16M-14 -16Q-14 -44 0 -44Q14 -44 14 -16",
 moon:"M10 -42Q-40 -36 -38 4Q-30 46 14 42Q34 38 42 22Q4 30 -8 0Q-16 -28 10 -42",
 plane:"M-46 -6L46 -34L14 38L0 8L-46 -6M0 8L46 -34",
 mic:"M-14 -32Q-14 -46 0 -46Q14 -46 14 -32L14 -4Q14 10 0 10Q-14 10 -14 -4L-14 -32M-26 -6Q-26 24 0 24Q26 24 26 -6M0 24L0 44M-16 44L16 44",
 pad:"M-24 -22L24 -22Q48 -20 48 14Q48 36 32 30L14 12L-14 12L-32 30Q-48 36 -48 14Q-48 -20 -24 -22M-28 -6L-12 -6M-20 -14L-20 2M20 -8L22 -8M30 0L32 0",
 pill:"M-34 16L10 -30Q24 -42 36 -28Q46 -14 32 -2L-12 42Q-26 52 -36 40Q-46 28 -34 16M-12 -6L12 18",
 flask:"M-12 -44L12 -44M-8 -44L-8 -12L-36 34Q-40 44 -28 44L28 44Q40 44 36 34L8 -12L8 -44M-22 14L22 14",
 scissor:"M-30 18Q-48 14 -44 32Q-36 46 -24 32Q-18 22 -30 18M30 18Q48 14 44 32Q36 46 24 32Q18 22 30 18M-24 20L30 -44M24 20L-30 -44",
 balloon:"M0 -46Q34 -44 28 -10Q20 14 0 16Q-20 14 -28 -10Q-34 -44 0 -46M0 16L-5 24L5 24L0 16M0 24Q14 34 0 44Q-10 52 2 58",
 ring:"M0 -18Q28 -18 28 12Q28 42 0 42Q-28 42 -28 12Q-28 -18 0 -18M-12 -16L-18 -30L-8 -44L8 -44L18 -30L12 -16",
 cross:"M-12 -40L12 -40L12 -12L40 -12L40 12L12 12L12 40L-12 40L-12 12L-40 12L-40 -12L-12 -12L-12 -40"};
const SPOTS=[[175,215,-.25],[335,150,.2],[190,450,.15],[355,305,-.12],[1745,625,.18],[1590,835,-.2],[1750,880,.25],[1565,180,-.15],[1740,300,.2],[185,830,-.18],[360,905,.12],[1745,455,-.22]];
function doodles(list,t,col,sd=3){list.forEach((n,i)=>{const [x,y,r]=SPOTS[i];const ph=t/DUR*TAU*(2+i%3)+i;
  chalk(svg(I[n],x,y+Math.sin(ph)*9,1.25,r+Math.sin(ph+1)*.07),t,col,4.5,.8,sd+i)})}
function frame(t,col,style=0){const x=55,y=48,w=W-110,h=H-96;let S=[];
 if(style===0)S=[[[x,y],[x+w,y]],[[x+w,y],[x+w,y+h]],[[x+w,y+h],[x,y+h]],[[x,y+h],[x,y]]];
 if(style===1){const p=[];const side=(ax,ay,bx,by,n)=>{for(let i=0;i<=n*8;i++){const u=i/(n*8),o=Math.abs(Math.sin(u*n*Math.PI))*16,dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);p.push([ax+dx*u+dy/L*o,ay+dy*u-dx/L*o])}};
   side(x,y,x+w,y,26);side(x+w,y,x+w,y+h,14);side(x+w,y+h,x,y+h,26);side(x,y+h,x,y,14);S=[p]}
 if(style===2){S=[[[x+50,y],[x+w-50,y],[x+w,y+50],[x+w,y+h-50],[x+w-50,y+h],[x+50,y+h],[x,y+h-50],[x,y+50],[x+50,y]],[[x+66,y+20],[x+w-66,y+20],[x+w-20,y+66],[x+w-20,y+h-66],[x+w-66,y+h-20],[x+66,y+h-20],[x+20,y+h-66],[x+20,y+66],[x+66,y+20]]]}
 /* resample long edges so the jitter looks hand made */
 S=S.map(p=>{const q=[p[0]];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),n=Math.ceil(d/30);for(let j=1;j<=n;j++)q.push([p[i-1][0]+(p[i][0]-p[i-1][0])*j/n,p[i-1][1]+(p[i][1]-p[i-1][1])*j/n])}return q});
 chalk(S,t,col,style===1?4:5,.82,99)}
/* ---------- surfaces (painted once) ---------- */
function surface(kind,base){const c=cv(W,H),g=c.getContext('2d'),r=rnd(kind.length*131+base[0]);
 const col=(k,a=1)=>`rgba(${base.map(v=>clamp(v*k,0,255)|0)},${a})`;
 g.fillStyle=col(1);g.fillRect(0,0,W,H);
 const blobs=(n,R,a)=>{for(let i=0;i<n;i++){const x=r()*W,y=r()*H,s=R*(.3+r()),q=g.createRadialGradient(x,y,0,x,y,s),k=r()>.5?'255,255,255':'0,0,0';q.addColorStop(0,`rgba(${k},${a*r()})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x-s,y-s,2*s,2*s)}};
 const grain=(n,a)=>{for(let i=0;i<n;i++){g.fillStyle=r()>.5?`rgba(255,255,255,${a*r()})`:`rgba(0,0,0,${a*2*r()})`;g.fillRect(r()*W,r()*H,1+r()*2.5,1+r()*2.5)}};
 if(kind==='chalk'){blobs(140,260,.07);g.lineCap='round';for(let i=0;i<260;i++){g.strokeStyle=`rgba(255,255,255,${r()*.018})`;g.lineWidth=20+r()*60;const x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+100,y-60+r()*120,x+120+r()*220,y+r()*60-30);g.stroke()}grain(42000,.09)}
 if(kind==='brick'){g.fillStyle=col(.45);g.fillRect(0,0,W,H);for(let y=0,j=0;y<H;y+=62,j++)for(let x=-(j%2)*75;x<W;x+=150){g.fillStyle=col(.75+r()*.55);g.beginPath();g.roundRect(x+4,y+4,142,54,5);g.fill();g.fillStyle='rgba(255,255,255,.06)';g.fillRect(x+6,y+5,138,3)}blobs(90,200,.18);grain(36000,.12)}
 if(kind==='wood'){for(let x=0;x<W;x+=160){g.fillStyle=col(.8+r()*.4);g.fillRect(x,0,160,H);for(let i=0;i<34;i++){g.strokeStyle=r()>.5?`rgba(0,0,0,${r()*.25})`:`rgba(255,190,130,${r()*.07})`;g.lineWidth=1+r()*4;const px=x+r()*160,ph=r()*9;g.beginPath();for(let y=0;y<=H;y+=40)g.lineTo(px+Math.sin(y/140+ph)*7,y);g.stroke()}g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,0,4,H);for(const ny of[30,H-30]){g.beginPath();g.arc(x+80,ny,7,0,TAU);g.fill()}}grain(20000,.08)}
 if(kind==='peg'){blobs(60,300,.1);for(let y=30;y<H;y+=54)for(let x=33;x<W;x+=54){g.fillStyle='rgba(255,255,255,.09)';g.beginPath();g.arc(x,y+2.5,9,0,TAU);g.fill();g.fillStyle='rgba(0,0,0,.7)';g.beginPath();g.arc(x,y,9,0,TAU);g.fill()}grain(18000,.06)}
 if(kind==='concrete'){blobs(420,190,.11);for(let i=0;i<900;i++){g.fillStyle=`rgba(0,0,0,${r()*.3})`;g.beginPath();g.arc(r()*W,r()*H,r()*r()*5,0,TAU);g.fill()}grain(50000,.09)}
 if(kind==='foam'){const s=120;for(let y=0,j=0;y<H;y+=s,j++)for(let x=0,i=0;x<W;x+=s,i++){const v=(i+j)%2;for(let k=0;k<4;k++){const a=x+(v?k*30:0),b=y+(v?0:k*30),q=v?g.createLinearGradient(a,0,a+30,0):g.createLinearGradient(0,b,0,b+30);q.addColorStop(0,col(.45));q.addColorStop(.5,col(1.45));q.addColorStop(1,col(.45));g.fillStyle=q;g.fillRect(a,b,v?30:s,v?s:30)}}grain(30000,.09)}
 if(kind==='tile'){g.fillStyle=col(.35);g.fillRect(0,0,W,H);for(let y=0,j=0;y<H;y+=96,j++)for(let x=-(j%2)*96;x<W;x+=192){const q=g.createLinearGradient(x,y,x,y+96),k=.85+r()*.35;q.addColorStop(0,col(k*1.35));q.addColorStop(.18,col(k));q.addColorStop(1,col(k*.72));g.fillStyle=q;g.beginPath();g.roundRect(x+3,y+3,186,90,12);g.fill()}grain(9000,.05)}
 if(kind==='grid'){blobs(110,280,.07);for(let x=0;x<=W;x+=48){g.strokeStyle=`rgba(255,255,255,${x%240?.045:.1})`;g.lineWidth=2;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=12;y<=H;y+=48){g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}grain(30000,.08)}
 if(kind==='velvet'){for(let x=0;x<W;x+=4){const k=.62+.5*Math.pow(.5+.5*Math.sin(x/47+Math.sin(x/190)*2.2),2);g.fillStyle=col(k);g.fillRect(x,0,4,H)}grain(46000,.08)}
 if(kind==='plaster'){blobs(500,150,.085);g.lineCap='round';for(let i=0;i<700;i++){const x=r()*W,y=r()*H,a=r()*TAU;g.strokeStyle=r()>.5?'rgba(255,255,255,.04)':'rgba(0,0,0,.09)';g.lineWidth=3+r()*9;g.beginPath();g.arc(x,y,30+r()*70,a,a+1);g.stroke()}grain(36000,.08)}
 const v=g.createRadialGradient(W/2,H/2,380,W/2,H/2,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=v;g.fillRect(0,0,W,H);
 return c}
/* ---------- ten scenes, each periodic over 20 s ---------- */
const P={blue:[40,150,255],pink:[255,30,200],yellow:[255,225,20],cyan:[20,235,255],green:[60,255,120],red:[255,45,60],orange:[255,135,20],violet:[160,80,255],white:[220,235,255],gold:[255,190,50]};
const WH=[240,240,232];
/* stagger each letter on at a time, all off at the very end of the loop */
const on=(t,at)=>{if(t<at||t>19.5)return 0;const d=t-at;return d<.5&&Math.sin(d*55)<-.15?.12:1};
const letters=(L,col,w,t,a,step,hollow=true)=>L.forEach((l,i)=>neon(l.s,col,w,on(t,a+i*step),1,hollow));
const hum=(t,i)=>.92+.08*Math.sin(t/DUR*TAU*37+i*2);

const S=[];
/* 1 */
S.push({name:"New Year 2027 tube swap",use:"Countdown posts, New Year openers",surf:['chalk',[18,24,48]],draw(t){
 frame(t,WH,0);doodles(['star','balloon','gift','star','moon','note','balloon','bolt'],t,WH,11);
 neon(flat(text("HAPPY",960,235,130)),P.cyan,19,hum(t,1),1,true);neon(flat(text("NEW YEAR",960,430,130)),P.pink,19,hum(t,2),1,true);
 const D=text("2026",960,760,260,1.9);D.slice(0,3).forEach(l=>neon(l.s,P.gold,30,1,1,true));
 const x=D[3].x,drop=ease(seg(t,6,7.3))*(1-ease(seg(t,18.6,19.8))),die=t>4.5&&t<6?(Math.sin(t*41)>0?1:.1):1;
 const sw=(S0,dx,dy,rot,cx,cy)=>S0.map(p=>p.map(([a,b])=>{const c=Math.cos(rot),s=Math.sin(rot),u=a-cx,v=b-cy;return[cx+u*c-v*s+dx,cy+u*s+v*c+dy]}));
 const cx=x+D[3].w/2,fall=seg(drop,0,1);
 if(fall<1)neon(sw(D[3].s,fall*90,fall*fall*620,fall*1.4,cx,760),P.gold,30,fall>0?0:die,1,true);
 const seven=parse(F["7"]).map(p=>p.map(([a,b])=>[x+a*260/6,630+b*260/6]));
 if(drop>.05){const inn=ease(seg(t,7.4,8.6))*(1-ease(seg(t,18,18.6)));neon(sw(seven,0,-(1-inn)*560,0,cx,760),P.white,30,inn>.98?on(t,8.6):0,1,true)}
 const BX=[[470,720],[1470,700],[640,160],[1320,180],[430,520],[1500,460]];
 BX.forEach(([bx,by],i)=>{const a=(t-9-i*1.25);if(a<0||a>2.2||t>18.5)return;const e=1-Math.pow(1-a/2.2,3),col=[P.cyan,P.pink,P.green,P.yellow,P.violet,P.red][i];
  for(let k=0;k<16;k++){const an=k/16*TAU,r0=150*e*.45,r1=150*e;neon([[[bx+Math.cos(an)*r0,by+Math.sin(an)*r0+e*e*30],[bx+Math.cos(an)*r1,by+Math.sin(an)*r1+e*e*55]]],col,7,1-seg(a,1.2,2.2),1)}})
}});
/* 2 */
S.push({name:"Fresh coffee pour",use:"Café menus, shop screens",surf:['brick',[62,32,30]],draw(t){
 frame(t,[255,232,200],1);doodles(['cup','heart','moon','cup','star','bulb','cup','heart'],t,[255,232,200],21);
 letters(text("FRESH",960,190,135),P.orange,21,t,.4,.2);letters(text("COFFEE",960,930,135),P.orange,21,t,1.4,.2);
 const cup=parse("M760 560L800 760Q830 800 900 800L1020 800Q1090 800 1120 760L1160 560L760 560"),han=parse("M1150 600Q1280 590 1250 680Q1220 750 1128 725"),sau=parse("M700 815Q960 870 1220 815");
 [cup,han,sau].forEach(s=>neon(s,P.white,18,on(t,.2),1,true));
 const pour=seg(t,3,3.5)*(1-seg(t,9,9.5)),lvl=ease(seg(t,3.3,9.4))*(1-ease(seg(t,17,19.4)));
 neon(parse("M880 300L1000 300Q1040 300 1040 340L1040 390L990 390L975 350L880 350L880 300"),P.cyan,14,on(t,2.4));
 if(pour>0)for(let k=0;k<3;k++){const pts=[];for(let i=0;i<=20;i++){const y=395+i/20*(775-190*lvl-395)*pour;pts.push([1005+k*12+Math.sin(y/30-t*TAU*3+k*2)*4,y])}neon([pts],P.gold,7,1)}
 for(let i=0;i<7;i++){const y=780-i*30,f=clamp(lvl*7-i);if(f<=0)continue;const hw=(y-560)/200*-40+197-i*0;const half=137+(800-y)*.17;
  const p=[];for(let k=0;k<=30;k++){const x=960-half*f+2*half*f*k/30;p.push([x,y+Math.sin(k*.6+t*TAU*1.5+i)*5])}neon([p],i>4?P.gold:P.orange,11,.95)}
 for(let k=0;k<3;k++){const p=[];for(let i=0;i<=30;i++){const u=i/30;p.push([870+k*90+Math.sin(u*9-t*TAU*.6+k*2)*26*u,535-u*200])}
  const ph=(t*.75-k*.33+3)%1;neon([p],P.white,10,lvl>.5?(.35+.65*Math.sin(ph*Math.PI)):0,clamp(ph*1.8))}
}});
/* 3 */
S.push({name:"Game on neon rally",use:"Gaming streams, esports intros",surf:['peg',[20,22,34]],draw(t){
 frame(t,[200,220,255],2);doodles(['pad','bolt','star','pad','bolt','star','pad','note'],t,[200,220,255],31);
 const tri=u=>1-Math.abs((u%2+2)%2-1);const period=2.5,u=t/period;
 const bx=360+tri(u)*1200,by=240+tri(t/DUR*14+.3)*600;
 const L=[...text("GAME",960,420,220,1.6),...text("ON",960,740,220,1.6)],cols=[P.green,P.cyan,P.blue,P.violet,P.pink,P.red];
 L.forEach((l,i)=>{const mid=l.x+l.w/2,hit=Math.abs(bx-mid);let last=9;for(let k=0;k<60;k++){const tt=(t-k*.05+DUR)%DUR;if(Math.abs(360+tri(tt/period)*1200-mid)<50){last=k*.05;break}}
  neon(l.s,cols[i],27,t>.8&&t<19.4?.35+.65*Math.exp(-last*1.3):0,1,true)});
 const hy=k=>240+tri(k*period/DUR*14+.3)*600;
 const pad=(x,s)=>{const k=Math.floor((u-s)/2)*2+s,y=hy(k)+(hy(k+2)-hy(k))*ease((u-k)/2);neon([[[x,y-80],[x,y+80]]],s?P.pink:P.green,28)};
 pad(320,0);pad(1600,1);
 for(let k=12;k>0;k--){const tt=(t-k*.025+DUR)%DUR;dot(360+tri(tt/period)*1200,240+tri(tt/DUR*14+.3)*600,20-k*1.3,P.yellow,.35-k*.025)}
 spark(bx,by,P.yellow,1.6);
 for(let y=130;y<980;y+=90)neon([[[960,y],[960,y+30]]],P.white,6,.18)
}});
/* 4 */
S.push({name:"Mega sale swinging sign",use:"Retail promos, Black Friday ads",surf:['concrete',[54,56,62]],draw(t){
 frame(t,[255,245,180],0);doodles(['bag','star','gift','bolt','bag','heart','gift','star'],t,[255,245,180],41);
 const ang=Math.sin(t/DUR*TAU*6)*.09,px=960,py=60;
 const R=Sx=>Sx.map(p=>p.map(([x,y])=>{const c=Math.cos(ang),s=Math.sin(ang),u=x-px,v=y-py;return[px+u*c-v*s,py+u*s+v*c]}));
 chalk(R([[[960,60],[620,260]],[[960,60],[1300,260]]]),t,WH,5,.9,7);dot(960,62,14,P.white,.9);
 const box=parse("M520 260L1400 260Q1450 260 1450 310L1450 900Q1450 950 1400 950L520 950Q470 950 470 900L470 310Q470 260 520 260");
 neon(R(box),P.violet,17,on(t,.3));
 letters(text("MEGA",960,390,130).map(l=>({s:R(l.s)})),P.cyan,20,t,.8,.18);
 letters(text("SALE",960,580,170).map(l=>({s:R(l.s)})),P.red,27,t,1.8,.22);
 const beat=t>3&&t<19.5?(Math.floor(t*2)%8<6?1:(Math.floor(t*8)%2)):0;
 neon(R(flat(text("50% OFF",960,805,140,1.5))),P.yellow,21,beat,1,true);
 /* chasing bulbs round the sign */
 const B=[];for(let x=505;x<=1415;x+=65)B.push([x,230]);for(let y=290;y<=950;y+=66)B.push([1482,y]);for(let x=1415;x>=505;x-=65)B.push([x,980]);for(let y=950;y>=290;y-=66)B.push([438,y]);
 R([B])[0].forEach(([x,y],i)=>dot(x,y,11,P.gold,(i+Math.floor(t*8))%4<2?1:.18))
}});
/* 5 */
S.push({name:"Birthday candles wish",use:"Birthday greetings, party screens",surf:['wood',[58,34,26]],draw(t){
 frame(t,[255,220,235],1);doodles(['balloon','gift','star','heart','balloon','note','gift','balloon'],t,[255,220,235],51);
 letters(text("HAPPY",960,190,120),P.cyan,18,t,.3,.14);letters(text("BIRTHDAY",960,370,130),P.pink,20,t,1,.14);
 neon(parse("M600 690L600 900L1320 900L1320 690Q1320 660 1290 660L630 660Q600 660 600 690"),P.violet,17,on(t,.2));
 const drip=[];for(let i=0;i<=120;i++){const x=600+i*6;drip.push([x,730+Math.pow(Math.abs(Math.sin(i/120*Math.PI*8)),.6)*42])}
 neon([drip],P.white,11,on(t,.6));neon([[[520,925],[1400,925]]],P.gold,14,on(t,.5));
 const C=[P.green,P.yellow,P.blue,P.red,P.cyan];
 for(let i=0;i<5;i++){const x=720+i*120;neon([[[x,645],[x,545]]],C[i],20,on(t,2+i*.2),1,true);
  const lit=4+i*.8,out=13+i*.06,re=17+i*.2;const f=(t>lit&&t<out)||(t>re&&t<19.5);
  const lean=t>12.4&&t<out?(t-12.4)*55:0,fl=Math.sin(t*TAU*4+i*2)*6;
  if(f){neon([parse(`M${x} 525Q${x-32} 505 ${x-10+lean*.4} 478Q${x+lean} 450 ${x+fl+lean} 438Q${x+6+lean} 470 ${x+22+lean*.4} 490Q${x+32} 515 ${x} 525`)[0]],P.orange,11);dot(x+lean*.25,500,13,P.yellow)}
  if(t>out&&t<out+2.8){const a=(t-out)/2.8,p=[];for(let k=0;k<=24;k++){const u=k/24;p.push([x+Math.sin(u*10+i-t*3)*20*u+a*60*u,530-u*190*Math.min(1,a*2)])}chalk([p],t,WH,6,(1-a)*.7,61+i)}}
 if(t>14&&t<18){const r=rnd(5);for(let i=0;i<70;i++){const a=r()*TAU,v=250+r()*650,q=t-14,d=(1-Math.exp(-q*1.8))*v,x=960+Math.cos(a)*d,y=520+Math.sin(a)*d*.6+q*q*40,an=a+q*4*(r()-.5)*3;
   neon([[[x,y],[x+Math.cos(an)*22,y+Math.sin(an)*22]]],C[i%5],7,1-seg(q,2.6,4))}}
}});
/* 6 */
S.push({name:"Just married one line",use:"Wedding films, save the dates",surf:['plaster',[84,48,62]],draw(t){
 frame(t,[255,235,225],2);doodles(['heart','ring','star','heart','ring','heart','balloon','note'],t,[255,235,225],71);
 const fade=1-seg(t,18.6,19.6),pen=(Sx,col,w,a,b,h)=>{const pr=seg(t,a,b);const tip=neon(Sx,col,w,fade,pr,h);if(tip&&pr<1&&pr>0)spark(tip[0],tip[1],col,1.4)};
 pen([circ(875,300,120,Math.PI*.5,Math.PI*2.5)],P.gold,19,.4,2.8,true);pen([circ(1045,300,120,Math.PI,Math.PI*3)],P.white,19,2.8,5.2,true);
 pen([parse("M1045 180L1015 140L1035 112L1055 112L1075 140L1045 180")[0]],P.cyan,11,5.2,6);
 pen(flat(text("JUST",960,580,150,1.8)),P.pink,23,6,8.6,true);pen(flat(text("MARRIED",960,805,160,1.8)),P.pink,24,8.6,13,true);
 pen([parse("M460 930Q700 1000 900 945Q960 915 935 900Q900 890 960 960Q1020 890 985 900Q960 915 1020 945Q1220 1000 1460 930")[0]],P.red,10,13,15.5);
 const r=rnd(9);for(let i=0;i<14;i++){const x=480+r()*960,ph=(t/DUR*3+r())%1,y=1010-ph*900;if(t>13&&t<19){const s=.28+r()*.2;neon(svg(I.heart,x+Math.sin(ph*14+i)*30,y,s),i%2?P.red:P.pink,6,Math.sin(ph*Math.PI)*seg(t,13,14)*fade)}}
}});
/* 7 */
S.push({name:"Podcast on air waveform",use:"Podcast intros, radio promos",surf:['foam',[30,30,36]],draw(t){
 frame(t,[255,210,210],0);doodles(['mic','note','bolt','mic','note','star','mic','bulb'],t,[255,210,210],81);
 const live=t>1.2&&t<19.4;
 neon(parse("M640 130L1280 130Q1350 130 1350 200L1350 330Q1350 400 1280 400L640 400Q570 400 570 330L570 200Q570 130 640 130"),P.red,18,on(t,.3));
 letters(text("ON AIR",1010,265,140),P.red,23,t,.8,.16);dot(650,265,27,P.red,live&&Math.floor(t)%2===0?1:.2);
 const env=live?seg(t,1.2,2.5)*(1-seg(t,18.4,19.4)):0;
 const amp=i=>{const w=t/DUR*TAU;return env*(.12+.88*Math.abs(Math.sin(w*23+i*.55)*Math.sin(w*9-i*.21)*.7+Math.sin(w*41+i*1.7)*.3))*Math.pow(Math.sin((i+1)/34*Math.PI),.8)};
 for(let i=0;i<33;i++){const x=480+i*30,h=14+amp(i)*190,u=i/32,col=[255*u+20*(1-u)|0,235*(1-u)+30*u|0,255-55*u|0];neon([[[x,610-h],[x,610+h]]],col,15,live?1:.1)}
 letters(text("THE PODCAST",960,900,105),P.yellow,16,t,2.2,.12);
 for(let s of[-1,1])for(let k=0;k<3;k++){const ph=(t*.8-k/3+9)%1;neon([circ(960+s*540,610,50+k*42,s>0?-.8:Math.PI-.8,s>0?.8:Math.PI+.8)],P.cyan,12,env*(.2+.8*(Math.floor(t*4)%3>=k?1:0)))}
}});
/* 8 */
S.push({name:"Health first heartbeat",use:"Clinics, pharmacy displays",surf:['tile',[18,70,76]],draw(t){
 frame(t,[215,255,245],2);doodles(['pill','heart','cross','flask','pill','cross','heart','bulb'],t,[215,255,245],91);
 const beat=(t*1)%1,thump=1+.09*Math.exp(-beat*9)+.05*Math.exp(-Math.abs(beat-.28)*18);
 neon(svg("M-30 -90L30 -90L30 -30L90 -30L90 30L30 30L30 90L-30 90L-30 30L-90 30L-90 -30L-30 -30L-30 -90",960,250,1.45*thump),P.green,21,on(t,.5),1,true);
 const ecg=x=>{const u=((x%480)+480)%480;const g=(c,w,a)=>a*Math.exp(-Math.pow((u-c)/w,2));return 560-(g(120,26,30)+g(215,9,-35)+g(236,9,150)+g(258,9,-60)+g(350,34,45))};
 const p=[];for(let x=250;x<=1670;x+=4)p.push([x,ecg(x)]);
 const head=250+((t/5)%1)*1420;neon([p],P.red,13,0);
 for(let k=0;k<24;k++){const b=head-(k+1)*32,a=head-k*32;const q=[];for(let x=b;x<=a+1;x+=4){const xx=250+((x-250)%1420+1420)%1420;if(q.length&&xx<q[q.length-1][0]){neon([q.slice()],P.red,13,1-k/24);q.length=0}q.push([xx,ecg(xx)])}neon([q],P.red,13,1-k/24)}
 spark(head,ecg(head),P.red,1.3);
 letters(text("HEALTH",960,745,140),P.white,22,t,1,.15);letters(text("FIRST",960,915,110),P.cyan,18,t,2,.15)
}});
/* 9 */
S.push({name:"Science fair liquid light",use:"School events, STEM channels",surf:['grid',[20,52,42]],draw(t){
 frame(t,WH,0);doodles(['flask','bulb','bolt','star','flask','plane','bulb','star'],t,WH,101);
 const lvl=ease(seg(t,1,9))*(1-ease(seg(t,17,19.6)));
 const liquid=(L,col,w,top,bot)=>{const Sx=flat(L);neon(Sx,col,w,0);const y=bot-(bot-top+w*2)*lvl;
  const clip=g=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,y+Math.sin(x/55+t*TAU)*9);g.lineTo(W,H);g.closePath();g.clip()};
  X.save();g4.save();clip(X);clip(g4);neon(Sx,col,w,lvl>.001?1:0,1,true);X.restore();g4.restore()};
 liquid(text("SCIENCE",960,370,210,1.6),P.green,32,265,475);liquid(text("FAIR",960,700,230,1.8),P.cyan,34,585,815);
 const r=rnd(12);for(let i=0;i<46;i++){const x=430+r()*1060,ph=(t/DUR*(4+(i%3))+r())%1,y=930-ph*760,s=5+r()*11;
  if(lvl>.1)neon([circ(x+Math.sin(ph*20+i)*14,y,s)],i%3?P.green:P.yellow,4,Math.sin(ph*Math.PI)*lvl)}
 const e=[960,920];for(let k=0;k<3;k++){const a=k*Math.PI/3,c=Math.cos(a),s=Math.sin(a),orb=q=>[e[0]+Math.cos(q)*150*c-Math.sin(q)*46*s,e[1]+Math.cos(q)*150*s*.55+Math.sin(q)*46*c];
  neon([Array.from({length:61},(_,i)=>orb(i/60*TAU))],P.violet,7,on(t,3+k*.4));if(t>4&&t<19.5)spark(...orb(t/DUR*TAU*(7+k*2)+k*2),P.yellow,.8)}
 dot(960,920,16,P.pink,on(t,3))
}});
/* 10 */
S.push({name:"Grand opening ribbon cut",use:"Store launches, event reveals",surf:['velvet',[72,10,30]],draw(t){
 frame(t,[255,230,170],1);doodles(['star','gift','balloon','star','bag','balloon','star','heart'],t,[255,230,170],111);
 const cut=ease(seg(t,7,8.4))*(1-ease(seg(t,17.6,19))),lit=t>8&&t<17.6;
 letters(text("GRAND",960,245,160,1.8),P.gold,25,t,8.2,.14);letters(text("OPENING",960,840,160,1.8),P.gold,25,t,9,.14);
 if(!(lit)){neon(flat(text("GRAND",960,245,160,1.8)),P.gold,25,0);neon(flat(text("OPENING",960,840,160,1.8)),P.gold,25,0)}
 const rib=(s,dy)=>{const hx=s<0?90:1830,pts=[];for(let i=0;i<=40;i++){const u=i/40,len=870*u,a=cut*1.25*(u*.35+.65);pts.push([hx-s*Math.cos(a)*len,515+dy+Math.sin(a)*len*.6+Math.sin(u*10-t*TAU)*7*u+cut*u*u*140])}return pts};
 for(const s of[-1,1]){neon([rib(s,0)],P.red,19);neon([rib(s,70)],P.red,19)}
 const sx=960,sy=t<7?-120+ease(seg(t,3,6))*670:550-ease(seg(t,8.4,10))*700,snap=t<6?1:t<7?.6+.4*Math.abs(Math.cos(t*9)):ease(seg(t,7,7.2))*0+(t<8.4?.05:1);
 if(t>3&&t<10)for(const s of[-1,1]){const a=s*.55*snap,c=Math.cos(a),n=Math.sin(a),T=p=>p.map(([x,y])=>[sx+x*c-y*n,sy+x*n+y*c]);neon([T([[0,0],[0,-190]])],P.white,15);neon([T([[0,0],[s*30,70]]),T(circ(s*48,112,42))],P.cyan,15)}
 if(t>7&&t<8){const a=t-7;for(let k=0;k<14;k++){const an=k/14*TAU;neon([[[960+Math.cos(an)*(40+a*220),550+Math.sin(an)*(40+a*220)],[960+Math.cos(an)*(90+a*330),550+Math.sin(an)*(90+a*330)]]],P.white,9,1-a)}}
 if(lit){const r=rnd(31);for(let i=0;i<26;i++){const x=300+r()*1320,y=100+r()*880;if(y>130&&y<360&&x>520&&x<1400)continue;const b=Math.sin(t*TAU*(1+i%3)*.5+r()*9);if(b>.55)neon([[[x-13,y],[x+13,y]],[[x,y-13],[x,y+13]]],P.white,4,(b-.55)/.45)}}
 /* footlights */
 for(let i=0;i<9;i++){const x=640+i*80;dot(x,990,12,P.gold,lit?((i+Math.floor(t*6))%3?.3:1):.12)}
}});

function render(ctx,idx,t){t=((t%DUR)+DUR)%DUR;X=ctx;const sc=S[idx],k=ctx.canvas.width/W;
 X.setTransform(k,0,0,k,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;
 sc.bg=sc.bg||surface(...sc.surf);X.drawImage(sc.bg,0,0,W,H);
 g4.setTransform(1,0,0,1,0,0);g4.clearRect(0,0,480,270);g4.setTransform(.25,0,0,.25,0,0);
 sc.draw(t);bloom()}


const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*20;_g.save();render(_g,_i,_t);_g.restore();}
}