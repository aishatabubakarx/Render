function originalPaint(cv,id,t,bg='#00ff00') {
t=t%20;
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
if(bg==='alpha')c.clearRect(-970,-550,1940,1100);else box(-970,-550,1940,1100,bg)
function alpha(a,f){c.save();c.globalAlpha*=min(1,max(0,a));f();c.restore()}
function halo(x,y,r,col,a=1){let h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,col);h.addColorStop(.32,col+'80');h.addColorStop(1,col+'00');alpha(a,()=>box(x-r,y-r,2*r,2*r,h))}
function glint(x,y,r,col){if(r<.9)return;halo(x,y,r*1.55,col,.48);at(x,y,0,1,()=>{star(0,0,r,col);star(0,0,r*.67,'#ffffff')},1.33)}
function edge(i,d=88){let side=i%6,s=side%2?1:-1,a=rnd(i+73+id*91),z=rnd(i+175),q=i*2.4+p*(1+i%3),f=pow(z,1.52)*d+8+13*sin(q);return side<4?[(a-.5)*1960+28*cos(q),s*(540-f)]:[s*(960-f),(a-.5)*1110+24*cos(q)]}
function dust(n,pal,d=128){
 for(let i=0;i<n;i++){let [x,y]=edge(i+id*120,d),r=rnd(i+319),col=pal[i%pal.length],a=.5+.5*sin(i*81+p*(2+i%7));
 if(i%22===0)glint(x,y,(.12+a**4)*(10+r*19),col);
 else alpha(.3+.67*a,()=>dot(x,y,1.1+r**4*4.8,col))
 }}
function flakes(x,y,r,a,i){at(x,y,a,r,()=>{
 let hue=i%2?'#c7eaff':'#f4fcff';
 for(let k=0;k<6;k++){c.rotate(PI/3);
 line([0,0],[0,1],.047,hue);line([0,.33],[.29,.172],.035,hue);dot(0,.98,.044,white)
 for(let f of [-1,1])for(let j=0;j<2;j++){let v=.46+.22*j;line([0,v],[f*(.24-.075*j),v+.19],.043,hue);if(i%3===0)line([f*.1,v+.08],[f*.125,v+.22],.029,hue)}
 }star(0,0,.36,'#fffafa',6)
 })}
const sky=['#edfaff','#99c9ff','#fffbfa'],warm=['#fff3c7','#ffbc5b','#fff8ee'],pink=['#ffc9d9','#ff8899','#ffddd5'],vio=['#cab4ff','#97cbff','#fffaff'],fire=['#f13829','#ffa04c','#fff0c7'];
let pal=[1,2,3,4,5,6,8,9,10,17,22,27,31,37,39,40,49].includes(id)?sky:[12,15,30,32,33,34,47,48].includes(id)?vio:[13,18,24,41,42].includes(id)?pink:[7,19,20,38,43,44].includes(id)?fire:warm;
let A=pal[0],B=pal[1],D=pal[2],G='#ffce73',W='#fffff7',C='#fff6e3',N='#16162b',L='#74402a',I='#abdcff',P='#fd9aab';
const each=(n,fn)=>{for(let i=0;i<n;i++)fn(i)},both=fn=>{fn(-1);fn(1)},turn=(n,fn)=>each(n,i=>at(0,0,tau*i/n,1,()=>fn(i)));
function stroke(pts,w,col){c.beginPath();for(let a of pts)c.lineTo(...a);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function regular(n,r,a=0){return Array.from({length:n},(_,i)=>[sin(a+i*tau/n)*r,-cos(a+i*tau/n)*r])}
function bead(x,y,r,col=A,shade='#767394'){
 let h=c.createRadialGradient(x-.29*r,y-.4*r,r*.04,x,y,r);[W,col,shade,col].forEach((v,i)=>h.addColorStop([0,.32,.86,1][i],v));dot(x,y,r,h);dot(x-.33*r,y-.41*r,r*.127,W)
}
function gem(x,y,r,col=B,n=8){at(x,y,0,r,()=>{
 let f=regular(n,1),b=regular(n,.54,PI/n);
 each(n,i=>{let j=(i+1)%n;poly([f[i],f[j],b[i]],i%2?col:A);poly([b[i],f[j],b[j]],[W,col,'#7384a6',D][i%4])});poly(b,metal(-.5,1,[W,col,A]));glint(-.4,-.62,.37+.21*sin(p*4+x),W)
 })}
function band(y,h,col,a,b){let pts=[];for(let x=-1000;x<1010;x+=8)pts.push([x,y+a*sin(x*.005+p+b)+a*.48*cos(x*.009-p*2+b)]);stroke(pts,h,col)}
function flower(n,r,col,hue,hub){turn(n,j=>{let u=j%2?.78:.86;oval(0,-r*.54,r*2.08/n,r*.5,grad(0,-r,0,0,[col,hue,hub]));line([0,-r*.17],[0,-r*u],r*.012,col)});dot(0,0,r*.24,hub);turn(11,()=>dot(0,r*.19,r*.037,G))}
function bow(x,y,r,colors){at(x,y,0,r,()=>{
 both(s=>at(0,0,0,s,()=>{
 poly([[0,0],[.6,.95],[.57,.58],[.89,.65],[.16,-.06]],metal(0,.7,colors));
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(1.27,-1.25,1.4,.94,0,.09);fill(metal(0,1,colors));oval(.58,-.01,.234,.105,'#843126')
 },1));box(-.2,-.2,.4,.46,metal(-.2,.4,colors),.09)})}
function fringe(n,r,fn,d=94){each(n,i=>{let [x,y]=edge(i+id*60,d),a=i*4+sin(p*2+i)*.34;at(x,y,0,r*(.34+.66*rnd(i*8+32)),()=>fn(i,a))})}
function rail(n,r,fn,h=468,w=876){both(s=>{each(n,i=>{let j=i+(s+1)*n,a=i*4+p*2;at((i+.5)*1920/n-960+7*sin(a),s*h+18*cos(a),0,r,()=>fn(j,a,s))});let m=Math.max(2,Math.round(n*.39));each(m,i=>{let a=8*i+p*2;at(s*w+20*sin(a),(i+.5)*760/m-380+11*cos(a),0,r,()=>fn(i+3*n,a,s))})})}
function stream(n,r,dir,fn){each(n,i=>{let f=mod(rnd(i+44)+t/20*(1+i%3)),a=f*tau+i*7,x=(i%2?1:-1)*(855+76*sin(2*a)+26*cos(a*5)),y=dir*(f*1440-720);at(x,y,0,r*(.32+.68*rnd(i+70)),()=>fn(i,a))})}
function corners(fn){both(s=>both(z=>at(s*958,z*542,0,-s,()=>fn(s,z),-z)))}
function hang(n,r,fn){each(n,i=>{let x=(i+.5)*1920/n-960,j=min(i,n-1-i),y=-540+63+74*rnd(j+13)+(j===0?94:0),a=.1*cos(i+p*2);at(x,-540,a,1,()=>{line([0,0],[0,540+y],2.6,A);at(0,540+y,0,r*(.68+.32*rnd(j+21)),()=>fn(i,a))})})}
function snow(n){stream(n,26,1,(i,a)=>i%4===0?flakes(0,0,1,a,i):dot(0,0,.24,W))}
function spray(n=72){each(n,i=>{let [x,y]=edge(i+84,131),r=10+rnd(73+i)**2*65,col=pal[i%3];alpha(.065+.092*(1+sin(i+p*2))*.5,()=>{if(i%3===0)halo(x,y,r,col);else{dot(x,y,r,col);ring(x,y,r,2.6,col);ring(x,y,r*.91,3.1,W,i+.5*sin(p+i),1)}})})}
spray(id===1?141:id%3===0?58:85);
dust(388+id%5*60,pal,145);
switch(id){
case 1:
 fringe(106,56,(i,a)=>alpha(.46+.48*rnd(i),()=>flakes(0,0,1,a+p*(i%2?1:-1),i)),125);snow(94);break;
case 2:
 stream(78,56,1,(i,a)=>at(0,0,.25*sin(a),1,()=>gem(0,0,1,I,6),1.5));fringe(60,37,(i,a)=>at(0,0,a,1,()=>gem(0,0,1,I,4),1.4));break;
case 3:
 corners(()=>{each(6,k=>at(0,0,.05+k*.29+.024*sin(p+k),1,()=>{
 let l=k===0?784:k===5?380:188+25*k;line([0,0],[l,0],8,'#56433b');each(52,j=>{let x=l*j/52,u=(1-j/62)*62;both(s=>{let y=u*(.45+rnd(k+j*2)*.64)*s;line([x,0],[x+u,y],4.2,['#2e4e65','#53869a','#b0cbda'][j%3]);if(j%4===0)line([x+u*.5,y*.5],[x+u,y],4,W)})})
 }))});snow(149);break;
case 4:
 both(s=>{each(7,j=>{c.beginPath();for(let x=-980;x<=980;x+=6){let y=484+48*sin(x*.005+p+j*.14)+19*sin(.013*x-p*2);c.lineTo(x,s*y)}c.lineWidth=19;c.strokeStyle=metal(-1080+170*sin(p),1980,['#689fff','#8ef0ff','#fa8dfe','#979aff','#88ecff']);alpha(.19,()=>c.stroke())});each(250,j=>{let x=j*8-975,y=s*(497+46*sin(x*.005+p));alpha(.21,()=>line([x,y],[x,y-s*(29+91*rnd(j))],3,I))})});snow(87);break;
case 5:
 hang(13,62,(i,a)=>{let col=i%2?'#80b0fc':'#eeeaff';box(-.16,-1.16,.32,.29,metal(-.16,.32),.06);bead(0,0,1,col,'#1e3c7b');flakes(0,0,.59,a,i);glint(-.44,-.7,.23+.15*sin(p*3+i),W)});
 fringe(37,32,(i,a)=>flakes(0,0,1,a,i),60);snow(80);break;
case 6:
 each(24,i=>{let h=48+rnd(i+22)*62;at(i*85-985,516,0,1,()=>{box(-40,-h,80,h,metal(-40,80,['#13213b','#735365','#23365a']));poly([[-52,-h],[0,-h-49],[52,-h]],'#92a4c5');stroke([[-51,-h],[0,-h-49],[51,-h]],9,W);both(s=>{box(19*s-8,-h+13,16,25,i%3?G:I);line([19*s,-h+13],[19*s,-h+38],2,L)});if(i%3)halo(-19,-h+22,31,G,.6+.26*cos(i+4*p))})});
 band(531,52,W,9,0);snow(125);fringe(41,18,(i,a)=>flakes(0,0,1,a,i));break;
case 7:
 both(s=>{box(-961,s*480-62,1922,124,'#9e1236');each(29,i=>at((i-14)*69,480*s,0,1,()=>{for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((i%2?abs(x)+abs(y)===4:x===0||y===0||abs(x)===abs(y))){let a=x*7,b=y*7;stroke([[a-2,b-2],[a,b+2],[a+2,b-2]],2.4,W)}}));each(2,j=>line([-980,s*(430+100*j)],[980,s*(430+100*j)],5,W))});snow(108);break;
case 8:
 rail(9,56,(i,a)=>at(0,0,.32*sin(a),1,()=>{dot(0,.66,.22,G);c.beginPath();c.moveTo(-.82,.58);c.bezierCurveTo(-.38,.2,-.8,-.81,0,-.79);c.bezierCurveTo(.8,-.81,.38,.2,.82,.58);fill(metal(-.81,1.62,steel));box(-.86,.5,1.72,.16,metal(-.86,1.72,steel),.08);bow(0,-.79,.44,['#7c0c30','#fc524f','#a90529'])}));snow(52);break;
case 9:
 both(s=>each(97,i=>{let x=i*20-960,h=26+pow(rnd(i+s*4),3)*(s>0?98:149);poly([[x-15,s*541],[x,s*(541-h)],[x+16,s*541]],metal(x-15,31,['#4382bd','#ecfbff','#759fcb','#cdeaf6']));if(i%3===0)glint(x,s*(541-h),17*(.5+.5*cos(i+6*p))**4,W)}));snow(86);break;
case 10:
 rail(10,63,(i,a)=>{ring(0,0,.94,.034,W);ring(0,0,1,.028,B);flakes(0,0,.82,p*(i%2?1:-1),i);turn(12,()=>dot(0,1,.049,W))});fringe(55,17,(i,a)=>flakes(0,0,1,a,i));break;
case 11:
 fringe(78,63,(i,a)=>at(0,0,a,1,()=>flower(13,1,W,'#f7e8dc','#bb6225')));stream(50,21,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.35,1,W)));break;
