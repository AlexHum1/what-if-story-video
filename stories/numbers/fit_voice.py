"""Trim raw takes, find the key words and write a voice folder the story can use.
Usage: python fit_voice.py RAW_DIR VOICE_DIR [LONGEST_PAUSE]
Pauses stay as spoken unless LONGEST_PAUSE (seconds) is given. The pictures follow the voice, never the reverse."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).parent; raw, out = Path(sys.argv[1]), Path(sys.argv[2]); out.mkdir(exist_ok=True)
cap = float(sys.argv[3])*100 if len(sys.argv) > 3 else 1e9
length, marks = {}, {}
for name, *_ in json.loads((here/'script.json').read_text()):
    a, sr = sf.read(raw/f'{name}.wav'); h = int(.01*sr); peak = np.abs(a).max()
    quiet = [np.abs(a[i:i+h]).max() < .02*peak for i in range(0, len(a), h)]
    first, last = quiet.index(False), len(quiet)-1-quiet[::-1].index(False)
    keep, run, gaps = [], 0, []
    for i in range(max(0, first-3), min(len(quiet), last+9)):
        run = run+1 if quiet[i] else 0
        if run == 0 and i > first and quiet[i-1]:
            n = 0
            while quiet[i-1-n]: n += 1
            if n >= 12: gaps.append(len(keep)*.01)
        if run <= cap or i > last: keep.append(a[i*h:(i+1)*h])
    b = np.concatenate(keep); n = int(.02*sr); b[-n:] *= np.linspace(1, 0, n)
    sf.write(out/f'{name}.wav', b/np.abs(b).max()*.8, sr); length[name] = round(len(b)/sr, 3)
    share = lambda x: x*length[name]
    # Moments the picture waits for: the word after the last pause, or a share of the line.
    if name in ('baker', 'mail', 'milo', 'change') and gaps: marks[name] = gaps[-1]+.06
    if name == 'home' and gaps: marks[name] = gaps[-1]-.1
    if name == 'wait' and gaps: marks[name] = gaps[-1]-.05
    if name == 'invite': marks[name] = (gaps[-1] if gaps else share(.6))+.42
    if name == 'lies': marks[name] = (gaps[-1] if gaps else share(.55))+.1
    if name == 'hook': marks[name] = share(.55)
    if name == 'up': marks[name] = share(.5)
    if name == 'thought': marks[name] = share(.42)
    if name == 'envelope': marks[name] = share(.58)
marks = {k: round(v, 3) for k, v in marks.items()}
(out/'durations.js').write_text(f'const voiceLength={json.dumps(length)}\nconst voiceMarks={json.dumps(marks)}\n'); print(sum(length.values()), marks)
