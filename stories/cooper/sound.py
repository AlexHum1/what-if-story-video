"""Sound for the Flight 305 demo: jet, wind, rain, cabin and a slow, tense score. All synthesised, laid under the untouched voice takes.
Usage: python sound.py INFO.json OUT.wav (render.mjs calls it). Shots are looked up by the names in shots.js."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np, soundfile as sf
here = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('crash_sound', here.parent/'winter-crash'/'sound.py'); K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K)
SR, add, env, hz, noise, piano, thud, whoosh, ramp, cello, boom, room = (getattr(K, n) for n in 'SR add env hz noise piano thud whoosh ramp cello boom room'.split())

def soundtrack(path, q):
    at, end_, END, C = q['at'], q['end'], q['FIN'], {n: t for n, t in q['names']}; N = int(END*SR); P = lambda n, k: at[n]+(end_[n]-at[n])*k
    after = {a: b for (a, _), (b, _) in zip(q['names'], q['names'][1:])}; X = lambda n: C[after[n]] if n in after else END
    voice, music, fx = (np.zeros((2, N), np.float32) for _ in range(3)); talk = np.zeros(N, np.float32); r = np.random.default_rng(4)
    for name, t in at.items():
        f = here/'voice'/f'{name}.wav'
        if not f.exists(): continue
        a, sr = sf.read(f); n = int(len(a)*SR/sr); s = np.fft.rfft(a); o = np.zeros(n//2+1, complex); m = min(len(s), len(o)); o[:m] = s[:m]; a = np.fft.irfft(o, n)
        a *= .11/np.sqrt(np.mean(a[np.abs(a) > .02*np.abs(a).max()]**2)); a = np.tanh(a*1.1/.8)*.8/1.1 if np.abs(a).max() > .75 else a
        i = int(t*SR); add(voice, t, a*(.92 if name == 'q1' else 1)); talk[max(0, i-3000):i+n] = 1
    F = lambda t, x, g, p=0: add(fx, max(0, t), x, g, p)
    M = lambda t, x, g, p=0: add(music, max(0, t), x, g, p)
    burst = lambda L, lo, hi, a=.004, d=.1: (lambda n: noise(n, lo, hi)*env(n, a, d))(int(L*SR))
    def bed(a, b, lo, hi, g, i=.06, o=.08, sway=.25):  # steady air, a little different on each side
        n = int((b-a)*SR); x = np.arange(n)/SR+a
        for p, k in ((-.6, 0), (.6, 2.1)): F(a, noise(n, lo, hi)*(1-sway+sway*np.sin(1.1*x+k))*ramp(n, i, o), g, p)
    def tone(t, f, L, g, a=.01, b=.05, p=0): n = int(L*SR); x = np.arange(n)/SR; F(t, np.sin(2*np.pi*f*x)*ramp(n, a, b), g, p)
    def engines(a, b, g, whine=.02, i=.08, o=.1, near=0):  # three jets: rumble, hiss and a thin whine
        bed(a, b, 35, 260, g, i, o, .12); bed(a, b, 500, 3800, g*(.22+.4*near), i, o, .15); n = int((b-a)*SR); x = np.arange(n)/SR+a
        for f, p in ((1130, -.3), (1138, .3), (2264, 0)): F(a, np.sin(2*np.pi*f*x+.8*np.sin(2*np.pi*.7*x))*ramp(n, i, o), g*whine*6*(.4 if f > 2000 else 1), p)
    def cabin(a, b, g=.09): bed(a, b, 45, 420, g, .08, .1, .1); bed(a, b, 900, 2600, g*.12, .08, .1, .1)
    def gale(a, b, g):  # wind through the open stair, with a howl
        bed(a, b, 120, 2600, g, .06, .1, .4); n = int((b-a)*SR); x = np.arange(n)/SR+a; f = 430*(1+.2*np.sin(1.7*x)+.08*np.sin(4.1*x+1)); F(a, np.sin(2*np.pi*np.cumsum(f)/SR+1.5*noise(n, 2, 30))*np.clip(np.sin(1.9*x+.5), .15, 1)*ramp(n, .1, .15), g*.16, .2)
    def rainbed(a, b, g): bed(a, b, 1800, 9000, g, .12, .12, .08); [F(t, burst(.03, 2500, 9000, .0005, .004), g*r.uniform(.3, 1.4), r.uniform(-.8, .8)) for t in r.uniform(a, max(a+.01, b-.05), int(38*(b-a)))]
    def click(t, g=.2, lo=1500, hi=7000, p=0): F(t, burst(.05, lo, hi, .0005, .008), g, p)
    def ding(t, g=.05):  # the cabin chime
        for f, d in ((587, 0), (494, .33)): n = int(1.5*SR); x = np.arange(n)/SR; F(t+d, (np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x))*np.exp(-x*3)*ramp(n, .003, .1), g)
    # the hook
    engines(0, C['drop'], .13, near=.4, i=.6); gale(C['stair']-.05, C['drop']+.05, .10); gale(C['drop'], C['card'], .15); engines(C['drop'], C['card'], .06)
    F(C['stair']-.12, whoosh(.6, 200, 3000), .3); F(C['drop'], boom(1.6, 38), .3)
    t = C['drop']+.2
    while t < C['card']-.3: F(t, burst(.09, 300, 2600, .004, .02), .07*r.uniform(.5, 1.3), r.uniform(-.4, .4)); t += r.uniform(.09, .19)  # cloth snapping
    F(C['bag']+.45, burst(.35, 700, 4200, .08, .09), .16); F(C['bag']+.82, burst(.14, 250, 1800, .003, .03), .28)
    n = int(C['card']*SR); fx[:, n:] = 0; F(C['card'], boom(2.6, 30), .75); F(C['card'], burst(.5, 80, 2400, .001, .08), .3)
    # the counter, then the cabin
    bed(C['counter'], C['note'], 180, 900, .035, .2, .15, .3); ding(C['counter']+.35, .035); [F(C['counter']+.4+i*.24+.05*r.random(), burst(.1, 200, 1400, .004, .03), .03, r.uniform(-.7, .7)) for i in range(18)]
    t = C['ticket']+.15
    while t < X('ticket')-.75: F(t, burst(.11, 2200, 7500, .02, .035), .075, .15); t += .155
    cabin(C['note'], C['cash'], .085); ding(C['note']+.25, .045); F(C['note']+.65, burst(.3, 2500, 9000, .06, .07), .09, -.2); F(C['purse']+.4, burst(.4, 1800, 7000, .1, .09), .10); click(C['purse']+1.05, .3); click(C['purse']+1.1, .2, 800, 3500)
    F(C['case']-.12, burst(.04, 900, 5000, .0005, .008), .4, -.2); F(C['case']+.02, burst(.04, 900, 5000, .0005, .008), .4, .2); F(C['case']+.1, burst(.5, 180, 900, .08, .12), .12); tone(C['case']+.4, 58, max(.3, X('case')-C['case']-.4), .11, .3, .2); tone(C['case']+.4, 117, max(.3, X('case')-C['case']-.4), .05, .3, .2)
    rainbed(C['cash'], C['chutes'], .03); rainbed(C['chutes'], C['seattle'], .03); [F(C['cash']+.05+i*.16, thud(), .3) for i in range(3)]; [(F(C['chutes']+.16+i*.2, thud(), .5, -.45+.3*i), F(C['chutes']+.16+i*.2, burst(.16, 250, 2600, .002, .035), .22, -.45+.3*i)) for i in range(4)]
    # Seattle and take-off
    rainbed(C['seattle'], C['takeoff'], .055); engines(C['seattle'], C['takeoff'], .045, .035, .3); F(C['seattle']+.1, burst(1.6, 60, 500, .5, .5), .14, -.5); t = C['free']+.1
    while t < C['takeoff']: F(t, burst(.09, 250, 1700, .002, .022), .07*r.uniform(.6, 1.2), r.uniform(-.5, .5)); t += r.uniform(.1, .22)
    a, b = C['takeoff']-.5, C['deck']; n = int((b-a)*SR); x = np.arange(n)/SR; k = np.exp(-((x-1.45)/.85)**2)
    F(a, (noise(n, 40, 900)+.5*noise(n, 700, 5000))*(.15+k)*ramp(n, .4, .06), .42); f = 1500-620*(1/(1+np.exp(-(x-1.45)*3.2))); F(a, np.sin(2*np.pi*np.cumsum(f)/SR)*(.1+k)*ramp(n, .4, .06), .05)
    bed(C['deck'], C['sent'], 60, 700, .11); rainbed(C['deck'], C['sent'], .03); [tone(C['deck']+.35+i*.5, 1020, .06, .03) for i in range(2)]
    cabin(C['sent'], C['light'], .10); [F(C['sent']+.2+i*.52, burst(.1, 160, 1100, .003, .025), .10, .1) for i in range(int((X('sent')-C['sent'])/.52))]; F(C['alone']+.35, burst(max(.5, X('alone')-C['alone']-.75), 900, 5200, .15, .5), .13); F(X('alone')-.32, burst(.2, 200, 1800, .003, .05), .2)
    [click(C['gear']+t_, .32, 700, 5200) for t_ in (.35, .5, 1.1, 1.24)]; F(C['gear']+.75, burst(.3, 1200, 5000, .06, .07), .12)
    # the light, the stair, the jump
    bed(C['light'], C['open'], 60, 700, .11)
    t = C['light']+.18
    while t < C['open']-.05: tone(t, 760, .2, .075, .004, .02); tone(t, 1520, .2, .025, .004, .02); t += 1/2.4
    F(C['open']+.05, burst(.12, 150, 2600, .001, .03), .6); F(C['open']+.1, burst(.9, 90, 700, .1, .3), .3); F(C['open']+.85, boom(1.6, 42), .45); F(C['open']+.05, whoosh(1.2, 150, 3500), .5)
    engines(C['open'], C['fall'], .12, near=.4); gale(C['open']+.1, C['jerk'], .15); gale(C['jerk'], C['fall'], .14); [F(C['steps']+.1+i*.5, burst(.16, 300, 3200, .001, .035), .24) for i in range(int((X('steps')-C['steps'])/.5))]
    h = C['jerk']+.22; F(h, boom(2.6, 33), .95); F(h, burst(.7, 100, 3200, .001, .16), .5)
    for i in range(9): n = int(.4*SR); F(h+.5*r.random()**1.5, sum(np.sin(2*np.pi*fr*np.arange(n)/SR+i)*np.exp(-np.arange(n)/SR*13) for fr in r.uniform(160, 2100, 4)), .06, r.uniform(-.6, .6))
    a, b = C['fall'], C['reno']+.1; n = int((b-a)*SR); x = np.arange(n)/SR/((b-a)); F(a, noise(n, 160, 3000)*(1-x)**1.6*ramp(n, .05, .2), .3); F(a, noise(n, 40, 220)*(1-x)*ramp(n, .05, .2), .2)
    engines(C['reno'], C['empty'], .055, .06, .3, .3); n = int((X('reno')-C['reno']+.3)*SR); x = np.arange(n)/SR; F(C['reno'], np.sin(2*np.pi*np.cumsum(640+190*np.sin(2*np.pi*.33*x))/SR)*ramp(n, .4, .5), .018, -.6); [F(C['reno']+.3+i*.3, burst(.09, 250, 1700, .002, .022), .11, .3) for i in range(int((X('reno')-C['reno']-.3)/.3))]
    bed(C['empty'], C['river'], 90, 900, .06, .1, .3, .4); [F(C['empty']+.2+.45*i, burst(.2, 2500, 8000, .05, .05), .05, r.uniform(-.4, .4)) for i in range(4)]
    # what was left
    a, b = C['river'], C['forest']; bed(a, b, 250, 2400, .045, .4, .3, .45); bed(a, b, 60, 300, .035, .4, .3, .3)
    for t0 in (a+.7, a+1.05, a+3.1): n = int(.3*SR); x = np.arange(n)/SR; F(t0, np.sin(2*np.pi*np.cumsum(1500-900*x+120*np.sin(2*np.pi*38*x))/SR)*np.sin(np.pi*x/.3)**2, .022, .6)  # a gull
    t = a+.3
    while t < C['money']+.95: F(t, burst(.28, 1200, 6500, .07, .07), .10, .1); t += .42
    F(C['money']+1.0, burst(.35, 2200, 8500, .06, .09), .12); rainbed(C['forest'], C['seat'], .055); bed(C['forest'], C['seat'], 90, 700, .07, .3, .2, .5)
    gone = C['seat']+q['gone']; cabin(C['seat'], gone, .08); [F(gone-.3+i*.07, burst(.04, 90, 3500, .0005, .01), .16) for i in range(4)]; F(gone, boom(3, 27), .6); cabin(gone, C['title']+.3, .035)
    # the score: D minor, a slow pulse like a clock
    def hold(a, b, notes, g, at_=1.2, out=1.4): [M(a, cello(m, b-a+out*.6, at_, out), g/np.sqrt(len(notes)), (-1)**i*.35) for i, m in enumerate(notes)]
    def pulse(a, b, step, note, g, rise=1.):
        t, k = a, 0
        while t < b-.1: M(t, cello(note[k % len(note)], min(step*.95, .5), .015, .16), g*(1+(rise-1)*(t-a)/(b-a)), (-1)**k*.3); k += 1; t += step
    hold(.1, C['card']-.05, (26, 38, 45), .14, 2.2, .1); pulse(C['stair'], C['card']-.05, .32, (38, 38, 41, 38, 38, 37, 38, 45), .06, 2.2); hold(C['bag'], C['card']-.05, (50, 53, 57), .09, 3, .08)
    M(C['card']+.5, piano(62, 3), .10, .2); M(C['card']+1.05, piano(57, 3), .09, .2)
    hold(C['counter'], C['note'], (38, 45, 53), .075); [M(t, piano(m, 2.6), .07, .2) for t, m in zip(np.arange(C['counter']+.4, C['bomb']-.6, .84), (62, 65, 64, 57, 62, 65, 69, 68, 62, 65, 64, 57, 60, 61))]; hold(C['note'], C['bomb']-.1, (34, 46, 53), .075)
    M(P('q1', .62), boom(2.8, 29), .45); hold(P('q1', .62), C['case']+.2, (26, 38, 44), .15, .15); pulse(C['case'], C['seattle'], .42, (38, 45, 44, 45), .075, 1.7); hold(C['case'], C['cash'], (38, 41, 44), .10, .6); hold(C['cash'], C['seattle'], (34, 46, 50), .10, .5)
    hold(C['seattle'], C['takeoff'], (31, 43, 50, 58), .09); [M(t, piano(m, 3), .07, .2) for t, m in zip(np.arange(C['free']+.1, C['takeoff'], .8), (70, 69, 65, 62))]; hold(C['takeoff']-.3, C['sent'], (26, 38, 45, 53), .13, .8); pulse(C['takeoff'], C['sent'], .32, (38, 38, 45, 38, 41, 38, 45, 48), .06, 1.5)
    hold(C['sent'], C['gear'], (33, 45, 49), .10); M(C['alone']+.5, piano(69, 3.4), .07, .2); M(C['alone']+1.4, piano(64, 3.4), .07, .2)
    a, b = C['gear'], h; hold(a, b, (26, 38), .12, .6, .1); pulse(a, b, .32, (38, 38, 41, 38, 45, 38, 41, 44), .07, 2.4); [M(t, thud(), .10+.22*(t-a)/(b-a)) for t in np.arange(a, b-.1, .64)]; hold(C['open'], b, (50, 53, 56), .11, 1.5, .08); hold(C['steps'], b, (62, 65, 68), .08, 1.5, .08)
    hold(C['reno'], C['river'], (26, 37, 44), .10, .8); M(P('b6', .8), piano(57, 3.4), .10, .2); M(P('b6', .8)+.7, piano(56, 3.4), .09, .2)
    hold(C['river'], C['forest'], (34, 41, 50, 57), .085); [M(t, piano(m, 3), .075, .2) for t, m in zip(np.arange(C['river']+.4, C['forest']-.4, .84), (65, 62, 69, 65, 60, 62, 57, 58))]; hold(C['forest'], C['seat'], (31, 43, 50, 58), .10); hold(C['seat'], C['title']+.4, (26, 38, 44, 50), .12, 1)
    hold(C['title']-.4, END-.6, (26, 38, 45, 53), .13, 1, 1.6); [M(C['title']+t, piano(m, 3.4), .095, .2) for t, m in ((.1, 62), (.9, 65), (1.7, 64), (2.6, 57))]
    music = room(music, 2.6, .5); fx = room(fx, .8, .12); w = int(.16*SR); k = np.hanning(w//16); f = np.convolve(talk[::16], k/k.sum(), 'same').repeat(16)[:N]; duck = np.ones(N, np.float32); duck[:len(f)] = 1-f
    out = voice+music*(.42+.58*duck)*.62+fx*(.34+.66*duck)*.8; fade = np.ones(N); n = int(.9*SR); fade[-n:] = np.linspace(1, 0, n); out *= fade; on = talk > 0
    print('voice over the rest while speaking, dB:', round(20*np.log10(np.sqrt(np.mean(voice[:, on]**2))/np.sqrt(np.mean((out-voice*fade)[:, on]**2))), 1), 'peak', round(float(np.abs(out).max()), 2)); sf.write(path, (out/max(1, np.abs(out).max())).T, SR)
if __name__ == '__main__': soundtrack(sys.argv[2], json.loads(Path(sys.argv[1]).read_text()))
