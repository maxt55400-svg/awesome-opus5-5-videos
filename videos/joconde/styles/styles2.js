// Deuxième série : styles 7 à 12
FONTS.push('Gotik','Press','Marker','Shrik','Archivo');
const outl=(O,w,lw)=>[(g,p,c)=>{g.fillStyle=c;p?g.fill(p):g.fill();g.lineWidth=w;g.lineJoin='round';g.strokeStyle=O;p?g.stroke(p):g.stroke()},(g,p,W2,c)=>{if(W2<20||c===O)return false;stroke(g,p,W2+(lw||w)*1.7,O);stroke(g,p,W2,c);return true}];
const shp=(g,d,c,w,o)=>{const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=o;g.lineJoin='round';g.lineCap='round';g.stroke(p)}};
const circ=(g,x,y,r,c,w,o)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(c){g.fillStyle=c;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=o;g.stroke()}};
Object.assign(STY,{
estampe:{n:7,name:'ESTAMPE JAPONAISE',pal:{paper:'#f3e8d2',paper2:'#d9ccb2',ink:'#1b2540',acc:'#cf3f2e',yel:'#F5BE3B',skin:'#fbf1df',shadow:'rgba(0,0,0,0)'},sw:['#1b2540','#2f5d8c','#9fc0c9','#cf3f2e','#f3e8d2','#F5BE3B'],
 async draw(){const O='#1b2540',k=(await kit(this.pal,...outl(O,5)))(C),g=k.g,P='#f3e8d2';
  const gr=g.createLinearGradient(0,0,0,1500);gr.addColorStop(0,'#24497a');gr.addColorStop(.2,'#5f93ad');gr.addColorStop(.42,'#d9dcc9');gr.addColorStop(1,P);g.fillStyle=gr;g.fillRect(0,0,W,H);
  circ(g,590,860,390,'#cf3f2e');
  // mont lointain
  shp(g,'M-20 1330C160 1200 250 1040 330 985L372 1000L410 978L452 1004C560 1110 700 1260 900 1330Z','#5f86a0',5,O);shp(g,'M330 985L372 1000L410 978L452 1004L500 1054L462 1042L440 1076L404 1034L372 1072L344 1036L300 1064L276 1040Z','#fff',4,O);
  // bandes de nuages
  const cloud=(x,y,w,c)=>{g.beginPath();g.roundRect(x,y,w,44,22);g.roundRect(x+w*.16,y-40,w*.6,44,22);g.roundRect(x+w*.3,y+40,w*.62,44,22);g.fillStyle=O;g.lineWidth=8;g.strokeStyle=O;g.stroke();g.fillStyle=c;g.fill()};cloud(-90,620,420,P);cloud(720,1130,460,P);cloud(760,560,420,P);
  // branche de pin
  g.lineCap='round';for(const[w,c]of[[34,O],[24,'#5b4636']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(1120,170);g.bezierCurveTo(960,240,880,190,760,270);g.stroke();g.lineWidth=w*.6;g.beginPath();g.moveTo(930,222);g.quadraticCurveTo(900,300,840,350);g.stroke()}
  for(const[x,y]of[[770,250],[860,180],[960,170],[1040,150],[830,330],[910,300]]){shp(g,`M${x-88} ${y+22}C${x-80} ${y-50} ${x+80} ${y-50} ${x+88} ${y+22}Z`,'#2f6b57',5,O);for(let i=-4;i<5;i++)stroke(g,[[x+i*3,y+18],[x+i*17,y-24+Math.abs(i)*5]],2.5,O)}
  // vagues
  const wave=(y,c,s,ph)=>{g.beginPath();g.moveTo(-60,1960);g.lineTo(-60,y);for(let x=-60;x<1200;x+=s)g.bezierCurveTo(x+s*.25,y-s*.62,x+s*.78,y-s*.5,x+s*.72+ph,y-s*.08),g.quadraticCurveTo(x+s*.84,y+s*.1,x+s,y);g.lineTo(1200,1960);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=6;g.strokeStyle=O;g.stroke();
   for(let x=-60;x<1200;x+=s){for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+s*.08+i*8,y+i*24);g.bezierCurveTo(x+s*.3,y-s*.4+i*26,x+s*.62,y-s*.34+i*24,x+s*.62,y-s*.02+i*16);g.lineWidth=3.5;g.strokeStyle=P;g.stroke()}for(let i=0;i<5;i++)circ(g,x+s*(.42+i*.075),y-s*(.47-Math.abs(i-1)*.045),13+(i%2)*5,'#fff',4,O)}};
  wave(1440,'#9fc0c9',270,0);
  // chemin
  shp(g,'M-20 1505C260 1470 760 1476 1100 1512L1100 1590C760 1556 260 1552 -20 1590Z','#c9b58c',6,O);
  crook(k,470,1530,1.13,3.12,{sh:0,edge:[6,O]});
  wave(1700,'#2f5d8c',330,0);wave(1850,'#24497a',300,0);
  // cartouches verticaux
  g.fillStyle='#cf3f2e';g.fillRect(96,226,190,356);g.lineWidth=6;g.strokeStyle=O;g.strokeRect(96,226,190,356);g.lineWidth=3;g.strokeStyle=P;g.strokeRect(110,240,162,328);T(g,'21',191,342,108,'Elsie',P);T(g,'Août',191,430,62,'Elsie',P);T(g,'1911',191,526,70,'Elsie',P);
  g.fillStyle=P;g.fillRect(130,1604,800,130);g.lineWidth=6;g.strokeStyle=O;g.strokeRect(130,1604,800,130);T(g,'Le vol de la Joconde',530,1692,74,'Elsie',O);
  // fibre du bois
  g.globalAlpha=.10;for(let y=0;y<H;y+=7){g.beginPath();for(let x=0;x<=W;x+=40)g.lineTo(x,y+Math.sin(x*.006+Math.sin(y*.013)*3)*9);g.lineWidth=1.6+k.rnd(y)*1.6;g.strokeStyle=y%14?'#1b2540':'#fff';g.stroke()}g.globalAlpha=1;g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
vitrail:{n:8,name:'VITRAIL',pal:{paper:'#dfe9f2',paper2:'#b9cbdc',ink:'#0c0b12',acc:'#d21f4b',yel:'#FFC62B',skin:'#fff0d6',shadow:'rgba(0,0,0,0)'},sw:['#0c0b12','#1c4fc4','#0f8f68','#c4163f','#7a34b8','#FFC62B'],
 async draw(){const O='#0c0b12';const base=outl(O,11,9);const k=(await kit(this.pal,(g,p,c)=>{base[0](g,p,c)},base[1]))(C),g=k.g,col=['#1c4fc4','#0f8f68','#c4163f','#7a34b8','#1489b8','#2438a0','#b3246e'];
  g.fillStyle=O;g.fillRect(0,0,W,H);
  const pane=(path,c,i)=>{g.save();const p=path;g.fillStyle=c;g.fill(p);g.clip(p);const x=k.rnd(i)*W,y=k.rnd(i+31)*H;g.globalAlpha=.5;for(let q=0;q<5;q++){g.beginPath();const a=k.rnd(i*7+q)*6.3;g.moveTo(540+Math.cos(a)*1400,900+Math.sin(a)*1400);g.lineTo(540+Math.cos(a+.05)*1400,900+Math.sin(a+.05)*1400);g.lineTo(540,900);g.fillStyle=q&1?'rgba(255,255,255,.22)':'rgba(0,0,0,.25)';g.fill()}g.globalAlpha=1;g.restore();g.lineWidth=13;g.lineJoin='round';g.strokeStyle=O;g.stroke(p)};
  // grande ogive
  const og=new Path2D('M60 1880L60 760C60 380 330 130 540 50C750 130 1020 380 1020 760L1020 1880Z');
  let n=0;for(let j=0;j<16;j++)for(let i=0;i<9;i++){const p=new Path2D(),x=i*135-60+(j&1?67:0),y=j*130-20;p.moveTo(x,y-86);p.lineTo(x+67,y);p.lineTo(x,y+86);p.lineTo(x-67,y);p.closePath();pane(p,['#1a2a6b','#23337d','#182457','#2a2f7a'][(i*3+j)%4],n++)}
  g.save();g.clip(og);g.fillStyle=O;g.fillRect(0,0,W,H);
  const cx=540,cy=930,Rr=[0,250,400,530,690,880,1120],N=[1,12,12,24,24,24,24];
  for(let r=1;r<6;r++)for(let i=0;i<N[r];i++){const a=i*2*Math.PI/N[r]+(r%2?.13:0),b=a+2*Math.PI/N[r],m=(a+b)/2,p=new Path2D();if(r===2||r===4){const f=new Path2D();f.arc(cx,cy,Rr[r],a,b);f.arc(cx,cy,Rr[r+1],b,a,true);f.closePath();pane(f,r===2?['#f07a3c','#2f6fd6'][i%2]:'#2438a0',n++)}p.arc(cx,cy,Rr[r],a,b);if(r===2||r===4){p.quadraticCurveTo(cx+Math.cos(m)*(Rr[r+1]+90),cy+Math.sin(m)*(Rr[r+1]+90),cx+Math.cos(a)*Rr[r],cy+Math.sin(a)*Rr[r])}else p.arc(cx,cy,Rr[r+1],b,a,true);p.closePath();pane(p,r===2?['#c4163f','#7a34b8'][i%2]:r===4?['#0f8f68','#1489b8','#b3246e'][i%3]:r===1?'#1489b8':r===3?['#1c4fc4','#2438a0'][i%2]:['#2438a0','#7a34b8','#1c4fc4'][i%3],n++)}
  const mid=new Path2D();mid.arc(cx,cy,405,0,7);pane(mid,'#5cc3dd',900);
  const l=g.createRadialGradient(cx-60,cy-160,40,cx,cy,1050);l.addColorStop(0,'rgba(255,250,225,.55)');l.addColorStop(.3,'rgba(255,250,225,.04)');l.addColorStop(1,'rgba(0,0,20,.5)');g.fillStyle=l;g.fillRect(0,0,W,H);
  // sol
  for(let i=0;i<8;i++){const p=new Path2D(),x=i*150-60;p.moveTo(540+(x-540)*.8,1450);p.lineTo(540+(x+150-540)*.8,1450);p.lineTo(540+(x+150-540)*1.3,1900);p.lineTo(540+(x-540)*1.3,1900);p.closePath();pane(p,i&1?'#7d1734':'#a81c40',50+i)}
  g.restore();g.lineWidth=26;g.strokeStyle=O;g.stroke(og);g.lineWidth=6;g.strokeStyle='#5b5a68';g.stroke(og);
  crook(k,470,1490,1.1,3.12,{sh:0,edge:[13,O]});
  g.save();g.globalCompositeOperation='soft-light';const v=g.createRadialGradient(480,700,80,540,960,1100);v.addColorStop(0,'rgba(255,255,255,.75)');v.addColorStop(.6,'rgba(255,255,255,0)');v.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H);g.restore();
  const band=(y,h,w,s,px,c)=>{const p=new Path2D();p.moveTo(540-w/2,y);p.lineTo(540+w/2,y);p.lineTo(540+w/2-34,y+h/2);p.lineTo(540+w/2,y+h);p.lineTo(540-w/2,y+h);p.lineTo(540-w/2+34,y+h/2);p.closePath();g.fillStyle='#f6ecd2';g.fill(p);g.lineWidth=15;g.lineJoin='round';g.strokeStyle=O;g.stroke(p);T(g,s,540,y+h/2+px*.31,px,'Gotik',c)};
  band(262,150,800,'21 Août 1911',124,'#a81c40');band(1610,140,860,'Il emporte la Joconde',90,O);g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
pixel:{n:9,name:'JEU VIDÉO 8-BIT',pal:{paper:'#f4f4f4',paper2:'#b8c4d8',ink:'#14142b',acc:'#e43b44',yel:'#FFCD29',skin:'#ffd3a8',white:'#f4f4f4',shadow:'rgba(20,20,43,.9)'},sw:['#14142b','#3a2a6b','#5d4bb5','#2ec4a6','#e43b44','#FFCD29'],
 async draw(){const o=off(),k=(await kit(this.pal,...outl('#14142b',8)))(o),g=k.g;
  g.fillStyle='#3a2a6b';g.fillRect(0,0,W,H);for(let j=0;j<24;j++)for(let i=-1;i<10;i++){const x=i*120+(j&1?60:0),y=j*60;g.fillStyle=k.rnd(i*9+j*31)>.82?'#5d4bb5':'#46358a';g.fillRect(x+6,y+6,108,48);g.fillStyle='#5d4bb5';g.fillRect(x+6,y+6,108,6)}
  // cadres
  for(const[x,y,w,h,c]of[[78,560,168,216,'#2ec4a6'],[852,540,180,240,'#e43b44']]){g.fillStyle='#14142b';g.fillRect(x,y,w,h);g.fillStyle='#b8c4d8';g.fillRect(x+12,y+12,w-24,h-24);g.fillStyle='#14142b';g.fillRect(x+24,y+24,w-48,h-48);g.fillStyle=c;g.fillRect(x+w/2-30,y+60,60,60);g.fillRect(x+w/2-48,y+132,96,h-156)}
  // sol
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){const x=i*120,y=1500+j*120;g.fillStyle='#14142b';g.fillRect(x,y,120,120);g.fillStyle=j?'#1a7a72':'#2ec4a6';g.fillRect(x+6,y+6,108,108);g.fillStyle=j?'#2ec4a6':'#a7f0d2';g.fillRect(x+6,y+6,108,12);g.fillRect(x+6,y+6,12,108);g.fillStyle='#14142b';g.fillRect(x+30,y+36,12,12);g.fillRect(x+84,y+84,12,12)}
  // poussière de course
  g.fillStyle='#f4f4f4';for(const[x,y,s]of[[230,1446,42],[180,1410,30],[132,1452,24],[276,1470,24]])g.fillRect(x,y,s,s);
  crook(k,510,1500,1.12,3.12,{sh:0,edge:[12,'#14142b']});
  // réduction + palette limitée
  const s=document.createElement('canvas');s.width=180;s.height=320;const q=s.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(o,0,0,W,H,0,0,180,320);const im=q.getImageData(0,0,180,320),P=['14142b','3a2a6b','46358a','5d4bb5','2ec4a6','1a7a72','a7f0d2','e43b44','8f1d3a','ffcd29','c98a12','f4f4f4','b8c4d8','ffd3a8','6b7394'].map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)));
  for(let i=0;i<im.data.length;i+=4){let b=1e9,c;for(const p of P){const d=(p[0]-im.data[i])**2+(p[1]-im.data[i+1])**2+(p[2]-im.data[i+2])**2;if(d<b){b=d;c=p}}[im.data[i],im.data[i+1],im.data[i+2]]=c}q.putImageData(im,0,0);
  const G=C.getContext('2d');G.setTransform(1,0,0,1,0,0);G.imageSmoothingEnabled=false;G.drawImage(s,0,0,W,H);G.imageSmoothingEnabled=true;
  const box=(x,y,w,h)=>{G.fillStyle='#14142b';G.fillRect(x,y,w,h);G.fillStyle='#f4f4f4';G.fillRect(x+12,y+12,w-24,6);G.fillRect(x+12,y+h-18,w-24,6);G.fillRect(x+12,y+12,6,h-24);G.fillRect(x+w-18,y+12,6,h-24)};
  box(96,234,858,168);T(G,'21 AOUT 1911',528,362,64,'Press','#f4f4f4');for(const[a,b]of[[16,8],[24,0],[32,0],[40,8]])G.fillRect(464+a,280+b,8,8);
  for(let h=0;h<3;h++){const M=['0110110','1111111','1111111','0111110','0011100','0001000'];M.forEach((r,j)=>[...r].forEach((b,i)=>{if(b==='1'){G.fillStyle=h<3?'#e43b44':'#46358a';G.fillRect(102+h*102+i*12,444+j*12,12,12)}}))}T(G,'NIVEAU 1',948,498,48,'Press','#f4f4f4','right');
  box(66,1584,948,216);T(G,'IL EMPORTE',540,1680,64,'Press','#f4f4f4');T(G,'LA JOCONDE !',540,1766,64,'Press','#FFCD29');
  G.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<H;y+=6)G.fillRect(0,y+4,W,2)}},
