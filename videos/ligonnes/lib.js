// Outils : couleurs, easings, papier découpé, trame
const PAPER='#cfcdc8',NIGHT='#08080a',RED='#77756f',YEL='#FFC21A';
const cv=document.getElementById('c');let g=cv.getContext('2d',{alpha:false});
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const E={
 out:x=>1-Math.pow(1-x,4), in:x=>x*x*x, io:x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2,
 soft:x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2, back:x=>{const c=1.6;return 1+(c+1)*(x-1)**3+c*(x-1)**2}, lin:x=>x,
 thud:x=>x*x*x*x
};
const seg=(t,a,b,e=E.io)=>e(clamp((t-a)/(b-a)));
// images clés : [[t,valeur,easing vers cette clé],...]
function K(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i],u=(b[2]||E.io)((t-a[0])/(b[0]-a[0]));
  return Array.isArray(a[1])?a[1].map((v,j)=>lerp(v,b[1][j],u)):lerp(a[1],b[1],u)}return k[k.length-1][1]}
function rnd(s){let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1)(Array.isArray(s)?g.scale(s[0],s[1]):g.scale(s,s));f();g.restore()};
function sh(d){if(d){g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetX=d*.8;g.shadowOffsetY=d;g.shadowBlur=d*1.1}else g.shadowColor='transparent'}
function poly(p,c){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(c){g.fillStyle=c;g.fill()}}
// rectangle découpé aux ciseaux : coins légèrement décalés
function cut(x,y,w,h,c,seed=1,j=5){const r=i=>(rnd(seed*9.7+i)-.5)*2*j;
 poly([[x+r(1),y+r(2)],[x+w*.5+r(9),y+r(10)*.6],[x+w+r(3),y+r(4)],[x+w+r(11)*.6,y+h*.5+r(12)],[x+w+r(5),y+h+r(6)],[x+w*.45+r(13),y+h+r(14)*.6],[x+r(7),y+h+r(8)]],c)}
function ell(x,y,a,b,c,r=0){g.beginPath();g.ellipse(x,y,Math.abs(a),Math.abs(b),r,0,TAU);if(c){g.fillStyle=c;g.fill()}}
function line(p,w,c,cap='round'){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.strokeStyle=c;g.stroke()}
function path(d,c){const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}return p}
function text(s,x,y,px,c,f='Playfair',al='center',ls=0){g.font=(f==='Playfair'?'900 ':'800 ')+px+'px '+f;g.textAlign=al;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillStyle=c;g.fillText(s,x,y);g.letterSpacing='0px'}
const PAT={};let grain;
function dots(name,col,step,r){const c=document.createElement('canvas');c.width=c.height=step*2;const q=c.getContext('2d');q.fillStyle=col;for(const[a,b]of[[.5,.5],[1.5,1.5]]){q.beginPath();q.arc(a*step,b*step,r,0,TAU);q.fill()}PAT[name]=g.createPattern(c,'repeat')}
function init(){
 dots('n',NIGHT,8,2.6);dots('nL',NIGHT,11,2.6);dots('p',PAPER,9,2.4);dots('r',RED,9,3);
 const c=document.createElement('canvas');c.width=c.height=720;const q=c.getContext('2d'),im=q.createImageData(720,720),R=mul(5);
 for(let i=0;i<im.data.length;i+=4){const v=R();const d=v>.5;im.data[i]=im.data[i+1]=im.data[i+2]=d?255:0;im.data[i+3]=Math.abs(v-.5)*26}
 q.putImageData(im,0,0);
 for(let i=0;i<260;i++){q.strokeStyle=R()>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';q.lineWidth=1;const x=R()*720,y=R()*720,a=R()*TAU,l=8+R()*22;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a+.6)*l*1.6,y+Math.sin(a+.6)*l*1.6);q.stroke()}
 grain=g.createPattern(c,'repeat');
}
