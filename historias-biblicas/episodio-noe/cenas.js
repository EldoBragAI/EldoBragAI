// Episódio 2: Pisca e a Arca Barulhenta (Gênesis 6 a 9)
const NOE={roupa:'#4c7d6a',manga:'#3f6a59',cinto:'#e8c26a',barra:'#e8c26a',pele:'#a5683f',cabelo:'#efe8e2',franja:'#efe8e2',barba:'#efe8e2'};
const FAM=[NOE,{roupa:'#d98a6b',manga:'#c47556',manto:'#8a4f7d',pele:'#8f5938',franja:'#d8cdd0',barra:'#8a4f7d'},
 {roupa:'#d8923b',manga:'#bf7c2b',cinto:'#7a3b2e',pele:'#7d4b2e',cabelo:'#241719',franja:'#241719',barba:'#241719'},{roupa:'#5f9aa6',manga:'#4d8591',manto:'#e6b655',pele:'#a86a44',franja:'#33201f',barra:'#e6b655'},
 {roupa:'#9c4f5c',manga:'#86404d',colete:'#e0cfae',pele:'#b5774c',cabelo:'#4a2c22',franja:'#4a2c22',cachos:1},{roupa:'#efe0c0',manga:'#d9c8a4',manto:'#c4574a',pele:'#734529',franja:'#1f1518',barra:'#c4574a'},
 {roupa:'#6a6fa8',manga:'#575c94',cinto:'#e8c26a',pele:'#c48a5c',cabelo:'#5b3622',franja:'#5b3622'},{roupa:'#b7cf9a',manga:'#a0ba82',manto:'#4f8a7f',pele:'#8d5636',franja:'#2a1a1c',barra:'#4f8a7f'}];
const MEL='#d9a05b',MEL2='#c98e4a',PICHE='#4b3140';
const casco=()=>{c.moveTo(-640,-400);c.quadraticCurveTo(-610,-90,-430,-14);c.quadraticCurveTo(0,14,430,-14);c.quadraticCurveTo(610,-90,640,-400);c.quadraticCurveTo(560,-338,470,-330);c.lineTo(-470,-330);c.quadraticCurveTo(-560,-338,-640,-400)};
function telhado(cor='#b5523b'){P(cor,()=>{c.moveTo(-440,-488);c.quadraticCurveTo(0,-660,440,-488);c.quadraticCurveTo(452,-470,430,-466);c.quadraticCurveTo(0,-610,-430,-466);c.quadraticCurveTo(-452,-470,-440,-488)},1)}
// prog 0..1 constrói tábua por tábua; porta 0 aberta, 1 fechada
function arca(x,y,s,t,o={}){const p=o.prog??1,n=12,k=i=>mola(p*n,i,1);em(x,y,s,()=>{
  if(p<1){for(let i=-5;i<=5;i++)L('#8a5a34',13,()=>{const a=i*106;c.moveTo(a*.82,-10+Math.abs(i)*-3);c.quadraticCurveTo(a*1.02,-150,a*1.1,-330-(Math.abs(i)>4?40:0))},.5);L('#8a5a34',18,()=>{c.moveTo(-430,-12);c.quadraticCurveTo(0,14,430,-12)},1)}
  for(let i=8;i<11;i++){const q=k(i);if(q>0){const Y=-330-(i-8)*52;P(i%2?'#e6b878':'#dcaa68',()=>c.roundRect(-400*q,Y-54,800*q,56,6),.6)}}
  if(p>=1||k(10)>=1){for(const a of[-270,270])P('#4b3140',()=>c.roundRect(a-52,-456,104,86,12),0);for(const a of[-270,270])brilho(a,-413,90,'255,200,110',o.luz??.25);P('#4b3140',()=>c.roundRect(-82,-468,164,136,[70,70,8,8]),0);if(o.janela){c.save();c.beginPath();c.roundRect(-82,-468,164,136,[70,70,8,8]);c.clip();o.janela();c.restore()}L('#8a5a34',11,()=>c.roundRect(-82,-468,164,136,[70,70,8,8]));for(const a of[-270,270])L('#8a5a34',9,()=>c.roundRect(a-52,-456,104,86,12))}
  if(k(11)>0)em(0,(1-k(11))*-160,1,()=>{P('#c96b4a',()=>{c.moveTo(-440,-478);c.quadraticCurveTo(0,-660,440,-478);c.quadraticCurveTo(0,-520,-440,-478)});for(let i=0;i<3;i++)L('rgba(110,40,40,.25)',6,()=>{const d=i*26;c.moveTo(-330+d*3,-520+i*2);c.quadraticCurveTo(0,-618+d,330-d*3,-520+i*2)})});
  c.save();c.beginPath();casco();c.clip();for(let i=0;i<8;i++){const q=k(i);if(q<=0)continue;const Y=-i*52+6;P(i==0?PICHE:i%2?MEL:MEL2,()=>c.roundRect(-660,Y-56+(1-q)*-60,1320,55,4),.5);if(q>=1)for(let j=0;j<9;j++){const a=-620+j*150+(i%2)*70;L('rgba(80,40,30,.3)',4,()=>{c.moveTo(a,Y-54);c.lineTo(a,Y-3)});P('rgba(80,40,30,.45)',()=>{el(a-9,Y-30,3.5);el(a+9,Y-30,3.5)},0)}}c.restore();
  if(k(7)>=1){L('#a8703a',20,()=>{c.moveTo(-640,-400);c.quadraticCurveTo(-560,-338,-470,-330);c.lineTo(470,-330);c.quadraticCurveTo(560,-338,640,-400)},1);
   P('#2f1d33',()=>c.roundRect(-116,-272,232,258,[60,60,0,0]),0);if(o.dentro)o.dentro();const f=o.porta||0;if(f>0){c.save();c.beginPath();c.roundRect(-116,-272,232,258,[60,60,0,0]);c.clip();em(0,(1-f)*-262,1,()=>{P('#a8703a',()=>c.rect(-116,-272,232,260),.4);for(const a of[-70,-24,24,70])L('rgba(70,35,30,.4)',5,()=>{c.moveTo(a,-272);c.lineTo(a,-12)});L('#7c4d2b',17,()=>{c.moveTo(-104,-222);c.lineTo(104,-222);c.moveTo(-104,-62);c.lineTo(104,-62);c.moveTo(-100,-62);c.lineTo(100,-222)})});c.restore()}
   L('#7c4d2b',14,()=>{c.moveTo(-116,-14);c.lineTo(-116,-212);c.arcTo(-116,-272,-56,-272,60);c.lineTo(56,-272);c.arcTo(116,-272,116,-212,60);c.lineTo(116,-14)},.6)}},o.gira||0)}
