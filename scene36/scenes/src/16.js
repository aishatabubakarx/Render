window.initialize=async function(_out,_w,_h,_i){

const T=30,TAU=Math.PI*2,FONT='ui-monospace,"Cascadia Code",Menlo,Consolas,"DejaVu Sans Mono",monospace';
const SRC={
py:`# integrate a small planetary system
def step(bodies, dt=0.002):
    for a in bodies:
        ax, ay = 0.0, 0.0
        for b in bodies:
            if a is b: continue
            dx, dy = b.x - a.x, b.y - a.y
            r3 = (dx*dx + dy*dy) ** 1.5
            ax += G * b.mass * dx / r3
            ay += G * b.mass * dy / r3
        a.vx += ax * dt
        a.vy += ay * dt
    for a in bodies:
        a.x += a.vx * dt
        a.y += a.vy * dt
def energy(bodies):
    kinetic = sum(0.5 * b.mass * b.speed2 for b in bodies)
    return kinetic - potential(bodies)
orbit = [Body("sun", 1.0), Body("moss", 3e-6)]
while clock.running:
    step(orbit)
    trail.append(orbit[1].position)`,
rs:`pub struct Ring<T, const N: usize> {
    slots: [Option<T>; N],
    head: usize,
    len: usize,
}
impl<T: Copy, const N: usize> Ring<T, N> {
    pub fn push(&mut self, item: T) {
        let tail = (self.head + self.len) % N;
        self.slots[tail] = Some(item);
        if self.len == N {
            self.head = (self.head + 1) % N;
        } else {
            self.len += 1;
        }
    }
    pub fn pop(&mut self) -> Option<T> {
        let out = self.slots[self.head].take()?;
        self.head = (self.head + 1) % N;
        self.len -= 1;
        Some(out)
    }
}`,
ts:`export async function syncCart(user: User) {
  const local = await store.read<Item[]>("cart");
  const remote = await api.get(\`/carts/\${user.id}\`);
  const merged = new Map<string, Item>();
  for (const item of [...remote, ...local]) {
    const seen = merged.get(item.sku);
    if (!seen || item.updated > seen.updated) {
      merged.set(item.sku, item);
    }
  }
  const next = [...merged.values()];
  await api.put(\`/carts/\${user.id}\`, next);
  return next.filter((i) => i.qty > 0);
}`,
js:`// a tiny particle garden
const seeds = [];

function plant(x, y) {
  seeds.push({ x, y, age: 0 });
}

function grow(dt) {
  for (const s of seeds) {
    s.age += dt;
    s.r = 40 * Math.sin(s.age / 3);
  }
}

function bloom(ctx, s) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TURN;
    const px = s.x + Math.cos(a) * s.r;
    const py = s.y + Math.sin(a) * s.r;
    ctx.fillStyle = petal(s.age);
    ctx.arc(px, py, 6, 0, TURN);
    ctx.fill();
  }
}

canvas.onclick = (e) => {
  plant(e.x, e.y);
};
requestAnimationFrame(loop);`,
go:`func Fan(ctx context.Context, jobs []Job) error {
  out := make(chan Result, len(jobs))
  for _, j := range jobs {
    go func(j Job) {
      out <- j.Run(ctx)
    }(j)
  }
  for range jobs {
    select {
    case r := <-out:
      if r.Err != nil {
        return r.Err
      }
    case <-ctx.Done():
      return ctx.Err()
    }
  }
  return nil
}`,
sql:`SELECT city, COUNT(*) AS rides
FROM trips t
JOIN stations s ON s.id = t.start_id
WHERE t.started_at >= '2026-01-01'
  AND t.minutes BETWEEN 3 AND 90
GROUP BY city
HAVING COUNT(*) > 500
ORDER BY rides DESC
LIMIT 20;
CREATE INDEX idx_trip_start ON trips (start_id);
WITH daily AS (SELECT date(started_at) d, SUM(fare) f FROM trips)
SELECT d, AVG(f) OVER (ORDER BY d ROWS 6 PRECEDING) FROM daily;
UPDATE stations SET docks = docks + 4 WHERE load > 0.9;`,
c:`#include <stdint.h>

uint32_t crc32(const uint8_t *p,
               size_t n) {
  uint32_t c = 0xFFFFFFFF;
  while (n--) {
    c ^= *p++;
    for (int k = 0; k < 8; k++)
      c = (c >> 1) ^
          (0xEDB88320 & -(c & 1));
  }
  return ~c;
}`,
c2:`typedef struct node {
  int key;
  struct node *next;
} node;

node *reverse(node *head) {
  node *prev = NULL;
  while (head) {
    node *n = head->next;
    head->next = prev;
    prev = head;
    head = n;
  }
  return prev;
}`,
glsl:`precision highp float;
uniform float time;
uniform vec2 size;
float hash(vec2 p) {
  return fract(sin(dot(p, k)) * 4e4);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), f.x);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p *= 2.03; a *= 0.5;
  }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float n = fbm(uv * 3.0 + time);
  vec3 col = mix(deep, foam, n);
  gl_FragColor = vec4(col, 1.0);
}`,
sh:`$ ./deploy.sh --region lagos-1 --canary 5
[ ok ] pulling image api:4.18.2
[ ok ] verifying signature 9f3a1c
[ .. ] running migrations (14 pending)
[ ok ] 0041_add_invoice_index     212ms
[ ok ] 0042_split_addresses       1.4s
[ ok ] health check /ready        200
[####################] 100% warmup
[ ok ] shifting traffic  5% -> 25%
[warn] p99 latency 412ms, watching
[ ok ] p99 latency 188ms, recovered
[ ok ] shifting traffic 25% -> 100%
[info] 0 errors in last 60s
$ kubectl get pods -n shop
api-7d9f6c-2kqzn      1/1   Running
api-7d9f6c-8mhvd      1/1   Running
worker-55b8d-xq4tl    1/1   Running
$ tail -f /var/log/edge.log
GET /v2/orders        200   31ms
POST /v2/checkout     201   84ms
GET /assets/app.js    304    2ms
[############--------]  61% reindex`,
diff:`- const total = items.reduce(add);
+ const total = items.reduce(add, 0);
- if (user.role == "admin") {
+ if (can(user, "refund")) {
- setTimeout(retry, 1000);
+ await backoff(attempt++);
- password: req.body.password,
+ password: await hash(req.body.password),
- for (var i = 0; i < rows.length; i++)
+ for (const row of rows)
- return cache[key];
+ return cache.get(key) ?? load(key);
- console.log("here");
+ log.debug({ orderId }, "settled");`};

const P=(txt,kw,fn,str,num,com)=>({txt,kw,fn,str,num,com});
const KW=/^(def|for|in|if|is|continue|while|return|pub|struct|const|impl|let|else|fn|Some|Option|usize|mut|self|export|async|function|await|new|func|go|range|select|case|nil|chan|make|error|SELECT|FROM|JOIN|ON|WHERE|AND|BETWEEN|GROUP|BY|HAVING|ORDER|DESC|LIMIT|CREATE|INDEX|WITH|AS|SUM|AVG|OVER|ROWS|PRECEDING|UPDATE|SET|COUNT|typedef|int|void|float|vec2|vec3|vec4|uniform|precision|highp|size_t|uint32_t|uint8_t)$/;
function tokens(line,pal){const out=[];const re=/(\/\/.*$|^\s*#.*$)|("[^"]*"|'[^']*'|`[^`]*`)|(\b\d[\w.]*)|([A-Za-z_]\w*)|(\s+|.)/g;let m;
 while((m=re.exec(line))){let c=pal.txt;if(m[1])c=pal.com;else if(m[2])c=pal.str;else if(m[3])c=pal.num;else if(m[4]){if(KW.test(m[4]))c=pal.kw;else if(line[re.lastIndex]==='(')c=pal.fn}out.push([m[0],c])}return out}

let bag=null,memo=null; // canvases and cache of the scene being built or drawn
const mk=(w,h)=>{const c=document.createElement('canvas');if(bag)bag.push(c);c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const FS=56,CW=(()=>{const g=mk(10,10).getContext('2d');g.font=FS+'px '+FONT;return g.measureText('M'.repeat(20)).width/20})(),LH=FS*1.5;
const canFilter='filter' in CanvasRenderingContext2D.prototype;
// a sprite keeps sharp, soft and very soft copies (depth of field)
function sprite(src){const soft=(r,m)=>{const pad=r*3,c=mk((src.width+pad*2)/m,(src.height+pad*2)/m),g=c.getContext('2d');
  if(canFilter){g.filter=`blur(${r/m}px)`;g.drawImage(src,pad/m,pad/m,src.width/m,src.height/m)}
  else{const s=mk(src.width/r,src.height/r);s.getContext('2d').drawImage(src,0,0,s.width,s.height);g.drawImage(s,pad/m,pad/m,src.width/m,src.height/m)}
  return{c,pad,m}};return{w:src.width,h:src.height,v:[{c:src,pad:0,m:1},soft(7,3),soft(18,6)]}}
function lineSprite(text,pal){const key=text+pal.txt+pal.com;if(memo&&memo[key])return memo[key];const c=mk(Math.max(1,text.length)*CW+8,LH),g=c.getContext('2d');g.font=FS+'px '+FONT;g.textBaseline='middle';let x=4;
 for(const[s,col]of tokens(text,pal)){g.fillStyle=col;g.fillText(s,x,LH/2);x+=s.length*CW}const sp=sprite(c);sp.n=text.length;if(memo)memo[key]=sp;return sp}
function cardSprite(lines,pal,title,face,edge){const key='card'+title+lines.join('|');if(memo&&memo[key])return memo[key];const w=Math.max(30,...lines.map(l=>l.length))*CW+90,h=lines.length*LH+150,c=mk(w,h),g=c.getContext('2d');
 g.beginPath();g.roundRect?g.roundRect(3,3,w-6,h-6,28):g.rect(3,3,w-6,h-6);g.fillStyle=face;g.fill();g.strokeStyle=edge;g.lineWidth=4;g.stroke();
 ['#ff6b6b','#ffd166','#5ee29a'].forEach((k,i)=>{g.fillStyle=k;g.beginPath();g.arc(48+i*46,48,13,0,TAU);g.fill()});
 g.font=FS*.7+'px '+FONT;g.textBaseline='middle';g.fillStyle=pal.com;g.fillText(title,200,48);g.font=FS+'px '+FONT;
 lines.forEach((l,j)=>{let x=45;for(const[s,col]of tokens(l,pal)){g.fillStyle=col;g.fillText(s,x,130+j*LH);x+=s.length*CW}});const sp=sprite(c);if(memo)memo[key]=sp;return sp}
let G; // current 2d context, drawing space is 1080x1920
// centre x,y; s scale; a alpha; b blur 0..2
function put(sp,x,y,s,a=1,b=0,rot=0,sx=1){if(a<=.004)return;b=Math.max(0,Math.min(2,b));const lo=Math.floor(b),f=b-lo;
 G.save();G.translate(x,y);if(rot)G.rotate(rot);G.scale(s*sx,s);
 const one=(k,al)=>{if(al<=.004)return;const v=sp.v[k],m=v.m;G.globalAlpha=Math.min(1,al);G.drawImage(v.c,-sp.w/2-v.pad,-sp.h/2-v.pad,v.c.width*m,v.c.height*m)};
 one(lo,a*(1-f));if(f)one(lo+1,a*f);G.restore()}
const fr=v=>v-Math.floor(v),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
function rng(s){return()=>(s=(s*48271)%2147483647)/2147483647}
const lines=k=>SRC[k].split('\n').filter(l=>l.trim());

const FILMS=[
{name:'Orbit Dive',bg:['#0b1320','#010205'],make(){const pal=P('#f1ead9','#ffb347','#7fd8ff','#b6e88a','#ff8f70','#6d7a8c'),L=lines('py'),R=rng(11);
 const blocks=Array.from({length:40},(_,i)=>{const st=Math.floor(R()*(L.length-4));return{sp:L.slice(st,st+4).map(l=>lineSprite(l.trimEnd(),pal)),txt:L.slice(st,st+4),x:(R()-.5)*1900,y:(R()-.5)*3000,z:(i+R()*.6)/40}});
 return u=>{const list=blocks.map(b=>({b,d:fr(b.z-u*2)})).sort((p,q)=>q.d-p.d);
  for(const{b,d}of list){const z=.22+d*5,s=.62/z,a=ss(1,.7,d)*ss(0,.07,d),bl=Math.abs(z-1.15)*(z<1.15?2.2:.45);
   const cx=540+(b.x+90*Math.sin(TAU*u))/z*.75,cy=960+(b.y+60*Math.cos(TAU*u*2))/z*.75;
   b.sp.forEach((sp,j)=>put(sp,cx+(sp.w/2-260)*s,cy+(j-1.5)*LH*s,s,a,bl))}}}},
{name:'Rust Tunnel',bg:['#1a0b22','#030105'],make(){const pal=P('#e9ddff','#ff7a45','#c38bff','#ffd27a','#ff5d8f','#7d6a92'),L=lines('rs').map(l=>lineSprite(l.trim(),pal));
 return u=>{const items=[];for(let r=0;r<16;r++)for(let k=0;k<7;k++){const d=fr(r/16-u*2);items.push({d,r,k})}items.sort((p,q)=>q.d-p.d);
  for(const{d,r,k}of items){const z=.3+d*4.2,a_=k/7*TAU+r*.42+TAU*u,R=520/z,sp=L[(r*7+k*3)%L.length],s=Math.min(.55/z,R*.8/sp.w);
   put(sp,540+Math.cos(a_)*R,960+Math.sin(a_)*R*1.35,s,ss(1,.6,d)*ss(0,.1,d),Math.abs(z-1)*(z<1?2:.55),a_+Math.PI/2)}
  const gr=G.createRadialGradient(540,960,0,540,960,330);gr.addColorStop(0,'rgba(255,140,80,.34)');gr.addColorStop(1,'rgba(255,140,80,0)');G.fillStyle=gr;G.fillRect(0,0,1080,1920)}}},
{name:'Floating Editors',bg:['#0c1030','#02030a'],make(){const pal=P('#dfe6ff','#ff6fb5','#63c8ff','#9ff0b8','#ffc36b','#6b74a8'),L=lines('ts'),R=rng(5);
 const names=['cart.ts','sync.ts','api.ts','merge.ts','store.ts'];
 const cards=Array.from({length:12},(_,i)=>{const st=i%5;return{sp:cardSprite(L.slice(st,st+8),pal,names[i%5],'rgba(18,22,52,.94)','#3c4a92'),x:((i*.618)%1-.5)*1100,y:i/12,z:.75+((i*7)%12)/12*2.4,r:(R()-.5)*.12}});
 cards.sort((a,b)=>b.z-a.z);
 return u=>{for(const c of cards){const y=fr(c.y-u*(c.z<1.6?2:1)),s=.66/c.z;
   put(c.sp,540+(c.x+160*Math.sin(TAU*(u+c.y)))/Math.sqrt(c.z),-520+y*2960,s,cl(1.25-c.z*.25),Math.abs(c.z-1.05)*1.3,c.r+.03*Math.sin(TAU*(u*2+c.y)))}}}},
{name:'Live Typing',bg:['#14161c','#040507'],make(){const pal=P('#e8e8ee','#c792ea','#82aaff','#c3e88d','#f78c6c','#6a7388'),raw=SRC.js.split('\n'),L=raw.map(l=>l?lineSprite(l,pal):null);
 const total=raw.reduce((n,l)=>n+l.length+3,0),ghost=lines('js').map(l=>lineSprite(l,pal));
 return u=>{for(let i=0;i<16;i++){const sp=ghost[(i*5)%ghost.length];put(sp,fr(i*.37+u)*2000-460,fr(i*.161+u)*2200-140,1.5,.11,2)}
  let n=cl(u/.9)*total,row=0;while(row<raw.length-1&&n>raw[row].length+3){n-=raw[row].length+3;row++}
  const col=Math.min(raw[row].length,Math.floor(n)),s=.72,h=LH*s;
  // camera follows a smoothed cursor
  let acc=0,cy=0;for(let i=0;i<raw.length;i++){const len=raw[i].length+3;cy+=cl((u/.9*total-acc)/len);acc+=len}
  const camY=Math.max(0,cy-11)*h,camX=0,fade=ss(1,.95,u)*ss(0,.015,u);
  G.globalAlpha=fade;G.font='30px '+FONT;G.textBaseline='middle';
  for(let i=0;i<=row;i++){const y=430+i*h-camY;G.globalAlpha=fade*ss(120,330,y);
   if(i===row){G.fillStyle='rgba(130,170,255,.09)';G.fillRect(0,y-h/2,1080,h)}
   G.fillStyle='#4a5166';G.textAlign='right';G.fillText(i+1,82-camX,y);G.textAlign='left';
   const sp=L[i];if(!sp)continue;const shown=i<row?raw[i].length:col;if(!shown)continue;
   G.drawImage(sp.v[0].c,0,0,shown*CW+4,LH,110-camX,y-h/2,(shown*CW+4)*s,h)}
  if(fr(u*45)<.6){G.globalAlpha=fade;G.fillStyle='#ffcc66';G.fillRect(114+col*CW*s-camX,430+row*h-camY-h*.38,7,h*.76)}G.globalAlpha=1}}},
{name:'Go Carousel',bg:['#06222a','#010506'],make(){const pal=P('#e2fbff','#4fe0d0','#ffd36e','#a8e27a','#ff9a76','#54808c'),L=lines('go');
 const cards=Array.from({length:6},(_,i)=>cardSprite(L.slice((i*3)%12,(i*3)%12+7).map(l=>l.replace(/^  /,'')),pal,'fan_'+(i+1)+'.go','rgba(5,30,38,.94)','#1f7f86'));
 return u=>{const it=[];for(let ring=0;ring<4;ring++)for(let k=0;k<6;k++){const th=k/6*TAU+ring*.5+TAU*u*(ring%2?-1:1);it.push({ring,k,th,z:Math.cos(th)})}
  it.sort((a,b)=>a.z-b.z);
  for(const{ring,k,th,z}of it){const persp=1/(1.9-z*.85),y=960+(ring-1.5)*470*(.62+persp*.55)+24*Math.sin(TAU*(u*2+k/6));
   put(cards[(k+ring)%6],540+Math.sin(th)*640*(.55+persp*.45),y,.5*persp+.1,.12+.88*ss(-.7,1,z),(1-z)*1.05-.15,0,.25+.75*Math.abs(z))}}}},
{name:'Query Falls',bg:['#1b1204','#030200'],make(){const pal=P('#fff1cf','#ffb000','#ffe08a','#d6f59b','#ff7b3d','#8a7340'),L=lines('sql').map(l=>lineSprite(l.trim(),pal)),R=rng(23);
 const cols=Array.from({length:34},(_,i)=>({x:(fr(i*.618)*1.16-.08)*1080,d:fr(i*.377),o:R(),l:Math.floor(R()*L.length)})).sort((a,b)=>b.d-a.d);
 return u=>{for(const c of cols){const z=.8+c.d*2.2,s=.75/z,sp=L[c.l],span=1920+sp.w*s+200,sp_=c.d<.33?3:(c.d<.66?2:1);
   const y=-sp.w*s/2-100+fr(c.o+u*sp_)*span;put(sp,c.x,y,s,cl(1.15-c.d*.75),Math.abs(z-1.15)*1.25,Math.PI/2);
   G.save();G.globalAlpha=.8/z;G.fillStyle='#fff3c4';G.fillRect(c.x-22*s,y+sp.w*s/2+6,44*s,8*s);G.restore()}}}},
{name:'Assembly',bg:['#04180f','#000403'],make(){const pal=P('#e4ffee','#46f0a0','#8fd8ff','#f2e58a','#ffa36b','#4d8a6a'),cache={};
 const glyph=(ch,col)=>cache[ch+col]||(cache[ch+col]=lineSprite(ch,{txt:col,kw:col,fn:col,str:col,num:col,com:col}));
 const sets=['c','c2'].map((k,n)=>{const R=rng(31+n),rows=SRC[k].split('\n'),out=[];const wide=Math.max(...rows.map(r=>r.length)),s=Math.min(1,960/(wide*CW));
  rows.forEach((l,j)=>{let x=0;for(const[str,col]of tokens(l,pal))for(const ch of str){if(ch!==' ')out.push({sp:glyph(ch,col),x:540+(x-wide/2+.5)*CW*s,y:960+(j-rows.length/2)*LH*s*1.12,fx:(R()-.5)*2600,fy:(R()-.5)*3400,fz:R(),d:R(),s});x++}});return out});
 return u=>{const n=Math.floor(u*2)%2,v=fr(u*2)*15;
  for(const g of sets[n]){const inn=ss(g.d*2.6,g.d*2.6+2.2,v),out=ss(12+g.d*1.2,13.6+g.d*1.2,v),k=inn*(1-out),away=1-k,z=1+away*(g.fz*2.4-.7);
   const x=g.x+g.fx*away+Math.sin(away*5+g.d*TAU)*140*away,y=g.y+g.fy*away;
   put(g.sp,540+(x-540)/z,960+(y-960)/z,g.s/z,ss(0,.25,k)*.9+.1*ss(0,.6,v)*ss(15,14.4,v),away*2.2,away*(g.d-.5)*7)}
  const scan=cl((v-6)/4);if(scan>0&&scan<1){const y=300+scan*1300,gr=G.createLinearGradient(0,y-90,0,y+8);gr.addColorStop(0,'rgba(70,240,160,0)');gr.addColorStop(1,'rgba(70,240,160,.2)');G.fillStyle=gr;G.fillRect(0,y-90,1080,98)}}}},
{name:'Shader Tide',bg:['#070a2a','#010107'],make(){const rows=SRC.glsl.split('\n'),hues=['#ff6aa8','#ff9a6a','#ffd86a','#8ff0a0','#62e0ff','#7aa2ff','#c58bff'],cache={};
 const glyph=(ch,h)=>cache[ch+h]||(cache[ch+h]=lineSprite(ch,{txt:hues[h],kw:hues[h],fn:hues[h],str:hues[h],num:hues[h],com:hues[h]}));
 return u=>{const s=.58,h=80;for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const ch=rows[j][i];if(ch===' ')continue;
   const w=Math.sin(i*.17+j*.33-TAU*u*5)+.5*Math.sin(j*.71-i*.09+TAU*u*3),z=1-w*.13;
   const hue=Math.floor(fr(i*.012+j*.031-u*2)*hues.length);
   put(glyph(ch,hue),540+(70+i*CW*s-540+Math.sin(j*.4+TAU*u*2)*46)/z,960+(j*h-rows.length*h/2+w*30)/z,s/z,cl(.62+w*.34,.18,1),Math.abs(w-.45)*.55)}}}},
{name:'Deploy Night',bg:['#031a08','#000300'],make(){const pal=P('#8dffa0','#8dffa0','#d8ffe0','#c8ff70','#e8ff9a','#3f8f50'),warn=P('#ffcf5a','#ffcf5a','#ffcf5a','#ffcf5a','#ffcf5a','#ffcf5a');
 const L=lines('sh').map(l=>lineSprite(l,l.startsWith('[warn]')?warn:pal)),big=L.filter((_,i)=>i%4===0),H=76,total=L.length*H;
 return u=>{for(let i=0;i<big.length;i++)put(big[i],fr(i*.43)*1080,fr(i/big.length-u)*2400-240,2.1,.09,2);
  const off=u*total*2;for(let i=-2;i<28;i++){const idx=Math.floor(off/H)+i,sp=L[((idx%L.length)+L.length)%L.length],y=i*H-(off%H)+40,s=.74;
   const g=fr(Math.sin(Math.floor(u*240)*91.7+idx*7.3)*4375.8)>.985?26:0;
   put(sp,44+sp.w*s/2+g,y,s,.3+.7*ss(1750,1350,y)*ss(60,520,y),Math.max(0,Math.abs(y-960)-520)/330)}
  G.fillStyle='rgba(0,0,0,.28)';for(let y=0;y<1920;y+=6)G.fillRect(0,y,1080,2);
  const by=fr(u*4)*2300-200,gr=G.createLinearGradient(0,by-140,0,by+140);gr.addColorStop(0,'rgba(80,255,120,0)');gr.addColorStop(.5,'rgba(80,255,120,.07)');gr.addColorStop(1,'rgba(80,255,120,0)');G.fillStyle=gr;G.fillRect(0,by-140,1080,280)}}},
{name:'Diff Streams',bg:['#161019','#040305'],make(){const add=P('#b9ffd0','#b9ffd0','#eafff0','#d9ffb0','#d9ffb0','#b9ffd0'),del=P('#ffc0c6','#ffc0c6','#ffe8ea','#ffd0b0','#ffd0b0','#ffc0c6');
 const L=lines('diff').map(l=>({sp:lineSprite(l,l[0]==='+'?add:del),p:l[0]==='+'}));
 const rows=Array.from({length:26},(_,i)=>({y:(i-13)*105,l:L[(i*5)%L.length],d:fr(i*.618),dir:i%2?1:-1,o:fr(i*.377)})).sort((a,b)=>b.d-a.d);
 return u=>{G.save();G.translate(540,960);G.rotate(-.14+.025*Math.sin(TAU*u));
  for(const r of rows){const z=.75+r.d*1.7,s=.9/z,w=r.l.sp.w*s,gap=w+420,x=(fr(r.o+r.dir*u*(r.d<.4?3:2))*2-1)*gap,a=cl(1.2-r.d*.8),b=Math.abs(z-1.05)*1.5;
   for(const xx of[x,x>0?x-gap*2:x+gap*2]){G.globalAlpha=a*.22;G.fillStyle=r.l.p?'#1fbf5c':'#d9364c';G.fillRect(xx-w/2-24,r.y-LH*s*.46,w+48,LH*s*.92);G.globalAlpha=1;put(r.l.sp,xx,r.y,s,a,b)}}
  G.restore()}}}];

const cv=_out,ctx=cv.getContext('2d');
const scene=_out,sg=scene.getContext('2d'),g1=mk(270,480),g2=mk(68,120),a1=g1.getContext('2d'),a2=g2.getContext('2d'),built={};
// only the scene on screen is kept in memory; phones limit canvas memory
function release(i){const b=built[i];if(!b)return;for(const c of b.bag){c.width=0;c.height=0}delete built[i]}
function load(i){let b=built[i];if(!b){b=built[i]={bag:[],memo:{}};bag=b.bag;memo=b.memo;b.run=FILMS[i].make()}bag=b.bag;memo=b.memo;return b.run}
function draw(i,t){const f=FILMS[i],run=load(i),u=fr(t/T);G=sg;G.globalAlpha=1;G.globalCompositeOperation='source-over';
 const bg=G.createRadialGradient(540,860,0,540,960,1250);bg.addColorStop(0,f.bg[0]);bg.addColorStop(1,f.bg[1]);G.fillStyle=bg;G.fillRect(0,0,1080,1920);
 run(u);
 a1.clearRect(0,0,270,480);a1.drawImage(scene,0,0,270,480);a2.clearRect(0,0,68,120);a2.drawImage(g1,0,0,68,120);
 G.globalCompositeOperation='lighter';G.globalAlpha=.22;G.drawImage(g1,0,0,1080,1920);G.globalAlpha=.25;G.drawImage(g2,0,0,1080,1920);G.globalCompositeOperation='source-over';G.globalAlpha=1;
 const v=G.createRadialGradient(540,960,500,540,960,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');G.fillStyle=v;G.fillRect(0,0,1080,1920);
 }
function size(w){if(cv.width!==w){cv.width=w;cv.height=Math.round(w*16/9)}}


const _g=_out.getContext('2d');_g.setTransform(_w/1080,0,0,_w/1080,0,0);
return (_u)=>{const _t=_u*30;_g.save();draw(_i,_t);_g.restore();}
}