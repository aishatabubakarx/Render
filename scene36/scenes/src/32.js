window.initialize=async function(_out,_w,_h,_i){
const PI=Math.PI,TAU=PI*2,sn=Math.sin,cs=Math.cos;
const lerp=(a,b,k)=>a+(b-a)*k,P2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
function spline(pts){return u=>{const n=pts.length-1,x=Math.min(u*n,n-1e-6),i=Math.floor(x),f=x-i,g=j=>pts[Math.max(0,Math.min(n,j))];
 const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);return[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))}}
const ell=(cx,cy,rx,ry,rot=0)=>u=>{const a=u*TAU,x=cs(a)*rx,y=sn(a)*ry;return[cx+x*cs(rot)-y*sn(rot),cy+x*sn(rot)+y*cs(rot)]};
// L(weight,fn(u),brightness,colour)  S(weight,fn(u,v),brightness,colour)
const DRAW=[
function dragon(w,L,S){
 const spine=s=>[1470-s*1290,540+sn(s*8.5-w*4)*175*(.18+s*.82)-sn(-w*4)*30];
 const nrm=s=>{const a=spine(s-.004),b=spine(s+.004),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[dy/l,-dx/l]};
 const rad=s=>66*Math.pow(1-s,.55)*(.75+.25*Math.min(1,s*9))+5;
 const at=(s,k)=>{const p=spine(s),n=nrm(s),r=rad(s)*k;return[p[0]+n[0]*r,p[1]+n[1]*r]}; // k>0 is the back side
 const shine=u=>.8+1.3*Math.pow(.5+.5*cs(u*TAU*2-w*7),6);
 L(9,u=>at(u,1),shine,0);L(9,u=>at(u,-1),shine,0);
 S(20,(u,v)=>{const row=Math.floor(v*5),s=(Math.floor(u*46)+(row%2)*.5+.5*sn((u*46%1)*PI)*.7)/46;return at(Math.min(s,1),-.8+1.6*(row+(u*46%1))/5)},.5,1);
 S(7,(u,v)=>{const k=Math.floor(u*38),f=u*38%1,s=.04+k/38*.9;const q=at(s+f*.022,1+(1-f)*.95*(v<.5?1:v*v));return q},1.1,1);
 [[.2,1],[.29,-1],[.6,1],[.69,-1]].forEach(([s,side],i)=>{const h=at(s,-.5),sw=sn(w*8+i*1.7)*34;const k=[h[0]-60+sw,h[1]+95],f=[k[0]+70+sw*.5,k[1]+52];
  L(2.2,spline([h,k,f]),1.2,0);L(1,spline([[h[0]+40,h[1]],[k[0]+28,k[1]-8],f]),.7,1);
  for(let c=-1;c<=1;c++)L(.6,spline([f,[f[0]+38,f[1]+c*24+4],[f[0]+52,f[1]+c*34+28]]),1.6,2)});
 const h=spine(0),H=(x,y)=>[h[0]+x,h[1]+y],jaw=12+10*sn(w*6);
 L(5,spline([H(-10,-66),H(55,-92),H(105,-58),H(175,-54),H(232,-30),H(222,-4),H(150,-2),H(70,6),H(10,0)]),1.6,0);
 L(3.5,spline([H(10,0),H(80,30+jaw*.4),H(160,36+jaw),H(196,28+jaw),H(150,66+jaw),H(60,70),H(-15,62)]),1.4,0);
 for(let i=0;i<6;i++){L(.25,u=>H(90+i*24-u*6,-2+u*(22-i)),1.8,2);L(.2,u=>H(92+i*18,30+jaw*(.3+i*.12)-u*16),1.6,2)}
 L(.35,ell(h[0]+92,h[1]-45,15,9),.55,0);L(1.2,spline([H(62,-70),H(96,-72),H(128,-55)]),1.5,0);
 [0,1].forEach(j=>{const o=j*34;L(3,spline([H(45-o,-80),H(-20-o,-150-o*.5),H(-105-o,-176-o*.6),H(-180-o,-160-o*.8)]),1.7-j*.6,2);L(1,spline([H(-30-o,-153),H(-55-o,-215),H(-100-o,-236)]),1.3-j*.5,2);
  L(2.6,u=>H(215-u*(330+j*60),-22+j*30+u*u*(j?150:-170)+sn(u*9-w*8+j*2)*32*u),1.3-u0(j),0)});
 for(let m=0;m<9;m++)L(1.3,u=>H(10-u*(120+m*9)-m*3,-62+m*17+sn(u*7-w*9+m)*22*u+(m-4)*16*u),.95,m%2?1:0);
 const px=1800+sn(w*3)*25,py=h[1]-40+cs(w*4)*30;
 S(3.5,(u,v)=>[px+cs(u*TAU)*Math.sqrt(v)*34,py+sn(u*TAU)*Math.sqrt(v)*34],.9,2);L(1.5,ell(px,py,52,52),1.2,1);
 for(let f=0;f<5;f++)L(.8,u=>{const a=f*TAU/5+w*5+u*1.3;return[px+cs(a)*(50+u*75),py+sn(a)*(50+u*75)]},1.1,1);
},
function koi(w,L,S){
 [0,1].forEach(k=>{const R=250,a0=w+k*PI;
  const body=(s,off)=>{const a=a0-s*2.05,wig=sn(s*5-w*9+k*2)*40*s*s;const half=(s<.72?86*Math.pow(sn(PI*Math.min(1,s*.95+.07)),.8)*(1-s*.45):Math.max(9,86*.3*(1-(s-.72)*2.2)));
   const r=R+wig+off*half;return[960+cs(a)*r*1.22,540+sn(a)*r]};
  const c=k?0:1,b=(u)=>1+1.1*Math.pow(.5+.5*cs(u*9-w*8),6);
  L(6,u=>body(u*.82,1),b,c);L(6,u=>body(u*.82,-1),b,c);
  S(12,(u,v)=>{const col=Math.floor(u*22),row=Math.floor(v*6);return body(.14+(col+(row%2)*.5+sn((v*6%1)*PI)*.55)/22*.66,-.86+1.72*(v))},.6,c);
  S(5,(u,v)=>{const cen=[[.2,.2],[.42,-.3],[.62,.15]][Math.floor(u*3)],q=u*3%1*TAU,r=Math.sqrt(v);return body(cen[0]+cs(q)*r*.08,cen[1]+sn(q)*r*.55)},1.2,k?2:1);
  for(let i=0;i<11;i++){const d=(i-5)/5;L(1.1,u=>{const p=body(.8,d*.5),a=a0-.8*2.05-u*(.5+.1*(1-Math.abs(d))),r=R+sn(.8*5-w*9+k*2)*26+d*u*150+sn(u*5-w*10+k*2+d)*34*u;return u<.02?p:[960+cs(a)*r*1.22,540+sn(a)*r]},u=>1.3-u*.8,c)}
  [-1,1].forEach(sd=>{for(let i=0;i<6;i++)L(.6,u=>{const p=body(.26+i*.012,sd*.95),q=body(.26+i*.035+u*.2,sd*(1+u*(1.25-i*.1)+.18*sn(w*9+i*.4+k)*u));return P2(p,q,Math.min(1,u*1.2))},u=>1-u*.6,c)});
  [-1,1].forEach(sd=>{const e=body(.085,sd*.6);L(.2,ell(e[0],e[1],8,8),.45,c);
   L(.8,u=>body(.02-u*.09,sd*(.35+u*u*1.1)),1.2,c)});
  L(.8,u=>body(.02+.025*Math.abs(2*u-1),(2*u-1)*.62),1.6,c)});
 for(let i=0;i<3;i++){const q=((w/TAU)*4+i/3)%1;L(2.5,ell(960,540,520+q*330,(520+q*330)*.55),.5*sn(PI*q),2)}
},
function butterfly(w,L,S){
 const open=.62+.38*cs(w*7),cx=960+sn(w*2)*60,cy=545+sn(w*7+1)*22+cs(w*3)*18;
 const fore=spline([[12,-40],[90,-190],[250,-345],[455,-400],[520,-330],[470,-190],[340,-60],[180,-12],[14,0]]);
 const hind=spline([[14,8],[170,14],[320,75],[365,190],[300,300],[205,330],[190,390],[150,330],[60,230],[10,50]]);
 [-1,1].forEach(sd=>{const M=p=>[cx+sd*p[0]*open,cy+p[1]+(1-open)*-p[0]*.22];
  [[fore,[12,-30],0],[hind,[14,20],1]].forEach(([f,root,h])=>{
   L(9,u=>M(f(u)),u=>1.1+1.2*Math.pow(.5+.5*cs(u*TAU*2-w*9),6),0);
   L(4,u=>M(P2(root,f(u),.88)),.75,2);
   for(let i=1;i<10;i++){const e=f(.08+i*.088),m=P2(root,e,.55);L(1.1,u=>M(spline([root,[m[0],m[1]+(h?22:-26)],P2(root,e,.93)])(u)),.75,0)}
   S(15,(u,v)=>M(P2(root,f(u),Math.sqrt(v))),(u,v)=>.14+.55*Math.pow(v,3)+.2*sn(u*38)*sn(v*19),1);
   S(2.4,(u,v)=>{const k=Math.floor(u*9),c=P2(root,f(.14+k*.08),.79),q=u*9%1*TAU,r=Math.sqrt(v)*(h?15:13);return M([c[0]+cs(q)*r,c[1]+sn(q)*r])},1.5,2)})});
 S(4,(u,v)=>[cx+cs(u*TAU)*Math.sqrt(v)*13,cy+35+sn(u*TAU)*Math.sqrt(v)*130],1.1,0);L(1,ell(cx,cy-112,19,19),2,2);
 [-1,1].forEach(sd=>{L(2,spline([[cx+sd*8,cy-125],[cx+sd*45,cy-230],[cx+sd*100,cy-290]]),1.2,2);L(.5,ell(cx+sd*104,cy-295,9,9),2.6,2)});
},
function jellyfish(w,L,S){
 const one=(ox,oy,sc,ph,wt)=>{const p=sn(w*6+ph),W=(285-42*p)*sc,H=(235+34*p)*sc,cx=ox+sn(w*2+ph)*45*sc,cy=oy-cs(w*6+ph-.8)*26*sc;
  const dome=(a,k)=>{const x=cs(a),y=sn(a);return[cx+x*W*k*(1-.05*y),cy-y*H*k]};
  L(9*wt,u=>dome(u*PI,1),u=>1.3+sn(u*PI),0);L(5*wt,u=>dome(u*PI,.9),.55,2);
  L(6*wt,u=>[cx-W+2*W*u,cy+Math.abs(sn(u*PI*13))*24*sc*(1+.4*p)],1.6,0);
  for(let i=0;i<11;i++){const q=(i-5)/5.6;L(1*wt,u=>[cx+q*W*cs(u*PI/2)*1.02+0,cy-sn(u*PI/2)*H*.98*Math.sqrt(Math.max(0,1-q*q*.15))],.5,1)}
  S(14*wt,(u,v)=>dome(u*PI,Math.sqrt(v)*.98),(u,v)=>.1+.35*v*v*v,1);
  for(let i=0;i<4;i++){const a=(i+.5)/4*TAU;L(1.4*wt,u=>{const q=u*TAU;return[cx+cs(a)*64*sc+cs(q)*34*sc,cy-H*.52+sn(a)*26*sc+sn(q)*22*sc]},1.3,2)}
  for(let i=0;i<4;i++){const x0=(i-1.5)*52*sc;[-1,1].forEach(e=>L(2.6*wt,u=>{const y=u*(330+i%2*70)*sc,sw=sn(u*6-w*6-ph+i)*48*sc*u;return[cx+x0*(1-u*.4)+sw+e*(18+13*sn(u*44+i-w*12))*sc*(1-u),cy+y]},u=>1.2-u*.7,2))}
  for(let i=0;i<16;i++){const q=(i/15)*2-1;L(1.5*wt,u=>[cx+q*W*(.96-.28*u)+sn(u*8-w*6-ph+i*.9)*(20+38*u)*sc,cy+u*(400+120*sn(i*2.7))*sc],u=>1-u*.75,i%3?0:1)}};
 one(900,385,1,0,1);one(1510,610,.42,2.2,.3);one(380,700,.3,4,.22);
},
function whale(w,L,S){
 const bend=([x,y])=>{const k=Math.max(0,(1250-x)/900);return[x+sn(w*2)*35,y+sn(w*3-k*2.4)*105*k*k+cs(w*3)*18]};
 const B=f=>u=>bend(f(u));
 const top=spline([[1610,585],[1560,520],[1430,455],[1240,420],[1010,420],[780,455],[590,505],[455,520],[385,515]]);
 const mouth=spline([[1610,585],[1520,610],[1400,628],[1280,612],[1215,575]]);
 const bot=spline([[1610,595],[1540,672],[1390,728],[1190,745],[990,718],[790,650],[610,575],[470,548],[385,540]]);
 const gl=u=>1+1.2*Math.pow(.5+.5*cs(u*8+w*7),7);
 L(12,B(top),gl,0);L(10,B(bot),gl,0);L(4,B(mouth),1.4,2);
 for(let i=1;i<8;i++){const k=i/8;L(2.4,B(u=>{const x=u*(.62-i*.02);return P2(mouth(Math.min(1,x*1.7)),bot(x),.25+k*.72)}),.6,1)}
 S(24,(u,v)=>bend(P2(top(u),bot(u),Math.pow(v,.9))),(u,v)=>.2+.6*Math.pow(1-v,4)+.18*Math.pow(v,5),1);
 L(.35,u=>bend(ell(1345,590,11,7)(u)),.55,0);
 for(let i=0;i<34;i++){const a=top(.01+(i*.618%1)*.13);L(.12,u=>bend([a[0]+cs(u*TAU)*5,a[1]+22+(i%3)*12+sn(u*TAU)*5]),1.8,2)}
 const fl=sn(w*3+1)*55;
 const f1=spline([[1190,655],[1095,760],[940,850+fl],[790,872+fl*1.3]]),f2=spline([[1090,668],[990,760],[890,815+fl],[790,872+fl*1.3]]);
 L(5,B(f1),1.5,0);L(5,B(u=>{const p=f2(u);return[p[0],p[1]+Math.abs(sn(u*PI*7))*13]}),1.2,0);S(5,B_(bend,f1,f2),.25,1);
 L(2,B(spline([[760,458],[715,412],[668,452],[630,492]])),1.4,0);
 const fk=sn(w*3-2.4)*.5,T0=[388,527];const F=(pts)=>{const f=spline(pts.map(([x,y])=>[T0[0]+x,T0[1]+y*(1+fk*.3)+x*fk*.35]));return f};
 [-1,1].forEach(sd=>{const a=F([[0,sd*10],[-70,sd*55],[-150,sd*130],[-235,sd*175]]),b=F([[-235,sd*175],[-190,sd*95],[-165,sd*38],[-122,0]]);
  L(4.5,B(a),1.7,0);L(4,B(b),1.3,0);S(4,(u,v)=>bend(P2(a(u),b(1-u),v)),.28,1)});
 const sp=((w/TAU)*3)%1,A=Math.pow(sn(PI*Math.min(1,sp*1.8)),2)*(sp<.55?1:0);
 S(5,(u,v)=>{const s=u*2-1;return bend([1372+s*v*125+(s*s)*20,428-sn(v*PI*.62)*230*(.6+sp)*(1-.25*s*s)])},(u,v)=>A*(1.5-v),2);
},
function peacock(w,L,S){
 const spread=.86+.14*sn(w*2),cx=960,cy=760;
 for(let ring=0;ring<2;ring++){const n=ring?14:17;for(let i=0;i<n;i++){const q=i/(n-1)*2-1,a=-PI/2+q*1.82*spread+sn(w*6+i*.7)*.014;
   const len=(ring?455:670)*(1-.13*q*q),dx=cs(a),dy=sn(a)*.93,nx=-sn(a),ny=cs(a)*.93;
   const at=(r,o)=>[cx+dx*r+nx*o,cy+dy*r+ny*o+(r/len)*(r/len)*q*q*45];
   L(1.5,u=>at(70+u*(len-80),sn(u*3+i)*5),.55,0);
   S(1.6,(u,v)=>{const r=(.3+u*.66)*len,sd=v<.5?-1:1,k=Math.abs(v-.5)*2;return at(r+k*46,sd*k*(16+u*22))},.3,0);
   const pulse=1+1.6*Math.pow(.5+.5*cs(w*6-Math.abs(q)*5+ring*2),5);
   const E=(rr,ro)=>u=>{const t=u*TAU;return at(len+cs(t)*rr,sn(t)*ro*(1-.18*cs(t)))};
   L(1.5,E(50,35),.8*pulse,0);L(1,E(32,23),1.2*pulse,2);
   S(1,(u,v)=>E(19*Math.sqrt(v),15*Math.sqrt(v))(u),1.1*pulse,1)}}
 const neck=spline([[960,800],[925,720],[955,640],[965,580],[950,540]]);
 S(9,(u,v)=>{const s=u,half=lerp(70,17,Math.pow(s,.6)),p=neck(s);return[p[0]+(v*2-1)*half,p[1]]},(u,v)=>.9+1.2*Math.pow(Math.abs(v*2-1),3),1);
 L(1.6,ell(945,525,30,26),2,2);L(.8,spline([[917,518],[888,534],[918,540]]),2.2,0);L(.1,ell(938,520,4,4),.45,0);
 for(let i=-2;i<=2;i++){const tip=[952+i*27+sn(w*6+i)*6,438+Math.abs(i)*9];L(.5,spline([[950,500],[951+i*11,470],tip]),.9,2);L(.3,ell(tip[0],tip[1]-6,7,7),2.6,1)}
 [-1,1].forEach(s=>{L(1.4,spline([[960+s*14,830],[960+s*32,900],[960+s*30,945]]),.9,0);for(let c=-1;c<2;c++)L(.3,u=>[960+s*30+c*22*u,945+14*u],1.1,0)});
},
function swan(w,L,S){
 const bob=sn(w*3)*9,water=760,dip=sn(w*2)*26,lift=sn(w*4)*.5+.5;
 const items=[];const l=(wt,f,b,c)=>items.push([0,wt,f,b,c]),s=(wt,f,b,c)=>items.push([1,wt,f,b,c]);
 const M=([x,y])=>[x,y+bob];
 const neckA=spline([[1125,665],[1235,590],[1225,480],[1155,400+dip*.3],[1150,310+dip],[1215,262+dip],[1282,285+dip]]);
 const neckB=spline([[1215,718],[1305,615],[1295,500],[1225,405+dip*.3],[1212,345+dip],[1240,322+dip],[1270,332+dip]]);
 l(8,u=>M(neckA(u)),1.8,0);l(8,u=>M(neckB(u)),1.5,0);s(8,(u,v)=>M(P2(neckA(u),neckB(u),v)),.25,2);
 l(2,u=>M(spline([[1282,285+dip],[1330,318+dip],[1382,372+dip],[1310,348+dip],[1270,332+dip]])(u)),1.8,1);
 l(.2,u=>M(ell(1244,292+dip,6,4)(u)),.45,0);
 const hull=spline([[1215,718],[1120,765],[930,785],[720,772],[560,725],[470,650],[400,575]]);
 l(9,u=>M(hull(u)),u=>1.5-u*.3,0);
 const back=spline([[1125,665],[990,645],[820,660],[640,650],[400,575]]);l(5,u=>M(back(u)),1,0);
 s(12,(u,v)=>M(P2(back(u),hull(1-u),v)),.14,2);
 for(let i=0;i<13;i++){const k=i/12;const tip=[330+k*320+lift*k*40,540-sn(k*PI*.85)*215*(.8+.25*lift)+k*55-lift*30*(1-k)];
  const root=[1075-k*330,700-k*8];const f=spline([root,[lerp(root[0],tip[0],.4),Math.min(root[1],tip[1])-60+k*35],tip]);
  l(3.2,u=>M(f(u)),u=>.45+1.2*u*u+.5*Math.pow(.5+.5*cs(u*6-w*8+i*.5),5),i%4==3?2:0);
  s(1,(u,v)=>{const p=f(.25+u*.75),q=f(Math.max(0,.25+u*.75-.07));return M([q[0]+(p[0]-q[0])*v*.3+v*8,q[1]+v*34*(1-u*.5)])},.3,2)}
 items.forEach(([k,wt,f,b,c])=>{const ref=p=>{const d=water-p[1];return[p[0]+sn(d*.055+w*9)*(5+d*.035),water+18+d*.55]};
  const br=(u,v)=>typeof b=='function'?b(u,v):b;
  if(k){S(wt,f,br,c);S(wt*.35,(u,v)=>ref(f(u,v)),(u,v)=>br(u,v)*.45,2)}else{L(wt,f,br,c);L(wt*.45,u=>ref(f(u)),u=>br(u)*.36*(.6+.4*sn(u*60+w*9)),2)}});
 for(let i=0;i<9;i++){const y=water+8+i*i*3.6,half=190+i*75;L(1.5,u=>[880+sn(i*2.3)*80+(u-.5)*2*half,y+sn(u*19+w*6+i)*3],u=>.65*sn(PI*u)*(.4+.6*Math.pow(.5+.5*sn(u*14-w*7+i*2),3)),2)}
},
function lotus(w,L,S){
 const open=.55+.45*(.5-.5*cs(w)),cx=960,cy=700;
 const petal=(a,len,wid,wt,col,br)=>{const A=-PI/2+a,tipx=cx+cs(A)*len,tipy=cy+sn(A)*len*.95;
  const side=(u,s)=>{const along=u*len,half=sn(PI*Math.pow(u,.8))*wid*(1-u*.25),curl=Math.pow(u,3)*(-a)*40;return[cx+cs(A)*along-sn(A)*half*s+curl,cy+sn(A)*along*.95+cs(A)*half*s]};
  L(wt,u=>side(u,1),br,col);L(wt,u=>side(u,-1),br,col);L(wt*.4,u=>side(u*.9,0),br*.7,2);
  for(const s of[-.55,.55])L(wt*.35,u=>side(u*.86,s*(1-u*.3)),br*.45,col);
  S(wt*1.5,(u,v)=>side(u,v*2-1),(u,v)=>.07+.5*Math.pow(u,4),col)};
 [-1,-.66,-.33,.33,.66,1].forEach(q=>petal(q*(.35+1.2*open),330,78,1.8,1,.75));
 [-.8,-.48,-.16,.16,.48,.8].forEach(q=>petal(q*(.28+.95*open),410,88,2.3,0,1.1));
 [-.5,0,.5].forEach(q=>petal(q*(.2+.9*open),360+40*(q==0),96,2.8,0,1.5));
 for(let i=0;i<19;i++){const a=(i-9)/9*(.2+.7*open),tip=[cx+sn(a)*170+sn(w*8+i)*5,cy-95-cs(a*1.4)*75-(i%2)*24];
  L(.35,spline([[cx+(i-9)*5,cy-20],[cx+(i-9)*11,cy-85],tip]),.8,2);L(.25,ell(tip[0],tip[1],6,6),2.8*open+.4,2)}
 [[960,790,330,62],[540,825,200,40],[1430,840,230,46]].forEach(([x,y,rx,ry],i)=>{L(4,u=>ell(x,y,rx,ry)(u*.92+.3),.7,1);for(let k=0;k<9;k++)L(.3,u=>P2([x,y],ell(x,y,rx,ry)(.33+k*.1),u*.9),.35,1)});
 for(let i=0;i<4;i++){const q=((w/TAU)*5+i/4)%1;L(2.6,ell(960,815,300+q*620,(300+q*620)*.17),.75*sn(PI*q),2)}
},
function tree(w,L,S){
 let n=0;const rnd=()=>{n++;const x=sn(n*91.7)*43758.5453;return x-Math.floor(x)};
 const grow=(x,y,a,len,depth,wd,dir)=>{const sway=sn(w*4+depth*.8+x*.006)*.014*(6-depth)*(dir<0?0:1);const A=a+sway,x2=x+cs(A)*len,y2=y+sn(A)*len,bn=(rnd()-.5)*len*.3;
  const f=spline([[x,y],[(x+x2)/2+bn,(y+y2)/2-bn*.3],[x2,y2]]);
  for(const s of depth>3?[-1,1]:[0])L(len*wd/1500+.25,u=>{const p=f(u);return[p[0]+s*wd*(1-u*.35)*.5,p[1]]},u=>(dir<0?.55:1)*(.7+.9*Math.pow(.5+.5*cs((y-u*len*.8)*.018+w*8),6)),dir<0?1:0);
  if(depth>1){const k=depth>4?3:2;for(let i=0;i<k;i++){const spread=(i-(k-1)/2)*(k==3?.66:.86);grow(x2,y2,A+spread+(rnd()-.5)*.3,len*(.72+rnd()*.12),depth-1,wd*.64,dir)}}
  else if(dir>0){const lx=x2,ly=y2;S(.62,(u,v)=>[lx+cs(u*TAU)*Math.sqrt(v)*27+sn(w*7+lx*.02)*5,ly+sn(u*TAU)*Math.sqrt(v)*19],.55+.8*rnd(),rnd()<.6?2:0)}};
 grow(960,800,-PI/2,185,6,46,1);
 [-1.05,-.45,.45,1.05].forEach(a=>grow(960,800,PI/2+a,a*a>.5?120:100,4,18,-1));
 L(12,ell(960,520,480,480),u=>.5+1.2*Math.pow(.5+.5*cs(u*TAU*2-w*5),9),0);L(6,ell(960,520,500,500),.4,1);
},
function ram(w,L,S){
 const bob=sn(w*3)*10,cx=960,cy=500+bob,breath=1+.012*sn(w*6);
 const shine=(u,o)=>.75+1.9*Math.pow(.5+.5*cs(u*7-w*7+o),8);
 [-1,1].forEach(sd=>{
  const horn=(u,k)=>{const th=-2.45+u*5.5,r=265*Math.pow(1-u*.72,1.05),half=72*Math.pow(1-u,.75)+3;const R=r+k*half;
   return[cx+sd*(255*breath+cs(th)*R*.98),cy-70+sn(th)*R]};
  const inner=u=>horn(u,-1),outer=u=>horn(u,1);
  L(8,outer,u=>shine(u,0),0);L(6,inner,u=>shine(u,1),0);
  for(let i=1;i<24;i++){const u=i/25;L(.75,v=>horn(u+.028*sn(v*PI),v*2-1),shine(u,0)*.9,1)}
  S(9,(u,v)=>horn(u,v*2-1),(u,v)=>.1+.3*Math.pow(v,3),1);
  const ear=spline([[cx+sd*118,cy-40],[cx+sd*225,cy-15],[cx+sd*292,cy+52],[cx+sd*205,cy+45],[cx+sd*112,cy+18]]);
  L(3.5,ear,1.2,0);L(1.4,u=>P2([cx+sd*190,cy+12],ear(u),.55),.6,2);
  L(4.5,spline([[cx+sd*18,cy-205],[cx+sd*105,cy-150],[cx+sd*122,cy-20],[cx+sd*85,cy+120],[cx+sd*70,cy+230],[cx+sd*48,cy+290],[cx,cy+308]]),1.4,0);
  L(1.6,spline([[cx+sd*30,cy-30],[cx+sd*65,cy-52],[cx+sd*102,cy-40]]),1.6,2);
  L(.7,spline([[cx+sd*42,cy-8],[cx+sd*68,cy-22],[cx+sd*94,cy-14],[cx+sd*68,cy],[cx+sd*42,cy-8]]),.55,0);
  L(1,spline([[cx+sd*12,cy+218],[cx+sd*30,cy+206],[cx+sd*42,cy+224]]),2,2);
  L(2,spline([[cx+sd*14,cy-40],[cx+sd*30,cy+80],[cx+sd*26,cy+180]]),.7,1)});
 L(1.6,spline([[cx-30,cy+248],[cx,cy+232],[cx+30,cy+248]]),1.5,2);L(.5,u=>[cx,cy+232-u*26],1.5,2);
 for(let i=0;i<11;i++){const q=(i-5)/5;L(1.1,u=>[cx+q*48*(1-u*.5)+sn(u*5-w*7+i)*17*u,cy+308+u*(150-Math.abs(q)*70)],u=>1.3-u,i%2?0:2)}
 for(let p=0;p<8;p++){const a=p*PI/4;L(.55,u=>[cx+cs(u*TAU)*17*cs(a)-sn(u*TAU)*7*sn(a)+cs(a)*22,cy-135+cs(u*TAU)*17*sn(a)+sn(u*TAU)*7*cs(a)+sn(a)*22],1.8,2)}
 S(9,(u,v)=>{const y=-195+u*480,half=y<0?118*Math.sqrt(Math.max(0,1-Math.pow((y)/210,2))):lerp(120,48,y/285);return[cx+(v*2-1)*half,cy+y]},(u,v)=>.05+.3*Math.pow(Math.abs(v*2-1),4),1);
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
{n:"Fortune Dragon",u:"Lunar New Year and launches",m:0,c:[[1, 0.76, 0.24], [1, 0.3, 0.05], [1, 0.95, 0.72]],dx:-70,g:8,sw:6},
{n:"Koi Harmony",u:"Wellness, balance and prosperity",m:1,c:[[1, 0.82, 0.46], [1, 0.34, 0.1], [0.86, 0.94, 1]],dx:6,g:4,sw:4},
{n:"Morpho Butterfly",u:"Transformation and beauty",m:2,c:[[0.4, 0.8, 1], [0.22, 0.3, 1], [0.9, 0.82, 1]],dx:6,g:26,sw:16},
{n:"Moon Jelly",u:"Calm, sleep and ocean stories",m:3,c:[[0.45, 0.92, 1], [0.42, 0.28, 1], [1, 0.66, 0.94]],dx:6,g:-10,sw:14},
{n:"Ocean Song",u:"Nature documentaries and conservation",m:4,c:[[0.44, 0.84, 1], [0.1, 0.36, 0.92], [0.92, 0.98, 1]],dx:-40,g:-6,sw:6},
{n:"Royal Peacock",u:"Weddings, culture and luxury",m:5,c:[[1, 0.78, 0.28], [0.1, 0.5, 1], [0.14, 1, 0.68]],dx:6,g:14,sw:8},
{n:"Silver Swan",u:"Elegance, romance and classical music",m:6,c:[[0.9, 0.94, 1], [1, 0.7, 0.26], [0.55, 0.7, 1]],dx:-14,g:10,sw:5},
{n:"Lotus Bloom",u:"Meditation and new beginnings",m:7,c:[[1, 0.56, 0.72], [0.6, 0.26, 0.86], [1, 0.88, 0.58]],dx:6,g:-12,sw:8},
{n:"Tree of Life",u:"Family, legacy and growth",m:8,c:[[1, 0.74, 0.3], [0.8, 0.42, 0.1], [0.56, 1, 0.62]],dx:14,g:20,sw:18},
{n:"Golden Ram",u:"Year of the Goat, February 2027",m:9,c:[[1, 0.8, 0.3], [0.96, 0.48, 0.06], [1, 0.96, 0.74]],dx:6,g:16,sw:8}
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

const _en=Engine(_out);_en.size(_w,_h);
return (_u)=>{const _t=_u*20;_en.draw(_i,_t,20);}
}