function onda(cor,y,amp,v,t,fr=.011){P(cor,()=>{c.moveTo(-220,H+300);for(let x=-220;x<=W+220;x+=20)c.lineTo(x,y+sin(x*fr+t*v)*amp+sin(x*fr*2.1-t*v*.6)*amp*.3);c.lineTo(W+220,H+300)},1.4)}
function nuvem(x,y,s,cor='#fff',som=1){em(x,y,s,()=>P(cor,()=>{el(0,0,120,52);el(-52,-38,58);el(22,-56,74);el(86,-20,52)},som))}
function chuva(t,a,n=130){if(a<=0)return;c.save();c.globalAlpha=a;L('#a9d4ec',6,()=>{for(let i=0;i<n;i++){const v=900+rnd(i)*500,y=(rnd(i+7)*1300+t*v)%1300-120,x=rnd(i+30)*2100-60-y*.12;c.moveTo(x,y);c.lineTo(x-5,y+38)}});c.restore()}
function sol(x,y,r,t,a=1){brilho(x,y,r*4,'255,225,140',.7*a);for(let i=0;i<12;i++)em(x,y,1,()=>P('#ffd25e',()=>{c.moveTo(-r*.17,-r*1.22);c.lineTo(0,-r*1.62);c.lineTo(r*.17,-r*1.22)},.3),i*TAU/12+t*.15);P('#ffdc75',()=>el(x,y,r))}
const poeira=(x,y,r,k)=>{if(k<=0||k>=1)return;c.save();c.globalAlpha=1-k;P('#f3e2c4',()=>{for(let i=0;i<10;i++){const a=i*TAU/10;el(x+cos(a)*r*(.4+k),y+sin(a)*r*.6*(.4+k),r*.3*(1-k*.4))}},.4);c.restore()};
function dia(t){CLARO=true;ceu('#6bb9d6','#b5e0dc','#fdeab9',800);sol(230,190,72,t);for(const[i,y,s]of[[0,150,.9],[1,250,.7],[2,110,1]])nuvem((i*760+500+t*14)%2300-180,y,s)}

