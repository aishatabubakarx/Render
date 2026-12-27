window.initialize=async function(_out,_w,_h,_i){

// "a|b" is drawn as a fraction
const F={alg:['3+4|a+b','y²','√g','π ≈ 3.14','(a+b)² = a²+2ab+b²','x = −b±√(b²−4ac)|2a','a² − b² = (a−b)(a+b)','y = mx + c'],
geo:['A = πr²','a² + b² = c²','V = 4πr³|3','C = 2πr','½bh','360°','△ABC','∠A+∠B+∠C = 180°'],
cal:['∫x dx = x²|2 + C','dy|dx','lim x→0  sin x|x = 1','1+…+n = n(n+1)|2','cos π = −1','∂f|∂x','∞','d|dx eˣ = eˣ'],
phy:['E = mc²','F = ma','v = u + at','λ = v|f','V = IR','E = hf','p = mv','ΔS ≥ 0'],
chem:['H₂O','CO₂','C₆H₁₂O₆','NaCl','PV = nRT','pH = −log[H⁺]','2H₂+O₂→2H₂O','CH₄'],
num:['0','1','2','3','4','5','6','7','8','9','%','√2','π','∞'],
bin:['0','1','01','10','1011','0110','{ }','</>'],
kid:['1+1=2','2×3=6','9−4=5','8÷2=4','5+5=10','★','7','?']};
// name, set, motion, colors
const S=[
['Algebra depth flight','alg','left',['#fff']],['Geometry rise','geo','up',['#fff']],['Calculus warp','cal','out',['#fff']],['Physics drift','phy','right',['#fff']],
['Chemistry fizz','chem','up',['#fff','#bff4ff']],['Number rain','num','down',['#fff']],['Binary waterfall','bin','down',['#c8ffd8','#fff']],['Math vortex','alg','spiral',['#fff','#ffe66d']],
['Exam panic','alg','shake',['#fff','#ff8a80']],['Golden theorems','geo','diag',['#ffd54a','#fff0b8']],['Deep space equations','phy','in',['#fff','#9fc5ff']],['Rainbow classroom','kid','up',['#ff5c7a','#ffb02e','#fff35c','#5ce1ff','#d28bff']],
['Calculus waves','cal','wave',['#fff']],['Lab orbit','chem','orbit',['#fff','#ffc8f0']],['Number tunnel','num','out',['#fff','#7df9ff','#ff7de9']],['Pop quiz','kid','pop',['#fff','#fff35c']],
['Formula storm','phy','diag',['#fff']],['Pi parade','num','wave',['#ffe66d','#fff']],['Geometry carousel','geo','orbit',['#fff','#a8ffcf']],['Big think','cal','pop',['#fff','#ffd1a1']]];
const TAU=Math.PI*2,D=10,rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},cache={};
function sprite(text,col){const k=text+col;if(cache[k])return cache[k];const c=document.createElement('canvas'),g=c.getContext('2d'),font='72px "DejaVu Sans",sans-serif';
const i=text.indexOf('|');let top=text,bot='',head='',tail='';
if(i>=0){const a=text.slice(0,i),b=text.slice(i+1),m=a.match(/^(.*(?:=|x→0\s|d\s)\s*)(.*)$/);top=b?a:text;if(m){head=m[1];top=m[2]}const n=b.match(/^(\S+)(\s.*)$/);bot=n?n[1]:b;tail=n?n[2]:''}
g.font=font;const hw=g.measureText(head).width,mw=Math.max(g.measureText(top).width,g.measureText(bot).width),tw=g.measureText(tail).width;
c.width=(Math.ceil(hw+mw+tw)+30)*3;c.height=bot?540:330;g.scale(3,3);g.font=font;g.fillStyle=g.strokeStyle=col;g.textBaseline='middle';const mid=c.height/6;
g.fillText(head,12,mid);g.textAlign='center';const cx=12+hw+mw/2;
if(bot){g.fillText(top,cx,mid-44);g.fillText(bot,cx,mid+46);g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(12+hw,mid+3);g.lineTo(12+hw+mw,mid-1);g.stroke()}else g.fillText(top,cx,mid);
g.textAlign='left';g.fillText(tail,12+hw+mw,mid);return cache[k]=c}
function draw(g,i,t,bg){const[,set,m,cols]=S[i],u=(t%D)/D,list=F[set];g.fillStyle=bg;g.fillRect(0,0,1280,720);
const N=110;for(let n=0;n<N;n++){const a=rnd(n+i*300),b=rnd(n+.3+i),z=Math.pow(n/N,3);
let s=.18+z*1.3,x=a*1600-160,y=b*900-90,al=.45+.55*Math.min(1,z*3),r=(rnd(n+.6)-.5)*.3;
const k=z>.5?2:1,w=(v,d,p)=>(((v+p)%d)+d)%d;
if(m=='left')x=w(a*1900,1900,-u*1900*k)-310;
if(m=='right')x=w(a*1900,1900,u*1900*k)-310;
if(m=='up')y=w(b*1000,1000,-u*1000*k)-140;
if(m=='down')y=w(b*1000,1000,u*1000*k)-140;
if(m=='diag'){x=w(a*1900,1900,-u*1900*k)-310;y=w(b*1000,1000,u*1000)-140;r=-.25}
if(m=='wave'){x=w(a*1900,1900,u*1900)-310;y=b*720+60*Math.sin(x/180+u*TAU*2)}
if(m=='shake'){x+=18*Math.sin(u*TAU*(20+n%9)+n);y+=14*Math.cos(u*TAU*(17+n%7));r+=.15*Math.sin(u*TAU*9+n)}
if(m=='pop'){const v=(b+u*(1+n%3))%1;al=Math.sin(v*Math.PI);s*=.6+v*.7;y=rnd(n+.9)*720}
if(m=='out'||m=='in'||m=='spiral'){let v=(b+u)%1;if(m=='in')v=1-v;const d=30+v*v*900,q=a*TAU+(m=='spiral'?u*TAU+v*4:0);x=640+Math.cos(q)*d;y=360+Math.sin(q)*d*.65;s=.12+v*v*1.4;al=Math.min(1,v*4,(1-v)*6);if(m=='spiral')r=q+1.57}
if(m=='orbit'){const q=a*TAU+u*TAU*(n%2?1:-1),d=120+b*620;x=640+Math.cos(q)*d;y=360+Math.sin(q)*d*.55;s*=.8+.3*Math.sin(q)}
s/=3;const sp=sprite(list[n%list.length],cols[n%cols.length]);
g.save();g.globalAlpha=Math.max(0,al);g.translate(x,y);g.rotate(r);g.drawImage(sp,-sp.width*s/2,-sp.height*s/2,sp.width*s,sp.height*s);g.restore()}}

const _g=_out.getContext('2d');_g.setTransform(_w/1280,0,0,_w/1280,0,0);
return (_u)=>{const _t=_u*10;_g.save();draw(_g,_i,_t,'#0fd414');_g.restore();}
}