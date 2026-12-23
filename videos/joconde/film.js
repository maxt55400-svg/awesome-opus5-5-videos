// Montage : 30 s, 120 BPM, boucle. Tout dépend uniquement de t.
const W=1080,H=1920,SL=1006;
// ---------- Mur du Louvre (monde : tableau en 540,800, largeur 640)
function wall(t,scroll,z,cy,plate){
 g.save();g.translate(540,cy);g.scale(z,z);g.translate(-540-scroll,-800);
 const x0=scroll-540/z+540-60,x1=scroll+540/z+540+60,top=800-cy/z-20,bot=800+(H-cy)/z+20;
 g.fillStyle=RED;g.fillRect(x0,top,x1-x0,bot-top);
 // papier peint : losanges et fleurons
 g.fillStyle='rgba(18,20,28,.13)';
 for(let i=Math.floor(x0/180);i<=x1/180;i++)for(let j=Math.floor(top/220);j<=1330/220;j++){const X=i*180+90,Y=j*220+(i&1?110:0)+40;if(Y>1330)continue;
  g.beginPath();g.moveTo(X,Y-62);g.quadraticCurveTo(X+12,Y-12,X+40,Y);g.quadraticCurveTo(X+12,Y+12,X,Y+62);g.quadraticCurveTo(X-12,Y+12,X-40,Y);g.quadraticCurveTo(X-12,Y-12,X,Y-62);g.fill();
  for(const[a,b]of[[0,-84],[0,84]]){g.beginPath();g.arc(X+a,Y+b,8,0,TAU);g.fill()}}
 // autres tableaux (hors du jaune)
 for(let i=1;i<9;i++){const X=540+i*640,w=300+rnd(i)*150,h=280+rnd(i+20)*330,Y=760;if(X+w<x0||X-w>x1)continue;
  sh(14);g.fillStyle=i%2?PAPER:NIGHT;g.fillRect(X-w/2,Y-h/2,w,h);sh(0);g.save();g.beginPath();g.rect(X-w/2+30,Y-h/2+30,w-60,h-60);g.clip();
  g.fillStyle=i%2?NIGHT:PAPER;g.fillRect(X-w/2,Y-h/2,w,h);const a=i%2?PAPER:NIGHT;
  if(i%3===0){path(`M${X-w/2} ${Y+h/2}L${X-60} ${Y-20}L${X} ${Y+40}L${X+70} ${Y-60}L${X+w/2} ${Y+h/2}Z`,a);ell(X+w*.2,Y-h*.22,26,26,RED)}
  else if(i%3===1){ell(X,Y-h*.08,50,62,a);path(`M${X-110} ${Y+h/2}C${X-100} ${Y+60} ${X-40} ${Y+50} ${X} ${Y+50}C${X+40} ${Y+50} ${X+100} ${Y+60} ${X+110} ${Y+h/2}Z`,a)}
  else{path(`M${X-90} ${Y+70}L${X+90} ${Y+70}L${X+60} ${Y+120}L${X-60} ${Y+120}Z`,a);path(`M${X} ${Y-110}L${X+80} ${Y+50}L${X} ${Y+50}Z`,a);path(`M${X-12} ${Y-80}L${X-70} ${Y+50}L${X-12} ${Y+50}Z`,RED)}
  g.restore()}
 // soubassement et parquet
 sh(10);g.fillStyle=PAPER;g.fillRect(x0,1322,x1-x0,26);sh(0);g.fillStyle='#b01c31';g.fillRect(x0,1348,x1-x0,212);
 g.strokeStyle='rgba(18,20,28,.35)';g.lineWidth=5;for(let i=Math.floor(x0/300);i<=x1/300;i++)g.strokeRect(i*300+24,1376,252,150);
 g.fillStyle=PAPER;g.fillRect(x0,1548,x1-x0,20);g.fillStyle='#d8caac';g.fillRect(x0,1568,x1-x0,bot-1568);
 g.strokeStyle='rgba(18,20,28,.3)';g.lineWidth=4;for(let i=-16;i<34;i++){const X=Math.floor(scroll/160)*160+i*160-400;g.beginPath();g.moveTo(X,1568);g.lineTo(540+scroll+(X-540-scroll)*2.6,bot);g.stroke()}
 for(const y of[1640,1760,1930,2180])if(y<bot)line([[x0,y],[x1,y]],4,'rgba(18,20,28,.3)','butt');
 if(plate){sh(7);cut(540-plate.w/2,226,plate.w,90,plate.n?NIGHT:PAPER,4,3);sh(0);g.save();g.translate(540,271);g.scale(1,plate.k);text(plate.s,0,plate.px*.35,plate.px,plate.n?PAPER:NIGHT,'Playfair','center',plate.ls||0);g.restore();for(const s of[-1,1])ell(540+s*(plate.w/2-20),271,6,6,plate.n?PAPER:NIGHT)}
 g.restore();
}
const LOUVRE={s:'MUSÉE DU LOUVRE',px:50,w:600,k:1,ls:3};
// étiquette titre qui claque
function title(t,a,b,s,y,px,c1,c2,seed=1){if(t<a||t>b)return;const k=seg(t,a,a+.28,E.back),o=seg(t,b-.22,b,E.in);
 g.font='900 '+px+'px Playfair';const w=g.measureText(s).width+px*.8;
 at(520-o*1200,y,[1,k],(rnd(seed)-.5)*.05,()=>{sh(12);cut(-w/2,-px*.72,w,px*1.4,c1,seed,6);sh(0);text(s,0,px*.34,px,c2)})}
