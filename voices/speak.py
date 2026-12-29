"""Say text in a saved voice. Usage: python speak.py VOICE MODEL_DIR OUT.wav "Text" [--seed 1]. Import Voice to say many lines with the model loaded once."""
import argparse
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
here = Path(__file__).resolve().parent
class Voice:
    def __init__(self, name, model, threads=4):
        torch.set_num_threads(threads); self.tts = Qwen3TTSModel.from_pretrained(str(model), device_map='cpu', dtype=torch.float32)
        self.prompt = self.tts.create_voice_clone_prompt(ref_audio=str(here/name/'ref.wav'), ref_text=(here/name/'ref.txt').read_text().strip())
    def say(self, text, seed=1):
        torch.manual_seed(seed); w, sr = self.tts.generate_voice_clone(text=text, language='English', voice_clone_prompt=self.prompt, max_new_tokens=int(60+len(text)*1.5)); return w[0], sr
if __name__ == '__main__':
    ap = argparse.ArgumentParser(); [ap.add_argument(x) for x in ('voice', 'model', 'out', 'text')]; ap.add_argument('--seed', type=int, default=1); o = ap.parse_args(); sf.write(o.out, *Voice(o.voice, o.model).say(o.text, o.seed))