case 12:
 both(s=>both(z=>each(30,i=>at(s*(987-i*24),z*560,(z===1?0:PI)+.37*sin(i)+.12*sin(p*2+i),.49+.55*rnd(i+92),()=>{line([0,0],[0,-190],3,'#80778c');each(11,k=>{let a=k%2?-1:1;at(7*a,-78-k*10,.62*a,1,()=>oval(0,0,8,16,['#9b72eb','#caa1fa','#7547ad'][k%3]))})}))));
 stream(42,24,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.38,1,'#bb93ea')));break;
case 13:
 rail(11,64,(i,a)=>at(0,0,.13*sin(a),1,()=>{each(4,k=>at(0,0,k*.66,1,()=>flower(7,1-k*.2,['#dc3d69','#f97f97','#ffc9b4','#fff3ec'][k],'#e7406e',G)))}));stream(49,29,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.51,1,metal(-.5,1,pink))));break;
case 14:
 both(s=>each(71,i=>at((i-35)*28,s*558,(s>0?0:PI)+.35*sin(i*4)+.18*sin(i*.14+p*2),.4+.59*rnd(i*45),()=>{
 line([0,0],[0,-182],3,'#c89045');each(9,k=>both(z=>at(z*8,-83-k*11,.62*z,1,()=>{oval(0,0,6,13,metal(-6,12));line([0,-10],[0,-34],1.6,'#ffdb7b')}))) })));
 stream(60,13,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.32,1,G)));break;
case 15:{
 function wings(i,a){at(0,0,.35*cos(2*a),1,()=>{both(s=>at(0,0,0,s*(.19+.81*abs(sin(a*5))),()=>{for(let j=0;j<2;j++)at(0,0,j*1.22,j?.74:1,()=>{c.beginPath();c.moveTo(0,.2);c.bezierCurveTo(.52,.27,1.4,-.15,1.08,-.92);c.quadraticCurveTo(.13,-.81,0,.2);fill(grad(0,0,1,-.4,['#151344','#5936cf','#64d6ff','#3133a4','#100c2d']));each(5,k=>{line([0,.12],[.69+k*.074,-.09-k*.158],.018,N);dot(.78+k*.056,-.11-k*.15,.034,W)})})},1));oval(0,0,.055,.41,N)})}
 stream(29,61,-1,wings);both(s=>each(11,i=>at((mod(i/11+t/20)*2-1)*1130,s*(467+37*sin(i+3*p)),s*1.4,25+12*sin(i+p),()=>wings(i,i+p))));break}
case 16:
 corners(()=>each(4,k=>at(0,0,k*.42+.064*sin(k+p),1,()=>{
 let n=[55,32,22,21][k];each(n,j=>{let x=j*12,y=40*sin(x*.006+p*.0)+27*sin(p+x*.005);line([x,y],[x+12,40*sin((x+12)*.006)+27*sin(p+(x+12)*.005)],3,G);
 both(z=>at(x,y,-z*(.72+.2*sin(p+x*.009)),(1-j/n*.87),()=>oval(24,0,34,9,metal(-10,66,['#8d3c23','#ffbe85','#b15f37']))))})
 })));break;
case 17:{
 function seed(i,a){at(0,0,.78*sin(a*2),1,()=>{line([0,-.15],[0,.83],.023,W);oval(0,.8,.056,.18,G);each(17,k=>{let f=(k-8)*.136;line([0,-.16],[sin(f)*.8,-.17-cos(f)*.8],.018,W)})})}
 stream(62,52,-1,seed);fringe(31,46,seed,57);corners(()=>at(83,87,0,1,()=>turn(43,j=>at(0,-51,.02*cos(p+j),31,()=>seed(j,0)))));break}
case 18:
 both(s=>each(8,i=>at(i*245-854,s*(461+12*sin(i+p*2)),0,1,()=>{
 each(3,k=>at(0,24,0,1,()=>alpha(.84-k*.24,()=>ring(0,0,69+16*k+7*sin(i+p*4),3,I)),.24));
 each(9,j=>at(0,20,(j-4)*(.342+.04*sin(i+p*2)),1,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-33,-37,0,-83);c.quadraticCurveTo(33,-37,0,0);fill(grad(0,0,0,-83,['#ce366a','#ff9ec7',W]))}));oval(0,8,22,10,G)
 })));stream(40,18,-1,(i,a)=>bead(0,0,.7,P));break;
case 19:{
 function acorn(i,a){at(0,0,a,1,()=>{if(i%2){oval(0,0,.62,.93,metal(-.62,1.24,['#813415','#fdbe6e','#a3562b']));oval(0,-.58,.76,.45,'#6b321c');line([0,-.77],[.21,-1.35],.14,L);each(7,k=>dot((k-3)*.17,-.55,.055,G))}
 else{line([0,-1],[0,1],.035,G);both(s=>each(4,k=>at(s*.19,k*.36-.66,s*.68,1,()=>oval(0,0,.27,.46,metal(-.27,.54,fire)))))}})}
 fringe(56,46,acorn);stream(50,51,1,acorn);break}
