# What if you were stuck in a time loop with Magnus Carlsen? (demo)

A 63-second comedy with a serious turn: 3D worlds, flat inked characters, no Zippzy. The voice comes first: every shot is timed from the recorded lines.

- `script.py` writes `script.json`. The first three lines are the hook: the loss, the loop and the way out land in the first 15 seconds.
- `voice.py MODEL_DIR RAW_DIR` records with Qwen3-TTS, speaker Aiden, seed 5 except `c1=3`. In the cloud, download the model with `HF_HUB_DISABLE_XET=1`. `fit.py RAW_DIR` trims the takes and writes `voice/lines.js`.
- `cast.js` draws the two players (poses, outfits, hats). `worlds.js` has the café, bedroom, table, pieces and the scratched underside. `men(scene, fen)` sets up any position.
- `shots.js` has the 39 shots. `CUT` holds the second inside each line where the picture changes, so check it after a new take.
- `sound.py` makes the effects and the score. Its `NAMES` follow the order of the shots, so update that list when a shot is added or removed.
- `render.py --out DIR` makes the MP4 and captions. It resumes from `DIR/pieces-WIDTH`; delete those pieces after changing shots or voice. In the cloud, set `CHROMIUM=/opt/pw-browsers/chromium`.

The chess is real. Loop 1 is 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#. In loop 40 you expect 3.Qh5 and he plays 3.Nf3. At the end Black has Qg2#. You always play Black.

Magnus Carlsen is a real person: he stays an obvious, good-natured cartoon who never speaks, and the end card says he is not involved.
