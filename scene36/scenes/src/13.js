window.initialize=async function(_out,_w,_h,_i){

// name, deep water, shallow water, sand, leaf hue, leaf kinds (m monstera, p palm, b banana), placement, frame, extra
const S=[
['Lagoon noon','#2b9fe0','#8ff0e0','#fbe9cc',120,'mp','top','rect',''],
['Palm corners','#0d8fc4','#7de8d6','#f7deb4',105,'p','corners','round',''],
['Monstera curtain','#19b3b0','#b8f5de','#fdf0d8',135,'m','sides','rect',''],
['Sunset cove','#6a4ea8','#ffb08a','#f4c99a',150,'p','corners','arch',''],
['Banana grove','#22a7d8','#9df0d8','#f9e3b8',88,'b','top','double',''],
['Moonlit tide','#07183f','#1d6f8c','#5d6a7a',165,'mp','top','round','firefly'],
['Pink sand','#38b6e8','#b4f4ee','#ffd9d6',125,'mb','corners','rect','petal'],
['Black sand','#0e6f8e','#66d3c4','#3d3a3e',95,'mp','sides','rect',''],
['Frangipani drift','#1fa6d6','#a5f3e3','#fbe6c4',115,'mb','top','arch','flower'],
['Bubble shallows','#0877b8','#64e0e8','#f2dcae',140,'p','top','round','bubble'],
['Golden hour','#e8875a','#ffe0a3','#e9bd80',75,'mp','corners','double',''],
['Jungle window','#2cc0b4','#c9fbe4','#f7e8c8',128,'mpb','all','rect',''],
['Sea breeze','#57c4f0','#d6fbf4','#fff4df',100,'p','sides','corners',''],
['Coral evening','#c0507a','#ff9e86','#eac0a0',170,'m','top','circle','petal'],
['Emerald bay','#046b62','#46d6a8','#efd9a8',112,'bp','bottom','round',''],
['Sparkle reef','#1565d8','#5ee6e0','#f8e2b6',130,'mp','bottom','rect','firefly'],
['Mint morning','#8bd9e8','#e2fff2','#fff6e6',145,'mb','top','circle',''],
['Hibiscus frame','#149fc9','#8aedd9','#f6dbb0',108,'mp','all','double','flower'],
['Storm light','#3c5a78','#8fb8b8','#bcae95',122,'pb','sides','rect','bubble'],
['Island party','#00a8e0','#7dfbe0','#ffe7b0',95,'mpb','corners','round','flower']];
const TAU=Math.PI*2,D=10,rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},cache={};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const grain=(()=>{const[c,g]=mk(1280,300);for(let i=0;i<14000;i++){g.fillStyle=i%2?'#fff7':'#7a4a1a33';g.fillRect(rnd(i)*1280,rnd(i+.5)*300,2,2)}return c})();
// leaf sprites grow from (20,160) toward the right
function leaf(kind,hue){const key=kind+hue;if(cache[key])return cache[key];const[c,g]=mk(1260,960);g.scale(3,3);g.translate(20,160);g.lineCap='round';
const gr=g.createLinearGradient(0,-100,320,100);gr.addColorStop(0,`hsl(${hue},80%,17%)`);gr.addColorStop(.6,`hsl(${hue},75%,33%)`);gr.addColorStop(1,`hsl(${hue-15},80%,46%)`);g.fillStyle=g.strokeStyle=gr;
if(kind=='p'){for(let i=0;i<34;i++){const x=40+i*9.5,len=145*Math.sin(.35+i/40*Math.PI*.9);for(const s of[-1,1]){g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+len*.35,s*len*.55,x+len*.65,s*len);g.quadraticCurveTo(x+len*.55,s*len*.4,x+17,0);g.fill()}}}
else{g.beginPath();g.moveTo(60,0);
 if(kind=='m'){g.bezierCurveTo(20,-180,270,-180,380,0);g.bezierCurveTo(270,180,20,180,60,0)}
 else{g.bezierCurveTo(110,-105,320,-95,390,0);g.bezierCurveTo(320,95,110,105,60,0)}g.fill();
 g.globalCompositeOperation='destination-out';g.strokeStyle='#000';
 for(let i=0;i<5;i++)for(const s of[-1,1]){g.lineWidth=kind=='m'?14:4;g.beginPath();g.moveTo(125+i*45,s*(kind=='m'?32:20));g.lineTo(175+i*48,s*160);g.stroke();
  if(kind=='m'&&i<4){g.beginPath();g.ellipse(125+i*55,s*20,15,6,s*.8,0,TAU);g.fill()}}
 g.globalCompositeOperation='source-over';g.strokeStyle=`hsl(${hue-20},70%,58%)`;g.lineWidth=2;
 for(let i=0;i<6;i++)for(const s of[-1,1]){g.beginPath();g.moveTo(80+i*40,0);g.quadraticCurveTo(115+i*40,s*18,135+i*40,s*(kind=='m'?70:55));g.globalAlpha=.5;g.stroke()}g.globalAlpha=1}
