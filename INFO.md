# Nordheim Winter Games · Project handoff

[Home](https://nyyse.github.io/nordheim-ski-jumping/) · [Ski jumping](https://nyyse.github.io/nordheim-ski-jumping/?sport=jump) · [Giant slalom](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs) · [Slalom with FPS](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs&fps=1) · [Play with the FPS counter](https://nyyse.github.io/nordheim-ski-jumping/?sport=jump&fps=1)

## 17 December 2026 · Pick your game

The root URL now opens a home screen instead of ski jumping. It shows one card per registered event, built from `Winter.register`, so a new event appears there automatically.

- **Cards:** artwork, venue details, a short description and the player's best result from that event's own save (jump distance from `nordheim.mobile.1`, giant slalom time and medal counts from `nordheim.gs.v2`). Play opens `?sport=<id>` in a fresh page load.
- **Mode switch:** "Vs AI field" is selected and stored in `nordheim.home.v1`. "Online" is shown with a Soon label and disabled until a server exists.
- **Look:** the painted dusk valley from `ridge.js` with light canvas snowfall, which stops when reduced motion is set. No WebGL, Three.js scene or audio starts on the home screen, so it opens quickly. Layout covers desktop, landscape phones (two compact cards) and portrait (stacked, scrolling).
- **Navigation:** each event's menu has a gold "‹ Home" link before the other-sport link. `?sport=jump` and `?sport=gs` still open an event directly. The service worker strips query strings, so moving from Home to an event works offline.
- **Tests:** browser tests that expected the root to open jumping now load `?sport=jump`. `offline-test.cjs` and `live-check.cjs` start at Home, check both cards and tap into ski jumping. Event-switch taps skip the Home link.

## 17 December 2026 · A real giant slalom course, powder and broadcast feel

Playtest feedback said the giant slalom still felt like a straight road with gates. The course is now a 1.26 km mountain run with a 420 m drop and 47 gates per run. It bends left and right, changes pitch, tilts across the hill and passes through distinct scenery. The skier has to steer into every bend, hold an edge across side slopes and absorb a crest. The look follows the faceted, soft-shaded snow of Lonely Mountains: Snow Riders. Both events gained broadcast-style feedback.

### Course

| Section | Distance | What it asks |
| --- | --- | --- |
| Start | 0–40 m | Steep kick out of the start house |
| Upper rolls | 40–228 m | Open, rolling terrain above the tree line, long left-hand bend |
| The Wall | 228–425 m | Steepest pitch (about 30°), right-hand bend, the outside falls away behind nets, spectators and a TV tower on the bank |
| Forest traverse | 425–612 m | Side slope through dense firs, left-hand bend, gates set on the uphill side |
| The knoll | 612–668 m | Compression then a crest. At race speed the skier is airborne for about 0.6 s |
| Gully | 668–880 m | Narrow S-bend between rock walls, tighter rhythm |
| Meadow | 880–1100 m | Wide, fast and open, gentle right-hand bend under a moving chairlift, chalet with chimney smoke |
| Final pitch and finish | 1100–1260 m | Steep pitch into a stadium with grandstands, nation flags, sponsor boards and a big screen showing the clock |

- `slalom.js` keeps the tuned ski solver but runs it in course coordinates: `x` along the centreline, `z` to the right and `yaw` relative to the local heading. The centreline is integrated once from eased curves for pitch, bend (radius above 130 m), camber and piste width. When the centreline turns, the heading changes underneath the skier, so an unsteered skier drifts to the outside of a bend. Gravity along the skis includes the camber, flat skis drift toward the local fall line, and skidding slips the skier downhill on a side slope.
- Crests are physical. When the snow falls away faster than gravity can follow, the skier leaves the ground, flies ballistically and lands with an impact that briefly costs grip and speed.
- Gates are set from the terrain: spacing and offset vary by section and lean to the uphill side on a camber. Each run has 47 gates, 11.2% of the vertical drop. The rival field and the practice guide share one line-following autopilot.
- The run records four split times. Each gate reports whether the skier passed close to the turning pole (`tight`), whether the arc was clean (low skid) and the current clean-carve streak. These are feedback only. Time is still the only score.

### Look and atmosphere

- `piste.js` was rewritten around the winding course. Detailed snow strips follow the course for 90 m on each side, with berms, rising or falling valley sides, rock walls in the gully and pillowy powder. Off the piste the snow uses faceted normals. Underneath, one flat-shaded landscape of about 14,000 vertices fills the valley and rises to distant ridges, with snow or rock chosen per face from its slope.
- Ski tracks are persistent trenches for the whole run in pooled chunks: a blue floor and bright lips, cut deeper and wider in fresh powder. Hard edges and landings throw tumbling snow clods along with the existing powder spray. Soft flakes drift around the camera.
- Scenery varies by section: low-poly firs with snow tips in forest patches below a tree line, rock outcrops, orange safety nets on fast bends and steep pitches, piste markers on open ground, spectators, a start house, the chairlift, a chalet, a valley village and the finish stadium. Nation flags wave in the vertex shader.
- The menu shows a slow broadcast flyover of the whole course. A warm afternoon sun lights the course from ahead and to the left, so shadows of trees and gates fall toward the camera.

### Giant slalom game feel

- A split box compares each split with the best rival at that point. Run 2 compares the combined time. It shows the gap and the provisional place.
- Callouts appear for clean-carve streaks from three gates, tight lines, skids, misses and airtime. Section names appear as you enter them. The crowd swells near spectator zones, on streaks of five and when you are ahead at a split.
- Rivals come from real skiing nations and their form is reshuffled for each event. Results show medals, the best streak, tight gates and the longest air. Medal counts are saved.

### Ski jumping feel

- A green "To beat" line glows on the landing hill and a matching tag shows during the inrun and flight. It is the distance that takes the lead with a solid 54-point landing in the wind measured at the gate. The rivals ahead of you in the start order are simulated before your jump. Random numbers are drawn in the same order, so their results are unchanged.
- Once the judges have scored, the outrun shows "New leader", "Leader · final" or "So close". The crowd reacts with camera flashes in the stands. Touchdown throws snow clods and gives a short camera kick (off with reduced motion). Jump physics, scoring and controls are unchanged.

### Testing

- `node slalom-test.cjs` now checks the course shape (drop, bends in both directions, steepest pitch, camber, winding finish position), clean autopilot runs on both layouts at about 1:03, airtime over the knoll, four splits, streaks, bend drift, every rival finishing with splits, per-event rival variance and the earlier edge and pressure checks.
- `node gs-browser.cjs` passed on Chrome and WebKit: touch, keyboard, rotation pause, a disqualification, a full two-run race (2:04.67) and switching back to jumping offline. `gs-speed-test.cjs`, `offline-test.cjs`, `controls-test.cjs`, `cue-browser.cjs`, `camera-test.cjs`, `pose-test.cjs` and `test.js` pass.
- `node gs-carve.cjs` in a mobile viewport measured about 280,000 triangles and 163 draw calls including shadows, down from 234 in this build's first pass. Gates are merged into three meshes, phones use fewer prop variants, and only sections near the skier cast shadows. Building the valley takes a moment at load. Sustained frame rate on a physical phone still needs testing.

### Next work

- Playtest the Wall and the gully on a phone. Check that bends are readable at speed, that the side-slope drift feels fair and that the knoll landing is not punishing.
- Online mode (the home screen's disabled option). It needs a small real-time or turn-based server, for example sharing ghost runs and daily leaderboards. GitHub Pages can only host the client.
- Record the player's best run as a ghost and show live gaps against it.
- Consider time of day and snowfall options for the giant slalom, as the jump already has.

## 17 December 2026 · Slalom valley, snow and speed

The slalom course now descends into a 3D valley. The near piste rolls and banks gently, and the skier, gate lines and ski tracks follow that surface. Distant peaks move in perspective with the turns. Cold shadows, groomed ridges, old turn marks, wind-packed snow and ice glints give the foreground a stronger sense of motion.

- In `piste.js`, `makeValley()` builds a continuous low-poly valley beneath the course and past the finish. The sky uses a directional sunset shader. The detailed snow meshes extend farther than the dense forest and fences so there is no abrupt end to the terrain at the scenery cutoff. `PisteSnow` is a shared visual surface. The physics solver still uses the same course grade, timing and gate coordinates.
- The camera moves lower and closer as speed rises. Field of view widens from 42 degrees toward 67 degrees in a fast tuck, with a brief extra pulse at each panel. Tapered wind streaks follow the direction of travel at the edges of the screen. They use one small mesh without a fullscreen image copy. Reduced motion keeps the stable chase view and hides both sets of streaks.
- `race.js` drives helmet noise, stereo wind and a pitch sweep from speed, turns and proximity to the nearest panel. The passing rush replaces the repeated successful-gate chime. Missed gates in practice retain their alert.
- Run `node gs-speed-test.cjs` after packaging to check the high-speed field of view, wind layers, Web Audio gain, mute and reduced motion. `node gs-carve.cjs` checks the fast section. A mobile viewport on the test computer rendered about 276,000 triangles in the sampled turn. Check sustained speed on a real phone before drawing performance conclusions.
- Next playtest the gate sight lines at full tuck, the contrast of the blue panels on shaded snow and whether the peripheral streaks feel comfortable on a small screen. The ski jumping renderer and race rules were left unchanged.

## 17 December 2026 · Giant slalom carving and speed

Turn response now separates ski edge angle from body lean. Tip the sticks into a turn, let the outside leg take the load, then ease off and cross over to the new edges. The arcs outside the dials indicate each ski's share of the load. The amber ring marks the more heavily weighted ski.

- In `slalom.js`, the 120 Hz solver tracks lateral body lean and roll velocity with a damped spring. Loading changes the effective turn radius and grip. Edge reversals briefly reduce pressure while the skier rises. Coordinated turns retain more speed, while mismatched edges and excessive demand still produce slip. This is a tuned model, not measured equipment data.
- `piste.js` flexes the inside leg and extends the outside leg. The chase view lowers and closes in with speed, widens in a tuck and follows the turn with a slight delay. The camera rises during the edge change. Reduced motion uses the previous stable view without banking, vibration or speed streaks.
- Each tail now leaves a track based on that ski's bite and slip. Granules inherit velocity from the ski, spray out across the slope and settle with gravity and air drag. A fixed pool of soft sprites samples the entire wake. Edge sound moves toward the loaded ski and stronger wind follows speed. This update is confined to slalom.
- `node slalom-test.cjs` checks pressure transfer in both directions, including the interval when the edges have changed but body weight is still crossing over. The same scripted inputs cleared all 60 gates in 1:26.21, previously 1:33.69. These are regression times. Physical phone performance and subjective handling still need playtesting.

## 17 December 2026 · Shared architecture and giant slalom

The original URL opened ski jumping until the home screen was added (see Pick your game). The sport link under the title switches disciplines. Giant slalom is a separate event with a perspective chase camera, two race courses, ski tracks, wind, edge spray, time splits, a personal best and 12 simulated competitors. Jumping retains its original physics, competition, athlete animation, camera and controls.

### How to ski

Use one thumb per ski. Move both left or right to carve. Push up to tuck and reduce drag. Pull down to stand taller. Steering with one ski, leaning differently on each ski and applying opposing edges affect grip, load and speed. Release to return toward neutral. On a keyboard use WASD and the arrow keys. In practice the green dots suggest steering and a miss lets you continue. Only race results count toward the saved best.

### Rules and scope

Based on the [FIS Alpine ICR, November 2026](https://assets.fis-ski.com/f/252177/x/aaa441df78/icr-17-11-2026.pdf), especially articles 611.3, 661.4, 901, 903 and 906. This is a playable rules subset.

- Two runs use different layouts on one course. At first this was a straight 840 m course with a 260 m drop and 30 gates per run. The winding 1.26 km course described at the top of this file replaced it. Gates alternate red and blue with 8 m openings. Each gate has two pairs of poles with panels. The thin dye stripe marks the passage line.
- At 120 Hz the solver interpolates crossings of each boot and both ski tips separately. Missing a gate in race mode disqualifies the racer. Leaving the course or missing the finish gives a DNF. The game estimates the finish beam crossing from skier position and records hundredths. Lower combined time wins. Equal times share a place.
- The opponents run the same solver with different steering and tuck profiles. The event uses a small local field. It omits scheduled start windows, seeding and start-order procedures, race jury decisions, equipment checks, ski loss and falls. It is not a homologated event.
- `slalom.js` computes edge force, outside-ski loading, fore/aft weight transfer, drag, gravity and slip. The force and grip constants are tuned for play. `piste.js` draws a groomed surface, raised banks and two moving strips for compressed tracks. Loaded edges throw ballistic particles and fading powder into the air. This is a visual approximation of snow displacement, without persistent terrain deformation.

### Testing

Run `node slalom-test.cjs` for course checks, scripted clean runs, all rival finishes, missed and straddled gates, practice, independent steering and posture. After packaging, run `node gs-browser.cjs` for touch, keyboard, pause on rotation, a missed gate, an accelerated two-run race and switching back to jumping offline. Pass the public base URL as an argument to test the live version. `gs-preview.cjs` and `gs-carve.cjs` capture scenes and measure rendering work. The tests use synthetic inputs. A desktop mobile viewport cannot establish sustained iPhone frame rates.

## 17 December 2026 · Coach and starter

The coach looks downhill, raises an orange flag and sweeps it toward the hill. The starter uses a radio. Both shift their weight, breathe and follow the departing jumper. The gate light, board, chime and hint share a signal. Amber changes to green after 1.15 seconds on the bar. Players can start early or wait indefinitely. There is no timing bonus or penalty for the signal.

- `game.js` advances a separate seated clock only during active play. The skier's simulation time stays at zero until push-off. `start-cue.js` drives the presentation, including early departures. The light returns to red 0.88 seconds after release.
- `inrun.js` moves the jackets around waist pivots while boots stay planted. The split depends on the leg and jacket order in the Blender export. Recheck it after model changes. The flag uses a small deforming mesh. Breath and the start light share the existing soft sprite texture.
- `hill3d.js`, `scene.js` and `sound.js` use the same timing for the 3D signal, Canvas fallback and sound. The new motion is confined to the start. Jump physics, flight camera, landing and scoring are unchanged.
- Run `node cue-test.cjs` for both gates, early release and a long wait. `node crew-preview.cjs` captures the flag sequence. The mobile control tests reached on-time takeoff on both Chrome and WebKit.

## 17 December 2026 · Start gate and push-off

The skier now sits on a level bar with both hands beside the hips. The gloves hold the edge while the legs start to extend. The hands then lift clear and the arms sweep back into the tuck. The snow grooves continue under the tails of the skis. Both gate settings share the same stance.

The WebGL rig in `jumper3d.js` converts level seat coordinates into the rotated ski frame. The hip rises before it moves forward. A two-link arm solver targets each glove, compensating for the first moments of downhill movement. The grip releases between 0.105 and 0.36 seconds. `hill3d.js` uses the same bar dimensions and `inrun.js` extends the track independently of the moving gate. Physics, scoring, flight and landing are unchanged.

## Earlier work

- The competition uses two rounds, gates 6 and 7, distance and style points, wind compensation and a gate adjustment. Hill and wind parameters are game estimates. `simulation.js` runs at 120 fixed steps per second and `competition.js` manages the field.
- `alpine.js` renders the Three.js scene with Blender-exported geometry, procedural snow relief, lighting and shadows. `scene.js` provides a Canvas fallback. The approach camera moves closer with speed and eases back over the final 14 m. Reduced motion disables the push-in and shake.
- Mobile rendering simplifies repeated trees and fans, culls instances outside the camera and light views, uses a transparent wind overlay and adapts resolution to frame time. The FPS counter measures animation callbacks over one second. An iPhone playtest showed 30 fps with Low Power Mode enabled and 60 fps with it off. Results depend on the device and settings.

## Building and checking a release

This repository hosts the generated playable files. The editable project lives in the separate NordheimMobile workspace. Make changes there and regenerate the bundle. The web build embeds the scripts, art, audio and fonts in `index.html`. A versioned service worker supports offline play.

1. Run `node pose-test.cjs` for glove contact and arm and leg clearance. Inspect `node pose-preview.cjs` and repeat with `--lower`. Check the gate, push-off, tuck and takeoff.
2. Run `node package-mobile.cjs` and `node offline-test.cjs`. The browser checks use the local Playwright setup. Test two-thumb input and landscape rotation.
3. Update this file in the editable project with the change, implementation, test findings and next work for every release. Keep the notes suitable for a public repository.
4. Run `publish-github.ps1` with a descriptive commit message. It runs the simulation, takeoff, camera, pose, signal and slalom checks, packages the game and pushes the release and notes to main. GitHub Pages serves the root. Run `node live-check.cjs` after deployment.

## How to add another sport

1. Add a pure rules and physics module like `slalom.js`. It should support deterministic inputs and headless tests. Keep event-specific terms, equipment, rankings and course formats inside the module.
2. Register an event with `Winter.register(id, label, mount)` before `boot.js` runs. Include the scripts in `index.html` so the package builder embeds them. `winter.js` selects the event using the sport query parameter, adds the menu links and provides the fixed clock, FPS counter, twin-stick measurements and keyboard mapping. The selected event alone starts a renderer, audio and frame loop. Switching reloads the bundle to release resources.
3. Supply the event's scene, input interpretation, HUD and results. The jump adapter is `game.js`, the race adapter is `race.js`. Both use the shared HTML shell and Alpine rendering setup. `Piste.buildCourse()` replaces the jump hill and effects, retaining the models, light rig, powder texture and adaptive pixel budget. Slalom requires WebGL 2. The jump still supports the Canvas fallback. Use separate versioned storage keys per event.
4. Add simulation checks to the release script and test offline launches, switching, pause, rotation and two-thumb input in both directions. Check that adding the sport has no effect on jump results.

## Next work

- Test short and long turns on the steep sections. Watch whether the outside pressure ring swaps naturally and the next gate stays visible through the powder.
- Playtest slalom on physical phones with Low Power Mode off. Review turns in the fastest sector, thumb travel, spray visibility and long-session performance. Keep jump tuning unchanged.
- Add another alpine course using the existing skier and timing system. Evaluate downhill or super-G next. Their rules, gate spacing and speed should be set separately.
- The current single-file bundle includes both sports and shares assets. As art grows, consider separately cached sport packs with an offline download option. Preserve direct links and the standalone version.
