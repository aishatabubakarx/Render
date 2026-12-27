window.initialize=async function(_out,_w,_h,_i){

const T=30;
// name, motion, shape, count, size, colour a, colour b, background tint, bloom
const F=[
["Rose Glitter",0,0, 900,.0085,[1,.36,.62],[1,.86,.93],[.022,.002,.012],1.0],
["Gold Foil Confetti",1,1, 330,.017,[1,.62,.12],[1,.93,.62],[.020,.011,.002],.8],
["Ember Updraft",2,2, 800,.0065,[1,.25,.03],[1,.78,.3],[.030,.006,.001],1.3],
["Snow Hush",3,3, 560,.017,[.62,.76,1],[1,1,1],[.004,.010,.024],.8],
["Sapphire Vortex",4,4, 2400,.0085,[.08,.3,1],[.55,.92,1],[.002,.005,.026],1.1],
["Firefly Meadow",5,5, 320,.022,[.35,1,.28],[.95,1,.4],[.001,.014,.008],1.7],
["Champagne Rise",6,6, 380,.012,[1,.68,.28],[1,.94,.74],[.026,.014,.003],.8],
["Violet Warp",7,7, 900,.0050,[.55,.22,1],[.35,.9,1],[.010,.002,.026],1.2],
["Blossom Wind",8,8, 300,.028,[1,.52,.68],[1,.9,.92],[.018,.006,.012],.6],
["Prism Shards",9,9, 420,.019,[1,1,1],[1,1,1],[.006,.005,.014],1.0],
["Midnight Rain",10,10, 800,.0048,[.3,.48,.7],[.8,.9,1],[.004,.012,.022],.8],
["Rising Hearts",11,11, 210,.026,[1,.07,.16],[1,.5,.62],[.024,.002,.006],.8],
["Autumn Fall",12,12, 190,.033,[.85,.2,.03],[1,.68,.1],[.020,.008,.002],.45],
["Night Fireworks",13,4, 1600,.0085,[1,1,1],[1,1,1],[.004,.004,.016],1.4],
["Code Cascade",14,13, 1800,.0120,[.02,.75,.62],[.8,1,.95],[.001,.010,.010],1.1],
["City Bokeh",15,14, 95,.075,[1,.45,.18],[.25,.7,1],[.012,.006,.018],.5],
["Particle Tide",16,4, 2400,.0095,[.1,.35,1],[1,.3,.75],[.006,.004,.022],1.1],
["Meteor Night",17,4, 750,.0090,[.55,.7,1],[1,.95,.85],[.003,.008,.022],1.2],
["Golden Helix",18,4, 2400,.0075,[1,.55,.1],[1,.92,.6],[.016,.009,.002],1.1],
["Dandelion Drift",19,15, 110,.062,[.75,.85,.82],[1,.96,.85],[.006,.014,.014],.7]];

const cv=_out;
const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
if(!gl){document.getElementById('msg').textContent='This browser cannot run WebGL 2.';throw 0}

const PV=`#version 300 es
precision highp float;
layout(location=0) in vec2 q;layout(location=1) in vec4 a;layout(location=2) in vec4 b;
uniform float t,size,aspect;uniform int mode;uniform vec3 ca,cb;
out vec2 uv;out vec3 col;out float soft,flip,seed;
#define TAU 6.28318530718
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
#define W(n,p) sin(TAU*(n)*tt/${T}.+(p)*TAU)
float cyc(float k,float z){return max(1.,floor(k/z+.5));}
float wr(float v,float h){return mod(v+h,2.*h)-h;}
// returns screen position (y in -1..1) and depth; every term repeats after T
vec3 pos(float tt){
 float u=tt/${T}.;float z=mix(.55,2.8,pow(a.z,.6));float X=aspect*1.15,Y=1.18;
 float x=(a.x*2.-1.)*X,y=(a.y*2.-1.)*Y;
 if(mode==0){y=wr(y-u*cyc(3.,z)*2.*Y,Y);x+=.07*W(2.,b.x)/z+.03*W(5.,b.y);}
 else if(mode==1){y=wr(y-u*cyc(6.,z)*2.*Y,Y);x+=.11*W(3.,b.x)/z;y+=.025*W(9.,b.y);}
 else if(mode==2){y=wr(y+u*cyc(5.,z)*2.*Y,Y);x+=.09*sin(y*3.1+TAU*(u*3.+b.x))+.04*sin(y*8.+TAU*(u*7.+b.y));}
 else if(mode==3){y=wr(y-u*cyc(3.,z)*2.*Y,Y);x=wr(x-u*2.*X+.08*W(3.,b.x)+.03*W(7.,b.y),X);}
 else if(mode==4){float arm=floor(b.x*4.);float r=pow(a.x,.75)*1.25+.015;
  float an=arm*TAU/4.+r*5.2+(a.y-.5)*(a.y-.5)*(a.y<.5?-2.4:2.4)+TAU*u*2.;
  float rr=r+.02*W(4.,b.y);vec2 p=vec2(cos(an),sin(an)*.62)*rr;
  p=mat2(.84,.54,-.54,.84)*p;p.y+=(b.z-.5)*.07;z=1.25+sin(an)*.45*r+(b.w-.5)*.3;return vec3(p.x*.8,p.y*1.12,z);}
 else if(mode==5){x+=.16*W(1.,b.x)+.07*W(3.,b.y)+.02*W(8.,b.z);y=y*.9-.05+.12*W(2.,b.z)+.06*W(3.,b.w)+.015*W(9.,b.x);}
 else if(mode==6){float col_=floor(a.x*9.);if(b.w<.55)x=((col_+.5)/9.*2.-1.)*aspect*.95+(b.z-.5)*.02;
  y=wr(y+u*cyc(5.,z)*2.*Y,Y);x+=.014*W(14.,b.x)+.03*W(3.,b.y);}
 else if(mode==7){float s=fract(a.z+u*floor(4.+b.y*4.));float an=a.x*TAU+.25*W(1.,0.);
  float r=.05+.3*a.y;z=mix(3.,.12,s);vec2 p=vec2(cos(an),sin(an))*r/z;return vec3(p,z);}
 else if(mode==8){float g=W(2.,0.)*.5+W(3.,.3)*.3;
  x=wr(x+u*cyc(3.,z)*2.*X+.1*g+.06*W(4.,b.x),X);y=wr(y-u*cyc(2.,z)*2.*Y+.07*W(3.,b.y+a.x),Y);}
 else if(mode==9){y=wr(y-u*cyc(1.6,z)*2.*Y,Y);x+=.05*W(1.,b.x);y+=.04*W(2.,b.y);}
 else if(mode==10){y=wr(y-u*cyc(24.,z)*2.*Y,Y);x+=y*.16;}
 else if(mode==11){y=wr(y+u*cyc(3.,z)*2.*Y,Y);x+=.07*W(3.,b.x)/z+.02*W(7.,b.y);}
 else if(mode==12){y=wr(y-u*cyc(3.,z)*2.*Y,Y);x+=.17*W(2.,b.x)/z+.05*W(5.,b.y);y+=.04*W(4.,b.x);}
 else if(mode==13){float g=floor(b.x*7.),q_=u*4.+g/7.,s=fract(q_),id=g+7.*mod(floor(q_),4.);
  vec2 c=vec2((h1(id)-.5)*.75,h1(id+31.)*1.05-.3);float an=a.x*TAU,R=(.22+.2*h1(id+57.))*(b.w<.3?.55:1.)*(.82+.18*a.y);
  float grow=1.-exp(-4.5*s);return vec3(c+vec2(cos(an),sin(an))*R*grow-vec2(0,.28*s*s),1.25);}
 else if(mode==14){float c_=floor(a.x*19.),d_=floor(b.w*3.),k=floor(a.y*14.);
  float head=fract(h1(c_)+d_/3.+u*floor(4.+h1(c_+9.)*6.));
  y=floor((1.25-head*3.2)/.042)*.042+k*.042;x=((c_+.5)/19.*2.-1.)*aspect;return vec3(x,y,1.25);}
 else if(mode==15){x+=.12*W(1.,b.x)+.04*W(2.,b.y);y+=.07*W(1.,b.z)+.03*W(3.,b.w);}
 else if(mode==16){float id=float(gl_InstanceID),gx=mod(id,48.)/47.,gz=floor(id/48.)/49.;
  float wx=(gx-.5)*4.2,zz=1.+gz*3.6;
  float h=.2*sin(wx*2.2+gz*6.+TAU*u*3.)+.13*sin(wx*3.9-gz*11.-TAU*u*4.)+.08*sin(gz*17.+TAU*u*5.);
  return vec3(wx/zz*.62,(-1.05+h*1.5)/zz*1.15+.32,zz*.55);}
 else if(mode==17){if(b.w<.9)return vec3(x+.004*W(1.,b.x),y,1.25);
  float s=fract(a.z+u*floor(4.+b.y*4.));vec2 st=vec2(a.x*1.5-.45,a.y*1.3+.1);
  return vec3(st+vec2(-.55,-.83)*s*4.,1.25);}
 else if(mode==18){float h=wr(y+u*2.*Y,Y),an=h*4.2+TAU*u*4.+step(.5,b.x)*3.14159;
  float j=b.w-.5,rad=.33+j*j*j*1.4;float k=1.;
  if(b.z<.22){h=floor(h*9.)/9.;an=h*4.2+TAU*u*4.;k=a.x*2.-1.;rad=.33;}
  z=1.25+sin(an)*k*.45;return vec3(cos(an)*k*rad*.95+(b.y-.5)*.02,h+(a.x-.5)*.02*step(.22,b.z),z);}
 else{float g=W(1.,0.)*.5+W(3.,.3)*.2;x=wr(x+u*cyc(2.,z)*2.*X+.12*g+.06*W(3.,b.x),X);y=wr(y+u*cyc(1.,z)*2.*Y+.08*W(2.,b.y+a.x),Y);}
 return vec3(x,y,z);}
void main(){
 float tt=t;vec3 p=pos(t);float z=p.z;seed=b.w;float u=t/${T}.;
 float s=size*(.45+1.1*b.y*b.y)/z;if(b.z>.965&&mode!=4)s*=1.9;
 if(mode==4&&b.z>.97)s*=2.4;
 float blur=mode==7?0.:abs(z-1.25)*(z<1.25?.022:.0035);
 if(mode==4)blur*=.25;
 float S=s+blur;soft=clamp(blur/S,0.,1.);
 float spin=floor(2.+b.x*7.);flip=cos(TAU*(spin*u+b.z));
 float ang=TAU*(b.y+floor(b.x*5.-2.)*u);
 vec2 sc=vec2(S);
 if(mode==0){ang=TAU*b.y+1.2*sin(TAU*(3.*u+b.x));sc*=vec2(1.7,.25+.75*abs(flip));}
 if(mode==1)sc*=vec2(1.15,max(.12,abs(flip)));
 if(mode==8)sc*=vec2(1.,max(.25,abs(flip)));
 if(mode==3||mode==6||mode==5)ang=(mode==3)?ang*.5:0.;
 if(mode==11)ang=.35*W(4.,b.y);
 if(mode==12){sc*=vec2(max(.3,abs(flip)),1.);}
 if(mode==14||mode==15)ang=0.;
 if(mode==15){blur=0.;soft=.06+.3*b.w;sc=vec2(s);}
 if(mode==19)ang=.3*W(2.,b.x);
 if(mode==10||mode==13||mode==17){vec3 p2=pos(t-.02);vec2 v=p.xy-p2.xy;float l=length(v);
   if(l>.3){v=vec2(0,.001);l=.001;}ang=atan(v.y,v.x);
   if(mode==10)sc=vec2(S+min(l*1.2,.09),S*.55);
   if(mode==13)sc=vec2(S+min(l*1.1,.05),S*.75);
   if(mode==17&&b.w>=.9)sc=vec2(S*2.+min(l*3.,.42),S*1.5);}
 if(mode==2||mode==7){vec3 p2=pos(t-.02);vec2 v=p.xy-p2.xy;float l=length(v);
   if(l>.3){v=vec2(0,.001);l=.001;}ang=atan(v.y,v.x);sc=vec2(S+min(l*(mode==7?1.4:1.3),.16),S*.8);}
 float tw=.55+.45*sin(TAU*(floor(6.+b.x*22.)*u+b.z));
 float glint=pow(max(0.,sin(TAU*(floor(4.+b.y*14.)*u+b.x))),24.);
 float I=1./(1.+.5*max(0.,z-1.));I*=mix(1.,.55,soft);
 col=mix(ca,cb,b.x*b.x);
 if(mode==0){I*=.25+.8*abs(flip)+2.2*glint;col=mix(col,vec3(1,.95,.98),glint);}
 if(mode==1){I*=.2+.9*pow(abs(flip),2.)+1.8*glint;col=mix(col,vec3(1,.97,.85),glint);}
 if(mode==2){float h=clamp((p.y+1.)*.5,0.,1.);I*=mix(1.5,.15,h)*(.6+.6*tw);col=mix(cb,ca,h);}
 if(mode==3)I*=1.45;
 if(mode==4){float r=pow(a.x,.75);col=mix(vec3(.8,.95,1),mix(cb,ca,smoothstep(.15,.8,r)),smoothstep(0.,.25,r));I*=.45+.5*tw+1.5*glint;}
 if(mode==5){float bl=pow(.5+.5*sin(TAU*(floor(4.+b.x*8.)*u+b.y)),3.);I*=.3+1.6*bl;}
 if(mode==6)I*=.75+.5*tw;
 if(mode==7){float s_=fract(a.z+u*floor(4.+b.y*4.));I=smoothstep(0.,.35,s_)*smoothstep(1.,.9,s_)*1.2;}
 if(mode==8){I*=.85+.45*abs(flip);}
 if(mode==9){float h=fract(b.x+p.y*.22+flip*.18+u);col=.55+.45*cos(TAU*(h+vec3(0,.33,.67)));I*=.2+.65*tw+2.*glint;col=mix(col,vec3(1),glint*.8);}
 if(mode==10)I*=.8;
 if(mode==11){I*=.75+.35*tw+glint;col=mix(col,vec3(1,.8,.85),glint*.6);}
 if(mode==12){I*=.45+.65*abs(flip);col=mix(ca,cb,b.x);}
 if(mode==13){float g=floor(b.x*7.),q_=u*4.+g/7.,f=fract(q_),id=g+7.*mod(floor(q_),4.);
  col=.55+.45*cos(TAU*(h1(id+13.)+vec3(0,.33,.67)));col=mix(col,vec3(1),exp(-f*14.));
  I=smoothstep(0.,.02,f)*pow(1.-f,1.6)*1.8*mix(1.,.4+1.2*tw,f);}
 if(mode==14){float k=floor(a.y*14.);I=k<.5?1.5:.95*pow(1.-k/14.,1.5);col=k<.5?cb:ca;
  seed=h1(floor(a.x*19.)*31.+floor(p.y/.042)+mod(floor(u*90.+b.x*9.),90.)*.37);}
 if(mode==15){col=b.x<.45?ca:(b.x<.82?cb:vec3(1,.2,.55));I=(.16+.3*b.z)*(.8+.2*W(3.,b.y));}
 if(mode==16){float gz=floor(float(gl_InstanceID)/48.)/49.;col=mix(ca,cb,clamp((p.y-(-1.05/(1.+gz*3.6)*1.15+.32))*2.8+.5,0.,1.));I=(1.25-gz*.8)*(.7+.3*tw+glint);}
 if(mode==17){if(b.w<.9){I*=.55+.8*tw+1.5*glint;}else{float f=fract(a.z+u*floor(4.+b.y*4.));I=smoothstep(0.,.03,f)*smoothstep(.55,.25,f)*3.;}}
 if(mode==18){I*=.5+.45*tw+1.5*glint;}
 if(mode==19)I*=.8+.3*tw;
 col*=I;uv=q;
 vec2 c=vec2(cos(ang),sin(ang));vec2 o=mat2(c.x,c.y,-c.y,c.x)*(q*sc);
 gl_Position=vec4((p.x+o.x)/aspect,p.y+o.y,0,1);}`;

const PF=`#version 300 es
precision highp float;
in vec2 uv;in vec3 col;in float soft,flip,seed;uniform int shape;out vec4 o;
float e(float d){float w=max(fwidth(d),soft*.55+.03);return 1.-smoothstep(-w,w,d);}
void main(){vec2 p=uv;float r=length(p),m=0.;vec3 c=col;
 if(shape==0){float d=abs(p.x+(seed-.5)*p.y*.5)*.9+abs(p.y)*(.75+.3*seed)-.72;d=max(d,max(abs(p.x)-.8,abs(p.y)-.7));m=e(d);c*=1.+.5*(1.-r);}
 else if(shape==1){vec2 k=abs(p)-vec2(.82,.52);m=e(max(k.x,k.y));c*=.55+.75*smoothstep(-.8,.8,p.x*flip+p.y*.6);}
 else if(shape==2){m=exp(-4.*p.y*p.y-2.5*p.x*p.x)*smoothstep(1.,.7,r)*1.4;c+=vec3(.5,.3,.1)*col.r*exp(-12.*r*r);}
 else if(shape==3){float an=atan(p.y,p.x),s=6.2831853/6.;an=mod(an+s*.5,s)-s*.5;vec2 k=r*vec2(cos(an),abs(sin(an)));
   float d=max(k.y-.055,k.x-.9);vec2 br=k-vec2(.45+.12*seed,0);float bx=dot(br,vec2(.6,.8)),by=dot(br,vec2(-.8,.6));
   d=min(d,max(abs(by)-.045,max(-bx,bx-.3)));d=min(d,r-.17);
   m=mix(e(d),e(r-.6)*.6,smoothstep(.12,.45,soft));}
 else if(shape==4){m=(exp(-14.*r*r)+.7*exp(-18.*abs(p.y)-3.*abs(p.x))*step(.5,seed)+.7*exp(-18.*abs(p.x)-3.*abs(p.y))*step(.5,seed))*smoothstep(1.,.6,r)*1.3;}
 else if(shape==5){m=(exp(-40.*r*r)*1.6+exp(-4.*r*r)*.45)*smoothstep(1.,.6,r);c+=exp(-60.*r*r)*col.g*.6;}
 else if(shape==6){float rim=smoothstep(.45,.82,r)*e(r-.86);float hl=e(length(p-vec2(-.32,.36))-.16);
   float h2=e(length(p-vec2(.28,-.36))-.09);m=rim*.9+hl*1.1+h2*.6+.07*e(r-.86);}
 else if(shape==7){m=exp(-6.*p.y*p.y)*smoothstep(1.,-.2,abs(p.x))*1.3;c+=col.b*smoothstep(0.,1.,p.x)*.4;}
 else if(shape==8){vec2 k=p;k.x*=1.25+.35*k.y;float d=length(k)-.82;d=max(d,.2-length((p-vec2(0,.98))*vec2(1.5,1)));
   m=e(d)*.85;c*=.6+.55*smoothstep(-.9,.8,p.y)+.25*exp(-60.*p.x*p.x)*step(p.y,.3);}
 else if(shape==9){vec2 A=vec2(0,.95),B=vec2(-.6-.3*seed,-.55),C=vec2(.55,-.2-.7*seed);
   float d=1e3,w=1.;vec2 V[3]=vec2[](A,B,C);
   for(int i=0;i<3;i++){vec2 ed_=V[(i+2)%3]-V[i],k=p-V[i];vec2 h=k-ed_*clamp(dot(k,ed_)/dot(ed_,ed_),0.,1.);d=min(d,dot(h,h));
     bvec3 q_=bvec3(p.y>=V[i].y,p.y<V[(i+2)%3].y,ed_.x*k.y>ed_.y*k.x);if(all(q_)||all(not(q_)))w=-w;}
   d=w*sqrt(d);float body=e(d);float edge=e(abs(d)-.045);c*=.45+.75*smoothstep(-1.,1.,p.x*flip+p.y*.4);m=body*.7+edge*.6;}
 else if(shape==10){m=exp(-3.*p.y*p.y)*smoothstep(1.,.2,abs(p.x))*.9;}
 else if(shape==11){vec2 k=p*1.3;k.y+=.12;float a_=k.x*k.x+k.y*k.y-1.,f=a_*a_*a_-k.x*k.x*k.y*k.y*k.y;
   float d=sign(f)*pow(abs(f),1./3.)*.5;m=e(d);c*=.65+.4*smoothstep(-.8,.9,p.y-p.x*.4);c+=vec3(.5,.25,.3)*col.r*exp(-22.*dot(p-vec2(-.32,.25),p-vec2(-.32,.25)));}
 else if(shape==12){float d=max(length(p-vec2(.62,0))-1.12,length(p+vec2(.62,0))-1.12);d+=.025*sin(p.y*22.)*step(.05,abs(p.x));
   float rib=exp(-900.*p.x*p.x),vein=smoothstep(.9,1.,cos((p.y-abs(p.x)*.9)*17.));
   float stem=e(max(abs(p.x)-.035,abs(p.y+.82)-.17));m=max(e(d),stem);c*=.65+.35*smoothstep(-.6,.6,p.x*flip)+.3*rib+.18*vein;}
 else if(shape==13){vec2 k=(p*vec2(1.25,1.05))*.5+.5;if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.){vec2 cell=floor(k*vec2(3,5));
   float on=step(.45,fract(sin(dot(cell,vec2(12.9,78.2))+seed*91.7)*43758.5));vec2 f=abs(fract(k*vec2(3,5))-.5);m=on*step(max(f.x,f.y),.42);}}
 else if(shape==14){vec2 k=abs(p);float hx=max(k.x*.866+k.y*.5,k.y);float d=mix(hx,r,.45)-.85;
   m=e(d)*(.7+.55*smoothstep(.4,.85,hx));}
 else if(shape==15){vec2 k=p-vec2(0,.28);float rr=length(k),an=atan(k.y,k.x);
   float ray=pow(abs(cos(an*11.+seed*6.)),40.)*smoothstep(.68,.25,rr)*.75;
   float tip=exp(-500.*pow(rr-.6,2.))*pow(abs(cos(an*11.+seed*6.)),3.)*.8;
   float stem=exp(-1400.*pow(p.x-.05*sin(p.y*3.),2.))*step(p.y,.28)*step(-.75,p.y);
   float pod=e(length((p-vec2(0,-.76))*vec2(2.6,1.))-.14);m=ray+tip+stem*.8+pod+exp(-60.*rr*rr);}
 o=vec4(c*m*(1.-.35*soft),1);}`;

const QV=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const BF=`#version 300 es
precision highp float;uniform sampler2D s;uniform vec2 d,res;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/res;vec3 c=texture(s,u).rgb*.227;
 for(int i=1;i<5;i++){float w=float[](.227,.194,.121,.054,.016)[i];c+=w*(texture(s,u+d*float(i)).rgb+texture(s,u-d*float(i)).rgb);}o=vec4(c,1);}`;
const CF=`#version 300 es
precision highp float;uniform sampler2D s,g1,g2;uniform vec2 res;uniform vec3 bg;uniform float bloom,t;uniform int mode;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/res,p=u-.5;
 vec3 c=texture(s,u).rgb+(texture(g1,u).rgb*1.1+texture(g2,u).rgb*1.4)*bloom;
 float w=sin(6.2831853*t/${T}.);
 vec3 back=bg*(.45+1.1*exp(-3.5*dot(p-vec2(.12*w,.08),p-vec2(.12*w,.08))));
 if(mode==2)back+=vec3(.09,.022,0)*pow(1.-u.y,4.);
 if(mode==4){vec2 k=(u-.5)*vec2(res.x/res.y,1.)*2.;back+=vec3(.05,.12,.3)*exp(-30.*dot(k,k));}
 c=back+c;c=c/(1.+.18*c);c*=1.-.5*dot(p,p);
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
 o=vec4(c,1);}`;

function prog(v,f){const p=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>U[n]??(U[n]=gl.getUniformLocation(p,n))}}
const P=prog(PV,PF),B=prog(QV,BF),C=prog(QV,CF);

