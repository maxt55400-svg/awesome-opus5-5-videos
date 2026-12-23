"""Coupe la voix aux silences, la cale sur les scènes, écrit voice.wav et ../captions.js"""
import json,subprocess,numpy as np,os
from scipy.io import wavfile
H=os.path.dirname(os.path.abspath(__file__));SR=48000;DUR=51
subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar",str(SR),f"{H}/_v.wav"],check=True)
x=wavfile.read(f"{H}/_v.wav")[1].astype(float)/32768;os.remove(f"{H}/_v.wav")
# (début source, fin source, position dans la vidéo)
SEG=[(.05,34.22,.1),(34.33,40.4,34.6),(40.5,44.3,41.0),(44.42,47.0,45.05),(47.25,49.6,47.85)]
out=np.zeros(DUR*SR)
for a,b,p in SEG:
  s=x[int(a*SR):int(b*SR)].copy();f=int(.015*SR);s[:f]*=np.linspace(0,1,f);s[-f*3:]*=np.linspace(1,0,f*3)
  i=int(p*SR);out[i:i+len(s)]+=s
wavfile.write(f"{H}/voice.wav",SR,(out/np.abs(out).max()*.89*32767).astype(np.int16))
W=[(w['text'],w['start']) for w in json.load(open(f"{H}/stt.json"))['words'] if w['type']=='word' and w['text']!=':']
def m(t):
  for a,b,p in SEG:
    if t<b: return max(p,t-a+p)
G="""Pour lui,|un *aller-retour.|Pour elle...|un *aller *simple.|Paris, *1915.|Un homme passe|des *petites *annonces.|Il se dit veuf,|*sérieux...|et promet le *mariage.|*283 *femmes|entrent en contact|avec lui.|Certaines sont invitées|dans une *maison *isolée,|à Gambais.|Au village,|on le voit|arriver à *deux...|et repartir *seul.|Deux *familles|cherchent une *disparue.|*Deux *noms différents|pour un *seul *homme.|Avril *1919.|Il est *reconnu|en plein Paris.|Son vrai nom :|*LANDRU.|Dans son *carnet,|il a tout noté.|Les *noms des disparues...|et les *billets de train.|*Onze *victimes.|Aucun *corps retrouvé.|Aucun *aveu.|En *1922,|il est *guillotiné.|Cette fois...|*l'aller *simple|est pour *lui.""".split("|")
MULTI={'283':3}  # « 283 » = trois mots dits
i=0;C=[];norm=lambda s:s.strip('.,').lower().replace('disparues','disparus')
for g in G:
  ws=[]
  for tok in g.split():
    k=tok.startswith('*');tok=tok.strip('*')
    if tok==':': ws[-1]['w']+=' :';continue
    n=MULTI.get(tok,1)
    if n==1: assert norm(W[i][0])==norm(tok),(W[i],tok)
    ws.append({"w":tok,"k":k,"t":round(m(W[i][1]),3)});i+=n
  C.append(ws)
assert i==len(W)
ends=[p+b-a for a,b,p in SEG];R=[]
for j,ws in enumerate(C):
  nx=C[j+1][0]["t"] if j+1<len(C) else 99
  R.append({"ws":ws,"a":round(ws[0]["t"]-.04,3),"b":round(min(nx-.04,min(z for z in ends if z>ws[-1]["t"])+.2),3)})
open(f"{H}/../captions.js","w").write("window.CAPS="+json.dumps(R,ensure_ascii=False)+";")
for r in R: print(f'{r["a"]:.2f}-{r["b"]:.2f}'," ".join(w["w"] for w in r["ws"]),end=' | ')
