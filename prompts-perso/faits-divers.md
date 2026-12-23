# Prompt sur mesure : faits divers

Vidéo verticale de 30 secondes, en français. Premier épisode : le vol de la Joconde (1911).

Pour un nouvel épisode, changez les blocs AFFAIRE, OBJET FIL ROUGE, FAITS et STORYBOARD, ainsi que la liste des bruitages. Le reste définit le style de la série et ne bouge pas.

## Prompt

```text
Tu es motion designer, monteur et développeur créatif. Crée de bout en bout une vidéo verticale de 30 secondes qui raconte un fait divers réel, entièrement animée par du code. Travaille en autonomie : ne me pose pas de questions, tranche toi-même et résume tes choix à la fin.

AFFAIRE
Le vol de la Joconde au Louvre, en août 1911.
Public : des curieux qui font défiler leur téléphone, le pouce prêt à passer à la suite.
Réaction visée : « La police est allée chez le voleur et l'a cru ? »

OBJET FIL ROUGE
Un rectangle jaune, le tableau. Il ne quitte jamais l'écran et chaque décor naît de la transformation du précédent. Aucune coupe, aucun fondu.

FAITS (n'affirme rien d'autre, à l'écran comme à la voix)
- Le 21 août 1911, Vincenzo Peruggia, ancien ouvrier du Louvre, vole la Joconde.
- Le vol est découvert le lendemain, grâce au peintre Louis Béroud venu travailler devant le tableau.
- La police interroge Peruggia chez lui, à Paris. Il donne un alibi, elle le croit.
- Il cache le tableau dans une malle, dans son logement parisien.
- Fin 1913, il le propose à un marchand d'art de Florence, qui fait prévenir les autorités. Il est arrêté.
- Le tableau revient au Louvre le 4 janvier 1914.
Les sources se contredisent sur la peine de prison et sur l'emplacement de l'empreinte du voleur : n'en parle pas.

RÈGLES POUR UNE AFFAIRE RÉELLE
- N'invente ni dialogue, ni mobile, ni détail. En cas de doute, retire l'information.
- Ton de conteur : du suspense, jamais de moquerie envers des victimes.
- Pas de sang, pas de violence montrée, pas de visage réaliste. Les personnages sont des silhouettes.
- Si l'affaire est récente : pas de nom de particulier, de victime ou de mineur, et « suspect » ou « accusé » tant qu'il n'y a pas de condamnation définitive.

STYLE DE LA SÉRIE
- Univers : journal d'époque et tableau d'enquête. Papier découpé, trame d'imprimerie, ombres nettes, fil rouge d'enquêteur.
- Palette stricte : papier journal #EFE6D2, nuit #12141C, rouge #D7263D, jaune #FFC21A. Le jaune est réservé à l'objet fil rouge.
- Titres : Playfair Display 900, façon une de journal. Sous-titres : Inter 700.
- Interdits : néons, halos, fumée générique, faux effets VHS, pluie de particules, images d'archives inventées, mouvement linéaire.

STORYBOARD (120 BPM : un temps toutes les 0,5 s, les changements de décor tombent sur un temps)
0-2 s    Mur du Louvre, le tableau en gros plan, version papier découpé. Une main en silhouette entre dans le cadre.
         Voix : « Ce tableau va disparaître. »
2-6 s    Le tableau se décroche et glisse sous une blouse. La silhouette s'éloigne dans un couloir. Date à l'écran : 21 AOÛT 1911.
         Voix : « Août 1911. Un ancien ouvrier du Louvre emporte la Joconde. »
6-10 s   Le jaune ne dessine plus qu'un contour vide au mur. Un peintre et son chevalet s'arrêtent net devant.
         Voix : « Le vol n'est découvert que le lendemain, par un peintre. »
10-14 s  Le contour devient l'embrasure d'une porte. Un policier prend des notes, puis repart. Tampon rouge : ALIBI ACCEPTÉ.
         Voix : « La police interroge le voleur chez lui. Elle croit à son alibi. »
14-20 s  La porte bascule et devient le couvercle d'une malle. Par la fente, un mince rectangle jaune. Un calendrier défile de 1911 à 1913.
         Voix : « Pendant plus de deux ans, le chef-d'œuvre dort à Paris, caché dans une malle. »
20-24 s  La malle devient un wagon qui suit un fil rouge de Paris à Florence. À l'arrivée, le fil se resserre en menottes.
         Voix : « En 1913, il tente de le vendre à Florence. Il est arrêté. »
24-28 s  Le tableau jaillit à la une d'un journal, qui se replie en mur du Louvre. Une foule de silhouettes se presse devant.
         Voix : « La Joconde rentre au Louvre, plus célèbre que jamais. »
28-30 s  Travelling avant dans la foule jusqu'au gros plan du début. La dernière image rejoint la première, pour une boucle parfaite.
         Pas de voix.

MOUVEMENT
- Un mouvement principal à la fois, les autres se superposent avec un léger décalage.
- Départs rapides, arrivées douces. Garde une seule vraie pause : une demi-seconde sur la malle fermée.
- Varie les échelles : très gros plan, plan large, vue de dessus.
- La première image est déjà complète et intrigante.

TEXTE ET SOUS-TITRES
- Sous-titres français incrustés, synchronisés mot par mot, 4 mots maximum à la fois, accents compris. Le mot clé de chaque phrase passe en rouge ou sur un aplat rouge, selon le fond.
- La vidéo doit se comprendre sans le son.
- Aucun texte dans les 220 px du haut, les 400 px du bas et les 140 px de droite : l'interface des applications les recouvre.

SON
- Voix française posée et complice, comme un conteur, avec la meilleure synthèse vocale à ta disposition. N'imite aucune personne réelle. Si tu n'as aucune voix, livre la vidéo sans et dis-le-moi.
- Musique originale à 120 BPM : contrebasse pincée, balais, tic-tac discret. Elle se coupe net quand le vol est découvert, puis reprend.
- Chaque bruitage correspond à un mouvement visible : décrochage, pas, tampon, malle, train, menottes.
- La musique baisse sous la voix. Niveau final : environ -14 LUFS, crêtes sous -1 dBTP.

TECHNIQUE
- 1080 x 1920, 60 images par seconde, 30 secondes exactement.
- Page HTML (Canvas ou SVG), rendue image par image puis assemblée avec ffmpeg.
- Chaque image dépend uniquement du temps de la vidéo : ni minuteur, ni hasard sans graine fixe.
- Rends d'abord un extrait de 3 secondes pour valider la chaîne complète.

CONTRÔLE QUALITÉ, avant de me livrer
1. Relis chaque phrase et chaque texte à l'écran : tout doit figurer dans le bloc FAITS.
2. Exporte au moins 2 images par scène et regarde-les : lisibilité, débordements, accents, zones interdites.
3. Examine chaque transition image par image : le rectangle jaune ne doit jamais sauter ni disparaître.
4. Vérifie que la voix tient dans chaque scène, et que bruitages et sous-titres sont calés.
5. Mesure la durée, la résolution et le niveau sonore du MP4 final.
6. Repère les 3 moments les plus faibles, corrige-les, puis refais le rendu.

LIVRABLES
Le MP4 (H.264, AAC), le code source, une légende de publication avec les sources, et un court résumé de tes choix et de ce qui reste imparfait.
```

## Sources de l'épisode

- [History.com, le vol qui a rendu la Joconde célèbre](https://www.history.com/articles/the-heist-that-made-the-mona-lisa-famous)
- [History.com, la découverte du vol le 22 août](https://www.history.com/this-day-in-history/august-22/theft-of-mona-lisa-is-discovered)
- [Smithsonian Magazine](https://www.smithsonianmag.com/history/the-theft-that-made-the-mona-lisa-a-masterpiece-16406234/)
- [Wikipédia (en), Vincenzo Peruggia](https://en.wikipedia.org/wiki/Vincenzo_Peruggia)

Faits recoupés à partir de résumés de recherche, pas d'une lecture intégrale des articles. À relire avant publication.

## Idées d'épisodes suivants (faits à vérifier avant d'écrire)

| Affaire | Objet fil rouge |
|---|---|
| Victor Lustig, l'homme qui a « vendu » la tour Eiffel | un contrat |
| Le casse de la Société générale de Nice, 1976 | une lampe torche |
| D. B. Cooper, le pirate de l'air jamais retrouvé, 1971 | un billet |
| Le vol de diamants d'Anvers, 2003 | un diamant |
