"""python3 blancs.py ../dossier [seuil] : passages sans voix plus longs que le seuil (0,6 s). Une scène muette doit rester courte."""
import sys,numpy as np
from scipy.io import wavfile
sr,v=wavfile.read(sys.argv[1]+"/audio/voice.wav");v=v/32768.;S=float(sys.argv[2]) if len(sys.argv)>2 else .6
w=int(.01*sr);e=np.sqrt(np.convolve(v**2,np.ones(2*w)/(2*w),'same'))[::w];on=np.append(20*np.log10(e/e.max()+1e-6)>-33,True);a=0
for i,o in enumerate(on):
    if o:
        if (i-a)/100>S:print(f"  {a/100:.2f} -> {i/100:.2f} : {(i-a)/100:.2f} s sans voix")
        a=i+1
