window.initialize=async function(_out,_w,_h,_i){


const T=10,TAU=Math.PI*2,$=i=>document.getElementById(i);
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const frac=x=>x-Math.floor(x),lerp=(a,b,k)=>a+(b-a)*k,sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const W1='#ffffff',G='#ffbe0b',B='#bfe6ff';

/* sprites */
const cache={};
function sprite(kind,col){const key=kind+col;if(cache[key])return cache[key];
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);
 const star=(rx,ry,k)=>{g.beginPath();g.moveTo(0,-ry);g.quadraticCurveTo(k*rx,-k*ry,rx,0);g.quadraticCurveTo(k*rx,k*ry,0,ry);g.quadraticCurveTo(-k*rx,k*ry,-rx,0);g.quadraticCurveTo(-k*rx,-k*ry,0,-ry);g.fill()};
 const halo=(r,a)=>{const h=g.createRadialGradient(0,0,0,0,0,r);h.addColorStop(0,col);h.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=h;g.fillRect(-r,-r,2*r,2*r);g.globalAlpha=1;g.fillStyle=col};
 g.fillStyle=col;
 if(kind==='flat')star(118,126,.13);
 else if(kind==='glow'){halo(110,.4);star(104,112,.1)}
 else if(kind==='flare'){halo(70,.65);star(126,126,.025);g.rotate(Math.PI/4);star(58,58,.03);g.rotate(-Math.PI/4);g.fillStyle='#fff';g.beginPath();g.arc(0,0,9,0,TAU);g.fill()}
 else{halo(126,.9);g.beginPath();g.arc(0,0,26,0,TAU);g.fill()}
 return cache[key]=c}
let S=1;
function put(g,kind,col,x,y,r,rot,a){r*=S;if(a<=.01||r<=.3)return;g.globalAlpha=Math.min(1,a);g.save();g.translate(x,y);g.rotate(rot);g.drawImage(sprite(kind,col),-r,-r,2*r,2*r);g.restore()}
const make=(n,seed,fn)=>{const r=rng(seed);return Array.from({length:n},(_,i)=>fn(r,i))};
const base=(r,cols)=>({x:r(),y:r(),o:r(),k:1+(r()*3|0),s:r(),col:cols[r()*cols.length|0],d:r()*TAU,q:r(),v:r()});

/* each loop: draw(g, w, h, u = unit size, t) ; every motion repeats exactly every T seconds */
function field(o){const ps=make(o.n,o.seed,r=>base(r,o.cols));return(g,W,H,u,t)=>{for(const p of ps){
 const life=frac(t/T*p.k+p.o),env=sm(life*5)*sm((1-life)*5);
 const tw=1-o.tw*(.5+.5*Math.sin(TAU*(t/T*(3+(p.q*6|0))+p.v)));
 const big=Math.pow(p.s,o.pow||3),r=u*lerp(o.min,o.max,big);
 const m=life-.5;
 let x=p.x*W+Math.cos(p.d)*o.drift*u*m/p.k+(o.sway||0)*u*Math.sin(TAU*(t/T*2+p.q));
 let y=p.y*H+Math.sin(p.d)*o.drift*u*m/p.k+(o.vy||0)*u*m;
 put(g,o.kind,p.col,x,y,r*env*lerp(1,tw,.6),(p.v-.5)*.7+.25*Math.sin(TAU*(t/T+p.q)),env*lerp(1,tw,.5))}}}

const classic=field({seed:7,n:70,cols:[W1,W1,G,B],kind:'flat',min:4,max:68,pow:2.6,drift:130,tw:.3});

const dustStars=field({seed:21,n:55,cols:['#ffd35a','#ffb000','#fff0b8'],kind:'glow',min:5,max:34,drift:40,vy:-330,sway:14,tw:.6});
const dust=field({seed:22,n:420,cols:['#ffc43a','#ffe39a','#ff9d00'],kind:'dot',min:1.5,max:11,drift:40,vy:-260,sway:20,tw:.8});

