# Porte 213 : l'affaire Jeffrey Dahmer

Vidéo verticale en film noir, noir et rouge, calée sur « Signature horreur ».

**État** : montage, décors et bruitages prêts. La voix actuelle est provisoire (synthèse locale Piper). Texte à générer avec Kevan : `audio/voix_a_generer.txt`.

## Mettre la voix définitive
```
python3 ../moteur/serre.py voix.mp3 audio/voice_raw.wav "" 1.04
python3 ../moteur/transcrire.py . ; python3 ../moteur/caler.py . ; rm audio/*_suite*
# régler audio/musique.json, puis
python3 ../moteur/caler_musique.py . ; node ../moteur/montage.js . ; python3 audio/mix.py
```

## Parti pris
Ni sang, ni corps, ni visage. Les victimes sont des bougies, les photos restent noires, le condamné est une silhouette. La victime de 14 ans n'est pas nommée.

## Faits et sources
- 27 mai 1991 : un garçon de 14 ans s'échappe, deux jeunes femmes appellent la police, les agents le raccompagnent à l'appartement et il est tué peu après ([Yahoo News](https://news.yahoo.com/konerak-sinthasomphone-jeffrey-dahmer-victim-223905041.html), [Wikipédia](https://en.wikipedia.org/wiki/John_Balcerzak)).
- Odeur signalée par les voisins, congélateur en panne donné comme excuse ([Heavy](https://heavy.com/news/jeffrey-dahmer-apartment-now-location-where-oxford)).
- 22 juillet 1991 : Tracy Edwards s'enfuit et arrête une patrouille ; 74 photos dans un tiroir ([All That's Interesting](https://allthatsinteresting.com/jeffrey-dahmer-apartment), [History](https://www.history.com/this-day-in-history/July-22/cannibal-and-serial-killer-jeffrey-dahmer-is-caught)).
- Onze corps retrouvés sur place ; immeuble rasé en novembre 1992 ([Yahoo News](https://news.yahoo.com/happened-jeffrey-dahmer-apartment-building-213400374.html)).
- Dix-sept victimes entre 1978 et 1991 ([A&E](https://www.aetv.com/articles/jeffrey-dahmer-arrest-1991)).
- Quinze peines de prison à vie ; tué par un autre détenu le 28 novembre 1994 ([History](https://www.history.com/this-day-in-history/november-28/jeffrey-dahmer-murdered-in-prison)).
