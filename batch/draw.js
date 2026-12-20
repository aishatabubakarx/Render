const fs=require('fs'),{execFileSync}=require('child_process')
const {sin,cos,PI,abs,pow}=Math,T=2*PI
let seed=37532,D,S
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
function N(n,fn){for(let i=0;i<n;i++)fn(i)}
function el(tag,p,body=''){return '<'+tag+' '+Object.entries(p).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+body+'</'+tag+'>'}
function at(x,y,a,k,f,h=k,opacity=1){let old=S;S='';f();S=old+el('g',{transform:'translate('+x+' '+y+') rotate('+a+') scale('+k+' '+h+')',opacity},S)}
function grad(id,cols,rad=false,attr={}){
 let tag=rad?'radialGradient':'linearGradient'
 D+=el(tag,{id,...attr},cols.split(' ').map((c,i,a)=>el('stop',{offset:i/(a.length-1),'stop-color':'#'+c.split('/')[0],'stop-opacity':c.split('/')[1]||1})).join(''));return 'url(#'+id+')'}
function path(d,fill,stroke='none',w=0,opacity=1){S+=el('path',{d,fill,stroke,'stroke-width':w,opacity})}
function line(d,col,w=1,o=1){path(d,'none',col,w,o)}
function oval(x,y,rx,ry,fill,o=1,stroke='none',w=0){S+=el('ellipse',{cx:x,cy:y,rx,ry,fill,opacity:o,stroke,'stroke-width':w})}
function dot(x,y,s,c,o=1){oval(x,y,s,s,c,o)}
function rect(x,y,width,height,fill,opacity=1){S+=el('rect',{x,y,width,height,fill,opacity})}
const W='#ffffff',G='#ffe299',I='#c8f5ff',F='#fff7df'
function glow(x,y,s,o=.8,col='sun'){dot(x,y,s,'url(#'+col+')',o)}
function flare(x,y,s,col='sun'){glow(x,y,s*2,.86,col);at(x,y,0,s,()=>{path('M0 -1 Q.02 -.05 1 0 Q.02 .05 0 1 Q-.02 .05 -1 0 Q-.02 -.05 0 -1',W);dot(0,0,.073,W)})}
function star(x,y,s,a){at(x,y,a,s,()=>{let pts=Array.from({length:10},(_,i)=>[sin(i*T/10)*(i%2?.44:1),-cos(i*T/10)*(i%2?.44:1)])
 N(10,i=>path('M0 0L'+pts[i]+' '+pts[(i+1)%10]+'Z',['#fec158','#ffefa6','#ad4b0a','#ffd56a','#a64c09','#fff1ac','#f8ac30','#ffe184','#f8b53a','#fffbbc'][i]));line('M'+pts.join(' ')+'Z',F,.012)})}
function snow(x,y,s,a){at(x,y,a,s,()=>{N(6,j=>at(0,0,60*j,1,()=>{
 line('M0 0V-1 M-.18 -.68L0 -.84 .18 -.68M-.205 -.5L0 -.688 .205 -.5 M-.16 -.36L0 -.53 .16 -.36 M0 -.34L.21 -.36 .31 -.18 0 -.34',ice,.024)
 path('M0 -.97L-.055 -.89 0 -.83 .055 -.89Z',W);dot(0,-1,.031,I)
 N(2,k=>at(0,0,0,k?1:-1,()=>{line('M0 -.21L.26 -.45M.125 -.32L.13 -.41M.125 -.32L.248 -.315',I,.015);dot(.26,-.45,.021,W)},1))
 }));oval(0,0,.157,.157,'none',1,W,.017);flare(0,0,.18,'blue')})}
let ice,gold
const themes='Frost Baubles Constellations Sweetheart Petals Harvest Party Streamers Melody Current Fireworks Deco Theatre Comics Bokeh Laser Satin Ocean Lunar Glitter'.split(' ')
let w,h,j,k,p,q,m,l,accent,light,sky,ink,bright,gl,shade,shine
const pt=(x,y)=>[x*w,y*h], xy=(x,y)=>x+','+y+' ',circle=(x,y,s,c,t=1,o=1)=>oval(x,y,s,s,'none',o,c,t)
function trace(n,f){let d='M';N(n+1,i=>d+=f(i/n).join(',')+' ');return d}
function swatch(v){return '#'+v}
function side(t,e=r(0,1)**2*183){
 if(t%4===0)return [r(0,w),e];if(t%4===1)return [w-e,r(0,h)];if(t%4===2)return [r(0,w),h-e];return [e,r(0,h)]}
function scatter(n,d=175,c=accent){
 N(n,i=>{let [x,y]=side(i,rand()**2*d)
 if(i%19===0)glow(x,y,r(20,120),r(.06,.22),gl)
 else if(i%14===0)dot(x,y,r(8,40),c,r(.016,.105))
 else if(i%25===0)flare(x,y,r(6,21),gl)
 else dot(x,y,r(.4,2.9),c,r(.18,.95))})}
