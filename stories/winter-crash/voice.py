"""Narration with Qwen3-TTS (Apache 2.0). Alex picked the voice in narrator.wav, which is also the opening passage.
It was made with the VoiceDesign model; the Base model reads the rest in the same voice. Lines are read in whole
passages so the delivery flows, then split.py cuts them into lines. The crush's line is not recorded here (Serena, CustomVoice).
Usage: python voice.py BASE_MODEL_DIR PARTS_DIR [part=seed ...]"""
import json, sys, time
from pathlib import Path
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
here = Path(__file__).parent
PARTS = {'a': ['a1', 'a2', 'a3'], 'b1': ['b1', 'b2'], 'b3': ['b3'], 'b4': ['b4', 'b5', 'b6'], 'c': ['c1']}
if __name__ == '__main__':
    model, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(exist_ok=True, parents=True)
    text = {l[0]: l[1] for l in json.loads((here/'script.json').read_text())}; join = lambda p: ' '.join(text[n] for n in PARTS[p])
    want = [a.split('=') for a in sys.argv[3:]] or [[p, '5'] for p in PARTS if p != 'a']
    torch.set_num_threads(4); tts = Qwen3TTSModel.from_pretrained(model, device_map='cpu', dtype=torch.float32)
    ref = tts.create_voice_clone_prompt(ref_audio=str(here/'narrator.wav'), ref_text=join('a')); base = ref[0].ref_spk_embedding.float()
    for p, seed in want:
        t = time.time(); torch.manual_seed(int(seed)); w, sr = tts.generate_voice_clone(text=join(p), language='English', voice_clone_prompt=ref, max_new_tokens=int(60+len(join(p))*1.6))
        sf.write(out/f'{p}-{seed}.wav', w[0], sr)
        e = tts.create_voice_clone_prompt(ref_audio=(w[0], sr), x_vector_only_mode=True)[0].ref_spk_embedding.float()
        print(p, seed, round(len(w[0])/sr, 2), 's, same voice', round(float(torch.cosine_similarity(base.flatten(), e.flatten(), 0)), 3), 'in', round(time.time()-t), flush=True)
