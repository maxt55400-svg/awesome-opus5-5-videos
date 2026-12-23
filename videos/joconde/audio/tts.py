"""Génère la voix (ElevenLabs, avec horodatage) -> voice_raw.mp3 + voice.json"""
import json,sys,base64,urllib.request,os
H=os.path.dirname(os.path.abspath(__file__))
LINES=["Ce tableau va disparaître.",
"Août dix-neuf cent onze. Un ancien ouvrier du Louvre emporte la Joconde.",
"Le vol n'est découvert que le lendemain, par un peintre.",
"La police interroge le voleur chez lui. Elle croit à son alibi.",
"Pendant plus de deux ans, le chef-d'œuvre dort à Paris, caché dans une malle.",
"En dix-neuf cent treize, il tente de le vendre à Florence. Il est arrêté.",
"La Joconde rentre au Louvre, plus célèbre que jamais."]
voice,model,out=sys.argv[1:4]
b={"text":"\n\n".join(LINES),"model_id":model,"language_code":"fr","seed":7,"voice_settings":{"stability":0.5,"similarity_boost":0.8,"style":0.25,"speed":1.06}}
if model=="eleven_multilingual_v2": b.pop("language_code")
r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",data=json.dumps(b).encode(),headers={"Content-Type":"application/json","xi-api-key":os.environ.get("ELEVENLABS_API_KEY","x")})
try: d=json.load(urllib.request.urlopen(r))
except urllib.error.HTTPError as e: print(e.code,e.read()[:600]); sys.exit(1)
open(f"{H}/{out}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
a=d["alignment"];json.dump({"lines":LINES,**a},open(f"{H}/{out}.json","w"),ensure_ascii=False)
t="".join(a["characters"]);p=0
for l in LINES:
  i=t.find(l,p);p=i+len(l);s,e=a["character_start_times_seconds"][i],a["character_end_times_seconds"][p-1];print(f"{e-s:.2f}s",f"{s:.2f}-{e:.2f}",l)
