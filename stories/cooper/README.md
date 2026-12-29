# The hijacking of Flight 305 (D.B. Cooper, 1971), demo

A serious 3D-world demo of a real case, in the look of `../winter-crash`. `FACTS.md` gives the source for every line.

- `script.py` writes `script.json`. The first three lines are the hook: the jump, the money and the mystery inside 15 seconds.
- `voice.py MODEL_DIR RAW_DIR` records with Qwen3-TTS. The narrator (Ryan) reads each part of the script in one take with one plain direction, which varies more like a person than directing line by line. To swap the narrator, use `--speaker NAME` with a new RAW_DIR.
- `fit.py RAW_DIR` finds the words with faster-whisper, cuts the takes into lines, caps long pauses and speeds the reading up by 6%. It writes `voice/`. Shots follow the voice, so a new narrator re-times the film.
- `cast.js` draws the people, `worlds.js` the jet, cabin, airports, forest and river, `shots.js` the 34 shots, `sound.py` the jet, wind, rain and score.
- `node render.mjs OUT_DIR` makes the MP4 and captions. Set `PYTHON` to a Python with numpy and soundfile. Delete `OUT_DIR/pieces-*` after changing shots or voice.
