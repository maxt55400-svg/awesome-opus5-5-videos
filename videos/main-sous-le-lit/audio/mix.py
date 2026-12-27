"""python3 audio/mix.py : bruitages de « La main sous le lit » calés sur le montage, musique « La comptine », voix -> mix.wav"""
import os,sys;sys.argv=[sys.argv[0],os.path.dirname(os.path.dirname(os.path.abspath(__file__)))];exec(open(sys.argv[1]+"/../moteur/sons.py").read())
import types;X=types.SimpleNamespace(**json.load(open(f"{H}/montage.json"))["X"]);CHOC=68.102;PL=[M('ploc',i) for i in range(5)];automate()
def pluie(a,b,g):d=b-a;F(a,env(flt(noise(d),[900,7000],'band')*.6+flt(noise(d),[150,600],'band')*.5,.12,.2),g)
def tonnerre(d=2.6):t=T(d);return env(flt(noise(d),[28,240],'band')*(np.exp(-t*1.3)*(.7+.5*np.sin(2*np.pi*5*t+3*np.sin(3*t))))*3+flt(noise(d),[800,8000],'band')*np.exp(-t*16)*1.2,.001,.6)
def goutte(f=900,d=.5):t=T(d);return env(np.sin(2*np.pi*(f*t+f*1.6*t*t))*np.exp(-t*15)+.45*np.sin(2*np.pi*f*2.3*t)*np.exp(-t*34)+.3*flt(noise(d),[1500,6000],'band')*np.exp(-t*60),.001,.08)
def lape(d=.42):t=T(d);return env(flt(noise(d),[250,2600],'band')*np.sin(np.pi*t/d)**1.4*(.55+.45*np.sin(2*np.pi*(17*t+5*t*t)))+.4*np.sin(2*np.pi*np.cumsum(190+160*t/d)/SR)*np.sin(np.pi*t/d)**2,.02,.05)
def cloche(f=392,d=2.4):t=T(d);return env(sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*q)*a for r,q,a in((.5,1.1,.6),(1,1.5,1),(1.19,2.2,.6),(1.5,2.6,.35),(2,3,.5),(2.74,4.6,.3))),.002,.3)
def tics(a,b,g=.4):
    i=0
    while a+i*.25<b:F(a+i*.25,tick(i%2),g,.2);i+=1
def moteur(d,f0,f1):t=T(d);f=np.linspace(f0,f1,len(t));w=2*np.pi*np.cumsum(f)/SR;return env(flt(np.tanh(sum(np.sin(w*h)/h for h in range(1,9))*1.3),[50,900],'band')*(1-t/d*.7),.08,.2)
# ---- accroche
F(X.jam-.3,riser(.3),.6);F(X.jam,growl(.8,46),.9);F(X.que,breath(1.0),.9,-.4);F(X.dess-.3,riser(.3),.7);F(X.dess,growl(1.1,50),1.5);F(X.dess+.05,scratch(.4),.6,-.3)
# ---- la maison, l'orage
pluie(X.soir,X.ded,.22);F(X.par,moteur(X.ora-X.par,62,120),.5,.3);F(X.par+.15,knock(180,.2),.8);F(X.ora-.45,riser(.43),.9);F(X.ora,tonnerre(),1.9);F(X.ora+.42,tonnerre(1.8),1.2,.4);pluie(X.ded,X.rad,.08)
for i in range(2):F(X.osl+.1+i*.3,metal(2300+i*200,.2),.25,.3)
for i in range(2):F(X.dor+.15+i*.9,breath(.75),.45,.2)
# ---- la radio, l'évasion
for i in range(9):F(X.rad+i*.17,parasite(R.uniform(.06,.16)),.35,R.uniform(-.5,.5))
for i in range(3):t=T(.16);F(X.fla-.05+i*.22,env(np.sin(2*np.pi*980*t)*.8,.004,.02),.45)
d=X.dan-X.hom;t=T(d);F(X.hom,env(np.tanh(2*np.sin(2*np.pi*np.cumsum(520+260*np.sin(2*np.pi*.9*t-1.3))/SR))*.5,.1,.1),.40)
for i in range(7):F(X.hom+.1+i*.17,step(),.8,-.4+i*.12)
for i in range(5):F(X.ech+.12+i*.06,metal(900+i*170,.18),.35,.2)
F(X.dan,paper(.3,20),.9);F(X.dang,growl(.8,46),1.1)
a=X.port+.08;F(a-.13,scratch(.13),.8);F(a,metal(240,.7),1.5);F(a,knock(140,.25),1.6)
for i in range(4):F(X.cla+.20+i*.22,slat(),.6,(-1)**i*.4);F(X.cla+.22+i*.22,knock(200-i*20,.2),1.4,(-1)**i*.4)
pluie(X.fen,X.min,.20);F(X.fen+.1,creak(.6),1.0);F(X.fen+.8,creak(.5),.9);F(X.cave,growl(1.0,48),1.5)
# ---- les trois heures
for a,b,n in((X.min,X.bru,3),(X.deu,X.plo2,2),(X.qua,X.for_ if hasattr(X,'for_') else vars(X)['for'],2)):
    tics(a+.1,b,.5)
    for i in range(n):F(a+.05+i*.24,cloche(),1.0 if i==0 else .6,-.2+i*.2)
