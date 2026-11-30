# Wedding films – 4K MP4 renderer (GitHub Actions)

Renders **all four** wedding invitation films to **4K (2160x3840, 9:16) MP4** with the nasheed. MP4 only.

| `video` | What it is | Engine |
|---|---|---|
| `garden` | 3D walk-through garden: gate, lantern path, flower arches, fountain, pools, mosque at sunrise | Three.js |
| `city3d` | 3D flight around the white and blue mosque and city, sunrise, fireworks | Three.js |
| `invitation` | The card design come alive: marble arch, blue satin drapes opening, gold details | Python (Pillow/NumPy) |
| `animation` | Animated skyline at night turning to sunrise, lanterns, fireworks | Python (Pillow/NumPy) |

## Use
1. Put this zip's contents in your repo: `.github/workflows/render-wedding.yml` at the repo root and the `wedding-render/` folder next to it. Your other workflows are not touched.
2. **Actions → "Render wedding film (4K MP4)" → Run workflow.**
3. Do a **test first**: set `test_frames` = `0,600,1150,1650,2200,2750` and run. You get still images per film (artifacts `stills-…`) so you can check the look, and see how long a frame takes.
4. Then run again with `test_frames` empty. Pick one film or `all`. Each film is split into `shards` parallel jobs (default 24); a final job joins the parts and adds the music. Download the MP4s from the run's **film-…** artifacts (tick `release` to also get them as GitHub Release files).

## If the workflow says it cannot find the project
The workflow searches the whole repo for `render.mjs`. If the `wedding-render/` folder is missing (for example an unpack or cleanup step removed it), it falls back to `wedding-render-payload.zip` anywhere in the repo and unpacks that. So keep either the folder or that zip committed.

## Notes
- Lengths: garden 94 s, city3d 94 s, invitation 96 s, animation 94 s (at 30 fps = about 2,800 frames each).
- The Three.js films are drawn by Chromium with software WebGL (runners have no GPU), so a 4K frame takes several seconds; that is why it is sharded. A public repo has unlimited Actions minutes; on a private repo the full 4K run uses a lot, so measure with the test run first. `res` = 1080 gives a fast preview render.
- Python films: all text, lines, banners and icons are drawn natively at 4K; the soft backdrop (marble, drapes, skyline, sky) is rendered at 1080x1920 and enlarged with Lanczos.
- Every shard replays the same deterministic timeline (seeded randomness), so the parts join without a seam.
- Fonts, three.js and the music are bundled; the only download is Playwright's Chromium (Three.js films) and numpy/pillow (Python films).
- Files: `videos/garden`, `videos/city3d` (scenes), `py/invitation.py`, `py/animation.py`, `render.mjs`, `plan.mjs`, `music/nasheed.mp3`.
