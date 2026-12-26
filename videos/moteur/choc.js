// Moteur « choc rouge » : mots, plans, transitions, impacts, cœur, sous-titres. Chaque film fournit SC, TR, HIT, RG, NG, COEUR.
const key=s=>s.normalize('NFD').replace(/œ/g,'oe').replace(/[^a-zA-Z0-9]/g,'').toLowerCase(),FL=CAPS.flatMap(c=>c.ws).map(w=>[key(w.w),w.t]);
const M=(w,n=0)=>{const r=FL.filter(x=>x[0]===w)[n];if(!r)throw Error('mot absent : '+w+' '+n);return r[1]};
const SANG='#7d0208',END=DUREE;
const lueur=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,28,30,${a})`);q.addColorStop(.35,`rgba(225,8,14,${a*.35})`);q.addColorStop(1,'rgba(200,0,8,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const teinte=(a=1)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.globalCompositeOperation='multiply';g.fillStyle='#ff1820';g.fillRect(0,0,W,H);g.restore()};
const voile=(a,c='5,5,6')=>{g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);g.restore()};
// cadre : amène (cx,cy) au centre de l'écran sans jamais montrer le bord du décor
function vue(z,cx,cy,r,f){const m=110,x=clamp(cx,540/z-m,1080-540/z+m),y=clamp(cy,800/z-m,1920-1120/z+m);g.save();g.translate(540,800);g.rotate(r||0);g.scale(z,z);g.translate(-x,-y);f();g.restore()}
// plan : caméra de A vers B entre a et b. A = [zoom,x,y,angle]
const plan=(t,a,b,A,B,f,e=Li)=>{const k=seg(t,a,b,e);vue(Math.exp(lerp(Math.log(A[0]),Math.log(B[0]),k)),lerp(A[1],B[1],k),lerp(A[2],B[2],k),lerp(A[3]||0,B[3]||0,k),f)};
const slam=(t,a,d=.18,s=1.7)=>{const k=clamp((t-a)/d);return[lerp(s,1,E.out(k)),clamp(k*3)]};
// mot géant qui percute. o.c couleur, o.fond 'rouge' | 'noir' | 0
function mega(s,t,a,b,y,px,o={}){if(t<a||t>b)return;const[z,al]=slam(t,a,.18,Math.min(o.z||1.8,1.8)),j=Math.exp(-(t-a)*9)*5,F=o.fond??'noir',ls=o.ls||0,w0=tw(s,px,'Elite',ls),fit=Math.min(1,(F?830:940)/w0);at((o.x||540)+Math.sin(t*90)*j,y+Math.cos(t*77)*j,z*fit*(1+.05*(t-a)),o.r||0,()=>{g.globalAlpha=al;const w=w0+110;if(F){sh(20);g.fillStyle=F==='rouge'?VIF:'#050506';g.fillRect(-w/2,-px*.72,w,px*1.14);sh(0);g.lineWidth=7;g.strokeStyle=F==='rouge'?NIGHT:(o.c||SK2);g.strokeRect(-w/2+16,-px*.72+16,w-32,px*1.14-32)}T(s,ls/2,px*.16,px,'Elite',o.c||(F==='rouge'?NIGHT:SK2),'center',ls);g.globalAlpha=1})}
function compte(lab,v,a,t,y=214){const pop=1+.5*Math.exp(-(t-a)*9),s=lab+'  '+v;at(540,y,pop,Math.sin(t*70)*.03*Math.exp(-(t-a)*8),()=>{const w=tw(s,58,'Elite')+70;g.fillStyle='rgba(5,5,6,.9)';g.fillRect(-w/2,-50,w,92);const l=tw(lab+'  ',58,'Elite');T(lab,-w/2+35,18,58,'Elite',SK2,'left');T(v,-w/2+35+l,18,58,'Elite',VIF,'left')})}
// cœur : accélère de b0 à b1 battements par minute ; se tait pendant les coupes
const phase=t=>{const a=COEUR.b0/60,b=COEUR.b1/60;return a*t+(b-a)*t*t/(2*END)},muet=t=>COEUR.coupes.some(([a,b])=>t>=a&&t<b);
const pouls=t=>{let p=0;if(window.MUS&&!muet(t))for(const[a,v]of MUS.coups)if(t>=a&&t<a+.3)p=Math.max(p,v*Math.exp(-(t-a)*11));return p}; // coups de la musique
const hb=t=>{if(muet(t))return 0;if(window.MUS){const f=(t/(4*MUS.B))%1;return Math.exp(-f*5)*Math.min(1,f*14)}const f=phase(t)%1;return Math.exp(-f*9)+.6*Math.exp(-Math.max(0,f-.27)*11)*(f>.27)};
// rythme lisible : un seul effet fort à la fois, des plans qu'on a le temps de regarder
const espacer=(L,ecart,force=h=>h[1])=>{const K=[];for(const h of[...L].sort((a,b)=>force(b)-force(a)))if(K.every(k=>Math.abs(k[0]-h[0])>=ecart))K.push(h);return K.sort((a,b)=>a[0]-b[0])};
// montage = [[n° du plan où commence la prise, n° du plan montré (ou fonction)], …] : un plan retenu est ralenti pour couvrir toute la prise
function apaiser(montage){const mettre=(L,N)=>{L.length=0;L.push(...N)};
 if(montage){const S=[...SC],D=i=>i<S.length?S[i][0]:END;mettre(SC,montage.map(([i,q],n)=>{const a=D(i),b=n+1<montage.length?D(montage[n+1][0]):END;if(typeof q==='function')return[a,t=>q(t,a,b)];const u=D(q),v=D(q+1);return[a,u===a&&v===b?S[q][1]:t=>S[q][1](u+Math.min(.9999,(t-a)/(b-a))*(v-u))]}))}
 const C=SC.map(x=>x[0]);mettre(TR,espacer(TR.filter(([a])=>C.some(c=>Math.abs(c-a)<.03)).map(([a,m])=>[a,m==='g'?'w':m]),1.4,()=>1));
 mettre(HIT,espacer(HIT,1.0).map(([a,p])=>[a,p*.5]));mettre(RG,espacer(RG,7,h=>h[1]));mettre(NG,[]);if(window.MUS)MUS.coups=espacer(MUS.coups.filter(c=>c[1]>.6),4*MUS.B-.05)}
let bc,bq;const copie=()=>{if(!bc){bc=document.createElement('canvas');bc.width=W/2;bc.height=H/2;bq=bc.getContext('2d')}bq.drawImage(cv,0,0,W/2,H/2);return bc};
let pc,pq,pk=null;
const dessine=t=>{let sx=0,sy=0,sr=0;for(const[a,p]of HIT)if(t>=a&&t<a+.5){const d=Math.exp(-(t-a)*9)*p;sx+=Math.sin((t-a)*92)*d;sy+=Math.cos((t-a)*78)*d;sr+=Math.sin((t-a)*64)*d*.0009}
 const c=muet(t)?.2:1,hx=(Math.sin(t*1.3)*6)*c,hy=(Math.cos(t*1.1)*7)*c,z=1.035+hb(t)*.008+pouls(t)*.014;
 g.setTransform(1,0,0,1,0,0);sh(0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#050506';g.fillRect(0,0,W,H);
 g.save();g.translate(540+sx+hx,860+sy+hy);g.rotate(sr+Math.sin(t*1.3)*.004*c);g.scale(z,z);g.translate(-540,-860);let f=SC[0][1];for(const[a,q]of SC)if(t>=a)f=q;f(t);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';sh(0)};
function avant(a){if(!pc){pc=document.createElement('canvas');pc.width=W;pc.height=H;pq=pc.getContext('2d')}if(pk!==a){const G=g;g=pq;dessine(a-1/60);g=G;pk=a}return pc}
// transitions qui ouvrent l'image précédente : l lame, d déchirure, p poinçon, v volets
function ouvre(t){for(const[a,m]of TR){const d=t-a;if(d<0||!'ldpv'.includes(m))continue;const D={l:.34,d:.36,p:.26,v:.24}[m];if(d>=D)continue;const k=E.in(clamp(d/D)),im=avant(a);
 if(m==='l'){const o=k*760+Math.min(1,d/.03)*26;for(const s of[-1,1]){g.save();g.translate(s*o*.34,s*o);g.rotate(s*k*.10);g.beginPath();if(s<0){g.moveTo(-300,-400);g.lineTo(1400,-400);g.lineTo(1400,560);g.lineTo(-300,1160)}else{g.moveTo(-300,1160);g.lineTo(1400,560);g.lineTo(1400,2400);g.lineTo(-300,2400)}g.closePath();g.save();g.clip();g.drawImage(im,0,0);g.restore();line([[-300,1160],[1400,560]],s<0?12:5,s<0?VIF:SK2,'butt');g.restore()}
  if(d<.07){g.globalAlpha=1-d/.07;line([[-100,1090],[1200,632]],26,'#fff','butt');g.globalAlpha=1}}
 if(m==='d'){const P=[];for(let i=0;i<=22;i++)P.push([540+(rnd(i+a)-.5)*150+Math.sin(i*.8)*50,-40+i*92]);for(const s of[-1,1]){g.save();g.translate(s*(k*760+14),k*160);g.rotate(s*k*.22);g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(s<0?-200:1280,2000);g.lineTo(s<0?-200:1280,-60);g.closePath();g.save();g.clip();g.drawImage(im,0,0);g.restore();line(P,16,SK2);g.restore()}}
 if(m==='p'){const r=30+k*1300;g.save();g.beginPath();g.rect(0,0,W,H);g.arc(540,800,r,0,TAU,true);g.clip();g.drawImage(im,0,0);g.restore();g.lineWidth=18;g.strokeStyle=VIF;g.beginPath();g.arc(540,800,r,0,TAU);g.stroke()}
 if(m==='v'){const n=9,h=H/n;for(let i=0;i<n;i++){const u=clamp(k*1.6-i*.06);if(u<1)g.drawImage(im,0,i*h,W,h,0,i*h,W,h*(1-u))}}}}
function flou(t){let z=0,x=0;for(const[a,p]of HIT)if(t>=a&&t<a+.22)z=Math.max(z,p/40*Math.exp(-(t-a)*13));for(const[a,m]of TR){const d=t-a;if(m==='w'&&d>-.09&&d<.15)x=Math.max(x,1-Math.abs(d)/(d<0?.09:.15));if(m==='z'&&d>-.12&&d<.14)z=Math.max(z,1.1*(1-Math.abs(d)/.14))}
 if(z>.05){const b=copie();for(let i=1;i<=6;i++){const s=1+z*.05*i;g.globalAlpha=.34*(1-i/8);g.drawImage(b,540-540*s,800-800*s,W*s,H*s)}g.globalAlpha=1}
 if(x>.04){const b=copie();for(let i=1;i<=8;i++){g.globalAlpha=.42*(1-i/10);const d=i*30*x;g.drawImage(b,d,0,W,H);g.drawImage(b,-d,0,W,H)}g.globalAlpha=1}
 for(const[a,m]of TR){const d=t-a;if(m==='g'&&d>-.05&&d<.2){const b=copie(),n=Math.floor(t*30);for(let i=0;i<16;i++){const y=rnd(i+n*3.3)*H,h=20+rnd(i*2+n)*120,o=(rnd(i*5+n)-.5)*420;g.drawImage(b,0,y/2,W/2,h/2,o,y,W,h);if(i%4===0){g.fillStyle=i%8?VIF:SK2;g.fillRect(rnd(i+n)*W-200,y,500,6+h*.12)}}}}}
function pression(t){const b=hb(t),k=t/END,r=lerp(1240,930,k)-b*36*(.5+k),q=g.createRadialGradient(540,820,r*.38,540,860,r);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${.5+k*.14})`);g.fillStyle=q;g.fillRect(0,0,W,H);
 // le bord de l'image rougit à chaque battement
 const v=g.createRadialGradient(540,860,620,540,860,1180);v.addColorStop(0,'rgba(190,0,10,0)');v.addColorStop(1,`rgba(190,0,10,${Math.min(.4,b*(.16+.2*k))})`);g.fillStyle=v;g.fillRect(0,0,W,H)}
