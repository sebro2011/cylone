# CEYLON • Open World v0.5 — Realistic Edition

A single-file, offline Three.js open-world game set in real Colombo, upgraded from v0.4 with a physically based, cinematic rendering pipeline.

Open `index.html` in a modern browser (WebGL2). No build step, server, or network assets are required.

## What's new in v0.5
- **PBR materials & environment reflections** — `MeshStandardMaterial` with per-surface roughness/metalness, procedural normal micro-relief, and a time-of-day PMREM sky environment for glass, chrome and vehicle paint.
- **HDR post-processing** — half-float render target, bloom on sun/lamps/window lights, ACES filmic tone mapping, dynamic exposure, subtle lens effects, vignette and film grain.
- **Atmospheric sky & ocean** — Rayleigh/Mie-inspired sky scattering, self-shadowing tropical clouds, sun disc, stars and moon; animated wave normals, Fresnel reflections, sun glitter and shoreline foam.
- **Detailed real-city surfaces** — weathered building palettes, framed window bays with floor slabs and blinds, dark asphalt roads, raised concrete curbs, dashed road markings, sidewalk slabs, baked building AO and street-lamp light pools.
- **Living streets** — coastal coconut palm avenues (including Galle Face Green), smoother foliage with wind sway and backlit translucency, sidewalk pedestrians, circling seagulls, lamp posts with glowing lanterns, and vehicles with brake/headlight emissives, a night headlight beam and suspension motion.
- **Procedural ambience** — ocean surf, distant city hum, daytime birds and an engine tone linked to speed, with no downloaded audio (toggle with **Sound** in the pause menu).
- **Dynamic time of day** — tap the clock to jump between noon, golden hour, dusk and night; 2048px soft shadows adapt to the sun.

## Save compatibility
Story mode, controls, and the version-4 save format are unchanged. `Ceylon-01.json` is included and automatically seeded as the autosave on first launch (so **Continue** resumes at locker 27, 17:51). You can also load any v0.4 save via **Saved games → Import JSON**.

Original city model © Capital Coders Inc.; map data © OpenStreetMap contributors (ODbL); Copernicus DEM GLO-30 © DLR e.V. & Airbus; Three.js MIT; Sinhala font Barlow / Noto OFL.