case 20:
 fringe(30,30,()=>flower(5,1,W,C,G));rail(10,57,(i,a)=>at(0,0,a+p,1,()=>{
 dot(0,0,1,'#e36d0d');dot(0,0,.94,'#ffefbc');dot(0,0,.81,'#ff9c13');turn(10,j=>{line([0,0],[0,.84],.039,C);oval(.14,.47,.025,.08,W)});ring(0,0,.72,.044,'#ffcf58');dot(0,0,.12,W)}));break;
case 21:
 for(let row=0;row<3;row++)both(s=>each(102,i=>{let x=i*19-960,y=460+row*27+37*cos(x*.006+p+row*.96);bead(x,s*y,9+2*sin(i+p),C,'#9f8394');if(i%12===0)glint(x,s*y,18*pow(.5+.5*sin(p*3+i),3),W)}));
 both(s=>each(52,i=>bead(s*(892+26*cos(i*.13+p)),i*18-468,9,C)));break;
case 22:
 stream(48,54,1,(i,a)=>at(0,0,a,1,()=>gem(0,0,1,'#afe4ff',9),.26+.74*abs(cos(a*2))));fringe(44,45,(i,a)=>gem(0,0,1,I,8));break;
case 23:
 corners(()=>{each(3,j=>at(0,0,0,1-j*.28,()=>{let r=258;each(18,k=>{let a=k*PI/36,b=(k+1)*PI/36;poly([[0,0],[r*cos(a),r*sin(a)],[r*cos(b),r*sin(b)]],grad(0,0,r*cos(a),r*sin(a),k%2?gold:[N,'#372432',N]))});ring(0,0,r,6,G,0,PI/2);glint(r*cos(.76+.63*cos(p)),r*sin(.76+.63*cos(p)),30,W)}))});
 both(s=>each(4,k=>band(s*(476+12*k),3,metal(-970,1940),13,k*.22)));break;
case 24:
 both(s=>{each(3,j=>band(s*(476+13*j),21,metal(-1200+260*cos(p),1960,['#870323','#f13c66','#ffb297','#9a0339','#500625']),32,.14*j));each(6,i=>bow(i*315-788,s*(488+32*sin((i*315-788)*.005+p)),49,['#870323','#ff8590','#c00544']))});stream(43,18,1,(i,a)=>at(0,0,a,1,()=>box(-.24,-1,.48,2,metal(-.24,.48))));break;
case 25:{
 function fizz(i,a){alpha(.8,()=>{ring(0,0,.87,.035,G);ring(0,0,.79,.085,W,3.9+.25*sin(a),.89);dot(-.58,-.27,.1,W);halo(0,.42,.54,G,.5)})}
 stream(153,45,-1,fizz);fringe(105,42,fizz,76);break}
case 26:
 rail(8,47,(i,a)=>{both(s=>at(.48*s,.14*s,.41*s,1,()=>{ring(0,0,.87,.19,metal(-1,2));ring(0,0,.964,.023,W)},.76+.14*sin(a)));gem(.52,-.66,.33,W);glint(.55,-.75,.48*(.5+.5*cos(a)),W)});break;
case 27:{
 function feather(i,a){at(0,0,.94*sin(a*2),1,()=>{each(38,j=>{let y=j*.05-.94,x=.21*y*y,w=.32*sin(j*PI/38);both(s=>line([x,y],[x+w*s,y-.29*sin(j*PI/38)],.057,j%3?C:W))});stroke([[.22,-.92],[.05,-.49],[0,0],[.05,.49],[.3,1.23]],.032,G)})}
 stream(44,61,1,feather);fringe(29,48,feather,65);break}
case 28:
 hang(15,62,()=>{ring(0,0,1,.09,metal(-1,2));gem(0,0,.91,'#1645ac',8);turn(15,()=>bead(0,1.04,.079,G,L))});
 both(s=>each(12,i=>at(i*163-898,s*492,.2*sin(i+p),1,()=>{if(s===1){gem(0,0,43,'#193aab',6);ring(0,0,46,4,G)}})));stream(30,14,-1,()=>gem(0,0,1,'#3259b9'));break;
case 29:{
 function curl(i,a){at(0,0,.48*sin(a),1,()=>each(45,k=>{let q=k*.41+a*2;line([.41*sin(q),k*.045-1],[.41*sin(q+.41),k*.045-.955],.065+.11*abs(cos(q)),cos(q)>0?i%2?G:P:i%2?'#b47123':'#a31b54')}))}
 fringe(31,57,curl);stream(34,64,1,curl);dust(625,pal);break}
case 30:
 rail(14,64,(i,a)=>at(0,0,a*.0+.51*sin(a),1,()=>{let v=regular(3,1);each(3,j=>{poly([[0,0],v[j],v[(j+1)%3]],metal(-1+.4*cos(a),2,[W,'#888eff','#f7c9ff','#7feaff',W]));line([0,0],v[j],.017,W)});glint(0,-1,.33*(1+sin(a)),W)}));break;
case 31:
 rail(12,43,(i,a)=>{let q=(i%12)/12*tau+.28*sin(p);halo(0,0,1.65,I,.24);dot(0,0,1,N);c.beginPath();c.arc(0,0,1,-PI/2,PI/2);c.ellipse(0,0,max(.001,abs(cos(q))),1,0,PI/2,PI*1.5,cos(q)>0);fill(metal(-1,2,[I,W,'#c4bddf']));ring(0,0,1,.031,I)});dust(620,sky);break;
case 32:
 each(37,i=>{let f=mod(rnd(i)+t/20*(2+i%3)),x=2500*f-1250,y=(i%2?1:-1)*(407+114*rnd(i+20)+29*sin(6*f+i));let h=grad(x-250,0,x,0,['#8bc6ff00',B,W]);line([x-250,y+43],[x,y],3,h);glint(x,y,10+13*rnd(i*13),W)});stream(33,11,1,()=>glint(0,0,1,W));break;
case 33:
 rail(7,52,(i,a)=>{let col=['#efa65b','#749bfd','#c674b0','#ff7541'][i%4];ring(0,0,1.35,.026,I);bead(0,0,.87,col,N);bead(1.35*cos(a),1.35*sin(a),.19,W);if(i%2===0)at(0,0,-.38,1,()=>ring(0,0,1.3,.12,C,0,PI),.28)});break;
case 34:
 rail(6,72,(i,a)=>at(0,0,a*.5,1,()=>{halo(0,0,1.36,B,.28);turn(3,()=>each(72,j=>{let q=j/72,u=q*4.5+.59*rnd(i+j);dot(q*cos(u),q*sin(u),.009+.023*rnd(j+64),j%3?A:B)}));glint(0,0,.31,W)},.72));break;
case 35:
 rail(6,63,(i,a)=>{halo(0,0,1.66,'#ff8c26',.94);turn(47,j=>line([0,.59],[0,.79+.49*rnd(j)*(.5+.5*sin(a+j))],.021,G));dot(0,0,.71,N);ring(0,0,.73,.043,C);glint(.73*cos(a),.73*sin(a),.45,W)});break;
case 36:
 both(s=>both(z=>each(173,i=>{let f=mod(rnd(i)+t/20*(4+i%5)),x=s*(773+147*rnd(i*26)),r=rnd(i*13)*2-1;
 let point=q=>[x+r*q*211,z*(559-(950+730*rnd(i+1))*q*(1-q))];
 let [a,b]=point(f);alpha(sin(f*PI),()=>{line(point(max(0,f-.033)),[a,b],2+i%3,i%3?G:W);if(i%13===0)glint(a,b,11,W)})})));dust(580,warm);break;
case 37:
 stream(25,66,-1,(i,a)=>{let h=.81+.15*sin(a*5);each(8,j=>{let pts=[];each(19,k=>pts.push([(j-3.5)*.12+.098*sin(k*.39+a*4+j),k*.108]));stroke(pts,.023,j%2?'#de9dff':I)});
 at(0,0,0,h,()=>{c.beginPath();c.arc(0,0,1,PI,tau);c.quadraticCurveTo(0,.34,-1,0);fill(grad(0,-1,0,.12,['#eee1ff','#ac71ec','#668cff','#e3edff']));each(7,j=>dot((j-3)*.27,0,.115,I))},2-h)
 });fringe(78,13,()=>ring(0,0,1,.12,I));break;
case 38:
 corners(()=>each(3,k=>at(60+k*103,0,.14*k,1,()=>{function branch(n,x,y,a,l){if(!n)return;let X=x+sin(a)*l,Y=y+cos(a)*l;line([x,y],[X,Y],n*3,k%2?'#ff9779':'#eb5276');both(s=>branch(n-1,X,Y,a+s*.48+.05*sin(p*2+X),l*.7))}branch(5,0,0,.09*sin(p),79)})));
 both(s=>each(17,i=>{let x=2300*mod(i/17+t/20)-1150,y=s*(461+52*sin(x*.01+i));at(x,y,.11*sin(p*6+i),.53+.42*rnd(i),()=>{poly([[-24,0],[-64,24*cos(i+7*p)],[-64,-24*cos(i+7*p)]],G);oval(0,0,42,23,'#ff733d');oval(0,0,8,22,C);dot(23,-5,4,N)})}));break;
