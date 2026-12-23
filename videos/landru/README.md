# L'aller simple : l'affaire Landru

Fait divers en 44 s, 1080 × 1920, 60 i/s, style **film noir** (style 1 de `../joconde/styles`). Le jaune est réservé au billet de train et aux mots clés.

- Vidéo : `out/landru-aller-simple.mp4`
- Texte de la voix : `audio/script.txt`
- Aperçu : ouvrir `index.html` via un serveur local (`?t=12.5` pour une image fixe)

## Refaire la vidéo
```
python3 audio/place_voice.py      # voix calée + captions.js (depuis voice_raw.mp3 et stt.json)
python3 audio/mix.py              # bruitages synthétisés + musique.mp3
NODE_PATH=$(npm root -g) node render.js video out/muet.mp4
bash finalise.sh                  # -14 LUFS, H.264 + AAC
```
Pour changer de voix : remplacer `audio/voice_raw.mp3`, refaire la transcription `audio/stt.json`, puis ajuster `SEG`. Les scènes suivent la voix toutes seules grâce à `audio/reperes.json`.

## Faits et sources
- Annonce matrimoniale, 283 femmes, reçus « un aller-retour et un aller simple », rue de Rivoli : [ministère de la Justice](https://www.justice.gouv.fr/actualites/actualite/proces-landru)
- Onze noms du carnet, Dupont / Frémyet, magasin de faïences, 25 février 1922 à Versailles : [Wikipédia](https://fr.wikipedia.org/wiki/Henri_D%C3%A9sir%C3%A9_Landru)
- Onze victimes = dix femmes et André Cuchet, 17 ans. Aucun corps entier retrouvé, mais des restes d'ossements humains l'ont été.
- Personnages, décors, billets et page du carnet sont des illustrations, pas des documents d'époque.

## Voix et musique
- Voix : « Kevan - Voix Storytelling Cinématique / Documentaire » (ElevenLabs), `audio/voice_raw.mp3`
- Musique : « Oppressive Gloom », Kevin MacLeod (incompetech.com), licence [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). **Crédit obligatoire dans la description de la vidéo.**
