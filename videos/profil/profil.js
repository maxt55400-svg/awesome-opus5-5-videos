// Photos de profil TikTok, univers film noir. index.html?v=1|2|3. Tout tient dans le cercle de recadrage.
const S=1080,BLK='#08080a',SK='#ece9e2',V=+(new URLSearchParams(location.search).get('v')||1);
const rad=(x,y,r0,r1,...c)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const fillAll=c=>{g.fillStyle=c;g.fillRect(-200,-200,S+400,S+400)};
const clipTo=(p,f)=>{g.save();g.clip(p);f();g.restore()};
const P=d=>new Path2D(d);
function finish(v=.8){fillAll(rad(540,540,330,620,'rgba(0,0,0,0)',`rgba(0,0,0,${v})`));g.save();g.scale(1.5,1.5);g.fillStyle=grain;g.fillRect(0,0,S,S);g.restore()}
function blinds(c,step,h,r=-.1){at(540,540,1,r,()=>{for(let y=-800;y<800;y+=step){g.fillStyle=c;g.fillRect(-900,y,1800,h)}})}

// buste de face, chapeau, col relevé
const CROWN=P('M352 372C356 250 384 150 446 134C486 124 512 150 540 152C568 150 594 124 634 134C696 150 724 250 728 372Z');
const BRIM=P('M168 392C190 350 280 344 352 338C470 322 610 322 728 338C800 344 890 350 912 392C880 424 730 446 540 446C350 446 200 424 168 392Z');
const HEAD=P('M392 380C386 470 392 560 420 628C446 688 500 730 540 732C580 730 634 688 660 628C688 560 694 470 688 380Z');
const NECK=P('M452 640L452 800L540 900L628 800L628 640Z');
const COAT=P('M60 1120C80 920 190 838 372 786L420 700L540 830L660 700L708 786C890 838 1000 920 1020 1120Z');
function detective(){
 fillAll('#1b1b20');fillAll(rad(540,470,60,640,'#e9e6df','#a9a6a0','#3a3a41'));blinds('rgba(8,8,10,.78)',92,38);
 g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=50;g.fillStyle=BLK;g.fill(COAT);g.fill(NECK);g.fill(HEAD);g.fill(BRIM);g.fill(CROWN);g.restore();
 // visage dans l'ombre, bande de lumière sur les yeux
 g.fillStyle='#0d0d11';g.fill(NECK);
 g.fillStyle=BLK;g.fill(COAT);
 // col relevé et revers
 path('M420 696L352 800L486 1090L540 850Z','#24242a');path('M660 696L728 800L594 1090L540 850Z','#1a1a1f');
 path('M452 768L540 868L628 768L640 830L588 1000L540 1100L492 1000L440 830Z','#cfccc5');path('M522 868L558 868L566 1100L514 1100Z',BLK);
 line([[420,696],[352,800],[486,1090]],5,'#8d8a83');line([[660,696],[728,800],[594,1090]],5,'#5a5860');
 clipTo(HEAD,()=>{fillAll('#17171c');
  at(540,524,1,-.075,()=>{clipTo(P('M-260-58H260V54H-260Z'),()=>{
    g.fillStyle=SK;g.fillRect(-260,-58,520,116);g.fillStyle='#b9b6af';g.fillRect(-260,-58,96+18,116);
    path('M-16-60L20 60L-30 60Z','#c9c6bf');
    for(const s of[-1,1]){path(`M${s*30}-34C${s*60}-58 ${s*100}-58 ${s*134}-36L${s*132}-20C${s*98}-38 ${s*62}-38 ${s*32}-14Z`,BLK);
     const e=P(`M${s*36} 14C${s*56}-16 ${s*104}-18 ${s*124} 8C${s*104} 30 ${s*58} 34 ${s*36} 14Z`);g.fillStyle='#fff';g.fill(e);clipTo(e,()=>{ell(s*80+4,6,21,23,BLK);ell(s*80+11,-2,6,6,'#fff')});g.strokeStyle=BLK;g.lineWidth=6;g.stroke(e)}})});
  at(540,618,1,-.075,()=>{g.fillStyle=SK;g.fillRect(-260,-24,520,44);g.fillStyle='#b9b6af';g.fillRect(-260,-24,136,44);path('M-34-24L26-24C22-10 8-6-4-6C-18-6-30-10-34-24Z','#8d8a83')});
  at(540,686,1,-.075,()=>{g.fillStyle='#d6d3cc';g.fillRect(-260,-20,520,36);g.fillStyle='#a5a29b';g.fillRect(-260,-20,170,36);path('M-54-6C-28-14-12-16 0-10C12-16 28-14 54-6C28 2-28 2-54-6Z',BLK)})});
 // chapeau
 g.fillStyle=BLK;g.fill(BRIM);g.fill(CROWN);
 clipTo(CROWN,()=>{path('M330 300C470 276 610 276 750 300L750 366C610 334 470 334 330 366Z',YEL);path('M664 250L700 250L700 400L664 400Z','rgba(0,0,0,.22)')});
 path('M352 372C470 338 610 338 728 372C610 352 470 352 352 372Z',BLK);
 g.lineWidth=5;g.lineCap='round';g.strokeStyle='#8d8a83';g.stroke(P('M372 268C386 196 410 150 450 140'));g.stroke(P('M176 390C200 360 270 352 344 346'));
 finish(.72)}

