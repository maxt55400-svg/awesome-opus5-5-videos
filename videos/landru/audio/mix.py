"""Musique et bruitages 100 % synthétisés, calés sur film.js (80 BPM, ré mineur), puis mixage avec la voix -> mix.wav"""
import numpy as np,os,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000;N=51*SR;R=np.random.default_rng(11)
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
# stores qui claquent aux changements de scène
for u in(4.95,9.45,16.7,24.85,35.75,41.05,45.1):F(u-.17,slat(),.34,.1);F(u-.2,whoosh(.42,200,1800,.5),.32)
F(1.75,knock(720,.1),.6,.4);F(1.76,paper(.08,5),.5,.4);F(2.42,whoosh(.4,300,2600,.7),.4,.4);F(2.72,paper(.2,14),.6,.3)
# pluie et pas, Paris
d=2.4;F(4.95,env(flt(noise(d),[900,9000],'band'),.15,.2),.055)
for i,u in enumerate((5.15,5.68,6.2,6.73,7.2)):F(u,step(),.6,(-1)**i*.15)
F(7.27,paper(.35,34),.8);F(8.05,scratch(.8),.5,.1);F(9.1,paper(.1,5),.3)
for i,u in enumerate((9.62,10.0)):F(u,step(),.55,.4)
F(12.2,metal(3100,.7),.30,-.1);F(12.26,metal(4150,.6),.18,-.1)
# 283 fenêtres qui s'allument
for i in range(64):
    k=i/63;F(13.45+1.55*k**.8,knock(900+R.uniform(-200,500),.05),.10+.05*k,R.uniform(-.7,.7))
F(13.5,whoosh(1.4,250,2600,.55),.42);F(14.8,thump(52,.7,1),1.25);F(14.8,knock(150,.22),.8)
# train
for i in range(6):
    u=16.75+i*.27;F(u,knock(150,.12),.55,-.3);F(u+.085,knock(170,.12),.45,.3)
d=1.7;F(16.7,env(flt(noise(d),[90,900],'band'),.1,.25),.35);t=T(1.1);F(16.95,env(sum(np.sin(2*np.pi*f*t*(1-.012*t)) for f in(523,622,740))/3*np.minimum(1,t/.08),.02,.4),.13,.4)
# Gambais : vent, gravier, porte
d=6.8;t=T(d);F(18.2,env(flt(noise(d),[250,700],'band')*(.6+.4*np.sin(2*np.pi*.35*t)),.5,.6),.20)
for i in range(12):F(19.45+i*.265,grav(),.42*(1-.055*i),-.5+.07*i)
F(22.02,creak(.34),.24,.1);F(22.9,knock(130,.3),.9,.1);F(22.92,metal(900,.15),.2,.1);F(23.08,creak(.22),.2,.1);F(23.97,knock(130,.25),.55,.1)
for i in range(4):F(23.5+i*.36,grav(),.34+.1*i,.1+.15*i)
F(23.85,paper(.5,12),.35,.2);F(24.72,paper(.06,4),.4)
F(25.0,knock(260,.15),.6,-.4);F(25.35,knock(240,.15),.6,.4);F(25.8,knock(420,.1),.4,-.4);F(26.15,knock(420,.1),.4,.4);F(27.0,thump(70,.4,.5),.7,-.3);F(27.35,thump(70,.4,.5),.7,.3);F(28.25,whoosh(.65,150,1500,.8),.6);F(28.87,thump(56,.7,.8),1.0)
# rue : rumeur, pas, iris
d=3.4;m=np.zeros(int(d*SR));tt=T(d)
for i in range(18):
    f=R.uniform(100,230);s_=np.cumsum(f*(1+.05*np.sin(2*np.pi*R.uniform(.7,2)*tt+R.uniform(0,6))))/SR;v_=sum(np.sin(2*np.pi*s_*h)/h for h in range(1,9));c=R.uniform(350,1200);m+=flt(v_,[c*.8,c*1.25],'band')*np.clip(np.sin(2*np.pi*R.uniform(1.4,3.2)*tt+R.uniform(0,6)),0,1)
F(29.7,m*np.minimum(1,tt/.3)*np.clip((2.4-tt)/.7,.12,1),.085)
for i in range(6):F(29.85+i*.33,step(),.4,-.2+.08*i)
F(31.55,whoosh(.62,300,3400,.9),.65);F(32.15,knock(500,.1),.6);F(33.15,whoosh(.3,300,1500,.8),.4)
# flash et LANDRU
F(34.2,flt(np.sin(2*np.pi*np.cumsum(900+2600*T(.48)/.48)/SR)*np.linspace(0,1,int(.48*SR))**2,6000,'low'),.045);F(34.68,flt(noise(.5),2000,'high')*np.exp(-T(.5)*12),.6);F(34.68,thump(48,1.0,1),1.5);F(34.7,knock(120,.3),.9)
F(35.95,paper(.6,36),.7);F(36.6,thump(100,.2),.5);pen(37.75,38.45,.26,-.3);pen(38.5,40.4,.24,.3);F(39.62,paper(.22,14),.6,-.3);F(39.92,paper(.22,14),.6,.3)
for i in range(11):F(41.0+i*.055,metal(620,.12),.16,-.6+.12*i)
F(42.3,whoosh(1.3,180,1100,.35),.42);F(43.85,thump(60,.6,.6),.8);F(44.75,whoosh(.3,300,1600,.9),.3)
# aube de 1922 : vent, cloche, chute, noir
d=2.4;F(45.1,env(flt(noise(d),[200,600],'band'),.3,.05),.2);F(45.3,env(sum(np.sin(2*np.pi*196*r*T(2.4))*np.exp(-T(2.4)*(1.3+i))/(1+i) for i,r in enumerate((1,2.0,2.4,3.0,4.2))),.002,.3),.26,-.3)
F(47.40,whoosh(.17,900,5200,.95),.9,.2);F(47.55,thump(44,1.1,1),1.6);F(47.55,knock(105,.3),1.0)
F(47.95,knock(420,.12),.5);F(47.97,metal(800,.3),.12);F(48.35,whoosh(.5,300,2600,.8),.5);F(48.8,paper(.14,10),.8);F(48.8,thump(80,.3,.5),.7);F(50.1,whoosh(.8,300,2800,.5),.5);F(50.5,paper(.2,12),.4)
# ---- musique : 17 mesures de 3 s
b=.75
BASS=[(0,38),(3,34),(6,31),(9,33),(12,38),(15,34),(18,29),(21,31),(24,33),(27,34),(30,31),(36,38),(39,34),(42,31),(45,33),(48,38)]
for u,n in BASS:
    put('mus',u,bass(n,1.5),.6);put('mus',u+2*b,bass(n+7 if n!=33 else 40,1.2),.4)
    if u not in(42,45,48):put('mus',u+3.5*b,bass(n+12 if n<33 else n-1,.6),.3)
