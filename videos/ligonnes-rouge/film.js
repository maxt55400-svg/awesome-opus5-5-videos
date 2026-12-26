// « Le mot » : affaire Dupont de Ligonnès, version choc. Montage calé sur les mots ; les décors viennent de scenes.js.
// Victimes réelles : cinq bougies, jamais de corps. L'homme n'a pas été jugé : « principal suspect ».
const X={mot:M('mot'),sur:M('sur'),nantes:M('nantes'),toute:M('toute'),disparu:M('disparu'),lettre:M('lettre')-.3,mission:M('mission'),depart:M('depart'),amerique:M('amerique'),
 mais:M('mais')-.12,police:M('police'),decouvre:M('decouvre'),cinq:M('cinq'),mere:M('mere'),quatre:M('quatre'),enfants:M('enfants'),manque:M('manque')-.3,pere:M('pere'),suspect:M('suspect'),xavier:M('xavier'),
 six:M('six')-.12,camera:M('camera'),quitte:M('quitte'),disparait:M('disparait'),depuis:M('depuis')-.12,fausses:M('fausses'),pistes:M('pistes'),quinze:M('quinze')-.15,reste:M('reste'),fin:M('mot',1),
 ret:M('retourner')-.08,exp:M('expediteurs')-.2,merci:M('merci')-.08,un:M('un')-.06,maison:M('maison'),vide:M('vide'),avril:M('avril')-.08,an:M('2011'),fam:M('famille'),secr:M('secrete'),terr:M('terrasse'),corps:M('corps'),princ:M('principal'),dup:M('dupont'),lig:M('ligonnes'),
 filme:M('filme'),vr:M('var'),hotel:M('hotel'),pied:M('pied'),apres:M('apres')};