const glint=(()=>{const ps=make(58,31,r=>base(r,[W1,'#cfefff','#8fd8ff','#e8e0ff']));return(g,W,H,u,t)=>{for(const p of ps){
 const k=1+(p.q*2|0),l=frac(t/T*k+p.o),e=l<.28?Math.pow(Math.sin(Math.PI*l/.28),2):0;
 const r=u*lerp(22,105,p.s*p.s);put(g,'flare',p.col,p.x*W,p.y*H,r*(.35+.65*e),l*.9,e);
 put(g,'dot',p.col,p.x*W,p.y*H,u*6,0,.25)}}})();

const snow=(()=>{const ps=make(190,41,r=>base(r,[W1,B,'#8ec9ff','#dfe8ff']));return(g,W,H,u,t)=>{for(const p of ps){
 const z=p.s*p.s,n=z>.55?2:1,y=frac(p.y+t/T*n)*1.16-.08,x=p.x*W+u*30*Math.sin(TAU*(t/T*p.k+p.q));
 const tw=.55+.45*Math.sin(TAU*(t/T*(4+(p.v*5|0))+p.o));
 put(g,p.q<.55?'glow':'dot',p.col,x,y*H,u*lerp(3,27,z),Math.sin(TAU*(t/T+p.v))*.8,tw)}}})();

const wand=(()=>{const ps=make(900,51,r=>base(r,['#ffffff','#ffd24a','#ff9de2','#a9e4ff']));
 const path=(a,W,H)=>[W*(.5+.36*Math.sin(TAU*a)),H*(.5+.27*Math.sin(TAU*2*a+.6))];
 return(g,W,H,u,t)=>{const head=t/T*2;ps.forEach((p,i)=>{
  const age=frac(head-i/ps.length),life=.12+.55*p.s;if(age>life)return;const k=age/life;
  const [x,y]=path(head-age,W,H);const sp=u*(14+150*k*p.q);
  put(g,p.v<.4?'glow':'dot',p.col,x+Math.cos(p.d)*sp,y+Math.sin(p.d)*sp+u*90*k*k,u*lerp(3,24,p.o*p.o*p.o)*(1-k*.6),p.v+k*2,Math.min(1,(1-k)*1.6)*(.8+.2*Math.sin(k*30+p.d)))});
  const [x,y]=path(head,W,H);put(g,'dot',W1,x,y,u*75,0,.8);put(g,'flare',W1,x,y,u*90,t/T*TAU,1)}})();

const pop=(()=>{const ps=make(62,61,r=>base(r,['#ff9ecf','#c6a8ff','#9ff5d0','#fff09a','#9fdcff','#ffffff']));return(g,W,H,u,t)=>{for(const p of ps){
 const k=2+(p.q*3|0),l=frac(t/T*k+p.o);if(l>.6)continue;const a=l/.6;
 const c=Math.floor(frac(t/T*k+p.o)*0+Math.floor(t/T*k+p.o))%k;
 const x=frac(p.x+c*.381)*W,y=frac(p.y+c*.557)*H;
 const s=a<.3?sm(a/.3)*1.25:a<.45?lerp(1.25,1,(a-.3)/.15):1-sm((a-.45)/.55);
 put(g,'flat',p.col,x,y,u*lerp(12,52,p.s*p.s)*s,(a-.5)*1.1,1)}}})();

const burst=(()=>{const cols=[[G,'#fff3c4'],[B,W1],['#ff8fc7',W1],['#b6ff9a',W1]];
 const bs=make(14,71,(r,i)=>({x:.14+.72*frac(i*.618+.1),y:.18+.64*frac(i*.383+.3),o:i/14,c:cols[i%4],ps:make(70,100+i,r=>({d:r()*TAU,v:Math.sqrt(r()),s:r(),q:r()}))}));
 return(g,W,H,u,t)=>{for(const b of bs){const age=frac(t/T-b.o)*T;if(age>2.8)continue;const k=age/2.8,e=1-Math.pow(1-k,3);
  const x=b.x*W,y=b.y*H;put(g,'flare',W1,x,y,u*150*(1-k*2.2),k,1-k*2.2);
  for(const p of b.ps){const R=u*470*p.v*e,tw=.65+.35*Math.sin(age*14+p.d*5);
   put(g,p.s>.6?'flat':'dot',b.c[p.q<.6?0:1],x+Math.cos(p.d)*R,y+Math.sin(p.d)*R+u*150*k*k,u*lerp(3,22,p.s*p.s)*(1-k*.5),p.d+k,sm((1-k)*2.6)*tw)}}}})();

