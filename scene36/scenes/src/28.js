window.initialize=async function(_out,_w,_h,_i){

const c=_out,msg=document.getElementById('msg'),gl=c.getContext('webgl',{preserveDrawingBuffer:true,antialias:true});
const TAU=Math.PI*2,D=15,rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)},fr=x=>x-Math.floor(x);
if(!gl)msg.textContent='This browser can’t show 3D graphics.';
const VS=`attribute vec3 P,N;attribute float F;uniform mat3 M;uniform vec3 T;uniform float S;varying vec3 n,w,o,in_;
float h(float x){return fract(sin(x)*43758.5453);}
void main(){o=P;w=M*P*S+T;n=M*N;in_=M*normalize(vec3(h(F*12.7),h(F*31.3),h(F*57.9))-.5);float d=12.-w.z;gl_Position=vec4(w.x*3.2/1.7778,w.y*3.2,(d-12.)*d/14.,d);}`;
const FS=`precision highp float;varying vec3 n,w,o,in_;uniform vec3 C;uniform float K,A;
float lobe(vec3 d,vec3 l,float k){return pow(max(dot(d,normalize(l)),0.),k);}
float env(vec3 d){float e=.22+.3*smoothstep(-.4,1.,d.y);e+=1.8*lobe(d,vec3(-.6,.7,.5),14.)+1.4*lobe(d,vec3(.8,.2,.4),26.)+1.1*lobe(d,vec3(.1,-.8,.6),18.)+.9*lobe(d,vec3(0,.2,-1),6.);
e+=.7*smoothstep(.1,.8,sin(d.x*7.+d.y*3.)*sin(d.y*6.-d.z*5.));return e;}
void main(){vec3 V=normalize(w-vec3(0,0,12)),N=normalize(n);if(dot(N,V)>0.)N=-N;vec3 R=reflect(V,N),col;
if(K>.5){float r=length(o.xz),a=atan(o.z,o.x);float star=step(r,.34+.18*cos(a*5.))*step(.5,abs(o.y)*5.);float rim=step(.68,r)*step(r,.76);
col=C*(env(R)*1.1+.22+.25*max(dot(N,normalize(vec3(-.4,.7,.6))),0.))*(1.+.35*star-.3*rim)+vec3(env(R)*env(R)*.12);}
else{vec3 q=refract(V,N,.6);vec3 I=normalize(in_+N*.35);vec3 a=reflect(q,I),b=reflect(a,normalize(I.yzx-N*.5));
for(int i=0;i<3;i++){float s=float(i-1)*.09;vec3 d=normalize(b+I.zxy*s);float v=env(d)*.85+env(normalize(a+N*s))*.3;col[i]=v;}
float s1=sin(dot(in_,vec3(7.,11.,5.))+dot(N,vec3(5.,6.,3.)));col=(col*.55+.12+.75*smoothstep(.1,1.,s1))*(s1<-.6?.3:1.)*C;float f=.08+.92*pow(1.-abs(dot(N,V)),4.);col+=env(R)*(f+.12);}
gl_FragColor=vec4(col*A,1.);}`;
const GV=`attribute vec2 Q;uniform vec3 T;uniform float S;varying vec2 u;void main(){u=Q;float d=12.-T.z;gl_Position=vec4((T.x+Q.x*S)*3.2/1.7778,(T.y+Q.y*S)*3.2,0,d);}`;
const GF=`precision mediump float;varying vec2 u;uniform float A;void main(){vec2 a=abs(u);float v=.012/(length(u)+.02)+max(0.,1.-a.x)*.004/(a.y+.006)+max(0.,1.-a.y)*.004/(a.x+.006);v*=max(0.,1.-length(u))*A;gl_FragColor=vec4(vec3(.85,.92,1)*v,1);}`;
function prog(v,f){const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});gl.linkProgram(p);return p}
// rings: [sides, radius, height, angle offset in steps]
function mesh(rings,sx=1,sz=1){const d=[];let id=0;const ring=([n,r,y,o])=>Array.from({length:n},(_,i)=>{const a=(i+o)/n*TAU;return{a,p:[Math.cos(a)*r*sx,y,Math.sin(a)*r*sz]}});
 const tri=(a,b,e)=>{const u=b.map((x,i)=>x-a[i]),v=e.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-6)return;id++;[a,b,e].forEach(p=>d.push(...p,...n.map(x=>x/l),id%97))};
 const R=rings.map(ring),top=R[0];for(let i=1;i<top.length-1;i++)tri(top[0].p,top[i].p,top[i+1].p);
 for(let k=0;k<R.length-1;k++){const A=R[k],B=R[k+1],at=(X,i)=>X[i%X.length],ang=(X,i)=>at(X,i).a+Math.floor(i/X.length)*TAU;let i=0,j=0;
  while(i<A.length||j<B.length){if(j>=B.length||(i<A.length&&ang(A,i+1)<=ang(B,j+1))){tri(at(A,i).p,at(A,i+1).p,at(B,j).p);i++}else{tri(at(B,j).p,at(B,j+1).p,at(A,i).p);j++}}}
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return{b,n:d.length/7}}
const cut=[[8,.56,.38,0],[8,.82,.25,.5],[16,1,.06,0],[16,1,-.02,0],[8,.55,-.45,.5],[8,.001,-.86,0]];
const step=[[8,.62,.36,.5],[8,.84,.25,.5],[8,1,.06,.5],[8,1,-.04,.5],[8,.74,-.32,.5],[8,.44,-.56,.5],[8,.05,-.72,.5]];
let gp,sp,round,oval,emerald,coin,quad;
if(gl){gp=prog(VS,FS);sp=prog(GV,GF);round=mesh(cut);oval=mesh(cut,1.25,.85);emerald=mesh(step,1.3,.9);
 coin=mesh([[32,.8,.11,0],[32,.86,.15,0],[32,1,.15,0],[32,1,-.15,0],[32,.86,-.15,0],[32,.8,-.11,0],[32,.001,-.11,0]]);
 quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)}