const MAX=2400,vao=gl.createVertexArray();gl.bindVertexArray(vao);
function attr(loc,data,n,div){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(loc,div)}
let rs=7;const rnd=()=>(rs=(rs*48271)%2147483647)/2147483647;
attr(0,new Float32Array([-1,-1,1,-1,-1,1,1,1]),2,0);
attr(1,Float32Array.from({length:MAX*4},rnd),4,1);
attr(2,Float32Array.from({length:MAX*4},rnd),4,1);

let fbo=[],W=0,H=0;
function target(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
 for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}
function size(w){const h=Math.round(w*16/9);if(w===W)return;W=w;H=h;cv.width=w;cv.height=h;
 for(const x of fbo){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}
 fbo=[target(w,h),target(w>>2,h>>2),target(w>>2,h>>2),target(w>>3,h>>3),target(w>>3,h>>3)]}
const bind=(unit,tex)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)};
function blur(src,dst,dx,dy){gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.useProgram(B.p);bind(0,src.t);
 gl.uniform1i(B.u('s'),0);gl.uniform2f(B.u('res'),dst.w,dst.h);gl.uniform2f(B.u('d'),dx/dst.w,dy/dst.h);gl.drawArrays(gl.TRIANGLES,0,3)}
function draw(i,t){const[,mode,shape,n,sz,a,b,bg,bl]=F[i];const[s,q,q2,e,e2]=fbo;
 gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,s.f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(P.p);
 gl.uniform1f(P.u('t'),t);gl.uniform1f(P.u('size'),sz);gl.uniform1f(P.u('aspect'),9/16);gl.uniform1i(P.u('mode'),mode);gl.uniform1i(P.u('shape'),shape);
 gl.uniform3fv(P.u('ca'),a);gl.uniform3fv(P.u('cb'),b);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.disable(gl.BLEND);
 blur(s,q,1,0);blur(q,q2,0,1);blur(q2,q,1.6,0);blur(q,q2,0,1.6);blur(q2,e,1,0);blur(e,e2,0,1);blur(e2,e,2,0);blur(e,e2,0,2);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(C.p);bind(0,s.t);bind(1,q2.t);bind(2,e2.t);
 gl.uniform1i(C.u('s'),0);gl.uniform1i(C.u('g1'),1);gl.uniform1i(C.u('g2'),2);gl.uniform2f(C.u('res'),W,H);gl.uniform3fv(C.u('bg'),bg);
 gl.uniform1f(C.u('bloom'),bl);gl.uniform1f(C.u('t'),t);gl.uniform1i(C.u('mode'),mode);gl.drawArrays(gl.TRIANGLES,0,3)}


size(_w);
return (_u)=>{const _t=_u*30;draw(_i,_t);}
}