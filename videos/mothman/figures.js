// Silhouettes anonymes, reprises de ../ligonnes-rouge
function leg(hx,hy,fx,fy,L1,L2,w,c,dir=1){const dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy),L1+L2-1),a=Math.atan2(dy,dx),k=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
 const kx=hx+Math.cos(a-k*dir)*L1,ky=hy+Math.sin(a-k*dir)*L1;const ex=hx+Math.cos(a)*d,ey=hy+Math.sin(a)*d;line([[hx,hy],[kx,ky],[ex,ey]],w,c);return[ex,ey]}
function shoe(x,y,r,c,s=1){at(x,y,[s,1],r,()=>path('M-26-24L22-24C30-8 66-6 72 12L72 18L-28 18Z',c))}
// Personnages : silhouettes de film noir, visages clairs
const SKIN='#f1eee6';
// Landru stylisé, de profil : melon, barbe, long manteau. origine = sol, hauteur ~830
function man(t,o={}){const{walk=1,phase=t,face=1,lean=.03,rim=1}=o,ph=phase*TAU,A=112*walk,bob=walk*Math.abs(Math.sin(ph))*-13+walk*6;
 g.save();g.scale(face,1);
 for(const i of[1,0]){const p=ph+i*Math.PI,e=leg(0,-330+bob,walk?Math.cos(p)*A:(i?-30:30),-18-Math.max(0,-Math.sin(p))*66*walk,166,160,58,NIGHT);shoe(e[0],e[1],Math.max(0,-Math.sin(p))*.4*walk,NIGHT)}
 g.translate(0,bob);g.rotate(lean);const sw=Math.cos(ph)*.42*walk;
 at(0,-590,1,sw,()=>{line([[0,0],[8,120],[36,226]],50,'#8f8d89');ell(40,240,21,21,SKIN)});
 const coat='M-72-636C-20-664 44-660 72-628C100-520 112-330 124-190L-128-184C-118-330-108-540-72-636Z';
 sh(8);path(coat,o.c||PAPER);sh(0);g.save();g.clip(new Path2D(coat));g.globalAlpha=.5;g.fillStyle=PAT.nL;poly([[-140,-660],[-52,-660],[-62,-170],[-140,-170]]);g.fill();g.globalAlpha=1;g.restore();line([[60,-616],[104,-196]],4,NIGHT);for(let i=0;i<4;i++)ell(54+i*9,-540+i*82,7,7,NIGHT);
 path('M-50-660L62-658L44-600L-28-606Z',NIGHT);
 at(8,-724,1,-lean,()=>{path('M-58 8C-64-66 44-86 60-20L64-4L86 16C88 24 78 28 68 28L62 60L-40 82L-44 60C-54 44-58 26-58 8Z',SKIN);if(!o.young){path('M-46 24C-52 60-46 92-20 116C10 150 44 190 66 196C86 150 92 90 84 44C66 34 48 38 36 46C16 50-10 40-22 10L-40 6Z',NIGHT);path('M40 34C56 26 74 30 92 26C92 42 66 50 40 46Z',NIGHT);}
  ell(-18,12,10,14,SKIN);ell(42,-3,5.5,7,NIGHT);line([[28,-19],[58,-20]],9,NIGHT);
  if(o.young){path('M-64-14C-74-104 52-112 64-36L112-26C112-14 100-10 88-12L-60-8Z',NIGHT);line([[-60,-18],[62,-28]],6,PAPER,'butt')}else{path('M-66-24C-74-120 58-128 64-30Z',NIGHT);path('M-94-26C-60-14 60-14 100-34C96-50 80-44 62-40L-66-34C-80-36-92-40-94-26Z',NIGHT);line([[-65,-42],[63,-48]],9,'#77756f','butt')}});
 const R=o.reach||0;at(-6,-588,1,(-sw+.04)*(1-R),()=>{const e=[lerp(2,58,R),lerp(122,96,R)],h=[lerp(42,176,R),lerp(226,34,R)];sh(7);line([[0,0],e,h],54,o.c||PAPER);sh(0);line([[-25,12],[e[0]-28,e[1]-4]],3,NIGHT);if(!o.young)line([[lerp(-26,2,R),lerp(62,78,R)],[lerp(28,46,R),lerp(56,34,R)]],24,NIGHT,'butt');ell(h[0]+8,h[1]+12*(1-R),27,27,NIGHT);ell(h[0]+8,h[1]+12*(1-R),22,22,SKIN);if(o.hand)at(h[0]+8,h[1],1,0,o.hand)});
 g.restore()}
