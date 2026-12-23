// Personnages et objets en papier découpé
// --- La Joconde stylisée, repère 640x900 centré
function mona(look=0,blink=0,smile=1){
 g.save();g.beginPath();g.rect(-264,-394,528,788);g.clip();g.fillStyle=YEL;g.fillRect(-264,-394,528,788);
 g.fillStyle=PAT.n;
 poly([[-264,-40],[-200,-110],[-150,-60],[-90,-130],[-40,-70],[60,-120],[120,-50],[190,-140],[264,-70],[264,394],[-264,394]]);g.globalAlpha=.55;g.fill();g.globalAlpha=1;
 line([[-264,120],[-190,90],[-215,50],[-150,20]],16,YEL);line([[264,60],[200,40],[225,0],[170,-20]],14,YEL);
 path('M-232 400C-236 250-190 175-96 140L96 140C196 178 240 256 238 400Z',NIGHT);
 path('M-118 200C-170 60-150-110-108-190C-70-262 70-262 108-190C152-108 168 62 118 200Z',NIGHT);
 path('M-62 60L62 60C66 130 118 150 124 168C70 236-70 236-124 168C-116 150-66 130-62 60Z',PAPER);
 g.save();g.beginPath();g.rect(-62,40,124,62);g.clip();ell(8,58,58,44,PAT.n);g.restore();
 path('M-80-80C-84-190 84-190 80-80C78 0 40 62 0 62C-40 62-78 0-80-80Z',PAPER);
 path('M-92-60C-96-210-20-196 0-176C20-196 96-210 92-60C78-120 40-150 0-158C-40-150-78-120-92-60Z',NIGHT);
 // yeux
 for(const s of[-1,1]){at(s*35,-66,1,0,()=>{
   if(blink>.5){line([[-17,2],[0,7],[17,2]],4,NIGHT)}else{path('M-19 0C-8-12 10-12 19 0C9 9-9 9-19 0Z','#fff8e8');ell(look*9,-1,7,8,NIGHT);g.beginPath();g.moveTo(-20,-1);g.quadraticCurveTo(0,-15,20,-1);g.lineWidth=4;g.strokeStyle=NIGHT;g.stroke()}})}
 g.strokeStyle=NIGHT;g.beginPath();g.moveTo(4,-60);g.quadraticCurveTo(14,-24,8,-12);g.quadraticCurveTo(0,-6,-7,-11);g.lineWidth=4;g.stroke();
 g.beginPath();g.moveTo(-25,17-smile*2);g.quadraticCurveTo(0,24+smile*4,28,12-smile*5);g.lineWidth=5;g.strokeStyle=RED;g.stroke();
 // plis et mains
 g.strokeStyle=PAPER;g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-150+i*18,215+i*10);g.quadraticCurveTo(-170+i*16,300,-196+i*24,394);g.stroke();g.beginPath();g.moveTo(150-i*18,215+i*10);g.quadraticCurveTo(170-i*16,300,196-i*24,394);g.stroke()}
 g.strokeStyle=NIGHT;
 const hand=(x,y,r,s)=>at(x,y,[s,1],r,()=>{path('M-70-28C-30-44 20-40 60-22C84-12 104 0 98 12C60 26-30 38-70 26Z',PAPER);g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(30,-16+i*13);g.lineTo(88,-2+i*7);g.stroke()}});
 hand(46,338,-.1,-1);hand(-34,318,.16,1);
 g.restore();
}
// --- L'objet fil rouge. o:{x,y,w,h,r,art,hollow,look,blink}
function yellow(o){
 const {x,y,w,h,r=0,art=1,hollow=0,look=0,blink=0,shadow=14}=o;
 at(x,y,1,r,()=>{
  const b=Math.min(w,h)*.0875;
  sh(shadow);
  if(hollow>0){const iw=(w-2*b*.55)*hollow,ih=(h-2*b*.55)*hollow;g.beginPath();g.rect(-w/2,-h/2,w,h);g.rect(iw/2,-ih/2,-iw,ih);g.fillStyle=YEL;g.fill('evenodd')}
  else{g.fillStyle=YEL;g.fillRect(-w/2,-h/2,w,h)}
  sh(0);
  if(art>0){g.save();g.beginPath();g.rect(-w/2,-h/2,w,h*art);g.clip();g.scale(w/640,h/900);
   mona(look,blink);
   g.strokeStyle=NIGHT;g.lineWidth=7;g.strokeRect(-264,-394,528,788);g.lineWidth=3;g.strokeRect(-300,-430,600,860);
   for(const a of[-1,1])for(const c of[-1,1]){ell(a*282,c*412,13,13,NIGHT);ell(a*282,c*412,5,5,YEL)}
   for(let i=-5;i<=5;i++)for(const a of[-1,1])ell(a*282,i*64,4,4,NIGHT);for(let i=-3;i<=3;i++)for(const a of[-1,1])ell(i*66,a*412,4,4,NIGHT);
   g.restore()}
 });
}
// --- jambe à deux segments
function leg(hx,hy,fx,fy,L1,L2,w,c,dir=1){const dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy),L1+L2-1),a=Math.atan2(dy,dx),k=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
 const kx=hx+Math.cos(a-k*dir)*L1,ky=hy+Math.sin(a-k*dir)*L1;const ex=hx+Math.cos(a)*d,ey=hy+Math.sin(a)*d;line([[hx,hy],[kx,ky],[ex,ey]],w,c);return[ex,ey]}
