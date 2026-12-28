# The Number

A 66-second English story: what if you saw a number above everyone's head?

- `script.json`: narration. `python voice.py MODEL_DIR` makes `voice/` and `durations.js` (Kokoro v1.0, voices am_fenrir and am_puck; needs `pip install kokoro-onnx`).
- `story.js`: timing, shots and sound cues. Shots follow the voice lengths, so new narration moves the picture with it.
- `cast.js`, `places.js`: characters, props and backgrounds.
- `mix.py`: music and effects, all synthesised.
- `index.html`: silent preview with a slider.
- `python render.py --out renders`: 1920x1080 MP4 with sound, plus an SRT caption file. Set `CHROMIUM` to use a particular browser.

## Other voices

`voice/` is the original narration. `voice-aiden/` is Qwen3-TTS speaker Aiden: `voice_qwen.py` makes the raw takes (`except=6 change=7` picks the takes used), `fit_voice.py` trims the ends and finds the key words (the takes here also had pauses capped with `0.38`; leave that off for new stories so the voice keeps its own pacing), and `python render.py --voice voice-aiden` renders with them. The picture re-times itself. Preview with `index.html?voice=voice-aiden`.
