window.initialize=async function(_out,_w,_h,_i){

const FS=`precision highp float;
uniform vec2 R;uniform float T;
uniform sampler2D A;uniform vec2 GN;uniform float NG;
uniform vec2 V;uniform float D,SW,SP,PU,TW,CM,MX;uniform vec3 CA,CB;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float glyph(vec2 q,float gi){
float ins=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);q=clamp(q,0.,1.);
vec2 cl=vec2(mod(gi,GN.x),floor(gi/GN.x));
return texture2D(A,vec2((cl.x+q.x)/GN.x,(cl.y+1.-q.y)/GN.y)).a*ins;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec3 c=vec3(0.);
if(MX>.5){
vec2 p=uv*28.;vec2 g=floor(p),f=fract(p);
float cr=h(vec3(g.x,1.,1.));float sp=.12+.25*cr;
float v=fract(g.y*.045+T*sp+cr*9.);float b=pow(1.-v,2.2);
float gi=floor(h(vec3(g,floor(T*(2.+cr*3.))))*NG);
float a=glyph((f-.5)/.85+.5,gi)*step(.2,h(vec3(g.x,2.,1.)));
c=CA*b*a*1.2+vec3(.8,1.,.85)*pow(1.-v,14.)*a;
}else{
for(int i=0;i<4;i++){float fi=float(i);float dp=.35+.22*fi;float s=14.-fi*3.2;
vec2 pp=uv*s-V*(.7+.3*fi)*T;vec2 g=floor(pp),f=fract(pp)-.5;
float r=h(vec3(g,fi*7.+1.));
vec2 o=(vec2(h(vec3(g,fi*7.+2.)),h(vec3(g,fi*7.+3.)))-.5)*.2;
f-=o;f.x+=sin(T*1.3+r*40.)*SW;f.y+=cos(T*.9+r*33.)*SW*.5;
float on=step(1.-D,r);
float q=(.13+.17*fract(r*13.7))*(1.+PU*sin(T*3.+r*30.));
f=rot(SP*T*(2.*fract(r*5.)-1.)+(fract(r*3.)-.5)*.6)*f;
float gi=floor(fract(r*37.1)*NG);
float a=glyph(f/(2.*q)+.5,gi)*on;
vec3 col=mix(CA,CB,fract(r*5.7));
if(CM>.5)col=.55+.45*cos(6.28*(fract(r*9.)+vec3(0.,.33,.67)));
float tw=1.-TW+TW*(.5+.5*sin(T*2.+r*50.));
c=mix(c,col*dp*tw,a);}
}
gl_FragColor=vec4(c,1.);}`;
const W=(x,o)=>Object.assign({V:[0,.2],D:.55,SW:.05,SP:.2,PU:0,TW:0,CM:0,MX:0,CA:[1,1,1],CB:[1,1,1]},o,{g:x});
const S=[
['Question Marks',W(['?'],{V:[.03,.18],D:.6,SP:.25})],
['Alert Marks',W(['!','\u203C\uFE0E'],{V:[0,.12],SW:.1,PU:.25,SP:.1,CA:[1,.15,.1],CB:[1,.6,.1]})],
['Money Rain',W(['$','\u20AC','\u00A3','\u00A5'],{V:[.05,-.8],SP:.6,CA:[.2,1,.4],CB:[1,.85,.3]})],
['Music Notes',W(['\u266A','\u266B','\u2669','\u266C'],{V:[0,.2],SW:.25,TW:.2,SP:.1,CA:[.8,.9,1],CB:[1,.7,.95]})],
['Matrix Code',W([...'\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD0123456789'],{MX:1,CA:[.1,1,.3]})],
['Star Dust',W(['\u2605\uFE0E','\u2726','\u2727','*'],{V:[.04,-.25],TW:.8,SP:.5,CA:[1,.95,.7],CB:[.7,.85,1]})],
['Social Pop',W(['@','#','&','%','\u2713\uFE0E','+'],{V:[.02,.22],PU:.15,CM:1})],
['Chalk Math',W([...'\u03C0\u03A3\u221E\u221A\u222B\u2260\u00B1\u00F7\u00D7\u2202'],{V:[.05,.06],SW:.1,SP:.15,TW:.15,D:.5,CA:[.85,.92,1],CB:[1,1,.85]})],
['Card Suits',W(['\u2660\uFE0E','\u2665\uFE0E','\u2666\uFE0E','\u2663\uFE0E'],{V:[.02,-.45],SP:.8,D:.45,CA:[1,.1,.15],CB:[.95,.95,.95]})],
['Alphabet Pop',W([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],{V:[0,.18],PU:.2,SW:.15,SP:.1,CM:1})]
];
const c=_out,stage=document.getElementById('stage');
const gl=c.getContext('webgl',{preserveDrawingBuffer:true,antialias:false,powerPreference:'high-performance'});
if(!gl)throw Error('WebGL');
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(p,n);
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
const at=document.createElement('canvas');at.width=1024;at.height=512;const x=at.getContext('2d');
function atlas(list){x.clearRect(0,0,1024,512);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
x.font='bold 84px system-ui,"Segoe UI Symbol","Noto Sans Symbols","Apple Symbols","Hiragino Sans","Noto Sans JP",Arial,sans-serif';
list.forEach((ch,i)=>x.fillText(ch,(i%8)*128+64,Math.floor(i/8)*128+68));
gl.bindTexture(gl.TEXTURE_2D,tex);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,at);
gl.generateMipmap(gl.TEXTURE_2D);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
let cur=0,q=Math.min(devicePixelRatio||1,1.5),playing=true,T=20,last=performance.now(),acc=0,fr=0;

gl.viewport(0,0,c.width,c.height);const s=S[_i][1];atlas(s.g);gl.uniform1i(U('A'),0);gl.uniform2f(U('GN'),8,4);gl.uniform1f(U('NG'),s.g.length);
gl.uniform2f(U('V'),...s.V);['D','SW','SP','PU','TW','CM','MX'].forEach(k=>gl.uniform1f(U(k),s[k]));gl.uniform3f(U('CA'),...s.CA);gl.uniform3f(U('CB'),...s.CB);
return (_u)=>{const _t=_u*20;gl.uniform2f(U('R'),c.width,c.height);gl.uniform1f(U('T'),20+_t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
}