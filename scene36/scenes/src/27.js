window.initialize=async function(_out,_w,_h,_i){

const W=1920,H=1080,TAU=Math.PI*2,$=id=>document.getElementById(id);
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mod=x=>((x%1)+1)%1;
function poly(pts,closed=true){
 const p=closed?[...pts,pts[0]]:pts,L=[0];
 for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 const T=L[L.length-1];
 return u=>{const d=u*T;let i=1;while(i<p.length-1&&L[i]<d)i++;
  const a=p[i-1],b=p[i],l=L[i]-L[i-1],f=(d-L[i-1])/l,dx=(b[0]-a[0])/l,dy=(b[1]-a[1])/l;
  return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,-dy,dx]};
}
const curve=(fn,n=240,closed=true)=>poly(Array.from({length:closed?n:n+1},(_,i)=>fn(i/n)),closed);
const rect=(m,k=m)=>poly([[m,k],[W-m,k],[W-m,H-k],[m,H-k]]);
const ell=(rx,ry,rot=0)=>curve(u=>{const x=Math.cos(u*TAU)*rx,y=Math.sin(u*TAU)*ry;return[W/2+x*Math.cos(rot)-y*Math.sin(rot),H/2+x*Math.sin(rot)+y*Math.cos(rot)]});
const ngon=(n,rx,ry,a0=0)=>poly(Array.from({length:n},(_,i)=>[W/2+Math.cos(a0+i/n*TAU)*rx,H/2+Math.sin(a0+i/n*TAU)*ry]));
// track: path, heads (start positions), speed in laps per loop, tail length, width
const tr=(path,heads=[0],speed=1,tail=.4,wide=34,n=1500)=>({path,heads,speed,tail,wide,n});
const line=(a,b,s,o)=>tr(poly([a,b],false),[o],s,.55,42,1100);
const gold=['#fff3c4','#ffc23d','#c97a0a'];
const V=[
 ['Gold edge runners',gold,[line([-700,45],[2620,45],1,.2),line([1875,-500],[1875,1580],1,.5),line([2620,1035],[-700,1035],1,.7),line([45,1580],[45,-500],1,.95)]],
 ['Twin comets',['#ffffff','#ffd870','#e08612'],[tr(rect(60),[0,.5],1,.38,38,3200)]],
 ['Silver frost oval',['#ffffff','#bfe3ff','#5b86c4'],[tr(ell(860,460),[0,.33,.66],1,.28,36,3000)]],
 ['Rose gold halo',['#fff0ea','#ffad97','#b95868'],[tr(ell(470,470),[0],2,.7,40,2200),tr(ell(525,525),[.5],-1,.5,24,1200)]],
 ['Emerald diamond',['#eafff2','#4df0a0','#0a8a63'],[tr(ngon(4,880,500),[0,.5],1,.42,36,3000)]],
 ['Sapphire ribbons',['#e8f4ff','#4fa8ff','#2436c9'],[0,1].map(k=>tr(curve(u=>[-400+u*2720,(k?945:135)+Math.sin(u*TAU*2+k*Math.PI)*65],160,false),[k*.5,k*.5+.5],k?-1:1,.35,44,2000))],
 ['Ember columns',['#fff0c0','#ff8a2a','#b8260c'],[120,1800].map((x,k)=>tr(poly([[x,1480],[x,-400]],false),[k*.25,k*.25+.5],1,.4,90,1700))],
 ['Ruby hexagon',['#fff0d8','#ff5670','#9c0f3c'],[tr(ngon(6,850,490),[0,1/3,2/3],1,.27,34,3000)]],
 ['Violet orbit weave',['#fbefff','#c78bff','#6425c4'],[-.2,.2].map((r,k)=>tr(ell(850,330,r),[k*.5],k?-1:1,.55,30,1800))],
 ['Champagne corners',['#ffffff','#f6dfa6','#a8843f'],[tr(poly([[55,620],[55,55],[850,55]],false),[0],1,.6,48,1600),tr(poly([[1865,460],[1865,1025],[1070,1025]],false),[0],1,.6,48,1600)]]
].map(([name,cols,tracks],vi)=>{
 const R=rng(97+vi*31),g=()=>(R()+R()+R()-1.5)/1.5;
 return{name,cols,tracks:tracks.map(t=>({...t,p:Array.from({length:t.n*2.5},()=>{
  const u=R(),[x,y,nx,ny]=t.path(u),off=g();
  return{u,x,y,nx,ny,off,s:4+Math.pow(R(),6)*18,c:R()*3|0,ph:R(),k:3+(R()*9|0),dx:g(),dy:g()}})}))};
});
const sprites={};
function sprite(c){return sprites[c]||(sprites[c]=(()=>{
 const e=document.createElement('canvas');e.width=e.height=64;const x=e.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,'#fff');gr.addColorStop(.18,c);gr.addColorStop(.4,c+'55');gr.addColorStop(1,c+'00');
 x.fillStyle=gr;x.fillRect(0,0,64,64);return e})())}
function draw(x,v,t){
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,W,H);
 x.globalCompositeOperation='lighter';
 for(const tk of v.tracks){
  const dir=Math.sign(tk.speed);
  for(const p of tk.p){
   let age=9;
   for(const h of tk.heads)age=Math.min(age,mod((h+t*tk.speed-p.u)*dir));
   const a=age/tk.tail;if(a>1)continue;
   const fade=Math.pow(1-a,1.4)*Math.min(1,age*60),tw=.55+.45*Math.sin(TAU*(p.k*t+p.ph));
   const spread=p.off*tk.wide*(.25+a*2.4),px=p.x+p.nx*spread+p.dx*a*45,py=p.y+p.ny*spread+p.dy*a*45+a*a*25;
   const s=p.s*(1.25-a*.55);
   x.globalAlpha=Math.min(1,fade*tw*1.5);x.drawImage(sprite(v.cols[p.c]),px-s/2,py-s/2,s,s);
  }
  // bright core line behind each head
  for(const h of tk.heads)for(let i=0;i<130;i++){
   const a=i/130,u=mod(h+t*tk.speed-dir*a*tk.tail*.7),[px,py]=tk.path(u),s=11*(1-a)+3;
   x.globalAlpha=(1-a)*.3*Math.min(1,u*25,(1-u)*25+.3);x.drawImage(sprite(v.cols[1]),px-s/2,py-s/2,s,s);
  }
 }
}

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*10;_g.save();draw(_g,V[_i],_u);_g.restore();}
}