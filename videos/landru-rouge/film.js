// « L'aller simple » : l'affaire Landru, version choc. Montage calé sur les mots ; les décors viennent de scenes.js.
const X={lui:M('lui'),ar:M('allerretour'),elle:M('elle'),un2:M('un',1)-.12,simple:M('simple'),paris:M('paris')-.06,an:M('1915'),homme:M('homme')-.16,passe:M('passe'),pet:M('petites')-.16,ann:M('annonces'),
 il:M('il')-.1,veuf:M('veuf'),ser:M('serieux'),promet:M('promet')-.12,mar:M('mariage'),n283:M('283')-.04,fem:M('femmes'),ent:M('entrent'),cont:M('contact'),lui2:M('lui',1),cert:M('certaines')-.1,inv:M('invitees')-.05,dans:M('dans')-.1,isol:M('isolee'),gam:M('gambais')-.06,
 vil:M('village')-.12,voit:M('voit'),arr:M('arriver')-.12,deux:M('deux'),rep:M('repartir')-.14,seul:M('seul'),fam:M('deux',1)-.08,cher:M('cherchent'),disp:M('disparue'),noms:M('deux',2)-.08,diff:M('differents'),pour:M('pour',2),seul2:M('seul',1),avril:M('avril')-.06,d1919:M('1919'),
 rec:M('reconnu'),plein:M('plein')-.1,son:M('son')-.1,nom:M('nom'),landru:M('landru')-.02,carnet:M('dans',1)-.1,tout:M('tout'),note:M('note'),les:M('les')-.08,dispa:M('disparues'),bil:M('billets')-.12,train:M('train'),onze:M('onze')-.05,vic:M('victimes'),auc:M('aucun')-.06,corps:M('corps'),
 auc2:M('aucun',1)-.06,aveu:M('aveu'),en:M('en',2)-.08,d22:M('1922'),est:M('est',1),guil:M('guillotine'),cette:M('cette')-.06,fois:M('fois'),aller:M('laller')-.1,simple2:M('simple',1),pourlui:M('pour',3),lui3:M('lui',2)};
const LAME=38.4,F=(t,a,b,fa,fb)=>lerp(fa,fb,clamp((t-a)/(b-a))); // temps réel -> temps du décor d'origine
for(const s of['PARIS, 1915','GAMBAIS','AVRIL 1919','10 FEMMES, 1 JEUNE HOMME','25 FÉVRIER 1922','M. DUPONT','M. FRÉMYET'])SANS.add(s);
// ---------- dessins nouveaux
// le visage dans le noir : seuls les yeux et une bande de lumière
function regard(t,s,o={}){const y=o.y??760,op=o.op??1,b=(t%2.3)<.07&&!o.fixe?.1:1,e=o.rouge??1;fillAll('#040405');lueur(540,y,620,.20*e*op);
 const h=(o.h??35)*s*op*b;if(h<1)return;clip(()=>{g.moveTo(-80,y-h+44);g.lineTo(1160,y-h-44);g.lineTo(1160,y+h-44);g.lineTo(-80,y+h+44)},()=>{fillAll('#2a2a2e');at(540,y+33*s,s,0,()=>{mugFront();for(const q of[-1,1]){ell(q*32,-32,13,9,e?'#ffd9d6':'#fff');ell(q*32+(o.dx||0),-32,8.5,8.5,e?VIF:NIGHT);ell(q*32+(o.dx||0),-32,3.6,3.6,NIGHT)}});g.fillStyle='rgba(5,5,6,.34)';for(let i=-3;i<4;i++)poly([[-80,y+i*h*.62+44],[1160,y+i*h*.62-44],[1160,y+i*h*.62-44+h*.13],[-80,y+i*h*.62+44+h*.13]],'rgba(5,5,6,.5)')});
 if(e)for(const q of[-1,1])lueur(540+q*32*s,y+1*s,70*s,.5*op)}
