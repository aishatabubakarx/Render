for(const dir of ["Preview","Code","Overlays"]) require("fs").mkdirSync(dir,{recursive:true})
const fs=require('fs'),{execFileSync}=require('child_process')
const names='Ruby-Stars Polar-Lace Champagne Blush Maple Sakura Midnight Encore Pulse Stardust'.split(' ')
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
function edge(i,d){let j=i%6,z=r(0,1)**2*d;return j<4?[r(0,1920),j%2?1080-z:z]:[j===4?z:1920-z,r(0,1080)]}
function air(n,col,light='sun',depth=280){N(n,i=>{let [x,y]=edge(i,depth);if(i%22===0)glow(x,y,r(40,160),r(.08,.35),light);else if(i%9===0)dot(x,y,r(6,44),col,r(.018,.108));else if(i%21===0)flare(x,y,r(6,22),light);else dot(x,y,r(.5,3.4),col,r(.25,1))})}
function star(x,y,s,a){at(x,y,a,s,()=>{let pts=Array.from({length:10},(_,i)=>[sin(i*T/10)*(i%2?.44:1),-cos(i*T/10)*(i%2?.44:1)])
 N(10,i=>path('M0 0L'+pts[i]+' '+pts[(i+1)%10]+'Z',['#fec158','#ffefa6','#ad4b0a','#ffd56a','#a64c09','#fff1ac','#f8ac30','#ffe184','#f8b53a','#fffbbc'][i]));line('M'+pts.join(' ')+'Z',F,.012)})}
function snow(x,y,s,a){at(x,y,a,s,()=>{N(6,j=>at(0,0,60*j,1,()=>{
 line('M0 0V-1 M-.18 -.68L0 -.84 .18 -.68M-.205 -.5L0 -.688 .205 -.5 M-.16 -.36L0 -.53 .16 -.36 M0 -.34L.21 -.36 .31 -.18 0 -.34',ice,.024)
 path('M0 -.97L-.055 -.89 0 -.83 .055 -.89Z',W);dot(0,-1,.031,I)
 N(2,k=>at(0,0,0,k?1:-1,()=>{line('M0 -.21L.26 -.45M.125 -.32L.13 -.41M.125 -.32L.248 -.315',I,.015);dot(.26,-.45,.021,W)},1))
 }));oval(0,0,.157,.157,'none',1,W,.017);flare(0,0,.18,'blue')})}