function shoe(x,y,r,c,s=1){at(x,y,[s,1],r,()=>path('M-26-24L22-24C30-8 66-6 72 12L72 18L-28 18Z',c))}
const SKIN='#fff3da';
function limb(p,w,c){line(p,w+10,NIGHT);line(p,w,c)} // trait cerné
function fist(x,y,r){ell(x,y,r+5,r+5,NIGHT);ell(x,y,r,r,SKIN)}
function headProfile(o={}){ // regarde à droite, centre 0,0, rayon ~62
 const p=new Path2D('M-60 10C-70-70 50-92 62-22L64-8L88 16C90 22 80 26 70 26L68 46C64 66 40 74 14 72L10 100L-44 100L-42 60C-54 46-60 30-60 10Z');
 g.lineWidth=10;g.lineJoin='round';g.strokeStyle=NIGHT;g.stroke(p);g.fillStyle=SKIN;g.fill(p);
 path('M-62 8C-72-72 40-88 58-34L-6-30L-12 16L-30 18L-40 58C-54 46-60 30-62 8Z',NIGHT); // cheveux
 ell(-14,14,11,15,SKIN);ell(38+(o.look||0)*6,-4,6,8,NIGHT);line([[26,-22],[50,-20]],6,NIGHT);
 if(o.mous)path('M38 34C52 24 72 26 90 18C92 40 66 50 38 44Z',NIGHT);
}
// --- Le voleur : blouse d'ouvrier, casquette. origine = sol, hauteur ~800
function thief(t,o={}){
 const {walk=1,front,phase=t,lean=.05,face=1,armUp=0}=o,ph=phase*TAU,A=132*walk;
 const bob=walk*Math.abs(Math.sin(ph))*-16+walk*8;
 const F=i=>{const p=ph+i*Math.PI;return[Math.cos(p)*A,-18-Math.max(0,-Math.sin(p))*82*walk,Math.max(0,-Math.sin(p))*.5*walk-(Math.cos(p)>.6?.22*walk:0)]};
 g.save();g.scale(face,1);
 const hy=-352+bob,f0=F(0),f1=F(1);
 for(const f of[f1,f0]){const e=leg(-4,hy,f[0]+(walk?0:(f===f0?34:-34)),f[1],176,168,60,NIGHT,1);shoe(e[0],e[1],f[2],NIGHT)}
 g.translate(0,bob);g.rotate(lean);
 // bras arrière
 const sw=Math.cos(ph)*.5*walk;
 at(-6,-600,1,sw+.1,()=>{line([[0,0],[14,120],[56,220]],50,'#d9cfb9');fist(62,236,23)});
 sh(9);path('M-74-640C-20-668 48-664 76-630C100-540 112-420 124-292L-122-284C-116-420-108-560-74-640Z',PAPER);sh(0);path('M-52-660L58-662L40-606L-30-610Z',NIGHT);
 g.save();g.clip(new Path2D('M-74-640C-20-668 48-664 76-630C100-540 112-420 124-292L-122-284C-116-420-108-560-74-640Z'));g.fillStyle=PAT.nL;g.globalAlpha=.5;poly([[-130,-660],[-50,-660],[-66,-280],[-130,-280]]);g.fill();g.globalAlpha=1;g.restore();
 line([[60,-618],[92,-296]],4,NIGHT);for(let i=0;i<4;i++)ell(56+i*8,-560+i*72,7,7,NIGHT);
 at(12,-738,1,-lean*.6,()=>{headProfile({mous:1,look:o.look||0});sh(6);path('M-70-22C-76-104 44-116 62-40L118-30C122-20 112-14 100-14L-66-14Z',NIGHT);sh(0);line([[-64,-20],[64,-24]],7,PAPER,'butt')});
 if(front)front();
 if(!o.noArm)at(-14,-596,1,(front?-.2:-sw*1+.08)-armUp,()=>{sh(8);line([[0,0],[4,124],[front?96:52,front?196:226]],54,PAPER);sh(0);line([[-26,14],[-20,124]],3,NIGHT);fist(front?112:60,front?206:240,25)});
 g.restore();
}
// --- Main de voleur, doigts vers la gauche. origine = bout des doigts
function grab(o={}){const c=o.c||0;
 sh(16);path('M250-128L900-190L900 250L262 150Z',PAPER);sh(0);
 g.save();g.clip(new Path2D('M250-128L900-190L900 250L262 150Z'));g.globalAlpha=.5;g.fillStyle=PAT.nL;g.fillRect(250,70,700,200);g.globalAlpha=1;g.restore();
 const f=[[-84,18],[-30,-8],[24,2],[74,34]],fp=([y,x],i)=>[[190,y*.8],[x+90+c*26,y-10],[x+30+c*64,y+c*16]];
 sh(16);ell(196,8,125,109,NIGHT);f.forEach((q,i)=>line(fp(q),i===3?54:62,NIGHT));sh(0);
 ell(196,8,117,101,SKIN);f.forEach((q,i)=>line(fp(q),i===3?38:46,SKIN));ell(210,8,96,86,SKIN);
 for(const y of[-57,-3,49])line([[110+c*30,y],[178,y*.86]],6,NIGHT);
 f.forEach(([y,x])=>line([[x+18+c*64,y-6+c*16],[x+30+c*64,y-7+c*16]],11,PAPER));
 sh(8);path('M262-140L330-146L342 162L270 158Z',NIGHT);sh(0);
}
// --- Peintre de dos, béret. origine = sol
function painter(t,o={}){const {walk=0,phase=t,startle=0,arm=0,brush=1}=o,ph=phase*TAU,A=110*walk,bob=walk*Math.abs(Math.sin(ph))*-14-startle*34;
 g.save();for(const i of[1,0]){const p=ph+i*Math.PI,s=i?-1:1;const e=leg(s*26,-330+bob,s*(walk?0:52)+Math.cos(p)*A,-16-Math.max(0,-Math.sin(p))*70*walk-startle*20,170,168,58,NIGHT);shoe(e[0],e[1],0,NIGHT,i&&!walk?-1:1)}
 g.translate(0,bob);
 sh(10);path('M-96-606C-40-640 40-640 96-606C122-500 138-380 146-250L-146-250C-138-380-122-500-96-606Z',NIGHT);sh(0);
 line([[0,-610],[0,-258]],3,PAPER);line([[-70,-420],[70,-420]],8,PAPER,'butt');
 // palette bras gauche
 line([[-92,-580],[-160,-470],[-190,-400-startle*40]],50,NIGHT);fist(-190,-396-startle*40,22);
 at(-222,-392-startle*40,1,-.2,()=>{sh(8);ell(0,0,92,60,PAPER);sh(0);ell(34,10,15,12,NIGHT);for(const[a,b,c]of[[-54,-12,RED],[-20,-32,NIGHT],[22,-30,RED],[-46,20,NIGHT]])ell(a,b,14,11,c)});
 const ax=lerp(150,176,arm),ay=lerp(-420,-690,arm);line([[92,-580],[lerp(150,190,arm),lerp(-500,-560,arm)],[ax,ay]],50,NIGHT);fist(ax,ay,24);
 if(brush)at(ax,ay,1,.5,()=>{line([[0,30],[0,-96]],10,PAPER);line([[0,-96],[0,-126]],18,NIGHT)});
 at(0,-690-startle*10,1,o.tilt||0,()=>{path('M-30 20L30 20L34 92L-34 92Z',SKIN);for(const s of[-1,1])ell(s*66,6,14,19,SKIN);ell(0,0,66,72,NIGHT);sh(8);path('M-104-30C-110-92-30-112 14-108C92-104 116-60 96-34C50-16-60-16-104-30Z',PAPER);sh(0);line([[4,-106],[10,-126]],9,PAPER);line([[-72,-26],[74,-26]],6,NIGHT,'butt')});
 g.restore();}
