// Elenco e peças de cenário em "papel recortado". Tudo é desenhado por código: nenhuma imagem externa.
const cv=document.getElementById('c'),X0=cv.getContext('2d');let c=X0;
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k;
const suave=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const mola=(t,a,d=.6)=>{const k=cl((t-a)/d);return k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2};
const rnd=s=>{const v=sin(s*127.1+31.7)*43758.5453;return v-Math.floor(v)};
const pisc=(t,s=0)=>((t+s*1.37)%3.7)<.13;
function P(cor,f,som=1){c.save();if(som){c.shadowColor='rgba(18,10,45,.38)';c.shadowBlur=12*som;c.shadowOffsetY=5*som}c.fillStyle=cor;c.beginPath();f();c.fill();c.restore()}
function L(cor,w,f,som=0){c.save();if(som){c.shadowColor='rgba(18,10,45,.35)';c.shadowBlur=8;c.shadowOffsetY=4}c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();f();c.stroke();c.restore()}
const el=(x,y,a,b=a,r=0)=>{c.moveTo(x+a*cos(r),y+a*sin(r));c.ellipse(x,y,a,b,r,0,TAU)};
function em(x,y,s,f,r=0,fx=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s*fx,s);f();c.restore()}
let CLARO=false; // de dia o brilho é tinta amarela, não soma de luz (somar sobre céu azul dá ciano)
function brilho(x,y,r,cor,a=1){if(a<=0||r<=0)return;c.save();if(CLARO){cor='255,238,165';a*=.85}else c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${cor},${.75*a})`);g.addColorStop(.35,`rgba(${cor},${.28*a})`);g.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}

function rosto(o,y=-325){const esc='#2a1a33',b=o.blink,lx=(o.olha||0)*5,ly=(o.olhaY||0)*4;
  for(const s of[-1,1]){if(b||o.dorme)L(esc,5,()=>c.arc(s*29,y-2,10,.15*Math.PI,.85*Math.PI));
    else{P(esc,()=>el(s*29+lx,y+ly,9,o.humor=='susto'?15:12),0);P('#fff',()=>el(s*29+lx+3,y+ly-5,3.4),0)}
    P('rgba(235,95,90,.38)',()=>el(s*49,y+24,14,10),0);
    if(o.humor=='susto'||o.humor=='triste')L(esc,4,()=>{c.moveTo(s*20,y-(o.humor=='susto'?32:25)-(o.humor=='triste'?6:0));c.lineTo(s*40,y-(o.humor=='susto'?30:19)+(o.humor=='triste'?3:0))})}
  const m=y+30;
  if(o.canta||o.humor=='susto')P('#7a2338',()=>el(0,m+4,10,8+(o.canta||4)*1.4),0);
  else if(o.humor=='triste')L(esc,5,()=>c.arc(0,m+13,12,1.2*Math.PI,1.8*Math.PI));
  else L(esc,5,()=>c.arc(0,m-7,15,.15*Math.PI,.85*Math.PI));}

function braco(cor,pele,sx,hx,hy){const sy=-232;P(pele,()=>el(hx,hy,15),0);
  L(cor,32,()=>{c.moveTo(sx,sy);c.quadraticCurveTo(sx+(hx>sx?1:-1)*14,(sy+hy)/2+14,mix(sx,hx,.84),mix(sy,hy,.84))},1)}

function pessoa(o){em(o.x,o.y-(o.bob||0),o.s||1,()=>{const w=o.anda||0,pele=o.pele||'#b87a4e';
  if(!o.sentada)for(const s of[-1,1])P('#5b3524',()=>el(s*34+w*s*17,-4-Math.max(0,w*s)*13,26,13),.5);
  if(o.manto)P(o.manto,()=>{c.moveTo(0,-425);c.bezierCurveTo(-115,-425,-100,-300,-108,-235);c.quadraticCurveTo(-128,-120,-112,-62);c.quadraticCurveTo(0,-30,112,-62);c.quadraticCurveTo(128,-120,108,-235);c.bezierCurveTo(100,-300,115,-425,0,-425)});
  P(o.roupa,()=>{c.moveTo(-50,-256);c.quadraticCurveTo(0,-278,50,-256);c.quadraticCurveTo(84,-130,100,-24);c.quadraticCurveTo(0,8,-100,-24);c.quadraticCurveTo(-84,-130,-50,-256)});
  if(o.barra)L(o.barra,9,()=>{c.moveTo(-93,-44);c.quadraticCurveTo(0,-14,93,-44)});
  if(o.colete){P(o.colete,()=>{c.moveTo(-54,-254);c.lineTo(-16,-262);c.quadraticCurveTo(-20,-150,-34,-74);c.lineTo(-88,-86);c.quadraticCurveTo(-78,-180,-54,-254)},.6);P(o.colete,()=>{c.moveTo(54,-254);c.lineTo(16,-262);c.quadraticCurveTo(20,-150,34,-74);c.lineTo(88,-86);c.quadraticCurveTo(78,-180,54,-254)},.6)}
  if(o.cinto)L(o.cinto,13,()=>{c.moveTo(-72,-152);c.quadraticCurveTo(0,-136,72,-152)});
  if(o.cajado)L('#7c4d2b',12,()=>{const[a,b]=o.maoD;c.moveTo(a+8,4);c.lineTo(a+8,b-150);c.arc(a-18,b-150,26,0,-Math.PI*1.1,true)},1);
  const e=o.maoE||[-82,-128],d=o.maoD||[82,-128];braco(o.manga||o.roupa,pele,-52,...e);braco(o.manga||o.roupa,pele,52,...d);
  c.save();c.translate(0,-262);c.rotate(o.cabeca||0);c.translate(0,262);
  if(o.cabelo&&!o.manto)P(o.cabelo,()=>{if(o.cachos)for(let i=0;i<9;i++){const a=Math.PI*(.92+i*.145);el(cos(a)*74,-335+sin(a)*70,30)}else el(0,-345,86,82)});
  P(pele,()=>{el(0,-325,76,73);if(!o.manto){el(-76,-320,13,16);el(76,-320,13,16)}},.6);
  if(o.barba)P(o.barba,()=>{c.moveTo(-76,-325);c.quadraticCurveTo(-60,-300,-30,-306);c.quadraticCurveTo(0,-316,30,-306);c.quadraticCurveTo(60,-300,76,-325);c.quadraticCurveTo(80,-235,0,-228);c.quadraticCurveTo(-80,-235,-76,-325)},.5);
  if(o.barba)P(pele,()=>el(0,-294,21,14),0);
  if(o.franja)P(o.franja,()=>{c.moveTo(-74,-338);c.quadraticCurveTo(-66,-400,0,-399);c.quadraticCurveTo(66,-400,74,-338);c.quadraticCurveTo(48,-372,4,-374);c.quadraticCurveTo(-48,-372,-74,-338)},.3);
  rosto(o);
  if(o.manto)P(o.manto,()=>{c.moveTo(-84,-290);c.bezierCurveTo(-104,-430,104,-430,84,-290);c.bezierCurveTo(80,-392,-80,-392,-84,-290)},.6);
  if(o.lenco){P(o.lenco,()=>{c.moveTo(-82,-338);c.bezierCurveTo(-82,-428,82,-428,82,-338);c.quadraticCurveTo(0,-378,-82,-338)},.6);
    P(o.lenco,()=>{c.moveTo(70,-350);c.quadraticCurveTo(104,-300,92,-246);c.lineTo(68,-262);c.quadraticCurveTo(82,-310,70,-350);c.moveTo(-70,-350);c.quadraticCurveTo(-104,-300,-92,-246);c.lineTo(-68,-262);c.quadraticCurveTo(-82,-310,-70,-350)},.4);
    L(o.faixa||'#7a3b2e',10,()=>{c.moveTo(-80,-342);c.quadraticCurveTo(0,-384,80,-342)})}
  c.restore()},o.gira||0,o.vira?-1:1)}

const MARIA={roupa:'#e9c9a3',manto:'#1f8a8c',manga:'#d9b186',pele:'#b9794f',franja:'#3a2230',barra:'#1f8a8c'};
const JOSE={roupa:'#b5523b',manga:'#9c4230',cinto:'#e0b04c',pele:'#a5683f',barba:'#4a2c22',lenco:'#e3b552',faixa:'#7a3428'};
const PAST=[{roupa:'#6f8f5a',manga:'#5d7b4a',colete:'#d8c8a8',pele:'#8d5636',lenco:'#e9ddc4',faixa:'#a8452f',barba:'#2f1f1c'},
 {roupa:'#c9813f',manga:'#b06d30',colete:'#6b4a39',pele:'#c48a5c',cabelo:'#33211f',franja:'#33211f',cachos:1},
 {roupa:'#7d5a94',manga:'#694a7e',cinto:'#e8c26a',pele:'#734529',cabelo:'#1f1518',franja:'#1f1518'}];

function anjo(o){em(o.x,o.y,o.s||1,()=>{const b=sin((o.t||0)*3+(o.i||0))*.12;
  for(const s of[-1,1])for(let i=0;i<3;i++)em(s*38,-225,1,()=>P(['#fff6da','#ffe6a6','#ffd27a'][i],()=>{c.moveTo(0,0);c.quadraticCurveTo(110-i*16,-95,215-i*42,-60);c.quadraticCurveTo(150-i*26,30,0,26)},.5),s*(-.38+i*.42+b),s);
  L('#ffe08a',9,()=>c.ellipse(0,-432,46,13,0,0,TAU));
  pessoa({x:0,y:0,roupa:'#fff3d6',manga:'#ffe3a3',cinto:'#f2a93b',barra:'#f2a93b',pele:['#a86a44','#c98f62','#7b4a2d','#d8a177'][(o.i||0)%4],cabelo:['#3b2320','#5b3622','#221619','#8a4b2a'][(o.i||0)%4],franja:['#3b2320','#5b3622','#221619','#8a4b2a'][(o.i||0)%4],cachos:1,...o.p})})}

function pisca(x,y,s,t,o={}){const luz=o.luz??(.62+.38*sin(t*4)),bat=sin(t*42)*.35;brilho(x,y+22*s,(150+150*luz)*s*(o.halo||1),'255,205,90',.35+.6*luz);
 em(x,y,s,()=>{for(const l of[-1,1]){c.save();c.globalAlpha=.75;em(l*20,-22,o.asas||1,()=>P('#dff4f5',()=>el(l*46,-26,50,25,l*-.5),.4),l*bat);c.restore()}
  P('#6b3a63',()=>el(0,8,40,48));
  c.save();c.beginPath();el(0,8,40,48);c.clip();P(`rgb(255,${190+50*luz|0},${70+110*luz|0})`,()=>c.rect(-60,12,120,60),0);for(const q of[27,42])L('rgba(190,95,40,.45)',4,()=>{c.moveTo(-40,q);c.quadraticCurveTo(0,q+9,40,q)});c.restore();
  P('#7d4774',()=>el(0,-42,47,43));
  for(const l of[-1,1]){L('#3f2140',5,()=>{c.moveTo(l*17,-80);c.quadraticCurveTo(l*22,-108,l*40,-112)});P('#ffd25e',()=>el(l*41,-112,8),.3);
   if(o.blink)L('#2a1a33',5,()=>c.arc(l*18,-44,10,.15*Math.PI,.85*Math.PI));else{P('#fff',()=>el(l*18,-46,16,18),0);P('#2a1a33',()=>el(l*18+(o.olha||0)*5,-44+(o.olhaY||0)*5,9,11),0);P('#fff',()=>el(l*18+(o.olha||0)*5+3,-49+(o.olhaY||0)*5,3.5),0)}
   P('rgba(255,120,120,.5)',()=>el(l*33,-26,8,6),0)}
  if(o.canta)P('#7a2338',()=>el(0,-19,8,5+o.canta*2),0);else L('#2a1a33',4,()=>c.arc(0,-27,9,.15*Math.PI,.85*Math.PI));
  if(!o.amigo){P('#e2543f',()=>{c.moveTo(-34,-8);c.quadraticCurveTo(0,8,34,-8);c.lineTo(32,6);c.quadraticCurveTo(0,20,-32,6)},.4);P('#c8412f',()=>{c.moveTo(20,4);c.lineTo(40+sin(t*7)*5,34);c.lineTo(22+sin(t*7)*5,36);c.lineTo(12,8)},.3)}},o.gira||sin(t*2.3)*.08)}

function burro(x,y,s,t,anda=1){em(x,y,s,()=>{const g='#8d8494',e='#6f6678';
  for(const[i,px]of[-105,-65,70,108].entries()){const r=anda*sin(t*5+i*2.1)*.32;em(px,-120,1,()=>{P(i%2?e:g,()=>c.roundRect(-15,-10,30,122,12),.5);P('#433a4d',()=>c.roundRect(-16,96,32,20,6),0)},r)}
  L(e,10,()=>{c.moveTo(-140,-190);c.quadraticCurveTo(-178,-150,-168+sin(t*4)*9,-100)});P('#433a4d',()=>el(-168+sin(t*4)*9,-94,11,19),0);
  P(g,()=>c.roundRect(-150,-235,300,140,68));
  P(g,()=>{c.moveTo(80,-200);c.lineTo(150,-345);c.lineTo(212,-300);c.lineTo(150,-130)});
  em(178,-335,1,()=>{for(const k of[0,1])em(-22+k*24,-28,1,()=>{P(k?g:e,()=>el(0,-46,16,54),.5);P('#d9a9a4',()=>el(0,-42,8,38),0)},-.28+k*.3+sin(t*3)*.05);
   P(g,()=>c.roundRect(-48,-42,142,84,42));P('#e6dfe2',()=>c.roundRect(44,-30,58,72,32),0);P('#433a4d',()=>el(84,-8,4.5,6),0);
   if(pisc(t,2))L('#2a1a33',5,()=>c.arc(12,-12,9,.15*Math.PI,.85*Math.PI));else{P('#2a1a33',()=>el(12,-12,9,12),0);P('#fff',()=>el(15,-17,3.5),0)}
   L('#433a4d',4,()=>c.arc(70,8,16,.2*Math.PI,.75*Math.PI));L('#a8452f',9,()=>{c.moveTo(42,-38);c.lineTo(42,40)})},.22+sin(t*5)*.03);
  P('#a8452f',()=>c.roundRect(-72,-246,150,92,18));L('#e8c26a',7,()=>{c.moveTo(-62,-168);c.lineTo(68,-168)})})}

function boi(x,y,s,t){em(x,y,s,()=>{const g='#a9643d',e='#8a4d2d';P(g,()=>c.roundRect(-190,-215,330,205,95));P(e,()=>{el(-120,-22,50,24);el(40,-20,52,24)},.5);L(e,12,()=>{c.moveTo(-180,-120);c.quadraticCurveTo(-225,-80,-190,-30)});
  em(130,-190+sin(t*1.6)*6,1,()=>{for(const l of[-1,1]){P('#f0e2c4',()=>{c.moveTo(l*40,-70);c.quadraticCurveTo(l*96,-80,l*92,-138);c.quadraticCurveTo(l*66,-100,l*22,-84)},.5);P(e,()=>el(l*86,-42,34,17,l*.35),.5)}
   P(g,()=>c.roundRect(-68,-88,136,150,60));P('#e9c3a5',()=>c.roundRect(-58,4,116,70,34),.4);for(const l of[-1,1]){P('#7d4a38',()=>el(l*24,32,8,6),0);const ab=((t%5)>3.8);if(!ab)L('#2a1a33',6,()=>c.arc(l*31,-24,11,.1*Math.PI,.9*Math.PI));else{P('#2a1a33',()=>el(l*31,-20,9,11),0);P(e,()=>c.rect(l*31-14,-36,28,13),0)}}
   L('#7d4a38',5,()=>c.arc(0,44,16,.2*Math.PI,.8*Math.PI))},.06)})}

function ovelha(x,y,s,t,o={}){em(x,y-Math.abs(sin(t*6))*(o.pula||0),s,()=>{const la=o.cor||'#f6ecd9',ca=o.cara||'#4d3a4f';
  for(const[i,p]of[-46,-16,24,52].entries())em(p,-44,1,()=>P(ca,()=>c.roundRect(-8,0,16,46,7),.4),(o.corre||0)*sin(t*12+i*2)*.5);
  P(la,()=>{for(let i=0;i<11;i++){const a=i/11*TAU;el(cos(a)*66,-88+sin(a)*36,30)}el(0,-88,72,48)});
  for(const[a,b]of[[-34,-100],[6,-80],[-14,-60],[34,-104]])L('rgba(150,110,120,.3)',4,()=>c.arc(a,b,12,.2,3.4));
  em(80,-118,1,()=>{P(ca,()=>{el(-22,-12,24,11,-.35);el(26,-16,22,10,-2.7)},.4);P(ca,()=>el(4,4,31,38));P(la,()=>{el(-10,-28,17);el(10,-32,18);el(24,-22,13)},.3);
   if(o.chifre)for(const l of[-1,1])L('#e0b97a',11,()=>c.arc(4+l*36,-4,16,l>0?-2.6:-.5,l>0?1.6:3.6+1.2,l<0?false:false),1);
   for(const l of[-7,17])if(pisc(t,x%7))L('#fff',4,()=>c.arc(l,2,6,.1*Math.PI,.9*Math.PI));else{P('#fff',()=>el(l,1,8,9),0);P('#1d1220',()=>el(l+2,2,4.6,5.5),0)}
   L('#f0b9ae',4,()=>c.arc(6,18,8,.15*Math.PI,.85*Math.PI))},sin(t*2+x)*.07)},0,o.vira?-1:1)}

function manjedoura(x,y,s,t,bebe){em(x,y,s,()=>{
  for(let i=0;i<26;i++)L(['#f4c95d','#e0a93c','#ffe08f'][i%3],7,()=>{const a=-125+i*10;c.moveTo(a,-105);c.lineTo(a+(rnd(i)-.5)*70,-132-rnd(i+9)*34)});
  if(bebe>0)em(0,-138+(1-bebe)*26,bebe,()=>{const r=sin(t*1.8)*2;P('#fbf3e2',()=>{c.moveTo(-92,-8);c.quadraticCurveTo(-60,-62-r,40,-46-r);c.quadraticCurveTo(126,-28,120,8);c.quadraticCurveTo(30,46,-60,36);c.quadraticCurveTo(-98,24,-92,-8)});
    for(const k of[-4,34,72])L('#d8b98a',5,()=>{c.moveTo(k,-48-r+k*.2);c.quadraticCurveTo(k+20,-4,k-2,38)});
    P('#fbf3e2',()=>el(-66,-26,54));P('#b9794f',()=>el(-62,-22,41),0);L('#3a2230',5,()=>{c.moveTo(-64,-60);c.quadraticCurveTo(-52,-72,-46,-58)});
    for(const l of[-1,1]){L('#2a1a33',4.5,()=>c.arc(-62+l*16,-22,7,.1*Math.PI,.9*Math.PI));P('rgba(235,95,90,.4)',()=>el(-62+l*25,-9,8,6),0)}L('#2a1a33',4,()=>c.arc(-62,-10,7,.15*Math.PI,.85*Math.PI))});
  P('#a69a94',()=>{c.moveTo(-162,-112);c.lineTo(162,-112);c.lineTo(136,0);c.lineTo(-136,0)});P('#c4b8ae',()=>c.roundRect(-172,-124,344,30,12),.6);
  for(const[a,b,q]of[[-90,-60,38],[10,-40,46],[92,-66,30],[-40,-26,24]])L('rgba(90,75,85,.35)',5,()=>{c.moveTo(a,b);c.lineTo(a+q,b+3)});
  for(let i=0;i<9;i++)L(['#f4c95d','#e0a93c'][i%2],6,()=>{const a=-140+i*34;c.moveTo(a,-122);c.lineTo(a+(rnd(i+3)-.5)*30,-92+rnd(i)*24)})})}

function casa(x,y,w,h,cor,o={}){P(cor,()=>c.roundRect(x,y-h,w,h+40,8));if(o.domo)P(cor,()=>{c.moveTo(x+w*.14,y-h+2);c.bezierCurveTo(x+w*.2,y-h-w*.46,x+w*.8,y-h-w*.46,x+w*.86,y-h+2)},.5);P('rgba(255,255,255,.13)',()=>c.rect(x,y-h,w,14),0);
  if(o.j)for(const[a,b]of o.j)P(o.apagada?'#3a2b52':'#ffcf6b',()=>{c.moveTo(x+a-15,y-b+22);c.lineTo(x+a-15,y-b-8);c.arc(x+a,y-b-8,15,Math.PI,0);c.lineTo(x+a+15,y-b+22)},0)}
function palmeira(x,y,s,t){em(x,y,s,()=>{L('#4b3154',24,()=>{c.moveTo(0,0);c.quadraticCurveTo(26,-140,6,-270)},1);for(let i=0;i<7;i++)em(6,-270,1,()=>P(i%2?'#2c6a68':'#3a8076',()=>{c.moveTo(0,0);c.quadraticCurveTo(80,-54,158,24);c.quadraticCurveTo(78,-6,0,14)},.5),-2.7+i*.75+(i>4?-.35:0)+sin(t*1.3+i)*.04)})}