case 39:
 rail(9,57,(i,a)=>at(0,0,.28*sin(a),1,()=>{each(13,k=>at(0,.65,(k-6)*.162,1,()=>{oval(0,-.7,.154,.82,metal(-.15,.3,[P,C,'#db8a7c']))}));bead(0,.55,.34,W)}));stream(42,12,-1,()=>bead(0,0,1));break;
case 40:
 both(s=>{each(5,j=>{let arr=[];for(let x=-980;x<=990;x+=6){let y=428+j*24+34*sin(.009*x+p*2+j*.45)+15*cos(x*.017-p*3);arr.push([x,s*y])}
 poly([...arr,[990,s*550],[-980,s*550]],['#b9f4ff','#61c8fa','#328fe1','#2754a2','#162f62'][j]);stroke(arr,4,I);if(j===0)each(150,k=>{let [x,y]=arr[k*2];dot(x,y-s*14*(1+cos(p*4+k)),rnd(k)*7+1,W)})})});stream(42,20,-1,()=>ring(0,0,1,.12,I));break;
case 41:{
 function balloon(i,a){at(0,0,.21*sin(a),1,()=>{stroke([[0,.81],[.14*sin(a),1.36],[-.15*sin(a),1.94],[0,2.4]],.022,C);c.beginPath();c.moveTo(0,.91);c.bezierCurveTo(-2.21,-.81,-.42,-1.43,0,-.59);c.bezierCurveTo(.57,-1.51,2.03,-.65,0,.91);fill(metal(-1,2,['#7a012c','#ff779a','#d80035','#9d0934']));oval(-.52,-.59,.17,.066,W)})}
 stream(43,49,-1,balloon);fringe(31,26,balloon,54);break}
case 42:
 each(25,i=>at(i*80-960,535,0,1,()=>{let h=66+94*rnd(i);box(-15,-h,30,h+8,metal(-15,30,i%2?pink:sky));each(4,k=>line([-14,-h+24+k*23],[14,-h+9+k*23],5,W));line([0,-h],[0,-h-14],3,N);halo(0,-h-22,53,G,.54);at(0,-h-24,.19*sin(7*p+i),1,()=>oval(0,0,10,20+3*cos(i+p*9),'#ffaf2b'));dot(0,-h-20,6,W)}));
 fringe(173,13,(i,a)=>at(0,0,a+p,1,()=>box(-.38,-1,.76,2,[G,P,I,W][i%4],.31)),82);break;
case 43:
 rail(10,55,(i,a)=>at(0,0,.16*sin(a),1,()=>{box(-1,-.62,2,1.46,metal(-1,2,i%2?['#8e112a','#f6423a','#850025']:gold),.07);box(-1.08,-.85,2.16,.39,metal(-1,2,i%2?fire:gold));box(-.17,-.85,.34,1.69,metal(-.17,.34,i%2?gold:fire));bow(0,-.89,.56,i%2?gold:fire)}));break;
case 44:
 hang(11,62,(i,a)=>{line([0,.84],[0,1.59],.097,G);box(-.11,1.48,.22,.56,'#ce2141');oval(0,0,.88,1,metal(-.88,1.76,['#840926','#ff503a','#ffab39','#ed2718','#890419']));each(8,j=>{let y=(j-3.5)*.214;line([-.87*Math.sqrt(1-y*y),y],[.87*Math.sqrt(1-y*y),y],.024,'#a7181a')});both(s=>box(-.41,s*.93-.092,.82,.184,metal(-.41,.82)));star(0,0,.44,C,8)});
 both(s=>{each(4,j=>band(s*(497+j*9),5,metal(-935,1880),15,j*.4))});stream(50,14,-1,()=>star(0,0,1,G));break;
case 45:
 each(13,i=>at(i*156-936,543,0,1,()=>{for(let j=0;j<2;j++){let h=86+24*cos(i*.52)-11*j,w=74-9*j;c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w,-h*.84,-31,-h*.74,0,-h-33);c.bezierCurveTo(32,-h*.74,w,-h*.84,w,0);c.lineWidth=5-j*2;c.strokeStyle=metal(-74,148);c.stroke()}star(0,-54,20+4*cos(i+3*p),G,8)}));
 hang(11,57,(i,a)=>{if(i%2)star(0,0,.8,metal(-1,2),8);else{c.beginPath();c.arc(0,0,1,-1.06,1.06,true);c.bezierCurveTo(-.64,.62,-.64,-.62,.49,-.87);fill(metal(-1,1.56));star(.44,0,.28,W,5)}});stream(29,27,-1,()=>star(0,0,1,G,8));break;
case 46:
 rail(12,75,(i,a)=>at(0,0,(i%2?1:-1)*p,1,()=>{let h=metal(-1,2,gold);turn(16,()=>box(-.086,-1,.172,.241,h,.02));ring(0,0,.734,.21,h);turn(6,()=>line([0,.12],[0,.71],.084,h));ring(0,0,.17,.1,h);dot(0,0,.068,G)}));break;
case 47:
 both(s=>{each(9,j=>{let y=(391+j*15)*s,pts=[[-970,y],[-650+30*j,y],[-598+30*j,y+52*s],[367+j*17,y+52*s],[419+j*17,y],[978,y]];stroke(pts,3,j%2?I:'#8e63f1');each(2,k=>{let x=mod(t/10+k*.5+j*.12)*2100-1050;let d=min(52,max(0,x+650-30*j),max(0,419+j*17-x));glint(x,y+d*s,12,W)})});each(12,j=>{let y=j*74-412;line([s*960,y],[s*815,y],3,I);ring(s*807,y,10,3,B);dot(s*807,y,5+3*cos(j+p*4),W)})});break;
case 48:
 both(s=>each(115,i=>{let h=23+96*abs(cos(i*.28+p*6)*sin(i*.15-p*3)),x=i*17-969;box(x,s>0?540-h:-540,11,h,grad(x,540*s,x,(540-h)*s,[B,'#af69ff',W]),5)}));
 stream(36,35,-1,()=>{oval(-.31,.32,.44,.29,I);line([.076,.32],[.076,-.96],.124,I);stroke([[.076,-.93],[.58,-.62],[.61,-.32]],.16,I)});break;
case 49:
 both(s=>{each(54,i=>{let x=i*38-1060+mod(t/10)*76;box(x,s*470-60,38.5,120,'#202338');both(z=>box(x+7,s*470+z*44-7,23,14,C,3));if(i%2===0)box(x,s*470-32,4,64,'#8b8899')});
 each(4,j=>glint(s*865,236*j-355,18+34*pow(.5+.5*sin(p*3+j),4),G))});break;
case 50:
 rail(6,65,(i,a)=>{dot(0,0,1,metal(-1,2));dot(0,0,.89,N);turn(12,j=>line([0,.72],[0,.84],.044,G));at(0,0,p*2,1,()=>line([0,.08],[0,-.74],.041,W));line([0,0],[-.31,-.46],.069,G);dot(0,0,.088,W)});
 fringe(42,50,(i,a)=>turn(14,()=>{let q=mod(t/5+i*.31);alpha(sin(q*PI),()=>line([0,.25*q],[0,q],.041,G))}));break;
}
each(25,i=>{let [x,y]=edge(i+21,138);glint(x,y,31*(.5+.5*cos(i*33+p*(3+i%4)))**6,W)})
}

function paint(cv,id,t,bg='#00ff00') {
if([1, 3, 4, 5, 15, 17, 20, 23, 25, 29, 31, 32, 34, 36, 37, 44, 45, 48].includes(id))return originalPaint(cv,id,t,bg);
t=t%20;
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
if(bg==='alpha')c.clearRect(-970,-550,1940,1100);else box(-970,-550,1940,1100,bg)
function alpha(a,f){c.save();c.globalAlpha*=min(1,max(0,a));f();c.restore()}
function halo(x,y,r,col,a=1){let h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,col);h.addColorStop(.32,col+'80');h.addColorStop(1,col+'00');alpha(a,()=>box(x-r,y-r,2*r,2*r,h))}
function glint(x,y,r,col){if(r<.9)return;halo(x,y,r*1.55,col,.48);at(x,y,0,1,()=>{star(0,0,r,col);star(0,0,r*.67,'#ffffff')},1.33)}
function edge(i,d=88){let side=i%6,s=side%2?1:-1,a=rnd(i+73+id*91),z=rnd(i+175),q=i*2.4+p*(1+i%3),f=pow(z,1.52)*d+8+13*sin(q);return side<4?[(a-.5)*1960+28*cos(q),s*(540-f)]:[s*(960-f),(a-.5)*1110+24*cos(q)]}
function dust(n,pal,d=128){
 for(let i=0;i<n;i++){let [x,y]=edge(i+id*120,d),r=rnd(i+319),col=pal[i%pal.length],a=.5+.5*sin(i*81+p*(2+i%7));
 if(i%22===0)glint(x,y,(.12+a**4)*(10+r*19),col);
 else alpha(.3+.67*a,()=>dot(x,y,1.1+r**4*4.8,col))
 }}
