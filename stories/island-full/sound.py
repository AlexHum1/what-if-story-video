"""Music and effects for the full island film, all synthesised, laid under the untouched voice takes. The band is the wizard story's."""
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
    B = lambda n, k=.6: at[n]-k  # just before a line
    cues = [(0, end_['a3']-.02, 'fight', 1.25), (B('a4', .1), B('a5', .1), 'sneak', .8), (B('a5', .05), B('b1', .8), 'tender', 1),
        (B('b1'), B('b3', .4), 'play', 1), (B('b3', .35), B('b4', .35), 'tender', 1), (B('b4', .3), P('b6', .48), 'waltz', .9), (P('b6', .5), B('b7', .15), 'sneak', .6), (B('b7', .1), end_['b10']+.35, 'fight', 1.25),
        (B('c1'), B('c6', .35), 'waltz', .9), (B('c6', .3), B('d1', .7), 'tender', .9),
        (B('d1'), B('d6', .6), 'chore', .9), (B('d6'), B('d7', .6), 'play', .8), (B('d7'), B('d11', .5), 'dread', 1), (B('d11', .4), B('d13', .4), 'play', .9), (B('d13', .35), B('d16', .5), 'chore', 1), (B('d16', .45), B('e1', .7), 'waltz', .9),
        (B('e1'), B('e2', .4), 'chore', .9), (B('e2', .35), P('e4', .7), 'fly', .9), (P('e4', .74), B('e6', .5), 'tender', .7), (B('e6', .4), B('f1', .7), 'sneak', .8),
        (B('f1'), B('f3', .4), 'play', 1), (B('f3', .35), B('f5', .35), 'dread', 1.1), (B('f5', .3), B('f7', .4), 'fight', 1.05), (B('f7', .3), B('g1', .7), 'waltz', .7),
        (B('g1'), B('g7', .6), 'play', 1), (B('g7'), B('h1', .8), 'lull', 1.2),
        (B('h1', .7), B('h3', .5), 'fight', 1.1), (B('h3', .4), B('h7', .4), 'sneak', .7), (B('h7', .3), B('h10', .4), 'tender', .9), (B('h10', .35), P('h11', .46), 'sneak', .9), (P('h11', .5), B('h14', .7), 'lull', .9), (B('h15', .6), B('i1', .7), 'tender', 1.15),
        (B('i1'), B('i4', .4), 'play', 1), (B('i4', .35), B('j1', .9), 'lull', 1.25),
        (B('j1', .8), end_['j3'], 'wonder', 1), (B('j4', .1), B('j8', .6), 'fly', 1.2), (B('j8'), B('j11', .6), 'wonder', .9), (B('j11'), B('j14', .6), 'tender', 1.1), (B('j14', .5), B('k1', .7), 'sneak', .8),
        (B('k1'), B('k6', .5), 'chore', .9), (B('k6', .4), B('k9', .9), 'lull', 1.2), (B('k9', .8), B('l1', .8), 'tender', 1),
        (B('l1', .7), B('l2', .5), 'waltz', .8), (B('l2', .4), P('l5', .58), 'dread', 1.2), (P('l5', .62), B('l9', .5), 'fight', 1.3), (B('l9', .4), B('l11', .7), 'wonder', .8), (B('l11'), B('l13', .6), 'tender', 1.1), (B('l13', .5), B('l15', .4), 'sneak', .7),
        (B('l15', .3), B('l16', .5), 'wonder', 1.1), (B('l16', .4), B('l17', .4), 'dread', 1), (B('l17', .2), B('l20', .6), 'fly', 1.4), (B('l20'), B('m1', .8), 'play', .6),
        (B('m1', .7), B('m8', .8), 'tender', 1.1), (B('m8', .7), B('m9', .6), 'play', .9), (B('m9', .5), B('n1', 1.0), 'fly', 1.1),
        (B('n1', .9), B('n3', .5), 'waltz', .7), (B('n3', .4), B('n5', .8), 'tender', .9), (B('n6', .7), B('n7', .5), 'wonder', .8), (B('n7', .4), B('n10', .9), 'tender', 1.2), (B('n10', .4), END-1.2, 'win', 1.2)]
    for i, (a, b, mood, g) in enumerate(cues):
        if b-a > .5: band(music, a, b, mood, g, i+11)
    add(music, END-1.2, sum(piano(m, .9) for m in (48, 60, 64, 67)), .08)
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    spark = lambda t, g=.05, n=6, b=84: [F(t+i*.055, bell(b+[0, 4, 7, 12, 16, 19, 24][i % 7], .7), g, (-1)**i*.4) for i in range(n)]
    def burst(L, lo, hi, a=.005, d=.2): n = int(L*SR); return noise(n, lo, hi)*env(n, a, d)
    def splash(t, g=.25): F(t, burst(.9, 500, 7000, .01, .22), g); F(t, thud(), g*.8)
    def bed(a, b, lo, hi, g, rate=.35, dip=.45):
        n = int((b-a)*SR); x = np.arange(n)/SR; F(a, noise(n, lo, hi)*(1-dip+dip*np.sin(2*np.pi*rate*x))*np.minimum(1, x/.15)*np.minimum(1, (x[-1]-x)/.2), g)
    def ding(t, b=74, g=.08): F(t, bell(b, 1), g); F(t+.07, bell(b+7, 1.2), g)
    def boing(t, g=.1): n = int(.6*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*np.cumsum(180+70*np.sin(2*np.pi*9*x)*np.exp(-x*4))/SR)*np.exp(-x*5), g)
    knock = lambda t, g=.12: F(t, burst(.08, 500, 3500, .001, .02), g)
    def pop(t, g=.12): F(t, sweep(500, 1300, .09, 1), g)
    def steps(a, b, d=.17, g=.05): [F(t, burst(.05, 200, 1800, .001, .015), g, .3*(-1)**i) for i, t in enumerate(np.arange(a, b, d))]
    def crash(t, g=.7): F(t, thud(), g); F(t, burst(1.6, 40, 700, .003, .4), g*.8); F(t, burst(.5, 400, 5000, .001, .1), g*.35)
    def thunder(t, g=.4): F(t, burst(.25, 800, 6000, .001, .05), g*.3); F(t+.1, burst(2.4, 35, 300, .03, .7), g)
    def magic(t, g=.5): F(t-.45, sweep(200, 1400, .5, 1), .1); F(t, thud(), g); F(t, burst(.8, 900, 7000, .001, .15), .2); spark(t, .07, 7, 86)
    def zap(t): F(t, burst(.35, 1500, 9000, .001, .08), .3); F(t, sweep(1800, 200, .3, 1), .14); F(t, thud(), .3)
    def chomp(t): knock(t, .35); F(t, thud(), .45); F(t+.03, burst(.3, 400, 4000, .001, .07), .2)
    squeak = lambda t, g=.06: F(t, sweep(1500, 2300, .08, 1), g)
    def horn(t, L=1.1): n = int(L*SR); x = np.arange(n)/SR; F(t, sum(np.sin(2*np.pi*f*x) for f in (110, 138.6, 164.8))*np.minimum(1, x/.08)*np.minimum(1, (x[-1]-x)/.2), .05)
    def storm(a, b, g=1): bed(a, b, 120, 900, .08*g, .5); bed(a, b, 2500, 9000, .03*g, .9, .2)
    def surf(a, b): bed(a, b, 200, 1400, .02, .16, .7)
    crackle = lambda a, b: [knock(t+.05*np.sin(t*9), .03) for t in np.arange(a, b, .33)]
    # the hook
    sea = end_['a3']-.02; storm(0, sea+.2, 1.2); F(0, whoosh(1.7, 80, 900), .3); horn(.1)
    h = P('a1', .4); crash(h, .6); splash(h, .34); steps(P('a1', .66), at['a2'], .07, .1)
    F(at['a2'], thud(), .35); splash(at['a2'], .15); F(at['a3'], sweep(900, 300, .5, 1), .1); F(at['a3'], burst(.7, 800, 5000, .05, .3), .1); F(P('a3', .3), sweep(900, 250, .8, 1), .13)
    g0 = P('a3', .68)+.14; F(g0, thud(), .5); knock(g0, .3); F(sea-.4, whoosh(.5, 200, 2000), .2); splash(sea-.1, .36); F(sea+.05, burst(1.2, 60, 500, .02, .4), .3)
    surf(at['a4'], B('b1')); F(P('a4', .33), thud(), .2); boing(P('a4', .33)+.1, .08); spark(at['a5'], .06, 7); boing(end_['a5']-.1, .12)
    # the school trip
    F(B('b1', .5), sweep(300, 1500, .6, 1), .1); F(B('b1', .5), whoosh(.7, 400, 5000), .2); bed(B('b1'), B('b5', .4), 250, 1500, .018, .2, .6); horn(at['b2']-.1, .9); splash(P('b2', .44)+.55, .26); ding(P('b2', .6), 81, .05); boing(P('b2', .72), .1)
    spark(at['b3'], .06, 7); pop(P('b4', .5)+.55, .16); boing(P('b4', .5)+.6, .07); squeak(at['b5']+.4, .03); g = P('b5', .72)+.5; F(g, burst(.5, 2500, 11000, .001, .09), .25); [F(g+.05*i, bell(96+3*i, .3), .03) for i in range(5)]
    steps(B('b6', .3), P('b6', .46), .35, .07); storm(B('b7', .2), end_['b10']+.4); F(at['b7']-.12, burst(.15, 500, 2500, .002, .03), .12); crash(at['b8']+.9, .6); splash(at['b8']+.9, .3); F(P('b8', .42), sweep(500, 120, 1.4, 1), .1); steps(P('b8', .45), at['b9'], .09, .07); thunder(P('b9', .62), .35)
    F(P('b10', .36)+.3, thud(), .4); knock(P('b10', .36)+.3, .25); r = P('b10', .72)+.45; [knock(r+.06*i, .4) for i in range(3)]; F(r, thud(), .5); F(r, sweep(1000, 250, .7, 1), .13); splash(r+.7, .36)
    # the island
    surf(B('c1'), B('d7')); surf(P('d12', .5), P('l5', .6))
    for n, d in (('c1', .25), ('d1', .3), ('d6', .3), ('d7', .3), ('e1', .3), ('f1', .3), ('g2', .15), ('h1', .3), ('h10', .15), ('h11', .15), ('i1', .3), ('i2', .15), ('j1', .3), ('k1', .3), ('l1', .3), ('l5', .3), ('m5', .3), ('n1', .3)): F(at[n]-d, thud(), .16); knock(at[n]-d, .13)
    spark(P('c1', .6)+.3, .05, 6); boing(P('c2', .2), .05); ding(P('c2', .6), 79, .05); boing(end_['c3'], .1); [pop(P('c5', k)) for k in (.34, .62, .84)]; F(P('c8', .35), burst(.5, 1500, 6000, .05, .2), .1)
    F(at['d2']+.2, whoosh(.5, 400, 3000), .18); s2 = P('d2', .44)+.25; F(s2, whoosh(.5, 400, 3000), .18); knock(s2+.75, .15); pop(P('d2', .62)+.8); kick = end_['d3']-.15; F(kick, thud(), .55); knock(kick, .4)
    for i in range(6): t = end_['d4']-.05+i*.13; F(t, thud(), .3); knock(t, .3); boing(t, .04)
    [F(t, burst(.09, 1200, 5000, .01, .03), .05) for t in np.arange(at['d6']-.1, P('d6', .4), .13)]; F(P('d6', .42)-.05, whoosh(.5, 200, 2500), .22); crackle(P('d6', .45), P('d6', .7)); F(P('d6', .72), whoosh(.7, 100, 800), .2)
    bed(B('d7', .4), at['d12'], 60, 400, .04, .3, .5); [F(t, bell(98+5*np.sin(i*4), .1), .018, .6*(-1)**i) for i, t in enumerate(np.arange(at['d7'], at['d8'], .31))]; [pop(P('d7', .45)+.25+.22*i, .06) for i in range(6)]
    for i, t in enumerate(np.arange(P('d9', .1), at['d10']-.1, .55)): F(t, thud(), .2+.05*i)
    F(at['d10']-.1, burst(.3, 600, 5000, .002, .06), .2); F(at['d11']-.3, sweep(400, 90, .5, 1), .12); squeak(P('d11', .3)); squeak(P('d11', .3)+.14); pop(P('d11', .5)+.15); steps(B('d12', .3), end_['d12'], .13, .1)
    crackle(B('d13', .3), end_['d13']); F(P('d13', .55), whoosh(.6, 400, 4000), .15); squeak(P('d13', .55)+.8); steps(at['d15'], end_['d15'], .12, .08); [squeak(t, .03) for t in np.arange(at['d15'], end_['d15'], .5)]; pop(P('d15', .5)+.5); spark(P('d16', .55), .05, 6); ding(at['d17']+.5, 81); knock(at['d18']-.1, .4); squeak(at['d18']-.05)
    # the sign, the raft
    [F(t, thud(), .15) or knock(t, .1) for t in np.arange(at['e1'], P('e1', .6), .55)]; ding(P('e1', .85), 76); bed(B('e2', .4), P('e4', .98), 90, 420, .10, 7, .35); steps(at['e3'], end_['e3'], .26, .1); boing(P('e4', .4), .08); F(P('e4', .72), sweep(500, 250, 1.4, 1), .06)
    [F(t, burst(.12, 300, 2000, .01, .04), .1) for t in np.arange(at['e6'], P('e6', .6), .3)]; F(P('e6', .7), sweep(300, 90, .8, 1), .1); boing(end_['e7'], .1); pop(at['e8']+.6)
    [knock(t, .2) for t in np.arange(at['f1'], P('f1', .4), .31)]; pop(P('f1', .62)+.4); splash(at['f2']+.6, .2); spark(P('f2', .5), .06, 7); bed(B('f2'), at['f7'], 250, 1800, .03, .4, .5)
    for i, t in enumerate(np.arange(at['f3']+.6, B('f4', .2), .42)): F(t, thud(), .18+.06*i)
    splash(at['f4']-.2, .38); [knock(P('f4', .5)+.25*i, .1) for i in range(3)]; [chomp(x) for x in (at['f5']+.02, P('f5', .3)+.02, P('f5', .55)+.02)]
    [F(t, burst(.2, 500, 5000, .01, .06), .14) for t in np.arange(at['f6']-.1, end_['f6']+.2, .22)]; knock(at['f7']+1.6, .2); F(at['f7']+1.6, thud(), .3); pop(P('f7', .6)+.25)
    # home
    F(at['g1']-.2, whoosh(1.6, 300, 3000), .14); [knock(at['g2']-.1+.06*i, .1) for i in range(5)]; d_ = P('g3', .72); F(d_, bell(88, 1.2), .1); F(d_+.35, bell(84, 1.4), .1); F(at['g4']+.35, burst(1, 80, 500, .05, .5), .16); s_ = at['g4']+1.35; [knock(s_+.05*i, .32) for i in range(7)]; ding(s_+.2, 79); pop(P('g4', .55)+.2)
    [knock(P('g5', k), .34) for k in (.47, .6)]; F(P('g5', .73), thud(), .4); squeak(P('g5', .87)); squeak(P('g5', .87)+.12); w = P('g6', .5)+.3; F(w, sweep(900, 300, .4, 1), .12); splash(w+.38, .4)
    bed(B('g7'), B('h1', .8), 3500, 6500, .006, 3, .8); crackle(B('g7', .4), end_['g8']); thunder(P('g7', .54), .12); pop(P('g7', .68))
    # the storm and after
    storm(B('h1', .2), B('h3', .5), 1.2); thunder(at['h1']+1.5, .5); [knock(at['h2']+.1+.09*i, .22) for i in range(5)]; w = P('h2', .32); [knock(w+.2+.07*i, .3) for i in range(4)]; F(w+.3, whoosh(1, 200, 2500), .3); w = P('h2', .52)+.9; crash(w, .4); F(w, whoosh(2, 100, 1800), .35); thunder(w+.4, .45)
    boing(at['h3']+1.5, .04); F(at['h9'], burst(1.6, 1200, 5000, .1, .8), .06); [pop(P('h10', .42)+i*(end_['h10']-P('h10', .42))/4+.05, .12) for i in range(4)]; storm(P('h11', .48), P('h16', .6), .7)
    for t in (P('h11', .9), P('h12', .62), at['h16']+1.2): thunder(t, .4)
    steps(at['h13'], P('h13', .34), .35, .06); spark(at['h15']+.1, .05, 7, 79); splash(P('h16', .62), .1); spark(P('h16', .66), .05, 7)
    [knock(t, .12) for t in np.arange(at['i1'], end_['i1'], .45)]; spark(P('i2', .32), .06, 7); F(P('i2', .6)+1.2, burst(.9, 400, 3000, .1, .4), .12); boing(P('i2', .6)+1.3, .08); bed(at['i5'], B('j1', .8), 250, 1300, .02, .15, .7)
    # the glasses
    g = P('j1', .62); F(g, pad(76, 3), .06); F(g, pad(83, 3), .04); spark(g, .05, 7); F(P('j2', .12), burst(.8, 600, 3000, .05, .3), .1); spark(P('j2', .4), .05, 7, 79); F(P('j2', .82), sweep(110, 118, 1.4, .5), .12); on = end_['j3']+.1; magic(on)
    u = at['j4']-.1; F(u, thud(), .6); F(u, whoosh(1.7, 200, 4000), .4); spark(u+.1, .07, 7, 84); [F(t, whoosh(1.1, 250, 1800), .07, .5*np.sin(t*3)) for t in np.arange(end_['j4'], at['j6']-.4, .8)]; zap(P('j6', .5)); crash(P('j6', .5)+.25, .4); boing(end_['j7'], .07); spark(P('j8', .66), .06, 7, 79); pop(P('j10', .45)); ding(P('j10', .2), 79, .05)
    F(P('j12', .38)-.05, pad(38, 2.4), .07); pop(P('j12', .38)+.5, .1); [knock(P('j12', .54)+x, .15) for x in (0, .35)]; F(at['j14']-.2, sweep(700, 300, .15, 1), .1); boing(at['j14']+.25, .08); spark(at['j15'], .035, 5, 79); boing(end_['j16'], .07)
    m = P('k2', .45); magic(m-.1, .3); [splash(m+.15*i, .12) for i in range(6)]; pop(m+.5); bed(B('k6', .4), B('l1', .8), 3500, 6500, .006, 3, .8); crackle(P('k6', .42), at['k9']-.6); F(at['k9']-.3, sweep(300, 70, .9, 1), .12); spark(at['k10']+.2, .03, 5, 79)
    # the volcano
    f = P('l1', .72)+.9; F(f, burst(.5, 2500, 11000, .001, .09), .25); F(f, thud(), .3); v = P('l5', .62); out_ = P('l19', .62); bed(at['l2']-.2, out_, 30, 160, .14, .8, .4); F(at['l4'], pad(33, 3), .1); crash(v, .85); F(v, burst(2.6, 35, 500, .003, .7), .7)
    for i, t in enumerate(np.arange(v+.6, out_-.2, .61)): quiet = at['l9'] < t < at['l15']; F(t, thud(), (.2+.1*np.sin(i*2.3))*(.4 if quiet else 1), .5*(-1)**i); F(t, burst(.4, 100, 1800, .002, .08), .04 if quiet else .13, .5*(-1)**i)
    bed(at['l6'], at['l9'], 700, 4000, .03, 1.3, .5); bed(at['l9'], at['l15'], 700, 4000, .01, 1.3, .5); bed(at['l15'], out_, 700, 4000, .03, 1.3, .5); [knock(P('l6', .6)+.12*i, .3) for i in range(4)]; splash(P('l8', .3), .3); spark(at['l9']+.7, .06, 7, 79); boing(end_['l14'], .06)
    magic(at['l15']+.65, .4); spark(P('l15', .34)+.3, .06, 6, 79); squeak(P('l15', .56)+.3); F(P('l15', .8)+.2, whoosh(.6, 200, 2500), .25); F(at['l16']-.1, sweep(900, 180, 1.4, 1), .13); u = at['l17']-.12; F(u, thud(), .6); F(u, whoosh(1.7, 200, 4000), .42); spark(u+.1, .07, 7, 84)
    b = P('l18', .82); zap(b); crash(b+.15, .8); [F(t, whoosh(.8, 250, 2200), .16, .6*np.sin(t*4)) for t in np.arange(at['l19'], out_-.2, .6)]; F(out_-.1, whoosh(1.2, 300, 5000), .3); spark(out_+.1, .08, 7, 84); splash(at['l20']-.2, .12); boing(P('l20', .6), .06)
    # going home
    bed(B('m1', .7), end_['m9'], 300, 1500, .022, .3, .4); pop(P('m4', .25), .1); spark(P('m4', .4), .06, 7); ding(at['m6'], 74, .04); t = P('m8', .55); F(t, sweep(900, 400, .3, 1), .1); squeak(t); squeak(t+.12); knock(t+.35, .15)
    t = P('m9', .12); F(t, burst(.7, 600, 7000, .003, .25), .25); F(t, sweep(400, 1900, .7, 1), .09); [(crash(x, g), spark(x+.05, .05, 7, 88)) for x, g in ((t+.7, .4), (P('m9', .6)+.1, .3), (P('m9', .6)+1.4, .2))]
    bed(at['m10']-.3, B('n1', .9), 2500, 6000, .005, 4, .8); steps(B('m10', .3), P('m10', .5), .16, .12); F(P('m10', .4), sweep(500, 1100, .25, 1), .1); knock(P('m10', .4)+.65, .2); spark(P('m10', .55), .06, 7)
    # Monday
    bed(B('n1', .9), END-1.4, 200, 1600, .02, 1.7, .4); F(B('n1', .5), bell(86, 1.6), .07); spark(at['n2']+.1, .03, 5, 79); r0, r1 = P('n5', .2), P('n5', .75); F(r0, burst(r1-r0+.1, 90, 600, .1, (r1-r0)/1.5), .2); knock(r1, .22); spark(at['n6']-.2, .07, 7)
    [knock(P('n7', k), .34) for k in (.02, .27)]; F(P('n7', .52), thud(), .4); squeak(P('n7', .76)); squeak(P('n7', .76)+.12); spark(at['n9']+.2, .05, 7, 79); F(at['n10']-.2, whoosh(.5, 400, 4000), .2); squeak(at['n10']); steps(end_['n10']+.3, END-1.6, .1, .1); [squeak(t, .05) for t in np.arange(end_['n10']+.3, END-1.8, .4)]; ding(end_['n10']+1.75, 79, .09)
    k = np.hanning(int(.16*SR)).astype(np.float32); from_ = np.convolve(talk[::16], k[::16]/k[::16].sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(from_)] = 1-.56*from_
    out = voice+music*duck*.72+fx*(.55+.45*duck)*.9; sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
