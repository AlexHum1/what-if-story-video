"""Trim the ends of the raw takes, keep every pause as spoken, and write voice/ plus voice/lines.js (lengths and mouth movement).
Usage: python fit.py RAW_DIR. Lines without a take yet get an estimated length so the pictures can be previewed."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).parent; raw, out = Path(sys.argv[1]), here/'voice'; out.mkdir(exist_ok=True)
rows, missing = [], []
for name, text, who, gap in json.loads((here/'script.json').read_text()):
    f = raw/f'{name}.wav'
    if not f.exists():
        L = round(.35+.34*len(text.split()), 3); n = int(L*25)+1; missing.append(name)
        rows.append([name, who, gap, L, [round(abs(np.sin(i*1.1)), 2) for i in range(n)]]); continue
    a, sr = sf.read(f); h = int(.01*sr); peak = np.abs(a).max()
    loud = [np.abs(a[i:i+h]).max() >= .02*peak for i in range(0, len(a), h)]
    first, last = loud.index(True), len(loud)-1-loud[::-1].index(True)
    b = a[max(0, first-3)*h:(last+9)*h].copy(); n = int(.02*sr); b[-n:] *= np.linspace(1, 0, n)
    sf.write(out/f'{name}.wav', b/np.abs(b).max()*.8, sr)
    w = sr//25; e = np.array([np.sqrt(np.mean(b[i:i+w]**2)) for i in range(0, len(b), w)]); e = np.clip(e/np.percentile(e, 92), 0, 1)
    rows.append([name, who, gap, round(len(b)/sr, 3), [round(float(x), 2) for x in e]])
(out/'lines.js').write_text('// Made by fit.py: name, speaker, silence before, length, loudness per frame\nconst LINES='+json.dumps(rows, separators=(',', ':'))+'\n')
print('total', round(sum(r[2]+r[3] for r in rows)/60, 2), 'min;', len(missing), 'estimated')
