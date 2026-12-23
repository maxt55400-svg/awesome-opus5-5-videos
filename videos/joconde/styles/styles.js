// Une même scène, six directions artistiques. Réutilise lib.js et figures.js en changeant palette et façon de peindre.
const FONTS=['Elite','Elsie','Mono','Bangers','Fell','OldS','Lime'];
async function kit(pal,paint,ln){
 let src=(await(await fetch('../lib.js')).text())+'\n'+(await(await fetch('../figures.js')).text());
 src=src.replace(/const PAPER=.*?;/,`const PAPER='${pal.paper}',NIGHT='${pal.ink}',RED='${pal.acc}',YEL='${pal.yel}';`)
  .replace("cv=document.getElementById('c')","cv=CV").replace("{alpha:false}","{alpha:true}").replace("const SKIN='#fff3da'",`const SKIN='${pal.skin}'`)
  .replace(/'#fff8e8'/g,`'${pal.white||pal.skin}'`).replace(/'#d9cfb9'/g,`'${pal.paper2||pal.paper}'`).replace(/rgba\(18,20,28,\.38\)/,pal.shadow||'rgba(18,20,28,.38)')
  .replace("if(c){g.fillStyle=c;g.fill()}}\n// rectangle","if(c)PAINT(null,c)}\n// rectangle").replace("0,TAU);if(c){g.fillStyle=c;g.fill()}}","0,TAU);if(c)PAINT(null,c)}")
  .replace("if(c){g.fillStyle=c;g.fill(p)}return p","if(c)PAINT(p,c);return p").replace("function line(p,w,c,cap='round'){","function line(p,w,c,cap='round'){if(!FLAT.on&&LINE&&LINE(p,w,c,cap))return;");
 const make=CV=>new Function('CV','P0','L0','FLAT',src+`
  function PAINT(p,c){if(FLAT.on||!P0){g.fillStyle=c;p?g.fill(p):g.fill()}else P0(g,p,c,PAT)}
  function LINE(p,w,c,cap){return L0?L0(g,p,w,c,cap):false}
  init();return{g,at,sh,cut,ell,line,path,poly,thief,yellow,mona,rnd,lerp,PAT,TAU,FLAT,grain,cv}`)(CV,paint,ln,{on:false});
 return make;
}
const C=document.getElementById('c'),W=1080,H=1920;
const off=()=>{const c=document.createElement('canvas');c.width=W;c.height=2070;return c};
const poly2=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
const stroke=(g,p,w,c)=>{poly2(g,p);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.stroke()};
const T=(g,s,x,y,px,f,c,al='center',ls=0,w='')=>{g.font=w+px+'px '+f;g.textAlign=al;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillStyle=c;g.fillText(s,x,y);g.letterSpacing='0px'};
const width=(g,s,px,f,ls=0,w='')=>{g.font=w+px+'px '+f;g.letterSpacing=ls+'px';const r=g.measureText(s).width;g.letterSpacing='0px';return r};
// voleur avec le tableau sous le bras
function crook(k,x,y,s,t=3.12,o={}){k.at(x,y,s,0,()=>k.thief(t,{walk:1,phase:t,lean:.09,look:-1,front:()=>{const kk=o.k2||k;kk.FLAT.on=true;kk.yellow({x:118,y:-478,w:222,h:312,r:.12,art:1,look:-1,shadow:o.sh??9});if(o.edge){k.g.save();k.g.translate(118,-478);k.g.rotate(.12);k.g.lineWidth=o.edge[0];k.g.strokeStyle=o.edge[1];k.g.lineJoin='round';k.g.strokeRect(-111,-156,222,312);k.g.restore()}kk.FLAT.on=false}}))}
const STY={
noir:{n:1,name:'FILM NOIR',pal:{paper:'#cfcdc8',paper2:'#8f8d89',ink:'#08080a',acc:'#77756f',yel:'#FFC21A',skin:'#f3f1ec',shadow:'rgba(0,0,0,.55)'},sw:['#08080a','#4a494a','#cfcdc8','#f3f1ec','#FFC21A'],
 async draw(){const k=(await kit(this.pal))(C),g=k.g;
  const gr=g.createLinearGradient(0,0,1080,1300);gr.addColorStop(0,'#1a1a1d');gr.addColorStop(.55,'#4d4c4e');gr.addColorStop(1,'#232326');g.fillStyle=gr;g.fillRect(0,0,W,H);
  // lumière de persiennes
  g.save();poly2(g,[[250,330],[1010,150],[1010,1190],[250,1290]]);g.clip();for(let i=0;i<17;i++){const y=130+i*76;g.fillStyle=`rgba(238,236,230,${.62-.012*i})`;poly2(g,[[250,y+180],[1010,y],[1010,y+44],[250,y+224]]);g.fill()}g.fillStyle='#29292c';poly2(g,[[618,100],[646,100],[646,1400],[618,1400]]);g.fill();g.restore();
  // ombre géante
  const o=off(),q=(await kit(this.pal))(o);crook(q,0,0,1,3.12);q.g.clearRect(0,0,1,1);const o2=off(),q2=(await kit(this.pal))(o2);crook(q2,760,1500,1.32,3.12,{sh:0});q2.g.globalCompositeOperation='source-in';q2.g.fillStyle='#000';q2.g.fillRect(0,0,W,2070);g.globalAlpha=.8;g.filter='blur(5px)';g.drawImage(o2,0,0);g.filter='none';g.globalAlpha=1;
  // damier
  g.save();g.beginPath();g.rect(0,1340,W,580);g.clip();g.fillStyle='#0c0c0e';g.fillRect(0,1340,W,580);const Y=[1340,1378,1430,1502,1604,1748,1950];for(let r=0;r<6;r++)for(let c=-14;c<14;c++)if((r+c)&1){const f=y=>1+(y-1340)*.0052;g.fillStyle=`rgba(207,205,200,${.42+.07*r})`;poly2(g,[[470+c*96*f(Y[r]),Y[r]],[470+(c+1)*96*f(Y[r]),Y[r]],[470+(c+1)*96*f(Y[r+1]),Y[r+1]],[470+c*96*f(Y[r+1]),Y[r+1]]]);g.fill()}g.restore();g.fillStyle='#050506';g.fillRect(0,1322,W,20);
  g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(430,1530,260,34,0,0,7);g.fill();
  crook(k,420,1530,1.12);
  k.at(500,330,1,-.02,()=>{g.fillStyle='#050506';g.fillRect(-370,-84,740,168);g.strokeStyle='#f3f1ec';g.lineWidth=4;g.strokeRect(-354,-68,708,136);T(g,'21 AOÛT 1911',0,30,88,'Elite','#f3f1ec','center',2)});
  const v=g.createRadialGradient(540,900,500,540,960,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=v;g.fillRect(0,0,W,H);
  for(let i=0;i<26;i++){g.fillStyle=`rgba(255,255,255,${.05+k.rnd(i)*.12})`;g.fillRect(k.rnd(i+40)*W,k.rnd(i+80)*H*.6,1.5,200+k.rnd(i+9)*1200)}
  for(let i=0;i<3;i++){g.fillStyle=k.grain;g.setTransform(1.6,0,0,1.6,i*37,i*91);g.fillRect(-100,-100,W,H/1.4);g.setTransform(1,0,0,1,0,0)}
  const cap=['Il emporte','la Joconde.'];cap.forEach((s,i)=>{const w=width(g,s,68,'Elite')+56;g.fillStyle='#050506';g.fillRect(520-w/2,1610+i*96,w,88);T(g,s,520,1676+i*96,68,'Elite',i?'#FFC21A':'#f3f1ec')});
 }},
affiche:{n:2,name:'AFFICHE 1900',pal:{paper:'#f4e4bf',paper2:'#dcc896',ink:'#2a1c14',acc:'#cf5130',yel:'#F8C33C',skin:'#fbe9cd',shadow:'rgba(42,28,20,.0)'},sw:['#2a1c14','#2f6159','#8fa876','#cf5130','#f4e4bf','#F8C33C'],
 async draw(){const O='#2a1c14';const k=(await kit(this.pal,(g,p,c)=>{g.fillStyle=c;p?g.fill(p):g.fill();g.lineWidth=7;g.lineJoin='round';g.strokeStyle=O;p?g.stroke(p):g.stroke()},(g,p,w,c,cap)=>{if(w<20||c===O)return false;stroke(g,p,w+12,O);stroke(g,p,w,c);return true}))(C),g=k.g,G='#2f6159',L='#8fa876',A='#cf5130',P='#f4e4bf';
  g.fillStyle=P;g.fillRect(0,0,W,H);g.fillStyle=G;g.beginPath();g.roundRect(44,44,992,1832,60);g.fill();g.lineWidth=8;g.strokeStyle=O;g.stroke();
  // rosace
  const cx=540,cy=900;g.save();g.beginPath();g.roundRect(48,48,984,1824,56);g.clip();
  for(let i=0;i<22;i++){k.at(cx,cy,1,i*Math.PI/11,()=>{g.beginPath();g.moveTo(-44,-470);g.bezierCurveTo(-120,-640,-60,-760,0,-800);g.bezierCurveTo(60,-760,120,-640,44,-470);g.closePath();g.fillStyle=i&1?L:'#5e8a6c';g.fill();g.lineWidth=5;g.strokeStyle=O;g.stroke();g.beginPath();g.moveTo(0,-480);g.lineTo(0,-720);g.lineWidth=4;g.stroke()})}
  k.FLAT.on=true;k.ell(cx,cy,496,496,O);k.ell(cx,cy,486,486,P);k.ell(cx,cy,446,446,O);k.ell(cx,cy,440,440,'#e58a55');k.FLAT.on=false;for(let i=0;i<40;i++){const a=i*Math.PI/20;g.beginPath();g.arc(cx+Math.cos(a)*466,cy+Math.sin(a)*466,9,0,7);g.fillStyle=A;g.fill()}
  g.save();g.beginPath();g.arc(cx,cy,438,0,7);g.clip();g.fillStyle='#eda56c';for(let i=0;i<7;i++){g.beginPath();g.moveTo(80,620+i*110);g.bezierCurveTo(330,520+i*110,520,760+i*110,1000,590+i*110);g.lineTo(1000,625+i*110);g.bezierCurveTo(520,800+i*110,330,560+i*110,80,650+i*110);g.fill()}g.restore();
  // sol et tiges en coup de fouet
  g.beginPath();g.moveTo(0,1440);g.bezierCurveTo(300,1380,760,1390,1080,1450);g.lineTo(1080,1920);g.lineTo(0,1920);g.fillStyle=A;g.fill();g.lineWidth=8;g.strokeStyle=O;g.stroke();
  for(const s of[-1,1])k.at(540,0,[s,1],0,()=>{for(const[w,c]of[[20,O],[9,L]]){g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.beginPath();g.moveTo(462,1820);g.bezierCurveTo(500,1300,380,1180,456,820);g.bezierCurveTo(490,640,400,560,452,470);g.bezierCurveTo(480,420,430,390,418,430);g.stroke();g.beginPath();g.moveTo(450,1200);g.bezierCurveTo(360,1120,400,1040,440,1070);g.stroke()}
    for(const[x,y,r]of[[424,440,.2],[404,1086,-.5],[456,830,.5]])k.at(x,y,1,r,()=>{for(let i=0;i<5;i++)k.at(0,0,1,(i-2)*.5,()=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-34,-40,-22,-88,0,-96);g.bezierCurveTo(22,-88,34,-40,0,0);g.fillStyle=i%2?P:A;g.fill();g.lineWidth=5;g.strokeStyle=O;g.stroke()});g.beginPath();g.arc(0,0,14,0,7);g.fillStyle=O;g.fill()})});
  g.restore();
  crook(k,470,1500,1.12,3.12,{sh:0,edge:[8,O]});
  // cartouche
  g.beginPath();g.moveTo(140,250);g.bezierCurveTo(260,170,820,170,940,250);g.bezierCurveTo(985,300,985,370,940,410);g.bezierCurveTo(800,372,280,372,140,410);g.bezierCurveTo(95,370,95,300,140,250);g.fillStyle=P;g.fill();g.lineWidth=9;g.strokeStyle=O;g.stroke();g.lineWidth=3;g.strokeStyle=A;g.save();g.translate(540,310);g.scale(.955,.86);g.translate(-540,-310);g.stroke();g.restore();T(g,'21 Août 1911',540,340,112,'Elsie',A);g.lineWidth=3;g.strokeStyle=O;g.strokeText('21 Août 1911',540,340);
  g.beginPath();g.roundRect(150,1590,780,170,85);g.fillStyle=P;g.fill();g.lineWidth=9;g.strokeStyle=O;g.stroke();T(g,'Le vol de la Joconde',540,1698,74,'Elsie',O);
  g.fillStyle=k.grain;for(let i=0;i<2;i++)g.fillRect(0,0,W,H)}},
