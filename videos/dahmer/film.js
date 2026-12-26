// « Porte 213 » : affaire Jeffrey Dahmer. Montage calé sur les mots ; les décors viennent de scenes.js.
// Victimes réelles : des bougies, des photos noires, jamais de corps ni de visage. Le condamné reste une silhouette.
const X={odeur:M('odeur'),derr:M('derriere')-.1,n213:M('213'),vois:M('les')-.1,plai:M('plaignent'),lui:M('lui')-.1,acc:M('accuse'),cong:M('congelateur'),
 mil:M('milwaukee')-.08,an:M('1991'),nuit:M('une',1)-.1,garc:M('garcon'),q14:M('14'),ech:M('sechappe'),fem:M('deux')-.1,appel:M('appellent'),pol:M('police'),
 poli:M('policiers')-.3,ram:M('ramenent'),app:M('lappartement')-.2,il:M('il',1)-.1,ress:M('ressortira'),jam:M('jamais'),
 mois:M('deux',1)-.1,tard:M('tard'),homme:M('homme')-.15,court:M('court'),men:M('menotte')-.25,poig:M('poignet'),arr:M('arrete')-.2,pat:M('patrouille'),cond:M('conduit')-.3,meme:M('meme')-.2,porte2:M('porte',1),
 cette:M('cette')-.1,fou:M('fouillent'),tir:M('tiroir')-.35,diz:M('dizaines'),phot:M('photos'),app2:M('lappartement',1)-.35,restes:M('restes'),onze:M('onze')-.05,vic:M('victimes'),
 son:M('son',1)-.1,jeff:M('jeffrey'),dah:M('dahmer'),d17:M('dixsept')-.08,tre:M('treize')-.08,ans:M('ans',1),crimes:M('crimes'),
 cnd:M('condamne')-.3,pris:M('prison'),vie:M('vie'),en:M('en')-.1,a94:M('1994'),det:M('detenu'),tue:M('tue'),imm:M('limmeuble')-.1,rase:M('rase'),
 et:M('et',1)-.1,vsn:M('voisin'),tu:M('tu')-.1,conn:M('connais'),vrai:M('vraiment')};
const FIN=END-.55;
const eteint=k=>{if(k>0)voile(k,'3,3,4')},sursaut=(t,a,q=10)=>t>=a?Math.exp(-(t-a)*q):0;
// voisins : trois silhouettes dans le couloir
function voisins(t,k){const V=[[250,1830,1.02,0,.0],[850,1860,1.05,2,.16],[545,1700,.80,3,.32]];for(const[x,y,s,v,d]of V){const e=seg(k,d,d+.4,E.out);if(e>0)noirci(()=>at(x,lerp(y+500,y,e),s,Math.sin(t*2+x)*.012,()=>{for(const q of[-1,1])line([[q*34,-330],[q*40,0]],66,'#000');path('M-104-600C-60-646 60-646 104-600L96-280L-96-280Z','#000');for(const q of[-1,1])line([[q*98,-580],[q*(v===2?150:112),v===2&&q>0?-700:-330]],42,'#000');at(0,-680,1.25,0,()=>gens(v,'#000'))}),.97)}}
// rue qui défile derrière le fuyard
function fuite(t){fillAll(grad(0,0,0,1400,[[0,'#08080a'],[1,'#5b5a5c']]));lueur(540,700,900,.3);const d=(v,p,n,f)=>{for(let i=0;i<n;i++){const x=((i*p-t*v)%(n*p)+n*p)%(n*p)-320;f(x,i)}};d(420,240,8,(x,i)=>{const h=520+rnd(i)*420;g.fillStyle='#17171b';g.fillRect(x,1380-h,226,h);for(let r=0;r<6;r++)for(let q=0;q<3;q++)if(rnd(i*9+r*3+q)>.72){g.fillStyle='rgba(243,241,236,.4)';g.fillRect(x+30+q*62,1420-h+r*82,30,46)}});
 g.fillStyle=grad(0,1380,0,2000,[[0,'#4f4e50'],[1,'#050506']]);g.fillRect(-200,1380,W+400,800);d(1500,640,3,x=>lampe(x,1420,900));d(2300,300,7,(x,i)=>line([[x,1560+i%3*70],[x+170,1560+i%3*70]],8,'rgba(243,241,236,.14)'));ell(540,1512,190,24,'rgba(0,0,0,.6)');court(t,540,1500,1.12,1,1,2.3)}
