# Motion library

Open Motion-Index.html locally to browse the 521 videos. It starts with the 145 JPG selections. Click a card to play its original animation. Controls and labels around the player stay out of the exports. Artwork drawn inside the scene stays visible. Preview frames use reduced resolution and can differ slightly in shadows, fonts and fine textures.

## Run on GitHub

1. Extract this complete replacement at the repository root, including .github/workflows/render.yml. Commit the files on the default branch. Check that the workflow shows ubuntu-24.04. The source ZIP alone does not replace a running workflow.
2. Start a **new** run under Actions → Render stock clips and images → Run workflow. Leave IDs blank for 521 videos and 145 JPEGs. A partial selection such as 503-505 only renders those clips. The setup job always checks the browser, FFmpeg, 503–505, an alpha clip, a landscape shader and a landscape Canvas clip before releasing the queue.
3. Leave the run active. Closing your browser is fine. Each pass checks the group's published video and image artifacts. New runners are assigned automatically to unfinished groups in the same run. The last executed verification job shows outstanding IDs or confirms completion.
4. Download clips-* and images-* from Artifacts within seven days of their creation. Ignore cp-* recovery data. Each of the three platforms has separate video and image CSVs. The selections reflect the requested work. The image CSVs only appear when selected. Review successful exports before submitting.

## What survives a timeout

The full batch starts with 215 groups. Each runner works through two phases of about 105 minutes each, with a hard limit of 116 minutes per render phase. The job has 345 minutes including setup, checks and transfers. A completed group publishes immediately at its next phase boundary. Incomplete groups save recovery artifacts. Fresh runners start after the current pass has finished across the batch.

Each local segment is 30 frames. Only fully encoded segments enter the checkpoint. A new runner retrieves the most advanced uploaded checkpoint for the group, checks the media, skips finished clips and JPEGs and stream-copies the ordered segments into a final 450-frame MOV. A hard interruption loses work since the last successful checkpoint upload. An interruption before the first upload means that group starts again. A separate manually started run has a new ID and a separate checkpoint history. No data carries over from the previous package.

There are eight automatic passes at most. Two passes with no saved progress anywhere stop early to avoid repeated setup costs. A failed setup test stops the queue. Manual cancellation, GitHub outages, expired artifacts, unavailable runners, storage or billing limits, and persistent source errors can prevent completion. Recovery requires Actions read permission and uses the built-in token. No extra secret or new workflow dispatch is needed.

## Scale and delivery

The full ProRes collection can occupy hundreds of gigabytes. Recovery artifacts use additional storage. Allow enough Actions time and artifact space. The workflow does not send work to stock sites automatically.

Every video has 450 frames at 30 fps, 15 seconds, silent. Horizontal output is 3840 × 2160 and portrait is 2160 × 3840. The moonrise uses the player's clear mode and ProRes 4444. Others use ProRes 422 HQ. The players draw to full resolution. Embedded textures, procedural pixel effects and offscreen layers retain any source limits. Selected scenes also save frame 180 at six seconds as a full-size quality 98 sRGB JPEG before video encoding.

The original stock uploader is included unchanged. The render workflow has a separate name so uploads stay manual. To send videos after review, run the upload workflow separately with the render run ID and configured secrets. The uploader handles videos only and may commit logs and metadata into the repository. Review the owner name Aishat Abubakar and blank Pond5 prices. Check current portal requirements for still illustrations. Review related versions before submission, especially the portrait and landscape pairs 2–11 with 12–21 and 402–461 with 462–521.

## Local checks

With Python 3.12, install requirements.txt, then run `python -m playwright install chromium`. Install FFmpeg with ffprobe and prores_ks. Run `python test_recovery.py` to simulate an interruption with synthetic frames and real ProRes encoding. Run `python verify.py` to check the catalog and bundled metadata. Run `python render.py --ids 2,62,142` for a local render. The original standalone players are in anims. The renderer adapts their timing and frame dimensions in memory.

## Detail pass

Scene 334 now draws an out-of-focus city through curved beads of water with moving trails. Its preview is under All collections with Selected stills unchecked. The GitHub renderer increases the resolution of the main software 3D passes, cached procedural layers, reusable sprites, wave tunnel and selected background fields. Intentional out-of-focus passes and some expensive layers remain below 4K. Expect extra rendering time. All video IDs, still selections and filenames are unchanged.
