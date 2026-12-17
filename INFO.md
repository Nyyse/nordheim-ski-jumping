# Nordheim K120 · Project handoff

[Play](https://nyyse.github.io/nordheim-ski-jumping/) · [Play with the FPS counter](https://nyyse.github.io/nordheim-ski-jumping/?fps=1)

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

## Next playtests

- Check the seated silhouette and glove release on small phones at both gates. Look for any contact between the near glove and thigh during the first half-second.
- Compare frame pacing over several consecutive jumps on different phones with Low Power Mode off. Record device, browser and affected jump phase before changing detail levels.
- Preserve the current flight and landing feel while iterating on the approach. No engine migration is currently planned for this build.
