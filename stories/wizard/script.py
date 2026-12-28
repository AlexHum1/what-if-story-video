"""The narration. Writes script.json: [name, spoken text, speaker, seconds of silence before it].
Speakers are moods for the one narrator (Aiden): n narrator, soft, tense, mom, zip, grim, dad, cat, maya, shout."""
import json
from pathlib import Path
S = """
# The hook
h1|n|.15|What if your mom secretly trained you as a wizard?
h2|n|.2|You're at school. You trip. Your whole lunch goes flying.
h3|shout|.05|Stoppo!
h4|n|.35|And it stops. In the air.
h5|n|.5|Spaghetti. Milk. Eleven meatballs. Just... hanging there.
h6|n|.4|Nobody moves. Nobody even chews.
h7|n|.5|You poke a meatball. It spins.
h8|n|.6|Then you pick your glasses up off the floor, you put them back on, and...
h9|n|.35|Splat.
h10|n|.8|All of it lands on the principal.
h11|shout|.4|Zippzy! Explain this!
h12|n|.5|And the problem is, you can't.
h13|n|.3|Because as far as you know, you are the most normal kid in the world.
h14|n|.4|You have a normal house. A normal cat. And a very, very normal mom.
# Normal life
s1|n|.7|Take mornings. Other kids eat cereal. You stir the soup.
s2|mom|.4|Seven times to the right. Never to the left.
s3|zip|.4|What happens if I go left?
s4|mom|.7|We don't go left.
s5|n|.6|The soup is purple. It hums. And sometimes, it burps out a star.
s6|n|.5|You thought that was just... soup.
b1|n|.6|Then there's sweeping. Other kids sweep the kitchen floor.
b2|n|.3|Your mom sends you to the backyard. With a helmet.
b3|mom|.4|Grip tight! Lean into the turns! And keep your feet off the grass!
b4|n|.5|You did wonder why sweeping needed a helmet.
b5|n|.4|But then you asked your friend Maya if her chores were weird too.
b6|maya|.35|Oh, so weird.
b7|n|.4|So. Normal.
f1|n|.6|Saturday is laundry day. And laundry day means the fitted sheet.
f2|n|.4|You know the one. It's got stretchy corners, and nobody on Earth can fold it.
f3|mom|.5|Again.
f4|n|.4|You've been practicing since you were four.
f5|n|.4|Corner into corner. Corner into corner. Flip, tuck, and squeeze.
f6|n|.5|And last spring, you finally did it. One perfect little square.
f7|n|.5|Mom cried for an hour. You figured she just really loved sheets.
t1|n|.6|And every single night, before bed, there's the tongue twister.
t2|zip|.4|Floppo, stoppo, mid-air droppo. Lighto, brighto, nighty-nighto!
t3|n|.4|Three times fast, or no bedtime story.
t4|n|.4|And then your lamp turns itself off. You assumed it was one of those smart bulbs.
g1|n|.6|And finally, the glasses. You've worn them since you were a baby.
g2|n|.35|And Mom has exactly one rule about them.
g3|mom|.35|Never, ever take them off at school.
g4|zip|.4|Because of my eyesight?
g5|mom|1.0|Sure.
g6|n|.6|So that was your life. Soup, sweeping, sheets, and a silly rhyme. Totally normal.
g7|n|.5|Until today. Until the meatballs.
# Testing it
w1|n|.8|So you walk home, and you play it back in your head. You tripped. Your glasses fell off. And you yelled...
w2|zip|.5|Stoppo.
w3|zip|.7|Wait. That's from the tongue twister.
w4|n|.5|You look left. You look right. Nobody. So you lift your glasses, just a little.
w5|n|.4|A leaf is falling from a tree.
w6|zip|.3|Stoppo.
w7|n|.6|The leaf stops.
w8|zip|.6|Okay. Um. Lighto?
w9|n|.6|Every street lamp on the whole road turns on. At three in the afternoon.
w10|n|.6|You put your glasses back on. Very, very slowly.
w11|zip|.4|Okay. Okay, okay, okay. That's a lot.
w12|tense|.6|What you don't notice is the man across the street. Grey suit. Grey hat.
w13|tense|.4|And in his hand, a little glass jar, that has just started to glow.
# The kitchen
k1|n|.7|You run home. You have exactly one question.
k2|zip|.3|Mom! Am I a...
k3|n|.6|And for the first time in your life, you actually look at your kitchen.
k4|n|.5|The dishes are washing themselves. The spoon is stirring on its own. The cat is reading the newspaper.
k5|zip|.7|Has it always been like this?
k6|n|.5|Mom snaps her fingers. Everything drops.
k7|mom|.5|Hi, sweetie! How was school?
k8|n|.5|And then Dad walks in. Dad has lived in this house for fifteen years.
k9|dad|.4|Wow. I really love that dishwasher.
k10|n|.6|You don't have a dishwasher.
k11|zip|.6|Mom. What's in the soup?
k12|mom|.4|Carrots.
k13|n|.5|The soup burps. A star floats out, and it winks at you.
k14|mom|.6|Old carrots.
k15|n|.5|And then she sends you to bed. It's four thirty.
# The substitute
c1|tense|.8|The next morning, there's a substitute teacher. Grey suit. Grey hat.
c2|grim|.5|Good morning, children. My name is Mister Grimble.
c3|grim|.5|Tell me. Has anyone here ever done something they couldn't explain?
c4|n|.5|The whole class turns around. And they all look at you.
c5|zip|.5|Nope!
c6|tense|.6|On his desk, there's a row of little jars. And inside every jar, there's a tiny light.
c7|tense|.5|One label says, Oliver, age ten. One says, Priya, age nine.
c8|tense|.5|And the last jar is empty. But it already has a label.
c9|tense|.6|It says, Zippzy.
c10|n|.7|You ask if you can go to the bathroom.
c11|n|.4|You do not go to the bathroom.
# Behind the washing machine
l1|n|.6|This time, you don't ask any questions. You go straight to the laundry room, to the little door behind the washing machine.
l2|n|.4|Mom always said it was just the boiler.
l3|n|.7|It is not the boiler.
l4|soft|.8|There are books all the way up to the ceiling. Candles, floating in the air. And on the wall, a big chart, with your name on it.
l5|n|.5|Stirring soup. That's potions. Sweeping. That's flying. The tongue twister? Those are spells.
l6|n|.5|And at the very bottom, the fitted sheet. Level ten. The hardest spell in the world.
l7|mom|.7|You weren't supposed to see this until you turned thirteen.
l8|zip|.6|I'm a wizard?
l9|mom|.5|You're a very good wizard. You've been training since you were two.
l10|zip|.4|I thought those were chores!
l11|mom|.6|They were also chores.
l12|zip|.6|Why didn't you just tell me?
l13|mom|.6|Because of Grimble. He steals magic from children. And he always finds the ones who show off.
l14|mom|.5|A kid who knows he's a wizard can't keep it a secret. But a kid who's just doing his chores? Nobody ever looks at him twice.
l15|zip|.5|And my glasses?
l16|mom|.4|They hold it all in. When they come off, his jars light up.
l17|soft|.8|Now, that should make you feel better. But it doesn't.
l18|soft|.5|Because you start thinking about the soup. And the backyard. And every single bedtime.
l19|soft|.5|Was any of that real? Or was your whole childhood just training?
l20|sad|.7|Did you even like doing those things with me?
l21|soft|1.1|Mom doesn't answer. She takes an old notebook off the shelf. It's your training log.
l22|soft|.6|Day two hundred and twelve. Levitation. Cancelled. He wanted to build a fort.
l23|soft|.6|Day three hundred and forty. Invisibility. Cancelled. We went to the beach.
l24|soft|.6|Day eight hundred and three. Dragons. Cancelled. He fell asleep on my arm, and I didn't want to move.
l25|soft|.7|You turn the page. Cancelled. Cancelled. Cancelled.
l26|mommy|.8|You were supposed to finish when you were seven. I just kept picking you.
l27|soft|1.1|And you hug her. For a very long time.
l28|n|1.3|Until the cat clears his throat.
l29|cat|.5|Sorry to interrupt. But the jar man has your friend.
l30|n|.8|The cat can talk. You'll deal with that later.
# To the rescue
r1|n|.7|It's Maya. She told Grimble that it was her. The meatballs, everything. She was covering for you.
r2|zip|.5|Then let's go get her!
r3|mom|.5|I can't. He can feel a grown wizard from a mile away. If I get close, he'll run, and he'll take every jar with him.
r4|n|.5|So it has to be you. And Mom hands you the broom.
r5|n|.6|And finally, you understand the helmet.
r6|cheer|.9|You're flying! You are actually flying!
r7|n|.4|Grip tight. Lean into the turns. Feet off the grass.
r8|n|.5|You hit one chimney. But still!
# The fight
x1|tense|.8|The cafeteria is dark. Maya is stuck inside a ring of grey smoke. And Grimble is waiting for you.
x2|grim|.5|There you are. The boy with the meatballs.
x3|zip|.4|Let her go.
x4|grim|.5|And who trained you, hmm? The Academy? The Masters of the North?
x5|zip|.8|My mom.
x6|n|.6|He laughs. And that is his first mistake.
x7|tense|.5|He throws a bolt of grey lightning, right at your face. And you take off your glasses.
x8|shout|.3|Stoppo!
x9|n|.5|It stops, one inch from your nose. So he throws a table.
x10|shout|.3|Floppo!
x11|n|.5|The table goes as soft as a noodle. So he throws chairs. He throws trays. He throws the entire salad bar!
x12|shout|.3|Lighto! Brighto!
x13|tense|.9|But he's old, and he's strong. And he opens the jar with your name on it.
x14|tense|.5|And you can feel your magic sliding out of you, like someone's pulling on a thread.
x15|weak|.6|Stoppo.
x16|tense|.8|Nothing.
x17|n|.8|And that's when you see it. On the lunch counter. A big pot of soup. And a spoon.
x18|soft|.6|Seven times to the right. Never to the left.
x19|n|.9|You go left.
x20|cheer|.9|And everything runs backwards! The magic pours out of the jar, and straight back into you!
x21|cheer|.4|Then the next jar pops. And the next one! Oliver's. Priya's. Hundreds of little lights, all going home.
x22|grimshout|.5|No! Those are mine!
x23|n|.4|Grimble runs at you. His big grey coat flies open. And you notice something.
x24|n|.5|It has corners. Four of them. Stretchy ones.
x25|zip|.7|Oh, I know this one.
x26|cheer|.4|Corner into corner! Corner into corner! Flip! Tuck! And squeeze!
x27|n|.8|And when the dust clears, there's one perfect little grey square on the floor.
x28|tiny|.5|Hey! Let me out of here!
x29|maya|.6|What was that?
x30|zip|.7|Chores.
# Home
e1|n|.9|That night, Mom puts Mister Grimble in the closet. Top shelf, between the towels.
e2|n|.4|And she's crying again. And this time, you know it was never about the sheets.
e3|dad|.6|Hey, who folded this? It's perfect!
e4|n|.5|Dad still has no idea. Nobody has the heart to tell him.
e5|mommy|.7|So. Tomorrow morning, we start your real training.
e6|zip|.6|Or, we could build a fort?
e7|soft|.8|Mom opens the notebook. And she writes just one word.
e8|soft|.7|Cancelled.
z1|n|1.6|The next day, at lunch, Maya trips. Her milk goes flying.
z2|n|.5|And it stops. In the air.
z3|n|.8|And this time, it wasn't you.
z4|zip|.8|Maya? What chores does your mom make you do?
z5|n|1.3|So, the next time your mom asks you to fold the laundry, maybe pay attention.
"""
out = []
for row in S.strip().splitlines():
    if row.startswith('#'): continue
    name, who, gap, text = row.split('|'); out.append([name, text, who, float(gap)])
assert len({r[0] for r in out}) == len(out)
Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(r) for r in out)+'\n]\n')
if __name__ == '__main__': print(len(out), 'lines', sum(len(r[1].split()) for r in out), 'words', sum(r[3] for r in out), 's of gaps')
