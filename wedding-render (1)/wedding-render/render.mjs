// Renders one wedding film (Three.js page) to H.264 frames with a deterministic clock.
// Usage (full shard): node render.mjs --video=garden --w=2160 --h=3840 --fps=30 --start=0 --end=120 --out=seg/part_000.mp4
// Usage (test stills): node render.mjs --video=garden --w=1080 --h=1920 --fps=30 --frames=0,600,1500 --out=stills
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { once } from 'events';
const A = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([^=]+)=(.*)$/); return [m[1], m[2]]; }));
const video = A.video, W = +A.w, H = +A.h, fps = +(A.fps || 30), out = A.out || 'out';
const frames = A.frames ? A.frames.split(',').map(Number).sort((a, b) => a - b) : null;
const start = +(A.start || 0), end = +(A.end || 0);
const root = process.cwd();
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, s) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;

// Deterministic clock + seeded Math.random, so every shard builds the identical scene and timeline.
const INIT = `(function(){var s=1234567;Math.random=function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.TEXSCALE=${W >= 2000 ? 2 : 1};window.__q=[];window.__vt=0;window.requestAnimationFrame=function(cb){__q.push(cb);return 1};
performance.now=function(){return __vt};window.__step=function(ms){__vt=ms;var q=__q;__q=[];for(var i=0;i<q.length;i++)q[i](ms)};})();`;
const GL = ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--no-sandbox', '--hide-scrollbars'];
let browser, page;
if (process.env.USE_PUPPETEER) { // local sandbox test only
  const pp = (await import('puppeteer-core')).default, ch = (await import('@sparticuz/chromium')).default;
  browser = await pp.launch({ args: [...ch.args.filter(a => !a.startsWith('--use-gl') && !a.startsWith('--use-angle')), ...GL], executablePath: await ch.executablePath(), headless: 'shell', defaultViewport: { width: W, height: H } });
  page = await browser.newPage(); await page.evaluateOnNewDocument(INIT);
} else {
  const { chromium } = await import('playwright'); browser = await chromium.launch({ args: GL });
  page = await (await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })).newPage(); await page.addInitScript(INIT);
}
page.on('pageerror', e => console.error('PAGE ERROR', e.message));
await page.goto(`http://127.0.0.1:${port}/videos/${video}/index.html`);
page.setDefaultTimeout(180000);
await page.waitForFunction(`!document.getElementById('go').disabled && document.fonts.check('64px "Great Vibes"') && document.fonts.check('700 64px "Playfair Display"')`);
await page.addStyleTag({ content: '#cv,#mu,#rp{display:none!important}*{transition:none!important}' });
await page.evaluate('begin()');
const sim = async (a, b) => { if (b > a) await page.evaluate(`(function(){var r=R.render;R.render=function(){};for(var i=${a};i<${b};i++)__step(i*1000/${fps});R.render=r})()`); };
const shot = async i => { await page.evaluate(`__step(${i * 1000 / fps})`); return Buffer.from(await page.screenshot({ type: 'jpeg', quality: 97 })); };
fs.mkdirSync(path.dirname(frames ? path.join(out, 'x') : out), { recursive: true });
const t0 = Date.now();
if (frames) {
  let cur = 0;
  for (const f of frames) { await sim(cur, f); fs.writeFileSync(path.join(out, `${video}_${String(f).padStart(5, '0')}.jpg`), await shot(f)); cur = f + 1; console.log('still', f, ((Date.now() - t0) / 1000).toFixed(1) + 's'); }
} else {
  await sim(0, start); console.log('fast-forwarded to', start, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '13', '-pix_fmt', 'yuv420p',
    '-g', String(fps), '-keyint_min', String(fps), '-sc_threshold', '0', '-bf', '2', '-video_track_timescale', '90000', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = start; i < end; i++) {
    if (!ff.stdin.write(await shot(i))) await once(ff.stdin, 'drain');
    if ((i - start) % 10 === 0) console.log('frame', i, `${i - start + 1}/${end - start}`, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  ff.stdin.end(); await once(ff, 'close');
}
await browser.close(); srv.close(); console.log('done', ((Date.now() - t0) / 1000).toFixed(1) + 's');
