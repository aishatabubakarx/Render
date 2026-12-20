function paint(cv,id,t,bg='#00ff00') {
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
function drift(n,fn){for(let i=0;i<n;i++){
 const f=mod(t/20*(1+i%3)+rnd(i*43+56)),y=f*1360-680,x=(i%2?-1:1)*(807+rnd(i+92)*190+35*sin(4*PI*f+i*8)),a=i*7+tau*f;
 fn(i,x,y,a,7+pow(rnd(i+52),3)*37)
}}
const pearl=['#fdfbff','#ccdeff','#fffaff'],amber=['#ffe69c','#ffbe55','#fff7d9'],rose=['#ffd6df','#ff8fa9','#fff7de']
if(id===1){
 for(let i=0;i<115;i++){let [x,y]=edge(i,131),r=7+rnd(i*13)**2*76,a=.16+.09*cos(3*p+i);
 alpha(a,()=>{dot(x,y,r,'#c5ebff');ring(x,y,r,2.5,white);ring(x,y,r*.91,4,white,i+p,.94)})}
 for(let i=0;i<98;i++){let [x,y]=edge(i+6,103);alpha(.55+.43*rnd(i+2),()=>flakes(x,y,15+52*rnd(80+i)**2,p*(i%2?1:-1)+i,i))}
 drift(62,(i,x,y,a,r)=>flakes(x,y,r,a,i));dust(760,pearl,181)
}
function petal(r,a,pal){
 at(0,0,a,r,()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.52,-.38,-.46,-1.18,0,-.92);c.bezierCurveTo(.42,-1.17,.55,-.35,0,0);fill(grad(-.36,0,.35,-.3,pal));line([0,0],[0,-.54],.017,'#f47d98')})}
function blossom(x,y,r,a){at(x,y,a,r,()=>{
 for(let j=0;j<5;j++)petal(1,tau*j/5,['#ee5b85','#fff4f4','#ffacbd']);
 for(let k=0;k<10;k++){c.rotate(PI/5);line([0,0],[0,-.26],.014,'#bc2752');dot(0,-.27,.038,'#ffc15f')}
 dot(0,0,.101,'#cc3454')})}
if(id===2){
 for(let s of [-1,1])for(let z of [-1,1])at(960*s,z*540,0,-s,()=>{
 for(let k=0;k<3;k++){
 const a=k===1?690:k===0?490:320,b=k===1?70:k===0?185:326;
 let old=[0,0];for(let j=1;j<45;j++){
 let f=j/44,x=f*a,y=b*f**1.64+24*sin(f*7+k)+sin(p*2+k)*17*f;
 line(old,[x,y],15*(1-f)+2,'#492339');old=[x,y];
 if(j%2===0){let X=x+44*sin(j*9),Y=y+51*cos(j*4);line(old,[X,Y],3,'#794052');blossom(X,Y,11+27*rnd(j+k*34),j+sin(p*2+j)*.21)}
 }}},-z)
 drift(98,(i,x,y,a,r)=>at(x,y,a,r,()=>petal(1,0,rose),r*(.26+.74*abs(sin(a*3)))));dust(300,rose,76)
}
if(id===3){
 for(let s of [-1,1]){
 for(let j=0;j<8;j++){c.beginPath();for(let x=-970;x<=970;x+=5){let y=s*(470+44*sin(x*.004+p+j*.21)+24*cos(x*.008-p+j*.27)-j*4);c.lineTo(x,y)}
 c.lineWidth=j===2?10:2;c.strokeStyle=metal(-1200+sin(p)*340,2260);c.stroke()}
 for(let i=0;i<26;i++){let x=i*78-970;glint(x,s*(476+44*sin(x*.004+p)+24*cos(x*.008-p)),26*(.5+.5*sin(p*4+i))**6,'#ffe8a8')}
 for(let j=0;j<2;j++)line([s*(896+j*19),-540],[s*(896+j*19),540],3+j*3,grad(0,-540,0,540,gold));
 for(let z of [-1,1])at(878*s,452*z,PI/4,1,()=>{for(let j=0;j<4;j++){let r=84-j*15;box(-r,-r,2*r,2*r,metal(-r,r*2,j%2?['#171323','#2c2334']:gold))}star(0,0,31,white,8)})
 }dust(640,amber,126)
}
function butterfly(x,y,r,a,i){
 at(x,y,a,r,()=>{for(let side of [-1,1])at(0,0,0,side*(.22+.78*abs(sin(9*p+i))),()=>{
 for(let j=0;j<2;j++)at(0,0,j?1.14:0,j?.77:1,()=>{
 c.beginPath();c.moveTo(0,.14);c.bezierCurveTo(.7,.33,1.18,-.13,1.15,-.98);c.bezierCurveTo(.56,-.93,.17,-.6,0,.14);
 fill(grad(0,0,1.12,-.79,i%2?['#18143e','#a676ff','#7333ab','#200d3e']:['#180f39','#68cafa','#3648c1','#151334']));
 for(let k=0;k<5;k++){let v=k*.21;line([.12,.02],[.66+.38*v,-.1-.73*v],.016,'#211238');dot(.73+.34*v,-.06-.79*v,.043,'#faf1ff')}
 })},1)
 oval(0,0,.063,.47,'#191127');line([0,-.36],[.17,-.65],.026,'#241332');line([0,-.36],[-.17,-.65],.026,'#241332')
 })
}
if(id===4){
 for(let i=0;i<34;i++){let f=mod(t/20*(1+i%2)+rnd(i+111)),a=tau*f+i,x=(i%2?1:-1)*(814+94*sin(a*3)+44*cos(a*5));butterfly(x,700-1400*f,18+rnd(i+77)*40,.45*sin(a*3),i)}
 for(let j=0;j<2;j++)for(let i=0;i<12;i++){let f=mod(i/12+t/20),x=2300*f-1150;butterfly(x,(j?1:-1)*(464+45*sin(18*f+i)),18+29*rnd(i+52),j?1.28:1.74,i+j)}
 dust(430,['#b9a2ff','#d5c7ff','#ffe3ae'],134)
}
function bubble(x,y,r,a){
 let v=c.createRadialGradient(x-.2*r,y-.18*r,0,x,y,r);
 for(let [f,col] of [[0,'#abcfff00'],[.68,'#abcfff11'],[.85,'#86cfff54'],[.94,'#fce6ff66'],[.98,'#e6faffbb'],[1,'#b6c9ec88']])v.addColorStop(f,col);
 dot(x,y,r,v);ring(x,y,r*.83,r*.078,'#fffaff',3.61+.13*cos(a),.94);ring(x,y,r*.89,r*.035,'#ffcddf',.42,1.09);dot(x-.59*r,y-.34*r,.083*r,white)}
