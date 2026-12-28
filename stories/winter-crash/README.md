# What if your plane went down in the winter mountains with your crush? (demo)

A 70-second serious, realistic 3D-world demo with ordinary characters: no magic and no Zippzy. The voice comes first: every shot is timed from the recorded lines.

- `script.py` writes `script.json`. The first three lines are the hook: keep the crash and the crush inside the first 15 seconds.
- `voice.py MODEL_DIR RAW_DIR` records with Qwen3-TTS: Ryan narrates in a low, grave voice and Serena is the crush. The takes in `voice/` use seed 5, except `a1=9`, `b6=8` and `c2=3`. `fit.py RAW_DIR` trims them and writes `voice/lines.js`.
- `cast.js` draws the two adults in winter clothes. `worlds.js` has the mountains by day, storm, night and dawn, the plane, wreck and cabin. `shots.js` has the 30 shots.
- `sound.py` makes the wind, crash, fire, helicopter and score. Its shot names follow the order of the shots, so update that list when a shot is added or removed.
- `render.py --out DIR` makes the MP4 and captions. It resumes from `DIR/pieces-WIDTH`; delete those pieces after changing shots or voice. In the cloud, set `CHROMIUM=/opt/pw-browsers/chromium`.
- Three.js and the helpers come from `../../vendor`, `../numbers-3d` and `../wizard`.
