"""Instrumentos, efeitos e mixagem comuns aos episódios. Tudo sintetizado, sem samples."""
import json,numpy as np,soundfile as sf
SR=48000;rg=np.random.default_rng(5);hz=lambda m:440*2**((m-69)/12);seg=lambda d:np.arange(int(d*SR))/SR
def caixinha(m,d=1.8):
    t=seg(d);f=hz(m);return(np.sin(2*np.pi*f*t)*np.exp(-t*3)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)+.12*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*18))*np.minimum(1,t*400)
def pizz(m,d=.5):
    t=seg(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+4*h))/h for h in range(1,6))*np.minimum(1,t*500)
def baixo(m,d=.4):
    t=seg(d);f=hz(m);return(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
def pad(ms,d,coro=0):
    t=seg(d);y=np.zeros(len(t))
    for m in ms:
        for det in(-.05,.05):
            f=hz(m+det);vib=.24*np.sin(2*np.pi*5*t+m) if coro else 0
            for h,a in((1,1),(2,.35),(3,.45 if coro else .2),(4,.2 if coro else .06)):y+=a*np.sin(2*np.pi*f*h*t+vib*h)
    return y*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6)/len(ms)/2
def toc(f=190,k=38):
    t=seg(.18);return(np.sin(2*np.pi*f*t)+.5*np.sin(4.8*np.pi*f*t)+.5*rg.normal(size=len(t))*np.exp(-t*160))*np.exp(-t*k)
def chocalho(d=.09):t=seg(d);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*55)
def ruido(d,n):y=rg.normal(size=int(d*SR));k=np.ones(n)/n;return np.convolve(y,k,'same')*np.sqrt(n)
def sopro(d=.7):n=int(d*SR);return ruido(d,14)[:n]*np.sin(np.pi*np.arange(n)/n)**2
def serra(d=.22):t=seg(d);return np.diff(ruido(d,4),prepend=0)*(.5+.5*np.sign(np.sin(2*np.pi*95*t)))*np.sin(np.pi*t/d)
def desliza(f0,f1,d,vib=0):
    t=seg(d);f=f0*(f1/f0)**(t/d)*(1+vib*np.sin(2*np.pi*14*t));p=2*np.pi*np.cumsum(f)/SR;return(np.sin(p)+.3*np.sin(2*p)+.15*np.sin(3*p))*np.sin(np.pi*np.minimum(1,t/d))**.5
def trovao(d=2.6):t=seg(d);return ruido(d,260)*np.exp(-t*1.6)*np.minimum(1,t*12)
class Mesa:
    def __init__(s):
        D=json.load(open('tempos.json'));s.dur=D['dur'];s.F=D['falas'];s.N=int(s.dur*SR)+3*SR;s.mus=np.zeros(s.N);s.fx=np.zeros(s.N)
    def ini(s,c):return next(f['ini'] for f in s.F if f['cena']==c)
    def corte(s,c):  # mesmo cálculo de comum/base.js
        i=next(i for i,f in enumerate(s.F) if f['cena']==c);return(s.F[i-1]['fim']+s.F[i]['ini'])/2
    def _p(s,b,t,y,g):
        i=int(t*SR)
        if 0<=i<s.N:y=y[:s.N-i];b[i:i+len(y)]+=y*g
    def m(s,t,y,g=1):s._p(s.mus,t,y,g)
    def e(s,t,y,g=1):s._p(s.fx,t,y,g)
    def brilhos(s,t,ns=(84,88,91,96),g=.1,p=.07):
        for k,n in enumerate(ns):s.e(t+k*p,caixinha(n,1.2),g)
    def valsa(s,t,fim,g=1):  # tema da série (mesma melodia do piloto)
        B=60/92;AC=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67]),(48,[60,64,67]),(40,[59,64,67]),(41,[57,60,65]),(43,[59,62,65])]
        ML=[[(79,1.5),(76,.5),(72,1)],[(76,2),(74,1)],[(72,1),(77,1),(81,1)],[(79,2),(74,1)],[(76,1.5),(79,.5),(84,1)],[(83,1),(79,2)],[(81,1),(77,1),(74,1)],[(71,1),(74,1),(79,1)]];i=0
        while t<fim:
            b,ch=AC[i%8];s.m(t,pad(ch,3*B+.6),.1*g);s.m(t,caixinha(b,1.6),.2*g)
            for k in(1,2):
                for n in ch:s.m(t+k*B,caixinha(n,.9),.045*g)
            q=0
            for n,d in ML[i%8]:s.m(t+q*B,caixinha(n),.17*g);q+=d
            t+=3*B;i+=1
        return t
    def fecha(s,voz,saida,db=-15,fxg=.5):
        v,vs=sf.read(voz,dtype='float32');n=int(len(v)*SR/vs);v=np.interp(np.arange(n)*vs/SR,np.arange(len(v)),v);vz=np.zeros(s.N);vz[:n]=v[:s.N]
        def rev(x,q):
            n=int(1.4*SR);ir=np.random.default_rng(q).normal(size=n)*np.exp(-np.arange(n)/SR*4.5);ir/=np.sqrt((ir**2).sum());m=2**int(np.ceil(np.log2(len(x)+n)));return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(ir,m),m)[:len(x)]
        rms=lambda x:np.sqrt((x[np.abs(x)>.005]**2).mean());s.mus*=rms(vz)*10**(db/20)/rms(s.mus);s.fx*=fxg*np.abs(vz).max()/np.abs(s.fx).max()
        o=np.stack([vz+s.mus+s.fx+.22*rev(s.mus+s.fx,q)+.03*rev(vz,q) for q in(1,2)],1)[:int(s.dur*SR)];f=int(.7*SR);o[-f:]*=np.linspace(1,0,f)[:,None];sf.write(saida,o*.89/np.abs(o).max(),SR,subtype='PCM_24')