function flakes(x,y,r,a,i){at(x,y,a,r,()=>{
 let hue=i%2?'#c7eaff':'#f4fcff';
 for(let k=0;k<6;k++){c.rotate(PI/3);
 line([0,0],[0,1],.047,hue);line([0,.33],[.29,.172],.035,hue);dot(0,.98,.044,white)
 for(let f of [-1,1])for(let j=0;j<2;j++){let v=.46+.22*j;line([0,v],[f*(.24-.075*j),v+.19],.043,hue);if(i%3===0)line([f*.1,v+.08],[f*.125,v+.22],.029,hue)}
 }star(0,0,.36,'#fffafa',6)
 })}
const sky=['#edfaff','#99c9ff','#fffbfa'],warm=['#fff3c7','#ffbc5b','#fff8ee'],pink=['#ffc9d9','#ff8899','#ffddd5'],vio=['#cab4ff','#97cbff','#fffaff'],fire=['#f13829','#ffa04c','#fff0c7'];
let pal=[1,2,3,4,5,6,8,9,10,17,22,27,31,37,39,40,49].includes(id)?sky:[12,15,30,32,33,34,47,48].includes(id)?vio:[13,18,24,41,42].includes(id)?pink:[7,19,20,38,43,44].includes(id)?fire:warm;
let A=pal[0],B=pal[1],D=pal[2],G='#ffce73',W='#fffff7',C='#fff6e3',N='#16162b',L='#74402a',I='#abdcff',P='#fd9aab';
const each=(n,fn)=>{for(let i=0;i<n;i++)fn(i)},both=fn=>{fn(-1);fn(1)},turn=(n,fn)=>each(n,i=>at(0,0,tau*i/n,1,()=>fn(i)));
function stroke(pts,w,col){c.beginPath();for(let a of pts)c.lineTo(...a);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function regular(n,r,a=0){return Array.from({length:n},(_,i)=>[sin(a+i*tau/n)*r,-cos(a+i*tau/n)*r])}
function bead(x,y,r,col=A,shade='#767394'){
 let h=c.createRadialGradient(x-.29*r,y-.4*r,r*.04,x,y,r);[W,col,shade,col].forEach((v,i)=>h.addColorStop([0,.32,.86,1][i],v));dot(x,y,r,h);dot(x-.33*r,y-.41*r,r*.127,W)
}
function gem(x,y,r,col=B,n=8){at(x,y,0,r,()=>{
 let f=regular(n,1),b=regular(n,.54,PI/n);
 each(n,i=>{let j=(i+1)%n;poly([f[i],f[j],b[i]],i%2?col:A);poly([b[i],f[j],b[j]],[W,col,'#7384a6',D][i%4])});poly(b,metal(-.5,1,[W,col,A]));glint(-.4,-.62,.37+.21*sin(p*4+x),W)
 })}
function band(y,h,col,a,b){let pts=[];for(let x=-1000;x<1010;x+=8)pts.push([x,y+a*sin(x*.005+p+b)+a*.48*cos(x*.009-p*2+b)]);stroke(pts,h,col)}
function flower(n,r,col,hue,hub){turn(n,j=>{let u=j%2?.78:.86;oval(0,-r*.54,r*2.08/n,r*.5,grad(0,-r,0,0,[col,hue,hub]));line([0,-r*.17],[0,-r*u],r*.012,col)});dot(0,0,r*.24,hub);turn(11,()=>dot(0,r*.19,r*.037,G))}
function bow(x,y,r,colors){at(x,y,0,r,()=>{
 both(s=>at(0,0,0,s,()=>{
 poly([[0,0],[.6,.95],[.57,.58],[.89,.65],[.16,-.06]],metal(0,.7,colors));
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(1.27,-1.25,1.4,.94,0,.09);fill(metal(0,1,colors));oval(.58,-.01,.234,.105,'#843126')
 },1));box(-.2,-.2,.4,.46,metal(-.2,.4,colors),.09)})}
function fringe(n,r,fn,d=94){each(n,i=>{let [x,y]=edge(i+id*60,d);if((id===2||id===22)&&abs(x)>757)return;let a=i*4+sin(p*2+i)*.34;at(x,y,0,r*(.34+.66*rnd(i*8+32)),()=>fn(i,a))})}
function rail(n,r,fn){
const arrangements={
11:[[83,79,1],[182,55,.62],[48,185,.52],[382,68,.7],[470,47,.38],[750,61,.51],[62,366,.58]],8:[[100,99,1],[225,56,.58],[505,70,.8],[64,349,.73]],
10:[[88,84,1],[259,65,.52],[473,77,.83],[711,49,.38],[67,290,.61]],
13:[[91,87,1.22],[202,54,.72],[52,194,.63],[391,78,.42],[76,385,.55]],
26:[[106,92,1.27],[419,58,.57],[65,334,.72]],
30:[[88,79,1],[247,58,.5],[437,82,.85],[680,54,.59],[59,277,.79],[84,446,.44]],
33:[[107,98,1.17],[349,65,.62],[663,83,.95],[78,349,.77]],
35:[[120,98,1.21],[488,77,.77],[66,341,.7]],
39:[[112,83,1.12],[227,62,.65],[65,200,.57],[567,61,.63],[64,424,.49]],
43:[[103,95,1.2],[227,65,.77],[60,220,.59],[509,59,.61]],
46:[[109,103,1.13],[241,66,.65],[55,223,.55],[534,64,.46]],
50:[[113,103,1.26],[57,311,.49]]};
let i=0;both(s=>both(z=>{for(let [x,y,k] of arrangements[id]){
let j=i++,a=j*3.8+p*2;if((id===43||id===8)&&z===1&&x>450)continue;
if(id===13&&s*z<0&&x>150)continue;
at(s*(960-x)+5*sin(a),z*(540-y)+6*cos(a),0,k*r,()=>fn(j,a,z))
}}));
if([8,26,35,43].includes(id))at(0,-469+5*cos(p),0,r*.85,()=>fn(i,2*p,-1))
}
function stream(n,r,dir,fn){if([2,19,22].includes(id)){
 let m={2:10,19:12,22:11}[id];
 both(s=>each(m,j=>{let i=j+(s>0?m:0),f=mod((j+.24*rnd(i))/m+t/20+(s>0?.04:0)),a=f*tau+i*5;
 at(s*(866+52*sin(a*2)),dir*(f*1440-720),0,r*(.48+.51*rnd(i+73)),()=>fn(i,a))}));return}
 each(n,i=>{let f=mod(rnd(i+44)+t/20*(1+i%3)),a=f*tau+i*7,x=(i%2?1:-1)*(855+76*sin(2*a)+26*cos(a*5)),y=dir*(f*1440-720);at(x,y,0,r*(.32+.68*rnd(i+70)),()=>fn(i,a))})}
function corners(fn){both(s=>both(z=>at(s*958,z*542,0,-s,()=>fn(s,z),-z)))}
function hang(n,r,fn){each(n,i=>{let x=(i+.5)*1920/n-960,j=min(i,n-1-i),y=-540+58+69*(.5+.5*cos(j*1.57)),a=.1*cos(i+p*2);at(x,-540,a,1,()=>{line([0,0],[0,540+y],2.6,A);at(0,540+y,0,r*(j===4?1.23:j%2?.61:.88),()=>fn(i,a))})})}
function snow(n){stream(n,26,1,(i,a)=>i%4===0?flakes(0,0,1,a,i):dot(0,0,.24,W))}
function spray(n=72){each(n,i=>{let [x,y]=edge(i+84,131),r=10+rnd(73+i)**2*65,col=pal[i%3];alpha(.065+.092*(1+sin(i+p*2))*.5,()=>{if(i%3===0)halo(x,y,r,col);else{dot(x,y,r,col);ring(x,y,r,2.6,col);ring(x,y,r*.91,3.1,W,i+.5*sin(p+i),1)}})})}
spray(({2:34,6:41,7:19,8:52,9:31,10:48,11:33,12:26,13:36,14:21,16:24,18:57,19:37,21:46,22:59,24:36,26:55,27:49,28:31,30:32,33:63,35:59,38:40,39:46,40:39,41:53,42:29,43:36,46:28,47:12,49:32,50:47})[id]);
dust(({2:244,6:371,7:145,8:310,9:225,10:324,11:204,12:246,13:272,14:171,16:230,18:211,19:297,21:272,22:355,24:267,26:332,27:249,28:238,30:205,33:425,35:383,38:221,39:229,40:162,41:284,42:369,43:250,46:212,47:98,49:164,50:447})[id],pal,127);
switch(id){
case 1:
 fringe(106,56,(i,a)=>alpha(.46+.48*rnd(i),()=>flakes(0,0,1,a+p*(i%2?1:-1),i)),125);snow(94);break;
case 2:
 stream(32,49,1,(i,a)=>at(0,0,.25*sin(a),1,()=>gem(0,0,1,I,6),1.5));fringe(37,34,(i,a)=>at(0,0,a,1,()=>gem(0,0,1,I,4),1.4));break;
case 3:
 corners(()=>{each(6,k=>at(0,0,.05+k*.29+.024*sin(p+k),1,()=>{
 let l=k===0?784:k===5?380:188+25*k;line([0,0],[l,0],8,'#56433b');each(52,j=>{let x=l*j/52,u=(1-j/62)*62;both(s=>{let y=u*(.45+rnd(k+j*2)*.64)*s;line([x,0],[x+u,y],4.2,['#2e4e65','#53869a','#b0cbda'][j%3]);if(j%4===0)line([x+u*.5,y*.5],[x+u,y],4,W)})})
 }))});snow(149);break;
case 4:
 both(s=>{each(7,j=>{c.beginPath();for(let x=-980;x<=980;x+=6){let y=484+48*sin(x*.005+p+j*.14)+19*sin(.013*x-p*2);c.lineTo(x,s*y)}c.lineWidth=19;c.strokeStyle=metal(-1080+170*sin(p),1980,['#689fff','#8ef0ff','#fa8dfe','#979aff','#88ecff']);alpha(.19,()=>c.stroke())});each(250,j=>{let x=j*8-975,y=s*(497+46*sin(x*.005+p));alpha(.21,()=>line([x,y],[x,y-s*(29+91*rnd(j))],3,I))})});snow(87);break;
case 5:
 hang(13,62,(i,a)=>{let col=i%2?'#80b0fc':'#eeeaff';box(-.16,-1.16,.32,.29,metal(-.16,.32),.06);bead(0,0,1,col,'#1e3c7b');flakes(0,0,.59,a,i);glint(-.44,-.7,.23+.15*sin(p*3+i),W)});
 fringe(37,32,(i,a)=>flakes(0,0,1,a,i),60);snow(80);break;
case 6:
 each(14,i=>{let h=48+rnd(i+22)*62;at((i<7?-1:1)*(932-i%7*81),523+10*sin(i),0,.9-i%7*.039,()=>{box(-40,-h,80,h,metal(-40,80,['#13213b','#735365','#23365a']));poly([[-52,-h],[0,-h-49],[52,-h]],'#92a4c5');stroke([[-51,-h],[0,-h-49],[51,-h]],9,W);both(s=>{box(19*s-8,-h+13,16,25,i%3?G:I);line([19*s,-h+13],[19*s,-h+38],2,L)});if(i%3)halo(-19,-h+22,31,G,.6+.26*cos(i+4*p))})});
 band(536,27,W,9,0);snow(125);fringe(41,18,(i,a)=>flakes(0,0,1,a,i));break;
case 7:
 both(s=>{box(-961,s*503-36,1922,72,'#9e1236');each(29,i=>at((i-14)*69,503*s,0,.78,()=>{for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((i%2?abs(x)+abs(y)===4:x===0||y===0||abs(x)===abs(y))){let a=x*7,b=y*7;stroke([[a-2,b-2],[a,b+2],[a+2,b-2]],2.4,W)}}));each(2,j=>line([-980,s*(472+62*j)],[980,s*(472+62*j)],3,W))});snow(108);break;
case 8:
 rail(9,56,(i,a)=>at(0,0,.32*sin(a),1,()=>{dot(0,.66,.22,G);c.beginPath();c.moveTo(-.82,.58);c.bezierCurveTo(-.38,.2,-.8,-.81,0,-.79);c.bezierCurveTo(.8,-.81,.38,.2,.82,.58);fill(metal(-.81,1.62,steel));box(-.86,.5,1.72,.16,metal(-.86,1.72,steel),.08);bow(0,-.79,.44,['#7c0c30','#fc524f','#a90529'])}));snow(52);break;
case 9:
 both(s=>each(97,i=>{let x=i*20-960,h=12+(.18+.82*abs(x/960))*pow(rnd(i+s*4),3)*(s>0?98:149);poly([[x-15,s*541],[x,s*(541-h)],[x+16,s*541]],metal(x-15,31,['#4382bd','#ecfbff','#759fcb','#cdeaf6']));if(i%3===0)glint(x,s*(541-h),17*(.5+.5*cos(i+6*p))**4,W)}));snow(86);break;
case 10:
 rail(10,63,(i,a)=>{ring(0,0,.94,.034,W);ring(0,0,1,.028,B);flakes(0,0,.82,p*(i%2?1:-1),i);turn(12,()=>dot(0,1,.049,W))});fringe(55,17,(i,a)=>flakes(0,0,1,a,i));break;
case 11:
 rail(1,65,(i,a)=>at(0,0,a,1,()=>flower(13,1,W,'#f7e8dc','#bb6225')));stream(34,22,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.35,1,W)));break;
