"""Bruitages 100 % synthétisés, calés sur film.js, puis mixage avec la voix -> mix.wav"""
import json,numpy as np,os,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000;N=int(json.load(open(f"{H}/tempo.json"))["DUR"]*SR);R=np.random.default_rng(1764)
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
# ---- instants, les mêmes que film.js
X=json.load(open(f"{H}/montage.json"))["X"]  # écrit par ../moteur/montage.js
X.update(ign=X["ignore"],enf=X["enfants"],je=X["jeanne"],jam=X["jamais"],au=X["autre"],puis=M("puis")-.12,ent=X["entiers"],mei=X["meilleur"],ab=X["abattu"],ver=X["vers"],gr=X["gratte"],der=X["derr"],al=X["alors"])
import types;X=types.SimpleNamespace(**X)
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
SH=X.feu;B=TP['B'];ARRET,REPRISE,SAUT=132*B,140*B,198*B
# ---- le cœur : sur les temps, seulement quand la musique se retient
def coeur(a,b,g):
    u=a
    while u<b-.05:F(u,heart(),g);F(u+.27*2*B,heart(),g*.62);u+=2*B
coeur(0,X.ign-.1,.8);coeur(ARRET+2*B,X.non-.1,1.15);coeur(174*B,X.corps,.9);coeur(X.viv+.1,X.roi,1.0)
for k,h in((.52,1.3),(.52+1.5*B,1.05),(.52+3.4*B,.7)):F(SH+k,heart(),h)  # trois battements, puis plus rien
F(X.sil+.5,riser(X.loups-X.sil-.5),.6)
# ---- le galop : quatre appuis par foulée, comme les pattes à l'image (trois foulées pour quatre temps)
def galop(a,b,g):
    n=int(a*.75/B)
    while n*B/.75<b:
        for k,h in((0,1),(.09,.8),(.45,.9),(.565,1)):
            u=(n+k)*B/.75
            if a<=u<b:F(u,grav(),.75*g*h,-.15+.1*k);F(u,thump(62,.16,.6),.55*g*h)
        n+=1
galop(X.ign,X.veut,1);galop(X.loup,X.ab,1);galop(REPRISE,X.plus,.9)
# ---- le début : souffle dans la nuque
F(0,boom(1),.8);F(0,growl(X.ign+.05,46),.55);F(X.ign-.45,riser(.45),.6)
F(X.ign,claw(),1.2);F(X.ign,boom(),.9)
F(M('moutons'),growl(.6,70),.5)
F(X.veut-.15,whoosh(.32,300,3500,.5),.9);F(X.enf-.42,reverse(.42),.7);F(X.enf-.02,boom(1.5),1.1);F(X.enf-.02,growl(.9,62),1.0);
# ---- Gévaudan : la foudre
for u,g in((X.gev,1),(X.an,1.25)):F(u,boom(1.4),g);F(u,flt(noise(1.6),[60,2600],'band')*np.exp(-T(1.6)*2.6)*(.6+.4*np.sin(2*np.pi*11*T(1.6))),.55*g);F(u,flt(noise(.2),3000,'high')*np.exp(-T(.2)*40),.5)
d=X.je-X.gev;F(X.gev,env(flt(noise(d),[1500,8000],'band'),.1,.2),.09)
# ---- Jeanne
F(X.je-.12,whoosh(.3,300,3000,.5),.8);d=X.puis-X.je;F(X.je,env(flt(noise(d),[250,900],'band')*(.6+.4*np.sin(2*np.pi*.6*T(d))),.2,.2),.18)
for i in range(3):F(X.je+.3+i*.55,metal(1480+i*60,.5),.10,.4)
F(M('quatorze'),boom(1,.8),.6);F(X.garde-.1,whoosh(.25,400,5000,.6),.8);F(X.garde+.1,breath(.7),.6,.3);F(X.garde+.55,breath(.55),.75,.2);F(M('troupeau'),growl(.6,58),.55,.2)
F(X.ne2-.05,riser(max(.3,X.jam-X.ne2+.03)),1.0);F(X.jam-.02,boom(1.7),1.25);F(X.jam-.02,claw(),.8);F(X.jam+.4,knock(260,.2),.8);
# ---- une, dix, cinquante
for u,g,n in((X.au,.9,1),(X.dix,1.1,4),(X.cinq,1.4,9)):
    F(u-.24,riser(.24),.6);F(u,claw(),1.2);F(u,boom(1.5),g)
    for i in range(n):F(u+.03+i*.028,knock(150+i*22,.14),.5,R.uniform(-.7,.7))
