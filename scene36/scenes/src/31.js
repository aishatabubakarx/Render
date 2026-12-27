window.initialize=async function(_out,_w,_h,_i){
const PI=Math.PI,TAU=PI*2,sn=Math.sin,cs=Math.cos;
const lerp=(a,b,k)=>a+(b-a)*k,P2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
function spline(pts){return u=>{const n=pts.length-1,x=Math.min(u*n,n-1e-6),i=Math.floor(x),f=x-i,g=j=>pts[Math.max(0,Math.min(n,j))];
 const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);return[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))}}
const ell=(cx,cy,rx,ry,rot=0)=>u=>{const a=u*TAU,x=cs(a)*rx,y=sn(a)*ry;return[cx+x*cs(rot)-y*sn(rot),cy+x*sn(rot)+y*cs(rot)]};
const disc=(cx,cy,rx,ry)=>(u,v)=>[cx+cs(u*TAU)*Math.sqrt(v)*rx,cy+sn(u*TAU)*Math.sqrt(v)*ry];
const glint=(o,k)=>u=>.85+1.4*Math.pow(.5+.5*cs(u*(k||8)-o),7);
// filled limb between points, with tapering widths
function limb(L,S,pts,widths,wt,c,fill){const f=spline(pts),g=spline(widths.map(w=>[w,0]));
 const side=sd=>u=>{const a=f(Math.max(0,u-.01)),b=f(Math.min(1,u+.01)),p=f(u),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=g(u)[0]*sd;return[p[0]-(b[1]-a[1])/l*w,p[1]+(b[0]-a[0])/l*w]};
 L(wt,side(1),1.4,c);L(wt,side(-1),1.4,c);if(fill)S(wt*1.3,(u,v)=>P2(side(1)(u),side(-1)(u),v),fill,1)}
