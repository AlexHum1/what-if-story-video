"""Sound for the winter crash demo: wind, wreck, fire, helicopter and a dark, slow score. All synthesised, laid under the untouched voice takes."""
import importlib.util
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('wizard_sound', here.parent/'wizard'/'sound.py'); W = importlib.util.module_from_spec(spec); spec.loader.exec_module(W)
SR, add, env, hz, noise, piano, thud, whoosh = (getattr(W, n) for n in 'SR add env hz noise piano thud whoosh'.split())

def ramp(n, a, b): x = np.arange(n)/SR; return np.clip(x/max(a, .001), 0, 1)*np.clip((n/SR-x)/max(b, .001), 0, 1)
def cello(note, L, a=1.2, b=1.4):  # detuned saws with the top rolled off, bowed slowly
    n = int(L*SR); t = np.arange(n)/SR; f = hz(note)
    x = sum(np.sin(2*np.pi*f*d*h*t+h*p+.02*h*np.sin(2*np.pi*4.7*t+p))/h**1.7 for h in range(1, 9) for d, p in ((.997, 0), (1, 1.3), (1.0035, 2.6)))/3
    return x*ramp(n, a, b)*(1+.12*np.sin(2*np.pi*.31*t+note))
def boom(L=2.6, f=34):
    n = int(L*SR); t = np.arange(n)/SR; return np.tanh(2.2*np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*18))/2))*np.exp(-t*2.1))+.4*noise(n, 40, 400)*np.exp(-t*5)
def room(bus, L, wet, lo=150, hi=4500):
    n = int(L*SR); out = bus.copy(); N = bus.shape[1]+n; F = 1 << int(np.ceil(np.log2(N)))
    for c in (0, 1):
        ir = noise(n, lo, hi)*np.exp(-np.arange(n)/SR*5/L); ir /= np.sqrt(np.sum(ir**2)); out[c] += wet*np.fft.irfft(np.fft.rfft(bus[c], F)*np.fft.rfft(ir, F), F)[:bus.shape[1]].astype(np.float32)
    return out

