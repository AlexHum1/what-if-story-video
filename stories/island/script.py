"""The demo's narration. Writes script.json: [name, spoken text, speaker, seconds of silence before it].
Speakers are moods for the one narrator (Aiden); see voice.py. The first five lines are the hook and must end within 15 seconds."""
import json
from pathlib import Path
S = """
# The hook: action first, and the whole premise inside 15 seconds
h1|tense|.12|Giant wave. Broken boat. Hungry shark.
h2|shout|.1|Swim!
h3|cheer|.06|You grab a hand, you kick, and you wash up on a tiny island!
h4|n|.12|And the hand belongs to... your crush.
h5|n|.12|And the next boat? It comes in one hundred days.
# Getting to know each other
d1|n|.8|Day one. You try to say something cool.
d2|zip|.35|I like... sand.
d3|ruby|.6|Great. We have a lot of it.
d4|n|.6|Day nine. You make a fire. Well, she makes the fire. You make the smoke.
d5|n|.6|Day thirty. A crab steals your dinner. You both chase it for an hour.
d6|n|.5|Day fifty-two. You've got a house, a pet crab, and a secret handshake.
d7|soft|.7|And by day eighty, you kind of forget to count.
# The glasses
g1|tense|.9|Then, on day ninety-seven, something in the sand starts to glow.
g2|n|.5|You put them on. And...
g3|cheer|.3|You can fly!
g4|n|.5|You could carry you both home. Tonight.
g5|ruby|.7|Hey! What did you find?
g6|soft|.8|But at home, she sits at a different table. And all of this would be over.
g7|zip|.9|Um. Nothing.
e1|n|1.0|Three days left. What would you do?
"""
out = []
for row in S.strip().splitlines():
    if row.startswith('#'): continue
    name, who, gap, text = row.split('|'); out.append([name, text, who, float(gap)])
assert len({r[0] for r in out}) == len(out)
Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(r) for r in out)+'\n]\n')
if __name__ == '__main__': print(len(out), 'lines', sum(len(r[1].split()) for r in out), 'words', sum(r[3] for r in out), 's of gaps')
