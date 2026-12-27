window.initialize=async function(_out,_w,_h,_i){

const W=1080,H=1920,TAU=Math.PI*2,DUR=20;
const R=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const fr=x=>x-Math.floor(x), cl=x=>x<0?0:x>1?1:x, ss=x=>{x=cl(x);return x*x*(3-2*x)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cache={};
function spr(rgb){ if(cache[rgb])return cache[rgb];
  const d=mk(64,64),g=d.getContext('2d');let q=g.createRadialGradient(32,32,0,32,32,32);
  q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.1,`rgba(${rgb},1)`);q.addColorStop(.22,`rgba(${rgb},.75)`);q.addColorStop(.4,`rgba(${rgb},.12)`);q.addColorStop(1,`rgba(${rgb},0)`);
  g.fillStyle=q;g.fillRect(0,0,64,64);
  const f=mk(128,128),h=f.getContext('2d');h.globalCompositeOperation='lighter';
  for(const v of [0,1]){h.save();h.translate(64,64);h.rotate(v*Math.PI/2);h.scale(1,.045);
    q=h.createRadialGradient(0,0,0,0,0,62);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,`rgba(${rgb},.9)`);q.addColorStop(1,`rgba(${rgb},0)`);
    h.fillStyle=q;h.beginPath();h.arc(0,0,62,0,TAU);h.fill();h.restore()}
  h.drawImage(d,40,40,48,48);
  return cache[rgb]={d,f};}
function dot(g,x,y,r,a,rgb){if(a<.015||r<=0)return;g.globalAlpha=a>1?1:a;g.drawImage(spr(rgb).d,x-r*2.6,y-r*2.6,r*5.2,r*5.2)}
function star(g,x,y,r,a,rgb){if(a<.02)return;g.globalAlpha=a>1?1:a;g.drawImage(spr(rgb).f,x-r,y-r,r*2,r*2)}
/* bead with its own blink: integer cycle count keeps the 20 s loop exact */
function bead(g,x,y,r,a,p,id,rgb,rate){
  const tw=Math.pow(Math.max(0,Math.sin(TAU*(p*(8+Math.floor(R(id+1)*(rate||18)))+R(id+2)))),10);
  dot(g,x,y,r*(1+tw*.5),a*(.55+.6*tw),rgb);
  if(R(id+3)<.11)star(g,x,y,r*(3+7*tw),a*tw*1.2,rgb);}
function line(g,x1,y1,x2,y2,rgb,a){g.globalAlpha=a;g.strokeStyle=`rgb(${rgb})`;g.lineWidth=1;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}

