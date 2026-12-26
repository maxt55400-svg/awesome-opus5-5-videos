"""take -> voice_raw.wav : silences plafonnés, tempo sans changer la hauteur, voix densifiée.
python3 serre.py source voice_raw.wav [silences à garder, en s] [tempo]"""
import sys,re,subprocess,numpy as np
from scipy.io import wavfile
src,dst=sys.argv[1:3];SR=48000;TEMPO=float(sys.argv[4]) if len(sys.argv)>4 else 1
q=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',src,'-af','silencedetect=-40dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
A=[float(v) for v in re.findall(r'silence_start: ([0-9.]+)',q)];B=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',q)]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-af','highpass=f=60,equalizer=f=130:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1:g=2,acompressor=threshold=-22dB:ratio=3:attack=6:release=120:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
KEEP=[float(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 and sys.argv[3] else []  # silences dramatiques à garder
out=[];p=0;n=int(.012*SR);r=np.linspace(0,1,n)
def add(y):
    global out
    if len(out)>n and len(y)>n:out[-n:]=out[-n:]*(1-r)+y[:n]*r;out=np.concatenate([out,y[n:]])
    else:out=np.concatenate([out,y])
out=np.zeros(0)
for a,b in zip(A,B):
    mx=.62 if any(a-.3<k<b+.3 for k in KEEP) else .27
    if b-a>mx:c=(b-a-mx);m=a+mx*.6;add(x[p:int(m*SR)]);p=int((m+c)*SR)
add(x[p:]);
if TEMPO!=1:out=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=tempo={TEMPO}:formant=preserved:transients=crisp','-f','f32le','-'],input=out.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).astype(float)
wavfile.write(dst,SR,(out/np.abs(out).max()*.92*32767).astype(np.int16));print('durée',round(len(out)/SR,2))
