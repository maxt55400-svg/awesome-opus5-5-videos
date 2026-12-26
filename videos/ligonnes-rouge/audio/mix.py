"""python3 audio/mix.py . : bruitages de Ligonnès calés sur le montage, musique « Signature horreur », voix -> mix.wav"""
import os,sys;sys.argv=[sys.argv[0],os.path.dirname(os.path.dirname(os.path.abspath(__file__)))];exec(open(sys.argv[1]+"/../moteur/sons.py").read())
automate()
F(.05,paper(.4,18),.6);F(M('retourner'),paper(.2,8),.4);F(M('expediteurs'),creak(.6),.35,.5)
for i in range(3):F(M('mot')-.1+i*.3,step(),.7,-.5+i*.4)
F(M('vide'),thump(60,.5,1),1.0);F(M('nantes')-.08,flt(noise(1.2),[60,2600],'band')*np.exp(-T(1.2)*3),.5)
for i in range(6):F(M('toute')+i*.085,knock(520+i*40,.06),.45,-.5+i*.2)      # fenêtres allumées
for i in range(6):F(M('disparu')+i*.05,knock(200-i*12,.1),.7,.5-i*.2);F(M('disparu')+.1+i*.05,thump(90,.15,1),.4)  # éteintes
pen(M('lettre')-.2,M('mission'),.32);F(M('mission')-.05,scratch(.25),.5);F(M('secrete')+.3,thump(90,.3,1),1.1);F(M('amerique')+.3,thump(90,.3,1),1.1)
F(M('depart')-.1,whoosh(1.2,120,900,.6),.6)
for i in range(3):F(M('mais')+i*.35,step(),.6,-.4+i*.4)
F(M('police')-.1,creak(.35),.6)
for i in range(9):F(M('decouvre')-.1+i*.05,knock(180+i*14,.14),.6,-.6+i*.15)  # les lames du plancher
coeur(M('cinq')-.3,M('pere')-.4,.95)
for u in(M('mere'),M('quatre'),M('quatre')+.14,M('quatre')+.28,M('quatre')+.42):F(u,flt(noise(.3),[500,4000],'band')*np.exp(-T(.3)*12),.35)  # flammes
F(M('manque')-.42,breath(.35,0),.8);F(M('pere')+.05,dechire(.3),.6);F(M('pere')+.5,thump(70,.4,1),.8);F(M('xavier')-.8,riser(.78),.8)
F(M('ligonnes'),growl(.8,42),.4)
for i in range(14):F(M('six')+i*.42,step(),.42,-.4+i*.06)  # pas sur le parking
F(M('six')-.1,flt(noise(M('disparait')+.5-M('six')),[3000,7000],'band'),.035)
F(M('filme'),snap(),1.1);F(M('disparait')+.28,parasite(.22),1.0);F(M('disparait')+.3,boom(1.8,1.3,36),1.2)
F(M('depuis')+.2,paper(.2,8),.4)
for w in('fausses','pistes'):F(M(w)+.16,thump(90,.35,1),1.3);F(M(w)+.16,knock(230,.18),.9)
F(M('quinze'),creak(.5),.4)
F(M('reste'),paper(.6,18),.45);F(M('mot',1)-.5,riser(.44),.7);F(M('mot',1),boom(2,1.4,36),1.3)
for i in range(3):F(M('mot',1)+.45+i*.3,step(),.8,.6-i*.4)
F(DUR-.55,growl(.5,60,.3),.9);F(DUR-.5,riser(.47),.7)
finir()
