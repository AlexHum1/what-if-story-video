"""Narration with Qwen3-TTS (Apache 2.0). The narrator reads each PART of script.py in one take with one plain direction,
which sounds more like a person than directing every line on its own. Cooper's line is a take of its own.
Usage: python voice.py MODEL_DIR RAW_DIR [--speaker Ryan] [--cooper Aiden] [--seed 5] [part ...]   part: h1 a1 a3 b1 b4 c1 q1. Finished takes are skipped."""
import argparse, time
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
from script import L, PARTS
NARRATOR = 'A calm, serious man telling a true crime story in a natural, conversational documentary voice. Steady pace, quiet tension.'
COOPER = 'A polite, composed man in his forties speaking quietly and firmly to the person next to him, so nobody else hears.'
ap = argparse.ArgumentParser(); ap.add_argument('model'); ap.add_argument('raw', type=Path); ap.add_argument('part', nargs='*'); ap.add_argument('--speaker', default='Ryan'); ap.add_argument('--cooper', default='Aiden'); ap.add_argument('--seed', type=int, default=5); ap.add_argument('--threads', type=int, default=4); o = ap.parse_args()
o.raw.mkdir(parents=True, exist_ok=True); torch.set_num_threads(o.threads); text = {l[0]: l[1] for l in L}
tts = Qwen3TTSModel.from_pretrained(o.model, device_map='cpu', dtype=torch.float32)
for ids, who, how in [(p, o.speaker, NARRATOR) for p in PARTS]+[(('q1',), o.cooper, COOPER)]:
    f = o.raw/f'{ids[0]}.wav'
    if (o.part and ids[0] not in o.part) or f.exists(): continue
    say = ' '.join(text[i] for i in ids); t = time.time(); torch.manual_seed(o.seed)
    w, sr = tts.generate_custom_voice(text=say, language='English', speaker=who, instruct=how, max_new_tokens=int(60+len(say)*1.5))
    sf.write(f, w[0], sr); print(who, ids[0], round(len(w[0])/sr, 2), 's in', round(time.time()-t, 1), flush=True)
