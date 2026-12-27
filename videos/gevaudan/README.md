# Ne te retourne pas (la Bête du Gévaudan)

Vidéo verticale 1080×1920, 60 i/s, 39,3 s, montée sur la musique « La meute » (168 bpm). Suite de `../ligonnes`, en plus nerveux et plus oppressant.

## Le parti pris
- Style film noir. Le rouge n'appartient qu'aux yeux de la Bête et aux mots clés.
- La musique commande le montage. Hurlement du morceau : la Bête hurle. Premier drop (4,3 s) : « les enfants ». Arrêt de la musique (21,4 s) : « c'est fini », mais l'ombre du trophée hurle. Second drop (24,3 s) : « ça recommence ». Coup final (38,6 s) : le bond.
- Chaque coup du morceau donne une légère pulsation au cadre, et le cœur bat sur les temps. Tout s'arrête net au coup de feu : trois battements, puis la ligne plate.
- La Bête court en vrai galop : quatre appuis décalés, dos qui se plie et se détend, articulations limitées, phase suspendue. Trois foulées pour quatre temps, et les pas entendus sont ceux de l'image (`bete.js`, `galop`).
- Coupes espacées, des plans de 2 s en moyenne, mais des effets toujours forts : griffes, filé, zoom, éclair, négatif, secousse.
- Des yeux apparaissent un instant au bord du cadre.
- Image nette : ni grain, ni rayures, ni poussière.
- Pas de sang, pas de corps : les disparus deviennent des croix.
- La fin bondit vers le spectateur et reboucle sur la première image.

## Fabriquer
```
python3 ../moteur/transcrire.py .   # voice_raw.wav -> mots.json (faster-whisper)
python3 ../moteur/caler.py .        # voice.wav, captions.js, tempo.json
python3 ../moteur/caler_musique.py .   # voix et repères posés sur les temps (audio/musique.json)
python3 audio/mix.py            # bruitages synthétisés + musique + voix
NODE_PATH=$(npm root -g) node render.js video out/muet.mp4
bash finalise.sh                # out/gevaudan-ne-te-retourne-pas.mp4
```
Pour une autre voix : `python3 ../moteur/serre.py nouvelle_voix.mp3 audio/voice_raw.wav "" 1.04`, puis relancer : images, sous-titres et sons se recalent sur les mots.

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

Pour la version longue (`audio/voix_61s.txt`), même page relue en partie le 27 décembre 2026, à travers un résumé automatique :
- 12 janvier 1765 : la Bête attaque sept enfants et en saisit un par le bras. Jacques Portefaix entraîne les autres, ils frappent aux yeux, elle lâche prise.
- 4 février 1765 : Louis XV promet 6 000 livres. Les chasses de l'hiver échouent.
- 11 août 1765 : Marie-Jeanne Vallet, accompagnée, plante sa lance dans le poitrail de la Bête, qui tombe dans la rivière puis disparaît dans le bois.

## Crédits
- Voix : « Kevan - Voix Storytelling Cinématique / Documentaire » (ElevenLabs, modèle v4), `audio/voix_kevan.mp3`. Voix nerveuse, sans chuchotement. Silences resserrés et tempo +4 % par `../moteur/serre.py`.
- Musique : « La meute », fournie par l'auteur de la chaîne. À copier depuis `../musiques/la-meute.mp3` vers `audio/`.
- Bruitages : synthétisés par `audio/mix.py`.
- Polices : Special Elite (Apache 2.0), Old Standard TT (OFL).
