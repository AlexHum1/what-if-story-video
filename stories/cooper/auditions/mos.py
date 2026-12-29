import sys,numpy as np,soundfile as sf,onnxruntime as ort
S=ort.InferenceSession('/tmp/tts/mos/utmos22_strong.onnx',providers=['CPUExecutionProvider'])
def r16(a,sr):
    m=int(len(a)*16000/sr);z=np.fft.rfft(a);k=m//2+1;z=z[:k] if len(z)>=k else np.pad(z,(0,k-len(z)));return (np.fft.irfft(z,m)*m/len(a)).astype(np.float32)
def score(a,sr):
    x=r16(a,sr);x=x/np.abs(x).max()*.8;w=[x[i:i+80000] for i in range(0,max(1,len(x)-40000),40000)] if len(x)>112000 else [x]
    s=[float(S.run(None,{'wave':y[None]})[0][0]) for y in w];return np.mean(s),min(s),int(np.argmin(s))*2.5
if __name__=='__main__':
    for f in sys.argv[1:]:
        a,sr=sf.read(f);a=a if a.ndim==1 else a.mean(1);m,l,t=score(a,sr);print(f'{m:.2f} worst {l:.2f} at {t:.1f}s  {f.split("tts/")[-1]}')
