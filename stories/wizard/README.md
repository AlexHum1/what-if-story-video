# What if your mom secretly trained you as a wizard?

An 11-minute 3D-world story starring Zippzy. The voice comes first: every shot is timed from the recorded lines, never the reverse.

- `script.py` writes `script.json` (id, text, speaker, gap).
- `voice.py` records the lines with Qwen3-TTS (Aiden); run it alone, because it crawls when other work shares the CPU. `fit.py RAW_DIR` trims takes into `voice/` and writes `voice/lines.js`.
- `cast.js`, `worlds.js`, `kit.js` hold the characters, places and helpers. `shots1.js` to `shots3.js` hold the shots, and `film.js` plays them.
- `sound.py` makes the music and effects.
- `render.py --out DIR --name wizard` makes the MP4 and captions. It resumes from `DIR/pieces-WIDTH`; delete those pieces after changing shots or voice. In the cloud, set `CHROMIUM=/opt/pw-browsers/chromium`.
- Open `index.html` through a local server to preview.
