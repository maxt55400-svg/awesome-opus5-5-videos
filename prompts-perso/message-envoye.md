# Prompt sur mesure : « Où va ton message quand tu appuies sur Envoyer ? »

Vidéo verticale explicative de 30 secondes, en français. Pour un autre sujet, changez les blocs SUJET, FAITS et STORYBOARD ; le reste peut servir tel quel.

## Prompt

```text
Tu es motion designer et développeur créatif. Crée de bout en bout une vidéo verticale de 30 secondes, entièrement animée par du code. Travaille en autonomie : ne me pose pas de questions, tranche toi-même et résume tes choix à la fin.

SUJET
Où va ton message quand tu appuies sur « Envoyer » ?
Public : des curieux, sans bagage technique, qui font défiler leur téléphone.
Réaction visée : « Je ne savais pas que ça passait sous l'océan. »

IDÉE DIRECTRICE
Un seul objet porte toute l'histoire : un point jaune, le message. Il ne quitte jamais l'écran, et chaque décor naît de la transformation du précédent. Aucune coupe, aucun fondu.

FAITS (seuls chiffres autorisés à l'écran)
- Paris - New York : environ 5 800 km à vol d'oiseau.
- Dans la fibre, la lumière parcourt environ 200 000 km par seconde.
- Le trajet dure donc environ 30 millisecondes, au minimum théorique.
- En haute mer, un câble sous-marin a à peu près le diamètre d'un tuyau d'arrosage.

STYLE
- Formes géométriques franches, aplats, grain de papier très léger.
- Palette stricte : papier #F4EBDD, encre #14131A, bleu #1F4BFF, jaune #FFC21A. Le jaune est réservé au message.
- Une seule police, Inter : 900 pour les grands mots, 600 pour les sous-titres.
- Interdits : dégradés violets, halos, pluie de particules, cartes flottantes, logos de marques, mouvement linéaire, tout ce qui ressemble à un modèle tout fait.

STORYBOARD (120 BPM : un temps toutes les 0,5 s, les changements de décor tombent sur un temps)
0-2 s    Gros plan sur un bouton rond. Un pouce appuie, le bouton devient le point jaune.
         Voix : « Tu appuies sur Envoyer. »
2-6 s    Une coque se ferme sur le point comme un cadenas, puis il se découpe en petits paquets.
         Voix : « Ton message est verrouillé, puis découpé en petits paquets. »
6-10 s   Les paquets surfent sur des ondes circulaires jusqu'à une antenne.
         Voix : « Il saute jusqu'à l'antenne la plus proche, en ondes radio. »
10-16 s  L'antenne s'étire et devient un câble qui plonge. Fond bleu, un poisson suit le point du regard.
         Voix : « Puis il devient lumière, et traverse l'océan dans un câble gros comme un tuyau d'arrosage. »
16-20 s  Le câble se redresse en ligne Paris - New York. Un compteur file de 0 à 30 ms.
         Voix : « Paris - New York : environ trente millièmes de seconde. »
20-24 s  La ligne se replie en serveur, qui aiguille les paquets vers une seconde antenne.
         Voix : « Un serveur lui indique le chemin, une autre antenne le rattrape. »
24-28 s  Les paquets se rassemblent, le cadenas s'ouvre, une bulle s'affiche sur un téléphone.
         Voix : « Et il arrive. Presque au même instant. »
28-30 s  La bulle rétrécit et redevient le bouton du début. La dernière image rejoint la première, pour une boucle parfaite.
         Pas de voix.

MOUVEMENT
- Un mouvement principal à la fois, les autres se superposent avec un léger décalage.
- Départs rapides, arrivées douces. Rien ne reste figé plus d'une demi-seconde.
- Varie les échelles : très gros plan, plan large, vue de dessus.
- La première image est déjà complète et intrigante.

TEXTE ET SOUS-TITRES
- Sous-titres français incrustés, synchronisés mot par mot, 4 mots maximum à la fois, accents compris.
- La vidéo doit se comprendre sans le son.
- Aucun texte dans les 220 px du haut, les 400 px du bas et les 140 px de droite : l'interface des applications les recouvre.

SON
- Voix française naturelle, avec la meilleure synthèse vocale à ta disposition. Si tu n'en as aucune, livre la vidéo sans voix et dis-le-moi.
- Musique originale, légère et rythmée, à 120 BPM. Elle s'étouffe sous l'eau et baisse sous la voix.
- Chaque bruitage correspond à un mouvement visible : appui, cadenas, plongeon, compteur, arrivée.
- Niveau final : environ -14 LUFS, crêtes sous -1 dBTP.

TECHNIQUE
- 1080 x 1920, 60 images par seconde, 30 secondes exactement.
- Page HTML (Canvas ou SVG), rendue image par image puis assemblée avec ffmpeg.
- Chaque image dépend uniquement du temps de la vidéo : ni minuteur, ni hasard sans graine fixe.
- Rends d'abord un extrait de 3 secondes pour valider la chaîne complète.

CONTRÔLE QUALITÉ, avant de me livrer
1. Exporte au moins 2 images par scène et regarde-les : lisibilité, débordements, accents, zones interdites.
2. Examine chaque transition image par image : le point jaune ne doit jamais sauter ni disparaître.
3. Vérifie que la voix tient dans chaque scène, et que bruitages et sous-titres sont calés.
4. Mesure la durée, la résolution et le niveau sonore du MP4 final.
5. Repère les 3 moments les plus faibles, corrige-les, puis refais le rendu.

LIVRABLES
Le MP4 (H.264, AAC), le code source, et un court résumé de tes choix et de ce qui reste imparfait.
```

## Prompts du dépôt qui ont servi d'inspiration

- [`astrothewizard-618782`](../prompts/astrothewizard-618782.md) : autonomie, exactitude, boucles de vérification
- [`everestchris6-399895`](../prompts/everestchris6-399895.md) : un objet qui relie les scènes, une source unique pour les faits
- [`heyiamnick-119558`](../prompts/heyiamnick-119558.md) : calage sur le tempo, liste d'interdits, boucle finale
- [`daniel-haida-636937`](../prompts/daniel-haida-636937.md) : une idée par plan, transitions portées par les objets