if(id===5){
 for(let i=0;i<92;i++){let f=mod(t/20*(1+i%3)+rnd(i*2)),a=tau*f+i,x=(i%2?-1:1)*(851+103*sin(a*2)+26*sin(a*5));bubble(x,700-f*1400,10+rnd(i+442)**3*67,a)}
 for(let j=0;j<59;j++){let [x,y]=edge(j+78,73);bubble(x,y,12+46*rnd(j+23)**2,j+p)}dust(515,pearl,127)
}
function lantern(x,y,r,i){
 at(x,y,.092*sin(p*2+i),r,()=>{
 line([0,-940],[0,-72],2.9,'#fed486');
 ring(0,-78,9,3,'#e3b16a');poly([[-50,-45],[0,-77],[50,-45]],metal(-50,100));
 box(-42,-45,84,108,metal(-42,84,['#943514','#ffb52f','#fff0b4','#ffc958','#7a230f']),10);
 halo(0,0,124,'#ffba45',.46+.16*sin(p*6+i));
 for(let k of [-42,-24,24,42])box(k-2,-41,5,103,'#683316');
 for(let y of [-47,51])box(-52,y,104,11,metal(-52,104),5);
 poly([[-42,62],[42,62],[0,88]],metal(-42,84));dot(0,94,7,'#efaf4f');star(0,3,17,white,8);glint(0,0,30+8*sin(3*p+i),'#fff6c0')
 })}
if(id===6){
 for(let s of [-1,1]){
 for(let j=0;j<5;j++)lantern(s*(872-167*j),-540+[257,124,72,99,45][j]+6*sin(p*2+j),[1.13,.72,.47,.64,.38][j],j+s*5);
 for(let j=0;j<3;j++)at(s*(840+30*sin(p+j)),10+185*j,p*.0+.32*sin(j+p),1,()=>{star(0,0,22+j*6,metal(-28,56),8);star(0,0,11,white,8)});
 for(let i=0;i<50;i++){let x=s*(i*20),y=492+19*sin(i*.17+p);dot(x,y,3.6,'#f9d791');if(i%8===0)glint(x,y,18,white)}
 }
 at(0,-425,.12*sin(p),1,()=>{c.beginPath();c.arc(0,0,88,-1.08,1.08,true);c.bezierCurveTo(-56,48,-56,-54,41,-78);fill(metal(-88,133));star(34,0,26,metal(8,52),5);glint(-56,26,23,white)})
 dust(475,amber,106)
}
function maple(x,y,r,a,i){at(x,y,a,r,()=>{
 let pts=[[0,-1],[.14,-.62],[.32,-.74],[.25,-.21],[.61,-.48],[.62,-.24],[.95,-.22],[.78,.02],[.94,.08],[.42,.47],[.58,.67],[0,.57]];
 poly(pts.concat(pts.slice(1,-1).reverse().map(([x,y])=>[-x,y])),metal(-1,2,i%3?['#943112','#e65513','#ffb832','#b32612']:['#903817','#ef9e23','#ffcb55','#d56715']));
 for(let j of [0,2,4,6,9])for(let s of [-1,1])line([0,.53],[s*pts[j][0]*.88,pts[j][1]*.82],.021,'#8b3114');
 line([0,.4],[.11,1.06],.057,'#803619')
 },r*(.4+.6*abs(sin(a*2))))}