function easel(){sh(8);line([[0,-640],[-110,0]],20,PAPER);line([[0,-640],[110,0]],20,PAPER);line([[0,-640],[30,-10]],14,PAPER);line([[-110,-230],[110,-230]],22,PAPER,'butt');cut(-128,-590,256,340,'#fff8e8',4,3);sh(0);
 g.strokeStyle=NIGHT;g.lineWidth=5;g.strokeRect(-128,-590,256,340);
 // esquisse au trait
 g.lineWidth=4;g.setLineDash([12,9]);g.beginPath();g.ellipse(0,-450,38,50,0,0,TAU);g.moveTo(-90,-256);g.quadraticCurveTo(-80,-370,0,-376);g.quadraticCurveTo(80,-370,90,-256);g.stroke();g.setLineDash([])}
// --- Policier : képi, pèlerine, carnet
function cop(t,o={}){const {walk=0,phase=t,face=1,write=1,nod=0}=o,ph=phase*TAU,A=115*walk,bob=walk*Math.abs(Math.sin(ph))*-14;
 g.save();g.scale(face,1);
 for(const i of[1,0]){const p=ph+i*Math.PI,e=leg(0,-350+bob,(walk?0:(i?-36:36))+Math.cos(p)*A,-18-Math.max(0,-Math.sin(p))*70*walk,174,168,62,NIGHT);shoe(e[0],e[1],0,NIGHT)}
 g.translate(0,bob);
 // bras + carnet
 line([[40,-560],[120,-470],[176,-520]],50,NIGHT);
 at(206,-540,1,-.18,()=>{sh(8);cut(-46,-66,96,128,'#fff8e8',8,3);sh(0);cut(-50,-74,104,18,RED,3,2);for(let i=0;i<5;i++){const k=clamp((t-10.4)*2.4-i);if(k>0)line([[-30,-34+i*19],[-30+62*k,-34+i*19]],5,NIGHT)}});
 const wx=write*Math.sin(t*34)*9;line([[30,-540],[112,-420],[180+wx,-470+Math.cos(t*21)*4*write]],44,NIGHT);fist(196+wx,-480+Math.cos(t*21)*4*write,22);at(196+wx,-490,1,.5,()=>line([[0,14],[0,-58]],9,RED));
 sh(10);path('M-60-640C-10-664 40-660 66-632C120-520 146-420 150-310C60-280-90-280-156-316C-140-430-112-560-60-640Z',NIGHT);sh(0);
 line([[60,-628],[92,-300]],4,PAPER);for(let i=0;i<4;i++)ell(48+i*7,-580+i*66,8,8,PAPER);
 g.save();g.clip(new Path2D('M-60-640C-10-664 40-660 66-632C120-520 146-420 150-310C60-280-90-280-156-316C-140-430-112-560-60-640Z'));g.globalAlpha=.16;g.fillStyle=PAT.p;poly([[-170,-660],[-60,-660],[-80,-280],[-170,-280]]);g.fill();g.globalAlpha=1;g.restore();
 at(8,-734,1,nod*.22,()=>{headProfile({mous:1});sh(6);path('M-62-22L-54-112L56-118L66-32Z',NIGHT);sh(0);path('M50-36L116-22C118-12 108-8 98-8L48-18Z',NIGHT);line([[-61,-30],[66,-38]],12,RED,'butt');line([[-55,-104],[57,-110]],6,PAPER,'butt');ell(26,-74,12,12,PAPER)});
 g.restore();}