function sousTitres(t){for(const c of CAPS){if(t<c.a||t>=c.b)continue;const px=84,sp=24,ln=[[]];let w=0;for(const q of c.ws){q.W=tw(q.w,px,'Elite');if(w+q.W>820&&ln[ln.length-1].length){ln.push([]);w=0}ln[ln.length-1].push(q);w+=q.W+sp}
 ln.forEach((l,j)=>{const L=l.reduce((a,q)=>a+q.W+sp,-sp),y=1545+(j-(ln.length-1)/2)*114,k=clamp((t-l[0].t+.05)/.09);if(k<=0)return;at(540,y,lerp(1.12,1,E.out(k)),(rnd(l[0].t)-.5)*.035,()=>{g.globalAlpha=k;g.fillStyle='#050506';g.fillRect(-L/2-34,-56,L+68,108);let x=-L/2;for(const q of l){const d=t-q.t+.03,a=clamp(d/.06);if(a>0){const s=q.k?1+.14*Math.exp(-d*13):1,m=0;g.globalAlpha=a;at(x+q.W/2+Math.sin(t*88)*m,26+Math.cos(t*79)*m,s,0,()=>T(q.w,0,0,px,'Elite',q.k?VIF:SK2))}x+=q.W+sp}g.globalAlpha=1})})}}
function frame(t){dessine(t);ouvre(t);flou(t);
 for(const[a,d]of RG)if(t>=a&&t<a+d)teinte(.8*seg(t,a,a+.07,Li)*(1-seg(t,a+d*.35,a+d,Li))); // éclat rouge
 for(const a of NG)if(t>=a&&t<a+.05){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
 pression(t);film(t);if(typeof dessus==='function')dessus(t);sousTitres(t)}
