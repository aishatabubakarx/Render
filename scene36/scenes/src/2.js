window.initialize=async function(_out,_w,_h,_i){

const W=1920,H=1080,T=Math.PI*2,D=15;
const cv=_out,c=cv.getContext('2d');
let mode=0;cv.addEventListener('click',()=>{mode=(mode+1)%3});
const RND=s=>()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,fr1=x=>((x%1)+1)%1;
const hsl=(h,s,l,a=1)=>`hsla(${((h%360)+360)%360},${s}%,${l}%,${a})`;
const FR={x:110,y:80,w:1700,h:920};
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function perim(p){const {x,y,w,h}=FR,P=2*(w+h);let d=fr1(p)*P;
 if(d<w)return{x:x+d,y,nx:0,ny:-1};d-=w;
 if(d<h)return{x:x+w,y:y+d,nx:1,ny:0};d-=h;
 if(d<w)return{x:x+w-d,y:y+h,nx:0,ny:1};d-=w;
 return{x,y:y+h-d,nx:-1,ny:0}}
function edgePt(r,sp){const p=r(),q=perim(p),o=(r()+r()+r()-1.5)/1.5*sp;return{p,x:q.x+q.nx*o,y:q.y+q.ny*o,nx:q.nx,ny:q.ny}}
function neon(pathFn,cols,w,u,rot,k){k=k==null?1:k;rot=rot==null?1:rot;const a=u*T*rot,r=900;
 const g=c.createLinearGradient(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r*.6,W/2-Math.cos(a)*r,H/2-Math.sin(a)*r*.6);
 cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));
 c.save();c.lineJoin='round';c.lineCap='round';c.strokeStyle=g;
 [[w*8,.08],[w*4.5,.14],[w*2.2,.3]].forEach(([lw,al])=>{c.globalAlpha=al*k;c.lineWidth=lw;pathFn();c.stroke()});
 c.globalAlpha=k;c.lineWidth=w;pathFn();c.stroke();
 c.globalAlpha=.85*k;c.lineWidth=w*.35;c.strokeStyle='#fff';pathFn();c.stroke();c.restore()}
function heartP(s){c.beginPath();c.moveTo(0,s*.9);c.bezierCurveTo(-s*1.3,s*.1,-s*.9,-s*.95,0,-s*.3);c.bezierCurveTo(s*.9,-s*.95,s*1.3,s*.1,0,s*.9);c.closePath()}
function petalP(s){c.beginPath();c.moveTo(0,s);c.bezierCurveTo(-s*.9,s*.4,-s*.7,-s*.8,-s*.18,-s);c.lineTo(0,-s*.78);c.lineTo(s*.18,-s);c.bezierCurveTo(s*.7,-s*.8,s*.9,s*.4,0,s);c.closePath()}
function sparkle(x,y,s,a,col){col=col||'#fff';c.save();c.translate(x,y);c.globalAlpha=a;c.fillStyle=col;c.beginPath();
 for(let i=0;i<8;i++){const r=i%2?s*.13:s,t=i*Math.PI/4;c.lineTo(Math.cos(t)*r,Math.sin(t)*r)}c.closePath();c.fill();
 c.globalAlpha=a*.28;c.beginPath();c.arc(0,0,s*.4,0,T);c.fill();c.restore()}
const _cc={};function rgb(col){if(_cc[col])return _cc[col];c.save();c.fillStyle=col;const v=c.fillStyle;c.restore();let r;if(v[0]=='#')r=[parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16)];else r=v.match(/[\d.]+/g).slice(0,3).map(Number);return _cc[col]=r.join(',')}
function glowDot(x,y,r,col,a){const k=rgb(col),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${k},1)`);g.addColorStop(.35,`rgba(${k},.4)`);g.addColorStop(1,`rgba(${k},0)`);c.save();c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,T);c.fill();c.restore()}
function bgFill(){if(mode==0){c.fillStyle='#12c64a';c.fillRect(0,0,W,H)}else if(mode==1){c.fillStyle='#000';c.fillRect(0,0,W,H)}else{for(let y=0;y<H;y+=40)for(let x=0;x<W;x+=40){c.fillStyle=((x+y)/40)%2?'#2a2a30':'#3a3a42';c.fillRect(x,y,40,40)}}}
const FZ=/#t(\d+(?:\.\d+)?)/.exec(location.hash);
function loop(now){const u=FZ?(+FZ[1]%D)/D:((now/1000)%D)/D;bgFill();c.save();draw(u);c.restore();if(!FZ)requestAnimationFrame(loop)}


let P;
function init(){const r=RND(41);P=[];for(let i=0;i<150;i++)P.push({x:r()<.5?r()*380-100:W-r()*380-100,ph:r(),s:8+r()*14,sp:1+(r()*2|0),k:1+(r()*2|0),rv:1+(r()*2|0),h:335+r()*20,l:76+r()*16})}
function blossom(x,y,s,u,ph){c.save();c.translate(x,y);c.rotate((u+ph)*T*.5);
 for(let i=0;i<5;i++){c.save();c.rotate(i*T/5);c.translate(0,-s*.55);const g=c.createLinearGradient(0,-s,0,s*.4);g.addColorStop(0,'#ffe3ef');g.addColorStop(1,'#ff8fba');c.fillStyle=g;petalP(s*.62);c.fill();c.restore()}
 c.strokeStyle='#d6336c';c.fillStyle='#ffd24a';c.lineWidth=1.4;for(let i=0;i<8;i++){const a=i*T/8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*s*.32,Math.sin(a)*s*.32);c.stroke();c.beginPath();c.arc(Math.cos(a)*s*.32,Math.sin(a)*s*.32,2,0,T);c.fill()}c.restore()}
function draw(u){
 neon(()=>rr(FR.x,FR.y,FR.w,FR.h,70),['#ffb7d5','#ff7eb6','#fff0f6','#ff9ccd','#ffb7d5'],5,u,1,1);
 neon(()=>rr(FR.x+16,FR.y+16,FR.w-32,FR.h-32,56),['#fff0f6','#ffc2dc','#fff0f6'],1.5,u,-1,.8);
 [[FR.x+8,FR.y+8],[FR.x+FR.w-8,FR.y+8],[FR.x+8,FR.y+FR.h-8],[FR.x+FR.w-8,FR.y+FR.h-8]].forEach((q,i)=>blossom(q[0],q[1],52+6*Math.sin((u*2+i/4)*T),u,i/4));
 P.forEach(p=>{const q=fr1(u*p.sp+p.ph),y=-60+q*(H+120),x=p.x+q*420-110+Math.sin((u*p.k+p.ph)*T)*40,a=(u*p.rv+p.ph)*T;
  c.save();c.translate(x,y);c.rotate(a);c.scale(.35+.65*Math.abs(Math.cos(a*2+p.ph*7)),1);c.globalAlpha=.92;
  const g=c.createLinearGradient(0,-p.s,0,p.s);g.addColorStop(0,hsl(p.h,100,p.l+10));g.addColorStop(1,hsl(p.h,90,p.l-8));c.fillStyle=g;petalP(p.s);c.fill();c.restore()})}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}