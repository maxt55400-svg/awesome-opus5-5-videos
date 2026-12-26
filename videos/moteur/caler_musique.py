"""python3 caler_musique.py ../dossier : pose chaque phrase de la voix sur les temps de la musique.
Lit audio/musique.json : morceau, bpm, coupes [[début, fin] dans le morceau, ou [null, durée] de silence], duree, scinder [s], mots {"mot n": instant corrigé},
poser [["mot", n, instant voulu]], volume [[instant, gain]]. Écrit voice.wav, captions.js, tempo.json et musique_calee.wav."""
import json,os,sys,shutil,subprocess,numpy as np
from scipy.io import wavfile
D=os.path.abspath(sys.argv[1]);H=D+"/audio";SR=48000;C=json.load(open(f"{H}/musique.json"))
for a,b in((f"{H}/voice.wav",f"{H}/voix_suite.wav"),(f"{H}/tempo.json",f"{H}/tempo_suite.json"),(f"{D}/captions.js",f"{H}/captions_suite.js")):
    if not os.path.exists(b):shutil.copy(a,b)
v=wavfile.read(f"{H}/voix_suite.wav")[1]/32768.;mots=json.load(open(f"{H}/tempo_suite.json"))["mots"]
s=open(f"{H}/captions_suite.js").read();CAPS=json.loads(s[s.index("window.CAPS=")+12:].rstrip("; \n"));F=[w for c in CAPS for w in c["ws"]];assert len(F)==len(mots)
def idx(w,n):return [i for i,(k,_) in enumerate(mots) if k==w][n]
for k,t in C.get("mots",{}).items():w,n=k.split();F[idx(w,int(n))]["t"]=t
# segments parlés
w=int(.01*SR);e=np.sqrt(np.convolve(v**2,np.ones(2*w)/(2*w),'same'))[::w];on=20*np.log10(e/e.max()+1e-6)>-33;G=[];a=None
for i,o in enumerate(list(on)+[False]):
    if o and a is None:a=i
    if not o and a is not None:
        if G and a/100-G[-1][1]<.09:G[-1][1]=i/100
        else:G.append([a/100,i/100])
        a=None
G=[g for g in G if g[1]-g[0]>.05]
for c in C.get("scinder",[]):
    j=next(i for i,g in enumerate(G) if g[0]<c<g[1]);G[j:j+1]=[[G[j][0],c],[c,G[j][1]]]
seg=lambda t:max([i for i,g in enumerate(G) if g[0]-.07<=t] or [0])
sh=[None]*len(G)
for w_,n,t in C["poser"]:q=F[idx(w_,n)]["t"];sh[seg(q)]=t-q
for i in range(len(G)):
    if sh[i] is None:sh[i]=sh[i-1] if i else 0
    if i and G[i][0]+sh[i]<G[i-1][1]+sh[i-1]+.01:print(f"  chevauchement {G[i-1][1]+sh[i-1]-G[i][0]-sh[i]:.2f} s avant le segment à {G[i][0]+sh[i]:.2f}")
DUR=C["duree"];out=np.zeros(int(DUR*SR)+SR)
for i,((a,b),d) in enumerate(zip(G,sh)):  # marges : jamais au-delà du milieu de l'écart avec la phrase voisine, sinon on entend un bout de celle-ci
    p=max(0,a-.05,(a+G[i-1][1])/2 if i else 0);f=min(b+.09,(b+G[i+1][0])/2 if i+1<len(G) else 1e9);x=v[int(p*SR):int(f*SR)].copy();n=int(.02*SR);x[:n]*=np.linspace(0,1,n);q=3*n if f-b>.03 else n//2;x[-q:]*=np.linspace(1,0,q);i=int((p+d)*SR);x=x[max(0,-i):];i=max(0,i);out[i:i+len(x)]+=x
wavfile.write(f"{H}/voice.wav",SR,(np.clip(out[:int(DUR*SR)],-1,1)*32767).astype(np.int16))
for q in F:i=seg(q["t"]);q["_"]=G[i][1]+sh[i];q["t"]=round(q["t"]+sh[i],3)
for c,nx in zip(CAPS,CAPS[1:]+[None]):c["a"]=round(c["ws"][0]["t"]-.04,3);c["b"]=round(min((nx["ws"][0]["t"]-.04) if nx else DUR,c["ws"][-1]["_"]+.35),3)
for q in F:del q["_"]
# musique : coupes sur les barres de mesure, fondu de 12 ms
m=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{H}/{C['morceau']}","-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
M=np.zeros((int(DUR*SR),2));p=0;K=[];X=int(.012*SR);an=json.load(open(f"{H}/{os.path.splitext(C['morceau'])[0]}.json"))["coups"]
for a,b in C["coupes"]:
    if a is None:p+=b;continue  # [null, durée] : silence
    x=m[int(a*SR):int(b*SR)+X].copy()
    if p:x[:X]*=np.linspace(0,1,X)[:,None]
    x[-X:]*=np.linspace(1,0,X)[:,None];i=int(p*SR);n=min(len(x),len(M)-i)
    if n>0:M[i:i+n]+=x[:n]
    K+=[[round(t-a+p,3),u] for t,u in an if a<=t<b and t-a+p<DUR];p+=b-a
V=C.get("volume",[[0,1]]);M*=np.interp(np.arange(len(M))/SR,[q[0] for q in V],[q[1] for q in V])[:,None]
wavfile.write(f"{H}/musique_calee.wav",SR,(np.clip(M/np.abs(M).max()*.95,-1,1)*32767).astype(np.int16))
B=60/C["bpm"];open(f"{D}/captions.js","w").write(f"window.DUREE={DUR};window.MUS="+json.dumps(dict(B=B,coups=K))+";window.CAPS="+json.dumps(CAPS,ensure_ascii=False)+";")
json.dump({"DUR":DUR,"B":B,"mots":[[k,q["t"]] for (k,_),q in zip(mots,F)]},open(f"{H}/tempo.json","w"))
print("durée",DUR,"temps",round(B,4));print(' | '.join(f"{c['a']:.2f}-{c['b']:.2f} "+' '.join(w['w'] for w in c['ws']) for c in CAPS))