const frame=(()=>{const ps=make(230,81,r=>{const p=base(r,[W1,'#ffe08a',G,'#fff6dc']);p.a=r();p.in=Math.pow(r(),2.6);p.side=r()*4|0;return p});return(g,W,H,u,t)=>{for(const p of ps){
 const tw=Math.pow(.5+.5*Math.sin(TAU*(t/T*(2+(p.q*5|0))+p.o)),1.6),d=(.015+p.in*.2)*Math.min(W,H);
 let x=p.side<2?p.a*W:(p.side===2?d:W-d),y=p.side<2?(p.side===0?d:H-d):p.a*H;
 x+=u*14*Math.sin(TAU*(t/T+p.v));y+=u*14*Math.cos(TAU*(t/T+p.q));
 put(g,p.s>.45?'glow':'dot',p.col,x,y,u*lerp(4,34,p.s*p.s*p.s)*(.5+.5*tw),(p.v-.5)*.6,.15+.85*tw)}}})();

const warp=(()=>{const ps=make(230,91,r=>base(r,[W1,W1,B,'#ffd873','#d4b8ff']));return(g,W,H,u,t)=>{const R=Math.hypot(W,H)*.56;for(const p of ps){
 const z=frac(p.o+t/T*(p.k>2?2:1)),d=R*(.05+1.05*z*z*z)*(.35+.9*p.q);
 const x=W/2+Math.cos(p.d)*d,y=H/2+Math.sin(p.d)*d,r=u*lerp(3,34,p.s*p.s)*(.15+1.3*z*z),a=sm(z*3)*sm((1-z)*8);
 for(let j=4;j>0;j--){const z2=Math.max(0,z-j*.012),d2=R*(.05+1.05*z2*z2*z2)*(.35+.9*p.q);put(g,'dot',p.col,W/2+Math.cos(p.d)*d2,H/2+Math.sin(p.d)*d2,r*.35,0,a*.25*(1-j/5))}
 put(g,'glow',p.col,x,y,r,p.v*.5,a)}}})();

const wave=(()=>{const ps=make(1100,95,r=>base(r,[W1,'#7ff0ff','#c79bff','#ff9fd6','#ffe37a']));return(g,W,H,u,t)=>{for(const p of ps){
 const x=p.x,mid=.5+.2*Math.sin(x*5.2+.6),sweep=frac(t/T*2);
 const lag=frac(sweep-x*.72-p.o*.1),e=sm(lag*30)*Math.exp(-lag*3.6);
 const spread=(p.y-.5)+(p.q-.5);const y=(mid+spread*Math.abs(spread)*.42)*H-u*80*lag;
 const tw=.6+.4*Math.sin(TAU*(t/T*(8+(p.v*8|0))+p.q));
 put(g,p.s>.86?'glow':'dot',p.col,x*W+u*20*Math.sin(p.d+lag*5),y,u*lerp(3,38,Math.pow(p.s,6)),p.v-.5,e*tw*2)}}})();

const K=[1,1.9,1.35,1.8,1.6,1.4,1.9,1.7,1.75,1.8];
const L=[['Gold and ice twinkle',classic],['Golden fairy dust',(...a)=>{dust(...a);dustStars(...a)}],['Diamond glints',glint],['Frost fall',snow],['Magic wand trail',wand],['Candy pop',pop],['Celebration bursts',burst],['Gilded frame',frame],['Star warp',warp],['Glitter wave',wave]];

function draw(cv,i,t){const g=cv.getContext('2d'),W=cv.width,H=cv.height,u=Math.min(W,H)/1080;
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);
 g.globalCompositeOperation='lighter';S=K[i];L[i][1](g,W,H,u,((t%T)+T)%T);g.globalAlpha=1}



return (_u)=>{const _t=_u*10;draw(_out,_i,_t);}
}