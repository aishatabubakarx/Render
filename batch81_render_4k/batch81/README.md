# Batch of 81 films: true 4K, ProRes MOV

81 cinematic 3D films (SW00-SW20 small worlds, BS01-BS20 brand stories, MS01-MS40 medical stories), each 20 seconds.

## Render on GitHub
1. Make a repository and upload everything in this folder (keep the hidden `.github` folder).
2. Actions > **Render stock clips** > Run workflow. The only box is *Films to render*: leave it blank for all 81, or type a few codes such as `SW01,BS05` to try first.
3. Each film is rendered at **true 3840x2160, 30 fps, ProRes 422 HQ .mov**. There is nothing to choose.
4. Finished films appear in the run's **Artifacts** box as `clips-0-0` ... `clips-80-0`, one film each, already named exactly as in your CSVs. `stock-pack` holds your CSV files. Your upload workflow (set its shard list to 0-80) can send them to Adobe Stock, Shutterstock and Pond5.

## What is exact
- Every frame is drawn by each film's own code (`REEL.draw`, t = frame / 30) at 3840x2160 and read straight from the 3D canvas: no recording of a screen, no stretching.
- Fonts and three.js are bundled, so the render never needs the internet. On-screen text is kept where the code has it (Medical set, except #9) and off where the code turns it off.
- The file names come from the `Filename` column of your CSVs; `render_films.py verify-names` (run automatically first) stops the workflow if any name differs on any platform.

## How the work is split (so it finishes as early as possible)
81 films x 3 parts = 243 jobs, 20 at a time on a free account (more on paid plans). Parts are joined with no re-encoding. Software OpenGL (Mesa llvmpipe) is used: GitHub has no graphics card.