const U=(p,n)=>gl.getUniformLocation(p,n);
const WHITE=[.93,.97,1.05],RUBY=[1.25,.08,.2],EMER=[.08,1.05,.55],SAPH=[.12,.35,1.35],PINK=[1.2,.62,.82],GOLD=[1,.72,.27],CITR=[1.2,.75,.12],AMET=[.75,.3,1.2];
const spin=(i,p)=>[rnd(i,4)*TAU+TAU*p*(1+i%3),rnd(i,5)*TAU+TAU*p*(i%2?2:-1),rnd(i,6)*TAU];
// each gem: [x, y, z, size, rx, ry, rz, brightness]
const fall=(i,p,dir=-1,sp_=2)=>{const z=rnd(i,3)*7-5,s=(12-z)/12,y=(fr(rnd(i,2)+dir*p*(1+i%sp_))*2-1)*4.6*s;return[(rnd(i,1)*2-1)*7*s,y,z,.2+rnd(i,7)*.17,...spin(i,p),.55+(z+5)/14]};
const S=[
['Diamond rain',()=>round,70,(i,p)=>fall(i,p),()=>WHITE],
['Ruby cascade',()=>oval,60,(i,p)=>{const g=fall(i,p);g[0]+=g[1]*.45;g[6]=.45;return g},()=>RUBY],
['Emerald drift',()=>emerald,42,(i,p)=>{const g=fall(i,p,-1,1);g[0]+=Math.sin(TAU*(p+rnd(i,8)))*.8;g[3]*=1.45;g[4]=1.1+Math.sin(TAU*(p+rnd(i,4)))*.7;return g},()=>EMER],
['Sapphire vortex',()=>round,150,(i,p)=>{const u=i/150,a=u*TAU*7+TAU*p*2,r=.5+u*4.4;return[Math.cos(a)*r,Math.sin(a)*r*.52+Math.sin(TAU*(p*2+u*3))*.15,Math.sin(a)*r*.5-1,.09+u*.2,...spin(i,p),1]},i=>i%6?SAPH:WHITE],
['Diamond burst',()=>round,160,(i,p)=>{const u=fr(p*3+(i%3)*.04+rnd(i,9)*.05),e=1-(1-u)**3,a=rnd(i,1)*TAU,h=rnd(i,2)*2-1,r=e*(3+rnd(i,3)*5),q=Math.sqrt(1-h*h);return[Math.cos(a)*q*r,h*r*.7-u*u*1.4,Math.sin(a)*q*r*.7-1,(.1+rnd(i,7)*.2)*Math.min(1,u*9)*Math.min(1,(1-u)*3),...spin(i,p),1.1]},()=>WHITE],
['Solitaire',()=>round,41,(i,p)=>{if(!i)return[0,Math.sin(TAU*p)*.08,0,2.1,.42+Math.sin(TAU*p)*.18,TAU*p,0,1.1];const a=i/40*TAU+TAU*p,r=3.4+rnd(i,2)*1.4;return[Math.cos(a)*r,Math.sin(a)*r*.22-.3+(rnd(i,3)-.5),Math.sin(a)*r*.6,.07+rnd(i,7)*.09,...spin(i,p),.9]},()=>WHITE],
['Jewel wave',()=>round,168,(i,p)=>{const x=i%28,z=i/28|0,a=TAU*(x/18+z/9-p*2);return[(x-13.5)*.46,Math.sin(a)*.7-1.3+z*.22,2-z*1.3,.2,.5+Math.cos(a)*.5,TAU*p*2+i,0,1.05-z*.08]},i=>[RUBY,CITR,EMER,SAPH,AMET,WHITE][((i%28)+(i/28|0))%6]],
['Gold coin shower',()=>coin,65,(i,p)=>{const g=fall(i,p);g[3]*=1.3;g[4]=TAU*(p*(2+i%3)+rnd(i,4));return g},()=>GOLD,1],
['Pink diamonds rising',()=>oval,75,(i,p)=>{const g=fall(i,p,1);g[0]+=Math.sin(TAU*(p*2+rnd(i,8)))*.25;return g},()=>PINK],
['Crystal tunnel',()=>round,220,(i,p)=>{const u=fr((i/220|0)+Math.floor(i/11)/20+p*2),a=(i%11)/11*TAU+Math.floor(i/11)*.29+TAU*p,z=-28+u*37;return[Math.cos(a)*3,Math.sin(a)*2.1,z,.22,...spin(i,p),Math.min(1,u*2.2)]},i=>i%5?WHITE:SAPH]
];
let cur=0,t0=performance.now(),busy=false;
function attr(p,n,size,stride,off){const a=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,stride,off)}
function frame(now){const p=fr(Math.max(0,now-t0)/1000/D),[,geo,n,pos,col,metal]=S[cur],m=geo(),glints=[];
 gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
 gl.useProgram(gp);for(let i=0;i<3;i++)gl.disableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);attr(gp,'P',3,28,0);attr(gp,'N',3,28,12);attr(gp,'F',1,28,24);
 const u={M:U(gp,'M'),T:U(gp,'T'),S:U(gp,'S'),C:U(gp,'C'),K:U(gp,'K'),A:U(gp,'A')};gl.uniform1f(u.K,metal||0);
 for(let i=0;i<n;i++){const[x,y,z,s,a,b,q,br]=pos(i,p);if(s<=.002||z>8)continue;const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cq=Math.cos(q),sq=Math.sin(q);
  gl.uniformMatrix3fv(u.M,false,[cq*cb,sq*cb,-sb, cq*sb*sa-sq*ca,sq*sb*sa+cq*ca,cb*sa, cq*sb*ca+sq*sa,sq*sb*ca-cq*sa,cb*ca]);
  gl.uniform3f(u.T,x,y,z);gl.uniform1f(u.S,s*(metal?1.2:1.35));gl.uniform3fv(u.C,col(i));gl.uniform1f(u.A,br);gl.drawArrays(gl.TRIANGLES,0,m.n);
  const tw=Math.pow(Math.max(0,Math.sin(TAU*(p*(5+i%4)+rnd(i,10)))),24);if(tw>.05&&(i%2==0||s>1))glints.push([x+(rnd(i,11)-.5)*s,y+s*.3,z+s,s*(s>1?.9:2.2),tw*br])}
 gl.useProgram(sp);for(let i=0;i<3;i++)gl.disableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,quad);attr(sp,'Q',2,8,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
 const T=U(sp,'T'),Sz=U(sp,'S'),A=U(sp,'A');for(const[x,y,z,s,a]of glints){gl.uniform3f(T,x,y,z);gl.uniform1f(Sz,s);gl.uniform1f(A,a);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 void 0}

cur=_i;t0=0;
return (_u)=>{const _t=_u*15;frame(_t*1000);}
}