// ombre d'une main immense qui se referme
function mainOmbre(t,k,x,y,s){shadow(()=>at(x,y,s,-.1,()=>{line([[760,-560],[330,-170]],250,'#000');ell(270,-110,190,165,'#000',-.6);const q=lerp(0,1,k);
 for(const[a,l,w,r]of[[-2.72,330,78,.55],[-2.98,390,84,.72],[-3.26,370,80,.86],[-3.56,300,70,1.0]]){const x0=250+Math.cos(a)*120,y0=-90-Math.sin(a)*-120,m=[x0+Math.cos(a)*l*.55,y0+Math.sin(a)*l*-.0+Math.sin(-a)*-l*.55],e=a-r*q;line([[x0,y0],[x0+Math.cos(a)*l*.55,y0+Math.sin(a)*l*.55],[x0+Math.cos(a)*l*.55+Math.cos(e)*l*.55,y0+Math.sin(a)*l*.55+Math.sin(e)*l*.55]],w,'#000')}
 line([[230,30],[60,150-q*40],[-60,170-q*110]],86,'#000')}),.93)}
function piege(t){const k=seg(t,X.mar-.1,X.n283-.1,Q);vue(1.12+.3*k,540,960,0,()=>{fillAll(grad(0,0,0,1500,[[0,'#77756f'],[1,'#dedbd3']]));lueur(540,900,800,.5*k);mainOmbre(t,k,560,760,1.35);g.fillStyle='#050506';g.fillRect(-200,1330,W+400,900);at(430,1370,.86,0,()=>woman(0,{walk:0,c:'#0c0c0f'}));for(const s of[0])at(430,1370,.86,0,()=>line([[-60,-650],[58,-660]],10,VIF,'butt'))})}
// le village guette derrière ses volets
function village(t){fillAll(grad(0,0,0,1700,[[0,'#5b5a5c'],[1,'#2c2c30']]));for(let r=0;r<16;r++)for(let c=0;c<7;c++){g.fillStyle=`rgba(8,8,10,${.05+rnd(r*7+c)*.12})`;g.fillRect(c*190-80+(r&1)*90,r*130-40,180,120)}
 [[290,470,1],[800,520,2],[300,1130,3],[790,1190,4]].forEach(([x,y,i])=>{const a=X.vil+.03+i*.11,o=seg(t,a,a+.12,E.out);g.fillStyle='#08080a';g.fillRect(x-215,y-255,430,510);for(const s of[-1,1]){g.fillStyle='#3a3a3e';g.fillRect(s<0?x-195:x+6,y-235,189,470)}
  for(let l=0;l<9;l++){const Y=y-205+l*48;g.fillStyle='#050506';for(const s of[-1,1])g.fillRect(s<0?x-178:x+22,Y,156,o>0&&(l===3||l===4)?lerp(12,40,o):12)}
  if(o>0){const dx=Math.sin(t*2.2+i)*12+10;for(const s of[-1,1]){const X0=x+s*100;at(X0,y-20,[1,o*(((t+i*.37)%1.1)<.06?.1:1)],0,()=>{ell(0,0,46,25,'#f3f1ec');ell(dx,0,17,19,NIGHT)})}g.fillStyle='#3a3a3e';g.fillRect(x-195,y-31+2,389,9)}})}
// la maison : fenêtres rouges quand il repart seul
function braise(ft,k){zoom(K(ft,[[18.25,1],[22.6,1.09,Li],[24.9,1.02,S]]),620,1000,()=>{for(const x of[522,792]){g.globalAlpha=k;g.fillStyle=VIF;g.fillRect(x,890,84,112);line([[x+42,890],[x+42,1002]],7,'#08080a');line([[x,946],[x+84,946]],7,'#08080a');g.globalAlpha=1;lueur(x+42,946,300,.75*k)}lueur(858,560,240,.45*k)})}
// la page du carnet : onze noms, rayés un par un
const RAY=i=>lerp(X.les+.1,X.bil+.02,i/10.4);
function noms(t){const k=seg(t,X.les-.05,X.bil+.1,Li);vue(1.34-.22*k,520,lerp(560,930,k),-.05+.03*k,()=>{fillAll('#d3d0c8');for(let i=0;i<24;i++)line([[-100,130+i*122],[1200,130+i*122]],3,'rgba(8,8,10,.2)');g.fillStyle=grad(-100,0,170,0,[[0,'rgba(0,0,0,.6)'],[1,'rgba(0,0,0,0)']]);g.fillRect(-120,-100,400,2300);
 NAMES.forEach((s,i)=>{const y=236+i*122;T(s,170,y,96,'Elite',NIGHT,'left');const a=RAY(i),q=seg(t,a,a+.07,Li);if(q>0){const w=tw(s,96,'Elite');line([[140,y-20+rnd(i)*10],[140+(w+70)*q,y-44+rnd(i+3)*18]],17,VIF)}});
 g.save();g.globalCompositeOperation='multiply';for(let i=0;i<20;i++){g.fillStyle='rgba(20,20,26,.30)';poly([[-50,150+i*122],[1130,-20+i*122],[1130,18+i*122],[-50,188+i*122]]);g.fill()}g.restore()})}