case 12:
 both(s=>both(z=>each(15,i=>at(s*(934-i*39),z*560,(z===1?0:PI)+.37*sin(i)+.12*sin(p*2+i),(.67+.32*rnd(i+92))*(1-i/24),()=>{line([0,0],[0,-190],3,'#80778c');each(11,k=>{let a=k%2?-1:1;at(7*a,-78-k*10,.62*a,1,()=>oval(0,0,8,16,['#9b72eb','#caa1fa','#7547ad'][k%3]))})}))));
 stream(42,24,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.38,1,'#bb93ea')));break;
case 13:
 rail(11,64,(i,a)=>at(0,0,.13*sin(a),1,()=>{each(4,k=>at(0,0,k*.66,1,()=>flower(7,1-k*.2,['#dc3d69','#f97f97','#ffc9b4','#fff3ec'][k],'#e7406e',G)))}));stream(49,29,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.51,1,metal(-.5,1,pink))));break;
case 14:
 both(s=>each(40,i=>at((i<20?-1:1)*(933-i%20*30),s*558,(s>0?0:PI)+.35*sin(i*4)+.18*sin(i*.14+p*2),(.56+.41*rnd(i*45))*(.8+.2*cos(i%20*.68)),()=>{
 line([0,0],[0,-182],3,'#c89045');each(9,k=>both(z=>at(z*8,-83-k*11,.62*z,1,()=>{oval(0,0,6,13,metal(-6,12));line([0,-10],[0,-34],1.6,'#ffdb7b')}))) })));
 stream(60,13,1,(i,a)=>at(0,0,a,1,()=>oval(0,0,.32,1,G)));break;
case 15:{
 function wings(i,a){at(0,0,.35*cos(2*a),1,()=>{both(s=>at(0,0,0,s*(.19+.81*abs(sin(a*5))),()=>{for(let j=0;j<2;j++)at(0,0,j*1.22,j?.74:1,()=>{c.beginPath();c.moveTo(0,.2);c.bezierCurveTo(.52,.27,1.4,-.15,1.08,-.92);c.quadraticCurveTo(.13,-.81,0,.2);fill(grad(0,0,1,-.4,['#151344','#5936cf','#64d6ff','#3133a4','#100c2d']));each(5,k=>{line([0,.12],[.69+k*.074,-.09-k*.158],.018,N);dot(.78+k*.056,-.11-k*.15,.034,W)})})},1));oval(0,0,.055,.41,N)})}
 stream(29,61,-1,wings);both(s=>each(11,i=>at((mod(i/11+t/20)*2-1)*1130,s*(467+37*sin(i+3*p)),s*1.4,25+12*sin(i+p),()=>wings(i,i+p))));break}
case 16:
 corners(()=>each(4,k=>at(0,0,k*.42+.064*sin(k+p),1,()=>{
 let n=[25,12,8,10][k];each(n,j=>{let x=j*23,y=40*sin(x*.006+p*.0)+27*sin(p+x*.005);line([x,y],[x+23,40*sin((x+23)*.006)+27*sin(p+(x+23)*.005)],3,G);
 both(z=>at(x,y,-z*(.72+.2*sin(p+x*.009)),(1-j/n*.87),()=>oval(24,0,34,9,metal(-10,66,['#8d3c23','#ffbe85','#b15f37']))))})
 })));break;
case 17:{
 function seed(i,a){at(0,0,.78*sin(a*2),1,()=>{line([0,-.15],[0,.83],.023,W);oval(0,.8,.056,.18,G);each(17,k=>{let f=(k-8)*.136;line([0,-.16],[sin(f)*.8,-.17-cos(f)*.8],.018,W)})})}
 stream(62,52,-1,seed);fringe(31,46,seed,57);corners(()=>at(83,87,0,1,()=>turn(43,j=>at(0,-51,.02*cos(p+j),31,()=>seed(j,0)))));break}
