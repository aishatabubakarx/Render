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


let Bn;
const BC=['#ff3d5a','#ffc83d','#3dd6ff','#ff5ad1','#7a5cff','#ff8a3d'];
function init(){const r=RND(181);Bn=[];for(let i=0;i<30;i++)Bn.push({x:r()<.5?40+r()*300:W-40-r()*300,ph:r(),rx:30+r()*26,sp:1+(r()*2|0),k:1+(r()*2|0),col:BC[r()*6|0]})}
function balloon(x,y,rx,col,sw){const ry=rx*1.22;c.save();c.translate(x,y);
 c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.8;c.beginPath();c.moveTo(0,ry+8);for(let i=1;i<=9;i++)c.lineTo(Math.sin(i*.9+sw)*7*i/9,ry+8+i*13);c.stroke();
 c.beginPath();c.moveTo(0,ry);c.bezierCurveTo(-rx*1.25,ry*.5,-rx*1.1,-ry*1.15,0,-ry);c.bezierCurveTo(rx*1.1,-ry*1.15,rx*1.25,ry*.5,0,ry);
 const g=c.createRadialGradient(-rx*.35,-ry*.4,rx*.1,0,0,ry*1.1);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=col;c.fill();c.fillStyle=g;c.globalAlpha=.9;c.fill();c.globalAlpha=1;
 c.fillStyle=col;c.beginPath();c.moveTo(-6,ry+8);c.lineTo(6,ry+8);c.lineTo(0,ry-1);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-rx*.42,-ry*.45,rx*.16,ry*.28,.5,0,T);c.fill();c.restore()}
function bunting(y0,d,u){const n=34;c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=2;c.beginPath();for(let i=0;i<=n*4;i++){const x=20+i/(n*4)*(W-40),y=y0+d*Math.sin(i/(n*4)*Math.PI)*16;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
 for(let i=0;i<n;i++){const x=20+(i+.5)/n*(W-40),y=y0+d*Math.sin((i+.5)/n*Math.PI)*16,sw=Math.sin((u*2+i*.13)*T)*5;c.fillStyle=BC[i%6];c.beginPath();c.moveTo(x-17,y);c.lineTo(x+17,y);c.lineTo(x+sw,y+d*36);c.closePath();c.fill()}}
function draw(u){
 c.lineCap='round';c.lineWidth=13;for(let j=0;j<4;j++){c.setLineDash([22,58]);c.lineDashOffset=-(u*80*6+j*20);c.strokeStyle=BC[j];rr(FR.x,FR.y,FR.w,FR.h,30);c.stroke()}c.setLineDash([]);
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;rr(FR.x+14,FR.y+14,FR.w-28,FR.h-28,20);c.stroke();
 bunting(24,1,u);bunting(H-24,-1,u);
 Bn.forEach(b=>{const p=fr1(u*b.sp+b.ph),y=H+160-p*(H+360),x=b.x+Math.sin((u*b.k+b.ph)*T)*24;balloon(x,y,b.rx,b.col,(u*2+b.ph)*T)})}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}