const GOLD=['255,176,32','255,200,70','255,140,20','255,226,150'];
const pick=(a,n)=>a[Math.floor(R(n)*a.length)];
const S=[
['Gold bead curtain','gold', (g,p)=>{
 for(let i=0;i<66;i++){const x=14+i*29.2+R(i)*9,len=H*(.45+.3*R(i+50)),sw=Math.sin(TAU*(p*2+R(i+9)))*3;
  let y=R(i+7)*14,j=0;while(y<len){const id=i*200+j,u=y/len,flow=Math.pow(.5+.5*Math.sin(TAU*(y/340-p*(5+Math.floor(R(i+3)*4))+R(i+4))),3);
   bead(g,x+sw*u,y,1.5+2*R(id),(1-ss((u-.65)/.35)*.75)*(.45+.75*flow),p,id,pick(GOLD,id+5));y+=9+R(id+8)*9;j++}}}],
['Silver pendulum wave','silver',(g,p)=>{
 const C=['205,225,255','255,255,255','150,185,255'];
 for(let i=0;i<54;i++){const x=13+i*19.87,len=H*(.66+.08*Math.sin(i*.21)),k=6+Math.floor(i/4.5),amp=46*Math.sin(TAU*p*k);
  let px=x,py=0;for(let j=1;j<=79;j++){const u=j/79,nx=x+amp*Math.pow(u,1.7),ny=len*u;line(g,px,py,nx,ny,'120,140,190',.16);
   bead(g,nx,ny,1.5+1.4*u+(j==79?3:0),.35+.6*u,p,i*90+j,pick(C,i*90+j));px=nx;py=ny}
  star(g,px,py,26,.3+.6*Math.pow(Math.abs(Math.cos(TAU*p*k)),12),'205,225,255')}}],
['Emerald ripple curtain','emerald',(g,p)=>{
 const C=['30,255,150','110,255,190','0,210,140','220,255,200'],src=[[300,500,9],[790,970,7]];
 for(let i=0;i<52;i++){const x=12+i*20.7;for(let j=0;j<108;j++){const y=8+j*16+(i%2)*8,id=i*112+j;let w=0;
   for(const s of src){const d=Math.hypot(x-s[0],y-s[1]);w+=Math.pow(.5+.5*Math.cos(d/34-TAU*p*s[2]*2),7)/(1+d/900)}
   const fade=1-ss((y-1010-360*R(i+2))/360);
   bead(g,x,y,1.4+2.2*cl(w),fade*(.1+1.1*w),p,id,pick(C,id))}}}],
['Ruby garland frame','ruby',(g,p)=>{
 const C=['255,30,70','255,80,100','255,40,40','255,170,130'];
 const swag=(x1,x2,y,sag,id,al,r)=>{const n=Math.floor(Math.abs(x2-x1)/10),s=sag*(1+.09*Math.sin(TAU*(p*4+R(id))));
   for(let j=0;j<=n;j++){const u=j/n;bead(g,x1+(x2-x1)*u,y+s*4*u*(1-u),r+R(id*99+j)*1.5,al,p,id*999+j,pick(C,id+j))}};
 const drop=(x,y,len,id,al)=>{const a=Math.sin(TAU*(p*5+R(id)))*len*.055;for(let j=0;j*12<len;j++){const u=j*12/len;bead(g,x+a*u*u,y+j*12,2.2,al*(1-u*.3),p,id*777+j,pick(C,id+j))}
   star(g,x+a,y+len+8,30,al*(.45+.55*Math.pow(Math.abs(Math.sin(TAU*(p*9+R(id+1)))),8)),'255,80,100');dot(g,x+a,y+len+8,6,al,'255,30,70')};
 for(let i=0;i<4;i++){const a=i*270,b=a+270;swag(a,b,6,150,i+1,1,2.6);swag(a,b,6,95,i+21,.7,2);swag(a-135,b-135,0,205,i+41,.34,1.6)}
 for(let i=0;i<=4;i++)drop(Math.min(1068,Math.max(12,i*270)),8,[880,360,175,360,880][i],i+60,1);
 for(const s of [0,1])for(let i=0;i<4;i++){const x=s?W-35-i*36:35+i*36;drop(x,0,[1510,1190,875,585][i],s*10+i+80,.85-i*.13)}}],
['Fibre optic fountain','cyan',(g,p)=>{
 const C=['0,220,255','60,140,255','140,255,250','190,110,255'];
 for(let i=0;i<230;i++){const side=i%3,bx=[540,218,862][side],by=1970,sc=side?.68:1,
   sp=(R(i)-.5)*2,sway=Math.sin(TAU*(p*2+R(i+1)))*26,
   tx=bx+sp*472*sc+sway,ty=by-(550+925*R(i+2)*(1-.35*Math.abs(sp)))*sc-Math.abs(sp)*40,
   cx=bx+sp*200*sc,cy=ty-370*sc,col=C[side?(side+1)%4:(i%2?0:2)],head=fr(p*(5+Math.floor(R(i+3)*6))+R(i+4));
  for(let j=1;j<=50;j++){const u=j/50,v=1-u,x=v*v*bx+2*v*u*cx+u*u*tx,y=v*v*by+2*v*u*cy+u*u*(ty+170*sc*Math.abs(sp));
   let d=head*1.25-u;const pulse=d>0&&d<.22?1-d/.22:0;dot(g,x,y,1+1.9*pulse,.13+.2*u+pulse,col);
   if(j==50){const t=Math.pow(Math.max(0,Math.sin(TAU*head+1)),6);dot(g,x,y,3.2,.9,col);if(i%3==0)star(g,x,y,10+24*t,.2+t,col)}}}}],
['Champagne chandelier spin','champagne',(g,p)=>{
 const C=['255,214,150','255,238,205','255,185,130','255,255,255'],beads=[];
 const tiers=[[436,40,0,550,1],[314,30,0,935,-1],[174,21,0,1320,1]];
 tiers.forEach(([rad,n,y0,len,dir],t)=>{const rot=TAU*p*dir;
  for(let i=0;i<n;i++){const a=i/n*TAU+rot,z=Math.cos(a),f=1500/(1500-z*rad),x=540+Math.sin(a)*rad*f,front=.28+.72*(z+1)/2,
    l=len*(.88+.12*Math.cos(a*4-rot*4));
   for(let y=0;y<l;y+=15){const id=t*9000+i*100+y/15;bead(g,x,(60+y)*f-z*rad*.12,(1.3+1.2*R(id))*f,front,p,id,pick(C,id))}
   const ex=(60+l+10)*f-z*rad*.12;dot(g,x,ex,6*f,front,'255,214,150');star(g,x,ex,34*f,front*Math.pow(Math.max(0,Math.cos(a*3+TAU*p*4)),10),'255,238,205')}})}],
['Magenta sparkle wipe','magenta',(g,p)=>{
 const C=['255,40,190','255,110,220','185,60,255','255,200,245'];
 for(let i=0;i<63;i++){const x=9+i*17.2,d=.13*R(i)+.07*Math.abs(i-31)/31,
   head=ss((p-.04-d)/.3)*(H+90),tail=ss((p-.55-d)/.24)*(H+140)-50;
  for(let j=0;j<137;j++){const y=j*14.2+R(i*150+j)*9;if(y>head||y<tail)continue;const id=i*150+j,e=Math.max(0,1-(head-y)/110);
   bead(g,x+R(id+6)*7,y,2.3+2.4*R(id)+2*e,.85+e,p,id,pick(C,id),30)}
  if(head>0&&head<H+60)star(g,x,head,44,1,'255,110,220');
  if(tail>0&&tail<H)star(g,x,tail,30,.8,'185,60,255')}}],
['Violet bead equaliser','violet',(g,p)=>{
 const C=['150,80,255','110,110,255','220,90,255','230,200,255'];
 const h=(i,q)=>115+945*Math.pow(cl(.5+.24*Math.sin(TAU*(q*5)+i*.23)+.17*Math.sin(TAU*(q*11)-i*.51)+.13*Math.sin(TAU*(q*17)+i*1.3)),1.7);
 for(let i=0;i<52;i++){const x=12+i*20.7,v=h(i,p),n=Math.floor(v/13);
  for(let j=0;j<n;j++){const u=j/n;bead(g,x,H-10-j*13,1.6+2*u,.4+.6*u*u,p,i*90+j,C[j>n-3?3:(i>>3)%3])}
  let pk=0;for(let k=0;k<24;k++)pk=Math.max(pk,h(i,p-k*.0035)-k*7);
  dot(g,x,H-24-pk,4.5,1,'230,200,255');star(g,x,H-24-pk,24,.25+Math.pow(Math.max(0,Math.sin(TAU*(p*12+R(i)))),10),'220,90,255')}}],
['Aqua drops on light threads','aqua',(g,p)=>{
 const C='80,215,255';
 for(let i=0;i<39;i++){const x=13+i*27.6+R(i)*10,end=615+745*R(i+1);
  for(let y=0;y<end;y+=17)bead(g,x,y,1,.34*(1-y/end*.5),p,i*70+y,'60,150,220',10);
  for(let k=0;k<2;k++){const id=i*5+k,c=fr(p*(3+Math.floor(R(i+2)*3))+R(i+3)+k*.5);
   if(c<.72){const u=c/.72,y=end*(u*u*.45+u*.55),r=2.5+4*u;for(let t=0;t<22;t++)dot(g,x,y-t*7,r*(1-t/24)*.6,.7*(1-t/22),C);
     dot(g,x,y,r,1,C);dot(g,x-r*.35,y-r*.35,r*.35,1,'255,255,255');star(g,x,y,r*5,.5*Math.pow(Math.max(0,Math.sin(u*19+id)),6),'190,240,255')}
   else{const u=(c-.72)/.28,y=end+u*u*940,a=1-u;for(let t=0;t<9;t++)dot(g,x,y-t*9*u,5*(1-t/10),a*(1-t/9),C);
     star(g,x,end,62*(1-u)+10,Math.max(0,1-u*4),'190,240,255');
     for(let s=0;s<6;s++){const vx=(R(id*9+s)-.5)*120,vy=-30-60*R(id*7+s);dot(g,x+vx*u,end+vy*u+190*u*u,2,a*a,'160,230,255')}}}
  dot(g,x,end,3,.6,C)}}],
['Copper beads filling up','copper',(g,p)=>{
 const C=['255,125,50','255,165,85','255,95,45','255,215,170'];
 for(let i=0;i<40;i++){const x=15+i*26.9,n=18+Math.floor(38*(.5+.5*Math.sin(i*.2))+6*R(i)),c=fr(p*2+i/600+R(i+1)*.02);
  line(g,x,0,x,H,'150,80,50',.2);
  for(let j=0;j<n;j++){const id=i*70+j,rest=H-16-j*20,fall=.09,start=j/n*.48+R(id)*.015;let y;
   if(c<start)continue;
   if(c<start+fall){const u=(c-start)/fall;y=-20+(rest+20)*u*u;for(let t=1;t<9;t++)dot(g,x,y-t*11*u,3.6*(1-t/10),.55*(1-t/9),C[0])}
   else{const l=c-start-fall;y=rest-Math.abs(Math.sin(l*150))*22*Math.exp(-l*55);star(g,x,y,40,Math.max(0,1-l*28),'255,215,170')}
   const rel=c-.76-j*.0015-Math.abs(i-20)*.001;if(rel>0)y+=rel*rel*115000;
   if(y<H+30)bead(g,x,y,4.2,.82,p,id,pick(C,id),14)}}}]
];

