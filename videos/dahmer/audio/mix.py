"""python3 audio/mix.py : bruitages de « Porte 213 » calés sur le montage, musique « Signature horreur », voix -> mix.wav"""
import os,sys;sys.argv=[sys.argv[0],os.path.dirname(os.path.dirname(os.path.abspath(__file__)))];exec(open(sys.argv[1]+"/../moteur/sons.py").read())
automate()
F(.05,creak(.6),.5);F(M('odeur'),breath(.6,0),.7);F(M('porte')-.05,whoosh(.4,200,2500,.7),.5);F(M('213'),knock(150,.2),1.1)
for i in range(3):F(M('voisins')+i*.17,knock(230,.13),1.0,-.4+i*.3)                  # on frappe à la porte
F(M('congelateur')-.05,creak(.4),.7);F(M('congelateur')+.02,flt(noise(.9),[200,2600],'band')*np.exp(-T(.9)*4),.7);F(M('congelateur')+.42,thump(90,.3,1),1.2)
F(M('milwaukee')-.08,flt(noise(1.2),[60,2600],'band')*np.exp(-T(1.2)*3),.5)
F(M('garcon')-.12,creak(.25),.6)
for i in range(9):F(M('garcon')+i*.21,step(),.75,-.3+i*.1)                              # il court
F(M('jeunes'),snap(),.5)
for i in range(3):F(M('appellent')+i*.13,tick(1),.5)
for i in range(3):F(M('police')+i*.33,vibes(74 if i%2 else 69,.4),.35)
for i in range(8):F(M('policiers')-.2+i*.27,step(),.7,(-1)**i*.35)                      # l'escorte
F(M('ressortira')-.2,creak(.7),.7);F(M('jamais'),thump(55,.7,1),1.5);F(M('jamais')+.12,metal(300,.6),.7)
F(M('mois')-.1,flt(noise(1.0),[60,1400],'band')*np.exp(-T(1.0)*3),.4)
for i in range(7):F(M('homme')-.1+i*.19,step(),.85,-.4+i*.12)
F(M('court'),breath(.5),.8)
for i in range(6):F(M('menotte')+i*.14,metal(1500+i*170,.12),.35,-.2+i*.08)
F(M('poignet'),metal(900,.7),.8);F(M('arrete'),scratch(.45),.8);F(M('patrouille'),growl(.5,58),.4)
for i in range(5):F(M('conduit')-.2+i*.18,step(),.7,(-1)**i*.3)
for i in range(3):F(M('porte',1)+i*.13,knock(150,.16),1.2)
F(M('fouillent')-.05,dechire(.3),.6);F(M('tiroir')-.35,creak(.4),.8);F(M('tiroir')-.02,thump(110,.25,1),1.0)
for i in range(16):F(M('dizaines')-.1+i*.075,paper(.1,6),.30,-.6+(i*.37)%1.2)            # les photos tombent
F(M('restes')-.3,riser(max(.3,M('onze')-M('restes')+.25)),.6)
coeur(M('onze'),M('son',1)-.1,1.0)
for i in range(11):F(M('onze')-.05+i*.06,flt(noise(.25),[500,4000],'band')*np.exp(-T(.25)*13),.3,-.5+i*.1)
F(M('dahmer')-.45,riser(.43),.7);F(M('dahmer'),boom(2,1.5,34),1.3);F(M('dahmer')+.1,growl(1.0,46),.5)
for i in range(6):F(M('dixsept')+i*.08,flt(noise(.25),[500,4000],'band')*np.exp(-T(.25)*13),.32,-.5+i*.2)
for i in range(13):F(M('treize')+.07+i*max(.03,(M('crimes')-M('treize'))/14),tick(i%2),.4)                         # les années défilent
for i in range(9):F(M('prison')-.1+i*.022,metal(240+i*26,.35),.5,-.6+i*.15)             # les barreaux
F(M('vie'),thump(50,.6,1),1.5)
F(M('detenu')-.4,growl(1.0,40),.6)
for i in range(3):F(M('detenu')-.3+i*.3,step(),.9,.6-i*.2)
F(M('tue'),boom(2,1.4,34),1.4);F(M('tue')+.12,breath(.6),.5)
d=M('et',1)-M('limmeuble');F(M('limmeuble')-.1,whoosh(d*.24,80,700,.9),1.0);F(M('limmeuble')-.1+d*.2,boom(2.2,1.6,32),1.6)
for i in range(16):F(M('limmeuble')+d*(.24+i*.03),thump(70+(i*23)%60,.3,1),.8,-.6+(i*.41)%1.2)                    # l'immeuble tombe
F(M('voisin'),creak(.4),.5);F(M('connais')-.1,breath(.5,0),.7);F(M('vraiment'),growl(.9,44),.8)
F(DUR-.55,creak(.45),.9);F(DUR-.5,riser(.47),.7)
finir()
