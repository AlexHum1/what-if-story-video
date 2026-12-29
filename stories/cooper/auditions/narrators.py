import sys,time;sys.path.insert(0,'/tmp')
from txt import P;import soundfile as sf,torch
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4);m=Qwen3TTSModel.from_pretrained('/tmp/tts/design',device_map='cpu',dtype=torch.float32)
D={'deep':'An American man in his fifties with a deep, warm, slightly rough voice. He narrates a true crime documentary the way he would tell a friend: relaxed, natural pacing, quiet and serious.',
'plain':'An American man in his late thirties with a clear, low, everyday voice, like the host of a serious investigative podcast. Natural and conversational, understated, never theatrical.',
'woman':'An American woman in her forties with a low, calm, intelligent voice, like the host of a serious true crime podcast. Natural and conversational, understated, never theatrical.'}
for n,d in D.items():
    torch.manual_seed(3);q=time.time();w,sr=m.generate_voice_design(text=[' '.join(P)],instruct=[d],language=['English'],max_new_tokens=700);sf.write(f'/tmp/tts/aud/design-{n}_x_0.wav',w[0],sr);print(n,round(len(w[0])/sr,1),'s in',round(time.time()-q),flush=True)
