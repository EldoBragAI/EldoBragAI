"""Monta uma narração externa (um áudio por fala) e grava voz.wav + tempos.json.
uso: python3 montar_voz.py <pasta com 00.wav, 01.wav...> <voz.wav>"""
import sys,json,numpy as np,soundfile as sf
F=json.load(open('falas.json'));t=0;parts=[];sr=48000;alvo=None;cl=[]
for i,f in enumerate(F):
    y,s=sf.read(f'{sys.argv[1]}/{i:02d}.wav',dtype='float32');assert s==sr
    w=480;e=np.array([np.sqrt((y[k:k+w]**2).mean()) for k in range(0,len(y)-w,w)]);q=np.where(e>e.max()*.03)[0]
    y=y[max(0,q[0]-3)*w:(q[-1]+10)*w].copy();n=min(960,len(y)//4);y[:240]*=np.linspace(0,1,240);y[-n:]*=np.linspace(1,0,n);cl.append((y,np.sqrt((y[np.abs(y)>.01]**2).mean())))
med=np.median([r for _,r in cl])
for f,(y,r) in zip(F,cl):
    y=y*np.clip((med/r)**.75,.5,3)          # aproxima os volumes sem apagar a interpretação
    a=int(f['antes']*sr);parts+=[np.zeros(a,'f4'),y];f['ini']=round(t+a/sr,3);t+=(a+len(y))/sr;f['fim']=round(t,3)
    print(f"{f['ini']:6.2f} {f['fim']-f['ini']:5.2f}s ganho {np.clip((med/r)**.75,.5,3):.2f}  {f['texto']}")
parts.append(np.zeros(5*sr,'f4'));t+=5;y=np.concatenate(parts);sf.write(sys.argv[2],y*min(1,.95/np.abs(y).max()),sr)
json.dump({'dur':round(t,3),'falas':F},open('tempos.json','w'),ensure_ascii=False,indent=0);print('total',t)
