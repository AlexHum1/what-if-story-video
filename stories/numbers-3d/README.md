# The Number in 3D worlds (10-second demo)

The opening of [The Number](../numbers/) again: same script, same Aiden takes at their natural speed, new pictures. The 2D cast from `../numbers/cast.js` is drawn onto upright cards inside low-poly Three.js worlds, so characters stay flat and inked while the camera, light and shadows are real.

- `world.js`: the reusable part. Low-poly kit, four worlds (`town`, `mailbox`, `bakery`, `hall`), character cards (`put`), solid 3D numbers (`numeral`), camera (`look`) and picture finish (`shoot`: background blur, glow).
- `shots.js`: the shots. Cuts and key moments come from the voice lengths through `../numbers/story.js`.
- `sound.py`: voice, the story's music, and effects placed on the new action.
- `digits.py`: makes `digits.js`, the number outlines, from the project font.
- `index.html`: silent preview with a slider.
- `python render.py --out renders`: 1920x1080 MP4 with sound. Set `CHROMIUM` to use a particular browser. It runs on the CPU, in about a minute for 10 seconds on four cores.

Needs `playwright`, `numpy`, `soundfile` and ffmpeg. `vendor/three.min.js` is Three.js r188 (MIT), bundled with its RoundedBoxGeometry and mergeGeometries helpers.
