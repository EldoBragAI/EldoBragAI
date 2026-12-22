// Cenas de "Pisca e a Noite Mais Clara". quadro(t) é função pura do tempo; os tempos vêm da narração (tempos.json).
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

const C={
abertura(t,a){const z=mix(1,1.12,suave(t,2.2,a.fim));cam(z,960,540-(z-1)*200,()=>{ceu();estrelas(t);lua(1560,210,92);morro('#5a4a8c',720,46,.0032,300);morro('#3f3a78',800,40,.0041,900);
   casa(420,790,120,90,'#4d4484',{j:[[40,48]]});casa(520,800,90,130,'#554a8e',{domo:1,j:[[45,82]]});casa(1500,812,110,80,'#4d4484',{j:[[60,40]]});palmeira(300,850,.85,t);palmeira(1730,870,1.05,t+2);
   morro('#26315c',905,30,.005,200);moitas('#2c5560',950,0);});
  const e=suave(t,.2,2.3),x=mix(-120,960,e)+sin(t*1.7)*40*e,y=mix(760,mix(660,500,suave(t,2.2,3.4)),e)+cos(t*2.1)*24-sin(e*Math.PI)*90;
  for(let i=1;i<26;i++){const q=t-i*.045,E=suave(q,.2,2.3);if(q<0)continue;brilho(mix(-120,960,E)+sin(q*1.7)*40*E,mix(760,mix(660,500,suave(q,2.2,3.4)),E)+cos(q*2.1)*24-sin(E*Math.PI)*90+40,34-i,'255,210,110',.5*(1-i/26)*(1-suave(t,1.9,2.4)))}
  const p=mola(t,5.4,.7);pisca(x,y,mix(1.15,1.95,suave(t,2.2,3.4)),t,{blink:pisc(t),luz:t>5.4&&t<7.8?.5+.5*sin(t*9):undefined,halo:1+p*.25});
  const s=1-suave(t,2.1,2.6);if(s>0){c.save();c.globalAlpha=s;texto('Pisca',960,215,190,'#ffd25e');texto('e a Noite Mais Clara',960,360,104);c.restore()}},
estrada(t,a){const d=(t-a.ini)*95;ceu('#161c4a','#4a3f86','#e08a6c');estrelas(t,60,480,-d*.05);lua(1500-d*.02,190,84);morro('#6a5597',690,50,.003,d*.15);
   const bx=1500-d*.22;for(const[q,w,h,k]of[[0,90,70,0],[80,110,120,1],[180,80,80,0],[250,120,100,1],[360,90,66,0]])casa(bx+q,735,w,h,'#54488a',{domo:k,j:[[w/2,h*.55]]});
   morro('#453d7c',775,34,.0043,d*.4);for(let i=0;i<4;i++)palmeira(((i*760-d*.7)%3040+3040)%3040-400,830,.8+.2*rnd(i),t+i);
   P('#b98a72',()=>c.rect(-10,838,W+20,300));for(let i=0;i<16;i++){const x=((i*170+rnd(i)*90-d*1.35)%2600+2600)%2600-200;P('#a17562',()=>el(x,866+rnd(i+4)*60,24+rnd(i)*20,8),0)}
   const y=905,w=sin(t*5);c.save();c.globalAlpha=.25;P('#2a1747',()=>{el(840,y,230,20);el(1290,y,110,16)},0);c.restore();
   em(800,y-205+Math.abs(w)*5,.86,()=>pessoa({...MARIA,x:0,y:62,sentada:1,blink:pisc(t),humor:t<a.ini+4.6?0:0,maoE:[-34,-112],maoD:[44,-108],olha:1,cabeca:.05*w}));
   burro(820,y,1.02,t);em(800,y-205+Math.abs(w)*5,.86,()=>{P(MARIA.roupa,()=>{c.moveTo(-88,14);c.quadraticCurveTo(0,-26,92,14);c.quadraticCurveTo(104,84,86,112);c.quadraticCurveTo(0,130,-76,112);c.quadraticCurveTo(-98,70,-88,14)},.6)});
   L('#e8c26a',7,()=>{c.moveTo(1040,y-330);c.quadraticCurveTo(1130,y-170,1228,y-150)});
   pessoa({...JOSE,x:1310,y,s:1.05,anda:w,bob:Math.abs(w)*7,blink:pisc(t,1),maoE:[-80,-138],maoD:[96,-150],cajado:1,olha:.6,cabeca:.04*w});
   moitas('#2f5d62',985,d*1.8,10);
   const px=mix(-100,470,suave(t,a.ini+.3,a.ini+2.2)),py=440+sin(t*2.4)*46;pisca(px,py,1.05,t,{blink:pisc(t),olha:1,olhaY:.4})},
belem(t,a){ceu('#141a45','#3a3678','#9b5c79');estrelas(t,50,320);casa(-60,700,260,300,'#5b4c88',{j:[[170,190]]});casa(1700,700,300,330,'#5b4c88',{domo:1,j:[[90,210]]});
   const tq=fala(6).ini,n=fala(7).ini;P('#7a6699',()=>c.rect(-10,690,W+20,20),0);
   for(const[i,x,w,h,cor]of[[0,150,480,520,'#c08c74'],[1,720,480,600,'#d3a27f'],[2,1290,480,500,'#b97f72']]){casa(x,850,w,h,cor,{domo:i==1});for(let k=0;k<7;k++)L('rgba(90,45,60,.2)',6,()=>{const q=x+40+rnd(k+i*9)*(w-120),y=850-h+50+rnd(k*3+i)*(h-120);c.moveTo(q,y);c.lineTo(q+46,y+2)});
     P('#6b3b34',()=>{const m=x+w*.7;c.moveTo(m-70,860);c.lineTo(m-70,640);c.arc(m,640,70,Math.PI,0);c.lineTo(m+70,860)},.6);for(const k of[-34,0,34])L('rgba(40,15,25,.4)',4,()=>{c.moveTo(x+w*.7+k,582+Math.abs(k)*.5);c.lineTo(x+w*.7+k,858)});P('#e8c26a',()=>el(x+w*.7-46,740,9),.3);
     const ac=suave(t,tq+.3+i*.5,tq+.7+i*.5),jx=x+w*.3,jy=850-h+185;P('#3a2445',()=>c.roundRect(jx-82,jy-92,164,176,[80,80,8,8]),0);c.save();c.globalAlpha=ac;P('#ffcf6b',()=>c.roundRect(jx-82,jy-92,164,176,[80,80,8,8]),0);c.restore();brilho(jx,jy,190,'255,190,90',ac*.35);
     const q=mola(t,n+[0,1.25,.6][i],.5);if(q>0){c.save();c.beginPath();c.roundRect(jx-82,jy-92,164,176,[80,80,8,8]);c.clip();pessoa({...[{roupa:'#4f7a86',pele:'#a56a43',cabelo:'#d9d0cc',franja:'#d9d0cc'},{roupa:'#8a5a94',pele:'#7d4b2e',lenco:'#e6dcc2',faixa:'#3f7f7c',barba:'#5d4038'},{roupa:'#a34d4d',pele:'#c28a60',cabelo:'#452a24',franja:'#452a24'}][i],x:jx,y:jy+290+(1-q)*220,s:.86,humor:'triste',cabeca:sin((t-n)*9)*.13,blink:pisc(t,i)});c.restore()}
     P('#8a5745',()=>c.roundRect(jx-96,jy+80,192,20,6),.5)}
   P('#8f6f7c',()=>c.rect(-10,850,W+20,300));for(let i=0;i<22;i++)P(i%2?'#846473':'#9a7a86',()=>c.roundRect((i%11)*182-20+(i>10?80:0),868+(i>10?62:0),160,44,14),0);
   const w=t<a.ini+1?sin(t*8):0,e=suave(t,a.ini,a.ini+1),tr=suave(t,n,n+.5),bt=t>tq-.75&&t<tq-.05?Math.abs(sin((t-tq+.75)*13.5))*16:0;
   pessoa({...JOSE,x:mix(440,712,e),y:918,s:1.02,anda:w,maoD:[bt||t<tq?96+bt:92,t>tq-.9&&t<tq+3?-238:-130],humor:tr>.5?'triste':0,blink:pisc(t),olha:.6,olhaY:-.6});
   pessoa({...MARIA,x:mix(200,492,e),y:925,s:.98,anda:-w,maoE:[-40,-140],maoD:[40,-134],humor:tr>.5?'triste':0,blink:pisc(t,1),olha:.6,olhaY:-.5});
   pisca(1190+sin(t*2)*30,600+cos(t*2.6)*26,.95,t,{olha:-1,olhaY:tr>.5?.6:0,blink:pisc(t,3)})},
estabulo(t,a){const ac=fala(11).fim-.75,B=a.nasc,lz=suave(t,ac,ac+1.1),esc=suave(t,a.esc-.3,a.esc+.9)*(1-lz*.82),be=mola(t,B+.25,.9),z=mix(1,1.16,suave(t,B,B+4))+.03*sin(t*.4);
  cam(z,960+(z-1)*-60,540+(z-1)*520,()=>{c.fillStyle='#7c5550';c.fillRect(-200,-200,2400,1500);
   for(let i=0;i<46;i++){const x=(i%10)*215-90+(Math.floor(i/10)%2)*105,y=Math.floor(i/10)*150-10;P(['#8a6058','#926a60','#7f5852'][i%3],()=>c.roundRect(x,y,198,134,30),.35)}
   P('#1b2150',()=>{c.moveTo(1420,520);c.lineTo(1420,270);c.arc(1540,270,120,Math.PI,0);c.lineTo(1660,520)},0);c.save();c.beginPath();c.moveTo(1420,520);c.lineTo(1420,270);c.arc(1540,270,120,Math.PI,0);c.lineTo(1660,520);c.clip();for(let i=0;i<9;i++)P('#fff2c9',()=>el(1435+rnd(i)*210,175+rnd(i+7)*300,3+rnd(i)*3),0);const es=B&&t>B?mola(t,B+.5,.9):0;brilho(1540,270,150*es,'255,235,170',1);if(es>0)P('#fff0b8',()=>{for(let q=0;q<16;q++){const A=q*TAU/16-Math.PI/2,R=(q%2?12:q%4?30:54)*es;c[q?'lineTo':'moveTo'](1540+cos(A)*R,270+sin(A)*R)}},0);c.restore();P('#5f3d3c',()=>c.roundRect(1395,512,290,26,8));
   for(const x of[70,1800])P('#5a382f',()=>c.roundRect(x,-60,62,960,10));P('#6b4436',()=>c.roundRect(-100,30,2150,62,12));
   P('#c9984f',()=>{c.moveTo(-200,1300);c.lineTo(-200,810);for(let x=-200;x<2200;x+=60)c.lineTo(x,800+sin(x*.011)*13);c.lineTo(2200,1300)});for(let i=0;i<90;i++)L(['#e6bb62','#b5823e','#f3d187'][i%3],6,()=>{const x=rnd(i)*2100-60,y=835+rnd(i+40)*250;c.moveTo(x,y);c.lineTo(x+(rnd(i+8)-.5)*90,y-16*rnd(i+2)-4)});
   boi(330,868,1.02,t);const pl=t<a.esc?26:0;ovelha(1610,880,1.15,t,{pula:pl,vira:1,chifre:0});
   const e=suave(t,a.ini+.5,a.ini+3),w=e<1&&e>0?sin(t*7):0,hum=be>.5?0:esc>.4?'triste':0;
   pessoa({...JOSE,x:mix(2150,1290,e),y:905,s:1.02,anda:w,bob:Math.abs(w)*6,blink:pisc(t),olha:-1,olhaY:be>.5?.9:0,cabeca:be>.5?-.09:0,maoE:be>.5?[-70,-190]:[-82,-128],humor:hum});
   if(be<=0||t<B+.1)pessoa({...MARIA,x:mix(1950,1060,e),y:915,s:1,anda:-w,blink:pisc(t,1),olha:-1,maoE:[-42,-138],maoD:[42,-134],humor:hum});
   else pessoa({...MARIA,x:700,y:930,s:1,blink:pisc(t,1),olha:1,olhaY:.9,cabeca:.12,maoE:[-30,-140],maoD:[92,-172]});
   manjedoura(1000,945,1.02,t,be)});
  const px=mix(mix(760,960,suave(t,a.esc,a.esc+1)),1010,suave(t,B,B+1)),py=mix(mix(330,350,suave(t,a.esc,a.esc+1)),300,suave(t,B,B+1))+sin(t*2.3)*22;
  escuro('#0d0b2b',.38+esc*.52-lz*.3,[[px,py,300+lz*1500,.95],[1540,300,260,.35*(1-esc)],[960,740,be*760,1]]);
  brilho(960,790,620*be,'255,205,110',.24+.04*sin(t*2));const pulso=t>ac&&t<ac+1.2?sin((t-ac)/1.2*Math.PI):0;
  if(pulso)for(let i=0;i<12;i++){const A=i*TAU/12+t*.3,r=150+pulso*230;L(`rgba(255,226,140,${pulso*.8})`,12,()=>{c.moveTo(px+cos(A)*r,py+sin(A)*r);c.lineTo(px+cos(A)*(r+80),py+sin(A)*(r+80))})}
  pisca(px,py,mix(1.05,1.5,suave(t,a.esc,a.esc+1))*(1+pulso*.18)*mix(1,.72,suave(t,B,B+1)),t,{luz:t<a.esc?undefined:t<ac?.18+.1*sin(t*5):.8+.2*sin(t*5),halo:t<ac&&t>a.esc?.8:1+pulso*.35,blink:pisc(t),olhaY:t>B?1:0,olha:t>a.esc&&t<ac?sin(t*2):0})},
pastores(t,a){const an=fala(15).ini,s=suave(t,an-.55,an+.6),susto=t>an-.5&&t<fala(16).ini+.6;ceu('#12183f','#33357a','#6f5b94');estrelas(t);lua(260,190,70);morro('#3f4684',700,60,.003,100);morro('#35607a',780,42,.004,700);
   if(s>0)for(let i=0;i<18;i++){const A=i*TAU/18+t*.12;c.save();c.globalAlpha=s*.17;P('#ffe6a0',()=>{c.moveTo(1230,330);c.lineTo(1230+cos(A)*1700,330+sin(A)*1700);c.lineTo(1230+cos(A+.17)*1700,330+sin(A+.17)*1700)},0);c.restore()}
   brilho(1230,340,760*s,'255,220,140',.75);
   morro('#3d7a68',850,24,.004,300);P('#2f6a55',()=>{for(let i=0;i<9;i++)el(1230+(i-4)*48,800-Math.abs(4-i)*-9,62,56)});for(let i=0;i<12;i++)P('#f7a9a0',()=>el(1030+i*36,785+rnd(i)*50,7),0);
   if(s>0)anjo({x:1230,y:660+sin(t*1.8)*13+(1-s)*-160,s:1.05*mola(t,an-.4,.9)||.01,t,p:{maoE:[-128,-262+sin(t*2)*8],maoD:[128,-262-sin(t*2)*8],canta:t>fala(16).ini&&t<fala(17).fim?boca(t)*2:0,blink:pisc(t)}});
   ovelha(130,880,1,t,{pula:susto?22:0});ovelha(1740,890,1.12,t,{vira:1,pula:susto?26:0});ovelha(1580,935,.9,t+1,{vira:1,pula:susto?18:0,cor:'#5b4a57',cara:'#2f2434'});
   const j=susto?Math.abs(sin(cl((t-an+.5)/.5)*Math.PI))*46:0,h=susto?'susto':0,o={olha:1,olhaY:s>0?-1:0};
   pessoa({...PAST[0],x:350,y:905-j,s:1,...o,humor:h,blink:pisc(t),cajado:1,maoD:[94,-150],maoE:susto?[-104,-290]:[-82,-128]});
   pessoa({...PAST[1],x:560,y:925-j*.8,s:.84,...o,humor:h,blink:pisc(t,1),maoE:susto?[-112,-290]:[-82,-128],maoD:susto?[112,-290]:[82,-128]});
   pessoa({...PAST[2],x:745,y:935-j*1.2,s:.7,...o,humor:h,blink:pisc(t,2),maoE:susto?[-50,-262]:[-82,-128],maoD:susto?[50,-262]:[82,-128]});
   pisca(910+sin(t*2)*20,500+cos(t*2)*20,.75,t,{olha:1,olhaY:-.6})},
ceu(t,a){ceu('#1c2360','#5a4a9c','#f0a878',820);estrelas(t,80,600);const e=suave(t,a.ini,a.ini+1);brilho(960,240,1100,'255,215,140',.6*e);
   for(let i=0;i<7;i++){const q=mola(t,a.ini+.1+Math.abs(i-3)*.16,.7),A=(i-3)/3;if(q>0)anjo({x:960+A*770,y:470+A*A*110+sin(t*2+i)*13+(1-q)*-420,s:.62+.14*(1-Math.abs(A)),t,i,p:{canta:.8+.9*sin(t*6+i),maoE:[-104,-236],maoD:[104,-236],blink:pisc(t,i)}})}
   for(let i=0;i<14;i++){const q=((t*.32+rnd(i))%1);notas(t,i,130+i*128+sin(t*2+i)*24,640-q*420,sin(q*Math.PI)*e)}
   const d=(t-a.ini)*230;morro('#5a5f9c',790,40,.0036,d*.2);casa(1500-d*.12,800,130,100,'#5c5290',{domo:1,j:[[65,52]]});casa(1620-d*.12,800,100,76,'#665a99',{j:[[50,38]]});morro('#3d7a68',865,16,.004,d);moitas('#2f6a55',885,d,9);
   const x0=mix(-700,120,suave(t,a.ini+.2,a.ini+3.6));for(const[i,x,s]of[[0,980,.8],[1,730,.7],[2,520,.6]]){const w=sin(t*11+i);pessoa({...PAST[i],x:x0+x,y:948,s,anda:w*1.5,bob:Math.abs(w)*26,gira:.08,olha:1,maoE:[-104,-190+w*34],maoD:[104,-190-w*34],blink:pisc(t,i),cajado:i==0})}
   ovelha(x0+310,955,.72,t,{corre:1,pula:26});ovelha(x0+150,955,.62,t+.4,{corre:1,pula:26,cor:'#5b4a57',cara:'#2f2434'});pisca(x0+1230,690+sin(t*4)*20,.9,t,{olha:-1})},
final(t,a){const z=mix(1,1.13,suave(t,a.ini,a.fim)),P1=fala(21).ini;cam(z,960,540+(z-1)*560,()=>{c.fillStyle='#7c5550';c.fillRect(-200,-200,2400,1500);for(let i=0;i<46;i++){const x=(i%10)*215-90+(Math.floor(i/10)%2)*105,y=Math.floor(i/10)*150-10;P(['#8a6058','#926a60','#7f5852'][i%3],()=>c.roundRect(x,y,198,134,30),.35)}P('#6b4436',()=>c.roundRect(-100,30,2150,62,12));
   P('#c9984f',()=>c.rect(-200,790,2400,600));for(let i=0;i<90;i++)L(['#e6bb62','#b5823e','#f3d187'][i%3],6,()=>{const x=rnd(i)*2100-60,y=835+rnd(i+40)*250;c.moveTo(x,y);c.lineTo(x+(rnd(i+8)-.5)*90,y-16*rnd(i+2)-4)});
   pessoa({...PAST[0],x:260,y:860,s:.98,olha:1,olhaY:.7,blink:pisc(t),cajado:1,maoD:[94,-150]});pessoa({...PAST[1],x:440,y:890,s:.82,olha:1,olhaY:.7,blink:pisc(t,1),maoE:[-18,-172],maoD:[18,-172]});
   pessoa({...PAST[2],x:1530,y:890,s:.72,olha:-1,olhaY:.7,blink:pisc(t,2),maoE:[-18,-172],maoD:[18,-172]});
   pessoa({...JOSE,x:1290,y:880,s:1.04,olha:-1,olhaY:.9,cabeca:-.09,blink:pisc(t,3),maoE:[-92,-176]});pessoa({...MARIA,x:675,y:895,s:1.02,olha:1,olhaY:.9,cabeca:.1,blink:pisc(t,4),maoE:[-20,-150],maoD:[94,-168]});
   ovelha(1740,905,1.1,t,{vira:1});manjedoura(980,925,1.22,t,1)});
  escuro('#0d0b2b',.42,[[960,700,900,1]]);brilho(940,745,mix(480,900,suave(t,P1,P1+1.5)),'255,205,110',.24+.04*sin(t*2));
  const e=suave(t,a.ini+.6,a.ini+2.4);pisca(mix(300,1165,e),mix(260,665,e)-sin(e*Math.PI)*120+sin(t*2)*6,.85,t,{olha:-1,olhaY:.6,luz:.55+.2*sin(t*3),blink:pisc(t)||(t>P1+1&&t<P1+1.6)})},
refrao(t,a){const f2=fala(23),fi=suave(t,f2.fim+.5,f2.fim+1.2);ceu('#161c4a','#4a3f86','#e08a6c');estrelas(t);const k=1+.12*sin(t*2.5);brilho(960,170,420*k,'255,235,170',.8);P('#fff0b8',()=>{for(let q=0;q<16;q++){const A=q*TAU/16-Math.PI/2,R=(q%2?18:q%4?44:88)*k;c[q?'lineTo':'moveTo'](960+cos(A)*R,170+sin(A)*R)}},.5);
   morro('#5a4a8c',735,40,.0032,300);for(const[q,w,h,d]of[[0,130,100,0],[120,150,170,1],[260,110,110,0],[360,160,140,1],[510,120,90,0]])casa(650+q,800,w,h,['#6b5a9c','#7a669f'][d],{domo:d,j:[[w/2,h*.55]]});palmeira(520,860,.9,t);palmeira(1420,860,1,t+1);morro('#26315c',880,26,.005,200);moitas('#2c5560',945,0);
   const bate=(q)=>{const s=(t-a.ini)*2.4;return .5+.5*sin(s*Math.PI+q)};
   for(let i=0;i<16;i++){const l=i%2,k=i>>1,x=(l?1290:90)+(k%4)*165+rnd(i)*50,y=(k<4?330:610)+(k%2)*95+rnd(i+21)*50,q=mola(t,a.ini+.6+i*.13,.6);pisca(x+sin(t+i)*28,y+cos(t*1.3+i)*22,.4*q||.01,t+i,{amigo:1,luz:bate(i%2*Math.PI),blink:pisc(t,i)})}
   const y=mix(560,470,fi)+sin(t*2.4)*18;pisca(960,y,mix(1.95,1.35,fi),t,{luz:bate(0),canta:boca(t)*2,blink:t>fala(22).ini&&t<fala(22).fim?bate(0)<.25:pisc(t),halo:1.1});
   if(fi>0){c.save();c.globalAlpha=fi;texto('Quem ama, ilumina!',960,745,120,'#ffd25e');texto('História contada na Bíblia em Lucas 2:1-20',960,860,50);c.restore()}}
};
let cenas;
function preparar(d){T=d;F=d.falas;const ini=n=>F.find(f=>f.cena==n).ini,fim=n=>F.filter(f=>f.cena==n).pop().fim,ord=['abertura','estrada','belem','estabulo','pastores','ceu','final','refrao'];
 cenas=ord.map((n,i)=>({n,ini:i?(fim(ord[i-1]=='estabulo'?'nasceu':ord[i-1])+ini(n))/2:0}));cenas.forEach((s,i)=>{s.fim=cenas[i+1]?.ini??d.dur;s.esc=ini('escuro')-.5;s.nasc=ini('nasceu')-.5});
 grao=document.createElement('canvas');grao.width=960;grao.height=540;const g=grao.getContext('2d'),m=g.createImageData(960,540);let s=7;for(let i=0;i<m.data.length;i+=4){s=(s*16807)%2147483647;const v=s/2147483647*255;m.data[i]=m.data[i+1]=m.data[i+2]=v;m.data[i+3]=26}g.putImageData(m,0,0)}
