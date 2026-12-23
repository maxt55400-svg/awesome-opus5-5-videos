// « Le mot » : affaire Dupont de Ligonnès, film noir. Chaque scène est calée sur un mot de la voix. Le jaune n'appartient qu'à la feuille.
const key=s=>s.normalize('NFD').replace(/[^a-zA-Z0-9]/g,'').toLowerCase(),FL=CAPS.flatMap(c=>c.ws).map(w=>[key(w.w),w.t]);
const M=(w,n=0)=>{const r=FL.filter(x=>x[0]===w)[n];if(!r)throw Error('mot absent : '+w);return r[1]};
const X={mot:M('mot'),sur:M('sur'),nantes:M('nantes'),toute:M('toute'),disparu:M('disparu'),lettre:M('lettre')-.3,mission:M('mission'),depart:M('depart'),amerique:M('amerique'),
 mais:M('mais')-.12,police:M('police'),decouvre:M('decouvre'),cinq:M('cinq'),mere:M('mere'),quatre:M('quatre'),enfants:M('enfants'),manque:M('manque')-.3,pere:M('pere'),suspect:M('suspect'),xavier:M('xavier'),
 six:M('six')-.12,camera:M('camera'),quitte:M('quitte'),disparait:M('disparait'),depuis:M('depuis')-.12,fausses:M('fausses'),pistes:M('pistes'),quinze:M('quinze')-.15,reste:M('reste'),fin:M('mot',1)};
const BL=[X.lettre,X.mais,X.manque,X.quinze];
// ---------- figures
// homme d'aujourd'hui, de profil, sans traits réalistes. origine = sol, ~800 de haut
function homme(t,o={}){const{walk=1,phase=t,face=1,c='#8f8d89'}=o,ph=phase*TAU,A=112*walk,bob=walk*Math.abs(Math.sin(ph))*-13+walk*6;g.save();g.scale(face,1);
 for(const i of[1,0]){const p=ph+i*Math.PI,e=leg(0,-350+bob,walk?Math.cos(p)*A:(i?-26:26),-18-Math.max(0,-Math.sin(p))*66*walk,176,168,66,i?'#0c0c0f':'#17171b');shoe(e[0],e[1],Math.max(0,-Math.sin(p))*.4*walk,NIGHT)}
 g.translate(0,bob);g.rotate(.03);const sw=Math.cos(ph)*.42*walk;at(0,-590,1,sw,()=>{line([[0,0],[8,120],[36,226]],46,'#5b5a5c');ell(40,240,20,20,SKIN)});
 path('M-68-634C-20-662 44-658 66-626C88-540 90-430 86-318L-88-314C-92-430-96-540-68-634Z',c);path('M18-650L50-646L62-520Z',SK2);
 at(8,-716,1,-.03,()=>{path('M-54 8C-60-66 44-86 58-20L62-4L82 16C84 24 74 28 66 28L62 48C54 70 26 76 4 72L4 100L-40 100L-42 60C-52 44-56 26-54 8Z',SKIN);path('M-60 16C-78-72-34-104 14-96C56-92 72-62 60-40C36-52 10-46-14-36L-22-4L-30 24C-44 34-56 30-60 16Z',NIGHT);line([[-16,-10],[36,-10]],5,NIGHT);g.lineWidth=5;g.strokeStyle=NIGHT;g.strokeRect(34,-20,26,24)});
 at(-6,-588,1,-sw,()=>{line([[0,0],[2,122],[42,226]],50,c);line([[-24,12],[-26,118]],3,NIGHT);ell(50,240,21,21,SKIN)});g.restore()}
// bustes anonymes d'aujourd'hui : 0 cheveux courts, 1 queue haute, 2 cheveux longs, 3 carré, 4 ébouriffé
function gens(v,c){path('M-104 150C-100 66-62 48-26 38L-22 10L22 10L26 38C62 48 100 66 104 150Z',c);ell(0,-30,41,50,c);
 if(v===0)path('M-46-26C-54-96-20-104 8-98C44-100 54-70 46-26L38-44L-36-48Z',c);
 else if(v===1){path('M-46-30C-52-100 52-100 46-30Z',c);path('M20-80C70-120 92-70 74-10C70-30 58-52 36-60Z',c)}
 else if(v===2)path('M-50-20C-60-106 60-106 50-20C54 20 62 56 66 92L30 84L-30 84L-66 92C-62 56-54 20-50-20Z',c);
 else if(v===3)path('M-54-20C-64-108 64-108 54-20C60 6 58 20 48 30L-48 30C-58 20-60 6-54-20Z',c);
 else path('M-50-24C-66-70-50-84-40-84C-36-104-14-98-6-104C8-112 24-100 34-94C54-90 60-62 48-24Z',c)}
