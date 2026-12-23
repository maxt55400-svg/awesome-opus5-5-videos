// node render.js stills 0,1.5,3 dossier   |   node render.js video sortie.mp4 [début fin]
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),FPS=60;
(async()=>{const[mode,a,b,c,d]=process.argv.slice(2);const br=await chromium.launch({args:['--allow-file-access-from-files']});
 const open=async()=>{const p=await br.newPage({viewport:{width:540,height:960}});p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});p.on('console',m=>m.type()==='error'&&console.error(m.text()));await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>ready);return p};
 const shot=async(p,t,q)=>Buffer.from((await p.evaluate(([t,q])=>{frame(t);return cv.toDataURL('image/jpeg',q)},[t,q])).split(',')[1],'base64');
 if(mode==='stills'){const p=await open();fs.mkdirSync(b,{recursive:true});for(const t of a.split(',').map(Number))fs.writeFileSync(path.join(b,t.toFixed(3).padStart(6,'0')+'.jpg'),await shot(p,t,.9))}
 else{const t0=+(c||0),t1=+(d||44),N=Math.round((t1-t0)*FPS),J=Math.max(4,require('os').cpus().length),parts=[];await Promise.all([...Array(J)].map(async(_,j)=>{const p=await open(),s=Math.round(N*j/J),e=Math.round(N*(j+1)/J),f=a.replace(/\.mp4$/,`.part${j}.mp4`);parts[j]=f;
   const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+full_chroma_inp+bicubic,format=yuv420p','-c:v','libx264','-preset','medium','-crf','25','-maxrate','7500k','-bufsize','15000k','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',f],{stdio:['pipe','inherit','inherit']});
   for(let i=s;i<e;i++){const im=await shot(p,t0+i/FPS,.96);if(!ff.stdin.write(im))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
  const l=a+'.txt';fs.writeFileSync(l,parts.map(p=>`file '${path.resolve(p)}'`).join('\n'));execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',l,'-c','copy',a]);[l,...parts].forEach(f=>fs.unlinkSync(f))}
 await br.close()})();
