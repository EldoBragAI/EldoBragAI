"""Gera a narração fala a fala e grava voz.wav + tempos.json (que comanda a animação).
uso: python3 voz_falas.py <pasta com voz.py e vozes_ptbr.npz> <pasta de saída> [voz] [velocidade]"""
import sys,json,os,re
kit,out=sys.argv[1:3]; voz=sys.argv[3] if len(sys.argv)>3 else 'pf_dora'; vel=float(sys.argv[4]) if len(sys.argv)>4 else .88
src=open(kit+'/voz.py').read().replace('\nmain()\n','\n'); ns={'__file__':kit+'/voz.py','__name__':'v'}; exec(src,ns); ns['deps']()
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(ns['MODEL'],kit+'/vozes_ptbr.npz'); F=json.load(open('falas.json')); sr=24000; t=0; parts=[]
for f in F:
    y,_=k.create(ns['br'](k.tokenizer.phonemize(f['texto'],'pt-br')),voice=voz,speed=vel,is_phonemes=True)
    nz=np.where(np.abs(y)>.01)[0]; y=y[max(0,nz[0]-240):nz[-1]+1200].astype('f4')
    parts+=[np.zeros(int(f['antes']*sr),'f4'),y]; f['ini']=round(t+f['antes'],3); t+=int(f['antes']*sr)/sr+len(y)/sr; f['fim']=round(t,3)
FIM=5.0; parts.append(np.zeros(int(FIM*sr),'f4')); t+=FIM
sf.write(out+'/voz.wav',np.concatenate(parts),sr)
json.dump({'dur':round(t,3),'falas':F},open('tempos.json','w'),ensure_ascii=False,indent=0)
for f in F: print(f['ini'],f['fim'],f['texto'])
print(t)