def soundtrack(path, q):
    at, end_, END, cut = q['at'], q['end'], q['END'], q['cuts']; N = int(END*SR); P = lambda n, k: at[n]+(end_[n]-at[n])*k
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32)
    for name, t in at.items():
        a, r = sf.read(here/'voice'/f'{name}.wav'); n = int(len(a)*SR/r); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); m = min(len(s), len(o)); o[:m] = s[:m]; a = np.fft.irfft(o, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        if name == 'c2': a = a*.82
        i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    M = lambda t, x, g, p=0: add(music, max(0, t), x, g, p)
    burst = lambda L, lo, hi, a=.004, d=.1: (lambda n: noise(n, lo, hi)*env(n, a, d))(int(L*SR))
    def wind(a, b, g, inside=False):  # two bands that swell on their own, one on each side, and a thin howl through the gaps
        n = int((b-a)*SR); x = np.arange(n)/SR+a
        for p, k in ((-.6, 0), (.6, 2.1)):
            lo, hi = (70, 380) if inside else (140, 1500)
            F(a, noise(n, lo, hi)*(.55+.3*np.sin(.9*x+k)+.15*np.sin(2.3*x+k*2))*ramp(n, .25, .35), g, p)
        f = (410 if inside else 520)*(1+.16*np.sin(.7*x)+.07*np.sin(1.9*x+1)); F(a, np.sin(2*np.pi*np.cumsum(f)/SR+1.5*noise(n, 2, 30))*(np.clip(np.sin(.8*x+.5), 0, 1)**2)*ramp(n, .4, .5), g*.13, .2)
    crunch = lambda t, g=.1, p=0: (F(t, burst(.16, 900, 5200, .012, .045), g, p), F(t+.07, burst(.12, 1500, 7000, .01, .03), g*.6, p))
    names = 'plane seats dive hit black wake pilot her night radio leg hold morning choc half hungry hear sky burn match fire over gone freeze go alone promise you walk title'.split(); C = dict(zip(names, cut)); assert len(names) == len(cut), len(cut)
    # the fall
    die, hit, black = 1.05, end_['a1']+.12-.55, C['black']
    n = int((die+.9)*SR); x = np.arange(n)/SR; f = 96*np.where(x < die, 1, np.maximum(.25, 1-1.1*(x-die))); ph = 2*np.pi*np.cumsum(f)/SR
    miss = np.where((x > die-.35) & (np.sin(2*np.pi*13*x) > .1), .25, 1); F(0, (sum(np.sin(ph*h)/h for h in range(1, 9))+.6*noise(n, 200, 1800))*miss*ramp(n, .15, .5), .15)
    for t in (die-.28, die-.12, die): F(t, burst(.3, 60, 1500, .001, .06), .42)
    F(die, boom(1.4, 50), .3); a = die-.1; n = int((black-a)*SR); x = np.arange(n)/SR; F(a, noise(n, 250, 3200)*(.2+.8*(x/x[-1])**2)*ramp(n, .3, .04), .3)
    f = 260*(2.3**(x/x[-1])); F(a+.3, np.sin(2*np.pi*np.cumsum(f)/SR)*(x/x[-1])*ramp(n, .8, .1), .035)
    t = np.pi*2/16*np.ceil(C['seats']*16/(2*np.pi))
    while t < hit-.05: n = int(.17*SR); y = np.arange(n)/SR; F(t, (np.sign(np.sin(2*np.pi*880*y))*.4+np.sin(2*np.pi*880*y))*ramp(n, .005, .02), .05, .25); t += np.pi*2/16
    F(hit, boom(3.2, 32), .95); F(hit, burst(1.5, 80, 3500, .002, .35), .6); F(hit+.04, burst(1.2, 1500, 8000, .02, .3), .22)
    r = np.random.default_rng(4)
    for i in range(16): F(hit+1.0*r.random()**1.4, sum(np.sin(2*np.pi*fr*np.arange(int(.35*SR))/SR+i)*np.exp(-np.arange(int(.35*SR))/SR*14) for fr in r.uniform(180, 2400, 4)), .075, r.uniform(-.7, .7))
    fx[:, int(black*SR):] *= np.exp(-np.arange(N-int(black*SR))/SR*9)  # everything stops with the picture
    n = int(4.2*SR); x = np.arange(n)/SR; F(black, np.sin(2*np.pi*3150*x)*ramp(n, .05, 3.6), .02); F(black+.2, boom(2, 28), .16)
    # air, place by place
    inside = [('wake', 'night', .075), ('radio', 'hear', .07), ('hear', 'sky', .06), ('freeze', 'go', .11), ('alone', 'you', .06)]
    for a, b, g in inside: wind(C[a]+(.3 if a == 'wake' else -.1), C[b]+.15, g, True)
    for a, b, g in [('night', 'radio', .15), ('sky', 'burn', .07), ('burn', 'match', .09), ('match', 'fire', .05), ('fire', 'gone', .08), ('gone', 'freeze', .12), ('go', 'alone', .10), ('you', 'title', .12)]: wind(C[a]-.1, C[b]+.15, g)
    F(C['title']-.1, noise(int((END-C['title'])*SR), 120, 900)*ramp(int((END-C['title'])*SR), .1, 1.9), .06)
    for t in (C['wake']+.7, C['pilot']+.5, C['hold']+.9, C['alone']+.6): n = int(1.1*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*np.cumsum(150+26*np.sin(2*np.pi*2.2*x)+18*noise(n, 3, 25))/SR)*np.sin(np.pi*x/1.1)**2*(1+.8*noise(n, 200, 1500)), .035, -.4)  # metal settling
    for i in range(3): F(C['radio']+.15+i*1.2*.42, burst(.05, 1500, 6000, .001, .01), .16)
    n = int(.8*SR); F(C['radio']+.45, noise(n, 900, 5000)*ramp(n, .01, .5)*(np.random.default_rng(2).random(n//600+1).repeat(600)[:n] > .35), .05)
    def breath(t, g=.05): F(t, burst(.55, 700, 3600, .14, .16), g); F(t+.75, burst(.7, 500, 2600, .2, .2), g*.8)
    breath(C['her']+.6); breath(C['hear']+.05, .04); breath(C['you']+.25, .05); [F(C['leg']+.35+.19*i, burst(.16, 900, 3800, .04, .04), .028) for i in range(6)]
    F(C['choc']+1.7, burst(.1, 900, 6000, .001, .018), .3); F(C['choc']+1.3, burst(.4, 3000, 9000, .1, .08), .05)
    # the helicopter: far, then right overhead, then gone
    a, b, top = C['hear']+.45, C['freeze']-.2, C['over']+.45*(C['gone']-C['over']); n = int((b-a)*SR); x = np.arange(n)/SR+a
    near = np.where(x < top, .10+.90*np.exp(-((x-top)/1.5)**2)+.16*(x-a)/(top-a), .05+1.05*np.exp(-((x-top)/1.15)**2)+.26*np.exp(-(x-top)/2.2)); beat = np.exp(-6*((x*11.5) % 1)); beat -= beat.mean()
    chop = (np.tanh(3*beat*np.sin(2*np.pi*62*x))+.9*beat*noise(n, 90, 900)+.16*noise(n, 700, 3500)*near)*near*ramp(n, .5, .8); pan = np.clip((top-x)/2.5, -.7, .7)
    i = int(a*SR); fx[0, i:i+n] += (chop*.34*(1-.5*pan)).astype(np.float32)[:N-i]; fx[1, i:i+n] += (chop*.34*(1+.5*pan)).astype(np.float32)[:N-i]
    [crunch(t, .13) for t in np.arange(C['burn']+.1, C['match']-.1, .31)]; [F(C['burn']+.45+.62*i, thud(), .22) for i in range(4)]
    F(C['match']+.18, burst(.5, 1800, 9000, .03, .1), .3); F(C['match']+.35, whoosh(.5, 300, 2500), .16); F(C['fire']-.05, whoosh(1.2, 90, 900), .5)
    n = int((C['gone']+1.2-C['fire'])*SR); F(C['fire'], noise(n, 90, 700)*ramp(n, .5, 1.2), .07); [F(t, burst(.04, 1200, 7000, .0005, .006), .1*r.random()+.03, r.uniform(-.5, .5)) for t in C['fire']+(C['gone']+.8-C['fire'])*r.random(70)]
    t = C['walk']+.25
    while t < C['title']-.2: crunch(t, .15*np.exp(-(t-C['walk'])*.28), -.1); t += np.pi/5
    # the score: D minor, mostly held notes
    def hold(a, b, notes, g, at_=1.2, out=1.4): [M(a, cello(m, b-a+out*.6, at_, out), g/np.sqrt(len(notes)), (-1)**i*.35) for i, m in enumerate(notes)]
    hold(0, black-.3, (26, 38, 39), .16, .6, .1); [M(t, thud(), .17+.05*i/9) for i, t in enumerate(np.arange(die+.35, hit, .3))]
    hold(at['a3']-.4, at['b1']-.6, (38, 45), .09, 2); [M(t, piano(m, 3.2), .10, .2) for t, m in ((P('a3', .72), 65), (P('a3', .72)+.75, 64), (P('a3', .72)+1.5, 57))]
    hold(C['night'], C['leg'], (26, 38, 44), .13, .5); M(C['night'], boom(3, 30), .3); M(C['radio']+.9, boom(2, 30), .16)
    mid = C['hold']; hold(C['leg'], mid, (34, 41, 50), .10); hold(mid-.3, C['choc']-.2, (31, 46, 50, 58), .11); [M(t, piano(m, 3), .085, .2) for t, m in zip(np.arange(mid+.1, C['choc']-.3, .72), (62, 65, 70, 69, 65, 62, 58, 60))]
    hold(C['choc']-.1, C['hungry']+.2, (29, 45, 53), .09); [M(t, piano(m, 3), .075, .2) for t, m in zip(np.arange(C['choc']+.3, C['hungry']-.2, .9), (69, 65, 72, 69, 65))]; hold(C['hungry'], C['hear']+.1, (33, 45, 49), .10)
    a, b = C['sky'], C['gone']+.35; hold(a, C['fire'], (26, 38, 45), .12, .4); step = .3; k = 0; t = a+.2  # hope, building
    while t < b-.1:
        q_ = (t-a)/(b-a); M(t, cello([38, 38, 45, 38, 41, 38, 45, 48][k % 8]+(12 if t > C['fire'] else 0), .34, .02, .12), .05+.10*q_, (-1)**k*.3); k % 4 == 0 and M(t, thud(), .12+.22*q_); t += step; k += 1
    hold(C['fire'], b, (34, 46, 53, 62), .17, .7, .9); hold(C['over']-.1, b, (36, 48, 55, 64, 72), .15, .8, .9)
    M(b, boom(3.4, 27), .34); hold(b+.7, C['freeze']+.3, (26, 37), .11, .8)
    hold(C['freeze'], C['go'], (26, 38, 41), .13); hold(C['go'], C['alone'], (34, 46, 53), .12); hold(C['alone'], C['promise'], (31, 43, 50, 58), .11, 1)
    t = C['freeze']+.4
    while t < C['promise']-.2: M(t, thud(), .17); M(t+.26, thud(), .10); t += 1.08  # a heartbeat
    hold(C['walk']-.5, C['title']+.5, (26, 38, 45, 53, 62), .17, 1.4, 1.8); [M(t, piano(m, 3.4), .10, .2) for t, m in zip((C['promise']+.1, end_['c2']+.15, end_['c2']+.95, C['walk']+.5, C['walk']+1.4, C['walk']+2.3, C['walk']+3.2, C['title']+.25), (65, 64, 57, 62, 65, 69, 64, 62))]; M(C['title'], boom(2.2, 29), .32)
    music = room(music, 2.6, .5); fx = room(fx, 1.1, .16)
    w = int(.16*SR); k = np.hanning(w//16); f = np.convolve(talk[::16], k/k.sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(f)] = 1-f
    out = voice+music*(.34+.66*duck)*.62+fx*(.26+.74*duck)*.8; fade = np.ones(N); n = int(.7*SR); fade[-n:] = np.linspace(1, 0, n)
    out *= fade; print('voice over the rest while speaking, dB:', round(20*np.log10(np.sqrt(np.mean(voice[:, talk > 0]**2))/np.sqrt(np.mean((out-voice*fade)[:, talk > 0]**2))), 1)); sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