F(X.puis,claw(),1.0);
# ---- volets, portes, planches
for u in(X.des,):F(u+.12,thump(85,.35,1),1.2);F(u+.12,knock(230,.2),1.0);F(u,creak(.14),.5)
for i in range(3):F(X.barr+.08+i*.14,knock(330-i*40,.16),1.2,(-1)**i*.4);F(X.barr+.08+i*.14,thump(100,.22,1),1.0)
F(X.barr+.5,growl(.6,55),.7)
# ---- le roi
F(X.roi-.12,whoosh(.28,300,3000,.5),.8);F(X.roi+.2,thump(75,.4,1),1.0)
u=X.roi+.3
while u<X.loup:F(u,thump(78,.2,.9),.8);F(u+.02,grav(),.5);u+=.196
for i in range(3):F(M('chasseur')+i*.10,metal(720,.12),.25,(-1)**i*.5)
# ---- janvier : les sept enfants
def vent(a,b,g):d=b-a;F(a,env(flt(noise(d),[260,1100],'band')*(.55+.45*np.sin(2*np.pi*.7*T(d)+1)),.15,.15),g)
def pas_neige(t,g=.5,p=0):F(t,flt(noise(.12),[900,4200],'band')*np.hanning(int(.12*SR)),g,p)
def splash(d=1.5):t=T(d);return env(flt(noise(d),[300,7000],'band')*np.exp(-t*3.2)*(1+.5*np.sin(2*np.pi*13*t))+.9*flt(noise(d),420,'low')*np.exp(-t*9),.002,min(.4,d*.6))
vent(X.janv,X.fev,.20);F(X.janv-.12,whoosh(.28,300,3000,.5),.8);F(X.janv,boom(1.4),.9)
for i in range(6):pas_neige(X.janv+.1+i*.15,.5,-.4+.15*i)
at0=M('attaque');galop(at0-.05,X.attr,1.1);F(at0-.3,riser(.3),.7);F(at0,growl(1.2,60),1.1,-.3);F(X.sept,boom(1.6),1.1);F(X.sept,stab([50,51,57]),.4)
F(X.attr,claw(),1.1);F(X.attr,growl(X.petit-X.attr,64),1.1);F(X.bras,boom(1.8),1.3);F(X.bras,flt(noise(.3),[1500,6000],'band')*np.exp(-T(.3)*14),.8)
for i in range(4):pas_neige(X.attr+.2+i*.3,.7,.4)
F(X.petit-.1,whoosh(.26,300,3000,.5),.8);F(X.petit,growl(1.5,42),.6);F(X.refuse,boom(1.6),1.2);F(X.refuse+.02,metal(1250,.5),.5)
for i,k in enumerate((.05,.22,.40)):F(X.frap+k,whoosh(.14,900,5000,.5),.8,.3);F(X.frap+k+.05,knock(210+40*i,.18),1.5,.1);F(X.frap+k+.05,thump(95,.25,1),1.1)
F(X.frap,growl(.8,72),1.0,-.2);F(X.vis,riser(max(.3,X.yeux-X.vis)),1.1);F(X.yeux,boom(2),1.4);F(X.yeux,metal(1700,.35),.7);F(X.yeux+.03,growl(1.0,96),1.7)
F(X.lache,boom(1.7),1.2);F(X.lache,growl(.9,80),1.0,-.4);galop(X.lache,X.fev,.8)
for i in range(7):F(X.lache+.05+i*.03,metal(1400+i*90,.12),.18,-.1+i*.1)
# ---- février : le sceau, les pièces, l'échec
F(X.fev,paper(.35,24),1.0);F(X.fev+.04,knock(300,.15),.9);F(X.roi1,boom(1.5),1.0);F(X.roi1,thump(85,.35,1),1.2);F(X.livres,boom(1.9),1.3);F(X.livres-.3,riser(.3),.8)
for i in range(38):F(X.livres+.35+R.uniform(0,1.05),metal(R.uniform(2300,4300),.22),.17,R.uniform(-.7,.7))
F(X.chasses-.12,whoosh(.28,300,3000,.5),.8);vent(X.chasses,X.aout,.18)
for i in range(7):pas_neige(X.chasses+.05+i*.2,.8,(-1)**i*.3);F(X.chasses+.06+i*.2,thump(75,.16,.8),.6)
F(X.echou-.4,riser(.4),.9);F(X.echou,boom(2,1.5,36),1.4);F(X.echou,growl(.75,46),1.4)
# ---- août : la rivière
d=X.disps-X.aout;F(X.aout,env(flt(noise(d),[500,2600],'band')*(.7+.3*np.sin(2*np.pi*1.3*T(d))*np.sin(2*np.pi*.37*T(d))),.1,.2),.15)
F(X.aout,boom(1.6),1.2)
for i in range(6):F(X.aout+.2+i*.3,step(),.8,-.2);F(X.aout+.24+i*.3,creak(.12),.3,-.2)
F(X.riv+.3,growl(.8,50),.6,.6);F(X.surg-.5,riser(.5),1.1);F(X.surg,boom(2),1.5);F(X.surg,growl(1.3,76),1.8,.2);F(X.surg,claw(),.9)
F(X.lui,whoosh(.4,300,4500,.7),1.0,-.2);F(X.poit-.4,riser(.4),1.0);F(X.poit,boom(2.1),1.6);F(X.poit,metal(1500,.6),.7);F(X.poit,thump(110,.4,1),1.4);F(X.poit+.05,growl(1.0,100),1.7)
F(X.monst,whoosh(X.eau-X.monst,300,1800,.8),1.0,.2);F(X.eau,splash(),2.2,.3);F(X.eau,boom(1.6),1.2)
for i in range(5):F(X.eau+.3+i*.12,splash(.3),.4,R.uniform(-.4,.7))
F(X.disps-.1,whoosh(.26,400,4000,.6),.7)
for i in range(6):F(X.disps+.1+i*.24,grav(),.6,-.3+i*.12)
F(X.disps+.3,breath(.8),.6);F(X.viv-.3,riser(.3),.9);F(X.viv,boom(2,1.4,36),1.5);F(X.viv,growl(.8,48),1.4)
# ---- le loup
F(X.loup-.12,whoosh(.26,400,5000,.6),.8);u=X.loup
F(X.loup,growl(max(.4,X.ab-X.loup),66),.7)
for i,g in((0,.8),(.09,.5),(.16,.6)):F(X.ab+i,shot()[:int(.9*SR)]*np.linspace(1,0,int(.9*SR)),g,(-.5,.5,.2)[int(i*12)%3])
F(X.emp-.1,whoosh(.25,300,3000,.5),.7)
for i in range(9):F(X.emp+.08+i*.05,flt(noise(.045),[2500,8000],'band')*np.hanning(int(.045*SR)),.45,-.4+i*.1)
F(X.fini-.02,thump(70,.4,1),1.5);F(X.fini-.02,knock(160,.25),.9)
# ---- silence, puis NON
F(X.non,boom(2,1.8,36),1.5);F(X.non,growl(1.3,44),1.3);
F(REPRISE-.02,boom(1.8),1.3);F(REPRISE-.02,claw(),1.1);F(REPRISE,growl(1.2,74),1.0)
F(ARRET,boom(1.6,1.6,34),1.2);F(ARRET+1.5*B,growl(1.1,40),.7);F(X.non-.8,riser(.75),.6)
D=B
for i in range(4):F(X.trois+i*D,boom(1.3,.7,44+4*i),.9);F(X.trois+i*D,metal(180+40*i,.6),.35)
F(X.trois,claw(),1)
for i in range(11):F(X.plus+i*.03,knock(170+i*20,.12),.45,-.6+.12*i)
F(X.qv,boom(1.5),1.0);F(X.morts,boom(1.9,1.6,36),1.25);
# ---- juin 1767
F(X.juin-.12,whoosh(.28,300,3000,.5),.8);F(X.juin,boom(1.6),1.0);F(X.an67,boom(2),1.3);F(X.an67,growl(1.3,44),.8);galop(X.juin,X.pay,.45)
# ---- l'affût
F(X.pay-.12,whoosh(.26,400,5000,.6),.8);F(X.pay+.2,breath(.6),.5,-.4);F(M('lattend'),growl(.8,48),.55,.5);F(X.bois-.1,breath(.5,0),.6);F(X.seul-.05,metal(900,.18),.7,-.2);F(X.seul+.02,knock(700,.06),.8,-.2);F(SH-.62 if SH-.62>X.bois else X.bois,riser(.6),1.1)
F(SH,shot(),2.6)
# ---- le silence : acouphène, dernier souffle
F(SH+.05,env(np.sin(2*np.pi*3950*T(1.9))*np.exp(-T(1.9)*1.5),.05,.4),.055);F(X.sil+.05,breath(.9),.4)
F(X.loups,paper(.25,14),.6);F(X.hist+.05,boom(1,.8),.5)
F(X.corps-.1,whoosh(.26,300,2600,.5),.7);d=max(.5,X.bete-X.corps);F(X.corps+.05,creak(d),.8);F(X.monst2,claw(),1.0);F(X.monst2+.04,growl(1.0,50),.8);F(X.monst2+.04,boom(1.4),.8);F(X.disp-.45,riser(.45),.8);F(X.disp,boom(1.9,1.5,38),1.3);F(X.disp,claw(),.7)
# ---- derrière toi
F(X.al-.1,whoosh(.3,300,2600,.5),.7);F(X.al,env(flt(noise(DUR-X.al),[120,420],'band'),.3,.05),.3);F(M('soir'),creak(.5),.35,.6);F(M('soir'),boom(1.4,.9,46),1.2);F(M('soir'),knock(140,.3),1.4)
for r in range(4):F(X.gr-.1+r*.17,scratch(.2),1.4,.4)
F(X.ouvre,boom(1.8),1.3)
for i in range(3):F(X.ouvre+i*.12,knock(120,.3),1.4);F(X.ouvre+i*.12,thump(70,.3,1),1.2)
F(X.el6,breath(.9),.9,-.5);F(X.el6,growl(SAUT-X.el6,42),1.1,-.2);F(X.el6+.1,riser(SAUT-X.el6-.1),1.1);F(X.der,boom(1.5),1.0);F(X.der,heart(),1.2);F(X.der+B,heart(),1.3)
F(SAUT-.02,growl(.68,78,.3),2.4);F(SAUT-.02,boom(1.9,.7,36),1.4);F(SAUT,claw(),1.0)
# ---- musique : le morceau de l'utilisateur, déjà coupé et calé par moteur/caler_musique.py
bus['mus']=wavfile.read(f"{H}/musique_calee.wav")[1][:N].astype(float)/32768
# ---- pièce, compression latérale, mix
ir=np.stack([noise(.9)*np.exp(-T(.9)*7) for _ in(0,1)],1);ir=np.stack([flt(ir[:,c],[250,5200],'band') for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):
    y=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1);z=y[:N].copy();z[:len(y)-N]+=y[N:];return x+w*z