function poly(n,s=1,f=1){return trace(n*2,t=>[s*(Math.round(t*2*n)%2?f:1)*sin(t*T),-s*(Math.round(t*2*n)%2?f:1)*cos(t*T)])+'Z'}
function heart(c){path('M0 .91C-.3 .59 -1 .2 -1 -.35C-1 -.96 -.29 -1.05 0 -.53C.29 -1.05 1 -.96 1 -.35C1 .2 .3 .59 0 .91',c);path('M0 .91C-.3 .59 -1 .2 -1 -.35C-1 -.96 -.29 -1.05 0 -.53Z',W,'none',0,.19);oval(-.62,-.59,.15,.07,W,.48)}
function trail(n,f,s=24,c=accent){N(n,i=>{let t=rand(),[x,y]=f(t),b=(rand()+rand()+rand()-1.5)*s
 x+=r(-s,s)*.29;y+=b
 if(i%109===0)flare(x,y,r(9,31),gl);else if(i%79===0)glow(x,y,r(16,75),.48,gl);else dot(x,y,.6+rand()**4*4.6,c,r(.14,.98))})}
function points(style,fn){
 // Individual compositions, coordinates in the current aspect ratio
 let a=[[[.04,.16,152],[.17,.06,94],[.06,.36,69],[.90,.96,148],[.98,.77,99],[.72,.93,63]],
 [[.17,.48,172],[.09,.28,98],[.22,.72,108],[.08,.81,74],[.30,.60,55]],
 [[.09,.14,81],[.87,.2,137],[.91,.73,96],[.78,.9,71],[.15,.85,119],[.035,.48,56]],
 [[.48,.85,124],[.66,.92,97],[.35,.94,85],[.79,.84,62],[.15,.81,52],[.97,.89,103],[.05,.98,69]],
 [[.93,.51,216],[.79,.72,113],[.95,.84,69],[.78,.32,76],[.87,.13,53]],
 [[.14,.12,114],[.32,.045,90],[.51,.14,82],[.72,.07,73],[.88,.18,172]],
 [[.19,.8,165],[.03,.93,109],[.3,.95,72],[.085,.56,58],[.87,.13,107],[.96,.29,72]],
 [[.045,.35,79],[.94,.54,93],[.05,.92,122],[.15,.79,53],[.83,.18,114],[.93,.06,78],[.72,.94,49]],
 [[.5,.17,142],[.32,.12,66],[.68,.12,66],[.18,.16,50],[.82,.16,50],[.50,.955,68]],
 [[.13,.22,137],[.91,.86,149],[.86,.65,65],[.72,.91,91],[.31,.09,91],[.04,.38,69],[.93,.38,53]]][style]
 a.forEach(([x,y,s],i)=>fn(...pt(x,y),s*(w<h?.81:1),i))
}
function paint(num){
 k=Math.floor((num-1)/10);j=(num-1)%10;seed=965073+num*25211;D=S=''
 let vertical=[2,5,9].includes(j)
 w=vertical?1080:1920;h=vertical?1920:1080
 let palettes=['0c1748 2866ac 9ed9ff e9ffff','3d0318 b41231 ff936a ffe5a1','180b3a 653386 dd93ff ffd6fc','031a28 006b73 58fff0 e0fff3','1d101b 623033 ffa748 ffe7aa','110c26 273975 9395f5 ffd698','041e18 117052 64ed9f f9e68a','250c26 90295d ff83ba ffe8bc','05060d 272035 a18667 ffdb83','1a1139 273194 6aebff f3c6ff']
 let row=['0593524013','1682543079','9580316472','1734172257','1673794540','4404618471','9573280164','6201739548','8052971364','0935750162','1830597426','8460215379','1207879465','9503716824','5407162893','9037256108','1634570298','3096532471','5023986104','8476023159'][k]
 let pal=palettes[+row[j]]
 bright=[3,4,13].includes(k)||k==5&&j%3===0||k==6&&[2,6].includes(j)
 if(bright)pal=['e6a6a4 fff4e5 e34765 9f1645','eda1ac ffe0df ee4059 ac1f50','95cecb eefcf6 e16a9c 883367','efb239 fff398 f06734 bc3117','ddac78 fff2d2 b3321d 6a250e','aea7ec fbf0fc ab457a 723cb3','c5cf78 fbffd6 f86a54 498451','b1cdf4 f3fcff fb8398 963477','fab97a fff1d6 c52d61 752837','86cbc8 e2fafd a75491 4d3c90'][j]
 ;[p,q,m,l]=pal.split(' ');accent=swatch(l);light=swatch(m);ink=swatch(p)
 gl=['blue','sun','pink','blue','sun','sun','sun','pink','sun','blue'][+row[j]]
 gold=grad('gold','9f5413 fde18b b67725 fff9cb ffd260 b56014 ffee99')
 ice=grad('ice','9fd6ff ffffff a8eaff ffffff a4d4ff')
 shade=grad('shade',l+' '+m+' '+q+' '+p+' '+m,true,{cx:'.32',cy:'.24',r:'.84'})
 shine=grad('shine',m+' '+l+' '+m+' '+q+' '+m)
 for(let [a,b] of [['sun','ff9a1c'],['blue','47c9ff'],['pink','ec49ff']])grad(a,'ffffff fff7dd/.51 '+b+'/.17 '+b+'/.04 '+b+'/0',true)
 let back=grad('back',q+' '+q+' '+p,true,{cx:[.47,.59,.53,.42,.37][j%5],cy:.37+j*.029,r:'.666'})
 rect(0,0,w,h,back)
 let cut=S.length
 let mode=[j,9-j,(j+3)%10,(j*7+2)%10][k%4]
 let hero=(f)=>points(mode,(x,y,s,i)=>at(x,y,r(-27,27),s,()=>f(i)))
 let arc=(u,a,b,c)=>[w*u,h*(a+b*sin(T*u+c))]
 let spot=(x,y,s)=>glow(x,y,s,.64,gl)
 function garland(level,depth,waves,fn,n){
 let f=u=>[w*u,h*level+depth*(.5-.5*cos(T*waves*u))]
 line(trace(200,f),gold,3)
 N(n,i=>{let [x,y]=f((i+.5)/n);fn(x,y,i)})}
 if(k===0){
 scatter(690,260,W)
 if(j%2===0){let base=h*(j===2?.82:.87)
 N(3,a=>{let ridge=t=>[w*t,base+57*a+51*sin(t*6+j+a*1.3)]
 let col=[light,'#c5e2ff','#fcfdff'][a]
 if(!a)N(65,i=>{let [x,y]=ridge(rand()),s=r(20,150);at(x,y,0,s,()=>{N(5,n=>path('M0 '+(-1+n*.16)+'l'+(.13+n*.045)+' .41h-'+(.26+n*.09)+'Z',col))})})
 path(trace(100,ridge)+'L'+w+' '+h+'H0Z',col)})
 }
 points(mode,(x,y,s,i)=>{spot(x,y,s*1.45);snow(x,y,s*.8,r(0,55));flare(x+s*.33,y-s*.33,20,'blue')})
 N(28,i=>snow(...side(i,rand()*150),r(9,27),r(0,90)))
 }
 if(k===1){
 scatter(520)
 let mot=(x,y,s,i)=>{
 line('M'+x+' 0V'+y,G,1.3)
 at(x,y,0,s,()=>{circle(0,-1.13,.095,G,.023);rect(-.157,-1.13,.314,.18,gold)
 dot(0,0,1,i%3===0?gold:shade);circle(0,0,.99,F,.012,.67)
 if((j+i)%3===0)snow(0,0,.68,0);else if((j+i)%3===1)N(7,t=>line('M-.93 '+(-.32+t*.105)+'q.93 .42 1.86 0',G,.018,.9));else N(89,()=>{let a=r(0,T),b=Math.sqrt(rand())*.91;dot(b*sin(a),b*cos(a),r(.004,.024),F)})
 oval(-.4,-.6,.21,.093,W,.53);flare(-.6,-.67,.25)})}
 let n=[7,5,5,6,4,3,8,5,9,4][j]
 N(n,i=>{let t=(i+.5)/n,b=(j%3===0?abs(t-.5)*2:j%3===1?t:1-t);let s=Math.min(w/n*.41,65+b*58)*r(.72,1)
 mot(t*w,130+h*(.08+.26*(b**3))+(i%2?58:0),s,i)})
 if(j%2)trail(1200,t=>arc(t,.946,.04,j),63)
 if(j===6||j===4)garland(.008,56,3,(x,y)=>flare(x,y,8),56)
 }
 if(k===2){
 scatter(1040,310)
 if(j%2===0)N(2,a=>garland(.014+a*.03,74+j*8,1+(j+a)%3,(x,y,i)=>{if(!a){let z=r(22,158);line('M'+x+' '+y+'v'+z,G,1);star(x,y+z,r(14,58),r(-17,17));flare(x,y+z-24,11)}else dot(x,y,4,G)},a?64:7+j))
 else {let f=t=>arc(t,.73,.127,j);trail(1500,f,113);N(12,i=>star(...f((i+.45)/12),r(15,64),r(-25,25)))}
 N(18,i=>star(...side(i),r(6,22),r(0,90)))
 }
 if(k===3){
 scatter(148,165,light)
 if(j===4||j===6||j===9){let f=t=>[w*(.5+.32*sin(t*T)**3),h*(.48-.021*(13*cos(t*T)-5*cos(2*t*T)-2*cos(3*t*T)-cos(4*t*T)))]
 trail(1057,f,47,light);N(34,i=>at(...f(i/34),r(-35,35),r(9,36),()=>heart(i%3?shine:gold)))}
 else{hero(i=>{if(j===2||j===7){circle(0,0,1,gold,.015);circle(0,0,.88,gold,.009)}heart(i%4===3?gold:shine)})
 N(34,i=>at(...side(i,rand()*140),r(-65,65),r(7,25),()=>heart(i%2?light:gold)))}
 }
 if(k===4||k===5){
 let autumn=k===5
 let cols=(autumn?['ffd663 e95313 942013','ffb428 ffe153 e17312','fd7960 b43320 750c16','e7ce40 9d8031 56561d']:['ffffff fff1f6 '+m,'fff1ae ffba4e c73d11','ffffff ffffff f6ccaf','ffced4 f46a86 981b54']).map((c,i)=>grad('bot'+i,c,false,{x1:0,y1:0,x2:.3,y2:1}))
 let leaf=(col,type)=>{let d=type===0?'M0 -.99L.15 -.7 .28 -.81 .23 -.26 .54 -.52 .54 -.32 .91 -.42 .77 -.12 .94 -.09 .44 .29 .53 .48 0 .39Z':type===1?'M0 -.99Q.84 -.36 0 .48Z':'M0 -.99Q.33 -1 .2 -.7 Q.59 -.74 .33 -.38 Q.79 -.46 .37 -.05 Q.77 -.08 0 .49Z'
 N(2,t=>at(0,0,0,t?1:-1,()=>{path(d,col);if(t)path(d,'#18122b','none',0,.15);N(5,b=>line('M0 '+(.32-b*.17)+'l'+(.35-.024*b)+' -.296',F,.009,.53))},1));line('M0 -.9V.73',F,.014,.85)}
 let flower=i=>{let n=[5,12,7,6,16,5,9,13,5,8][j]
 N(n,t=>at(0,0,t*360/n,1,()=>{path(j%3?'M0 0C-.56 -.55 -.21 -1.12 0 -1C.21 -1.12 .56 -.55 0 0':'M0 0C-.52 -.14 -.53 -1 -.09 -.99L0 -.88 .13 -.996C.61 -.91 .39 -.24 0 0',cols[(j+i%2)%4]);line('M0 0V-.73','#b83935',.012,.27)},n>10?.94:1))
 dot(0,0,.19,'#ab552c');N(27,t=>{let a=t*2.4,s=Math.sqrt(t)*.043;dot(s*sin(a),s*cos(a),.033,G)})}
 scatter(165,125)
 points(mode,(x,y,s,i)=>{
 N(6,t=>at(x+s*.92*cos(t*1.05),y+s*.85*sin(t*1.05),t*60+88,s*r(.41,.97),()=>leaf(autumn?cols[(i+t)%4]:pick(['#699678','#64887a','#b6b958']),autumn?(j+t)%3:1)))
 at(x,y,r(0,360),s,()=>autumn?leaf(cols[(i+1)%3],j%3):flower(i))
 if(!autumn)N(2,t=>at(x+s*(t?1:-1),y+s*.57,r(0,72),s*.48,()=>flower(i+1)))})
 N(32,i=>at(...side(i,r(0,275)),r(0,360),r(14,40),()=>autumn?leaf(cols[i%4],j%3):oval(0,0,.33,1,cols[j%4])))
 }
 if(k===6||k===7){
 let cols=[gold,shine,light,accent,...(j%3?['#ff5683','#4bd4d8','#ffc849']:[])]
 let n=k===6?92:275
 N(n,i=>{let [x,y]=side(i,rand()**1.9*(j%2?350:226))
 at(x,y,r(0,350),r(7,23),()=>{
 let c=pick(cols)
 if(i%11===0)line(trace(40,t=>[.55*sin(t*17),t*4]),c,.29)
 else if(j%4===0)dot(0,0,.57,c)
 else if(j%4===1)path(poly(5,1,.46),c)
 else if(j%4===2)rect(-.27,-.8,.54,1.6,c)
 else path('M-1 -.7L.91 -.45 .35 .9Z',c)
 })})
 if(k===6)points(mode,(x,y,s,i)=>{let a=r(-19,19);at(x,y,a,s,()=>{line('M0 1.24Q-.42 2 0 2.6T0 4T0 6T0 8T0 10T0 12',accent,.009);path('M0 1.24L-.09 1.4H.09Z',gold);path('M0 1.27C-1.35 .71 -1.35 -1.09 0 -1.09C1.35 -1.09 1.35 .71 0 1.27',i%3?shade:gold);path('M-.86 -.33Q-.76 -.98 -.19 -.95Q-.63 -.72 -.65 -.31Z',W,'none',0,.71);line('M.94 -.27Q.98 .24 .56 .72',F,.024,.6);if(j%3===2)star(0,0,.44,0)})})
 else if(j%2===0)garland(.016,122,1+j%3,(x,y,i)=>{at(x,y,0,w/18,()=>path('M-.44 0H.44L0 1.2Z',pick(cols)))},17)
 else trail(670,t=>arc(t,.91,.067,j),57)
 }
 const ring=(x,y,s,c,t=1,o=1)=>circle(x,y,s,c,t,o)
 function rays(x,y,n,len,col,alpha){
 at(x,y,0,1,()=>N(n,i=>at(0,0,360*i/n,1,()=>path('M0 0L'+len+' '+len*PI/n*r(.35,1.6)+'H'+len+'V0Z',col,'none',0,alpha*r(.4,1)))))
 }
 function beam(x,y,X,Y,b,c,o){
 let a=Math.atan2(Y-y,X-x)*180/PI,L=Math.hypot(Y-y,X-x)
 at(x,y,a,L,()=>path('M0 0L1 -1V1Z',c,'none',0,o),b)
 }
 function note(x,y,s,a,c,double){
 at(x,y,a,s,()=>{
 let head=(x,y)=>at(x,y,-23,1,()=>{oval(0,0,.34,.218,c);oval(-.06,-.09,.15,.035,F,.4)})
 head(-.285,.6)
 if(double){path('M-.045 .55V-.84L.88 -1.04V.355H.79V-.729L.047 -.57V.55Z',c);head(.55,.4)}
 else path('M-.045 .55V-1.08H.048Q.08 -.86 .36 -.72Q.69 -.53 .48 -.1Q.47 -.44 .05 -.52V.55Z',c)
 })}
 if(k===8){
 scatter(407)
 let staff=(u,v=0)=>arc(u,.76-.06*(j%3),.12+.037*(j%4),j*.82+v*.18)
 if(j===2||j===7){rays(w*.5,h*.85,31,2350,light,.12);N(117,i=>{let b=r(.1,1)*(140+64*cos(i*.15));rect(i*w/117,h-b,w/155,b,shine,.8)})}
 if([0,1,4,6,9].includes(j)){
 N(5,z=>line(trace(180,u=>{let [x,y]=staff(u);return [x,y+(z-2)*27]}),accent,2.7,.71))
 trail(1280,u=>staff(u),163)
 N(9,i=>{let u=(i+.45)/9,[x,y]=staff(u);note(x,y+27*(i%3-1),r(33,74),r(-25,25),i%2?gold:ice,i%3)})}
 else hero(i=>note(0,0,.85,0,i%2?ice:gold,i%3))
 if(j===5||j===8)N(4,t=>ring(w*.5,h*.5,190+t*16,gold,2,.65))
 }
 if(k===9){
 let f=(u,v,a)=>[w*u,h*(.70+.21*v+(.088+.019*(j%6))*sin((3.8+j*.55)*u+v*(1.4+j*.18)+j+a*3)+.073*cos(10*u+j+2*v)+.09*a)]
 let c=[['#36faff','#358bff'],['#f659ff','#64eeff'],['#83ffef','#22c6fb'],['#ff9670','#805bff'],['#eabcff','#ff248d'],['#84efff','#6ba3ff'],['#4bd5fd','#ff66bf'],['#bfffe4','#00d9bb'],['#ffe392','#ff6551'],['#feaffb','#9282ff']][j]
 N(590,i=>dot(r(0,w),r(0,h),r(.3,1.8),W,rand()*.48))
 N(2,a=>{
 let g=a?'pink':gl
 N(9,i=>glow(...f(i/8,0,a),238,.38,g))
 N(45,i=>{let v=i/22-1;line(trace(170,u=>f(u,v,a)),c[a],j%3===0?1.8:.85,.48)
 if(j%3!==0)N(117,b=>dot(...f(b/116,v,a),1.45+.57*cos(i*.11+b*.14),c[a],r(.27,1)))})
 if(j%2)N(66,b=>line(trace(45,t=>f(b/65,t*2-1,a)),c[a],.86,.46))
 N(4,t=>{let [x,y]=f((t+.35+.2*a)/4,.1,a);glow(x,y,83,.97,g);flare(x,y,20,g)})
 })
 }
 if(k===10){
 scatter(494,190)
 function burst(x,y,s,a){
 let col=pick([accent,I,G,light]),n=Math.floor(r(58,116))
 N(n,i=>{let b=T*i/n,R=s*(.39+.61*rand()),z=r(.02,.37)
 let f=t=>[x+cos(b)*R*t,y+sin(b)*R*t+a*R*t*t]
 line(trace(14,u=>f(z+u*(1-z))),col,r(.6,2.4),r(.33,.94))
 N(12,b=>dot(...f(r(.39,1.07)),r(.6,2.18),col,r(.24,.84)))
 if(i%4===0)glow(...f(1),13,.72,gl)})
 glow(x,y,s*.53,.6,gl);flare(x,y,s*.19,gl)}
 if(j%3===0){let x= j===3?.28:.73;burst(...pt(x,.39),369,.26);burst(...pt(1-x,.72),167,.42);burst(...pt(x-.15,.76),114,.07)}
 else points(mode,(x,y,s,i)=>burst(x,y,s*1.29,j%2?.57:.05))
 if(j===0||j===2||j===6||j===7){
 N(96,i=>{let x=r(0,w),y=h-r(35,h*.135),b=r(22,73);rect(x,y,b,h-y,'#070e20')
 if(i%4===0)rect(x+b*.5,y-32,2,36,'#070e20')
 N(4,v=>N(9,l=>{if(rand()<.35)rect(x+4+v*b*.22,y+9+l*12,3,4,pick([G,I]),rand())}))})}
 }
 if(k===11){
 let pad=57+5*j
 let foil=j===3||j===6?ice:gold
 let frame=(a,c,t)=>path('M'+[a+c,a]+'H'+(w-a-c)+'l'+[c,c]+'V'+(h-a-c)+'l'+[-c,c]+'H'+(a+c)+'l'+[-c,-c]+'V'+(a+c)+'Z','none',foil,t)
 scatter(274,80)
 N(3,i=>frame(pad+i*10,17+(j%4)*28+i*3,i===1?5:1.6))
 N(4,i=>at(i%2?w-pad:pad,i>1?h-pad:pad,0,i%2?-1:1,()=>{
 if(j%3===0){N(15,b=>{let a=b*PI/28;line('M0 0L'+[cos(a)*185,sin(a)*185],foil,4)});N(4,b=>line('M0 '+(169-b*29)+'A'+[169-b*29,169-b*29]+' 0 0 0 '+[169-b*29,0],foil,3))}
 else if(j%3===1)N(6,b=>line('M'+[b*24,216-b*19]+'V'+(b*24)+'H'+(216-b*19),foil,b%2?1:5))
 else N(7,b=>at(48+b*14,48+b*14,45,1,()=>path(poly(4,68-b*6),'none',foil,2.6)))
 flare(17,17,30)
 },i>1?-1:1))
 N(2,i=>at(w/2,i?h-pad-10:pad+10,0,1,()=>{
 N(5,n=>at((n-2)*43,0,0,1,()=>path(poly(4,n===2?39:17),n===2?ink:foil,foil,3)))
 star(0,0,19,0)}))
 if(j===4||j===9)N(2,a=>{let t=a?-1:1;at(w/2,a?h-pad:pad,0,1,()=>N(19,b=>line('M0 0L'+[(b-9)*19,115-.84*(b-9)**2],foil,2)),t)})
 }
 if(k===12){
 let col=grad('velvet',p+' '+q+' '+m+' '+q+' '+p+' 140518')
 rays(w*.5,h*.88,24+j,2460,light,.128)
 let fog=grad('stage','fff9cb/.78 fff4d4/.28 fff6c2/0',false,{x1:0,y1:0,x2:1,y2:0})
 N(4,i=>{let x=w*[.2,.34,.66,.8][i];beam(x,0,w*(i%2?.25:.75),h*.93,w*.165,fog,.38);glow(x,0,155,.75,gl)})
 if(j%3!==1)N(2,i=>at(i*w,0,0,i?-1:1,()=>{
 let b=w*(.17+.025*(j%4))/8
 N(9,z=>{let x=b*z;path('M'+[x,0]+'Q'+[x*.83,h*.36]+' '+[x*.34,h*.65]+'L'+[x*.81,h]+'h'+b+'L'+[x*.34+b*.41,h*.65]+'Q'+[x*.83+b*1.3,h*.36]+' '+[x+b*1.24,0]+'Z',col)})
 line('M0 '+h*.61+'q'+[b,h*.043,b*3.6,h*.046],gold,26)
 },1))
 let pth=trace(270,t=>[w*t,46+(.5-.5*cos(t*T*(1+j%4)))*89])
 path(pth+'V0H0Z',ink);line(pth,gold,56);line(pth,'#40151d',43)
 let n=Math.floor(w/48);N(n,i=>{let t=(i+.5)/n,x=w*t,y=46+(.5-.5*cos(t*T*(1+j%4)))*89;glow(x,y,70);dot(x,y,12,F)})
 if(j%2===1){oval(w*.5,h*.978,w*.395,h*.097,gold);oval(w*.5,h*.96,w*.391,h*.088,ink);oval(w*.5,h*.953,w*.34,h*.054,accent,.22)}
 }
 if(k===13){
 let colors=['#00add3','#fe4e50','#ffc425','#f64180','#00bc9f','#6550dc','#fb6122','#ffd82c','#25267d','#ff43ae']
 let c=colors[j];rect(0,0,w,h,c)
 let X=w*(.35+(j%4)*.1),Y=h*(.43+.12*(j%3))
 rays(X,Y,32+j,2530,j%2?F:'#250747',.4)
 N(Math.floor(h/20)+1,b=>N(Math.floor(w/20)+1,a=>{
 let x=a*20+b%2*10,y=b*20,d=Math.hypot((x-X)/w,(y-Y)/h)
 if(d>.29)dot(x,y,Math.min(8.7,(d-.29)*24),j%2?'#290e40':F,.42)}))
 if(j%3!==1)at(X,Y,j*23,1,()=>{let d=poly(14,1,.64)
 let R=Math.min(w,h)*.49
 let burst=(x,y,s,col)=>at(x,y,0,s,()=>path(d,col),s*(h/w))
 at(0,0,-j*23,1,()=>{burst(17,18,w*.43,'#200c37');burst(0,0,w*.43,F);burst(0,0,w*.399,'#220d3a');burst(0,0,w*.386,j%2?'#ffdf31':W)})})
 N(13,i=>{let [x,y]=side(i,rand()*68);at(x,y,r(0,70),r(13,55),()=>path(poly(5,1,.46),i%2?F:'#ffe329','#200e2b',.085))})
 }
 if(k===14){
 scatter(574,220)
 N(220,i=>{let [x,y]=side(i,rand()**2*(j%2?300:246)),s=r(9,90),c=pick([accent,light,F])
 if(j%4===1) at(x,y,r(-42,42),s,()=>heart(c),s,r(.04,.24))
 else {oval(x,y,s,s,c,r(.02,.14),c,1.8);if(i%5===0)glow(x,y,s*2,.48,gl)}})
 if(j===3||j===8)N(7,i=>beam(w*(.16+j*.065),-30,w*i/6,h,104,accent,.048))
 if(j%2===0)trail(1550,t=>arc(t,.79,.102,j),96)
 }
 if(k===15){
 let cols=['#36f9ff','#f94dd8','#8e73ff','#57ffd9','#ff825e']
 rect(0,0,w,h,'#000622',.49)
 scatter(243,160,I)
 let neon=(d,t)=>{let c=cols[(t+j)%5];for(let [b,o] of [[54,.035],[28,.055],[14,.14],[7,.36],[3.8,.83],[1.2,.97]])line(d,b===1.2?W:c,b,o)}
 let X=w*(.23+.132*(j%5)),Y=h*(.42+.13*(j%3))
 if(j%3===0){
 N(65,i=>{let a=T*i/65+r(-.034,.034),s=r(1,1.7)
 let f=t=>[X+cos(a)*t*w,Y+sin(a)*t*h]
 neon('M'+f(r(.18,.62))+'L'+f(s),i)})
 }else if(j%3===1){
 N(2,z=>at(w*z,h*z,0,z?-1:1,()=>{N(10,i=>{let f=t=>[w*t,(.32-.4*t)*h+18*i+80*sin(4*t+j*.56+i*.25)];neon(trace(160,f),z+i%2);if(i%4===0)flare(...f(rand()*.5),35,z?'blue':'pink')})},z?-1:1))
 }else{
 let sides=[4,6,3,8][Math.floor(j/3)]
 N(12,i=>at(w/2,h*.5,i*(j-4)*.65,1,()=>neon(trace(sides,t=>[cos(t*T+PI/4)*w*(.25+.042*i),sin(t*T+PI/4)*h*(.25+.042*i)])+'Z',i)))
 }
 }
 if(k===16){
 let silk=grad('silk',p+' '+q+' '+m+' '+l+' '+m+' '+q+' '+p,false,{x1:0,y1:0,x2:.93,y2:.34})
 let wave=(t,i)=>[w*t,h*(.69+.102*sin(t*5+j*.91+i*.31)+.07*cos(t*7.3+j+i*.43))+(i-4)*31]
 N(12,i=>{let d=trace(200,t=>wave(t,i));path(d+'V'+h+'H0Z',silk);line(d,accent,1.6,.9)
 N(8,b=>line(trace(145,t=>{let [x,y]=wave(t,i);return [x,y+b*3]}),F,1,.22/(1+b*.26)))})
 if(j%2)at(w,h,180,1,()=>{N(6,i=>{let f=t=>[t*w,h*(.935+.09*cos(t*5+i*.37+j))+(i-3)*19],d=trace(140,f);path(d+'V'+h+'H0Z',silk);line(d,gold,2)})})
 if(j%3===0)trail(1200,t=>wave(t,1),69);else scatter(337,99)
 }
 if(k===17){
 let water=grad('water',p+' '+q+' '+m+' '+q,false,{x1:0,y1:0,x2:.13,y2:1})
 rect(0,0,w,h,water)
 let cx=[.28,.68,.5,.22,.72,.33,.82,.23,.36,.69][j]*w
 N(16,i=>beam(cx,-170,w*r(-.35,1.35),h,r(15,159),I,r(.017,.074)))
 glow(cx,0,558,.66,'blue')
 function bubble(x,y,s){at(x,y,r(-34,24),s,()=>{
 circle(0,0,.99,I,.014,.6);dot(0,0,.99,I,.057)
 line('M-.9 -.16Q-.79 -.76 -.19 -.92',W,.052,.69)
 line('M.9 .25Q.78 .75 .18 .93','#ffccf3',.057,.64)
 oval(-.44,-.68,.12,.051,W,.82);glow(.55,.64,.6,.7,'blue')
 })}
 if(j%2===0){let y=h*(.65+.055*cos(j)),R=86+j*9
 dot(cx,y-R*.75,R,F);glow(cx,y-R*.75,R*2.7,.63)
 rect(0,y,w,h-y,q===p?ink:swatch(q))
 N(1310,i=>{let u=rand(),x=cx+r(-1,1)*(R+u*340)*rand();oval(x,y+(h-y)*u,r(1,32),r(.33,2),i%2?I:F,r(.05,.63))})
 N(5,i=>{let f=t=>[w*t,y+(h-y)*(.45+.12*i)+h*.043*sin(7*t+j+i)]
 path(trace(220,f)+'V'+h+'H0Z',water);line(trace(220,f),I,2)})}
 else {let f=t=>arc(t,.75,.135,j);N(90,i=>{let [x,y]=f(rand());bubble(x,y+r(-140,140),r(4,41))});points(mode,(x,y,s)=>bubble(x,y,s*.64))}
 scatter(296,116,I)
 }
 if(k===18){
 N(1270,i=>{let x=rand()*w,y=rand()*h;dot(x,y,r(.3,1.76),W,r(.22,.86));if(i%67===0)flare(x,y,r(8,20),'blue')})
 let [x,y]=pt([.24,.73,.5,.8,.25,.49,.17,.72,.35,.6][j],j===5?.25:.32)
 let R=j%2?146:173
 glow(x,y,R*2.45,.52)
 at(x,y,-24+j*8,R,()=>{
 if(j%3===0){dot(0,0,1,F);N(48,i=>{let a=r(0,T),d=rand()*.85;dot(d*cos(a),d*sin(a),r(.012,.129),'#bb9972',r(.03,.16))})}
 else {path('M.34 -.94A1 1 0 1 0 .76 .65Q-.89 .77 .34 -.94',gold);star(.34,-.19,.235,5)}})
 if(j===2||j===6||j===8)N(7,i=>{let x=w*(i+.5)/7,y=r(67,215);line('M'+x+' 0V'+y,G,1);star(x,y,r(16,37),0)})
 N(5,i=>{let f=t=>[w*t,h*(.826+.05*cos(t*(6+i)+i+j*.54)+.029*i+.029*sin(t*16+j))]
 path(trace(200,f)+'V'+h+'H0Z',i%2?ink:swatch(q));line(trace(200,f),gold,1.5,.79)})
 }
 if(k===19){
 let g=(t,v=0)=>[t*w,h*(.77+.129*sin(5*t+j+v*.26)+.105*cos(3*t+j*.45+v*.3))+v*24]
 if(j===1||j===4||j===8)g=(t,v=0)=>[w*(.5+(.346+.017*v)*cos(T*t)),h*(.5+(.363+.028*v)*sin(T*t))]
 if(j===3||j===6)g=(t,v=0)=>[w*(.24+.54*t+.2*cos(t*T+j+v*.12)),t*h+v*15]
 N(33,i=>{let v=r(-1.28,1.28);line(trace(170,t=>g(t,v)),i%2?G:accent,r(.4,2),r(.065,.35))})
 N(4500,i=>{let v=(rand()+rand()+rand()-1.5)*(i%3?1.66:4),[x,y]=g(rand(),v);x+=r(-19,19);y+=r(-15,15)
 if(i%179===0)glow(x,y,r(55,129),.65);else if(i%89===0)flare(x,y,r(10,28));else if(j%2&&i%99===1)star(x,y,r(9,22),r(-23,34));else dot(x,y,r(.47,3.14),pick([G,W,accent,'#f8a244']),rand())})
 N(4,i=>{let [x,y]=g((i+.35)/4);glow(x,y,136,.96);flare(x,y,47)})
 scatter(415,229)
 }
 let out=String(num).padStart(3,'0')+'-'+themes[k]
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(2*w)+'" height="'+(2*h)+'" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round"><defs>'+D+'</defs>'+S+'</svg>'
 if(num>90 && (num<151 || num>180))  svg=svg.replace(/<(ellipse|rect|path) [^>]+>/g,a=>a.includes('stroke="none"')||!a.includes('stroke=')||a.includes('fill="none"')?a.replace(' opacity=',a.includes('fill="none"')?' stroke-opacity=':' fill-opacity='):a)
 fs.writeFileSync('SVG/'+out+'.svg',svg.replace(/-?\d+\.\d+(?:e-?\d+)?/g,n=>+Number(n).toFixed(5)))
 console.log('SVG/'+out+'.svg JPEG/'+out+'.jpg '+Number(vertical))
}
for(let n=+process.argv[2];n<=+process.argv[3];n++)paint(n)