function corte(t,m){const f=m=='festa',pu=f?26:0,o=(id,e={})=>({id,pula:pu,ritmo:8,f:f?(sin(t*8+id)>0?'canta':0):0,...e});
 P('#5a3527',casco);P('#6d4532',()=>c.rect(-400,-492,800,166),0);
 const q=(x,y,w,h,cor)=>{P(cor,()=>c.roundRect(x,y,w,h,8),0);P('rgba(255,255,255,.07)',()=>{for(let i=1;i<w/60;i++)c.rect(x+i*60,y,5,h)},0);P('#e0b05a',()=>{c.moveTo(x,y+h);for(let i=0;i<=w;i+=16)c.lineTo(x+i,y+h-6-rnd(i+x)*9);c.lineTo(x+w,y+h)},0)};
 const cs=['#8a5a5f','#4f7480','#93693f','#5f7a5a','#7a5a86','#3f6f6d','#a0604a'];
 [[-452,280],[-158,316],[172,280]].forEach(([x,w],i)=>q(x,-172,w,146,cs[i]));[[-548,250],[-284,276],[6,260],[280,268]].forEach(([x,w],i)=>q(x,-326,w,142,cs[i+3]));[[-388,250],[-126,252],[138,250]].forEach(([x,w],i)=>q(x,-484,w,146,cs[(i+5)%7]));
 for(const[a,b]of[[-310,-160],[14,-160],[312,-160],[-424,-314],[-146,-314],[136,-314],[414,-314],[-262,-472],[0,-472]]){L('#3a2230',4,()=>{c.moveTo(a,b);c.lineTo(a+sin(t*1.5)*4,b+14)});P('#ffcf6b',()=>el(a+sin(t*1.5)*4,b+21,8,9),0);brilho(a,b+22,110,f?['255,120,140','120,220,255','255,220,110'][Math.floor(t*4+a)%3<0?0:Math.abs(Math.floor(t*4+a))%3]:'255,200,110',.4)}
 bicho('elefante',-335,-30,.42,t,o(1,{tromba:f?1:.2}));tartaruga(-215,-30,.4,t,o(2));mico(0,-30,.62,t,{danca:f?1:0});if(!f){P('#f4d35e',()=>el(-44,-40,13,6,.5),.3)}bicho('vaca',262,-30,.44,t,o(3));bicho('vaca',378,-30,.42,t,o(4,{vira:1}));
 bicho('leao',-478,-188,.44,t,o(5,f?{}:{f:'dorme'}));bicho('leoa',-372,-188,.42,t,o(6,f?{vira:1}:{vira:1,f:'dorme'}));bicho('leaozinho',-424,-186,.42,t,o(7));
 bicho('zebra',-212,-188,.45,t,o(8));bicho('zebra',-84,-188,.45,t,o(9,{vira:1}));bicho('gato',70,-188,.6,t,o(10));bicho('gato',192,-188,.58,t,o(11,{vira:1}));bicho('cao',342,-188,.6,t,o(12));bicho('cao',480,-188,.56,t,o(13,{vira:1}));
 FAM.slice(0,3).forEach((p,i)=>pessoa({...p,x:-322+i*72,y:-342-Math.abs(sin(t*8+i))*pu*.7,s:.29,blink:pisc(t,i),maoE:f?[-104,-300]:undefined,maoD:f?[104,-300]:undefined,canta:f?1.4:0}));FAM.slice(3).forEach((p,i)=>pessoa({...p,x:-96+i*49,y:-342-Math.abs(sin(t*8+i*1.3))*pu*.7,s:[.28,.28,.27,.28,.27][i],blink:pisc(t,i+3),canta:f?1.4:0}));
 // telhado com alçapão para o pescoço da girafa
 P('#c96b4a',()=>{c.moveTo(-440,-482);c.quadraticCurveTo(0,-640,440,-482);c.quadraticCurveTo(0,-500,-440,-482)});
 P('#4b3140',()=>c.roundRect(258,-545,92,64,8),0);bicho('girafa',256,-346,.52,t,o(14,{pula:f?14:0}));if(!f)em(320,-640,1,()=>{L('#7c4d2b',6,()=>{c.moveTo(34,64);c.lineTo(0,-20)});P('#e2543f',()=>{c.moveTo(-84,-6);c.quadraticCurveTo(-70,-78,0,-80);c.quadraticCurveTo(70,-78,84,-6);c.quadraticCurveTo(56,-24,28,-6);c.quadraticCurveTo(0,-24,-28,-6);c.quadraticCurveTo(-56,-24,-84,-6)});P('#ffd9a0',()=>{c.moveTo(-28,-6);c.quadraticCurveTo(-30,-60,0,-80);c.quadraticCurveTo(30,-60,28,-6);c.quadraticCurveTo(0,-24,-28,-6)},0)},.1+sin(t*2)*.06);
 L('#a8703a',18,()=>{casco()},1)}

