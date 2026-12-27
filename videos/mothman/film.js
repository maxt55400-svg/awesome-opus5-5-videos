// « Ne traverse pas le pont » : la créature de Point Pleasant. Montage calé sur les mots ; les décors viennent de scenes.js.
const X={yeux:M('yeux')-.12,rou:M('rouges'),noir:M('noir'),et:M('et')-.1,reg:M('regardent'),nov:M('novembre')-.1,a66:M('1966'),poi:M('point'),jeu:M('deux',1)-.1,coup:M('couples'),nuit:M('nuit'),usi:M('pres')-.1,exp:M('dexplosifs'),aba:M('abandonnee'),
 bor:M('au')-.1,sil:M('une',1)-.1,silh:M('silhouette'),met:M('deux',2),haut:M('haut'),dos:M('et',1)-.1,ail:M('ailes'),acc:M('ils',1)-.1,accm:M('accelerent'),k160:M('160')-.1,heure:M('lheure'),cho:M('la',2)-.1,suit:M('suit'),jus:M('juste')-.1,dess:M('audessus'),hur:M('elle')-.08,hurl:M('hurle'),
 len:M('le',1)-.1,jou:M('journal'),cre:M('la',3)-.1,moth:M('mothman'),pap:M('lhommepapillon'),mem:M('la',4)-.1,k150:M('150'),chi:M('un',1)-.1,chien:M('chien'),lue:M('lueurs'),fon:M('il')-.08,fonce:M('fonce'),son:M('son',1)-.1,jam:M('jamais'),
 tem:M('puis')-.1,temo:M('temoin'),dix:M('dix'),cent:M('cent'),pen:M('pendant')-.05,tre:M('treize'),peur:M('peur'),qui:M('15')-.1,dec:M('decembre'),noe:M('dix',1)-.1,noel:M('noel'),gra:M('le',5)-.1,bon:M('bonde'),cra:M('un',3)-.1,craq:M('craquement'),
 jourla:M('et',2)-.1,vue:M('vue'),per:M('perchee')-.1,sef:M('et',3)-.12,eff:M('seffondre'),voi:M('les',1)-.1,plo:M('plongent'),gla:M('glacee'),qua:M('quarantesix')-.05,mor:M('morts'),cor:M('deux',5)-.1,jam2:M('jamais',1),cau:M('la',7)-.1,cause:M('cause'),fis:M('fissure'),mil:M('millimetres'),demi:M('demi'),
 mai:M('mais')-.1,dis:M('disparait'),hib:M('un',4)-.1,hibo:M('hibou'),ave:M('un',5)-.1,aver:M('avertissement'),alo:M('alors')-.1,yeu2:M('yeux',1),rou2:M('rouges',1),fix:M('fixent')-.12,ne:M('ne',2)-.08,pas:M('pas'),pont:M('pont',3)};