// buste de face à contre-jour : lunettes, veste. Volontairement anonyme
function buste(c,gl=1){path('M-262 520C-252 306-190 232-66 190L-56 104L56 104L66 190C190 232 252 306 262 520Z',c);path('M-92-30C-100-170 100-170 92-30C94 34 74 84 44 116C26 134-26 134-44 116C-74 84-94 34-92-30Z',c);
 path('M-98 6C-116-70-112-150-62-172C-30-198 44-196 78-168C112-142 114-66 98 6L88-40L-88-40Z',c);path('M-70-166C-40-206 60-204 92-150L20-150Z',c);ell(-98,2,13,26,c);ell(98,2,13,26,c);
 if(gl){const G=g.globalAlpha;g.globalAlpha=G*gl;path('M-54 206L0 282L54 206L30 194L-30 194Z','#8f8d89');path('M-13 236L13 236L22 520L-22 520Z','#050506');for(const s of[-1,1]){g.lineWidth=6;g.strokeStyle='#f3f1ec';g.beginPath();g.roundRect(s*44-32,-24,64,42,14);g.stroke();g.save();g.beginPath();g.roundRect(s*44-32,-24,64,42,14);g.clip();g.fillStyle='rgba(243,241,236,.16)';g.fillRect(s*44-32,-24,64,42);poly([[s*44-22,-26],[s*44+6,-26],[s*44-14,20],[s*44-42,20]],'rgba(243,241,236,.85)');g.restore();line([[s*76,-8],[s*96,-12]],5,'#a9a69f')}line([[-12,-8],[12,-8]],6,'#f3f1ec');g.globalAlpha=G}}
// ---------- la feuille jaune, 440 x 622
function feuille(o={}){sh(o.sh??10);const c=o.curl||0;const p=P2('M-220-311L220-311L220 '+(251-c*20)+'Q200 '+(290-c*10)+' 150 311L-220 311Z');g.fillStyle=YEL;g.fill(p);sh(0);g.save();g.clip(p);for(let i=0;i<14;i++){g.fillStyle='rgba(120,70,0,.05)';g.fillRect(-220,-311+i*48,440,20)}g.restore();
 path(`M150 311Q158 ${262-c*20} 220 ${251-c*20}Q196 ${300-c*10} 150 311Z`,'#d99d00');
 [['Courriers',-172],['à retourner',-92],['à leurs',-12],['expéditeurs.',68]].forEach(([s,y])=>T(s,0,y,60,'Elite',NIGHT));T('Merci.',0,186,60,'Elite',NIGHT);
 if(!o.free)for(const s of[-1,1])at(s*206,-296,1,s*.7,()=>{g.fillStyle='rgba(243,241,236,.72)';g.fillRect(-60,-19,120,38)})}
const P2=d=>new Path2D(d);
// ---------- 1 : le mot, puis la maison, puis la famille
const N={x:392,y:1120,s:.088};
function windowAt(x,y,w,h,v,lit,sh2,kid){g.fillStyle='#0a0a0c';g.fillRect(x-w/2-8,y-h/2-8,w+16,h+16);const c=v=>Math.round(lerp(20,v,lit));g.fillStyle=`rgb(${c(243)},${c(240)},${c(228)})`;g.fillRect(x-w/2,y-h/2,w,h);
 if(lit>.02){clip(()=>g.rect(x-w/2,y-h/2,w,h),()=>{g.globalAlpha=lit;at(x,y+h*.24+(kid?14:0),kid?.5:.62,0,()=>gens(v,'#0c0c0f'));g.globalAlpha=1});glow(x,y,170,lit*.4)}
 line([[x,y-h/2],[x,y+h/2]],4,'#0a0a0c');line([[x-w/2,y-h*.12],[x+w/2,y-h*.12]],4,'#0a0a0c');g.fillStyle='#77756f';g.fillRect(x-w/2-14,y+h/2+6,w+28,9);
 const k=sh2;for(const s of[-1,1]){const e=lerp(w*.5,0,k);const X0=s<0?x-w/2-e:x+w/2+e-w*.5;g.fillStyle='#3a3a3e';g.fillRect(X0,y-h/2-4,w*.5,h+8);for(let i=0;i<9;i++){g.fillStyle='rgba(5,5,6,.55)';g.fillRect(X0+6,y-h/2+6+i*(h/9),w*.5-12,h/9*.45)}}}
