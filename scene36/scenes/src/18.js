window.initialize=async function(_out,_w,_h,_i){

const T=30;
// motions
const FALL=0,RISE=1,WANDER=2,BURST=3,WARP=4,TWINKLE=5,HANG=6;
// shapes
const DOT=0,FLAKE=1,STAR=2,RECT=3,RING=4,LANTERN=5,HEART=6,PETAL=7,LEAF=8,SHARD=9,STREAK=10,RIBBON=11,BULB=12;
// layer: [motion, shape, count, size, colourA, colourB, speed]
const gold=[1,.62,.14],cream=[1,.93,.65],white=[1,1,1],ice=[.55,.8,1];
const dust=(c,n=350,m=FALL)=>[m,DOT,n,.006,c,white,2];
// name, background, colour1, colour2, colour3, layers, bloom
const F=[
["Emerald Spotlights",0,[.001,.012,.008],[0,.42,.24],[.5,1,.7],[[FALL,FLAKE,55,.045,[.8,.95,.92],white,2],dust([.4,1,.7])],.9],
["Sapphire Aurora",1,[.003,.006,.035],[.05,.35,.8],[.1,.9,.6],[[FALL,STAR,80,.036,ice,white,1],dust(ice,500,TWINKLE)],1.1],
["Violet Stage",2,[.015,.002,.03],[.55,.1,.85],[.2,.3,1],[[FALL,RECT,190,.022,gold,cream,4],dust(gold,250)],.9],
["Moonlit Snowfield",3,[.004,.012,.04],[.14,.26,.5],[.85,.9,1],[[FALL,FLAKE,45,.034,ice,white,2],[FALL,DOT,650,.010,[.8,.88,1],white,3]],.8],
["Gold Curtain",4,[.03,.012,0],[.62,.34,.03],[1,.8,.35],[[RISE,RING,120,.030,gold,cream,3],dust(cream,450,RISE)],.8],
["Lantern Dusk",5,[.025,.004,.04],[.45,.08,.22],[1,.42,.15],[[RISE,LANTERN,34,.11,[1,.25,.04],[1,.62,.15],1],dust(gold,220,TWINKLE)],.9],
["Deep Water Light",6,[0,.012,.03],[0,.3,.42],[.45,1,.95],[[RISE,RING,110,.028,[.4,.9,1],white,3],dust([.4,1,.9],300,WANDER)],.9],
["Rose Sunburst",7,[.05,.002,.018],[.8,.07,.28],[1,.6,.6],[[RISE,HEART,75,.046,[1,.1,.25],[1,.65,.72],2],dust([1,.6,.7])],.8],
["Hearth Embers",8,[.016,.003,0],[.75,.18,0],[1,.48,.04],[[RISE,DOT,420,.012,[1,.22,.02],[1,.75,.25],6],dust([1,.5,.1],250,RISE)],.8],
["Firefly Pines",9,[.002,.014,.02],[.05,.22,.22],[.7,.95,.8],[[WANDER,DOT,130,.022,[.6,1,.2],[1,.9,.3],1],dust([.6,.9,.8],220,TWINKLE)],1.5],
["Harbour Fireworks",10,[.003,.004,.025],[.08,.07,.22],[1,.7,.35],[[BURST,STAR,1600,.027,white,white,1],dust(ice,250,TWINKLE)],1.2],
["Copper Bokeh",11,[.022,.007,.002],[.55,.2,.05],[1,.55,.25],[[WANDER,STAR,85,.042,[1,.55,.2],cream,1],dust(gold,800,WANDER)],1.0],
["Ice Prism",12,[.001,.012,.03],[.05,.45,.65],[.7,.95,1],[[FALL,SHARD,90,.042,[.45,.85,1],white,2],dust(ice)],1.0],
["Neon Horizon",13,[.012,0,.035],[.9,.05,.55],[.1,.8,1],[[FALL,STREAK,110,.05,[1,.3,.8],[.3,.9,1],7],dust(white,300,TWINKLE)],1.2],
["Garland Evening",14,[.006,.012,.018],[.12,.16,.2],[1,.66,.25],[[HANG,BULB,66,.040,white,white,1],[FALL,DOT,450,.011,[.85,.9,1],white,2]],1.1],
["Marigold Celebration",15,[.04,.006,.012],[.85,.25,0],[1,.75,.1],[[FALL,PETAL,130,.040,[1,.32,0],[1,.75,.02],3],dust(gold)],.8],
["Crescent Night",16,[.002,.008,.03],[.04,.2,.32],[1,.82,.45],[[HANG,LANTERN,9,.12,[.95,.5,.08],[1,.75,.3],1],[TWINKLE,STAR,150,.020,gold,cream,1]],1.0],
["Silver Streamers",17,[.008,.009,.014],[.2,.24,.34],[.85,.9,1],[[FALL,RIBBON,55,.085,[.6,.68,.8],white,2],[FALL,RECT,150,.015,[.65,.75,.95],white,3],dust(white,250)],.8],
["Autumn Shafts",18,[.018,.008,0],[.62,.27,.02],[1,.8,.4],[[FALL,LEAF,70,.055,[.8,.14,.01],[1,.62,.04],2],dust(cream,300,WANDER)],.7],
["Nebula Voyage",19,[.004,.001,.014],[.4,.06,.5],[0,.45,.65],[[WARP,STREAK,500,.008,[.7,.55,1],white,4],dust(white,400,TWINKLE)],.8]];

const cv=_out,$=id=>document.getElementById(id);
const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
if(!gl){$('msg').textContent='This browser cannot run WebGL 2, so the loops cannot be shown.';throw 0}

const QV=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const HEAD=`#version 300 es
precision highp float;precision highp int;
#define TAU 6.28318530718
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;
// backgrounds. u runs 0..1 over one loop; every time term is periodic in u
const BG=HEAD+`
uniform float u;uniform vec2 res;uniform int mode;uniform vec3 c1,c2,c3;out vec4 o;
vec2 loopv(float k,float r){return vec2(cos(TAU*u*k),sin(TAU*u*k))*r;}
float rays(vec2 p,vec2 src,float freq,float seed){vec2 d=p-src;float a=atan(d.x,-d.y);
 float n=vn(vec2(a*freq+seed,0)+loopv(1.,.9))*.65+vn(vec2(a*freq*2.7-seed,3)+loopv(2.,.8))*.35;
 return pow(n,3.2)*2.6*exp(-.55*length(d));}
float disc(vec2 p,float r,float w){return smoothstep(r+w,r-w,length(p));}
void main(){
 vec2 q=gl_FragCoord.xy/res;vec2 p=(q-.5)*2.;p.x*=res.x/res.y;
 vec3 c=c1*(.55+.75*q.y);
 if(mode==0){float a=rays(p,vec2(-1.35+.15*sin(TAU*u),1.35),11.,1.),b=rays(p,vec2(1.35-.15*sin(TAU*u),1.35),11.,7.);
   c+=c2*(a+b)+c3*pow(a*b,1.2)*.4+c2*.6*exp(-3.*length(p-vec2(0,-1.25))*length(p-vec2(0,-1.25))*.4);}
 else if(mode==1){for(int i=0;i<4;i++){float f=float(i);
   float y=.45-.2*f+.3*fbm(vec2(p.x*.9+f*3.,f)+loopv(1.,.7))+.1*sin(p.x*2.+f+TAU*u);
   float d=p.y-y;float band=exp(-d*d*(d>0.?9.:220.));float str=.45+.9*vn(vec2(p.x*14.+f*9.,f)+loopv(2.,1.4));
   c+=mix(c3,c2,clamp(d*2.+f*.25,0.,1.))*band*str*.35;}}
 else if(mode==2){for(int i=0;i<5;i++){float f=float(i);vec2 src=vec2((f-2.)*.72,1.3);
   float an=.45*sin(TAU*u*(1.+mod(f,2.))+f*1.7);vec2 d=p-src;float a=atan(d.x,-d.y)-an;
   c+=mix(c2,c3,mod(f,2.))*exp(-a*a*70.)*exp(-.5*length(d))*.7;c+=vec3(1)*exp(-90.*length(d))*.8;}
   c+=c2*.35*exp(-6.*abs(p.y+.95));}
 else if(mode==3){vec2 m=p-vec2(1.05,.5);c+=c2*(1.-q.y)*.45+c3*disc(m,.2,.006)*(.75+.35*fbm(m*9.))+c2*exp(-3.*length(m))*.9;
   for(int i=0;i<3;i++){float f=float(i);float h=-.35-.22*f+.28*fbm(vec2(p.x*.8+f*5.,f));
     float m_=smoothstep(.006,-.006,p.y-h);vec3 snow=mix(c2*1.25,c2*.45,f/2.)+c3*.22*exp(-9.*(h-p.y))*(1.-f*.3);c=mix(c,snow*(.75+.25*fbm(p*4.+f)),m_);}}
 else if(mode==4){float x=p.x*5.+1.3*fbm(vec2(p.x*1.4,p.y*.4)+loopv(1.,.35))+.25*sin(p.y*1.7+TAU*u);
   float fold=.5+.5*cos(x*2.3);fold=pow(fold,1.6)*(.7+.3*cos(x*.71+1.));
   c=c1+c2*fold*(.2+.8*smoothstep(-1.2,.7,p.y))+c3*pow(fold,5.)*.25;
   float sp=p.x-1.2*sin(TAU*u);c*=.55+.85*exp(-sp*sp*1.1-.4*(p.y+.1)*(p.y+.1));}
 else if(mode==5){c=mix(c3*.55,c2*.6,smoothstep(0.,.35,q.y));c=mix(c,c1,smoothstep(.3,1.,q.y));
   c+=c3*.35*smoothstep(.55,.75,fbm(vec2(p.x*1.2,p.y*5.)+loopv(1.,.25)))*(1.-q.y)*step(.25,q.y);
   float h=-.62+.2*fbm(vec2(p.x*1.3,2.));c=mix(c,c1*.35,smoothstep(.005,-.005,p.y-h));
   if(p.y<-.82){float s=vn(vec2(p.x*9.,p.y*60.)+loopv(2.,1.2));c=c1*.5+c3*.5*smoothstep(.62,.9,s)*(1.-smoothstep(0.,1.3,abs(p.x)));}}
 else if(mode==6){c=mix(c1,c2*.75,pow(q.y,1.7));c+=c3*rays(p,vec2(.3*sin(TAU*u),2.1),18.,3.)*.55*q.y;
   vec2 w=p*3.+vec2(fbm(p*2.+loopv(1.,.6)),fbm(p*2.+9.+loopv(1.,.6)))*2.;
   float ca=pow(1.-abs(2.*fbm(w)-1.),9.);c+=c3*ca*.22*smoothstep(.2,1.,q.y);
   c*=1.-.6*smoothstep(.01,-.01,p.y+.78-.22*fbm(vec2(p.x*2.3,4.)));}
 else if(mode==7){vec2 d=p-vec2(0,-.15);float a=atan(d.y,d.x),r=length(d);
   float s=smoothstep(-.15,.15,sin(a*18.+TAU*u*2.));c=mix(c1,c2*.55,exp(-r*.9))+c2*s*.22*smoothstep(.1,.5,r)*exp(-r*.45);
   c+=c3*exp(-r*r*5.)*(.45+.08*sin(TAU*u*6.));}
 else if(mode==8){float y=q.y;float f=fbm(vec2(p.x*2.2,p.y*1.6)-vec2(0,0)+loopv(3.,.6)+vec2(0,fbm(p*2.+loopv(2.,.8))));
   float fl=smoothstep(.45,1.15,f+(1.-y)*.55-.34);c+=mix(c2*.7,c3,fl*fl)*fl*(1.-y)*.75+c2*exp(-3.6*y)*.35;
   c*=1.-.75*smoothstep(.0,1.9,abs(p.x))*y;}
 else if(mode==9){vec2 m=p-vec2(-.9,.55);c+=c2*(1.-q.y)*.8+c3*disc(m,.13,.01)*.8+c2*exp(-2.2*length(m))+c3*rays(p,vec2(-.9,.55),9.,5.)*.07;
   for(int L=0;L<3;L++){float f=float(L);float sc=5.5-f*1.5;float x=p.x*sc+f*7.3;float m_=0.;
     for(int k=-1;k<=1;k++){float id=floor(x)+float(k);float dx=x-id-.5-(h1(id+f*20.)-.5)*.6;
       float top=-.15-.24*f+.4*h1(id*3.1+f);float t=(top-p.y)*sc;float w=t*.24*(.72+.28*fract(t*2.6));
       if(t>0.)m_=max(m_,smoothstep(w+.03,w-.03,abs(dx)));}
     m_=max(m_,step(p.y,-.55-.18*f));c=mix(c,mix(c2*.5,c1*.25,f/2.),m_);}
   c+=c2*.45*exp(-pow((p.y+.55)*4.,2.))*fbm(vec2(p.x*1.5,p.y*4.)+loopv(1.,.5));}
 else if(mode==10){c+=c2*(1.-q.y)*.7;
   float x=p.x*9.;float id=floor(x);float h=-.66+.32*h1(id)*h1(id+9.)+.08;
   if(p.y>-.72&&p.y<h){c=c1*.5;vec2 w=vec2(x*4.,p.y*38.);vec2 cell=floor(w);vec2 f=fract(w);
     c+=c3*.55*step(.72,h2(cell))*step(.25,f.x)*step(f.x,.75)*step(.3,f.y)*step(f.y,.8);}
   if(p.y<=-.72){float s=vn(vec2(p.x*7.,p.y*55.)+loopv(3.,1.5));c=c1*.8+c3*.28*smoothstep(.6,.92,s)*step(.4,h1(floor(p.x*9.)));}}
 else if(mode==11){c+=c2*.25*fbm(p*1.4+loopv(1.,.5));
   for(int i=0;i<34;i++){float f=float(i);vec2 ctr=vec2((h1(f)-.5)*3.7,(h1(f+40.)-.5)*2.2)+loopv(1.,.1)*(h1(f+7.)-.5)*3.;
     float r=.05+.16*h1(f+80.);float d=length(p-ctr);float ring=smoothstep(r+.012,r-.012,d)*(.65+.45*smoothstep(r*.55,r,d));
     c+=mix(c2,c3,h1(f+3.))*ring*(.11+.11*sin(TAU*(u*(1.+floor(h1(f+5.)*3.))+h1(f))));}}
 else if(mode==12){vec2 src=vec2(0,-1.55);vec2 d=p-src;float a=atan(d.x,d.y)+.12*sin(TAU*u);
   float fan=pow(.5+.5*cos(a*24.),4.)+.6*pow(.5+.5*cos(a*11.+2.),8.);
   c+=c2*fan*exp(-.55*length(d))*.9+c3*exp(-2.4*length(d-vec2(0,.45)))*.75;
   c+=.09*(.5+.5*cos(TAU*(a*1.2+u)+vec3(0,2,4)))*fan*exp(-.4*length(d));}
 else if(mode==13){float hz=-.22;c=mix(c2*.42,c1,smoothstep(hz,.75,p.y));
   vec2 s=p-vec2(0,.12);float sun=disc(s,.42,.006)*step(.5,fract(s.y*13.)+smoothstep(-.1,.3,s.y));
   c=mix(c,mix(c2,vec3(1,.75,.2),smoothstep(-.3,.4,s.y)),sun);c+=c2*exp(-4.*length(s))*.45;
   if(p.y<hz){float z=.35/(hz-p.y);float gx=abs(fract(p.x*z*2.)-.5),gz=abs(fract(z*2.+u*24.)-.5);
     float l=max(smoothstep(.46,.5,gx),smoothstep(.44,.5,gz));c=c1*.6+c3*l*exp(-z*.22)+c2*.5*exp(-30.*(hz-p.y));}}
 else if(mode==14){c=mix(c2*.5,c1,q.y);c+=c3*.22*exp(-2.5*length(p-vec2(0,-1.1)));
   for(int k=0;k<3;k++){float f=float(k);float y=.82-.38*f+.17*pow(sin(p.x*2.3+f*1.9),2.)*-1.+.012*sin(TAU*u*2.+p.x*3.+f);
     c=mix(c,vec3(.02,.03,.02),smoothstep(.008,.002,abs(p.y-y)));}
   c=mix(c,c1*.35,smoothstep(.006,-.006,p.y+.82-.12*fbm(vec2(p.x*2.,8.))));}
 else if(mode==15){vec2 d=p-vec2(0,1.45);float a=atan(d.x,-d.y);
   c+=c2*pow(vn(vec2(a*16.,0)+loopv(1.,1.)),2.4)*1.5*exp(-.6*length(d))+c3*exp(-2.*length(d))*.8;
   vec2 m=p-vec2(0,-1.3);float r=length(m),an=atan(m.y,m.x)+TAU*u/12.;
   float ringA=smoothstep(.012,0.,abs(r-.78-.05*pow(abs(cos(an*12.)),.5)))+smoothstep(.01,0.,abs(r-.6-.07*abs(sin(an*9.))))+smoothstep(.008,0.,abs(r-.45));
   float dots=smoothstep(.03,.015,length(vec2((fract(an*24./TAU)-.5)*r*TAU/24.,r-.96)));
   c+=c3*(ringA+dots)*.55;}
 else if(mode==16){vec2 m=p-vec2(-.95,.38);float cres=disc(m,.27,.005)*(1.-disc(m-vec2(.13,.07),.25,.005));
   c+=c2*(1.-q.y)+c3*cres+c3*exp(-4.5*length(m-vec2(-.07,0)))*.35;c+=c2*.25*fbm(p*vec2(1.2,3.)+loopv(1.,.3))*(1.-q.y);
   float x=p.x*1.6;float id=floor(x);float f=fract(x)-.5;float base=-.74+.1*h1(id);
   float dome=length(vec2(f,(p.y-base)*1.5))-.2*step(.45,h1(id+4.));
   float tower=max(abs(f-.33)-.035,p.y-base-.22);float b=min(min(dome,tower),p.y-base);
   c=mix(c,c1*.3,smoothstep(.006,-.006,b));}
 else if(mode==17){c+=c2*.5*exp(-1.2*length(p*vec2(.6,1.)));
   for(int i=0;i<3;i++){float f=float(i);float x=p.x-1.3*sin(TAU*u+f*2.1)-p.y*(f-1.)*.45;c+=c3*exp(-x*x*9.)*.10;}
   vec2 cell=floor(p*38.);float g=step(.985,h2(cell))*pow(.5+.5*sin(TAU*(u*14.+h2(cell+3.))),12.);c+=c3*g*.8;}
 else if(mode==18){c=mix(c1,c2*.55,pow(q.y,1.4));c+=c3*rays(p+vec2(0,0),vec2(-1.7,1.5),13.,2.)*.55;
   c+=c3*exp(-2.2*length(p-vec2(-1.7,1.05)))*.8;
   float x=p.x*2.6+.4*vn(vec2(p.y*2.,p.x));float id=floor(x);float w=.06+.1*h1(id);
   float tr=smoothstep(w+.03,w-.03,abs(fract(x)-.5))*step(.45,h1(id+2.));c=mix(c,c1*.55,tr*.85);
   c=mix(c,c1*.4,smoothstep(.01,-.01,p.y+.8-.14*fbm(vec2(p.x*2.5,1.))));}
 else{vec2 w=p*1.1+loopv(1.,.25);float n=fbm(w+fbm(w*1.7+loopv(1.,.2))*1.8),m=fbm(w*1.6+7.);
   c+=c2*pow(n,2.5)*2.2+c3*pow(m,3.)*2.+vec3(.2,.12,.25)*exp(-7.*dot(p,p));}
 o=vec4(c,1);}`;
const PV=HEAD+`
layout(location=0) in vec2 q;layout(location=1) in vec4 a;layout(location=2) in vec4 b;
uniform float u,size,speed,aspect;uniform int motion,shape,count;uniform vec3 ca,cb;
out vec2 uv;out vec3 col;out float soft,flip,seed;
float W(float n,float ph){return sin(TAU*(n*u+ph));}
float wr(float v,float h){return mod(v+h,2.*h)-h;}
vec3 pos(float u){
 #define S(n,ph) sin(TAU*((n)*u+(ph)))
 float z=mix(.6,2.4,pow(a.z,.6)),X=aspect+.15,Y=1.2;float x=(a.x*2.-1.)*X,y=(a.y*2.-1.)*Y;float cyc=max(1.,floor(speed/z+.5));
 if(motion==0){y=wr(y-u*cyc*2.*Y,Y);x+=.07*S(2.,b.x)/z+.02*S(5.,b.y);}
 else if(motion==1){y=wr(y+u*cyc*2.*Y,Y);x+=.07*S(2.,b.x)/z+.02*S(6.,b.y);}
 else if(motion==2){x+=.14*S(1.,b.x)+.05*S(3.,b.y);y+=.1*S(2.,b.z)+.04*S(4.,b.w);}
 else if(motion==3){float per=float(gl_InstanceID%7),s=fract(u*5.+per/7.),id=per+7.*mod(floor(u*5.+per/7.),5.);
   vec2 c=vec2((h1(id)-.5)*aspect*1.6,.1+h1(id+31.)*.65);float an=a.x*TAU,R=(.3+.25*h1(id+57.))*(b.w<.3?.55:1.)*(.8+.2*a.y);
   return vec3(c+vec2(cos(an),sin(an))*R*(1.-exp(-4.5*s))-vec2(0,.3*s*s),1.2);}
 else if(motion==4){float s=fract(a.z+u*floor(speed+b.y*4.));float an=a.x*TAU;float r=.05+.45*a.y;z=mix(3.,.14,s);return vec3(vec2(cos(an),sin(an))*r/z,z);}
 else if(motion==6){
   if(shape==12){float row=float(gl_InstanceID%3),k=float(gl_InstanceID/3);float n=float(count/3);x=((k+.5)/n*2.-1.)*aspect*1.04;
     y=.82-.38*row-.17*pow(sin(x*2.3+row*1.9),2.)+.012*S(2.,(x*3.+row)/TAU)-.032;return vec3(x,y,1.2);}
   float k=float(gl_InstanceID);x=((k+.5)/float(count)*2.-1.)*aspect*.96+(a.x-.5)*.08;float len=.12+a.y*(shape==5&&count<12?.55:.4);
   float sw=.09*S(2.+mod(k,3.),b.x);return vec3(x+sw*len,1.-len,1.2);}
 return vec3(x,y,z);}
void main(){
 vec3 p=pos(u);float z=p.z;seed=b.w;
 float s=size*(.5+.85*b.y*b.y)/z*1.2;
 if(motion==6)s=size*(shape==12?.85:1.);
 float blur=(motion==4||motion==6)?0.:abs(z-1.2)*(z<1.2?.03:.006);
 if(shape==0&&b.z>.95&&motion!=3)blur+=.012;
 float S_=s+blur;soft=clamp(blur/S_,0.,1.);
 float spin=floor(2.+b.x*6.);flip=cos(TAU*(spin*u+b.z));
 float ang=TAU*(b.y+floor(b.x*5.-2.)*u);vec2 sc=vec2(S_);
 if(shape==3)sc*=vec2(1.2,max(.14,abs(flip)));
 if(shape==7||shape==8)sc*=vec2(max(.3,abs(flip)),1.);
 if(shape==5){ang=0.;sc*=vec2(.72,1.);}
 if(shape==6)ang=.35*W(3.,b.y);
 if(shape==4||shape==12)ang=0.;
 if(shape==2)ang=(b.z-.5)*.6+TAU*u*floor(b.x*3.-1.)*.5*0.;
 if(shape==11){ang=(b.x-.5)*1.4+.3*W(2.,b.y);sc*=vec2(.55,1.25);}
 if(motion==6&&shape!=12){ang=atan(.09*W(2.+mod(float(gl_InstanceID),3.),b.x))*-1.;}
 if(shape==10){vec3 p2=pos(u-.0006);vec2 v=p.xy-p2.xy;float l=length(v);if(l>.4){v=vec2(0,-.001);l=.001;}
   ang=atan(v.y,v.x);sc=vec2(S_+min(l*1.6,.22),S_*.6);}
 float tw=.55+.45*sin(TAU*(floor(5.+b.x*20.)*u+b.z));
 float glint=pow(max(0.,sin(TAU*(floor(3.+b.y*12.)*u+b.x))),24.);
 float I=(1./(1.+.45*max(0.,z-1.)))*mix(1.,.55,soft);col=mix(ca,cb,b.x*b.x);
 if(shape==0)I*=.35+.8*tw+glint;
 if(shape==1)I*=.85+.3*tw;
 if(shape==2)I*=motion==5?.15+1.1*tw*tw:.55+.65*tw;
 if(shape==3){I*=.35+.8*flip*flip+1.6*glint;col=mix(col,vec3(1),glint*.7);}
 if(shape==9)I*=.4+.6*tw+1.5*glint;
 if(shape==11)I*=.7+.3*tw+glint;
 if(motion==3){float per=float(gl_InstanceID%7),f=fract(u*5.+per/7.),id=per+7.*mod(floor(u*5.+per/7.),5.);
   col=.55+.45*cos(TAU*(h1(id+13.)+vec3(0,.33,.67)));col=mix(col,vec3(1),exp(-f*14.));
   I=smoothstep(0.,.02,f)*pow(1.-f,1.6)*1.8*mix(1.,.3+1.4*tw,f);}
 if(motion==4){float f=fract(a.z+u*floor(speed+b.y*4.));I=smoothstep(0.,.35,f)*smoothstep(1.,.9,f)*1.3;}
 if(shape==12){int k=(gl_InstanceID/3+gl_InstanceID%3)%5;vec3 pal[5]=vec3[](vec3(1,.2,.15),vec3(1,.7,.15),vec3(.2,1,.4),vec3(.2,.55,1),vec3(1,.3,.75));
   col=pal[k];I=.55+.75*smoothstep(-.3,.7,sin(TAU*(u*10.+float(gl_InstanceID)*.21)));}
 if(shape==5)I=.9+.1*W(9.,b.z);
 col*=I;uv=q;
 if(motion==6&&shape!=12&&q.y>0.&&q.x==0.){}
 vec2 c=vec2(cos(ang),sin(ang));vec2 off=mat2(c.x,c.y,-c.y,c.x)*(q*sc);
 gl_Position=vec4((p.x+off.x)/aspect,p.y+off.y,0,1);}`;
const PF=`#version 300 es
precision highp float;precision highp int;
in vec2 uv;in vec3 col;in float soft,flip,seed;uniform int shape;out vec4 o;
float e(float d){float w=max(fwidth(d),soft*.55+.03);return 1.-smoothstep(-w,w,d);}
void main(){vec2 p=uv;float r=length(p),m=0.,cover=0.;vec3 c=col;
 if(shape==0){m=(exp(-9.*r*r)+.3*exp(-2.5*r*r))*smoothstep(1.,.7,r);m=mix(m,e(r-.7)*.55,smoothstep(.2,.6,soft));}
 else if(shape==1){float an=atan(p.y,p.x),s=6.2831853/6.;an=mod(an+s*.5,s)-s*.5;vec2 k=r*vec2(cos(an),abs(sin(an)));
   float d=max(k.y-.05,k.x-.86);for(int i=0;i<2;i++){vec2 br=k-vec2(i==0?.38:.62,0);float x=dot(br,vec2(.55,.84)),y=dot(br,vec2(-.84,.55));d=min(d,max(abs(y)-.038,max(-x,x-(i==0?.3:.2))));}
   d=min(d,r-.15);m=mix(e(d),e(r-.6)*.55,smoothstep(.2,.55,soft))+.22*exp(-3.*r*r)*smoothstep(1.,.6,r);}
 else if(shape==2){m=(exp(-18.*r*r)*1.3+exp(-22.*abs(p.y)-3.5*abs(p.x))+exp(-22.*abs(p.x)-3.5*abs(p.y)))*smoothstep(1.,.6,r);}
 else if(shape==3){vec2 k=abs(p)-vec2(.8,.5);m=e(max(k.x,k.y));c*=.6+.7*smoothstep(-.8,.8,p.x*flip+p.y*.6);cover=m*.9;}
 else if(shape==4){float rim=smoothstep(.45,.82,r)*e(r-.86);m=rim*.9+e(length(p-vec2(-.32,.36))-.15)*1.1+e(length(p-vec2(.28,-.36))-.08)*.6+.08*e(r-.86);}
 else if(shape==5){vec2 k=p-vec2(0,.02);float wdt=.66-.2*pow(abs(k.y/.62),2.6);float body=e(max(abs(k.x)-wdt,abs(k.y)-.6));
   float cap=e(max(abs(p.x)-.32,abs(abs(k.y)-.66)-.07));float rib=1.-.3*pow(abs(cos(k.x/wdt*4.7)),10.);
   float tas=e(max(abs(p.x)-.025,abs(p.y+.86)-.13));float cord=e(abs(p.x)-.02)*step(.7,p.y)*.6;
   float inner=exp(-3.*dot(k*vec2(1.3,1.),k*vec2(1.3,1.)));
   c=body*(col*(.55+.9*inner)*rib+vec3(1,.7,.3)*inner*.5)+(cap+tas)*(1.-body)*vec3(.55,.3,.08)+cord*vec3(.4,.3,.15);
   float halo=exp(-3.5*r*r)*smoothstep(1.,.5,r)*.22;cover=max(body,max(cap,tas));o=vec4(c+col*halo*(1.-body),cover);return;}
 else if(shape==6){vec2 k=p*1.3;k.y+=.12;float a_=k.x*k.x+k.y*k.y-1.,f=a_*a_*a_-k.x*k.x*k.y*k.y*k.y;
   m=e(sign(f)*pow(abs(f),1./3.)*.5);c*=.6+.45*smoothstep(-.8,.9,p.y-p.x*.4);c+=vec3(.5,.3,.3)*col.r*exp(-22.*dot(p-vec2(-.32,.25),p-vec2(-.32,.25)));cover=m*.85;}
 else if(shape==7){vec2 k=p;k.x*=1.3+.35*k.y;float d=max(length(k)-.82,.2-length((p-vec2(0,.98))*vec2(1.5,1)));
   m=e(d);c*=.55+.6*smoothstep(-.9,.8,p.y)+.2*exp(-60.*p.x*p.x);cover=m*.85;}
 else if(shape==8){float d=max(length(p-vec2(.62,0))-1.12,length(p+vec2(.62,0))-1.12)+.03*sin(p.y*22.)*step(.05,abs(p.x));
   float rib=exp(-900.*p.x*p.x),vein=smoothstep(.9,1.,cos((p.y-abs(p.x)*.9)*17.));
   m=max(e(d),e(max(abs(p.x)-.035,abs(p.y+.82)-.17)));c*=.65+.35*smoothstep(-.6,.6,p.x*flip)+.3*rib+.2*vein;cover=m*.92;}
 else if(shape==9){vec2 k=vec2(abs(p.x)/(.4+.25*seed),abs(p.y)/.95);float d=(k.x+k.y-1.)*.4;m=e(d)*(.35+.4*step(0.,p.x*p.y*flip))+e(abs(d)-.025)*.7;}
 else if(shape==10){m=exp(-6.*p.y*p.y)*smoothstep(1.,-.3,abs(p.x))*1.2;}
 else if(shape==11){float cx=.45*sin(p.y*5.+seed*6.+flip*2.);float wdt=.11+.1*abs(cos(p.y*5.+seed*6.));
   m=e(abs(p.x-cx)-wdt)*smoothstep(1.,.75,abs(p.y));c*=.35+1.*abs(cos(p.y*5.+seed*6.+flip));cover=m*.8;}
 else{float bulb=e(length(p*vec2(1.25,1.)-vec2(0,-.1))-.36);float capm=e(max(abs(p.x)-.13,abs(p.y-.3)-.12));
   float halo=exp(-4.5*r*r)*smoothstep(1.,.6,r)*.5;
   c=bulb*(col*1.1+.5*exp(-30.*r*r))+capm*(1.-bulb)*vec3(.08,.1,.09)+col*halo;o=vec4(c,max(bulb,capm));return;}
 float fade=1.-.3*soft;o=vec4(c*m*fade,cover*fade);}`;
// cords for hanging lanterns
const LV=`#version 300 es
precision highp float;uniform float u,aspect;uniform int count;
float h(float n){return fract(sin(n)*43758.5453);}
layout(location=1) in vec4 a;layout(location=2) in vec4 b;
void main(){float k=float(gl_InstanceID);float x=((k+.5)/float(count)*2.-1.)*aspect*.96+(a.x-.5)*.08;float len=.12+a.y*(count<12?.55:.4);
 float sw=.09*sin(6.2831853*((2.+mod(k,3.))*u+b.x));vec2 p=gl_VertexID==0?vec2(x,1.05):vec2(x+sw*len,1.-len);
 gl_Position=vec4(p.x/aspect,p.y,0,1);}`;
const LF=`#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(.28,.19,.08,.8);}`;
const BF=`#version 300 es
precision highp float;uniform sampler2D s;uniform vec2 d,res;out vec4 o;
void main(){vec2 v=gl_FragCoord.xy/res;vec3 c=texture(s,v).rgb*.227;float w[4]=float[](.194,.121,.054,.016);
 for(int i=0;i<4;i++){vec2 k=d*float(i+1);c+=w[i]*(texture(s,v+k).rgb+texture(s,v-k).rgb);}o=vec4(c,1);}`;
const BR=`#version 300 es
precision highp float;uniform sampler2D s;uniform vec2 res;out vec4 o;
void main(){vec3 c=texture(s,gl_FragCoord.xy/res).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.3,.85,l),1);}`;
const CF=`#version 300 es
precision highp float;uniform sampler2D s,g1,g2;uniform vec2 res;uniform float bloom;out vec4 o;
void main(){vec2 v=gl_FragCoord.xy/res,p=v-.5;vec3 c=texture(s,v).rgb+(texture(g1,v).rgb*.9+texture(g2,v).rgb*1.2)*bloom;
 c=c/(1.+.15*c);c*=1.-.55*dot(p,p);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;o=vec4(c,1);}`;

function prog(v,f){const p=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>U[n]??(U[n]=gl.getUniformLocation(p,n))}}
let B,P,L,H,X,C,vao,fbo,W=0,Ht=0;
function init(){B=prog(QV,BG);P=prog(PV,PF);L=prog(LV,LF);H=prog(QV,BF);X=prog(QV,BR);C=prog(QV,CF);
 vao=gl.createVertexArray();gl.bindVertexArray(vao);let rs=19;const rnd=()=>(rs=(rs*48271)%2147483647)/2147483647;
 const attr=(loc,data,n,div)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(loc,div)};
 attr(0,new Float32Array([-1,-1,1,-1,-1,1,1,1]),2,0);attr(1,Float32Array.from({length:8000},rnd),4,1);attr(2,Float32Array.from({length:8000},rnd),4,1);fbo=null;W=0}
