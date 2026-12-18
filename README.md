# Motion library

Open Motion-Index.html locally to browse the 521 videos. It starts with the 145 JPG selections. Click a card to play its original animation. Controls and labels around the player stay out of the exports. Artwork drawn inside the scene stays visible. Preview frames use reduced resolution and can differ slightly in shadows, fonts and fine textures.

## Run on GitHub

1. Extract the ZIP into the root of a GitHub repository. Commit the contents including the hidden .github/workflows directory on the default branch. Keep the two workflow files together.
2. Open Actions → Render stock clips and images → Run workflow. For a short first run enter `2,62,142`. This exercises portrait WebGL, business graphics and landscape scenery, with three JPGs. Use `1` to check transparency. A blank field runs the full collection. Commas and ranges such as `142-150,282` work.
3. Download clips-* and images-* artifacts from the run. Media retention is seven days. The six separate CSVs cover the selected IDs. An image CSV appears only when a chosen scene has a JPG. Full sets are also inside csv/videos and csv/images. Remove the _images suffix for Adobe if needed and keep the two folders separate.
4. Use Re-run failed jobs for failed groups, or start a new run with the missing IDs. A new run starts those clips from frame zero. CSV rows represent planned exports. Check successful files before submitting.

## Scale and delivery

The full run has 215 independent jobs with one WebGL scene or up to three Canvas scenes each. Each job has a 345 minute limit. Rendering and storing hundreds of gigabytes of ProRes may use substantial Actions minutes and storage. Check your account budget first. Completion overnight is not guaranteed. Heavy software shaders can take longer than a job allows.

Every video has 450 frames at 30 fps, 15 seconds, silent. Horizontal output is 3840 × 2160 and portrait is 2160 × 3840. The moonrise uses the player's clear mode and ProRes 4444. Others use ProRes 422 HQ. The players draw to full resolution. Embedded textures, procedural pixel effects and offscreen layers retain any source limits. Selected scenes also save frame 180 at six seconds as a full-size quality 98 sRGB JPEG before video encoding.

The original stock uploader is included unchanged. The render workflow has a separate name so uploads stay manual. To send videos after review, run the upload workflow separately with the render run ID and configured secrets. The uploader handles videos only and may commit logs and metadata into the repository. Review the owner name Aishat Abubakar and blank Pond5 prices. Check current portal requirements for still illustrations. Review related versions before submission, especially the portrait and landscape pairs 2–11 with 12–21 and 402–461 with 462–521.

## Local checks

With Python 3.12, install requirements.txt, then run `python -m playwright install chromium`. Install FFmpeg with ffprobe and prores_ks. Run `python verify.py` to check the catalog and bundled metadata. Run `python render.py --ids 2,62,142` for a local render. The original standalone players are in anims. The renderer adapts their timing and frame dimensions in memory.

## Detail pass

Scene 334 now draws an out-of-focus city through curved beads of water with moving trails. Its preview is under All collections with Selected stills unchecked. The GitHub renderer increases the resolution of the main software 3D passes, cached procedural layers, reusable sprites, wave tunnel and selected background fields. Intentional out-of-focus passes and some expensive layers remain below 4K. Expect extra rendering time. All video IDs, still selections and filenames are unchanged.
