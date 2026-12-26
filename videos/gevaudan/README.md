# Ne te retourne pas (la Bête du Gévaudan)

Vidéo verticale 1080×1920, 60 i/s, 42,1 s, montée sur la musique « La meute » (168 bpm). Suite de `../ligonnes`, en plus nerveux et plus oppressant.

## Le parti pris
- Style film noir. Le rouge n'appartient qu'aux yeux de la Bête et aux mots clés.
- La musique commande le montage. Hurlement du morceau : la Bête hurle. Premier drop (5,7 s) : « les enfants ». Arrêt de la musique (22,9 s) : le trophée est figé, mais son ombre hurle. Second drop (27,1 s) : « ça recommence ». Coup final (41,4 s) : le bond.
- Chaque coup du morceau donne une légère pulsation au cadre, et le cœur bat sur les temps. Tout s'arrête net au coup de feu : trois battements, puis la ligne plate.
- La Bête court en vrai galop : quatre appuis décalés, dos qui se plie et se détend, articulations limitées, phase suspendue. Trois foulées pour quatre temps, et les pas entendus sont ceux de l'image (`bete.js`, `galop`).
- Un impact, une coupe ou une transition toutes les secondes environ : griffes, filé, zoom, éclair, négatif, secousse.
- Des yeux apparaissent un instant au bord du cadre.
- Image nette : ni grain, ni rayures, ni poussière.
- Pas de sang, pas de corps : les disparus deviennent des croix.
- La fin bondit vers le spectateur et reboucle sur la première image.

## Fabriquer
```
python3 audio/transcrire.py     # voice_raw.wav -> mots.json (faster-whisper)
python3 audio/caler.py          # voice.wav, captions.js, tempo.json
python3 ../moteur/caler_musique.py .   # voix et repères posés sur les temps (audio/musique.json)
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
- Musique : « La meute », fournie par l'auteur de la chaîne. Le fichier n'est pas dans le dépôt : le déposer dans `audio/la-meute.mp3` avec son analyse `la-meute.json`.
- Bruitages : synthétisés par `audio/mix.py`.
- Polices : Special Elite (Apache 2.0), Old Standard TT (OFL).
