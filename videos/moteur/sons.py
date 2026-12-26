"""Bruitages 100 % synthétisés, communs à toutes les vidéos. Un film les déclenche depuis son audio/mix.py"""
import json,numpy as np,os,sys,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.abspath(sys.argv[1])+"/audio";SR=48000;N=int(json.load(open(f"{H}/tempo.json"))["DUR"]*SR);R=np.random.default_rng(1764)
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
def boom(g=1.3,d=1.3,f=40):  # impact grave de bande-annonce
    t=T(d);return g*env(np.sin(2*np.pi*np.cumsum(f+70*np.exp(-t*16))/SR)*np.exp(-t*3.4)+.7*flt(noise(d),500,'low')*np.exp(-t*20)+.25*flt(noise(d),[1500,7000],'band')*np.exp(-t*34),.001,.2)
def riser(d,hi=5200):t=T(d)/d;x=noise(d);return env(sum(flt(x,[c,c*1.5],'band')*np.clip(t*4-i,0,1) for i,c in enumerate((200,700,1700,hi/1.6)))*t**2.2+.35*np.sin(2*np.pi*np.cumsum(90+620*t**2)/SR)*t**3,.02,.006)
def claw(d=.34):
    t=T(d);x=sum(flt(noise(d),[1500+500*i,6500+700*i],'band')*np.exp(-np.maximum(0,t-.03*i)*18)*(t>.03*i) for i in range(4));return env(x*(.6+.4*np.sign(np.sin(2*np.pi*140*t)))+thump(90,d,.8)*.8,.001,.05)
def growl(d,f=52,o=1):  # grondement : voix très grave, modulée, avec souffle
    t=T(d);w=2*np.pi*np.cumsum(f*(1+.10*np.sin(2*np.pi*3.1*t)+.05*np.sin(2*np.pi*7.7*t)))/SR;x=sum(np.sin(w*h+.7*h*h)/h**.7 for h in range(1,22));x*=.55+.45*np.sin(2*np.pi*(23+4*np.sin(5*t))*t);x=np.tanh(x*.9)
    return env(flt(x,[70,900],'band')+.35*flt(x,[1100,2300],'band')+.35*flt(noise(d),[300,1800],'band')*(.6+.4*np.sin(w)),.12*o,.18)*np.sin(np.pi*np.minimum(1,t/d*1.02))**.5
def breath(d,s=1):t=T(d);return env(flt(noise(d),[350,1900] if s else [600,3000],'band')*np.sin(np.pi*t/d)**1.6*(.8+.2*np.sin(2*np.pi*19*t)),.03,.05)
def stab(ns,d=.7):t=T(d);x=sum(np.sign(np.sin(2*np.pi*mid(n)*(1+.004*np.sin(2*np.pi*7*t+n))*t)) for n in ns)/len(ns);return env(flt(x,[500,5200],'band')*np.exp(-t*4.5)+.4*flt(noise(d),[2500,8000],'band')*np.exp(-t*14),.002,.12)
def reverse(d=.55):return riser(d)[::1]*.6+env(flt(noise(d),[2500,9000],'band')*np.exp(-(T(d)[::-1])*7),.01,.003)*.8
def shot():
    d=2.2;t=T(d);x=flt(noise(d),[60,9000],'band')*(np.exp(-t*30)*2.4+.42*np.exp(-t*3.1));x+=boom(1.5,d,38)
    for k,a in((.28,.35),(.55,.22),(.95,.13)):n=int(k*SR);x[n:]+=a*flt(noise(d),[90,1500],'band')[:len(x)-n]*np.exp(-t[:len(x)-n]*7)
    return env(np.tanh(x*1.2),.0005,.5)
def heart():return thump(48,.3,.25)*1.0
B=TP.get('B',.5)
def coeur(a,b,g):  # sur les temps, dans les silences de la musique
    u=a
    while u<b-.05:F(u,heart(),g);F(u+.27*2*B,heart(),g*.62);u+=2*B
