window.initialize=async function(_out,_w,_h,_i){
const FILMS=[
// n:name u:use m:shape c:colours sp,g,spr,sw:shed motion  line:shape brightness  shed:trailing dust brightness
{n:"Beating Heart",u:"Valentine and love stories",m:10,c:[[1,.38,.46],[.92,.08,.22],[1,.82,.80]],sp:30,g:20,spr:28,sw:14},
{n:"Twin Helix",u:"Science, health and biotech",m:11,c:[[.34,.82,1],[.14,.38,1],[.85,.97,1]],sp:6,g:6,spr:14,sw:10,shed:.55},
{n:"Midnight Fireworks",u:"Celebrations and announcements",m:12,c:[[1,.80,.34],[1,.34,.48],[.40,.70,1]],sp:1,g:1,spr:1,sw:1,gain:1.5},
{n:"Infinity Run",u:"Continuity, tech and finance",m:13,c:[[1,.74,.24],[1,.40,.05],[1,.95,.75]],sp:22,g:14,spr:30,sw:12,gain:1.2},
{n:"Rising Star",u:"Awards and winners",m:14,c:[[1,.84,.38],[1,.60,.12],[1,.97,.82]],sp:50,g:18,spr:22,sw:10},
{n:"Stage Spotlights",gain:2.6,u:"Show openers and reveals",m:15,c:[[1,.90,.66],[1,.70,.34],[1,.98,.92]],sp:10,g:8,spr:20,sw:22,shed:.6},
{n:"Stardust Globe",gain:2.0,u:"World news and global business",m:16,c:[[.36,.90,.96],[.12,.46,.90],[.90,1,1]],sp:5,g:2,spr:12,sw:6,shed:.35},
{n:"Liquid Gold Rain",u:"Full-frame luxury texture",m:17,c:[[1,.80,.32],[1,.56,.10],[1,.94,.70]],sp:1,g:1,spr:1,sw:1},
{n:"Water Ripples",gain:1.4,u:"Calm, wellness and product floors",m:18,c:[[.50,.86,1],[.20,.55,.90],[.92,.98,1]],sp:14,g:-14,spr:10,sw:8,shed:.5},
{n:"Warp Jump",u:"Intros and transitions",m:19,c:[[.66,.76,1],[.50,.36,1],[1,.95,.90]],sp:1,g:1,spr:1,sw:1,gain:1.3},
{n:"Silent Snow",u:"Winter footage overlay",m:20,c:[[.90,.95,1],[.66,.80,1],[1,1,1]],sp:1,g:1,spr:1,sw:1},
{n:"Atomic Orbits",gain:1.8,u:"Education and innovation",m:21,c:[[.48,1,.82],[.10,.70,1],[.94,1,.96]],sp:12,g:6,spr:18,sw:8},
{n:"Crescent Night",u:"Ramadan and Eid greetings",m:22,c:[[1,.82,.40],[1,.60,.16],[1,.96,.80]],sp:26,g:18,spr:18,sw:10},
{n:"Bead Curtain",gain:1.5,u:"Weddings and stage backdrops",m:23,c:[[1,.76,.44],[.95,.50,.22],[1,.94,.80]],sp:12,g:16,spr:10,sw:8,shed:.45},
{n:"Countdown Dial",u:"Timers and launches",m:24,c:[[1,.80,.34],[1,.52,.08],[1,.96,.78]],sp:34,g:14,spr:22,sw:8},
{n:"Data Ocean",u:"Technology backgrounds",m:25,c:[[.40,.62,1],[.56,.30,1],[.88,.92,1]],sp:12,g:-10,spr:12,sw:8,shed:.3,gain:1.3},
{n:"Sound Spectrum",u:"Music and podcasts",m:26,c:[[1,.42,.78],[.55,.30,1],[1,.86,.96]],sp:40,g:-20,spr:10,sw:6,shed:.7},
{n:"Gold Cyclone",u:"Energy and transformation",m:27,c:[[1,.76,.28],[1,.46,.04],[1,.94,.70]],sp:20,g:-12,spr:20,sw:18,gain:1.2},
{n:"Deco Diamonds",u:"Gala and premium titles",m:28,c:[[1,.86,.54],[.90,.64,.22],[1,.98,.88]],sp:14,g:14,spr:16,sw:8,shed:.6},
{n:"Phoenix Wings",u:"Comeback and triumph stories",m:29,c:[[1,.56,.10],[1,.18,.03],[1,.90,.55]],sp:30,g:30,spr:30,sw:18,gain:1.15}
];
const COMMON=`#version 300 es
precision highp float;precision highp int;`;
const PVS=COMMON+`
uniform float shed,gain,t,T,px,sp,g,spr,sw,lineAmt;uniform int mode,cls,seedF;uniform vec2 life;uniform vec3 c0,c1,c2;
out vec3 col;out float soft,star;
const float TAU=6.2831853;
uint h(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
float R(uint k){return float(h(uint(gl_VertexID)*31u+uint(cls)*7919u+uint(seedF)*104729u+k*2654435761u))/4294967295.;}
vec2 gauss(uint k){float r=sqrt(-2.*log(max(R(k),1e-5))),a=TAU*R(k+1u);return r*vec2(cos(a),sin(a));}
vec2 comet(float q){return vec2(-260.+q*2440.,610.-260.*sin(q*3.14159265)+55.*sin(q*TAU*1.5));}
// emitter: position, launch direction, brightness
void emit(float u,float ts,out vec2 p,out vec2 d,out float b){
 float w=TAU*ts/T,x=u*2000.-40.;b=1.;d=vec2(0,1);
 if(mode==0){p=vec2(x,230);b=.7+.6*pow(.5+.5*sin(u*9.-w*3.),3.);}
 else if(mode==1){float k=floor(R(40u)*3.);p=vec2(x,330.+k*46.+105.*sin(u*6.5-w*2.+k*.9)+42.*sin(u*15.+w*3.+k*2.));b=(k==1.?1.:.55)*(.7+.5*sin(u*11.-w*4.+k));}
 else if(mode==2){float s=step(.5,R(41u));float y=u*1180.-50.;p=vec2(s>.5?1810.:110.,y);p.x+=42.*sin(y*.006+w*2.+s*2.);d=vec2(s>.5?-1.:1.,0);b=.65+.7*pow(.5+.5*sin(y*.008-w*4.+s*3.),3.);}
 else if(mode==3){p=vec2(x,990.+9.*sin(u*17.+w*3.));d=vec2(0,-1);b=.6+.9*pow(.5+.5*sin(u*13.+w*2.)*sin(u*5.-w*3.),2.);}
 else if(mode==4){float a=u*TAU;d=vec2(cos(a),sin(a));p=vec2(960,520)+d*345.;b=.22+1.5*pow(.5+.5*cos(a-w*3.),5.)+.7*pow(.5+.5*cos(a+w*2.+2.),9.);}
 else if(mode==5){float q=fract(ts/T*3.);p=comet(q);vec2 tg=normalize(comet(q+.01)-p);d=-tg*.5+vec2(-tg.y,tg.x)*(R(42u)-.5);}
 else if(mode==6){float W=1760.,H=920.,L=2.*(W+H),s=u*L;
  if(s<W){p=vec2(80.+s,80);d=vec2(0,1);}else if(s<W+H){p=vec2(1840,80.+s-W);d=vec2(-1,0);}
  else if(s<2.*W+H){p=vec2(1840.-(s-W-H),1000);d=vec2(0,-1);}else{p=vec2(80,1000.-(s-2.*W-H));d=vec2(1,0);}
  b=.4+1.6*pow(.5+.5*cos(u*TAU*2.-w*4.),8.);}
 else if(mode==7){float k=R(43u)<.72?1.:.72;float a=u*TAU;p=vec2(960,840)+vec2(cos(a)*700.,sin(a)*135.)*k;d=vec2(0,-1);
  b=(.45+.55*smoothstep(-1.,1.,sin(a)))*(.45+1.3*pow(.5+.5*cos(a-w*3.+k*5.),4.));}
 else if(mode==8){float arm=floor(R(44u)*4.);float r=24.+u*u*200.+u*640.;float a=u*7.5+arm*TAU/4.+w*2.;
  p=vec2(960,540)+vec2(cos(a),sin(a)*.52)*r;d=vec2(cos(a),sin(a)*.52);b=(1.35-u)*(.7+.5*sin(u*16.-w*5.));}
 else if(mode==10){float a=u*TAU;float q=fract(t/T*20.);float beat=1.+.07*exp(-q*9.)+.045*exp(-abs(q-.25)*14.);
  vec2 v=vec2(16.*pow(abs(sin(a)),3.)*sign(sin(a)),-(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a)));p=vec2(960,500)+v*23.*beat;d=normalize(v);b=.45+1.4*pow(.5+.5*cos(a-w*4.),6.)+.6*exp(-q*6.);}
 else if(mode==11){float s=R(41u)<.5?0.:3.14159;float ph=x*.0062-w*3.;
  if(R(42u)<.3){x=floor(x/64.)*64.+20.;ph=x*.0062-w*3.;float m=R(43u)*2.-1.;p=vec2(x,540.+m*230.*sin(ph));b=.4;}
  else{p=vec2(x,540.+230.*sin(ph+s));b=.35+1.1*(.5+.5*cos(ph+s));}}
 else if(mode==13){float a=u*TAU;float den=1.+sin(a)*sin(a);p=vec2(960,540)+vec2(cos(a),sin(a)*cos(a)*1.25)*690./den;
  float since=fract((ts/T*5.-u)*2.)*.5;b=.16+3.*exp(-since*11.);d=vec2(0,1);}
 else if(mode==14){float e=u*10.,i=floor(e),k=e-i;float rot=.09*sin(w*2.);float a0=i*TAU/10.-1.5708+rot,a1=a0+TAU/10.;
  float r0=mod(i,2.)<.5?420.:178.,r1=mod(i,2.)<.5?178.:420.;vec2 q=mix(vec2(cos(a0),sin(a0))*r0,vec2(cos(a1),sin(a1))*r1,k);p=vec2(960,560)+q;d=normalize(q);b=.45+1.7*pow(.5+.5*cos(u*TAU-w*5.),7.);}
 else if(mode==15){float s=R(41u)<.5?-1.:1.;float r=pow(u,.8)*1250.;float aim=s*(.36+.30*sin(w*2.+s));float spread=gauss(42u).x*.085;float a=aim+spread;
  p=vec2(960.+s*640.,-40.)+vec2(-sin(a),cos(a))*r;d=vec2(0,1);b=.85*exp(-spread*spread*70.)*(1.-u*.7);}
 else if(mode==16){float yy=1.-2.*u;float rr=sqrt(max(0.,1.-yy*yy));float lon=R(41u)*TAU;
  if(R(42u)<.45){if(R(43u)<.5)yy=floor(yy*6.+.5)/6.;else lon=floor(lon/TAU*16.)*TAU/16.;rr=sqrt(max(0.,1.-yy*yy));}
  lon+=w;vec3 q=vec3(rr*sin(lon),yy,rr*cos(lon));float ct=cos(.38),st=sin(.38);q.yz=mat2(ct,st,-st,ct)*q.yz;
  float pr=1./(1.-.22*q.z);p=vec2(960,540)+q.xy*395.*pr;d=normalize(q.xy+1e-4);b=.14+1.2*pow(.5+.5*q.z,2.);}
 else if(mode==18){float k=floor(R(41u)*7.);float q=fract(ts/T*5.+k/7.);float a=u*TAU;d=vec2(cos(a),sin(a));
  p=vec2(960,620)+vec2(d.x,d.y*.36)*(25.+q*1050.);b=pow(1.-q,1.6)*1.5*smoothstep(0.,.04,q)*(k<.5?1.4:1.);}
 else if(mode==21){float k=floor(R(41u)*3.);float a=u*TAU,an=k*TAU/6.*2.+.12*sin(w);vec2 q=vec2(cos(a)*525.,sin(a)*165.);
  q=mat2(cos(an),sin(an),-sin(an),cos(an))*q;p=vec2(960,540)+q;d=normalize(q);b=.2+3.*exp(-fract(ts/T*(5.+k)+k*.33-u)*13.);
  if(R(43u)<.12){vec2 j=gauss(44u);p=vec2(960,540)+j*34.;b=1.1+.5*sin(w*10.);}}
 else if(mode==22){vec2 c=vec2(900.,540.+14.*sin(w*2.));vec2 o=vec2(150,-80);float R1=350.,R2=300.,L=length(o);
  float base=atan(o.y,o.x);float c1=acos((R1*R1+L*L-R2*R2)/(2.*R1*L));float c2=acos((R2*R2+L*L-R1*R1)/(2.*R2*L));
  if(u<.62){float a=base+c1+(u/.62)*(TAU-2.*c1);d=vec2(cos(a),sin(a));p=c+d*R1;}
  else{float a=base+3.14159265+c2-((u-.62)/.38)*2.*c2;d=vec2(cos(a),sin(a));p=c+o+d*R2;d=-d;}
  if(R(41u)<.34){vec2 q=vec2(R(42u),R(43u))*700.-350.;if(length(q)<R1&&length(q-o)>R2){p=c+q;}}
  b=.55+1.1*pow(.5+.5*sin(u*TAU*2.-w*3.),4.);
  if(R(44u)<.07){vec2 sc=c+vec2(250,-40);float a=floor(R(45u)*5.)*TAU/5.-1.5708;float len=R(46u);p=sc+vec2(cos(a),sin(a))*len*len*95.;b=2.*(1.-len)+.5;d=vec2(0,1);}}
 else if(mode==23){float k=floor(R(41u)*25.);float len=420.+430.*fract(sin(k*12.9898)*43758.5);float y=floor(u*len/24.)*24.+8.;
  p=vec2(80.+k*73.+y/900.*30.*sin(w*3.+k*.55),y);d=vec2(0,1);b=.3+2.*pow(.5+.5*sin(y*.011-w*7.+k*1.7),9.);
  if(y>len-26.)b+=1.;}
 else if(mode==24){float a=u*TAU-1.5708;d=vec2(cos(a),sin(a));float q=fract(ts/T);float on=smoothstep(q+.004,q-.004,u)*(1.-smoothstep(.95,1.,q));
  p=vec2(960,540)+d*360.;b=.14+1.25*on+3.*exp(-abs(u-q)*90.)*(1.-smoothstep(.95,1.,q));
  float k=R(41u);if(k<.22){float m=floor(u*60.);a=m/60.*TAU-1.5708;d=vec2(cos(a),sin(a));float big=mod(m,5.)<.5?1.:0.;p=vec2(960,540)+d*(400.+R(42u)*(22.+40.*big));b=.25+.5*big+.9*step(m/60.,q)*(1.-smoothstep(.95,1.,q));}}
 else if(mode==26){float k=floor(u*36.);float hh=70.+430.*pow(.5+.32*sin(w*11.+k*.53)+.18*sin(w*23.-k*1.31),2.)*(.45+.55*sin(3.14159*(k+.5)/36.));
  float v=R(41u);if(cls>0)v=1.;float y=floor(v*hh/19.)*19.;p=vec2(105.+k*48.8+(R(42u)-.5)*18.,800.-y);if(R(43u)<.16&&cls==0){p.y=800.+y*.3;b=.18;}else b=.45+1.1*v*v;d=vec2(0,-1);}
 else if(mode==27){float k=floor(R(41u)*5.);float yy=pow(u,.9);float rad=25.+420.*yy*yy+30.*yy;float a=yy*13.-w*9.+k*TAU/5.+gauss(42u).x*.25;
  float cx=960.+110.*sin(yy*3.+w*3.)*yy;p=vec2(cx+cos(a)*rad,980.-yy*850.+sin(a)*rad*.20);d=vec2(-sin(a),cos(a)*.2);b=(.35+.9*(.5+.5*sin(a)))*(1.15-yy*.55);}
 else if(mode==28){float k=floor(R(41u)*4.);float S=440.-k*105.;float e=u*4.,i=floor(e),f=e-i;
  vec2 c[4]=vec2[4](vec2(0,-1),vec2(1,0),vec2(0,1),vec2(-1,0));vec2 q=mix(c[int(i)],c[int(mod(i+1.,4.))],f)*S;
  q.x*=1.+.55*abs(sin(w*(k+1.)*.5+k*.8));p=vec2(960,540)+q;d=normalize(q);b=.35+2.*pow(.5+.5*cos(u*TAU*2.-w*(5.+k)*(mod(k,2.)<.5?1.:-1.)),10.)+(e-i<.015?1.:0.);}
 else if(mode==29){float s=R(41u)<.5?-1.:1.;float k=floor(R(42u)*17.)/16.;float flap=sin(w*6.);float lift=1.+.28*flap;
  #define EDGE(k) vec2(960.+s*(30.+(k)*560.),600.-(sin((k)*2.3)*230.+(k)*(k)*170.)*lift)
  vec2 root=EDGE(k);float ang=mix(1.55,-.55,k*k)-flap*.25*k;float len=150.+240.*k;
  p=root+vec2(s*cos(ang),sin(ang))*u*len+vec2(0,u*u*60.*(1.-k));d=vec2(s*.4,1);b=(1.2-u*.9)*(.7+.7*pow(.5+.5*sin(u*7.-w*8.+k*5.),3.));
  float pick=R(43u);if(pick<.2){root=EDGE(u);p=root;b=1.5;}
  else if(pick<.25){vec2 j=gauss(44u);p=vec2(960,500)+j*vec2(17,23);b=1.3;}
  else if(pick<.29){p=vec2(960.,540.)+vec2((R(45u)-.5)*40.*(1.-u),u*90.);b=1.;}
  else if(pick<.41){float m=floor(R(45u)*5.)-2.;p=vec2(960.+m*u*u*95.+sin(u*8.-w*6.+m)*30.*u,620.+u*(380.-abs(m)*50.));b=1.6*(1.-u)+.15;d=vec2(0,1);}
  #undef EDGE
 }
 else{float k=floor(R(45u)*3.);p=vec2(960.+(k-1.)*520.,1100);float a=(R(46u)-.5)*.62+.10*sin(w*2.+k*2.1)-(k-1.)*.08;d=vec2(sin(a),-cos(a));
  b=.45+.75*pow(.5+.5*sin(w*4.+k*2.1),2.);}
}
// shapes that move every particle themselves
bool special(){
 if(mode!=12&&mode!=17&&mode!=19&&mode!=20&&mode!=25)return false;
 uint id=uint(gl_VertexID);vec2 p=vec2(-99);float size=2.,br=0.;soft=0.;star=0.;col=c0;
 if(mode==12){
  if(cls==3){br=0.;}else{
  uint gr=id/9u+uint(cls)*3001u;float ti=float(id%9u)/8.;
  float g1=float(h(gr))/4294967295.,g2=float(h(gr*3u+1u))/4294967295.,g3=float(h(gr*5u+2u))/4294967295.,g4=float(h(gr*7u+3u))/4294967295.,g5=float(h(gr*11u+4u))/4294967295.;
  float k=floor(g1*11.);float tb=(k+.35*fract(k*.618))/11.*T;float a=mod(t-tb,T);
  vec2 c=vec2(260.+fract(k*.618+.13)*1400.,190.+fract(k*.414+.3)*370.);
  float an=g2*TAU,cz=g3*2.-1.;vec2 dir=vec2(cos(an),sin(an))*sqrt(1.-cz*cz);
  float shell=g4<.62?1.:pow(g5,.5)*.75;float V=(620.+260.*fract(k*.77))*shell;
  float tail=ti*.34;float aa=max(a-tail,0.);
  p=c+dir*V*(1.-exp(-2.*aa))/2.+vec2(0,38.*aa*aa);
  float life=2.2+g5*1.6;br=a<life?3.6*pow(1.-a/life,.8)*(1.-ti*.9)*(.7+1.2*pow(.5+.5*sin(a*23.+R(8u)*TAU),2.)):0.;
  br*=1.+2.5*exp(-a*7.);size=(3.+g4*g4*g4*7.)*(1.-ti*.55);
  float m=mod(k,3.);col=m<.5?c0:(m<1.5?c1:c2);col=mix(vec3(1,.93,.75),col,smoothstep(0.,.35,a));
  float pre=T-a;if(pre<1.3&&R(10u)<.08){float q=1.-pre/1.3-R(11u)*.16;if(q>0.){p=vec2(c.x+(R(12u)-.5)*6.,mix(1100.,c.y,1.-pow(1.-q,2.)));br=.7*q;col=c0;size=2.5;}}
  if(cls==4){br=R(13u)<.5?br*.5:0.;size=30.;star=1.;}}
 }else if(mode==17){
  float n=float(cls==0?7000:cls==1?11000:1700);
  if(cls<3){uint gr=id/7u;float tail=float(id%7u)/7.;float s1=float(h(gr+uint(cls)*977u))/4294967295.,s2=float(h(gr*3u+uint(cls)*71u+5u))/4294967295.,s3=float(h(gr*7u+uint(cls)+9u))/4294967295.;
   float m=floor((2.+s2*s2*6.+float(cls))*T/20.+.5);float f=fract(s3+t/T*m);float z=s2;
   p=vec2(s1*1920.,f*1240.-80.-tail*(16.+z*80.));br=(1.-tail)*(.7+z*z*2.2)*(.6+.8*pow(.5+.5*sin(TAU*(t/T*9.+s1*7.)),4.));size=2.6+z*4.4+(cls==2?2.:0.);col=s3<.6?c0:(s3<.85?c1:c2);}
  else if(cls==3){p=vec2(R(1u)*1920.,fract(R(2u)+t/T)*1240.-80.);soft=1.;br=id<30u?.07:0.;size=25.+R(3u)*60.;}
  else{p=vec2(R(1u)*1920.,fract(R(2u)+t/T*2.)*1240.-80.);star=1.;size=60.;br=2.*pow(.5+.5*sin(TAU*(t/T*6.+R(3u))),18.);col=c2;}
 }else if(mode==19){
  uint gr=id/12u;float tail=float(id%12u)/12.;uint gk=gr+uint(cls)*5003u;
  float s1=float(h(gk))/4294967295.,s2=float(h(gk*5u+1u))/4294967295.,s3=float(h(gk*11u+3u))/4294967295.;
  float m=floor((3.+floor(s3*4.))*T/20.+.5);float z=1.-fract(s2+t/T*m);
  float zz=z+tail*.05*(cls==3?0.:1.);float an=s1*TAU;float rad=26.+s3*120.;
  p=vec2(960,540)+vec2(cos(an),sin(an))*rad/(zz*zz*.9+.045);
  br=(1.-tail)*(1.-z)*smoothstep(1.,.85,z)*3.6*smoothstep(0.,.06,z);size=2.5+(1.-z)*(1.-z)*7.;col=s3<.5?c0:(s3<.8?c1:c2);
  if(cls>=3){br*=cls==3?.012:.16;size=cls==3?14.+(1.-z)*50.:28.;soft=cls==3?1.:0.;star=cls==4?1.:0.;}
  if(cls==2)br*=.6;
 }else if(mode==20){
  float z=R(1u);float m=max(1.,floor((1.+z*2.6)*T/20.+.5));float f=fract(R(2u)+t/T*m);
  p=vec2(R(3u)*2000.-40.,f*1180.-50.);p.x+=sin(TAU*(t/T*floor(2.+R(4u)*4.)+R(5u)))*(18.+z*44.);
  col=R(6u)<.6?c0:(R(6u)<.85?c1:c2);
  if(cls==0){if(R(7u)>.4)br=0.;else{br=.25+z*.5;size=2.+z*z*5.;}}
  else if(cls==1){if(R(7u)>.12)br=0.;else{br=.5+z*.6;size=3.+z*7.;}}
  else if(cls==2){if(R(7u)>.05)br=0.;else{br=.32;soft=1.;size=12.+z*18.;}}
  else if(cls==3){br=.09;soft=1.;size=32.+R(8u)*56.;}
  else{br=.8;size=26.+z*30.;star=2.;}
 }else{
  if(cls==0||cls==1){int nx=cls==0?100:200;int ix=gl_VertexID%nx,iz=gl_VertexID/nx;int nz=cls==0?70:55;
   float fx=float(ix)/float(nx-1)*2.-1.,fz=float(iz)/float(nz-1);if(cls==1){fz=fract(fz+.007);}
   float Z=1.+fz*5.;float X=fx*3.8;float w=TAU*t/T;
   float y=.23*sin(X*1.7+w*3.+Z)+.17*sin(Z*2.6-w*4.+X*.6)+.09*sin((X+Z)*3.7+w*6.);
   p=vec2(960.+X/Z*760.,430.+(1.05-y)/Z*640.);
   float crest=smoothstep(.02,.44,y);br=(cls==0?2.8:.9)*(.22+1.5*crest)*(1.-fz*.7);size=(cls==0?13.:8.)/Z+2.;
   col=mix(c0,c1,fz);col=mix(col,c2,crest*crest);if(Z>4.&&cls==0){soft=0.;}}
  else if(cls>=3){p=vec2(R(1u)*1920.,R(2u)*520.+40.+20.*sin(TAU*(t/T*2.+R(3u))));br=cls==3?(id<14u?.04:0.):1.2*pow(.5+.5*sin(TAU*(t/T*5.+R(4u))),20.);soft=cls==3?1.:0.;star=cls==4?1.:0.;size=cls==3?30.+R(5u)*40.:42.;}
 }
 col*=br*gain;gl_Position=vec4(p.x/960.-1.,1.-p.y/540.,0,1);
 float q=size*px;if(q<1.5){col*=q*q/2.25;q=1.5;}gl_PointSize=br>0.?q:0.;
 if(br<=0.)gl_Position=vec4(3,3,0,1);
 return true;
}
void main(){
 if(special())return;
 float u=R(1u),z=R(2u)*2.-1.,a=0.,al=1.,size,bright;vec2 p,d;float b;col=vec3(0);soft=0.;star=0.;
 if(cls==0){ // glowing edge
  float uu=u;if(mode<10&&mode!=5&&mode!=9)uu=fract(u+t/T*(R(3u)<.5?1.:-1.)*(mode==8?0.:1.));
  if(mode==9){uu=u;}
  float q=fract(t/T*3.);
  emit(uu,t,p,d,b);
  if(mode==5){float since=fract(q-u);p=comet(u);b=exp(-since*4.5)*3.6;p.y+=since*since*150.;}
  if(mode==9){b=0.;}if(mode==15){b*=.8;}
  vec2 j=gauss(4u);float tight=R(6u)<.8?2.2:9.;
  if(mode==5)tight*=1.3;
  p+=j*tight;
  float k=floor(2.+R(7u)*14.);float tw=pow(.5+.5*sin(TAU*(k*t/T*2.+R(8u))),3.);
  size=1.6+pow(R(9u),4.)*7.;bright=b*(.22+1.5*tw)*lineAmt;
 }else{
  float n=floor(mix(life.x,life.y+1.,R(3u)));if(cls==3)n=max(1.,floor(n*.5));
  float ph=t/T*n+R(4u);float f=fract(ph);float L=T/n;a=f*L;float ts=t-a;
  uint gen=uint(mod(floor(ph),n));
  u=float(h(uint(gl_VertexID)+gen*977u+uint(cls)*131u+uint(seedF)))/4294967295.;
  emit(u,ts,p,d,b);
  vec2 j=gauss(10u);float v=sp*(.25+1.25*pow(R(12u),1.6))*(1.+.22*z);if(mode==9)v=sp*(.55+.55*sqrt(R(12u)));
  p+=d*v*a+j*spr*sqrt(a)*.55+gauss(20u)*2.;
  float gs=(mode==3||mode==7)?-1.:1.;
  p.y+=gs*.5*g*a*a*(.6+.8*R(13u))*(mode==9?1.:.7);
  p.x+=sw*sin(a*(1.+2.*R(14u))+R(15u)*TAU)*min(a,1.6);
  if(mode==8){float an=a*.35;vec2 q2=p-vec2(960,540);q2.y/=.52;q2=mat2(cos(an),sin(an),-sin(an),cos(an))*q2;q2.y*=.52;p=vec2(960,540)+q2;}
  float k=floor(1.+R(16u)*4.)*n;float tw=pow(.5+.5*sin(TAU*(k*f+R(17u))),4.);
  al=smoothstep(0.,.03,f)*pow(1.-f,mode==9?.8:1.35);
  if(cls==1){size=1.5+pow(R(18u),3.)*4.2;bright=b*(.3+1.7*tw);}
  else if(cls==2){size=4.+pow(R(18u),3.)*8.;bright=b*(.12+3.6*pow(tw,3.));}
  else if(cls==3){size=20.+R(18u)*R(19u)*70.;soft=1.;bright=b*.075*(.7+.3*tw);p.x+=(R(22u)-.5)*140.;}
  else{size=34.+R(18u)*56.;star=1.;float pk=pow(.5+.5*sin(TAU*(2.*n*f+R(23u))),22.);bright=b*pk*2.6;al=smoothstep(0.,.05,f)*(1.-f);}
 }
 if(cls>0)bright*=shed;
 float pick=R(30u);vec3 c=pick<.55?c0:(pick<.83?c1:c2);
 if(cls==1||cls==2)c=mix(c,c1,smoothstep(.5,4.,a)*.6);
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
 if(star>1.5){float an=atan(q.y,q.x);an=abs(mod(an,1.0472)-.5236);vec2 k=r*vec2(cos(an),sin(an));k.y=r*sin(.5236-an);float arm=exp(-abs(k.y)*22.)*smoothstep(.95,.7,r);float br=exp(-abs(abs(k.y)-(k.x-.45)*.8)*26.)*step(.45,k.x)*smoothstep(.75,.6,k.x);a=(arm+br*.8+exp(-r*r*30.))*.9;}
 else if(star>.5){a=exp(-r*r*90.)*1.4+exp(-abs(q.y)*38.)*exp(-abs(q.x)*4.2)+exp(-abs(q.x)*38.)*exp(-abs(q.y)*4.2)+exp(-r*5.)*.12;a*=smoothstep(1.,.6,r);}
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
 const COUNT=[7000,11000,1700,70,34];
 function draw(i,t,T){const d=FILMS[i];
  gl.bindFramebuffer(gl.FRAMEBUFFER,rt[0].f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(P.p);
  // cycles per loop scale with length, so speed stays the same and the loop stays seamless
  const k=T/20;
  gl.uniform1f(P.u('t'),t);gl.uniform1f(P.u('T'),T);gl.uniform1f(P.u('px'),H/1080);
  for(const n of['sp','g','spr','sw'])gl.uniform1f(P.u(n),d[n]);
  gl.uniform1f(P.u('lineAmt'),d.line||1);gl.uniform1f(P.u('gain'),d.gain||1);gl.uniform1f(P.u('shed'),d.shed||1);gl.uniform1i(P.u('mode'),d.m);gl.uniform1i(P.u('seedF'),i+1);
  gl.uniform2f(P.u('life'),Math.max(1,Math.round((d.life||[2,6])[0]*k)),Math.max(1,Math.round((d.life||[2,6])[1]*k)));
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