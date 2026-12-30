"""Trial of a scared, urgent opening read as one paragraph (audio only, not used in the film). Shared takes: mood a seed 5 (3-scared), mood b seed 21 (4-panicked)."""
import glob,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
P={'s1':("A giant wave slams into the ship! Everybody's screaming, everybody's running, and you slip right off the edge! But then somebody grabs your hand!",
 ["Terrified and breathless, in the middle of a disaster. Voice trembling with fear, urgent, fast, high pitched, gasping, almost screaming.",
  "Very scared and panicked, telling it as it happens. Urgent, rushing, voice rising with fear, wide-eyed, then a gasp of relief at the end."]),
's2':("Next thing you know, you're waking up on a tiny island. And the only other person there? Oh no. It's your crush!",
 ["Start dazed, soft and confused, full of wonder, then build curiosity, then burst into flustered, giddy, embarrassed excitement at the end."]),
's3':("Okay, let's back up a few hours. It's the big school trip, and the whole school's on this one gigantic ship with a pool and a pizza bar and a teacher who's already seasick!",
 ["Cheerful, excited kid telling a friend about the best trip ever. Bright, smiling, bouncy, laughing a little at the end."]),
's4':("And then there's Ruby. You've liked Ruby for two whole years, and so far you've said exactly zero words to her.",
 ["Start dreamy, soft and lovestruck with a sigh, then turn shy, embarrassed and funny, laughing at yourself at the end."])}
torch.set_num_threads(4)
t=Qwen3TTSModel.from_pretrained(glob.glob('/root/.cache/huggingface/hub/models--Qwen*/snapshots/*')[0],device_map='cpu',dtype=torch.float32)
for s in (7,5,11,21):
  for p,(x,ms) in list(P.items())[:1]:
    for i,m in enumerate(ms):
        q=time.time();torch.manual_seed(s);w,sr=t.generate_custom_voice(text=x,language='English',speaker='Aiden',instruct=m,max_new_tokens=300)
        sf.write(f'/home/user/natural/{p}_{"ab"[i]}{s}.wav',w[0],sr);print(p,"ab"[i],s,round(len(w[0])/sr,1),'s in',round(time.time()-q),flush=True)
