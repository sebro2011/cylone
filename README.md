# CEYLON • Shadows of Colombo

**v0.7 · Afterglow** is a bilingual, single-player Three.js game built around a 3 × 3 km model of Colombo. Download [index.html](index.html) and open it in a browser with WebGL2. The game includes the city, models, fonts, artwork and engine in the file. No build or network access is needed for play.

## Where to start

- **Continue** follows Chapter 01, *The Return*. On first launch this opens the supplied [Ceylon-01.json](Ceylon-01.json) save at locker 27 in Fort. Choose **Saved games → New story** to play from the first conversation at Galle Face.
- **02 / The Red Bus** starts in Pettah. Meet Ira by bus 138, follow the route to the port, bring the uplink back online and take the footage to the beach. Starting after Chapter 01 carries the decision about Nethmi into the dialogue. Playing Chapter 02 directly defaults to keeping the slip when there is no earlier decision.
- **Free drive** puts you in a Comet GT on the coast road around sunset. Open **Garage & activities** to change your car, visit the beach, port range, Pettah or Lotus Tower, or take on the seven-gate coast sprint. The sprint has a 45-second limit and a local best time.
- **Midnight Run** is a pursuit in **Free drive → Garage & activities → Midnight Run**. Head south through seven yellow gates within 32 seconds. The patrol follows your path, even if you change lanes. A countdown starts if the patrol comes within 9.5 m. Open a gap before the two seconds run out. The radar, the siren and the distance on the mission panel help you keep track of it. A clean finish earns a separate local best time. Pick **End run** in the garage to stop the event.
- **Original city tour** is available from the pause menu or by opening the file with the `#tour` fragment. Use `#free` for a direct start on the Colombo coast.

The game starts in Sinhala. Choose **EN** on the title screen or in the game to switch languages.

## Controls

| Input | Action |
| --- | --- |
| W / S, A / D or arrow keys | Move, reverse and steer |
| Shift on foot / Space in a vehicle | Sprint / brake |
| E | Enter a nearby parked car or tuk-tuk, or get out |
| F | Talk or use a nearby story object on foot |
| Drag the view | Look around, or aim while armed |
| Q | Cycle pulse pistol, arc launcher and empty hands on foot |
| Click, tap or Space while armed | Fire at a drone. The reticle turns green on a valid target |
| V | Cycle chase, first person, cinematic and overhead cameras. Cars share a right-hand-drive cockpit with live instruments, steering and a rear-view mirror |
| Hold B | Look back in the chase camera while driving |
| C | Freeze the scene in photo mode. Drag to pan, zoom with the wheel or ± buttons, and save a HUD-free PNG |
| G | Garage. Activities and quick travel are available in Free drive |
| M / minimap | Choose one of nine places, select a road or return to the objective |
| J / mission panel | Review clues, save, load or export during a chapter |
| R | Recover at a story checkpoint or return to the coast |
| Esc / P | Pause, change graphics, toggle sound or switch between clear weather and monsoon rain |
| Space / Enter during dialogue | Advance. Use Auto for timed playback or Esc to skip the scene |

Touch controls include steering and movement buttons, a car icon for the garage, a sight icon for equipment and a fire button. Tap the time display to change the hour where screen space permits. At the port, the two signal weapons disable drones only. The pulse pistol reaches farther and the arc launcher covers a wider angle. Both recharge automatically. After disabling the drones, approach the terminal again on foot.

## City and rendering

The original map and routing graph support a palm-lined coastal boulevard, market stalls, shopfronts, a cargo yard, container cranes, freighters and a beach with animated surf. The vehicle slot supports two GT finishes, two 4×4 finishes and three sedan finishes. Left-hand traffic follows sampled road paths, slowing for cars ahead and for the player on foot. Traffic vehicles are scenery and cannot be driven.

Afterglow adds curved body panels and new wheels to the two driveable GTs. Traffic uses simpler versions. The driving camera follows steering and reacts to impacts. Hard braking and slides leave fading tyre marks. Pedestrians and the courier bend their knees, elbows and ankles as they move.

For the full rain effects, select **High** graphics and **Monsoon** from the pause menu. High adds tyre spray, shadows and, on devices that support half-float render targets, bloom and a separate reflected view of the city on the sea and wet roads. Reflections and the cockpit mirror add rendering work. Try **Low** or the chase camera if frame rates drop. Touch devices start on Low. The sky blends two embedded panoramas with procedural sunlight, rain clouds and a night sky. Ambient sound, the engine and the siren use Web Audio.

## Saves and testing

Chapter 01 keeps the original v4 slots. Chapter 02 has its own v5 autosave and manual save, including drone progress. Saves live in the browser. Export a JSON backup before clearing storage, moving the HTML file or switching browsers. Browsers that restrict local storage may keep progress only until the tab closes.

[tests/game.cjs](tests/game.cjs) is an optional Chromium regression check. With Node.js, Playwright and its Chromium browser installed, run `node tests/game.cjs`. Set `CHROMIUM_PATH` to use an installed Chromium executable. The test uses an isolated offline page, moves the player to interaction points for story checks, aims at the simulated drones, checks the running animation and cockpit, and drives both races with steering inputs. It also checks the pursuit failure and retry paths and launches the original city tour.

## Credits and use

Original city model © Capital Coders Inc., TerraPrinter. Personal, school and non-profit use. Commercial use requires a TerraPrinter license. Map data © OpenStreetMap contributors (ODbL). Copernicus DEM GLO-30 © DLR e.V. & Airbus, Mapzen Terrain Tiles. Three.js (MIT). Barlow and Noto Sinhala fonts (OFL). See the notices in index.html.

The following [Poly Haven assets](https://polyhaven.com/license) are embedded as compressed WebP textures under CC0. The asphalt includes a normal map. The sky textures use the tone-mapped panoramas.

- Rob Tuytel — [Asphalt 02](https://polyhaven.com/a/asphalt_02), [Coast Sand 01](https://polyhaven.com/a/coast_sand_01), [Grey Plaster](https://polyhaven.com/a/grey_plaster)
- Charlotte Baglioni — [Grass Ground](https://polyhaven.com/a/grass_ground)
- Dimitrios Savva, Greg Zaal and Jarod Guest — [Belfast Sunset Pure Sky](https://polyhaven.com/a/belfast_sunset_puresky)
- Greg Zaal and Jarod Guest — [Kloofendal 48d Partly Cloudy Pure Sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)