case 18:
 both(s=>each(4,i=>at((i<2?-1:1)*(819-i%2*221),s*(461+12*sin(i+p*2)),0,i%2?.66:1.08,()=>{
 each(3,k=>at(0,24,0,1,()=>alpha(.84-k*.24,()=>ring(0,0,69+16*k+7*sin(i+p*4),3,I)),.24));
 each(9,j=>at(0,20,(j-4)*(.342+.04*sin(i+p*2)),1,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-33,-37,0,-83);c.quadraticCurveTo(33,-37,0,0);fill(grad(0,0,0,-83,['#ce366a','#ff9ec7',W]))}));oval(0,8,22,10,G)
 })));stream(40,18,-1,(i,a)=>bead(0,0,.7,P));break;
case 19:{
 function acorn(i,a){at(0,0,a,1,()=>{if(i%2){oval(0,0,.62,.93,metal(-.62,1.24,['#813415','#fdbe6e','#a3562b']));oval(0,-.58,.76,.45,'#6b321c');line([0,-.77],[.21,-1.35],.14,L);each(7,k=>dot((k-3)*.17,-.55,.055,G))}
 else{line([0,-1],[0,1],.035,G);both(s=>each(4,k=>at(s*.19,k*.36-.66,s*.68,1,()=>oval(0,0,.27,.46,metal(-.27,.54,fire)))))}})}
 fringe(38,44,acorn);stream(25,46,1,acorn);break}
case 20:
 fringe(30,30,()=>flower(5,1,W,C,G));rail(10,57,(i,a)=>at(0,0,a+p,1,()=>{
 dot(0,0,1,'#e36d0d');dot(0,0,.94,'#ffefbc');dot(0,0,.81,'#ff9c13');turn(10,j=>{line([0,0],[0,.84],.039,C);oval(.14,.47,.025,.08,W)});ring(0,0,.72,.044,'#ffcf58');dot(0,0,.12,W)}));break;
case 21:
 for(let row=0;row<2;row++)both(s=>each(102,i=>{let x=i*19-960,y=482+row*17+29*cos(x*.006+p+row*.96);bead(x,s*y,7+2*sin(i+p),C,'#9f8394');if(i%12===0)glint(x,s*y,18*pow(.5+.5*sin(p*3+i),3),W)}));
 both(s=>each(52,i=>bead(s*(916+18*cos(i*.13+p)),i*18-468,6,C)));break;
case 22:
 stream(28,52,1,(i,a)=>at(0,0,a,1,()=>gem(0,0,1,'#afe4ff',9),.26+.74*abs(cos(a*2))));fringe(28,39,(i,a)=>gem(0,0,1,I,8));break;
case 23:
 corners(()=>{each(3,j=>at(0,0,0,1-j*.28,()=>{let r=258;each(18,k=>{let a=k*PI/36,b=(k+1)*PI/36;poly([[0,0],[r*cos(a),r*sin(a)],[r*cos(b),r*sin(b)]],grad(0,0,r*cos(a),r*sin(a),k%2?gold:[N,'#372432',N]))});ring(0,0,r,6,G,0,PI/2);glint(r*cos(.76+.63*cos(p)),r*sin(.76+.63*cos(p)),30,W)}))});
 both(s=>each(4,k=>band(s*(476+12*k),3,metal(-970,1940),13,k*.22)));break;
case 24:
 both(s=>{each(2,j=>band(s*(485+10*j),13,metal(-1200+260*cos(p),1960,['#870323','#f13c66','#ffb297','#9a0339','#500625']),32,.14*j));each(2,i=>bow(i*1510-755,s*(488+32*sin((i*1510-755)*.005+p)),59,['#870323','#ff8590','#c00544']))});stream(43,18,1,(i,a)=>at(0,0,a,1,()=>box(-.24,-1,.48,2,metal(-.24,.48))));break;
case 25:{
 function fizz(i,a){alpha(.8,()=>{ring(0,0,.87,.035,G);ring(0,0,.79,.085,W,3.9+.25*sin(a),.89);dot(-.58,-.27,.1,W);halo(0,.42,.54,G,.5)})}
 stream(153,45,-1,fizz);fringe(105,42,fizz,76);break}
case 26:
 rail(8,47,(i,a)=>{both(s=>at(.48*s,.14*s,.41*s,1,()=>{ring(0,0,.87,.19,metal(-1,2));ring(0,0,.964,.023,W)},.76+.14*sin(a)));gem(.52,-.66,.33,W);glint(.55,-.75,.48*(.5+.5*cos(a)),W)});break;
case 27:{
 function feather(i,a){at(0,0,.94*sin(a*2),1,()=>{each(38,j=>{let y=j*.05-.94,x=.21*y*y,w=.32*sin(j*PI/38);both(s=>line([x,y],[x+w*s,y-.29*sin(j*PI/38)],.057,j%3?C:W))});stroke([[.22,-.92],[.05,-.49],[0,0],[.05,.49],[.3,1.23]],.032,G)})}
 stream(28,59,1,feather);fringe(21,48,feather,65);break}
case 28:
 hang(9,57,()=>{ring(0,0,1,.09,metal(-1,2));gem(0,0,.91,'#1645ac',8);turn(15,()=>bead(0,1.04,.079,G,L))});
 both(s=>each(6,i=>at((i<3?-1:1)*(863-i%3*157),s*492,.2*sin(i+p),1-i%3*.22,()=>{if(s===1){gem(0,0,43,'#193aab',6);ring(0,0,46,4,G)}})));stream(30,14,-1,()=>gem(0,0,1,'#3259b9'));break;
case 29:{
 function curl(i,a){at(0,0,.48*sin(a),1,()=>each(45,k=>{let q=k*.41+a*2;line([.41*sin(q),k*.045-1],[.41*sin(q+.41),k*.045-.955],.065+.11*abs(cos(q)),cos(q)>0?i%2?G:P:i%2?'#b47123':'#a31b54')}))}
 fringe(31,57,curl);stream(34,64,1,curl);dust(625,pal);break}
case 30:
 rail(14,64,(i,a)=>at(0,0,a*.0+.51*sin(a),1,()=>{let v=regular(3,1);each(3,j=>{poly([[0,0],v[j],v[(j+1)%3]],metal(-1+.4*cos(a),2,[W,'#888eff','#f7c9ff','#7feaff',W]));line([0,0],v[j],.017,W)});glint(0,-1,.33*(1+sin(a)),W)}));break;
case 31:
 rail(12,43,(i,a)=>{let q=(i%12)/12*tau+.28*sin(p);halo(0,0,1.65,I,.24);dot(0,0,1,N);c.beginPath();c.arc(0,0,1,-PI/2,PI/2);c.ellipse(0,0,max(.001,abs(cos(q))),1,0,PI/2,PI*1.5,cos(q)>0);fill(metal(-1,2,[I,W,'#c4bddf']));ring(0,0,1,.031,I)});dust(620,sky);break;
case 32:
 each(37,i=>{let f=mod(rnd(i)+t/20*(2+i%3)),x=2500*f-1250,y=(i%2?1:-1)*(407+114*rnd(i+20)+29*sin(6*f+i));let h=grad(x-250,0,x,0,['#8bc6ff00',B,W]);line([x-250,y+43],[x,y],3,h);glint(x,y,10+13*rnd(i*13),W)});stream(33,11,1,()=>glint(0,0,1,W));break;
case 33:
 rail(7,52,(i,a)=>{let col=['#efa65b','#749bfd','#c674b0','#ff7541'][i%4];ring(0,0,1.35,.026,I);bead(0,0,.87,col,N);bead(1.35*cos(a),1.35*sin(a),.19,W);if(i%2===0)at(0,0,-.38,1,()=>ring(0,0,1.3,.12,C,0,PI),.28)});break;
case 34:
 rail(6,72,(i,a)=>at(0,0,a*.5,1,()=>{halo(0,0,1.36,B,.28);turn(3,()=>each(72,j=>{let q=j/72,u=q*4.5+.59*rnd(i+j);dot(q*cos(u),q*sin(u),.009+.023*rnd(j+64),j%3?A:B)}));glint(0,0,.31,W)},.72));break;
case 35:
 rail(6,63,(i,a)=>{halo(0,0,1.66,'#ff8c26',.94);turn(47,j=>line([0,.59],[0,.79+.49*rnd(j)*(.5+.5*sin(a+j))],.021,G));dot(0,0,.71,N);ring(0,0,.73,.043,C);glint(.73*cos(a),.73*sin(a),.45,W)});break;
case 36:
 both(s=>both(z=>each(173,i=>{let f=mod(rnd(i)+t/20*(4+i%5)),x=s*(773+147*rnd(i*26)),r=rnd(i*13)*2-1;
 let point=q=>[x+r*q*211,z*(559-(950+730*rnd(i+1))*q*(1-q))];
 let [a,b]=point(f);alpha(sin(f*PI),()=>{line(point(max(0,f-.033)),[a,b],2+i%3,i%3?G:W);if(i%13===0)glint(a,b,11,W)})})));dust(580,warm);break;