// Femme de profil : chapeau à bord, manteau clair
function woman(t,o={}){const{walk=1,phase=t,face=1,c='#b4b1aa'}=o,ph=phase*TAU,bob=walk*Math.abs(Math.sin(ph))*-10;
 g.save();g.scale(face,1);
 for(const i of[1,0]){const p=ph+i*Math.PI,x=walk?Math.cos(p)*62:(i?-18:18),y=-14-Math.max(0,-Math.sin(p))*34*walk;line([[x*.5,-150],[x,y-8]],26,NIGHT);at(x,y,.72,0,()=>shoe(0,0,0,NIGHT))}
 g.translate(0,bob);const s=Math.cos(ph)*14*walk;
 path(`M-50-574C-14-596 34-594 54-566C66-480 52-440 60-400C84-290 ${104+s}-190 ${112+s}-96L${-112+s}-90C-104-200-82-310-62-400C-66-450-66-520-50-574Z`,c);line([[-60,-402],[60,-402]],13,NIGHT,'butt');
 path('M-54-580C-20-610 34-610 58-578L46-540C20-556-20-556-46-540Z',NIGHT);
 at(4,-652,.86,0,()=>{path('M-52 8C-56-62 42-74 54-16L58-4L72 14C74 20 66 24 58 24L54 44C48 62 24 66 6 64L6 92L-32 92L-34 52C-46 40-52 26-52 8Z',SKIN);path('M-60 34C-76-70-10-90 20-70L-2-10L-20 40C-34 56-50 50-60 34Z',NIGHT);ell(34,-3,5,7,NIGHT);line([[24,-17],[46,-16]],4,NIGHT);
  path('M-60-22C-64-96 50-104 58-30Z','#3a3940');path('M-104-10C-60-34 60-46 112-34C80-10-60 6-104-10Z','#3a3940');line([[-60,-34],[57,-42]],11,SKIN,'butt')});
 line([[-8,-556],[-14,-450],[34,-380]],38,c);line([[-20,-540],[-26,-446],[24,-362]],3,NIGHT);ell(42,-376,17,17,SKIN);
 at(46,-352,1,s*.01,()=>{path('M-34 14L34 14L42 74L-42 74Z',NIGHT);line([[-20,14],[0,-14],[20,14]],6,NIGHT)});
 g.restore()}
// Portraits anthropométriques, repère centré, ~360 de haut
function mugFront(){path('M-240 700L-190 260C-180 150-110 120-60 104L60 104C110 120 180 150 190 260L240 700Z',NIGHT);path('M-48 104L0 190L48 104Z',SKIN);
 ell(-84,-20,16,28,SKIN);ell(84,-20,16,28,SKIN);path('M-80-30C-90-176 90-176 80-30C80 60 40 96 0 96C-40 96-80 60-80-30Z',SKIN);
 path('M-84-26C-90-48-88-66-80-76C-77-54-73-30-66-6C-54 40-30 34-24 24C-10 14 10 14 24 24C30 34 54 40 66-6C73-30 77-54 80-76C88-66 90-48 84-26C86 40 78 120 44 176C24 214 8 232 0 236C-8 232-24 214-44 176C-78 120-86 40-84-26Z',NIGHT);
 path('M-48 34C-30 14-8 18 0 24C8 18 30 14 48 34C28 46 12 40 0 38C-12 40-28 46-48 34Z','#26262c');line([[-14,48],[14,48]],5,'#a9a6a0');
 for(const s of[-1,1]){ell(s*32,-34,21,13,'#a5a29b');ell(s*32,-32,14,8,'#fff');ell(s*32,-32,7,8,NIGHT);line([[s*12,-52],[s*34,-62],[s*56,-50]],12,NIGHT)}
 line([[4,-40],[13,2],[-4,8]],5,'#8d8a83');line([[-24,-100],[24,-100]],3,'#a5a29b');line([[-18,-114],[18,-114]],3,'#b5b2ab')}
