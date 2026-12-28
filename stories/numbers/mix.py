"""Voice, music and sound effects for the story. Everything but the voice is synthesised here."""
import json
from pathlib import Path
import numpy as np, soundfile as sf
SR = 48000
here = Path(__file__).parent
rng = np.random.default_rng(7)

def env(n, attack, decay):
    t = np.arange(n)/SR
    return np.minimum(1, t/attack)*np.exp(-t/decay)
def hz(note): return 440*2**((note-69)/12)
def noise(n, lo, hi):
    s = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1/SR)
    s *= np.exp(-.5*(np.log2(np.maximum(f, 1)/np.sqrt(lo*hi))/(.5*np.log2(hi/lo)))**2)
    x = np.fft.irfft(s, n); return x/np.abs(x).max()
def add(bus, t, x, gain=1., pan=0.):
    i = int(t*SR); x = x[:max(0, bus.shape[1]-i)]
    bus[0, i:i+len(x)] += x*gain*np.cos((pan+1)*np.pi/4)*1.414
    bus[1, i:i+len(x)] += x*gain*np.sin((pan+1)*np.pi/4)*1.414
def pluck(note, length=.5, bright=1.):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)
    return sum(a*bright**(h-1)*np.sin(2*np.pi*f*h*t)*np.exp(-t*(5+4*h)/length*.6) for h, a in [(1, 1), (2, .45), (3, .22), (4, .12), (5, .06)])*np.minimum(1, t/.003)*np.minimum(1, (length-t)/.02)
def piano(note, length=2.4):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)
    return sum(a*np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.1+.7*h)) for h, a in [(1, 1), (2, .5), (3, .2), (4, .1), (6, .04)])*np.minimum(1, t/.006)*np.minimum(1, (length-t)/.1)
def pad(note, length):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)
    x = sum(np.sin(2*np.pi*f*d*t+p)+.25*np.sin(4*np.pi*f*d*t) for d, p in [(.997, 0), (1, 1), (1.003, 2)])/3
    return x*np.minimum(1, t/.6)*np.minimum(1, (length-t)/.6)
def sweep(a, b, length, decay=1.):
    n = int(length*SR); t = np.arange(n)/n
    return np.sin(2*np.pi*np.cumsum(a*(b/a)**t)/SR)*np.minimum(1, t*60)*np.minimum(1, (1-t)*20)*np.exp(-t*decay)
def whoosh(length=.35, lo=500, hi=4000):
    n = int(length*SR); return noise(n, lo, hi)*np.sin(np.pi*np.linspace(0, 1, n))**2
def thud(): 
    n = int(.4*SR); t = np.arange(n)/SR
    return np.sin(2*np.pi*(48*t+14*(1-np.exp(-t*30))/3))*np.exp(-t*11)+.5*noise(n, 200, 2500)*np.exp(-t*30)

CHORDS = {'happy': [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67]],
          'warm': [[41, 57, 60, 64], [43, 59, 62, 67], [40, 55, 59, 64], [45, 57, 60, 64]],
          'tense': [[45, 57, 60, 64], [44, 56, 59, 64]]}
