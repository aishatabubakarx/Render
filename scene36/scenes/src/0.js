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


let S;
function init(){const r=RND(23);S=[];for(let i=0;i<200;i++)S.push({x:r()<.5?r()*350:W-r()*350,ph:r(),s:2+r()*r()*17,sp:1+(r()*2|0),k:1+(r()*2|0)})}
function flake(s){c.lineWidth=Math.max(1.2,s*.12);for(let i=0;i<6;i++){c.save();c.rotate(i*T/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-s);c.moveTo(0,-s*.55);c.lineTo(s*.3,-s*.82);c.moveTo(0,-s*.55);c.lineTo(-s*.3,-s*.82);c.stroke();c.restore()}}
function aur(y0,d,hue,ph,u){c.beginPath();c.moveTo(0,y0);for(let x=0;x<=W;x+=24)c.lineTo(x,y0+Math.sin((x/W*2+u)*T+ph)*16);c.lineTo(W,y0+d);c.lineTo(0,y0+d);c.closePath();
 const g=c.createLinearGradient(0,y0,0,y0+d);g.addColorStop(0,hsl(hue,100,62,.75));g.addColorStop(1,hsl(hue,100,62,0));c.fillStyle=g;c.fill()}
function draw(u){
 aur(8,120,170,0,u);aur(4,100,285,2,u);aur(H-8,-120,200,1,u);aur(H-4,-100,150+130,4,u);
 neon(()=>rr(FR.x,FR.y,FR.w,FR.h,10),['#baf3ff','#ffffff','#6ec8ff','#ffffff','#baf3ff'],4,u,1,.95);
 neon(()=>rr(FR.x+14,FR.y+14,FR.w-28,FR.h-28,4),['#ffffff','#9fdcff','#ffffff'],1.2,u,-1,.7);
 c.strokeStyle='#fff';c.fillStyle='#fff';
 S.forEach(f=>{const p=fr1(u*f.sp+f.ph),y=-30+p*(H+60),x=f.x+Math.sin((u*f.k+f.ph)*T)*30;
  c.save();c.translate(x,y);c.rotate((u+f.ph)*T);c.globalAlpha=.55+f.s/40;
  if(f.s>7.5)flake(f.s);else{c.beginPath();c.arc(0,0,f.s*.5+1,0,T);c.fill()}c.restore()});
 for(let i=0;i<12;i++){const q=perim(i/12+u*(i%2?1:-1)),s=16+12*Math.abs(Math.sin((u*4+i*.37)*T));sparkle(q.x,q.y,s,.9,'#e8fbff')}}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}