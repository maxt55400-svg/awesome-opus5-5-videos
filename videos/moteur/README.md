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
- `noir.js`, `lib.js` : dessin, lumière, accent rouge `VIF`. Ni grain ni rayures.
- `musique.json` : `coupes` (extraits du morceau, ou `[null, durée]` de silence), `poser` (mot, numéro, instant), `volume`. Le script signale les phrases qui se chevauchent.
