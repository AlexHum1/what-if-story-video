"""Trial of a more natural read: Aiden reads whole paragraphs in one go (audio only, not used in the film). Seed 7 was the chosen take. Paths are for the machine it ran on."""
import glob,sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
P={'q1':"So this giant wave slams into the ship, everybody's running, and you slip right off the edge. But somebody grabs your hand! Next thing you know, you're waking up on a tiny island, and the only other person there? Yeah, it's your crush.",
'q2':"Okay, let's back up a few hours. It's the big school trip, and the whole school's on this one gigantic ship with a pool and a pizza bar and a teacher who's already seasick. And then there's Ruby. You've liked Ruby for two whole years, and so far you've said exactly zero words to her."}
M={'a':"Quickly tell this story out loud to a friend, off the cuff, like it just popped into your head. Relaxed, natural, everyday talking. Vary the pace: rush through the exciting bits, slow down for the funny ones. Not an announcer, not reading.",
'b':"Casual YouTube storyteller talking to one person. Warm and natural, thoughts flowing into each other, light amusement in the voice, small real pauses. Understated."}
torch.set_num_threads(4)
t=Qwen3TTSModel.from_pretrained(glob.glob('/root/.cache/huggingface/hub/models--Qwen*/snapshots/*')[0],device_map='cpu',dtype=torch.float32)
for s in (5,11,7):
  for m in 'a':
    for p in P:
        q=time.time();torch.manual_seed(s);w,sr=t.generate_custom_voice(text=P[p],language='English',speaker='Aiden',instruct=M[m],max_new_tokens=500)
        sf.write(f'/home/user/natural/{p}_{m}{s}.wav',w[0],sr);print(p,m,s,round(len(w[0])/sr,1),'s in',round(time.time()-q),flush=True)