function target(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
 for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}
function size(w){const h=Math.round(w*9/16);if(w===W&&fbo)return;W=w;Ht=h;cv.width=w;cv.height=h;
 for(const x of fbo||[]){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}
 fbo=[target(w,h),target(w>>2,h>>2),target(w>>2,h>>2),target(w>>3,h>>3),target(w>>3,h>>3)]}
const bind=(unit,tex)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)};
function pass(pr,dst,src){gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.useProgram(pr.p);bind(0,src.t);gl.uniform1i(pr.u('s'),0);gl.uniform2f(pr.u('res'),dst.w,dst.h)}
function blur(src,dst,x,y){pass(H,dst,src);gl.uniform2f(H.u('d'),x/dst.w,y/dst.h);gl.drawArrays(gl.TRIANGLES,0,3)}
function draw(i,t){const[,mode,c1,c2,c3,layers,bloom]=F[i],u=(((t/T)%1)+1)%1;const[s,q,q2,e,e2]=fbo;
 gl.bindVertexArray(vao);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,s.f);gl.viewport(0,0,W,Ht);
 gl.useProgram(B.p);gl.uniform1f(B.u('u'),u);gl.uniform2f(B.u('res'),W,Ht);gl.uniform1i(B.u('mode'),mode);gl.uniform3fv(B.u('c1'),c1);gl.uniform3fv(B.u('c2'),c2);gl.uniform3fv(B.u('c3'),c3);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const[motion,shape,n,sz,a,b,speed]of[...layers].reverse()){
  if(motion===HANG&&shape===LANTERN){gl.useProgram(L.p);gl.uniform1f(L.u('u'),u);gl.uniform1f(L.u('aspect'),16/9);gl.uniform1i(L.u('count'),n);gl.drawArraysInstanced(gl.LINES,0,2,n)}
  gl.useProgram(P.p);gl.uniform1f(P.u('u'),u);gl.uniform1f(P.u('size'),sz);gl.uniform1f(P.u('speed'),speed);gl.uniform1f(P.u('aspect'),16/9);
  gl.uniform1i(P.u('motion'),motion);gl.uniform1i(P.u('shape'),shape);gl.uniform1i(P.u('count'),n);gl.uniform3fv(P.u('ca'),a);gl.uniform3fv(P.u('cb'),b);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}
 gl.disable(gl.BLEND);
 pass(X,q,s);gl.drawArrays(gl.TRIANGLES,0,3);blur(q,q2,1,0);blur(q2,q,0,1);blur(q,q2,1.6,0);blur(q2,q,0,1.6);blur(q,e,1,0);blur(e,e2,0,1);blur(e2,e,2,0);blur(e,e2,0,2);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,Ht);gl.useProgram(C.p);bind(0,s.t);bind(1,q.t);bind(2,e2.t);
 gl.uniform1i(C.u('s'),0);gl.uniform1i(C.u('g1'),1);gl.uniform1i(C.u('g2'),2);gl.uniform2f(C.u('res'),W,Ht);gl.uniform1f(C.u('bloom'),bloom);gl.drawArrays(gl.TRIANGLES,0,3)}

let cur=0,time=0,playing=true,last=null,rec=null,lost=false;const PREVIEW=960,thumbs=[];
init();
size(_w);
return (_u)=>{const _t=_u*30;draw(_i,_t);}
}