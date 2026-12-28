"""DRAFT for the full 10 to 15 minute video, not recorded yet; waiting for Alex's go-ahead. The narration. Writes script.json: [name, spoken text, speaker, seconds of silence before it].
Speakers are moods for the one narrator (Aiden); see voice.py. The a lines are the hook: the premise must be clear inside 15 seconds."""
import json
from pathlib import Path
S = """
# The hook
a1|tense|.12|A giant wave hits the ship. Everybody runs.
a2|shout|.1|Hold on!
a3|cheer|.1|You slip, you fall, and somebody grabs your hand.
a4|n|.15|You wake up on a tiny island. No phone. No map. And the only other person here...
a5|n|.1|is your crush.
# Before the wave
b1|n|1.0|Okay. Let's go back a few hours.
b2|n|.4|It's the big school trip. The whole school is on one gigantic ship. There's a pool, a pizza bar, and a teacher who's already seasick.
b3|n|.5|And there's Ruby.
b4|n|.4|You've liked Ruby for two years. And in two years, you've said exactly zero words to her.
b5|n|.5|Not even hi. You practiced hi. In the mirror. It didn't go well.
b6|n|.5|So today's the day. You walk up to her. You take a deep breath. You open your mouth, and...
b7|captain|.2|Everyone to the lifeboats!
b8|tense|.4|The wave is as tall as a building. The ship tips over. People slide across the deck.
b9|n|.4|Everybody makes it into the lifeboats. Everybody, except two.
b10|tense|.4|You're hanging off the railing. Ruby grabs your hand. And then the railing snaps.
# Day 1
c1|n|.9|Day one. You wake up with seaweed on your head, and you're still holding her hand.
c2|n|.4|This is it. Two years of waiting. Say something cool.
c3|zip|.5|I like... sand.
c4|ruby|.7|Great. We have a lot of it.
c5|n|.6|You check your pockets. You've got one wet sock, half a cookie, and a library card.
c6|ruby|.4|When do you think they'll find us?
c7|n|.5|Nobody knows. Nobody even knows this island exists.
c8|n|.5|So Ruby scratches one line into a palm tree. Day one.
# Learning to survive
d1|n|.8|Day three. You're hungry. There are about a hundred coconuts, and all of them are up there.
d2|n|.4|You throw a rock. You miss. You throw a shoe. The shoe stays up there forever.
d3|n|.4|So you kick the tree.
d4|zip|.8|Ow.
d5|ruby|.5|Well. That's lunch.
d6|n|.7|Day nine. You make a fire. Well, she makes the fire. You make the smoke.
d7|n|.7|Day fourteen. You go exploring. The jungle is dark, and it's full of noises.
d8|n|.4|You find a cave. And inside the cave, something moves.
d9|tense|.5|It has claws. Huge claws. And it's coming closer. And closer.
d10|shout|.3|Run!
d11|n|.7|It's a crab. He's about as big as a sandwich.
d12|n|.6|You run anyway. You run all the way back to the beach.
d13|n|.5|And that night, the crab steals your dinner.
d14|shout|.3|Hey! That's my fish!
d15|n|.3|You both chase him around the island for an hour. He's really fast, and he only goes sideways.
d16|ruby|.6|Okay, I respect him. Can we keep him?
d17|n|.5|You name him Pinchy. You'll find out why.
d18|zip|.6|Ow!
# Trying to get home
e1|n|.8|Day thirty-one. It's time to get rescued. You collect every rock on the island, and you write one giant word on the beach. Help.
e2|n|.5|And that afternoon, a plane flies over!
e3|cheer|.3|You jump! You scream! You wave your one wet sock!
e4|n|.5|The plane slows down. It looks at your sign. And it flies away.
e5|zip|.6|Why would they leave?
e6|n|.6|Then you see Pinchy. Pinchy has been moving the rocks. And your giant sign now says...
e7|ruby|.4|Kelp.
e8|n|.6|They thought you were selling seaweed.
f1|n|.8|Day forty-four. Plan B. You build a raft. It takes you a whole week. It's got a sail, a flag, and a seat for Pinchy.
f2|cheer|.4|You push it into the water, and it floats! It actually floats!
f3|n|.5|And that's when you meet an old friend.
f4|tense|.5|It's a shark. And he hasn't had breakfast.
f5|n|.4|He eats the sail. He eats the flag. He eats the entire back half of the raft.
f6|shout|.3|Paddle! Paddle!
f7|n|.5|You make it back to the beach, on one single log. You were gone for four minutes.
f8|ruby|.6|So, we live here now.
# A home
g1|n|.8|And here's the weird part. It gets kind of fun.
g2|n|.4|Day fifty-two. You build a house. A real one, with a roof, and a porch, and a doorbell.
g3|n|.4|The doorbell is Pinchy.
g4|n|.5|You invent a sport called coconut bowling. Ruby wins every single time.
g5|n|.4|You make up a secret handshake. Clap, clap, bump, crab.
g6|n|.5|You even learn to fish. Well, you learn to fall in the water near fish.
g7|soft|.6|And at night, you talk. About everything. She's scared of thunder. You're scared of escalators. She doesn't laugh.
g8|ruby|.6|Okay, I laughed a little.
# The storm and the fight
h1|tense|.9|Day sixty-three. The sky turns black.
h2|tense|.4|The wind takes the porch. Then the roof. Then the whole house just lifts up, and flies away.
h3|n|.6|In the morning, there's nothing left but the doorbell.
h4|n|.6|You're tired. You're wet. And you both say things you don't mean.
h5|ruby|.4|You said you tied the roof down!
h6|zip|.3|You said it didn't need tying!
h7|rubysad|.5|You know what? I wish I'd washed up here with anybody else.
h8|sad|.8|Fine.
h9|n|.6|Ruby draws a line in the sand. Her side. Your side.
h10|n|.5|Day sixty-four. Nobody talks. Pinchy walks back and forth, delivering very angry notes.
h11|n|.5|Day sixty-five. Nobody talks. And then, that night, there's thunder.
h12|soft|.7|And you remember. She's scared of thunder.
h13|soft|.5|So you walk up to the line. You take a deep breath. And you finally say the word.
h14|zip|.9|Hi.
h15|rubysoft|1.2|Hi.
h16|soft|.6|And you sit there together until the storm is over. And in the morning, the line is gone.
# The best days
i1|n|.8|Day seventy. You build a new house. And this time, you both tie the roof.
i2|n|.5|Day seventy-six is Ruby's birthday. You make her a cake. It's sand. It's completely sand.
i3|ruby|.5|You really do like sand.
i4|n|.5|And up on the palm tree, there are so many lines now that you kind of stopped counting.
i5|soft|.6|It's funny. You used to look at the ocean and think, please, somebody find us.
i6|soft|.5|And now you look at the ocean, and you think, maybe not today.
# The glasses
j1|tense|1.0|Then, on day ninety-seven, you're out walking on the beach, and something in the sand starts to glow.
j2|n|.5|You dig. And you pull out a pair of glasses. They're yellow. They're shaped like lightning. And they're humming.
j3|n|.5|So, obviously, you put them on.
j4|cheer|.9|And you shoot straight up into the sky!
j5|cheer|.4|You can fly! You're faster than the birds! You're higher than the clouds!
j6|cheer|.4|You point at a rock, and lightning comes out of your finger!
j7|zip|.4|Sorry, rock!
j8|n|.7|And from way up here, you can see something you've never seen before. Lights. A city.
j9|n|.6|Home.
j10|n|.8|It was there the whole time. You could pick up Ruby, and be there in ten minutes. You could save you both. Tonight.
j11|soft|.7|So why aren't you happy?
j12|soft|.7|Because at home, Ruby sits at a different table. At home, there's no Pinchy. No handshake. No talking until the stars go out.
j13|soft|.5|At home, you're just the kid who never said hi.
j14|ruby|.8|Hey! What did you find?
j15|n|.6|You hide the glasses behind your back.
j16|zip|.6|Um. Sand.
# The secret
k1|n|.9|Day ninety-eight. You tell yourself it's just one more day.
k2|n|.5|You use your powers in secret. You catch forty fish in one minute.
k3|ruby|.4|How did you catch forty fish?
k4|zip|.5|Patience.
k6|n|.5|But that night, you can't sleep. And you hear Ruby outside, talking to Pinchy.
k7|rubysoft|.7|My little brother turns six tomorrow. I promised I'd be there.
k8|rubysoft|.7|I love it here, Pinchy. I really do. But I miss my mom. I miss her so much.
k9|soft|1.0|And your stomach drops. Because you could have taken her home last night.
k10|n|.6|You weren't saving anybody. You were just keeping her.
k11|n|.6|Tomorrow. You'll tell her everything tomorrow.
# Day 100
l1|tense|1.0|Day ninety-nine. You practice what to say. All day. In the mirror. It doesn't go well.
l2|tense|.6|And then the ground starts to shake.
l3|n|.6|You know that big green mountain in the middle of the island?
l4|tense|.5|It's not a mountain.
l5|cheer|.7|Day one hundred. The volcano explodes!
l6|tense|.3|Rocks are falling from the sky. Lava is pouring down through the trees. The house is gone. The beach is getting smaller.
l7|ruby|.3|Zippzy! We're trapped!
l8|n|.4|There's lava on one side. There's a shark on the other. And there's nowhere left to run.
l9|n|.6|So you reach into your pocket.
l10|zip|.5|Ruby, I have to tell you something. I found these three days ago. I can fly. I could have taken us home, and I didn't.
l11|rubysad|.8|Why?
l12|zip|.7|Because I didn't want it to end.
l13|n|.8|She looks at you. She looks at the lava.
l14|ruby|.5|Can we talk about this in the air?
l15|n|.6|You put on the glasses. You grab her hand. She grabs Pinchy. And you jump.
l16|tense|.6|And you fall.
l17|cheer|.9|And you fly!
l18|cheer|.4|A giant rock comes flying at you. You point your finger. Boom!
l19|cheer|.4|Lava on the left! Smoke on the right! And you shoot out through the top of the cloud, straight into the sunshine!
l20|n|.7|Down below, the shark watches you go. He looks kind of sad about it.
# Going home
m1|soft|.9|It's quiet up here. And Ruby still hasn't said anything.
m2|zip|.6|I'm really sorry. You missed your brother's birthday, because of me.
m3|rubysoft|.8|I have to tell you something too.
m4|n|.5|She opens her bag. And she takes out a flare. A real one. The kind that calls for help.
m5|rubysoft|.6|I found it on day sixty-six. The morning after you said hi.
m6|n|.8|You look at her. She looks at you.
m7|rubysoft|.6|I didn't want it to end either.
m8|n|.9|And you both laugh so hard, you almost drop the crab.
m9|cheer|.7|And then she fires it into the sky, just for fun. And everybody in the whole city looks up!
m10|soft|.6|Ruby's mom runs so fast, she loses a shoe. And her little brother saved her a piece of cake.
m11|n|.4|It's real cake. It's not even sand.
# Monday
n1|n|1.1|And then, it's Monday. Lunch.
n2|n|.5|Your glasses are in your pocket. You're sitting at your old table. Alone.
n3|soft|.5|And Ruby's way over there. At her old table. With her old friends. Just like before.
n4|soft|.6|So, that's it. It's over.
n5|n|.9|And then, a coconut rolls across the floor. And it stops right at your foot.
n6|ruby|.8|Is this seat taken?
n7|n|.6|Clap. Clap. Bump. Crab.
n8|n|.7|You didn't need an island. You didn't even need the glasses.
n9|soft|.6|You just needed to say hi.
n10|zip|1.0|Pinchy, no! That's the principal's fish!
"""
out = []
for row in S.strip().splitlines():
    if row.startswith('#'): continue
    name, who, gap, text = row.split('|'); out.append([name, text, who, float(gap)])
assert len({r[0] for r in out}) == len(out)
Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(r) for r in out)+'\n]\n')
if __name__ == '__main__': print(len(out), 'lines', sum(len(r[1].split()) for r in out), 'words', sum(r[3] for r in out), 's of gaps')
