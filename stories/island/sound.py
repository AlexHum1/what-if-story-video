"""Music and effects for the island demo, all synthesised, laid under the untouched voice takes. The band is the wizard story's."""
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
    hook = at['h3']+(end_['h3']-at['h3'])*.92
    for i, (a, b, mood, g) in enumerate([(0, hook, 'fight', 1.25), (at['h4']-.1, P('h4', .53), 'sneak', .8), (P('h4', .55), at['h5']-.2, 'tender', 1), (at['h5']-.1, at['d1']-.5, 'play', 1),
        (at['d1']-.4, at['d4']-.4, 'waltz', .9), (at['d4']-.3, at['d5']-.4, 'chore', .9), (at['d5']-.3, at['d6']-.35, 'fight', .7), (at['d6']-.3, at['d7']-.5, 'play', 1), (at['d7']-.45, at['g1']-.7, 'lull', 1.2),
        (at['g1']-.6, at['g3']-.2, 'wonder', 1), (at['g3']-.1, at['g5']-.4, 'fly', 1.2), (at['g5']-.35, at['g6']-.4, 'play', .7), (at['g6']-.3, at['g7']-.5, 'tender', 1.1), (at['e1']-.5, END-.5, 'tender', 1.15)]): band(music, a, b, mood, g, i+11)
    add(music, END-.6, sum(piano(m, .6) for m in (57, 60, 64)), .07)
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    spark = lambda t, g=.05, n=6, b=84: [F(t+i*.055, bell(b+[0, 4, 7, 12, 16, 19, 24][i % 7], .7), g, (-1)**i*.4) for i in range(n)]
    def burst(L, lo, hi, a=.005, d=.2): n = int(L*SR); return noise(n, lo, hi)*env(n, a, d)
    def splash(t, g=.25): F(t, burst(.9, 500, 7000, .01, .22), g); F(t, thud(), g*.8)
    def bed(a, b, lo, hi, g, rate=.35, dip=.45):
        n = int((b-a)*SR); x = np.arange(n)/SR; F(a, noise(n, lo, hi)*(1-dip+dip*np.sin(2*np.pi*rate*x))*np.minimum(1, x/.15)*np.minimum(1, (x[-1]-x)/.2), g)
    def ding(t, b=74, g=.08): F(t, bell(b, 1), g); F(t+.07, bell(b+7, 1.2), g)
    def boing(t, g=.1): n = int(.6*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*np.cumsum(180+70*np.sin(2*np.pi*9*x)*np.exp(-x*4))/SR)*np.exp(-x*5), g)
    knock = lambda t, g=.12: F(t, burst(.08, 500, 3500, .001, .02), g)
    # the storm
    land = end_['h3']-.32; bed(0, land, 120, 900, .10, .5); bed(0, P('h3', .53), 2500, 9000, .03, .9, .2)
    F(.3, burst(2.2, 40, 260, .02, .7), .5); F(0, whoosh(1.5, 80, 900), .3); b = P('h1', .46)-.12; F(b, thud(), .6); splash(b, .3); [knock(b+.05*i, .2) for i in range(7)]; F(b, burst(.5, 200, 2500, .001, .09), .35)
    k = P('h1', .77)-.1; F(k-.1, sweep(300, 60, .7, 1), .22); splash(k+.05, .34); F(k+.12, burst(2, 40, 260, .02, .6), .4); F(k+.55, thud(), .45); splash(at['h2'], .2)
    splash(at['h3']+.1, .2); [splash(t, .1) for t in np.arange(P('h3', .28), P('h3', .53), .25)]; [F(t, thud(), .22) for t in np.arange(P('h3', .28), P('h3', .53), .19)]
    F(P('h3', .53)-.1, whoosh(1.5, 150, 2500), .3); F(land, thud(), .5); splash(land, .16); boing(land+.1)
    # the island: soft surf under everything after the storm
    bed(land, END-.3, 200, 1400, .022, .16, .7)
    spark(P('h4', .55), .06, 7); boing(end_['h4']-.48, .12); F(P('h5', .58)+.02, thud(), .5); F(P('h5', .58), burst(.5, 200, 3000, .001, .1), .16); F(P('h5', .58)+.25, whoosh(1.4, 150, 1200), .13)
    for n, d in (('d1', .3), ('d4', .15), ('d5', .15), ('d6', .15), ('d7', .25), ('g1', .4)): F(at[n]-d, thud(), .16); knock(at[n]-d, .13)
    [F(t, burst(.09, 1200, 5000, .01, .03), .05) for t in np.arange(at['d4']-.1, P('d4', .48), .13)]
    f = P('d4', .5); F(f-.05, whoosh(.5, 200, 2500), .22); [knock(f+.2+.11*i+.04*np.sin(i*7), .05) for i in range(int((P('d4', .83)-f)/.11))]; F(P('d4', .83), whoosh(.7, 100, 800), .2)
    c = P('d5', .31)+.2; [knock(t, .05) for t in np.arange(at['d5']-.1, c, .07)]; knock(c, .25); F(c+.05, sweep(400, 1200, .18, 1), .1); [knock(t, .045) for t in np.arange(c+.1, at['d6']-.4, .06)]
    [F(t, whoosh(.4, 250, 2200), .1, (-1)**i*.5) for i, t in enumerate(np.arange(P('d5', .67)-.55, at['d6']-.5, .95))]
    [knock(at['d6']-.3+.06*i, .1) for i in range(5)]; ding(P('d6', .52), 76); j = P('d6', .74)-.05
    for i in range(int((at['d7']-.45-j)/.36)): knock(j+.18+i*.36, .24)
    for t in np.arange(at['d7']-.4, at['g1']-.8, .33): knock(t+.05*np.sin(t*9), .03)
    spark(P('d7', .45), .035, 7, 88)
    # the glasses
    g = P('g1', .57); F(g, pad(76, 3), .06); F(g, pad(83, 3), .04); spark(g, .05, 7); spark(P('g1', .76)+.2, .05, 7, 79); on = at['g2']+1
    F(on-.5, sweep(200, 1400, .5, 1), .1); F(on, thud(), .5); F(on, burst(.8, 900, 7000, .001, .15), .22); spark(on, .07, 7, 86); L = max(.4, at['g3']-.14-on); F(on+.1, sweep(80, 300, L, .5), .12)
    u = at['g3']-.14; F(u, thud(), .6); F(u, whoosh(1.7, 200, 4000), .4); spark(u+.1, .07, 7, 84); [F(t, whoosh(1.1, 250, 1800), .07, .5*np.sin(t*3)) for t in np.arange(end_['g3'], at['g5']-.4, .8)]
    ding(P('g4', .3), 79, .07); ding(P('g4', .55), 84, .06); F(at['g5']-.2, sweep(700, 300, .15, 1), .1); boing(at['g5']+.3, .08)
    F(P('g6', .21)-.02, pad(38, 2.4), .08); boing(end_['g7']-.3, .07); spark(end_['g7']-.2, .035, 5, 79); F(at['e1']+.05, thud(), .35); spark(P('e1', .8), .04, 7, 79); spark(end_['e1']+.7, .045, 7, 84)
    k = np.hanning(int(.16*SR)).astype(np.float32); from_ = np.convolve(talk[::16], k[::16]/k[::16].sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(from_)] = 1-.56*from_
    out = voice+music*duck*.72+fx*(.55+.45*duck)*.9; sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
