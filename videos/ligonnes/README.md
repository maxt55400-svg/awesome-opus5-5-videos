# Le mot : l'affaire Dupont de Ligonnès

Fait divers vertical de 33,5 s, 1080 × 1920, 60 i/s, style **film noir**. Le jaune est réservé à la feuille laissée sur la maison et aux mots clés.

- Vidéo : `out/ligonnes-le-mot.mp4`
- Texte de la voix : `audio/script.txt`
- Voix : « Kevan - Voix Storytelling Cinématique / Documentaire » (ElevenLabs), `audio/voice_raw.mp3`

## Changer de voix
Remplacer `audio/voice_raw.mp3`, puis :
```
python3 audio/transcrire.py       # instant de chaque mot (pip install faster-whisper)
python3 audio/caler.py            # voice.wav, captions.js, tempo.json
python3 audio/mix.py              # bruitages + musique.mp3
NODE_PATH=$(npm root -g) node render.js video out/muet.mp4
bash finalise.sh
```
Scènes, sous-titres, bruitages et durée suivent les mots tout seuls.

## Faits et sources
- Mot laissé à la place de la boîte aux lettres, lettre datée du 11 avril 2011, découverte du 21 avril, dernière image le 15 avril à 16 h 10, monastère (2018) : [Wikipédia](https://fr.wikipedia.org/wiki/Affaire_Dupont_de_Ligonn%C3%A8s)
- Mandat d'arrêt international, fausses pistes, dont Glasgow (2019) : [ICI](https://www.ici.fr/pays-de-la-loire/loire-atlantique-44/nantes/carte-affaire-xavier-dupont-de-ligonnes-quinze-ans-de-fausses-pistes-et-de-rumeurs-3110374)
- Xavier Dupont de Ligonnès n'a jamais été retrouvé ni jugé : il est **principal suspect**, pas coupable. Garder ce terme dans le texte, le titre et la description.
- Personnages, maison, lettre et image de surveillance sont des illustrations, pas des documents. Les victimes sont représentées par cinq bougies.

## Musique
« Oppressive Gloom », Kevin MacLeod (incompetech.com), licence [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). **Crédit obligatoire dans la description de la vidéo.**
