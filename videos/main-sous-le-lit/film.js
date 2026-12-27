// « La main sous le lit » : montage calé sur les mots ; les décors viennent de scenes.js.
const PL=[0,1,2,3,4].map(i=>M('ploc',i));
const X={jam:M('jamais'),que:M('quelque')-.1,att:M('attend'),des:M('juste')-.08,dess:M('dessous'),soir:M('ce')-.1,seu:M('seule'),par:M('ses')-.1,ora:M('dehors')-.02,ded:M('dedans')-.1,osl:M('oslo'),dor:M('il',1)-.1,tou:M('toujours'),
 rad:M('a',1)-.1,fla:M('flash'),hom:M('un',1)-.1,ech:M('sest'),dan:M('il',2)-.1,dang:M('dangereux'),fer:M('fermez')-.1,port:M('portes'),cla:M('clara',1)-.1,tout:M('tout'),fen:M('une')-.1,cav:M('celle')-.08,cave:M('cave'),
 min:M('minuit')-.05,bru:M('un',2)-.1,plo:PL[0]-.3,peu:M('elle')-.1,peur:M('peur'),ten:M('elle',1)-.1,lan:M('une',1)-.1,doi:M('doigts'),osl1:M('oslo',1)-.08,ren:M('elle',2)-.1,
 deu:M('deux')-.05,plo2:PL[3]-.28,lev:M('elle',3)-.1,rob:M('le',1)-.1,ferm:M('ferme',1),rem:M('elle',4)-.1,cou:M('courant'),ten2:M('elle',5)-.1,lan2:M('la',7)-.1,qua:M('quatre')-.05,for:M('le',2)-.1,fort:M('fort'),vie:M('il',3)-.1,bai:M('bain'),pou:M('elle',6)-.1,all:M('elle',7)-.1,allu:M('allume'),osl2:M('oslo',2)-.1,dou:M('dans')-.1,
 mor:M('mort')-.03,dep:M('depuis')-.1,alo:M('alors')-.1,sou:M('sous',2)-.1,lit:M('lit',3),yeu:M('elle',8)-.1,mir:M('sur')-.1,ecr:M('ecrite'),hum:M('les',2)-.1,lec:M('lecher')-.02,der:M('derriere')-.1,parq:M('le',5)-.1,craq:M('craque'),lum:M('la',13)-.1,ete:M('seteint'),
 on:M('on')-.04,per:M('personne')-.1,vien:M('vient',1),alo2:M('alors',1)-.1,reg:M('regarde')-.1,lit2:M('lit',4),si:M('et')-.1,lech:M('leche',1),ver:M('verifie')-.1,chi:M('chien',1)};