// --- Malle : origine = fente. open = écart, s'écrase à 0
function trunkBody(){sh(14);cut(-380,0,760,330,NIGHT,21,4);sh(0);for(const x of[-300,-40,220]){cut(x,0,80,330,'#fff8e8',x+400,2);g.save();g.globalAlpha=.35;g.fillStyle=PAT.n;g.fillRect(x+44,0,36,330);g.restore()}
 for(const x of[-300,-40,220])for(const y of[30,165,300]){ell(x+18,y,6,6,NIGHT);ell(x+62,y,6,6,NIGHT)}
 cut(-196,110,136,84,RED,5,4);text('PARIS',-128,164,34,PAPER,'InterX','center',2);cut(-380,300,760,30,NIGHT,33,2)}
function trunkLid(){sh(10);path('M-392 0L-392-90C-380-160-330-178-250-180L250-180C330-178 380-160 392-90L392 0Z',NIGHT);sh(0);
 for(const x of[-300,-40,220]){g.fillStyle='#fff8e8';g.fillRect(x,-180,80,180);g.save();g.globalAlpha=.35;g.fillStyle=PAT.n;g.fillRect(x+44,-180,36,180);g.restore();ell(x+18,-30,6,6,NIGHT);ell(x+62,-30,6,6,NIGHT)}
 sh(5);cut(-34,-46,68,62,RED,9,2);sh(0);ell(0,-20,9,9,NIGHT);line([[0,-20],[0,0]],7,NIGHT)}
