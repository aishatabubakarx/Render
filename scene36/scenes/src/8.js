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


const PX=12,PAL=['#ff004d','#ffa300','#ffec27','#29adff','#83769c','#ff77a8'];
const SP=[['0110110','1111111','1111111','0111110','0011100','0001000'],['0001000','0001000','1111111','0111110','0011100','0110110','0100010'],['0011100','0111110','1100011','1111111','0110110','0011100']];
let Q,SH=0;
function init(){const r=RND(113);Q=[];for(let i=0;i<64;i++){const e=edgePt(r,150);Q.push({x:Math.round(e.x/8)*8,y:Math.round(e.y/8)*8,t:r()*3|0,col:PAL[r()*6|0],ph:r(),k:1+(r()*3|0),z:5+(r()*3|0)})}}
function cell(x,y){const idx=Math.floor((x+y)/PX)-SH;c.fillStyle=PAL[((idx%6)+6)%6];c.fillRect(x,y,PX,PX);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x,y,PX,3);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x,y+PX-3,PX,3)}
function ring(ins){const X0=Math.round(FR.x/PX)*PX+ins,Y0=Math.round(FR.y/PX)*PX+ins,X1=Math.round((FR.x+FR.w)/PX)*PX-ins,Y1=Math.round((FR.y+FR.h)/PX)*PX-ins;
 for(let x=X0;x<=X1;x+=PX){cell(x,Y0);cell(x,Y1)}for(let y=Y0+PX;y<Y1;y+=PX){cell(X0,y);cell(X1,y)}}
function spr(m,x,y,z,col){c.fillStyle='rgba(0,0,0,.45)';m.forEach((row,j)=>[...row].forEach((v,i)=>{if(v=='1')c.fillRect(x+i*z+z*.5,y+j*z+z*.5,z,z)}));
 m.forEach((row,j)=>[...row].forEach((v,i)=>{if(v=='1'){c.fillStyle=(i+j==2)?'#fff':col;c.fillRect(x+i*z,y+j*z,z,z)}}))}
function draw(u){
 SH=Math.floor(u*60);const uq=Math.floor(u*120)/120;ring(0);ring(PX);
 Q.forEach((q,i)=>{if(((Math.floor(uq*120)+i*7)%40)<5)return;const oy=Math.round(Math.sin((uq*q.k+q.ph)*T))*6,ox=Math.round(Math.cos((uq*q.k+q.ph)*T))*6;
  const m=SP[q.t];spr(m,Math.round((q.x+ox)/4)*4-(m[0].length*q.z)/2,Math.round((q.y+oy)/4)*4-(m.length*q.z)/2,q.z,q.col)})}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}