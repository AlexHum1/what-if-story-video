"""Render the film to one MP4 with sound, plus captions. Finished pieces are kept, so a stopped render carries on where it was.
Usage: python render.py [--out DIR] [--workers 4] [--width 1920] [--start S] [--stop S] [--name NAME]. Set CHROMIUM to use a particular browser."""
import argparse, base64, hashlib, json, os, re, subprocess as sp
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
here = Path(__file__).resolve().parent
FLAGS = ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']

def open_page(p):
    page = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=FLAGS).new_page()
    page.goto((here/'index.html').as_uri()+'?render'); page.evaluate('window.ready'); return page
def piece(job):
    a, b, width, file = job
    if Path(file).exists(): return file
    with sync_playwright() as p:
        page = open_page(p); page.evaluate('w=>{can.width=w;can.height=w*9/16}', width); part = file+'.part.mp4'
        ff = sp.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', '25', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-threads', '1', '-preset', 'veryfast', '-crf', '19', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', part], stdin=sp.PIPE)
        for f in range(a, b): ff.stdin.write(base64.b64decode(page.evaluate("f=>{film.render(f);return can.toDataURL('image/jpeg',.93).split(',')[1]}", f)))
        ff.stdin.close(); assert ff.wait() == 0; os.replace(part, file)
    print(f'{a}-{b}', flush=True); return file
def stamp(t): ms = round(t*1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
def captions(path, at, end): # long lines are split at sentence ends, shared out by length
    out = []
    for name, text, *_ in json.loads((here/'script.json').read_text()):
        bits = []
        for s in re.split(r'(?<=[.?!])\s+', text):
            if bits and len(bits[-1])+len(s) < 70: bits[-1] += ' '+s
            else: bits.append(s)
        t, total = at[name], sum(map(len, bits))
        for s in bits: d = (end[name]-at[name])*len(s)/total; out.append((t, t+d, s)); t += d
    path.write_text('\n'.join(f'{i+1}\n{stamp(a)} --> {stamp(b)}\n{s}\n' for i, (a, b, s) in enumerate(out)))
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', type=Path, default=here/'renders'); ap.add_argument('--workers', type=int, default=4); ap.add_argument('--width', type=int, default=1920)
    ap.add_argument('--start', type=float, default=0); ap.add_argument('--stop', type=float); ap.add_argument('--name', default='winter-crash-demo'); ap.add_argument('--pictures-only', action='store_true'); o = ap.parse_args()
    with sync_playwright() as p:
        page = open_page(p); q = page.evaluate('({at,cuts:film.cuts,END:FIN,end:Object.fromEntries(LINES.map(l=>[l[0],end(l[0])])),total:film.total})')
    a, b = round(o.start*25), min(q['total'], round(o.stop*25)) if o.stop else q['total']; bits = o.out/f'pieces-{o.width}'; bits.mkdir(parents=True, exist_ok=True)
    jobs = [(s, min(s+250, b), o.width, str(bits/f'{s:06}-{min(s+250, b):06}.mp4')) for s in range(a, b, 250)]
    with ProcessPoolExecutor(o.workers) as pool: files = list(pool.map(piece, jobs))
    if o.pictures_only: return
    from sound import soundtrack
    mix = o.out/'mix.wav'; soundtrack(mix, {**q, 'part': None}); captions(o.out/f'{o.name}.srt', q['at'], q['end'])
    lst = o.out/'list.txt'; lst.write_text(''.join(f"file '{Path(f).resolve()}'\n" for f in files))
    sp.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ss', str(a/25), '-t', str((b-a)/25), '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-t', str((b-a)/25), '-movflags', '+faststart', o.out/f'{o.name}.mp4'], check=True)
if __name__ == '__main__': main()