const FIN=X.pont+.28,CHOC=69.565;
const eteint=k=>{if(k>0)voile(k,'3,3,4')},sursaut=(t,a,q=10)=>t>=a?Math.exp(-(t-a)*q):0;
const cligne=t=>t>X.noir+.25&&t<X.noir+.40?.08:1;
// ---------- plans
const P=[
[0,t=>plan(t,0,X.et,[1,540,860,-.02],[1.5,540,820,0],()=>foret(t,seg(t,X.yeux,X.rou+.1,E.out)*cligne(t),.85),E.in)],
[X.et,t=>plan(t,X.et,X.nov,[1.15,540,800,0],[1,540,800,.02],()=>oeil(t,lerp(.35,1,seg(t,X.et,X.reg,E.out))),E.out)],
[X.nov,t=>plan(t,X.nov,X.poi,[1.18,640,760,.01],[1,540,820,0],()=>bourg(t),E.soft)],
[X.poi,t=>plan(t,X.poi,X.jeu,[1.55,300,1000,-.01],[1.4,640,1040,.01],()=>bourg(t))],
[X.jeu,t=>plan(t,X.jeu,X.usi,[1,540,860,0],[1.14,540,980,0],()=>route(t,{v:.8}))],
[X.usi,t=>plan(t,X.usi,X.bor,[1,540,840,-.01],[1.2,600,820,.01],()=>{usine(t);eteint(.35*(1-seg(t,X.usi,X.usi+.3)))})],
[X.bor,t=>plan(t,X.bor,X.sil,[1,540,860,0],[1.3,680,860,0],()=>{const k=seg(t,X.bor,X.sil,E.in);route(t,{v:.55,fig:{x:lerp(700,790,k),y:lerp(880,1010,k),s:lerp(.16,.36,k),ail:0,yeux:seg(t,X.bor+.3,X.bor+.6)}})},E.in)],
[X.sil,t=>plan(t,X.sil,X.dos,[1.08,540,840,.02],[1,540,860,0],()=>{phares(t,{ail:0,yeux:seg(t,X.silh,X.silh+.15)});mesure(t,seg(t,X.met,X.haut+.1,S))},E.out)],
[X.dos,t=>plan(t,X.dos,X.acc,[1.35,540,680,-.02],[1,540,800,0],()=>phares(t,{ail:seg(t,X.ail-.12,X.ail+.22,E.back),bat:Math.sin(t*6)*.12,yeux:1,s:.74}),E.out)],
[X.acc,t=>plan(t,X.acc,X.k160,[1,540,900,.02],[1.3,540,900,-.02],()=>route(t,{v:3.2,z:lerp(1,.8,seg(t,X.acc,X.k160,Li))}),E.in)],
[X.k160,t=>plan(t,X.k160,X.cho,[1,540,820,-.02],[1.12,540,820,.02],()=>compteur(t,seg(t,X.k160,X.heure,E.out)))],
[X.cho,t=>plan(t,X.cho,X.jus,[1.1,520,900,.03],[1,540,860,0],()=>poursuite(t,{y:lerp(620,860,seg(t,X.cho,X.suit+.1,E.out))}),E.out)],
[X.jus,t=>plan(t,X.jus,X.hur,[1,540,800,0],[1.12,540,740,0],()=>retro(t,seg(t,X.jus,X.hur,E.in)))],
[X.hur,t=>plan(t,X.hur,X.len,[1,540,800,0],[1.14,540,820,.02],()=>cri(t,seg(t,X.hurl-.05,X.hurl+.12)*(1-seg(t,X.len-.2,X.len,Li)*.5)))],
[X.len,t=>plan(t,X.len,X.cre,[1,540,800,0],[1.22,500,860,.015],()=>journal(t,X.len))],
[X.cre,t=>plan(t,X.cre,X.mem,[1.22,540,720,0],[1,540,800,0],()=>embleme(t,seg(t,X.moth-.14,X.moth+.16,E.back)),E.io)],
[X.mem,t=>plan(t,X.mem,X.chi,[1,540,860,0],[1.12,600,900,0],()=>champ(t,{e:seg(t,X.k150,X.k150+.5)}))],
[X.chi,t=>plan(t,X.chi,X.fon,[1.2,480,1100,-.015],[1,540,960,0],()=>champ(t,{e:1,chien:()=>chien(t,360,1400,1.35,0)}),E.out)],
[X.fon,t=>plan(t,X.fon,X.son,[1,540,940,0],[1.3,700,980,.01],()=>{const k=seg(t,X.fon+.1,X.son,Li);champ(t,{e:1,chien:()=>chien(t,lerp(340,800,k),lerp(1400,1110,k),lerp(1.3,.34,k),1)});eteint(.8*seg(t,X.son-.2,X.son,Li))},E.in)],
[X.son,t=>{plan(t,X.son,X.tem,[1.18,540,900,.02],[1,540,900,-.01],()=>collier(t),E.out);eteint(.7*seg(t,X.jam+.3,X.jam+.6,Li))}],
[X.tem,t=>plan(t,X.tem,X.pen,[1.2,540,820,0],[1,540,820,0],()=>essaim(t,t<X.temo?1:t<X.dix?3:t<X.cent?10:lerp(24,100,seg(t,X.cent,X.cent+.45,Li))))],
[X.pen,t=>{o_vol=X.peur-.05;plan(t,X.pen,X.qui,[1,540,820,.01],[1.15,540,820,-.01],()=>fenetre(t,seg(t,X.pen+.05,X.peur+.02,Li)))}],
[X.qui,t=>plan(t,X.qui,X.noe,[1,540,800,0],[1.12,540,820,0],()=>calendrier(t,X.qui+.05))],
[X.noe,t=>plan(t,X.noe,X.gra,[1.12,540,760,.01],[1,540,840,0],()=>noel(t),E.out)],
[X.gra,t=>plan(t,X.gra,X.jourla,[1.3,420,1000,-.01],[1,540,860,0],()=>pont(t,0,{guirl:1,bete:0}),E.out)],
[X.jourla,t=>plan(t,X.jourla,X.per,[1.06,540,880,.015],[1.16,600,820,0],()=>{pont(t,0,{guirl:1,bete:0});temoins(t,(t-X.jourla)/1.1)})],
[X.per,t=>plan(t,X.per,X.cra,[1.25,700,700,0],[2.0,810,560,-.02],()=>pont(t,0,{guirl:1,bete:0}),E.out)],
[X.cra,t=>plan(t,X.cra,X.sef,[1,540,860,0],[1.35,600,960,.02],()=>maillon(t,seg(t,X.craq-.05,X.sef,E.in)),E.in)],
[X.sef,t=>plan(t,X.sef,X.voi,[1,540,860,.0],[1.10,540,960,-.03],()=>pont(t,.02+.72*seg(t,X.eff-.12,X.voi+.35,Li),{bete:seg(t,X.eff-.10,X.eff+.55,S)}))],
[X.voi,t=>{plan(t,X.voi,X.qua,[1,540,800,.02],[1.12,540,860,-.02],()=>dessous(t,X.voi));eteint(seg(t,X.qua-.16,X.qua-.02,Li))}],
[X.qua,t=>plan(t,X.qua,X.cor,[1.14,540,900,0],[1,540,880,0],()=>veillee(t,i=>seg(t,X.qua+i*.016,X.qua+i*.016+.14,E.out)),E.out)],
[X.cor,t=>plan(t,X.cor,X.cau,[1.25,540,900,0],[1.7,540,940,0],()=>veillee(t,()=>1,1-seg(t,X.jam2,X.jam2+.18,Li)))],
[X.cau,t=>plan(t,X.cau,X.mai,[1.15,620,980,.02],[1.75,612,1010,-.02],()=>maillon(t,1))],
[X.mai,t=>{plan(t,X.mai,X.hib,[1,540,840,0],[1.15,540,680,0],()=>envol(t,seg(t,X.mai,X.dis+.5,S)));}],
[X.hib,t=>plan(t,X.hib,X.ave,[1,540,820,0],[1.15,540,860,0],()=>hibou(t,t>X.hibo+.5&&t<X.hibo+.62?.1:1,0))],
[X.ave,t=>plan(t,X.ave,X.alo,[1,540,840,0],[1.06,540,820,0],()=>{hibou(t,1,seg(t,X.ave,X.aver+.25,E.out));if(t>X.aver)lueur(540,560,900,.28)})],
[X.alo,t=>plan(t,X.alo,X.fix,[1,540,860,0],[1.2,540,860,0],()=>tablier(t,{m:seg(t,X.alo,X.fix,Li),y:seg(t,X.yeu2-.1,X.rou2+.05,E.out)}))],
[X.fix,t=>plan(t,X.fix,FIN,[1.45,540,760,.01],[2.3,540,730,-.01],()=>tablier(t,{y:1.0,v:.18}),E.in)],
[FIN,t=>{plan(t,FIN,END,[1,540,820,0],[1.05,540,800,0],()=>tablier(t,{vol:Math.max(.02,seg(t,FIN,CHOC,E.in)),v:.5}));eteint(seg(t,CHOC+.22,CHOC+.32,Li));if(t>CHOC+.33)yeux(540,800,1.5,1-seg(t,END-.16,END-.03,Li),62)}]];
const SC=P;
const TR=[[X.et,'z'],[X.nov,'l'],[X.poi,'w'],[X.jeu,'z'],[X.usi,'v'],[X.bor,'w'],[X.sil,'z'],[X.dos,'g'],[X.acc,'w'],[X.k160,'z'],[X.cho,'w'],[X.jus,'p'],[X.hur,'z'],[X.len,'d'],[X.cre,'z'],[X.mem,'l'],[X.chi,'w'],[X.fon,'z'],[X.son,'g'],[X.tem,'p'],[X.pen,'v'],[X.qui,'d'],[X.noe,'w'],[X.gra,'l'],[X.jourla,'w'],[X.per,'z'],[X.cra,'g'],[X.sef,'g'],[X.voi,'w'],[X.cau,'z'],[X.mai,'d'],[X.hib,'v'],[X.ave,'g'],[X.alo,'l'],[X.fix,'z'],[FIN,'g']];
const HIT=[[.02,22],[X.yeux+.1,24],[X.rou,34],[X.noir,18],[X.et+.04,18],[X.reg,40],[X.nov+.06,28],[X.a66,28],[X.poi,18],[X.jeu+.04,14],[X.nuit,16],[X.usi+.04,18],[X.exp,16],[X.aba,28],[X.bor+.04,14],[X.sil+.04,18],[X.silh,30],[X.met,18],[X.haut,24],[X.dos+.04,18],[X.ail,44],[X.acc+.04,20],[X.accm,24],[X.k160+.05,26],[X.heure,28],[X.cho+.04,16],[X.suit,34],[X.jus+.04,16],[X.dess,28],[X.hur+.04,16],[X.hurl,46],[X.len+.3,24],[X.jou,28],[X.cre+.04,14],[X.moth,48],[X.pap,28],[X.mem+.04,16],[X.k150,18],[X.chi+.04,14],[X.chien,20],[X.lue,24],[X.fon+.04,14],[X.fonce,28],[X.son+.04,16],[X.jam,42],[X.tem+.04,14],[X.temo,18],[X.dix,28],[X.cent,44],[X.pen+.04,14],[X.tre,26],[X.peur,36],[X.qui+.05,20],[X.dec,20],[X.qui+.65,30],[X.noe+.04,16],[X.noel,24],[X.gra+.04,18],[X.bon,28],[X.jourla+.04,16],[X.vue,36],[X.per+.12,32],[M('pont',1),26],[X.cra+.04,18],[X.craq,38],[X.sef+.04,16],[X.eff,52],[X.eff+.45,34],[X.voi+.04,26],[X.plo,26],[X.gla,28],[X.qua+.03,38],[X.mor,28],[X.jam2,30],[X.cau+.04,22],[X.fis,34],[X.mil,20],[X.demi,26],[X.mai+.04,14],[X.dis,32],[X.hib+.04,14],[X.hibo,24],[X.ave+.04,18],[X.aver,42],[X.alo+.04,16],[X.yeu2,20],[X.rou2,32],[X.fix+.12,24],[X.ne+.04,14],[X.pas,38],[X.pont,30],[FIN+.02,26],[CHOC,54]];
const RG=[[X.rou,.2],[X.ail,.3],[X.suit,.2],[X.hurl,.35],[X.moth,.35],[X.jam,.3],[X.cent,.3],[X.peur,.2],[X.vue,.25],[X.craq,.25],[X.eff,.45],[X.mor,.15],[X.aver,.3],[X.rou2,.2],[X.pas,.3],[CHOC-.12,.3]];
const NG=[X.reg,X.vue,X.ail,X.hurl+.02,X.moth+.02,X.cent,X.eff+.02,X.fis,X.aver,X.pas,CHOC];
const COEUR={b0:88,b1:160,coupes:[[X.jam+.3,X.tem],[X.jam2+.1,X.cau]]};
// ---------- mots géants
function dessus(t){
 mega('NOVEMBRE',t,X.nov+.06,X.poi,320,170,{ls:4,r:-.03});mega('1966',t,X.a66,X.poi,580,250,{c:VIF,r:.03});
 mega('POINT PLEASANT',t,X.poi+.05,X.jeu,330,150,{r:-.03});
 mega('ABANDONNÉE',t,X.aba,X.bor,330,190,{fond:'rouge',r:-.04});
 mega('2 MÈTRES',t,X.met,X.dos,300,200,{c:VIF,r:-.03});
 mega('DES AILES',t,X.ail,X.acc,330,210,{fond:'rouge',r:-.04});
 mega('160',t,X.k160+.05,X.cho,320,320,{c:VIF,r:.03,ls:10});
 mega('MOTHMAN',t,X.moth,X.mem,1180,230,{fond:'rouge',ls:8,r:-.03});
 mega('À 150 KM',t,X.k150,X.chi,330,190,{r:-.03});
 mega('JAMAIS',t,X.jam,X.tem,330,240,{c:VIF,ls:8,r:-.04});
 if(t>=X.temo&&t<X.pen)mega(t<X.dix?'2':t<X.cent?'10':'100',t,t<X.dix?X.temo:t<X.cent?X.dix:X.cent,X.pen,1200,300,{c:VIF,r:t<X.cent?.03:-.04});
 mega('13 MOIS',t,X.tre,X.qui,250,200,{c:VIF,r:-.03});
 mega('J-10',t,X.noel,X.gra,330,260,{fond:'rouge',r:-.04});
 mega('ELLE ÉTAIT LÀ ?',t,X.per+.35,X.cra,1250,170,{fond:'rouge',r:-.03});
 mega('46',t,X.mor,X.cor,360,340,{c:VIF,r:-.03});
 mega('2,5 MM',t,X.mil,X.mai,360,250,{fond:'rouge',r:-.04});
 mega('DISPARUE',t,X.dis,X.hib,330,200,{r:-.03});
 mega('HIBOU ?',t,X.hibo,X.ave,330,210,{r:.03});
 mega('OU PAS.',t,X.aver+.25,X.alo,310,200,{fond:'rouge',r:-.04});
 mega('NE TRAVERSE PAS',t,X.pas,FIN,330,190,{fond:'rouge',r:-.04})}
