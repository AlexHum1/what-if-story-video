"""Sound for the time loop demo: chess clacks, the alarm, tape rewinds, the table and a score that changes with every loop. All synthesised, laid under the untouched voice takes."""
import importlib.util
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('wizard_sound', here.parent/'wizard'/'sound.py'); W = importlib.util.module_from_spec(spec); spec.loader.exec_module(W)
SR, add, env, hz, noise, piano, pluck, pad, thud, whoosh, sweep, bell, bass, tick, band, strings = (getattr(W, n) for n in 'SR add env hz noise piano pluck pad thud whoosh sweep bell bass tick band strings'.split())
NAMES = 'slam him gape alarm wake day cafe same rule run back wall smug plan knight knows ohno rage flip rebuild memory g0 g1 g2 g3 g4 years good see mate reach slip under marks yours him2 hover two title'.split()

def ramp(n, a, b): x = np.arange(n)/SR; return np.clip(x/max(a, .001), 0, 1)*np.clip((n/SR-x)/max(b, .001), 0, 1)
def clack(p=1.):  # a wooden piece set down on a wooden board
    n = int(.14*SR); t = np.arange(n)/SR
    return (sum(g*np.sin(2*np.pi*f*p*t)*np.exp(-t*d) for f, g, d in ((720, 1, 60), (1510, .6, 85), (2630, .35, 120)))+.7*noise(n, 1200, 7000)*np.exp(-t*260))*np.minimum(1, t/.0006)
def boom(L=2.2, f=36): n = int(L*SR); t = np.arange(n)/SR; return np.tanh(2*np.sin(2*np.pi*(f*t+2.5*(1-np.exp(-t*18))))*np.exp(-t*2.3))
def room(bus, L, wet):
    n = int(L*SR); out = bus.copy(); F = 1 << int(np.ceil(np.log2(bus.shape[1]+n)))
    for c in (0, 1): ir = noise(n, 200, 5000)*np.exp(-np.arange(n)/SR*5/L); ir /= np.sqrt(np.sum(ir**2)); out[c] += wet*np.fft.irfft(np.fft.rfft(bus[c], F)*np.fft.rfft(ir, F), F)[:bus.shape[1]].astype(np.float32)
    return out