def bounce(bus, a, b, beat=.5, kind='happy', gain=1., drums=True):
    gain *= 1.35
    k = 0
    while a+k*beat/2 < b-.05:
        t = a+k*beat/2; ch = CHORDS[kind][(k//8) % len(CHORDS[kind])]
        if k % 4 == 0: add(bus, t, pluck(ch[0]-0, .55, .7), .20*gain)
        if k % 4 == 2: 
            for m in ch[1:]: add(bus, t, pluck(m, .2, .8), .055*gain, -.25)
        mel = [2, None, 3, 1, None, 2, 3, None, 3, 2, None, 1, 2, None, 1, None][k % 16]
        if mel: add(bus, t, pluck(ch[mel]+12, .36, 1.), .10*gain, .3)
        if drums:
            if k % 4 == 2: add(bus, t, noise(int(.08*SR), 1500, 7000)*env(int(.08*SR), .001, .018), .07*gain, .1)
            add(bus, t, noise(int(.05*SR), 6000, 14000)*env(int(.05*SR), .001, .01), (.03 if k % 2 else .018)*gain, -.4)
        k += 1
def soft(bus, a, b, beat=.75, kind='warm', gain=1.):
    k = 0
    while a+k*beat < b-.2:
        t = a+k*beat; ch = CHORDS[kind][(k//4) % 4]; note = [ch[1], ch[2], ch[3], ch[2]+12][k % 4]
        if k % 4 == 0: 
            add(bus, t, piano(ch[0], 3), .16*gain, -.2); L = min(beat*4+.6, b-t+.5)
            for m in ch[1:]: add(bus, t, pad(m, L), .03*gain, .1)
        add(bus, t, piano(note+12), .13*gain, .2); k += 1

def soundtrack(path, story, folder='voice'):
    q = story['cues']; end = q['end']; N = int(end*SR)
    voice, music, fx = np.zeros((2, N)), np.zeros((2, N)), np.zeros((2, N)); talk = np.zeros(N)
    for name, t in story['voice'].items():
        a, r = sf.read(here/folder/f'{name}.wav'); n = int(len(a)*SR/r)
        s = np.fft.rfft(a); out = np.zeros(n//2+1, complex); out[:len(s)] = s[:len(out)]; a = np.fft.irfft(out, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02]**2)); i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    # Music follows the story: playful, silent, tender, warm, sneaky, ending.
    bounce(music, .0, q['shout']-.7)
    bounce(music, q['shout']-.7, q['n48']-.2, .42, 'tense', .9)
    bounce(music, q['right'], q['silence'], .42, 'happy', 1.1)
    soft(music, q['resume'], q['pink'], .8, 'warm', .8)
    soft(music, q['pink'], q['envelope']-.1, .62, 'warm', 1.35)
    soft(music, q['envelope'], q['n49'], .62, 'warm', .9)
    bounce(music, q['n49'], q['still'], .5, 'happy', 1.)
    bounce(music, q['still'], q['slip'], .5, 'tense', .75, False)
    bounce(music, q['crash']+.7, end-1.2, .46, 'happy', 1.05)
    for i, m in enumerate([48, 60, 64, 67, 72]): add(music, end-1.15+i*.035, piano(m, 1.1), .16)
    # Effects sit on visible events.
    def ding(t, base=76, g=.12, pan=0): add(fx, t, pluck(base, .5), g, pan); add(fx, t+.06, pluck(base+7, .7), g, pan)
    def tick(t, g=.16): add(fx, t, noise(int(.05*SR), 1200, 6000)*env(int(.05*SR), .0005, .008), g); add(fx, t+.05, pluck(84, .5), g*.8); add(fx, t+.12, pluck(91, .9), g*.7)
    add(fx, .0, noise(int(1.9*SR), 150, 900)*np.minimum(1, np.linspace(6, 0, int(1.9*SR))), .10)
    for i, o in enumerate([.1, .22, .34, .5]): ding(q['numbers']-.12+o, [72, 76, 79, 64][i], .10, [-.5, -.2, .3, .6][i])
    ding(q['baker'], 74, .15); add(fx, q['mail'], sweep(330, 180, .4, 2), .14); add(fx, q['n47'], thud(), .28); ding(q['n47'], 69, .15)
    for i in range(15): add(fx, q['write']+.05+i*.075, noise(int(.06*SR), 2500, 8000)*np.hanning(int(.06*SR)), .05*(1 if i % 7 else 0))
    for t in (1.0, 1.25): add(fx, q['write']+t+.08, noise(int(.2*SR), 1800, 6000)*np.hanning(int(.2*SR)), .10)
    add(fx, q['shout']-.2, whoosh(), .22); add(fx, q['shout']-.05, thud(), .4)
    add(fx, q['n48']-.75, sweep(110, 220, .7, 0), .05)
    for i in range(5): add(fx, q['n48']-.02+i*.06, noise(int(.03*SR), 1500, 5000)*env(int(.03*SR), .0005, .006), .15)
    tick(q['n48']+.32, .26)
    for i, m in enumerate([72, 76, 79, 84]): add(fx, q['right']-.1+i*.07, pluck(m, .6), .15)
    add(fx, q['silence']-.12, sweep(620, 70, .32, .5), .14)
    add(fx, q['gran']-1.0, whoosh(1.0, 200, 1500), .10); add(fx, q['gran']-.05, thud(), .35); ding(q['gran'], 67, .13)
    add(fx, q['shock'], sweep(300, 900, .22, 1), .10); tick(q['up']+.32, .17)
    for i, m in enumerate([65, 69, 72, 76, 79, 84, 88]): add(fx, q['pink']+i*.06, piano(m, 2), .10, -.4+i*.13)
    for i in range(4): add(fx, q['pink']+.9+i*.35, pluck(88+i*2, .5), .06, .3)
    add(fx, q['memory']-.18, whoosh(.45, 600, 5000), .14)
    for i in range(9): add(fx, q['paper']+rng.uniform(-.05, .75), noise(int(.07*SR), 2000, 9000)*env(int(.07*SR), .002, .02), .09)
    add(fx, q['card']-.1, whoosh(.3, 1500, 8000), .14)
    for i in range(3): add(fx, q['card']+.35+i*.3, noise(int(.18*SR), 2000, 7000)*np.hanning(int(.18*SR)), .10)
    tick(q['n49']+.3, .2); add(fx, q['five'], noise(int(.12*SR), 700, 4500)*env(int(.12*SR), .0005, .02), .5); ding(q['five']+.05, 79, .10)
    i, t = 0, q['still']+.1
    while t < q['slip']-.75: add(fx, t, noise(int(.06*SR), 200, 1200)*env(int(.06*SR), .001, .015), .16, -.3+i*.1); t += .349; i += 1
    add(fx, q['slip']-.03, thud(), .3); add(fx, q['slip'], sweep(300, 1500, .55, .3), .13); add(fx, q['slip']+.55, sweep(1500, 190, .8, .2), .13)
    add(fx, q['slip'], whoosh(1.2, 500, 5000), .14)
    n = 0
    for u in np.arange(.15, 1.33, .02):
        m = int((u*1.02)**3*62)+1
        if m != n and (m < 14 or m % 3 == 0): add(fx, q['slip']+u, pluck(70+min(26, m//2), .12), .07, .2)
        n = m
    add(fx, q['crash'], thud(), .9); add(fx, q['crash']+.02, noise(int(.5*SR), 300, 4000)*env(int(.5*SR), .001, .09), .4)
    for i in range(3): add(fx, q['crash']+.22+i*.13, noise(int(.1*SR), 400, 2500)*env(int(.1*SR), .001, .02), .12, .3)
    for i in range(10): add(fx, q['crash']+.45+i*.14, pluck([91, 95, 98][i % 3], .3), .035, np.sin(i))
    t = q['crash']+.3
    while t < end-1.5: add(fx, t, pluck(82, .06), .022, .2); t += .09
    # Small shared room, then lower the music while someone speaks.
    ir = rng.standard_normal((2, int(.9*SR)))*np.exp(-np.arange(int(.9*SR))/SR*7); ir /= np.sqrt((ir**2).sum(1, keepdims=True))
    size = 1 << int(np.ceil(np.log2(N+ir.shape[1])))
    wet = lambda x: np.fft.irfft(np.fft.rfft(x, size)*np.fft.rfft(ir, size), size)[:, :N]
    k = int(.16*SR); smooth = np.cumsum(np.pad(talk, (k, 0))); smooth = (smooth[k:]-smooth[:-k])/k
    music = (music+.22*wet(music))*(1-.55*smooth); fx = fx+.15*wet(fx)
    out = voice+music*.75+fx*.8; out[:, -int(.35*SR):] *= np.linspace(1, 0, int(.35*SR))
    out = np.tanh(out*1.1); sf.write(path, (out/np.abs(out).max()*.9).T, SR)
    return {'voice': voice, 'music': music*.75, 'fx': fx*.8}