// gros plan de la lame qui attend, puis tombe
function lame(t){const k=seg(t,X.est-.1,X.guil,Li),f=t<X.guil+.1?0:E.in(clamp((t-X.guil-.1)/.2)),j=Math.sin(t*70)*3*k;vue(1.02+.1*k,540,800,0,()=>{fillAll(grad(0,0,0,1700,[[0,'#a9a69f'],[1,'#3a3a3e']]));lueur(540,900,900,.35+.3*k);for(const x of[190,890]){g.fillStyle='#08080a';g.fillRect(x-56,-300,112,2600);g.fillStyle='#232327';g.fillRect(x-30,-300,14,2600)}g.fillStyle='#08080a';g.fillRect(60,-20+0,960,110);line([[540,-200],[540,260+f*1900]],10,'#08080a');
 const y=300+j+f*1900;sh(26);poly([[250,y],[830,y],[830,y+560],[250,y+860]],'#141418');sh(0);poly([[250,y+770],[830,y+470],[830,y+560],[250,y+860]],'#f3f1ec');g.fillStyle='#08080a';g.fillRect(230,y-60,620,130);for(const x of[330,540,750])ell(x,y+5,18,18,'#5b5a5c');const q=((t-X.est)*1.6)%1;if(f===0)clip(()=>{g.moveTo(250,y+770);g.lineTo(830,y+470);g.lineTo(830,y+560);g.lineTo(250,y+860)},()=>glow(lerp(200,900,q),lerp(850,470,q),170,1))})}
