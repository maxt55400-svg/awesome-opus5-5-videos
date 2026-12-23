# Le vol de la Joconde

Vidéo verticale de 30 secondes, animée en code (Canvas 2D). Résultat : [`out/le-vol-de-la-joconde.mp4`](out/le-vol-de-la-joconde.mp4). Prompt d'origine : [`faits-divers.md`](../../prompts-perso/faits-divers.md).

## Refaire la vidéo

```bash
python3 audio/place_voice.py   # cale la voix, écrit captions.js
python3 audio/mix.py           # musique, bruitages, mixage (numpy, scipy)
NODE_PATH=$(npm root -g) node render.js video out/muet.mp4   # Playwright + ffmpeg
bash finalise.sh
```

`index.html?t=12.5` affiche une image fixe. `film.js` contient le montage, `figures.js` les personnages, `lib.js` les outils.

## Légende de publication

> Il vole la Joconde. La police vient chez lui… et le croit. 🖼️
> Le tableau restera caché plus de deux ans dans une malle, à Paris.
> Sources : History.com, Smithsonian Magazine, Wikipédia.
> #faitsdivers #histoire #joconde #louvre #histoirevraie

## Crédits

Voix : ElevenLabs, « Gaspard - Theatrical and Wry ». Musique et bruitages : synthétisés dans `audio/mix.py`. Polices : Playfair Display et Inter (licence OFL). Carte : Natural Earth (domaine public).