const DRAW=[
function horse(w,L,S){
 const g=w*11,by=sn(g*1)*20,pitch=sn(g+1.1)*.055;
 const R=(x,y)=>{const dx=x-930,dy=y-500;return[930+dx*cs(pitch)-dy*sn(pitch),500+by+dx*sn(pitch)+dy*cs(pitch)]};
 const P=a=>a.map(([x,y])=>R(x,y));
 const back=spline(P([[640,455],[700,420],[800,440],[920,462],[1040,430],[1110,385],[1190,300],[1270,250],[1330,250]]));
 const belly=spline(P([[640,455],[625,540],[690,600],[800,590],[930,610],[1060,600],[1160,540],[1210,440],[1290,345],[1330,335]]));
 L(10,back,glint(w*7),0);L(10,belly,glint(w*7,6),0);S(20,(u,v)=>P2(back(u),belly(u),v),(u,v)=>.1+.55*Math.pow(Math.abs(v*2-1),3),1);
 const head=spline(P([[1330,250],[1385,285],[1440,365],[1438,395],[1400,402],[1360,360],[1330,335]]));L(5,head,1.6,0);S(3,(u,v)=>P2(head(u*.5),head(1-u*.5),v),.3,1);
 L(.2,ell(...R(1362,298),8,5),.45,0);L(1.6,spline(P([[1300,255],[1302,192],[1335,247]])),1.7,0);
 // hoof paths: [hip, phase offset]
 [[[690,545],0,-1,1],[[735,540],.9,-1,.6],[[1120,545],3.0,1,1],[[1080,540],3.9,1,.6]].forEach(([hip,ph,front,br])=>{
  const a=g+ph,h=R(...hip),lift=Math.max(0,cs(a));
  const foot=[h[0]+sn(a)*(front>0?215:195)+(front>0?20:-30),h[1]+300-lift*(front>0?150:120)-by*.6];
  const mid=[(h[0]+foot[0])/2+(front>0?30+lift*75:-48-lift*30),(h[1]+foot[1])/2+(front>0?-5:8)-lift*14];
  const low=P2(mid,foot,.62);
  limb(L,S,[h,mid,low,foot],[front>0?36:44,17,10,13],4.2*br,br<1?1:0,.12*br);
  S(.9*br,disc(foot[0]+8,foot[1]+6,20,12),1.8*br,2)});
 for(let i=0;i<15;i++){const k=i/14,s=.45+k*.5,a=back(s);L(1.5,u=>[a[0]-u*(170+110*sn(i*2.3)**2)+2*u*k*20,a[1]+sn(u*7-g+i*.6)*30*u-u*30+u*u*75],u=>1.5-u,i%3?0:2)}
 for(let i=0;i<22;i++){const a=R(645+i%3*6,450+(i%5)*5);L(1.5,u=>[a[0]-u*(250+(i*53%140)),a[1]+sn(u*6-g+i*.5)*44*u+(i-9)*7*u+u*u*40],u=>1.3-u*.9,i%3?0:1)}
 for(let i=0;i<14;i++){const q=((w/TAU)*24+i*.618)%1;L(.5,u=>[1150-q*1000+u*(60+i*7),860+(i%5)*9],u=>sn(PI*u)*sn(PI*q),1)}
},
function eagle(w,L,S){
 const flap=sn(w*5),cx=960,cy=520+sn(w*5+1.3)*34;
 [-1,1].forEach(s=>{const lead=u=>[cx+s*(40+u*630),cy-20-sn(u*2.1)*(105+flap*140)-u*u*flap*140];
  const trail=u=>{const p=lead(u);return[p[0]-s*u*30,p[1]+165*(1-u*.62)+sn(u*PI*9)*-13+25]};
  L(8,lead,glint(w*8),0);L(5,trail,1,0);
  for(let row=1;row<4;row++)for(let i=0;i<22;i++){const u=(i+row*.33)/23,a=P2(lead(u),trail(u),row*.29-.27),b=P2(lead(Math.min(1,u+.03)),trail(Math.min(1,u+.03)),row*.3);L(.35,spline([a,[(a[0]+b[0])/2-s*14,(a[1]+b[1])/2+6],b]),1-row*.16,row==1?2:0)}
  S(9,(u,v)=>P2(lead(u),trail(u),v),(u,v)=>.1+.25*v,1);
  for(let i=0;i<9;i++){const k=i/8,root=P2(lead(.93-k*.1),trail(.93-k*.1),k*.7),ang=-.55+k*.95-flap*.3,len=235-k*95;
   const tip=[root[0]+s*cs(ang)*len,root[1]+sn(ang)*len];[-1,1].forEach(e=>L(1,u=>{const p=P2(root,tip,u);return[p[0],p[1]+e*sn(PI*u)*15-u*u*flap*30]},1.3,i%2?0:2))}});
 const head=spline([[cx-44,cy-20],[cx-40,cy-100],[cx,cy-130],[cx+38,cy-105],[cx+44,cy-20]]);L(3,head,1.8,2);S(2.5,disc(cx,cy-75,36,48),.7,2);
 [-1,1].forEach(s=>L(.15,ell(cx+s*18,cy-92,6,4),.45,0));L(1,spline([[cx-15,cy-74],[cx,cy-34],[cx+4,cy-25],[cx+15,cy-74]]),2.4,0);
 [-1,1].forEach(s=>L(3,spline([[cx+s*44,cy-20],[cx+s*55,cy+80],[cx+s*26,cy+175]]),1.3,0));S(3.5,disc(cx,cy+70,46,100),.25,1);
 for(let i=-4;i<=4;i++){const tip=[cx+i*38*(1+flap*.1),cy+340-i*i*5];L(1.3,spline([[cx+i*7,cy+160],[cx+i*24-14,cy+260],tip,[cx+i*24+14,cy+260],[cx+i*7,cy+160]]),1.1,i%2?0:2)}
},
function lion(w,L,S){
 const cx=960,cy=535+sn(w*3)*8,roar=Math.pow(Math.max(0,sn(w*2-1)),6);
 for(let i=0;i<120;i++){const a=i/120*TAU+(i%3)*.017,r0=175+(i%3)*40,len=130+(i%4)*52+sn(i*7.3)*30+roar*60,low=Math.max(0,sn(a));
  L(.9,u=>{const r=r0+u*len*(1+low*.25),sw=sn(u*5-w*9+i*.9)*.11*u+u*u*.28*(cs(a)>0?1:-1)*(1-Math.abs(sn(a))*.4);return[cx+cs(a+sw)*r*.96,cy+sn(a+sw)*r+u*u*low*50]},u=>(1.35-u)*glint(w*9-i*.45,3)(u),i%4==0?1:(i%7==0?2:0))}
 [-1,1].forEach(s=>{const M=pts=>spline(pts.map(([x,y])=>[cx+s*x,cy+y]));
  L(3,M([[90,-160],[140,-215],[188,-180],[165,-105]]),1.8,0);L(1.4,M([[112,-155],[142,-188],[162,-160],[152,-125]]),1,1);
  L(2.4,M([[28,-58],[75,-82],[128,-70],[150,-48]]),1,0);L(.9,M([[42,-35],[72,-50],[112,-40],[78,-28],[42,-35]]),.55,0);
  L(3,M([[28,-50],[24,30],[46,78]]),1.2,0);
  L(2.4,M([[0,118],[34,155+roar*8],[86,150],[108,112],[82,78],[40,82]]),1.4,0);
  for(let r=0;r<3;r++)for(let k=0;k<4;k++)L(.09,ell(cx+s*(42+k*17),cy+108+r*15,3,3),2,2);
  for(let k=0;k<4;k++)L(.9,M([[55+k*8,108+k*12],[160,95+k*24],[255+sn(w*6+k)*12,100+k*38]]),.8,2);
  L(2.5,M([[150,-48],[165,40],[125,120],[80,205+roar*45],[0,230+roar*55]]),1,0)});
 L(2.5,spline([[cx-46,cy+74],[cx,cy+62],[cx+46,cy+74],[cx,cy+115],[cx-46,cy+74]]),1.8,0);S(1.6,disc(cx,cy+82,30,16),1.3,1);
 L(.8,u=>[cx,cy+113+u*35],1.6,0);L(2,spline([[cx-70,cy+160],[cx,cy+178+roar*60],[cx+70,cy+160]]),1.5,0);
 S(8,disc(cx,cy,165,200),.09,1);
},
function turtle(w,L,S){
 const cx=960+sn(w*2)*40,cy=540+cs(w*3)*26,st=sn(w*5),rot=sn(w*2)*.12+.0;
 const R=(x,y)=>[cx+x*cs(rot)-y*sn(rot),cy+x*sn(rot)+y*cs(rot)];
 const E=(ex,ey,rx,ry)=>u=>R(ex+cs(u*TAU)*rx,ey+sn(u*TAU)*ry);
 // head points right
 L(10,E(0,0,285,210),glint(w*6,12),0);L(6,E(0,0,252,180),.8,0);
 for(let i=0;i<22;i++){const a=i/22*TAU;L(.3,u=>R(cs(a)*(252+u*33),sn(a)*(180+u*30)),.9,0)}
 const hex=(hx,hy,r,c)=>{for(let k=0;k<6;k++){const a=k*TAU/6,b=(k+1)*TAU/6;L(.7,u=>{const p=P2([cs(a)*r,sn(a)*r*.82],[cs(b)*r,sn(b)*r*.82],u);return R(hx+p[0],hy+p[1])},glint(w*8-hx*.02,4),c)}S(1.6,(u,v)=>E(hx,hy,r*.7*Math.sqrt(v),r*.55*Math.sqrt(v))(u),.3,c)};
 [-150,0,150].forEach(x=>hex(x,0,76,2));[-78,78].forEach(x=>[-112,112].forEach(y=>hex(x,y,58,1)));
 S(9,(u,v)=>E(0,0,250*Math.sqrt(v),178*Math.sqrt(v))(u),.1,1);
 [-1,1].forEach(s=>{const M=pts=>spline(pts.map(([x,y])=>R(x,y*s)));
  const a=M([[170,165],[250,290+st*20],[195-st*90,430],[20-st*190,510]]),b=M([[60,205],[90,300],[50-st*80,400],[20-st*190,510]]);
  L(5,a,1.5,0);L(4,b,1,0);S(5,(u,v)=>P2(a(u),b(u),v),.2,1);
  for(let i=1;i<9;i++)L(.35,u=>P2(a(i/10),b(i/10),.15+u*.6),1.3,2);
  const c=M([[-200,150],[-300,215-st*20],[-345+st*40,290]]),d=M([[-245,105],[-330,150],[-345+st*40,290]]);L(2.5,c,1.4,0);L(2,d,1,0);S(1.5,(u,v)=>P2(c(u),d(u),v),.2,1)});
 const h=spline([R(278,-52),R(355,-70),R(440,-48),R(472,0),R(440,48),R(355,70),R(278,52)]);L(5,h,1.6,0);S(3,(u,v)=>P2(h(u*.5),h(1-u*.5),v),.25,2);
 [-1,1].forEach(s=>L(.2,E(405,s*32,10,7),.45,0));L(1,u=>R(-285-u*80,0),1.3,0);
 for(let i=0;i<20;i++){const q=((w/TAU)*3+i*.618)%1,x=200+(i*397%1500),y=1000-q*900;L(.25,ell(x+sn(w*7+i)*15,y,6+i%4*3,6+i%4*3),.8*sn(PI*q),2)}
},
function octopus(w,L,S){
 const cx=960+sn(w*2)*35,cy=390+sn(w*5)*20,puff=1+.05*sn(w*5);
 const dome=spline([[cx-105,cy+95],[cx-175*puff,cy-20],[cx-135*puff,cy-170],[cx,cy-230*puff],[cx+135*puff,cy-170],[cx+175*puff,cy-20],[cx+105,cy+95]]);
 L(9,dome,glint(w*7),0);S(14,(u,v)=>P2(dome(u),[cx,cy+10],v*v),(u,v)=>.12+.3*(1-v),1);
 for(let i=0;i<40;i++){const x=cx+sn(i*12.9)*125,y=cy-95+cs(i*7.7)*95;L(.12,ell(x,y,4+i%3*3,4+i%3*3),.9+sn(w*9+i),2)}
 [-1,1].forEach(s=>{L(.8,ell(cx+s*68,cy+22,28,20),.55,0)});
 for(let i=0;i<8;i++){const q=(i-3.5)/3.5,s=q<0?-1:1,pts=[];const x0=cx+q*100,aq=Math.abs(q);
  const tent=u=>{const reach=aq*560+60,curl=Math.pow(u,2.2)*(3.6+aq)*(1);const x=x0+s*reach*sn(u*PI*.55)+sn(u*7-w*6+i*1.4)*55*u-s*sn(curl)*105*u*u;const y=cy+90+u*(490-aq*230)+cs(u*6-w*5+i)*42*u-(1-cs(curl))*65*u*u;return[x,y]};
  const nr=(u,k)=>{const a=tent(Math.max(0,u-.008)),b=tent(Math.min(1,u+.008)),p=tent(u),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,r=(40*(1-u)+3)*k;return[p[0]-(b[1]-a[1])/l*r,p[1]+(b[0]-a[0])/l*r]};
  L(2.6,u=>nr(u,1),u=>1.5-u*.6,0);L(2.6,u=>nr(u,-1),u=>1.5-u*.6,0);S(2,(u,v)=>nr(u,v*2-1),.14,1);
  for(let k=1;k<17;k++){const u=k/18,p=nr(u,s*.35),r=11*(1-u)+2;L(.2,ell(p[0],p[1],r,r),1.6,2)}}
},
function stag(w,L,S){
 const look=sn(w*2),cx=960+look*22,cy=610+sn(w*4)*5;
 const br=(pts,wt,o)=>L(wt,spline(pts),u=>1+1.6*Math.pow(.5+.5*cs(u*4+o-w*8),6),0);
 [-1,1].forEach(s=>{const M=(x,y)=>[cx+s*x+look*(cy-y)*.05,cy+y];
  const main=[M(45,-150),M(120,-255),M(255,-300),M(350,-390),M(355,-505),M(300,-555)];
  [-7,7].forEach(o=>br(main.map((p,i)=>[p[0]+o*(1-i/6),p[1]+o*.4]),3,0));
  br([M(92,-212),M(75,-300),M(100,-370)],1.8,1);br([M(175,-283),M(180,-390),M(230,-450),M(225,-505)],2.4,2);br([M(292,-328),M(415,-340),M(470,-410)],2,3);br([M(355,-440),M(430,-485),M(435,-545)],1.6,4);br([M(215,-295),M(285,-245),M(360,-260)],1.4,2);
  const ear=spline([M(70,-105),M(160,-175),M(240,-165),M(175,-100),M(85,-65)]);L(3,ear,1.3,0);L(1.2,u=>P2(M(150,-120),ear(u),.6),.7,1);
  L(4.5,spline([M(48,-150),M(92,-90),M(95,-20),M(58,55),M(45,135),M(52,190),M(0,215)]),1.5,0);
  L(.7,spline([M(38,-45),M(62,-62),M(92,-48),M(66,-35),M(38,-45)]),.55,0);
  L(4,spline([M(90,-30),M(125,90),M(135,230),M(215,330),M(300,380)]),1,0);
  for(let i=0;i<14;i++)L(.5,u=>M(8+i*8+sn(u*6-w*6+i)*6,215+u*(90+(i%3)*35)+(i%2)*14),u=>1-u*.8,i%2?0:1)});
 S(3,disc(cx,cy+160,42,30),1.3,2);S(8,(u,v)=>{const y=-150+u*360;const half=y<0?95:lerp(95,40,y/210);return[cx+(v*2-1)*half,cy+y]},.14,1);
 S(9,(u,v)=>{const y=60+u*320;const half=75+u*185;return[cx+(v*2-1)*half,cy+y+60*v*(1-v)]},(u,v)=>.14*(1-u*.7),1);
 L(2,u=>[cx,cy-130+u*230],.7,1);
 for(let i=0;i<34;i++){const q=((w/TAU)*2+i*.618)%1,x=250+(i*531%1420),y=980-q*820;L(.12,ell(x+sn(w*5+i)*30,y,3,3),2.6*sn(PI*q),2)}
},
function wolf(w,L,S){
 const howl=Math.pow(.5-.5*cs(w*2),.6),mx=1310,my=330;
 L(9,ell(mx,my,255,255),glint(w*4,14),2);S(18,disc(mx,my,250,250),(u,v)=>.1+.22*Math.pow(v,4),1);
 [[-80,-70,52],[60,30,70],[-30,110,34],[100,-100,30],[-130,50,24]].forEach(([x,y,r])=>{L(.8,ell(mx+x,my+y,r,r),.5,2);S(.7,disc(mx+x,my+y,r,r),.2,2)});
 const px=800,py=640,a=-howl*.34+.1;const H=(x,y)=>{const dx=x-px,dy=y-py;return[px+dx*cs(a)-dy*sn(a),py+dx*sn(a)+dy*cs(a)]};
 const M=p=>spline(p.map(q=>H(...q))),gape=howl*30;
 L(7,M([[740,650],[770,560],[790,500],[775,400],[835,470],[870,455],[930,400],[1010,330],[1040,322],[1045,342],[980,420]]),glint(w*6),0);
 L(4,M([[980,420],[1040,395+gape],[1055,420+gape],[975,475+gape*.5],[920,520],[900,600]]),1.6,0);
 S(1,disc(...H(1036,330),15,13),.8,0);L(.6,M([[880,455],[915,440],[940,445]]),.55,0);L(1,M([[800,440],[800,490],[840,475]]),1,1);
 const chest=spline([H(900,600),[945,730],[905,790],[915,900],[960,915]]);L(5,chest,1.4,0);
 const bk=spline([H(740,650),[620,720],[520,800],[500,890],[560,915]]);L(6,bk,1.5,0);
 S(20,(u,v)=>P2(bk(u*.85),chest(u*.8),v),(u,v)=>.1+.3*Math.pow(Math.abs(v*2-1),3),0);
 limb(L,S,[[830,760],[820,840],[835,910]],[30,18,22],3,0,.2);
 L(4,spline([[560,915],[680,890],[660,810],[600,830]]),1.2,0);L(5,spline([[520,860],[380,900+sn(w*6)*16],[300,850+sn(w*6)*34]]),1.2,0);L(3,spline([[530,905],[400,945],[300,850+sn(w*6)*34]]),.9,1);
 for(let i=0;i<40;i++){const s=i/39,p=s<.4?H(...[lerp(770,900,s/.4),lerp(560,600,s/.4)]):bk((s-.4)/.6*.8);L(.3,u=>[p[0]-u*(22+i%3*9),p[1]-u*(8+i%4*4)+sn(w*8+i)*5*u],u=>1.2-u,i%2?0:1)}
 L(7,spline([[180,960],[420,915],[700,925],[960,915],[1120,950],[1400,985],[1760,1010]]),1,0);
 for(let k=0;k<3;k++){const q=((w/TAU)*6+k/3)%1,m=H(1050,335);L(1.6,u=>{const an=-1.5+u*1.5+a;return[m[0]+cs(an)*(30+q*190),m[1]+sn(an)*(30+q*190)]},1.4*howl*sn(PI*q),2)}
},
function hummingbird(w,L,S){
 const bx=1080+sn(w*3)*30,by=500+sn(w*7)*18,beat=sn(w*40);
 const B=p=>spline(p.map(([x,y])=>[bx+x,by+y]));
 // faces left
 const top=B([[-150,-95],[-105,-150],[-35,-140],[20,-80],[110,-20],[215,85],[275,175]]),bot=B([[-150,-95],[-110,-55],[-95,20],[-30,100],[80,140],[190,165],[275,175]]);
 L(6,top,glint(w*9),0);L(6,bot,1.3,0);S(14,(u,v)=>P2(top(u),bot(u),v),(u,v)=>.3+.7*Math.pow(1-v,3),0);
 S(3,(u,v)=>P2(top(.06+u*.2),bot(.1+u*.34),.45+v*.55),1.3,1);
 L(3,B([[-150,-95],[-280,-78],[-400,-50]]),1.9,2);L(.2,ell(bx-105,by-105,9,8),.45,0);
 [[-.0,1,0],[.22,.5,1]].forEach(([off,bright,c])=>{const an=-1.7+(beat*.75)+off,len=390;for(let i=0;i<9;i++){const k=i/8,root=[bx-20+k*55,by-55+k*30],aa=an+k*.75,l=len*(1-k*.4),tip=[root[0]+cs(aa)*l*.8+60,root[1]+sn(aa)*l];
   L(1.6,spline([root,[root[0]+cs(aa-.25)*l*.55,root[1]+sn(aa-.25)*l*.55],tip]),u=>bright*(1.4-u*.5),c)}
  S(5,(u,v)=>{const aa=an+v*.75,l=len*(1-v*.4)*u;return[bx-20+v*55+cs(aa)*l*.85+50*u,by-55+v*30+sn(aa)*l]},.16*bright,2)});
 for(let i=-3;i<=3;i++){const tip=[bx+420+Math.abs(i)*12,by+260+i*48+sn(w*9)*14];L(1.5,B([[220,140],[tip[0]-bx-80,tip[1]-by-35],[tip[0]-bx,tip[1]-by]]),1.3,i%2?1:0)}
 const fx=520,fy=500;for(let i=0;i<7;i++){const an=i*TAU/7+.3+sn(w*2)*.06,tip=[fx+cs(an)*(175)*.72,fy+sn(an)*175];
  const e=s=>spline([[fx,fy],[fx+cs(an+s*.45)*105*.75,fy+sn(an+s*.45)*105],tip]);L(1.7,e(1),1.3,1);L(1.7,e(-1),1.3,1);S(1.6,(u,v)=>P2(e(1)(u),e(-1)(u),v),(u,v)=>.5-.3*u,1)}
 S(2.5,disc(fx,fy,28,36),1.6,0);L(5,spline([[fx,fy+40],[fx-55,fy+240],[fx-20,fy+420],[fx-60,fy+560]]),.8,2);
 [1,-1].forEach(s=>{const y=fy+(s>0?300:400),x=fx-30;const e=d=>spline([[x,y],[x+s*110,y-70*d],[x+s*230,y-30]]);L(1.4,e(1),.8,2);L(1.4,e(-.4),.8,2)});
},
function owl(w,L,S){
 const cx=960,cy=505+sn(w*3)*8,tilt=sn(w*2)*.13;const q=(w/TAU*5)%1,blink=1-Math.exp(-Math.pow((q-.5)*22,2))*.93;
 const H=(x,y)=>[cx+x*cs(tilt)-(y+110)*sn(tilt),cy-110+x*sn(tilt)+(y+110)*cs(tilt)];
 [-1,1].forEach(s=>{const M=p=>spline(p.map(([x,y])=>H(s*x,y))),E=(ex,ey,rx,ry)=>u=>H(s*ex+cs(u*TAU)*rx,ey+sn(u*TAU)*ry);
  L(5,M([[0,-290],[90,-305],[165,-345],[245,-420],[238,-300],[250,-180],[225,-70],[160,0],[70,20],[0,5]]),glint(w*6),0);
  L(4,M([[0,-215],[55,-265],[150,-260],[215,-190],[205,-90],[140,-30],[60,-25],[0,-70]]),1.2,2);
  L(3,E(100,-150,72,72*blink),.8,0);
  for(let i=0;i<30;i++){const a=i/30*TAU;L(.14,u=>H(s*100+cs(a)*(42+u*27),-150+sn(a)*(42+u*27)*blink),.35,1)}
  L(.6,E(100,-150,26,26*blink),.55,0);
  L(2.5,M([[15,-215],[90,-262],[190,-300]]),1.6,0);
  const wing=p=>spline(p.map(([x,y])=>[cx+s*x,cy+y]));
  L(5,wing([[185,-10],[285,90],[290,240],[220,350],[130,390]]),1.4,0);L(3,wing([[180,20],[190,160],[175,280],[130,390]]),1,0);
  for(let r=0;r<6;r++)L(.9,wing([[190,50+r*48],[232,85+r*48],[272-r*9,62+r*48]]),1,r%2?0:2);
  for(let c=-1;c<=1;c++)L(.5,wing([[70,375],[70+c*24,400],[70+c*34,428]]),1.6,0)});
 const beak=spline([H(-30,-118),H(0,-130),H(30,-118),H(0,-55),H(-30,-118)]);L(1.6,beak,2.4,0);S(.8,(u,v)=>P2(beak(u*.5),beak(1-u*.5),v),1.2,0);
 for(let r=0;r<6;r++){const n=6-Math.abs(r-2)*.6|0;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*48+(r%2)*8,y=60+r*46;L(.35,spline([[cx+x-20,cy+y],[cx+x,cy+y+22],[cx+x+20,cy+y]]),1,2)}}
 S(14,disc(cx,cy+170,200,230),.1,1);
 L(7,spline([[470,945],[700,925],[960,940],[1230,920],[1470,935]]),1,1);L(2.5,spline([[1280,922],[1350,870],[1440,845]]),.9,1);
 L(5,ell(1350,240,120,120),.6,2);
},
function cranes(w,L,S){
 [[-1,640,520,0,1],[1,1290,480,1.6,.95]].forEach(([s,x,y,ph,sc])=>{const f=sn(w*5+ph),by=y+sn(w*5+ph+1)*40,bx=x+sn(w*2)*40*-s;
  // s: side of canvas; each crane faces the other
  const d=-s;const P=(px,py)=>[bx+d*px*sc,by+py*sc],M=p=>spline(p.map(q=>P(...q)));
  const up=M([[-110,0],[0,-45],[95,-40],[135,-110],[150,-190],[185,-225],[222,-215]]),dn=M([[-110,0],[-20,60],[95,45],[170,-40],[180,-150],[195,-185],[222,-195]]);
  L(5,up,1.6,0);L(5,dn,1.3,0);S(7,(u,v)=>P2(up(u),dn(u),v),.3,0);
  L(1.6,M([[222,-215],[300,-190],[360,-165]]),1.8,2);L(1,M([[222,-195],[360,-165]]),1.4,2);
  S(.8,disc(...P(195,-222),18*sc,11*sc),2.4,1);L(.12,ell(...P(208,-205),5,5),.45,0);
  [[0,1,0],[1,.6,2]].forEach(([far,b,c])=>{const k=far?-.6:1;const tipY=-90-f*300;
   const lead=M([[20+far*40,-30],[-40*k,tipY*.62-70],[-190*k-60,tipY-60]]);L(3.5,lead,1.6*b,c);
   for(let i=0;i<12;i++){const u=1-i/13,a=lead(u),l=(120+u*150)*sc;const e=[a[0]-d*(l*.75+40),a[1]+l*(.25+.5*(1-u))+f*40*u];
    L(1.1,spline([a,[(a[0]+e[0])/2,(a[1]+e[1])/2-18],e]),v=>b*(1.3-v*.3)*(i<4&&v>.65?1.7:1),c)}
   S(3,(u,v)=>{const a=lead(u);return[a[0]-d*v*(70+u*100),a[1]+v*(90*(1-u*.4))]},.14*b,c)});
  for(let i=-2;i<=2;i++)L(1.4,M([[-105,8],[-190,30+i*16],[-280-Math.abs(i)*-20,55+i*34+f*20]]),1.2,i%2?2:0);
  [0,1].forEach(j=>L(1.5,M([[-10+j*25,45],[-120+j*25,115+j*8],[-260+j*25,160+j*16+f*15]]),1,2))});
 L(14,ell(960,540,430,430),1.5,1);
 for(let i=0;i<7;i++){const y=900+i*i*3;L(1.4,u=>[960+(u-.5)*(500+i*190),y+sn(u*17+w*6+i)*4],u=>.7*sn(PI*u),1)}
}
];
function u0(j){return j*.35}
function B_(bend,f1,f2){return(u,v)=>bend(P2(f1(u),f2(u),v))}
const NX=4096,NT=128;
function bake(fn){
 const data=new Float32Array(NX*NT*4);let slots;
 for(let j=0;j<NT;j++){const items=[];fn(j/NT*TAU,(wt,f,b,c)=>items.push([wt,f,b,c,0]),(wt,f,b,c)=>items.push([wt,f,b,c,1]));
  if(!slots){const tot=items.reduce((a,i)=>a+i[0],0);let acc=0,prev=0;slots=items.map(i=>{acc+=i[0];const e=Math.round(acc/tot*NX),n=e-prev;prev=e;return n})}
  let k=0;items.forEach(([wt,f,b,c,surf],m)=>{const n=slots[m];for(let i=0;i<n;i++,k++){
    const u=surf?(i*.7548776662+.5)%1:(i+.5)/n,v=surf?(i*.5698402909+.5)%1:0;const p=surf?f(u,v):f(u);
    const o=(j*NX+k)*4;data[o]=p[0];data[o+1]=p[1];data[o+2]=typeof b=='function'?b(u,v):b;data[o+3]=c+(surf?.5:0)}})}
 return data;
}
const FILMS=[
{n:"Gold Gallop",u:"Speed, sport and ambition",m:0,c:[[1, 0.78, 0.28], [1, 0.44, 0.06], [1, 0.96, 0.78]],dx:-60,g:10,sw:8},
{n:"Sky Sovereign",u:"Leadership, freedom and victory",m:1,c:[[1, 0.76, 0.26], [0.9, 0.4, 0.05], [0.96, 0.96, 1]],dx:6,g:18,sw:10},
{n:"Lion Heart",u:"Courage, finance and strength",m:2,c:[[1, 0.72, 0.2], [1, 0.34, 0.03], [1, 0.95, 0.72]],dx:6,g:12,sw:10},
{n:"Deep Voyager",u:"Ocean conservation and travel",m:3,c:[[0.3, 1, 0.78], [0.06, 0.55, 0.72], [0.8, 1, 0.92]],dx:-34,g:-8,sw:6},
{n:"Ink Dancer",u:"Creative studios and music",m:4,c:[[1, 0.4, 0.64], [0.56, 0.16, 1], [1, 0.82, 0.9]],dx:6,g:-6,sw:12},
{n:"Forest Crown",u:"Heritage, winter and wild places",m:5,c:[[1, 0.8, 0.34], [0.82, 0.44, 0.1], [1, 0.97, 0.8]],dx:6,g:14,sw:10},
{n:"Moon Call",u:"Mystery, night and storytelling",m:6,c:[[0.56, 0.78, 1], [0.22, 0.38, 1], [0.94, 0.96, 1]],dx:6,g:10,sw:8},
{n:"Jewel Wings",u:"Spring, beauty and nature",m:7,c:[[0.14, 1, 0.66], [1, 0.24, 0.52], [1, 0.86, 0.4]],dx:30,g:14,sw:8},
{n:"Night Watcher",u:"Education, wisdom and books",m:8,c:[[1, 0.78, 0.34], [0.62, 0.38, 0.9], [0.92, 0.94, 1]],dx:6,g:12,sw:8},
{n:"Crane Dance",u:"Longevity, weddings and Japanese themes",m:9,c:[[0.95, 0.96, 1], [1, 0.26, 0.16], [1, 0.8, 0.4]],dx:6,g:10,sw:8}
];
const COMMON=`#version 300 es
precision highp float;precision highp int;`;
const PVS=COMMON+`
uniform float gain,t,T,px,dx,g,sw;uniform int cls,seedF;uniform vec2 life;uniform vec3 c0,c1,c2;
out vec3 col;out float soft,star;
const float TAU=6.2831853;
uint h(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
float R(uint k){return float(h(uint(gl_VertexID)*31u+uint(cls)*7919u+uint(seedF)*104729u+k*2654435761u))/4294967295.;}
vec2 gauss(uint k){float r=sqrt(-2.*log(max(R(k),1e-5))),a=TAU*R(k+1u);return r*vec2(cos(a),sin(a));}
uniform sampler2D shp;
void emit(float u,float ts,out vec2 p,out vec2 d,out float b,out float ci){
 int x=int(min(u*4096.,4095.));float q=fract(ts/T)*128.;int k=int(q);
 vec4 A=texelFetch(shp,ivec2(x,k%128),0),B=texelFetch(shp,ivec2(x,(k+1)%128),0);
 p=mix(A.xy,B.xy,fract(q));b=mix(A.z,B.z,fract(q));ci=A.w;d=normalize(p-vec2(960,540)+.001);
}
void main(){
 float u=R(1u),z=R(2u)*2.-1.,a=0.,al=1.,size,bright;vec2 p,d;float b;col=vec3(0);soft=0.;star=0.;
 float ci=0.;
 if(cls==0){
  emit(u,t,p,d,b,ci);bool fill=fract(ci)>.25;
  p+=gauss(4u)*(fill?3.2:(R(6u)<.85?1.5:6.));
  float k=floor(2.+R(7u)*14.);float tw=pow(.5+.5*sin(TAU*(k*t/T*2.+R(8u))),3.);
  size=1.7+pow(R(9u),5.)*(fill?6.5:5.);bright=b*(.34+1.25*tw)*.78;
 }else{
  float n=floor(mix(life.x,life.y+1.,R(3u)));
  float ph=t/T*n+R(4u);float f=fract(ph);float L=T/n;a=f*L;
  uint gen=uint(mod(floor(ph),n));
  u=float(h(uint(gl_VertexID)+gen*977u+uint(cls)*131u+uint(seedF)))/4294967295.;
  emit(u,t-a,p,d,b,ci);b=min(b,1.6);
  vec2 j=gauss(10u);
  p+=d*7.*a+vec2(dx,0)*a*(.4+R(12u))+j*7.*sqrt(a)+gauss(20u)*4.;
  p.y+=.35*g*a*a*(.6+.8*R(13u));
  p.x+=sw*sin(a*(1.+2.*R(14u))+R(15u)*TAU)*min(a,1.6);
  float k=floor(1.+R(16u)*4.)*n;float tw=pow(.5+.5*sin(TAU*(k*f+R(17u))),4.);
  al=smoothstep(0.,.05,f)*pow(1.-f,1.5);
  if(cls==1){size=1.4+pow(R(18u),3.)*3.6;bright=b*(.15+.9*tw)*.5;}
  else if(cls==2){size=4.+pow(R(18u),3.)*6.;bright=b*(.04+2.2*pow(tw,3.))*.6;}
  else if(cls==3){size=20.+R(18u)*R(19u)*60.;soft=1.;bright=.035;p+=gauss(22u)*130.;}
  else{size=34.+R(18u)*46.;star=1.;float pk=pow(.5+.5*sin(TAU*(2.*n*f+R(23u))),22.);bright=pk*2.4;al=smoothstep(0.,.05,f)*(1.-f);}
 }
 int m=int(floor(ci));vec3 c=m==0?c0:(m==1?c1:c2);if(R(30u)<.08)c=mix(c,vec3(1),.5);
 if(cls==4)c=mix(c2,vec3(1),.35);
 float blur=abs(z);
 if(cls<3&&blur>.82){size*=2.6;soft=1.;bright*=.3;}
 col=gain*c*bright*al*(.75+.25*z);
 gl_Position=vec4(p.x/960.-1.,1.-p.y/540.,0,1);
 float s=size*px;if(s<1.5){col*=s*s/2.25;s=1.5;}
 gl_PointSize=s;
}`;
const PFS=COMMON+`
in vec3 col;in float soft,star;out vec4 o;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a;
 if(star>.5){a=exp(-r*r*90.)*1.4+exp(-abs(q.y)*38.)*exp(-abs(q.x)*4.2)+exp(-abs(q.x)*38.)*exp(-abs(q.y)*4.2)+exp(-r*5.)*.12;a*=smoothstep(1.,.6,r);}
 else if(soft>.5){a=smoothstep(1.,.72,r)*(.7+.5*smoothstep(.35,.85,r));}
 else{a=exp(-r*r*4.5)*smoothstep(1.,.8,r)*1.5;}
 o=vec4(col*a,1);}`;