// Buste anonyme de face (fiches, disparues). v = variante, m = homme
function anon(v,c='#2a2a31',m=0){path('M-104 150C-100 66-62 48-26 38L-22 10L22 10L26 38C62 48 100 66 104 150Z',c);ell(0,-30,41,50,c);
 if(m){path('M-46-40C-52-100 52-104 46-40L58-34L-50-34Z',c);return}
 if(v===0){path('M-52-40C-52-106 52-106 52-40Z',c);path('M-92-34C-60-58 60-58 92-34C60-20-60-20-92-34Z',c)}
 else if(v===1){ell(0,-88,28,24,c);ell(0,-46,52,46,c)}
 else if(v===2){path('M-54-20C-64-110 64-110 54-20C60 10 50 24 42 26L-42 26C-50 24-60 10-54-20Z',c)}
 else{path('M-50-36C-56-96 40-116 54-44Z',c);path('M-80-26C-40-60 50-72 96-60C70-30-40-14-80-26Z',c);ell(-34,-76,15,20,c,-.6)}}
function homme(t,o={}){const{walk=1,phase=t,face=1,c='#8f8d89'}=o,ph=phase*TAU,A=112*walk,bob=walk*Math.abs(Math.sin(ph))*-13+walk*6;g.save();g.scale(face,1);
 for(const i of[1,0]){const p=ph+i*Math.PI,e=leg(0,-350+bob,walk?Math.cos(p)*A:(i?-26:26),-18-Math.max(0,-Math.sin(p))*66*walk,176,168,66,i?'#0c0c0f':'#17171b');shoe(e[0],e[1],Math.max(0,-Math.sin(p))*.4*walk,NIGHT)}
 g.translate(0,bob);g.rotate(.03);const sw=Math.cos(ph)*.42*walk;at(0,-590,1,sw,()=>{line([[0,0],[8,120],[36,226]],46,'#5b5a5c');ell(40,240,20,20,SKIN)});
 path('M-68-634C-20-662 44-658 66-626C88-540 90-430 86-318L-88-314C-92-430-96-540-68-634Z',c);path('M18-650L50-646L62-520Z',SK2);
 at(8,-716,1,-.03,()=>{path('M-54 8C-60-66 44-86 58-20L62-4L82 16C84 24 74 28 66 28L62 48C54 70 26 76 4 72L4 100L-40 100L-42 60C-52 44-56 26-54 8Z',SKIN);path('M-60 16C-78-72-34-104 14-96C56-92 72-62 60-40C36-52 10-46-14-36L-22-4L-30 24C-44 34-56 30-60 16Z',NIGHT);line([[-16,-10],[36,-10]],5,NIGHT);g.lineWidth=5;g.strokeStyle=NIGHT;g.strokeRect(34,-20,26,24)});
 at(-6,-588,1,-sw,()=>{line([[0,0],[2,122],[42,226]],50,c);line([[-24,12],[-26,118]],3,NIGHT);ell(50,240,21,21,SKIN)});g.restore()}
function gens(v,c){path('M-104 150C-100 66-62 48-26 38L-22 10L22 10L26 38C62 48 100 66 104 150Z',c);ell(0,-30,41,50,c);
 if(v===0)path('M-46-26C-54-96-20-104 8-98C44-100 54-70 46-26L38-44L-36-48Z',c);
 else if(v===1){path('M-46-30C-52-100 52-100 46-30Z',c);path('M20-80C70-120 92-70 74-10C70-30 58-52 36-60Z',c)}
 else if(v===2)path('M-50-20C-60-106 60-106 50-20C54 20 62 56 66 92L30 84L-30 84L-66 92C-62 56-54 20-50-20Z',c);
 else if(v===3)path('M-54-20C-64-108 64-108 54-20C60 6 58 20 48 30L-48 30C-58 20-60 6-54-20Z',c);
 else path('M-50-24C-66-70-50-84-40-84C-36-104-14-98-6-104C8-112 24-100 34-94C54-90 60-62 48-24Z',c)}
function dos(t){const ph=t*TAU*.95,b=Math.abs(Math.sin(ph))*-10;for(const s of[-1,1])line([[s*30,-350+b],[s*34,-20-Math.max(0,s*Math.sin(ph))*60]],58,'#050506');path(`M-104 ${-600+b}C-60 ${-650+b} 60 ${-650+b} 104 ${-600+b}L96 ${-300+b}L-96 ${-300+b}Z`,'#050506');for(const s of[-1,1])line([[s*96,-580+b],[s*112,-440+b],[s*108,-330+b+s*Math.sin(ph)*16]],42,'#050506');ell(0,-716+b,58,74,'#050506');line([[0,-660+b],[0,-600+b]],50,'#050506')}

