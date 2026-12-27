window.initialize=async function(_out,_w,_h,_i){

const L=10,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;let dl=null,busy=false;
const spr=document.createElement('canvas');spr.width=spr.height=128;
{const c=spr.getContext('2d'),g=c.createRadialGradient(64,64,20,64,64,62);
[[0,'#0000'],[.6,'rgba(140,180,210,.08)'],[.88,'rgba(190,220,240,.55)'],[.96,'#fff'],[1,'#fff0']].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fillRect(0,0,128,128);
c.fillStyle='#fff';c.beginPath();c.ellipse(44,40,14,8,-.7,0,TAU);c.fill();c.globalAlpha=.55;c.beginPath();c.arc(86,88,6,0,TAU);c.fill()}
// each entry: [name, count, (k = life 0..1, a b d = random, u = loop 0..1, i) => [x, y, radius, alpha, pop]]
const S=[
['Side Jet',260,(k,a,b,d,u)=>[-10+680*k**.8,180+(a-.5)*250*k**1.3+sin(TAU*(3*u+d))*8*k,1.5+b*b*7*k**.5,1-k**4]],
['Rising Columns',240,(k,a,b,d,u,i)=>[110+(i%4)*140+sin(TAU*(2*k+i%4*.3))*18+(a-.5)*46*k,380-400*k,1.5+b*b*9*(.4+k),Math.min(1,(1-k)*4)]],
['Vortex',320,(k,a,b,d,u)=>{const r=12+190*k+a*20,t=TAU*(d+1.5*k+u);return[320+r*cos(t),180+r*.55*sin(t),1.5+b*b*7*(.3+k),Math.min(k*6,(1-k)*3)]}],
['Deep Burst',300,(k,a,b,d)=>{const q=1-(1-k)**3,r=q*(60+300*a),t=TAU*d;return[320+r*cos(t),180+r*sin(t)*.65-50*k*k,2+b**3*13,(1-k)*1.3]},true],
['Wave Ribbon',300,(k,a,b,d,u)=>[-20+680*k,180+sin(TAU*(1.5*k-2*u))*80+(a-.5)*44+sin(TAU*(d+4*u))*5,1.5+b*b*8,Math.min(1,k*8,(1-k)*8)]],
['Slow Sink',130,(k,a,b,d,u)=>[a*640+sin(TAU*(u*2+d))*24,-20+400*k,2+b*b*12,.25+.75*b]],
['Fountain',300,(k,a,b,d)=>[320+(a-.5)*440*k,370-(820+240*d)*k+(820+240*d)*k*k*.95,1.5+b*b*8,Math.min(1,(1-k)*4)]],
['Pulse Rings',320,(k,a,b,d,u,i)=>{const q=(u*3+(i%4)/4)%1,r=10+310*q+(a-.5)*16,t=TAU*(d+(i%4)*.07);return[320+r*cos(t),180+r*sin(t)*.6,1.5+b*b*6*(.4+q),Math.min(q*8,1-q)]}],
['Twin Collision',320,(k,a,b,d,u,i)=>{const s=i%2?1:-1,h=Math.max(0,k-.55)/.45;return[320-s*340*(1-Math.min(1,k/.55))+s*(a-.5)*120*h,180+(d-.5)*(30+300*h),1.5+b*b*8,1-h**3]}],
['Pop Field',45,(k,a,b,d,u)=>[40+a*560+sin(TAU*(u+d))*14,30+d*310-50*k,8+b*b*30*(.5+k/2),Math.min(1,k*5),k>.82?(k-.82)/.18:0]]
];
const rnd=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function draw(cv,j,t){const c=cv.getContext('2d'),[,n,f,once]=S[j],u=t/L%1;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(cv.width/640,0,0,cv.width/640,0,0);c.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const s=i*7+j*1009,a=rnd(s+1),b=rnd(s+2),d=rnd(s+3),speed=j==5||j==9?1:2;
  const k=once?(u*2+rnd(s+4)*.15)%1:(u*speed+rnd(s+4))%1,[x,y,r,al,pop]=f(k,a,b,d,u,i);c.globalAlpha=Math.max(0,Math.min(1,al));
  if(pop){c.globalAlpha=1-pop;c.fillStyle='#cfe8ff';for(let m=0;m<10;m++){const q=m/10*TAU,R=r*(1+pop);c.beginPath();c.arc(x+R*cos(q),y+R*sin(q),2*(1-pop),0,TAU);c.fill()}}
  else c.drawImage(spr,x-r,y-r,r*2,r*2)}}


return (_u)=>{const _t=_u*10;draw(_out,_i,_t);}
}