case 37:
 stream(25,66,-1,(i,a)=>{let h=.81+.15*sin(a*5);each(8,j=>{let pts=[];each(19,k=>pts.push([(j-3.5)*.12+.098*sin(k*.39+a*4+j),k*.108]));stroke(pts,.023,j%2?'#de9dff':I)});
 at(0,0,0,h,()=>{c.beginPath();c.arc(0,0,1,PI,tau);c.quadraticCurveTo(0,.34,-1,0);fill(grad(0,-1,0,.12,['#eee1ff','#ac71ec','#668cff','#e3edff']));each(7,j=>dot((j-3)*.27,0,.115,I))},2-h)
 });fringe(78,13,()=>ring(0,0,1,.12,I));break;
case 38:
 corners(()=>each(3,k=>at(60+k*103,0,.14*k,1,()=>{function branch(n,x,y,a,l){if(!n)return;let X=x+sin(a)*l,Y=y+cos(a)*l;line([x,y],[X,Y],n*3,k%2?'#ff9779':'#eb5276');both(s=>branch(n-1,X,Y,a+s*.48+.05*sin(p*2+X),l*.7))}branch(5,0,0,.09*sin(p),79)})));
 both(s=>each(11,i=>{let x=2300*mod(i/11+t/20)-1150,y=s*(461+52*sin(x*.01+i));at(x,y,.11*sin(p*6+i),.53+.42*rnd(i),()=>{poly([[-24,0],[-64,24*cos(i+7*p)],[-64,-24*cos(i+7*p)]],G);oval(0,0,42,23,'#ff733d');oval(0,0,8,22,C);dot(23,-5,4,N)})}));break;
case 39:
 rail(9,57,(i,a)=>at(0,0,.28*sin(a),1,()=>{each(13,k=>at(0,.65,(k-6)*.162,1,()=>{oval(0,-.7,.154,.82,metal(-.15,.3,[P,C,'#db8a7c']))}));bead(0,.55,.34,W)}));stream(42,12,-1,()=>bead(0,0,1));break;
case 40:
 both(s=>{each(5,j=>{let arr=[];for(let x=-980;x<=990;x+=6){let y=466+j*16+23*sin(.009*x+p*2+j*.45)+10*cos(x*.017-p*3);arr.push([x,s*y])}
 poly([...arr,[990,s*550],[-980,s*550]],['#b9f4ff','#61c8fa','#328fe1','#2754a2','#162f62'][j]);stroke(arr,4,I);if(j===0)each(80,k=>{let [x,y]=arr[k*4];dot(x,y-s*14*(1+cos(p*4+k)),rnd(k)*7+1,W)})})});stream(42,20,-1,()=>ring(0,0,1,.12,I));break;
case 41:{
 function balloon(i,a){at(0,0,.21*sin(a),1,()=>{stroke([[0,.81],[.14*sin(a),1.36],[-.15*sin(a),1.94],[0,2.4]],.022,C);c.beginPath();c.moveTo(0,.91);c.bezierCurveTo(-2.21,-.81,-.42,-1.43,0,-.59);c.bezierCurveTo(.57,-1.51,2.03,-.65,0,.91);fill(metal(-1,2,['#7a012c','#ff779a','#d80035','#9d0934']));oval(-.52,-.59,.17,.066,W)})}
 stream(26,48,-1,balloon);fringe(20,30,balloon,54);break}
case 42:
 each(13,i=>at(i<10?(i<5?-1:1)*(903-i%5*73):(i-11)*67,539,0,i<10?.92:.61,()=>{let h=66+94*rnd(i);box(-15,-h,30,h+8,metal(-15,30,i%2?pink:sky));each(4,k=>line([-14,-h+24+k*23],[14,-h+9+k*23],5,W));line([0,-h],[0,-h-14],3,N);halo(0,-h-22,53,G,.54);at(0,-h-24,.19*sin(7*p+i),1,()=>oval(0,0,10,20+3*cos(i+p*9),'#ffaf2b'));dot(0,-h-20,6,W)}));
 fringe(173,13,(i,a)=>at(0,0,a+p,1,()=>box(-.38,-1,.76,2,[G,P,I,W][i%4],.31)),82);break;
case 43:
 rail(10,55,(i,a)=>at(0,0,.16*sin(a),1,()=>{box(-1,-.62,2,1.46,metal(-1,2,i%2?['#8e112a','#f6423a','#850025']:gold),.07);box(-1.08,-.85,2.16,.39,metal(-1,2,i%2?fire:gold));box(-.17,-.85,.34,1.69,metal(-.17,.34,i%2?gold:fire));bow(0,-.89,.56,i%2?gold:fire)}));break;
case 44:
 hang(11,62,(i,a)=>{line([0,.84],[0,1.59],.097,G);box(-.11,1.48,.22,.56,'#ce2141');oval(0,0,.88,1,metal(-.88,1.76,['#840926','#ff503a','#ffab39','#ed2718','#890419']));each(8,j=>{let y=(j-3.5)*.214;line([-.87*Math.sqrt(1-y*y),y],[.87*Math.sqrt(1-y*y),y],.024,'#a7181a')});both(s=>box(-.41,s*.93-.092,.82,.184,metal(-.41,.82)));star(0,0,.44,C,8)});
 both(s=>{each(4,j=>band(s*(497+j*9),5,metal(-935,1880),15,j*.4))});stream(50,14,-1,()=>star(0,0,1,G));break;
case 45:
 each(13,i=>at(i*156-936,543,0,1,()=>{for(let j=0;j<2;j++){let h=86+24*cos(i*.52)-11*j,w=74-9*j;c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w,-h*.84,-31,-h*.74,0,-h-33);c.bezierCurveTo(32,-h*.74,w,-h*.84,w,0);c.lineWidth=5-j*2;c.strokeStyle=metal(-74,148);c.stroke()}star(0,-54,20+4*cos(i+3*p),G,8)}));
 hang(11,57,(i,a)=>{if(i%2)star(0,0,.8,metal(-1,2),8);else{c.beginPath();c.arc(0,0,1,-1.06,1.06,true);c.bezierCurveTo(-.64,.62,-.64,-.62,.49,-.87);fill(metal(-1,1.56));star(.44,0,.28,W,5)}});stream(29,27,-1,()=>star(0,0,1,G,8));break;
case 46:
 rail(12,75,(i,a)=>at(0,0,(i%2?1:-1)*p,1,()=>{let h=metal(-1,2,gold);turn(16,()=>box(-.086,-1,.172,.241,h,.02));ring(0,0,.734,.21,h);turn(6,()=>line([0,.12],[0,.71],.084,h));ring(0,0,.17,.1,h);dot(0,0,.068,G)}));break;
case 47:
 both(s=>{each(4,j=>{let y=(431+j*14)*s,pts=[[-970,y],[-650+30*j,y],[-598+30*j,y+52*s],[367+j*17,y+52*s],[419+j*17,y],[978,y]];stroke(pts,3,j%2?I:'#8e63f1');each(2,k=>{let x=mod(t/10+k*.5+j*.12)*2100-1050;let d=min(52,max(0,x+650-30*j),max(0,419+j*17-x));glint(x,y+d*s,12,W)})});each(7,j=>{let y=j*121-363;line([s*960,y],[s*815,y],3,I);ring(s*807,y,10,3,B);dot(s*807,y,5+3*cos(j+p*4),W)})});break;
case 48:
 both(s=>each(115,i=>{let h=23+96*abs(cos(i*.28+p*6)*sin(i*.15-p*3)),x=i*17-969;box(x,s>0?540-h:-540,11,h,grad(x,540*s,x,(540-h)*s,[B,'#af69ff',W]),5)}));
 stream(36,35,-1,()=>{oval(-.31,.32,.44,.29,I);line([.076,.32],[.076,-.96],.124,I);stroke([[.076,-.93],[.58,-.62],[.61,-.32]],.16,I)});break;
case 49:
 both(s=>{each(54,i=>{let x=i*38-1060+mod(t/10)*76;box(x,s*492-44,38.5,88,'#202338');both(z=>box(x+7,s*492+z*31-6,22,12,C,3));if(i%2===0)box(x,s*492-23,3,46,'#8b8899')});
 each(4,j=>glint(s*865,236*j-355,18+34*pow(.5+.5*sin(p*3+j),4),G))});break;
case 50:
 rail(6,65,(i,a)=>{dot(0,0,1,metal(-1,2));dot(0,0,.89,N);turn(12,j=>line([0,.72],[0,.84],.044,G));at(0,0,p*2,1,()=>line([0,.08],[0,-.74],.041,W));line([0,0],[-.31,-.46],.069,G);dot(0,0,.088,W)});
 fringe(62,73,(i,a)=>turn(14,()=>{let q=mod(t/5+i*.31);alpha(sin(q*PI),()=>line([0,.25*q],[0,q],.041,G))}));break;
}
each(25,i=>{let [x,y]=edge(i+21,138);glint(x,y,31*(.5+.5*cos(i*33+p*(3+i%4)))**6,W)})
}