plan:{n:3,name:'PLAN DU CASSE',pal:{paper:'#0f3d91',paper2:'#0f3d91',ink:'#0f3d91',acc:'#ff7a59',yel:'#FFC928',skin:'#0f3d91',shadow:'rgba(0,0,0,0)'},sw:['#0b2f73','#0f3d91','#dfeaff','#ff7a59','#FFC928'],
 async draw(){const Wt='#eaf1ff',B='#0f3d91';const k=(await kit(this.pal,(g,p,c)=>{if(typeof c!=='string')return;g.fillStyle=c==='#ff7a59'?c:B;p?g.fill(p):g.fill();g.lineWidth=5;g.lineJoin='round';g.strokeStyle=Wt;p?g.stroke(p):g.stroke()},(g,p,w,c)=>{if(w<20){stroke(g,p,Math.min(w,5),Wt)}else{stroke(g,p,w+9,Wt);stroke(g,p,w-1,B)}return true}))(C),g=k.g;
  g.fillStyle=B;g.fillRect(0,0,W,H);for(let i=0;i<=54;i++){g.fillStyle=i%5?'rgba(234,241,255,.07)':'rgba(234,241,255,.18)';g.fillRect(i*20*1.0,0,i%5?1.5:2,H)}for(let i=0;i<=96;i++){g.fillStyle=i%5?'rgba(234,241,255,.07)':'rgba(234,241,255,.18)';g.fillRect(0,i*20,W,i%5?1.5:2)}
  g.strokeStyle=Wt;g.lineWidth=5;g.strokeRect(40,40,1000,1840);g.lineWidth=2;g.strokeRect(54,54,972,1812);
  // plan de salles
  const wl=(p)=>{stroke(g,p,14,Wt);stroke(g,p,7,B)};
  wl([[130,470],[130,880],[330,880]]);wl([[420,880],[560,880],[560,730]]);wl([[560,640],[560,470],[130,470]]);wl([[560,880],[560,1010]]);wl([[560,470],[940,470],[940,760]]);wl([[940,850],[940,1010]]);
  g.setLineDash([4,18]);stroke(g,[[250,560],[250,700],[480,700],[660,690],[720,810],[985,806]],9,'#ff7a59');g.setLineDash([]);stroke(g,[[958,782],[988,806],[958,830]],9,'#ff7a59');
  g.fillStyle='#FFC928';g.fillRect(222,500,56,40);T(g,'1',250,533,34,'Mono',B);
  crook(k,470,1560,1.04,3.12,{sh:0,edge:[5,Wt],k2:(await kit({...this.pal,paper:Wt,skin:Wt}))(C)});
  // cotes
  k.at(470+160*1.04,1560-468*1.04,1,.21,()=>{const ar=(x,y,a)=>stroke(g,[[x+Math.cos(a+.45)*20,y+Math.sin(a+.45)*20],[x,y],[x+Math.cos(a-.45)*20,y+Math.sin(a-.45)*20]],3.5,Wt);
   stroke(g,[[158,-162],[158,162]],3.5,Wt);ar(158,-162,Math.PI/2);ar(158,162,-Math.PI/2);for(const y of[-162,162])stroke(g,[[124,y],[172,y]],2,Wt);T(g,'77 cm',180,12,36,'Mono',Wt,'left');
   stroke(g,[[-20,-196],[115,-196]],3.5,Wt);ar(115,-196,Math.PI);ar(-20,-196,0);stroke(g,[[115,-172],[115,-210]],2,Wt);T(g,'53 cm',134,-186,36,'Mono',Wt,'left')});
  stroke(g,[[400,1190],[300,1110],[96,1110]],3.5,Wt);g.beginPath();g.arc(400,1190,9,0,7);g.fillStyle='#ff7a59';g.fill();T(g,'FIG. 2',96,1050,40,'Mono',Wt,'left');T(g,'LE VOLEUR',96,1092,32,'Mono','#ff7a59','left');
  stroke(g,[[60,1586],[1020,1586]],4,Wt);for(let i=0;i<32;i++)stroke(g,[[70+i*30,1590],[52+i*30,1612]],2,Wt);
  g.fillStyle=B;g.fillRect(100,226,850,150);g.lineWidth=5;g.strokeStyle=Wt;g.strokeRect(100,226,850,150);T(g,'21 AOÛT 1911',525,330,94,'Mono',Wt,'center',-2);T(g,'FIG. 1  LE LOUVRE',140,440,32,'Mono','#ff7a59','left');
  g.fillStyle=Wt;g.fillRect(110,1660,820,110);T(g,'IL EMPORTE LA JOCONDE',520,1734,56,'Mono',B,'center',-2);
  g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
bd:{n:4,name:'BD POP',pal:{paper:'#ffffff',paper2:'#cfe9f5',ink:'#111114',acc:'#ff2d4a',yel:'#FFD60A',skin:'#ffe2c4',white:'#ffffff',shadow:'rgba(0,0,0,0)'},sw:['#111114','#12b5ea','#ff2d4a','#8b5cf6','#ffffff','#FFD60A'],
 async draw(){const O='#111114';const k=(await kit(this.pal,(g,p,c)=>{g.fillStyle=c;p?g.fill(p):g.fill();g.lineWidth=9;g.lineJoin='round';g.strokeStyle=O;p?g.stroke(p):g.stroke()},(g,p,w,c)=>{if(w<20||c===O)return false;stroke(g,p,w+16,O);stroke(g,p,w,c);return true}))(C),g=k.g;
  const ben=(x,y,w,h,c,st,f)=>{g.fillStyle=c;for(let j=0;j*st<h;j++)for(let i=0;i*st<w;i++){const r=f(i*st/w,j*st/h)*st*.62;if(r>.6){g.beginPath();g.arc(x+i*st+(j&1?st/2:0),y+j*st,r,0,7);g.fill()}}};
  const panel=(p,f)=>{g.save();poly2(g,p);g.closePath();g.clip();f();g.restore();poly2(g,p);g.closePath();g.lineWidth=14;g.lineJoin='miter';g.strokeStyle=O;g.stroke()};
  g.fillStyle='#fff';g.fillRect(0,0,W,H);
  // case 1 : le regard
  panel([[36,36],[1044,36],[1044,520],[36,640]],()=>{k.FLAT.on=true;g.fillStyle='#FFD60A';g.fillRect(0,0,W,700);k.at(560,640,2.75,.03,()=>k.mona(1.4));k.FLAT.on=false;ben(36,36,1010,620,'rgba(255,45,74,.9)',22,(x,y)=>Math.max(0,.62-x*1.3))});
  // case 2 : la fuite
  panel([[36,676],[1044,556],[1044,1884],[36,1884]],()=>{g.fillStyle='#12b5ea';g.fillRect(0,500,W,1500);ben(0,540,W,900,'#0a86c4',26,(x,y)=>.15+y*.55);
   g.fillStyle='#fff';for(let i=0;i<34;i++){const a=i*Math.PI/17+k.rnd(i)*.1,w=.018+k.rnd(i+5)*.03;poly2(g,[[520+Math.cos(a)*560,1080+Math.sin(a)*620],[520+Math.cos(a-w)*1700,1080+Math.sin(a-w)*1700],[520+Math.cos(a+w)*1700,1080+Math.sin(a+w)*1700]]);g.fill()}
   g.fillStyle='#8b5cf6';g.fillRect(0,1500,W,500);ben(0,1500,W,400,'#6d3fe0',26,(x,y)=>.2+y*.6);stroke(g,[[0,1500],[1080,1500]],12,O);
   k.FLAT.on=true;g.fillStyle=O;for(let i=0;i<4;i++)stroke(g,[[60,1010+i*130],[60+150-i*22,1010+i*130]],14,O);k.FLAT.on=false;
   k.ell(490,1640,230,26,O);crook(k,480,1640,1.2,3.12,{sh:0,edge:[10,O]})});
  // onomatopée
  k.at(838,1420,.88,.1,()=>{const p=[];for(let i=0;i<26;i++){const a=i*Math.PI/13,r=i&1?128:205+k.rnd(i)*40;p.push([Math.cos(a)*r*1.05,Math.sin(a)*r*.8])}poly2(g,p.map(([x,y])=>[x+12,y+14]));g.closePath();g.fillStyle=O;g.fill();poly2(g,p);g.closePath();g.fillStyle='#ff2d4a';g.fill();g.lineWidth=11;g.lineJoin='miter';g.strokeStyle=O;g.stroke();g.font='132px Bangers';g.textAlign='center';g.lineWidth=20;g.lineJoin='round';g.strokeText('HOP !',0,46);T(g,'HOP !',0,46,132,'Bangers','#fff')});
  const box=(s,x,y,px,r,c='#fff',tc=O)=>{const w=width(g,s,px,'Bangers',2)+60;k.at(x,y,1,r,()=>{g.fillStyle=O;g.fillRect(-w/2+12,-px*.66+12,w,px*1.32);g.fillStyle=c;g.fillRect(-w/2,-px*.66,w,px*1.32);g.lineWidth=9;g.lineJoin='miter';g.strokeStyle=O;g.strokeRect(-w/2,-px*.66,w,px*1.32);T(g,s,0,px*.35,px,'Bangers',tc,'center',2)})};
  box('21 AOÛT 1911',330,300,104,-.03);box('IL EMPORTE',400,1690,80,-.02);box('LA JOCONDE !',610,1788,84,.015,'#ff2d4a','#fff')}},
gravure:{n:5,name:'GRAVURE DE PRESSE',pal:{paper:'#ecdfc0',paper2:'#d3c3a0',ink:'#2a1f16',acc:'#9e2b20',yel:'#F2B829',skin:'#f3e8cd',shadow:'rgba(0,0,0,0)'},sw:['#2a1f16','#6b5a45','#d3c3a0','#ecdfc0','#9e2b20','#F2B829'],
 async draw(){const O='#2a1f16',P='#ecdfc0';const hat=(col,st,w,ang)=>{const c=document.createElement('canvas');c.width=c.height=st;const q=c.getContext('2d');q.strokeStyle=col;q.lineWidth=w;q.beginPath();for(const d of[-st,0,st]){q.moveTo(d,st);q.lineTo(d+st,0)}q.stroke();return q.createPattern(c,'repeat')};
  const hL=hat('rgba(42,31,22,.75)',11,1.7),hD=hat('rgba(236,223,192,.62)',10,2);
  const k=(await kit(this.pal,(g,p,c)=>{if(typeof c!=='string'){return}g.fillStyle=c;p?g.fill(p):g.fill();g.fillStyle=c===O?hD:hL;if(c!=='#9e2b20'){g.save();p?g.clip(p):g.clip();g.fillRect(-900,-1100,c===O?2000:870,2400);g.restore()}if(!p){g.lineWidth=4;g.strokeStyle=O;g.stroke()}else{g.lineWidth=4;g.lineJoin='round';g.strokeStyle=O;g.stroke(p)}},(g,p,w,c)=>{if(w<20)return false;stroke(g,p,w+7,O);stroke(g,p,w,c);stroke(g,p,w,c===O?hD:hL);return true}))(C),g=k.g;
  g.fillStyle=P;g.fillRect(0,0,W,H);
  // mur gravé : lignes dont l'épaisseur varie
  g.save();g.beginPath();g.rect(90,470,900,1130);g.clip();g.fillStyle=O;for(let y=474;y<1330;y+=9){g.beginPath();const th=x=>{const d=Math.hypot((x-600)/430,(y-900)/470);return Math.max(.7,Math.min(7,.6+d*3.4+(k.rnd(y)-.5)*.5))};for(let x=80;x<=1000;x+=20)g.lineTo(x,y-th(x)/2+Math.sin(x*.011+y*.02)*1.6);for(let x=1000;x>=80;x-=20)g.lineTo(x,y+th(x)/2+Math.sin(x*.011+y*.02)*1.6);g.fill()}
  // cadres au mur
  for(const[x,y,w,h]of[[130,560,190,250],[770,540,180,230]]){g.fillStyle=O;g.fillRect(x-10,y-10,w+20,h+20);g.fillStyle=P;g.fillRect(x,y,w,h);g.fillStyle=O;g.fillRect(x+20,y+20,w-40,h-40);g.fillStyle=hD;g.fillRect(x+20,y+20,w-40,h-40);g.fillStyle=P;g.beginPath();g.ellipse(x+w/2,y+h*.42,w*.15,h*.15,0,0,7);g.fill();g.beginPath();g.ellipse(x+w/2,y+h*.86,w*.29,h*.25,0,Math.PI,0);g.fill()}
  g.fillStyle=P;g.fillRect(90,1330,900,300);g.fillStyle=O;g.fillRect(90,1326,900,9);for(let i=-20;i<30;i++)stroke(g,[[540+i*50,1335],[540+i*150,1610]],2.2,O);for(const y of[1362,1402,1460,1540])g.fillRect(90,y,900,2.6);
  g.fillStyle=hL;g.beginPath();g.ellipse(330,1545,330,34,0,0,7);g.fill();g.fill();
  crook(k,500,1545,1.14,3.12,{sh:0,edge:[5,O]});g.restore();
  g.lineWidth=7;g.strokeStyle=O;g.strokeRect(90,470,900,1130);g.lineWidth=2.5;g.strokeRect(76,456,928,1158);g.lineWidth=9;g.strokeRect(40,40,1000,1840);g.lineWidth=3;g.strokeRect(56,56,968,1808);
  T(g,'La Joconde volée',540,250,122,'Fell',O);g.fillStyle=O;g.fillRect(90,290,900,7);g.fillRect(90,303,900,2.5);T(g,'21 AOÛT 1911',540,392,80,'OldS','#9e2b20','center',8);g.fillRect(90,424,900,2.5);
  T(g,'Il emporte la Joconde.',540,1722,82,'Fell',O);g.fillRect(340,1762,400,3);k.FLAT.on=true;k.at(540,1764,1,.785,()=>{g.fillStyle='#9e2b20';g.fillRect(-13,-13,26,26)});
  g.fillStyle=k.grain;for(let i=0;i<3;i++)g.fillRect(0,0,W,H);const v=g.createRadialGradient(540,960,600,540,960,1200);v.addColorStop(0,'rgba(120,80,30,0)');v.addColorStop(1,'rgba(120,80,30,.35)');g.fillStyle=v;g.fillRect(0,0,W,H)}},
deco:{n:6,name:'ART DÉCO ÉMERAUDE',pal:{paper:'#f5ead0',paper2:'#cdbf9b',ink:'#04211d',acc:'#e0684a',yel:'#FFC845',skin:'#fbf1dc',shadow:'rgba(0,0,0,.45)'},sw:['#04211d','#0b4a40','#13705f','#c99a3f','#f5ead0','#FFC845'],
 async draw(){const D='#04211d',Go='#c99a3f';const k=(await kit(this.pal,(g,p,c)=>{g.fillStyle=c;p?g.fill(p):g.fill();if(c===D){g.lineWidth=3.5;g.strokeStyle=Go;p?g.stroke(p):g.stroke()}},(g,p,w,c)=>{if(w<20||c!==D)return false;stroke(g,p,w+7,Go);stroke(g,p,w,c);return true}))(C),g=k.g;
  g.fillStyle='#0b4a40';g.fillRect(0,0,W,H);
  // rayons et arcs
  const cx=540,cy=1400;for(let i=0;i<26;i++){const a=Math.PI+i*Math.PI/26;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,1700,a,a+Math.PI/26);g.fillStyle=i&1?'#0b4a40':'#0f5a4d';g.fill();stroke(g,[[cx,cy],[cx+Math.cos(a)*1700,cy+Math.sin(a)*1700]],2.5,'rgba(201,154,63,.65)')}
  for(const[r,f]of[[860,'#0b4a40'],[800,'#13705f'],[740,'#0b4a40'],[690,'#17806d']]){g.beginPath();g.arc(cx,cy-60,r*.62,Math.PI,0);g.lineTo(cx+r*.62,cy+20);g.lineTo(cx-r*.62,cy+20);g.closePath();g.fillStyle=f;g.fill();g.lineWidth=5;g.strokeStyle=Go;g.stroke()}
  // écailles
  g.save();g.beginPath();g.arc(cx,cy-60,424,Math.PI,0);g.lineTo(cx+424,cy);g.lineTo(cx-424,cy);g.clip();for(let j=0;j<12;j++)for(let i=0;i<14;i++){const x=70+i*76+(j&1?38:0),y=900+j*44;for(const[r,c]of[[38,'#17806d'],[26,'#13705f'],[13,'#0f5a4d']]){g.beginPath();g.arc(x,y,r,Math.PI,0);g.fillStyle=c;g.fill();g.lineWidth=2;g.strokeStyle='rgba(201,154,63,.55)';g.stroke()}}g.restore();
  // sol en chevrons
  g.save();g.beginPath();g.rect(0,1400,W,520);g.clip();g.fillStyle=D;g.fillRect(0,1400,W,520);for(let j=0;j<9;j++)for(let i=-1;i<8;i++){const x=i*154,y=1380+j*76;stroke(g,[[x,y+60],[x+77,y],[x+154,y+60]],j&1?26:7,j&1?'#0b4a40':Go)}g.restore();g.fillStyle=Go;g.fillRect(0,1394,W,12);
  // colonnes
  for(const s of[0,1]){const x=s?984:0;g.fillStyle=D;g.fillRect(x,0,96,H);for(let i=0;i<4;i++){g.fillStyle=Go;g.fillRect(x+14+i*22,0,4,H)}}
  g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(500,1540,240,28,0,0,7);g.fill();
  crook(k,490,1540,1.12);
  const plate=(y,h,w)=>{const c=34;poly2(g,[[540-w/2+c,y],[540+w/2-c,y],[540+w/2-c,y+c*.6],[540+w/2,y+c*.6],[540+w/2,y+h-c*.6],[540+w/2-c,y+h-c*.6],[540+w/2-c,y+h],[540-w/2+c,y+h],[540-w/2+c,y+h-c*.6],[540-w/2,y+h-c*.6],[540-w/2,y+c*.6],[540-w/2+c,y+c*.6]]);g.closePath();g.fillStyle=D;g.fill();g.lineWidth=6;g.lineJoin='miter';g.strokeStyle=Go;g.stroke();g.lineWidth=2;g.save();g.translate(540,y+h/2);g.scale(1-28/w,1-28/h);g.translate(-540,-y-h/2);g.stroke();g.restore()};
  plate(236,190,820);T(g,'21 AOÛT 1911',540,366,102,'Lime','#f5ead0','center',2);
  plate(1620,150,840);T(g,'Il emporte la Joconde',540,1716,66,'Lime','#f5ead0','center',1);
  g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
};
async function drawStyle(id){await Promise.all(FONTS.map(f=>document.fonts.load('80px '+f,'É')).concat(document.fonts.load('800 80px InterX','É')));
 const s=STY[id],g=C.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,2070);await s.draw();
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.shadowColor='transparent';g.fillStyle='#fff';g.fillRect(0,1920,W,150);
 T(g,s.n+'. '+s.name,44,2010,42,'InterX','#111','left',0,'800 ');s.sw.forEach((c,i)=>{const x=1036-(s.sw.length-i)*70+36;g.beginPath();g.arc(x,1996,29,0,7);g.fillStyle=c;g.fill();g.lineWidth=2;g.strokeStyle='rgba(0,0,0,.25)';g.stroke()})}
