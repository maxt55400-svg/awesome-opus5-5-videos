"""Découpe la voix aux silences, la cale sur les scènes, écrit voice.wav et ../captions.js"""
import json,subprocess,numpy as np,os
from scipy.io import wavfile
H=os.path.dirname(os.path.abspath(__file__));SR=48000
subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar",str(SR),f"{H}/_v.wav"],check=True)
x=wavfile.read(f"{H}/_v.wav")[1].astype(float)/32768;os.remove(f"{H}/_v.wav")
# (début source, fin source, position dans la vidéo)
SEG=[(0,1.62,.15),(2.06,3.62,2.0),(4.04,6.95,3.6),(7.34,10.2,6.9),(10.58,12.76,10.15),(13.12,14.46,12.5),(14.88,19.2,14.3),(19.62,22.86,19.65),(23.14,24.02,23.1),(24.38,27.6,24.4)]
out=np.zeros(30*SR)
for a,b,p in SEG:
  s=x[int(a*SR):int(b*SR)].copy();f=int(.02*SR);s[:f]*=np.linspace(0,1,f);s[-f*2:]*=np.linspace(1,0,f*2)
  i=int(p*SR);out[i:i+len(s)]+=s
wavfile.write(f"{H}/voice.wav",SR,(out/np.abs(out).max()*.89*32767).astype(np.int16))
d=json.load(open(f"{H}/voice_raw.json"));W=[];w=''
for c,a in zip(d['characters']+[' '],d['character_start_times_seconds']+[99]):
  if c.isspace():
    if w: W.append((w,s));w=''
  else:
    if not w: s=a
    w+=c
def m(t):
  for a,b,p in SEG:
    if t<b-.02: return max(p,t-a+p)
# groupes affichés ; * = mot clé ; N> = nombre de mots parlés couverts
G="""Ce tableau|va *disparaître.|Août 3>*1911.|Un ancien ouvrier|du Louvre emporte|la *Joconde.|Le *vol n'est découvert|que le *lendemain,|par un *peintre.|La *police interroge|le *voleur chez lui.|Elle *croit|à son *alibi.|Pendant plus de|*deux *ans,|le *chef-d'œuvre|dort à *Paris,|caché dans une *malle.|En 3>*1913,|il tente de|le *vendre|à *Florence.|Il est *arrêté.|La *Joconde|rentre au *Louvre,|plus *célèbre|que jamais.""".split("|")
i=0;C=[]
for g in G:
  ws=[]
  for tok in g.split():
    n=1
    if '>' in tok: n,tok=tok.split('>');n=int(n)
    k=tok.startswith('*');ws.append({"w":tok.strip('*'),"k":k,"t":round(m(W[i][1]),3)});i+=n
  C.append(ws)
assert i==len(W),(i,len(W))
ends=[p+b-a for a,b,p in SEG]
R=[]
for j,ws in enumerate(C):
  nx=C[j+1][0]["t"] if j+1<len(C) else 99
  e=min([z for z in ends if z>ws[-1]["t"]]);R.append({"ws":ws,"a":ws[0]["t"]-.04,"b":round(min(nx-.04,e+.25),3)})
open(f"{H}/../captions.js","w").write("window.CAPS="+json.dumps(R,ensure_ascii=False)+";")
for r in R: print(f'{r["a"]:.2f}-{r["b"]:.2f}'," ".join(w["w"] for w in r["ws"]))
