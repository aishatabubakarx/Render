// Builds the job matrix for the workflow. Env: VIDEO, FPS, SHARDS, TEST_FRAMES, RES
import fs from 'fs';
const CATALOG = { garden: { engine: 'three', dur: 94 }, city3d: { engine: 'three', dur: 94 }, invitation: { engine: 'py', dur: 96 }, animation: { engine: 'py', dur: 94 } };
const e = process.env, fps = +e.FPS || 30, shards = Math.max(1, +e.SHARDS || 20);
const names = !e.VIDEO || e.VIDEO === 'all' ? Object.keys(CATALOG) : [e.VIDEO];
const w = +e.RES || 2160, h = Math.round(w * 16 / 9), include = [], videos = [];
for (const v of names) {
  const { engine, dur } = CATALOG[v], total = Math.round(dur * fps); videos.push({ name: v, dur });
  if (e.TEST_FRAMES) { include.push({ video: v, engine, shard: 0, start: 0, end: 0, frames: e.TEST_FRAMES }); continue; }
  const per = Math.ceil(total / shards);
  for (let s = 0; s < shards; s++) { const a = s * per, b = Math.min(total, a + per); if (a < b) include.push({ video: v, engine, shard: s, start: a, end: b, frames: '' }); }
}
const o = { matrix: JSON.stringify({ include }), videos: JSON.stringify(videos), w, h, test: e.TEST_FRAMES ? 'yes' : 'no' };
for (const [k, v] of Object.entries(o)) fs.appendFileSync(e.GITHUB_OUTPUT || '/dev/stdout', `${k}=${v}\n`);
console.log(`jobs: ${include.length} (${names.join(', ')}), ${w}x${h} @ ${fps}fps`);
