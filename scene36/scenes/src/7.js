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


let Bt,Or;
function init(){const r=RND(97);Bt=[];for(let i=0;i<16;i++)Bt.push({ph:r(),sp:1+(r()*2|0),dir:r()<.5?1:-1,y:r()<.5?20+r()*170:H-20-r()*170,s:22+r()*26,k:1+(r()*2|0),fl:22+(r()*3|0)*2});
 Or=[];for(let i=0;i<46;i++){const e=edgePt(r,170);Or.push({...e,ph:r(),k:1+(r()*3|0),s:5+r()*10})}}
function web(cx,cy,sx,sy){c.save();c.translate(cx,cy);c.scale(sx,sy);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.6;
 const n=6,sp=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;sp.push(a);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*230,Math.sin(a)*230);c.stroke()}
 for(let k=1;k<=5;k++){const R=k*44;for(let i=0;i<n;i++){const a0=sp[i],a1=sp[i+1],am=(a0+a1)/2;c.beginPath();c.moveTo(Math.cos(a0)*R,Math.sin(a0)*R);c.quadraticCurveTo(Math.cos(am)*R*.8,Math.sin(am)*R*.8,Math.cos(a1)*R,Math.sin(a1)*R);c.stroke()}}c.restore()}
function bat(s,fl){c.beginPath();c.ellipse(0,0,s*.22,s*.34,0,0,T);c.fill();
 for(const d of[-1,1]){c.beginPath();c.moveTo(0,-s*.1);c.bezierCurveTo(d*s*.4,-s*.4-fl*s*.5,d*s*.8,-s*.25-fl*s*.6,d*s*1.1,-s*.05-fl*s*.8);c.quadraticCurveTo(d*s*.85,s*.05-fl*s*.3,d*s*.7,s*.12-fl*s*.2);c.quadraticCurveTo(d*s*.5,-fl*s*.1,d*s*.35,s*.22);c.quadraticCurveTo(d*s*.2,s*.05,0,s*.2);c.closePath();c.fill()}
 c.beginPath();c.moveTo(-s*.14,-s*.28);c.lineTo(-s*.1,-s*.5);c.lineTo(-s*.02,-s*.32);c.lineTo(s*.02,-s*.32);c.lineTo(s*.1,-s*.5);c.lineTo(s*.14,-s*.28);c.closePath();c.fill()}
function draw(u){
 neon(()=>rr(FR.x,FR.y,FR.w,FR.h,22),['#ff7a00','#b44bff','#ff7a00','#7a2bd1','#ff7a00'],5,u,1,.95);
 web(FR.x,FR.y,1,1);web(FR.x+FR.w,FR.y,-1,1);web(FR.x,FR.y+FR.h,1,-1);web(FR.x+FR.w,FR.y+FR.h,-1,-1);
 Or.forEach(o=>{const a=.3+.5*(.5+.5*Math.sin((u*o.k+o.ph)*T));glowDot(o.x+Math.sin((u+o.ph)*T)*20,o.y+Math.cos((u*o.k+o.ph)*T)*20,o.s*4,'#c27bff',a)});
 Bt.forEach(b=>{const p=fr1(u*b.sp+b.ph),x=b.dir>0?-100+p*(W+200):W+100-p*(W+200),y=b.y+Math.sin((u*b.k+b.ph)*T)*38,fl=Math.sin((u*b.fl+b.ph)*T);
  c.save();c.translate(x,y);c.scale(b.dir,1);c.rotate(Math.sin((u*b.k+b.ph)*T)*.12);c.fillStyle='#150a26';c.strokeStyle='#a24bff';c.lineWidth=2;c.lineJoin='round';bat(b.s,fl);c.stroke();
  c.fillStyle='#ffb23d';c.beginPath();c.arc(-b.s*.06,-b.s*.3,1.8,0,T);c.arc(b.s*.06,-b.s*.3,1.8,0,T);c.fill();c.restore()})}

init();

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*15;_g.save();bgFill();draw(_u);_g.restore();}
}