// ---------- 1. Le tableau et la main (0-2) ; 8. retour (28-30)
const handX=t=>t<2.6?K(t,[[0,960],[.5,905,E.soft],[.75,935,E.soft],[1.25,770,E.io],[1.5,770]]):K(t,[[29.45,1300],[30,960,E.out]]);
function s1(t){
 const sway=t>1.5?Math.sin((t-1.5)*30)*.012*(1-seg(t,1.5,1.9,E.lin)):0;
 const pull=seg(t,1.62,2.06,E.in);
 wall(t,0,1,800,LOUVRE);
 const o={x:540+pull*60,y:800-seg(t,1.4,1.62)*14+pull*20,w:640,h:900,r:sway+pull*.1,look:K(t,[[0,0],[.35,0],[.55,1],[1.1,1],[1.3,1.25]]),blink:(t>.98&&t<1.08)||(t>1.72&&t<1.8)?1:0};
 if(t>1.4){at(540,800,1,0,()=>{g.fillStyle='rgba(18,20,28,.28)';g.fillRect(-300,-430,600,860)})}
 yellow(o);
 at(handX(t)+pull*60,880+pull*30,1,pull*.1,()=>grab({c:seg(t,1.2,1.45,E.back)}));
}
// ---------- 2. Fuite dans le couloir (2-6.5)
const scr=t=>K(t,[[2.1,0],[3,420,E.in],[5.7,3000,E.lin],[6.06,3300,E.out],[6.5,0,E.io]]);
const zS=t=>K(t,[[2,1],[2.6,.8,E.io]]),cS=t=>K(t,[[2,800],[2.6,690,E.io]]);
function s2(t){
 const z=zS(t),c=cS(t);
 wall(t,scr(t),z,c,t<4?LOUVRE:{s:'22 AOÛT 1911',px:62,w:560,k:1,n:1,ls:2});
 if(t<2.6){const sx=540-scr(t)*z;g.save();g.translate(sx,c);g.scale(z,z);g.fillStyle='rgba(18,20,28,.28)';g.fillRect(-300,-430,600,860);g.restore()}
 title(t,2.12,5.75,'21 AOÛT 1911',300,112,PAPER,NIGHT,2);
 // voleur : arrive de droite, marche, file à droite
 const tx=K(t,[[2,1500],[2.6,560,E.out],[5.5,480,E.lin],[6.35,1500,E.in]]);
 const walk=K(t,[[2.4,0],[2.9,1],[9,1]]);
 const S=.98,gy=1450,ph=t;
 const hold=[tx+118*S,gy-470*S];
 const k=seg(t,2,2.62,E.io);                         // du mur vers le bras
 const m=seg(t,5.86,6.5,E.io);                      // du bras vers le contour vide
 const bobY=Math.abs(Math.sin(ph*TAU))*-14*walk;
 const o={x:lerp(lerp(600,hold[0],k),540,m),y:lerp(lerp(820,hold[1]+bobY,k),690,m),w:lerp(lerp(640,216,k),512,m),h:lerp(lerp(900,304,k),720,m),r:lerp(lerp(.1,.13,k)+Math.sin(ph*TAU*2)*.02*walk*(1-m),0,m),art:1-seg(t,6.0,6.3,E.soft),hollow:seg(t,6.16,6.5,E.soft),shadow:lerp(14,8,k),look:Math.sin(t*3.1)};
 const fig=(front)=>at(tx,gy,S,0,()=>thief(t,{walk,phase:ph,lean:.07+.05*seg(t,5.5,6,E.in),front,armUp:.9*(1-seg(t,2.45,2.66,E.back)),look:t>3.9&&t<4.5?-1:0}));
 if(t<2.5){fig();yellow(o);if(t<2.4)at(lerp(830,o.x+90,k)+seg(t,2,2.32,E.in)*760,lerp(910,o.y,k),1-k*.72,.1,()=>grab({c:1}))}
 else if(m<=0)fig(()=>{ // tableau sous le bras, dans le repère du voleur
   g.save();g.setTransform(1,0,0,1,0,0);yellow(o);g.restore()});
 else{fig();yellow(o)}
}
// ---------- 3. Le peintre (6.5-10)
function s3(t,dx=0){
 g.save();g.translate(dx,0);
 wall(t,0,.8,690,{s:'22 AOÛT 1911',px:62,w:560,k:1,n:1,ls:2});
 g.save();g.translate(540,690);g.scale(.8,.8);g.fillStyle='rgba(18,20,28,.3)';g.fillRect(-300,-430,600,860);
 line([[-110,-300],[0,-380],[110,-300]],5,PAPER);ell(0,-384,11,11,PAPER);g.restore();
 // point d'interrogation
 const q=seg(t,7.98,8.25,E.back);
 if(q>0)at(540,690,q*(1+.03*Math.sin(t*9)),-.06+Math.sin(t*4)*.03,()=>{sh(12);text('?',0,130,400,PAPER);sh(0)});
 g.restore();
}
function s3front(t,dx=0){
 g.save();g.translate(dx,0);
 const px=K(t,[[6.55,-280],[7.5,300,E.lin],[7.75,318,E.out]]),w=1-seg(t,7.35,7.6,E.out);
 const st=t>7.5?Math.sin(Math.PI*clamp((t-7.9)/.28)):0;
 at(K(t,[[6.7,1300],[7.4,826,E.out]]),1530,.92,K(t,[[7.3,.05],[7.6,0,E.back]]),easel);
 at(px,1540,.98,0,()=>painter(t,{walk:w,phase:t,startle:st,arm:seg(t,7.5,7.75,E.back)*(1-seg(t,8.35,8.6)),brush:t<8.35,tilt:.1*seg(t,8.9,9.2)-.18*seg(t,9.3,9.6)}));
 if(t>=8.35){const u=clamp((t-8.35)/.6),b=t>8.95?Math.abs(Math.sin((t-8.95)*13))*50*Math.exp(-(t-8.95)*6):0;at(px+178+u*40,lerp(870,1540,u*u)-b,1,.5+Math.min(u*7,6.8)+(t>8.95?.2:0),()=>{sh(6);line([[0,40],[0,-86]],11,PAPER);line([[0,-86],[0,-118]],19,NIGHT);sh(0)})}
 g.restore();
}
// ---------- 4. L'alibi (10-14)
function room(){
 g.fillStyle=PAPER;g.fillRect(0,0,W,H);g.fillStyle='rgba(18,20,28,.075)';for(let i=0;i<14;i++)g.fillRect(i*84-20,0,40,H);
 g.fillStyle='rgba(215,38,61,.55)';for(let i=0;i<14;i++)for(let j=0;j<16;j++){const X=i*84+42,Y=j*96+(i&1?48:0);path(`M${X} ${Y-11}L${X+8} ${Y}L${X} ${Y+11}L${X-8} ${Y}Z`,g.fillStyle)}
 g.fillStyle=NIGHT;g.fillRect(0,1296,W,26);g.fillStyle=RED;g.fillRect(0,1322,W,H);
 g.strokeStyle='rgba(18,20,28,.35)';g.lineWidth=4;for(const y of[1380,1470,1600,1770]){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}for(let i=-6;i<8;i++){g.beginPath();g.moveTo(540+i*150,1322);g.lineTo(540+i*420,1920);g.stroke()}
}
function door(t){ // géométrie du rectangle jaune de 9.9 à 14.5
 const a=seg(t,9.9,10.4,E.io),b=seg(t,13.85,14.5,E.io);
 return{x:lerp(lerp(540,690,a),540,b),y:lerp(lerp(690,872,a),SL,b),w:lerp(lerp(512,410,a),24,b),h:lerp(lerp(720,860,a),660,b),r:b*Math.PI/2,art:0,hollow:1-seg(t,10.02,10.4,E.soft),shadow:lerp(14,2,a)}}