const allume=(n,a,d)=>i=>i<n?1:seg(t0,a+(i-n)*d,a+(i-n)*d+.16,E.out);let t0=0;
// ---------- plans
const P=[
[0,t=>plan(t,0,X.derr,[1,540,800,-.02],[1.45,540,900,0],()=>couloir(t,{lum:.55+.45*sursaut(t,X.odeur,3),vap:1,rouge:.9}),E.in)],
[X.derr,t=>plan(t,X.derr,X.vois,[1,540,860,.02],[1.35,540,620,-.01],()=>porte(t,{vap:.8,num:t>=X.n213?VIF:SK2,judas:.8*seg(t,X.n213,X.n213+.2)}))],
[X.vois,t=>plan(t,X.vois,X.lui,[1.12,540,900,0],[1,540,860,0],()=>{couloir(t,{lum:.95,vap:.55});voisins(t,(t-X.vois)/.9)},E.out)],
[X.lui,t=>plan(t,X.lui,X.mil,[1,540,860,-.02],[1.18,540,900,.01],()=>congel(t,seg(t,X.cong-.05,X.cong+.22,E.back)))],
[X.mil,t=>plan(t,X.mil,X.nuit,[1.2,560,760,0],[1,540,800,0],()=>ville(t),E.out)],
[X.nuit,t=>plan(t,X.nuit,X.fem,[1,540,840,0],[1.25,600,1050,.01],()=>{const o=seg(t,X.garc-.12,X.garc+.06,E.out);rue(t,{porte:o,fen:.9});lampe(150,1400,760,.7);const k=seg(t,X.garc,X.fem,Li);if(t>X.garc)court(t,lerp(540,960,k),lerp(1400,1560,k),lerp(.34,.62,k),1,1,2.4)})],
[X.fem,t=>plan(t,X.fem,X.poli,[1.1,560,880,.015],[1,540,860,0],()=>{cabine(t);if(t>X.pol){const b=Math.floor(t*6)%2;lueur(b?0:1080,900,900,.55)}},E.out)],
[X.poli,t=>plan(t,X.poli,X.app,[1,540,860,0],[1.2,540,880,-.01],()=>{const k=seg(t,X.poli,X.il+.3,Li);couloir(t,{lum:.95,ouv:.75*seg(t,X.poli+.2,X.poli+.6),vap:.35});escorte(t,k)})],
[X.app,t=>plan(t,X.app,X.il,[1.3,540,880,-.01],[1.45,540,900,0],()=>{const k=seg(t,X.poli,X.il+.3,Li);couloir(t,{lum:.8,ouv:.75,vap:.5,rouge:1});escorte(t,k)})],
[X.il,t=>{const f=.42*(1-seg(t,X.il,X.jam,Q));plan(t,X.il,X.mois,[1.02,540,820,0],[1.22,540,760,0],()=>porte(t,{fente:f,num:t>=X.jam?VIF:SK2,bas:t>=X.jam?1-seg(t,X.jam+.12,X.jam+.4,Li):.9}));eteint(.72*seg(t,X.jam+.2,X.jam+.5,Li))}],
[X.mois,t=>plan(t,X.mois,X.homme,[1.3,640,820,.02],[1,540,820,0],()=>{rue(t,{fen:.7+.3*Math.sin(t*9)});lampe(150,1400,760,1)},E.out)],
[X.homme,t=>plan(t,X.homme,X.men,[1,540,900,-.02],[1.15,540,1000,.01],()=>fuite(t))],
[X.men,t=>plan(t,X.men,X.arr,[1.12,560,900,.04],[1,540,860,-.01],()=>poignet(t),E.out)],
[X.arr,t=>plan(t,X.arr,X.cond,[1,540,900,0],[1.12,540,940,0],()=>{patrouille(t);brasleves(t)})],
[X.cond,t=>plan(t,X.cond,X.meme,[1,540,840,.02],[1.9,540,860,0],()=>{couloir(t,{lum:.45,vap:.8,rouge:1});glow(540+Math.sin(t*5)*110,820,420,.4)},E.in)],
[X.meme,t=>plan(t,X.meme,X.cette,[1.15,540,700,-.02],[1,540,840,0],()=>porte(t,{torches:1,num:VIF,vap:.7,judas:.6}),E.out)],
[X.cette,t=>plan(t,X.cette,X.tir,[1,540,860,0],[1.1,540,860,.01],()=>piece(t,seg(t,X.cette,X.tir-.2)))],
[X.tir,t=>plan(t,X.tir,X.app2,[1,540,840,-.02],[1.12,540,840,.02],()=>tiroir(t,seg(t,X.tir,X.tir+.35,Li),seg(t,X.diz-.15,X.phot+.75,Li),seg(t,X.phot,X.phot+.3)))],
[X.app2,t=>{plan(t,X.app2,X.onze,[1,540,860,0],[1.35,540,900,0],()=>{congel(t,0);const x=540+Math.sin(t*1.6)*120;glow(x,960,460,.35)},E.in);eteint(seg(t,X.onze-.12,X.onze-.02,Li))}],
[X.onze,t=>{t0=t;plan(t,X.onze,X.son,[1.12,540,900,0],[1,540,900,0],()=>bougies(t,i=>i<11?seg(t,X.onze+i*.06,X.onze+i*.06+.14,E.out):0),E.out)}],
[X.son,t=>plan(t,X.son,X.d17,[1.18,540,780,.015],[1,540,820,0],()=>toise(t,seg(t,X.jeff,X.jeff+.16),{nom:t>=X.dah?1:0}),E.out)],
[X.d17,t=>plan(t,X.d17,X.tre,[1.1,540,900,0],[1,540,900,0],()=>bougies(t,i=>i<11?1:seg(t,X.d17+.05+(i-11)*.08,X.d17+.2+(i-11)*.08,E.out)),E.out)],
[X.tre,t=>plan(t,X.tre,X.cnd,[1.35,540,740,-.02],[1.12,540,780,.01],()=>toise(t,1,{}),E.out)],
[X.cnd,t=>plan(t,X.cnd,X.en,[1,540,880,0],[1.08,540,880,0],()=>{cellule(t);const k=seg(t,X.pris-.18,X.pris+.1,Li);if(k>0)barreaux(k)})],
[X.en,t=>{const m=t>=X.tue;plan(t,X.en,X.tue,[1,540,860,0],[1.22,500,960,.01],()=>{cellule(t,{ombre:seg(t,X.a94+.35,X.det+.12,Q)});barreaux(1)});if(m)eteint(seg(t,X.tue+.05,X.tue+.25,Li)*.93)}],
[X.imm,t=>plan(t,X.imm,X.et,[1,540,860,0],[1.08,540,900,-.01],()=>demolir(t,clamp((t-X.imm)/(X.et-X.imm))))],
[X.et,t=>plan(t,X.et,X.tu,[1.12,540,800,0],[1,540,800,0],()=>judas(t,.12*seg(t,X.et,X.tu,Li),0),E.out)],
[X.tu,t=>plan(t,X.tu,FIN,[1,540,800,0],[1.12,540,810,.015],()=>judas(t,.12+.88*seg(t,X.tu,X.vrai+.2,E.in),seg(t,X.vrai,X.vrai+.12)))],
[FIN,t=>plan(t,FIN,END,[1.05,540,800,.02],[1,540,800,0],()=>porte(t,{fente:.5*seg(t,FIN,END-.05,E.out),num:VIF,vap:1,judas:0,dedans:()=>{const k=seg(t,FIN+.05,END-.1,E.out);noirci(()=>at(700,1500,1.25,0,()=>{line([[-40,-330],[-46,0]],70,'#000');line([[40,-330],[46,0]],70,'#000');path('M-112-600C-60-650 60-650 112-600L98-280L-98-280Z','#000')}),k);at(700,620,.62,0,()=>visage(t,k))}}),E.out)]];
const SC=P;
const TR=[[X.derr,'z'],[X.vois,'v'],[X.lui,'w'],[X.mil,'l'],[X.nuit,'w'],[X.fem,'z'],[X.poli,'d'],[X.app,'z'],[X.il,'w'],[X.mois,'p'],[X.homme,'w'],[X.men,'z'],[X.arr,'g'],[X.cond,'w'],[X.meme,'z'],[X.cette,'v'],[X.tir,'w'],[X.app2,'d'],[X.son,'g'],[X.d17,'p'],[X.tre,'z'],[X.cnd,'l'],[X.en,'g'],[X.imm,'v'],[X.et,'p'],[X.tu,'z'],[FIN,'g']];
const HIT=[[.02,24],[X.odeur,22],[X.derr+.02,14],[X.n213,34],[X.vois+.04,16],[X.plai,18],[X.lui+.04,16],[X.acc,14],[X.cong,34],[X.mil+.08,28],[X.an,26],[X.nuit+.04,12],[X.garc,16],[X.q14,24],[X.ech,34],[X.fem+.04,16],[X.appel,12],[X.pol,30],[X.poli+.04,20],[X.ram,32],[X.app+.2,26],[X.il+.03,14],[X.ress,12],[X.jam,46],[X.mois+.04,18],[X.tard,16],[X.homme+.04,14],[X.court,24],[X.men+.04,22],[X.poig,34],[X.arr+.04,26],[X.pat,26],[X.cond+.04,14],[X.meme+.04,24],[X.porte2,28],[X.cette+.04,18],[X.fou,34],[X.tir+.3,22],[X.diz,14],[X.phot,30],[X.app2+.04,16],[X.restes,14],[X.onze+.02,42],[X.vic,14],[X.son+.04,16],[X.jeff,26],[X.dah,46],[X.d17+.05,32],[X.tre+.04,22],[X.crimes,26],[X.cnd+.3,16],[X.pris+.08,36],[X.vie,34],[X.en+.04,16],[X.a94,22],[X.det,14],[X.tue,46],[X.imm+.04,14],[X.imm+(X.et-X.imm)*.2,40],[X.rase,34],[X.et+.04,18],[X.vsn,22],[X.tu+.04,14],[X.vrai,42],[FIN+.02,34]];
const RG=[[X.n213,.2],[X.cong,.3],[X.ech,.2],[X.ram,.3],[X.jam,.3],[X.poig,.25],[X.fou,.18],[X.phot,.3],[X.dah,.35],[X.vie,.3],[X.tue,.5],[X.vrai,.25],[FIN,.15]];
const NG=[X.n213,X.an,X.jam+.03,X.poig,X.onze+.02,X.dah+.02,X.pris+.08,X.tue,X.vrai,FIN+.02];
const COEUR={b0:88,b1:160,coupes:[[X.jam+.25,X.mois],[X.tue+.1,X.imm]]};
// ---------- mots géants
function dessus(t){
 mega('FAUX.',t,X.cong+.42,X.mil,470,230,{fond:'rouge',r:-.05});
 mega('MILWAUKEE',t,X.mil+.08,X.nuit,330,170,{ls:4,r:-.03});mega('1991',t,X.an,X.nuit,600,250,{c:VIF,r:.03});
 mega('14 ANS',t,X.q14,X.fem,300,200,{c:VIF,r:-.03});
 mega('911',t,X.pol,X.poli,330,260,{c:VIF,ls:10,r:-.04});
 mega('NON.',t,X.ram,X.app,350,260,{fond:'rouge',r:-.05});
 mega('JAMAIS',t,X.jam,X.mois,820,230,{c:VIF,ls:8,r:-.03});
 mega('22 JUILLET',t,X.mois+.15,X.homme,330,170,{r:-.03});
 mega('MENOTTÉ',t,X.poig,X.arr,330,170,{fond:'rouge',ls:4,r:-.04});
 mega('213',t,X.porte2,X.cette,1180,240,{c:VIF,r:.04,ls:10});
 mega('PREUVES',t,X.phot,X.app2,330,190,{fond:'rouge',r:-.04});
 mega('11',t,X.vic,X.son,330,280,{c:VIF,r:-.03});
 mega('17',t,X.d17+.05,X.tre,330,300,{c:VIF,r:.03});
 if(t>=X.tre&&t<X.cnd){const n=Math.round(lerp(1978,1991,seg(t,X.tre+.15,X.crimes,S)));mega(String(n),t,X.tre+.05,X.cnd,1210,250,{c:VIF,r:-.03})}
 mega('À VIE',t,X.vie,X.en,820,270,{fond:'rouge',r:-.05});
 mega('1994',t,X.a94,X.tue,1190,200,{r:.03});
 mega('RASÉ',t,X.rase,X.et,330,260,{c:VIF,ls:10,r:-.04})}
