// NODE_PATH=$(npm root -g) node make.js  ->  une image PNG par style
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
(async()=>{const s=http.createServer((q,r)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(R)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error(e.message));await p.goto(`http://127.0.0.1:${s.address().port}/styles/index.html`);
 for(const[id,n]of await p.evaluate(()=>Object.entries(STY).map(([a,b])=>[a,b.n]))){if(process.argv[2]&&!process.argv[2].split(',').includes(id))continue;try{await p.evaluate(i=>drawStyle(i),id);fs.writeFileSync(path.join(__dirname,`style-${n}-${id}.jpg`),Buffer.from((await p.evaluate(()=>C.toDataURL('image/jpeg',.93))).split(',')[1],'base64'))}catch(e){console.error(id,e.message.slice(0,300))}}
 await b.close();s.close()})})();
