# Nordheim Winter Games · Project handoff

[Home](https://nyyse.github.io/nordheim-ski-jumping/) · [Speed skating](https://nyyse.github.io/nordheim-ski-jumping/?sport=ss) · [Short track](https://nyyse.github.io/nordheim-ski-jumping/?sport=st) · [Ski jumping](https://nyyse.github.io/nordheim-ski-jumping/?sport=jump) · [Giant slalom](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs) · [Biathlon](https://nyyse.github.io/nordheim-ski-jumping/?sport=bi) · [Bobsleigh](https://nyyse.github.io/nordheim-ski-jumping/?sport=bob) · [Skeleton](https://nyyse.github.io/nordheim-ski-jumping/?sport=skel) · [Luge](https://nyyse.github.io/nordheim-ski-jumping/?sport=luge) · [Slalom with FPS](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs&fps=1) · [Play with the FPS counter](https://nyyse.github.io/nordheim-ski-jumping/?sport=jump&fps=1)

## Carving, pole clearance, fitted equipment and powder

The alpine skier now opens the tuck as the outside ski loads. The torso leans into the turn while the shoulders rotate toward the next gate. The inside glove drops and the outside glove comes forward. The upper body rises through the change of edges. All four disciplines use the same animation. Turn physics, controls, timing and equipment stats are unchanged.

In biathlon, both pole plants now use the moving glove and the angle of the ski. A pole releases if the anchor would bring it across the body or ski. The elbow follows the stroke and the pole stays 1.56 m long after smoothing. The ski and pole tests cover both sides, manual and automatic strokes, tucks and the transition to both shooting positions.

- Short track and speed skating share new Blender gloves with fitted cuffs, shaped palms, opposing thumbs and four curled fingers. The inside short-track glove reaches toward the ice. The resting long-track hand lies across the lower back.
- Skeleton has separate forefoot plates, sprint pins and heel pads. Luge has smooth tapered boots with ankle straps and instep covers. The editable sources are NordheimArena.blend and art/singles.blend. Reopening and exporting both reproduced the packaged models byte for byte.
- The piste and biathlon trail have deeper banks and wind-shaped relief with blue shading on the sheltered side. The trail's Blender snowbank sections share vertices at the joins. Powder mist and crystals use the same particle buffer. Jumping now binds the crystal map to the landing hill as well.
- The equipment and clothing lighting uses small procedural HDR environment maps for the arena and outdoors. Each cube face is 48 pixels square. Sun highlights follow the key light. The maps are generated locally with no downloads or additional scene renders.

### Checks and follow-up

Run node joint-sweep.cjs for 724 alpine poses, node pole-clearance.cjs for 1,800 frames on skis plus both shooting transitions, node bi-contact.cjs for terrain contact and node blade-contact.cjs for 1,920 skating samples. In the full-load test the chest inclined 23.7° to either side. Both arms cleared the shafts in the sampled skiing sequence. The clearance test measures distances to body segments, so unusual inputs still warrant visual checks. Chromium and WebKit completed giant slalom, ski jumping, biathlon, short track and long track. Mobile-sized browser checks included all three sliding events and curling.

Next, check sustained frame rate on a physical phone and review close turns, range entry and ski recovery from the chase camera. Browser emulation does not measure heat or sustained phone performance.

## Winter light, forest detail and athlete movement

The Alpine, Nordic and sliding courses now have wind-shaped spruce crowns and young trees near the banks. Ski jumping and flying share the lighter spruce meshes. The three Blender tree models use 68, 184 and 592 triangles. Their proportions, tilt and rotation vary across the hillside. A small repeating weather texture drives drifting cloud shadows, snow relief and cloud cover. The sun casts warmer light across the piste, with blue fill in the shadows and increased light scatter in the distance.

Both rinks use shared batches for overhead shafts and lamp glow. The skating tracks have stronger contrast in the ice reflections. Curling keeps a clear overhead tactical view, with the lighting effects in the perspective views. The ski jump's four light presets, the sliding track, clothing and equipment also have updated highlights. The lens uses the existing adaptive rendering pass.

The Blender scenes include revised arm and leg shapes, hip weighting and a continuous waist-to-thigh mesh on the skater. Five action curves are sampled over frames 0 to 32 into motion.js. The game blends those values with terrain contact and the athlete's actual input for carving, pole pushes, takeoff, skating and running starts. Skaters recover the pushing leg and keep the supporting blade down. Long track uses the blade pivot under the ball of the foot. Curling sweepers shift their hips over the supporting foot as their shoulders follow the brush. Race rules, scoring, equipment stats and controls are unchanged.

Use option 6 in Update Blender Models to export the saved actions locally. See Editing Blender Models.md for scene names. The exporter was checked by reopening the scenes and reproducing the motion data byte for byte.

- Run node blade-contact.cjs to sample blade height and leg reach through 1,920 poses. Use node joint-sweep.cjs for 724 ski poses and node bi-contact.cjs for 2,848 ski contact samples.
- The mobile-sized short track start went from 76 to 64 draw calls in the sampled main render. The giant slalom view at 165 m went from about 494,000 to 486,000 triangles. Scene counts depend on the camera and crowd. These measurements do not predict phone frame rates. Next, profile sustained play on an iPhone, especially at the biathlon grandstands and covered ice curves.

## Race equipment, snow and ice

The Blender athletes have revised suit panels and proportions, with separate light responses for fabric and polished equipment. Alpine racers wear orange and turquoise, with matching sidecut skis, fasteners and boots. Biathlon adds a detailed wood stock, sight, ski fittings and a clearer back number. Both skating events have new boot straps and helmet details. The sliding sports use revised helmet finishes and the bob has a new rear panel finish and fasteners.

- SnowKit reuses the frost texture for small packed ridges and softer glints. Alpine tracks follow each ski tail over the rendered surface and break in the air. Biathlon marks follow the loaded ski. The shared spruce models use three detail levels with shade baked into their vertex colours at load time.
- The skating rink has a lit press level, softer crowd lighting, sharper reflections and skate shadows. The sliding track has finer runner scratches, stronger sled reflections and a slightly closer bobsleigh camera. The race rules, controls and physics are unchanged.
- In the editable project, Update Blender Models now reads Resort.blend for option 1, bob.blend and singles.blend for 2 and 3, Nordic.blend for 4 and the Racer mesh in NordheimArena.blend for 5. The older snow.blend and biathlete.blend are inputs to earlier builds. The model shortcut preserves manual edits. Avoid regenerating a scene over edited work.
- After packaging, run node finish-look.cjs preview for race screenshots and rendering counts. Set MOBILE=1 for the 844 × 390 layout. The contact test sampled 2,848 biathlon ski positions. Chromium and WebKit checks covered alpine skiing and both skating events. Next, compare sustained frame rates on phones around the biathlon crowds and the covered sliding curves.

## Ski flying, race HUD and sliding starts

[Ski flying · K200 / HS225](https://nyyse.github.io/nordheim-ski-jumping/?sport=jump&hill=fly) is available beside HS140 in Ski Jumping. The hills share gear and settings. Each has its own distance record. The flying hill has a longer approach, landing profile, outrun and distance markers. Its K point scores 120 points and each metre is worth 1.2 points. Gate 6 compensation begins at 214 m. Competitors and the green line use the selected profile.

Press the backquote / tilde key to toggle developer mode. DEV ∞ uses a temporary copy of the wallet and equipment for this browser tab. Buy tiers in order without spending coins. Switching it off discards those purchases. Ordinary race records still count. The shortcut requires a keyboard.

Race overlays use compact translucent panels with lighter touch controls. Stick travel stays the same. Bobsleigh and skeleton allow shorter gestures and a wider range of alternating rhythms. Luge accepts a shallower pull and quicker paddles. After a real first push, a small recovery effort eases gaps between strokes. AI pace and corner physics are unchanged.

Run node flying-test.cjs for the profile and 96 wind, snow, gate, equipment and input combinations. After packaging, node flying-browser.cjs checks the two-round event. Run node hud-browser.cjs jump gs sl sg dh bi bob skel luge st ss curl for the temporary wallet and phone layout previews.

## Mobile event menus, equipment and results

Event menus carry the home screen icons and sport colors into each venue. Race briefings, distance choices and pause menus use light panels with the main action in gold. On small screens the ski jumping weather selector sits below the utility buttons.

The equipment shop shows all three slots, equipped tiers, stat changes and the coin shortfall for the next purchase. Prices, saved equipment and race rewards are unchanged. Results keep the next action visible while the summary and standings scroll separately. The standings highlight the player and bring their row into view. Curling keeps its own compact match panel over the ice.

Run node package-mobile.cjs before node venue-ui.cjs. The latter checks the Russian event screens and all three shop slots in each event at 568 × 320 using a temporary browser profile. Follow up on physical phones with display cutouts and larger text enabled.

## Sport selection and camera polish

The [home screen](https://nyyse.github.io/nordheim-ski-jumping/) now fits six sport tiles on a phone. Select [Alpine Skiing](https://nyyse.github.io/nordheim-ski-jumping/#alpine) for Downhill, Super-G, Giant Slalom or Slalom. [Sliding Sports](https://nyyse.github.io/nordheim-ski-jumping/#sliding) groups Bobsleigh, Skeleton and Luge. [Ice Skating](https://nyyse.github.io/nordheim-ski-jumping/#skating) groups Short Track and Speed Skating. Ski Jumping, Biathlon and Curling open directly. Existing sport URLs still work.

Custom SVG pictograms, English and Russian labels, safe-area spacing and a fullscreen control are on the home screen. All sports returns to the selector. Change event on a grouped event's start screen takes you to its siblings. On smaller displays personal records take priority over medal totals. The game keeps the existing local records and shop balances. Browsers can leave fullscreen during navigation. When fullscreen was selected on the home screen the game requests it again on the next play interaction where supported.

The local lens.js module adds a single camera pass for WebGL 2. Scene depth softens distant scenery and speed controls peripheral blur. The outdoor sun can produce a small highlight when visible. HUD, mirrors, menus drawn in HTML and overhead curling stay clear. Reduced motion, a low rendering scale, very large drawing buffers or sustained slow frames bypass the pass. Append &lens=0 to an event URL to compare the original camera. The mountain base extends farther into the haze.

menu-check.cjs covers seven English and Russian layouts from 320 × 568 to 1280 × 780, group links, personal records, keyboard navigation, fullscreen and returning from luge. Browser checks also cover ski jumping offline, alpine racing, sleds, biathlon, skating and mobile curling. Next verify sustained performance during long races on actual phones.

## Mountain light, spindrift and runner contact

### On the mountain

Alpine, biathlon and the three sliding events share two new layers of distant ridges. Their rock faces and snow caps pick up the direction of the key light. Haze separates the valleys, with warmer light near the sun. Ski jumping uses a more detailed version of its own mountain panorama, a lower daytime sun and extended visibility in clear weather. Gusts move loose flakes across the view. Reduced motion suppresses the gusts, and covered sections of the ice track shelter the camera.

The mobile ridge mesh in summits.js shares one draw call across both layers and reuses frost.js. It adds 6,400 triangles in a scene with roughly 528,000. The renderer draws the distant mountains and sky after the opaque terrain so hidden pixels can be skipped. A fixed 730 × 337 giant slalom render in desktop Chromium took 4–9 ms per frame across batches after warm-up, compared with 4–7 ms on the previous build. This measures repeated scene draws only. Verify sustained frame pacing and battery use on an actual phone.

### Ice and equipment

The new Three.js fittings in hardware.js attach to the Blender models. The long-track skate has a separate hinged blade, the short-track version a fixed mount. Both have curved steel edges. Luge adds curved calf pads and bridge fittings, skeleton gets frame trim, buffers, grips and polished runner edges. Blade recovery, gate fabric, pole rebound, drifting snow and the runners touching down have distinct sound layers. The sled's contact sound eases off while the wind continues over a crest.

### Gravity and handling

The sliding simulation uses 9.81 m/s², grade-corrected forward travel and pressure-dependent grip. The transverse motion is released when the ice would need to pull the runners inward. The sled then travels freely across the section until it meets the floor or bank again. Two shallow 39 mm crowns change the load on the approach to the Labyrinth and Omega. The g display and peak use a 0.22 s smoothing time, with the contact calculation using instantaneous force. This remains a simplified sled model with tuned steering, damping and energy transfer.

The ski jump inrun now accelerates with local ramp grade. Alpine skis unload at the gravity threshold, biathlon accounts for pressure in hollows and on rises, and short track includes corner load in blade resistance. Long track already accounts for gravity in lean and blade load. Curling uses gravity times a running friction coefficient, preserving draw weight.

### Checks

The sliding test suite covers slow and fast passages over the same crown, release, contact recovery, steering, course clearance and finish order. The reference runs were 65.98 s for bobsleigh, 68.14 s for luge and 70.28 s for skeleton. All 60 seeded guided runs finished. The largest gap measured in that sample was about 17 mm. Browser checks covered the outdoor events, both skating formats, sled sound and mute. The build remains available offline.

## 23 December 2026 · Snow crystals and polished ice

The snow treatment takes visual cues from [Hoarfrost](https://iammonzurul.github.io/hoarfrost/). Skiing and biathlon use fine wind relief, cooler snow in the hollows, view-dependent crystal glints and exposed stone on the mountains. The jumping hill shares the crystal grain. Skating ice has curved blade cuts, curling has a finer pebble texture, and sled ice has stretched frost and wear along the run. No changes to race handling or controls.

The local build script art/frost.cjs uses [ImprovedNoise](https://github.com/mrdoob/three.js/blob/r160/examples/jsm/math/ImprovedNoise.js) and [SimplexNoise](https://github.com/mrdoob/three.js/blob/r160/examples/jsm/math/SimplexNoise.js) from Three.js r160. Run node art/frost.cjs to regenerate frost.js. The [MIT license](https://github.com/mrdoob/three.js/blob/r160/LICENSE) is included with the baked data. Four channels hold periodic relief, fine grain, crystal seeds and curved scratches. The shared 256 × 256 texture uses mipmaps to fade tiny details in the distance. It adds about 0.34 MB to the single-file build, with no extra rendering pass or external requests.

Browser checks covered ski jumping, alpine, biathlon, both skating events, all three sleds and a full curling end. For the local rendering comparison, frost-bench.cjs takes a saved build basename and repeatedly draws a fixed giant slalom view at 730 × 337. Two runs per version gave rounded batch averages of 3–4 ms before and 3 ms after in desktop Chromium. These timings exclude gameplay and do not establish phone FPS. Next check sustained performance and shimmer in sunlight on physical phones.

## 23 December 2026 · Skating, runner grip, first-person curling and mountain scenery

### Playing the update

- [Curling](https://nyyse.github.io/nordheim-ski-jumping/?sport=curl) starts each player delivery at the thrower's eye level. Drag left or right to aim. The dotted line shows your release direction. The house inset shows stones already in play. Choose power and spin independently, then deliver. A draw with the starter equipment takes about 87% power on clean ice. Hold to sweep or swipe repeatedly across the ice for stronger brushing. This helps the stone carry farther and curl a little less. The player's travel clock now runs at 2.05× instead of 3.25×. Opponent deliveries run at 4.25×. The sheet and scoring distances are unchanged.
- [Short track](https://nyyse.github.io/nordheim-ski-jumping/?sport=st) and [speed skating](https://nyyse.github.io/nordheim-ski-jumping/?sport=ss) keep their tap and diagonal stroke controls. Blade pressure now builds and releases through the stride. Poor lean sends you wide and costs speed. The long-track overtaking skater moves around a lapped rival.
- [Bobsleigh](https://nyyse.github.io/nordheim-ski-jumping/?sport=bob), [skeleton](https://nyyse.github.io/nordheim-ski-jumping/?sport=skel) and [luge](https://nyyse.github.io/nordheim-ski-jumping/?sport=luge) have firmer contact on the banks. The runner sound follows speed and load, with quieter scraping and seams. A lower chase view shows ice highlights and a local reflection of the sled and crew.
- Alpine and biathlon keep their race handling. The new ridgelines, layered spruce trees, cloud shading and snow grain aim for a clearer sense of depth on the descent and around the stadium.

### Editable source and verification

The Blender builds in rink.py and art/resort.py generate NordheimArena.blend and art/Resort.blend, plus the two runtime model libraries. The arena adds detailed skates, suit panels, helmets and eyewear, spectator sections and roof bracing. See rink.js for lighting and pose changes, short.js and long.js for blade loading, and slide.js for loaded runner grip. The ice in curl-view.js reflects the arena. The lighter reflection pass in icetrack.js draws only the sled and athlete group. The new glide and granite loops are bundled in ice-audio.js for offline play.

Browser checks covered all three race distances in both skating events, two runs per sled, all four alpine disciplines, four biathlon formats and a complete curling end with scoring and payout. Curling checks also cover aim independent of power, swipe input, mobile controls, mute and shop bonuses. Next, check frame pacing, audio startup and the feel of swiping on a physical phone, especially with reflections enabled.

Earlier entries describe previous releases.

## Curling arena, athletes and equipment

[Play curling](https://nyyse.github.io/nordheim-ski-jumping/?sport=curl)

The TV camera follows a sliding delivery, switches behind the sweepers and returns to the overhead house view before contact. Tap TV for the overhead-only mode, also the default for reduced motion. The four curlers rotate after two throws each. Two sweepers follow the stone and brush to the player's touch or the AI's call. The animated stands, rink boards and end score screens surround the sheet. Stadium sound and applause share the existing mute control.

Open Shop before a match. Sliders increase the upper limit for hit weight, gloves extend the spin range and brooms strengthen sweeping. Each has five colour tiers. The red team's equipment is fixed at match start. Gold has its own sweep plan and gets no player bonuses.

The local source uses art/curling.py and art/curl-arena.py in Blender to generate art/Curling.blend and curl-model.js. Body parts are posed in curl-arena.js with joint targets on the ice, handle and broom shaft. For an editable motion study, run node package-mobile.cjs, node curl-bake.cjs, then Blender in background on art/Curling.blend with -P art/curl-preview.py. The resulting art/Curling-motion.blend has 101 frames with release at frame 49. Editing this sample does not change the live procedural rig.

Checks include curl-test.cjs, curl-shop.cjs for persistence and stat controls, curl-mobile.cjs for Russian portrait and audio, curl-venue.cjs for camera angles, and curl-browser.cjs for a full end with both cameras. Still check sustained frame rate and grip alignment on an installed phone.

## Curling, ski contact and ice handling

[Play curling](https://nyyse.github.io/nordheim-ski-jumping/?sport=curl) · [World Curling rules, September 2026](https://worldcurling.org/wp-content/uploads/2026/10/Rules-of-Curling-2026.pdf)

Choose a quick end or a ten-end match against gold. Red starts with the hammer (◆). Tap the ice for a draw, then fine-tune aim, weight and spin. The dotted path predicts unswept travel without collisions. Hold Sweep while the stone travels to lengthen and straighten its line. You can also sweep the opposing delivery after it reaches the tee. Space delivers or sweeps. Stone and brush sounds follow the motion, with a separate granite impact for each contact.

- Eight alternating deliveries per team. The scoring team delivers first next end. A blank preserves the hammer. Ties go to extra ends. A stone touching the house counts if closer than the opponent's nearest. Side, back and hog boundaries, the contact exception, five-rock free guard protection and centre-line no-tick are implemented. The player may accept or restore after an AI tick. The AI chooses restoration after a player tick.
- This is a tactical simulation. Stone physics starts just before the near hog line. Time is accelerated, and the brush controls the delivered stone. It omits official time clocks, umpiring and last-stone draw qualification. Finish a match to earn wallet coins.
- Local files include curl.js for the 120 Hz simulation and AI, curl-view.js for WebGL and sound, curl-game.js for controls, and art/Curling.blend. Run Blender in background with -P art/curling.py to regenerate the scene and curl-model.js. The GitHub Pages build contains the exported geometry.
- Biathlon now uses pressure-dependent individual ski marks, contact spray, textured snow and a smoother pole impulse. Jumping tracks spread with the telemark stance and braking. Compression and drift affect coast-down. Both skating races have damped lean, delayed hip transfer and finer scratches. All three sliding events have distinct runner response, recent runner traces and layered Blender firs.
- Local checks include curl-test.cjs, curl-browser.cjs, curl-mobile.cjs, bi-formats-browser.cjs, short-browser.cjs chromium, long-browser.cjs chromium, ice-check.cjs bob skel luge and cue-browser.cjs. Next verify handling, sustained performance and audio on an installed iPhone.

## Alpine edge release and Nordic valley

All four alpine events now carry a signed slip angle separately from ski heading. Speed, edge release and overload increase lateral drift. Pressure shortens recovery, airborne skis keep their travel direction, and skidding costs speed. Ski tips, pole brushes and powder follow the ski angles. The existing camera shake and controls are unchanged.

Biathlon uses the new art/Nordic.blend scene. Run Blender in background mode on art/biathlete.blend with -P art/nordic.py to rebuild it, biathlete-model.js and nordic-model.js. The original weighted rig and live shooting plates remain. The new blue race kit, walnut rifle, layered firs, mats, target gallery, course stakes and snowbank sections come from Blender. Trail conforms the banks to each route, adds paired grooves and mesh fencing, and shares the alpine lodge model. The closer chase view adjusts pitch to retain the boots on climbs.

Checks cover alpine AI and clean runs, equipment, camera and speed, biathlon course seams, penalties and all four formats. Next check frame rate on an actual phone, especially the mass start. GitHub Pages distributes the packaged game. Editable scenes stay in the local art folder.

## Alpine resort and skier

All four alpine events now use the Blender resort assets. The orange and turquoise default kit has a fuller jacket, chest-weighted hood, new suit panels, helmet and ski finishes. The 19-bone rig and equipment upgrades remain in place. The alpine race bib is hidden to show the jacket. The chase view is closer and the skier stands a little taller. Changes to pose and powder affect presentation only.

The valley uses three levels of spruce detail, three faceted summit meshes and timber lodges with snow-covered roofs, balconies, windows and chimneys. The alpine renderer positions the meshes along the race course and adjusts the mountain footprints around bends. Daylight and snow spray have also changed.

In the editable project, run Blender in background mode with art/snow.blend as the input and art/resort.py as the script. This writes art/Resort.blend, resort-model.js and snow-model.js. Keep edits in the generator or a separate Blender copy, since regeneration replaces the outputs. The GitHub Pages bundle embeds the game meshes.

After packaging, node weight-browser.cjs gs sl sg dh checks race results, Downhill dye and scenery clearance against centreline samples spaced three metres apart. The joint sweep checks 724 poses. Physical phone frame rates and the visual match to the winter reference still need review on device.

## Balance and winter lighting

Slalom has faster edge changes, a tighter turn radius and extra grip. Downhill reduces drag in tuck. The standard equipment autopilot reached 168 km/h compared with 150 previously. Ski jumping gives more roll support, faster extension and extra landing forgiveness with Balance assist enabled. Early landing cue calls Land sooner.

Biathlon defaults to Quick. Sprint is 4.5 km, Pursuit 7 km, Individual 8 km and Mass Start 7.5 km before penalty loops. Full distance in the format bar restores the longer races. Shooting order, 150 m loops and Individual time penalties are unchanged. Quick records and Sprint qualification use separate storage so existing full-distance progress remains intact.

Shared snow adds close powder grain, surface relief and glints. Outdoor lighting, clouds and the distant alpine terrain transition have been revised. The sliding track has stronger runner grooves and directional highlights. Both indoor arenas have overhead light shafts.

This is the first pass toward the four visual references. Next priorities are layered Blender firs and resorts, skiers and equipment, arena interiors and crowd detail. Test physical phone performance before raising the rendering budget.

## Skater rebuild and long-track speed skating

Short Track now accepts alternating taps anywhere on the left and right pads. Faster alternating taps build speed up to the drive limit. Both corner targets still require a sustained lean. A and Right Arrow alternate pushes, A and Left Arrow together hold the corner.

Speed Skating uses the same rig in a larger indoor oval. Choose 500, 1,000 or 1,500 m against one opponent or practice alone. Start a slide at the bottom centre of one pad. Swipe up and outward to its green target, then repeat on the opposite pad. Look for the glowing rim to help time the next push. A regular rhythm around two pushes per second helps more than rapid flicks. Keyboard controls use the same timing with A and Right Arrow. Hold the targets in corners. The computer handles lane changes and yielding. English and Russian, the shared wallet, a separate equipment shop and personal records under nordheim.ss.v1 are supported.

The 400 m lane plan uses 112 m straights and bends measured at 26 and 30 m, based on [ISU Speed Skating Sports Rules, track option 2](https://isu-d8g8b4b7ece7aphs.a03.azurefd.net/isudamcontainer/CMS/Corporate-Site/Governance/Isu-Regulations/2026-Speed-Skating-Sports-Rules-20260514-FINAL-as-of-12-June-2026--1--1780932044-4787.pdf). The 1,000 and 1,500 m starts are staggered with no exchange on their first partial straight. The game simplifies lane discipline and officiating for a single paired race.

The Blender source rink.py creates NordheimArena.blend and rink-model.js. The Racer mesh has 2,324 weighted vertices and 16 deform bones. Its Blender vertex groups drive a skinned mesh in the game. Runtime inverse kinematics place the knees, skates and elbows. The Long track collection is hidden by default so the two arenas can be inspected separately. Both crowd layouts follow the exact seating rows exported from Blender. Distant spectators use lighter geometry.

After packaging run node short-test.cjs, node long-test.cjs, node short-browser.cjs chromium webkit and node long-browser.cjs chromium webkit. Browser tests check real input events before accelerating the races. Long-track tests include cadence, lane-plan length and crossover separation. Phone performance and thumb ergonomics still need device testing. Curling remains planned.

## Original Nordheim Ice Arena · Short track

Choose 500, 1,000 or 1,500 m. Practice alone or race a heat, semifinal and final. Five skaters start the shorter races, seven start the 1,500 m. The top two advance over 500 and 1,000 m, the top three over 1,500 m. A classified last round pays once through the shared wallet. The shop has skates, a suit and a helmet. The timer bar shows remaining energy. Personal bests are local under nordheim.st.v1.

Wait for the gun. Alternate taps on the straights. Move both sticks sideways to change line. Hold both green targets to lean through turns. On keyboard alternate A and Right Arrow, then hold A and Left Arrow through the bends. Drafting saves energy. Avoid a second false start or repeatedly charging into an occupied lane.

The rink uses a 60 × 30 m sheet with 28.85 m straights, an 8 m inner radius, 8.5 m measurement radius and seven blocks in each bend. The 111.12 m reference lap gives 4½, 9 and 13½ laps. See the [ISU technical rules and track diagrams](https://isu-d8g8b4b7ece7aphs.a03.azurefd.net/isuproduction/uploads/images/isustatutes/documents/2024_Special_Regulations_Technical_Rules_Short_Track.pdf) and [records for pace calibration](https://www.isu-skating.com/en/show-time/short-track-world-and-olympic-records/).

This is an abbreviated tournament with newly drawn opponents. There is one fixed oval. The inside edge is constrained, the leading blade position is estimated and a repeated hard lateral block incurs a simplified penalty. Full referee calls, video review, appeals, official seeding and relay events are outside this version. Collisions resolve at 120 Hz with body envelopes, lateral impulses and stumble recovery. Hands and blades are animated separately and may still touch in close passes.

The editable project uses rink.py in Blender to generate NordheimArena.blend and rink-model.js. The script is the mesh source. Running it rebuilds both files. rink.js adds planar reflections, cut marks, moving spectators, branding and two-segment inverse kinematics. short.js owns race physics and skate.js owns inputs, UI and audio. Run node short-test.cjs and, after packaging, node short-browser.cjs chromium webkit. The first test covers active skater separation, finish times, false starts and lapping. Browser tests accelerate the races after checking touch and keyboard inputs. Real phone performance remains to be checked.

Long-track speed skating is now playable. The indoor arena can also support a future curling sheet.

## Gate alignment and race atmosphere

Downhill dye passes through the inside posts using the same half-width as the gate opening. The old crossbar stripe on the snow is gone in Downhill. Both ends of each alpine panel gate follow the local snow height, keeping the opening the right width on banked slopes.

Wind across all sports now changes direction, pitch and intensity at irregular intervals. Alpine wind also follows tuck, speed, edging and airtime. Covered sliding sections soften the rush. Groups of spectators cheer over the stadium murmur near the track, with quieter surroundings while aiming in biathlon.

Run node weight-browser.cjs dh sg sl gs after packaging to test all alpine results and compare the 64 inside posts against the interpolated dye path. Browser checks also covered both jump rounds, all biathlon formats and audio output in both heats of each sled event.

## Race coins, gear shops and sound effects

Open Shop in an event menu to compare stats, buy an upgrade or switch back to owned gear. English and Russian are supported. All sports spend from one local balance. The four alpine disciplines share equipment, as do the biathlon formats. Jumping, bobsleigh, skeleton and luge each have their own shop.

Each shop has 15 items across three slots. Upgrade each slot in order. Standard is free, Precision costs 120 coins, Velocity 550, Pro 1,800 and Elite 5,400. A full Elite set from scratch costs 23,610. The existing models change colour with each tier, from the original finish through turquoise, orange, violet and gold.

| Sport | First Elite item | Second Elite item | Third Elite item |
|---|---|---|---|
| Alpine | Skis +19% edge grip | Poles +42% start speed | Suit −13% drag |
| Jumping | Skis −16% inrun drag | Suit +32% roll damping | Boots +9% takeoff power |
| Biathlon | Skis −17% friction | Poles +22% push | Rifle −38% sway |
| Bob, skeleton, luge | Bob or sled −19% runner friction | Suit −32% steering delay | Helmet −12% drag |

A ranked result pays once at the end of the event. Practice, crashes without a classification and incomplete runs earn nothing. Placement relative to the field determines the payout, with a podium bonus. A win earns 180 coins in Downhill, GS, Slalom and the sliding events, 153 in Super G and 99 in jumping. Longer biathlon wins pay 900 for Sprint, 1,080 for Pursuit, 1,260 for Mass Start and 1,620 for Individual.

Progress lives in this browser under nordheim.shop.v1. Existing Precision and Velocity unlocks carry over from nordheim.kit.* across all three slots. Clearing site data removes the wallet and equipment.

Downhill has blue snow dye following the gates and marking jump crests, plus alternating red and blue gates. Biathlon uses mechanical target sounds and drops the crowd bells. Sliding audio responds to speed, corner load, sideways scrub, wall hits and covered sections. New contact sounds include ski landings, bumps and pole strikes.

Browser checks cover buying, re-equipping, old unlocks, saved balances, final payouts across sports and reopening jump standings. Run shop-browser.cjs and shop-jump.cjs after packaging to repeat the shop and jumping checks.

## Biathlon formats and mobile update

[Sprint](https://nyyse.github.io/nordheim-ski-jumping/?sport=bi) · [Pursuit](https://nyyse.github.io/nordheim-ski-jumping/?sport=bi&format=pursuit) · [Individual](https://nyyse.github.io/nordheim-ski-jumping/?sport=bi&format=individual) · [Mass Start](https://nyyse.github.io/nordheim-ski-jumping/?sport=bi&format=mass)

The formats follow the senior men's distances, shooting sequences, start types and miss penalties in the [IBU Event and Competition Rules](https://assets.ctfassets.net/cz0vl36hcq0x/7mkQn1kQTB7VzlUZHAcuec/c8897efcf14ccded0f82af3513c6e5ef/ECR_Rules_2026_cap03.pdf). Each range visit requires five shots, with a manual bolt cycle between them. P means prone and S means standing.

| Race | Distance | Laps | Shooting | Start | Per miss |
| --- | --- | --- | --- | --- | --- |
| Sprint | 10 km | 3 | P S | Interval | 150 m loop |
| Pursuit | 12.5 km | 5 | P P S S | Previous Sprint gaps | 150 m loop |
| Individual | 20 km | 5 | P S P S | Interval | 60 seconds |
| Mass Start | 15 km | 5 | P P S S | 30 together | 150 m loop |

- The game uses 12 starters in the interval races and carries all 12 through to Pursuit. Tap the 15 s button in Sprint or Individual to select the usual 30 s interval. Ranking in these races uses elapsed time including penalties. The Mass Start first shooting lane matches the bib. Later visits and Pursuit allocate lanes in arrival order.
- Finish a Sprint on the same browser to seed Pursuit. The latest completed ranked Sprint replaces the previous qualifier. Gaps round to whole seconds. Racers over four minutes back start at four minutes with the full deficit retained for scoring. Earlier starters are already racing when the player's countdown ends. For head-to-head finishes the simulation uses unrounded crossing times. There is no jury, photo-finish camera or automatic removal of lapped athletes.
- The old 1.2 km loop has been replaced with full-distance trails. Actual distance varies slightly with the chosen mat. Best times now use separate format records. Previous short-course records stay in storage. Equipment remains shared across biathlon formats. Range practice uses short approaches.
- The sight filters stick velocity and drift. Pulse and breathing advance continuously as heart rate changes. Touch down on the left half and move from that point to aim. The 3D view stops redrawing while the scope covers it.
- Mobile HUDs are smaller across sports. Use the expand icon on the event menu. Unsupported browsers offer install instructions. On iPhone, open in Safari and use Share → Add to Home Screen, then launch from that icon. The installed app requests fullscreen. During visible gameplay the game requests a screen wake lock where supported and releases it on pause or finish. OS power restrictions may override the request.
- Audio prioritizes ski contact and starts the output on the first interaction. Recording decoding is staggered. The standalone game still contains its audio for offline use.
- Local checks include biathlon-test.cjs, bi-browser.cjs, bi-formats-browser.cjs and mobile-race-test.cjs. The last two simulate wake-lock responses in browser tests. Real-device sleep, browser chrome and audio latency require phone testing.

## Weight Update

[Downhill](https://nyyse.github.io/nordheim-ski-jumping/?sport=dh) · [Super-G](https://nyyse.github.io/nordheim-ski-jumping/?sport=sg) · [Slalom](https://nyyse.github.io/nordheim-ski-jumping/?sport=sl) · [Giant Slalom](https://nyyse.github.io/nordheim-ski-jumping/?sport=gs)

### Four alpine events

Each event has its own elevation profile, bends, gate sequence, ski response, timing, medals and best time. All share the Nordheim scenery kit. The horizontal course station measures the winding centreline. Vertical drops come from integrating the grade. The designs use the [FIS Alpine ICR](https://assets.fis-ski.com/f/252177/x/8711974a95/icr_21-12-2024.pdf) as a guide. Scoring allows pole brushes and simplifies vertical combinations for touch controls.

| Event | Course station | Drop | Gates | Format | Guide peak |
| --- | ---: | ---: | ---: | --- | ---: |
| Downhill | 3,020 m | 908 m | 32 | One run, 14 m gates and three jumps | 150 km/h |
| Super-G | 2,010 m | 679 m | 46 | One run, sweeping linked bends and a crest | 129 km/h |
| Giant Slalom | 1,260 m | 418 m | 47 / 47 | Two runs, combined time | 106 km/h |
| Slalom | 585 m | 202 m | 54 / 55 | Two sets, flexible poles, three hairpins and two longer vertical combinations | 64 km/h |

Peaks are measured from stock practice-guide runs. In slalom, pass between each red or blue pair. In a vertical combination, cross or brush the line joining the two poles along the fall line. In downhill, set your direction before the lip. Steering returns on landing.

### Weight transfer

- Alpine skis unload over convex terrain and load up through compressions. The skier carries weight across edge changes. Jumps separate horizontal and vertical velocity and project the landing onto the slope.
- On the ice track the start ramp, Schuss, Long Drop and the approach to Omega are steeper. Long Drop reaches a 19% grade. The 16-curve track falls approximately 154 m by the finish. The Blender structure, bridge and walls were rebuilt from the revised stations.
- Sled response depends on mass, grade and load. Steering pressure builds and releases gradually, most noticeably in the bob. Countersteering helps catch a slide. Crew movement follows the lateral acceleration.
- The biathlete shifts farther over the gliding ski and carries turns longer at speed. The jumper has slightly more ski inertia and lateral movement in flight.
- Times saved before this update are retained. Physics and course changes affect comparisons.

### Original equipment unlocks (superseded by the coin shop)

Open Equipment in the event menu. Standard is available immediately. Precision (turquoise) unlocks at one completed race, Velocity (orange) at three. Each successful ski jump counts once. Practice, disqualifications, falls and incomplete races do not advance the counter. All four alpine events share one ski collection. Jumping, biathlon and each sliding sport have separate collections. Selections and counts use local browser storage under nordheim.kit.*. Clearing site data clears progress.

| Kit | Precision | Velocity |
| --- | --- | --- |
| Alpine | 10% more edge grip, 4% more drag | 7% less drag, 7% less grip |
| Jumping | 16% more roll damping, 3% more inrun drag | 7% less inrun drag, 8% less damping |
| Biathlon | 20% less rhythmic sway, 4% more ski friction | 7% less friction, 8% more rhythmic sway |
| Bob, luge, skeleton | 20% less steering delay, 6% more runner friction | 12% less friction, 12% more steering delay |

The player kit is applied when starting a run. Rivals use stock settings. Paint is applied to the existing Blender meshes at runtime. Equipment and event menus support English and Russian.

### Local checks

Run node weight-check.cjs for all six alpine sets, the rival field and equipment checks. After packaging, run node weight-browser.cjs dh sg sl gs jump bob skel luge bi to exercise results, unlocks and saved selections in an isolated Chromium session. The sliding test includes concrete clearance. To regenerate the ice track, back up art/track.blend, run node art/export_track_data.cjs, then open the track in background Blender with art/update_slope.py. This rebuilds the Track collection and saves the scene and track-model.js. Run node slide-test.cjs afterward.

## Joint deformation · Biathlon, ski jumping and all three sled events

- Reweighted the Blender suits around the hips, knees and elbows and extended the glove cuffs. Both bobsleigh crew members use the revised suit.
- Smoothed sleeve and wrist rotation during biathlon pole strokes and rifle transitions, opened the jumping tuck for hand clearance and blended the sled grips through boarding and luge paddling. Alpine retains its existing pole alignment.
- Run node sport-joints.cjs after packaging to sample the tuck, prone and standing transitions, jumping and sled starts. Add a filename prefix for seven close-up previews. Run node joint-sweep.cjs for alpine.
- The local Blender updater now supports biathlete.blend as option 4. The editable scenes and exporter remain in the local project.

## Joint deformation · Deep tuck and pole grips

- The pelvis now follows both thighs and the spine. New Blender weights blend the suit over the hips and keep the bib above the fold in both ski events. A slightly more open alpine tuck and wider pole angle clear the elbows without changing race physics.
- The shared athlete rig keeps the glove centred on the grip and carries the thumb orientation through the point where a pole lines up with the forearm. This avoids a sudden half-turn of the wrist.
- The changes are saved in art/snow.blend. The normal local update tool exports them. art/snow_weights.py supplies the same weights when rebuilding the scene from scratch. Keep using the existing scene for hand edits.
- Run node joint-sweep.cjs after packaging to check 724 alpine poses and the aligned-pole case on each hand. The largest joint change was 2.9° between adjacent samples. Next, check rapid direction changes on a physical phone.

## English and Russian · Local Blender updates

- Choose English or Русский on the home screen or beside the title before starting any of the six events. English is the default. The browser remembers the choice independently of times, medals and game settings. Use [Russian](https://nyyse.github.io/nordheim-ski-jumping/?lang=ru) or [English](https://nyyse.github.io/nordheim-ski-jumping/?lang=en) to override it for a visit.
- ru.js holds the Russian text. language.js handles the picker, live labels, panels, accessibility labels and changing text. Athlete names and country codes stay as entered. Checked all six briefings, live controls and the Russian jump results in Chrome, plus jump results in WebKit. Physical phone testing is still pending.
- In the editable Windows project, save art/snow.blend, art/bob.blend or art/singles.blend after editing mesh vertices in Edit Mode. Double-click Update Blender Models.cmd, choose the scene and open Winter Games.html. The tool backs up the previous exported asset and rebuilds locally. Publishing remains separate. See Editing Blender Models.md in the local source for details. Keep backups of the scenes and avoid regenerating them after hand edits.

## Giant slalom and ski jumping · Blender athletes and ski contact

- Both WebGL events now use purpose-built Blender athletes on the 19-bone rig. The alpine skier wears bib 23, mirrored goggles and buckled boots with shaped 1.93 m skis and 1.16 m race poles. The jumper wears bib 17 with a fuller suit, yellow helmet, white boots and wide 2.56 m skis. The inrun uses repeated Blender rail sections with joint plates and fixings. The ramp profile, start gates, takeoff timing and flight physics are unchanged.
- In giant slalom the difference in pressure between the two skis moves the pelvis across the stance. The outside leg extends as the inside leg flexes. The skier rises on release and the downhill-facing torso moves less than the legs. The loaded ski throws a stronger fan of snow. The moving chase camera sits 35–45 cm closer. Reduced motion keeps its previous framing.
- The skier and tracks sample the triangles of the visible piste. Each ski fits its pitch to a separate set of snow heights with clearance for the engaged edge. Bindings carry the boots, and a two-segment leg solve keeps the knee between hip and ankle. The poles retain their length as the arms move.
- The local editable source is art/snow.blend. Export edited meshes with `blender -b art/snow.blend --factory-startup --python-exit-code 1 -P art/export_snow.py`. Running art/snow_build.py from a clean background session regenerates the scene and overwrites that file. The web bundle embeds snow-model.js. The original Canvas fallback remains available for jumping.
- Checked both directions of a carve, neutral stance, inrun, flight and landing. Chrome and WebKit finished two automated slalom runs in a combined 1:48.33 each and both recorded a 145.5 m telemark with timed inputs. Next, test responsiveness and contact on physical phones, particularly over the knoll and beside the berms.

## Sliding events · Single sleds and racing line

- Skeleton has a teal suit, a low saddle with rounded bumpers and twin steel runners. The athlete runs alongside the sled, dives with the heels raised and settles chest first. Steering shifts the shoulders, head and feet.
- Luge has a copper race suit, a contoured pod, bridges and curved runners. The rider paddles, pivots back around the hips and settles the hands onto the side grips. The shoulders come up during braking.
- The bobsleigh pilot sits lower with the visor just over the cowling. All three events show a soft turquoise guide on the ice after the start. Each guide follows a separate simulated rival using a strong push and calm conditions. It fades out 52 metres ahead. Speed and steering can change the best line for an individual run.
- Edit art/singles.blend and re-export with `blender -b art/singles.blend --python-exit-code 1 -P art/export_singles.py`. Running art/singles_build.py regenerates the file from scratch. After a base slider export, run both export_bob.py and export_singles.py with their respective scenes. The animation lives in slider-pose.js and the guide in icetrack.js.
- Checked the push, load and racing poses in Chrome and ran two heats per sport at 844 × 390. Next, check line contrast and frame pacing on physical phones.

## Two-man bobsleigh and spiral bridge

- The new Blender bob has an open cockpit, four curved steel runners, a separate frame, retractable push handles and a red, white and navy No. 07 livery. The pilot and brakeman wear matching suits with distinct helmets. The pilot pushes with the inside hand, and the crew loads in sequence before tucking behind the cockpit rim.
- Three concrete supports crossed the lower ice around 1,061–1,078 m. The bridge builder now checks the full pier height and footing against the lower track, moves the piers outward and extends the crossheads. The racing line stays the same for all three sliding events.
- The release tests now sample exported concrete edges along the course. The previous export fails at 1,061 m. The replacement passes. Two automated heats each of bobsleigh, skeleton and luge finished in Chrome at a phone-sized viewport. Next, check launch timing and frame rate on physical phones.

### Model workflow

Use Blender for new and revised game models, including skis, sleds, characters, equipment and major venue structures. Keep the editable .blend files with the local source. GitHub Pages serves the exported models in the game bundle. The game handles animation and physics.

- Edit art/bob.blend, then run `blender -b art/bob.blend --python-exit-code 1 -P art/export_bob.py`. Repeat after a legacy export_slider.py run to restore the bob assets. Use art/bob_build.py only to regenerate the scene from scratch, as it overwrites the editable file.
- The bridge geometry lives in art/track_build.py. Run art/refit_bridge.py in background Blender to replace the concrete in art/track.blend and refresh track-model.js. Run `node ice-clearance.cjs` to test it independently.

## Sliding events · Cornering, cameras and runner sound

- Bobsleigh needs an early pull on the steering ropes. The front axle takes longer to respond under load. Skeleton builds steering from sustained pressure, and luge reacts quickly to short calf inputs. The touch controls have a small central dead zone.
- Climbing the bank trades speed for height. Descending returns that energy, with losses for sliding sideways, steering and contact. A timed correction reduces sideways losses. Hard impacts show the speed lost in km/h. Timing interpolates each split within the physics step.
- The chase cameras follow the channel, leading the next bend. Bob has the highest view and least roll. Skeleton rides close to the surface. Luge sits between them. Camera height, athlete poses and the bar under the speed gauge respond to corner load. Reduced motion limits roll and disables speed zoom, streaks and impact shake.
- The sprint camera follows the push, with a shorter sweep for luge. The finish camera looks back at the braking sled. A contact shadow follows the ice surface. Shavings come from both runners.
- Sound uses two independent synthesised runner tracks, a filtered reflection under roofs, low chassis vibration and the existing recorded ski glide. Speed, edge pressure and banking affect the mix. Bob emphasises chassis rumble, skeleton wind and close contact, luge higher-frequency steel. Removed the electronic gate and timing tones.
- Reference runs with 96% push now take 63.44 s for bob, 68.20 s for skeleton and 65.98 s for luge. Existing best times are retained. Run node slide-test.cjs for steering, skid recovery, course and timing tests.
- Chrome checks at 844 × 390 covered two heats per sport, camera framing, sampled lines of sight and audio levels on the straight, in the spiral and muted. Check control sensitivity and audio balance on physical phones next.

## Sliding events · Track signs, starts and combined timing

- The map previews upcoming bends with direction and distance, marks the splits and counts down to the finish. Numbered signs mark all 16 turns. Start and finish banners, timber window trim and moving fans add detail to the venue.
- Luge now has fixed pull bars at the positions used by the hand rig. Crew animation starts fresh every heat.
- Second-run splits include first-run times for everyone. Rival finish splits agree with their official times. The final heading shows the combined time. Rounding carries hundredths across minute boundaries.
- The Blender channel and sled physics are unchanged. Reference runs remain 63.23, 67.92 and 65.81 seconds for bob, skeleton and luge. Chrome checks at 844 × 390 covered both heats and confirmed all 25 result rows in each event. Physical phone performance remains to be checked.

## 21 December 2026 · The ice track rebuilt in Blender

Request: "track is terrible its not ice its floating has no textures no substance nothing, thats why i thought blender would be better to build ice pipe."

**What was wrong.**
- The ice surface was wound facing down. From above, the camera looked straight through it to the snow 1–2 m below. So the sled seemed to float over a ribbon of snow between two thin concrete beams on stilts.
- Nothing had a texture. The shell was a thin strip that stopped 0.75 m under the ice. Roofs stood on 18 cm steel sticks.

**What changed.**
- **Ice.** The ice is still generated in the game from the physics stations, so what you see is exactly what the sled rides; handling and times are unchanged.
  - The faces now point up.
  - It gets a tileable ice texture: scratches, runner tracks, snow dust in the scratches, frost.
  - The lettering on the curve walls was rotated 180°. It now reads correctly from inside the channel.
- **Structure.** The rest is built in Blender from the same stations:
  - `art/export_track_data.cjs` writes `art/track_data.json`: every ice ring, wall lip, the ground level beside each wall, the roofed stretches, and where the spiral crosses itself.
  - `art/track_build.py` builds the solid concrete channel. It has a thick coping and outer walls that go at least 0.9 m into the ground, and a foundation strip.
  - It adds snow banked against the walls and snow on the copings.
  - At the spiral, the upper deck becomes a bridge on concrete piers with a cross-head, clear of the lower track.
  - Roofs: glulam timber portal frames every 8 m on concrete pads, with knee braces and beams, a corrugated steel roof with timber fascia and snow on top, and lamps under the beams.
  - Galvanised railings on the tall curve walls and the bridge. Floodlight poles along the open straights, kept clear of the start TV camera. Yellow timing eyes at the start and the splits.
- **Textures and export.**
  - `art/track_tex.py` makes the textures (ice, board-formed concrete, corrugated metal, glulam timber) in `art/tex/`.
  - `bake_track_ao` bakes ambient occlusion into the vertex colours.
  - `art/export_track.py` writes `track-model.js` (`TrackModel`, 2.7 MB): 102 chunks, quantised positions, normals, UVs and colours, plus the textures as JPEG.
  - `IceTrack.makeStructure` loads it. The old procedural shell, pillars and roofs remain only as a fallback.
- **Rebuild.** In Blender, exec `track_tex.py` (`make_textures()`) and `track_build.py` (`build_track()`, `bake_track_ao(...)`), then `export_track.py` (`export_track()`). `art/track_render.py` makes preview renders. Source: `art/track.blend`.
- **Size.** `Winter Games.html` grows from 7.2 MB to 9.7 MB.

**Testing.**
- slide-test passes with unchanged reference times (bob 63.23, skeleton 67.92, luge 65.81).
- Full browser runs for all three sleds finish with no errors: bob 1:04.80, skeleton 1:08.77, luge 1:05.95.
- Renders were checked from the chase camera, the start shot, inside the curves, and outside at ground level, from the air and at the spiral.

**Next.** Fewer vertices in the timber frames (28k), which would trim the file. Real curve-number signs and a start house in the same Blender style.

## 18 December 2026 · Bobsleigh, skeleton and luge on the Nordheim ice track

Request: the biathlete's downhill tuck looked wrong; then build an ice track, with a separate model, start and handling for luge, skeleton and bob, and physics as close to real life as possible. The answers to the design questions:
- **Controls.** Real technique: swing the sticks to push, load in at the right moment, then steer subtly.
- **Track.** An original track built to real specs.
- **Order.** The track first, then all three sleds.
- **Camera.** A low chase camera mixed with TV shots.

### Tuck fix (biathlon)
In the downhill tuck the hips sank low and far back (a 69° knee) and the knees splayed. The hip now drops 0.15 m instead of 0.31 m and sits only 6 cm back. The trunk leans further over the knees, and the knees stay closer together. The biathlete's hips are slimmer in the model (pelvis 0.162/0.118 m).

### The track (`slide.js`, `icetrack.js`)
- **Layout.** 1.72 km to the line, 149 m of drop, then a climbing outrun.
- **Curves.** 16 named curves, each with clothoid entries and exits:
  - Nordheim, Birch, Kessel and Bergkurve.
  - Labyrinth I–III.
  - A 176° hairpin.
  - Gate.
  - A 360° spiral that passes 12 m over its own exit.
  - Raven and Fjell.
  - The Omega pair.
  - Lantern and the finish curve.
- **Grades.** Up to 17 %. Short straights separate the opposite-handed curves, as on real tracks.
- **Walls.** The cross-section is a flat floor with arc walls that turn vertical. Wall radius and height grow with the curvature: about 1.2 m on the straights and up to 5 m in the tight curves.
- **Visuals.** The ice you see is the same cross-section the physics rides on. It has painted blue and red lines, NORDHEIM / WINTER GAMES lettering under the ice and a fresnel sky reflection. Around it are white concrete shells on pillars, and sunshade roofs with lamps over every curve. A start house and timing gate, a finish house and screen, and fans along the finish and in the big curves stand on forested terrain fitted to the track.

### Physics (real numbers)
- **Masses.** Bob 390 kg with the crew, skeleton 115 kg, luge 118 kg, the rule maxima.
- **Drag area.** Bob 0.215 m², skeleton 0.098 m², luge 0.066 m².
- **Friction.** Steel on ice, μ about 0.005.
- **Runner load.** Gravity into the wall, plus the curve's centripetal term and the dips' vertical curvature. That load is the g-force shown on the HUD, peaking at 4–5 g.
- **Line through the curves.** The sled settles high on the wall at its balance angle. Steering adds sideways acceleration, but turned runners scrub speed.
- **Chatter.** Runner chatter adds a seeded, speed-dependent sideways wander. Left alone, the sled drifts onto the walls, and every wall hit costs speed. Low straight walls stop the sled. A tall curve wall can be ridden to the lip, and going over it is a crash ("over the lip" for the bob, "thrown off" for skeleton and luge).
- **Reference times.** These are the rivals' pace: bob 63.2 s at 136 km/h, luge 65.8 s at 135 km/h, skeleton 67.9 s at 122 km/h.
- **Start times.** The start split from the 15 m eye to 65 m is bob 4.53 s, skeleton 4.78 s, luge 5.42 s.
- **Push.** Each step is worth most at about four steps a second with alternating sticks. Swinging the same stick twice is weak.
- **Luge start.** The luge is fastest at the bottom but has the slowest start: rock back, pull, then paddle.

### Models (`art/slider_build.py`, `art/export_slider.py` → `slider-model.js`)
- **Athlete.** The biathlete's body and 19-bone rig, more muscular (shoulders, glutes, thighs). A navy speed suit with a white yoke, red leg stripes, a full helmet with a smoked visor, and spiked shoes. AO is baked as before.
- **Sleds.** All three are built from code in Blender:
  - **Bob.** 2.7 m long: a lofted fibreglass hull with a domed cowl, a chassis with four runners, axles and bumpers, push handles, a tail bar, steering rings and a brake lever.
  - **Skeleton.** A 1.1 m saddle on round runners, with bumpers and handles.
  - **Luge.** Curved runners rising for the calves, steel blades, two bridges and a seat pod.
- **Rig.** `BiathleteRig` now takes any model with the same skeleton and skips skis, poles and rifle when the model has none.
- **Poses** (`slider-pose.js`). Every pose is placed in the sled's frame:
  - **Bob.** Pilot and brakeman sprint on the push handles and rear bar, and the gait is locked to your steps. The pilot jumps in first. The pilot drives on the rings and the brakeman folds down behind him; after the line the brakeman sits up.
  - **Skeleton.** A bent-over sprint with a hand on the sled and a dive, then head first with the chin over the ice. Steering drops a shoulder and a knee.
  - **Luge.** Sitting at the start handles, the slider rocks with the sticks, pulls, paddles the ice, then lies back feet first. Steering presses a calf and a shoulder.

### The events (`sliding.js`)
- **Events.** Three separate events: Bobsleigh, Skeleton and Luge, each with its own home card, best time and medals.
- **Race format.** Two runs with times added, against 24 invented sliders from real sliding nations, spread like a World Cup field. Training runs are unranked.
- **Start.** Swing the sticks forward and back, one after the other, or tap Space for each step. For luge, pull both sticks back, then forward, then swing to paddle. Load / Dive / Lie back is a button or Enter, before the end of the push zone; the crew loads late if you don't.
- **Run.** Steer with either stick sideways (A/D, ←/→), on a soft curve near the centre.
- **HUD.** A TV bar with run time and split, speed and g at the top, and a track map with the sled and the current curve name. Splits show the gap to the leader at that eye and your place.
- **Cameras.** A TV dolly beside the start ramp, then a low chase camera inside the channel that rides with the sled and rolls a third of the way with the wall, then a trackside finish shot.
- **Sound.**
  - Spikes biting the ice, paddle scrapes and the thump of loading.
  - A runner hiss that brightens with speed and load, and scrapes when you steer.
  - The channel's rumble, wind that grows under the roofs, wall bangs and a start chime.
  - The crowd at the start and finish, and a cheer at the line.

### Testing
- **`slide-test.cjs`** (new, in the publish script):
  - Track specs, clearance where the track passes over itself, and wall heights.
  - Real speeds, g and times for each sled, and the sled order.
  - Steered runs stay clean, and unsteered sleds find the walls.
  - Sawing at the ropes loses time.
  - Rhythm beats one-sided pushing, and the luge pull.
  - Field size and spread.
- **Browser.** A full run of each event in Chromium (start, push, load, ride, splits, results) with no errors.
- **The rest of the suite** passes.

### Next
- Visible start handles for luge.
- Tiered stands under the finish fans.
- A replay of the run.
- Four-man bob.
- Brighter light under the roofs.

## 18 December 2026 · Biathlete polish: build, motion, shot and crowd feedback

Feedback: the athlete looked bony. The skating swung left and right in a weird way; it should be less detailed but more polished. There was no shooting sound and no reaction from the fans.

- **More meat.** Every cross-section of the body cage is thicker: deltoids and upper arms about 25 %, forearms 30 %, thighs and calves about 20 %, the trunk 11–15 %, and a thicker collar. The head is 5 % bigger to stay in proportion, with ears added. Short-range ambient occlusion is baked in Cycles into a per-vertex `AO` attribute (`bake_ao` in `art/biathlete_build.py`). The exporter multiplies it into the colours (30 % floor), darkening the armpits, crotch, bib edges, collar, cap rim and boot cuffs. The athlete is now about 11k triangles.
- **Calmer skating** (`trail.js` pose, shared with the rivals). The weight shift was a squarish `tanh` curve that slid the hips ±19 cm, and the stacked offsets swung the head about ±30 cm. It is now a smooth sinusoid: the pelvis moves ±8.5 cm, the head ±10 cm, and the whole body leans over the gliding ski. The hips bob less, the shoulders twist half as much, and the pole-push crunch is gentler. Climb posture and steering yaw are smoothed (2.5/s and 6/s), so the body eases between flats and climbs instead of jumping with the grade. Measured in the browser: pelvis side range 0.17 m, head 0.195 m (it was about 0.6 m).
- **Rifle carry.** The rifle sits 2.5 cm closer to the back, centred on the bib of the fuller body.
- **Shot sound.** The old report was a low-pass puff plus a 120→42 Hz thump, and phone speakers drop everything below about 200 Hz, so on a phone it vanished under the ski and crowd loops. It is now a 3.2 kHz crack, a 1.5 kHz body, a 230→70 Hz thump of the action, and two echoes off the berm and the stands. A hit rings the steel plate (1.9, 3.1 and 4.7 kHz) and clacks the flap; a miss puffs snow.
- **Fans react.** A hit plays a real cheer from the stadium recording and a miss a low groan. Cowbells ring where fans line the climbs. Visually, every fan bounces gently, more when you pass, and the stands within 30 m jump on a hit, fading out by 90 m (a vertex-shader bounce on the crowd batches, `fanBounce`). The waving arms near the camera go up and speed up on a hit (`cheer` in `trail.js`, called from `sprint.js`).
- **Bib.** The team and WINTER GAMES text is sized to fit the visible panel.

Testing: the whole suite passes (unit tests, slalom, biathlon, controls, packaging, offline, and the giant slalom and biathlon browser races).

## 18 December 2026 · A rigged biathlete from Blender

Request: model the biathlete in Blender, as close as possible to reference photos of a World Cup biathlete, in the game's low-poly style, with a clean model and rig.

### The model (`art/`)

- **Look.** After the photos: a slim female racer in a black one-piece suit with gold piping down the outside of the arms and legs, red hip panels and a high collar. A white bib with a red top band and a green bottom band, the number front and back. A red knit cap with a white folded band, a blonde bun, wraparound glasses with a white frame, black gloves closed round the grips, black skate boots with yellow toe caps and cuffs, yellow skis, orange poles and a wood-stock rifle with red spare magazines. The face is generic, and every sponsor logo is replaced with NORDHEIM and WINTER GAMES: no real person or trademark is copied.
- **Topology.** The body is a Skin-modifier cage subdivided twice: one closed, all-quad mesh with edge loops at every joint (6.5k triangles). Anatomy passes add the glutes, bust, lumbar curve, shoulder blades, quads and calves. The cap, glasses, bib and harness are shells of the head and body, trimmed by planes, so every edge is a straight loop. Boots and gloves are single Skin meshes. In total the athlete is about 12k triangles, and the skis, poles and rifle add 2k.
- **Rig.** 19 bones: pelvis, spine, chest, neck, head, then for each side a collarbone, upper arm, forearm and hand, and a thigh, shin and foot. The bone lengths are the game's own: thigh 0.48 m, shin 0.46 m, upper arm 0.31 m, forearm 0.33 m plus the hand, and hip to shoulder 0.54 m. Every bone's Z axis faces forward (up for the feet). The body uses automatic heat weights, cleaned and normalized to at most 4 bones per vertex. The head, cap, glasses and hair are rigid on the head bone, gloves on the hands, and the boots blend from foot to shin up the cuff. The bib and harness copy the body's weights. A test pose with an 85° knee bend, a deep lean and arms reaching deforms cleanly.
- **Files.** `art/biathlete_build.py` builds everything from code. `art/export_biathlete.py` writes `biathlete-model.js`: 340 KB, Int16 positions, Int8 normals, sRGB colours and 4 weights per vertex. `art/biathlete.blend` is the saved scene, and `art/render_check.py` makes the check renders. To change the athlete, edit the build script, run it and then the exporter in Blender, and rebuild the game.

### In the game (`biathlete-rig.js`)

- `BiathleteRig` builds a `SkinnedMesh` for the suit, glasses, bib and harness on one skeleton, plus rigid skis, poles and rifle. It keeps `Biathlete`'s part interface, so the existing pose code drives it unchanged. The pose writes joints into invisible placeholders, and `sync()`, called at the end of `pose()`, turns them into bone frames. Bones run joint to joint. The forward axis comes from the sagittal plane plus the knee or elbow bend direction, so limbs never twist. The head follows the game's head transform, and the feet follow the skis.
- The bib is a canvas texture on the exported UVs, with the number front and back. The harness hides at the range, as the straps did. The poles are modelled at their real 1.56 m.
- The player uses `BiathleteRig`. The 29 on-course rivals keep the rigid `Biathlete` model, because its parts are copied into shared instanced draw calls.

### Testing

`biathlon-test`, `package-mobile`, `offline-test` and `bi-browser` (Chromium and WebKit, a full race) pass. Close-up renders checked the skating, tuck, carry, prone and standing poses.

## 18 December 2026 · Biathlon sprint field and stadium

- 29 rivals now ski the course and shoot from individual lanes. The race uses compressed 1.5-second start intervals. Catching a bib on the snow and beating its elapsed time are separate goals. The HUD identifies the closest racer up to 35 m ahead on your lap.
- Each rival runs through the ski simulation at 10 Hz before the countdown. Timed poses, ten shots, 150 m loops, splits and finish times come from the same run. Passing lines are visual and contact carries no penalty. The renderer shares a rig and draws up to nine nearby racers on mobile and fourteen on desktop. Range practice remains solo.
- Moved the mats 22 m closer to the straight and the grandstand 4 m closer. The targets stay 50 m from the mats. Coaches stand behind a low rail. Entry and departure follow separate routes.
- Neutral steering follows the curvature without pulling toward the middle. The range entrance still lines up the skis for shooting.
- Removed electronic countdown notes and synthetic cowbells. Recorded ski glide, alternating edge sounds, pole crunch and stadium recordings now respond to the race. Nearby rifle reports fade with distance.
- Tests cover neutral steering, coach clearance for all lanes, visible competitors, split times and penalty playback. Next check sustained performance and sound balance on a physical phone.

## 18 December 2026 · Biathlon stride, stadium and shooting

- Removed unused cloud and spray sprites at the start. Nearby fans wave as the racer passes.
- The skier transfers weight over the supporting ski and leaves pressure-dependent tracks. Pole tips anchor in world space until the arm reaches its limit.
- The skier lowers the poles, settles onto the mat, shoulders the rifle and turns toward the exit on departure. The scope fades during setup and departure.
- The 50 m range has numbered target bays, wind pennants and two neighbouring athletes. These are visual stand-ins. Target centres are now 145 mm apart for 115 mm faces. The scope, target boards and scoring share the same positions.
- Run node bi-contact.cjs after packaging to check ski clearance, planted pole drift and track geometry. Run node biathlon-test.cjs for race logic and node bi-browser.cjs for the full browser sprint.

## 18 December 2026 · Biathlon terrain and athlete corrections

- Trail.surfaceY samples the triangle under a world point. The athlete follows the longitudinal and cross slopes, with separate pitch and clearance for each ski. Pole tips and nearby props use the same mesh. The vertical tile skirts have separate normals and the far mountains no longer overlap the course.
- The torso now faces outward. Skate tips spread in the direction of travel and their tails keep clearance. Both range poses have revised arms, legs, rifle placement and mat contact. After the fifth shot the athlete rises during the existing departure delay.
- The grandstand, range signs and fences have been moved or supported. There are openings for the approach, penalty entry and return. The chase camera follows changes in slope and the penalty oval. Practice still skips the middle of the lap by design.
- The shoot button waits for the bolt to finish cycling before showing ready. Browser tests wait for the same state and count each shot.
- Steering now has a lateral limit inside the barriers. The range approach centres on the assigned mat. Loop curvature uses the shortest signed angle across the seam. The exit rejoins at the correct location, removing a 12 m backtrack. Interpolation resets between paths.
- Run `node biathlon-test.cjs` for race logic, all 30 mats, both closed seams and the return junction. After packaging, `node bi-contact.cjs` checks sampled ski clearance and raycasts in Chrome. `node bi-browser.cjs` exercises the full sprint in Chrome and WebKit.
- Next check touch steering at the barriers and watch the range transitions on a physical phone. The clearance test samples the skis, so it cannot rule out every equipment overlap.

## 18 December 2026 · Biathlon rebuilt from real references

Feedback on the first biathlon: the track floated, the athlete looked wrong (skis, helmet, suit), the camera stuck to the skier, there was no readable stamina or heart rate and no clean UI, speeds made no sense, nothing had weight, there were no fans, the lighting was flat, and the shooting was too shaky with no weight to the shots. Watch real biathlon and match it.

References used: World Cup broadcast framing (Nové Město, Oberhof, Annecy) and Wikimedia Commons photos of World Cup sprints and skate skiing. Athletes race in tight one-piece suits with numbered bib vests, thin caps or headbands with wraparound glasses (never helmets) and bright gloves. Poles reach the chin; skate skis are narrow. The trail is groomed corduroy, cut through dense spruce, with blue ad boards and packed fans with flags on the climbs. The stadium has wooden lane dividers and a grandstand.

### Real speed, real clock (`biathlon.js`)

- The time compression is gone: the race clock is wall time, and the speedometer shows true speed. Instead the lap is a real-shaped **1.2 km** stadium lap (16 control points): out of the stadium, a long climb to the high point, a fast descent, a second climb ("the wall", 20 %) and a long run back down into the stadium. 40 m climb per lap. Sprint = 3 × 1.2 km + range + penalty loops, about 10 minutes.
- Speeds measured headless: 45–68 km/h tuck on the descent, 5–14 km/h up the wall, about 22 km/h on the flat. Autorun finishes in about 10:00, pushing the climbs in about 9:37, and pushing everywhere burns out (stamina below 15 % is a wall) for about 11:20. The rival winner is around 9:37–9:52.

### The athlete (`biathlete.js`, new)

A new rig modelled on race photos: a fitted navy and red race suit with side panels, a printed bib vest (number front and back), a red knit cap with a white band, wraparound glasses, a neck gaiter, yellow gloves closed round the grips, 1.86 m skate skis, rigid poles to the chin, and a rifle with a wood stock, sling and spare magazines. The V2 skate stride with weight shift, edged skis, knee IK, planted poles that stay put while the skier passes them, a tuck, and the prone and standing positions with the cheek on the stock and recoil.

### Trail, trackside and light (`trail.js`)

- **No more floating track.** The ground is a smooth field grown from the trail's own heights (and the level stadium), so the trail is cut into the hillside instead of riding a dyke. Forest hills rise away from it, with mountains round the valley. A small groomer's lip marks the edges.
- **Corduroy.** Fine groomer ribs run along the trail, worn flat with skate marks in the middle, and fade with distance so they never shimmer.
- **Forest and fans.** Dense spruce up to the trail edges; the trees near the course cast shadows. On the climbs and in the stadium approaches: printed ad boards (NORDHEIM 2026, WINTER GAMES, BIATHLON SPRINT), up to five rows of fans and waving national flags (NOR, SWE, FIN, GER, FRA, ITA, AUT, CZE). Elsewhere, posts and a rope. Kilometre boards, a bigger grandstand.
- **Light.** A low afternoon sun rakes across the trail: long tree shadows over the corduroy, warm light and blue shade. The shadow box is wider (±52 m, 2048² on desktop) and sits ahead of the athlete.
- **TV chase camera.** It follows the trail rather than the skating sway, on a soft spring, a little to the side, like the snowmobile camera on broadcasts. It drops lower and closer on climbs, pulls back and widens on descents, with a gentle ride. At the range it goes over the shoulder.

### Broadcast HUD and shooting (`sprint.js`, `style.css`)

- **TV bug** top left: bib, name, the race clock (always shown), the last split against the field, and shooting circles per bout. **Lap profile** top centre: the lap's elevation with your position, the range marked and the distance to the range or finish. **Athlete monitor** top right: state (autorun, push, tuck, penalty loop, prone, standing), a beating heart with bpm (yellow above 162, red above 178), speed, and the stamina bar with its falling ceiling.
- **Shooting with weight.** The sway is slower and smaller: a body on a sling, not a shaking hand. The rifle has inertia, so the sight eases into a move and drifts to a stop. Each shot shoves the sight picture up and to the side, then it settles. The report is a crack, a thump through the stock and an echo off the berm. About 0.15 s later (flight time) the plate rings and turns white, or the round puffs snow on the berm. The sight is a soft-edged diopter tunnel with the front globe ring.
- **Crowd.** A crowd murmur that swells where fans stand, cowbells on the climbs, a cheer on a hit and a groan on a miss.

### Testing

`biathlon-test.cjs` checks the new course (1.2 km, climb, grade), real time, speeds on the descent and the wall, pacing (pushing the climbs beats autorun; pushing everywhere is slower), heart rate, the rivals, shooting and penalty loops. `bi-browser.cjs` also checks that the TV bug, lap profile and monitor show a clock and heart rate. A perfectly patient test shooter now hits about 99 % calm and 95 % at 175 bpm; players miss more, because the sight never stops.

## 18 December 2026 · Biathlon sprint, start procedures, SnowKit on the jump

Feedback: use SnowKit on ski jumping with less patterning at the sides. The ski spray looked like big snowballs. Neither event should start instantly. The hands looked like blobs. Then build biathlon as a real-life simulation: a real trail with elevation, the two sticks as the athlete's arms, heart rate and stamina, realistic prone and standing ranges and penalty loops, sprint first.

### Biathlon sprint (`?sport=bi`)

- **Rules.** 10 km sprint: three laps of 3.3 km, prone shooting after lap 1, standing after lap 2, five shots each, and a 150 m penalty loop for every miss. Interval start from a 10 s start gate; the clock runs from the signal whether you go or not. 29 rivals with real nations.
- **Trail** (`biathlon.js`). The lap is a centripetal Catmull-Rom spline through 19 control points, sampled every metre: 52 m height difference, 98 m total climb per lap, grades up to 19 %, a 4.2–5 m wide trail, a wide stadium. Range approach, exit and the penalty-loop oval are separate paths that join the lap. Splits at 1.1 and 2.2 km, range in and out, and the finish.
- **Skiing.** Each stick is one arm. Swinging it forward and back is a pole push; both together is a double-pole push worth 25 % more. Every push adds speed, raises the heart rate and costs stamina. Sticks centred is autorun: a steady aerobic pace that holds speed, during which stamina slowly comes back. Sideways steers. Gravity, snow friction, air drag and an automatic tuck on descents set the speed. Race time is compressed on the trail (a ~6-minute session shows a real ~24-minute race time) and runs in real time at the range.
- **Heart rate and stamina.** Heart rate follows power with separate rise and fall rates. Above threshold, stamina drains quadratically. The bar's white marker is the ceiling, which falls through the race (about 0.6 at the end), so stamina never fully recovers. Tired arms push weaker; an empty tank also slows the pace.
- **Pacing results (headless).** Autorun only finishes in about 25:50, pushing everywhere until empty about 24:00, and pushing on the climbs only about 23:30. The rival winner is usually around 23:50. Each miss costs about 25 s.
- **Shooting.** The camera goes over the shoulder and a 2D sight picture shows the plate through the front ring. The left stick aims (70 mm/s prone, 95 mm/s standing). On the right, **Shoot** and **Reload** replace the stick; you cycle the bolt after every shot (Space and R on a keyboard). Targets are real size at 50 m: 45 mm prone hit zone, 115 mm standing. Sway is rhythmic drift, breathing and a heartbeat kick, plus unpredictable tremor; all grow with heart rate, standing and fatigue. The trigger pull adds a jerk, and the wind is shown by flags. A careful test shooter hits about 96 % prone and 81 % standing when arriving at 150 bpm, and about 85 % and 79 % at 175 bpm.
- **View** (`trail.js`, extends `Piste`). SnowKit ground with a groomed lane, snowplough banks and faint skate marks, a forest with firs along the trail, blue and orange trail markers every 25 m, kilometre boards, the range (30 lanes, mats, live target plates, wind flags), the penalty loop, the start and finish gantry, a grandstand, fans on the climbs and a big screen. The skating stride, prone and standing poses, and the rifle on the back or shouldered. The menu shows a broadcast crane shot of the stadium.
- **Controller** (`sprint.js`). Start gate, stick and keyboard input, a HUD (race time, speed, a pulsing heart rate, lap, km, stamina bar and ceiling), split boxes against the field, range call-outs, synthesized rifle, plate and bolt sounds, results with place and medals, and range practice (short run-ins). Stored in `nordheim.bi.v1`.

### Start procedures

- **Ski jumping.** The start light is red for 2.5–4.5 s, then turns green (wind check). Pushing off on red is held back. After green you have 10 s, then "Late start" sends you automatically.
- **Giant slalom.** The start hut beeps for 10 s. Pushes are ignored until the 5 s window opens ("Too early"). The window runs from −5 to +5 s, and at +5 s you go automatically with "Late start".

### Snow, spray and hands

- The jump hill's snow now uses SnowKit noise (broad, meso, fine and drift layers fading with distance) instead of tiled textures. The ribs are reduced, and the glitter uses random hash cells, so the sides no longer repeat.
- The spray grains and the kicked-up clods in both events are about a third of their old size, with shorter lives.
- The gloves are modelled: cuff, back of the hand, rolled fingers, knuckles and a thumb. In the slalom they close round the pole grips; on the jump they are open hands.

### Testing

`biathlon-test.cjs` (headless: course geometry, autorun and pushing races, heart rate, stamina ceiling, shooting and penalty loops) and `bi-browser.cjs` (Chromium and WebKit: home card, start gate, skiing, both ranges with Space and R, the results table of 30) are new. The jump and slalom start-procedure tests were updated, and the whole suite passes.

## 18 December 2026 · SnowKit, cinematic light, forgiving gates

Feedback: the snow looked patterned, like a repeating texture, which broke immersion. The gates were too unforgiving. The lighting was flat, with no "wow". The controls and camera are good now and were left alone. Goal: perfect snow as the foundation for the next games.

### SnowKit (`snowkit.js`)

A new shared module that any event can use.

- **`SnowKit.snow(material, options)`** turns a Lambert material into snow. It has no texture files and nothing tiles: all detail is world-space value noise, so it never repeats.
  - **Broad forms:** 17 m swells and 4 m undulations on the groomed piste. Untouched powder adds wind drifts, warped along the wind.
  - **Bump lighting:** the forms light the surface through the normal (derivative bump). They fade out beyond 60 to 220 m, so they never shimmer.
  - **Colour:** snow stays white; the light gives it colour. Packed piste is a touch cooler than powder.
  - **Glints:** sparse ice crystals each catch the sun at their own tilt, so they twinkle as the camera moves.
  - **Grazing light:** a warm sheen faces the sun and cool sky light falls away from it.
  - **Tone curve:** a soft curve keeps highlights from clipping.
  - **Options:** `fresh` (GLSL giving 0 on piste, 1 in powder), `facet`, `bump`, `opaque`, plus extra uniforms and vertex code.
- **`SnowKit.light(material)`** adds a cinematic layer to any lit material:
  - Soft cloud shadows drift across the whole valley with the wind.
  - Distant haze glows in the sun's colour toward the sun.
  - It keeps any shader patch the material already has.
- **`SnowKit.uniforms`** holds one shared sun direction, sun colour, time, wind, cloud cover and haze for everything.
- The old slalom snow shader (corduroy, grain and rut textures) is replaced. Corduroy at speed was the main source of the pattern look.

### Cinematic light (giant slalom)

- **`Piste.daylight(t)`** sets golden hour (t=0) through a low pink sunset (t=1). The race uses 0.2.
  - The sun is low (about 15°) and comes in from the side of the fall line, so relief and shadows read across the piste.
  - A warm cream key light, cool blue sky light in the shade, and a snow-bounce ground colour.
- **Sky:** colours come from the same settings, with a wide warm glow around the sun near the horizon.
- **Shadows:** the shadow box is larger (68 m), sits 16 m ahead of the skier where the camera looks, and snaps to texels so shadows don't crawl. Trees within 50 m behind to 70 m ahead cast them.
- **Powder:** spray crystals and powder clouds scatter light forward. They glow warm when the sun is behind them and stay cool white otherwise.

### Forgiving gates

- Only the skier's centre must pass inside the turning pole, with 55 cm of grace (`GS.GATE_GRACE`). Before, both skis had to pass, and one ski over the pole was a disqualification.
- If a ski crosses the pole but the body is inside, it's a **Pole hit**: a short callout and click, a 1.5% speed loss, and the clean combo resets. No disqualification.
- `slalom-test.cjs` checks that a ski over the pole only brushes it, that passing 40 cm wide is allowed, and that 80 cm wide is a miss.

### Testing

- All tests pass. The browser race totals 1:48.33 on Chrome and WebKit. The phone-viewport scene is about 283,000 triangles and 171 draw calls, the same as before.
- The per-pixel snow and cloud-shadow work is heavier than before and is not yet measured on a real phone.

## 17 December 2026 · The real piste, calmer camera, no wallhack

Feedback: the camera shake was too much, the skier sometimes clipped into the snow, the snow looked like a flat object with no texture or depth, and the hill showed elevation changes "like a wallhack" (blue edge lines, and the course visible through hills).

### Root cause: the piste was drawn upside down

- The detailed course strips (`makeStrips`) were wound so every triangle faced down. From above, back-face culling hid the whole piste. Players actually saw the coarse background terrain (32 to 44 m flat triangles) that sat 1.4 m underneath, pushed behind by a depth offset. That is why the snow looked flat: none of the snow shader's corduroy, ruts, grain or glints ever reached the screen.
- The strips only showed where they were seen from below, on hillsides rising beyond the course. They were lit from underneath in navy, which traced the course through the hills: the wallhack and the blue slabs. The depth offset on the terrain added to it, because at grazing angles over crests it let piste behind a crest win.
- The coarse terrain triangles also stood above the real surface in places, which made the skier look like they were clipping into the snow.
- **Fixes:**
  - The strips are wound to face up.
  - The terrain has no depth offset, and every terrain triangle that touches the strip-covered area is dropped (no triangle can cover or slice through the piste).
  - Strip rows reach 185 m on the outside of bends, and stop short of the centre of curvature on the inside so rows never cross.
  - The bright blue piste-edge line in the snow shader is removed.
  - `gs-speed-test.cjs` now raycasts down onto the piste under the skier and requires an up-facing hit.

### Snow look

- Now that it is visible, the snow detail is retuned. Corduroy and grain are kept as faint tints, because fine detail aliased into a moire.
- Shading relief uses derivative bump mapping of broad forms only: smooth procedural swells and a low-frequency relief sample on the piste, earlier racers' lips and cuts, and wind sastrugi in the powder. It fades out beyond 25 to 85 m.
- A softer tone curve (`x·1.16/(1+.3x)`) replaces the hard .74 clamp, so lit and shaded snow stay apart.
- `PisteSnow.roll` adds 5 to 10 cm of visual bumps on the piste. The skier follows them.

### Camera and skier

- The chatter shake is gone. Only skids beyond 0.25 and landings nudge the camera, at under a third of the old amount, and the bank roll is smaller (4.5%).
- The body chatter is removed.
- The skier is lifted clear of berms, pillows and walls under the ski tips, tails and leaning side, measured against the slope plane. The off-piste sinking is removed, and hip, knees, elbows and hands keep a floor above the snow.

### Testing

- All tests pass. The browser race totals 1:48.33 on Chrome and WebKit. `gs-carve.cjs` measured about 283,000 triangles and 171 draw calls on a phone viewport.

## 17 December 2026 · Giant slalom weight, speed and powder

Feedback: the giant slalom felt floaty, the snow was not powdery, the racer had no weight, the camera follow was odd, and it needed more speed and more sense of speed. Ski jumping snow needed a little polish.

### Handling (slalom.js)

- All tuning lives in `GS.HANDLE` (`center .55, respond 19, edge 20, grip 24, gripLoad 7, friction .16, drag .0056, tuckDrag .0034, skid 6, carve .012`).
- **No more rails.** The pull back to the fall line was 1.56 and capped full edge at about 29° off the fall line, after which the turn stalled. It is now .55 and fades further while an edge is held, so a held edge keeps carving (1.08 rad after one second at 22 m/s, was 0.5).
- **Weight.** Skidding scrubs speed quadratically (`skid·slip²`), while a clean carve keeps almost all of it. Less rolling friction and air drag, and more grip for a loaded edge, let a clean line run faster.
- **Speed.** The autopilot line averages 24.7 m/s (89 km/h, was 79) and peaks near 106 km/h. A clean run takes about 0:55 (was 1:03), and the rival field finishes in 0:55 to 1:01. The speed cap is 42 m/s.
- **Knoll.** It is softened so the faster approach still gives a single hop of about 0.58 s.
- **Rivals.** `autopilot` is now a heading controller: it points the skis at a spot inside the turning pole, switches to the next gate a moment early, and leads course bends (`PILOT={early:.35,inside:.3,gain:3.5,damp:.2,lead:.6,vmax:31,brake:16}`). A grid search kept all 24 rival runs finishing.
- **Smooth drawing.** Physics stays at a fixed 120 Hz. `GS.between(run,alpha)` blends position, yaw, bank, speed and load between the last two ticks, so 90 and 120 Hz phones no longer judder. race.js draws through that view.

### Camera (piste.js draw)

- A world-space chase camera replaces the one locked to the centreline. It sits behind the skier's blended travel direction (42% skier heading, 58% course heading), with that direction smoothed so the camera swings out a beat late through each turn.
- Critically damped springs follow the skier, firm sideways and softer vertically, so bumps and compressions read as weight.
- At speed the camera tightens: distance 4.7 to 3.25 m, height 1.8 to 1.2 m above the snow under it, and a wider field of view (46° to about 61°).
- The aim point dips with the slope ahead, keeping the skier in the lower third on steep pitches.
- Snow chatter shake grows with speed, skidding and landings, and the camera rolls with the skier's lean. Reduced motion keeps a calm, fixed camera.

### Weight in the skier (piste.js pose)

- Body lean comes from the real lateral load, `atan(speed·turnRate/g)`, capped at about 49°. The legs incline fully while the upper body angulates at 42% of that.
- Vertical acceleration from the terrain squashes the legs, compressing quickly and recovering slowly.
- Skis sit 1 to 2 cm into groomed snow and deeper off the piste. A soft contact shadow under the skier fades with height in the air. A small high-frequency chatter runs through the body at speed.

### Powder

- **Spray.** Spray is now a custom point shader with per-grain size and alpha, lit from above with a blue shaded side, so it reads on white snow. Most grains are fine, with a few chunky ones. Spawning is about 30% denser and grains live longer. Caps are 1,100 grains on phones and 1,600 on desktop.
- **Powder clouds.** `makePuff()` draws a lit cloud texture with a cool shaded underside, and a sprite pool holds the clouds (26 on phones, 44 on desktop). Clouds hang behind loaded, skidding or off-piste skis and swell for 1 to 2 s. A ring of clouds bursts out on every landing. Clouds fade as they near the camera so they never wash out the view.
- **Chunks.** Snow chunks are lighter, with emissive fill, so they no longer read as rocks in shade.

### Ski jumping snow

- A ring of powder clouds blooms at touchdown and grows with impact. Braking in the outrun keeps throwing clouds.
- Landing spray lives longer, and the snow chunks are lighter. Physics, scoring and camera are unchanged.

### Testing

- `slalom-test.cjs` adds handling checks: a held edge passes 0.9 rad in one second, a partial edge carves while a full edge skids at speed, and the skid costs speed.
- `gs-speed-test.cjs` now changes the live run behind the smoothed view, and expects a field of view above 56°.
- All tests pass. The two-run browser race totals 1:48.33 (was 2:04.67) on Chrome and WebKit. On a phone viewport, `gs-carve.cjs` measured about 280,000 triangles and 170 draw calls.
- No C++ or Blender work was needed. All changes are runtime code and shaders.

### Next work

- Playtest on a phone: whether the self-centring at .55 is too loose for touch sticks (raise `GS.HANDLE.center` if so), and whether the gully lean looks too deep.
- Consider an assist slider that blends `center` between .55 and 1.2.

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
4. Run `publish-github.ps1` with a descriptive commit message. It runs the simulation, takeoff, camera, pose, signal, slalom and biathlon checks, packages the game and pushes the release and notes to main. GitHub Pages serves the root. Run `node live-check.cjs` after deployment.

## How to add another sport

1. Add a pure rules and physics module like `slalom.js`. It should support deterministic inputs and headless tests. Keep event-specific terms, equipment, rankings and course formats inside the module.
2. Register an event with `Winter.register(id, label, mount)` before `boot.js` runs. Include the scripts in `index.html` so the package builder embeds them. `winter.js` selects the event using the sport query parameter, adds the menu links and provides the fixed clock, FPS counter, twin-stick measurements and keyboard mapping. The selected event alone starts a renderer, audio and frame loop. Switching reloads the bundle to release resources.
3. Supply the event's scene, input interpretation, HUD and results. The jump adapter is `game.js`, the race adapter is `race.js`. Both use the shared HTML shell and Alpine rendering setup. `Piste.buildCourse()` replaces the jump hill and effects, retaining the models, light rig, powder texture and adaptive pixel budget. Slalom requires WebGL 2. The jump still supports the Canvas fallback. Use separate versioned storage keys per event.
4. Add simulation checks to the release script and test offline launches, switching, pause, rotation and two-thumb input in both directions. Check that adding the sport has no effect on jump results.

## Next work

- Biathlon: playtest arm-swing rhythm and steering on phones, and the shooting difficulty with real thumbs. Then add the next formats (pursuit, individual with the 1-minute penalty, mass start) using the same trail and range.
- Test short and long turns on the steep sections. Watch whether the outside pressure ring swaps naturally and the next gate stays visible through the powder.
- Playtest slalom on physical phones with Low Power Mode off. Review turns in the fastest sector, thumb travel, spray visibility and long-session performance. Keep jump tuning unchanged.
- Add another alpine course using the existing skier and timing system. Evaluate downhill or super-G next. Their rules, gate spacing and speed should be set separately.
- The current single-file bundle includes both sports and shares assets. As art grows, consider separately cached sport packs with an offline download option. Preserve direct links and the standalone version.