function maison(t,o={}){const L=o.light??1;fillAll(grad(0,0,0,1300,[[0,'#0c0c0f'],[1,'#4f4e50']]));
 for(const[x,w,y,c]of[[-160,330,470,'#1b1b1f'],[850,420,400,'#1b1b1f']]){g.fillStyle=c;g.fillRect(x,y,w,1000);path(`M${x-20} ${y}L${x+w*.5} ${y-170}L${x+w+20} ${y}Z`,'#0c0c0f');for(let i=0;i<4;i++)for(let j=0;j<2;j++){g.fillStyle='#0c0c0f';g.fillRect(x+w*(.2+j*.4),y+90+i*200,64,110)}}
 // façade
 g.fillStyle=grad(170,0,850,0,[[0,'#8f8d89'],[.45,'#a9a69f'],[1,'#5b5a5c']]);g.fillRect(170,430,680,930);path('M140 432L250 262L770 262L880 432Z','#0c0c0f');g.fillStyle='#141417';g.fillRect(690,190,70,110);g.fillStyle='#77756f';g.fillRect(150,424,720,18);g.fillRect(170,950,680,12);
 // enduit : grain et fissures, visible de près
 for(let i=0;i<150;i++){const x=300+rnd(i)*190,y=1040+rnd(i+.4)*170;g.fillStyle=`rgba(${rnd(i+.8)>.5?'255,255,255':'0,0,0'},${.05+rnd(i+.2)*.09})`;g.fillRect(x,y,.5+rnd(i+.6)*2.2,.4+rnd(i+.7)*.9)}
 line([[352,1040],[356,1062],[351,1078],[357,1090]],.5,'rgba(8,8,10,.5)');line([[437,1200],[431,1176],[436,1160]],.5,'rgba(8,8,10,.5)');
 g.fillStyle='#232327';g.fillRect(170,1290,680,70);
 // porte
 g.fillStyle='#0c0c0f';g.fillRect(452,1010,156,350);g.fillStyle='#2c2c30';g.fillRect(466,1024,128,336);for(const y of[1040,1200])for(const x of[478,536]){g.strokeStyle='#0c0c0f';g.lineWidth=4;g.strokeRect(x,y,46,130)}ell(582,1190,5,5,'#cfcdc8');
 windowAt(735,1130,130,190,0,0,1);
 const A=[[285,560,0,0],[510,560,3,0],[735,560,4,1],[285,810,0,1],[510,810,2,1],[735,810,4,1]];
 A.forEach(([x,y,v,kid],i)=>{const a=X.toute+i*.085,lit=t<.0?0:seg(t,a,a+.07,Li)*(1-seg(t,X.disparu+i*.05,X.disparu+i*.05+.09,Li)),op=1-seg(t,X.toute-.5,X.toute-.1,Q),cl=seg(t,X.disparu+.1+i*.05,X.disparu+.3+i*.05,E.in);windowAt(x,y,112,150,v,lit,Math.max(op,cl),kid)});
 // emplacement de la boîte aux lettres démontée
 g.fillStyle='rgba(243,241,236,.34)';g.fillRect(N.x-26,N.y-33,52,66);g.strokeStyle='rgba(8,8,10,.35)';g.lineWidth=.8;g.strokeRect(N.x-26,N.y-33,52,66);for(const s of[-1,1])for(const q of[-1,1])ell(N.x+s*23.5,N.y+q*30.5,1,1,'#08080a');
 if(!o.noNote)at(N.x,N.y,N.s,-.025+.004*Math.sin(t*2.2)*seg(t,0,.8,Li),()=>feuille({curl:Math.sin(t*3.1)*seg(t,0,.8,Li),sh:9}));
 // trottoir
 g.fillStyle=grad(0,1360,0,1920,[[0,'#5b5a5c'],[.3,'#2c2c30'],[1,'#08080a']]);g.fillRect(-200,1360,W+400,700);line([[-200,1364],[1300,1364]],8,'#0c0c0f');line([[-200,1450],[1300,1450]],6,'#0c0c0f');
 // réverbère et ombre de branche
 line([[960,1440],[960,620]],16,NIGHT,'butt');path('M925 606L995 606L984 520L936 520Z','#fbf8ee');line([[918,610],[1002,610]],9,NIGHT);path('M930 522L990 522L960 484Z',NIGHT);glow(960,565,560,.55*L);
 if(L<1){g.fillStyle=`rgba(5,5,6,${1-L})`;g.fillRect(-200,-200,W+400,H+400)}}
