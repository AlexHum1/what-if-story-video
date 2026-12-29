# Second opinion: UTMOSv2 fold 0, averaged over several random crops
import sys;sys.path.insert(0,'/tmp')
import numpy as np,soundfile as sf,librosa,onnxruntime as ort,torch
from mos import r16,score
S=ort.InferenceSession('/tmp/tts/mos/utmosv2_fold0.onnx',providers=['CPUExecutionProvider'])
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
        o.append(float(S.run(None,{'wave':w[None].astype(np.float32),'specs':np.stack(sp)[None].astype(np.float32),'domain':np.eye(10,dtype=np.float32)[[1]]})[0][0]))
    return np.mean(o)
def f0(a,sr):
    n=int(.04*sr);v=[];pk=np.abs(a).max()
    for i in range(0,len(a)-2*n,n):
        x=a[i:i+2*n]
        if np.sqrt(np.mean(x**2))<.05*pk: continue
        x=x-x.mean();c=np.correlate(x,x,'full')[len(x)-1:];lo,hi=int(sr/300),int(sr/60);k=lo+np.argmax(c[lo:hi])
        if c[k]>.55*c[0]:v.append(sr/k)
    v=np.array(v);s=12*np.log2(v/np.median(v));return np.median(v),np.percentile(s,90)-np.percentile(s,10)
if __name__=='__main__':
    R=[]
    for f in sys.argv[1:]:
        a,sr=sf.read(f);R.append((v2(a,sr),*score(a,sr)[:2],*f0(a,sr),len(a)/sr,f.split('/')[-1]))
    for r in sorted(R,reverse=True): print('v2 %.2f  v1 %.2f worst %.2f  f0 %3.0f spread %4.1f  %5.1fs %s'%r)
