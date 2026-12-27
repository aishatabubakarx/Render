window.initialize=async function(_out,_w,_h,_i){

const c=_out,g=c.getContext('2d'),W=1920,H=1080,D=10,TAU=Math.PI*2;
const rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)},fr=x=>x-Math.floor(x),sn=x=>Math.sin(x*TAU);
function E(x,y,rx,ry,col,a=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),a,0,TAU);g.fill()}
function path(d,col){g.fillStyle=col;g.fill(new Path2D(d))}
function curve(x,y,cx,cy,x2,y2,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,x2,y2);g.stroke()}
function at(x,y,s,a,f){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);f();g.restore()}
function sky(a,b){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)}
function hill(y,amp,col,k){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=30)g.lineTo(x,y+Math.sin(x/260+k)*amp+Math.sin(x/97+k*3)*amp*.3);g.lineTo(W,H);g.fill()}
function flower(x,h,s,type,p,i){const sway=sn(p*2+rnd(i))*14,y=H-h;curve(x,H,x-sway,H-h/2,x+sway,y,'#4c9a45',7*s);
 E(x-24*s,H-h*.35,30*s,11*s,'#66b155',.6);E(x+24*s,H-h*.5,28*s,10*s,'#7cc268',-.6);
 at(x+sway,y,s,sway/90,()=>{const C=['#fffdf6','#e8444a','#5f74e0','#ffb627','#c56bd6'][type],n=type==1?5:type==2?11:9;
  for(let j=0;j<n;j++){const a=j/n*TAU;E(Math.cos(a)*27,Math.sin(a)*27,type==1?31:27,type==2?8:type==1?27:14,C,a)}E(0,0,19,19,type==1?'#3b1d1d':type==2?'#33369a':'#f5a623');E(-5,-6,6,5,'#fff6')})}
const meadow=(p,back='#cfe79a',front='#aad873')=>{hill(830,35,back,1);hill(930,28,front,4);for(let i=0;i<46;i++)flower(i*43+rnd(i)*30,100+rnd(i,2)*230,.55+rnd(i,3)*.6,i*3%(i%4?3:5),p,i)};
// wandering flight that closes its loop
const fly=(i,p,n)=>{const x=(i+.5)*W/n+sn(p+rnd(i))*150+sn(p*3+rnd(i,2))*35,y=430+rnd(i,3)*230+sn(p*2+rnd(i,4))*70;return[x,y,Math.cos(TAU*(p+rnd(i)))>0?1:-1]};
function bee(x,y,s,d,p){at(x,y,s,sn(p*4)*.12,()=>{g.scale(d,1);const f=.35+.65*Math.abs(sn(p*90));E(-6,-38,20,34*f,'#ffffffc0',-.5);E(18,-34,16,28*f,'#ffffffa0',.3);
 E(0,0,48,33,'#ffc62b');g.save();g.beginPath();g.ellipse(0,0,48,33,0,0,TAU);g.clip();g.fillStyle='#38240f';[-26,2,30].forEach(x=>g.fillRect(x,-40,13,80));g.restore();
 E(45,-4,24,23,'#38240f');E(53,-10,6,6,'#fff');path('M-46 -6L-68 2L-46 8Z','#38240f');curve(50,-22,55,-52,72,-55,'#38240f',4)})}
function butterfly(x,y,s,d,p,i){at(x,y,s,d*.25,()=>{const f=.2+.8*Math.abs(sn(p*30+rnd(i)));for(const m of[-1,1]){g.save();g.scale(m*f,1);path('M4 -5C30 -90 115 -80 92 -22C80 5 30 8 4 5Z','#2b1608');path('M10 -8C35 -72 98 -66 80 -26C68 -6 30 -4 10 -2Z','#f58220');
 path('M4 6C60 4 92 34 62 62C35 82 10 50 4 18Z','#2b1608');path('M11 13C48 12 74 34 54 52C36 66 18 42 11 20Z','#ffa630');for(let j=0;j<4;j++)E(86-j*13,-52+j*5-(j%2)*9,3,3,'#fff');g.restore()}E(0,8,7,42,'#1d0f05');curve(0,-30,-10,-60,-24,-65,'#1d0f05',3);curve(0,-30,10,-60,24,-65,'#1d0f05',3)})}
