"""Narration with Qwen3-TTS (Apache 2.0): Ryan narrates, Serena is the crush. Every line is directed by its mood.
Usage: python voice.py MODEL_DIR RAW_DIR [line[=seed[:speaker]] ...]. Finished lines are skipped unless named."""
import json, sys, time
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
here = Path(__file__).parent
MOOD = {
 'low': 'A deep, grave documentary narrator telling a true survival story. Low pitch, slow, calm and restrained, with heavy pauses. Never cheerful.',
 'tense': 'A deep, grave documentary narrator at the most dangerous moment of a true story. Low pitch, tense and controlled.',
 'soft': 'A deep, grave narrator at a quiet, emotional moment of a true story. Low pitch, slow, soft and tender.',
 'urgent': 'A deep, serious narrator at a desperate moment of a true story. Low pitch, urgent and breathless, but not shouting.',
 'her': 'A frightened, exhausted young woman, close to tears, almost whispering. Very quiet and slow.'}
model, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(exist_ok=True, parents=True)
only = {a.split('=')[0]: (a.split('=')+['5'])[1] for a in sys.argv[3:]}
torch.set_num_threads(4)
tts = Qwen3TTSModel.from_pretrained(model, device_map='cpu', dtype=torch.float32)
for name, text, who, _ in json.loads((here/'script.json').read_text()):
    f = out/f'{name}.wav'
    if (only and name not in only) or (not only and f.exists()): continue
    seed, speaker = (only.get(name, '5')+':').split(':')[:2]
    t = time.time(); torch.manual_seed(int(seed))
    # 12.5 tokens a second; the ceiling only stops a take that runs away
    w, sr = tts.generate_custom_voice(text=text, language='English', speaker=speaker or ('Serena' if who == 'her' else 'Ryan'), instruct=MOOD[who], max_new_tokens=int(40+len(text)*1.5))
    sf.write(f, w[0], sr); print(name, round(len(w[0])/sr, 2), 's in', round(time.time()-t, 1), flush=True)