// silhouette dans le trou de serrure : rouge, image nette (sans grain)
function serrure(){
 fillAll('#121216');fillAll(rad(540,470,200,640,'#2c2c33','#0b0b0e'));
 const H=P('M540 62C350 62 212 200 212 372C212 492 276 590 372 646L220 1120L860 1120L708 646C804 590 868 492 868 372C868 200 730 62 540 62Z');
 g.save();g.lineWidth=54;g.lineJoin='round';g.strokeStyle='#3c3c44';g.stroke(H);g.lineWidth=36;g.strokeStyle='#08080a';g.stroke(H);g.restore();
 clipTo(H,()=>{fillAll('#E8141C');fillAll(rad(540,420,60,620,'rgba(255,120,96,.7)','rgba(255,28,30,0)','rgba(70,0,6,.62)'));
  at(540,415,.8,0,()=>{g.translate(-540,-425);g.fillStyle=BLK;g.fill(COAT);g.fill(NECK);g.fill(HEAD);g.fill(BRIM);g.fill(CROWN);g.fillRect(60,1100,960,600);
   at(540,524,1,-.075,()=>{for(const s of[-1,1])path(`M${s*40} 10C${s*62}-14 ${s*104}-16 ${s*124} 4C${s*102} 20 ${s*62} 24 ${s*40} 10Z`,SK)})})});
 g.lineWidth=5;g.strokeStyle=BLK;g.stroke(H);fillAll(rad(540,540,330,620,'rgba(0,0,0,0)','rgba(0,0,0,.6)'))}

// profil devant la lune jaune
function lune(){
 fillAll('#0d0d11');fillAll(rad(540,480,300,640,'#34343c','#0b0b0e'));
 ell(540,480,372,372,YEL);g.save();g.beginPath();g.arc(540,480,372,0,TAU);g.clip();fillAll(rad(430,370,60,560,'rgba(255,240,190,.8)','rgba(255,194,26,0)','rgba(160,95,0,.5)'));
 blinds('rgba(8,8,10,.16)',92,34);g.restore();
 // chapeau, visage de profil tourné vers la droite, col relevé
 path('M340 392C346 280 372 196 436 184C476 178 500 204 536 200C590 190 634 214 652 280C662 318 668 350 672 384Z',BLK);
 path('M226 424C250 384 330 380 400 374C520 362 640 366 740 386C800 398 850 420 866 446C800 444 730 438 660 436C520 436 330 462 226 424Z',BLK);
 path('M392 410L652 420C660 452 656 474 664 494C680 524 706 552 716 574C720 588 704 594 684 596C680 608 686 616 692 626C694 636 684 640 676 642C684 652 684 664 676 672C680 700 668 730 630 736C600 738 572 730 548 744L560 830L400 830C420 760 424 720 408 676C384 630 356 580 352 520C350 474 362 440 378 410Z',BLK);
 path('M60 1120C84 950 190 868 330 816L352 664C372 690 400 712 430 726L590 806L640 752C668 790 684 822 690 850C860 884 960 960 1000 1120Z',BLK);
 line([[352,668],[338,812]],6,'#6d6a64');line([[430,728],[588,808],[640,756]],6,'#6d6a64');line([[588,808],[560,1080]],5,'#3c3c44');
 finish(.7)}
init();[0,detective,serrure,lune][V]();window.ok=1;