function s4(t){
 const o=door(t);yellow(o);
 // voleur dans l'embrasure
 const inn=K(t,[[10.15,430],[10.6,0,E.out],[13.75,0],[14.02,460,E.in]]);
 if(t>10.1&&t<14.05){g.save();g.beginPath();g.rect(o.x-o.w/2+18,o.y-o.h/2+18,o.w-36,o.h-18);g.clip();at(o.x+16+inn,o.y+o.h/2,.94,0,()=>thief(t,{walk:0,face:-1,lean:Math.sin(t*6)*.012-.05*seg(t,12.5,12.7)*(1-seg(t,13.2,13.4)),look:t>12.6&&t<13.5?-1:0,noArm:t<0}));
  g.restore()}
 if(o.w>300&&t<13.9){line([[o.x-o.w/2+9,o.y-o.h/2],[o.x-o.w/2+9,o.y+o.h/2]],3,NIGHT,'butt')}
 const cx=K(t,[[10,-260],[10.5,236,E.out],[13.3,236],[14,-330,E.in]]);const w=t<10.5?1-seg(t,10.3,10.5):seg(t,13.3,13.5);
 at(cx,1334,.97,0,()=>cop(t,{walk:w,phase:t,face:t>13.36?-1:1,write:t>10.5&&t<12.4?1:0,nod:t>12.45?Math.max(0,Math.sin((t-12.45)*TAU*2))*(t<13.2?1:0):0}));
 // tampon
 if(t>13.02&&t<14.3){const k=seg(t,13.05,13.25,E.thud),out=seg(t,14,14.3,E.in);const s=lerp(2.6,1,k),jolt=t>13.25?Math.sin((t-13.25)*70)*7*Math.exp(-(t-13.25)*14):0;
  if(k>.05)at(510+jolt-out*1100,392,s,-.13,()=>{g.globalAlpha=clamp(k*1.5);sh(t<13.25?30:7);cut(-355,-150,710,300,RED,12,5);sh(0);g.strokeStyle=PAPER;g.lineWidth=8;g.strokeRect(-332,-128,664,256);text('ALIBI',0,-12,118,PAPER,'Playfair','center',8);text('ACCEPTÉ',0,102,104,PAPER,'Playfair','center',4);
   g.fillStyle=RED;for(let i=0;i<70;i++){g.globalAlpha=.8;g.fillRect(-340+rnd(i)*680,-135+rnd(i+90)*270,3+rnd(i+7)*7,3+rnd(i+3)*4)}g.globalAlpha=1})}
}
// ---------- 5. La malle (14-19)
const MO=['JANVIER','FÉVRIER','MARS','AVRIL','MAI','JUIN','JUILLET','AOÛT','SEPTEMBRE','OCTOBRE','NOVEMBRE','DÉCEMBRE'];
const monthAt=t=>28*K(t,[[14.9,0],[15.6,.1,E.in],[17.7,.93,E.lin],[18.4,1,E.out]]);
const lidGap=t=>t<14.5?0:t<18.4?18+24*Math.sin((t-14.5)*Math.PI)**2:K(t,[[18.4,20],[18.5,8,E.thud],[19,8],[19.3,20]]);
function calendar(t){const n=monthAt(t),i=Math.floor(n+1e-6),f=n-i;
 const page=(k)=>{const m=7+k,yy=1911+Math.floor(m/12);cut(-170,-20,340,300,'#fff8e8',6,2);g.strokeStyle=NIGHT;g.lineWidth=4;g.strokeRect(-170,-20,340,300);text(MO[m%12],0,50,40,RED,'InterX','center',2);text(''+yy,0,200,138,NIGHT);for(let q=0;q<7;q++)ell(-120+q*40,244,5,5,NIGHT)};
 sh(12);cut(-186,-74,372,374,NIGHT,14,4);sh(0);page(Math.min(i+(f>0?1:0),28));
 if(f>0&&i<28)at(0,-20,[1,1-Math.min(1,f*1.6)],0,()=>{g.translate(0,20);if(f<.62){sh(6);page(i);sh(0)}});
 cut(-186,-74,372,62,RED,15,3);for(const x of[-110,110]){ell(x,-42,12,12,PAPER);line([[x,-42],[x,-92]],8,NIGHT)}}
