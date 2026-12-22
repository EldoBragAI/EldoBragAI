"""Trilha do episódio de Noé. uso: python3 trilha.py voz.wav saida.wav"""
import sys;sys.path.insert(0,'../comum')
from sons import *
M=Mesa();F=M.F;B=60/118
AC=[(41,[60,65,69]),(41,[60,65,69]),(46,[62,65,70]),(43,[58,62,67]),(41,[60,65,69]),(38,[57,62,65]),(43,[58,62,67]),(48,[58,64,67])]
ML=[[(72,1),(77,.5),(76,.5),(77,1),(81,1)],[(79,.5),(77,.5),(74,1),(72,2)],[(74,1),(70,.5),(74,.5),(77,1),(82,1)],[(81,1),(79,1),(74,2)],[(72,1),(77,.5),(76,.5),(77,1),(84,1)],[(81,1),(77,.5),(81,.5),(77,2)],[(79,.5),(77,.5),(74,1),(70,1),(74,1)],[(76,1),(72,1),(77,2)]]
def marcha(t,fim,g=1,tambor=0):   # 4 tempos por compasso, tema próprio
    i=0
    while t<fim:
        b,ch=AC[i%8]
        for k in range(4):
            q=t+k*B
            if q>=fim:break
            if k%2==0:M.m(q,baixo(b if k==0 else b+7),.3*g)
            else:
                for n in ch:M.m(q,pizz(n,.3),.07*g)
            M.m(q+B/2,chocalho(),.025*g)
            if tambor:
                if k%2==0:M.m(q,toc(75,16),.4*g)
                else:M.m(q,chocalho(.16),.09*g);M.m(q,toc(230),.08*g)
        q=0
        for n,d in ML[i%8]:
            if t+q*B<fim:M.m(t+q*B,pizz(n),.17*g);M.m(t+q*B,caixinha(n+12,.6),.035*g)
            q+=d
        t+=4*B;i+=1
marcha(.25,M.corte('porta')-.05);pop=F[5]['fim']+.1
# elefante: baixo teimoso, silêncio, "pop"
t=M.corte('porta')+.1;k=0
while t<pop-.35:M.m(t,baixo([41,42][k%2],.5),.34);M.m(t+B/2,pizz([53,54][k%2],.3),.1);t+=B;k+=1
M.e(pop-.42,desliza(180,520,.42),.16);M.e(pop,toc(120,14),.8);M.e(pop+.04,desliza(900,1500,.12),.2);M.e(pop+.35,desliza(420,640,.55,.05),.16);M.brilhos(pop+.25,(77,81,84,89),.09)
# chuva
c0=F[6]['ini'];cs=M.corte('casa');me=M.corte('medo');po=M.corte('pomba')
M.e(c0+.38,toc(85,16),.9);M.e(c0+1.3,trovao(),.4);M.e(cs+1.6,trovao(),.22)
i0,i1,i2=int((c0+1.5)*SR),int(me*SR),int((F[10]['ini']+.7)*SR);n=i2-i0;ch=np.diff(ruido(n/SR+.01,3),prepend=0)[:n];env=np.minimum(1,np.arange(n)/SR/1.2)*np.minimum(1,(n-np.arange(n))/SR/1.5);env[i1-i0:]*=.42;M.fx[i0:i2]+=ch*env*.026
esc=[62,65,69,72,74,77,81];t=c0+1.8;k=0
while t<me-.3:M.m(t,pizz(esc[(k*3)%7]+(12 if k%4==3 else 0),.6),.12);t+=B/2*(1 if k%3 else 2);k+=1
for q,a in enumerate([[50,57,62,65],[46,58,62,65],[43,58,62,67],[45,57,61,64]]):M.m(c0+1.6+q*(me-c0-1.6)/4,pad(a,(me-c0-1.6)/4+.7),.15)
# medo: quase silêncio; quando o Pisca pousa, volta o tema da série, bem baixinho
M.m(me,pad([38,50,57],F[9]['ini']-me+1),.13);t=F[9]['ini']+1.3;M.brilhos(t-.2,(79,84,88,91),.07,.09)
M.m(t,pad([48,60,64,67],po-t+.4),.13)
for d,nn in((0,79),(.98,76),(1.3,72),(1.96,76)):
    if t+d<po-.2:M.m(t+d,caixinha(nn),.13)
# pomba: arpejo que cresce
fe=M.corte('festa');AR=[(41,[65,69,72,77]),(48,[64,67,72,76]),(46,[65,70,74,77]),(48,[64,70,72,76])];t=po+.2;k=0;L4=(fe-po-.2)/round((fe-po-.2)/(4*B))
while t<fe-.2:
    b,a=AR[k%4];g=.6+.6*(t-po)/(fe-po);M.m(t,pad([b+12]+a[:3],L4+.5),.12*g);M.m(t,baixo(b,.9),.2*g)
    for j in range(8):M.m(t+j*L4/8,caixinha(a[[0,1,2,3,2,1,2,1][j]]+(12 if t>F[12]['ini'] else 0),.8),.075*g)
    t+=L4;k+=1
s1=F[11]['ini']+1.15
for j in range(7):M.e(s1+j*.12,sopro(.13),.12)
M.brilhos(F[12]['ini']-.6,(77,81,84,89,93,96),.1,.08)
ar=M.corte('arco');marcha(fe,ar-.05,1.25,1)
for j in range(8):M.e(fe+.3+j*B,toc(330+j%2*90,30),.12)
M.e(fe+.1,desliza(500,1100,.3),.07)
# arco-íris: subida de sete notas, uma por cor, e o tema da série
for j,nn in enumerate((72,74,76,79,81,84,88)):M.e(F[14]['ini']-.1+j*(F[14]['fim']-F[14]['ini'])/7,caixinha(nn,1.8),.11)
f=M.valsa(ar+.15,M.dur-3.6)
for nn in(48,60,64,67,72,76,84):M.m(f,caixinha(nn,3),.1)
re=M.corte('refrao')
for q,a in enumerate([[60,64,67,72],[57,60,65,72],[59,62,67,74]]):M.m(ar+1+q*(re-ar-1)/3,pad(a,(re-ar-1)/3+.7,1),.13)
# martelo e serra, nos golpes da animação (|sen 6,5t| no mínimo; serra acompanha sen 13t)
for a,b in((F[0]['ini']-.6,F[1]['ini']-.3),(F[3]['ini']-.2,F[3]['fim']+.4)):
    k=int(np.ceil(a*6.5/np.pi))
    while k*np.pi/6.5<b:M.e(k*np.pi/6.5,toc(310,34),.3);k+=1
    k=int(np.ceil(a*13/np.pi))
    while k*np.pi/13<b:M.e(k*np.pi/13-.05,serra(),.022);k+=1
M.brilhos(.3,(77,81,84,89,93))
for c in('bichos','porta','chuva','casa','medo','pomba','festa','arco','refrao'):M.e(M.corte(c)-.4,sopro(.75),.17)
M.fecha(sys.argv[1],sys.argv[2])
