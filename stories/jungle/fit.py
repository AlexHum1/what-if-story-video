"""Cut each narration take into its lines, shorten long pauses, and write voice/ plus voice/lines.js (lengths and mouth movement).
Usage: python fit.py RAW_DIR [WHISPER_MODEL]. Word times come from faster-whisper; each cut lands in the quietest spot between two lines.
Prints what was heard, so a wrong word shows up. Parts without a take get an estimated length so the pictures can be previewed."""
import json, re, subprocess, sys
from pathlib import Path
from types import SimpleNamespace
import numpy as np, soundfile as sf
from script import L, PARTS
here = Path(__file__).parent; raw, out = Path(sys.argv[1]), here/'voice'; out.mkdir(exist_ok=True)
text = {l[0]: l[1] for l in L}; clips = {}; asr = None
for ids in PARTS:
    f = raw/f'{ids[0]}.wav'
    if not f.exists(): continue
    a, sr = sf.read(f); cuts = [0]
    memo = raw/f'{ids[0]}.words.json'  # heard once per take
    if memo.exists() and memo.stat().st_mtime > f.stat().st_mtime: words = [SimpleNamespace(word=w, start=t) for w, t in json.loads(memo.read_text())]
    else:
        if asr is None:
            from faster_whisper import WhisperModel
            asr = WhisperModel(sys.argv[2] if len(sys.argv) > 2 else 'small.en', device='cpu', compute_type='int8')
        m = int(len(a)*16000/sr); z = np.fft.rfft(a)[:m//2+1]; z = np.pad(z, (0, m//2+1-len(z))); a16 = (np.fft.irfft(z, m)*m/len(a)).astype(np.float32)
        words = [w for s in asr.transcribe(a16, language='en', word_timestamps=True)[0] for w in s.words]
        memo.write_text(json.dumps([(w.word, float(w.start)) for w in words]))
    print(ids[0], round(len(a)/sr, 2), 's:', ''.join(w.word for w in words).strip())
    h = int(.01*sr); env = np.convolve([np.sqrt(np.mean(a[i:i+h]**2)) for i in range(0, len(a)-h, h)], np.ones(9)/9, 'same')
    total = sum(len(text[i]) for i in ids); done = 0
    for i, nxt in zip(ids, ids[1:]):  # the word that opens the next line, searched near where it should fall
        done += len(text[i]); first = re.sub(r'\W', '', text[nxt].split()[0]).lower(); guess = done/total*len(a)/sr
        near = [w.start for w in words if re.sub(r'\W', '', w.word).lower() == first]; t = min(near, key=lambda x: abs(x-guess)) if near else guess
        lo, hi = max(0, int((t-.75)*100)), int((t+.2)*100); cuts.append(int((lo+np.argmin(env[lo:hi]))*h))
    for i, b, e in zip(ids, cuts, cuts[1:]+[len(a)]): clips[i] = (a[b:e], sr)
def tighten(b, sr, most=.6, pace=1.):  # shorten pauses over `most` seconds; pace other than 1 changes the reading speed
    h = int(.01*sr); quiet = np.array([np.abs(b[i:i+h]).max() < .03*np.abs(b).max() for i in range(0, len(b), h)]); parts, i = [], 0
    while i < len(quiet):
        j = i
        while j < len(quiet) and quiet[j] == quiet[i]: j += 1
        x = b[i*h:j*h]
        if quiet[i] and len(x) > most*sr: n = int(most*sr/2); k = int(.01*sr); x = np.concatenate([x[:n-k], x[n-k:n]*np.linspace(1, 0, k)+x[-n-k:-n]*np.linspace(0, 1, k), x[-n:]])
        parts.append(x); i = j
    x = np.concatenate(parts).astype(np.float32)
    if pace == 1: return x
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'atempo={pace}', '-f', 'f32le', '-'], input=x.tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()
rows, missing = [], []
for name, words, who, gap in L:
    if name not in clips:
        n = round(.35+.34*len(words.split()), 3); missing.append(name); rows.append([name, who, gap, n, [round(abs(np.sin(i*1.1)), 2) for i in range(int(n*25)+1)]]); continue
    a, sr = clips[name]; h = int(.01*sr); peak = np.abs(a).max(); loud = [np.abs(a[i:i+h]).max() >= .025*peak for i in range(0, len(a), h)]
    first, last = loud.index(True), len(loud)-1-loud[::-1].index(True); b = a[max(0, first-3)*h:(last+9)*h].copy(); n = int(.03*sr); b[-n:] *= np.linspace(1, 0, n); b[:n//4] *= np.linspace(0, 1, n//4)
    if who == 'nar': b = tighten(b, sr)
    sf.write(out/f'{name}.wav', b/np.abs(b).max()*.8, sr); w = sr//25; e = np.array([np.sqrt(np.mean(b[i:i+w]**2)) for i in range(0, len(b), w)]); e = np.clip(e/np.percentile(e, 92), 0, 1)
    rows.append([name, who, gap, round(len(b)/sr, 3), [round(float(x), 2) for x in e]]); print(name, rows[-1][3])
(out/'lines.js').write_text('// Made by fit.py: name, speaker, silence before, length, loudness per frame\nconst LINES='+json.dumps(rows, separators=(',', ':'))+'\n')
print('total', round(sum(r[2]+r[3] for r in rows), 1), 's;', len(missing), 'estimated')