const martelo=(x,y,r)=>em(x,y,1,()=>{L('#7c4d2b',11,()=>{c.moveTo(0,0);c.lineTo(0,-74)},1);P('#6f7785',()=>c.roundRect(-34,-100,68,34,7))},r);
const C={
obra(t,a){const f=F,p=.17+.17*suave(t,a.ini+1,f[0].fim)+.68*suave(t,f[3].ini-.2,f[3].fim+.2);dia(t);morro('#9ccf9a',720,50,.003,200);morro('#7dba7f',790,34,.0045,700);for(const[x,s]of[[120,.75],[640,.6]])palmeira(x,850,s,t+x);morro('#e3bd7c',868,12,.004,0);
  const fe=suave(t,f[2].ini-.2,f[2].ini+.8)*(1-suave(t,f[2].fim,f[2].fim+.6));
  arca(1310,900,.86,t,{prog:Math.min(p,1),luz:.15});
  if(fe>0){c.save();c.globalAlpha=fe*.5;const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(255,240,170,1)');g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.beginPath();c.moveTo(610,-10);c.lineTo(850,-10);c.lineTo(960,920);c.lineTo(500,920);c.fill();c.restore()}
  const tra=t>f[0].ini-.6&&t<f[1].ini-.3||t>f[3].ini-.2&&t<f[3].fim+.4,m=tra?Math.abs(sin(t*6.5)):0,z=tra?sin(t*13)*34:0;
  // filho serrando
  P('#a8703a',()=>c.roundRect(1330,800,330,28,6));for(const x of[1370,1610])L('#7c4d2b',14,()=>{c.moveTo(x-28,930);c.lineTo(x,826);c.lineTo(x+28,930)},1);pessoa({...FAM[2],x:1720,y:935,s:.88,blink:pisc(t,2),maoE:[-150+z,-196],olha:-1,olhaY:.5});em(1545+z,762,1,()=>{P('#aab4c0',()=>{c.moveTo(0,0);c.lineTo(-150,26);for(let i=0;i<10;i++)c.lineTo(-150+i*15+(i%2?0:7),i%2?46:36);c.lineTo(0,40)});P('#7c4d2b',()=>c.roundRect(-8,-8,44,56,12))});
  const conv=t>f[1].ini-.4&&t<f[3].ini-.3;pessoa({...NOE,x:730,y:930,s:1.02,blink:pisc(t),olha:conv?-1:.8,olhaY:fe>.3?-1:0,maoD:fe>0?[mix(98,70,fe),mix(-170,-385,fe)]:[112,-150-m*70],maoE:conv?[-88,-128]:[-82,-128],canta:t>f[2].ini&&t<f[2].fim-1.4?boca(t)*2:0});if(!fe)martelo(730+112*1.02,930-(150+m*70)*1.02,.9-m*1.3);
  if(tra)for(let i=0;i<5;i++){const q=(t*2.07+i*.2)%1;P('#f3d187',()=>el(905+cos(i*2)*q*70,745-q*50+q*q*90,7,4),0)}
  const vz=suave(t,f[1].ini-1.1,f[1].ini)-suave(t,f[3].ini-.4,f[3].ini+1.6);if(vz>0){const an=vz<1?sin(t*9):0;pessoa({roupa:'#8a5a94',manga:'#744a7e',cinto:'#e8c26a',pele:'#c28a60',lenco:'#f0e2c4',faixa:'#c4574a',barba:'#5d4038',x:mix(-160,370,vz),y:940,s:.98,anda:an,bob:Math.abs(an)*6,blink:pisc(t,1),olha:1,canta:t>f[1].ini&&t<f[1].fim?boca(t)*2:0,maoD:t>f[1].ini&&t<f[1].fim?[124,-250+sin(t*6)*12]:[82,-128],cabeca:sin(t*3)*.04})}
  const e=suave(t,.2,2);pisca(mix(-120,mix(960,1010,suave(t,2.4,4)),e)+sin(t*1.7)*26,mix(620,mix(610,330,suave(t,2.4,4)),e)-sin(e*Math.PI)*70+cos(t*2.1)*20,1.15,t,{blink:pisc(t),olha:conv?-1:.4,olhaY:.4});
  const s=1-suave(t,2.2,2.7);if(s>0){c.save();c.globalAlpha=s;texto('Pisca',960,200,190,'#ffd25e');texto('e a Arca Barulhenta',960,345,108);c.restore()}},
bichos(t,a){dia(t+20);morro('#9ccf9a',720,50,.003,500);morro('#7dba7f',790,34,.0045,100);morro('#e3bd7c',872,10,.004,0);arca(1370,905,.92,t,{});
  const fila=[['vaca',.95],['vaca',.95],['gato',1.05],['gato',1.05],['passaro',1],['passaro',1],['cao',1.1],['cao',1.1],['girafa',.95],['girafa',.95],['zebra',1],['zebra',1]],esp=[0,250,500,660,820,940,1110,1290,1510,1720,1940,2150];
  pessoa({...FAM[1],x:1745,y:925,s:.92,blink:pisc(t,1),olha:-1,maoE:[-116,-240+sin(t*5)*14]});pessoa({...NOE,x:1590,y:935,s:1,blink:pisc(t),olha:-1,maoE:[-118,-262+sin(t*5)*16]});
  for(let i=11;i>=0;i--){const x=800-esp[i]+(t-a.ini)*235,k=suave(x,1290,1400);if(k>=1||x<-260)continue;c.save();c.globalAlpha=1-suave(x,1350,1400);const[b,s]=fila[i],S=s*(1-k*.42),y=930-k*38-(i%2)*16;if(b=='passaro')passaro(x,650+i%2*70+k*120,S*1.15,t,{id:i,cor:i%2?'#4f9ac4':'#e8604c',asa:i%2?'#3a7ba3':'#c24634'});else bicho(b,x,y,S,t,{id:i,anda:1,pula:5});c.restore()}
  tartaruga(mix(-160,560,(t-a.ini)/7),985,1,t,{anda:1});pisca(1010+sin(t*2)*60,420+cos(t*2.7)*30,1.05,t,{olhaY:.8,blink:pisc(t)})},
porta(t,a){const f=F[5],pop=f.fim+.1,k=suave(t,pop,pop+.22),em1=mola(t,a.ini+.1,.8),fo=t<pop?Math.max(0,sin((t-a.ini)*7.5)):0;dia(t+30);morro('#7dba7f',800,20,.0045,100);
  const tr=t>pop&&t<pop+.4?sin(t*70)*9*(1-(t-pop)/.4):fo*3;cam(1,960+tr,540,()=>{
  arca(960,985,2.05,t,{dentro(){const s=mix(1,.42,k);em(0,-14+fo*3-k*16,s,()=>{const sq=1-fo*.03;c.scale(sq,1/sq);
    P('#758c9f',()=>el(0,-140,124,130),.6);for(const l of[-1,1]){P('#8fa6b8',()=>c.roundRect(l*52-31,-104,62,108,18),.6);for(const j of[-14,2,18])P('#f3e6d2',()=>el(l*52+j-2,-3,7,6),0)}
    em(0,-176,1.02,()=>CAB.elefante(t*2,{f:t>pop?0:'triste',tromba:.5+.5*sin(t*4),olha:sin(t*1.5)}),sin(t*7.5)*.05)})}});
  if(k>.02)poeira(960,740,330,(t-pop)/.9);
  morro('#e3bd7c',972,6,.004,0);
  const e=suave(t,a.ini,a.ini+.8),w=e<1?sin(t*10):0,ps=t<pop,jo=!ps?Math.abs(sin((t-pop)*7))*34:0;
  pessoa({...NOE,x:mix(-150,565,e)+fo*16+(ps?0:-14),y:990-jo,s:1.3,anda:w,gira:ps?.1+fo*.07:0,maoD:ps?[128,-215]:[104,-320],maoE:ps?[60,-190]:[-104,-320],olha:1,blink:pisc(t),humor:0,canta:ps?0:2});
  bicho('cao',mix(2100,1395,e)-fo*16,1000-jo*.7,1.65,t,{vira:1,anda:w?1:0,id:3,incl:ps?fo*.1:0,f:ps?0:'canta'});
  if(ps&&fo>.4)for(const[x,y]of[[640,520],[1290,520]])for(let i=0;i<3;i++)P('#8fd3f0',()=>el(x+(x<960?-1:1)*(i*26+fo*30),y-i*30,7,11,(x<960?-1:1)*.7),.2);
  pisca(1330+sin(t*3)*20,300+cos(t*2.6)*22,1.15,t,{olha:-1,olhaY:.8,blink:pisc(t)})})},
chuva(t,a){CLARO=t<F[6].ini+1.2;const c0=suave(t,F[6].ini+.4,F[6].ini+1.7),ag=suave(t,F[6].ini+1.9,F[6].fim+.6);ceu('#6bb9d6','#b5e0dc','#fdeab9',800);if(c0>0){c.save();c.globalAlpha=c0;ceu('#38476f','#5f739a','#93a9b8',800);c.restore()}
  morro('#7fae93',740,46,.003,500);morro('#5f957c',800,30,.0045,100);morro(ag>0?'#b59a78':'#d0ae78',880,8,.004,0);
  for(let i=0;i<6;i++)nuvem(mix(i%2?2300:-400,150+i*330,suave(t,F[6].ini-.3+i*.08,F[6].ini+1.5+i*.08))+sin(t+i)*16,130+i%3*55,1.35,['#8b93b3','#767fa3','#9aa2bf'][i%3]);
  const gi=sin(t*1.6)*.045*ag;onda('#4f86ad',mix(1180,800,ag),16,1.5,t);arca(960,mix(905,858,ag)+sin(t*1.9)*12*ag,.98,t,{porta:mola(t,F[6].ini+.1,.7),gira:gi,luz:.25+.6*c0});poeira(960,890,170,(t-F[6].ini-.35)/.7);
  onda('#3d6f9c',mix(1230,868,ag),18,-1.8,t+2);onda('#305a86',mix(1280,950,ag),16,1.6,t+5);
  chuva(t,suave(t,F[6].ini+1.4,F[6].ini+2));const g=suave(t,F[6].ini+1.4,F[6].ini+2);if(g>0&&ag<.7)for(let i=0;i<14;i++){const q=(t*2+rnd(i))%1;c.save();c.globalAlpha=(1-q)*g;L('#cfe9f5',4,()=>c.ellipse(rnd(i+Math.floor(t*2+rnd(i)))*1900,930+rnd(i)*60,q*34,q*9,0,0,TAU));c.restore()}
  if(t<F[6].ini+2.2)pisca(mix(620,960,suave(t,F[6].ini+1.1,F[6].ini+2.1)),mix(400,520,suave(t,F[6].ini+1.1,F[6].ini+2.1)),mix(1,.3,suave(t,F[6].ini+1.4,F[6].ini+2.1)),t,{olhaY:-1,blink:pisc(t)})},
casa(t,a){const v=(t-a.ini)/(a.fim-a.ini),d=Math.min(40,1+Math.floor(suave(t,F[7].ini-.2,F[7].fim-.2)*39.99)),n=.5+.5*sin(v*Math.PI*10);ceu(['#2a3560','#4a5c8c'][n>.5?1:0],'#5f739a','#8aa0b4',800);c.save();c.globalAlpha=n;ceu('#1c2650','#33457a','#5a7196',800);c.restore();
  for(let i=0;i<6;i++)nuvem(120+i*350+sin(t+i)*18,70+i%2*45,1.2,['#7680a4','#666f95'][i%2]);chuva(t,.75,90);onda('#4f86ad',800,16,1.5,t);
  em(960,960+sin(t*1.8)*9,1.36,()=>corte(t,'calma'),sin(t*1.5)*.025);onda('#3d6f9c',935,14,-1.8,t+2);onda('#305a86',1000,12,1.6,t+5);
  em(1660,250,1,()=>{P('#fff3d6',()=>c.roundRect(-130,-92,260,184,24));P('#e2543f',()=>c.roundRect(-130,-92,260,56,[24,24,0,0]),0);texto('DIA',0,-62,44,'#fff6dd','#a8372a',.12);c.save();c.font='800 122px Baloo';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4b3140';c.fillText(d,0,38);c.restore()},.05+sin(t*2)*.02);
  pisca(250+sin(t*2)*30,300+cos(t*2.4)*26,1,t,{olha:1,olhaY:.6,blink:pisc(t)})},
medo(t,a){const f8=F[8],f9=F[9],po=suave(t,f9.ini-.2,f9.ini+1.2),lz=suave(t,f9.ini+.9,f9.ini+2),ca=t>f9.ini+1.3,z=mix(1,1.22,suave(t,a.ini+.5,f9.fim));
  cam(z,960,540+(z-1)*330,()=>{em(960,560,1,()=>{c.translate(-960,-560);c.fillStyle='#5f4a5c';c.fillRect(-200,-200,2400,1500);for(let i=0;i<11;i++)P(i%2?'#6b5366':'#64505f',()=>c.roundRect(-160+i*205,-60,198,1000,6),.4);
   P('#1b2650',()=>el(1560,300,92),0);c.save();c.beginPath();el(1560,300,92);c.clip();L('#a9d4ec',5,()=>{for(let i=0;i<16;i++){const y=(rnd(i)*220+t*500)%220+190,x=1470+rnd(i+5)*180;c.moveTo(x,y);c.lineTo(x-3,y+26)}});c.restore();L('#8a5a34',20,()=>el(1560,300,92),1);P('#6b4436',()=>c.roundRect(-160,40,2300,54,10));
   P('#c9984f',()=>{c.moveTo(-200,1300);for(let x=-200;x<2200;x+=60)c.lineTo(x,836+sin(x*.012)*14);c.lineTo(2200,1300)});for(let i=0;i<90;i++)L(['#e6bb62','#b5823e','#f3d187'][i%3],6,()=>{const x=rnd(i)*2100-60,y=865+rnd(i+40)*230;c.moveTo(x,y);c.lineTo(x+(rnd(i+8)-.5)*90,y-16*rnd(i+2)-4)});
   bicho('leao',420,890,1.9,t*.6,{f:'dorme',id:1});bicho('leoa',1500,890,1.85,t*.6,{f:'dorme',id:2,vira:1});for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;c.save();c.globalAlpha=sin(q*Math.PI)*.8;texto('z',1200+q*70,520-q*190,40+q*50,'#dfe6ff','#2a1747',.14);c.restore()}
   const cx=930,cy=915;bicho('leaozinho',cx,cy,2.15,t,{id:4,f:ca?0:'triste',choro:ca?0:suave(t,f8.ini,f8.ini+.6),olhaY:po>.1?(po>.95?-.1:-1):.3,olha:0,vesgo:po>.97,incl:ca?.06*sin(t*3):sin(t*13)*.025})},sin(t*1.4)*.018)});
  const zx=x=>960+(x-960)*z,zy=y=>540+(y-540-(z-1)*330)*z,px=mix(1500,zx(1017),po),py=mix(230,zy(668),po)-sin(po*Math.PI)*90+sin(t*2.4)*(6-4*po);
  escuro('#0d0b2b',.8-lz*.38,[[px,py+40,360+lz*900,.9],[zx(1020),zy(720),300,.55],[1560,300,170,.35]]);pisca(px,py,mix(1.05,.56,po),t,{asas:mix(1,.62,po),luz:.4+.1*sin(t*4),halo:mix(.9,.55,po),olha:po<.9?-1:0,olhaY:.9,canta:t>f9.ini+2.1&&t<f9.fim?boca(t)*1.5:0,blink:pisc(t)})},
pomba(t,a){CLARO=true;const f=F,cl2=suave(t,a.ini,f[10].fim),so=suave(t,f[12].ini-.6,f[12].ini+1.2),so1=f[11].ini+1.15,vo=suave(t,so1,f[11].fim+.9),vt=suave(t,f[12].ini-1,f[12].ini+1.5),z=mix(mix(1,1.45,suave(t,f[11].ini-.5,f[11].ini+.5)),1,suave(t,so1+.3,so1+1.5)),z2=z+.65*suave(t,f[12].ini+.6,f[12].ini+1.9);
  cam(z2,mix(960,1220,cl((z2-1)*1.8)),mix(540,455,cl((z2-1)*1.8)),()=>{ceu('#6d86ae','#a9bfce','#dfe3d8',800);c.save();c.globalAlpha=so;ceu('#6bb9d6','#bfe6de','#ffe9b0',800);c.restore();if(so>0)sol(430,mix(420,210,so),76,t,so);chuva(t,1-suave(t,a.ini,f[10].ini+.8),70);
   for(let i=0;i<6;i++)nuvem(100+i*370+(i%2?1:-1)*(cl2*260+so*320),110+i%3*60,1.15,i%2?'#e9edf2':'#d5dce8');
   onda('#8cc4cf',770,10,.9,t);for(let i=0;i<9;i++)L('rgba(255,255,255,.5)',6,()=>{const x=(i*250+t*20)%2200-100;c.moveTo(x,792+i%3*8);c.lineTo(x+70,792+i%3*8)});
   const gi=sin(t*1.1)*.018,ay=880+sin(t*1.3)*8,no={...NOE,s:.5,x:8,y:-242,blink:pisc(t)};arca(1240,ay,.95,t,{porta:1,gira:gi,luz:.2,janela(){P('#7a5a4a',()=>c.rect(-90,-480,180,160),0);pessoa({...no,olha:-1,olhaY:t>so1?-.6:0,maoE:t>f[11].ini-.4&&t<so1+.7?[-108,-270]:[-82,-150],canta:t>f[12].ini+1.2?1.6:0})}});
   if(t>f[11].ini-.6&&t<so1)pomba(1172+sin(t)*2,452,.62,t,{voa:0,vira:1});
   if(t>=so1&&vt<=0){const x=mix(1172,-160,vo),y=mix(452,190,vo)-sin(vo*Math.PI)*70;pomba(x,y,.62+.28*sin(vo*Math.PI),t,{vira:1})}
   if(vt>0){const x=mix(-160,1115,vt),y=mix(150,440,vt)-sin(vt*Math.PI)*50;pomba(x,y,mix(1,.72,vt),t,{folha:1});for(let i=0;i<6;i++){const q=(t*.9+i/6)%1;c.save();c.globalAlpha=vt*(1-q);P('#fff2c9',()=>el(x-40-q*110+rnd(i)*30,y+(rnd(i+4)-.5)*90,5),0);c.restore()}}
   onda('#6fb0c2',885,11,-1.1,t+2);onda('#5698b0',970,10,1,t+5);pisca(1500+sin(t*2)*18,420+cos(t*2.4)*20,.8,t,{olha:-1,blink:pisc(t)})})},
festa(t,a){CLARO=true;const z=mix(1.04,1.5,suave(t,F[13].ini+1.2,F[13].fim-.4))+Math.abs(sin(t*4))*.012;ceu('#6bb9d6','#bfe6de','#ffe9b0',800);sol(190,170,64,t);cam(z,960,mix(540,730,suave(t,F[13].ini+1.2,F[13].fim-.4)),()=>{onda('#8cc4cf',800,12,1.5,t);em(960,960-Math.abs(sin(t*8))*7,1.36,()=>corte(t,'festa'),sin(t*4)*.03);
   c.save();c.globalAlpha=.2;P('#fff2a8',()=>{c.moveTo(930,735);c.lineTo(990,735);c.lineTo(1090,922);c.lineTo(830,922)},0);c.restore();onda('#6fb0c2',938,12,-1.8,t+2)});
  for(let i=0;i<70;i++){const y=(rnd(i)*1200+(t-a.ini)*(170+rnd(i+5)*150))%1200-60;em(rnd(i+9)*W+sin(t*2+i)*30,y,1,()=>P(['#e2543f','#ffd25e','#4f9ac4','#7dba7f','#c77bb4'][i%5],()=>c.rect(-10,-6,20,12),.3),t*3+i)}
  for(let i=0;i<8;i++){const q=(t*.5+rnd(i))%1;notas(t,i,120+i*240,560-q*380,sin(q*Math.PI))}pisca(330+sin(t*8)*40,330+Math.abs(sin(t*8))*-50,1.1,t,{canta:1.5,gira:sin(t*8)*.25})},
arco(t,a){CLARO=true;const p=suave(t,F[14].ini-.2,F[14].fim-.5);ceu('#7cc6e0','#c4e8e0','#fff0c4',800);sol(1720,170,62,t);
  const co=['#e2543f','#f08a3c','#ffd25e','#7dba6a','#4f9ac4','#5a62b0','#8a5aa8'];c.save();c.globalAlpha=.88;co.forEach((k,i)=>{if(p>0)L(k,33,()=>c.arc(960,900,790-i*32,Math.PI,Math.PI*(1+p)))});c.restore();if(p>0&&p<1)brilho(960+cos(Math.PI*(1+p))*695,900+sin(Math.PI*(1+p))*695,190,'255,240,180',1);
  nuvem(120,250,.9);nuvem(1500,130,.7);morro('#a9b7a5',640,60,.0026,900);P('#b9a48c',()=>{c.moveTo(480,900);c.quadraticCurveTo(820,560,1000,590);c.quadraticCurveTo(1160,570,1500,900)});arca(985,660,.5,t,{luz:.2});
  morro('#8cc98a',765,26,.004,300);morro('#74b678',850,16,.005,900);for(let i=0;i<26;i++){const q=mola(t,a.ini+.6+rnd(i)*2.4,.6),x=rnd(i+3)*1900,y=880+rnd(i+13)*150;if(q>0)em(x,y,q*.9,()=>{L('#4f8a5a',5,()=>{c.moveTo(0,0);c.lineTo(0,22)});P(['#fff','#ffd25e','#f29aa8'][i%3],()=>{for(let k=0;k<5;k++)el(cos(k*TAU/5)*10,sin(k*TAU/5)*10,7)},.3);P('#f08a3c',()=>el(0,0,6),0)})}
  const v={olhaY:-.8};bicho('elefante',170,850,.8,t,{id:1,tromba:1});bicho('girafa',1690,850,.88,t,{id:2,vira:1});bicho('zebra',1400,765,.5,t,{id:8,vira:1});
  FAM.forEach((q,i)=>pessoa({...q,x:560+i*114,y:905+(i%2)*22,s:i==0?.84:.76-(i%3)*.02,blink:pisc(t,i),...v,olha:.3,maoE:i%3==0?[-108,-300+sin(t*3+i)*10]:[-82,-128],maoD:i%3==1?[108,-300+sin(t*3+i)*10]:[82,-128]}));
  bicho('leao',300,950,.78,t,{id:5});bicho('leaozinho',455,962,.9,t,{id:7,pula:16,ritmo:5});bicho('vaca',1610,955,.68,t,{id:3,vira:1});mico(1460,960,.8,t,{danca:.7});tartaruga(1800,975,.8,t,{vira:1});pomba(mix(300,700,(t-a.ini)/9),330,.75,t,{folha:1});passaro(1330,400,.6,t,{vira:1,cor:'#4f9ac4',asa:'#3a7ba3'});
  pisca(1050+sin(t*1.6)*50,455+cos(t*2.2)*26,.95,t,{olhaY:-.5,blink:pisc(t)})},
refrao(t,a){const f2=F[17],fi=suave(t,f2.fim+.4,f2.fim+1.1);ceu('#3d4f96','#a86f9e','#ffbf86');estrelas(t,40,300);c.save();c.globalAlpha=.8;['#e2543f','#f08a3c','#ffd25e','#7dba6a','#4f9ac4','#5a62b0','#8a5aa8'].forEach((k,i)=>L(k,30,()=>c.arc(960,960,800-i*29,Math.PI,TAU)));c.restore();
  morro('#7a6699',740,40,.0032,300);arca(960,800,.42,t,{porta:1,luz:.7});morro('#4d5a86',800,24,.004,700);morro('#35466e',890,22,.005,200);moitas('#3a6670',950,0);bicho('leaozinho',300,960,1.25,t,{id:3,pula:14,ritmo:4});mico(1610,960,1.05,t,{danca:.8});
  const bate=q=>.5+.5*sin((t-a.ini)*2.4*Math.PI+q);for(let i=0;i<16;i++){const l=i%2,k=i>>1,x=(l?1290:90)+(k%4)*165+rnd(i)*50,y=(k<4?330:590)+(k%2)*85+rnd(i+21)*45,q=mola(t,a.ini+.5+i*.11,.6);pisca(x+sin(t+i)*28,y+cos(t*1.3+i)*22,.4*q||.01,t+i,{amigo:1,luz:bate(i%2*Math.PI),blink:pisc(t,i)})}
  pisca(960,mix(540,430,fi)+sin(t*2.4)*18,mix(1.9,1.25,fi),t,{luz:bate(0),canta:boca(t)*2,blink:t>F[16].ini&&t<F[16].fim?bate(0)<.25:pisc(t),halo:1.05});
  if(fi>0){c.save();c.globalAlpha=fi;texto('Toda chuva passa!',960,735,120,'#ffd25e');texto('História contada na Bíblia em Gênesis 6 a 9',960,850,50);c.restore()}}
};
// miniatura do YouTube
function miniatura(){c=X0;c.setTransform(1,0,0,1,0,0);const t=1.9;dia(3);arca(1290,1130,2.5,t,{dentro(){em(0,-14,1,()=>{P('#758c9f',()=>el(0,-140,124,130),.6);for(const l of[-1,1])P('#8fa6b8',()=>c.roundRect(l*52-31,-104,62,108,18),.6);em(0,-172,1.06,()=>CAB.elefante(2.2,{f:'triste',tromba:.9,olha:-.6}),.06)})}});
 pisca(400,680,3,1.96,{luz:.8,olha:1,olhaY:.1,halo:.8});for(const[x,y]of[[925,560],[1660,560]])for(let i=0;i<3;i++)P('#8fd3f0',()=>el(x+(x<1200?-1:1)*i*34,y-i*38,12,19,(x<1200?-1:1)*.7),.3);
 texto('ENTALOU!',610,215,250,'#ffd25e');return cv.toDataURL('image/jpeg',.95).slice(23)}
