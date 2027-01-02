# CEYLON • Shadows of Colombo

**v0.6 · Harbour Lights** is a bilingual, single-player Three.js game built around a 3 × 3 km model of Colombo. Download [index.html](index.html) and open it in a browser with WebGL2. The game includes the city, models, fonts, artwork and engine in the file. No build or network access is needed for play.

## Where to start

- **Continue** follows Chapter 01, *The Return*. On first launch this opens the supplied [Ceylon-01.json](Ceylon-01.json) save at locker 27 in Fort. Choose **Saved games → New story** to play from the first conversation at Galle Face.
- **02 / The Red Bus** starts in Pettah. Meet Ira by bus 138, follow the route to the port, bring the uplink back online and take the footage to the beach. Starting after Chapter 01 carries the decision about Nethmi into the dialogue. Playing Chapter 02 directly defaults to keeping the slip when there is no earlier decision.
- **Free drive** puts you in a Comet GT on the coast road around sunset. Open **Garage & activities** to change your car, visit the beach, port range, Pettah or Lotus Tower, or take on the seven-gate coast sprint. The sprint has a 45-second limit and a local best time.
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
| V | Cycle chase, first person, cinematic and overhead cameras |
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

High graphics uses shadows, environment reflections, a half-float bloom pass when supported and ACES colour grading for gameplay and cutscenes. Touch devices start on Low. The stylized models, sky, water, rain, road surfaces, sound effects and ambient audio are generated locally.

## Saves and testing

Chapter 01 keeps the original v4 slots. Chapter 02 has its own v5 autosave and manual save, including drone progress. Saves live in the browser. Export a JSON backup before clearing storage, moving the HTML file or switching browsers. Browsers that restrict local storage may keep progress only until the tab closes.

[tests/game.cjs](tests/game.cjs) is an optional Chromium regression check. With Node.js, Playwright and its Chromium browser installed, run `node tests/game.cjs`. Set `CHROMIUM_PATH` to use an installed Chromium executable. The test uses an isolated offline page, moves the player to interaction points for story checks, aims at the simulated drones and drives the sprint with steering inputs.

## Credits and use

Original city model © Capital Coders Inc., TerraPrinter. Personal, school and non-profit use. Commercial use requires a TerraPrinter license. Map data © OpenStreetMap contributors (ODbL). Copernicus DEM GLO-30 © DLR e.V. & Airbus, Mapzen Terrain Tiles. Three.js (MIT). Barlow and Noto Sinhala fonts (OFL). See the notices in index.html.