const Z0=17.6,NY=760;
function camNote(z){const f=(Z0-z)/(Z0-1);return{z,cx:lerp(540,N.x+(540-N.x)*0+0,0)}}
function s1(t,o={}){const k=seg(t,X.sur-.45,X.sur+1.0,Q),z=Math.exp(lerp(Math.log(Z0*(1+.05*seg(t,0,X.sur-.45,S))),0,k))*(1+.035*seg(t,X.sur+1,X.lettre,Li)*(k>=1?1:0)),px=lerp(540,N.x,Math.pow(k,.5)*0+k),py=lerp(NY,N.y,k);
 g.save();g.translate(px,py);g.scale(z,z);g.translate(-N.x,-N.y);maison(t,o);g.restore();
 // ombre de branche sur le mur, de près
 const a=(1-k)*(o.light??1);if(a>0){g.globalAlpha=a;shadow(()=>{const br=(x,y,r,l,w,d)=>{const x2=x+Math.cos(r)*l,y2=y+Math.sin(r)*l;line([[x,y],[x2,y2]],w,'#000');if(d){br(x2,y2,r-.42+.02*Math.sin(t*1.1*seg(t,0,1,Li)+d),l*.74,w*.62,d-1);br(x2,y2,r+.38,l*.68,w*.6,d-1)}};br(1180,1500,-2.25,430,60,6);br(-60,1560,-.95,250,34,5)},.5);g.globalAlpha=1;
  const v=g.createRadialGradient(540,740,300,540,860,1050);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${.6*a})`);g.fillStyle=v;g.fillRect(0,0,W,H)}
 if(k>0)rain(t,60,.14*k);if(t>=0)plate('NANTES, AVRIL 2011',540,190,74,-.02,seg(t,X.nantes,X.nantes+.3,Li))}
// ---------- 2 : la lettre
function s2(t){const u0=X.lettre;zoom(1+.07*seg(t,u0,X.mais,Li),540,800,()=>{fillAll(grad(0,0,1080,1700,[[0,'#2c2c30'],[1,'#101013']]));for(let i=0;i<9;i++)line([[-60,120+i*230],[1140,90+i*230]],4,'rgba(5,5,6,.6)');
  const k=seg(t,u0-.05,u0+.4,E.out);at(540,780+(1-k)*900,1,-.035+(1-k)*.2,()=>{sh(26);g.fillStyle='#dedbd3';g.fillRect(-390,-570,780,1140);sh(0);T('11 avril 2011',330,-470,46,'Elite',NIGHT,'right');
   const L=[[-370,1],[-300,.9],[-230,.96],[-90,1],[-20,.84],[50,.93],[190,1],[260,.9],[330,.55],[430,.7]];L.forEach(([y,w],i)=>{const p=seg(t,u0+.1+i*.16,u0+.3+i*.16,Li);for(let j=0;j<8;j++){const x0=-330+j*83;if((x0+330)/660<w*p)g.fillStyle='rgba(8,8,10,.42)',g.fillRect(x0,y,58+rnd(i*9+j)*18,15)}});
   const box=(s,x,y,a,al)=>{const q=seg(t,a,a+.22,Li);if(q<=0)return;const w=tw(s,62,'Elite')+44;clip(()=>g.rect(x,y-62,w*q,90),()=>{g.fillStyle='#050506';g.fillRect(x,y-62,w,90);T(s,x+22,y+4,62,'Elite',SK2,'left')})};
   box('mission secrète',-330,-150,X.mission-.05);box('États-Unis',-60,145,X.depart+.05)});
  g.save();g.globalCompositeOperation='multiply';for(let i=0;i<20;i++){g.fillStyle='rgba(20,20,26,.5)';poly([[-50,130+i*122],[1130,-40+i*122],[1130,4+i*122],[-50,174+i*122]]);g.fill()}g.restore();
  // ombre d'avion
  const a=seg(t,X.depart,X.mais+.1,Li);if(a>0&&a<1)shadow(()=>at(lerp(-420,1500,a),lerp(1500,220,a),1.5,-.62,()=>{path('M-300 0C-300-26-240-34-180-34L190-34C260-34 300-14 310 0C300 14 260 34 190 34L-180 34C-240 34-300 26-300 0Z','#000');path('M60-30L-90-330L-150-330L-70-30Z','#000');path('M60 30L-90 330L-150 330L-70 30Z','#000');path('M-220-28L-300-130L-335-130L-285-20Z','#000');path('M-220 28L-300 130L-335 130L-285 20Z','#000')}),.72)})}
// ---------- 3 : la terrasse
function s3(t){const op=i=>seg(t,X.decouvre-.1+Math.abs(i-4)*.05,X.decouvre+.4+Math.abs(i-4)*.05,Q),dive=seg(t,X.decouvre+.25,X.cinq+.12,E.in),z=Math.exp(lerp(0,1.9,dive))*(1+.04*seg(t,X.mais,X.decouvre,Li));
 if(dive<1)zoom(z,540,1190,()=>{fillAll(grad(0,0,0,1000,[[0,'#08080a'],[1,'#2c2c30']]));g.fillStyle=grad(0,0,1080,0,[[0,'#3a3a3e'],[.5,'#5b5a5c'],[1,'#2c2c30']]);g.fillRect(-100,-100,1280,980);for(let r=0;r<16;r++)line([[-100,-98+r*62],[1180,-98+r*62]],3,'rgba(8,8,10,.3)');
  g.fillStyle='#08080a';g.fillRect(330,330,420,550);for(const x of[346,546]){g.fillStyle='#17171b';g.fillRect(x,346,188,534);for(let i=0;i<15;i++){g.fillStyle='rgba(143,141,137,.32)';g.fillRect(x+12,362+i*34,164,14)}}g.fillStyle='#77756f';g.fillRect(-100,872,1280,16);
  g.fillStyle=grad(0,880,0,1920,[[0,'#232327'],[1,'#08080a']]);g.fillRect(-200,888,1500,1200);
  // trou puis lames de bois
  const pr=(x,y)=>[540+(x)*(.62+y*.62),930+y*560];poly([pr(-560,0),pr(560,0),pr(560,1),pr(-560,1)],'#020203');
  for(let i=0;i<9;i++){const e=op(i),x0=-560+i*124.4,s=i<4?-1:i>4?1:(i%2?1:-1),dx=s*e*900,up=-Math.sin(e*Math.PI)*160;g.save();g.translate(0,up);poly([pr(x0+dx+4,0),pr(x0+dx+120,0),pr(x0+dx+120,1),pr(x0+dx+4,1)],i%2?'#8f8d89':'#77756f');const a=pr(x0+dx+30,.02),b=pr(x0+dx+30,.98),c=pr(x0+dx+88,.02),d=pr(x0+dx+88,.98);line([a,b],3,'rgba(8,8,10,.3)');line([c,d],3,'rgba(8,8,10,.3)');for(const q of[.05,.95]){const n=pr(x0+dx+62,q);ell(n[0],n[1],6,4,NIGHT)}g.restore()}
  // policiers : ombres et torches
  for(const[s,x,a]of[[1,170,.2],[-1,930,.45]]){const w=seg(t,X.mais+a-.2,X.mais+a+.6,E.out),hx=x+s*78*.9,hy=900-250;const tx=540+Math.sin(t*1.7+s)*170,ty=1210+Math.cos(t*1.3+s)*90;g.globalAlpha=.42*w*(1-dive);g.beginPath();g.moveTo(hx,hy);g.lineTo(tx-190,ty);g.ellipse(tx,ty,190,72,0,Math.PI,0,true);g.closePath();g.fillStyle=grad(hx,hy,tx,ty+72,[[0,'rgba(243,241,236,.35)'],[1,'#f3f1ec']]);g.fill();g.globalAlpha=1;
   shadow(()=>at(x-s*(1-w)*500,1010,.95,0,()=>{homme(0,{walk:0,face:s});path(`M${s*-56}-752C${s*-60}-${800} ${s*40}-812 ${s*66}-770L${s*70}-752L${s*112}-742L${s*108}-732L${s*-56}-738Z`,'#000');line([[0,-560],[s*80,-380]],44,'#000')}),.96)}});
 rain(t,60,.15*(1-dive));if(dive>0){g.globalAlpha=E.in(dive);fillAll('#030304');g.globalAlpha=1}
 // cinq bougies : une grande, quatre petites
 if(t>X.cinq-.1){const C=[[540,900,230,X.mere,1.25],[220,1130,150,X.quatre,1],[430,1150,130,X.quatre+.14,.95],[650,1150,130,X.quatre+.28,.95],[860,1130,150,X.quatre+.42,1]];const zz=1+.05*seg(t,X.cinq,X.manque,Li);zoom(zz,540,950,()=>C.forEach(([x,y,h,a,s],i)=>{const v=seg(t,X.cinq+i*.09,X.cinq+.25+i*.09,Li),l=seg(t,a,a+.18,E.out),f=1+.07*Math.sin(t*13+i*2.1)+.05*Math.sin(t*21+i);
   glow(x,y-h-36,430*s,.5*l*f);g.globalAlpha=v;ell(x,y+6,120*s,22*s,`rgba(143,141,137,${.12+.4*l})`);g.fillStyle=grad(x-34*s,0,x+34*s,0,[[0,l>.5?'#a9a69f':'#3a3a3e'],[.5,l>.5?'#f3f1ec':'#5b5a5c'],[1,l>.5?'#77756f':'#2c2c30']]);g.fillRect(x-32*s,y-h,64*s,h);ell(x,y-h,32*s,9*s,l>.5?'#fff':'#77756f');line([[x,y-h],[x+2,y-h-20]],5,NIGHT);g.globalAlpha=1;
   if(l>0)at(x+2,y-h-18,[s*l*(2-f),s*l*f],Math.sin(t*7+i)*.05,()=>{path('M0 6C-26-4-24-40 0-88C24-40 26-4 0 6Z','#fff');path('M0 2C-10-4-10-20 0-40C10-20 10-4 0 2Z','#bdbab3')})}))}}
// ---------- 4 : la photo de famille, le père manque
function s4(t){if(t<X.xavier-.06){zoom(1+.06*seg(t,X.manque,X.xavier,Li),540,820,()=>{wall();blindLight(60,300,960,1180,-190,.6,1,0);
  at(540,820,1,-.02+Math.sin((t-X.manque)*5)*.03*Math.exp(-(t-X.manque)*2),()=>{line([[-150,-470],[0,-640],[150,-470]],6,NIGHT);sh(28);g.fillStyle='#050506';g.fillRect(-440,-480,880,960);sh(0);g.lineWidth=4;g.strokeStyle='#77756f';g.strokeRect(-420,-460,840,920);g.fillStyle=grad(0,-400,0,400,[[0,'#8f8d89'],[1,'#dedbd3']]);g.fillRect(-370,-410,740,820);
   const F=[[-150,-20,3,1.8],[-256,205,4,1.4],[-86,215,0,1.4],[86,220,2,1.34],[256,228,4,1.3]];const pere=()=>at(150,-60,1.05,0,()=>buste('#1b1b1f',0));
   clip(()=>g.rect(-370,-410,740,820),()=>{const e=seg(t,X.pere+.05,X.pere+.7,E.in);if(e<=0)pere();else{at(150,-60,1.05,0,()=>{buste('#fff',0)});at(150,-60,1.05,0,()=>{g.save();g.globalCompositeOperation='source-over';g.strokeStyle='#08080a';g.restore()})}
    F.forEach(([x,y,v,s],i)=>at(x,y,s,0,()=>{at(0,0,1.05,0,()=>gens(v,'#dedbd3'));gens(v,['#3a3a3e','#4f4e50','#5b5a5c','#4f4e50','#5b5a5c'][i])}));});
   const e=seg(t,X.pere+.05,X.pere+.75,E.in);if(e>0&&e<1)at(150+e*60,-60+e*1300,1.05,e*.7,()=>{sh(20);buste('#1b1b1f',0);sh(0)})});
  g.save();g.globalCompositeOperation='multiply';for(let i=0;i<18;i++){g.fillStyle='rgba(20,20,26,.3)';poly([[-50,150+i*122],[1130,-20+i*122],[1130,14+i*122],[-50,184+i*122]]);g.fill()}g.restore()});
  plate('PRINCIPAL SUSPECT',540,1330,70,-.025,seg(t,X.suspect-.05,X.suspect+.2,Li))}
 else{const u=t-X.xavier;zoom(1+.05*seg(t,X.xavier,X.six,Li),540,760,()=>{fillAll('#0c0c0f');blindLight(-60,60,1200,1700,-190,.82,1,0);g.fillStyle=(()=>{const q=g.createRadialGradient(540,640,120,540,700,900);q.addColorStop(0,'rgba(250,248,240,.35)');q.addColorStop(1,'rgba(5,5,6,.75)');return q})();g.fillRect(-100,-100,1300,2200);shadow(()=>at(640,760,2.5,0,()=>buste('#000',0)),.35);at(540,720,2.15,0,()=>buste('#050506',seg(t,X.xavier+.35,X.xavier+.6,Li)*.9+.001))});
  const k=seg(t,X.xavier,X.xavier+.18,E.out);at(540,1255,lerp(1.3,1,k),-.02,()=>{sh(22);g.fillStyle='#050506';g.fillRect(-470,-150,940,300);sh(0);g.lineWidth=6;g.strokeStyle=SK2;g.strokeRect(-450,-130,900,260);T('XAVIER',0,-32,86,'Elite',SK2,'center',10);T('DUPONT DE LIGONNÈS',0,78,72,'Elite',SK2,'center',4)});
  if(u>=0&&u<.5){g.fillStyle=`rgba(255,255,255,${Math.exp(-u*11)*.9})`;g.fillRect(0,0,W,H)}}}
// ---------- 5 : la dernière image
function s5(t){const q=Math.floor(t*8)/8,dis=t>X.disparait+.28;fillAll('#0c0c0f');g.save();g.translate(540,820);g.scale(1.06,1.06);g.rotate(-.03);g.translate(-540,-820);
  g.fillStyle=grad(0,300,0,1600,[[0,'#77756f'],[1,'#3a3a3e']]);g.fillRect(-100,200,1300,1800);
  // hôtel
  g.fillStyle='#a9a69f';g.fillRect(-100,170,900,430);g.fillStyle='#5b5a5c';g.fillRect(-100,596,900,20);g.fillStyle='#232327';g.fillRect(-100,150,920,30);for(let j=0;j<2;j++)for(let i=0;i<6;i++){g.fillStyle='#232327';g.fillRect(-40+i*140,220+j*170,80,100);g.fillStyle='#77756f';g.fillRect(-40+i*140,220+j*170,80,40)}g.fillStyle='#08080a';g.fillRect(500,486,230,96);T('HÔTEL',615,558,66,'Elite',SK2,'center',4);
  g.fillStyle='#2c2c30';g.fillRect(800,420,400,190);for(let i=0;i<7;i++)ell(830+i*62,430,58,60+rnd(i)*30,'#1b1b1f');
  // parking
  for(let i=0;i<6;i++)line([[-60+i*230,700],[-240+i*270,1180]],9,'#bdbab3','butt');line([[-200,700],[1300,700]],6,'#5b5a5c');g.fillStyle='rgba(8,8,10,.2)';for(let i=0;i<60;i++)g.fillRect(rnd(i)*1200-60,640+rnd(i+.5)*900,3+rnd(i+.2)*30,3);
  // voiture abandonnée
  at(330,1010,1.0,0,()=>{ell(0,70,250,34,'rgba(0,0,0,.5)');path('M-262 44C-270 8-262-22-232-36L-150-48C-104-92-64-112-6-114C64-116 112-96 158-50C214-42 262-28 268 10L264 44Z','#232327');path('M-134-50C-94-86-60-98-14-100L-14-52Z','#8f8d89');path('M2-100C56-100 92-86 128-52L2-52Z','#8f8d89');line([[-6,-104],[-6,30]],3,'#0c0c0f');line([[-256,-6],[258,-6]],3,'#5b5a5c');line([[14,-28],[40,-28]],4,'#77756f');line([[-262,30],[266,30]],7,'#0c0c0f');for(const x of[-168,172]){ell(x,44,43,43,'#050506');ell(x,44,26,26,'#77756f');for(let i=0;i<5;i++)line([[x,44],[x+Math.cos(i*1.257)*24,44+Math.sin(i*1.257)*24]],5,'#3a3a3e')}path('M214-30L250-20L256-4L222-10Z','#f3f1ec')});
  // l'homme s'éloigne à pied
  if(!dis){const a=clamp((q-(X.camera-.1))/(X.disparait+.28-X.camera+.1)),x=lerp(560,1010,a),y=lerp(1210,1290,a);ell(x-10,y+2,90,14,'rgba(0,0,0,.45)');at(x,y,.5,0,()=>homme(0,{phase:q*1.05,c:'#4f4e50'}))}
  g.restore();
  // image de surveillance : lignes, bruit, incrustations
  g.fillStyle='rgba(5,5,6,.2)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);const n=Math.floor(t*12);for(let i=0;i<26;i++){g.fillStyle=`rgba(255,255,255,${rnd(i+n)*.12})`;g.fillRect(0,rnd(i*3+n)*H,W,1+rnd(i+n*2)*3)}const by=(t*260)%2300-200;g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,by,W,150);
  const v=g.createRadialGradient(540,800,380,540,860,1080);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=v;g.fillRect(0,0,W,H);
  for(const[x,y,a,b]of[[90,190,1,1],[990,190,-1,1],[90,1390,1,-1],[990,1390,-1,-1]])line([[x+a*80,y],[x,y],[x,y+b*80]],7,SK2,'butt');
  g.fillStyle='rgba(5,5,6,.8)';g.fillRect(120,222,840,84);T('15-04-2011',146,284,60,'Elite',SK2,'left');T('16:10',934,284,60,'Elite',SK2,'right');if(Math.floor(t*2)%2)ell(860-90,264,0.01,0.01,SK2);
  T('CAM 02',934,1360,46,'Elite',SK2,'right');
  // parasites : allumage et disparition
  const s=Math.max(1-seg(t,X.six,X.six+.3,Li),t>X.disparait+.12&&t<X.disparait+.46?1:0);if(s>0){for(let i=0;i<70;i++){const c=rnd(i+n*7.1)*255|0;g.fillStyle=`rgba(${c},${c},${c},${.75*s})`;g.fillRect(rnd(i*2+n)*W-300,rnd(i*5+n*3)*H,300+rnd(i+n)*900,8+rnd(i*1.7+n)*50)}}}
// ---------- 6 : fausses pistes
function s6(t){zoom(1+.05*seg(t,X.depuis,X.quinze,Li),540,800,()=>{wall();blindLight(40,240,1000,1220,-190,.5,1,0);
  const card=(x,y,r,a,ti,f)=>{const k=seg(t,a,a+.22,E.out);if(k<=0)return;at(x,y,lerp(1.5,1,k),r,()=>{g.globalAlpha=clamp(k*2);sh(22);g.fillStyle='#dedbd3';g.fillRect(-330,-270,660,540);sh(0);g.fillStyle='#8f8d89';g.fillRect(-300,-240,600,390);clip(()=>g.rect(-300,-240,600,390),f);T(ti,0,226,54,'Elite',NIGHT);ell(0,-262,13,13,NIGHT);ell(-4,-266,4,4,'#fff');g.globalAlpha=1})};
  card(430,530,-.05,X.depuis,'MONASTÈRE, 2018',()=>{g.fillStyle='#a9a69f';g.fillRect(-300,-240,600,390);for(let i=0;i<4;i++)path(`M${-290+i*150} 150L${-290+i*150}-60C${-290+i*150}-180 ${-160+i*150}-180 ${-160+i*150}-60L${-160+i*150} 150Z`,'#2c2c30');at(-10,150,.52,0,()=>{path('M-150 0C-140-330-110-520 0-620C110-520 140-330 150 0Z','#0c0c0f');path('M-62-470C-60-590 60-590 62-470C50-400-50-400-62-470Z','#3a3a3e')})});
  card(650,1090,.045,X.depuis+.28,'GLASGOW, 2019',()=>{g.fillStyle='#bdbab3';g.fillRect(-300,-240,600,390);g.fillStyle='#5b5a5c';g.fillRect(-300,70,600,90);for(let i=0;i<5;i++)line([[-300+i*150,-240],[-300+i*150,70]],8,'#5b5a5c');at(-10,-70,.74,-.12,()=>{path('M-300 0C-300-26-240-34-180-34L190-34C260-34 300-14 310 0C300 14 260 34 190 34L-180 34C-240 34-300 26-300 0Z','#1b1b1f');path('M40 10L-120 130L-170 130L-70 0Z','#0c0c0f');path('M-220-28L-290-150L-335-150L-290-10Z','#1b1b1f')});});
  const st=(x,y,r,a)=>{const k=seg(t,a,a+.14,E.in);if(k<=0)return;at(x,y,lerp(2.4,1,k),r,()=>{g.globalAlpha=clamp(k*1.5);sh(10);g.fillStyle='#050506';g.fillRect(-250,-54,500,108);sh(0);g.lineWidth=4;g.strokeStyle=SK2;g.strokeRect(-237,-41,474,82);T('FAUSSE PISTE',2,21,60,'Elite',SK2,'center',3);g.globalAlpha=1})};st(590,625,-.1,X.fausses+.02);st(470,1180,.08,X.pistes+.02)})}
// ---------- 7 : il ne reste qu'un mot
function s7(t){const D=DUREE,land=X.reste+.55,b=seg(t,land-.1,D-.25,S);
 if(b>0)s1(-.001,{light:b});const fd=seg(t,land+.25,D-.03,S);
 if(b<1){g.globalAlpha=1-b;const L=X.quinze;fillAll(grad(0,0,0,1050,[[0,'#050506'],[1,'#3a3a3e']]));glow(540,930,560,.55);path('M-200 960C200 900 380 940 540 936C700 940 900 890 1300 960L1300 2100L-200 2100Z','#0c0c0f');poly([[500,940],[580,940],[1250,2000],[-170,2000]],'#2c2c30');for(let i=0;i<7;i++){const a=Math.pow(((i+1-((t-L)*.25)%1)/7),2.2),c=Math.pow(((i+1.45-((t-L)*.25)%1)/7),2.2);poly([[540-5-26*a,940+a*1000],[540+5+26*a,940+a*1000],[540+5+26*c,940+c*1000],[540-5-26*c,940+c*1000]],'#8f8d89')}
  for(let i=0;i<9;i++){const s=i%2?1:-1,p=((i*.13)%1),w=lerp(60,520,Math.pow((i+1)/9,1.6)),y=940+Math.pow((i+1)/9,1.6)*300,h=lerp(170,760,(i+1)/9);path(`M${540+s*w-h*.14} ${y}L${540+s*w} ${y-h}L${540+s*w+h*.14} ${y}Z`,'#08080a')}
  const k=seg(t,L,X.reste+.6,Li),s=lerp(.62,.2,k),y=lerp(1330,1010,Math.pow(k,.7));const o=1-seg(t,X.reste-.2,X.reste+.5,Li);g.globalAlpha=(1-b)*o;poly([[540-40*s,y],[540+40*s,y],[540+260*s,y+620*s],[540-200*s,y+620*s]],'rgba(0,0,0,.6)');at(540,y,s,0,()=>dos(t));g.globalAlpha=1}
 // la feuille tombe et reprend la place du premier plan
 const a=X.reste-.1;if(t>a){const k=seg(t,a,land+.25,Li),e=E.soft(k),fz=Z0*N.s,r=lerp(1.5,-.025,e)+Math.sin(k*9)*.35*(1-k),x=540+Math.sin(k*7)*230*(1-k),y=lerp(-500,NY,E.out(k));g.globalAlpha=1-fd;if(fd<1)at(x,y,[fz*lerp(.55,1,e)*lerp(Math.cos(k*8)*.5+.6,1,e),fz*lerp(.55,1,e)],r,()=>feuille({sh:lerp(30,9*fz,e)/1,free:1}));g.globalAlpha=1}}
function dos(t){const ph=t*TAU*.95,b=Math.abs(Math.sin(ph))*-10;for(const s of[-1,1])line([[s*30,-350+b],[s*34,-20-Math.max(0,s*Math.sin(ph))*60]],58,'#050506');path(`M-104 ${-600+b}C-60 ${-650+b} 60 ${-650+b} 104 ${-600+b}L96 ${-300+b}L-96 ${-300+b}Z`,'#050506');for(const s of[-1,1])line([[s*96,-580+b],[s*112,-440+b],[s*108,-330+b+s*Math.sin(ph)*16]],42,'#050506');ell(0,-716+b,58,74,'#050506');line([[0,-660+b],[0,-600+b]],50,'#050506')}
// ---------- montage
const SC=[[0,s1],[X.lettre,s2],[X.mais,s3],[X.manque,s4],[X.six,s5],[X.depuis,s6],[X.quinze,s7]],SHAKE=[[X.xavier,14],[X.fausses+.16,9],[X.pistes+.16,9],[X.disparu+.3,7]];
function frame(t){g.setTransform(1,0,0,1,0,0);sh(0);g.globalAlpha=1;g.fillStyle='#050506';g.fillRect(0,0,W,H);let sx=0,sy=0;for(const[a,p]of SHAKE)if(t>=a&&t<a+.4){const d=Math.exp(-(t-a)*12)*p;sx+=Math.sin((t-a)*95)*d;sy+=Math.cos((t-a)*80)*d}
 g.save();g.translate(sx,sy);let f=s1;for(const[a,q]of SC)if(t>=a)f=q;f(t);g.restore();g.globalAlpha=1;sh(0);slats(t);film(t);captions(t)}
