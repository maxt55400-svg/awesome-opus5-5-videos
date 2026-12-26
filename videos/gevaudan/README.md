# Ne te retourne pas (la Bête du Gévaudan)

Vidéo verticale 1080×1920, 60 i/s, 37,5 s. Suite de `../ligonnes`, en plus nerveux et plus oppressant.

## Le parti pris
- Style film noir. Le rouge n'appartient qu'aux yeux de la Bête et aux mots clés.
- Oppression continue : battement de cœur de 80 à 150 par minute, cadre qui se resserre au même rythme, nappe grave qui monte. Tout s'arrête net au coup de feu, puis reprend.
- Un impact, une coupe ou une transition toutes les secondes environ : griffes, filé, zoom, éclair, négatif, secousse.
- Des yeux apparaissent un instant au bord du cadre.
- Image nette : ni grain, ni rayures, ni poussière.
- Pas de sang, pas de corps : les disparus deviennent des croix.
- La fin bondit vers le spectateur et reboucle sur la première image.

## Fabriquer
```
python3 audio/transcrire.py     # voice_raw.wav -> mots.json (faster-whisper)
python3 audio/caler.py          # voice.wav, captions.js, tempo.json
python3 audio/mix.py            # bruitages synthétisés + musique + voix
NODE_PATH=$(npm root -g) node render.js video out/muet.mp4
bash finalise.sh                # out/gevaudan-ne-te-retourne-pas.mp4
```
Pour une autre voix : `python3 audio/serre.py nouvelle_voix.mp3 audio/voice_raw.wav`, puis relancer : images, sous-titres et sons se recalent sur les mots.

## Les faits
Source : article « Bête du Gévaudan » de Wikipédia en français, consulté le 26 décembre 2026, qui cite notamment Jean-Marc Moriceau.
- 30 juin 1764 : Jeanne Boulet, 14 ans, est la première victime officielle.
- Les documents officiels comptent un peu plus de 80 morts. Le compteur 1, 2, 10, 50 est une progression dramatique, pas un relevé daté.
- 1765 : François Antoine, porte-arquebuse de Louis XV, abat un grand loup. Il est empaillé et présenté à Versailles.
- Les attaques reprennent en fin d'année 1765.
- 19 juin 1767 : Jean Chastel abat un animal et les attaques cessent.
- La plupart des historiens pensent à plusieurs loups. L'identité exacte reste débattue.
- La dépouille, putréfiée, n'a pas été conservée. Elle a probablement été enterrée à Paris.
- « Elle ignore les moutons » résume le constat que ses attaques visaient les humains. « Un seul coup de feu » suit le récit traditionnel.

## Crédits
- Voix : « Kevan - Voix Storytelling Cinématique / Documentaire » (ElevenLabs, modèle v4), `audio/voix_kevan.mp3`. Silences resserrés et tempo +6 % par `audio/serre.py`.
- Musique : « Oppressive Gloom », Kevin MacLeod (incompetech.com), CC BY 4.0.
- Bruitages : synthétisés par `audio/mix.py`.
- Polices : Special Elite (Apache 2.0), Old Standard TT (OFL).
