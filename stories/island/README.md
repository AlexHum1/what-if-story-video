# Trapped on an island with your crush for 100 days (demo)

A 74-second 3D-world demo starring Zippzy, his crush Ruby and Pinchy the crab. It plays the full video's opening, a few days on the island, and the day the glasses turn up. The voice comes first: every shot is timed from the recorded lines.

- `script.py` writes `script.json`. The first five lines are the hook: keep the premise inside the first 15 seconds.
- `voice.py MODEL_DIR RAW_DIR` records the lines with Qwen3-TTS (Aiden); run it alone. `fit.py RAW_DIR` trims takes into `voice/` and writes `voice/lines.js`.
- `cast.js` has Ruby, the raincoat, shark, crab, loose glasses and day signs, plus the pose options `sit`, `weed`, `soot` and Ruby's `back`. `worlds.js` has the storm and the island by day, dusk and night, plus props such as the giant wave, boat halves and hut. `shots.js` has the shots.
- The helpers, cafeteria and player come from `../wizard`, and `sound.py` uses the wizard story's band.
- `render.py --out DIR` makes the MP4 and captions. It resumes from `DIR/pieces-WIDTH`; delete those pieces after changing shots or voice. In the cloud, set `CHROMIUM=/opt/pw-browsers/chromium`.
