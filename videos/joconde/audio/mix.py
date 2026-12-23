"""Musique et bruitages 100 % synthétisés, calés sur film.js, puis mixage avec la voix -> mix.wav"""
import numpy as np,os,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000;N=30*SR;R=np.random.default_rng(11)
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
F(1.2,knock(300),.45,.3);F(1.26,knock(260),.4,.3)
for i,u in enumerate((1.5,1.58,1.66,1.74)):F(u,knock(360+i*30,.08),.32,(-1)**i*.2)
F(1.62,whoosh(.55,250,1800,.7),.45,.1);F(2.02,whoosh(.6,400,3800,.35),.5);F(2.24,knock(520),.4);F(2.24,paper(.12,8),.5);F(2.6,thump(120,.18),.5)
for i in range(7):F(3+i*.5,step(),.5,(-1)**i*.12)
F(5.55,paper(.15,6),.4,.3);F(5.85,whoosh(.68,300,5200,.75),.85,-.2);F(6.48,knock(240,.2),.7);F(6.5,thump(80,.4),.6)
F(7.0,step(),.55,-.4);F(7.45,step(),.65,-.3)
t=T(.2);F(7.52,env(np.sin(2*np.pi*(900*t+1400*t*t))*np.exp(-t*12))*.4,.35,-.2)      # semelle qui freine
F(7.98,pop(300),.6);F(7.98,thump(62,.9,.2),.7)
for u,g in((8.95,.8),(9.19,.4),(9.38,.22),(9.5,.12)):F(u,knock(880,.1),g,.15)
F(9.88,whoosh(.55,300,3200,.5),.65,-.3)
for u in(10.0,10.4):F(u,step(),.5,-.4)
u=10.5
while u<12.35:
    d=R.uniform(.05,.11);F(u,flt(noise(d),[2800,6500],'band')*np.hanning(int(d*SR)),.13,-.25);u+=d+R.uniform(.02,.09)
F(13.0,whoosh(.25,500,2500,.9),.4);F(13.25,thump(58,.6,1),1.25);F(13.25,knock(170,.2),.9);F(13.27,paper(.1,6),.4)
for u in(13.5,14.0):F(u,step(),.4,-.6)
F(13.85,whoosh(.65,200,2200,.8),.7);F(14.5,thump(52,.7,1),1.2);F(14.5,knock(140,.25),.8);F(14.54,metal(1900,.25),.22);F(14.62,metal(2300,.2),.12)
# calendrier : même courbe que monthAt() dans film.js
def month(t):
    ks=[(14.9,0,0),(15.6,.1,3),(17.7,.93,1),(18.4,1,-4)]
    for (a,x,_),(b,y,e) in zip(ks,ks[1:]):
        if t<b:
            k=min(max((t-a)/(b-a),0),1);k=k**3 if e==3 else 1-(1-k)**4 if e==-4 else k;return 28*(x+(y-x)*k)
    return 28
last=0
for u in np.arange(14.9,18.45,.002):
    if int(month(u)+1e-6)>last:last=int(month(u)+1e-6);F(u,flt(noise(.035),[1500,7000],'band')*np.exp(-T(.035)*110),.42,.3)
for i in range(4):  # souffle de la malle qui dort
    F(14.55+i,flt(noise(.5),[250,900],'band')*np.sin(np.pi*T(.5)/.5)**2,.12);F(15.05+i,flt(noise(.42),[500,1700],'band')*np.sin(np.pi*T(.42)/.42)**2,.08)
F(18.5,metal(1500,.35),.4);F(18.5,knock(200),.6)
F(18.98,whoosh(.6,250,2600,.5),.6);F(19.2,metal(700,.2),.22);F(19.32,metal(820,.2),.2);F(19.5,metal(560,.3),.26)
t=T(.62);wh=sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*6*t))) for f in(740,932,1109))/3+.12*flt(noise(.62),[1500,5000],'band');F(19.75,env(wh*np.minimum(1,t/.05),.02,.2),.17,-.2)
u=20.0;i=0
while u<21.95:
    F(u,flt(noise(.13),[350,2600],'band')*np.exp(-T(.13)*(24 if i%4 else 15)),.42 if i%4==0 else .26,-.4+(u-20)*.4);
    if i%4==2:F(u,metal(420,.1),.1)
    u+=.25 if u<20.45 else .125;i+=1
F(20.62,pop(620),.35,.4);F(22.0,metal(520,.4),.25,.3);F(22.05,whoosh(.55,400,4200,.5),.6)
for i,n in enumerate((62,66,69,74,78,81,86)):F(22.3+i*.05,vibes(n,1.2),.17,-.4+i*.13)
for i in range(7):F(23.04+i*.028,metal(2600+i*60,.05),.2,(-1)**i*.4)
F(23.25,metal(1250,.6),.75);F(23.25,metal(1750,.5),.45,.4);F(23.25,thump(66,.6,.8),1.0)
F(23.98,paper(.42,40),.85);F(24.0,whoosh(.42,400,4200,.7),.45);F(24.36,thump(110,.2),.5);F(24.36,paper(.06,5),.7)
F(25.8,paper(.34,34),.75);F(26.1,knock(260,.2),.55);F(26.12,thump(85,.3),.4)
# rumeur de foule
d=3.4;m=np.zeros(int(d*SR));tt=T(d)
for i in range(26):
    f=R.uniform(110,250);s=np.cumsum(f*(1+.05*np.sin(2*np.pi*R.uniform(.7,2)*tt+R.uniform(0,6))))/SR;v=sum(np.sin(2*np.pi*s*h)/h for h in range(1,10));c=R.uniform(400,1300)
    m+=flt(v,[c*.8,c*1.25],'band')*np.clip(np.sin(2*np.pi*R.uniform(1.6,3.6)*tt+R.uniform(0,6)),0,1)