const CHOC=68.102,FIN=X.chi+.45;
const eteint=k=>{if(k>0)voile(k,'2,2,3')},apres=(t,a,q=6)=>t>=a?Math.exp(-(t-a)*q):0;
const orage=t=>Math.max(apres(t,X.ora,5),apres(t,X.ora+.42,8)*.8);
const SC=[
[0,t=>plan(t,0,X.que,[1,540,900,-.01],[1.30,560,1010,.01],()=>chambre(t,{pend:lerp(.3,1,seg(t,0,X.jam,E.out)),yeux:.9*seg(t,X.jam+.1,X.jam+.35)}),S)],
[X.que,t=>plan(t,X.que,X.soir,[1,540,860,.02],[1.35,440,900,-.01],()=>sousLit(t,{pend:lerp(.55,.9,seg(t,X.que,X.des,S)),yeux:lerp(.35,1,seg(t,X.att,X.dess,E.out))*seg(t,X.att-.1,X.att+.15),griffes:seg(t,X.des,X.dess+.1)}),E.in)],
[X.soir,t=>plan(t,X.soir,X.par,[1,540,860,0],[1.35,480,740,.01],()=>maison(t,{}),E.soft)],
[X.par,t=>{plan(t,X.par,X.ora,[1.15,540,960,-.01],[1,540,900,0],()=>maison(t,{feux:seg(t,X.par,X.ora,S)}));eteint(.75*seg(t,X.ora-.3,X.ora-.03,Li))}],
[X.ora,t=>plan(t,X.ora,X.ded,[1.18,480,700,.02],[1,540,860,0],()=>maison(t,{f:orage(t)}),E.out)],
[X.ded,t=>plan(t,X.ded,X.dor,[1.2,480,840,-.01],[1.08,600,960,.01],()=>duo(t))],
[X.dor,t=>plan(t,X.dor,X.rad,[1.0,540,900,0],[1.45,620,1160,0],()=>chambre(t,{chien:1}),E.soft)],
[X.rad,t=>plan(t,X.rad,X.hom,[1.25,540,860,-.02],[1,540,860,.01],()=>radio(t),E.out)],
[X.hom,t=>plan(t,X.hom,X.dan,[1,540,900,0],[1.2,640,1040,.02],()=>evasion(t,X.hom,X.dan+.2))],
[X.dan,t=>plan(t,X.dan,X.fer,[1,540,800,0],[1.25,540,700,-.02],()=>avis(t,X.dan),E.soft)],
[X.fer,t=>plan(t,X.fer,X.cla,[1.12,500,800,.01],[1,540,800,0],()=>verrou(t,X.port-.05),E.out)],
[X.cla,t=>plan(t,X.cla,X.fen,[1,540,720,0],[1.08,540,720,0],()=>facade(t,[0,1,2,3].map(i=>X.cla+.22+i*.22)))],
[X.fen,t=>plan(t,X.fen,X.min,[1,540,840,0],[1.45,500,800,.02],()=>soupirail(t,seg(t,X.cave-.06,X.cave+.12)*(1-seg(t,X.min-.2,X.min-.04,Li))),E.soft)],
[X.min,t=>plan(t,X.min,X.bru,[1.35,540,780,-.03],[1,540,800,0],()=>horloge(t,12,X.min+.05),E.out)],
[X.bru,t=>plan(t,X.bru,X.plo,[1,540,860,0],[1.6,310,800,-.02],()=>chambre(t,{eveil:t>X.bru+.45}),E.soft)],
[X.plo,t=>plan(t,X.plo,X.peu,[1,540,860,0],[1.22,540,1000,0],()=>goutte(t,PL.slice(0,3),{rouge:2}))],
[X.peu,t=>plan(t,X.peu,X.ten,[1,540,800,0],[1.25,540,800,.02],()=>peur(t))],
[X.ten,t=>plan(t,X.ten,X.lan,[1,540,900,0],[1.45,560,1080,0],()=>chambre(t,{pend:seg(t,X.ten,X.lan-.2),yeux:.8*seg(t,X.lan-.5,X.lan-.15)}),E.soft)],
[X.lan,t=>plan(t,X.lan,X.osl1,[1,540,840,0],[1.3,560,900,.02],()=>sousLit(t,{pend:.72,yeux:.55*seg(t,X.lan,X.lan+.3),langue:seg(t,X.lan+.25,X.doi-.2,S)}))],
[X.osl1,t=>plan(t,X.osl1,X.ren,[1.5,420,860,0],[1.2,440,860,-.02],()=>sousLit(t,{pend:.72,yeux:1,griffes:1,langue:1-seg(t,X.osl1,X.osl1+.4)}),E.out)],
[X.ren,t=>{plan(t,X.ren,X.deu,[1.3,340,820,0],[1,540,960,0],()=>chambre(t,{pend:1-seg(t,X.ren,X.ren+.3),yeux:1}),E.out);eteint(.5*seg(t,X.deu-.25,X.deu-.04,Li))}],
[X.deu,t=>plan(t,X.deu,X.plo2,[1.4,540,780,.03],[1,540,800,0],()=>horloge(t,2,X.deu+.05),E.out)],
[X.plo2,t=>plan(t,X.plo2,X.lev,[1.1,540,900,0],[1.35,540,1040,0],()=>goutte(t,PL.slice(3,5),{rouge:1}))],
[X.lev,t=>plan(t,X.lev,X.rob,[1.25,680,1120,0],[1.55,560,1150,.01],()=>chambre(t,{corps:0,pieds:seg(t,X.lev,X.lev+.45,Li),yeux:seg(t,X.lev+.3,X.lev+.5)}))],
[X.rob,t=>plan(t,X.rob,X.rem,[1,540,820,.01],[1.14,520,840,-.02],()=>robinet(t),E.soft)],
[X.rem,t=>plan(t,X.rem,X.ten2,[1,540,900,.03],[1.15,620,800,-.02],()=>escalier(t,seg(t,X.rem,X.ten2,Li)),E.in)],
[X.ten2,t=>plan(t,X.ten2,X.lan2,[1.3,520,1000,0],[1.7,520,1110,-.01],()=>chambre(t,{pend:seg(t,X.ten2,X.ten2+.6),yeux:1,yx:400}),E.soft)],
[X.lan2,t=>plan(t,X.lan2,X.qua,[1.25,560,900,.02],[1.6,600,960,-.02],()=>sousLit(t,{pend:.72,yeux:1,langue:seg(t,X.lan2,X.lan2+.35,E.out)}))],
[X.qua,t=>plan(t,X.qua,X.for,[1.45,540,780,-.04],[1,540,800,0],()=>horloge(t,4,X.qua+.05),E.out)],
[X.for,t=>plan(t,X.for,X.vie,[1,540,860,0],[1.3,540,860,0],()=>couloir(t,{G:[0,1,2,3].map(i=>X.for+.1+i*.3),l:.5,clara:seg(t,X.for,X.vie,Li)*.5}))],
[X.vie,t=>plan(t,X.vie,X.pou,[1.3,540,900,0],[1.8,540,980,.01],()=>couloir(t,{l:1,eau:seg(t,X.vie,X.pou,E.out)}),E.in)],
[X.pou,t=>plan(t,X.pou,X.all,[1,540,800,0],[1.2,540,760,0],()=>porte(t,seg(t,X.pou+.1,X.all+.1,S)))],
[X.all,t=>plan(t,X.all,X.osl2,[1,540,780,0],[1.06,540,780,0],()=>{const d=t-X.allu;bain(t,d<0?0:d<.07?1:d<.16?.1:d<.22?.9:d<.28?.2:1)})],
[X.osl2,t=>plan(t,X.osl2,X.mor,[1.06,540,800,0],[1.5,560,900,-.02],()=>bain(t,1,{ombre:seg(t,X.osl2,X.osl2+.35)}),E.in)],
[X.mor,t=>{plan(t,X.mor,X.alo,[1.5,540,880,.05],[1.08,540,860,0],()=>collier(t,[0,1,2,3].map(i=>X.mor+.35+i*.45)),E.out);eteint(.7*seg(t,X.alo-.2,X.alo-.03,Li))}],
[X.alo,t=>plan(t,X.alo,X.yeu,[1,540,900,0],[1.9,430,1130,0],()=>chambre(t,{corps:0,yeux:seg(t,X.sou+.1,X.lit+.05)}),E.in)],
[X.yeu,t=>plan(t,X.yeu,X.mir,[1.05,540,860,0],[1.3,540,800,0],()=>peur(t,{drap:0,haut:seg(t,X.yeu+.2,X.yeu+.6)*2,reg:0,bouche:.8,oeil:1.3}))],
[X.mir,t=>plan(t,X.mir,X.hum,[1.15,540,860,.01],[1,540,820,0],()=>miroir(t,.92*(seg(t,X.mir+.5,X.hum,Li))/3*1.08,0,{a:X.mir+.5}),E.out)],
[X.hum,t=>plan(t,X.hum,X.der,[1,540,800,0],[1.16,540,720,-.01],()=>miroir(t,t<X.lec-.12?lerp(1/3,2/3,seg(t,X.hum,X.lec-.2,Li)):lerp(2/3,1,seg(t,X.lec-.12,X.lec+.12,Li)),0,{a:X.mir+.5}))],
[X.der,t=>plan(t,X.der,X.parq,[1.1,560,800,0],[1.5,680,800,.02],()=>miroir(t,1,seg(t,X.der,X.parq,S),{a:X.mir+.5}),E.in)],
[X.parq,t=>plan(t,X.parq,X.lum,[1,540,1000,0],[1.25,600,1080,-.02],()=>parquet(t,seg(t,X.parq,X.craq+.12,Li)),E.in)],
[X.lum,t=>{if(t<X.ete+.05)plan(t,X.lum,X.ete+.05,[1,540,820,0],[1.1,600,800,0],()=>miroir(t,1,1,{a:X.mir+.5}));else{fillAll('#020203');yeux(540,800,lerp(1.4,2.3,seg(t,X.ete+.25,X.on,E.in)),seg(t,X.ete+.32,X.ete+.42)*(1-seg(t,X.on-.12,X.on-.04,Li)),46)}}],
[X.on,t=>plan(t,X.on,X.per,[1.2,540,1080,0],[1,540,920,0],()=>veillee(t),E.out)],
[X.per,t=>plan(t,X.per,X.alo2,[1,540,900,0],[1.2,560,860,.01],()=>reverbere(t,seg(t,X.per,X.alo2,Li)))],
[X.alo2,t=>plan(t,X.alo2,X.reg,[1,540,800,.01],[1.1,540,860,-.01],()=>taChambre(t,0))],
[X.reg,t=>plan(t,X.reg,X.si,[1.08,540,860,0],[1.2,540,900,0],()=>taChambre(t,seg(t,X.reg,X.lit2+.15,E.io),{yeux:seg(t,X.lit2+.12,X.lit2+.3)}))],
[X.si,t=>plan(t,X.si,X.ver,[1,540,840,0],[1.5,600,920,.03],()=>sousLit(t,{pend:seg(t,X.si-.2,X.si+.5)*.8,yeux:seg(t,X.si+.3,X.si+.6),langue:seg(t,X.lech-.2,X.lech+.2)}),E.in)],
[X.ver,t=>plan(t,X.ver,FIN,[1.05,540,860,0],[1.6,760,930,0],()=>taChambre(t,0,{chien:seg(t,X.ver+.2,X.chi)}),E.in)],
[FIN,t=>{if(t<CHOC){fillAll('#020203');yeux(540,820,lerp(.5,1.9,seg(t,FIN+.12,CHOC,E.in)),seg(t,FIN+.12,FIN+.2),44)}else{plan(t,CHOC,END,[1,540,860,0],[1.12,540,840,.02],()=>attaque(t,seg(t,CHOC,CHOC+.22,E.out)));eteint(seg(t,CHOC+.72,CHOC+.84,Li));if(t>CHOC+.95)yeux(540,800,1.3,1-seg(t,END-.14,END-.03,Li),46)}}]];
const TR=[[X.que,'z'],[X.soir,'l'],[X.par,'w'],[X.ora,'g'],[X.ded,'v'],[X.dor,'w'],[X.rad,'p'],[X.hom,'g'],[X.dan,'d'],[X.fer,'z'],[X.cla,'w'],[X.fen,'v'],[X.min,'l'],[X.bru,'z'],[X.plo,'p'],[X.peu,'w'],[X.ten,'z'],[X.lan,'z'],[X.osl1,'g'],[X.ren,'w'],[X.deu,'l'],[X.plo2,'p'],[X.lev,'w'],[X.rob,'v'],[X.rem,'w'],[X.ten2,'z'],[X.lan2,'z'],[X.qua,'l'],[X.for,'z'],[X.vie,'w'],[X.pou,'v'],[X.mor,'g'],[X.alo,'w'],[X.yeu,'z'],[X.mir,'d'],[X.der,'w'],[X.parq,'g'],[X.lum,'w'],[X.on,'p'],[X.per,'d'],[X.alo2,'l'],[X.reg,'w'],[X.si,'z'],[X.ver,'w'],[CHOC,'g']];
const HIT=[[.02,24],[X.jam,42],[X.que+.04,16],[X.att,24],[X.dess,46],[X.soir+.05,22],[X.seu,28],[X.par+.04,14],[X.ora+.02,52],[X.ora+.42,34],[X.ded+.04,16],[X.osl,28],[X.dor+.04,14],[X.tou,24],[X.rad+.04,18],[X.fla,30],[X.hom+.04,18],[X.ech+.12,44],[X.dan+.04,24],[X.dang,34],[X.port-.05+.13,44],...[0,1,2,3].map(i=>[X.cla+.22+i*.22,24+i*3]),[X.fen+.04,16],[X.cave,40],[X.min+.05,46],[X.bru+.45,20],[PL[0],22],[PL[1],28],[PL[2],38],[X.peu+.04,14],[X.peur,28],[X.ten+.04,14],[X.lan+.04,16],[X.doi,30],[X.osl1+.02,34],[X.ren+.04,14],[X.deu+.05,46],[PL[3],26],[PL[4],38],[X.lev+.22,24],[X.lev+.4,26],[X.rob+.04,14],[X.ferm,34],[X.rem+.04,18],[X.cou,28],[X.ten2+.04,16],[X.lan2+.05,34],[X.qua+.05,46],[X.for+.1,24],[X.for+.4,28],[X.for+.7,32],[X.fort,42],[X.vie+.04,16],[X.bai,30],[X.pou+.12,24],[X.allu,36],[X.osl2+.04,20],[X.dou+.06,26],[X.mor+.02,56],[X.dep+.1,28],[X.alo+.04,14],[X.lit,40],[X.yeu+.04,16],[X.mir+.04,20],[X.ecr,26],[X.hum+.04,18],[X.lec,54],[X.der+.04,18],[X.parq+.05,24],[X.craq+.1,42],[X.ete+.05,48],[X.ete+.34,34],[X.on+.05,20],[X.per+.04,16],[X.vien,26],[X.alo2+.04,18],[X.reg+.1,18],[X.lit2+.14,42],[X.si+.04,16],[X.lech,34],[X.ver+.04,16],[X.chi,42],[FIN+.14,26],[CHOC,58]];
const RG=[[X.jam,.2],[X.dess,.25],[X.ech+.12,.2],[X.dang,.2],[X.cave,.25],[PL[2],.2],[X.osl1,.2],[PL[4],.2],[X.fort,.25],[X.mor,.35],[X.lit,.25],[X.lec,.35],[X.lit2+.14,.25],[X.chi,.2],[CHOC,.22]];
const NG=[X.dess,X.ora+.02,X.port+.08,X.min+.05,X.osl1+.02,X.deu+.05,X.qua+.05,X.mor+.02,X.lec,X.lit2+.14,CHOC];
const COEUR={b0:88,b1:160,coupes:[[X.alo-.1,X.yeu-.3],[X.ete+.05,X.on]]};
// ---------- mots géants
function dessus(t){
 mega('JAMAIS',t,X.jam,X.que,330,240,{fond:'rouge',ls:8,r:-.04});
 mega('EN DESSOUS',t,X.dess,X.soir,330,200,{c:VIF,r:.03});
 mega('SEULE',t,X.seu,X.par,310,240,{c:VIF,ls:8,r:-.03});
 mega('OSLO',t,X.osl,X.dor,310,220,{ls:10,r:.03});
 mega('FLASH SPÉCIAL',t,X.fla,X.hom,330,170,{fond:'rouge',r:-.03});
 mega('ÉCHAPPÉ',t,X.ech+.12,X.dan,310,220,{fond:'rouge',r:-.04});
 mega('DANGER',t,X.dang,X.fer,1180,230,{fond:'rouge',ls:8,r:.04});
 mega('LA CAVE',t,X.cave,X.min,330,230,{c:VIF,r:-.03});
 mega('MINUIT',t,X.min+.05,X.bru,270,230,{fond:'rouge',ls:8,r:-.03});
 if(t>=PL[0]&&t<X.peu){const i=t<PL[1]?0:t<PL[2]?1:2;mega('PLOC',t,PL[i],X.peu,[420,380,340][i],[150,210,290][i],{c:i===2?VIF:SK2,fond:0,ls:8,r:[-.05,.05,-.03][i]})}
 mega('OSLO ?',t,X.osl1+.1,X.ren,310,230,{c:VIF,r:-.04});
 mega('2 HEURES',t,X.deu+.05,X.plo2,270,210,{fond:'rouge',r:.03});
 if(t>=PL[3]&&t<X.lev){const i=t<PL[4]?3:4;mega('PLOC',t,PL[i],X.lev,360,i===3?210:290,{c:i===3?SK2:VIF,fond:0,ls:8,r:i===3?.05:-.04})}
 mega('FERMÉ',t,X.ferm,X.rem,310,230,{c:VIF,ls:8,r:-.04});
 mega('4 HEURES',t,X.qua+.05,X.for,270,210,{fond:'rouge',r:-.03});
 if(t>=X.for+.1&&t<X.vie){const i=Math.min(3,Math.floor((t-X.for-.1)/.3));mega('PLOC',t,X.for+.1+i*.3,X.vie,330,[150,200,250,310][i],{c:i===3?VIF:SK2,fond:0,ls:8,r:(i%2?.05:-.05)})}
 mega('MORT',t,X.mor+.02,X.alo,330,340,{fond:'rouge',ls:14,r:-.04});
 mega('QUI ?',t,M('qui'),X.yeu,310,260,{c:VIF,ls:8,r:.03});
 mega('LÉGENDE',t,M('legende'),X.per,300,210,{r:-.03});
 mega('REGARDE',t,X.reg+.1,X.si,300,210,{fond:'rouge',ls:6,r:-.03});
 mega('TON CHIEN ?',t,X.chi,FIN,1230,190,{fond:'rouge',r:-.04})}
