import sys,re;sys.path.insert(0,'/tmp')
import numpy as np,soundfile as sf
from mos import score,r16
from mos2 import v2
from faster_whisper import WhisperModel
W=WhisperModel('small.en',device='cpu',compute_type='int8')
def pit(x,sr):
    n=int(.04*sr);v=[];vo=0;tot=0;pk=np.percentile(np.abs(x),99.5)
    for i in range(0,len(x)-2*n,n):
        y=x[i:i+2*n]
        if np.sqrt(np.mean(y**2))<.06*pk: continue
        tot+=1;y=y-y.mean();F=np.fft.rfft(y,4*n);c=np.fft.irfft(np.abs(F)**2);lo,hi=int(sr/300),int(sr/60);k=lo+np.argmax(c[lo:hi])
        if c[k]>.5*c[0]:v.append(sr/k);vo+=1
    v=np.array(v) if v else np.array([1.]);s=12*np.log2(v/np.median(v));return np.median(v),np.percentile(s,90)-np.percentile(s,10),vo/max(1,tot),20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
R=[]
for f in sys.argv[1:]:
    a,sr=sf.read(f);txt=''.join(s.text for s in W.transcribe(r16(a,sr),language='en')[0]).strip()
    L=int(3.5*sr);w=[pit(a[i:i+L],sr) for i in range(0,max(1,len(a)-L//2),L)];m,s,vo,_=pit(a,sr);wf=[x[0] for x in w];lo=[x[3] for x in w]
    a_,b_,_t=score(a,sr);R.append((v2(a,sr,5),a_,b_,m,s,12*np.log2(max(wf)/min(wf)),max(lo)-min(lo),min(x[2] for x in w),len(a)/sr,f.split('/')[-1],txt))
for r in sorted(R,reverse=True): print('v2 %.2f v1 %.2f/%.2f f0 %3.0f spread %4.1f | drift %4.1fst loud %4.1fdB voiced>=%.2f | %4.1fs %s\n     %s'%r)
