"""Compare voice takes without listening. Usage: python check.py UTMOS_DIR take.wav ...   (UTMOS_DIR holds utmos22_strong.onnx and utmosv2_fold0.onnx from TigreGotico/utmos-onnx)
v1 and v2 are two naturalness models (1 to 5, higher is better; v1 also shows its worst 5 seconds). drift is how far the pitch wanders between 3.5 s stretches,
loud how far the level does, and a low voiced share means a whispery or creaky stretch. The last line is what a listener model heard."""
import os, sys
from pathlib import Path
import librosa, numpy as np, onnxruntime as ort, soundfile as sf, torch
from faster_whisper import WhisperModel
ROOT = Path(sys.argv[1]); S1, S2 = (ort.InferenceSession(str(ROOT/n), providers=['CPUExecutionProvider']) for n in ('utmos22_strong.onnx', 'utmosv2_fold0.onnx'))
def r16(a,sr):
    m=int(len(a)*16000/sr);z=np.fft.rfft(a);k=m//2+1;z=z[:k] if len(z)>=k else np.pad(z,(0,k-len(z)));return (np.fft.irfft(z,m)*m/len(a)).astype(np.float32)
def score(a,sr):
    x=r16(a,sr);x=x/np.abs(x).max()*.8;w=[x[i:i+80000] for i in range(0,max(1,len(x)-40000),40000)] if len(x)>112000 else [x]
    s=[float(S1.run(None,{'wave':y[None]})[0][0]) for y in w];return np.mean(s),min(s),int(np.argmin(s))*2.5
MB=librosa.filters.mel(sr=16000,n_fft=4096,n_mels=512).astype(np.float32)
def rep(x,n): return np.tile(x,int(np.ceil(n/len(x)))) if len(x)<n else x
def spec(x,w):
    s=np.abs(librosa.stft(x,n_fft=4096,hop_length=32,win_length=w,pad_mode='constant'))**2;d=librosa.power_to_db(MB@s,ref=np.max,top_db=80);return (d+80)/80
def crop(x,n,r): i=r.integers(0,len(x)-n+1);return x[i:i+n]
def v2(a,sr,k=8,seed=0):
    r=np.random.default_rng(seed);x=r16(a,sr);o=[]
    for _ in range(k):
        w=crop(rep(x,48000),48000,r);w=(w-w.mean())/(w.std()+1e-7);n=int(1.4*16000);y=rep(x,n);sp=[]
        for _c in range(2):
            p=crop(y,n,r)
            for L in (4096,2048,1024,512):
                q=crop(y,n,r);l=r.beta(.4,.4);m=l*spec(p,L)+(1-l)*spec(q,L);sp.append(torch.nn.functional.interpolate(torch.tensor(m)[None,None],size=(512,512),mode='bilinear',antialias=True)[0,0].numpy())
        o.append(float(S2.run(None,{'wave':w[None].astype(np.float32),'specs':np.stack(sp)[None].astype(np.float32),'domain':np.eye(10,dtype=np.float32)[[1]]})[0][0]))
    return np.mean(o)
def pit(x,sr):
    n=int(.04*sr);v=[];vo=0;tot=0;pk=np.percentile(np.abs(x),99.5)
    for i in range(0,len(x)-2*n,n):
        y=x[i:i+2*n]
        if np.sqrt(np.mean(y**2))<.06*pk: continue
        tot+=1;y=y-y.mean();F=np.fft.rfft(y,4*n);c=np.fft.irfft(np.abs(F)**2);lo,hi=int(sr/300),int(sr/60);k=lo+np.argmax(c[lo:hi])
        if c[k]>.5*c[0]:v.append(sr/k);vo+=1
    v=np.array(v) if v else np.array([1.]);s=12*np.log2(v/np.median(v));return np.median(v),np.percentile(s,90)-np.percentile(s,10),vo/max(1,tot),20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
W = WhisperModel(os.environ.get('WHISPER', 'small.en'), device='cpu', compute_type='int8'); R=[]
for f in sys.argv[2:]:
    a,sr=sf.read(f);txt=''.join(s.text for s in W.transcribe(r16(a,sr),language='en')[0]).strip()
    L=int(3.5*sr);w=[pit(a[i:i+L],sr) for i in range(0,max(1,len(a)-L//2),L)];m,s,vo,_=pit(a,sr);wf=[x[0] for x in w];lo=[x[3] for x in w]
    a_,b_,_t=score(a,sr);R.append((v2(a,sr,5),a_,b_,m,s,12*np.log2(max(wf)/min(wf)),max(lo)-min(lo),min(x[2] for x in w),len(a)/sr,f.split('/')[-1],txt))
for r in sorted(R,reverse=True): print('v2 %.2f v1 %.2f/%.2f f0 %3.0f spread %4.1f | drift %4.1fst loud %4.1fdB voiced>=%.2f | %4.1fs %s\n     %s'%r)
