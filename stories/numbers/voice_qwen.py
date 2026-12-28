"""Narration with Qwen3-TTS (Apache 2.0), speaker Aiden. Usage: python voice_qwen.py MODEL_DIR OUT_DIR [line ...]
MODEL_DIR is a local copy of Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice. Needs `pip install qwen-tts`.
name=seed picks another take of a line."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
here = Path(__file__).parent
STYLE = 'Narrate a funny cartoon story to one friend. Curious and playful, warm, conversational, with natural pauses and comic timing.'
SPECIAL = {'liar': 'Shout it loudly, accusing someone in front of the whole class.', 'gran': 'Shocked and confused, voice rising in disbelief.', 'right': 'Triumphant and thrilled, celebrating.',
           'except': 'Conversational, slowing down with a sudden doubt.', 'not': 'Soft, quiet and touched, a gentle realisation.', 'thought': 'Soft, warm and moved, a gentle realisation.'}
model, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(exist_ok=True)
only = dict((a.split('=')+['5'])[:2] for a in sys.argv[3:])
tts = Qwen3TTSModel.from_pretrained(model, device_map='cpu', dtype=torch.float32)
for name, text, *_ in json.loads((here/'script.json').read_text()):
    if only and name not in only: continue
    torch.manual_seed(int(only.get(name, 5)))
    w, sr = tts.generate_custom_voice(text=text, language='English', speaker='Aiden', instruct=SPECIAL.get(name, STYLE), max_new_tokens=90)
    sf.write(out/f'{name}.wav', w[0], sr); print(name, round(len(w[0])/sr, 2), flush=True)