CH={0:(62,65,69),3:(62,65,70),6:(62,67,70),9:(61,64,67),12:(62,65,69),15:(62,65,70),18:(60,65,69),21:(62,67,70),24:(61,64,69),27:(62,65,70),30:(62,67,70),36:(62,65,69),39:(62,65,70),42:(62,67,70),48:(62,65,69)}
for u,c in CH.items():
    put('mus',u,strings([n-12 for n in c],3.3 if u<48 else 3.0),.30 if u!=42 else .42,-.2)
    for i,n in enumerate(c):put('mus',u+b+i*.018,piano(n,1.6),.15,.25)
    if u not in(42,48):
        for i,n in enumerate(c):put('mus',u+2.5*b+i*.018,piano(n,1.2),.10,.25)
MEL=[(0,81),(1.5*b,77),(2*b,76),(3,77),(3+1.5*b,74),(6,70),(6+2*b,74),(9,73),(9+1.5*b,76),(9+3*b,79),(12,77),(15,82),(15+1.5*b,77),(18,81),(18+1.5*b,77),(18+3*b,72),(21,74),(21+2*b,70),(24,73),(24+2*b,76),(27,77),(27+1.5*b,74),(30,79),(30+1.5*b,74),(36,81),(36+1.5*b,77),(36+2*b,76),(39,77),(39+1.5*b,74),(42,70),(42+2*b,67),(48,69),(48+2*b,74),(48+3*b,76)]
for u,n in MEL:put('mus',u,piano(n,3),.21,.15)
put('mus',11.7,trem((45,51,57,60),1.75),.30);put('mus',31.6,trem((57,60,63,66),1.7),.34);put('mus',45.1,trem((33,45,52,58),2.42),.42)
for i,n in enumerate((33,40,45,49,52,58)):put('mus',34.68+i*.004,piano(n,3.4),.42)
put('mus',34.68,strings((33,45,52,58),1.5,.05),.5)
for i in range(68):
    u=i*b
    if not(33.3<u<35.7 or 47.4<u<48.2):put('mus',u,tick(i%2),.16 if i%2==0 else .11,-.45)
    if not(33<u<36 or u>=42 or 11.5<u<13) and i%2:put('mus',u,brush(.26),.10,.3)
# ---- morceau externe facultatif : python3 mix.py [morceau.mp3 début_s sortie.wav]
import sys
EXT=len(sys.argv)>2;OUT=sys.argv[3] if len(sys.argv)>3 else f"{H}/mix.wav"
if EXT:
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-ss",sys.argv[2],"-t","51","-i",sys.argv[1],"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)[:N].astype(float)
    x=np.pad(x,((0,N-len(x)),(0,0)))
    # silence avant « LANDRU », coupure à la chute de la lame, fondu de fin
    au=np.interp(np.arange(N)/SR,[0,.06,33.25,33.5,34.75,35.5,47.38,47.5,48.0,48.8,50.2,51],[0,1,1,0,0,1,1,0,0,1,1,0])
    bus['mus']=x*au[:,None]
# ---- pièce, compression latérale, mix
ir=np.stack([noise(.9)*np.exp(-T(.9)*7) for _ in(0,1)],1);ir=np.stack([flt(ir[:,c],[250,5200],'band') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):
    y=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1);z=y[:N].copy();z[:len(y)-N]+=y[N:];return x+w*z
mus,fx=(bus['mus'] if EXT else rev(bus['mus'],.22)),rev(bus['fx'],.14)
v=wavfile.read(f"{H}/voice.wav")[1].astype(float)/32768;v=flt(v,85,'high')
e=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same'));e/=e.max();n=int(.12*SR);duck=np.convolve(np.clip(e*3.2,0,1),np.hanning(n)/np.hanning(n).sum(),'same')
v/=np.sqrt((v[e>.1]**2).mean());v*=.13
mus*=.052/np.sqrt((mus**2).mean());fx*=.75*.052/np.sqrt((bus['fx']**2).mean())
mix=mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None])+v[:,None]
mix=np.tanh(mix*1.15)/1.15
wavfile.write(OUT,SR,(np.clip(mix/np.abs(mix).max()*.9,-1,1)*32767).astype(np.int16))
for k,x in(('musique',mus),('bruitages',fx),('voix',v[:,None])):print(k,'rms dB',round(20*np.log10(np.sqrt((x**2).mean())),1),'pic',round(np.abs(x).max(),2))
a=np.abs(v)>0;w=duck>.5;print('écart voix/fond pendant la voix (dB):',round(10*np.log10((v[w]**2).mean()/((mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None]))[w]**2).mean()),1))