for(const s of['NANTES, AVRIL 2011','PRINCIPAL SUSPECT'])SANS.add(s);
// ---------- dessins nouveaux
const passant=(t,x,s,a=.86)=>shadow(()=>at(x,1980,s,0,()=>homme(t,{phase:t*1.0,c:'#000'})),a);
const note=(t,o={})=>{s1(-.001,o)};
// ombre d'une main qui s'approche de la feuille
const doigts=(k,a=.8)=>shadow(()=>at(lerp(1500,930,k),lerp(1750,1180,k),1.5,-.5,()=>{line([[60,140],[700,900]],210,'#000');ell(0,60,130,120,'#000');for(const[x,y,w]of[[-250,-30,54],[-235,-110,58],[-170,-180,56],[-80,-215,50]])line([[x*.25,20+y*.1],[x*.7,y*.55],[x,y]],w,'#000');line([[70,0],[60,-130]],52,'#000')}),a);
const vit=t=>{const a=clamp((t-(X.camera-.1))/(X.disparait+.28-X.camera+.1));return[540+(lerp(500,860,a)-540)*1.06,820+(lerp(1210,1290,a)-820)*1.06]};
const rec=t=>{const M0=g.getTransform();if(Math.hypot(M0.a,M0.b)>=1.3)return;if(Math.floor(t*3)%2===0){ell(150,1352,17,17,VIF)}T('REC',190,1372,50,'Elite',VIF,'left')};
function surv(t,a,b,z0,z1,dy=0,e=Li){const[x,y]=vit(t);plan(t,a,b,[z0,z0>1.2?x:540,z0>1.2?y-190+dy:800],[z1,z1>1.2?x:540,z1>1.2?y-190+dy:800],()=>s5(t),e);rec(t)}
const eteint=k=>{if(k>0)voile(k,'3,3,4')};
// ---------- plans
const P=[
[0,t=>plan(t,0,X.ret,[1.28,540,760,-.03],[1.14,540,760,-.01],()=>note(t),Li)],
[X.ret,t=>plan(t,X.ret,X.exp,[2.2,560,640,.05],[1.95,540,700,.02],()=>note(t),E.out)],
[X.exp,t=>plan(t,X.exp,X.merci,[2.1,540,800,-.04],[1.8,540,850,0],()=>{note(t);doigts(seg(t,X.exp+.15,X.merci,S))},E.out)],
[X.merci,t=>plan(t,X.merci,X.un,[3.6,540,1035,.04],[3.0,540,1035,0],()=>note(t),E.out)],
[X.un,t=>plan(t,X.un,X.sur-.3,[1.35,540,800,-.03],[1.05,540,800,0],()=>{note(t);passant(t,lerp(-250,900,seg(t,X.un,X.sur-.2,Li)),2.0)},E.out)],
[X.sur-.3,t=>{s1(t,{light:1});const k=seg(t,X.vide-.04,X.vide+.12,Li);if(k>0)voile(.34*k)}],
[X.nantes-.08,t=>plan(t,X.nantes-.08,X.avril,[1.9,700,760,.05],[1.6,640,760,0],()=>{s1(X.nantes-.1);const f=Math.exp(-(t-X.nantes+.08)*8);g.fillStyle=`rgba(243,241,236,${f*.6})`;g.fillRect(-300,-300,1700,2500)},E.out)],
[X.avril,t=>plan(t,X.avril,X.toute-.05,[2.3,500,1120,-.04],[1.35,520,900,0],()=>s1(t))],
[X.toute-.05,t=>plan(t,X.toute-.05,X.disparu,[1.35,510,690,0],[1.75,510,680,.015],()=>s1(t))],
[X.disparu,t=>{plan(t,X.disparu,X.lettre,[1.75,510,680,.015],[1.25,510,800,-.01],()=>s1(t));passant(t,lerp(1500,200,seg(t,X.disparu+.1,X.lettre+.1,Li)),1.9,.7*seg(t,X.disparu+.1,X.disparu+.2,Li))}],
[X.lettre,t=>plan(t,X.lettre,X.mission-.1,[1.25,540,560,.05],[1.1,540,640,0],()=>s2(t),E.out)],
[X.mission-.1,t=>plan(t,X.mission-.1,X.depart-.12,[1.4,500,640,-.04],[1.25,510,660,.01],()=>s2(t))],
[X.depart-.12,t=>plan(t,X.depart-.12,X.mais,[1.0,540,800,0],[1.5,600,880,-.03],()=>s2(t))],
[X.mais,t=>plan(t,X.mais,X.police-.1,[1.25,540,760,0],[1.75,540,1200,.02],()=>s3(t))],
[X.police-.1,t=>plan(t,X.police-.1,X.decouvre+.2,[1.0,540,860,0],[1.12,540,1000,0],()=>s3(t))],
[X.decouvre+.2,t=>vue(1.12,540,1000,0,()=>s3(t))],
[X.cinq,t=>{const d=t-X.cinq;vue(1+.10*seg(t,X.cinq,X.manque,Li),540,lerp(900,960,seg(t,X.mere,X.manque)),0,()=>{s3(t);for(const[x,y,a,s]of[[540,630,X.mere,1.3],[220,940,X.quatre,1],[430,980,X.quatre+.14,.9],[650,980,X.quatre+.28,.9],[860,940,X.quatre+.42,1]])lueur(x,y,360*s,.42*seg(t,a,a+.18,E.out)*(1+.1*Math.sin(t*11+x)))});eteint(seg(t,X.manque-.13,X.manque-.08,Li))}],
[X.manque,t=>plan(t,X.manque,X.pere,[1.0,540,820,0],[1.35,620,800,.02],()=>s4(t),E.out)],
[X.pere,t=>plan(t,X.pere,X.princ-.02,[1.9,690,740,-.03],[1.7,690,760,0],()=>s4(t))],
[X.princ-.02,t=>plan(t,X.princ-.02,X.xavier-.06,[1.2,600,800,0],[2.9,690,700,0],()=>s4(Math.min(t,X.xavier-.07)),E.in)],
[X.xavier-.06,t=>{const u=t-X.xavier+.06,k=seg(t,X.xavier-.06,X.six,Li);plan(t,X.xavier-.06,X.six,[1.02,540,800,0],[1.2,540,790,-.012],()=>{s4(Math.max(t,X.xavier-.05));const r=seg(t,X.dup,X.lig+.1,S);for(const s of[-1,1])clip(()=>g.roundRect(540+s*95-69,720-52,138,90,30),()=>{g.globalAlpha=.9*r;g.fillStyle=VIF;g.fillRect(300,600,500,240);g.globalAlpha=1;poly([[540+s*95-50,660],[540+s*95+6,660],[540+s*95-40,770],[540+s*95-96,770]],`rgba(255,255,255,${.35*r})`)});for(const s of[-1,1])lueur(540+s*95,714,210,.45*r);if(u<.5){g.fillStyle=`rgba(255,255,255,${Math.exp(-u*12)})`;g.fillRect(-300,-300,1700,2600)}})}],
[X.six,t=>surv(t,X.six,X.camera-.1,1,1.12)],
[X.camera-.1,t=>surv(t,X.camera-.1,X.filme,1.9,2.2,0,E.out)],
[X.filme,t=>surv(t,X.filme,X.vr+.1,3.6,3.2,-160)],
[X.vr+.1,t=>surv(t,X.vr+.1,X.hotel-.08,1.0,1.15)],
[X.hotel-.08,t=>{plan(t,X.hotel-.08,X.pied-.1,[2.5,620,560,.03],[2.2,620,600,0],()=>s5(t));rec(t)}],
[X.pied-.1,t=>surv(t,X.pied-.1,X.disparait,2.3,2.9)],
[X.disparait,t=>{surv(t,X.disparait,X.depuis,1.0,1.0);const[x,y]=vit(t),k=t>X.disparait+.46?1:0;if(k){g.lineWidth=10;g.strokeStyle=VIF;g.beginPath();g.ellipse(x-10,y-150,150,240,0,0,TAU);g.stroke()}}],
[X.depuis,t=>plan(t,X.depuis,X.fausses-.08,[1.45,430,560,.04],[1.0,540,800,0],()=>{s6(t);fil(t)},S)],
[X.fausses-.08,t=>plan(t,X.fausses-.08,X.quinze,[1.6,520,600,-.03],[1.55,540,1100,.03],()=>{s6(t);fil(t)},Q)],
[X.quinze,t=>plan(t,X.quinze,X.reste-.1,[1.0,540,900,0],[1.5,540,960,0],()=>s7(t),E.in)],
[X.reste-.1,t=>vue(1.02,540,860,0,()=>s7(t))],
[X.fin-.06,t=>plan(t,X.fin-.06,END-.52,[1.2,540,780,-.05],[1.02,540,780,0],()=>{note(t);passant(t,lerp(1500,380,seg(t,X.fin+.12,END-.45,Li)),2.0)},E.out)],
[END-.52,t=>plan(t,END-.52,END,[3.4,540,700,.03],[2.05,540,560,-.05],()=>{note(t);doigts(1-seg(t,END-.5,END-.05,E.in),.85)},E.out)]];
function fil(t){const k=seg(t,X.depuis+.3,X.depuis+.55,S),z=1+.05*seg(t,X.depuis,X.quinze,Li);if(k>0)zoom(z,540,800,()=>{line([[443,268],[443+(637-443)*k,268+(828-268)*k]],8,VIF);ell(443,268,16,16,VIF);if(k>=1)ell(637,828,16,16,VIF)})}
const SC=P;
const TR=[[X.ret,'c'],[X.exp,'w'],[X.merci,'z'],[X.un,'g'],[X.nantes-.08,'v'],[X.avril,'w'],[X.toute-.05,'z'],[X.lettre,'d'],[X.mission-.1,'z'],[X.depart-.12,'w'],[X.mais,'v'],[X.police-.1,'w'],[X.manque,'p'],[X.pere,'z'],[X.xavier-.06,'g'],[X.six,'g'],[X.camera-.1,'z'],[X.vr+.1,'g'],[X.hotel-.08,'w'],[X.pied-.1,'z'],[X.depuis,'l'],[X.fausses-.08,'w'],[X.quinze,'v'],[X.fin-.06,'z'],[END-.52,'g']];
const HIT=[[.02,24],[X.ret+.02,16],[X.exp+.02,16],[X.merci+.02,34],[X.mot,16],[X.vide,30],[X.nantes,26],[X.avril+.04,10],[X.an,26],[X.fam,14],[X.disparu+.02,34],[X.lettre+.12,14],[X.mission,20],[X.secr+.3,26],[X.depart,14],[X.amerique+.3,26],[X.mais+.04,20],[X.terr,16],[X.police,10],[X.decouvre,24],[X.cinq,44],[X.mere,14],[X.quatre,12],[X.quatre+.14,8],[X.quatre+.28,8],[X.quatre+.42,10],[X.manque+.05,18],[X.pere,28],[X.suspect,32],[X.xavier-.04,46],[X.dup,16],[X.lig,22],[X.six+.02,22],[X.camera,16],[X.filme,28],[X.vr,12],[X.hotel,16],[X.pied,14],[X.disparait+.3,38],[X.depuis+.04,22],[X.depuis+.3,14],[X.fausses+.16,28],[X.pistes+.16,28],[X.quinze+.15,26],[X.apres,20],[X.reste,10],[X.fin,40],[X.fin+.45,14],[END-.5,26]];
const RG=[[X.disparu,.45],[X.cinq,.22],[X.suspect,.3],[X.disparait+.46,.4],[X.fin,.2],[END-.52,.1]];
const NG=[X.merci+.02,X.vide,X.an,X.cinq+.05,X.xavier+.06,X.fausses+.16,X.fin];
const COEUR={b0:84,b1:156,coupes:[[X.decouvre+.3,X.cinq],[X.disparait+.46,X.depuis]]};
// ---------- mots géants
function dessus(t){
 mega('VIDE',t,X.vide,X.nantes-.08,430,280,{c:VIF,ls:14,r:-.03});
 mega('NANTES',t,X.nantes,X.toute-.05,400,200,{ls:8,r:-.03});mega('2011',t,X.an,X.toute-.05,690,250,{c:VIF,r:.03});
 mega('DISPARUS',t,X.disparu+.14,X.lettre,1180,180,{c:VIF,ls:4,r:-.03});
 mega('FAUX.',t,X.secr+.3,X.depart-.12,1130,230,{fond:'rouge',r:-.06});mega('FAUX.',t,X.amerique+.3,X.mais,430,230,{fond:'rouge',r:.05});
 mega('PRINCIPAL SUSPECT',t,X.suspect,X.xavier-.06,1230,110,{fond:'rouge',r:-.04});
 mega('DERNIÈRE IMAGE',t,X.filme+.02,X.hotel-.08,1170,120,{fond:'rouge',r:-.03});
 mega('15 ANS',t,X.quinze+.15,X.reste-.1,400,230,{c:VIF,r:-.03});mega('INTROUVABLE',t,X.apres,X.reste-.1,660,130,{fond:'rouge',r:.03})}
// ---------- prises : 34 idées de plans, 20 coupes à l'écran
regrouper([[0,0],[3,4],[5,5],[6,7],[8,8],[9,9],[10,11],[12,12],[13,13],[14,14],[15,15],[16,16],[17,17],[19,19],[20,20],[21,21],[23,22],[25,26],[27,27],[28,29],[30,(t,a,b)=>vue(1.02+.1*seg(t,a,b,Li),540,880,0,()=>s7(t))],[32,32]]);