g.strokeStyle=`hsl(${hue-20},65%,48%)`;g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(350,0);g.stroke();return cache[key]=c}
// x, y, angle, size
const L={top:[...Array(9)].map((_,i)=>[i*160,-55,Math.PI/2+(i%2?.55:-.45),.7+(i%3)*.1]),
bottom:[...Array(9)].map((_,i)=>[i*160,775,-Math.PI/2+(i%2?.55:-.45),.65+(i%3)*.1]),
corners:[[0,0,1],[1280,0,-1],[0,720,2],[1280,720,-2]].flatMap(([x,y,q])=>{const a=Math.atan2(360-y,640-x);return[-.65,0,.65].map((d,i)=>[x-Math.cos(a)*40,y-Math.sin(a)*40,a+d,i==1?1:.75])}),
sides:[0,1].flatMap(s=>[...Array(6)].map((_,i)=>[s?1330:-50,i*145,(s?Math.PI:0)+(i%2?.45:-.35),.65+(i%3)*.1]))};
L.all=[...L.corners,...L.top.filter((_,i)=>i%2),...L.bottom.filter((_,i)=>i%2==0)];
function frame(g,f){g.beginPath();
if(f=='round'&&g.roundRect)g.roundRect(90,80,1100,560,60);
else if(f=='circle')g.arc(640,360,290,0,TAU);
else if(f=='arch'){g.moveTo(340,650);g.lineTo(340,370);g.arc(640,370,300,Math.PI,TAU);g.lineTo(940,650);g.closePath()}
else if(f=='corners')for(const[x,y,a,b]of[[90,80,1,1],[1190,80,-1,1],[90,640,1,-1],[1190,640,-1,-1]]){g.moveTo(x+a*200,y);g.lineTo(x,y);g.lineTo(x,y+b*140)}
else{g.rect(90,80,1100,560);if(f=='double')g.rect(108,98,1064,524)}}
function draw(g,i,t){const[,sea,shal,sand,hue,kinds,place,f,ex]=S[i],w=(t%D)/D*TAU;
let gr=g.createLinearGradient(0,0,0,720);gr.addColorStop(0,sea);gr.addColorStop(.48,shal);gr.addColorStop(.75,sand);gr.addColorStop(1,sand);g.fillStyle=gr;g.fillRect(0,0,1280,720);
g.globalAlpha=.5;g.drawImage(grain,0,420);g.strokeStyle='#fff';g.lineWidth=3;
for(let r=0;r<11;r++){g.globalAlpha=.3*(1-r/13);g.beginPath();for(let x=0;x<=1280;x+=20){const y=40+r*40+14*Math.sin(x/70+r*2+w*2)+10*Math.sin(x/37-r+w*3);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
g.globalAlpha=.75;g.lineWidth=7;g.beginPath();for(let x=0;x<=1280;x+=16){const y=475+28*Math.sin(w*2)+12*Math.sin(x/110+w)+5*Math.sin(x/29-w*3);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
g.globalAlpha=.95;g.lineWidth=4;frame(g,f);g.stroke();g.globalAlpha=1;
L[place].forEach(([x,y,a,s],n)=>{g.save();g.translate(x,y);g.rotate(a+.07*Math.sin(w*(1+n%2)+n*1.7));g.scale(s,s);g.shadowColor='#0024';g.shadowBlur=12;g.shadowOffsetY=10;g.drawImage(leaf(kinds[n%kinds.length],hue+(n%3-1)*8),-20,-160,420,320);g.restore()});
if(ex)for(let n=0;n<28;n++){const a=rnd(n+i*50),b=rnd(n+.4);let x=a*1280+30*Math.sin(w*2+n),y=((b+t%D/D)%1)*780-30;const r=7+rnd(n+.8)*9;
 g.save();if(ex=='bubble')y=720-y;if(ex=='firefly'){y=b*720+25*Math.cos(w+n);g.globalAlpha=Math.abs(Math.sin(w*2+n))}
 g.translate(x,y);g.rotate(w*(n%2?1:-1)+n);
 if(ex=='flower'){g.fillStyle=n%2?'#fff':'#ff5c8a';for(let k=0;k<5;k++){g.rotate(TAU/5);g.beginPath();g.ellipse(0,-r,r*.6,r,0,0,TAU);g.fill()}g.fillStyle='#ffc400';g.beginPath();g.arc(0,0,r*.45,0,TAU);g.fill()}
 else if(ex=='bubble'){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}
 else{g.fillStyle=ex=='petal'?'#ff86ac':'#fffbb0';g.shadowColor=g.fillStyle;g.shadowBlur=14;g.beginPath();g.ellipse(0,0,ex=='petal'?r:4,ex=='petal'?r*.55:4,0,0,TAU);g.fill()}g.restore()}}

const _g=_out.getContext('2d');_g.setTransform(_w/1280,0,0,_w/1280,0,0);
return (_u)=>{const _t=_u*10;_g.save();draw(_g,_i,_t,'#0fd414');_g.restore();}
}