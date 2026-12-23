"""mots.json + texte -> voice.wav et ../captions.js. Les scènes se calent seules sur les mots."""
import json,os,re,subprocess,difflib,unicodedata,numpy as np
from scipy.io import wavfile
H=os.path.dirname(os.path.abspath(__file__));SR=48000;LEAD=.12;TAIL=1.3
G="""« *Courriers à *retourner|à leurs *expéditeurs.|Merci. »|Un *mot...|sur une maison *vide.|Nantes, avril *2011.|Toute une *famille|a *disparu.|Une *lettre parle|de *mission *secrète|et de départ|en *Amérique.|Mais sous la *terrasse,|la police découvre|*cinq *corps.|La mère|et ses *quatre *enfants.|Il manque le *père,|principal *suspect :|Xavier *Dupont|de *Ligonnès.|Six jours plus tôt,|une *caméra l'a filmé|dans le Var.|Il quitte un hôtel,|à pied...|et *disparaît.|Depuis,|que des *fausses *pistes.|*Quinze *ans après...|il ne reste|qu'un *mot.""".split("|")
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower().replace('œ','oe')).encode('ascii','ignore').decode())
C=[]
for i,p in enumerate(G):
  ws=[]
  for tok in p.split():
    k='*' in tok;tok=tok.replace('*','')
    if tok in('«',):pre='« ';continue
    if tok in('»',':'):ws[-1]['w']+=' '+tok;continue
    ws.append({"w":(pre if (pre:=locals().get('pre','')) else '')+tok,"k":k});pre=''
  C.append(ws)
F=[w for c in C for w in c]
W=json.load(open(f"{H}/mots.json"))
raw=subprocess.run(["ffmpeg","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
x=np.frombuffer(raw,np.float32).astype(float);on=np.argmax(np.abs(x)>.02*np.abs(x).max())/SR;off=len(x)/SR-np.argmax(np.abs(x[::-1])>.02*np.abs(x).max())/SR
cut=max(0,on-.03);x=x[int(cut*SR):int(min(len(x)/SR,off+.15)*SR)];sh=LEAD-cut
# alignement au niveau des lettres : tolère « deux mille onze » / 2011, l'orthographe et les mots coupés
SAY={'2011':'deuxmilleonze'}
a='';ai=[]
for i,w in enumerate(F):
  s=SAY.get(n(w['w']),n(w['w']));a+=s;ai+=[i]*len(s)
b='';bt=[]
for t,s0,s1 in W:
  s=SAY.get(n(t),n(t));b+=s;bt+=[s0+(s1-s0)*j/max(1,len(s)) for j in range(len(s))]
T={}
for m in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
  for j in range(m.size):T[m.a+j]=bt[m.b+j]
print('lettres appariées',len(T),'/',len(a));assert len(T)>.88*len(a),'texte et voix trop différents'
ks=sorted(T);first={}
for p,i in enumerate(ai):first.setdefault(i,p)
for i,w in enumerate(F):w['t']=round(float(np.interp(first[i],ks,[T[k] for k in ks]))+sh,3)
# un mot ne commence jamais dans un silence : on le pousse à la reprise de la voix
q=subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",f"{H}/voice_raw.mp3","-af","silencedetect=-36dB:d=0.2","-f","null","-"],capture_output=True,text=True).stderr
Z=list(zip(*[[float(v)+sh for v in re.findall(rf"silence_{k}: ([0-9.]+)",q)] for k in("start","end")]))
for w in F:
  for z0,z1 in Z:
    if z0-.09<=w['t']<z1:w['t']=round(z1,3)
F[0]['t']=LEAD
for p,q in zip(F,F[1:]):q['t']=max(q['t'],round(p['t']+.06,3))
end=LEAD+len(x)/SR;DUR=round((end+TAIL)*2+.49)/2
out=np.zeros(int(DUR*SR));out[int(LEAD*SR):int(LEAD*SR)+len(x)]=x
wavfile.write(f"{H}/voice.wav",SR,(out/np.abs(out).max()*.89*32767).astype(np.int16))
# silence réel après chaque groupe : le cartel ne traîne pas
R=[]
for j,ws in enumerate(C):
  nx=C[j+1][0]['t'] if j+1<len(C) else end+.25
  R.append({"ws":ws,"a":round(ws[0]['t']-.04,3),"b":round(min(nx-.04,ws[-1]['t']+1.5),3)})
open(f"{H}/../captions.js","w").write(f"window.DUREE={DUR};window.CAPS="+json.dumps(R,ensure_ascii=False)+";")
json.dump({"DUR":DUR,"mots":[[n(w['w']),w['t']] for w in F]},open(f"{H}/tempo.json","w"))
print('durée',DUR);print(' | '.join(f"{r['a']:.2f} "+' '.join(w['w'] for w in r['ws']) for r in R))
