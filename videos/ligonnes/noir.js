// Boîte à outils film noir : lumière de stores, ombres portées, damier, cartels, sous-titres, pellicule (reprise de ../landru)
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
// ---------- sous-titres, transitions, pellicule
function captions(t){for(const c of CAPS){if(t<c.a||t>=c.b)continue;const px=76,sp=22,ln=[[]];let w=0;for(const q of c.ws){q.W=tw(q.w,px,'Elite');if(w+q.W>780&&ln[ln.length-1].length){ln.push([]);w=0}ln[ln.length-1].push(q);w+=q.W+sp}
  ln.forEach((l,j)=>{const L=l.reduce((a,q)=>a+q.W+sp,-sp),y=1570+(j-(ln.length-1)/2)*106,k=clamp((t-l[0].t+.05)/.12);if(k<=0)return;at(540,y,1,0,()=>{g.globalAlpha=k;g.fillStyle='#050506';const e=E.out(k);g.fillRect(-L/2*e-32,-50,L*e+64,98);let x=-L/2;for(const q of l){const a=clamp((t-q.t+.04)/.1);if(a>0){g.globalAlpha=a;T(q.w,x,24,px,'Elite',q.k?YEL:SK2,'left')}x+=q.W+sp}g.globalAlpha=1})})}}
function slats(t){for(const a of BL){const k=t<a?seg(t,a-.17,a,E.in):1-seg(t,a,a+.24,S);if(t>a-.17&&t<a+.24&&k>0){g.fillStyle='#050506';for(let i=0;i<17;i++)g.fillRect(0,i*120+(60-60*k),W,120*k+1)}}}
function film(t){const n=Math.floor(t*12)%612,v=g.createRadialGradient(540,860,480,540,940,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.82)');g.fillStyle=v;g.fillRect(0,0,W,H);for(let i=0;i<7;i++){g.fillStyle=`rgba(255,255,255,${.04+rnd(i+n*.37)*.1})`;g.fillRect(rnd(i*3.1+Math.floor(n/3))*W,rnd(i+n)*500,1.5,400+rnd(i+9+n)*1300)}g.fillStyle=`rgba(255,255,255,${.022*rnd(n+.5)})`;g.fillRect(0,0,W,H);g.save();g.scale(1.5,1.5);const a=rnd(n)*480,b=rnd(n+.3)*480;g.translate(-a,-b);g.fillStyle=grain;for(let i=0;i<2;i++)g.fillRect(a,b,W/1.5,H/1.5);g.restore()}
