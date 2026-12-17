# Nordheim Winter Games · Project handoff

[Ski jumping](https://nyyse.github.io/nordheim-ski-jumping/) · [Giant slalom](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs) · [Slalom with FPS](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs&fps=1) · [Play with the FPS counter](https://nyyse.github.io/nordheim-ski-jumping/?fps=1)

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

The original URL opens ski jumping. The sport link under the title switches disciplines. Giant slalom is a separate event with a perspective chase camera, two race courses, ski tracks, wind, edge spray, time splits, a personal best and 12 simulated competitors. Jumping retains its original physics, competition, athlete animation, camera and controls.

### How to ski

Use one thumb per ski. Move both left or right to carve. Push up to tuck and reduce drag. Pull down to stand taller. Steering with one ski, leaning differently on each ski and applying opposing edges affect grip, load and speed. Release to return toward neutral. On a keyboard use WASD and the arrow keys. In practice the green dots suggest steering and a miss lets you continue. Only race results count toward the saved best.

### Rules and scope

Based on the [FIS Alpine ICR, November 2026](https://assets.fis-ski.com/f/252177/x/aaa441df78/icr-17-11-2026.pdf), especially articles 611.3, 661.4, 901, 903 and 906. This is a playable rules subset.

- Two runs use different layouts on one 840 m horizontal course with a 260 m drop. Each has 30 alternating red and blue gates with 8 m openings. Each gate has two pairs of poles with panels. The thin dye stripe marks the passage line.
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