F(X.bru+.45,breath(.5,0),.9)
for i,p in enumerate(PL):F(p,goutte(1000-(i%3)*170),1.6+.5*(i%3));F(p,thump(60,.4,.4),.5+.4*(i%3))
F(X.peu,breath(.8,0),.8);coeur(X.peu,X.lan,.8);F(X.ten+.2,paper(.4,12),.5)
# ---- la langue
F(X.lan+.1,growl(.9,44,.5),.6,-.4)
for i in range(3):F(X.lan+.35+i*.42,lape(),1.5,-.1)
F(X.osl1+.02,growl(1.0,46),1.5,-.3);F(X.osl1+.3,scratch(.35),.6,-.4);F(X.ren+.2,breath(.6),.9,-.3)
for k in(.22,.40):F(X.lev+k,step(),1.4,.2)
F(X.lev+.3,growl(.6,44),.8,-.4);F(X.rob+.25,creak(.35),.7,.3);F(X.rob+.62,creak(.3),.6,.3);F(X.ferm,metal(700,.5),.9)
for i in range(8):F(X.rem+.05+i*.125,step(),1.2,-.5+i*.13)
for i in range(4):F(X.rem+.12+i*.25,thump(58,.25,1),1.3,-.7+i*.13)
F(X.rem,growl(1.0,50),.9,-.6);F(X.ten2+.1,breath(.7,0),.8)
for i in range(2):F(X.lan2+.08+i*.42,lape(),1.8,-.1)
# ---- le couloir, la salle de bain
z=vars(X)['for']
for i in range(4):F(z+.1+i*.3,goutte(1000-i*130),1.7+i*.5);F(z+.1+i*.3,boom(.8+.2*i,.8,40),.5+.2*i)
F(X.vie,env(flt(noise(X.pou-X.vie),[400,3200],'band'),.2,.2),.35);F(X.pou+.1,creak(.95),1.3);F(X.pou+.1,riser(X.allu-X.pou-.12),.9)
for k in(0,.16,.28):F(X.allu+k,parasite(.07),.8);F(X.allu+k,metal(3100,.12),.4)
F(X.allu,env(flt(noise(X.mor-X.allu),[1200,7000],'band'),.05,.02),.22);t=T(X.mor-X.allu);F(X.allu,env(np.sin(2*np.pi*100*t)+.5*np.sin(2*np.pi*200*t),.05,.02),.10)
F(X.dou-.1,riser(X.mor-X.dou+.08),1.3);F(X.mor+.02,boom(2.6,2.0,30),2.0);F(X.mor+.02,stab([50,51,57],1.0),.9);F(X.mor+.04,metal(1500,.7),.6)
for i in range(4):F(X.mor+.35+i*.45,goutte(760),1.0)
coeur(X.alo-.1,X.yeu-.2,1.2);F(X.sou,riser(X.lit-X.sou),.8);F(X.lit,growl(.9,46),1.6)
# ---- le miroir
F(X.yeu,breath(.8,0),1.0);pen(X.mir+.5,X.lec-.15,.35,-.2)
for i in range(6):t=T(.28);F(X.mir+.55+i*.52,env(np.sin(2*np.pi*np.cumsum(1500+350*np.sin(2*np.pi*4*t))/SR)*(.5+.5*np.sign(np.sin(2*np.pi*90*t))),.03,.06),.22,-.2)
F(X.lec-.5,riser(.48),1.2);F(X.lec,boom(2.4,1.8,32),1.8);F(X.lec,stab([49,50,56],.9),.8);F(X.lec+.05,lape(.6),1.8)
F(X.der+.1,growl(.9,44),1.1,.4);F(X.parq+.05,step(),1.3,.3);F(X.craq,creak(.7),1.9);F(X.craq+.1,thump(70,.4,1),1.5)
F(X.ete+.05,metal(2600,.3),.8);F(X.ete+.05,parasite(.12),.8);F(X.ete+.3,breath(.6),1.6);F(X.ete+.34,growl(.6,42),1.5)
# ---- la légende, ta chambre
for i in range(30):F(X.on+R.uniform(0,X.per-X.on),knock(R.uniform(700,2200),.04),R.uniform(.15,.5),R.uniform(-.6,.6))
pluie(X.per,X.alo2,.18)
for i in range(4):F(X.per+.1+i*.33,step(),1.1,-.3+i*.15)
tics(X.alo2,X.reg,.45);F(X.reg+.05,riser(X.lit2-X.reg+.06),1.0);F(X.lit2+.14,growl(.7,48),1.7);F(X.lech-.1,lape(),1.9,-.1);F(X.lech+.33,lape(),1.9,-.1)
F(X.ver+.2,metal(2300,.2),.3,.4);F(X.chi,growl(.7,44),1.0);F(X.chi+.47,breath(.4),1.4);F(CHOC-.5,riser(.48),1.4);F(CHOC,boom(2.8,1.3,30),2.0);F(CHOC,growl(1.0,86),2.2);F(CHOC,claw(),1.3);F(CHOC+.02,stab([50,51,57],.8),.8)
finir()
