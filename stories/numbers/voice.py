"""Make the narration clips with Kokoro v1.0. Usage: python voice.py MODEL_DIR
MODEL_DIR holds kokoro-v1.0.onnx and voices-v1.0.bin from the kokoro-onnx GitHub release."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
here = Path(__file__).parent
model = Path(sys.argv[1])
k = Kokoro(str(model/'kokoro-v1.0.onnx'), str(model/'voices-v1.0.bin'))
durations = {}
for name, text, *extra in json.loads((here/'script.json').read_text()):
    a, sr = k.create(text, voice=extra[0] if extra else 'am_fenrir', speed=extra[1] if extra else 1.0, lang='en-us')
    loud = np.flatnonzero(np.abs(a) > .012)
    a = a[max(0, loud[0]-int(.03*sr)):loud[-1]+int(.09*sr)]
    n = int(.02*sr); a[-n:] *= np.linspace(1, 0, n)
    sf.write(here/'voice'/f'{name}.wav', a/np.abs(a).max()*.8, sr)
    durations[name] = round(len(a)/sr, 3)
(here/'durations.js').write_text('const voiceLength=' + json.dumps(durations, indent=1) + '\n')
