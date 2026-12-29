# Saved narrators

Voices Alex picked, kept so any video can use them again. Both are synthetic (made with Qwen3-TTS VoiceDesign, Apache 2.0) and copy no real person.

| Folder | Voice | Used in |
|---|---|---|
| `plain-man` | Low, everyday man in his late thirties (sample "narrator 2") | not used yet |
| `calm-woman` | Low, calm woman in her forties (sample "narrator 3") | D.B. Cooper |

Each folder has `sample.wav` (the take Alex heard), `ref.wav` and `ref.txt` (a clip from it and its exact words) and `design.json` (how the voice was made).

To speak new lines in a saved voice, clone it from the clip. Running the design prompt again gives a different person, so always start from `ref.wav`:

    pip install qwen-tts        # model: Qwen/Qwen3-TTS-12Hz-1.7B-Base; set HF_HUB_DISABLE_XET=1 to download it in the cloud
    python voices/speak.py calm-woman MODEL_DIR OUT.wav "What to say." [--seed 1]

`check.py` helps pick between takes: naturalness score, pitch, loudness and voicing drift, and what was heard.