m*=np.minimum(1,tt/.6)*np.minimum(1,(d-tt)/1.3);F(26.05,m,.10)
F(28.0,whoosh(1.6,200,1500,.6),.3)
# ---- musique : 15 mesures à 120 BPM, silence de 6,5 à 10 s et de 18,5 à 19,5 s
b=.5;sw=b*2/3
def B(t0,ns,g=.62):
    for i,n in enumerate(ns):
        if n:put('mus',t0+i*b,bass(n),g)
B(0,[38,0,33,0]);B(2,[38,41,43,44]);B(4,[46,45,43,40]);B(6,[33])
B(10,[43,46,50,46]);B(12,[45,49]);B(13,[33],.5)
B(20,[38,50,41,50]);B(22,[43,46,45]);B(24,[38,42,45,47]);B(26,[43,45,50,45]);B(28,[40,43,45,37])
CH=[(2,(65,69,72,76)),(3,(65,69,74,76)),(4,(62,65,70,74)),(5,(61,67,70,76)),(10,(65,70,74,77)),(11,(65,70,74,79)),(12,(61,67,70,76)),(20,(65,69,72,76)),(21,(65,69,74,77)),(22,(65,70,74,79)),(24,(66,69,73,76)),(25,(66,69,74,76)),(26,(66,71,74,78)),(27,(66,69,74,78)),(28,(67,71,74,78)),(29,(67,70,73,76))]
for t0,c in CH:put('mus',t0+sw,keys(c),.42,-.3);put('mus',t0+b+(sw if t0%2 else 0),keys(c),.26,-.3)
MEL=[(.0,69),(.5,70),(1,69),(1+sw,65),(2.0,62),(2+sw,65),(3,69),(3.5+sw-.5,68),(4,70),(4+sw,69),(4.5+sw,67),(5,64),(5.5,61),(10,70),(10+sw,74),(11,72),(11+sw,70),(12,69),(12+sw,73),(20,74),(20+sw,77),(21,81),(21+sw,77),(24,78),(24+sw,81),(24.5+sw,83),(25,81),(26,86),(26+sw,83),(27,81),(27+sw,78),(28,79),(28+sw,83),(29,82),(29+sw,79)]
for u,n in MEL:put('mus',u,vibes(n),.20,.3)
on=lambda u:(2<=u<6.5) or 10<=u<13.2 or 20<=u<23.2 or 24<=u<30
for i in range(60):
    u=i*b
    if on(u):
        put('mus',u,ride(),.10,.4);put('mus',u,brush(),.05 if i%2==0 else .11,-.2)
        if i%2:put('mus',u+sw,ride(),.07,.4);put('mus',u,snap(),.38,.15)
    if not(18.5<u<19.4) and u!=6.5:put('mus',u,tick(i%2),.10 if on(u) else .2,-.5)
# berceuse de boîte à musique, étouffée comme depuis la malle
for i,n in enumerate((74,77,81,77,74,77,82,77,72,77,81,77,70,74,79,77)):
    u=14.5+i*.25
    if u<18.4:put('mus',u,flt(box(n),2600,'low'),.26,.1)
for u,n in((14.5,38),(15.5,34),(16.5,41),(17.5,43)):put('mus',u,bass(n,1),.42)
for u,c in((24,(50,57,62,66,69,74)),(26,(55,59,62,67,74)),(26.5,(57,62,66,69,74))):put('mus',u,brass(c,.6),.34)
put('mus',23.25,brass((45,49,55,58,64),.7),.42);put('mus',13.25,brass((45,49,55,61),.5),.30)
# ---- pièce, compression latérale, mix
ir=np.stack([noise(.9)*np.exp(-T(.9)*7) for _ in(0,1)],1);ir=np.stack([flt(ir[:,c],[250,5200],'band') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):
    y=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1);z=y[:N].copy();z[:len(y)-N]+=y[N:];return x+w*z
mus,fx=rev(bus['mus'],.22),rev(bus['fx'],.14)
v=wavfile.read(f"{H}/voice.wav")[1].astype(float)/32768;v=flt(v,85,'high')
e=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same'));e/=e.max();n=int(.12*SR);duck=np.convolve(np.clip(e*3.2,0,1),np.hanning(n)/np.hanning(n).sum(),'same')
v/=np.sqrt((v[e>.1]**2).mean());v*=.13
mus*=.052/np.sqrt((mus**2).mean());fx*=.75*.052/np.sqrt((bus['fx']**2).mean())
mix=mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None])+v[:,None]
mix=np.tanh(mix*1.15)/1.15
wavfile.write(f"{H}/mix.wav",SR,(np.clip(mix/np.abs(mix).max()*.9,-1,1)*32767).astype(np.int16))
for k,x in(('musique',mus),('bruitages',fx),('voix',v[:,None])):print(k,'rms dB',round(20*np.log10(np.sqrt((x**2).mean())),1),'pic',round(np.abs(x).max(),2))
a=np.abs(v)>0;w=duck>.5;print('écart voix/fond pendant la voix (dB):',round(10*np.log10((v[w]**2).mean()/((mus*(1-.62*duck[:,None])+fx*(1-.45*duck[:,None]))[w]**2).mean()),1))
