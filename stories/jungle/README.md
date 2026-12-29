# She fell from the sky. The jungle was worse.

A dramatized survival film inspired by Juliane Koepcke's fall from LANSA Flight 508 in 1971, in the look of `../winter-crash` and `../cooper`. Alex's script is https://claude.ai/artifact/LzivGkGMDNAePC4nhZgeoY, with the sources for the true parts at its end. The animals, the giant jungle, the flare gun, the climb, the waterfall and the raft are invented, so "Dramatized. Inspired by a true story." stays on screen at the start and in the video description.

- `script.py` holds the whole narration and writes `script.json`. `SAY` respells names for the voice only.
- `voice.py MODEL_DIR RAW_DIR [part ...]` records with `voices/calm-woman`. Compare takes with `voices/check.py` (set `WHISPER` to a local model folder), copy the best to `PART.wav`, then `fit.py PICKS_DIR [WHISPER_DIR]` cuts them into lines and re-times the film.
- `cast.js` draws the people, `worlds.js` the airliner, storm, canopy and jungle floor, `shots.js` the animals and shots, `sound.py` the sound and score. The cabin comes from `../cooper/worlds.js`.
- `node render.mjs OUT_DIR` makes the MP4 and captions; `--stills t1,t2` makes test pictures. Set `PYTHON` to a Python with numpy and soundfile. Delete `OUT_DIR/pieces-*` after changing shots or voice.
- `FIN` in `shots.js` is where the film ends. `days.js` holds the eleven days in the jungle, `beasts.js` the animals drawn whole. `--to SECONDS` renders only the pieces before that time.
