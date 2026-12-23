"""Bruitages 100 % synthétisés, calés sur film.js, puis mixage avec la voix -> mix.wav"""
import json,numpy as np,os,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000;N=int(json.load(open(f"{H}/tempo.json"))["DUR"]*SR);R=np.random.default_rng(11)
T=lambda d:np.arange(int(d*SR))/SR
noise=lambda d:R.standard_normal(int(d*SR))
def flt(x,f,k,o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
bus={k:np.zeros((N,2)) for k in('mus','fx')}
def put(b,t,x,g=1,p=0):  # écriture circulaire : les queues de son bouclent
    i=(int(t*SR)+np.arange(len(x)))%N;a=(p+1)*np.pi/4;np.add.at(bus[b][:,0],i,x*g*np.cos(a)*1.2);np.add.at(bus[b][:,1],i,x*g*np.sin(a)*1.2)
def env(x,a=.003,r=.02):
    n,m=int(a*SR),int(r*SR);x=x.copy();x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
mid=lambda n:440*2**((n-69)/12)
# ---- instruments
def bass(n,d=.75):  # contrebasse pincée
    f=mid(n);t=T(d);x=sum(np.sin(2*np.pi*f*h*t+.3*h)*a*np.exp(-t*(3+h*2.2)) for h,a in((1,1),(2,.55),(3,.3),(4,.16),(5,.08)))
    return env(x+flt(noise(d),1800,'low')*np.exp(-t*90)*.35,.002,.08)
def vibes(n,d=1.6):
    f=mid(n);t=T(d);return env((np.sin(2*np.pi*f*t)*np.exp(-t*2.6)+.28*np.sin(2*np.pi*f*4*t)*np.exp(-t*9))*(1+.18*np.sin(2*np.pi*5.2*t)),.002,.1)
def box(n,d=1.4):
    f=mid(n);t=T(d);return env(np.sin(2*np.pi*f*t)*np.exp(-t*4)+.4*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)+.15*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*20),.001,.1)
def keys(ns,d=.32):  # accords étouffés
    t=T(d);x=0
    for n in ns:
        f=mid(n);x=x+sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+3*h))/h**1.5 for h in range(1,6))
    return env(x/len(ns),.003,.06)
def brass(ns,d=.5):
    t=T(d);x=0
    for n in ns:
        f=mid(n)*(1+.003*np.sin(2*np.pi*5*t));ph=2*np.pi*np.cumsum(f)/SR;x=x+sum(np.sin(ph*h)/h*np.exp(-t*h*.7) for h in range(1,9))
    return env(flt(x/len(ns),2600,'low')*np.minimum(1,t/.03)*np.exp(-t*2.2),.005,.12)
def snap():t=T(.12);return flt(noise(.12),[1500,3800],'band')*(np.exp(-t*70)+.5*np.exp(-abs(t-.012)*400))
def brush(d=.22):t=T(d);return flt(noise(d),[2500,9000],'band')*np.sin(np.pi*t/d)**2
def ride():t=T(.25);return flt(noise(.25),6500,'high')*np.exp(-t*28)
def tick(hi=1):t=T(.05);return (np.sin(2*np.pi*(2600 if hi else 1900)*t)+.6*flt(noise(.05),3000,'high'))*np.exp(-t*160)
# ---- bruitages
def whoosh(d,lo=300,hi=3000,peak=.6):
    t=T(d)/d;x=noise(d);out=np.zeros_like(x);e=np.where(t<peak,(t/peak)**2,((1-t)/(1-peak))**1.4)
    for i in range(8):
        c=lo*(hi/lo)**(i/7);w=np.exp(-((e*7-i)/1.5)**2);out+=flt(x,[c*.7,min(c*1.4,20000)],'band')*w
    return env(out*e)
def thump(f=70,d=.35,n=.5):t=T(d);return env(np.sin(2*np.pi*(f*t+f*.09*(1-np.exp(-t*25))*1.6))*np.exp(-t*13)+n*flt(noise(d),900,'low')*np.exp(-t*50),.001)
def knock(f=420,d=.12):t=T(d);return env(sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(45+20*i)) for i,r in enumerate((1,1.62,2.7)))+.6*flt(noise(d),2500,'low')*np.exp(-t*120),.0008)
def step():return knock(190,.12)*.7+thump(95,.12,.4)*.6
def metal(f,d=.5):t=T(d);return env(sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(9+6*i)) for i,r in enumerate((1,1.47,2.09,2.76,3.9)))/3+flt(noise(d),4000,'high')*np.exp(-t*90)*.5,.0008)
def paper(d=.4,k=26):
    x=np.zeros(int(d*SR))
    for _ in range(k):
        i=R.integers(0,max(1,len(x)-1500));n=R.integers(300,1500);x[i:i+n]+=flt(R.standard_normal(n),[1200,7500],'band')*np.exp(-np.arange(n)/(n/5))*R.uniform(.3,1)
    return env(x)
