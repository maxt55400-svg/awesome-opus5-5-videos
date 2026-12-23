"""Coupe la voix aux silences, la cale sur les scènes, écrit voice.wav et ../captions.js"""
import json,subprocess,numpy as np,os
from scipy.io import wavfile
H=os.path.dirname(os.path.abspath(__file__));SR=48000;DUR=44
subprocess.run(["ffmpeg","-y","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar",str(SR),f"{H}/_v.wav"],check=True)
x=wavfile.read(f"{H}/_v.wav")[1].astype(float)/32768;os.remove(f"{H}/_v.wav")
# (début source, fin source, position dans la vidéo)
SEG=[(.05,29.40,.1),(29.50,34.40,29.80),(34.42,37.60,34.92),(37.68,39.84,38.28),(39.88,42.02,40.93)]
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
# temps réel -> temps du film : les scènes suivent la voix, phrase par phrase
REF=json.load(open(f"{H}/reperes.json"));A=[(0,0)];i=0
for j,c in enumerate(C):
  if j and c[0]["t"]-A[-1][0]>.35:
    k=(REF[i]-A[-1][1])/(c[0]["t"]-A[-1][0])
    if .8<k<1.55: A.append((c[0]["t"],REF[i]))
  i+=len(c)
A+=[(43.0,50.1),(DUR,51)]
open(f"{H}/../captions.js","a").write("window.DUREE=%d;window.TM=%s;"%(DUR,json.dumps(A)));json.dump(A,open(f"{H}/tempo.json","w"))
print('vitesses',[round((b[1]-a[1])/(b[0]-a[0]),2) for a,b in zip(A,A[1:])]);print('LANDRU réel',[w['t'] for c in C for w in c if 'LANDRU' in w['w']],'film 34.68 ->',np.interp(34.68,[a[1] for a in A],[a[0] for a in A]).round(2))
for r in R: print(f'{r["a"]:.2f}-{r["b"]:.2f}'," ".join(w["w"] for w in r["ws"]),end=' | ')