def soundtrack(path, q):
    at, end_, END, cut = q['at'], q['end'], q['END'], q['cuts']; N = int(END*SR); assert len(NAMES) == len(cut), len(cut); C = dict(zip(NAMES, cut)); D = dict(zip(NAMES, np.diff(cut+[END])))
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32)
    for name, t in at.items():
        a, r = sf.read(here/'voice'/f'{name}.wav'); n = int(len(a)*SR/r); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); m = min(len(s), len(o)); o[:m] = s[:m]; a = np.fft.irfft(o, n)*SR/r
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    M = lambda t, x, g, p=0: add(music, max(0, t), x, g, p)
    burst = lambda L, lo, hi, a=.004, d=.1: (lambda n: noise(n, lo, hi)*env(n, a, d))(int(L*SR))
    r = np.random.default_rng(3)
    def rew(t):  # tape rewind
        n = int(.42*SR); x = np.arange(n)/SR; f = 500+2600*(x/x[-1])**1.5+300*np.sin(2*np.pi*31*x); F(t-.12, np.sin(2*np.pi*np.cumsum(f)/SR)*ramp(n, .02, .06), .07); F(t-.12, noise(n, 1500, 8000)*(.5+.5*np.sign(np.sin(2*np.pi*26*x)))*ramp(n, .02, .08), .12)
    def beeps(t, k, g=.07):
        for i in range(k):
            n = int(.07*SR); y = np.arange(n)/SR; F(t+i*.12+.16*(i//4), (np.sin(2*np.pi*1980*y)+.4*np.sign(np.sin(2*np.pi*1980*y)))*ramp(n, .003, .01), g)
    def cafe(a, b, g=.02): n = int((b-a)*SR); x = np.arange(n)/SR; F(a, noise(n, 200, 1300)*(.6+.4*np.sin(2*np.pi*2.7*x)*np.sin(2*np.pi*.6*x))*ramp(n, .15, .15), g); [F(t, bell(96+int(r.integers(0, 6)), .25), .012, r.uniform(-.8, .8)) for t in a+(b-a)*r.random(int((b-a)*1.2))]
    for a, b in (('him', 'alarm'), ('cafe', 'wall'), ('smug', 'knows'), ('rage', 'flip'), ('rebuild', 'years'), ('good', 'see')): cafe(C[a], C[b])
    # hook
    F(0, whoosh(.36, 300, 3000), .25); F(.34, clack(.8), .5); F(.34, boom(2.4, 38), .75); F(.34, thud(), .5); [F(.40+.05*i, clack(1.1+.4*r.random()), .10, r.uniform(-.6, .6)) for i in range(7)]; F(.95, clack(1.3), .14, .5)
    F(C['gape'], whoosh(.3, 500, 4000), .22); F(C['gape']+.1, boom(1.2, 46), .4)
    for k in ('alarm', 'run', 'wall', 'rage', 'g0'): rew(C[k])
    beeps(C['alarm']+.25, int(max(4, (D['alarm']-.2)/.17))); F(C['wake']+.1, whoosh(.35, 200, 1800), .3); F(C['wake']+.42, burst(.25, 300, 2500, .01, .06), .12)
    beeps(C['day'], 3, .06); [F(C[k]-.05, whoosh(.24, 500, 4500), .2, p) for k, p in (('cafe', -.3), ('same', .3))]; F(C['same']+.35, bell(88, .8), .05)
    F(C['rule']+D['rule']*.62, bell(74, 2), .10); F(C['rule']+D['rule']*.62, boom(2, 34), .25)
    # loop 2
    [F(t, burst(.08, 200, 2400, .001, .02), .20, -.2) for t in np.arange(C['run']+.15, C['back'], .21)]; F(C['back']-.02, thud(), .4); F(C['back'], burst(.3, 200, 2500, .002, .06), .2); F(C['back']+.02, bell(91, .9), .08); F(C['back']+.12, bell(95, .9), .07); [F(C['back']+.12+.15*i, burst(.08, 200, 2400, .001, .02), .16) for i in range(2)]; F(C['back']+.42, sweep(900, 420, .22, 1), .05)
    # loop 40
    F(C['wall']+.35, bell(79, 1.2), .06); F(C['plan']+.05, whoosh(.3, 700, 5000), .16); F(C['knight']+.75, clack(.95), .42); F(C['knight']+.76, bell(68, 1.5), .10); F(C['knight']+.76, bell(74, 1.5), .10); F(C['knows']+.1, boom(3, 30), .35); F(C['ohno'], boom(2, 28), .4)
    # loop 300
    n = int(D['rage']*SR); F(C['rage'], noise(n, 60, 260)*(np.arange(n)/n)**1.4, .28); [F(t, clack(1.2+.3*r.random()), .05, r.uniform(-.5, .5)) for t in C['rage']+D['rage']*r.random(16)**.5]
    f = C['flip']; F(f, boom(2.2, 34), .7); F(f, burst(.7, 100, 2600, .002, .16), .5); F(f+.02, whoosh(.9, 150, 1600), .35); [F(f+.55+1.1*r.random()**.8, clack(.9+.7*r.random()), .17*r.random()+.05, r.uniform(-.8, .8)) for _ in range(30)]
    d = D['rebuild']; [F(C['rebuild']+.12+.3+i*(d-.35)/32*.92, clack(.9+.012*i), .16+.10*(i == 31), r.uniform(-.4, .4)) for i in range(32)]
    # ten years
    [(F(C[f'g{i}'], tick(), .2), F(C[f'g{i}'], clack(.8+.12*i), .32)) for i in range(5)]; n = int((C['years']-C['g0'])*SR); [F(t, tick(4000, 9000, .006), .05) for t in np.arange(C['g0'], C['years'], .045)]; beeps(C['years']+.15, 3, .035)
    F(C['good']+.47, clack(.9), .5); F(C['good']+.47, boom(1.2, 44), .35)
    # the find
    F(C['see'], boom(3, 28), .4); F(C['see']+.75, sweep(300, 1500, .5, .4), .05); F(C['mate']+.1, whoosh(.4, 600, 5000), .14); F(C['mate']+.45, bell(81, 2.2), .13); F(C['mate']+.45, bell(88, 2.2), .07)
    F(C['slip'], whoosh(.3, 400, 2500), .10); [F(C['slip']+k, clack(p), g) for k, p, g in ((.32, .85, .5), (.44, 1., .3), (.53, 1.1, .2))]
    k = C['under']-.05; [F(k+t, clack(p), g) for t, p, g in ((0, .6, .55), (.16, .7, .35), (.27, .8, .22), (.35, .85, .14))]; n = int(.8*SR); x = np.arange(n)/SR; F(k+.4, noise(n, 300, 1800)*(.5+.5*np.sin(2*np.pi*9*x))*np.exp(-x*4), .08)
    [F(C['marks']+.1+i*.17, burst(.13, 1800, 7000, .03, .04), .07+.02*(i % 5 == 4), r.uniform(-.5, .5)) for i in range(int(D['marks']/.17))]; F(C['marks'], boom(3, 27), .45); F(C['yours']+.45, boom(2.6, 25), .45)
    [F(C['hover']+i*.13, clack(1.8), .02) for i in range(int(D['hover']/.13))]
    [F(t, tick(2500, 6000, .008), .09, .4*(-1)**i) for i, t in enumerate(np.arange(C['see'], C['title']-.1, .5))]  # the café clock
    F(C['title'], boom(2.8, 34), .42); F(C['title'], clack(.75), .5); beeps(C['title']+D['title']-1.15, 4, .05)
    # score
    band(music, .75, C['alarm']-.15, 'sneak', 1.0, 4); band(music, C['cafe'], C['rule']+D['rule']-.25, 'sneak', 1.15, 9)
    band(music, C['run'], C['back']+.35, 'fight', 1.1, 5); band(music, C['back']+1., C['wall']-.1, 'sneak', .9, 6); band(music, C['wall']+.1, C['knight']+.65, 'play', 1.0, 7)
    def dark(a, b, notes, g=.10): [M(a, pad(m, max(.8, b-a+.5)), g, (-1)**i*.35) for i, m in enumerate(notes)]
    dark(C['knows'], C['rage']-.2, (33, 45, 51)); M(C['knows']+1.0, piano(63, 2.5), .13); M(C['knows']+1.35, piano(69, 2.5), .11)
    band(music, C['rage']+.05, f-.05, 'fight', 1.0, 8); band(music, C['rebuild'], C['g0']-.15, 'sneak', 1.1, 12); band(music, C['g0'], C['years'], 'win', 1.05, 3); dark(C['years'], C['good'], (45, 57, 60), .06); band(music, C['good'], C['see']-.05, 'win', 1.1, 5)
    dark(C['see'], C['mate']+.3, (33, 45, 52)); dark(C['mate'], C['slip'], (41, 48, 57, 64), .08); dark(C['under']-.2, C['marks']+.2, (32, 44, 51)); dark(C['marks'], C['yours']+.4, (33, 45, 51, 56), .10); dark(C['yours'], C['him2'], (32, 39, 50), .11)
    dark(C['him2'], C['hover'], (41, 53, 60)); dark(C['hover'], C['two'], (40, 52, 59)); dark(C['two'], C['title'], (45, 52, 60)); [M(C['him2']+.3+i*.72, piano(m, 2.8), .12, .15) for i, m in enumerate((72, 71, 67, 69, 64, 72, 71, 76)) if C['him2']+.3+i*.72 < C['title']-.2]
    t = C['see']+.3
    while t < C['him2']-.3: M(t, thud(), .24); M(t+.24, thud(), .15); t += 1.0
    dark(C['title'], END, (33, 45, 52, 57), .09)
    music = room(music, 1.6, .22); fx = room(fx, .7, .12)
    w = int(.16*SR); k = np.hanning(w//16); g = np.convolve(talk[::16], k/k.sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(g)] = 1-g
    out = voice+music*(.32+.68*duck)*.68+fx*(.30+.70*duck)*.72; fade = np.ones(N); n = int(.4*SR); fade[-n:] = np.linspace(1, 0, n); out *= fade
    print('voice over the rest while speaking, dB:', round(20*np.log10(np.sqrt(np.mean(voice[:, talk > 0]**2))/np.sqrt(np.mean((out-voice*fade)[:, talk > 0]**2))), 1)); sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
