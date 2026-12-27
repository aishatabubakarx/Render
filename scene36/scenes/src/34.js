window.initialize=async function(_out,_w,_h,_i){
const FILMS=[
// name, use, mode, colours, speed(px/s), gravity, spread, sway, life cycles
{n:"Golden Threshold",u:"Section divider or title underline",m:0,c:[[1,.80,.32],[1,.55,.10],[1,.93,.66]],sp:52,g:6,spr:40,sw:16,life:[1,5],line:1},
{n:"Rose Gold Silk",gain:1.35,u:"Wedding and beauty titles",m:1,c:[[1,.62,.52],[.95,.34,.36],[1,.86,.78]],sp:46,g:10,spr:30,sw:26,life:[2,6],line:1},
{n:"Sapphire Curtains",u:"Side frames for a centre speaker or logo",m:2,c:[[.45,.68,1],[.16,.32,1],[.88,.95,1]],sp:120,g:28,spr:55,sw:18,life:[2,6],line:1},
{n:"Ember Horizon",u:"Lower edge for trailers and countdowns",m:3,c:[[1,.45,.08],[1,.14,.02],[1,.82,.42]],sp:95,g:14,spr:65,sw:55,life:[2,5],line:1},
{n:"Halo Crest",u:"Logo reveal ring",m:4,c:[[1,.78,.30],[1,.48,.06],[1,.95,.72]],sp:60,g:22,spr:34,sw:12,life:[3,8],line:1},
{n:"Platinum Comet",gain:1.35,u:"Transition sweep",m:5,c:[[.80,.88,1],[.48,.60,.90],[1,.98,.94]],sp:42,g:34,spr:75,sw:14,life:[3,8],line:1},
{n:"Gilded Frame",u:"Border for greetings and awards",m:6,c:[[1,.82,.36],[.92,.52,.08],[1,.95,.74]],sp:30,g:14,spr:22,sw:10,life:[3,8],line:1},
{n:"Emerald Stage",gain:1.4,u:"Floor ring under a product or presenter",m:7,c:[[.28,1,.66],[.02,.62,.42],[.86,1,.82]],sp:80,g:12,spr:14,sw:10,life:[2,5],line:1},
{n:"Violet Vortex",gain:1.6,u:"Background for music and launch screens",m:8,c:[[.74,.46,1],[.36,.18,1],[1,.76,.96]],sp:12,g:0,spr:18,sw:14,life:[3,7],line:1},
{n:"Champagne Fountain",gain:1.5,u:"New Year and celebration moments",m:9,c:[[1,.84,.48],[1,.60,.18],[1,.97,.84]],sp:700,g:330,spr:110,sw:14,life:[4,7],line:.12}
];

const COMMON=`#version 300 es
precision highp float;precision highp int;`;
const PVS=COMMON+`
uniform float gain,t,T,px,sp,g,spr,sw,lineAmt;uniform int mode,cls,seedF;uniform vec2 life;uniform vec3 c0,c1,c2;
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
 else{float k=floor(R(45u)*3.);p=vec2(960.+(k-1.)*520.,1100);float a=(R(46u)-.5)*.62+.10*sin(w*2.+k*2.1)-(k-1.)*.08;d=vec2(sin(a),-cos(a));
  b=.45+.75*pow(.5+.5*sin(w*4.+k*2.1),2.);}
}
void main(){
 float u=R(1u),z=R(2u)*2.-1.,a=0.,al=1.,size,bright;vec2 p,d;float b;col=vec3(0);soft=0.;star=0.;
 if(cls==0){ // glowing edge
  float uu=u;if(mode!=5&&mode!=9)uu=fract(u+t/T*(R(3u)<.5?1.:-1.)*(mode==8?0.:1.));
  if(mode==9){uu=u;}
  float q=fract(t/T*3.);
  emit(uu,t,p,d,b);
  if(mode==5){float since=fract(q-u);p=comet(u);b=exp(-since*4.5)*3.6;p.y+=since*since*150.;}
  if(mode==9){b=0.;}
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
 const COUNT=[7000,11000,1700,70,34];
 function draw(i,t,T){const d=FILMS[i];
  gl.bindFramebuffer(gl.FRAMEBUFFER,rt[0].f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(P.p);
  // cycles per loop scale with length, so speed stays the same and the loop stays seamless
  const k=T/20;
  gl.uniform1f(P.u('t'),t);gl.uniform1f(P.u('T'),T);gl.uniform1f(P.u('px'),H/1080);
  for(const n of['sp','g','spr','sw'])gl.uniform1f(P.u(n),d[n]);
  gl.uniform1f(P.u('lineAmt'),d.line);gl.uniform1f(P.u('gain'),d.gain||1);gl.uniform1i(P.u('mode'),d.m);gl.uniform1i(P.u('seedF'),i+1);
  gl.uniform2f(P.u('life'),Math.max(1,Math.round(d.life[0]*k)),Math.max(1,Math.round(d.life[1]*k)));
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