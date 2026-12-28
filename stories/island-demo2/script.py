"""The second demo's narration. Writes script.json: [name, spoken text, speaker, seconds of silence before it].
Speakers are moods for the one narrator (Aiden); see voice.py. The a lines are the hook: the premise must be clear inside 15 seconds.
The d and g lines are the takes from the first demo."""
import json
from pathlib import Path
S = """
# The hook
a1|tense|.12|A giant wave hits the ship. Everybody runs!
a2|shout|.1|Hold on!
a3|cheer|.08|You slip, you fall, and somebody grabs your hand!
a4|n|.15|You wake up on a tiny island. And the only other person here...
a5|n|.1|is your crush.
a6|n|.7|Nobody knows where you are. And nobody knows if they'll ever find you.
# Getting to know each other
d1|n|.8|Day one. You try to say something cool.
d2|zip|.35|I like... sand.
d3|ruby|.6|Great. We have a lot of it.
d4|n|.6|Day nine. You make a fire. Well, she makes the fire. You make the smoke.
d6|n|.6|Day fifty-two. You've got a house, a pet crab, and a secret handshake.
d7|soft|.7|And by day eighty, you kind of forget to count.
# The glasses
g1|tense|.9|Then, on day ninety-seven, something in the sand starts to glow.
g2|n|.5|You put them on. And...
g3|cheer|.3|You can fly!
g4|n|.5|You could carry you both home. Tonight.
g5|ruby|.7|Hey! What did you find?
g6|soft|.8|But at home, she sits at a different table. And all of this would be over.
g7|zip|.9|Um. Nothing.
# Day 100
z1|cheer|1.0|And then, on day one hundred, the volcano explodes!
z2|rubyshout|.2|Zippzy! We're trapped!
z3|n|.4|So you put on the glasses. You take Ruby's hand.
z4|cheer|.7|And you fly Ruby home!
z5|ruby|.9|Wait. You could do that this whole time?
z6|zip|.8|I like... sand.
"""
out = []
for row in S.strip().splitlines():
    if row.startswith('#'): continue
    name, who, gap, text = row.split('|'); out.append([name, text, who, float(gap)])
assert len({r[0] for r in out}) == len(out)
Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(r) for r in out)+'\n]\n')
if __name__ == '__main__': print(len(out), 'lines', sum(len(r[1].split()) for r in out), 'words', sum(r[3] for r in out), 's of gaps')
