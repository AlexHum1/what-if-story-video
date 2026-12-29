"""The whole film's script: id, narration, silence before it, then a note on the picture. Writes script.json.
Alex's script is the source; keep the words in step with it. h is the opening, a the flight, b to e the eleven days in the order of the chapters.
The narrator is recorded one PART at a time in a single take, then cut into lines. SAY respells names for the voice only; captions keep the real spelling."""
import json, re
from pathlib import Path
SAY = {'Juliane': 'Yuliahna', 'Koepcke': 'Kepka', 'Lima': 'Leema'}
L = [
 ('h1', 'Juliane Koepcke is seventeen years old, and she is falling out of the sky.', 1.0),  # Juliane drops through storm cloud, strapped to a row of seats. Wind roars. Small text: "Dramatized. Inspired by a true story."
 ('h2', "She's about to hit the jungle. And somehow, she'll live.", 0.4),  # The cloud opens. Giant green treetops rush up at her.
 ('h3', 'But something down there is already hungry.', 0.45),  # Quick cuts: a jaguar's eyes, a snake as thick as a tree trunk, jaws bursting out of a river.
 ('h4', 'It will take her eleven days to get out.', 1.6),  # The leaves swallow her. Black. Title.
 ('a1', "It's Christmas Eve, 1971. Ninety-two people are on a flight out of Lima, Peru. It should take less than an hour.", 4.2),  # A four-propeller airliner, tiny over an endless green canopy.
 ('a2', "Juliane has the window seat, near the back. Her mother, Maria, is beside her. They're on their way to see her father for Christmas.", 0.5),  # Juliane at the window, Maria next to her. Wrapped presents overhead.
 ('a3', "Both her parents are zoologists. Her mother studies birds. They've lived in this rainforest, and Juliane has lived there with them.", 0.5),  # A bird crosses far below the wing. Both of them follow it with their eyes.
 ('a4', "They taught her one rule. If you're ever lost in the jungle, find moving water, and follow it. Water leads to people.", 0.5),  # A thin silver river winds through the trees below.
 ('a5', 'Then the window goes dark.', 1.0),  # A wall of black cloud, lit from inside.
 ('a6', 'The plane begins to shake. Bags fall. The Christmas presents fall.', 0.5),  # Parcels tumble down the aisle. The cabin lights flicker.
 ('a7', 'Hopefully, her mother says, this goes all right.', 0.7),  # Maria: "Hopefully, this goes all right."
 ('a8', 'Lightning hits the right wing.', 0.9),  # White flash outside Juliane's window.
 ('a9', "For a second, there's no sound at all.", 1.0),  # Silence. Their hands on the armrest.
 ('a10', 'Then the plane comes apart.', 1.2),  # The cabin splits open to the sky. Then only Juliane's row, falling.
 ('a11', 'She falls about two miles. The row of seats spins above her, like a seed from a maple tree.', 1.4),  # The spinning seats, seen from far below.
 ('a12', 'The trees do the rest.', 1.2),  # Branches, vines and leaves break the fall. Black.
 ('b1', 'She wakes to dripping water.', 3.5),  # DAY 1. Juliane opens her eyes under the seats, in green light.
 ('b2', 'Her collarbone is broken. One of her sandals is gone. So are her glasses, and without them, everything past her hand is a blur.', 0.5),  # Her view: soft green shapes. The camera climbs a trunk as wide as a house.
 ('b3', 'The seat beside her is empty.', 0.5),  # The empty seat belt.
 ('b4', 'She calls for her mother.', 0.5),  # Juliane: "Mama!" It echoes. Birds scatter.
 ('b5', 'Only the jungle answers.', 0.5),  # Juliane alone, tiny between the roots.
 ('b6', "She searches until she can't stand. All she finds is a bag of candy, and a flare gun with two flares.", 0.5),  # She ties her bad arm in a sling and counts the flares.
 ('b7', "Two chances to be seen. She can't waste either one.", 0.5),  # The flares go into her pocket.
 ('b8', 'Then she hears it. Water.', 0.5),  # DAY 2. A thin stream between giant ferns.
 ('b9', 'Find moving water, and follow it. So she walks.', 0.5),  # She steps in and starts downstream, testing the ground with her one sandal.
 ('b10', 'But the stream runs under a fallen tree, and the tree is moving.', 0.5),  # The bark ripples. It is covered in ants as long as her thumb.
 ('b11', 'They pour down onto her. Every bite burns like a lit match.', 0.5),  # Ants cover her shoulders. She thrashes.
 ('b12', 'She throws herself into the water, and holds her breath until they let go.', 0.5),  # Underwater, ants drift off her in a cloud.
 ('b13', "By the third day, she's found a rhythm. One candy. Walk. Rest. Walk.", 0.5),  # DAY 3. Quick shots of walking, each in a stranger part of the jungle.
 ('b14', "She can't see far. So she listens. She grew up with these birds.", 0.5),  # She closes her eyes. Birdsong fills the sound.
 ('b15', 'Then the birds stop singing.', 0.5),  # Every sound cuts out. Juliane freezes.
 ('b16', 'There are tracks in the mud beside her own. Each one is wider than her hand.', 0.5),  # She lays her hand inside a paw print.
 ('b17', "And they're still filling with water. They're fresh.", 0.5),  # Water seeps into the print.
 ('b18', 'Behind her, the leaves open.', 0.5),  # A huge blurred shape steps out, then comes into focus: a jaguar with a torn ear.
 ('b19', "If she runs, she's food.", 0.5),  # They stare at each other. Its shoulders drop.
 ('b20', 'So she makes herself big. She lifts a branch over her head, and she screams at it.', 0.5),  # Juliane: "Get back! Get back!"
 ('b21', 'The jaguar tilts its head. Then it walks away, slowly, as if it has all the time in the world.', 0.5),  # It melts into the leaves.
 ('b22', "That night she doesn't sleep. Because it hasn't left.", 0.5),  # Two eyes shine in the dark, then blink out.
 ('c1', 'On day four, the stream disappears into a flooded forest. The water is black, and it comes up to her chest.', 0.5),  # DAY 4. Drowned trees, still water, mist.
 ('c2', "She's tied a strip of metal from the plane to a pole. It's the only weapon she has.", 0.5),  # She wades with a spear held high in her good hand.
 ('c3', 'Halfway across, something slides past her leg.', 0.5),  # Ripples, with no wind.
 ('c4', "It keeps sliding. It doesn't end.", 0.5),  # Underwater: endless patterned coils pass behind her.
 ('c5', "The anaconda is as long as a bus. And it's already around her.", 0.5),  # The coils close. Juliane is lifted off her feet.
 ('c6', 'Every time she breathes out, it squeezes tighter.', 0.5),  # Her face. The spear slips and sinks.
 ('c7', 'She has one hand free, and one thing she can reach.', 0.5),  # Her fingers find the flare gun.
 ('c8', 'She fires it into the water.', 0.5),  # Red light explodes under the surface.
 ('c9', 'The snake lets go.', 0.5),  # Coils whip away. Juliane bursts up, gasping.
 ('c10', "She's alive. But now, she has one flare.", 0.5),  # She holds up the last one.
 ('c11', 'The next morning, she hears an engine.', 0.5),  # DAY 5. Juliane looks up sharply.
 ('c12', "A search plane. It's right above her.", 0.5),  # A shadow flickers over the leaves.
 ('c13', 'She runs for a gap in the trees. She loads the last flare. She aims.', 0.5),  # Juliane running, falling, getting up.
 ('c14', 'And she stops. The leaves are too thick. The flare would never get through.', 0.5),  # The barrel lowers.
 ('c15', 'So she stands there, and listens to it fly away.', 0.5),  # The engine fades. She sinks to the ground.
 ('c16', 'Nobody can see her from the sky. If she wants to be found, she has to climb.', 0.5),  # She looks up at the tallest tree.
 ('c17', 'Day six. Two hundred feet up, she breaks through the roof of the jungle.', 0.5),  # DAY 6. Juliane's head comes out above a sea of green.
 ('c18', "Even without her glasses, she can see where the water goes. A waterfall, taller than any building she's ever stood under. And past it, a river.", 0.5),  # The great waterfall, rainbows and circling birds.
 ('c19', "What she doesn't see is the nest.", 0.5),  # Behind her: a nest the size of a car, and a chick.
 ('c20', 'The eagle hits her from behind.', 0.5),  # A giant harpy eagle slams into her. She drops, and catches a branch with her good hand.
 ('c21', "It comes around again, claws first. They're longer than her fingers.", 0.5),  # The eagle folds its wings and dives.
 ('c22', "She isn't going to win this one. So she does the only thing left. She grabs a vine, and lets go of the tree.", 0.5),  # The eagle's claws close on empty air.
 ('c23', 'It holds, almost all the way down.', 0.5),  # She swings, the vine snaps, and she drops into the pool above the falls.
 ('c24', 'Almost.', 0.5),  # The current takes her. She goes over the edge.
 ('d1', "She wakes up behind the waterfall, in a cave she can't explain.", 0.5),  # DAY 7. Blue light moves over wet stone.
 ('d2', 'Everything in it is glowing.', 0.5),  # Glowing fungus covers the walls like stars.
 ('d3', 'She has a fever now. The cut on her arm is infected, and the candy is gone.', 0.5),  # An empty wrapper. Juliane shivers.
 ('d4', "It's the first time she's stopped moving in a week. And there's nothing left to do but think.", 0.5),  # She sits against the wall, knees up.
 ('d5', 'About the empty seat.', 0.5),  # The empty seat belt, for one second.
 ('d6', "She could stay here. It's dry. Nothing can reach her.", 0.5),  # Her eyes start to close.
 ('d7', 'Then, outside, a bird starts to sing.', 0.5),  # One clear call over the roar of the falls.
 ('d8', 'And she knows which one it is.', 0.5),  # She lifts her head and listens.
 ('d9', 'She gets up.', 0.5),  # DAY 8. Sunlight through falling water. She walks out into it.
 ('d10', 'Below the falls, the stream has become a river. Too wide to cross, and too fast to swim.', 0.5),  # The wide brown river.
 ('d11', 'So she ties three logs together with vines, and lets the water do the walking.', 0.5),  # She pushes off on a raft.
 ('d12', 'For one whole day, nothing tries to kill her.', 0.5),  # Pink dolphins roll beside her. Red and blue parrots cross the sky.
 ('d13', 'On day nine, she sees a log in the water.', 0.5),  # DAY 9. Morning mist. A long blurred shape floats ahead.
 ('d14', 'She squints at it. The log opens its eyes.', 0.5),  # Two eyes, set very far apart.
 ('d15', "It's a black caiman, and it's longer than her raft.", 0.5),  # It sinks without a sound.
 ('d16', 'It comes up underneath her.', 0.5),  # The raft explodes upward. Juliane hits the water.
 ('d17', "She can't outswim it. But she can still climb.", 0.5),  # She hauls herself onto half the raft. The jaws snap shut behind her foot.
 ('d18', 'It lunges again. She waits until she can see down its throat, and she jams a broken log between its jaws.', 0.5),  # The jaws clamp on the log. She holds on, face to face with it.
 ('d19', 'It rolls. The log cracks. And the river throws them both into the rapids.', 0.5),  # White water, teeth, wood, sky.
 ('d20', 'When she crawls out onto the bank, the raft is gone. So is the caiman.', 0.5),  # Juliane lies on the stones, breathing.
 ('d21', 'But across the river, something with a torn ear is watching.', 0.5),  # The jaguar steps into the water and starts to swim.
 ('e1', 'Day ten. She can barely stand. And there, on the riverbank, is a boat.', 0.5),  # DAY 10. Dusk. She touches it to be sure it's real.
 ('e2', "A path leads up from it, to a small hut. There's no one inside.", 0.5),  # A hut on stilts, dark and empty.
 ('e3', 'But somebody uses this boat. Somebody is coming back.', 0.5),  # She almost laughs.
 ('e4', 'Just not tonight.', 0.5),  # Thunder. Behind her, the birds go quiet.
 ('e5', "It has followed her for seven days. It's done waiting.", 0.5),  # The jaguar walks out of the rain.
 ('e6', "This time, being big doesn't work.", 0.5),  # She raises a paddle and shouts. It keeps coming.
 ('e7', 'It hits the door as she gets it closed. Once. Twice.', 0.5),  # The door bulges. The hinges tear.
 ('e8', 'On the third hit, the door comes down.', 0.5),  # Splinters. The jaguar fills the doorway.
 ('e9', 'She swings the paddle. It snaps it in half.', 0.5),  # She falls back against the wall.
 ('e10', "She has one flare left. She's been saving it for a plane.", 0.5),  # The flare gun shakes in her hand.
 ('e11', "There isn't going to be a plane.", 0.5),  # Her hand goes still.
 ('e12', "She lets it come close. Closer than she's ever let anything come.", 0.5),  # The jaguar's eyes. Its breath fogs the barrel.
 ('e13', 'And she fires into the floor between them.', 0.5),  # The hut fills with red fire and smoke.
 ('e14', "The jaguar turns, and it runs. And it doesn't come back.", 0.5),  # It vanishes into the rain, a red glow behind it.
 ('e15', 'Juliane sits in the smoke until the sun comes up.', 0.5),  # Rain stops. Gold light through the broken door.
 ('e16', 'On day eleven, she hears voices. Real ones.', 0.5),  # DAY 11. Juliane lifts her head.
 ('e17', 'The men who work this forest have come back to their hut. When they see her, they stop. At first, they think she might be a spirit from the water.', 0.5),  # Three men stand still at the edge of the clearing.
 ('e18', 'She tells them her name.', 0.5),  # Juliane: "My name is Juliane."
 ('e19', 'They feed her. They treat her wounds. And they take her down the river, to people.', 0.5),  # A canoe carries her downriver, wrapped in a blanket.
 ('e20', 'Ninety-two people got on that plane. Juliane was the only one who came home. Her mother was among the ninety-one who died.', 0.5),  # The river from above. "92 on board. 1 survivor."
 ('e21', 'She became a biologist, like her parents.', 0.5),  # Years later, an adult Juliane from behind, on a forest path.
 ('e22', 'And she went back to that same rainforest, to help protect it.', 0.5),  # She stops, and listens. The whole canopy is singing. End.
]
L = [(i, t, 'nar', g) for i, t, g in L]
def spoken(t): return re.sub(r'\w+', lambda m: SAY.get(m[0], m[0]), t)
def group(c, sizes):
    ids = [l[0] for l in L if l[0][0] == c]; out = []
    for n in sizes: out.append(tuple(ids[:n])); ids = ids[n:]
    while ids: out.append(tuple(ids[:4])); ids = ids[4:]
    return out
PARTS = group('h', [2, 2])+group('a', [2, 2, 2, 3, 3])+[p for c in 'bcde' for p in group(c, [])]
if __name__ == '__main__':
    Path(__file__).with_name('script.json').write_text('[\n'+',\n'.join(json.dumps(l) for l in L)+'\n]\n'); print(sum(len(l[1].split()) for l in L), 'words,', len(PARTS), 'parts')
