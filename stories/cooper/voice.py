"""Narration in the saved voice voices/calm-woman (Alex's pick), one take per PART of script.py. Because every take is cloned from the same clip, the voice stays the same from part to part.
Usage: python voice.py MODEL_DIR RAW_DIR [--voice calm-woman] [--seeds 1,2] [part ...]   writes RAW_DIR/PART_SEED.wav; finished takes are skipped.
Compare takes with voices/check.py, then copy the best of each to PART.wav for fit.py. Cooper's line is auditions/bomb-cold_2.wav, copied to q1.wav."""
import argparse, sys, time
from pathlib import Path
import soundfile as sf
from script import L, PARTS
sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'voices')); from speak import Voice
ap = argparse.ArgumentParser(); ap.add_argument('model'); ap.add_argument('raw', type=Path); ap.add_argument('part', nargs='*'); ap.add_argument('--voice', default='calm-woman'); ap.add_argument('--seeds', default='1,2'); o = ap.parse_args()
o.raw.mkdir(parents=True, exist_ok=True); text = {l[0]: l[1] for l in L}; v = Voice(o.voice, o.model)
for seed in map(int, o.seeds.split(',')):
    for ids in PARTS:
        f = o.raw/f'{ids[0]}_{seed}.wav'
        if (o.part and ids[0] not in o.part) or f.exists(): continue
        t = time.time(); w, sr = v.say(' '.join(text[i] for i in ids), seed); sf.write(f, w, sr); print(ids[0], seed, round(len(w)/sr, 2), 's in', round(time.time()-t, 1), flush=True)
