window.initialize=async function(_out,_w,_h,_i){

const W=1080,H=1920,D=15,TAU=Math.PI*2,c=_out,g=c.getContext('2d');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const P=Array.from({length:2600},()=>({a:R(),b:R(),c:R(),d:R(),e:R()}));
const fr=x=>x-Math.floor(x),cl=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)};
const sprites={};
function spr(col){if(sprites[col])return sprites[col];const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.15,col);r.addColorStop(.4,col+'55');r.addColorStop(1,col+'00');x.fillStyle=r;x.fillRect(0,0,64,64);return sprites[col]=s}
function dot(x,y,r,col,al=1){if(al<=.01||r<=0)return;g.globalAlpha=cl(al);g.drawImage(spr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
const layer=()=>{const k=document.createElement('canvas');k.width=W;k.height=H;return k};
const tc=layer(),tx=tc.getContext('2d',{willReadFrequently:true});tc.width=W*2;tc.height=H*2;tx.scale(2,2);let pts=[];
const GOLD=['#8a5a14','#ffe9a8','#c98a1e','#fff3c4','#a8701a'],SILVER=['#6d86a8','#ffffff','#a9c4e6','#eaf4ff','#7f99bd'],ROSE=['#9a4a3a','#ffd9c8','#d98a70','#fff0e8','#b06050'];
function text(str,font,size,cols,y,shine,al=1){
 tx.clearRect(0,0,W,H);tx.globalCompositeOperation='source-over';tx.textAlign='center';tx.textBaseline='middle';
 tx.font=`${size}px "${font}", "Z003", "Liberation Serif", serif`;const w=tx.measureText(str).width;if(w>895)tx.font=`${size*895/w}px "${font}", "Z003", "Liberation Serif", serif`;
 const gr=tx.createLinearGradient(80,y-size/2,1000,y+size/2);cols.forEach((k,i)=>gr.addColorStop(i/4,k));tx.fillStyle=gr;tx.fillText(str,W/2,y);
 tx.globalCompositeOperation='source-atop';const sx=-500+fr(shine)*2080,h=tx.createLinearGradient(sx-180,0,sx+180,120);
 h.addColorStop(0,'#fff0');h.addColorStop(.5,'#fffd');h.addColorStop(1,'#fff0');tx.fillStyle=h;tx.fillRect(0,0,W,H);
 g.save();g.globalAlpha=al;g.shadowColor=cols[2];g.shadowBlur=36;g.drawImage(tc,0,0,W,H);g.restore()}
function sample(str,font,size,y){text(str,font,size,GOLD,y,0,0);const d=tx.getImageData(0,0,W,H).data;pts=[];for(let j=0;j<H;j+=7)for(let i=0;i<W;i+=7)if(d[(j*W+i)*4+3]>128)pts.push([i,j])}
function halo(p,n,col,rx,ry,cy){for(let i=0;i<n;i++){const q=P[i],l=fr(q.a+p*(2+(i%3))),an=q.b*TAU,m=Math.sqrt(q.c);
 dot(W/2+Math.cos(an)*rx*m+l*40,cy+Math.sin(an)*ry*m-l*70,3+q.d**4*16,col,Math.sin(l*Math.PI)*(.6+.4*Math.sin(TAU*(p*20+q.e))))}}
function snow(p,n,col,size){for(let i=0;i<n;i++){const q=P[i+900],y=fr(q.b+p*(1+(i%3)))*(H+60)-30;dot(q.a*W+Math.sin(TAU*(p*2+q.c))*40,y,2+q.d**3*size,col,.3+q.e*.6)}}
const fade=p=>ease(p*8)*ease((1-p)*8);

const S=[
{n:'Midnight fireworks',w:'Happy New Year',f:'Allura',draw(p,s){const cs=['#ffb53d','#ff5d73','#63d6ff','#c59bff','#ffe9a8'];
 for(let k=0;k<12;k++){const a=fr(p*3+k/12)/.55;if(a>1)continue;const q=P[k+40],x=200+q.a*1520,y=130+q.b*(k%2?260:820),e=1-(1-a)**3;
 for(let i=0;i<110;i++){const u=P[i+k*110],an=u.a*TAU,r=e*(150+q.c*230)*(.55+u.b*.45);dot(x+Math.cos(an)*r,y+Math.sin(an)*r+a*a*120,9*(1-a)+2,cs[k%5],(1-a)*(.5+u.c))}}
 text(s,this.f,240,GOLD,540,p*4)}},
{n:'Northern lights',w:'Peace on Earth',f:'Pinyon Script',draw(p,s){g.globalCompositeOperation='lighter';['#27e6a0','#2bb8ff','#9d6bff'].forEach((col,k)=>{for(let x=0;x<=W;x+=16){const y=170+k*65+Math.sin(x/260+TAU*(p+k/3))*75+Math.sin(x/97-TAU*p*2)*28;
 const gr=g.createLinearGradient(0,y-150,0,y+170);gr.addColorStop(0,col+'00');gr.addColorStop(.7,col+'38');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(x,y-150,16,320)}});g.globalCompositeOperation='source-over';
 snow(p,260,'#ffffff',6);text(s,this.f,220,SILVER,700,p*2)}},
{n:'Crystal frost',w:'Let It Snow',f:'Allura',draw(p,s){g.lineCap='round';for(let k=0;k<16;k++){const q=P[k+500],a=fr(p+k/16),r=(35+q.c*65)*ease(a*4),x=75+(k>>1)*132+(k%2?0:28),y=k%2?125+q.b*465:1270+q.b*465;
 g.save();g.translate(x,y+a*50);g.rotate(TAU*a/6);g.strokeStyle='#cfeaff';g.lineWidth=3;g.shadowColor='#4aa8ff';g.shadowBlur=18;g.globalAlpha=Math.sin(a*Math.PI);
 for(let i=0;i<6;i++){g.rotate(TAU/6);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r);for(const h of[.4,.7]){g.moveTo(-r*.24,-r*(h+.2));g.lineTo(0,-r*h);g.lineTo(r*.24,-r*(h+.2))}g.stroke()}g.restore()}
 snow(p,320,'#bfe0ff',9);text(s,this.f,216,SILVER,960,p*3)}}
];


const _g=_out.getContext('2d');_g.setTransform(_w/1080,0,0,_w/1080,0,0);
return (_u)=>{const _t=_u*15;_g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);S[2].draw(_u,_i===2?'Let It Snow':'');_g.restore();}
}