"""Cut the recorded passages into lines at the pause between them. Whisper finds the words; the cut goes in the longest quiet stretch nearby.
Usage: python split.py PARTS_DIR RAW_DIR [part=seed ...]   (part a is narrator.wav)"""
import json, re, sys
from pathlib import Path
import librosa, numpy as np, soundfile as sf
from transformers import pipeline
from voice import PARTS, here
parts, raw = Path(sys.argv[1]), Path(sys.argv[2]); raw.mkdir(exist_ok=True, parents=True); pick = dict(a.split('=') for a in sys.argv[3:])
text = {l[0]: l[1] for l in json.loads((here/'script.json').read_text())}; asr = pipeline('automatic-speech-recognition', 'openai/whisper-small.en')
for p, names in PARTS.items():
    a, sr = sf.read(here/'narrator.wav' if p == 'a' else parts/f'{p}-{pick.get(p, 5)}.wav'); words = asr({'raw': librosa.resample(a, orig_sr=sr, target_sr=16000), 'sampling_rate': 16000}, return_timestamps='word')['chunks']
    print(p, ' '.join(w['text'].strip() for w in words)); h = int(.01*sr); e = np.array([np.abs(a[i:i+h]).max() for i in range(0, len(a), h)]); quiet = e < .03*e.max(); cuts = [0]
    for n in names[1:]:  # find where the line's first word starts, after the cut before it
        first = re.sub(r'\W', '', text[n].split()[0]).lower(); second = re.sub(r'\W', '', text[n].split()[1]).lower()
        t = next(w['timestamp'][0] for i, w in enumerate(words[:-1]) if w['timestamp'][0] > cuts[-1]/sr+.3 and re.sub(r'\W', '', w['text']).lower() == first and re.sub(r'\W', '', words[i+1]['text']).lower() == second)
        lo, hi = max(0, int((t-.9)*100)), int((t+.45)*100); best = (0, lo); run = 0
        for i in range(lo, min(hi, len(quiet))): run = run+1 if quiet[i] else 0; best = max(best, (run, i))
        cuts.append((best[1]-best[0]//2)*h); print('  ', n, 'after a pause of', best[0]*10, 'ms at', round(cuts[-1]/sr, 2))
    for n, i, j in zip(names, cuts, cuts[1:]+[len(a)]): sf.write(raw/f'{n}.wav', a[i:j], sr)
