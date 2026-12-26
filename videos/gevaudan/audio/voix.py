"""script.txt -> prises de voix (synthèse locale). python3 voix.py script.txt prise 24 VOIX:cfg ...   puis serre.py prise_1.wav voice_raw.wav 22.9,23.55,31.4,32.3,35.9
Modèle kyutai/tts-1.6b-en_fr ; pip install moshi"""
import sys,time,json,torch,numpy as np
from scipy.io import wavfile
from moshi.models.loaders import CheckpointInfo
from moshi.models.tts import TTSModel
torch.set_num_threads(4);torch.set_grad_enabled(False)
script,out,nq=sys.argv[1],sys.argv[2],int(sys.argv[3]);jobs=[j.split(':') for j in sys.argv[4:]]
t=time.time();ci=CheckpointInfo.from_hf_repo('kyutai/tts-1.6b-en_fr')
m=TTSModel.from_checkpoint_info(ci,n_q=nq,temp=.6,device='cpu',dtype=torch.bfloat16);print('chargé',round(time.time()-t),flush=True)
L=[l.strip() for l in open(script) if l.strip()]
if len(sys.argv)>4 and out.startswith('test'):L=L[:2]
torch.manual_seed(7);t=time.time();B=len(jobs)
e=[m.prepare_script([' '.join(L)],padding_between=1) for _ in jobs];a=[m.make_condition_attributes([m.get_voice_path(f'cml-tts/fr/{v}_enhanced.wav')],cfg_coef=float(c)) for v,c in jobs]
r=m.generate(e,a);print('codes',round(time.time()-t),flush=True)
with m.mimi.streaming(B):
    p=torch.cat([m.mimi.decode(f[:,1:,:]).float() for f in r.frames[m.delay_steps:]],-1)[:,0].numpy()
for k,(v,c) in enumerate(jobs):
    n=int(m.mimi.sample_rate*(r.end_steps[k] or len(r.frames))/12.5);q=np.clip(p[k][:n],-1,1);o=f'{out}_{k}'
    wavfile.write(o+'.wav',m.mimi.sample_rate,(q*32767).astype(np.int16));json.dump([(w,s/12.5) for w,s in r.all_transcripts[k]],open(o+'.json','w'),ensure_ascii=False)
    print(k,v,c,'durée',round(len(q)/m.mimi.sample_rate,1),flush=True)
