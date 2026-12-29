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
    # ---------- the jungle. A living bed runs under every daytime shot and is cut dead where the birds stop.
    def near(a, b):  # first and last shot, inclusive
        return C[a], X(b)
    def birds(a, b, g, every=.8):
        t = a+.2
        while t < b-.5: F(t, bird(int(r.integers(0, 4)), r), g*r.uniform(.5, 1), r.uniform(-.8, .8)); t += every*r.uniform(.4, 1.6)
    def day(a, b, g=1., wet=0):
        insects(a, b, .0045*g); bed(a, b, 300, 3000, .02*g, .3, .3); birds(a, b, .03*g); wet and stream(a, b, .035*wet)
    def night(a, b, g=1.):
        insects(a, b, .012*g); bed(a, b, 80, 700, .02*g, .3, .3); t = a+.4
        while t < b-.4: n = int(.12*SR); x = np.arange(n)/SR; [F(t+.16*k, np.sin(2*np.pi*r.uniform(700, 760)*x)*np.hanning(n), .03*g, r.uniform(-.8, .8)) for k in range(3)]; t += r.uniform(.9, 2.2)
    def stream(a, b, g): bed(a, b, 500, 6000, g, .25, .25, .3); bed(a, b, 150, 700, g*.8, .25, .25, .4)
    def rainbed(a, b, g): bed(a, b, 900, 9000, g, .25, .25, .08); bed(a, b, 120, 700, g*.7, .25, .25, .2)
    def under(a, b, g=.12): bed(a, b, 30, 260, g, .05, .05, .3); [F(t, np.sin(2*np.pi*np.cumsum(np.linspace(260, 620, int(.09*SR)))/SR)*np.hanning(int(.09*SR)), .06*r.uniform(.3, 1), r.uniform(-.7, .7)) for t in np.arange(a+.1, b-.1, .17)]
    def steps(a, b, dt, g, wet=0):
        t = a+.1
        while t < b-.1: F(t, burst(.22, 300 if wet else 200, 4200 if wet else 1800, .012, .06), g, r.uniform(-.2, .2)); t += dt
    def splash_(t, g=.6): F(t, burst(1.3, 200, 7000, .004, .3), g); F(t, boom(1.0, 48), g*.6); [F(t+.15+.09*i, burst(.12, 900, 5000, .004, .035), g*.2, r.uniform(-.7, .7)) for i in range(8)]
    def crack(t, g=.7): F(t, burst(.4, 250, 6000, .0006, .05), g); F(t+.03, burst(.3, 90, 900, .001, .07), g*.8); F(t+.09, burst(.12, 900, 6000, .0008, .025), g*.4, .3)
    def breath(t, g=.05, L=.7): F(t, noise(int(L*SR), 500, 2600)*np.sin(np.pi*np.arange(int(L*SR))/int(L*SR))**1.5, g)
    def beat(a, b, step, g):
        t = a
        while t < b-.1: F(t, thud(), g); F(t+.24, thud(), g*.7); t += step
    def roar(t, L=1.4, g=.55, f=56): F(t, growl(L, f), g); F(t, noise(int(L*SR), 150, 2200)*np.sin(np.pi*np.arange(int(L*SR))/int(L*SR))**.8, g*.35)
    def screech(t, g=.16): n = int(.75*SR); x = np.arange(n)/n; f = 2900-1300*x+140*np.sin(2*np.pi*31*x); F(t, (np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR)+.5*noise(n, 2000, 7000))*np.sin(np.pi*x)**.5, g)
    def flap(a, b, dt, g): [F(t, burst(.3, 60, 900, .05, .07), g, r.uniform(-.3, .3)) for t in np.arange(a, b, dt)]
    def fireflare(t, b, g=.7): F(t, burst(.5, 200, 8000, .001, .06), g); F(t, boom(1.8, 40), g); bed(t, b, 900, 8500, .09*g, .03, .4, .3); bed(t, b, 90, 500, .1*g, .03, .4, .4)
    def rush(a, b, g=.14): bed(a, b, 150, 5500, g, .1, .15, .2); bed(a, b, 40, 260, g*.9, .1, .15, .3)
    # day 1 to 3
    a, b = near('wake', 'pocket'); day(a, C['mama'], .8); day(C['alone2'], b, 1.); [F(t, np.sin(2*np.pi*r.uniform(1700, 2400)*np.arange(int(.05*SR))/SR)*np.hanning(int(.05*SR)), .035, r.uniform(-.6, .6)) for t in np.arange(a+.5, C['mama'], .83)]
    breath(C['wakeface']+.3, .07, .9); breath(C['hurt']+.8, .06); insects(C['mama'], C['alone2'], .004); flap(C['alone2']+.05, C['alone2']+1.7, .07, .11); birds(C['alone2'], C['alone2']+1.6, .05, .15); steps(*near('search', 'search'), .8, .08); [F(t, burst(.12, 300, 2600, .001, .03), .12) for t in (P('b6', .45)+.1, P('b6', .62), P('b6', .8))]
    a, b = near('brook', 'bites'); day(a, b, .9, 1.); steps(*near('walkb', 'fallentree'), .71, .09, 1)
    a, b = near('ants', 'bites'); [F(t, burst(.03, 2500, 9000, .001, .006), .05*r.uniform(.3, 1), r.uniform(-.9, .9)) for t in np.arange(a, b, .022)]; [F(C['bites']+.2+.45*i, burst(.12, 1200, 8000, .001, .02), .14) for i in range(int((b-C['bites'])/.45))]
    splash_(C['plunge']+.3, .6); under(*near('letgo', 'letgo'))
    a, b = near('day3a', 'listen'); day(a, b, 1.1); steps(C['day3a'], C['day3b'], .58, .08); steps(C['day3c'], C['listen'], .58, .09, 1); birds(C['listen'], b, .05, .3); fx[:, int(b*SR):] = 0
    beat(b+.5, C['print'], 1.0, .2); a, b = near('print', 'seep'); insects(a, b, .003); stream(C['seep'], b, .012); beat(C['behind'], C['big'], .85, .26); F(C['behind']+.2, burst(.8, 400, 5000, .15, .2), .16, .4); F(C['behind']+1.2, growl(1.3, 50), .22, .3); F(C['stare']+.4, growl(1.6, 46), .2, .3)
    F(C['big']+.3, burst(.4, 300, 4000, .05, .1), .15); roar(C['snarl'], min(1.6, X('snarl')-C['snarl']), .6); F(C['tilt']+.4, growl(1.2, 44), .15); day(C['awaywalk'], C['night3'], .5); steps(C['awaywalk']+.3, C['night3'], .75, .05); night(*near('night3', 'eyesdark')); F(C['eyesdark']+.3, growl(1.7, 42), .26); F(C['eyesdark']+.2, boom(1.8, 34), .4)
    # day 4 to 6
    a, b = near('flood', 'ripple'); night(a, b, .7); stream(a, b, .018); steps(a, C['ripple'], 1.05, .07, 1); F(C['ripple']+.3, whoosh(1.6, 80, 700), .2, -.4); under(*near('endless', 'endless'), .14); F(C['endless']+.2, boom(2.4, 30), .4)
    a, b = near('bus', 'squeeze'); night(a, b, .4); stream(a, b, .02); F(C['bus']+.1, hiss(1.1), .26, -.3); F(C['bus'], boom(2, 32), .6); splash_(C['coil']+.05, .5); F(C['coil']+.7, hiss(.8), .2, -.3); beat(C['coil'], C['firewater'], .72, .34); [F(t, burst(.7, 60, 420, .2, .2), .22) for t in np.arange(C['squeeze']+.4, b, 2.62)]; [breath(t, .07, .8) for t in np.arange(C['squeeze']+.9, b, 2.62)]
    t = C['firewater']+.55; under(C['firewater'], X('firewater'), .1); F(t, boom(2.8, 32), 1.); F(t, burst(1.6, 60, 1500, .002, .5), .8); bed(t, X('firewater'), 100, 1600, .16, .02, .1, .5)
    splash_(C['letsgo']+.05, .75); breath(C['letsgo']+.5, .13, 1.1); F(C['letsgo']+.8, hiss(.8), .16, -.6); night(C['letsgo'], X('oneflare'), .5); stream(C['letsgo'], X('oneflare'), .02); breath(C['oneflare']+.4, .06)
    a, b = near('engine', 'climbup'); day(a, b, .7); pa, pb = C['engine']+.9, X('flyaway'); n = int((pb-pa)*SR); x = np.arange(n)/SR; peak = P('c12', .7)-pa; vol = np.exp(-((x-peak)/np.where(x < peak, peak*.55, 6.5))**2); y = sum(np.sin(2*np.pi*np.cumsum((118-7*np.tanh((x-peak)*.5))*h/2)/SR+h)/h for h in range(1, 9)); F(pa, y*vol*ramp(n, .3, 1.), .085); F(pa, noise(n, 80, 900)*vol, .05)
    steps(C['run'], C['aim'], .31, .15); [F(t, burst(.25, 900, 6000, .01, .07), .1, r.uniform(-.7, .7)) for t in np.arange(C['run'], C['aim'], .33)]; [breath(t, .06, .4) for t in np.arange(C['run']+.3, C['aim'], .62)]; F(C['aim']+.3, burst(.1, 600, 5000, .0008, .02), .25); F(C['flyaway']+2.0, burst(.4, 100, 900, .01, .1), .16)
    a, b = near('roof', 'almost'); bed(a, b, 200, 1600, .035, .2, .2, .4); birds(a, C['eaglehit'], .035, .7); F(P('c17', .42), burst(.6, 500, 7000, .02, .14), .3); rush(C['falls'], X('falls'), .11); t = C['nest']+.3
    while t < C['eaglehit']-.3: F(t, bird(1, r), .05, .4); t += .75
    t = C['eaglehit']+.78; F(t-.7, whoosh(.75, 100, 2600), .4); screech(t-.25, .2); F(t, boom(1.8, 40), .9); F(t, burst(.5, 100, 3000, .001, .1), .6); flap(t+.1, C['catch'], .2, .3); crack(C['catch']+.05, .5); screech(C['dive']+.3, .12); flap(C['dive'], C['claws'], .34, .16); F(C['claws'], whoosh(X('claws')-C['claws'], 120, 3500), .4); screech(X('claws')-.8, .22); beat(C['nowin'], C['swing'], .7, .24); F(C['swing']+.05, whoosh(1.6, 150, 3000), .35); F(C['swing']+.1, burst(.35, 90, 1200, .004, .07), .5); screech(C['swing']+.5, .14)
    a, b = C['almost'], X('edge'); rush(a, C['edge'], .1); t = P('c23', .6); crack(t, .5); splash_(t+1.15, .7); e = end_['c24']+.75; rush(C['edge'], e, .2); fallwind(C['edge']+1.5, e, .16, .3, .05, .5); fx[:, int(e*SR):] = 0; F(e, boom(3.4, 28), .9)
    # day 7 to 9
    a, b = near('cave', 'stay'); a_ = C['emptyagain']; b_ = X('emptyagain')
    for p, q_ in ((a, a_), (b_, b)): bed(p, q_, 60, 900, .05, .4, .1, .15)
    bed(C['birdsong'], X('getsup'), 100, 3500, .045, .2, .2, .15); [F(t, np.sin(2*np.pi*f_*np.arange(int(1.6*SR))/SR)*np.exp(-np.arange(int(1.6*SR))/SR*3.5), .02, p) for t, f_, p in zip(np.arange(a+1, a_, 1.3), (1480, 1760, 1320, 1980)*6, (-.6, .5, .2, -.3)*6)]
    n = int(max(.3, b_-a_)*SR); F(a_, np.sin(2*np.pi*2600*np.arange(n)/SR)*ramp(n, .2, .2), .008); props(a_, b_, .02, .3, .3, 1); [breath(t, .045, .9) for t in np.arange(C['fever']+.3, C['think'], 1.7)]
    song = lambda t, g: [F(t+d, np.sin(2*np.pi*np.cumsum(np.linspace(f0, f1, int(L*SR)))/SR)*np.sin(np.pi*np.arange(int(L*SR))/int(L*SR))**1.2, g, .25) for d, f0, f1, L in ((0, 1900, 2350, .28), (.36, 2350, 2300, .22), (.66, 2850, 2100, .5))]
    [song(t, .1) for t in (C['birdsong']+.9, C['birdsong']+2.6, C['knows']+.7, C['getsup']+.3)]; rush(C['getsup'], X('getsup'), .06)
    a, b = near('wide', 'parrots'); day(a, b, .9); stream(a, b, .035); F(C['ties']+1, burst(.4, 300, 2500, .05, .1), .12); [F(t, burst(.7, 300, 5000, .05, .16), .13, r.uniform(-.6, .6)) for t in np.arange(C['peace']+.5, C['parrots'], 1.15)]; flap(C['parrots'], b, .13, .07); [F(C['parrots']+t_, np.sign(np.sin(2*np.pi*760*np.arange(int(.28*SR))/SR+6*np.sin(2*np.pi*34*np.arange(int(.28*SR))/SR)))*np.sin(np.pi*np.arange(int(.28*SR))/int(.28*SR)), .025, p) for t_, p in ((.3, -.5), (.8, .1), (1.3, .5))]
    a, b = near('mistlog', 'sizes'); stream(a, b, .02); insects(a, b, .003); beat(C['logeyes']+.35, b, .9, .2); F(C['logeyes']+.35, boom(2.2, 30), .7); F(C['sizes']+.4, growl(1.8, 36), .22, .4); u9 = C['under9']+.95; under(C['under9'], u9, .16); F(C['under9'], whoosh(.95, 40, 700), .5); splash_(u9, .95); crack(u9+.02, .9); F(u9+.1, growl(1.1, 44), .5); [crack(u9+.3+.2*i, .2) for i in range(3)]
    a, b = near('climbraft', 'roll'); rush(a, b, .13); snapt = P('d17', .55); F(snapt-.35, growl(.6, 48), .4); F(snapt, burst(.14, 200, 3800, .001, .03), .8); F(snapt, boom(1, 46), .5); splash_(snapt+.05, .4); F(C['throat'], growl(max(.5, C['jam']-C['throat']), 42), .4); F(C['throat'], whoosh(max(.5, C['jam']-C['throat']), 60, 2400), .3); crack(C['jam']+.02, .8); F(C['jam'], boom(1.6, 40), .7); roar(C['jam']+.25, 1.3, .4, 44); crack(P('d19', .36), 1.); splash_(P('d19', .36)+.1, .7); [F(t, whoosh(.6, 100, 2400), .3, (-1)**i*.6) for i, t in enumerate(np.arange(C['roll'], b, .5))]; splash_(b-.6, .5)
    a, b = near('bank', 'swims'); day(a, b, .55); stream(a, b, .03); [breath(t, .08, .8) for t in np.arange(a+.3, C['across'], 1.4)]; F(C['across']+.5, growl(1.8, 44), .24, .5); F(C['swims']+.2, boom(2, 32), .5); [F(t, burst(.4, 300, 3500, .06, .1), .1, .2) for t in np.arange(C['swims']+.3, b, .6)]
    # day 10 and 11
    a, b = near('boatfind', 'laugh'); insects(a, b, .008); stream(a, C['inside'], .02); birds(a, b, .015, 1.6); steps(a, C['touch'], 1.05, .07); F(C['touch']+.7, burst(.2, 90, 900, .002, .04), .3); steps(C['hutsee'], C['inside'], 1.05, .07); F(C['inside']+.4, burst(.5, 250, 900, .1, .16), .1)
    L4 = at['e4']+.75; a, b = near('nottonight', 'keeps'); rainbed(a, b, .06); thunder(L4+.05, .8); F(L4, burst(.4, 300, 9000, .0005, .06), .5); thunder(C['comes']+1.4, .4); F(C['comes']+.5, growl(1.8, 46), .32); beat(C['comes'], b, .8, .22); steps(C['comes'], C['paddle'], .75, .09, 1); roar(C['keeps']+.2, 1.4, .5); a, b = near('door', 'letsit'); rainbed(a, C['firefloor'], .03); thunder(C['still']+.5, .25)
    F(C['door']+.3, burst(.3, 60, 1600, .001, .05), .7); O1, O2, D3 = P('e7', .74), P('e7', .92), P('e8', .55)
    for t, g in ((O1, .75), (O2, .95)): F(t, burst(.45, 50, 1500, .001, .07), g); F(t, boom(1.3, 44), g*.8); F(t+.05, growl(.7, 52), .3)
    crack(D3, 1.); F(D3, boom(2.4, 34), 1.); F(D3+.34, burst(.5, 60, 1800, .001, .08), .8); roar(D3+.4, 1.5, .6); F(C['snap']+.35, whoosh(.4, 200, 3500), .35); crack(P('e9', .62), .95); roar(P('e9', .62)+.15, .9, .4); F(P('e9', .62)+.55, burst(.4, 50, 800, .002, .08), .5); [breath(t, .07, .5) for t in np.arange(C['gun']+.2, C['still'], .85)]; beat(C['gun'], C['still'], .55, .3); beat(C['still'], C['letsit'], 1.0, .24); F(C['letsit'], growl(max(1, X('letsit')-C['letsit']), 40), .34); beat(C['letsit'], C['firefloor'], 1.2, .3)
    ff = P('e13', .42); fx[:, int((ff-.18)*SR):] *= .25; fireflare(ff, X('firefloor')+.1, 1.); roar(ff+.12, 1.2, .5, 70); a, b = near('runs', 'runs'); rainbed(a, b, .05); bed(a, b, 500, 5000, .025); steps(a, b, .16, .16, 1)
    a, b = near('smokesit', 'smokesit'); rainbed(a, a+2.4, .015); day(a+1.2, b, .5); [F(t, np.sin(2*np.pi*1900*np.arange(int(.05*SR))/SR)*np.hanning(int(.05*SR)), .03, .4) for t in np.arange(a+.6, b, 1.1)]
    a, b = near('voices', 'canoe'); day(a, b, .8); stream(C['canoe'], b, .035); steps(C['menstop'], C['menstop']+1.6, .3, .1); [F(C['voices']+t_, noise(int(.3*SR), 250, 900)*np.hanning(int(.3*SR)), .035, .6) for t_ in (.5, .85, 1.3, 1.7)]; [F(t, burst(.5, 300, 3500, .08, .12), .12, .3) for t in np.arange(C['canoe']+.4, b, 1.3)]; F(C['care']+.8, burst(.1, 1500, 6000, .001, .03), .05)
    bed(C['above92'], X('above92'), 200, 1500, .025, .4, .4); day(C['grown'], X('listens'), 1.); steps(C['grown'], C['listens'], .87, .06); e = end_['e22']+3.1; day(C['singing'], e, 1.5); birds(C['singing'], e, .06, .16)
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
    # the jungle: low strings for danger, piano for the times she is only thinking
    keys = lambda a, b, notes, step, g: [M(t, piano(m, 2.8), g, .2) for t, m in zip(np.arange(a, b, step), notes*12)]
    LINE = (38, 38, 41, 38, 45, 38, 41, 44)
    keys(C['wakeface']+.4, C['mama'], (62, 65, 69, 65), 1.15, .06); hold(C['wake']+1, C['empty'], (38, 45, 53), .07, 2.); hold(C['empty'], C['search'], (34, 46, 50, 57), .09); hold(C['search'], C['brook'], (31, 43, 50), .08); keys(C['brook']+.3, C['fallentree'], (62, 69, 72, 69, 65, 69), .8, .055); hold(C['brook'], C['fallentree'], (38, 50, 57), .07)
    pulse(C['fallentree'], C['plunge'], .3, LINE, .08, 1.9); hold(C['ants'], C['letgo'], (26, 38, 44), .13, .3, .2); hold(C['letgo'], C['day3a'], (38, 45, 53), .09); keys(C['day3a']+.2, C['freeze']-.6, (62, 65, 69, 74, 72, 69, 65, 69), .62, .06); hold(C['day3a'], C['freeze']-.4, (34, 46, 53, 62), .07, 1.2, .3)
    hold(C['print'], C['behind'], (26, 38), .11, 1.5, .4); hold(C['behind'], C['tilt'], (26, 27, 38), .15, .2, .4); pulse(C['stare'], C['tilt'], .34, LINE, .09, 1.9); hold(C['tilt'], C['night3'], (26, 38, 45), .09); hold(C['night3'], X('eyesdark'), (26, 38, 44, 50), .11, 1.5, .5)
    hold(C['flood'], C['ripple'], (26, 38, 45), .10); hold(C['ripple'], C['bus'], (26, 27, 39), .13, .8, .3); pulse(C['bus'], C['firewater']+.5, .32, LINE, .10, 2.); hold(C['bus'], C['firewater']+.4, (26, 38, 44, 51), .13, .3, .2); hold(C['firewater']+.6, C['oneflare'], (34, 46, 53, 62), .14, .2, .5); hold(C['oneflare'], C['engine']-.2, (38, 45, 53), .08)
    hold(C['engine']+1, C['toothick'], (34, 46, 53, 65), .10, 2.); pulse(C['run'], C['toothick'], .24, (50, 50, 53, 50, 57, 50, 53, 58), .08, 1.8); hold(C['toothick'], C['climbup'], (38, 45, 50, 53), .10); keys(C['flyaway']+.4, C['climbup'], (69, 65, 62, 60), 1.0, .07); hold(C['climbup'], C['roof'], (33, 45, 52, 57), .08)
    hold(C['roof'], C['nest'], (34, 46, 53, 58, 65), .12, 1.5); keys(C['falls']+.2, C['nest'], (70, 74, 77, 74, 72, 69, 70, 65), .5, .06); hold(C['nest'], C['eaglehit'], (33, 45, 51), .10, .5, .2); pulse(C['eaglehit']+.7, C['swing'], .26, LINE, .10, 1.7); hold(C['eaglehit']+.7, C['swing'], (26, 38, 45, 53), .13, .1, .2); hold(C['swing'], C['almost'], (34, 46, 53, 62), .13, .2, .3); hold(C['almost'], end_['c24']+.7, (33, 45, 52, 61), .14, .4, .05); pulse(C['edge'], end_['c24']+.7, .22, LINE, .10, 2.)
    keys(C['cave']+1.6, C['emptyagain'], (69, 74, 72, 65, 69, 62), 1.05, .06); hold(C['cave']+.6, C['fever'], (50, 57, 65), .08, 2.); hold(C['fever'], C['emptyagain'], (38, 45, 53), .08); hold(C['emptyagain'], C['stay'], (34, 50, 58, 65), .10, .3, .8); hold(C['stay'], C['birdsong'], (31, 43, 50), .08); hold(C['knows'], C['wide'], (34, 46, 53, 62, 69), .11, 2., .6)
    hold(C['wide'], C['peace'], (38, 50, 57, 66), .09); keys(C['wide']+.2, C['mistlog']-.4, (62, 66, 69, 74, 73, 69, 66, 69), .55, .06); hold(C['peace'], C['mistlog'], (31, 43, 50, 59), .09); hold(C['mistlog'], C['logeyes'], (26, 38), .10, 1.5, .3); hold(C['logeyes'], C['under9'], (26, 27, 38), .15, .3, .2); pulse(u9, C['bank'], .25, LINE, .11, 1.9); hold(u9, C['bank'], (26, 38, 44, 50), .13, .1, .4); hold(C['bank'], C['across'], (38, 45, 53), .08); hold(C['across'], X('swims'), (26, 27, 38), .14, .5, .3)
    hold(C['boatfind'], C['laugh'], (34, 46, 53, 57), .08, 2.); keys(C['boatfind']+.8, C['nottonight']-.3, (62, 65, 70, 69), 1.1, .055); hold(C['laugh'], C['nottonight'], (34, 46, 53, 62), .08, .6, .3); hold(L4, C['door'], (26, 38, 44), .14, .3, .3); pulse(C['comes'], D3, .33, LINE, .10, 1.9); hold(C['door'], D3, (26, 27, 38), .12, .3, .1); pulse(D3+.3, C['gun'], .24, LINE, .12, 1.4); hold(D3+.3, C['gun'], (26, 38, 45, 53), .13, .1, .4); hold(C['gun'], C['letsit'], (26, 38, 45), .08); hold(C['letsit'], ff-.2, (26, 27, 39), .13, 1., .05); hold(ff, C['runs']+1, (34, 46, 53, 62), .16, .1, 1.); hold(C['runs']+1, C['smokesit'], (38, 45, 53), .09)
    hold(C['smokesit'], C['voices'], (34, 46, 53, 62), .09, 2.); keys(C['smokesit']+1, C['voices'], (62, 65, 69, 65), 1.2, .06); hold(C['voices'], C['care'], (31, 43, 50, 59), .08, 1.5); hold(C['care'], C['above92'], (38, 50, 57, 66), .10); keys(C['care']+.2, C['above92'], (66, 69, 74, 69, 73, 69), .7, .06); hold(C['above92'], C['maria2'], (38, 45, 53, 57), .10, 1.); hold(C['maria2'], C['grown'], (34, 46, 53, 62), .10, .8); keys(C['above92']+.5, C['grown']-.8, (69, 65, 62, 65, 70, 69), 1.1, .07); hold(C['grown'], C['singing'], (31, 43, 50, 59), .10, 1.5); hold(C['singing'], END-1.6, (38, 50, 57, 66, 74), .13, 1., 2.); keys(C['grown']+.6, END-3, (62, 66, 69, 74, 78, 74, 69, 66), .62, .065); M(end_['e22']+3.5, piano(50, 4), .1); M(end_['e22']+3.5, piano(62, 4), .08)
    music = room(music, 2.6, .5); fx = room(fx, .8, .12); w = int(.16*SR); k = np.hanning(w//16); f = np.convolve(talk[::16], k/k.sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(f)] = 1-f
    out = voice+music*(.42+.58*duck)*.62+fx*(.24+.76*duck)*.8; fade = np.ones(N); n = int(.6*SR); fade[-n:] = np.linspace(1, 0, n); out *= fade; big = np.abs(out) > .7; out[big] = np.sign(out[big])*(.7+.25*np.tanh((np.abs(out[big])-.7)/.25)); on = talk > 0
    print('voice over the rest while speaking, dB:', round(20*np.log10(np.sqrt(np.mean(voice[:, on]**2))/np.sqrt(np.mean((out-voice*fade)[:, on]**2))), 1), 'peak', round(float(np.abs(out).max()), 2))
    for a, b in zip(q['names'], q['names'][1:]+[['', END]]): i, j = int(a[1]*SR), int(b[1]*SR); print(a[0], round(20*np.log10(np.sqrt(np.mean((out-voice*fade)[:, i:j]**2))+1e-6), 1), end='  ')
    sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
if __name__ == '__main__': soundtrack(sys.argv[2], json.loads(Path(sys.argv[1]).read_text()))