// --- Foule de dos
function bust(i,c=NIGHT){const k=Math.floor(rnd(i*3.3+1)*5);
 path('M-176 1500C-170 300-140 170-56 136L-40 70L40 70L56 136C140 170 170 300 176 1500Z',c);ell(0,0,70,84,c);
 if(k===0){path('M-78-20C-80-110 80-110 78-20Z',c);path('M-124-14C-60-34 60-34 124-14C90 6-90 6-124-14Z',c);line([[-76,-26],[76,-26]],12,RED,'butt')}
 else if(k===1){path('M-70-30L-78-220L78-220L70-30Z',c);path('M-120-22C-60-44 60-44 120-22C90 0-90 0-120-22Z',c);line([[-71,-46],[71,-46]],18,PAPER,'butt')}
 else if(k===2){ell(0,-34,150,34,c,-.06);path('M-76-40C-70-120 70-130 80-44Z',c);for(const[a,b]of[[60,-70],[86,-56],[70,-36]])ell(a,b,22,20,RED);ell(0,40,54,40,c)}
 else if(k===3){path('M-86-26C-90-104 84-112 88-30L84-14L-82-10Z',c);line([[-84,-18],[86,-22]],5,PAPER,'butt')}
 else{ell(0,-84,44,38,c);path('M-70-30C-70-90 70-90 70-30Z',c);line([[-26,-58],[26,-58]],9,RED,'butt')}}
