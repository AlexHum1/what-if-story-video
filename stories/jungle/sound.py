"""Sound for the jungle film: wind, airliner, storm, jungle at night and a slow, tense score. All synthesised, laid under the untouched voice takes.
Usage: python sound.py INFO.json OUT.wav (render.mjs calls it). Shots are looked up by the names in shots.js."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('crash_sound', here.parent/'winter-crash'/'sound.py'); K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K)
SR, add, env, hz, noise, piano, thud, whoosh, ramp, cello, boom, room = (getattr(K, n) for n in 'SR add env hz noise piano thud whoosh ramp cello boom room'.split())

def growl(L=1.0, f=62, r=np.random.default_rng(2)):  # a big cat: a rough low buzz with breath in it
    n = int(L*SR); x = np.arange(n)/SR; ph = 2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*x/L))+4*noise(n, 1, 20))/SR
    return np.tanh(1.8*sum(np.sin(ph*h+h)/h**.7 for h in range(1, 12))/3*(1+.6*np.sin(2*np.pi*23*x))+.5*noise(n, 200, 1600))*np.sin(np.pi*x/L)**.7
def hiss(L=.7): n = int(L*SR); return noise(n, 2500, 9000)*env(n, .08, L*.45)
def bird(kind, r):  # short whistled phrases
    f0, f1, L, k = [(2100, 2900, .16, 3), (3400, 2500, .1, 4), (1300, 1700, .32, 2), (900, 760, .5, 1)][kind]; out = []
    for i in range(k): n = int(L*SR); x = np.arange(n)/n; out += [np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*x+60*np.sin(40*x))/SR)*np.sin(np.pi*x)**1.5, np.zeros(int(.07*SR))]
    return np.concatenate(out)

def soundtrack(path, q):
    at, end_, END, C = q['at'], q['end'], q['FIN'], {n: t for n, t in q['names']}; N = int(END*SR); P = lambda n, k: at[n]+(end_[n]-at[n])*k
    after = {a: b for (a, _), (b, _) in zip(q['names'], q['names'][1:])}; X = lambda n: C[after[n]] if n in after else END
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32); r = np.random.default_rng(4)
    for name, t in at.items():
        f = here/'voice'/f'{name}.wav'
        if not f.exists() or end_[name] > END: continue
        a, sr = sf.read(f); n = int(len(a)*SR/sr); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); m = min(len(s), len(o)); o[:m] = s[:m]; a = np.fft.irfft(o, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    M = lambda t, x, g, p=0: add(music, max(0, t), x, g, p)
    burst = lambda L, lo, hi, a=.004, d=.1: (lambda n: noise(n, lo, hi)*env(n, a, d))(int(L*SR))
    def bed(a, b, lo, hi, g, i=.06, o=.08, sway=.25):
        n = int((b-a)*SR); x = np.arange(n)/SR+a
        for p, k in ((-.6, 0), (.6, 2.1)): F(a, noise(n, lo, hi)*(1-sway+sway*np.sin(1.1*x+k))*ramp(n, i, o), g, p)
    def props(a, b, g, i=.1, o=.1, inside=0, f=68):  # four propellers slightly out of step
        n = int((b-a)*SR); x = np.arange(n)/SR+a; y = sum(np.sin(2*np.pi*f*d*h*x+h)/h**(1.5 if inside else 1.05) for d in (1, 1.006, .995) for h in range(1, 4 if inside else 8))/3
        F(a, y*ramp(n, i, o), g); bed(a, b, 60, 420 if inside else 1400, g*.8, i, o, .12)
    def fallwind(a, b, g, i=.1, o=.05, rise=0):  # a body dropping through air
        n = int((b-a)*SR); x = np.arange(n)/SR; k = 1+rise*x/x[-1]
        for p, w in ((-.7, 0), (.7, 1.7)): F(a, (noise(n, 180, 2600)*(.8+.2*np.sin(5.1*x+w))+.7*noise(n, 40, 200))*k*ramp(n, i, o), g, p)
        fr = 420*(1+.12*np.sin(2.3*x)+.25*rise*x/x[-1]); F(a, np.sin(2*np.pi*np.cumsum(fr)/SR+noise(n, 2, 25))*ramp(n, .3, .1)*k, g*.12, .2)
    def thunder(t, g=.5, L=3.2): n = int(L*SR); x = np.arange(n)/SR; F(t, noise(n, 28, 190)*np.exp(-x*1.3)*(1+.7*np.sin(2*np.pi*3.1*x+t)), g, r.uniform(-.5, .5)); F(t, noise(n, 200, 2200)*np.exp(-x*7), g*.35)
    def insects(a, b, g): n = int((b-a)*SR); x = np.arange(n)/SR; [F(a, np.sin(2*np.pi*f*x)*np.clip(np.sin(2*np.pi*m*x+f), 0, 1)**2*ramp(n, .05, .05), g, p) for f, m, p in ((4300, 17, -.6), (5100, 23, .6), (3700, 9, .1))]
    def rattle(a, b, g):
        t = a
        while t < b: F(t, burst(.07, 500, 5200, .001, .016), g*r.uniform(.4, 1), r.uniform(-.7, .7)); t += r.uniform(.04, .14)
    # the opening
    fallwind(0, C['green']+.1, .2, .5, .2); [thunder(t, .5) for t in (1.0, 2.75, 4.5)]
    fallwind(C['green'], C['eyes'], .2, .15, .04, .6); F(C['green']-.1, whoosh(1.0, 200, 5000), .4); a, b = C['eyes'], C['leaves']
    fx[:, int(a*SR):] *= .0; bed(a, b, 60, 500, .05); insects(a, b, .012); F(a+.05, growl(1.0), .36, -.1); F(a, boom(1.6, 36), .55)
    F(C['snake'], boom(1.4, 32), .5); F(C['snake']+.02, hiss(.75), .26, -.3); bed(C['snake'], C['jaws'], 300, 2600, .05)
    j = C['jaws']; F(j, boom(2.2, 30), .85); F(j, burst(1.2, 250, 6500, .004, .28), .55); F(j+.05, growl(.9, 48), .4); F(j+.62, burst(.12, 200, 3800, .001, .03), .5); [F(j+.2+.1*i, burst(.15, 900, 5000, .005, .04), .1, r.uniform(-.7, .7)) for i in range(9)]
    L = end_['h4']+.1; fallwind(C['leaves'], L+.2, .2, .05, .05, 1.2); F(C['leaves'], whoosh(1.0, 200, 5000), .35)
    t = C['leaves']+.8
    while t < L: F(t, burst(.12, 700, 6500, .002, .035), .1+.25*(t-C['leaves'])/(L-C['leaves']), r.uniform(-.8, .8)); t += r.uniform(.05, .22)
    k = int((L+.18)*SR); fx[:, k:] = 0; F(L+.12, boom(3.2, 29), .9); F(C['title']+.75, boom(2.4, 34), .35)
    # the flight
    props(C['liner']-.1, C['over'], .10, .8); props(C['over'], C['row'], .07); props(C['row'], C['bird'], .055, .1, .1, 1); props(C['lived'], C['water'], .05, .1, .1, 1); props(C['bird'], C['lived'], .018)
    bed(C['bird'], C['lived'], 200, 1800, .045); [F(C['bird']+t_, burst(.12, 250, 1500, .02, .035), .12, .2) for t_ in np.arange(.1, 2.3, .23)]; [F(C['bird']+t_, np.sign(np.sin(2*np.pi*760*np.arange(int(.28*SR))/SR+6*np.sin(2*np.pi*34*np.arange(int(.28*SR))/SR)))*np.sin(np.pi*np.arange(int(.28*SR))/int(.28*SR))*.5+burst(.28, 900, 3800, .03, .08), .055, p) for t_, p in ((.35, -.3), (1.2, .4), (1.55, .3))]
    bed(C['water'], C['wall'], 400, 5200, .055, .4, .3, .35); bed(C['water'], C['wall'], 80, 500, .04, .4, .3)
    t = C['water']+.3
    while t < C['wall']-.6: b_ = bird(int(r.integers(0, 4)), r); F(t, b_, .025, r.uniform(-.8, .8)); t += r.uniform(.35, .9)
    # the storm
    props(C['wall'], C['shake'], .06, .3); [thunder(C['wall']+t_, .5) for t_ in (.15, 1.3)]; bed(C['wall'], C['apart'], 50, 420, .11, .5)
    props(C['shake'], C['maria'], .11, .05, .05, 1, 66); rattle(C['shake'], C['maria'], .17); props(C['maria'], C['bolt'], .08, .05, .05, 1, 66); rattle(C['maria'], C['bolt'], .05)
    [thunder(t_, .45) for t_ in (C['shake']+.6, C['presents']+1.3, C['maria']+1.7)]; [F(C['presents']+t_, burst(.2, 70, 1300, .001, .045), .42, p) for t_, p in ((.7, -.3), (.9, .3), (1.1, -.4), (1.3, .4), (1.45, -.2), (1.7, .3), (1.9, -.3), (2.1, .2))]
    props(C['bolt'], C['quiet'], .10, .05, .02); bed(C['bolt'], C['quiet'], 500, 6500, .07); h = P('a8', .3); F(h, burst(.5, 300, 9500, .0005, .07), .95); F(h, boom(3, 34), .95); thunder(h+.04, .9)
    # everything stops; only a thin ringing
    k0, k1 = int(C['quiet']*SR), int((C['apart']+.2)*SR); fx[:, k0:] = 0; n = int((C['apart']-C['quiet']+.28)*SR); x = np.arange(n)/SR; F(C['quiet'], np.sin(2*np.pi*3150*x)*ramp(n, .25, .05), .022); F(C['quiet'], boom(1.6, 26), .3)
    [F(C['quiet']+t_, thud(), .34) for t_ in (.55, .8, 1.65, 1.9)]
    c = C['apart']+.28; F(c, boom(3.4, 28), 1.0); F(c, burst(1.6, 70, 4200, .001, .4), .85); F(c+.05, burst(1.2, 1500, 9000, .01, .3), .3)
    for i in range(22): n = int(.5*SR); F(c+1.5*r.random()**1.4, sum(np.sin(2*np.pi*fr*np.arange(n)/SR+i)*np.exp(-np.arange(n)/SR*11) for fr in r.uniform(140, 2300, 4)), .075, r.uniform(-.7, .7))
    n = int(1.1*SR); x = np.arange(n)/SR; F(c+.05, np.tanh(2*np.sin(2*np.pi*np.cumsum(520-260*x+60*np.sin(2*np.pi*9*x))/SR))*ramp(n, .05, .6), .06, .3)  # metal tearing
    E = end_['a12']+.1; fallwind(c+.3, C['branches'], .22, .6, .05, .5); fallwind(C['branches'], E, .14, .02, .03); [F(t_, whoosh(.45, 200, 2600), .16, (-1)**i*.6) for i, t_ in enumerate(np.arange(C['spin'], C['above'], .31))]; thunder(C['alone']+.8, .4); thunder(C['above']+.5, .3)
    t = C['branches']
    while t < E-.05: F(t, burst(.28, 90, 4200, .001, .05), .6, r.uniform(-.6, .6)); F(t+.02, burst(.35, 1200, 8000, .01, .09), .3, r.uniform(-.8, .8)); t += r.uniform(.16, .34)
    k = int((E+.02)*SR); fx[:, k:] = 0; F(E, boom(2.4, 30), .8); F(E+.8, np.sin(2*np.pi*2100*np.arange(int(.05*SR))/SR)*np.hanning(int(.05*SR)), .03); F(E+1.55, np.sin(2*np.pi*1900*np.arange(int(.05*SR))/SR)*np.hanning(int(.05*SR)), .03)  # water dripping
    # the score, D minor
    def hold(a, b, notes, g, at_=1.2, out=1.4): [M(a, cello(m, b-a+out*.6, at_, out), g/np.sqrt(len(notes)), (-1)**i*.35) for i, m in enumerate(notes)]
    def pulse(a, b, step, note, g, rise=1.):
        t, k = a, 0
        while t < b-.1: M(t, cello(note[k % len(note)], min(step*.95, .5), .015, .16), g*(1+(rise-1)*(t-a)/(b-a)), (-1)**k*.3); k += 1; t += step
    hold(.1, C['green'], (26, 38, 45), .15, 1.5, .4); pulse(C['fallface'], C['eyes'], .3, (38, 38, 41, 38, 45, 38, 41, 44), .07, 1.8); hold(C['green'], C['eyes'], (34, 46, 53, 62), .12, .6, .1); hold(C['eyes'], C['leaves'], (26, 27, 38), .16, .1, .2); hold(C['leaves'], L, (38, 45, 51, 57), .13, 1.2, .05); pulse(C['leaves'], L, .24, (38, 38, 45, 44), .08, 2.2)
    hold(C['title']+.1, C['title']+1.8, (26, 38), .10, .2, 1.5)
    hold(C['liner'], C['row'], (38, 50, 57, 65), .09); tune = (69, 65, 62, 65, 70, 69, 65, 64, 62, 65, 69, 72, 70, 69, 65, 62); [M(t, piano(m, 2.8), .075, .2) for t, m in zip(np.arange(C['liner']+.6, C['wall']-1.2, .92), tune*3)]
    hold(C['row'], C['look'], (34, 46, 53, 62), .08); hold(C['look'], C['water'], (31, 43, 50, 58), .08); hold(C['water'], C['wall'], (33, 45, 52, 61), .08)
    hold(C['wall'], C['shake'], (26, 38, 44), .13, .8); pulse(C['shake'], h, .32, (38, 38, 41, 38, 45, 38, 41, 44), .08, 2.); hold(C['shake'], h, (26, 38, 50, 53), .11, 1.5, .1)
    hold(c+.1, E, (26, 38, 45, 53), .15, .1, .1); pulse(c+.3, E, .24, (38, 38, 45, 38, 41, 38, 45, 48), .08, 1.8); hold(C['spin'], E, (62, 65, 69), .10, 1.5, .05)
    music = room(music, 2.6, .5); fx = room(fx, .8, .12); w = int(.16*SR); k = np.hanning(w//16); f = np.convolve(talk[::16], k/k.sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(f)] = 1-f
    out = voice+music*(.42+.58*duck)*.62+fx*(.24+.76*duck)*.8; fade = np.ones(N); n = int(.6*SR); fade[-n:] = np.linspace(1, 0, n); out *= fade; big = np.abs(out) > .7; out[big] = np.sign(out[big])*(.7+.25*np.tanh((np.abs(out[big])-.7)/.25)); on = talk > 0
    print('voice over the rest while speaking, dB:', round(20*np.log10(np.sqrt(np.mean(voice[:, on]**2))/np.sqrt(np.mean((out-voice*fade)[:, on]**2))), 1), 'peak', round(float(np.abs(out).max()), 2))
    for a, b in zip(q['names'], q['names'][1:]+[['', END]]): i, j = int(a[1]*SR), int(b[1]*SR); print(a[0], round(20*np.log10(np.sqrt(np.mean((out-voice*fade)[:, i:j]**2))+1e-6), 1), end='  ')
    sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
if __name__ == '__main__': soundtrack(sys.argv[2], json.loads(Path(sys.argv[1]).read_text()))