function windowP(t){const n=monthAt(t)/28*6+.2,day=Math.floor(n*2)%2===0,u=(n*2)%1;
 sh(12);cut(-190,-200,380,430,NIGHT,17,4);sh(0);g.save();g.beginPath();g.rect(-164,-174,328,378);g.clip();g.fillStyle=day?'#fff8e8':NIGHT;g.fillRect(-164,-174,328,378);
 const a=Math.PI*(1-u),X=Math.cos(a)*150,Y=110-Math.sin(a)*200;if(day)ell(X,Y,40,40,RED);else{ell(X,Y,34,34,PAPER);ell(X+14,Y-8,28,28,NIGHT);for(let i=0;i<7;i++)ell(-140+i*47,-140+rnd(i)*130,3.5,3.5,PAPER)}
 const c=day?NIGHT:'#3a3e4c';path('M-164 210L-164 90L-120 60L-80 90L-80 120L-10 120L-10 210Z',c);path('M-60 210L-60 130L-20 100L30 130L30 210Z',c);
 // tour Eiffel
 path('M54 210C80 140 92 60 97 -60L103 -60C108 60 120 140 146 210L126 210C118 170 82 170 74 210Z',c);line([[70,150],[130,150]],8,c);line([[84,80],[116,80]],7,c);path('M108 210L108 150L164 130L164 210Z',c);
 g.restore();line([[0,-180],[0,210]],16,NIGHT,'butt');line([[-170,10],[170,10]],16,NIGHT,'butt');cut(-206,216,412,30,RED,18,3)}
