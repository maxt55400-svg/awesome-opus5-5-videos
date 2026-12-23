"""Découpe la voix aux silences, la cale sur les scènes, écrit voice.wav et ../captions.js"""
import json,subprocess,numpy as np,os
from scipy.io import wavfile
H=os.path.dirname(os.path.abspath(__file__));SR=48000
subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar",str(SR),f"{H}/_v.wav"],check=True)
x=wavfile.read(f"{H}/_v.wav")[1].astype(float)/32768;os.remove(f"{H}/_v.wav")
# (début source, fin source, position dans la vidéo)
SEG=[(.17,1.05,.06),(1.33,2.42,1.0),(2.68,4.05,2.02),(4.36,5.86,3.48),(6.03,7.27,5.1),(7.47,10.2,6.88),(10.43,12.4,9.96),(12.58,14.38,12.03),(14.61,18.68,14.33),(18.92,21.84,19.59),(21.96,22.85,23.06),(23.08,26.0,24.36)]
out=np.zeros(30*SR)
for a,b,p in SEG:
  s=x[int(a*SR):int(b*SR)].copy();f=int(.015*SR);s[:f]*=np.linspace(0,1,f);s[-f*3:]*=np.linspace(1,0,f*3)
  i=int(p*SR);out[i:i+len(s)]+=s
wavfile.write(f"{H}/voice.wav",SR,(out/np.abs(out).max()*.89*32767).astype(np.int16))
W=[(w['text'],w['start']) for w in json.load(open(f"{H}/stt.json"))['words'] if w['type']=='word']
def m(t):
  for a,b,p in SEG:
    if t<b: return max(p,t-a+p)
G="""Ce tableau|va *disparaître.|Août *1911.|Un ancien ouvrier|du Louvre emporte|la *Joconde.|Le *vol n'est découvert|que le *lendemain,|par un *peintre.|La *police interroge|le *voleur chez lui.|Elle *croit|à son *alibi.|Pendant plus de|*deux *ans,|le *chef-d'œuvre|dort à *Paris,|caché dans une *malle.|En *1913,|il tente de|le *vendre|à *Florence.|Il est *arrêté.|La *Joconde|rentre au *Louvre,|plus *célèbre|que jamais.""".split("|")
i=0;C=[]
for g in G:
  ws=[]
  for tok in g.split():
    k=tok.startswith('*');tok=tok.strip('*');assert W[i][0].strip('.,')==tok.strip('.,'),(W[i],tok)
    ws.append({"w":tok,"k":k,"t":round(m(W[i][1]),3)});i+=1
  C.append(ws)
assert i==len(W)
ends=[p+b-a for a,b,p in SEG];R=[]
for j,ws in enumerate(C):
  nx=C[j+1][0]["t"] if j+1<len(C) else 99
  R.append({"ws":ws,"a":round(ws[0]["t"]-.04,3),"b":round(min(nx-.04,min(z for z in ends if z>ws[-1]["t"])+.2),3)})
open(f"{H}/../captions.js","w").write("window.CAPS="+json.dumps(R,ensure_ascii=False)+";")
for r in R: print(f'{r["a"]:.2f}-{r["b"]:.2f}'," ".join(w["w"] for w in r["ws"]))
