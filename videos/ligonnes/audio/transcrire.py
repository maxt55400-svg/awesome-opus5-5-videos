"""voice_raw.mp3 -> mots.json (instant de chaque mot), en local avec faster-whisper"""
import json,os,subprocess,numpy as np
from faster_whisper import WhisperModel
H=os.path.dirname(os.path.abspath(__file__))
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{H}/voice_raw.mp3","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
s,_=WhisperModel("small",device="cpu",compute_type="int8").transcribe(x,language="fr",word_timestamps=True,initial_prompt="Xavier Dupont de Ligonnès, Nantes, Var.")
W=[(w.word.strip(),round(float(w.start),3),round(float(w.end),3)) for q in s for w in q.words]
json.dump(W,open(f"{H}/mots.json","w"),ensure_ascii=False);print(len(W),' '.join(f"{a}@{b}" for a,b,_ in W))
