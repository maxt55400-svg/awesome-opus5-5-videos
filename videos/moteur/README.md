# Moteur commun : film noir, noir et rouge, calé sur la musique

Un film est un dossier avec `index.html`, `scenes.js`, `film.js` (plans, transitions, impacts) et `audio/`.

```
python3 serre.py voix.mp3 ../film/audio/voice_raw.wav   # silences resserrés, tempo
python3 transcrire.py ../film                            # instant de chaque mot
python3 caler.py ../film                                 # voix propre, sous-titres, repères (audio/texte.json)
python3 caler_musique.py ../film                         # phrases posées sur les temps du morceau (audio/musique.json)
node montage.js ../film                                  # liste les transitions et impacts pour les bruitages
python3 ../film/audio/mix.py                             # bruitages (sons.py) + musique + voix
node render.js ../film video ../film/out/muet.mp4
bash finalise.sh ../film nom                             # -14 LUFS, H.264 + AAC
```
Les scripts Node demandent `NODE_PATH=$(npm root -g)` pour trouver Playwright.

- `choc.js` : caméra, transitions (lame, déchirure, poinçon, volets, filé, zoom, parasites), impacts, cœur, pulsation sur les coups de la musique, sous-titres.
- `regrouper([[début, plan], …])` dans `choc.js` : regroupe les plans trop courts en prises, sans toucher aux effets.
- `noir.js`, `lib.js` : dessin, lumière, accent rouge `VIF`. Ni grain ni rayures.
- `musique.json` : `coupes` (extraits du morceau, ou `[null, durée]` de silence), `poser` (mot, numéro, instant), `volume`. Le script signale les phrases qui se chevauchent.

## Règles de la chaîne
- **Voix** : Kevan (ElevenLabs, Eleven v4), nerveuse, jamais chuchotée. Indications `[dramatic]` et `[intense]` seulement, pas de `[whispers]` ni de `[mysterious]`, peu de points de suspension. Le tempo est réglé par `serre.py`. Les textes sont dans `audio/voix_a_generer.txt` de chaque film.
- **Rythme** : pas de plans très courts à la chaîne, on doit pouvoir suivre. C'est la seule chose à ralentir : les effets, impacts, secousses et flashs restent forts.
- **Scènes muettes** : une scène ne dure que s'il y a du dialogue. Sans voix, rester autour d'une seconde au plus (`python3 blancs.py ../film` liste les blancs).
- **Cadre TikTok** : sur les téléphones allongés, TikTok coupe environ 100 px de chaque côté. Plans larges (`LARGE`, `SERRE` dans `choc.js`), sujets et textes entre x = 100 et x = 980, sous-titres vers y = 1490.
- **Musique** : morceaux de `../musiques`, nettement sous la voix (`finir(musique=.037)`). Le montage suit leurs temps forts.
- **Couleur** : noir et rouge, jamais de jaune, ni grain ni rayures.
- **Durée : 61 secondes minimum.** On allonge avec du récit (190 à 210 mots), jamais avec des plans muets. Un morceau trop court se prolonge en rejouant des mesures entières dans `coupes`.
- **Détail** : décors et personnages un peu détaillés, pas de silhouettes totalement plates. Fonctions prêtes à reprendre dans `../mothman/details.js`.
