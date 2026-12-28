"""Render the whole story to one MP4 with sound, plus captions.
Usage: python render.py [--out DIR] [--workers 4] [--width 1920]"""
import argparse, base64, json, os, subprocess as sp, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
import mix
here = Path(__file__).resolve().parent

def open_page(p, voice):
    exe = os.environ.get('CHROMIUM')
    page = p.chromium.launch(executable_path=exe, args=['--allow-file-access-from-files']).new_page()
    page.goto((here/'index.html').as_uri()+(f'?voice={voice}' if voice != 'voice' else '')); page.evaluate('window.ready'); return page
def part(job):
    a, b, width, file, voice = job
    with sync_playwright() as p:
        page = open_page(p, voice); page.evaluate('w=>{can.width=w;can.height=w*9/16}', width)
        ff = sp.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', '25', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-threads', '1', '-preset', 'veryfast', '-crf', '17', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', file], stdin=sp.PIPE)
        for f in range(a, b):
            ff.stdin.write(base64.b64decode(page.evaluate("f=>{render(f);return can.toDataURL('image/jpeg',.95).split(',')[1]}", f)))
        ff.stdin.close(); assert ff.wait() == 0
    return file
def stamp(t): ms = round(t*1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', type=Path, default=here/'renders'); ap.add_argument('--workers', type=int, default=4); ap.add_argument('--voice', default='voice', help='voice folder, such as voice-aiden'); ap.add_argument('--width', type=int, default=1920); o = ap.parse_args()
    o.out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p: page = open_page(p, o.voice); story = page.evaluate('story'); lengths = page.evaluate('voiceLength')
    lines = json.loads((here/'script.json').read_text())
    name = 'the-number'+o.voice.removeprefix('voice'); (o.out/f'{name}.srt').write_text('\n'.join(f"{i+1}\n{stamp(story['voice'][n])} --> {stamp(story['voice'][n]+lengths[n]+.15)}\n{text}\n" for i, (n, text, *_) in enumerate(lines)))
    with tempfile.TemporaryDirectory() as tmp:
        total, k = story['total'], o.workers*2; jobs = [(total*i//k, total*(i+1)//k, o.width, f'{tmp}/{i:02}.mp4', o.voice) for i in range(k)]
        with ProcessPoolExecutor(o.workers) as pool:
            files = pool.map(part, jobs); mix.soundtrack(tmp+'/mix.wav', story, o.voice); files = list(files)
        Path(tmp, 'list.txt').write_text(''.join(f"file '{f}'\n" for f in files))
        sp.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp+'/list.txt', '-i', tmp+'/mix.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', o.out/f'{name}.mp4'], check=True)
if __name__ == '__main__': main()
