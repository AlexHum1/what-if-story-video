# What if your plane went down in the winter mountains with your crush? (demo)

A 59-second serious, realistic 3D-world demo with ordinary characters: no magic and no Zippzy. The voice comes first: every shot is timed from the recorded lines.

- `script.py` writes `script.json`. The first three lines are the hook: keep the crash and the crush inside the first 15 seconds.
- The narrator is the voice in `narrator.wav`, which Alex picked: Qwen3-TTS VoiceDesign, seed 2. `voice.py BASE_MODEL_DIR PARTS_DIR` reads the rest of the script in that voice, in whole passages, with the Qwen3-TTS Base model (seed 5 used throughout). `split.py PARTS_DIR RAW_DIR` cuts the passages into lines.
- The crush's line `c2` is Qwen3-TTS CustomVoice, speaker Serena, seed 3. Copy `voice/c2.wav` into RAW_DIR before fitting. `fit.py RAW_DIR` trims every line and writes `voice/lines.js`.
- `cast.js` draws the two adults in winter clothes. `worlds.js` has the mountains by day, storm, night and dawn, the plane, wreck and cabin. `shots.js` has the 30 shots.
- `sound.py` makes the wind, crash, fire, helicopter and score. Its shot names follow the order of the shots, so update that list when a shot is added or removed.
- `render.py --out DIR` makes the MP4 and captions. It resumes from `DIR/pieces-WIDTH`; delete those pieces after changing shots or voice. In the cloud, set `CHROMIUM=/opt/pw-browsers/chromium`.
- Three.js and the helpers come from `../../vendor`, `../numbers-3d` and `../wizard`.
