"""Sound for the demo: the untouched Aiden takes, the story's music, and effects placed on the new action."""
import sys
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path(__file__).resolve().parent.parent/'numbers'))
from mix import SR, add, bounce, env, noise, pluck, piano, pad, sweep, thud, whoosh
voices = Path(__file__).resolve().parent.parent/'numbers'/'voice-aiden'

def soundtrack(path, at, cues, end):
    N = int(end*SR); voice, music, fx = (np.zeros((2, N)) for _ in range(3)); talk = np.zeros(N)
    for name in ('hook', 'baker', 'mail', 'milo'):
        a, r = sf.read(voices/f'{name}.wav'); n = int(len(a)*SR/r); s = np.fft.rfft(a); out = np.zeros(n//2+1, complex); out[:len(s)] = s[:len(out)]; a = np.fft.irfft(out, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02]**2)); i = int(at[name]*SR)
        if name == 'milo': a = a[:int(1.42*SR)]  # stops in his pause after "Milo"
        add(voice, at[name], a); talk[max(0, i-3000):i+len(a)] = 1
    bounce(music, 0, at['milo']-.2); bounce(music, at['milo']-.2, end-.55, .5, 'tense', .8)
    add(music, end-.6, sum(piano(m, .6) for m in (45, 57, 60)), .11)
    n = int((cues['rub']+.1)*SR); t = np.arange(n)/SR  # wheels on tarmac, slowing to a stop
    add(fx, 0, noise(n, 180, 1400)*(.7+.3*np.sign(np.sin(2*np.pi*7*t)))*np.minimum(1, t/.5)*np.minimum(1, (n/SR-t)/.12), .05); add(fx, 0, whoosh(1.2, 300, 2500), .09)
    def ding(t, base, g, pan=0): add(fx, t, pluck(base, .5), g, pan); add(fx, t+.06, pluck(base+7, .7), g, pan)
    for o, m, p in ((.02, 60, -.2), (.16, 62, .2), (.3, 60, -.2)): add(fx, cues['rub']+o, noise(int(.09*SR), 900, 4000)*np.hanning(int(.09*SR)), .05, p)
    for i, o in enumerate((.1, .22, .34, .5, .62, .72, .82, .9, 1.03)): ding(cues['crowd']+o, (72, 76, 79, 64, 81, 84, 83, 86, 88)[i], .10 if i < 4 else .045, (-.5, .3, -.4, .6, -.2, .2, -.5, 0, -.1)[i])
    add(fx, cues['bakery']+.05, sweep(420, 760, .3, 2), .05); add(fx, cues['two'], thud(), .16); ding(cues['two'], 74, .15)
    add(fx, cues['post']+.42, noise(int(.16*SR), 1800, 8000)*np.hanning(int(.16*SR)), .11); add(fx, cues['post']+.62, thud(), .16); add(fx, cues['post']+.64, noise(int(.12*SR), 900, 3500)*env(int(.12*SR), .001, .03), .1)
    add(fx, cues['zero'], sweep(330, 180, .4, 2), .12); add(fx, cues['zero']+.2, thud(), .24)
    add(fx, cues['hall'], whoosh(.5, 250, 1800), .08)
    add(fx, at['milo']+.82, pad(45, 1.0), .05)
    k = np.hanning(int(.12*SR)); duck = 1-.55*np.convolve(talk, k/k.sum(), 'same'); out = voice+music*duck*.8+fx
    fade = int(.12*SR); out[:, -fade:] *= np.linspace(1, 0, fade); sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
