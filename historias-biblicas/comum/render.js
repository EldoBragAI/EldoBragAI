// rode dentro da pasta do episódio
// uso: node ../comum/render.js amostras <pasta> t1,t2,...   |   node ../comum/render.js miniatura <saida.jpg>   |   node ../comum/render.js video <saida.mp4> [processos]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),{spawn,spawnSync}=require('child_process');
const FPS=30,[modo,saida,arg]=process.argv.slice(2);
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});r.end(b)})}).listen(0);
 const url=`http://localhost:${srv.address().port}/${path.basename(process.cwd())}/index.html#r`;
 const abrir=async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto(url);const dur=await p.evaluate(()=>pronto);return{b,p,dur}};
 const pega=(p,t)=>p.evaluate(t=>{quadro(t);return cv.toDataURL('image/jpeg',.94).slice(23)},t).then(s=>Buffer.from(s,'base64'));
 if(modo=='amostras'){fs.mkdirSync(saida,{recursive:true});const{b,p}=await abrir();for(const t of arg.split(','))fs.writeFileSync(`${saida}/${String((+t).toFixed(2)).padStart(6,'0')}.jpg`,await pega(p,+t));await b.close()}
 else if(modo=='miniatura'){const{b,p}=await abrir();fs.writeFileSync(saida,Buffer.from(await p.evaluate(()=>miniatura()),'base64'));await b.close()}
 else{const N=+(arg||4);const partes=await Promise.all([...Array(N)].map(async(_,i)=>{const{b,p,dur}=await abrir(),tot=Math.round(dur*FPS),a=Math.floor(tot*i/N),z=Math.floor(tot*(i+1)/N),f=`${saida}.p${i}.mp4`;
   const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','22','-threads','1',f],{stdio:['pipe',1,2]});
   for(let n=a;n<z;n++){const j=await pega(p,n/FPS);if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();return f}));
  fs.writeFileSync(saida+'.txt',partes.map(f=>`file '${path.resolve(f)}'`).join('\n'));spawnSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',saida+'.txt','-c','copy',saida],{stdio:'inherit'});partes.concat(saida+'.txt').forEach(f=>fs.unlinkSync(f))}
 srv.close()})();
