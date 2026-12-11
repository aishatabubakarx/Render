# Motion pack: 151 clips, true 3840x2160, 30 fps, ProRes 422 HQ MOV

1. Unzip into the root of your repository and commit everything, including `.github`.
2. Actions > Render stock clips > Run workflow. First run: ids `1,13,72` to check quality and timing.
3. Then run with ids blank. Download the `clips-N-0` artifacts (kept 30 days) and `stock-pack` (CSVs).

All clips together are roughly 100 GB. Check your Actions storage allowance first, or render in batches with `ids`.
Before uploading: read `metadata_review_*.csv` (similar-content and on-screen-text flags). Pond5 price is left blank.
Numbers: 1 golden snow, 2-11 screens, 12-61 first fifty, 62-111 second fifty, 112-121 new invoice titles, 122-151 topic titles.