let ice,gold
function scene(id){
seed=61891+id*107;S=D=''
gold=grad('foil','8d420e ffee9a c37921 ffc962 fffad0 b66412 f8bb54')
ice=grad('snow','7bbbf8 ffffff b4faff ffffff 9abdfb')
grad('sun','fffffb ffe995/.65 ffa926/.22 ff7800/.06 ff7a00/0',true)
grad('blue','ffffff c0faff/.6 54dfff/.16 4d77ff/.05 2260ff/0',true)
grad('pink','ffffff ffccff/.67 f65eff/.25 f218ff/.05 ff00ff/0',true)
let bg=grad('ground',['d91137 a60224 450012','236ec8 123879 020e32','40273b 201526 090917','fff3ed ffd5d3 f5a8af','813820 4f2015 240e0e','fffdf3 e2f5e9 8dccca','182e57 091931 020519','da1533 930617 240310','182456 120e39 04091e','5e185c 310943 140921'][id],true,{cx:'49%',cy:'52%',r:'68%'})
if(id===0){
 air(1550,G)
 N(3,j=>{let y=x=>38+j*14+sin(x/1920*PI)*[190,86,121][j]+(x-960)*[.055,-.07,-.028][j]
 let d='M';N(121,i=>d+=i*16+','+y(i*16)+' ');line(d,G,1.7,.74)
 N(81,i=>dot(i*24,y(i*24),i%4?1.6:4,gold))
 if(!j)N(13,i=>{let x=i*151+54,h=[255,110,178,55,100,43,85,42,100,60,170,102,208][i],b=y(x)+h,s=i%2?22:i===0||i===12?82:46
 line('M'+x+' '+y(x)+'v'+h,G,1.3);dot(x,b-7,6,gold);glow(x,b+s,s*1.6,.4);star(x,b+s,s,r(-9,9));flare(x,b,s*.42)})
 })
 N(2800,i=>{let x=r(0,1920),y=1080-42*(1+sin(x/231))-r(0,1)**4*100;dot(x,y,r(.3,2.4),pick([G,F,'#f59530']),rand())})
}
if(id===1){
 air(1700,I,'blue',316)
 N(74,i=>{let [x,y]=edge(i,240);snow(x,y,r(10,43),r(0,90))})
 ;[[36,235,164],[240,63,109],[1780,992,218],[1444,1031,116],[1842,677,72],[50,936,96],[1701,57,103]].forEach(([x,y,s])=>{glow(x,y,s*1.8,.32,'blue');snow(x,y,s,r(0,50));flare(x+.62*s,y-.34*s,29,'blue')})
}
if(id===2){
 air(340,G)
 let colors=['fffec8 ffb847 a86110 71370c ffca51','fffdf1 ffe5ab d1a261 905325 f4c679','fffbc6 f2b89f ae5d47 752824 ffb58b'].map((v,i)=>grad('latex'+i,v,true,{cx:'.33',cy:'.24',r:'.81'}))
 N(175,i=>{let [x,y]=edge(i,427);at(x,y,r(-90,90),r(.4,1.4),()=>path('M-5 -12Q0 -6 6 -13L5 12Q0 5 -6 10Z',gold))})
 let balloons=[[30,511,130,22,2],[246,150,90,21,1],[1711,90,109,-12,2],[1864,505,125,25,0],[102,246,141,-22,0],[253,432,77,18,1],[1858,192,157,18,1],[1673,354,84,-14,0]]
 for(let [x,y,s,a,c] of balloons)at(x,y,a,s,()=>{line('M0 1.28 C-.05 2.7 .8 3.1 .33 4.6S1 7 0 12',G,.011)})
 for(let [x,y,s,a,c] of balloons)at(x,y,a,s,()=>{
 path('M0 1.29L-.077 1.415 .082 1.4Z',gold)
 path('M0 1.3C-.45 1.18 -1 .48 -1 -.19C-1 -1.53 1 -1.53 1 -.19C1 .48 .45 1.18 0 1.3',colors[c],G,.003)
 path('M-.82 -.45Q-.72 -.97 -.18 -1.04 Q-.58 -.86 -.71 -.38Z',W,'none',0,.73)
 oval(-.71,-.24,.041,.084,W,.55);line('M.92 -.32Q.96 .33 .48 .86',F,.018,.53)
 })
}
if(id===3){
 let hearts=['ff687c b90935','fcacaa e74564','ffefdb f8a49d','ffd687 c27b32'].map((c,i)=>grad('heart'+i,c))
 N(90,i=>{let [x,y]=edge(i,220);dot(x,y,r(1,5),gold)})
 function heart(x,y,s,a,c){at(x,y,a,s,()=>{
 let d='M0 .95C-.22 .64 -1 .14 -.98 -.37C-.96 -.91 -.31 -1.04 0 -.54L.01 .95Z'
 at(.08,.16,0,1,()=>{path(d,'#aa3852');at(0,0,0,-1,()=>path(d,'#aa3852'),1)},1,.15)
 path(d,hearts[c]);at(0,0,0,-1,()=>{path(d,hearts[c]);path(d,'#83002d','none',0,.19)},1);line('M0 -.54V.93','#ffede1',.012,.68)
 })}
 N(40,i=>{let [x,y]=edge(i,148);heart(x,y,r(8,29),r(-66,66),i%4)})
 ;[[95,238,102,-23,1],[328,130,60,32,0],[495,184,31,8,3],[120,481,42,-15,3],[1780,790,105,29,0],[1537,952,80,-19,1],[1712,1011,47,16,3],[1320,882,37,-32,0],[1850,577,48,-17,2],[1824,68,58,20,1],[165,1010,79,-33,0]].forEach(a=>heart(...a))
}
if(id===4){
 air(530,G)
 let colors=['dc3519 ff8038 8a0f0a','ffed6b f5a222 c95205','921219 e93113 9e1006','ffc253 db6321 912814'].map((v,i)=>grad('leaf'+i,v))
 function leaf(x,y,s,a,c){at(x,y,a,s,()=>{
 line('M0 .27Q.04 .63 -.12 .91','#e89c4b',.027)
 let half='M0 -1L.154 -.68 .29 -.76 .215 -.26 .51 -.54 .55 -.34 .86 -.43 .75 -.12 .91 -.1 .45 .23 .52 .39 .035 .32 0 .38Z'
 N(2,j=>at(0,0,0,j?1:-1,()=>{path(half,colors[c]);if(j)path(half,'#600d00','none',0,.18)
 line('M0 .31L.79 -.35 M0 .23L.465 -.45 M.19 .16L.448 .28 M.325 .04L.63 -.04 M0 -.39L.184 -.62','#ffe897',.012,.58)},1))
 line('M0 .38V-.9','#ffe699',.016,.8)
 })}
 N(37,i=>{let [x,y]=edge(i,95);leaf(x,y,r(32,80),r(-175,175),i%4)})
 ;[[56,176,177],[287,98,135],[481,38,90],[140,442,83],[75,955,180],[425,994,109],[1487,996,118],[1730,955,206],[1882,728,123],[1830,127,165],[1572,60,90]].forEach(([x,y,s],i)=>leaf(x,y,s,r(-130,125),i%4))
}
if(id===5){
 let petals=grad('petal','e55280 ffa1b9 ffd6e0 fff5f5',false,{x1:0,y1:1,x2:0,y2:0})
 function petal(){path('M0 0C-.18 -.08 -.64 -.82 -.10 -1L0 -.905 .12 -1C.66 -.87 .28 -.08 0 0',petals,'#ffbbce',.009);line('M0 0L.08 -.69 M0 0L-.16 -.75','#f98aa8',.014,.32)}
 function bloom(x,y,s){at(x,y,r(0,90),s,()=>{N(5,j=>at(0,0,j*72,1,petal));N(19,j=>at(0,0,j*360/19,r(.62,1),()=>{line('M0 0L.04 -.35','#d34d74',.013);dot(.04,-.35,.035,'#eea129')}));dot(0,0,.08,'#ee6869')})}
 function branch(){
 path('M-30 384Q179 179 393 173Q559 170 802 -15Q508 211 378 197Q157 248 -30 431','#59283a')
 line('M185 247Q227 121 421 38M126 290Q82 174 91 52M363 183Q481 229 609 200M79 327Q76 443 24 558','#732741',8)
 ;[[67,404],[110,510],[167,278],[98,219],[72,126],[272,156],[362,65],[292,242],[420,180],[524,215],[616,179],[555,92],[676,46],[162,125],[33,581]].forEach(([x,y])=>{N(3,j=>bloom(x+43*cos(j*2.1),y+43*sin(j*2.1),r(24,44)))})
 }
 N(54,i=>{let [x,y]=edge(i,390);at(x,y,r(0,360),r(13,54),petal,r(22,52),r(.44,1))})
 branch();at(1920,1080,180,.81,branch)
}
if(id===6){
 air(630,G)
 function burst(x,y,R,col){N(135,i=>{let a=r(0,T),s=r(.4,1)*R;let P=t=>[x+s*t*cos(a),y+s*t*sin(a)+.27*s*t*t]
 let lo=r(.08,.57);line('M'+P(lo)+'Q'+[x+s*(lo+1)/2*cos(a),y+s*(lo+1)/2*sin(a)+.27*s*lo]+' '+P(1),col,r(.4,1.8),r(.24,.75))
 N(14,()=>dot(...P(r(.45,1)),r(.7,2.2),col,rand()));glow(...P(1),10,.55)})}
 burst(1620,250,245,G);burst(1341,131,112,F);burst(1850,490,122,G)
 let face=grad('dial','163563 080e2c 020717',true)
 at(319,834,0,1,()=>{dot(0,0,457,gold);dot(0,0,438,face);N(3,i=>oval(0,0,404+i*11,404+i*11,'none',1,gold,i===1?5:1))
 N(60,i=>at(0,0,i*6,1,()=>{rect(i%5?-1.5:-7,-390,i%5?3:14,i%5?17:62,gold);if(!(i%5))dot(0,-307,5,G)}))
 ;[-1.4,-11].forEach((a,i)=>at(0,0,a,i?1:.7,()=>path('M0 -368L13 -45 6 71 -6 71 -13 -45Z',gold)))
 dot(0,0,26,gold);dot(0,0,12,'#723114');flare(0,-445,61)
 })
}
if(id===7){
 let red=grad('drape','35000d 940017 e42a39 b30724 530010 17000a')
 N(36,j=>{let a=j*T/36;path('M960 881L'+[960+2200*cos(a),881+2200*sin(a)]+' '+[960+2200*cos(a+.084),881+2200*sin(a+.084)]+'Z','#ff8d42','none',0,.052)})
 air(360,G)
 N(2,j=>at(j*1920,0,0,j?-1:1,()=>{
 N(9,i=>{let x=i*49;path('M'+x+' -10 Q'+[x*.66,466]+' '+[x*.34,670]+'L'+[x*.68,1080]+'h49L'+[x*.34+20,670]+'Q'+[x*.66+58,466]+' '+[x+69,-10]+'Z',red)})
 line('M-10 601Q44 650 168 667',gold,29);line('M-10 610Q44 659 168 676',F,2)
 },1))
 let d='M-10 75 Q475 259 960 70 Q1445 259 1930 75'
 path(d+'V-10H-10Z','#680515');line(d,'#34050c',70);line(d,gold,61);line(d,'#7c2210',48)
 N(43,i=>{let u=(i%21)/21,x=i*1920/42,y=73+365*u*(1-u);dot(x,y,16,'#4f1309');glow(x,y,60);dot(x,y,12,F);dot(x,y,8,W)})
}
if(id===8){
 N(970,i=>dot(r(0,1920),r(0,1080),r(.4,1.7),W,r(0,.48)))
 N(2,k=>{
 let col=k?'#ff76ed':'#4ddfff',light=k?'pink':'blue'
 function pt(u,v){return [u*1920,755+v*175+sin(5.85*u+v*1.23+k*3.3)*177+cos(u*10+v*2+k)*58+v*v*47]}
 N(46,i=>{let v=i/23-1,d='M';N(241,j=>{let [x,y]=pt(j/240,v);d+=x+','+y+' ';dot(x,y,1.65+.8*sin(j/35+i*.27),col,r(.36,1));if(rand()<.008)glow(x,y,r(8,44),.5,light)})
 line(d,col,.72,.41)})
 N(5,i=>glow(...pt(i*.24,.16),235,.48,light))
 N(3,i=>{let [x,y]=pt((i+.33+k*.27)/3,.25);glow(x,y,97,1,light);flare(x,y,21,light)})
 })
}
if(id===9){
 air(460,G)
 const curve=(u,v)=>[u*1920,960-498*u+188*sin(5.91*u-1+v*.19)+v*(28+65*u)]
 N(46,i=>{let d='M',v=r(-1,1);N(141,j=>d+=curve(j/140,v)+' ');line(d,i%3?G:F,r(.35,2),r(.06,.53))})
 N(12500,i=>{let u=rand(),v=(rand()+rand()+rand()-1.5)*(i%4?1:3.7),[x,y]=curve(u,v)
 if(i%210===0)glow(x,y,r(23,145),.48)
 else if(i%381===0)star(x,y,r(6,24),r(-45,45))
 else if(i%135===0)flare(x,y,r(6,32))
 else dot(x,y,r(.4,2.7),pick([G,W,'#ffad44']),r(.23,.98))})
 ;[.17,.68,.92].forEach(u=>{glow(...curve(u,0),173,1);flare(...curve(u,0),46)})
}
let name=String(id+1).padStart(2,'0')+'-'+names[id]
for(let alpha of [false,true]){
 let base=(alpha?'Overlays/':'Code/')+name
 let doc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="3840" height="2160" stroke-linecap="round" stroke-linejoin="round"><defs>'+D+'</defs>'+(alpha?'':'<rect width="1920" height="1080" fill="'+bg+'"/>')+S+'</svg>'
 doc=doc.replace(/(\d+\.\d{5,})(?![\de])/g,v=>Number(v).toFixed(4))
 fs.writeFileSync(base+'.svg',doc)
 if(process.argv[2]==='preview'&&alpha)continue
 let out=process.argv[2]==='preview'?'Preview/'+name:base
}
console.log(name)
}
for(let i=0;i<10;i++)scene(i)