mus,fx=bus['mus'],rev(bus['fx'],.14)
v=wavfile.read(f"{H}/voice.wav")[1].astype(float)/32768;v=flt(v,85,'high')
e=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same'));e/=e.max();n=int(.12*SR);duck=np.convolve(np.clip(e*3.2,0,1),np.hanning(n)/np.hanning(n).sum(),'same')
v/=np.sqrt((v[e>.1]**2).mean());v*=.13
mus*=.037/np.sqrt((mus**2).mean());fx*=.040/np.sqrt((bus['fx']**2).mean())
mix=mus*(1-.60*duck[:,None])+fx*(1-.45*duck[:,None])+v[:,None]
mix=np.tanh(mix*1.15)/1.15
wavfile.write(f"{H}/mix.wav",SR,(np.clip(mix/np.abs(mix).max()*.9,-1,1)*32767).astype(np.int16))
for k,x in(('musique',mus),('bruitages',fx),('voix',v[:,None])):print(k,'rms dB',round(20*np.log10(np.sqrt((x**2).mean())),1),'pic',round(np.abs(x).max(),2))
a=np.abs(v)>0;w=duck>.5;print('écart voix/fond pendant la voix (dB):',round(10*np.log10((v[w]**2).mean()/((mus*(1-.60*duck[:,None])+fx*(1-.45*duck[:,None]))[w]**2).mean()),1))
