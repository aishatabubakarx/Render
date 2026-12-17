# Batch of 81 films: true 4K, ProRes MOV

81 cinematic 3D films (SW00-SW20 small worlds, BS01-BS20 brand stories, MS01-MS40 medical stories), each 20 seconds.

## Render on GitHub
1. Make a repository and upload everything in this folder (keep the hidden `.github` folder).
2. Actions > **Render stock clips** > Run workflow. In *Films to render*, leave it blank for all 81, or type a few codes such as `SW01,BS05` to try first.
3. Each film is rendered at **true 3840x2160, 30 fps, ProRes 422 HQ .mov**. There is nothing to choose.
4. Finished films appear in the run's **Artifacts** box as `clips-0-0` ... `clips-80-0`, one film each, already named exactly as in your CSVs. `stock-pack` holds your CSV files. Your upload workflow (set its shard list to 0-80) can send them to Adobe Stock, Shutterstock and Pond5.

## What is exact
- Every frame is drawn by each film's own code (`REEL.draw`, t = frame / 30) at 3840x2160 and read straight from the 3D canvas: no recording of a screen, no stretching.
- Fonts and three.js are bundled, so the render never needs the internet. On-screen text is kept where the code has it (Medical set, except #9) and off where the code turns it off.
- The file names come from the `Filename` column of your CSVs; `render_films.py verify-names` (run automatically first) stops the workflow if any name differs on any platform.

## Automatic continuation

Use the same repository. Replace the files at repository root, including .github/workflows/render.yml. Leave previous_run empty for a fresh batch. For recovery, enter just the digits after /actions/runs/ in a compatible run URL. Choose only the films you still need. Use the same film sources and settings to avoid visible seams. In particular, older unpatched shaders can look different from patched ones.

Each film has three parallel groups. Each group uploads a separate cp25 artifact after every 25 frames. A five-hour budget leaves time before the hosted job limit. After the active groups finish, a new planning job checks uploaded files and starts fresh runners for missing work. Up to four waves run automatically. A partial checkpoint is redone. If work is still missing, merge fails instead of publishing an incomplete film. A new manual run with previous_run can resume saved work. Do not cancel to pause unless necessary.

The original seg artifacts expire after one day. New cp25 artifacts request 14 days, subject to repository limits. Prior artifacts must stay available through merge. A run referencing an older run does not duplicate inherited checkpoints. Only one previous run can be referenced at once. For a long batch, select the most urgent unfinished films first. Expired or never-uploaded frames cannot be recovered. Completed clips from a prior run can be downloaded directly there.

Each 25-frame unit must fit within the five-hour budget on a fresh runner. If a checkpoint repeatedly fails, inspect the job log. A new run cannot fix a broken scene, exhausted quota or unavailable runner. Check Actions minutes and artifact storage before starting a large batch. No write token or external scheduler is required.
