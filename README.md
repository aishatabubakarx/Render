# Wedding film – 4K MP4 renderer

Renders the live Three.js garden-walk invitation into a **4K (2160x3840, 9:16) MP4** with the nasheed, on GitHub Actions. MP4 only.

## Use
1. Put this zip's contents in your repo (the `.github/workflows/render-wedding.yml` file must end up at the repo root, and the `wedding-render/` folder next to it). Your existing workflows are not touched.
2. **Actions → "Render wedding film (4K MP4)" → Run workflow.**
3. First run a **test**: type `test_frames` = `0,600,1150,1650,2200,2750` and run. You get still images (artifact `stills-garden`) to check the look and to see how long one 4K frame takes.
4. Then run it again with `test_frames` empty. The film is split into `shards` parallel jobs (default 24), each renders its slice, a final job joins them and adds the music. Download the MP4 from the run's **film-garden** artifact (or tick `release` to get it as a GitHub Release file).

## Notes
- 94 seconds at 30 fps = 2,820 frames. Frames are drawn by Chromium with software WebGL (no GPU on runners), so a 4K frame takes several seconds; that is why it is sharded. A public repo has unlimited Actions minutes; on a private repo the full 4K run uses a lot of minutes, so measure with the test run first. Use `res` = 1080 for a quick preview render.
- Every shard replays the same deterministic timeline (seeded randomness), so the parts join seamlessly.
- Fonts, three.js and the music are bundled; the render needs no outside downloads except Playwright's Chromium.
- Files: `videos/garden/index.html` (the scene), `render.mjs` (renderer), `plan.mjs` (splits the job), `music/nasheed.mp3`.