enquete:{n:10,name:"TABLEAU D'ENQUÊTE",pal:{paper:'#e4e1da',paper2:'#b5b2ab',ink:'#1d1f24',acc:'#8c8a86',yel:'#FFC21A',skin:'#f4f1ea',shadow:'rgba(0,0,0,.35)'},sw:['#7a5230','#b98553','#f4f1ea','#1d1f24','#d3222a','#FFC21A'],
 async draw(){const k=(await kit(this.pal))(C),g=k.g;g.fillStyle='#b98553';g.fillRect(0,0,W,H);
  for(let i=0;i<9000;i++){g.fillStyle=['rgba(90,55,25,.35)','rgba(235,190,130,.4)','rgba(60,35,15,.35)'][i%3];g.beginPath();g.ellipse(k.rnd(i)*W,k.rnd(i+.37)*H,1.5+k.rnd(i+2)*5,1+k.rnd(i+3)*3,k.rnd(i+4)*3,0,7);g.fill()}
  const v=g.createRadialGradient(520,820,300,540,960,1200);v.addColorStop(0,'rgba(255,235,190,.28)');v.addColorStop(1,'rgba(30,12,0,.6)');g.fillStyle=v;g.fillRect(0,0,W,H);
  const card=(x,y,w,h,r,c,f)=>k.at(x,y,1,r,()=>{g.save();g.shadowColor='rgba(20,8,0,.55)';g.shadowBlur=26;g.shadowOffsetX=10;g.shadowOffsetY=16;g.fillStyle=c;g.fillRect(-w/2,-h/2,w,h);g.restore();g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();f();g.restore()});
  // coupure de presse
  card(270,400,400,330,-.07,'#e9e0c8',()=>{T(g,'La Joconde',0,-86,66,'OldS','#1d1f24');T(g,'volée !',0,-22,66,'OldS','#1d1f24');g.fillStyle='#1d1f24';g.fillRect(-170,2,340,4);g.fillStyle='rgba(29,31,36,.5)';for(let c=0;c<3;c++)for(let i=0;i<9;i++)g.fillRect(-170+c*118,24+i*16,c===2&&i===8?50:102,6)});
  // carte
  card(800,400,350,300,.06,'#c9d6d2',()=>{g.save();g.translate(-70,-60);g.scale(.17,.17);const p=new Path2D();for(const r of LAND){r.forEach(([a,b],i)=>{const x=(a-2.35)*103,y=(48.86-b)*150;i?p.lineTo(x,y):p.moveTo(x,y)});p.closePath()}g.fillStyle='#efe8d4';g.fill(p);g.lineWidth=12;g.strokeStyle='#6c7a78';g.stroke(p);g.restore();T(g,'PARIS',-70,-92,30,'Elite','#1d1f24');T(g,'FLORENCE',66,134,30,'Elite','#1d1f24')});
  // photo centrale
  card(510,1060,720,960,-.015,'#fbf9f3',()=>{g.fillStyle='#7f8a92';g.fillRect(-324,-444,648,770);const gr=g.createLinearGradient(-324,-444,324,326);gr.addColorStop(0,'#a7b0b5');gr.addColorStop(1,'#59636b');g.fillStyle=gr;g.fillRect(-324,-444,648,770);g.fillStyle='rgba(29,31,36,.13)';for(let i=0;i<9;i++)g.fillRect(-324+i*78,-444,38,640);g.fillStyle='#474f56';g.fillRect(-324,196,648,130);g.fillStyle='#d9d6cf';g.fillRect(-324,188,648,10);
   g.save();g.beginPath();g.rect(-324,-444,648,770);g.clip();g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(-30,276,200,22,0,0,7);g.fill();crook(k,-50,280,.86);g.fillStyle=k.grain;for(let i=0;i<3;i++)g.fillRect(-324,-444,648,770);g.restore();
   T(g,'Il emporte la Joconde',0,418,50,'Marker','#1d1f24');});
  // cercle au marqueur
  g.lineWidth=11;g.lineCap='round';g.strokeStyle='#d3222a';g.beginPath();for(let i=0;i<=74;i++){const a=-1.9+i*.093,r=1+i*.0011;g.lineTo(607+Math.cos(a)*172*r,968+Math.sin(a)*222*r)}g.stroke();
  // note
  card(790,1668,370,240,.07,'#f6b8c4',()=>{T(g,'21 AOÛT',0,-14,72,'Marker','#1d1f24');T(g,'1911',0,76,86,'Marker','#d3222a')});
  card(240,1690,330,190,-.08,'#f4f1ea',()=>{g.strokeStyle='rgba(60,110,170,.35)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-170,-54+i*32);g.lineTo(170,-54+i*32);g.stroke()}T(g,'OÙ EST-',0,-6,52,'Marker','#1d1f24');T(g,'ELLE ?',0,58,58,'Marker','#1d1f24')});
  // fil rouge
  const pins=[[446,296],[734,336],[882,475],[510,604],[98,1628],[930,1580],[98,330]],th=(a,b,s)=>{const[p,q]=[pins[a],pins[b]],m=[(p[0]+q[0])/2,(p[1]+q[1])/2+s];for(const[dx,c,w]of[[9,'rgba(20,8,0,.4)',6],[0,'#d3222a',6],[-1,'rgba(255,150,150,.55)',1.6]]){g.beginPath();g.moveTo(p[0]+dx,p[1]+dx*1.4);g.quadraticCurveTo(m[0]+dx,m[1]+dx*1.4,q[0]+dx,q[1]+dx*1.4);g.lineWidth=w;g.strokeStyle=c;g.stroke()}};
  th(0,3,14);th(1,2,6);th(1,3,10);th(6,4,-40);th(2,5,60);for(const[x,y]of pins){g.fillStyle='rgba(20,8,0,.45)';g.beginPath();g.ellipse(x+12,y+17,19,13,.6,0,7);g.fill();circ(g,x,y,19,'#d3222a');circ(g,x,y,12,'#e8464c');circ(g,x-6,y-7,5,'rgba(255,255,255,.85)')}
  g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
bauhaus:{n:11,name:'BAUHAUS',pal:{paper:'#f2ede1',paper2:'#d5cfc0',ink:'#141414',acc:'#e23b2a',yel:'#FFC400',skin:'#ffffff',shadow:'rgba(0,0,0,0)'},sw:['#141414','#1d4fa3','#e23b2a','#8fb7d9','#f2ede1','#FFC400'],
 async draw(){const k=(await kit(this.pal,(g,p,c)=>{if(typeof c!=='string')return;g.fillStyle=c;p?g.fill(p):g.fill()}))(C),g=k.g,B='#1d4fa3',Rd='#e23b2a',K='#141414';g.fillStyle='#f2ede1';g.fillRect(0,0,W,H);
  g.save();g.translate(540,960);g.rotate(-.32);g.fillStyle=B;g.fillRect(-1200,170,2400,250);g.fillStyle=K;g.fillRect(-1200,440,2400,34);g.fillRect(-1200,492,2400,14);g.restore();
  circ(g,650,830,400,Rd);g.beginPath();g.arc(650,830,400,Math.PI*.5,Math.PI*1.5);g.fillStyle='#c62f20';g.fill();
  g.beginPath();g.moveTo(0,1920);g.lineTo(0,1370);g.arc(0,1920,550,-Math.PI/2,0);g.closePath();g.fillStyle='#8fb7d9';g.fill();for(let i=1;i<5;i++)circ(g,0,1920,550-i*92,null,12,'#f2ede1');
  g.fillStyle=K;for(let i=0;i<5;i++)for(let j=0;j<5;j++)circ(g,850+i*40,1330+j*40,9,K);
  g.fillStyle=K;g.fillRect(0,1540,W,20);crook(k,430,1540,1.18,3.12,{sh:0});
  T(g,'21',84,430,268,'Archivo',K,'left',-12);k.at(470,428,1,0,()=>{g.fillStyle=Rd;g.fillRect(-14,-190,16,190)});T(g,'AOÛT',498,328,112,'Archivo',B,'left',-3);T(g,'1911',498,428,112,'Archivo',Rd,'left',-3);
  g.fillStyle=K;g.fillRect(370,1610,710,200);T(g,'Il emporte',410,1700,78,'Archivo','#f2ede1','left',-2);T(g,'la Joconde',410,1784,78,'Archivo','#f2ede1','left',-2);
  k.at(118,1160,1,-Math.PI/2,()=>T(g,'MUSÉE DU LOUVRE',0,0,42,'Archivo',K,'left',5));g.fillStyle=k.grain;g.fillRect(0,0,W,H)}},
seventies:{n:12,name:'ANNÉES 70',pal:{paper:'#fdeacb',paper2:'#ecc9a0',ink:'#4a1f17',acc:'#e2562b',yel:'#FFC02E',skin:'#ffe3c2',shadow:'rgba(74,31,23,.25)'},sw:['#4a1f17','#a83a24','#e2672b','#f2a08c','#2f8f86','#FFC02E'],
 async draw(){const k=(await kit(this.pal))(C),g=k.g,Br='#4a1f17',cs=[Br,'#a83a24','#e2672b','#f2a08c','#fdeacb','#2f8f86'];g.fillStyle='#fdeacb';g.fillRect(0,0,W,H);
  // soleil
  for(let i=0;i<6;i++)circ(g,560,800,470-i*56,['#f2a08c','#fdeacb','#e2672b','#fdeacb','#a83a24','#e2672b'][i]);
  // ruban arc-en-ciel
  const rib=(off)=>{g.beginPath();g.moveTo(-60,1130+off);g.bezierCurveTo(240,1130+off,300,1340+off,560,1340+off);g.bezierCurveTo(860,1340+off,850,1120+off,1150,1120+off)};g.lineCap='butt';cs.forEach((c,i)=>{rib(i*62);g.lineWidth=64;g.strokeStyle=c;g.stroke()});
  g.beginPath();g.moveTo(-60,1130+6*62-32);g.bezierCurveTo(240,1130+340,300,1340+340,560,1340+340);g.bezierCurveTo(860,1340+340,850,1120+340,1150,1120+340);g.lineTo(1150,1960);g.lineTo(-60,1960);g.closePath();g.fillStyle=Br;g.fill();
  // fleurs
  const fl=(x,y,s,c,d,r)=>k.at(x,y,s,r,()=>{for(let i=0;i<8;i++)k.at(0,0,1,i*Math.PI/4,()=>{g.beginPath();g.ellipse(0,-58,27,48,0,0,7);g.fillStyle=c;g.fill()});circ(g,0,0,32,d)});
  fl(120,640,1.1,'#2f8f86','#fdeacb',.2);fl(980,520,1,'#e2672b',Br,.4);fl(70,900,.6,'#a83a24','#f2a08c',0);fl(1000,1010,.72,'#2f8f86','#fdeacb',.1);fl(84,1600,.7,'#f2a08c','#a83a24',.3);fl(978,1580,.8,'#e2672b','#fdeacb',.1);
  g.fillStyle='rgba(74,31,23,.35)';g.beginPath();g.ellipse(490,1560,250,26,0,0,7);g.fill();
  crook(k,480,1556,1.16,3.12,{sh:12});
  const big=(s,y,px,c,x=540)=>{g.font=px+'px Shrik';g.textAlign='center';g.lineJoin='round';for(let i=18;i>0;i-=2){g.lineWidth=20;g.strokeStyle=Br;g.strokeText(s,x+i*.8,y+i)}g.lineWidth=20;g.strokeStyle='#fdeacb';g.strokeText(s,x,y);T(g,s,x,y,px,'Shrik',c)};
  big('21 Août 1911',360,138,'#e2562b',530);big('Il emporte la Joconde',1764,84,'#e2562b',540);g.fillStyle=k.grain;for(let i=0;i<2;i++)g.fillRect(0,0,W,H)}},
});
