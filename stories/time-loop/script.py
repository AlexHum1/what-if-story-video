"""The demo's script. Each line: id, text, how it is spoken, silence before it. Writes script.json.
The first three lines are the hook: the loss, the loop and the way out all land inside the first 15 seconds.
Magnus never speaks. He is a cartoon in an obviously made-up story, so nothing is put in his mouth."""
import json
from pathlib import Path
L = [
 ('a1', "You just lost to Magnus Carlsen. In four moves.", 'shock', .55),
 ('a2', "Then your alarm goes off... and it's this morning again.", 'odd', .55),
 ('a3', "Same day. Same café. Same Magnus. And the day only ends if you beat him at chess.", 'rule', .35),
 ('b1', "Loop two. You make a run for it. The door leads right back to his table.", 'fast', .75),
 ('b2', "Loop forty. You've memorized every move he makes.", 'smug', .5),
 ('b3', "So he plays a different one. Because he remembers every loop too.", 'dread', .35),
 ('b4', "Loop three hundred. You flip the table.", 'fast', .75),
 ('b5', "He puts every single piece back. From memory.", 'flat', 1.15),
 ('b6', "Loop three thousand, six hundred and fifty. That's ten years of Tuesdays. And you're actually good now.", 'tired', .5),
 ('c1', "Then you see it. Checkmate, in one.", 'hush', .6),
 ('c2', "You reach for your queen, and you drop it. And under the table, there are scratches. Thousands of them.", 'hush', .6),
 ('c3', "And they're not yours.", 'hush', .5),
 ('c4', "He's been stuck here way longer than you. So if you win... what happens to him?", 'end', 1.0),
]
if __name__ == '__main__':
    Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(l, ensure_ascii=False) for l in L)+'\n]\n')
    print(sum(len(l[1].split()) for l in L), 'words')
