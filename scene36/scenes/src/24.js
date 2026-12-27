window.initialize=async function(_out,_w,_h,_i){

const L=6,TAU=Math.PI*2;let BG='#000',dl=null,busy=false;
const cl=v=>Math.max(0,Math.min(1,v)),p=(t,a,d)=>cl((t-a)/d),ease=x=>1-(1-x)**3;
const back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fillStyle=f;c.fill()}
function dot(c,x,y,r,f){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fillStyle=f;c.fill()}
function tx(c,s,x,y,z,f='#fff',al='center',w=700){c.font=`${w} ${z}px system-ui,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)}
function sc(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
function line(c,pts,col,w){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()}
function cursor(c,t,at,x=30,y=12){const k=ease(p(t,at-1,.9)),s=1-.2*Math.sin(Math.PI*p(t,at,.25));
 sc(c,x+(1-k)*170,y+(1-k)*130,s,()=>{c.beginPath();[[0,0],[0,34],[8,27],[14,40],[21,37],[15,25],[26,24]].forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle='#fff';c.strokeStyle='#222';c.lineWidth=2;c.fill();c.stroke()})}
function burst(c,t,at,x,y,R=110,n=16){const k=p(t,at,.8);if(k<=0||k>=1)return;const cs=['#ffd23f','#ff4d6d','#3ddc97','#4ea8ff','#b388ff'];
 for(let i=0;i<n;i++){const a=i/n*TAU,r=R*ease(k)*(i%2?1:.75);dot(c,x+Math.cos(a)*r,y+Math.sin(a)*r,6*(1-k),cs[i%5])}}
function star(c,x,y,r,f){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();c.fillStyle=f;c.fill()}
function flag(c,x,y,s,f){sc(c,x,y,s,()=>{c.beginPath();[[-14,-20],[14,-20],[14,20],[0,8],[-14,20]].forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle=f;c.fill()})}

const S=[
['Save to Collection',(c,t)=>{const on=t>2;rr(c,-105,-32,210,64,32,on?'#7c4dff':'#fff');flag(c,-62,0,1,on?'#fff':'#7c4dff');tx(c,on?'SAVED':'SAVE',20,1,24,on?'#fff':'#7c4dff');
 if(on){const k=ease(p(t,2.1,1));flag(c,-62+250*k,-130*k-90*Math.sin(k*Math.PI),1-.4*k,'#b388ff');rr(c,160,-150,60,44,10,'#2a2a35');tx(c,t>3.1?'13':'12',190,-128,22)}
 burst(c,t,2,0,0,140);cursor(c,t,2,40,8)}],
['Live Now',(c,t)=>{for(let i=0;i<3;i++){const k=(t/2+i/3)%1;c.globalAlpha=(1-k)*.5;dot(c,0,-20,40+110*k,'#ff2d55');c.globalAlpha=1}
 rr(c,-80,-50,160,60,14,'#ff2d55');dot(c,-45,-20,9,t%1<.6?'#fff':'#ffb3c0');tx(c,'LIVE',18,-19,32);
 rr(c,-85,40,170,40,20,'#24242d');tx(c,Math.round(1200+3650*ease(p(t,.5,4.5))).toLocaleString('en-US')+' watching',0,61,18)}],
['Quick Poll',(c,t)=>{rr(c,-190,-130,380,260,22,'#fff');tx(c,'Beach or mountains?',0,-95,24,'#17171c');
 [['Beach',64,-35],['Mountains',36,45]].forEach(([n,v,y],i)=>{const k=t>1.8?ease(p(t,1.9,1.4)):0;rr(c,-165,y-28,330,56,14,'#eceef3');if(k)rr(c,-165,y-28,330*v/100*k,56,14,i?'#ffb4a2':'#5fe0c5');tx(c,n,-145,y+1,20,'#17171c','left');if(k)tx(c,Math.round(v*k)+'%',145,y+1,20,'#17171c','right')});
 cursor(c,t,1.8,20,-30)}],
['Download Complete',(c,t)=>{const k=p(t,1.4,2.6),done=t>4.1,w=done?84:300;
 rr(c,-w/2,-42,w,84,42,done?'#22c55e':'#2563eb');if(k>0&&!done)rr(c,-150,-42,300*k,84,42,'#60a5fa');
 if(done)line(c,[[-20,2],[-6,16],[22,-14]],'#fff',9);else tx(c,k?Math.round(k*100)+'%':'DOWNLOAD',0,1,28);
 burst(c,t,4.1,0,0,130);if(t<2)cursor(c,t,1.3,60,10)}],
['Five Star Rating',(c,t)=>{for(let i=0;i<5;i++){const at=1.2+i*.35,on=t>at,x=(i-2)*92;sc(c,x,0,on?.5+.5*back(p(t,at,.45)):1,()=>star(c,0,0,40,on?'#ffc933':'#3b3b46'));burst(c,t,at,x,0,62,8)}
 if(t>3.2)sc(c,0,95,back(p(t,3.2,.5)),()=>tx(c,'Thanks for rating!',0,0,30))}],
['Tip Received',(c,t)=>{const o=ease(p(t,1.6,.5)),sh=t<1.6?Math.sin(t*28)*.08*p(t,.6,1):0;c.save();c.rotate(sh);
 rr(c,-70,-10,140,100,8,'#e5386d');rr(c,-12,-10,24,100,2,'#ffd23f');c.save();c.translate(0,-o*80);c.rotate(-o*.35);rr(c,-82,-38,164,32,8,'#ff5c8a');rr(c,-12,-38,24,32,2,'#ffd23f');c.restore();c.restore();
 for(let i=0;i<9;i++){const k=p(t,1.7+i*.12,1.4);if(k>0&&k<1){const x=(i-4)*38*k,y=-200*k+140*k*k;dot(c,x,y,17,'#ffc933');tx(c,'$',x,y+1,19,'#7a5200')}}
 if(t>3)sc(c,0,-110,back(p(t,3,.5)),()=>tx(c,'+$5.00 TIP',0,0,36,'#3ddc97'))}],
['Friend Request',(c,t)=>{rr(c,-210,-55,420,110,24,'#fff');const g=c.createLinearGradient(-190,-40,-110,40);g.addColorStop(0,'#ffb703');g.addColorStop(1,'#d63af9');
 c.beginPath();c.arc(-150,0,38,-Math.PI/2,-Math.PI/2+TAU*ease(p(t,.3,1.2)));c.strokeStyle=g;c.lineWidth=6;c.stroke();
 dot(c,-150,0,30,'#c7d2fe');dot(c,-150,-8,11,'#4f5bd5');rr(c,-169,7,38,18,9,'#4f5bd5');
 tx(c,'Alex Rivers',-95,-13,23,'#17171c','left');tx(c,'wants to connect',-95,17,16,'#777','left',500);
 const on=t>2.8;rr(c,75,-23,115,46,23,on?'#22c55e':'#4f5bd5');tx(c,on?'Friends ✓':'Accept',132,1,18);burst(c,t,2.8,132,0,100);cursor(c,t,2.8,140,8)}],
['Voice Message',(c,t)=>{rr(c,-210,-50,420,100,50,'#0f766e');dot(c,-160,0,33,'#fff');const k=p(t,1.3,4);
 if(t>1.3&&t<5.3){rr(c,-171,-14,8,28,3,'#0f766e');rr(c,-157,-14,8,28,3,'#0f766e')}else{c.beginPath();c.moveTo(-169,-16);c.lineTo(-144,0);c.lineTo(-169,16);c.fillStyle='#0f766e';c.fill()}
 for(let i=0;i<30;i++){const x=-108+i*8.6,h=10+34*Math.abs(Math.sin(i*1.7))*(k>0&&k<1?.6+.4*Math.sin(t*12+i):1);rr(c,x,-h/2,5,h,3,i/30<k?'#fff':'#5eaaa0')}
 tx(c,'0:0'+Math.floor(k*4),175,1,18);if(t<1.7)cursor(c,t,1.2,-160,6)}],
['Swipe Up',(c,t)=>{for(let i=0;i<3;i++){c.globalAlpha=.25+.75*Math.max(0,Math.sin(t*TAU/1.5+i*1.1));line(c,[[-42,-30-i*40],[0,-62-i*40],[42,-30-i*40]],'#fff',11)}c.globalAlpha=1;
 sc(c,0,50,1+.05*Math.sin(t*TAU/1.5),()=>{rr(c,-130,-34,260,68,34,'#ff6b35');tx(c,'SWIPE UP',0,1,30)});const k=(t%1.5)/1.5;c.globalAlpha=1-k;dot(c,0,150-110*ease(k),18,'#fff9');c.globalAlpha=1}],
['10K Milestone',(c,t)=>{const k=ease(p(t,.4,2.8)),done=k>=1;c.beginPath();c.arc(0,0,125,-Math.PI/2,-Math.PI/2+TAU*k);c.strokeStyle='#ffc933';c.lineWidth=12;c.lineCap='round';if(k)c.stroke();
 sc(c,0,-8,done?1+.25*Math.sin(Math.PI*p(t,3.2,.5)):1,()=>tx(c,Math.round(10000*k).toLocaleString('en-US'),0,0,54));tx(c,done?'THANK YOU!':'MEMBERS',0,45,20,'#ffc933');burst(c,t,3.2,0,0,230,40);burst(c,t,3.6,0,0,180,30)}]
];
function draw(cv,fn,t){const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle=BG;c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(cv.width/640,0,0,cv.width/640,cv.width/2,cv.height/2);c.save();
 const s=.6+.4*back(p(t,0,.5));c.scale(s,s);c.globalAlpha=p(t,0,.2);const a=1-p(t,5.5,.45);
 fn(c,t);c.restore();if(a<1){c.globalAlpha=1-a;c.fillStyle=BG;c.fillRect(-320,-180,640,360);c.globalAlpha=1}}


return (_u)=>{const _t=_u*6;draw(_out,S[_i][1],_t);}
}