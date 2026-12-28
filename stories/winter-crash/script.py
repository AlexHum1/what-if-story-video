"""The demo's script. Each line: id, text, how it is spoken, silence before it. Writes script.json.
The first three lines are the hook: keep the crash and the crush inside the first 15 seconds."""
import json
from pathlib import Path
L = [
 ('a1', "The engine quits at eleven thousand feet. Then you hit the mountain.", 'low', .5),
 ('a2', "You wake up to snow inside the cabin.", 'low', 1.25),
 ('a3', "The only other person alive... is your crush.", 'low', .45),
 ('b1', "First night. Twenty below. The radio is dead.", 'low', .6),
 ('b2', "Her leg is broken. All you can do is hold on to each other until morning.", 'soft', .6),
 ('b3', "Day three. The last chocolate bar. She gives you the bigger half, and says she isn't hungry.", 'soft', .8),
 ('b4', "Day five. A helicopter.", 'tense', 1.1),
 ('b5', "You burn everything you have. The seats. The maps. The last match.", 'urgent', .5),
 ('b6', "It flies right over you... and keeps going.", 'low', .8),
 ('c1', "If you stay, you both freeze. If you go for help... you leave her here alone.", 'low', 1.1),
 ('c2', "Promise me you'll come back.", 'her', .9),
]
if __name__ == '__main__':
    Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(l) for l in L)+'\n]\n')
    print(sum(len(l[1].split()) for l in L), 'words')
