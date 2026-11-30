// Builds the job matrix for the workflow. Env: VIDEO, FPS, SHARDS, TEST_FRAMES, RES, DUR
import fs from 'fs';
const e = process.env, fps = +e.FPS || 30, shards = Math.max(1, +e.SHARDS || 20), dur = +e.DUR || 94, total = Math.round(dur * fps);
const videos = e.VIDEO === 'both' ? ['garden', 'city'] : [e.VIDEO || 'garden'];
const w = +e.RES || 2160, h = Math.round(w * 16 / 9), include = [];
for (const v of videos) {
  if (e.TEST_FRAMES) { include.push({ video: v, shard: 0, start: 0, end: 0, frames: e.TEST_FRAMES }); continue; }
  const per = Math.ceil(total / shards);
  for (let s = 0; s < shards; s++) { const a = s * per, b = Math.min(total, a + per); if (a < b) include.push({ video: v, shard: s, start: a, end: b, frames: '' }); }
}
const o = { matrix: JSON.stringify({ include }), videos: JSON.stringify(videos), w, h, test: e.TEST_FRAMES ? 'yes' : 'no' };
for (const [k, v] of Object.entries(o)) fs.appendFileSync(e.GITHUB_OUTPUT || '/dev/stdout', `${k}=${v}\n`);
console.log(JSON.stringify(o, null, 1));
