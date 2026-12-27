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


let Hx,Dg;
function init(){const r=RND(131);Hx=[];Dg=[];for(let i=0;i<46;i++){const e=edgePt(r,190);Hx.push({...e,s:9+r()*22,ph:r(),k:r()<.5?1:-1,a:1+(r()*2|0),dot:r()<.3,al:.35+r()*.5})}
 for(let i=0;i<28;i++){const e=edgePt(r,110);Dg.push({...e,ph:r()})}}
function hex(s){c.beginPath();for(let i=0;i<6;i++){const a=i*T/6;i?c.lineTo(Math.cos(a)*s,Math.sin(a)*s):c.moveTo(Math.cos(a)*s,Math.sin(a)*s)}c.closePath()}
function draw(u){
 neon(()=>rr(FR.x,FR.y,FR.w,FR.h,0),['#38f5ff','#1b8dff','#38f5ff'],1.8,u,1,.8);
 const bl=96;[[FR.x,FR.y,1,1],[FR.x+FR.w,FR.y,-1,1],[FR.x,FR.y+FR.h,1,-1],[FR.x+FR.w,FR.y+FR.h,-1,-1]].forEach(q=>neon(()=>{c.beginPath();c.moveTo(q[0],q[1]+q[3]*bl);c.lineTo(q[0],q[1]);c.lineTo(q[0]+q[2]*bl,q[1])},['#38f5ff','#ffffff','#38f5ff'],6,u,1,1));
 c.lineWidth=2;c.strokeStyle='#38f5ff';
 for(let x=FR.x+20;x<FR.x+FR.w-10;x+=20){const m=((x-FR.x)/20)%5==0,L=m?18:9;c.globalAlpha=.3+.5*(.5+.5*Math.sin(((x-FR.x)/FR.w*4-u*2)*T));c.beginPath();c.moveTo(x,FR.y-6);c.lineTo(x,FR.y-6-L);c.moveTo(x,FR.y+FR.h+6);c.lineTo(x,FR.y+FR.h+6+L);c.stroke()}
 for(let y=FR.y+20;y<FR.y+FR.h-10;y+=20){const m=((y-FR.y)/20)%5==0,L=m?18:9;c.globalAlpha=.3+.5*(.5+.5*Math.sin(((y-FR.y)/FR.h*3-u*2)*T));c.beginPath();c.moveTo(FR.x-6,y);c.lineTo(FR.x-6-L,y);c.moveTo(FR.x+FR.w+6,y);c.lineTo(FR.x+FR.w+6+L,y);c.stroke()}
 c.globalAlpha=1;
 [[1,0],[-2,.5]].forEach(([sp,o])=>{const dir=Math.sign(sp);for(let j=36;j>=0;j--){const t=j/36,q=perim(u*sp+o-dir*j*.0028);c.globalAlpha=Math.pow(1-t,1.5);c.fillStyle=t<.05?'#fff':'#38f5ff';c.fillRect(q.x-5*(1-t)-1,q.y-5*(1-t)-1,10*(1-t)+2,10*(1-t)+2)}const q=perim(u*sp+o);c.globalAlpha=1;glowDot(q.x,q.y,38,'#38f5ff',.9)});
 c.globalAlpha=1;Hx.forEach(h=>{c.save();c.translate(h.x+Math.sin((u*h.a+h.ph)*T)*16,h.y+Math.cos((u+h.ph)*T)*16);c.rotate(h.k*(u+h.ph)*T);c.strokeStyle='#8ff9ff';c.globalAlpha=h.al;c.lineWidth=2;hex(h.s);c.stroke();if(h.dot){c.fillStyle='#fff';c.beginPath();c.arc(0,0,2.4,0,T);c.fill()}c.restore()});
 c.font='14px ui-monospace,Menlo,Consolas,monospace';c.fillStyle='#8ff9ff';Dg.forEach((d,i)=>{const st=(Math.floor(u*30)+Math.floor(d.ph*30))%30;const s=(((i+1)*2654435761+st*40503)>>>0).toString(16).slice(0,4).toUpperCase();c.globalAlpha=.35+.55*((st%7)<5);c.fillText(s,d.x,d.y)});c.globalAlpha=1}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}