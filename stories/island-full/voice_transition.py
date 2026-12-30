"""Trial of panicked to normal over 33 s (audio only, not used in the film). Shared clip: voice_scared.py mood b seed 21, then x seed 21, then y seed 5, at 0, -1.5 and -2.5 dB."""
import glob,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
A="Next thing you know, you're waking up on a tiny island. And the only other person there? It's your crush."
B="Okay, let's back up a few hours. It's the big school trip, and the whole school's on this one gigantic ship with a pool, a pizza bar, and a teacher who's already seasick. And then there's Ruby. You've liked Ruby for two whole years, and you've said exactly zero words to her."
J=[('w',A+' '+B,"Start shaken and out of breath, just after a terrifying accident, still a little high and tense. Calm down bit by bit, become surprised and flustered at the word crush, then settle into a warm, playful, smiling voice, telling a funny story to a friend."),
('x',A,"Shaken and out of breath, just after a terrifying accident. Voice still high, slowly calming down, confused, then surprised and flustered at the end."),
('y',B,"Tell a funny story to a friend, relaxed and warm, with a smile in the voice. Playful and lively, amused by the seasick teacher, then dreamy about Ruby, then embarrassed and laughing at yourself.")]
torch.set_num_threads(4)
t=Qwen3TTSModel.from_pretrained(glob.glob('/root/.cache/huggingface/hub/models--Qwen*/snapshots/*')[0],device_map='cpu',dtype=torch.float32)
for s in (21,7,5):
  for n,x,m in J:
        q=time.time();torch.manual_seed(s);w,sr=t.generate_custom_voice(text=x,language='English',speaker='Aiden',instruct=m,max_new_tokens=450)
        sf.write(f'/home/user/natural/{n}_{s}.wav',w[0],sr);print(n,s,round(len(w[0])/sr,1),'s in',round(time.time()-q),flush=True)
