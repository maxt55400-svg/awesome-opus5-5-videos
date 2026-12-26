"""python3 analyse.py morceau.mp3 ... : tempo, temps, coups forts, silences et énergie -> morceau.json et morceau.png (à lire avant de caler une vidéo)"""
import sys,json,os,subprocess,numpy as np
from scipy.signal import find_peaks,butter,sosfilt
SR=22050;HOP=220;FPS=SR/HOP
def lire(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).astype(float)
def analyse(f):
    x=lire(f);d=len(x)/SR;n=1024;w=np.hanning(n);xp=np.pad(x,(n//2,n))
    S=np.abs(np.stack([np.fft.rfft(xp[i:i+n]*w) for i in range(0,len(x),HOP)]));L=np.log1p(S*20);fl=np.maximum(0,np.diff(L,axis=0,prepend=L[:1]));fq=np.fft.rfftfreq(n,1/SR)
    on=fl.mean(1);bas=np.maximum(0,np.diff(np.log1p(S[:,fq<160]*20).mean(1),prepend=0));e=np.sqrt((S**2).mean(1));db=20*np.log10(e/e.max()+1e-6)
    o=on/(on.max()+1e-9)+.8*bas/(bas.max()+1e-9);o=np.maximum(0,o-np.convolve(o,np.ones(60)/60,'same'))
    # tempo par autocorrélation, puis phase
    ac=np.correlate(o,o,'full')[len(o)-1:];lags=np.arange(len(ac));bpm=60*FPS/np.maximum(lags,1);m=(bpm>55)&(bpm<190);sc=ac*np.exp(-.5*(np.log2(bpm/110)/.8)**2)*m
    l0=int(np.argmax(sc));best=(0,l0,0)
    for l in np.arange(l0-1.5,l0+1.5,.02):
        for p in np.linspace(0,l,24,endpoint=False):
            i=np.round(np.arange(p,len(o)-1,l)).astype(int);s=o[i].mean()
            if s>best[0]:best=(s,l,p)
    s,l,p=best;clar=s/(o.mean()+1e-9);temps=[round(v/FPS,3) for v in np.arange(p,len(o),l)]
    pk,pr=find_peaks(o,height=np.percentile(o,96),distance=int(.14*FPS));coups=sorted([(round(float(o[i]),3),round(i/FPS,3)) for i in pk],reverse=True)
    sil=[];a=None
    for i,v in enumerate(list(db<-34)+[False]):
        if v and a is None:a=i
        if not v and a is not None:
            if (i-a)/FPS>.12:sil.append([round(a/FPS,2),round(i/FPS,2)])
            a=None
    r=dict(duree=round(d,2),bpm=round(60*FPS/l,2),clarte=round(clar,2),temps=temps,coups=sorted([[t,v] for v,t in coups[:60]]),silences=sil,energie=[round(float(v),1) for v in (lambda q:[20*np.log10(np.sqrt((x[int(i*SR/2):int((i+1)*SR/2)]**2).mean())+1e-6) for i in range(int(d*2))])(0)])
    b=os.path.splitext(f)[0];json.dump(r,open(b+".json","w"));return r,o,db,S,fq
if __name__=="__main__":
    for f in sys.argv[1:]:
        r,o,db,S,fq=analyse(f);print("\n##",f,"durée",r["duree"],"bpm",r["bpm"],"clarté",r["clarte"]);print("silences",r["silences"]);print("15 plus forts",sorted(t for t,v in sorted(r["coups"],key=lambda c:-c[1])[:15]));print("énergie /0,5 s",r["energie"])
        subprocess.run(["ffmpeg","-y","-v","error","-i",f,"-lavfi","showspectrumpic=s=1600x420:mode=combined:scale=log:fscale=log:stop=12000","-frames:v","1",os.path.splitext(f)[0]+".png"],check=True)