function foule(t,ft){s12(ft)}
const NOIR=t=>{fillAll('#040405')};
// ---------- plans
const P=[
[0,t=>{const k=seg(t,0,X.ar-.2,Li);vue(1+.10*k,540,760,0,()=>regard(t,4.3,{op:lerp(.75,1,seg(t,0,.22,E.out)),fixe:1,dx:lerp(-5,5,seg(t,.35,.7,S))}))}],
[X.ar-.14,t=>plan(t,X.ar-.14,X.elle-.3,[1.7,470,760,-.05],[1.28,540,790,0],()=>s1(F(t,X.ar-.14,X.elle-.3,.9,1.9)),E.out)],
[X.elle-.2,t=>plan(t,X.elle-.2,X.un2,[2.1,300,640,.03],[1.75,290,690,0],()=>s1(F(t,X.elle-.2,X.un2,2.25,2.44),{noTicket:1,hand:0}))],
[X.un2,t=>plan(t,X.un2,X.paris,[1.22,540,980,.03],[1.5,540,1130,-.02],()=>{s1(F(t,X.un2,X.simple+.1,2.44,3.2));})],
[X.paris,t=>plan(t,X.paris,X.an,[1.5,540,900,.05],[1.15,540,900,0],()=>s2(F(t,X.paris,X.homme,4.95,5.75)),E.out)],
[X.an+.52,t=>plan(t,X.an+.52,X.homme,[2.5,590,1330,-.05],[2.2,560,1330,0],()=>s2(F(t,X.an,X.homme,5.3,6.3)))],
[X.homme,t=>{const f=F(t,X.homme,X.pet,6.2,6.9),x=lerp(690,470,seg(f,4.7,7.5,Li));plan(t,X.homme,X.pet,[2.0,x,720,.03],[3.1,x-16,700,-.03],()=>s2(f),E.in)}],
[X.pet,t=>plan(t,X.pet,X.ann+.1,[1.5,540,420,.08],[1.35,540,860,0],()=>s3(F(t,X.pet,X.ann+.1,7.62,8.05)),E.out)],
[X.ann+.1,t=>plan(t,X.ann+.1,X.il,[1.5,540,800,-.03],[2.0,540,820,.02],()=>s3(F(t,X.ann+.1,X.il-.2,8.05,8.95)))],
[X.il,t=>plan(t,X.il,X.ser-.12,[1.55,760,900,.04],[1.25,640,900,0],()=>s4(F(t,X.il,X.ser,9.55,10.6)),E.out)],
[X.ser-.12,t=>plan(t,X.ser-.12,X.promet,[2.5,770,780,-.05],[2.8,765,760,.02],()=>s4(F(t,X.ser,X.promet,10.7,11.6)))],
[X.promet,t=>plan(t,X.promet,X.mar-.1,[2.0,560,870,.05],[3.0,575,890,-.02],()=>s4(F(t,X.promet,X.mar,11.72,12.5)),E.out)],
[X.mar-.1,piege],
[X.n283,t=>s5(F(t,X.n283,X.cont,13.4,14.49))],
[X.cont+.1,t=>{s5(14.49);const k=seg(t,X.cont+.1,X.cert,Li);teinte(E.out(clamp(k*2))*.9);zoom(1+k*.3,540,760,()=>shadow(()=>at(540,1790,2.05,0,()=>man(0,{walk:0})),.9*clamp(k*3)))}],
[X.cert,t=>plan(t,X.cert,X.inv,[1.3,540,720,.02],[1.12,540,720,0],()=>s6(F(t,X.cert,X.inv,16.75,17.4)),E.out)],
[X.inv,t=>plan(t,X.inv,X.dans,[3.0,340,900,-.06],[3.6,330,930,.02],()=>s6(F(t,X.inv,X.dans,17.4,18.0)))],
[X.dans,t=>plan(t,X.dans,X.gam,[1.0,540,860,0],[1.75,700,900,.02],()=>s7(F(t,X.dans,X.gam,18.3,19.1)),E.in)],
[X.gam,t=>{const f=Math.exp(-Math.max(0,t-X.gam)*7)+.8*Math.exp(-Math.max(0,t-X.gam-.32)*9)*(t>X.gam+.32);plan(t,X.gam,X.vil,[2.4,700,860,-.05],[2.05,700,880,0],()=>{s7(19.1);g.fillStyle=`rgba(243,241,236,${Math.min(.8,f*.6)})`;g.fillRect(-300,-300,1700,2500)})}],
[X.vil,t=>plan(t,X.vil,X.arr,[1.12,540,830,.02],[1.4,540,830,-.02],()=>village(t))],
[X.arr,t=>plan(t,X.arr,X.rep-.1,[1.7,430,1250,.03],[2.3,640,1020,0],()=>s7(F(t,X.arr,X.rep-.1,20.7,22.4)))],
[X.rep-.1,t=>{const f=F(t,X.rep-.1,X.seul+.2,22.75,23.85);plan(t,X.rep-.1,X.seul,[2.7,694,1030,0],[1.9,720,1060,.02],()=>{s7(f);braise(f,seg(t,X.rep+.1,X.rep+.25,Li))})}],
[X.seul,t=>{const f=F(t,X.seul,X.fam,23.85,24.7);plan(t,X.seul,X.fam,[1.25,620,900,-.03],[1.5,760,980,.02],()=>{s7(f);braise(f,1)})}],
[X.fam,t=>plan(t,X.fam,X.disp-.1,[1.9,290,540,.04],[1.7,790,520,-.02],()=>s8(F(t,X.fam,X.disp-.1,25.1,25.6)))],
[X.disp-.1,t=>plan(t,X.disp-.1,X.noms,[1.35,540,600,0],[1.12,540,640,0],()=>s8(F(t,X.disp-.1,X.noms,25.7,26.7)),E.out)],
[X.noms,t=>plan(t,X.noms,X.pour,[1.1,540,980,-.02],[1.3,540,1080,.02],()=>s8(F(t,X.noms,X.pour,27.0,28.2)))],
[X.pour,t=>plan(t,X.pour,X.seul2,[1.3,540,1080,.02],[1.9,540,1010,0],()=>s8(F(t,X.pour,X.seul2,28.25,28.84)),E.in)],
[X.seul2,t=>{const k=seg(t,X.seul2,X.avril,Li);vue(1.1+.25*k,540,760,.02,()=>regard(t,5.0,{h:38}))}],
[X.avril,t=>plan(t,X.avril,X.rec-.62,[1.4,500,900,.03],[1.12,540,900,0],()=>s9(F(t,X.avril,X.rec-.62,29.75,30.7)),E.out)],
[X.rec-.62,t=>{const f=F(t,X.rec-.62,X.rec,30.7,31.5),x=lerp(330,560,seg(f,29.6,33.4,Li));plan(t,X.rec-.62,X.rec-.05,[1.7,x,1250,-.03],[1.9,x,1000,.02],()=>s9(f))}],
[X.rec-.05,t=>{const f=F(t,X.rec-.05,X.plein,32.2,32.5);plan(t,X.rec-.05,X.plein,[1.5,540,700,.04],[1.7,540,700,-.02],()=>s9(f));g.globalAlpha=1;for(let i=0;i<10;i++){const a=i/10*TAU+t*.6,r=390+Math.sin(t*30)*8;line([[540+Math.cos(a)*r,800+Math.sin(a)*r],[540+Math.cos(a)*(r+90),800+Math.sin(a)*(r+90)]],14,VIF)}}],
[X.plein,t=>{const k=seg(t,X.plein,X.son,Li);vue(1.05+.12*k,540,900,-.02,()=>{fillAll(grad(0,0,0,1500,[[0,'#2c2c30'],[1,'#a9a69f']]));floor(1380,540,.7);glow(540,700,800,.5);at(540,1470,1.25,0,()=>man(0,{walk:0,face:-1}));for(const[x,d,s,f]of[[-60,0,1.7,1],[1130,.12,1.75,-1],[230,.26,1.5,1],[880,.34,1.5,-1]]){const q=seg(t,X.plein+d,X.plein+d+.16,E.out);if(q>0)shadow(()=>at(lerp(f>0?-500:1580,x,q),1760,s,0,()=>man(0,{walk:0,face:f,reach:.9*q})),.96)}})}],
[X.son,t=>{const k=seg(t,X.son,X.landru,E.in);vue(1+.5*k,540,770,0,()=>regard(t,3.2,{h:lerp(9,34,k),rouge:0,dx:Math.sin(t*9)*3}))}],
[X.landru,t=>plan(t,X.landru,X.carnet,[1.06,540,900,0],[1.14,540,880,-.015],()=>{const u=t-X.landru;s10(34.9);if(u<.5){g.fillStyle=`rgba(255,255,255,${Math.exp(-u*12)})`;g.fillRect(-300,-300,1700,2600)}})],
[X.carnet,t=>plan(t,X.carnet,X.tout,[1.7,420,640,.06],[1.4,560,680,-.01],()=>s11(F(t,X.carnet,X.tout,35.95,36.9)),E.out)],
[X.tout,t=>plan(t,X.tout,X.les,[1.7,330,560,-.04],[1.55,320,820,.02],()=>s11(F(t,X.tout,X.les,37.7,38.9)))],
[X.les,noms],
[X.bil+.1,t=>plan(t,X.bil+.1,X.onze,[1.3,540,1160,.03],[1.75,560,1180,-.02],()=>s11(F(t,X.bil+.1,X.train+.2,39.55,40.4)))],
[X.onze,t=>plan(t,X.onze,X.auc,[1.35,540,1100,0],[1.05,540,900,0],()=>s12(F(t,X.onze,X.vic+.25,41.0,41.8)),E.out)],
[X.auc,t=>plan(t,X.auc,X.auc2,[1.05,540,900,0],[1.3,540,1050,0],()=>s12(F(t,X.auc+.05,X.auc2-.15,42.3,43.45)))],
[X.auc2,t=>{const k=seg(t,X.auc2,X.en,Li);vue(1.05+.28*k,540,760,.02*k,()=>regard(t,4.6,{h:36}))}],
[X.en,t=>plan(t,X.en,X.est-.1,[1.5,680,900,.04],[1.1,640,900,0],()=>s13(F(t,X.en,X.est,45.2,46.6)),E.out)],
[X.est-.1,lame],
[LAME,t=>{fillAll('#040405');const u=t-LAME,q=Math.exp(-u*3.2);line([[-300,1160],[1400,560]],10*q+1,`rgba(255,28,36,${q})`,'butt');lueur(540,860,700,.35*q)}],
[X.cette,t=>{const f=F(t,X.cette,X.aller,47.9,48.34);vue(1.02,540,860,0,()=>{s14(f);const k=seg(t,X.fois-.05,X.aller,S);g.globalAlpha=1;ell(540,1440,300,50,`rgba(0,0,0,${.5*k})`)})}],
[X.aller,t=>plan(t,X.aller,X.pourlui,[1.02,540,860,0],[1.3,540,820,.02],()=>s14(F(t,X.aller,X.simple2+.05,48.35,48.86)))],
[X.pourlui-.02,t=>{const k=seg(t,X.lui3-.05,END-.5,Li);vue(1.04+.1*k,540,800,0,()=>{fillAll(grad(0,0,0,1500,[[0,'#0c0c0f'],[1,'#3a3a3e']]));glow(540,300,900,.35);poly([[430,-60],[650,-60],[1000,1500],[80,1500]],'rgba(243,241,236,.12)');floor(1380,540,.6);at(540,1490,1.32,0,()=>man(0,{walk:0,face:-1}));const c=seg(t,X.pourlui,X.lui3,E.in);for(let i=0;i<7;i++){const x=90+i*150;g.fillStyle='#050506';g.fillRect(x-19,-300+(1-c)*-2300,38,2500)}if(c>=1){g.fillStyle='#050506';g.fillRect(-200,430,1500,34);g.fillRect(-200,1210,1500,34)}})}],
[END-.5,t=>{const k=seg(t,END-.5,END,E.in);vue(1+.05*(1-k),540,760,0,()=>regard(t,lerp(6.6,4.3,E.out(k)),{fixe:1,op:lerp(1,.78,k),dx:-5}))}]];
const SC=P;
// transitions : l lame, d déchirure, p poinçon, v volets, w filé, z zoom, g parasites, c coupe
const TR=[[X.ar-.14,'z'],[X.elle-.2,'w'],[X.paris,'v'],[X.homme,'z'],[X.pet,'w'],[X.il,'d'],[X.promet,'w'],[X.mar-.1,'g'],[X.n283,'z'],[X.cert,'w'],[X.inv,'p'],[X.dans,'v'],[X.vil,'w'],[X.arr,'z'],[X.fam,'l'],[X.noms,'w'],[X.seul2,'g'],[X.avril,'v'],[X.plein,'w'],[X.carnet,'d'],[X.les,'z'],[X.bil+.1,'p'],[X.onze,'v'],[X.auc2,'g'],[X.en,'w'],[X.est-.1,'z'],[LAME,'l'],[X.aller,'c'],[X.pourlui-.02,'c'],[END-.5,'g']];
const HIT=[[.02,22],[X.ar,22],[X.elle,14],[X.un2+.32,26],[X.simple+.1,32],[X.paris+.04,16],[X.an,26],[X.homme+.3,12],[X.ann+.16,24],[X.veuf,20],[X.ser,24],[X.mar,30],[X.n283+.04,34],[X.fem,14],[X.cont+.1,28],[X.lui2,18],[X.inv,18],[X.isol,14],[X.gam+.02,34],[X.gam+.34,16],[X.vil+.14,10],[X.voit,14],[X.deux,22],[X.rep+.12,20],[X.seul,36],[X.fam+.04,24],[X.cher,16],[X.disp,28],[X.noms+.04,18],[X.diff,20],[X.seul2,30],[X.avril+.04,14],[X.d1919,24],[X.rec,34],[X.plein+.1,16],[X.plein+.3,18],[X.landru,46],[X.landru+2*MUS.B,24],[X.note,16],[X.bil+.14,18],[X.train,18],[X.onze+.03,30],[X.vic,18],[X.auc+.04,14],[X.corps,28],[X.aveu,30],[X.d22,24],[X.est,12],[LAME,44],[X.simple2+.03,34],[X.lui3,40],[END-.5,30],...[...Array(11)].map((_,i)=>[RAY(i),5])];
const RG=[[X.simple+.1,.34],[X.seul,.5],[X.seul2,.3],[X.corps+.02,.45],[LAME-.08,.10],[X.lui3,.55],[END-.5,.12]];
const NG=[X.un2+.32,X.mar,X.gam+.02,X.landru+.10,X.d22,X.rec];
const COEUR={b0:84,b1:158,coupes:[[X.nom+.1,X.landru],[LAME-.02,X.cette+.1]]};
// ---------- mots géants, compteurs
function dessus(t){
 mega('SANS RETOUR',t,X.simple+.1,X.paris,430,150,{c:VIF,r:-.05});
 mega('PARIS',t,X.paris+.02,X.homme,400,200,{ls:10,r:-.03});mega('1915',t,X.an,X.homme,690,250,{r:.03,c:VIF});
 mega('LE PIÈGE',t,X.ann+.45,X.il,430,170,{fond:'rouge',r:-.04});
 mega('FAUX.',t,X.veuf+.22,X.ser-.12,470,230,{fond:'rouge',r:-.08});mega('FAUX.',t,X.ser+.14,X.promet,1130,230,{fond:'rouge',r:.06});
 mega('283',t,X.n283+.04,X.cont+.1,760,420,{r:-.04,c:VIF,ls:8});mega('DES PROIES',t,X.cont+.1,X.cert,420,150,{fond:'rouge',r:.03});
 mega('GAMBAIS',t,X.gam+.02,X.vil,430,190,{ls:6,r:-.03});
 mega('2',t,X.deux,X.rep-.1,420,300,{r:.05});mega('1',t,X.seul,X.fam,420,340,{r:-.05,fond:'rouge'});
 mega('DUPONT',t,X.noms+.04,X.pour,880,120,{x:330,r:-.05,ls:4});mega('FRÉMYET',t,X.diff,X.pour,1060,120,{x:735,r:.04,ls:4});mega('LUI.',t,X.seul2+.1,X.avril,1130,240,{fond:'rouge',r:-.05});
 mega('1919',t,X.d1919,X.rec-.62,430,260,{r:-.03,c:VIF});mega('RECONNU',t,X.rec,X.plein,1210,170,{fond:'rouge',r:.03});
 if(t>=RAY(0)&&t<X.bil+.1){let n=0;for(let i=0;i<11;i++)if(t>=RAY(i))n=i+1;compte('DISPARUS',String(n).padStart(2,'0'),RAY(n-1),t)}
 mega('11',t,X.onze+.03,X.auc,420,360,{r:-.04,c:VIF});mega('0 CORPS',t,X.corps,X.auc2,430,190,{r:.03});mega('0 AVEU',t,X.aveu,X.en,1130,200,{r:-.04});
 mega('1922',t,X.d22,X.est-.1,430,270,{r:.03,c:VIF});
 if(t>LAME+.12&&t<X.cette){g.globalAlpha=clamp((t-LAME-.12)/.05);T('25 FÉVRIER 1922',540,820,84,'Elite',SK2,'center',4);T('VERSAILLES',540,930,60,'Elite',VIF,'center',8);g.globalAlpha=1}
 mega('ALLER SIMPLE',t,X.lui3,END-.5,1150,140,{c:VIF,r:-.05})}
// ---------- prises : 48 idées de plans, 27 coupes à l'écran
regrouper([[0,0],[1,1],[2,3],[4,4],[6,7],[9,9],[11,12],[13,13],[15,15],[17,17],[19,20],[21,22],[23,24],[25,25],[28,28],[30,31],[32,32],[33,33],[34,35],[36,36],[37,37],[38,38],[39,39],[41,42],[43,43],[44,44],[45,45],[46,46],[47,47]]);