function s5(t){ // après 14
 const a=seg(t,14.0,14.5,E.thud),out=seg(t,18.98,19.4,E.in);
 const z=K(t,[[14.5,1],[18.4,1.07,E.soft],[18.95,1.11,E.soft],[19.4,1]]);
 at(540,SL,z,0,()=>{g.translate(-540,-SL);
  at(K(t,[[14.1,-260],[14.65,304,E.back]])-out*800,440,1,0,()=>windowP(t));
  at(K(t,[[14.2,1400],[14.8,726,E.back]])+out*900,322,1,Math.sin(t*TAU)*.012,()=>calendar(t));
 });
 return z;
}
function trunk(t,z){
 const a=seg(t,14.0,14.5,E.thud),gap=lidGap(t),bump=t>14.5?Math.exp(-(t-14.5)*9)*Math.sin((t-14.5)*40)*10:0;
 at(540,SL+bump,z,0,()=>{
  at(0,lerp(1100,gap/2,a),1,0,trunkBody);
  if(t>=14.5){g.fillStyle=NIGHT;g.fillRect(-372,-gap/2-1,744,gap+2)}
 });
 yellow({...door(t),y:SL+bump,x:door(t).x,w:t<14.5?door(t).w:Math.max(gap*z,5)+2,h:door(t).h*z,art:0,hollow:0,shadow:0,...(t<14.5?{y:door(t).y}:{})});
 at(540,SL+bump,z,0,()=>at(0,lerp(-1300,-gap/2,a),1,t>14.5?0:-.08*(1-a),trunkLid));
 // ronflements
 for(let i=0;i<4;i++){const u=(t-15.2-i*.8)/1.5;if(u>0&&u<1&&t<18.45)at(800+Math.sin(u*7+i)*30,800-u*250,.7+u*.8,-.15+u*.25,()=>{g.globalAlpha=u>.85?(1-u)/.15:1;g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#fff8e8';g.font='900 110px Playfair';g.textAlign='center';sh(6);g.strokeText('Z',0,0);sh(0);text('Z',0,0,110,RED);g.globalAlpha=1})}
}
// ---------- 6. La carte (19-22.5)
const PRJ=([lo,la])=>[(lo-2.35)*.69*150,(48.86-la)*150*1.0];
const A0=[0,0],B0=PRJ([11.25,43.77]);
const route=u=>{const c1=[B0[0]*.12,B0[1]*.75],c2=[B0[0]*.72,B0[1]*.25],v=1-u;return[0,1].map(i=>3*v*v*u*c1[i]+3*v*u*u*c2[i]+u*u*u*B0[i])};
const trainU=t=>K(t,[[19.75,0],[20.4,.14,E.in],[21.6,.74,E.lin],[22.0,.85,E.out]]);
function mapCam(t){const u=trainU(t),p=route(u),k=.72;return{x:lerp(B0[0]/2,p[0],k),y:lerp(B0[1]/2,p[1],k),z:K(t,[[19.2,1.25],[20.8,.98,E.soft],[22,1.12,E.soft]])}}
function mapLayer(t){
 const c=mapCam(t);g.fillStyle=NIGHT;g.fillRect(0,0,W,H);
 at(520,760,c.z,0,()=>{g.translate(-c.x,-c.y);
  g.strokeStyle='rgba(239,230,210,.12)';g.lineWidth=3;for(let i=-20;i<30;i++){g.beginPath();g.moveTo(i*155,-3000);g.lineTo(i*155,3000);g.moveTo(-3000,i*150);g.lineTo(3000,i*150);g.stroke()}
  const P=mapLayer.p||(mapLayer.p=(()=>{const p=new Path2D();for(const r of LAND){r.forEach((q,i)=>{const[a,b]=PRJ(q);i?p.lineTo(a,b):p.moveTo(a,b)});p.closePath()}return p})());
  sh(14);g.fillStyle=PAPER;g.fill(P);sh(0);g.save();g.clip(P);g.lineWidth=26;g.strokeStyle=PAT.n;g.globalAlpha=.55;g.stroke(P);g.globalAlpha=1;
  // Alpes
  [[6.2,44.6],[6.9,45.2],[7.0,45.9],[7.9,46.1],[8.8,46.5],[9.9,46.5],[10.9,46.8],[12.1,47]].forEach((q,i)=>{const[X,Y]=PRJ(q),s=.8+rnd(i)*.5;at(X,Y,s,0,()=>{poly([[-46,30],[0,-46],[46,30]],NIGHT);poly([[-16,-20],[0,-46],[16,-20],[5,-12],[-3,-22]],'#fff8e8')})});
  g.restore();
  // fil rouge
  const u=trainU(t);const n=70,pts=[];for(let i=0;i<=n;i++)pts.push(route(i/n));
  g.setLineDash([3,17]);line(pts,6,NIGHT);g.setLineDash([]);const m=[];for(let i=0;i<=n*u;i++)m.push(route(i/n));m.push(route(u));sh(6);if(m.length>1)line(m,11,RED);sh(0);
  const pin=(p,s,dx,dy,k)=>at(p[0],p[1],k,0,()=>{sh(8);ell(0,0,21,21,RED);sh(0);ell(-6,-6,6,6,PAPER);g.font='900 66px Playfair';const w=g.measureText(s).width+44;at(dx,dy,1,-.03,()=>{sh(8);cut(-w/2,-46,w,92,'#fff8e8',s.length,4);sh(0);text(s,0,23,66,NIGHT)})});
  pin(A0,'PARIS',40,-200,1);pin(B0,'FLORENCE',-90,120,seg(t,20.6,20.9,E.back));
 });
}
const mapToScreen=(t,p)=>{const c=mapCam(t);return[520+(p[0]-c.x)*c.z,760+(p[1]-c.y)*c.z]};
function train(t){ // la malle rétrécie sert de wagon ; retourne la position du jaune
 const k=seg(t,19.0,19.7,E.io),u=trainU(t),p=route(u),q=route(Math.min(1,u+.01)),q0=route(Math.max(0,u-.01));
 const tgt=mapToScreen(t,p),ang=Math.atan2(q[1]-q0[1],q[0]-q0[0])*.75*k,s=lerp(1,.3,k),jig=Math.abs(Math.sin(t*TAU*2))*-5*k;
 const gone=seg(t,22.02,22.3,E.in);
 const X=lerp(540,tgt[0],k),Y=lerp(SL,tgt[1]-46+jig,k);
 at(X,Y,s*(1-gone),ang,()=>{const gap=lerp(lidGap(t),66,k);
  // locomotive
  if(k>.35){const e=seg(t,19.45,19.8,E.back);at(700,110,e,0,()=>{line([[-330,130],[-240,130]],20,NIGHT);sh(20);path('M-260-250L-60-250L-60-90L250-90C300-90 300 120 250 130L-260 130Z',NIGHT);path('M130-90L118-230L212-230L200-90Z',NIGHT);sh(0);g.fillStyle=PAPER;g.fillRect(-210,-200,100,90);ell(262,20,24,24,RED);line([[-60,-20],[250,-20]],14,RED,'butt');for(const x of[-170,0,170]){at(x,170,1,u*60,()=>{ell(0,0,82,82,NIGHT);ell(0,0,54,54,PAPER);line([[-54,0],[54,0]],14,NIGHT);line([[0,-54],[0,54]],14,NIGHT)})}
    for(let i=0;i<4;i++){const v=((t*2.2+i/4)%1);ell(160-v*260,-280-v*190,(40+v*90)*(u>.01?1:0),(36+v*80)*(u>.01?1:0),PAPER)}})}
  at(0,gap/2,1,0,()=>{if(k>0)for(const x of[-240,240])at(x,350,seg(t,19.15,19.5,E.back),u*60,()=>{ell(0,0,86,86,NIGHT);ell(0,0,56,56,PAPER);line([[-56,0],[56,0]],14,NIGHT);line([[0,-56],[0,56]],14,NIGHT)});trunkBody()});
  g.fillStyle=NIGHT;g.fillRect(-372,-gap/2-1,744,gap+2);
  at(0,-gap/2,1,0,trunkLid);
 });
 return{X,Y,s,ang,gap:lerp(lidGap(t),66,k)};
}
// ---------- 6b. Mains et menottes (22-24)
function deal(t,o){
 const inn=K(t,[[22.15,900],[22.65,0,E.out],[23.95,0],[24.3,1000,E.in]]),jolt=t>23.25?Math.sin((t-23.25)*60)*12*Math.exp(-(t-23.25)*9):0;
 const wrist=[[250,1165],[830,1165]];
 for(const s of[0,1]){const f=s?-1:1,[x,y]=wrist[s];at(x+jolt*f,y+inn+Math.abs(jolt)*.5,[f,1],0,()=>{
   sh(14);path('M-112 130L108 60L150 900L-260 900Z',PAPER);sh(0);g.save();g.clip(new Path2D('M-112 130L108 60L150 900L-260 900Z'));g.globalAlpha=.45;g.fillStyle=PAT.nL;g.fillRect(-300,0,190,900);g.globalAlpha=1;g.restore();line([[-108,136],[106,70]],5,NIGHT);
   sh(8);const hp=new Path2D('M-62 130C-70 20-50-60-10-110L60-130L90-96L84-20L72 90Z'),fg=[[78,-190],[116,-148],[128,-100],[116,-54]];g.lineWidth=12;g.lineJoin='round';g.strokeStyle=NIGHT;g.stroke(hp);fg.forEach(([a,b],i)=>line([[20,-80+i*16],[a,b]],52,NIGHT));sh(0);g.fillStyle=SKIN;g.fill(hp);fg.forEach(([a,b],i)=>line([[20,-80+i*16],[a,b]],38,SKIN));for(let i=0;i<3;i++)line([[44,-104+i*30],[96,-146+i*44]],5,NIGHT);})}
 // le fil rouge s'enroule en menottes
 const r=seg(t,22.72,23.2,E.soft);if(r>0&&t<24.35){const cl=lerp(1.35,1,seg(t,23.12,23.25,E.thud));
  const c=wrist.map(([x,y],s)=>[x+(s?-6:6)+jolt*(s?-1:1),y+58+inn]);
  const tail=1-seg(t,22.9,23.2,E.in);
  if(tail>0)for(const s of[0,1]){const f=s?1:-1;g.save();g.beginPath();g.moveTo(c[s][0]+f*100*cl,c[s][1]);g.quadraticCurveTo(c[s][0]+f*300,c[s][1]+120,c[s][0]+f*700*tail,c[s][1]-260);g.lineWidth=12;g.strokeStyle=RED;g.stroke();g.restore()}
  c.forEach(([x,y],s)=>{at(x,y,cl,s?.12:-.12,()=>{sh(9);g.beginPath();g.ellipse(0,0,104,44,0,-Math.PI*.5,-Math.PI*.5+TAU*r*(s?1:-1),!s);g.lineWidth=26;g.lineCap='round';g.strokeStyle=RED;g.stroke();sh(0);g.lineWidth=5;g.strokeStyle='#8e1526';g.stroke()})});
  const ch=seg(t,23.05,23.25,E.thud);if(ch>0){const n=9,L=c[0][0]+104,Rr=c[1][0]-104;sh(7);for(let i=0;i<n;i++){const u=(i+.5)/n;if(Math.min(u,1-u)*2>ch)continue;const y=c[0][1]+Math.sin(u*Math.PI)*(34-26*seg(t,23.25,23.4,E.back));g.beginPath();g.ellipse(lerp(L,Rr,u),y,24,i%2?6:14,0,0,TAU);g.lineWidth=9;g.strokeStyle=RED;g.stroke()}sh(0)}
 }
}
// ---------- 7. La une, puis la foule (24-30)
function newspaper(t){
 const a=seg(t,24.0,24.42,E.back),b=seg(t,25.82,26.12,E.in),k=a*(1-b);if(k<=0)return;
 const half=(up)=>{g.save();g.beginPath();g.rect(-440,up?-560:0,880,560);g.clip();
  g.fillStyle='#f7efdc';g.fillRect(-405,-535,810,1070);g.strokeStyle='rgba(18,20,28,.25)';g.lineWidth=3;g.strokeRect(-405,-535,810,1070);
  text('ÉDITION SPÉCIALE',0,-440,76,NIGHT,'Playfair','center',2);line([[-370,-412],[370,-412]],8,NIGHT,'butt');line([[-370,-400],[370,-400]],3,NIGHT,'butt');text('4 JANVIER 1914',0,-360,36,RED,'InterX','center',5);line([[-370,-340],[370,-340]],3,NIGHT,'butt');
  text('ELLE EST DE RETOUR',0,-252,66,NIGHT);
  g.fillStyle='rgba(18,20,28,.55)';for(const s of[-1,1])for(let i=0;i<31;i++){const w=150*(i%7===6?.55:.9+rnd(i+s)*.1);g.fillRect(s<0?-370:216,-190+i*22,w,9)}
  g.restore()};
 at(540,800,1,-.025,()=>{at(0,0,[1,k],0,()=>{sh(16);cut(-405,-535,810,1070,'#f7efdc',44,4);sh(0);half(true);half(false);g.fillStyle='rgba(18,20,28,.16)';if(k<.98)g.fillRect(-405,0,810,535);else g.fillRect(-405,-1,810,3)});});
}
function crowd(t){
 const up=seg(t,26.05,26.6,E.back),z=seg(t,28.0,29.7,E.io);
 const row=(n,y,s,sp,seed,ph,zz,rim)=>{for(let i=0;i<n;i++){const X=540+(i-(n-1)/2)*sp+(rnd(i+seed)-.5)*40,side=X<540?-1:1;const d=Math.max(0,Math.sin((t*TAU+ph+i*1.9)))*-14;
   const k=lerp(1,zz,z);at(540+(X-540)*k+side*z*520*(zz-1),y+(1-up)*900+d+(rnd(i*2+seed)-.5)*70+z*1500,s*k,0,()=>{if(rim)sh(-7);bust(i+seed);sh(0)})}};
 g.save();
 row(6,1130,.72,200,3,0,1.5);
 row(5,1330,1.02,262,40,1.3,2.0);
 g.restore();
}
function s78(t){
 const z=K(t,[[28,.594],[29.7,1,E.io]]),cy=K(t,[[28,640],[29.7,800,E.io]]);
 const slide=K(t,[[24,1],[24.45,0,E.out]]);
 g.save();g.translate(slide*1100,0);wall(t,0,z,cy,LOUVRE);
 g.restore();
}
// ---------- Sous-titres : étiquettes découpées
function captions(t){
 for(const c of CAPS){if(t<c.a||t>c.b)continue;
  const px=66,gap=16;g.font='800 '+px+'px InterX';const ws=c.ws.map(w=>({...w,W:g.measureText(w.w).width+36}));
  const rows=[[]];let w=0;for(const q of ws){if(w+q.W>820&&rows[rows.length-1].length){rows.push([]);w=0}rows[rows.length-1].push(q);w+=q.W+gap}
  let n=0;rows.forEach((r,ri)=>{const tot=r.reduce((a,b)=>a+b.W+gap,-gap);let x=520-tot/2;const y=1420+(ri-(rows.length-1)/2)*106;
   for(const q of r){const k=seg(t,q.t-.04,q.t+.12,E.back),s=n++;if(t>=q.t-.04)at(x+q.W/2,y,.6+.4*k,(rnd(s+q.w.length*3)-.5)*.055,()=>{
     g.fillStyle=q.k?PAPER:NIGHT;sh(9);g.fillRect(-q.W/2-5,-51,q.W+10,102);sh(0);g.fillStyle=q.k?RED:'#fff8e8';g.fillRect(-q.W/2,-46,q.W,92);text(q.w,0,24,px,q.k?'#fff8e8':NIGHT,'InterX')});x+=q.W+gap}});
 }
}
function circleWipe(x,y,r,f){g.save();g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.clip();f();g.restore()}
// lente poussée de caméra sur les plans posés
const camZ=t=>K(t,[[7.4,1],[9.7,1.05,E.soft],[10.2,1,E.soft],[10.6,1],[13.2,1.06,E.soft],[13.9,1,E.soft],[24.3,1],[25.8,1.055,E.soft],[26.2,1,E.soft],[26.6,1],[27.95,1.04,E.soft],[28.6,1,E.soft]]);
// ---------- Film
function frame(t){
 g.setTransform(1,0,0,1,0,0);sh(0);g.globalAlpha=1;g.fillStyle=NIGHT;g.fillRect(0,0,W,H);
 let sx=0,sy=0;for(const[a,p]of[[13.25,16],[14.5,14],[23.25,12]])if(t>=a&&t<a+.35){const d=Math.exp(-(t-a)*13)*p;sx+=Math.sin((t-a)*95)*d;sy+=Math.cos((t-a)*80)*d}
 g.save();g.translate(540+sx,960+sy);const cz=camZ(t)*(sx||sy?1.02:1);g.scale(cz,cz);g.translate(-540,-960);
 if(t<2)s1(t);
 else if(t<6.5)s2(t);
 else if(t<9.9){s3(t);yellow({x:540,y:690,w:512,h:720,art:0,hollow:1});s3front(t)}
 else if(t<14){const k=seg(t,9.9,10.35,E.io);if(k<1)s3(t,-k*1100);g.save();g.translate((1-k)*1090,0);if(k<1){sh(0);g.fillStyle=NIGHT;g.fillRect(-12,0,12,H)}room();g.restore();s4(t);if(k<1)s3front(t,-k*1300)}
 else if(t<19){room();const z=s5(t);const c=t<14.3;trunk(t,z);if(c)s4tail(t)}
 else if(t<22.05){const k=seg(t,19.0,19.5,E.soft);if(k<1){room();s5(t)}circleWipe(540,SL,k*1600,()=>mapLayer(t));
   const q=train(t);yellow(carried(t,q))}
 else if(t<24){mapLayer(t);const f=mapToScreen(t,B0),k=seg(t,22.05,22.5,E.soft);if(k<1)train(t);circleWipe(f[0],f[1],k*1900,backdrop);const o=big(t);if(k<1&&o.w<260){}yellow(o);deal(t,o)}
 else{if(t<24.5)backdrop();s78(t);newspaper(t);if(t<24.4){}yellow(big(t));if(t<24.35)deal(t);if(t>26)crowd(t);if(t>29.4)at(handX(t),880,1,0,()=>grab({c:0}))}
 g.restore();
 captions(t);
 g.fillStyle=grain;g.fillRect(0,0,W,H);
}
function backdrop(){g.fillStyle=PAPER;g.fillRect(0,0,W,H);g.save();g.translate(540,760);g.fillStyle='rgba(215,38,61,.16)';for(let i=0;i<18;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,1700,i*TAU/18,i*TAU/18+TAU/36);g.fill()}g.restore()}
function s4tail(t){ // policier et tampon quittent la scène par-dessus la malle
 const out=seg(t,14,14.3,E.in);at(510-out*1100,392,1,-.13,()=>{sh(7);cut(-355,-150,710,300,RED,12,5);sh(0);g.strokeStyle=PAPER;g.lineWidth=8;g.strokeRect(-332,-128,664,256);text('ALIBI',0,-12,118,PAPER,'Playfair','center',8);text('ACCEPTÉ',0,102,104,PAPER,'Playfair','center',4)})}
function carried(t,q){const k=seg(t,19.1,19.7,E.io);return{x:q.X,y:q.Y,w:q.gap*q.s+2,h:660*q.s,r:Math.PI/2+q.ang,art:0,shadow:0}}
function big(t){
 if(t<22.05)return{};
 const q=(()=>{const T=22.05,u=trainU(T),p=route(u),a=route(u+.01),b=route(u-.01),tg=mapToScreen(T,p);const ang=Math.atan2(a[1]-b[1],a[0]-b[0])*.75;return{x:tg[0],y:tg[1]-46,w:66*.3+2,h:660*.3,r:Math.PI/2+ang}})();
 const k=seg(t,22.05,22.6,E.io);
 const jolt=t>23.25&&t<24?Math.sin((t-23.25)*60)*.02*Math.exp(-(t-23.25)*9):0;
 const base={x:lerp(q.x,540,k),y:lerp(q.y,800,k),w:lerp(q.w,440,k),h:lerp(q.h,619,k),r:lerp(q.r,0,k)+jolt+(t>22.6&&t<24?Math.sin((t-22.6)*5)*.012*(1-seg(t,23.8,24,E.lin)):0),art:seg(t,22.3,22.7,E.soft)};
 const n=seg(t,24,24.4,E.io),w=seg(t,25.85,26.3,E.io),z=seg(t,28,29.7,E.io);
 const v=[[540,800,440,619,0],[545,890,330,464,-.025],[540,640,380.2,534.6,0],[540,800,640,900,0]];
 const m=v[0].map((_,i)=>lerp(lerp(lerp(t<24?0:v[0][i],v[1][i],n),v[2][i],w),v[3][i],z));
 const o=t<24?base:{x:m[0],y:m[1],w:m[2],h:m[3],r:m[4],art:1};
 o.look=t<24?K(t,[[23.2,0],[23.4,-1],[23.7,-1],[23.85,1]]):K(t,[[24,1],[24.3,0],[26.5,0],[26.8,-1],[27.3,-1],[27.6,1],[28.2,1],[28.6,0]]);
 o.blink=(t>23.25&&t<23.36)||(t>27.42&&t<27.5)||(t>28.9&&t<29)?1:0;return o}