function fish(x,y,s,d,col,p,i){at(x,y,s,0,()=>{g.scale(d,1);const w=sn(p*14+rnd(i))*14;path(`M-40 0L-82 ${-30+w}L-70 0L-82 ${30+w}Z`,col);E(0,0,52,30,col);path('M-12 -26Q5 -55 25 -24Z',col);E(2,0,7,28,'#fff9');E(30,-7,8,8,'#fff');E(32,-7,4,4,'#112')})}
function water(p){sky('#7fe0e8','#0a3f6e');g.save();g.globalAlpha=.13;for(let i=0;i<7;i++){const x=i*300+sn(p+rnd(i))*80;path(`M${x} 0L${x+90} 0L${x-120} 1080L${x-330} 1080Z`,'#fff')}g.restore();hill(990,30,'#e9d49a',2);
 for(let i=0;i<45;i++){g.strokeStyle='#ffffff88';g.lineWidth=2;g.beginPath();g.arc(rnd(i)*W+sn(p*3+rnd(i,2))*14,H-fr(rnd(i,3)+p*(1+i%2))*1150,3+rnd(i,4)*9,0,TAU);g.stroke()}}
function weed(i,p,x,h,col){curve(x,1040,x+sn(p*2+i*.13)*70,1040-h*.6,x+sn(p*2+i*.13+.2)*40,1040-h,col,16)}
function pine(x,y,s,col){at(x,y,s,0,()=>{for(let j=0;j<4;j++)path(`M0 ${-330+j*65}L${55+j*25} ${-210+j*70}L${-55-j*25} ${-210+j*70}Z`,col);g.fillStyle=col;g.fillRect(-10,-5,20,50)})}
const S=[
{n:'Bees',k:'SAVE THE BEES',h:'PLANT FOR POLLINATORS',ink:'#4d2f12',draw(p){sky('#fff8da','#ffdf9e');meadow(p);for(let i=0;i<8;i++){const[x,y,d]=fly(i,p,8);bee(x,y,.65+rnd(i,7)*.55,d,p+rnd(i))}}},
{n:'Butterflies',k:'GO A LITTLE WILD',h:'LET WILDFLOWERS GROW',ink:'#4a2350',draw(p){sky('#e4f2ff','#ffd9e4');meadow(p,'#bfe0a0','#94cc70');for(let i=0;i<7;i++){const[x,y,d]=fly(i,p,7);butterfly(x,y+sn(p*9+rnd(i))*22,.7+rnd(i,7)*.5,d,p,i)}}},
{n:'Sea turtle',k:'LESS PLASTIC',h:'KEEP OUR OCEANS CLEAN',ink:'#052f4f',draw(p){water(p);for(let i=0;i<18;i++)weed(i,p,i*115,90+rnd(i)*180,i%2?'#1f8f6a':'#2fae74');
 for(let i=0;i<22;i++)fish(fr(rnd(i)+p)*2300-190,350+rnd(i,2)*180+sn(p*2+rnd(i))*30,.45,1,'#ffd23f',p,i);
 at(960+sn(p)*260,690+sn(p*2)*40,1.6,sn(p*2+.25)*.08,()=>{g.scale(Math.cos(p*TAU)>0?1:-1,1);const f=sn(p*6)*.5;at(60,20,1,.7+f,()=>E(55,0,80,24,'#5c9f62'));at(-70,30,1,2.4-f*.5,()=>E(38,0,52,18,'#5c9f62'));E(125,-5,45,34,'#74b974');E(142,-14,7,7,'#10251a');E(0,0,115,72,'#2f6b45');
  for(let j=0;j<7;j++){const a=j/6*TAU;E(j<6?Math.cos(a)*68:0,j<6?Math.sin(a)*40:0,30,23,'#8fb65a')}at(50,35,1,.9+f,()=>E(60,0,85,25,'#74b974'))})}},
{n:'Coral reef',k:'OUR LIVING CITIES',h:'PROTECT THE REEFS',ink:'#04324a',draw(p){water(p);for(let i=0;i<24;i++){const x=i*84+rnd(i)*40,col=['#ff6b6b','#ff9f43','#c86bd9','#ff7aa8'][i%4];
 if(i%3)at(x,1020,1,sn(p*2+rnd(i))*.04,()=>{const br=(x,y,a,l,d)=>{const X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l;curve(x,y,x,y,X,Y,col,d*6);if(d>1){br(X,Y,a-.55,l*.75,d-1);br(X,Y,a+.55,l*.75,d-1)}};br(0,0,0,60+rnd(i,2)*50,3)});
 else{E(x,1010,95,70,col);for(let j=0;j<12;j++)E(x+(rnd(j,i)-.5)*140,990+(rnd(j,i+1)-.5)*70,6,6,'#fff6')}}
 for(let i=0;i<26;i++){const d=i%2?1:-1;fish(fr(rnd(i)+d*p)*2300-190,330+rnd(i,2)*480+sn(p*3+rnd(i))*25,.5+rnd(i,3)*.6,d,['#ff7b24','#ffd23f','#3ec7ff','#a98bff'][i%4],p,i)}}},
{n:'Fireflies',k:'TURN OFF SPARE LIGHTS',h:'KEEP THE NIGHT DARK',ink:'#fff3b8',draw(p){sky('#0b1440','#2a4a6e');for(let i=0;i<130;i++)E(rnd(i)*W,rnd(i,2)*600,1+rnd(i,3)*2,1+rnd(i,3)*2,'#fff9');E(1650,370,75,75,'#f4f1d0');E(1680,355,68,68,'#1a2a58');
 for(let i=0;i<22;i++)pine(i*95,900+rnd(i)*60,.8+rnd(i,2)*.6,'#12304a');hill(960,25,'#0b2130',3);for(let i=0;i<12;i++)pine(i*180+60,1070,.7+rnd(i,5)*.5,'#06131f');
 for(let i=0;i<60;i++){const x=rnd(i)*W+sn(p+rnd(i,2))*80,y=520+rnd(i,3)*500+sn(p*2+rnd(i,4))*50,a=Math.max(0,sn(p*3+rnd(i,5)));g.shadowColor='#d8ff5a';g.shadowBlur=35;E(x,y,3+a*6,3+a*6,`rgba(230,255,110,${.15+a*.85})`);g.shadowBlur=0}}},
{n:'Penguins',k:'PROTECT THE POLES',h:'EVERY DEGREE MATTERS',ink:'#12365a',draw(p){sky('#cfeaff','#f6fbff');hill(720,60,'#b9d8ee',2);hill(830,35,'#dcecf8',5);hill(950,18,'#fff',1);
 for(let i=0;i<7;i++){const x=240+i*245,s=.65+(i%3)*.22,w=sn(p*8+rnd(i))*.11;at(x,930+(i%2)*45,s,w,()=>{E(-28,8,27,12,'#f59a23');E(28,8,27,12,'#f59a23');at(-62,-130,1,.35+w*3,()=>E(0,40,17,62,'#1d2b3d'));at(62,-130,1,-.35+w*3,()=>E(0,40,17,62,'#1d2b3d'));
  E(0,-95,70,108,'#1d2b3d');E(0,-78,48,84,'#fff');E(0,-195,50,48,'#1d2b3d');E(-17,-202,11,11,'#fff');E(17,-202,11,11,'#fff');E(-15,-200,5,5,'#000');E(15,-200,5,5,'#000');path('M-16 -184L16 -184L0 -162Z','#f59a23')})}
 for(let i=0;i<150;i++){const k=1+i%2,y=fr(rnd(i)+p*k)*1120-20;E(rnd(i,2)*W+sn(p*2+rnd(i,3))*30,y,2+rnd(i,4)*6,2+rnd(i,4)*6,'#fff')}}},
{n:'Wetland',k:'WHERE LIFE GATHERS',h:'SAVE THE WETLANDS',ink:'#163f35',draw(p){sky('#dff6ee','#aee0cf');hill(690,20,'#8cc79a',3);g.fillStyle='#5aaeb4';g.fillRect(0,760,W,320);
 for(let i=0;i<30;i++){const x=rnd(i)*W+sn(p+rnd(i,2))*40;curve(x,790+i*9,x+40,790+i*9,x+80+rnd(i,3)*80,790+i*9,'#ffffff55',4)}
 for(let i=0;i<11;i++){const x=110+i*175+sn(p+rnd(i))*18,y=850+rnd(i,2)*180;g.fillStyle='#3f9a55';g.beginPath();g.moveTo(x,y);g.ellipse(x,y,85,30,0,.3,TAU);g.fill();if(i%3==0)for(let j=0;j<7;j++)E(x+(j-3)*13,y-18-Math.sin(j/6*3.14)*14,9,26,j%2?'#ffc1d6':'#ff8fb3',(j-3)*.3)}
 for(let i=0;i<26;i++){const x=i<13?i*30:W-(i-13)*30,h=220+rnd(i)*260,s=sn(p*2+i*.07)*18;curve(x,1080,x,1080-h*.6,x+s,1080-h,'#3c7a3a',8);if(i%3==0)E(x+s,1080-h,13,45,'#7a4a25')}
 for(let i=0;i<6;i++){const[x,y,d]=fly(i,p,6);at(x,y+80,.9,sn(p*3+rnd(i))*.15,()=>{g.scale(d,1);const f=.4+.6*Math.abs(sn(p*70));for(const m of[-1,1]){E(0,m*30*f,14,52*f,'#ffffffaa',-m*.35);E(26,m*28*f,12,46*f,'#ffffff88',m*.25)}curve(-85,4,-30,0,30,0,['#1d8fd1','#e0533d','#2f9e6e'][i%3],13);E(42,0,17,14,'#1f3550');E(49,-6,6,6,'#bff')})}}},
{n:'Birds',k:'LEAVE ROOM TO NEST',h:'GIVE BIRDS A HOME',ink:'#4a1f2e',draw(p){sky('#ffd59a','#ff8f86');E(1500,620,130,130,'#fff1b0');hill(780,70,'#b2607a',1);hill(880,50,'#7c3f66',3);hill(990,25,'#452650',5);for(let i=0;i<16;i++)pine(i*130+20,1010,.45+rnd(i)*.5,'#2d1a39');
 for(let i=0;i<17;i++){const x=fr(rnd(i)+p)*2200-140,y=360+rnd(i,2)*360+sn(p*2+rnd(i))*30,s=.5+rnd(i,3)*.7,f=sn(p*18+rnd(i,4))*30;at(x,y,s,0,()=>{curve(0,0,-30,-25-f,-75,-f,'#3a1c3c',11);curve(0,0,30,-25-f,75,-f,'#3a1c3c',11);E(0,3,20,10,'#3a1c3c')})}}},
{n:'Trees',k:'START SMALL',h:'PLANT A TREE TODAY',ink:'#1f4a24',draw(p){sky('#d9f2ff','#fff6d8');E(230,360,80,80,'#ffd447');for(let i=0;i<4;i++){const x=fr(i/4+p)*2400-240;for(const[a,b,r]of[[0,0,45],[55,-20,60],[115,0,45]])E(x+a,360+b+i%2*70,r,r*.75,'#fff')}hill(880,40,'#b4da78',2);hill(980,25,'#8fc255',5);
 for(let i=0;i<9;i++){const u=fr(p+i*.04),gr=Math.min(1,u*3.5)*Math.min(1,(1-u)*8),s=(.6+rnd(i)*.55)*(1-(1-gr)**3),x=130+i*208;at(x,1000+(i%2)*40,s,sn(p*2+rnd(i))*.03,()=>{path('M-18 0L-10 -200L10 -200L18 0Z','#8a5a34');for(const[a,b,r,col]of[[-65,-220,75,'#3f9142'],[65,-230,72,'#4ba64c'],[0,-305,100,'#5dbb55'],[0,-215,75,'#4ba64c']])E(a,b,r,r,col);for(let j=0;j<6;j++)E((rnd(j,i)-.5)*180,-270+(rnd(j,i+2)-.5)*130,9,9,'#f2545b')})}}},
{n:'Rain',k:'SAVE WATER',h:'EVERY DROP COUNTS',ink:'#0f3f66',draw(p){sky('#cfe6f5','#eef8fb');for(let i=0;i<9;i++){const x=i*240+sn(p+rnd(i))*40;E(x,45,170,80,'#9db8cc');E(x+90,100,120,55,'#b6ccdc')}
 meadow(p,'#b9dc9a','#8cc47a');for(let i=0;i<120;i++){const u=fr(rnd(i)+p*(6+i%3)),x=rnd(i,2)*W,y=150+u*900;if(y<380||y>430)curve(x,y,x,y,x-5,y+28,'#4f9bd0aa',5)}
 for(let i=0;i<9;i++){const x=130+i*205,u=fr(rnd(i)+p*5);g.strokeStyle=`rgba(40,130,190,${1-u})`;g.lineWidth=4;g.beginPath();g.ellipse(x,1045,u*70,u*18,0,0,TAU);g.stroke()}}}
];

const _g=_out.getContext('2d');_g.setTransform(_w/1920,0,0,_w/1920,0,0);
return (_u)=>{const _t=_u*10;_g.save();S[_i].draw(_u);_g.restore();}
}