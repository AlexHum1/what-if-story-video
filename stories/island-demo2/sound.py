"""Music and effects for the second island demo, all synthesised, laid under the untouched voice takes. The band is the wizard story's."""
import importlib.util
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('wizard_sound', here.parent/'wizard'/'sound.py'); W = importlib.util.module_from_spec(spec); spec.loader.exec_module(W)
SR, add, env, noise, pad, sweep, thud, whoosh, bell, band, piano = (getattr(W, n) for n in 'SR add env noise pad sweep thud whoosh bell band piano'.split())

def soundtrack(path, q):
    at, end_, END = q['at'], q['end'], q['END']; N = int(END*SR); P = lambda n, k: at[n]+(end_[n]-at[n])*k
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32)
    for name, t in at.items():
        f = here/'voice'/f'{name}.wav'
        if not f.exists(): print('no take yet:', name); continue
        a, r = sf.read(f); n = int(len(a)*SR/r); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); m = min(len(s), len(o)); o[:m] = s[:m]; a = np.fft.irfft(o, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    sea = end_['a3']-.02  # they go under here
    for i, (a, b, mood, g) in enumerate([(0, sea, 'fight', 1.25), (at['a4']-.1, at['a5']-.1, 'sneak', .8), (at['a5']-.05, at['a6']-.3, 'tender', 1), (at['a6']-.25, at['d1']-.5, 'dread', 1),
        (at['d1']-.4, at['d4']-.4, 'waltz', .9), (at['d4']-.3, at['d6']-.35, 'chore', .9), (at['d6']-.3, at['d7']-.5, 'play', 1), (at['d7']-.45, at['g1']-.7, 'lull', 1.2),
        (at['g1']-.6, at['g3']-.2, 'wonder', 1), (at['g3']-.1, at['g5']-.4, 'fly', 1.2), (at['g5']-.35, at['g6']-.4, 'play', .7), (at['g6']-.3, at['g7']-.5, 'tender', 1.1),
        (at['z1']-.4, P('z1', .7), 'sneak', .8), (P('z1', .73), at['z3']-.2, 'fight', 1.3), (at['z3']-.1, at['z4']-.35, 'wonder', 1.1), (at['z4']-.2, at['z5']-.35, 'fly', 1.35), (at['z5']-.3, end_['z6'], 'play', .7), (end_['z6']+.35, END-.6, 'win', 1.2)]): band(music, a, b, mood, g, i+11)
    add(music, END-.6, sum(piano(m, .6) for m in (48, 60, 64, 67)), .07)
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    spark = lambda t, g=.05, n=6, b=84: [F(t+i*.055, bell(b+[0, 4, 7, 12, 16, 19, 24][i % 7], .7), g, (-1)**i*.4) for i in range(n)]
    def burst(L, lo, hi, a=.005, d=.2): n = int(L*SR); return noise(n, lo, hi)*env(n, a, d)
    def splash(t, g=.25): F(t, burst(.9, 500, 7000, .01, .22), g); F(t, thud(), g*.8)
    def bed(a, b, lo, hi, g, rate=.35, dip=.45):
        n = int((b-a)*SR); x = np.arange(n)/SR; F(a, noise(n, lo, hi)*(1-dip+dip*np.sin(2*np.pi*rate*x))*np.minimum(1, x/.15)*np.minimum(1, (x[-1]-x)/.2), g)
    def ding(t, b=74, g=.08): F(t, bell(b, 1), g); F(t+.07, bell(b+7, 1.2), g)
    def boing(t, g=.1): n = int(.6*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*np.cumsum(180+70*np.sin(2*np.pi*9*x)*np.exp(-x*4))/SR)*np.exp(-x*5), g)
    knock = lambda t, g=.12: F(t, burst(.08, 500, 3500, .001, .02), g)
    # the ship
    bed(0, sea+.2, 120, 900, .10, .5); bed(0, sea, 2500, 9000, .03, .9, .2); F(0, whoosh(1.7, 80, 900), .3); F(.95, burst(2.2, 40, 260, .02, .7), .45)
    n = int(1.1*SR); x = np.arange(n)/SR; F(.1, sum(np.sin(2*np.pi*f*x) for f in (110, 138.6, 164.8))*np.minimum(1, x/.08)*np.minimum(1, (x[-1]-x)/.2), .05)  # the horn
    h = P('a1', .4); F(h, thud(), .6); splash(h, .34); F(h, burst(.6, 60, 900, .002, .2), .4); [F(t, burst(.05, 200, 1800, .001, .015), .1, .4*(-1)**i) for i, t in enumerate(np.arange(P('a1', .66), at['a2'], .07))]
    F(at['a2'], thud(), .35); splash(at['a2'], .15); F(at['a3'], sweep(900, 300, .5, 1), .1); F(at['a3'], burst(.7, 800, 5000, .05, .3), .1); F(P('a3', .3), sweep(900, 250, .8, 1), .13)
    g0 = P('a3', .68)+.14; F(g0, thud(), .5); knock(g0, .3); F(sea-.4, whoosh(.5, 200, 2000), .2); splash(sea-.1, .36); F(sea+.05, burst(1.2, 60, 500, .02, .4), .3)
    # the island: soft surf until the volcano
    bed(at['a4']-.1, at['z1'], 200, 1400, .022, .16, .7); land = P('a4', .36); F(land, thud(), .2); boing(land+.1, .08)
    spark(at['a5'], .06, 7); boing(end_['a5']-.1, .12); F(at['a6'], whoosh(2.6, 100, 700), .1)
    for n, d in (('d1', .3), ('d4', .15), ('d6', .15), ('d7', .25), ('g1', .4), ('z1', .35)): F(at[n]-d, thud(), .16); knock(at[n]-d, .13)
    [F(t, burst(.09, 1200, 5000, .01, .03), .05) for t in np.arange(at['d4']-.1, P('d4', .48), .13)]
    f = P('d4', .5); F(f-.05, whoosh(.5, 200, 2500), .22); [knock(f+.2+.11*i+.04*np.sin(i*7), .05) for i in range(int((P('d4', .83)-f)/.11))]; F(P('d4', .83), whoosh(.7, 100, 800), .2)
    [knock(at['d6']-.3+.06*i, .1) for i in range(5)]; ding(P('d6', .52), 76); j = P('d6', .74)-.05
    for i in range(int((at['d7']-.45-j)/.36)): knock(j+.18+i*.36, .24)
    for t in np.arange(at['d7']-.4, at['g1']-.8, .33): knock(t+.05*np.sin(t*9), .03)
    spark(P('d7', .45), .035, 7, 88)
    # the glasses
    g = P('g1', .57); F(g, pad(76, 3), .06); F(g, pad(83, 3), .04); spark(g, .05, 7); spark(P('g1', .76)+.2, .05, 7, 79); on = at['g2']+1
    F(on-.5, sweep(200, 1400, .5, 1), .1); F(on, thud(), .5); F(on, burst(.8, 900, 7000, .001, .15), .22); spark(on, .07, 7, 86); L = max(.4, at['g3']-.14-on); F(on+.1, sweep(80, 300, L, .5), .12)
    u = at['g3']-.14; F(u, thud(), .6); F(u, whoosh(1.7, 200, 4000), .4); spark(u+.1, .07, 7, 84); [F(t, whoosh(1.1, 250, 1800), .07, .5*np.sin(t*3)) for t in np.arange(end_['g3'], at['g5']-.4, .8)]
    ding(P('g4', .3), 79, .07); ding(P('g4', .55), 84, .06); F(at['g5']-.2, sweep(700, 300, .15, 1), .1); boing(at['g5']+.3, .08)
    F(P('g6', .21)-.02, pad(38, 2.4), .08); boing(end_['g7']-.3, .07); spark(end_['g7']-.2, .035, 5, 79)
    # the volcano
    v = P('z1', .73); top = P('z4', .5); bed(at['z1']+.3, top, 30, 160, .16, .8, .4); F(v, thud(), .8); F(v, burst(2.6, 35, 500, .003, .7), .8); F(v, burst(1, 300, 5000, .001, .15), .3)
    for i, t in enumerate(np.arange(v+.5, top-.2, .43)): F(t, thud(), .22+.1*np.sin(i*2.3), .5*(-1)**i); F(t, burst(.4, 100, 1800, .002, .08), .14, .5*(-1)**i)
    bed(at['z2']-.1, top, 700, 4000, .03, 1.3, .5); on = at['z3']+.95; F(on-.5, sweep(200, 1400, .5, 1), .1); F(on, thud(), .4); spark(on, .07, 7, 86); spark(P('z3', .7)+.3, .06, 6, 79)
    u = at['z4']-.18; F(u, thud(), .6); F(u, whoosh(1.7, 200, 4000), .42); F(top-.1, whoosh(1.2, 300, 5000), .3); spark(top, .08, 7, 84); bed(top, END-.3, 300, 1500, .035, .3, .4)
    boing(at['z6']-.5, .09); spark(end_['z6']+.4, .06, 7, 79); F(end_['z6']+.35, whoosh(1.6, 250, 2500), .16)
    k = np.hanning(int(.16*SR)).astype(np.float32); from_ = np.convolve(talk[::16], k[::16]/k[::16].sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(from_)] = 1-.56*from_
    out = voice+music*duck*.72+fx*(.55+.45*duck)*.9; sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
