"""Trilha e efeitos originais, sintetizados (sem samples). uso: python3 trilha.py voz.wav saida.wav"""
import sys,json,numpy as np,soundfile as sf
SR=48000;D=json.load(open('tempos.json'));dur=D['dur'];F=D['falas'];N=int(dur*SR)+SR*3;rg=np.random.default_rng(3)
v,vs=sf.read(sys.argv[1],dtype='float32');voz=np.interp(np.arange(int(len(v)*SR/vs))*vs/SR,np.arange(len(v)),v)
mus=np.zeros(N);fx=np.zeros(N);pan=np.zeros((N,2))
def put(b,t,y,g=1):
    i=int(t*SR);
    if 0<=i<N: y=y[:N-i];b[i:i+len(y)]+=y*g
hz=lambda m:440*2**((m-69)/12)
def caixinha(m,d=1.8):
    t=np.arange(int(d*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*3)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)+.12*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*18))*np.minimum(1,t*400)
def pad(ms,d,g=1,coro=0):
    t=np.arange(int(d*SR))/SR;y=np.zeros(len(t))
    for m in ms:
        for det in(-.05,.05):
            f=hz(m+det);vib=.004*np.sin(2*np.pi*5*t+m) if coro else 0
            for h,a in((1,1),(2,.35),(3,.2 if not coro else .45),(4,.06 if not coro else .2)):y+=a*np.sin(2*np.pi*f*h*t+vib*60*h)
    e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6);return y*e*g/len(ms)/2
# valsa de ninar em Dó, melodia própria: (nota, tempos)
B=60/92;C=3*B
AC=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67]),(48,[60,64,67]),(40,[59,64,67]),(41,[57,60,65]),(43,[59,62,65])]
MEL=[[(79,1.5),(76,.5),(72,1)],[(76,2),(74,1)],[(72,1),(77,1),(81,1)],[(79,2),(74,1)],[(76,1.5),(79,.5),(84,1)],[(83,1),(79,2)],[(81,1),(77,1),(74,1)],[(71,1),(74,1),(79,1)]]
ini=lambda c:next(f['ini'] for f in F if f['cena']==c)
e0,e1=ini('escuro')-.6,ini('escuro')+4.4   # no escuro a melodia some; volta quando o Pisca acende
t=.25;i=0;fim=dur-3.4
while t<fim:
    bx,ch=AC[i%8];esc=e0<t<e1
    put(mus,t,pad([m-12 for m in ch] if esc else ch,C+.6),.10)
    if not esc:
        put(mus,t,caixinha(bx,1.6),.20)
        for k in(1,2):
            for m in ch:put(mus,t+k*B,caixinha(m,.9),.045)
        q=0
        for m,d in MEL[i%8]:put(mus,t+q*B,caixinha(m),.17);q+=d
    t+=C;i+=1
for m in(48,60,64,67,72,76,84):put(mus,t,caixinha(m,3),.10)
# efeitos
def brilhos(t0,ns=(84,88,91,96),g=.1,p=.07):
    for k,n in enumerate(ns):put(fx,t0+k*p,caixinha(n,1.2),g)
def batida(t0,f=190,g=.5):
    t=np.arange(int(.18*SR))/SR;put(fx,t0,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.4*t)+.5*rg.normal(size=len(t))*np.exp(-t*160))*np.exp(-t*38),g)
def sopro(t0,d=.7,g=.06):
    n=int(d*SR);y=np.convolve(rg.normal(size=n),np.ones(14)/14,'same');put(fx,t0,y*np.sin(np.pi*np.arange(n)/n)**2,g*3)
brilhos(.3,(79,84,88,91,96));brilhos(5.4)
for k in np.arange(ini('estrada')-.3,ini('belem')-1,.314):batida(k,420+60*(int(k/.314)%2),.045)
for k in range(3):batida(ini('belem')-.72+k*.233)
for c in('estrada','belem','estabulo','pastores','ceu','final','refrao'):sopro(ini(c)-.95)
ac=next(f for f in F if f['texto'].startswith('Minha luz'))['fim']-.75
brilhos(ac,(72,76,79,84,88,91,96,100),.13,.06);brilhos(ini('nasceu')-.2,(79,84,88,91,96,103),.1,.09)
an=[f for f in F if f['cena']=='pastores'][1]['ini'];sopro(an-.6,1.2,.1);brilhos(an-.4,(76,79,83,88,91,95,100),.11,.06)
a=ini('ceu')-.3;b=ini('final')-.9
for k in range(4):put(mus,a+k*(b-a)/4,pad([[60,64,67,72],[57,60,65,72],[59,62,67,74],[60,64,67,76]][k],(b-a)/4+.7,1,1),.17)
for k in range(9):put(fx,ini('refrao')-1+.6+k*.26,caixinha(84+[0,4,7,12,7,4,9,12,16][k],.9),.05)
gr=np.arange(N)/SR;gril=np.sin(2*np.pi*4300*gr)*(np.sin(2*np.pi*17*gr)>0)*np.clip(np.sin(2*np.pi*.8*gr),0,1)*.006
for x,y in((0,ini('belem')-1),(ini('pastores')-.8,an-.6),(ini('refrao')-.9,dur)):fx[int(x*SR):int(y*SR)]+=gril[int(x*SR):int(y*SR)]
# reverb leve + mixagem: música 15 dB abaixo da voz
def rev(x,s):
    n=int(1.6*SR);ir=np.random.default_rng(s).normal(size=n)*np.exp(-np.arange(n)/SR*4);ir/=np.sqrt((ir**2).sum());m=2**int(np.ceil(np.log2(len(x)+n)));return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(ir,m),m)[:len(x)]
rms=lambda x:np.sqrt((x[np.abs(x)>.005]**2).mean());vz=np.zeros(N);vz[:len(voz)]=voz[:N]
mus*=rms(vz)*10**(-15/20)/rms(mus);fx*=.55*np.abs(vz).max()/np.abs(fx).max()
out=np.stack([vz+mus+fx+.28*rev(mus+fx,s)+.03*rev(vz,s) for s in(1,2)],1)[:int(dur*SR)]
fo=int(.7*SR);out[-fo:]*=np.linspace(1,0,fo)[:,None];out*=.89/np.abs(out).max();sf.write(sys.argv[2],out,SR,subtype='PCM_24')