def pop(f=500):t=T(.12);return env(np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*30),.001)
TP=json.load(open(f"{H}/tempo.json"));DUR=TP["DUR"]
def M(w,n=0):return [t for k,t in TP["mots"] if k==w][n]  # instant du mot
F=lambda t,x,g=1,p=0:put('fx',t,x,g,p)
def piano(n,d=2.6,s=1):
    f=mid(n);t=T(d);return env(sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.1+.75*h))/h**1.35 for h in range(1,9))*.6+flt(noise(d),1400,'low')*np.exp(-t*70)*.12,.002,.2)*s
def strings(ns,d,a=.8):
    t=T(d);x=0
    for n in ns:
        for dt in(-.0035,.003):
            f=mid(n)*(1+dt)*(1+.0022*np.sin(2*np.pi*4.8*t+n));ph=2*np.pi*np.cumsum(f)/SR;x=x+sum(np.sin(ph*h)/h**1.25 for h in range(1,8))
    return env(flt(x/len(ns)/2,1900,'low')*np.minimum(1,t/a)*np.minimum(1,(d-t)/.7),.01,.1)
def trem(ns,d):t=T(d);return strings(ns,d,.3)*(.55+.45*np.sin(2*np.pi*9*t))
def scratch(d):t=T(d);return env(flt(noise(d),[1800,6200],'band')*(.55+.45*np.sin(2*np.pi*(9*t+3*np.sin(t*7)))),.01,.03)
def pen(t0,t1,g=.2,p=0):
    u=t0
    while u<t1:
        d=R.uniform(.04,.1);F(u,flt(noise(d),[2600,7000],'band')*np.hanning(int(d*SR)),g,p);u+=d+R.uniform(.01,.05)
