import time,soundfile as sf,torch
from qwen_tts import Qwen3TTSModel
T="Miss, you'd better look at that note. I have a bomb."
torch.set_num_threads(4);m=Qwen3TTSModel.from_pretrained('/tmp/tts/design',device_map='cpu',dtype=torch.float32)
D={'cold':'A man in his mid forties with a very low, gravelly voice. He speaks quietly but fully voiced, slow, cold and menacing, giving a serious threat to someone right beside him. A heavy pause before the last sentence, which he says flat and hard.',
'hard':'A dangerous man in his forties with a deep, dark, controlled voice. Tense and threatening, clipped words, no friendliness at all. He means it.'}
for n,d in D.items():
    for s in (1,2,3):
        torch.manual_seed(s);w,sr=m.generate_voice_design(text=[T],instruct=[d],language=['English'],max_new_tokens=130);sf.write(f'/tmp/tts/aud/bomb-{n}_{s}.wav',w[0],sr);print('bomb',n,s,round(len(w[0])/sr,1),'s in',flush=True)
