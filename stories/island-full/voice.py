"""Narration with Qwen3-TTS (Apache 2.0), speaker Aiden for every part, acted differently per speaker.
Usage: python voice.py MODEL_DIR RAW_DIR [line[=seed] ...]. Finished lines are skipped unless named."""
import json, sys, time
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
here = Path(__file__).parent
MOOD = {
 'n': 'Narrate a funny cartoon story to one friend. Curious and playful, warm, conversational, with natural pauses and comic timing.',
 'soft': 'Narrate softly and warmly, touched, slowing down, a tender moment in a story.',
 'tense': 'Narrate a suspenseful moment to a friend. Low, hushed and mysterious, but still natural.',
 'cheer': 'Narrate a thrilling, triumphant moment. Very excited and joyful, full of energy.',
 'shout': 'Shout it loudly and suddenly, alarmed.',
 'mom': 'Speak as a warm, brisk, slightly secretive mother. Gentle, higher voice, friendly.',
 'mommy': 'Speak as a loving mother, soft, tender and a little emotional, with a smile.',
 'zip': 'Speak as a surprised, curious young boy. Lighter, higher voice, natural and funny.',
 'sad': 'Speak as a hurt young boy, quiet and sad, close to tears.',
 'weak': 'Speak weakly, tired and frightened, almost a whisper.',
 'grim': 'Speak as a polite, sinister old teacher. Low, slow, smooth and creepy.',
 'grimshout': 'Shout furiously in a deep voice, desperate and enraged.',
 'tiny': 'Speak in a tiny, high, squeaky, outraged voice.',
 'dad': 'Speak as a cheerful, clueless dad, delighted and impressed.',
 'cat': 'Speak in a dry, bored, very posh voice.',
 'rubyshout': 'Shout as a scared young girl calling a friend. High, loud and urgent.',
 'captain': 'Shout an emergency order through a loudspeaker, urgent, deep and loud.',
 'rubysad': 'Speak as a hurt, upset young girl. Light voice, a little shaky, holding back tears.',
 'rubysoft': 'Speak as a gentle young girl, quiet, honest and tender. Light, soft voice.',
 'ruby': 'Speak as a friendly, amused young girl. Light, quick voice.'}
model, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(exist_ok=True)
only = dict((a.split('=')+['5'])[:2] for a in sys.argv[3:])
torch.set_num_threads(4)
tts = Qwen3TTSModel.from_pretrained(model, device_map='cpu', dtype=torch.float32)
for name, text, who, _ in json.loads((here/'script.json').read_text()):
    f = out/f'{name}.wav'
    if (only and name not in only) or (not only and f.exists()): continue
    t = time.time(); torch.manual_seed(int(only.get(name, 5)))
    # 12.5 tokens a second; the ceiling only stops a take that runs away
    w, sr = tts.generate_custom_voice(text=text, language='English', speaker='Aiden', instruct=MOOD[who], max_new_tokens=int(40+len(text)*1.5))
    sf.write(f, w[0], sr); print(name, round(len(w[0])/sr, 2), 's in', round(time.time()-t, 1), flush=True)
