// L'aller simple : film noir, scènes écrites sur 51 s puis calées sur la voix (TM), 60 i/s. Le jaune n'appartient qu'au billet (et aux mots clés).
const W=1080,H=1920,DUR=DUREE,SK2='#f3f1ec',Li=E.lin,S=E.soft,Q=E.io;
const T=(s,x,y,px,f,c,al='center',ls=0)=>{g.font=px+'px '+f;g.textAlign=al;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillStyle=c;g.fillText(s,x,y);g.letterSpacing='0px'};
const tw=(s,px,f,ls=0)=>{g.font=px+'px '+f;g.letterSpacing=ls+'px';const r=g.measureText(s).width;g.letterSpacing='0px';return r};
const grad=(a,b,c,d,s)=>{const q=g.createLinearGradient(a,b,c,d);s.forEach(([o,k])=>q.addColorStop(o,k));return q};
const glow=(x,y,r,a=.8)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(250,248,240,${a})`);q.addColorStop(.25,`rgba(250,248,240,${a*.4})`);q.addColorStop(1,'rgba(250,248,240,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const clip=(f0,f)=>{g.save();g.beginPath();f0();g.clip();f();g.restore()};
const fillAll=c=>{g.fillStyle=c;g.fillRect(-200,-200,W+400,H+400)};
const zoom=(z,x,y,f,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(z,z);g.translate(-x,-y);f();g.restore()};
// ombre portée géante : la scène f est dessinée en petit, noircie, puis agrandie
let sc,sq;
function shadow(f,a=.8){if(!sc){sc=document.createElement('canvas');sc.width=W*.25;sc.height=H*.25;sq=sc.getContext('2d')}const G=g;g=sq;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);g.save();g.scale(.25,.25);f();g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';sh(0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g=G;const o=g.globalAlpha;g.globalAlpha=o*a;g.imageSmoothingQuality='high';g.drawImage(sc,0,0,W,H);g.globalAlpha=o}
// mur + lumière de persiennes
function wall(){fillAll(grad(0,0,1080,1400,[[0,'#1a1a1d'],[.55,'#48474a'],[1,'#232326']]))}
function blindLight(x,y,w,h,sk=-180,a=.62,op=1,bar=.5){const p=()=>{g.moveTo(x,y);g.lineTo(x+w,y+sk);g.lineTo(x+w,y+h+sk*.55);g.lineTo(x,y+h)};clip(p,()=>{const n=Math.ceil((h-sk)/76)+1;for(let i=0;i<n;i++){const Y=y+sk+i*76;g.fillStyle=`rgba(238,236,230,${Math.max(.1,a*(1-.02*i))})`;poly([[x,Y-sk],[x+w,Y],[x+w,Y+46*op],[x,Y-sk+46*op]]);g.fill()}if(bar){g.fillStyle='#29292c';g.fillRect(x+w*bar-14,y+sk-20,28,h-sk+200)}})}
// sol en damier
function floor(y0,vx=470,l=1){clip(()=>g.rect(-200,y0,W+400,H),()=>{g.fillStyle='#0c0c0e';g.fillRect(-200,y0,W+400,H);const D=[0,38,90,162,264,408,620,900];for(let r=0;r<7;r++)for(let c=-16;c<16;c++)if((r+c)&1){const f=d=>1+d*.0052,a=D[r],b=D[r+1];poly([[vx+c*96*f(a),y0+a],[vx+(c+1)*96*f(a),y0+a],[vx+(c+1)*96*f(b),y0+b],[vx+c*96*f(b),y0+b]],`rgba(207,205,200,${(.4+.06*r)*l})`)}});g.fillStyle='#050506';g.fillRect(-200,y0-18,W+400,20)}
const pool=(x,y,a,b,al=.6)=>{ell(x,y,a,b,`rgba(0,0,0,${al})`)};
// cartel noir à filet blanc
function plate(s,x,y,px,r,k,o={}){if(k<=0)return;const e=E.out(clamp(k));at(x,y,lerp(1.25,1,e),r,()=>{g.globalAlpha=clamp(k*3);const w=tw(s,px,'Elite',2)+100,h=px*1.86;sh(12);g.fillStyle='#050506';g.fillRect(-w/2,-h/2,w,h);sh(0);g.strokeStyle=SK2;g.lineWidth=4;g.strokeRect(-w/2+15,-h/2+15,w-30,h-30);T(s,1,px*.34,px,'Elite',o.c||SK2,'center',2);g.globalAlpha=1})}
function rain(t,n=70,a=.16){for(let i=0;i<n;i++){const v=1500+rnd(i)*900,y=((t*v+rnd(i+.3)*2300)%2300)-200,x=rnd(i+.7)*1300-60-y*.09;line([[x,y],[x-8,y+80+rnd(i)*50]],2,`rgba(240,238,232,${a*(.4+rnd(i+5)*.6)})`)}}
// ---------- le billet
function ticket(ty,o={}){const w=860,h=400,p=new Path2D(),n=26;p.moveTo(-w/2,-h/2);p.lineTo(w/2,-h/2);p.lineTo(w/2,-n);p.arc(w/2,0,n,-Math.PI/2,Math.PI/2,true);p.lineTo(w/2,h/2);p.lineTo(-w/2,h/2);p.lineTo(-w/2,n);p.arc(-w/2,0,n,Math.PI/2,-Math.PI/2,true);p.closePath();if(o.hole)p.arc(372,-160,22,0,TAU,true);
 sh(o.sh??16);g.fillStyle=YEL;g.fill(p,'evenodd');sh(0);g.save();g.clip(p,'evenodd');g.fillStyle='rgba(120,70,0,.09)';for(let i=-30;i<30;i++){g.save();g.translate(i*32,0);g.rotate(.5);g.fillRect(-2,-400,4,800);g.restore()}
 g.strokeStyle=NIGHT;g.lineWidth=5;g.strokeRect(-w/2+42,-h/2+24,w-84,h-48);g.lineWidth=2;g.strokeRect(-w/2+52,-h/2+34,w-104,h-68);
 if(ty==='ar'){g.setLineDash([12,12]);line([[0,-h/2],[0,h/2]],5,NIGHT,'butt');g.setLineDash([]);for(const[s,a]of[[-1,'ALLER'],[1,'RETOUR']]){T('CHEMIN DE FER',s*190,-112,27,'Elite',NIGHT);T(a,s*190,10,a==='ALLER'?92:76,'OldS',NIGHT);arrow(s*190,62,250,-s);T(s<0?'PARIS – GAMBAIS':'GAMBAIS – PARIS',s*190,132,32,'Elite',NIGHT)}}
 else{T('CHEMIN DE FER',0,-112,27,'Elite',NIGHT,'center',6);T('ALLER SIMPLE',0,12,94,'OldS',NIGHT);arrow(0,66,560,1);T(o.dest||'PARIS – GAMBAIS',0,136,38,'Elite',NIGHT,'center',4)}g.restore()}
function arrow(x,y,L,d){line([[x-L/2,y],[x+L/2,y]],7,NIGHT);line([[x+d*(L/2-26),y-18],[x+d*L/2,y],[x+d*(L/2-26),y+18]],7,NIGHT)}
// main tenant un billet par le bord. f=0 derrière, 1 pouce devant ; repère : bord du billet, bras vers -x
function hold(f,c,fem){if(!f){sh(16);line([[-900,520],[-190,96]],fem?150:190,NIGHT);line([[-900,520],[-190,96]],fem?138:178,c);sh(0);line([[-226,30],[-150,150]],fem?20:34,NIGHT,'butt');if(fem){g.lineWidth=9;g.strokeStyle=SK2;g.beginPath();g.ellipse(-150,72,22,62,-.55,0,TAU);g.stroke()}ell(-70,34,fem?88:104,fem?70:84,NIGHT,-.35);ell(-70,34,fem?80:96,fem?62:76,SKIN,-.35)}
 else{const w=fem?40:54;line([[-60,20],[20,-8],[76,-14]],w+14,NIGHT);line([[-66,22],[20,-8],[76,-14]],w,SKIN);ell(82,-15,fem?13:15,fem?12:15,'#fff')}}
// ---------- 1 : deux billets, deux ombres
const A1={x:540,y:760,r:-.045,s:.98};
function s1(t,o={}){const L=o.light??1,m=seg(t,0,1,S),sw=Math.sin(t*1.7)*m;
 wall();blindLight(90,330,900,1150,-190,.62*L,1);
 shadow(()=>at(800+sw*5,1500,1.52,0,()=>man(0,{walk:0,face:-1})),.86*L);const w=o.solo?0:seg(t,2.2,2.75,E.out);if(w>0)shadow(()=>at(lerp(-150,270,w),1440,1.5,0,()=>woman(0,{walk:0})),.86);
 if(L<1){g.fillStyle=`rgba(5,5,6,${1-L})`;g.fillRect(-200,-200,W+400,H+400)}
 const k=o.hand??1,p=(f)=>at(84-(1-k)*700,A1.y+66+sw*5,.98,-.06,()=>hold(f,PAPER,0));p(0);if(!o.noTicket)at(A1.x,A1.y+sw*5,A1.s,A1.r+sw*.006,()=>ticket('ar',{hole:t>1.75&&t<40}));p(1);
 if(!o.solo){const j=seg(t,2.45,2.95,E.back),x=(1-j)*1150,s2=Math.sin(t*1.9+1)*4,q=seg(t,3.65,4.8,S);if(j>0){const h=f=>at(996+x,1258+s2,[-.98,.98],.05,()=>hold(f,'#77756f',1));h(0);at(540+x,1196+s2,.98+q*.05,.035,()=>ticket('s'));h(1)}}}
// ---------- 2 : Paris 1915
function facade(s,c,ox,t){poly([[s*640,-1500],[s*(210+ox),-1130+ox*.5],[s*(180+ox),-120],[s*640,180]],c);for(let i=0;i<7;i++)for(let j=0;j<4;j++){const u=.1+j*.24,X=s*lerp(600,215+ox,u),Y=lerp(-1360,-300,i/6.2)+u*(i<3?190-i*50:20-i*8),lit=(i*7+j*3+(s>0?2:0))%6===1;poly([[X,Y],[X-s*62,Y+14-i*3],[X-s*62,Y+112-i*3],[X,Y+108]],lit?'#e9e6dd':'#0b0b0d');line([[X-s*31,Y+6],[X-s*31,Y+110]],5,'#0b0b0d');line([[X,Y+52],[X-s*62,Y+58]],5,'#0b0b0d')}}
function s2(t){const u=t-4.95;fillAll(grad(0,0,0,1300,[[0,'#121215'],[.5,'#4f4e50'],[1,'#a9a69f']]));
 zoom(1+u*.02,540,1200,()=>{at(545,1230,1.25,0,()=>{g.globalAlpha=.6;path('M-90 0C-40-210-18-440-10-720L10-720C18-440 40-210 90 0L52 0C40-90-40-90-52 0Z','#3a3a3e');line([[-52,-190],[52,-190]],13,'#3a3a3e');line([[-32,-380],[32,-380]],10,'#3a3a3e');line([[0,-720],[0,-770]],5,'#3a3a3e');g.globalAlpha=1});
  at(540,1340,1,0,()=>{facade(-1,'#1b1b1f',0);facade(1,'#232327',30)});
  g.fillStyle=grad(0,1220,0,1920,[[0,'#97948d'],[.35,'#3a3a3d'],[1,'#0d0d10']]);poly([[330,1220],[770,1220],[1500,1920],[-420,1920]]);g.fill();for(let r=0;r<9;r++){const y=1236+r*r*9+r*14;line([[-300,y],[1400,y]],3,'rgba(8,8,10,.5)');for(let i=-9;i<10;i++){const f=1+(y-1220)*.0062,x=550+(i+(r&1)*.5)*70*f;line([[x,y],[x+i*3,y+18*r+18]],3,'rgba(8,8,10,.4)')}}
  // réverbère
  line([[180,1500],[180,560]],22,NIGHT,'butt');path('M140 1510L220 1510L204 1420L156 1420Z',NIGHT);path('M132 545L228 545L212 420L148 420Z','#fbf8ee');line([[122,548],[238,548]],12,NIGHT);path('M136 422L224 422L180 366Z',NIGHT);glow(180,490,620,.62);
  const x=lerp(690,470,seg(t,4.7,7.5,Li));shadow(()=>{g.save();g.translate(x+20,1470);g.transform(1,0,-1.35,-.16,0,0);man(t,{phase:t*.95,face:-1});g.restore()},.7);shadow(()=>at(x+330,1400,1.42,0,()=>man(t,{phase:t*.95,face:-1})),.5);
  at(x,1470,1.08,0,()=>man(t,{phase:t*.95,face:-1}))});rain(t);plate('PARIS, 1915',500,330,88,-.02,seg(t,5.0,5.3,Li))}
// ---------- 3 : petites annonces
const ring=(x,y,a,b,k,w,c)=>{if(k<=0)return;const p=[];for(let i=0;i<=78*clamp(k);i++){const u=-1.9+i*.0885,r=1+i*.0011+Math.sin(i*.3)*.008;p.push([x+Math.cos(u)*a*r,y+Math.sin(u)*b*r])}if(p.length>1)line(p,w,c)};
function s3(t){fillAll('#0f0f12');const k=seg(t,7.25,7.6,E.out);zoom(lerp(1.0,1.12,seg(t,7.3,9.5,S)),520,780,()=>at(540,860+(1-k)*300,1.12,-.02+(1-k)*.1,()=>{sh(24);cut(-430,-640,860,1300,'#cfcdc8',8,4);sh(0);T('PETITES ANNONCES',0,-520,76,'OldS',NIGHT);line([[-400,-484],[400,-484]],8,NIGHT,'butt');line([[-400,-468],[400,-468]],2,NIGHT,'butt');
  g.fillStyle='rgba(8,8,10,.4)';for(const X of[-400,262])for(let i=0;i<56;i++){if(i%7===6)continue;g.fillRect(X,-440+i*19,i%7===5?80:138,8)}for(let i=0;i<13;i++)g.fillRect(-222,-440+i*19,444,8);for(let i=0;i<20;i++)if(i%6!==5)g.fillRect(-222,250+i*19,444,8);for(const X of[-242,242])line([[X,-450],[X,630]],2,NIGHT,'butt');
  g.fillStyle='#f3f1ec';g.fillRect(-224,-170,448,398);g.lineWidth=6;g.strokeStyle=NIGHT;g.strokeRect(-224,-170,448,398);T('MARIAGE',0,-102,62,'OldS',NIGHT,'center',4);line([[-90,-80],[90,-80]],3,NIGHT);['Monsieur sérieux, ayant','petit capital, désire','épouser veuve ou femme','incomprise, entre','35 et 45 ans.'].forEach((s,i)=>T(s,0,-28+i*51,38,'OldS',NIGHT));ring(0,30,272,248,seg(t,8.05,8.85,S),14,NIGHT)}));
 // ombre des stores et de la main
 g.save();g.globalCompositeOperation='multiply';for(let i=0;i<20;i++){g.fillStyle='rgba(20,20,26,.6)';poly([[-50,130+i*118],[1130,-40+i*118],[1130,2+i*118],[-50,172+i*118]]);g.fill()}g.restore();
 const a=seg(t,7.8,8.05,E.out)*(1-seg(t,9.0,9.35,E.in)),u=-1.9+78*seg(t,8.05,8.85,S)*.0885;if(a>0){const z=lerp(1.0,1.12,seg(t,7.3,9.5,S))*1.12,x=530+Math.cos(u)*272*z+(1-a)*700,y=845+Math.sin(u)*248*z+(1-a)*700;at(x,y,1,0,()=>{sh(20);line([[0,0],[120,120]],26,NIGHT);line([[14,14],[120,120]],16,SK2);line([[330,330],[1100,1100]],200,NIGHT);line([[330,330],[1100,1100]],186,PAPER);line([[250,350],[350,250]],40,NIGHT,'butt');sh(0);ell(190,190,104,92,NIGHT,.8);ell(190,190,95,83,SKIN,.8);line([[196,122],[120,96],[74,68]],54,NIGHT);line([[196,122],[120,96],[74,68]],42,SKIN);line([[122,196],[96,140],[70,84]],50,NIGHT);line([[122,196],[96,140],[70,84]],38,SKIN)})}}
// ---------- 4 : la promesse
function s4(t){const z=1+.05*seg(t,9.45,13.4,Li);zoom(z,560,900,()=>{wall();blindLight(110,330,860,1010,-170,.62);
  const gR=seg(t,11.7,13.3,S);shadow(()=>{at(250,1420,1.32,0,()=>woman(0,{walk:0}));at(lerp(880,800,gR),1470,lerp(1.42,1.72,gR),0,()=>man(0,{walk:0,face:-1,reach:gR,lean:.03+gR*.1}))},.84);
  floor(1340);pool(300,1500,210,26);pool(780,1510,230,28);
  const inn=seg(t,9.3,10.2,Li),wk=inn<1?1:0;at(290,1500,1.12,0,()=>woman(0,{walk:0,c:'#a6a39d'}));
  const R=seg(t,11.75,12.25,E.back);at(lerp(1010,765,inn),1510,1.14,0,()=>man(t,{walk:wk,phase:t*1.1,face:-1,reach:R,hand:R>.5?()=>{at(6,-44,1,0,()=>{g.lineWidth=11;g.strokeStyle=NIGHT;g.beginPath();g.arc(0,0,24,0,TAU);g.stroke();g.lineWidth=7;g.strokeStyle='#fff';g.stroke();const s=Math.max(0,Math.sin((t-12.2)*4.5));if(t>12.2)for(const a of[0,1])at(0,-26,s,a*Math.PI/4,()=>{line([[-46+a*18,0],[46-a*18,0]],6,'#fff');line([[0,-46+a*18],[0,46-a*18]],6,'#fff')});glow(0,-26,90,.5*s)})}:null}))})}
// ---------- 5 : 283 fenêtres
const NC=17,PX=62,PY=85,SPR=[];let ORD;
function setup(){ORD=[...Array(283).keys()].sort((a,b)=>{const d=i=>{const r=Math.floor(i/NC),c=i%NC+(r===16?3:0);return Math.hypot(c-8,(r-8)*1.35)+rnd(i)*.7*(i!==144)};return d(a)-d(b)});
 for(let i=0;i<8;i++){const mk=s=>{const c=document.createElement('canvas');c.width=480*s;c.height=680*s;const q=c.getContext('2d'),G=g;g=q;q.scale(s,s);q.translate(240,340);g.fillStyle='#08080a';g.fillRect(-214,-300,428,590);g.fillStyle=['#f3f1ec','#d9d6cf','#bdbab3','#e6e3dc'][i%4];g.fillRect(-186,-272,372,534);clip(()=>g.rect(-186,-272,372,534),()=>{at(0,70,1.75,0,()=>anon(i%4,'#0c0c0f'));g.fillStyle='rgba(8,8,10,.3)';for(let j=0;j<5+i%3*3;j++)g.fillRect(-186,-272+j*30,372,12)});line([[0,-272],[0,-100+i%3*40]],0.01,'#000');g.fillStyle='#5b5a5c';g.fillRect(-232,268,464,34);g=G;return c};SPR.push([mk(1),mk(.25)])}}
function s5(t){const z=K(t,[[13.4,8.4],[13.6,8.1,Li],[15.1,.93,x=>1-Math.pow(1-x,3)],[16.75,.98,Li]]);fillAll('#1b1b1f');g.save();g.translate(540,800);g.scale(z,z);g.fillStyle='#232327';g.fillRect(-545,-790,1090,3000);if(z>1.4){g.fillStyle='rgba(8,8,10,.5)';for(let r=-60;r<60;r++){g.fillRect(-120,r*7,240,.7);for(let c=-10;c<10;c++)g.fillRect(c*12+(r&1)*6,r*7,.7,7)}}else{g.fillStyle='#08080a';g.fillRect(-570,-808,1140,26)}
 const n=Math.round(lerp(1,283,seg(t,13.45,15.15,S)));ORD.forEach((i,q)=>{const r=Math.floor(i/NC),c=i%NC+(r===16?3:0),x=(c-8)*PX,y=(r-8)*PY-40+40;if(Math.abs(x)*z>620||Math.abs(y)*z>1200)return;if(q<n)g.drawImage(SPR[(i*5+r)%8][z>2.2?0:1],x-24,y-34,48,68);else{g.fillStyle='#08080a';g.fillRect(x-21,y-30,43,59)}});g.restore();
 const v=g.createRadialGradient(540,800,260,540,900,1150);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H);
 const k=seg(t,14.5,14.8,E.in);if(k>0)at(540,780,lerp(2.2,1,k),-.045,()=>{g.globalAlpha=clamp(k*2);sh(20);g.fillStyle='#050506';g.fillRect(-370,-200,740,400);sh(0);g.lineWidth=6;g.strokeStyle=SK2;g.strokeRect(-346,-176,692,352);T('283',0,124,330,'Elite',SK2);g.globalAlpha=1})}
// ---------- 6 : dans le train
function s6(t){const u=t-16.7,j=Math.sin(t*38)*1.6+Math.sin(t*23)*1.4;fillAll('#141417');g.save();g.translate(0,j);
 g.fillStyle=grad(0,0,0,1920,[[0,'#2c2c30'],[.5,'#3d3c3f'],[1,'#141417']]);g.fillRect(-20,150,1120,1480);g.fillStyle='#08080a';g.fillRect(-20,140,1120,26);for(let i=0;i<13;i++)line([[i*90,1150],[i*90,1560]],4,'#101013');g.fillRect(-20,1130,1120,14);for(let i=0;i<13;i++)ell(45+i*90,1106,7,7,'#77756f');
 g.fillStyle='#08080a';g.beginPath();g.roundRect(90,380,900,680,46);g.fill();clip(()=>g.roundRect(122,412,836,616,26),()=>{g.fillStyle=grad(0,400,0,1040,[[0,'#f3f1ec'],[1,'#a9a69f']]);g.fillRect(100,390,900,680);line([[330,420],[330,560]],5,'#77756f');ell(540,430,70,36,'#fff');glow(540,450,420,.7);
  at(330,1330,1.02,0,()=>woman(t,{walk:0,c:'#77756f'}));at(760,1390,1.02,0,()=>man(t,{walk:0,face:-1}));
  g.fillStyle='rgba(8,8,10,.34)';for(let i=0;i<3;i++){const x=((i*640-u*1700)%1920+1920)%1920-300;poly([[x,390],[x+90,390],[x+10,1050],[x-80,1050]]);g.fill()}});
 line([[540,412],[540,1028]],20,NIGHT,'butt');line([[122,540],[958,540]],14,NIGHT,'butt');
 at(330,935,.3,-.08+Math.sin(t*9)*.02,()=>ticket('s',{sh:8}));ell(226,955,30,26,NIGHT);ell(226,955,24,20,SKIN);
 g.restore();plate('GARE DE GAMBAIS',540,1290,56,0,0);
 for(let i=0;i<14;i++){const p=(u*1.5+i/14)%1,x=lerp(1150,-300,p);glow(x,230-Math.sin(i*2.1)*90-p*60,220+p*160,.34*Math.sin(p*Math.PI))}
 for(let i=0;i<2;i++){const x=((i*1500-u*3600)%3000+3000)%3000-500;g.fillStyle='rgba(5,5,6,.92)';g.fillRect(x,-50,64,2000)}}
// ---------- 7 : la maison isolée
function s7(t){zoom(K(t,[[18.25,1],[22.6,1.09,Li],[24.9,1.02,S]]),620,1000,()=>{fillAll(grad(0,0,0,1250,[[0,'#0b0b0e'],[.55,'#3d3c40'],[1,'#a9a69f']]));ell(300,470,96,96,'#f3f1ec');glow(300,470,480,.5);
  for(let i=0;i<4;i++){const x=((t*14+i*420)%1700)-300;g.globalAlpha=.55;ell(x,430+i*62,280,24,'#1b1b1f');g.globalAlpha=1}
  g.globalAlpha=.6;for(let i=0;i<17;i++){const x=-60+i*76,h=150+rnd(i)*130;path(`M${x} 1160L${x+46} ${1160-h}L${x+96} 1160Z`,'#2f2f33')}g.globalAlpha=1;
  path('M-100 1150C250 1080 800 1080 1200 1160L1200 2000L-100 2000Z','#5b5a5c');path('M-120 1530C200 1420 470 1330 640 1122L730 1122C730 1330 880 1560 1220 1660L1220 2000L-120 2000Z','#a9a69f');path('M-120 1610C200 1500 560 1400 660 1180C690 1420 860 1640 1220 1760L1220 2000L-120 2000Z','#bdbab3');
  for(let i=0;i<10;i++){const u=(t*.15+i/10)%1;ell(858+Math.sin(u*5+i)*22+u*90,600-u*330,24+u*74,20+u*56,`rgba(12,12,15,${Math.sin(u*Math.PI)*.42})`)}
  path('M480 1140L480 830L920 830L920 1140Z','#141417');path('M440 842L552 640L850 640L960 842Z','#08080a');path('M826 660L826 566L890 566L890 700Z','#08080a');for(let i=0;i<6;i++)line([[480,866+i*48],[920,866+i*48]],3,'rgba(255,255,255,.045)');
  const lit=clamp(seg(t,22.5,22.7,Li)-seg(t,23.0,23.12,Li));for(const X of[522,792]){const c=v=>Math.round(lerp(40,v,lit));g.fillStyle=`rgb(${c(250)},${c(248)},${c(238)})`;g.fillRect(X,890,84,112);line([[X+42,890],[X+42,1002]],7,'#08080a');line([[X,946],[X+84,946]],7,'#08080a');if(lit)glow(X+42,946,230,lit*.6)}
  const op=Math.max(K(t,[[22.05,0],[22.35,1],[22.8,1],[22.98,0]]),K(t,[[23.1,0],[23.28,1],[23.8,1],[24.0,0]]));g.fillStyle='#030304';g.fillRect(642,930,104,210);if(op>0){g.fillStyle=`rgba(245,242,232,${op*.92})`;g.fillRect(642+104*(1-op),930,104*op,210);g.globalAlpha=op*.5;poly([[642,1140],[746,1140],[840,1330],[540,1330]],'#f3f1ec');g.globalAlpha=1}g.fillStyle='#2f2f33';g.fillRect(642,930,104*(1-op),210);
  const br=(x,y,a,l,w,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;line([[x,y],[X,Y]],w,'#050506');if(d){br(X,Y,a-.45+.02*Math.sin(t+d),l*.73,w*.66,d-1);br(X,Y,a+.4,l*.67,w*.6,d-1)}};br(90,1440,-1.42,300,42,6);
  const P=k=>[lerp(120,694,k),lerp(1470,1142,Math.pow(k,.9)),lerp(.86,.25,k)];
  if(t>19.2&&t<22.8){const k=seg(t,19.3,22.65,Li),p=P(k),q=P(clamp(k-.13*(1-k*.75)));if(k<1){for(const r of[q,p])ell(r[0]-60*r[2],r[1]+4,190*r[2],18*r[2],'rgba(0,0,0,.4)');at(q[0]-150*q[2]*(1-k*.6),q[1]+8*q[2],q[2],0,()=>woman(t,{phase:t*1.1+.3,c:'#8f8d89'}));at(p[0],p[1],p[2],0,()=>man(t,{phase:t*1.05}))}}
  if(t>23.25){const k=seg(t,23.25,25,x=>x*(.55+.45*x)),X=lerp(694,1090,k),Y=lerp(1142,1500,k),s=lerp(.25,1.05,k);ell(X-40*s,Y+4,190*s,18*s,'rgba(0,0,0,.45)');at(X,Y,s,0,()=>man(t,{phase:t*1.35}));
   const f=seg(t,23.8,24.75,S);if(t>23.8)at(lerp(850,560,f)+Math.sin(f*9)*50*(1-f),lerp(1010,1372,f),[.4,.4*lerp(Math.cos(f*14)*.7+.3,.62,f)],lerp(1.2,-.16,f),()=>ticket('s',{sh:12*(1-f)+3}))}
  g.globalAlpha=.35;for(let i=0;i<3;i++){const X=((t*26+i*520)%1700)-300;g.fillStyle=grad(0,1090,0,1230,[[0,'rgba(243,241,236,0)'],[.5,'rgba(243,241,236,.75)'],[1,'rgba(243,241,236,0)']]);ell(X,1160,420,68);g.fill()}g.globalAlpha=1});plate('GAMBAIS',500,300,88,-.02,seg(t,18.35,18.65,Li)*(1-seg(t,21.2,21.4,Li)))}
// ---------- 8 : deux disparues, un seul homme
function s8(t){zoom(1+.04*seg(t,24.85,29.7,Li),540,800,()=>{wall();blindLight(80,390,920,1180,-190,.6);
  const m=seg(t,28.25,28.85,Q),k1=seg(t,26.95,27.3,E.out),k2=seg(t,27.3,27.65,E.out);const X1=lerp(lerp(-250,265,k1),540,m),X2=lerp(lerp(1330,815,k2),540,m),s=lerp(.78,.95,m);
  if(k1>0)shadow(()=>{at(X1,1530,s,0,()=>man(0,{walk:0,face:1}));if(k2>0&&m<1)at(X2,1530,s,0,()=>man(0,{walk:0,face:m>.55?1:-1}))},.92);
  const fr=(x,v,n,a,r)=>{const k=seg(t,a,a+.35,E.out);if(k<=0)return;const up=m*-0;at(x,500+(1-k)*-500+up,1,r+Math.sin((t-a)*6)*.05*Math.exp(-(t-a)*2),()=>{line([[-70,-250],[0,-420],[70,-250]],5,NIGHT);sh(18);g.fillStyle='#08080a';g.fillRect(-190,-250,380,480);sh(0);g.lineWidth=3;g.strokeStyle='#77756f';g.strokeRect(-178,-238,356,456);g.fillStyle=grad(0,-220,0,200,[[0,'#8f8d89'],[1,'#f3f1ec']]);g.fillRect(-158,-218,316,416);clip(()=>g.rect(-158,-218,316,416),()=>at(0,16,1.5,0,()=>anon(v,'#0c0c0f')))});plate('DISPARUE',x,790,48,r*2,seg(t,a+.95,a+1.2,Li))};
  fr(290,3,'',24.8,-.02);fr(790,1,'',25.15,.02);
  plate('M. DUPONT',lerp(270,540,m),1375,50,-.03,k1*(1-seg(t,28.6,28.8,Li)));plate('M. FRÉMYET',lerp(810,540,m),1375,50,.03,k2*(1-seg(t,28.6,28.8,Li)));
  const q=seg(t,28.85,29.05,E.back);if(q>0)at(700,1010,q,.08,()=>T('?',0,90,300,'Elite',SK2))})}
// ---------- 9 : reconnu
function s9(t){const X=lerp(330,560,seg(t,29.6,33.4,Li)),k=seg(t,31.55,32.15,Q),hx=X+10,hy=678;zoom(lerp(1,1.55,k),hx,hy,()=>{fillAll('#1b1b1f');
  for(let i=0;i<4;i++){const x=-130+i*350;g.fillStyle=grad(0,200,0,1400,[[0,'#4f4e50'],[1,'#a9a69f']]);g.fillRect(x,-100,350,1480);path(`M${x+46} 1380L${x+46} 760C${x+46} 560 ${x+324} 560 ${x+324} 760L${x+324} 1380Z`,'#141417');const L=i===1||i===2;g.fillStyle=L?'#f3f1ec':'#3a3a3e';g.fillRect(x+80,860,210,380);for(let j=0;j<3;j++){ell(x+118+j*66,1196,22,30,L?'#77756f':'#232327');ell(x+118+j*66,1040,24,24,L?'#8f8d89':'#232327')}for(const y of[1070,1232])line([[x+80,y],[x+290,y]],8,'#141417');if(L)glow(x+185,1040,330,.4);ell(x+185,690,18,24,'#fbf8ee');glow(x+185,690,190,.6);line([[x+22,-100],[x+22,1380]],5,'#77756f')}
  g.fillStyle='#08080a';g.fillRect(190,440,720,110);T('FAÏENCES',550,526,82,'OldS',SK2,'center',14);floor(1380,560,.8);
  pool(X-20,1484,220,24);at(X-196,1470,1.06,0,()=>woman(t,{phase:t*.95+.2,c:'#8f8d89'}));at(X,1480,1.16,0,()=>man(t,{phase:t*.92}));
  for(const[a,b,s,f]of[[29.4,30.9,1.7,1],[30.1,31.5,1.9,-1]]){const u=(t-a)/(b-a);if(u>0&&u<1)shadow(()=>at(f>0?lerp(-300,1400,u):lerp(1400,-300,u),1900,s,0,()=>man(t,{phase:t,face:f})),.95)}});
 if(k>0){const r=lerp(1500,345,k)*(1-seg(t,33.15,33.4,E.in));g.fillStyle='#050506';g.beginPath();g.rect(-50,-50,W+100,H+100);g.arc(hx,hy,Math.max(0,r),0,TAU,true);g.fill();if(r>5){g.lineWidth=5;g.strokeStyle=SK2;g.beginPath();g.arc(hx,hy,r+16,0,TAU);g.stroke()}}
 plate('AVRIL 1919',500,300,88,-.02,seg(t,29.8,30.1,Li)*(1-seg(t,31.5,31.65,Li)))}
// ---------- 10 : LANDRU
function s10(t){const on=t>=34.68,z=on?lerp(1.05,1.1,seg(t,34.68,35.8,Li)):1;zoom(z,540,760,()=>{fillAll(grad(0,0,1080,1500,[[0,'#8f8d89'],[.6,'#bdbab3'],[1,'#4f4e50']]));for(let i=0;i<16;i++){const y=210+i*76;line([[0,y],[i%2?70:130,y]],5,'#3a3a3e');line([[950+(i%2?60:0),y],[1080,y]],5,'#3a3a3e')}
  shadow(()=>at(690,700,2.6,0,mugFront),.4);at(540,680,2.55,0,mugFront);clip(()=>g.rect(560,-50,700,H),()=>{g.fillStyle='rgba(5,5,8,.38)';g.fillRect(560,-50,700,H)});
  if(!on){g.fillStyle='rgba(5,5,6,.93)';g.fillRect(-100,-100,1300,2200)}});
 if(!on){for(let i=0;i<2;i++){const y=600+i*60;clip(()=>{g.moveTo(330,y);g.lineTo(750,y-60);g.lineTo(750,y-28);g.lineTo(330,y+32)},()=>at(540,680,2.55,0,mugFront))}}
 const w=tw('LANDRU',206,'Elite',8)+110,k=on?1:0;if(k)at(540,1290,lerp(1.35,1,seg(t,34.68,34.86,E.out)),-.02,()=>{sh(22);g.fillStyle='#050506';g.fillRect(-w/2,-150,w,300);sh(0);g.lineWidth=6;g.strokeStyle=SK2;g.strokeRect(-w/2+20,-130,w-40,260);T('LANDRU',4,76,206,'Elite',SK2,'center',8)});
 const f=t-34.68;if(f>=0&&f<.5){g.fillStyle=`rgba(255,255,255,${Math.exp(-f*11)})`;g.fillRect(0,0,W,H)}}
// ---------- 11 : le carnet
const NAMES=['Cuchet','Cuchet fils','Laborde-Line','Guillin','Héon','Collomb','Babelay','Buisson','Jaume','Pascal','Marchadier'];
function s11(t){const z=K(t,[[35.75,1.0],[37.4,1.03,Li],[38.1,1.05,S],[41.05,1.08,Li]]);zoom(z,540,820,()=>{fillAll(grad(0,0,1080,1700,[[0,'#2c2c30'],[1,'#101013']]));for(let i=0;i<9;i++)line([[-60,120+i*230],[1140,90+i*230]],4,'rgba(5,5,6,.6)');
  const o=seg(t,35.95,36.65,Q);at(lerp(330,540,o),720,1.09,-.012,()=>{sh(24);g.fillStyle='#050506';g.fillRect(0,-450,452,900);sh(0);g.fillStyle='#dedbd3';g.fillRect(0,-430,432,860);
   clip(()=>g.rect(0,-430,432,860),()=>{for(let i=0;i<15;i++)line([[16,-330+i*52],[420,-330+i*52]],2,'rgba(8,8,10,.2)');T('Dépenses',216,-352,56,'Elite',NIGHT);const wr=(s,Y,a,b)=>{const k=seg(t,a,a+.4,Li);if(k>0)clip(()=>g.rect(0,Y-60,24+400*k,90),()=>{if(b){g.fillStyle=NIGHT;g.fillRect(16,Y-46,tw(s,46,'Elite')+24,66)}T(s,28,Y,46,'Elite',b?SK2:NIGHT,'left')})};wr('1 aller-retour',-236,38.5);wr('1 aller simple',-144,38.95,1);wr('1 aller-retour',-20,39.25);wr('1 aller simple',72,39.5,1);wr('1 aller-retour',196,39.75);wr('1 aller simple',288,40.0,1)});
   g.fillStyle=grad(0,0,70,0,[[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,-430,70,860);const c=Math.cos(Math.PI*o);g.save();g.scale(Math.max(.002,Math.abs(c))*(c>0?1:-1),1);
   if(c>0){sh(14);g.fillStyle='#050506';g.fillRect(0,-450,452,900);sh(0);g.lineWidth=5;g.strokeStyle='#77756f';g.strokeRect(24,-426,404,852);g.fillStyle='#dedbd3';g.fillRect(96,-250,260,120);T('CARNET',226,-172,56,'Elite',NIGHT)}
   else{g.fillStyle='#050506';g.fillRect(0,-450,452,900);g.fillStyle='#d3d0c8';g.fillRect(0,-430,432,860);g.save();g.scale(-1,1);for(let i=0;i<15;i++)line([[-420,-330+i*52],[-16,-330+i*52]],2,'rgba(8,8,10,.2)');NAMES.forEach((s,i)=>{const k=seg(t,37.75+i*.085,38.0+i*.085,Li);if(k>0)clip(()=>g.rect(-416,-390+i*71,400*k,80),()=>T(s,-398,-338+i*71,50,'Elite',NIGHT,'left'))});g.fillStyle=grad(0,0,-70,0,[[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]);g.fillRect(-70,-430,70,860);g.restore()}g.restore()});
  g.save();g.globalCompositeOperation='multiply';for(let i=0;i<20;i++){g.fillStyle='rgba(20,20,26,.42)';poly([[-50,150+i*122],[1130,-20+i*122],[1130,18+i*122],[-50,188+i*122]]);g.fill()}g.restore();
  for(const[x,r,a,ty]of[[318,-.09,39.62,'ar'],[752,.07,39.92,'s']]){const k=seg(t,a,a+.35,E.out);if(k>0)at(x,1290+(1-k)*900,.46,r+(1-k)*.5,()=>ticket(ty,{sh:16}))}})}
// ---------- 12 : onze silhouettes
function s12(t){zoom(1+.05*seg(t,41.05,43.85,Li),540,1000,()=>{fillAll(grad(0,0,0,1100,[[0,'#08080a'],[1,'#2c2c30']]));floor(1000,540,.55);
  const F=[];for(let i=0;i<6;i++)F.push([140+i*160,1130,.62]);for(let i=0;i<5;i++)F.push([140+i*200,1400,.8]);
  F.forEach(([x,y,s],i)=>{const a=41.0+i*.055,k=seg(t,a,a+.12,Li);if(k<=0)return;const f=seg(t,42.3+rnd(i)*.5,42.95+rnd(i)*.5,S);g.globalAlpha=k*.34;poly([[x-14*s,-60],[x+14*s,-60],[x+124*s,y],[x-124*s,y]],grad(0,0,0,y,[[0,'rgba(243,241,236,.1)'],[1,'rgba(243,241,236,.55)']]));g.globalAlpha=k*.8;ell(x,y,126*s,24*s,'#f3f1ec');g.globalAlpha=k*(1-f);if(f<1){const yy=y-f*26;at(x,yy,s,0,()=>i===8?man(0,{walk:0,young:1,c:'#77756f'}):woman(0,{walk:0,c:['#8f8d89','#cfcdc8','#5b5a5c'][i%3],face:i%2?1:-1}))}g.globalAlpha=1})});plate('10 FEMMES, 1 JEUNE HOMME',540,350,50,-.015,seg(t,41.6,41.85,Li))}
function s12b(t){const u=seg(t,43.85,45.1,Li);fillAll('#050506');const y=690,op=1-seg(t,44.75,45.05,E.in);clip(()=>{for(const[d,h]of[[-150,30],[-74,120],[86,34],[160,22]]){const hh=h*op;poly([[-50,y+d+60],[1130,y+d-60],[1130,y+d-60+hh],[-50,y+d+60+hh]])}g.beginPath();for(const[d,h]of[[-160,30],[-88,136],[92,34],[168,22]]){const hh=h*op;g.moveTo(-50,y+d+60);g.lineTo(1130,y+d-60);g.lineTo(1130,y+d-60+hh);g.lineTo(-50,y+d+60+hh);g.closePath()}},()=>{fillAll('#8f8d89');at(540,820,4+u*.2,0,mugFront)})}
// ---------- 13 : 1922
function s13(t){const u=t-45.1;zoom(1+u*.03,600,1000,()=>{fillAll(grad(0,0,0,1400,[[0,'#232327'],[.6,'#a9a69f'],[1,'#dedbd3']]));g.fillStyle='#4f4e50';g.fillRect(-100,640,760,760);g.fillStyle='#232327';g.fillRect(-100,612,790,44);for(let r=0;r<10;r++)line([[-100,720+r*70],[660,720+r*70]],3,'rgba(8,8,10,.35)');path('M180 1400L180 1010C180 850 460 850 460 1010L460 1400Z','#08080a');for(let i=0;i<5;i++)line([[210+i*55,900],[210+i*55,1400]],7,'#3a3a3e');for(const x of[20,540]){g.fillStyle='#08080a';g.fillRect(x,780,76,120);for(let i=1;i<3;i++)line([[x+i*25,780],[x+i*25,900]],5,'#77756f')}
  const G=(b)=>{for(const x of[-78,78])line([[x,0],[x,-820]],30,NIGHT,'butt');line([[-112,-820],[112,-820]],38,NIGHT,'butt');line([[-190,-6],[190,-6]],34,NIGHT,'butt');line([[-78,-120],[-170,-10]],16,NIGHT);line([[78,-120],[170,-10]],16,NIGHT);path(`M-62 ${-790+b}L62 ${-790+b}L62 ${-730+b}L-62 ${-670+b}Z`,NIGHT);if(b<500)line([[-52,-684+b],[56,-738+b]],6,'#f3f1ec')};
  floor(1400,560,.6);const b=t>47.42?E.in(clamp((t-47.42)/.14))*620:0;shadow(()=>{g.save();g.translate(790,1410);g.transform(1,0,-.62,1.12,0,0);G(b);g.restore()},.5);at(800,1420,1.12,0,()=>G(b));
  for(let i=0;i<4;i++)shadow(()=>at(90+i*128,1450+i%2*14,.62,0,()=>man(0,{walk:0})),.97);
  g.globalAlpha=.5;for(let i=0;i<3;i++){const X=((t*30+i*520)%1700)-300;g.fillStyle=grad(0,1310,0,1470,[[0,'rgba(243,241,236,0)'],[.5,'rgba(243,241,236,.7)'],[1,'rgba(243,241,236,0)']]);ell(X,1390,430,76);g.fill()}g.globalAlpha=1});plate('25 FÉVRIER 1922',500,300,78,-.02,seg(t,45.2,45.5,Li));if(t>47.54)fillAll('#050506')}
// ---------- 14 : cette fois
function s14(t){const b=seg(t,50.0,50.8,S);if(b>0)s1(0,{solo:1,noTicket:1,light:b,hand:seg(t,50.35,50.95,E.out)});
 if(b<1){g.globalAlpha=1-b;fillAll('#050506');const k=seg(t,47.95,48.35,E.out);floor(1240,540,.5*k);g.globalAlpha=(1-b)*k*.3;poly([[500,-60],[580,-60],[980,1440],[100,1440]],'#cfcdc8');g.globalAlpha=(1-b)*k*.6;ell(540,1440,440,80,'#cfcdc8');g.globalAlpha=1}
 if(t>48.35){const k=seg(t,48.35,48.82,Li),e=E.out(k),f=seg(t,50.1,50.9,Q),fl=Math.cos(Math.PI*f),m=f;const y=lerp(lerp(-400,800,e),A1.y,m),s=lerp(lerp(.5,1.04,e)+.03*seg(t,48.8,50.1,Li),A1.s,m),r=lerp(.06+(1-e)*-1.6,A1.r,m);at(lerp(540,A1.x,m),y,[s*Math.max(.012,Math.abs(fl)),s],r,()=>ticket(fl>0?'s':'ar',{sh:lerp(26,16,m),dest:'VERSAILLES, 1922'}));if(b>0){const h=seg(t,50.35,50.95,E.out);at(84-(1-h)*700,A1.y+66,.98,-.06,()=>hold(1,PAPER,0))}}}
// ---------- sous-titres, transitions, pellicule
function captions(t){for(const c of CAPS){if(t<c.a||t>=c.b)continue;const px=76,sp=22,ln=[[]];let w=0;for(const q of c.ws){q.W=tw(q.w,px,'Elite');if(w+q.W>780&&ln[ln.length-1].length){ln.push([]);w=0}ln[ln.length-1].push(q);w+=q.W+sp}
  ln.forEach((l,j)=>{const L=l.reduce((a,q)=>a+q.W+sp,-sp),y=1570+(j-(ln.length-1)/2)*106,k=clamp((t-l[0].t+.05)/.12);if(k<=0)return;at(540,y,1,0,()=>{g.globalAlpha=k;g.fillStyle='#050506';const e=E.out(k);g.fillRect(-L/2*e-32,-50,L*e+64,98);let x=-L/2;for(const q of l){const a=clamp((t-q.t+.04)/.1);if(a>0){g.globalAlpha=a;T(q.w,x,24,px,'Elite',q.k?YEL:SK2,'left')}x+=q.W+sp}g.globalAlpha=1})})}}
const BL=[4.95,9.45,16.7,24.85,35.75,41.05,45.1];
function slats(t){for(const a of BL){const k=t<a?seg(t,a-.17,a,E.in):1-seg(t,a,a+.24,S);if(t>a-.17&&t<a+.24&&k>0){g.fillStyle='#050506';for(let i=0;i<17;i++)g.fillRect(0,i*120+(60-60*k),W,120*k+1)}}}
const SHAKE=[[14.8,13],[34.7,15],[48.8,8]];
function film(t){const n=Math.floor(t*12)%612,v=g.createRadialGradient(540,860,480,540,940,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.82)');g.fillStyle=v;g.fillRect(0,0,W,H);for(let i=0;i<7;i++){g.fillStyle=`rgba(255,255,255,${.04+rnd(i+n*.37)*.1})`;g.fillRect(rnd(i*3.1+Math.floor(n/3))*W,rnd(i+n)*500,1.5,400+rnd(i+9+n)*1300)}g.fillStyle=`rgba(255,255,255,${.022*rnd(n+.5)})`;g.fillRect(0,0,W,H);g.save();g.scale(1.5,1.5);const a=rnd(n)*480,b=rnd(n+.3)*480;g.translate(-a,-b);g.fillStyle=grain;for(let i=0;i<2;i++)g.fillRect(a,b,W/1.5,H/1.5);g.restore()}
const SC=[[0,s1],[4.95,s2],[7.3,s3],[9.45,s4],[13.4,s5],[16.7,s6],[18.25,s7],[24.85,s8],[29.7,s9],[33.4,s10],[35.75,s11],[41.05,s12],[43.85,s12b],[45.1,s13],[47.6,s14]];
const filmTime=t=>{for(let i=1;i<TM.length;i++)if(t<=TM[i][0]||i===TM.length-1){const a=TM[i-1],b=TM[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])}};
function frame(real){const t=filmTime(real);g.setTransform(1,0,0,1,0,0);sh(0);g.globalAlpha=1;g.fillStyle='#050506';g.fillRect(0,0,W,H);let sx=0,sy=0;for(const[a,p]of SHAKE)if(t>=a&&t<a+.4){const d=Math.exp(-(t-a)*12)*p;sx+=Math.sin((t-a)*95)*d;sy+=Math.cos((t-a)*80)*d}
 g.save();g.translate(sx,sy);let f=s1;for(const[a,q]of SC)if(t>=a)f=q;f(t);g.restore();g.globalAlpha=1;sh(0);slats(t);film(real);captions(real)}
