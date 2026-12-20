function paint(cv,id,t,bg='#00ff00') {
const c=cv.getContext('2d'),{sin,cos,PI,abs,max,min,pow,floor}=Math,tau=PI*2,p=t*tau/20,mod=x=>x-floor(x),rnd=i=>mod(sin(i*324.48+13.39)*43047.379),smooth=x=>(x=min(1,max(0,x)),x*x*x*(10+x*(6*x-15))),ease=(a,b,x)=>smooth((x-a)/(b-a)),hold=(x,a=0,b=2,d=17,e=20)=>ease(a,b,x)*(1-ease(d,e,x)),v=hold(t),u=t%10,open=hold(u,.15,2.45,7.55,9.85),ink='#0c1020',navy='#182644',white='#fff9ee',red='#ea214b',gold=['#6c3516','#edb457','#fff4b9','#c78430','#794118','#e5b56c','#fff1b9','#985118'],steel=['#151825','#777885','#dedfe8','#434858','#292834','#969ba7','#141726'];
c.setTransform(cv.width/1920,0,0,cv.height/1080,cv.width/2,cv.height/2);c.lineJoin='round';c.lineCap='round';
function grad(x,y,X,Y,a){let q=c.createLinearGradient(x,y,X,Y);a.forEach((s,i)=>q.addColorStop(i/(a.length-1),s));return q}
function fill(a){c.fillStyle=a;c.fill()}
function box(x,y,w,h,a,r=0){c.fillStyle=a;if(!r){c.fillRect(x,y,w,h);return}r=min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fill()}
function oval(x,y,w,h,a){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);fill(a)}
function dot(x,y,r,a){oval(x,y,r,r,a)}
function line(a,b,w,col){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function poly(pts,col){c.beginPath();pts.forEach(([a,b])=>c.lineTo(a,b));c.closePath();fill(col)}
function at(x,y,r,s,f,z=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,z);f();c.restore()}
function ring(x,y,r,w,a,start=0,l=tau){c.beginPath();c.arc(x,y,r,start,start+l);c.lineWidth=w;c.strokeStyle=a;c.stroke()}
function star(x,y,r,a,n=4){poly(Array.from({length:2*n},(_,i)=>[x+sin(PI*i/n)*r*(i%2?.28:1),y-cos(PI*i/n)*r*(i%2?.28:1)]),a)}
function metal(x,w,a=gold){return grad(x,0,x+w,0,a)}
function confetti(n,yShift=0){for(let i=1;i<=n;i++){let q=mod(rnd(i)+t*(1+i%4)/20),a=i*2.3+p*(5+i%6),x=(rnd(i+194)-.5)*2160+sin(a*.0+i+q*13)*95,y=q*1300-650+yShift,r=6+rnd(i+981)*16;at(x,y,a*.0+sin(i+q*14)*1.7,r,()=>{box(-.52,-1,1.04,2,metal(-.52,1.04,i%4?gold:steel));box(-.52,-.96,.15,1.94,white)},r*(.11+.89*abs(cos(a))))}}
box(-962,-542,1924,1084,bg);
if(id===1){
 for(let side of [-1,1])at(0,0,0,side,()=>{
 let k=hold(u,.4,3.5,6.5,9.6);
 function edge(j,y){let a=j/14,b=sin((y+560)*.00165),q=810*k*(.84+.16*b)+k*16*sin(y*.006+p*4);return -5+q+(988-q)*a+sin(j*7.3+y*.002+p*2)*min(j,1)*(6+10*k)}
 for(let j=13;j>=0;j--){for(let n=0;n<36;n++){
 let y=-540+n*30,x=edge(j,y),X=edge(j+1,y),a=edge(j,y+30),b=edge(j+1,y+30);
 let col=grad(x,0,X,0,['#350016','#860528','#d2183a','#ad0a2f','#68031d','#290114','#440119']);
 poly([[x-1,y],[X+1,y],[b+1,y+31],[a-1,y+31]],col)}
 }
 box(0,-540,1000,1080,'#00000000');
 for(let j=0;j<2;j++){c.beginPath();for(let y=-540;y<=550;y+=10)c.lineTo(edge(0,y)+j*9,y);c.strokeStyle=j?'#e9b961':'#894311';c.lineWidth=j?4:9;c.stroke()}
 },1)
}
if(id===2){
 const r=1180*open;
 at(0,0,.49*open,1,()=>{for(let i=0;i<12;i++)at(0,0,i*PI/6,1,()=>{
 let a=r*.2679492+2;poly([[r,-a],[r,a],[r+1360,a+365],[r+1360,-a-365]],grad(r,-80,r+600,360,['#121624','#566079','#1b2130','#0a0e16']));
 line([r,-a],[r,a],7,'#e7b155');line([r,a],[r+1360,a+364.411],4,'#929aaf')
 })})
 // Blade ends meet along the radial bisectors. The inner aperture stays keyed.
}
if(id===3){
 for(let j=0;j<18;j++){let q=hold(u,.12+j*.065,1.55+j*.065,7.1+j*.06,8.5+j*.06);
 at(-1139+j*134,0,0,1,()=>{let x=70*(1-q);if(x<.01)return;c.transform(1,0,-.32,1,0,0);box(-x,-555,x*2,1110,metal(-x,x*2));box(-x,-555,3*(1-q),1110,white)})}
}
if(id===4){
 for(let sign of [-1,1])at(0,sign*(660*open-62),0,1,()=>{
 let pts=Array.from({length:401},(_,i)=>[-970+i*4.85,35*sin(i*.045)+13*cos(i*.23)+rnd(i+sign*32)*22]);
 for(let j=0;j<3;j++)poly([[-970,1300],...pts.map(([x,y],i)=>[x,y+j*(10+9*rnd(i+4))]),[970,1300]],['#e3d5c0','#fffcf1',grad(0,0,0,600,['#f8edd6','#cdbda6'])][j]);
 for(let i=0;i<1250;i++){let x=rnd(i)*1930-965,y=rnd(i+336)*650+95;line([x,y],[x+rnd(i+38)*5,y+2],1.3,'#a29073')}
 },sign)
}
if(id===5){
 for(let sign of [-1,1])at(960*open*sign,0,0,sign,()=>{
 box(-2,-550,970,1100,metal(0,960,['#373b46','#9fa6b0','#525561','#d4d6de','#888c94','#545767']));
 for(let j=0;j<700;j++){let y=rnd(j)*1080-540;line([10,y],[960,y],.65,j%2?'#ffffff12':'#00000012')}
 box(-2,-550,11,1100,ink);box(10,-550,6,1100,white);
 for(let j=0;j<4;j++)box(56+j*11,-540,4,1080,j%2?'#b2b7c9':'#222634');
 },1)
}
if(id===6){
 let q=(t%5)/5;
 for(let j=0;j<4;j++){
 let x=-3400+6800*ease(.02+j*.038,.86+j*.038,q);at(x,0,0,1,()=>{
 c.transform(1,0,-.44,1,0,0);box(-1440,-550,2880,1100,[red,white,'#503eff',grad(-1350,-540,1200,550,['#0b0921','#262568','#141439'])][j]);
 if(j===3)for(let i=-7;i<8;i++){box(i*206,-550,68,1100,'#363082');box(i*206+78,-550,5,1100,'#8983ff')}
 })}
}
if(id===7){
 at(-1310+1310*v,10*sin(p*2),.12*(1-v),.93+.06*v,()=>{
 box(-246,-487,492,974,metal(-246,492,steel),79);box(-238,-480,476,960,'#080916',72);
 box(-220,-460,440,920,bg,58);box(-60,-450,120,31,'#070916',16);dot(39,-435,9,'#26304f');dot(42,-438,3,'#a1bce4');
 for(let y of [-220,-124])box(-251,y,9,72,'#878994',4);box(243,-175,8,112,'#878994',4)
 })
}
if(id===8){
 at(0,660*(1-v)+42,0,.96,()=>{
 let f=hold(t,.8,3.4,16.6,19.2);at(0,331,0,1,()=>{
 box(-675,-803,1350,805,metal(-675,1350,steel),41);box(-667,-795,1334,795,'#10111a',34);box(-640,-755,1280,720,bg);dot(0,-774,8,'#2c3756');dot(2,-776,2,white)},.035+.965*f);
 poly([[-674,324],[674,324],[835,407],[-835,407]],metal(-830,1660,steel));
 for(let i=-9;i<=9;i++)for(let j=0;j<4;j++)box(i*63-28,333+j*9,55,6,ink,2);
 box(-829,401,1658,32,grad(0,401,0,433,['#f4f3fb','#9494a0','#3a3948']),15);box(-132,400,264,16,'#404451',8)
 })
}
if(id===9){
 at(0,-1160*(1-v),0,.98,()=>{
 for(let s of [-1,1])box(536*s-10,-600,20,240,metal(536*s-10,20,steel));
 box(-870,-471,1740,942,metal(-870,1740),50);box(-858,-459,1716,918,'#640c28',40);box(-790,-394,1580,788,metal(-790,1580),10);box(-778,-382,1556,764,bg);
 for(let j=0;j<2;j++)for(let s of [-1,1])for(let i=0;i<(j?13:27);i++){let x=j?s*824:(i-13)*63,y=j?(i-6)*63:s*425;dot(x,y,21,'#38111c');dot(x,y,17,cos(i*PI*.5+p*14+s)>.1?'#fffadb':'#eea045');dot(x-4,y-5,7,white)}
 })
}
if(id===10){
 at(0,0,-.135+.045*cos(p),1,()=>{
 box(-1300,-396,2600,792,'#151321');
 for(let i=-14;i<=14;i++)for(let s of [-1,1])box(i*102-52-102*mod(t),s*343-22,65,44,bg,7);
 for(let j=-3;j<=3;j++)box(j*1020-492-1020*mod(t/10),-278,984,556,bg,12)
 })
}
if(id===11){
 at(0,540*(1-v),0,1,()=>{
 for(let j=0;j<3;j++){
 let y=480-j*89,w=680-j*104;
 box(-w,y,w*2,85,metal(-w+sin(p+j)*100,w*2,['#090915','#393754','#0d101c','#202039','#080918']));
 oval(0,y+85,w,54,metal(-w,w*2));
 box(-w,y+71,w*2,14,metal(-w,w*2));
 oval(0,y+71,w,54,metal(-w,w*2,['#151429','#3e4054','#111221','#0d0b16']));
 oval(0,y,w,55,metal(-w,w*2));
 oval(0,y-3,w-8,50,grad(0,y-57,0,y+42,['#767485','#262437','#111121']))
 }
 for(let j=0;j<3;j++)star(sin(p*2+j*2)*(449+j*101),356+j*89,8+12*pow(cos(p*4+j),8),white)
 })
}
if(id===12){
 let q=hold(t,1,3.3,16.7,19),a=hold(t,2.2,4.4,15.6,17.8);
 at(0,260+700*(1-v),0,1,()=>{
 box(-376,-130,752,310,metal(-376,752,['#610828','#af1034','#ea2449','#af0a39','#6a0827']),9);
 box(-56,-130,112,310,metal(-56,112));
 oval(0,-130,375,33,'#440921');
 at(-850*a,-130-420*q-410*a,-.31*q,1,()=>{
 box(-395,-98,790,106,metal(-395,790,['#770728','#ff4260','#ae0727']),8);box(-61,-98,122,106,metal(-61,122));
 for(let s of [-1,1])at(0,-105,0,s,()=>{
 c.beginPath();c.moveTo(0,8);c.bezierCurveTo(42,-196,287,-196,183,-57);c.bezierCurveTo(138,-4,66,8,0,8);fill(metal(0,195));
 c.beginPath();c.moveTo(22,-9);c.bezierCurveTo(100,-93,193,-145,171,-86);c.bezierCurveTo(150,-41,75,-14,22,-9);fill('#783219')
 },1);box(-36,-141,72,47,metal(-36,72),16)
 })
 });
 for(let i=0;i<115;i++){let f=(t-1.45-rnd(i)*.66)/3.6;if(f<0||f>1)continue;let x=(rnd(i+221)-.5)*2250*f,y=138-(2350+850*rnd(i+82))*f+3800*f*f;star(x,y,(7+14*rnd(i+33))*sin(f*PI),i%4?'#fbc561':white)}
}
if(id===13){
 for(let j=0;j<3;j++){
 let f=hold(t,.5+j*.75,2.3+j*.75,16-j*.5,19-j*.5);
 at((j-1)*555,1150*(1-f)+sin(p+j)*12+abs(j-1)*55,(j-1)*.13+(1-f)*.5,1,()=>{
 box(-301,-333,602,695,'#bdafa2',5);box(-301,-339,602,695,white,5);box(-272,-309,544,544,bg);
 box(-115,-363,230,52,'#e3b778',3);
 for(let i=0;i<14;i++)box(-114+16*i,-362,3,49,'#d9a863')
 })}
}
if(id===14)confetti(254)
if(id===15){
 for(let i=0;i<145;i++){
 let f=mod(t/20*(1+i%3)+rnd(i)),r=7+pow(rnd(i+428),2)*38,a=i+f*tau;
 at((rnd(i+562)-.5)*2500+350*f-180+100*sin(a*2),f*1280-640,a+sin(a*4),r,()=>{
 c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-1.3,.46,-.83,-1.48,0,-.78);c.bezierCurveTo(.89,-1.4,1.1,.61,0,1);fill(grad(-.76,0,.82,0,i%3?['#cb245a','#ff8097','#fff2eb']:['#89173f','#e03654','#ff9c9a']));
 c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-.21,0,0,-.78);c.lineWidth=.038;c.strokeStyle='#ffc4d0';c.stroke()
 },r*(.15+.85*abs(cos(3*a))))}
}
if(id===16){
 for(let i=0;i<430;i++){
 let f=mod(rnd(i)+t/20*(1+i%3)),a=i+f*tau,r=3+pow(rnd(i+500),5)*36,x=(rnd(i+680)-.5)*2300+90*sin(a),y=1240*f-620;
 if(r<9)dot(x,y,r,white);else at(x,y,a,r,()=>{for(let j=0;j<6;j++){c.rotate(PI/3);line([0,0],[0,1],.115,white);for(let k of [-1,1])line([0,.49],[.27*k,.77],.096,white)}})
 }
}
if(id===17){
 let q=hold(u,.5,2,7.8,9.5),f=hold(u,.1,1.2,8.8,9.9);
 at(-800,322,0,1,()=>{
 if(q>.005){box(0,-85,1100*q,170,grad(0,-85,950,85,['#11152c','#2a225c','#121323']),15);
 box(24,85,775*q,56,'#f3f0ff',8);box(1090*q,-85,13,170,'#f1ab4a',6)}
 if(f>.001)at(0,0,0,f,()=>{dot(0,0,119,ink);dot(0,0,109,metal(-109,218));dot(0,0,98,bg);ring(0,0,126,6,white,p*2,1.2)})
 })
}
if(id===18){
 at(0,0,0,1,()=>{
 for(let i=0;i<4;i++)at(0,0,i*PI*.5,1,()=>{
 let z=260+140*(1-hold(u,0,2,8,10));line([z,z],[z-75,z],9,white);line([z,z],[z,z-75],9,white);
 ring(0,0,312+15*sin(p*4),6,'#e77631',p*2,.9)
 });
 for(let i=0;i<100;i++){let a=i*tau/100;line([sin(a)*350,cos(a)*350],[sin(a)*(i%5?359:376),cos(a)*(i%5?359:376)],i%5?3:5,white)}
 ring(0,0,208,3,white);ring(0,0,225,9,'#fc6633',-PI/2,tau*hold(u,.4,4.2,6,9.6));
 for(let i=0;i<4;i++){c.rotate(PI/2);line([0,24],[0,58],5,white)}dot(0,0,6,'#fb813a')
 })
}
if(id===19){
 const path=s=>[-690+1380*s,195-365*s+127*sin(s*PI*2)-85*sin(s*PI*3)];
 let progress=hold(t,1.7,7,14,18.3);
 for(let i=0;i<63*progress;i++)line(path(i/63),path((i+.58)/63),12,white);
 for(let i=0;i<2;i++){
 let [x,y]=path(i),q=hold(t,i?6.7:.1,i?7.8:1.2,i?13.5:18.4,i?14.6:19.7);
 if(q>.001)at(x,y,0,q,()=>{
 let f=mod(t*.6+i*.34);if(f<.97)at(0,0,0,1,()=>ring(0,0,40+120*f,9*(1-f),white),.32);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-25,-40,-105,-116,-105,-178);c.arc(0,-178,105,PI,tau);c.bezierCurveTo(105,-116,25,-40,0,0);fill(metal(-105,210,['#9d092e','#ff4f66','#ea103d','#8d0e35']));dot(0,-178,54,white);dot(0,-178,39,bg)
 })}
 let [x,y]=path(progress);if(progress>0&&progress<1)dot(x,y,14*sin(PI*progress)**.2,'#ff3857')
}
if(id===20){
 let q=.16+.84*(.5+.5*sin(p*7)*cos(p*4));
 for(let i=-51;i<=51;i++){
 let a=abs(i)/52,f=abs(sin(i*.47+p*24)*.52+sin(i*.12-p*17)*.27+cos(i*.9+p*13)*.21),h=7+pow(1-a,1.12)*(76+342*f)*q;
 box(i*17-5,-h,10,h*2,grad(0,-h,0,h,['#fad8bc','#ff7455','#ff355d','#9c56f5']),5)
 }
}
}