function quadro(t){c=X0;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);const s=cenas.find(s=>t<s.fim)||cenas.at(-1);C[s.n](t,s);
 c.save();c.globalCompositeOperation='overlay';c.drawImage(grao,0,0,W,H);c.restore();
 // transição: a luz do Pisca fecha e abre em círculo
 const d=.36;let k=1;if(s!=cenas[0])k=Math.min(k,suave(t,s.ini,s.ini+d));if(s!=cenas.at(-1))k=Math.min(k,1-suave(t,s.fim-d,s.fim));else k=Math.min(k,1-suave(t,s.fim-.7,s.fim-.05));
 if(k<1){c.fillStyle='#150f33';c.beginPath();c.rect(0,0,W,H);c.arc(W/2,H/2,1110*k,0,TAU,true);c.fill();if(k>0)L('#ffd25e',10,()=>c.arc(W/2,H/2,1110*k,0,TAU))}
 const f=F.find(f=>t>=f.ini-.08&&t<f.fim+.12);if(f){const q=mola(t,f.ini-.08,.28);c.save();c.translate(W/2,1008);c.scale(.9+.1*q,.9+.1*q);texto(f.texto,0,0,66);c.restore()}}
window.pronto=(async()=>{const d=await(await fetch('tempos.json')).json();await document.fonts.load('800 60px Baloo');preparar(d);
 if(!location.hash){const a=performance.now(),l=()=>{quadro((performance.now()-a)/1000%d.dur);requestAnimationFrame(l)};l()}return d.dur})();

// miniatura do YouTube (1280x720): poucas palavras, rosto grande, contraste alto
function miniatura(){c=X0;c.setTransform(1,0,0,1,0,0);const t=74.6;ceu('#141a45','#4a3f90','#f09a6c',900);estrelas(3,60,600);morro('#5a4a8c',800,40,.0032,300);morro('#26315c',930,26,.005,200);
 brilho(620,560,900,'255,205,110',.75);pisca(560,520,3.5,1.96,{luz:1,olha:1,olhaY:.7});manjedoura(1330,1000,1.9,2,1);brilho(1300,740,520,'255,205,110',.3);
 texto('A NOITE',1370,200,230,'#ffd25e');texto('MAIS CLARA',1370,410,170);return cv.toDataURL('image/jpeg',.95).slice(23)}
