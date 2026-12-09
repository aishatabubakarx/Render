# stock-clips-41

41 original canvas animations (the ones previewed in chat), rendered by the **stock-motion-director capture kit** as **4K (3840x2160), 30 fps, ProRes 422 HQ MOV**. Every clip is the same code as the preview, drawn at the output size on a virtual clock, so the render is identical every time. All clips are opaque (no alpha).

## Render on GitHub
1. Create a repository and upload everything in this folder (keep the hidden `.github` folder).
2. Actions > **Render stock clips** > **Run workflow**. Pre-set to 4K / MOV / 30 fps / artifact. Tip: type `2, 12, 22` in **ids** first.
3. 41 jobs (one clip each) make artifacts `clips-N-0` (MOV + JPG thumbnail). `stock-pack` holds `clips.csv`, the Adobe Stock CSV and `metadata_full.csv`. Your upload workflow needs its shard list set to **0-40**.

## Time and size (measured on a slow 1-core test machine; GitHub's 4 cores should be faster)
| Clips | 4K frame time | Per clip |
|---|---|---|
| Fire/star clips 12-21 | about 1.5-2 s | 15-20 min |
| Particle clips 22-41 | about 2-2.5 s | 15-20 min |
| Glow-heavy clips 1, 2, 5 (shadow blur) | 16-46 s | 2-6 h (clip 1 is 25 s long = 750 frames) |
| Everything else (3, 4, 6-11) | not timed at 4K | probably 20-60 min |
Job limit is set to 355 minutes. Each 15 s ProRes 422 HQ 4K clip is about 1-1.5 GB.

## Soft spots (stated honestly)
- **Fire clips 12-21** draw their flames from a fixed 320x180 noise buffer that is smoothly scaled up, exactly as in the preview. They are 4K files but the flame detail is soft.
- **Loop seams**: clips 22-31 end with 10% faint dust instead of black, and clip 3 ends with its green area filled while it starts empty. All other clips start and end on matching frames (difference under 0.6 of 255).
- **Names and trademarks**: clip 11 shows index names (DOW, S&P, FTSE, NIKKEI, DAX, HSI, NSE) and clip 2 shows a coin with a B symbol. Both are flagged in `csv/metadata_review_*.csv`; check before submitting.
- **Pond5**: the price column is empty. Add your price before uploading.

## Files
`anims/` one page per clip, `catalog.json` clip list, `render.py` renderer, `clip_meta.txt` titles and keywords, `csv/` ready CSVs (Adobe Stock, Shutterstock, Pond5, review), `preview/` the five preview pages as shown in chat.

## Clips
| # | Title | Length | File |
|---|---|---|---|
| 1 | Red Market Crash Globe | 25 s | `001_red-crash-globe.mov` |
| 2 | Crypto Coin Crash | 15 s | `002_crypto-crash-coin.mov` |
| 3 | Bull Run Chart | 15 s | `003_bull-run-chart.mov` |
| 4 | Stock Ticker Tunnel | 15 s | `004_ticker-tunnel.mov` |
| 5 | Currency Orbit | 15 s | `005_currency-orbit.mov` |
| 6 | Inflation Gauge | 15 s | `006_inflation-gauge.mov` |
| 7 | Market Pulse Line | 15 s | `007_market-pulse.mov` |
| 8 | Data Skyline Bars | 15 s | `008_data-skyline.mov` |
| 9 | Gold Coin Rain | 15 s | `009_gold-coin-rain.mov` |
| 10 | Global Trade Routes | 15 s | `010_trade-routes-map.mov` |
| 11 | Market Crash Radar | 15 s | `011_crash-radar.mov` |
| 12 | Burning Sun | 15 s | `012_burning-sun.mov` |
| 13 | Blue Star | 15 s | `013_blue-star.mov` |
| 14 | Solar Flare | 15 s | `014_solar-flare.mov` |
| 15 | Ring of Fire | 15 s | `015_ring-of-fire.mov` |
| 16 | Rising Fireball | 15 s | `016_rising-fireball.mov` |
| 17 | Black Hole | 15 s | `017_black-hole.mov` |
| 18 | Supernova Blast | 15 s | `018_supernova-blast.mov` |
| 19 | Lava Planet | 15 s | `019_lava-planet.mov` |
| 20 | Green Plasma Orb | 15 s | `020_green-plasma-orb.mov` |
| 21 | Solar Eclipse Corona | 15 s | `021_solar-eclipse.mov` |
| 22 | Particle Sphere | 15 s | `022_particle-sphere.mov` |
| 23 | Particle Torus Ring | 15 s | `023_particle-torus.mov` |
| 24 | Particle Spiral Galaxy | 15 s | `024_particle-galaxy.mov` |
| 25 | Particle DNA Helix | 15 s | `025_particle-dna-helix.mov` |
| 26 | Particle Cube | 15 s | `026_particle-cube.mov` |
| 27 | Particle Heart | 15 s | `027_particle-heart.mov` |
| 28 | Particle Wave Grid | 15 s | `028_particle-wave-grid.mov` |
| 29 | Particle Tornado | 15 s | `029_particle-tornado.mov` |
| 30 | Particle Burst | 15 s | `030_particle-burst.mov` |
| 31 | Particle Infinity Loop | 15 s | `031_particle-infinity.mov` |
| 32 | Mirrored Wave Tunnel | 15 s | `032_mirror-wave-tunnel.mov` |
| 33 | Particle Ocean | 15 s | `033_particle-ocean.mov` |
| 34 | Particle Mountain Flyover | 15 s | `034_particle-mountains.mov` |
| 35 | Ripple Pond Particles | 15 s | `035_ripple-pond.mov` |
| 36 | Equalizer Terrain | 15 s | `036_equalizer-terrain.mov` |
| 37 | Particle Tunnel | 15 s | `037_particle-tunnel.mov` |
| 38 | Light Ribbons | 15 s | `038_light-ribbons.mov` |
| 39 | Particle Vortex | 15 s | `039_particle-vortex.mov` |
| 40 | Wave Interference | 15 s | `040_wave-interference.mov` |
| 41 | Neon Grid Floor | 15 s | `041_neon-grid-floor.mov` |
