"""The demo's script. Each line: id, text, who speaks, silence before it. Writes script.json.
The narrator is recorded one PART at a time in a single take, then cut into lines, so the reading flows like one person telling a story.
h1 to h3 are the hook: keep the jump, the money and the mystery inside the first 15 seconds. FACTS.md gives the source for every line."""
import json
from pathlib import Path
L = [
 ('h1', "November, 1971. Ten thousand feet up, in the dark, a man is about to jump out of this airliner.", 'nar', .5),
 ('h2', "He has two hundred thousand dollars tied to his waist.", 'nar', 0.3),
 ('h3', "And nobody on board knows who he really is.", 'nar', 0.3),
 ('a1', "That afternoon, he bought a one-way ticket in cash, under the name Dan Cooper.", 'nar', 1.8),
 ('a2', "In the air, he hands a flight attendant a note. She puts it away, unread.", 'nar', 0.4),
 ('q1', "Miss, you'd better look at that note. I have a bomb.", 'cooper', 0.5),
 ('a3', "In his briefcase: red cylinders, wires, a battery.", 'nar', 0.6),
 ('a4', "He wants two hundred thousand dollars, and four parachutes.", 'nar', 0.45),
 ('b1', "In Seattle, he gets both, and lets the passengers go.", 'nar', 0.6),
 ('b2', "Then he orders the crew back into the night, toward Mexico.", 'nar', 0.5),
 ('b3', "He sends the last flight attendant to the cockpit. Now he's alone.", 'nar', 0.45),
 ('b4', "Around eight o'clock, a warning light comes on. The rear stairs are open.", 'nar', 0.9),
 ('b5', "Minutes later, the tail jerks upward.", 'nar', 1.3),
 ('b6', "When they land in Reno, he's gone.", 'nar', 3.0),
 ('c1', "In 1980, a boy finds fifty-eight hundred dollars of the ransom, buried on a riverbank.", 'nar', 1.0),
 ('c2', "The rest has never been found.", 'nar', 0.45),
 ('c3', "And neither has he.", 'nar', 0.8),
]
PARTS = [('h1', 'h2', 'h3'), ('a1', 'a2'), ('a3', 'a4'), ('b1', 'b2', 'b3'), ('b4', 'b5', 'b6'), ('c1', 'c2', 'c3')]
if __name__ == '__main__':
    Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(l) for l in L)+'\n]\n')
    print(sum(len(l[1].split()) for l in L), 'words')
