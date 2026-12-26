#!/bin/bash
# Assemble l'image et le son : -14 LUFS, crêtes sous -1 dBTP, H.264 + AAC
cd "$(dirname "$0")"
L="loudnorm=I=-14:TP=-1.8:LRA=9"
M=$(ffmpeg -hide_banner -nostats -i audio/mix.wav -af "$L:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -v error -i out/muet.mp4 -i audio/mix.wav -af "$L:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset),alimiter=limit=0.74:level=false,aresample=48000" -c:v copy -c:a aac -b:a 256k -t $(python3 -c "import json;print(json.load(open('audio/tempo.json'))['DUR'])") -movflags +faststart out/gevaudan-ne-te-retourne-pas.mp4