if(id===7){
 drift(110,(i,x,y,a,r)=>maple(x,y,r*1.2,a,i));
 for(let i=0;i<90;i++){let [x,y]=edge(i,74);maple(x,y,15+48*rnd(i+31),i+.35*cos(p*3+i),i)}
 dust(460,amber,126)
}
function heart(x,y,r,a,i){
 at(x,y,a,r,()=>{c.beginPath();c.moveTo(0,.94);c.bezierCurveTo(-.25,.64,-1.47,-.32,-.71,-.86);c.quadraticCurveTo(-.31,-1.14,0,-.62);c.bezierCurveTo(.44,-1.52,1.48,-.57,.67,.23);c.closePath();
 fill(metal(-.96,1.89,i%3?['#8d0324','#f73b60','#ff96a7','#cd0629','#8e0c36']:gold));
 c.beginPath();c.moveTo(-.68,-.47);c.quadraticCurveTo(-.63,-.77,-.41,-.72);c.lineWidth=.08;c.strokeStyle='#fff3e4';c.stroke()})}
if(id===8){
 for(let i=0;i<68;i++){let f=mod(t/20*(1+i%2)+rnd(i*88)),a=f*tau+i;heart((i%2?-1:1)*(844+99*sin(a*2)),670-f*1340,11+rnd(i*13)**2*41,.42*sin(a*3),i)}
 for(let s of [-1,1])for(let i=0;i<37;i++){let x=-960+i*53,y=s*(480+23*sin(i*.4+p));heart(x,y,10+19*(.5+.5*cos(i+p*3)),.25*sin(i+p),i)}
 dust(535,rose,149)
}
if(id===9){
 for(let z of [-1,1])for(let side of [-1,1]){
 let prev;
 for(let i=0;i<24;i++){
 let q=i/23,a=i+z*3+side*17;
 let x=side*(896*min(1,q*1.45)+69*sin(11*a)+18*sin(p+a)),y=z*(450*min(1,(1-q)*3.3)+52*sin(a*26)+14*cos(p+a));
 if(prev)line(prev,[x,y],2,'#b6c9f8');prev=[x,y];dot(x,y,3+3*rnd(i+14),white);if(i%3===0)glint(x,y,8+24*(.5+.5*cos(p*4+a))**3,'#d3caff')
 }}
 for(let s of [-1,1])at(802*s,-307*s,-.39,1,()=>{
 let r=75+6*sin(p),a=grad(-r,-r,r,r,['#fff1bf','#d58464','#683454','#27194b']);dot(0,0,r,a);
 c.save();c.clip();for(let j=-8;j<9;j++){let y=j*10+4*sin(p+j);line([-90,y],[90,y],4,j%2?'#fff2c831':'#42164e21')}c.restore();
 for(let j=0;j<4;j++){c.beginPath();c.ellipse(0,0,117+7*j,22+2*j,0,-.16,PI+.16);c.lineWidth=j===1?6:2;c.strokeStyle='#ffe1a2';c.stroke()}
 glint(118*cos(p),24*sin(p),15,white)})
 dust(590,['#d4baff','#fffffc','#ffce90'],137)
}
if(id===10){
 for(let i=0;i<33;i++){
 let f=mod(t*.25+rnd(i+21)),[x,y]=edge(i+6,105),r=89+58*rnd(i+11),hue=['#ffda76','#ff81ad','#c1bcff',white][i%4];
 if(f<.17){let Y=y+360*(1-f/.17);if(abs(x)>795||y>0)glint(x,Y,17,white);continue}
 f=(f-.17)/.83;let fade=1-ease(.71,1,f);glint(x,y,50*(1-ease(0,.25,f)),white);
 for(let j=0;j<42;j++){
 let a=j*2.39996,rad=r*(.52+.48*rnd(i*73+j)),dist=k=>rad*(1-Math.exp(-3.6*k)),pos=k=>[x+cos(a)*dist(k),y+sin(a)*dist(k)+55*k*k];
 let [X,Y]=pos(f);alpha(fade,()=>{line(pos(max(0,f-.16)),[X,Y],3.7,hue);dot(X,Y,3.6,white);if(j%6===0)glint(X,Y,9,hue);if(j%3===0)dot(...pos(max(0,f-.145)),1.8,hue)})
 }}
 dust(360,amber,94)
}
}
