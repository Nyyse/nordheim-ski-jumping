# Nordheim K120 · Project handoff

[Play](https://nyyse.github.io/nordheim-ski-jumping/) · [Play with the FPS counter](https://nyyse.github.io/nordheim-ski-jumping/?fps=1)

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
4. Run `publish-github.ps1` with a descriptive commit message. It runs the simulation, takeoff, camera and pose checks, packages the game and pushes the release and notes to main. GitHub Pages serves the root. Run `node live-check.cjs` after deployment.

## Blueprint for additional sports

This is a proposal. The current build boots straight into ski jumping. Its competition logic, input hints, skier animation, camera and sound cues depend on jump-specific state. A second sport still needs integration work.

### Shared game code

Keep one browser loop, pause and rotation handling, touch and keyboard input collection, audio device, graphics budget and shared preferences. Offer reusable snow, sky, lights, crowds and result components. Put the interpretation of gestures inside each discipline. Keep the current jumping controls and default URL working.

### Sports and disciplines

A sport groups related disciplines. Each discipline defines rules, controls and scoring. Courses and event formats are data under a discipline. For example, alpine skiing could contain giant slalom and downhill. A new giant slalom course should only need a terrain profile, gate positions, finish and conditions. A new sport can have a different camera, movement model and equipment.

A proposed entry for the event registry looks like this.

```js
{
  id: 'alpine/giant-slalom',
  courses: ['training-slope'],
  load: () => import('./alpine/giant-slalom.js')
}
```

The loaded module would provide `createEvent({course, seed, settings, services})`. Each instance would own these operations.

| Operation | Responsibility |
| --- | --- |
| handleInput(action) | Translate touch or keys into discipline controls |
| step(dt) | Advance movement, rules and timing at a fixed step |
| draw(frame) | Update venue, athlete, camera and discipline-specific effects |
| hud() | Return labels, prompts, indicators and units |
| result() | Report finish status, rank, display value and breakdown |
| dispose() | Release audio, listeners and GPU resources before switching |

Keep ranking with the discipline. Ski jumping ranks higher points first. Giant slalom ranks eligible racers by lower combined time and handles missed gates separately. Store personal bests by discipline, course and rules version.

### Suggested implementation order

1. Wrap the existing jump in the proposed interface. Compare seeded takeoff, landing and score results to the current build before changing the menu.
2. Build one short giant slalom course with linked turns, edge grip, gate checks, split times and a finish. Use it to identify what really belongs in shared code.
3. Add a sport picker and load only the selected sport's models and audio. The current packager inlines every script, so this needs an updated web build and versioned offline caching for each pack. Preserve a standalone ski jumping build.
4. Test switching from jumping to slalom and back, including offline restarts, pause, rotation, audio cleanup and memory use on a phone. Add further courses once both events work end to end.

## Next playtests

- Check the flag and radio gesture in landscape at both gates, including an immediate push-off and a long wait. Verify that pause freezes the cue.
- Check the seated silhouette and glove release on small phones at both gates. Look for any contact between the near glove and thigh during the first half-second.
- Compare frame pacing over several consecutive jumps on different phones with Low Power Mode off. Record device, browser and affected jump phase before changing detail levels.
- Preserve the current flight and landing feel while iterating on the approach. No engine migration is currently planned for this build.