const QVS=COMMON+`out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const DOWN=COMMON+`in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 tx;
void main(){vec3 c=texture(s,v).rgb*.25;for(int i=0;i<4;i++){vec2 d=vec2(i%2*2-1,i/2*2-1);c+=texture(s,v+d*tx).rgb*.1875;}o=vec4(c,1);}`;
const FIN=COMMON+`in vec2 v;out vec4 o;uniform sampler2D s,b1,b2,b3,b4,b5;
void main(){vec3 c=texture(s,v).rgb*1.15+texture(b1,v).rgb*.55+texture(b2,v).rgb*.5+texture(b3,v).rgb*.42+texture(b4,v).rgb*.3+texture(b5,v).rgb*.2;
 c=1.-exp(-c*1.25);c=max(c-.006,0.)/.994;
 float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 o=vec4(c+(n-.5)/255.*step(.004,max(c.r,max(c.g,c.b))),1);}`;

function Engine(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))throw new Error('This browser does not support WebGL2 float rendering. Try a current Chrome or Edge.');
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};return{p,u:n=>n in u?u[n]:(u[n]=gl.getUniformLocation(p,n))}};
 const P=prog(PVS,PFS),D=prog(QVS,DOWN),F=prog(QVS,FIN);
 let W=0,H=0,rt=[];
 function size(w,h){if(w===W&&h===H)return;W=canvas.width=w;H=canvas.height=h;rt.forEach(r=>{gl.deleteTexture(r.t);gl.deleteFramebuffer(r.f)});rt=[];
  for(let i=0;i<6;i++){const rw=Math.max(2,w>>i),rh=Math.max(2,h>>i),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,rw,rh);
   for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
   const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);rt.push({t,f,w:rw,h:rh})}}
 const COUNT=[17000,6000,900,40,24];
 const tex=gl.createTexture(),cache={};let loaded=-1;
 function shape(i){if(loaded===i)return;const data=cache[i]||(cache[i]=bake(DRAW[FILMS[i].m]));loaded=i;gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,4096,128,0,gl.RGBA,gl.FLOAT,data);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.activeTexture(gl.TEXTURE0)}
 function draw(i,t,T){const d=FILMS[i];shape(i);
  gl.bindFramebuffer(gl.FRAMEBUFFER,rt[0].f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(P.p);
  // cycles per loop scale with length, so speed stays the same and the loop stays seamless
  const k=T/20;
  gl.uniform1f(P.u('t'),t);gl.uniform1f(P.u('T'),T);gl.uniform1f(P.u('px'),H/1080);
  for(const n of['dx','g','sw'])gl.uniform1f(P.u(n),d[n]);
  gl.uniform1f(P.u('gain'),1);gl.uniform1i(P.u('shp'),7);gl.uniform1i(P.u('seedF'),i+1);
  gl.uniform2f(P.u('life'),Math.max(1,Math.round(4*k)),Math.max(1,Math.round(8*k)));
  d.c.forEach((c,j)=>gl.uniform3fv(P.u('c'+j),c));
  COUNT.forEach((n,c)=>{gl.uniform1i(P.u('cls'),c);gl.drawArrays(gl.POINTS,0,n)});
  gl.disable(gl.BLEND);gl.useProgram(D.p);gl.uniform1i(D.u('s'),0);gl.activeTexture(gl.TEXTURE0);
  for(let l=1;l<6;l++){gl.bindFramebuffer(gl.FRAMEBUFFER,rt[l].f);gl.viewport(0,0,rt[l].w,rt[l].h);gl.bindTexture(gl.TEXTURE_2D,rt[l-1].t);gl.uniform2f(D.u('tx'),1/rt[l-1].w,1/rt[l-1].h);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(F.p);
  ['s','b1','b2','b3','b4','b5'].forEach((n,l)=>{gl.activeTexture(gl.TEXTURE0+l);gl.bindTexture(gl.TEXTURE_2D,rt[l].t);gl.uniform1i(F.u(n),l)});
  gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0);
 }
 return{size,draw,gl};
}
const NUM=[45,48,50];FILMS.splice(0,FILMS.length,...NUM.map(n=>FILMS[n-41]));

const _en=Engine(_out);_en.size(_w,_h);
return (_u)=>{const _t=_u*20;_en.draw(_i,_t,20);}
}