def parasite(d=.18):x=flt(noise(d),[900,7000],'band')*(np.floor(T(d)*70)%3>0)*(.4+.6*(np.floor(T(d)*31)%2));return env(x,.001,.01)
def dechire(d=.36):t=T(d);return env(flt(noise(d),[900,8500],'band')*(.5+.5*np.sign(np.sin(2*np.pi*(60*t+90*t*t))))*(1-t/d)**.6,.002,.05)
def lame(d=.9):t=T(d);return env(sum(np.sin(2*np.pi*f*t)*np.exp(-t*q) for f,q in((2310,4),(3470,5),(4980,6),(6120,8)))/4+flt(noise(d),[3000,11000],'band')*np.exp(-t*16),.001,.2)
def automate():  # transitions, impacts et éclats lus dans le montage (montage.json, écrit par moteur/montage.js)
    G=json.load(open(f"{H}/montage.json"))
    for a,m in G["TR"]:
        if m=='w':F(a-.14,whoosh(.3,350,4200,.5),.75,R.uniform(-.4,.4))
        elif m=='z':F(a-.22,riser(.22),.45);F(a,thump(70,.25,.8),.8)
        elif m=='g':F(a-.02,parasite(),.55)
        elif m=='l':F(a,lame(),.55);F(a,whoosh(.35,500,7000,.3),.7)
        elif m=='d':F(a,dechire(),.7)
        elif m=='p':F(a,knock(260,.16),1.0);F(a,metal(1300,.2),.3)
        elif m=='v':F(a-.06,slat(),.45);F(a+.1,thump(90,.2,1),.5)
    for a,p in G["HIT"]:
        if p>=26:F(a,boom(1.5,1.2,38),.5+p/50)
        elif p>=14:F(a,thump(66,.35,1),.5+p/40);F(a,knock(170,.18),.35)
        else:F(a,thump(80,.2,.8),.5)
    for a in G["NG"]:F(a,flt(noise(.12),3000,'high')*np.exp(-T(.12)*40),.45)
def finir(musique=.037,bruits=.040):
    mus=wavfile.read(f"{H}/musique_calee.wav")[1][:N].astype(float)/32768;bus['mus'][:len(mus)]=mus
    # ---- pièce, compression latérale, mix
    ir=np.stack([noise(.9)*np.exp(-T(.9)*7) for _ in(0,1)],1);ir=np.stack([flt(ir[:,c],[250,5200],'band') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
    def rev(x,w):
        y=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1);z=y[:N].copy();z[:len(y)-N]+=y[N:];return x+w*z
    mus,fx=bus['mus'],rev(bus['fx'],.14)
    v=wavfile.read(f"{H}/voice.wav")[1].astype(float)/32768;v=flt(v,85,'high')
    e=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same'));e/=e.max();n=int(.12*SR);duck=np.convolve(np.clip(e*3.2,0,1),np.hanning(n)/np.hanning(n).sum(),'same')
    v/=np.sqrt((v[e>.1]**2).mean());v*=.13
    mus*=musique/np.sqrt((mus**2).mean());fx*=bruits/np.sqrt((bus['fx']**2).mean())
    mix=mus*(1-.60*duck[:,None])+fx*(1-.45*duck[:,None])+v[:,None]
    mix=np.tanh(mix*1.15)/1.15
    wavfile.write(f"{H}/mix.wav",SR,(np.clip(mix/np.abs(mix).max()*.9,-1,1)*32767).astype(np.int16))
    for k,x in(('musique',mus),('bruitages',fx),('voix',v[:,None])):print(k,'rms dB',round(20*np.log10(np.sqrt((x**2).mean())),1),'pic',round(np.abs(x).max(),2))
    a=np.abs(v)>0;w=duck>.5;print('écart voix/fond pendant la voix (dB):',round(10*np.log10((v[w]**2).mean()/((mus*(1-.60*duck[:,None])+fx*(1-.45*duck[:,None]))[w]**2).mean()),1))
