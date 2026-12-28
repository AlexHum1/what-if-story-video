"""Render the 3D demo to one MP4 with sound.
Usage: python render.py [--out DIR] [--workers 3] [--width 1920]. Set CHROMIUM to use a particular browser. No graphics card needed."""
import argparse, base64, os, subprocess as sp, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
from sound import soundtrack
here = Path(__file__).resolve().parent
FLAGS = ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']

def open_page(p):
    page = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=FLAGS).new_page()
    page.goto((here/'index.html').as_uri()+'?render'); page.evaluate('window.ready'); return page
def part(job):
    a, b, width, file = job
    with sync_playwright() as p:
        page = open_page(p); page.evaluate('w=>{can.width=w;can.height=w*9/16}', width)
        ff = sp.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', '25', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', file], stdin=sp.PIPE)
        for f in range(a, b): ff.stdin.write(base64.b64decode(page.evaluate("f=>{demo3d.render(f);return can.toDataURL('image/jpeg',.95).split(',')[1]}", f)))
        ff.stdin.close(); assert ff.wait() == 0
    return file
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', type=Path, default=here/'renders'); ap.add_argument('--workers', type=int, default=3); ap.add_argument('--width', type=int, default=1920); o = ap.parse_args()
    o.out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        page = open_page(p); total = page.evaluate('demo3d.total'); at = page.evaluate('at')
        cues = page.evaluate("({two:T_2,zero:T_0,...Object.fromEntries(['roll','rub','crowd','bakery','post','mailman','hall'].map((k,i)=>[k,demo3d.cuts[i]]))})")
    with tempfile.TemporaryDirectory() as tmp:
        k = o.workers*2; jobs = [(total*i//k, total*(i+1)//k, o.width, f'{tmp}/{i:02}.mp4') for i in range(k)]
        with ProcessPoolExecutor(o.workers) as pool: files = list(pool.map(part, jobs))
        soundtrack(tmp+'/mix.wav', at, cues, total/25); Path(tmp, 'list.txt').write_text(''.join(f"file '{f}'\n" for f in files))
        sp.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp+'/list.txt', '-i', tmp+'/mix.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-t', str(total/25), '-movflags', '+faststart', o.out/'the-number-3d-demo.mp4'], check=True)
if __name__ == '__main__': main()
