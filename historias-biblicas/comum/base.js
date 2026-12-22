// Peças comuns a todos os episódios: céu, morros, texto, transição, legendas e relógio.
// Cada episódio define const C={cena(t,a){...}} em cenas.js; quadro(t) é função pura do tempo (tempos.json).
let T,F,grao;const W=1920,H=1080;
const fala=i=>F[i];
const boca=t=>F.some(f=>t>=f.ini&&t<=f.fim)?.5+.5*sin(t*19):0;
function ceu(a='#141a45',b='#3d3a80',d='#c9746b',hz=760){const g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,a);g.addColorStop(.62,b);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(-200,-200,W+400,H+400)}
function estrelas(t,n=70,ymax=560,dx=0){for(let i=0;i<n;i++){const x=(rnd(i)*W*1.1+dx+W*3)%(W*1.1)-60,y=rnd(i+50)*ymax,r=3+rnd(i+90)*5,k=.55+.45*sin(t*2+i*1.7);c.globalAlpha=k;P('#fff2c9',()=>{for(let q=0;q<8;q++){const a=q*TAU/8,R=q%2?r*.38:r*1.6;c[q?'lineTo':'moveTo'](x+cos(a)*R,y+sin(a)*R)}},0);c.globalAlpha=1}}
function lua(x,y,r){brilho(x,y,r*3.4,'255,235,190',.5);P('#ffeec2',()=>el(x,y,r));P('rgba(222,180,120,.35)',()=>{el(x-r*.3,y-r*.2,r*.2);el(x+r*.3,y+r*.25,r*.27);el(x+r*.1,y-r*.5,r*.12)},0)}
function morro(cor,base,amp,fr,des,som=1){P(cor,()=>{c.moveTo(-220,H+220);for(let x=-220;x<=W+220;x+=20)c.lineTo(x,base+sin((x+des)*fr)*amp+sin((x+des)*fr*2.3+1)*amp*.35);c.lineTo(W+220,H+220)},som*1.4)}
const ym=(x,base,amp,fr,des)=>base+sin((x+des)*fr)*amp+sin((x+des)*fr*2.3+1)*amp*.35;
function cam(z,x,y,f){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
function moitas(cor,y,des,n=9){for(let i=0;i<n;i++){const x=((i*290+rnd(i)*160-des)%(n*290)+n*290)%(n*290)-240;P(cor,()=>{el(x,y,60,42);el(x+52,y+8,48,34);el(x-50,y+10,44,30)},.8)}}
function notas(t,i,x,y,a){c.save();c.globalAlpha=a;P('#ffe08a',()=>el(x,y,15,11,-.3),.4);L('#ffe08a',6,()=>{c.moveTo(x+13,y-3);c.lineTo(x+13,y-52);c.quadraticCurveTo(x+34,y-44,x+34,y-24)});c.restore()}
function escuro(cor,a,luzes){if(a<=.01)return;const k=document.createElement('canvas');k.width=W/2;k.height=H/2;const g=k.getContext('2d');g.scale(.5,.5);g.fillStyle=cor;g.globalAlpha=a;g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='destination-out';for(const[x,y,r,f]of luzes){if(r<=0)continue;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(0,0,0,${f})`);q.addColorStop(.5,`rgba(0,0,0,${f*.7})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}c.drawImage(k,0,0,W,H)}
function texto(s,x,y,tam,cor='#fff6dd',borda='#2a1747',esp=.2){c.save();c.font=`800 ${tam}px Baloo`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.shadowColor='rgba(15,5,40,.55)';c.shadowBlur=14;c.shadowOffsetY=6;c.lineWidth=tam*esp;c.strokeStyle=borda;c.strokeText(s,x,y);c.shadowColor='transparent';c.fillStyle=cor;c.fillText(s,x,y);c.restore()}

let cenas;
function preparar(d){T=d;F=d.falas;const ord=[...new Set(F.map(f=>f.cena))];cenas=ord.map((n,i)=>{const fs=F.filter(f=>f.cena==n);return{n,ini:i?(F.filter(f=>f.cena==ord[i-1]).pop().fim+fs[0].ini)/2:0}});cenas.forEach((s,i)=>s.fim=cenas[i+1]?.ini??d.dur);
 grao=document.createElement('canvas');grao.width=960;grao.height=540;const g=grao.getContext('2d'),m=g.createImageData(960,540);let s=7;for(let i=0;i<m.data.length;i+=4){s=(s*16807)%2147483647;const v=s/2147483647*255;m.data[i]=m.data[i+1]=m.data[i+2]=v;m.data[i+3]=26}g.putImageData(m,0,0)}
function quadro(t){c=X0;CLARO=false;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);const s=cenas.find(s=>t<s.fim)||cenas.at(-1);C[s.n](t,s);
 c.save();c.globalCompositeOperation='overlay';c.drawImage(grao,0,0,W,H);c.restore();
 // transição: a luz do Pisca fecha e abre em círculo
 const d=.36;let k=1;if(s!=cenas[0])k=Math.min(k,suave(t,s.ini,s.ini+d));if(s!=cenas.at(-1))k=Math.min(k,1-suave(t,s.fim-d,s.fim));else k=Math.min(k,1-suave(t,s.fim-.7,s.fim-.05));
 if(k<1){c.fillStyle='#150f33';c.beginPath();c.rect(0,0,W,H);c.arc(W/2,H/2,1110*k,0,TAU,true);c.fill();if(k>0)L('#ffd25e',10,()=>c.arc(W/2,H/2,1110*k,0,TAU))}
 const f=F.find(f=>t>=f.ini-.08&&t<f.fim+.12);if(f){const q=mola(t,f.ini-.08,.28);c.save();c.translate(W/2,1008);c.scale(.9+.1*q,.9+.1*q);texto(f.texto,0,0,66);c.restore()}}
window.pronto=(async()=>{const d=await(await fetch('tempos.json')).json();await document.fonts.load('800 60px Baloo');preparar(d);
 if(!location.hash){const a=performance.now(),l=()=>{quadro((performance.now()-a)/1000%d.dur);requestAnimationFrame(l)};l()}return d.dur})();