const b2=(g,x,y,r,a,p,id,C)=>{if(x>-30&&x<W+30&&y>-30&&y<H+30)bead(g,x,y,r,a,p,id,pick(C,id))};
const beat=(x,n)=>Math.pow(.5+.5*Math.cos(TAU*x),n);
S.push(
['Rose gold twisted strands','rose',(g,p)=>{const C=['255,150,130','255,200,175','255,110,120'];
 for(let i=0;i<7;i++){const cx=83+i*152,A=48+18*R(i);for(let s=0;s<2;s++)for(let j=0;j<130;j++){const y=j*15,an=y/170-TAU*p*(3+i%2)+s*Math.PI+i,z=Math.cos(an);
   b2(g,cx+Math.sin(an)*A,y,2.4+1.4*z,(.6+.4*z)*(1-ss((y-1360-220*R(i+4))/340)),p,i*400+s*100+j,C)}}}],
['Sapphire hexagon tunnel','sapphire',(g,p)=>{const C=['60,110,255','90,180,255','200,225,255'];
 for(let k=0;k<13;k++){const d=fr(k/13+p*3),r=40*Math.pow(32,d),rot=k*TAU/13+TAU*p/6*2;
  for(let s=0;s<6;s++){const a=rot+s*TAU/6,b=a+TAU/6;for(let j=0;j<22;j++){const u=j/22;
   b2(g,540+r*(Math.cos(a)*(1-u)+Math.cos(b)*u),960+r*(Math.sin(a)*(1-u)+Math.sin(b)*u),1+4*d,ss(d*3)*(1-ss((d-.85)/.15)),p,k*200+j,C)}}}}],
['Marquee chase frame','warm white',(g,p)=>{const C=['255,226,170','255,245,220','255,190,100'];
 [[34,26,0,1],[82,22,1,-1],[126,18,2,1]].forEach(([m,sp,k,dir])=>{const w=W-2*m,h=H-2*m,L=2*(w+h),n=Math.floor(L/sp);
  for(let j=0;j<n;j++){const s=j/n*L;let x,y;if(s<w){x=m+s;y=m}else if(s<w+h){x=m+w;y=m+s-w}else if(s<2*w+h){x=m+w-(s-w-h);y=m+h}else{x=m;y=m+h-(s-2*w-h)}
   const c=beat(j/n*(12+k*4)-dir*p*(16+k*4),5);b2(g,x,y,(4.2-k)+2*c,.2+.9*c,p,k*3000+j,C)}})}],
['Pearl dew web corners','pearl',(g,p)=>{const C=['220,235,255','255,235,245','180,215,255'];
 [[0,0,1,1,640],[W,H,-1,-1,590],[W,0,-1,1,375],[0,H,1,-1,350]].forEach(([ox,oy,sx,sy,R0],c)=>{
  const P=(a,r)=>[ox+sx*Math.cos(a)*r,oy+sy*Math.sin(a)*r];
  for(let s=0;s<7;s++){const a=s/6*Math.PI/2;for(let r=10;r<R0;r+=16){const pu=beat(r/R0*2-p*7+c*.3,14),q=P(a,r);b2(g,q[0],q[1],1.6+2.4*pu,(.35+pu)*(1-r/R0*.5),p,c*9000+s*100+r,C)}}
  for(let k=1;k<9;k++){const r=R0*k/9.5;for(let s=0;s<6;s++)for(let j=0;j<9;j++){const u=j/9,a=(s+u)/6*Math.PI/2,pu=beat(r/R0*2-p*7+c*.3,14),
     q=P(a,r*(1-.13*Math.sin(Math.PI*u))+Math.sin(TAU*(p*3+k*.1))*4);b2(g,q[0],q[1],1.4+2*pu,.3+pu,p,c*9000+5000+k*100+s*10+j,C)}}})}],
['Scarlet curtain parting','scarlet',(g,p)=>{const C=['255,35,45','255,90,60','255,185,80'];
 const o=ss((p-.18)/.26)-ss((p-.66)/.26);
 for(const s of [-1,1])for(let i=0;i<27;i++){const u=i/26,closed=u*538,open=u*104;
  for(let j=0;j<121;j++){const v=j/121,tie=o*(1-.55*Math.exp(-Math.pow((v-.62)/.22,2))),x=closed+(open-closed)*tie+Math.sin(v*5+i*.9+TAU*p*3)*5;
   b2(g,s<0?x:W-x,j*16+R(i*99+j)*9,2.2+1.6*beat(i/5,2),.3+.7*beat(i/5,2),p,(s+2)*9000+i*130+j,C)}}}],
['Teal and tangerine light loom','teal',(g,p)=>{const T=['0,230,200','90,255,230'],O=['255,130,30','255,185,80'];
 for(let i=0;i<27;i++){const y=45+i*71,h=fr(p*(3+i%4)+R(i));for(let x=8;x<W;x+=17){let d=(i%2?x/W:1-x/W)-h;d=fr(d);const q=d<.25?Math.pow(d*4,3):0;b2(g,x,y,2+3.4*q,.34+q,p,i*200+x,T)}}
 for(let i=0;i<15;i++){const x=40+i*71,h=fr(p*(3+i%3)+R(i+40));for(let y=8;y<H;y+=17){const d=fr((i%2?y/H:1-y/H)-h),q=d<.3?Math.pow(d/.3,3):0;b2(g,x,y,2+3.4*q,.34+q,p,5000+i*200+y,O)}}}],
['Lime beads sliding rails','lime',(g,p)=>{const C=['170,255,40','220,255,120','80,255,110'];
 for(let i=0;i<14;i++){const y=1245+i*48;line(g,0,y,W,y,'90,160,40',.3);
  for(let c=0;c<3;c++){const x0=(c+.5)*360+Math.sin(TAU*(p*(2+(i+c)%3)+R(i*7+c)))*133,n=4+Math.floor(R(i*11+c)*8);
   for(let j=0;j<n;j++)b2(g,x0+(j-n/2)*19,y,6-i%3,.9,p,i*300+c*30+j,C)}}}],
['Sunset sunflower mandala','coral',(g,p)=>{const C=['255,110,80','255,180,60','255,70,140'];
 for(let j=1;j<900;j++){const a=j*2.39996+TAU*p,r=17*Math.sqrt(j),pu=beat(r/170-p*8,5)+beat(j/21+p*6,12)*.5;
  b2(g,540+Math.cos(a)*r,960+Math.sin(a)*r,1.6+3.4*pu,(.25+pu)*(1-ss((r-420)/90)),p,j,C)}}],
['Turquoise bead ribbon flight','turquoise',(g,p)=>{const C=['0,235,225','80,190,255','255,70,200'];
 for(let i=0;i<150;i++){const u=i/149,x=-60+u*2040,cy=540+Math.sin(u*7-TAU*p*3)*210+Math.sin(u*13+TAU*p*2)*70,tw=u*9-TAU*p*4,wd=150*(.45+.55*Math.sin(u*Math.PI));
  for(let j=0;j<15;j++){const v=j/14-.5,z=Math.sin(tw)*v;b2(g,cy+v*2*wd*Math.cos(tw),x+v*Math.sin(tw*.5)*60,2+2.4*(z+.4),.35+.8*(z+.45),p,i*20+j,j==0||j==14?['255,255,255']:C.slice(Math.cos(tw)>0?0:1,Math.cos(tw)>0?2:3))}}}],
['Ice diamond pendants','ice blue',(g,p)=>{const C=['190,240,255','255,255,255','130,200,255'];
 for(let i=0;i<7;i++){const x=90+i*150,L=460+470*beat(i*.17+.1,1)+240*Math.sin(TAU*(p*2+i*.11)),s=45+25*R(i);
  for(let y=0;y<L;y+=15)b2(g,x,y,1.8,.6,p,i*500+y,C);
  const rot=TAU*p*(2+i%3)+i;for(let k=0;k<8;k++){const a=k/8*Math.PI+rot,wx=Math.cos(a)*s;
   for(let j=0;j<=24;j++){const v=j/12-1,y=L+s*1.5*(v+1),w=(1-Math.abs(v))*wx;b2(g,x+w,y,2.8,.55+.45*Math.max(0,Math.sin(a)),p,i*900+450+k*30+j,C)}}
  star(g,x,L+s*1.5,70,beat(p*5+R(i),14),'190,240,255')}}],
['Indigo glitter wave floor','indigo',(g,p)=>{const C=['100,90,255','160,110,255','80,170,255','235,225,255'];
 for(let k=0;k<30;k++){const z=1+k*.19,f=1/z;for(let i=-30;i<=30;i++){const wx=i*95,h=Math.sin(i*.33+k*.28-TAU*p*4)*60+Math.sin(i*.13-k*.45+TAU*p*3)*50,
   x=540+wx*f*1.1,y=765+(915-h*2.7)*f;{const cr=cl((h+40)/130);b2(g,x,y,2.6+6*f+2.5*cr,.55+.35*f+cr*.6,p,k*100+i+40,C);if(cr>.75&&(i+k)%5==0)star(g,x,y,14+30*f,cr-.3,'160,110,255')}}}}],
['Pink light pen loops','pink',(g,p)=>{const C=['255,90,190','255,175,225','255,255,255'];
 [[3,2,0,1],[5,4,.33,.62],[4,3,.66,.82]].forEach(([a,b,o,sc],k)=>{for(let j=0;j<420;j++){const q=p*2+o-j*.0009,
   x=540+Math.sin(TAU*q*a/2*1+k)*435*sc,y=960+Math.sin(TAU*q*b/2*1)*815*sc,f=1-j/420;
   b2(g,x+(R(j+k*999)-.5)*(1-f)*46,y+(R(j+k*999+1)-.5)*(1-f)*46,1+4.5*f*f,f,p,k*500+j,C);if(j==0)star(g,x,y,90,1,'255,175,225')}})}],
['Mint circuit light traces','mint',(g,p)=>{const C=['60,255,170','140,255,215','40,210,255'];
 for(let i=0;i<63;i++){const left=i%2;let x=left?0:W,y=30+R(i)*1860,d=left?1:-1;const pts=[[x,y]];
  x+=d*(74+R(i+1)*170);pts.push([x,y]);const dy=(R(i+2)-.5)*205;x+=d*Math.abs(dy);y+=dy;pts.push([x,y]);x+=d*(42+R(i+3)*125);pts.push([x,y]);
  const all=[];for(let s=0;s<3;s++){const [a,b]=[pts[s],pts[s+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/14);for(let j=0;j<n;j++)all.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}
  const h=fr(p*(3+i%4)+R(i+5))*1.5;all.forEach((q,j)=>{let e=h-j/all.length;const v=e>0&&e<.3?1-e/.3:0;b2(g,q[0],q[1],1.4+2.6*v,.22+v,p,i*200+j,C)});
  const t=pts[3],v=beat(h-1,8);dot(g,t[0],t[1],5+4*v,.5+v,'140,255,215');star(g,t[0],t[1],44,v,'60,255,170')}}],
['Amethyst glitter whirlpool','amethyst',(g,p)=>{const C=['170,70,255','230,110,255','255,150,60','255,220,255'];
 for(let j=0;j<2600;j++){const d=fr(R(j)+p*(1+(j%2))),r=30+960*Math.pow(1-d,1.5),arm=j%5,a=arm/5*TAU+Math.log(r)*2.1+TAU*p*1+(R(j+2)-.5)*.5;
  b2(g,540+Math.cos(a)*r*.56,960+Math.sin(a)*r,1+2.8*R(j+3),ss(d*5)*(1-ss((d-.9)/.1)),p,j,C)}}],
['Festival starburst pulses','multicolour',(g,p)=>{const P=['255,60,80','255,190,40','40,220,255','150,255,80','255,80,220','180,120,255'];
 [[360,430,345],[300,1470,300],[640,960,410],[800,260,242],[780,1650,266],[180,960,187]].forEach(([x,y,Rm],k)=>{const c=fr(p*4+k/6*1.0),e=1-Math.pow(1-c,3),a0=1-ss((c-.45)/.55);
  for(let s=0;s<28;s++){const a=s/28*TAU+k,rm=Rm*(s%2?1:.7);for(let j=0;j<10;j++){const r=rm*e*(1-j*.055);bead(g,x+Math.cos(a)*r,y+Math.sin(a)*r+c*c*70,3.6*(1-j/13),a0*(1-j/11)*ss(c*14),p,k*400+s*12+j,P[k])}}
  star(g,x,y,160*(1-c),1-c*5,'255,255,255')})}],
['Silver diamond net','steel blue',(g,p)=>{const C=['170,200,240','230,240,255','110,160,230'];
 const at=(x,y)=>[x+Math.sin(y/190+TAU*p*3)*34,y+Math.sin(x/260-TAU*p*4)*46*(y/1320)];
 for(let c=-1;c<9;c++)for(let r=0;r<15;r++){const x=c*140+(r%2)*70,y=r*92;for(const s of [-1,1])for(let j=0;j<8;j++){const u=j/8,q=at(x+s*70*u,y+92*u),gl=beat((q[0]+q[1])/1500-p*4,16);
    b2(g,q[0],q[1],(j?1.6:4)+2.4*gl,(.3+gl)*(1-ss((q[1]-990)/420)),p,(c+2)*900+r*40+j+(s+1)*10,C)}}}],
['Gold bead searchlight fans','yellow',(g,p)=>{const C=['255,215,60','255,240,160','255,165,30'];
 [[0,H,-1.3,1],[W,H,-1.84,-1],[540,H+40,-1.57,1]].forEach(([ox,oy,base,d],k)=>{const sw=Math.sin(TAU*(p*2+k*.33))*.19*d;
  for(let s=0;s<13;s++){const a=base+(s-6)*.045+sw,L=1540+435*R(k*20+s);for(let r=40;r<L;r+=19){const q=beat(r/420-p*8+s*.09,8);
    b2(g,ox+Math.cos(a)*r,oy+Math.sin(a)*r,2+3*r/L+2.5*q,(.6+q)*(1-r/L*.55),p,k*3000+s*100+r,C)}}})}],
['Crimson and gold bead globes','crimson',(g,p)=>{const A=['255,40,70','255,110,90'],B=['255,195,60','255,230,150'];
 [[152,610,121],[313,1070,166],[546,480,115],[728,1300,192],[925,755,114]].forEach(([x,y,r],k)=>{const C=k%2?B:A,cx=x+Math.sin(TAU*(p*3+k*.2))*22;
  for(let yy=0;yy<y-r;yy+=16)b2(g,x+(cx-x)*yy/(y-r),yy,1.6,.45,p,k*5000+yy,C);
  for(let i=1;i<14;i++){const la=i/14*Math.PI-Math.PI/2,n=Math.max(8,Math.floor(34*Math.cos(la)));for(let j=0;j<n;j++){const lo=j/n*TAU+TAU*p*(k%2?1:-1)*2,z=Math.cos(la)*Math.cos(lo);
    b2(g,cx+Math.cos(la)*Math.sin(lo)*r,y+Math.sin(la)*r,1.6+2*Math.max(0,z),.22+.78*Math.max(0,z),p,k*5000+1000+i*60+j,C)}}})}],
['Pearl orbit rings','peach',(g,p)=>{const C=['255,205,170','255,235,215','200,215,255'];
 for(let k=0;k<5;k++){const tilt=k*TAU/10+TAU*p,sq=.22+.14*Math.sin(TAU*(p*2+k/5)),r=470+k*55;
  for(let j=0;j<190;j++){const a=j/190*TAU+TAU*p*(k%2?1:-1),x=Math.cos(a)*r,y=Math.sin(a)*r*sq,z=Math.sin(a),co=beat(j/190*2-p*(6+k),24);
   b2(g,540+(x*Math.cos(tilt)-y*Math.sin(tilt))*.62,960+x*Math.sin(tilt)+y*Math.cos(tilt),1.8+1.2*z+4*co,.45+.3*z+co,p,k*300+j,C)}}
 star(g,540,960,150,.6+.4*beat(p*5,6),'255,235,215')}],
['Heartbeat bead monitor','emergency red',(g,p)=>{const C=['255,45,85','255,120,140','255,230,235'];
 const ecg=x=>{const u=fr(x/360),G=(c,w,h)=>h*Math.exp(-Math.pow((u-c)/w,2));return G(.18,.035,45)-G(.34,.012,55)+G(.385,.016,330)-G(.43,.014,110)+G(.64,.055,80)};
 for(let x=20;x<W;x+=80)for(let y=40;y<H;y+=80)dot(g,x,y,1.2,.22,'150,30,60');
 const h=fr(p*5)*1310;for(let x=0;x<W;x+=4){let e=h-x;if(e<0)e+=1310;const f=Math.max(0,1-e/1020);const y0=1050-ecg(x),y1=1050-ecg(x+4),n=Math.max(1,Math.ceil(Math.abs(y1-y0)/7));for(let m=0;m<n;m++)b2(g,x+4*m/n,y0+(y1-y0)*m/n,2+4*f*f,f,p,x*50+m,C)}
 if(h<W){star(g,h,1050-ecg(h),110,1,'255,120,140');dot(g,h,1050-ecg(h),12,1,'255,45,85')}}]
);

function glowMaker(w,h){const a=mk(w/4,h/4),b=mk(w/8,h/8),c=mk(w/16,h/16);
 return g=>{const A=a.getContext('2d'),B=b.getContext('2d'),C=c.getContext('2d'),half=mk2;
  half.getContext('2d').globalCompositeOperation='copy';half.getContext('2d').drawImage(g.canvas,0,0,half.width,half.height);
  for(const [x,src] of [[A,half],[B,a],[C,b]]){x.globalCompositeOperation='copy';x.drawImage(src,0,0,x.canvas.width,x.canvas.height)}
  g.globalCompositeOperation='lighter';
  g.globalAlpha=.55;g.drawImage(a,0,0,w,h);g.globalAlpha=.4;g.drawImage(b,0,0,w,h);g.globalAlpha=.25;g.drawImage(c,0,0,w,h)}}
const mk2=mk(W/2,H/2),glow=glowMaker(W,H);
function render(g,i,p){g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);
 g.globalCompositeOperation='lighter';S[i][2](g,p);glow(g);g.globalAlpha=1;g.globalCompositeOperation='source-over'}


if(_i<1||_i>29||_w*16!==_h*9)throw Error('Invalid portrait selection');
const _g=_out.getContext('2d');_g.setTransform(_w/1080,0,0,_w/1080,0,0);
return (_u)=>{const _t=_u*20;_g.save();render(_g,_i,_u);_g.restore();}
}