def creak(d=.35):t=T(d);return env(np.sin(2*np.pi*np.cumsum(210+90*np.sin(2*np.pi*2.2*t)+30*np.sin(2*np.pi*31*t))/SR)*(.5+.5*np.sign(np.sin(2*np.pi*46*t)))*.5,.03,.06)
def grav():return flt(noise(.13),[700,5200],'band')*np.exp(-T(.13)*32)*.8+thump(80,.13,.3)*.4
def slat():return sum(np.concatenate([np.zeros(int(i*.016*SR)),metal(2100+i*130,.09)*.4,np.zeros(int((9-i)*.016*SR))]) for i in range(10))
# ---- la feuille et la maison
F(0,env(flt(noise(4.6),[180,520],'band')*(.6+.4*np.sin(2*np.pi*.3*T(4.6))),.05,.9),.20);F(.35,paper(.25,8),.22,.3);F(2.3,paper(.2,6),.18,.3)
u=M('sur');F(u-.45,whoosh(1.4,160,1500,.45),.5);d=M('lettre')-u-.3;F(u+.2,env(flt(noise(d),[900,9000],'band'),.5,.2),.05)
u=M('toute')
for i in range(6):F(u+i*.085,knock(900+i*90,.06),.3,-.4+.16*i)
u=M('disparu')
for i in range(6):F(u+.28+i*.05,knock(150+i*12,.2),.55,-.4+.16*i)
F(u+.3,thump(58,.5,.8),.8)
for w in(M('lettre')-.3,M('mais')-.12,M('manque')-.3,M('quinze')-.15):F(w-.17,slat(),.32,.1);F(w-.2,whoosh(.42,200,1800,.5),.3)
# ---- la lettre
u=M('lettre')
F(u-.3,paper(.4,30),.7)
for i in range(22):F(u-.1+i*.085+R.uniform(-.015,.015),knock(1300+R.uniform(-200,300),.04),.16,R.uniform(-.2,.2))
F(M('mission')-.05,thump(110,.18,.8),.6);F(M('depart')+.05,thump(110,.18,.8),.6)
d=M('mais')-M('depart');t=T(d);F(M('depart'),env(flt(noise(d),[90,700],'band')*np.sin(np.pi*t/d)**2,.05,.1),.42)
# ---- la terrasse
u=M('mais');d=M('cinq')-u;F(u,env(flt(noise(d),[900,9000],'band'),.1,.1),.06)
for i in range(3):F(u+.05+i*.3,step(),.5,(-1)**i*.4)
F(M('decouvre')-.1,creak(.4),.4);F(M('decouvre')+.05,creak(.3),.3,.3)
for i in range(4):F(M('decouvre')+.1+i*.09,knock(210+i*25,.16),.7,(-1)**i*.4)
F(M('cinq')-.5,whoosh(.6,120,1100,.9),.8);F(M('cinq')+.1,thump(44,1.2,1),1.3)
for u,g in((M('mere'),.4),(M('quatre'),.25),(M('quatre')+.14,.25),(M('quatre')+.28,.25),(M('quatre')+.42,.25)):F(u,flt(noise(.35),[800,5000],'band')*np.exp(-T(.35)*11),g)
# ---- le père
F(M('pere')+.05,paper(.35,26),.7,.2);F(M('pere')+.75,thump(75,.35,.6),.7,.2);F(M('suspect')-.02,thump(100,.25,1),.8)
u=M('xavier');F(u-.45,flt(np.sin(2*np.pi*np.cumsum(900+2600*T(.44)/.44)/SR)*np.linspace(0,1,int(.44*SR))**2,6000,'low'),.045);F(u,flt(noise(.5),2000,'high')*np.exp(-T(.5)*12),.5);F(u,thump(48,1.0,1),1.4);F(u+.02,knock(120,.3),.8)
# ---- la caméra
def static(d):return env(flt(noise(d),[1200,9000],'band')*np.sign(np.sin(2*np.pi*57*T(d))+.4),.004,.03)
u=M('six')-.12;e=M('disparait');F(u,static(.32),.30);d=e+.2-u;F(u,env(np.sin(2*np.pi*100*T(d))+.5*np.sin(2*np.pi*200*T(d)),.3,.1),.035)
k=M('camera')-.1
while k<e+.1:F(k,step(),.45,-.2+.6*(k-u)/(e-u));k+=1/2.1
F(e+.12,static(.34),.42);F(e+.46,thump(50,.6,.6),.8)
# ---- fausses pistes
u=M('depuis')-.12;F(u,paper(.15,10),.6,-.2);F(u+.2,knock(420,.1),.5,-.2);F(u+.28,paper(.15,10),.6,.2);F(u+.48,knock(400,.1),.5,.2)
for w,p in((M('fausses'),-.2),(M('pistes'),.2)):F(w+.15,thump(90,.3,1),1.1,p);F(w+.15,knock(160,.2),.7,p)
# ---- la route, la feuille revient
u=M('quinze');F(u-.15,env(flt(noise(DUR-u),[180,520],'band')*(.6+.4*np.sin(2*np.pi*.3*T(DUR-u))),.4,.05),.2)
for i in range(5):F(u+i*.47,step(),.4-.06*i)
u=M('reste');F(u-.05,whoosh(.7,300,2600,.6),.35);F(u+.1,paper(.7,22),.5);F(u+.85,paper(.12,8),.5)
# ---- musique : « Oppressive Gloom », Kevin MacLeod (CC BY 4.0). Autre morceau : python3 mix.py morceau.mp3 début_s
import sys
TR=sys.argv[1] if len(sys.argv)>1 else f"{H}/musique.mp3";SS=sys.argv[2] if len(sys.argv)>2 else "0"
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-ss",SS,"-t",str(N/SR),"-i",TR,"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)[:N].astype(float)
x=np.pad(x,((0,N-len(x)),(0,0)))
# coupée de « cinq corps » à « enfants », avant le nom, et à la disparition ; fondu de fin
P=[(0,0),(.06,1),(M('cinq')-.05,1),(M('cinq')+.12,0),(M('enfants')+.3,0),(M('manque')-.1,1),(M('xavier')-.5,1),(M('xavier')-.3,0),(M('xavier'),0),(M('xavier')+.1,1),(M('disparait')+.1,1),(M('disparait')+.14,0),(M('disparait')+.6,0),(M('depuis'),1),(DUR-.9,1),(DUR,0)]
bus['mus']=x*np.interp(np.arange(N)/SR,[p[0] for p in P],[p[1] for p in P])[:,None]
# ---- pièce, compression latérale, mix
ir=np.stack([noise(.9)*np.exp(-T(.9)*7) for _ in(0,1)],1);ir=np.stack([flt(ir[:,c],[250,5200],'band') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):
    y=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1);z=y[:N].copy();z[:len(y)-N]+=y[N:];return x+w*z
mus,fx=bus['mus'],rev(bus['fx'],.14)
v=wavfile.read(f"{H}/voice.wav")[1].astype(float)/32768;v=flt(v,85,'high')
e=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same'));e/=e.max();n=int(.12*SR);duck=np.convolve(np.clip(e*3.2,0,1),np.hanning(n)/np.hanning(n).sum(),'same')
v/=np.sqrt((v[e>.1]**2).mean());v*=.13
mus*=.052/np.sqrt((mus**2).mean());fx*=.75*.052/np.sqrt((bus['fx']**2).mean())
mix=mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None])+v[:,None]
mix=np.tanh(mix*1.15)/1.15
wavfile.write(f"{H}/mix.wav",SR,(np.clip(mix/np.abs(mix).max()*.9,-1,1)*32767).astype(np.int16))
for k,x in(('musique',mus),('bruitages',fx),('voix',v[:,None])):print(k,'rms dB',round(20*np.log10(np.sqrt((x**2).mean())),1),'pic',round(np.abs(x).max(),2))
a=np.abs(v)>0;w=duck>.5;print('écart voix/fond pendant la voix (dB):',round(10*np.log10((v[w]**2).mean()/((mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None]))[w]**2).mean()),1))
