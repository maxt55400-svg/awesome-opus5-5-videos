"""python3 audio/mix.py . : bruitages de Landru calés sur le montage, musique « La lame », voix -> mix.wav"""
import os,sys;sys.argv=[sys.argv[0],os.path.dirname(os.path.dirname(os.path.abspath(__file__)))];exec(open(sys.argv[1]+"/../moteur/sons.py").read())
automate()
F(M('allerretour')-.05,paper(.3,14),.5);F(M('simple')-.02,thump(80,.4,1),1.2);F(M('simple')+.1,knock(700,.1),.6)
for i in range(4):F(4.85+i*.4,step(),.55,-.3+i*.15)  # il marche
F(M('petites')-.1,paper(.35,20),.6);F(M('annonces')+.1,scratch(.4),.7)
for w in('veuf','serieux'):F(M(w)+.2,thump(90,.3,1),1.1);F(M(w)+.2,knock(240,.15),.8)
F(M('mariage')-.1,creak(1.0),.5);F(M('mariage')+.1,growl(.9,40),.45)
for i in range(16):F(M('283')+i*.05,knock(300+i*22,.06),.4,-.7+i*.09)  # les fenêtres s'allument
for i in range(6):F(M('certaines')+i*.2,thump(110,.12,1),.45);F(M('certaines')+i*.2+.07,metal(420,.12),.12)  # le train
F(M('gambais')-.06,flt(noise(1.3),[60,2600],'band')*np.exp(-T(1.3)*3),.6);F(M('village')+.1,creak(.35),.45,-.6);F(M('voit'),creak(.25),.4,.6)
for i in range(5):F(M('arriver')+i*.18,grav(),.55,-.3+i*.1)
F(M('repartir')-.1,creak(.4),.7);F(M('repartir')+.2,thump(75,.4,1),1.2);F(M('seul'),growl(1.0,46),.6)
F(M('disparue'),paper(.2,8),.3);F(M('differents'),thump(85,.3,1),.8)
for i in range(4):F(M('plein')-.1+i*.13,step(),.9,(-1)**i*.6)
coeur(26.8,28.4,1.1);F(27.0,breath(.7),.5);F(28.1,riser(.68),.7)
F(M('landru')-.02,metal(520,.8),.5);F(M('carnet')-.2,paper(.4,22),.7);pen(M('tout'),M('note')+.6,.35)
a,b=M('les')-.08+.1,M('billets')-.12+.02  # onze noms rayés
for i in range(11):F(a+(b-a)*i/10.4,flt(noise(.09),[1500,7000],'band')*np.hanning(int(.09*SR)),1.0,-.5+i*.1);F(a+(b-a)*i/10.4,knock(200,.1),.45)
F(M('billets'),paper(.25,12),.5)
for i in range(11):F(M('aucun')+.06+i*.055,thump(120-6*i,.12,.8),.45,-.6+i*.12)  # les lumières s'éteignent
F(M('est',1)-.05,creak(.5),.6);F(39.55,riser(.42),.8);F(39.8,flt(noise(.22),[700,5000],'band')*np.linspace(0,1,int(.22*SR)),1.0)
F(40.0,lame(1.6),1.7);F(40.02,boom(2.0,1.6,34),1.6);F(40.03,knock(120,.3),1.3)
coeur(41.2,42.9,1.15);F(M('laller')-.1,whoosh(.35,500,5000,.7),.6);F(M('simple',1)+.03,thump(60,.5,1),1.4)
F(43.0,metal(260,1.0),1.0);F(43.0,boom(2,1,36),1.3);F(43.5,riser(.47),.7)
finir()
