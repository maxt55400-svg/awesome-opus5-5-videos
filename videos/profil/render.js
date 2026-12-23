const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
for(const [i,n] of [[1,'profil-1-enqueteur'],[2,'profil-2-serrure'],[3,'profil-3-lune']]){await p.goto('file://'+path.resolve(__dirname,'index.html')+'?v='+i);await p.waitForFunction('window.ok');await p.locator('canvas').screenshot({path:path.join(__dirname,'out',n+'.png')})}await b.close()})();
