"""Music and effects for the wizard story, all synthesised, laid under the untouched voice takes."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent; sys.path.insert(0, str(here.parent/'numbers'))
from mix import SR, add, env, hz, noise, pluck, piano, pad, sweep, thud, whoosh

def bell(note, length=1.4):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)
    return sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*d) for h, a, d in [(1, 1, 3), (2.76, .4, 6), (5.4, .2, 10)])*np.minimum(1, t/.002)*np.minimum(1, (length-t)/.05)
def bass(note, length=.4):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)
    return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*4)*np.minimum(1, t/.006)*np.minimum(1, (length-t)/.03)
def strings(note, length):
    n = int(length*SR); t = np.arange(n)/SR; f = hz(note)*(1+.003*np.sin(2*np.pi*5.2*t))
    ph = 2*np.pi*np.cumsum(f)/SR; x = sum(np.sin(ph*h*d)/h**1.4 for h in range(1, 7) for d in (.998, 1.002))/3
    return x*np.minimum(1, t/.12)*np.minimum(1, (length-t)/.15)
def tick(lo=6000, hi=14000, d=.012): n = int(.06*SR); return noise(n, lo, hi)*env(n, .001, d)

# Chords as (bass, three notes). Each mood has its own progression, tempo and instruments.
C = dict(I=(48, 60, 64, 67), vi=(45, 57, 60, 64), IV=(41, 57, 60, 65), V=(43, 59, 62, 67), ii=(50, 57, 62, 65), iii=(40, 55, 59, 64), i=(45, 57, 60, 64), bVI=(41, 57, 60, 65), E=(40, 56, 59, 64), iv=(38, 57, 62, 65), bVII=(43, 55, 59, 62), Fm=(41, 56, 60, 65), Ab=(44, 56, 60, 63))
MOODS = {
 'play':  dict(ch=['I', 'vi', 'IV', 'V', 'I', 'iii', 'IV', 'V'], beat=.48, steps=8, lead='pluck', dens=.55, comp='off', drums=.7),
 'waltz': dict(ch=['I', 'IV', 'ii', 'V', 'vi', 'IV', 'ii', 'V'], beat=.42, steps=6, lead='bell', dens=.5, comp='waltz', drums=.35),
 'chore': dict(ch=['IV', 'V', 'iii', 'vi', 'IV', 'V', 'I', 'I'], beat=.52, steps=8, lead='pluck', dens=.62, comp='off', drums=.8, up=2),
 'lull':  dict(ch=['I', 'iii', 'IV', 'Fm'], beat=.62, steps=6, lead='bell', dens=.45, comp='arp', drums=0),
 'sneak': dict(ch=['i', 'i', 'iv', 'E', 'i', 'bVI', 'iv', 'E'], beat=.5, steps=8, lead='pluck', dens=.3, comp='low', drums=.3, down=1),
 'dread': dict(ch=['i', 'bVI', 'iv', 'E'], beat=.75, steps=8, lead='piano', dens=.18, comp='pad', drums=0),
 'wonder':dict(ch=['I', 'Ab', 'IV', 'I', 'vi', 'Ab', 'IV', 'V'], beat=.6, steps=8, lead='bell', dens=.5, comp='arppad', drums=0),
 'tender':dict(ch=['IV', 'V', 'iii', 'vi', 'ii', 'V', 'I', 'I'], beat=.72, steps=8, lead='piano', dens=.36, comp='arppad', drums=0),
 'fly':   dict(ch=['IV', 'V', 'vi', 'I', 'IV', 'V', 'I', 'I'], beat=.4, steps=8, lead='strings', dens=.4, comp='gallop', drums=1, up=2),
 'fight': dict(ch=['i', 'i', 'bVI', 'E', 'i', 'iv', 'bVI', 'E'], beat=.36, steps=8, lead='strings', dens=.34, comp='gallop', drums=1.1),
 'win':   dict(ch=['I', 'V', 'vi', 'IV', 'I', 'V', 'IV', 'I'], beat=.4, steps=8, lead='strings', dens=.45, comp='gallop', drums=1.1, up=2)}
def band(bus, a, b, mood, gain=1., seed=1):
    m = MOODS[mood]; r = np.random.default_rng(seed); h = m['beat']/2; steps = m['steps']; up = m.get('up', 0)-m.get('down', 0)*1
    rhythm = [[r.random() < m['dens']*(1.5 if s % 2 == 0 else .75) for s in range(steps)] for _ in range(2)]  # a two bar motif that keeps coming back
    k, last = 0, 2; count = int((b-a)/h); scale = [0, 2, 4, 5, 7, 9, 11]
    while k < count:
        t = a+k*h; bar, s = divmod(k, steps); ch = [n+up for n in C[m['ch'][bar % len(m['ch'])]]]; left = b-t; L = lambda x: min(x, max(.12, left+.25))
        fade = min(1, left/.5)*gain; comp = m['comp']
        if s == 0:
            add(bus, t, bass(ch[0]-(12 if ch[0] > 46 else 0)+0, L(.7)), .2*fade)
            if comp in ('pad', 'arppad'):
                for n in ch[1:]: add(bus, t, pad(n, L(steps*h+.6)), .035*fade, .15)
        if comp == 'off' and s % 4 == 2:
            for n in ch[1:]: add(bus, t, pluck(n, L(.2), .8), .05*fade, -.25)
        if comp == 'off' and s == 4: add(bus, t, bass(ch[0]-5 if ch[0] > 45 else ch[0]+7, L(.4)), .15*fade)
        if comp == 'waltz' and s in (2, 4):
            for n in ch[1:]: add(bus, t, pluck(n, L(.22), .7), .05*fade, -.2)
        if comp in ('arp', 'arppad'): add(bus, t, piano(ch[1+[0, 1, 2, 1][s % 4]]+(12 if s % 4 == 2 and comp == 'arp' else 0), L(1.6)), .07*fade, -.15)
        if comp == 'low' and s in (0, 3, 6): add(bus, t, pluck(ch[0]+(0 if s != 3 else 7), L(.3), .6), .16*fade, -.1)
        if comp == 'gallop':
            if s % 2 == 0 or s % 4 == 3: add(bus, t, bass(ch[0]+(12 if s % 4 == 3 else 0)-(12 if ch[0] > 46 else 0), L(.2)), .12*fade)
            if s % 2: 
                for n in ch[1:]: add(bus, t, pluck(n, L(.15), .9), .035*fade, -.3)
        if rhythm[bar % 2][s] and (bar % 8 < 7 or s < 3):
            tones = sorted(ch[1:]+[n+12 for n in ch[1:]]); last = int(np.clip(last+r.integers(-1, 2)*(1 if s % 2 else 2)//1, 1, 5)); n = tones[last]+12
            if m['lead'] == 'pluck': add(bus, t, pluck(n, L(.36)), .10*fade, .3)
            if m['lead'] == 'bell': add(bus, t, bell(n, L(1.2)), .06*fade, .3)
            if m['lead'] == 'piano': add(bus, t, piano(n, L(2)), .10*fade, .2)
            if m['lead'] == 'strings': add(bus, t, strings(n-12, L(h*(2 if s % 2 == 0 else 1)+.1)), .07*fade, .2)
        d = m['drums']*fade
        if d:
            add(bus, t, tick(), (.026 if s % 2 else .016)*d, -.4)
            if comp == 'gallop':
                if s % 4 == 0: add(bus, t, thud()[:int(.25*SR)], .14*d)
                if s % 4 == 2: add(bus, t, noise(int(.12*SR), 900, 6000)*env(int(.12*SR), .001, .035), .09*d, .1)
            elif s % 4 == 2: add(bus, t, noise(int(.08*SR), 1500, 7000)*env(int(.08*SR), .001, .018), .05*d, .1)
        k += 1

def soundtrack(path, q):
    at, end_, part, END = q['at'], q['end'], q['part'], q['END']; N = int(END*SR)
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32)
    for name, t in at.items():
        if not (here/'voice'/f'{name}.wav').exists(): print('no take yet:', name); continue
        a, r = sf.read(here/'voice'/f'{name}.wav'); n = int(len(a)*SR/r); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); o[:len(s)] = s[:len(o)]; a = np.fft.irfft(o, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        i = int(t*SR); add(voice, t, a); talk[max(0, i-3000):i+n] = 1
    P = lambda n, k: at[n]+(end_[n]-at[n])*k
    plan = [(0, at['h3']-.05, 'play', 1), (at['h4']-.2, P('h8', .97), 'wonder', .9), (at['h10'], at['s1']-.6, 'play', .9),
            (at['s1']-.4, end_['s3']+.1, 'waltz', 1), (at['s5']-.3, at['b1']-.4, 'waltz', 1), (at['b1']-.3, at['f1']-.4, 'chore', 1), (at['f1']-.3, at['t1']-.4, 'play', .9),
            (at['t1']-.4, at['g1']-.5, 'lull', 1), (at['g1']-.4, end_['g4']+.1, 'chore', .8), (at['g6']-.3, at['g7']-.1, 'play', 1), (at['g7'], at['w1']-.4, 'wonder', .8),
            (at['w1']-.3, at['w2']-.2, 'sneak', .8), (at['w4']-.2, at['w9']-.2, 'sneak', .8), (at['w9'], at['w10']-.2, 'wonder', 1.1), (at['w12']-.3, at['k1']-.3, 'dread', 1.1),
            (at['k1']-.2, end_['k2'], 'fight', .7), (at['k3']-.1, P('k6', .4), 'wonder', 1), (at['k7']-.2, at['c1']-.6, 'play', .8),
            (at['c1']-.4, at['c4'], 'dread', 1.1), (at['c6']-.3, at['c9'], 'dread', 1.2), (at['c10']-.2, end_['c11']+.3, 'sneak', 1), (at['l1']-.2, at['l3']-.2, 'sneak', .9),
            (end_['l2']+.5, at['l7']-.2, 'wonder', 1.25), (at['l7'], at['l13']-.3, 'waltz', .6), (P('l13', .22), P('l14', .4), 'dread', .9), (P('l14', .42), at['l17']-.3, 'waltz', .6),
            (at['l17']-.2, at['l20']-.2, 'tender', .8), (at['l21']+.2, at['l28']-.3, 'tender', 1.15), (at['l30']-.4, at['r1']-.3, 'play', .7), (at['r1']-.1, at['r5']-.2, 'sneak', .9),
            (at['r6']-.75, at['x1']-.5, 'fly', 1.25), (at['x1']-.3, at['x5']-.5, 'dread', 1.2), (at['x7'], at['x13']-.3, 'fight', 1.05), (at['x13']-.1, at['x15']-.2, 'dread', 1.3),
            (at['x17']-.2, at['x19']-.2, 'tender', .8), (at['x20']-.25, at['x22']-.1, 'win', 1.2), (at['x22'], P('x23', .72), 'fight', 1), (at['x26']-.1, at['x27']-.2, 'win', 1.2),
            (at['x29']-.3, at['e1']-.6, 'play', .7), (at['e1']-.4, at['e5']-.3, 'waltz', .8), (at['e5']-.2, at['z1']-1.3, 'tender', 1.1), (at['z1']-.8, P('z1', .5), 'play', .9),
            (at['z2']-.2, at['z4']-.2, 'wonder', .9), (at['z5']-.5, END-.5, 'play', 1.1)]
    for i, (a, b, mood, g) in enumerate(plan): band(music, a, b, mood, g, i+3)
    add(music, END-.55, sum(piano(m, .55) for m in (48, 60, 64, 67, 72)), .07)
    # ---- effects
    F = lambda t, x, g, p=0: add(fx, t, x, g, p)
    def ding(t, base=74, g=.13, p=0): F(t, bell(base, 1), g*.7, p); F(t+.07, bell(base+7, 1.2), g*.7, p)
    def spark(t, g=.06, n=6, base=84): [F(t+i*.055, bell(base+[0, 4, 7, 12, 16, 19, 24][i % 7], .7), g, (-1)**i*.4) for i in range(n)]
    def freeze(t, g=1): F(t, sweep(1800, 220, .5, 2), .10*g); F(t, thud(), .22*g); spark(t+.1, .04*g); F(t+.1, pad(76, 1.6), .035*g); F(t+.1, pad(83, 1.6), .025*g)
    def steps(a, b, d=.35, g=.05): [F(t, noise(int(.05*SR), 300, 2200)*env(int(.05*SR), .001, .015), g, .1*(-1)**i) for i, t in enumerate(np.arange(a, b, d))]
    def splat(t, g=.3): n = int(.35*SR); F(t, noise(n, 200, 1800)*env(n, .002, .07), g); F(t, thud(), g*.9); [F(t+.06+.07*i, noise(int(.07*SR), 500, 3000)*env(int(.07*SR), .002, .02), g*.3, (-1)**i*.4) for i in range(5)]
    def snap(t): F(t, noise(int(.05*SR), 1500, 6000)*env(int(.05*SR), .0005, .008), .3)
    def stamp(t): F(t, thud(), .3); F(t, noise(int(.06*SR), 800, 4000)*env(int(.06*SR), .001, .012), .15)
    def zap(t, L=.6, g=.14): n = int(L*SR); x = np.arange(n)/SR; F(t, noise(n, 900, 7000)*(.5+.5*np.sign(np.sin(2*np.pi*37*x+5*np.sin(40*x))))*np.minimum(1, (L-x)/.1), g)
    def boing(t, g=.12): n = int(.6*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*np.cumsum(180+70*np.sin(2*np.pi*9*x)*np.exp(-x*4))/SR)*np.exp(-x*5), g)
    def bubble(t, g=.09): F(t, sweep(260, 640, .09, 1), g, .2)
    def murmur(a, b, g=.018): n = int((b-a)*SR); x = np.arange(n)/SR; F(a, noise(n, 220, 1100)*(.6+.4*np.sin(2*np.pi*3.1*x)*np.sin(2*np.pi*.7*x))*np.minimum(1, x/.2)*np.minimum(1, (x[-1]-x)/.05+.01), g)
    trip = P('h2', .40); murmur(0, at['h3']-.02, .03); steps(.1, trip, .35); F(trip+.05, thud(), .25); F(trip+.1, whoosh(.5), .14); F(P('h2', .62), sweep(300, 900, .5, 1), .06)
    freeze(at['h3']+.2, 1.2); F(P('h7', .42), sweep(500, 760, .12, 1), .1); F(P('h7', .42)+.05, whoosh(.9, 700, 3000), .07); F(P('h8', .3), whoosh(.3), .06); ding(P('h8', .62)+.8, 79, .07)
    F(at['h9']-.02, whoosh(.3), .1); splat(at['h9']+.42, .4); [F(end_['h9']+.35+i*.3, noise(int(.05*SR), 400, 2000)*env(int(.05*SR), .001, .015), .06) for i in range(3)]
    boing(at['h12']+.8); [ding(P('h14', k)-.05, 76, .05) for k in (.02, .36, .62)]
    bub = lambda a, b: [bubble(t, .035) for t in np.arange(a, b, .37)]
    bub(at['s1'], end_['s4']-.2); bub(at['s5'], end_['s6']); F(at['s4'], thud(), .15); F(P('s5', .72), sweep(200, 90, .25, 1), .16); spark(P('s5', .72)+.1, .06)
    [F(t, noise(int(.25*SR), 1800, 7000)*np.hanning(int(.25*SR)), .05) for t in np.arange(at['b1'], end_['b1'], .52)]; F(P('b2', .68), thud(), .14); ding(P('b2', .68), 72, .06)
    [F(t, whoosh(.8, 200, 1200), .07, p) for t, p in ((at['b3'], -.4), (at['b3']+1.3, .4), (at['b3']+2.6, -.3))]; spark(at['b6']+.1, .025, 4)
    [F(at['f2']+i*.45, whoosh(.35, 300, 2500), .09, (-1)**i*.4) for i in range(int((end_['f2']-at['f2'])/.45))]
    def fold(n): [(F(P(n, k), whoosh(.3, 500, 4000), .12, p), F(P(n, k)+.22, thud(), .1)) for k, p in ((.02, -.3), (.30, .3), (.56, -.2), (.68, .2))]; F(P(n, .82), thud(), .28); ding(P(n, .82)+.1, 79, .14)
    fold('f5'); spark(at['f6'], .06, 7); spark(at['t2'], .03, 7, 76); spark(P('t2', .5), .03, 7, 79); F(P('t4', .3), tick(1500, 6000), .25); F(P('t4', .3), sweep(900, 200, .3, 2), .06)
    spark(at['g1']+.3, .05, 5); boing(at['g5']-.5, .06); freeze(P('g7', .4), .6)
    freeze(P('w1', .62), .35); steps(at['w1'], P('w1', .4), .35); F(at['w4']+.4, whoosh(.25), .05); F(at['w4']+1.1, whoosh(.25), .05); ding(P('w4', .72)+.3, 72, .05)
    freeze(at['w6']+.3, .8); [F(at['w9']+.1+i*.14, bell(67+i*2, 1), .09, (-1)**i*.4) for i in range(7)]; F(at['w9']+.1, pad(60, 2.6), .05)
    F(at['w12'], pad(38, 3.6), .12); F(P('w13', .6), pad(74, 2), .05); spark(P('w13', .7), .04, 4, 79)
    steps(at['k1'], end_['k1'], .2, .08); [F(t, bell(88+int(3*np.sin(t*9)), .25), .018, .4*np.sin(t)) for t in np.arange(at['k3'], P('k6', .4), .41)]; bub(at['k4'], P('k6', .4))
    s0 = P('k6', .42); snap(s0); [F(s0+.45+i*.09, noise(int(.2*SR), 2000, 9000)*env(int(.2*SR), .001, .04)+.0, .11, (-1)**i*.4) for i in range(6)]; [F(s0+.45+i*.11, bell(90+i, .3), .05) for i in range(5)]
    steps(at['k8']+.2, at['k8']+1.6, .35, .07); F(P('k13', .2), sweep(200, 90, .25, 1), .16); spark(P('k13', .25), .05); ding(P('k13', .78), 86, .06); bubble(end_['k14']-.1, .12)
    F(at['c4']+.3, whoosh(.4, 200, 1500), .1); F(at['c6'], pad(74, 3), .035); F(at['c7'], bell(69, 1.5), .06); F(P('c7', .5), bell(68, 1.5), .06); F(at['c9']-.15, thud(), .35); F(at['c9']-.1, pad(33, 1.6), .14); steps(at['c11'], end_['c11'], .2, .08)
    n = int(1.2*SR); x = np.arange(n)/SR; F(end_['l2']+.1, np.sin(2*np.pi*np.cumsum(140+60*x+25*np.sin(2*np.pi*6*x))/SR)*np.hanning(n)*.6+noise(n, 400, 1800)*np.hanning(n)*.3, .05)
    F(end_['l2']+.3, whoosh(.9, 200, 2500), .16); spark(at['l3'], .07, 7, 79); [F(t, whoosh(.25), .05) for t in (P('l5', .36), P('l5', .64), at['l6'])]; ding(P('l6', .1), 81, .12)
    F(P('l13', .22), pad(38, 2.5), .1); [F(P('l16', .45)+.5+i*.12, bell(74+i*3, 1), .07, (i-2)*.2) for i in range(5)]
    for i in ('l22', 'l23', 'l24'): stamp(P(i, .44)); F(at[i]-.15, noise(int(.22*SR), 1500, 7000)*np.hanning(int(.22*SR)), .07)
    F(at['l23']+(end_['l23']-at['l23'])*.62, noise(int(2*SR), 300, 2500)*np.hanning(int(2*SR)), .06)
    for k in (.32, .55, .78): F(P('l25', k), noise(int(.18*SR), 1500, 7000)*np.hanning(int(.18*SR)), .08); stamp(P('l25', k)+.14)
    [F(P('l28', .6)+i*.16, noise(int(.1*SR), 300, 1400)*np.hanning(int(.1*SR)), .16) for i in range(3)]
    spark(at['r1']-.1, .04, 5); F(P('r4', .6), whoosh(.4), .1); spark(P('r4', .7), .05); F(P('r5', .55), thud(), .16)
    F(at['r6']-.7, whoosh(1.6, 200, 3000), .3); [F(t, whoosh(1.1, 250, 1800), .09, .5*np.sin(t*3)) for t in np.arange(at['r6'], end_['r8'], .8)]
    c0 = P('r8', .42); F(c0, thud(), .5); splat(c0, .2); [F(c0+.25+i*.11, thud()[:int(.12*SR)], .16, (-1)**i*.4) for i in range(6)]
    F(at['x1']-.3, pad(33, 4), .14); F(at['x2']-.1, thud(), .15); [F(at['x4']+i*1.1, pad(38, 1.4), .05) for i in range(3)]
    zap(P('x7', .02)+.3, 1.6, .13); F(P('x7', .62)+.6, sweep(500, 1600, .4, 1), .06); ding(P('x7', .62)+.85, 81, .09)
    freeze(at['x8']+.1, 1.3); zap(at['x9'], P('x9', .5)-at['x9'], .03); F(P('x9', .52), whoosh(.7, 150, 1500), .22); F(at['x10']+.05, sweep(700, 160, .6, 1), .14); boing(at['x10']+.3, .24); boing(at['x11']+.5, .14)
    B = P('x11', .33); [(F(B+i*.42, whoosh(.35), .15, (-1)**i*.5), F(B+i*.42+.7, thud(), .14)) for i in range(5)]; [F(P('x11', .72)+.1+i*.09, whoosh(.25), .1, (-1)**i*.5) for i in range(9)]
    F(at['x12'], sweep(300, 2400, .7, .5), .12); F(P('x12', .5), thud(), .4); F(P('x12', .5), noise(int(1.4*SR), 1500, 9000)*env(int(1.4*SR), .01, .35), .14); spark(P('x12', .5), .08, 7, 86)
    F(at['x13'], pad(33, 4), .15); ding(P('x13', .75), 67, .06); L = end_['x14']-at['x14']; F(at['x14'], sweep(900, 180, L, .1), .035); F(at['x16']-.1, pad(33, 2), .14)
    F(P('x17', .45), bell(72, 2), .09); bub(P('x17', .45), at['x19']+1); F(P('x19', .4), sweep(120, 900, max(.6, at['x20']-P('x19', .4)), .1), .12)
    F(at['x20']-.15, thud(), .5); F(at['x20']-.15, whoosh(2.4, 200, 4000), .22); [spark(t, .035, 7, 79+int(3*np.sin(t*4))) for t in np.arange(at['x20'], end_['x20'], .5)]
    for i, k in enumerate((0, .14, .3, .36, .44)): t = P('x21', k)+.25; F(t, noise(int(.07*SR), 600, 3000)*env(int(.07*SR), .0005, .015), .25); F(t, sweep(300, 900, .12, 1), .14); ding(t+.05, 76+2*i, .09)
    [spark(t, .035, 7, 84) for t in np.arange(P('x21', .56), end_['x21']+.3, .45)]
    steps(at['x23'], P('x23', .7), .18, .12); F(P('x23', .3), whoosh(.6, 150, 1800), .2); [ding(t, 79, .05) for t in (P('x24', .38), P('x24', .62))]; snap(at['x25']-.15); snap(at['x25']-.02)
    fold('x26'); spark(P('x26', .84), .08, 7, 84); F(P('x26', .82), thud(), .5); F(at['x27'], whoosh(1.2, 300, 2500), .07); ding(P('x27', .55), 84, .08); [F(t, thud()[:int(.1*SR)], .08) for t in np.arange(at['x28'], end_['x28'], .16)]
    F(P('e1', .62), thud(), .14); F(at['e7']+.6, noise(int(.9*SR), 2500, 8000)*np.hanning(int(.9*SR)), .035); stamp(at['e8']+.02); ding(end_['e8']+.35, 76, .1)
    W = P('z1', .5); murmur(at['z1']-.9, at['z2']-.02, .022); steps(at['z1']-.9, W, .35); F(W, thud(), .2); F(W+.1, whoosh(.5), .13); freeze(at['z2']+.05, 1.1); ding(P('z3', .45), 72, .08); boing(end_['z4']+.55, .08)
    ding(P('z5', .75), 79, .09); spark(end_['z5']+.3, .05, 7, 79)
    k = np.hanning(int(.16*SR)).astype(np.float32); from_ = np.convolve(talk[::16], k[::16]/k[::16].sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(from_)] = 1-.56*from_
    out = voice+music*duck*.72+fx*(.55+.45*duck)*.9; sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
