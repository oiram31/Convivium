# Convivium — document de conception

> Document destiné à Claude Code. La partie A décrit le jeu (pitch). La partie B décrit les règles exactes, les données et l'architecture à coder. En cas de doute, la partie B fait foi.

---

# PARTIE A — LE PITCH

## Convivium
Jeu de réflexion : infiltration sociale au tour par tour · mobile · portrait · un dîner dure 5 à 7 min · une saison (10 dîners) dure environ 1 h, jouable en plusieurs fois.

**Positionnement :** c'est un jeu de réflexion, pas un jeu d'action rapide. Il a beaucoup de règles qui se croisent, et c'est voulu : le plaisir vient de comprendre la table et de prévoir. Le tutoriel et l'interface (B13) doivent rendre ces règles lisibles, pas les cacher.

**L'accroche** : vous êtes le comte. Vous recevez huit invités à dîner. Vous avez soif. Et personne ne doit s'en apercevoir.

## 1. Ce qui le rend unique (Originalité)
- **Jeux les plus proches :**
  - Hunters Night (itch.io) : on incarne Dracula qui reçoit des invités pour se nourrir, avec des chasseurs infiltrés parmi eux. Il se présente comme un mélange de simulateur de rencontres et de Hitman.
  - Into the Breach : la signature des intentions ennemies annoncées un tour à l'avance.
  - Hitman GO : l'infiltration au tour par tour sur mobile.
  - This Party Sucks (game jam) : on remplit une jauge de sang en se nourrissant des invités d'une fête.
  - SpyParty : la référence du « se fondre dans une soirée » sans se faire repérer.
  - Spirited Thief et Invisible, Inc. : l'infiltration au tour par tour, avec lignes de vue.
- **Ce que Convivium fait en plus :** le thème existe déjà, et les briques (intentions annoncées, infiltration au tour par tour) viennent de jeux connus. Ce qui lui est propre : il n'y a pas de gardes, seulement une attention qu'on manipule (sujets, vin, plats) autour d'une seule table. Chaque gorgée fait pâlir la victime dès la première, et la méfiance se transmet d'un invité à ses proches : la table est un petit réseau social à surveiller.
- **Pourquoi ça change le jeu :** dans un jeu d'infiltration classique, on se cache des gardes. Ici, il n'y a pas de gardes, seulement des convives dont on contrôle l'attention avec des sujets de conversation, du vin et des incidents. Le joueur ne se cache pas : il organise la soirée pour que personne ne regarde au mauvais endroit au mauvais moment.

## 2. La boucle de jeu (Boucle)
- **Un tour (15 à 20 s) :** chaque tour, l'hôte peut se déplacer puis faire une action. on voit la table de dessus. De chaque invité part une flèche vers ce qu'il regarde, et une flèche pointillée vers ce qu'il regardera au prochain tour. Exemple : Hortense (à gauche, 2e place) a encore du sang. Mais Gaston, en face, la regardera au prochain tour. Vous lancez le sujet « Chasse » : Gaston, passionné, se tourne vers son voisin Achille. Les flèches se mettent à jour avant même que vous confirmiez. Le chemin est libre : vous vous placez derrière Hortense et vous buvez une gorgée. Elle pâlit d'un cran.
- **Pendant les moments calmes :** il n'y en a pas. C'est du tour par tour, et chaque tour est une décision : se déplacer, servir du vin, lancer un sujet, provoquer un incident, mordre ou attendre.
- **Entre deux dîners :**
  - Mettre en réserve le sang bu en plus du quota, sous forme de fioles, et toucher les fioles offertes par la Confrérie pour la discrétion.
  - Passer à **la Confrérie** (la boutique, tenue par un vieux vampire) : échanger des fioles de sang contre des plats pour le prochain menu, des améliorations du manoir, ou le silence de la gazette.
  - Composer le **menu** des 4 services (entrée, plat, dessert, digestif) : chaque plat acheté donne un effet sur les regards pendant son service.
  - Choisir 8 invités parmi 12 invitations proposées. Certains sont imposés, d'autres reviennent avec leurs souvenirs.
  - Éventuellement, **transformer** un invité en vampire complice (voir B17).
  - Voir monter la jauge de Rumeur en ville.

## 3. Pourquoi les systèmes vont ensemble (Cohérence)
- **Les systèmes et la décision que chacun crée :**
  - **Regards** : chaque invité regarde quelque chose, et c'est annoncé un tour à l'avance. *Décision : où et quand agir.*
  - **Soif et pâleur** : il faut boire un certain nombre de gorgées par dîner. Chaque gorgée fait pâlir la victime, et un invité pâle attire les regards. *Décision : boire beaucoup sur un seul invité ou peu sur plusieurs.*
  - **Sujets de conversation** : chaque invité a 2 passions et 1 aversion. Un sujet regroupe ceux que ça passionne et ennuie les autres, qui se mettent à regarder partout. *Décision : quel sujet libère la bonne zone de la table.*
  - **Vin** : un invité ivre voit moins bien, mais il parle fort et attire les regards de ses voisins. *Décision : rendre quelqu'un aveugle ou en faire une diversion.*
  - **Méfiance et Rumeur** : chaque invité a une Méfiance de 0 à 5. À 5, il vous accuse. En fin de dîner, les invités méfiants alimentent la Rumeur de la saison. *Décision : prendre un risque maintenant ou le payer plus tard.*
  - **Fioles de sang, menu et complices** : le sang est à la fois ce qu'il faut boire et la monnaie. Chaque gorgée au-delà du quota devient une fiole (4 au maximum par dîner), et chaque fiole achète des plats (des distractions planifiées), des améliorations ou du silence. Elle peut aussi rembourser une dette de soif. *Décision : boire plus (plus de risque, plus de fioles), dépenser maintenant, ou garder une réserve en cas de mauvais dîner.*
- **Les tensions et leur règle :**
  - Hasard contre planification : les regards au hasard affichent 2 cibles possibles avec leur probabilité. Tous les autres regards sont exacts.
  - Joueur adroit contre choix forcés : le quota de soif monte à chaque dîner et chaque invité a peu de sang. Il faudra boire sur des invités dangereux, et une table parfaitement aveugle n'existe pas.
  - Les trois styles de jeu doivent être viables :
    - Discret (1 gorgée par invité) : chaque invité pâlit légèrement, ce que seuls le médecin et les très perspicaces remarquent. Ça suffit jusqu'au dîner 7, mais pas aux quotas de 8 et 9 des derniers dîners : il faudra alors boire une 2e fois sur des invités déjà pâles.
    - Gourmand opportuniste (boit en plus seulement quand personne ne regarde) : environ 8 fioles de plus par saison, pour un taux de victoire un peu plus bas (61 % contre 70 % au simulateur, un modèle simplifié qui ne prouve rien tant que le vrai moteur ne l'a pas confirmé).
    - Metteur en scène (vin, plats, incidents) : coûte des ressources limitées, mais ouvre des fenêtres sûres. Un seul aveuglement de toute la table par service.
  - Ressource à zéro : sans vin ni incident, il reste les sujets (8 par dîner) et le déplacement. Le joueur n'est jamais bloqué.
- **Laissé de côté volontairement :** les dialogues à choix, la cuisine, la gestion des domestiques, le combat. Rien de tout ça ne sert la question « qui regarde où ».

## 4. La progression (Difficulté et progression)
- **Les chiffres :**
  - Une saison : 10 dîners.
  - 3 demeures, chacune avec une forme de table qui change les lignes de vue.
  - 3 niveaux de difficulté.
  - 20 traits, 15 professions, 8 sujets, 4 rôles spéciaux, 12 améliorations.
- **Le tutoriel (dîner 0, fixe, non aléatoire) :** 4 invités, 3 services, une règle à la fois :
  1. les regards ;
  2. le déplacement et la morsure ;
  3. les sujets de conversation ;
  4. le vin ;
  5. la pâleur et la méfiance ;
  6. l'absence (rester debout attire les regards).
- **La montée en difficulté :**
  - dîner 1 : 6 invités, les incidents arrivent ;
  - dîner 2 : 8 invités ;
  - après le dîner 1 : la boutique ouvre (plats seulement) ;
  - dîner 3 : les améliorations arrivent en boutique, et la transformation devient possible ;
  - dîner 4 et suivants : les rôles spéciaux peuvent apparaître (médecin, abbé ; la comtesse et le chasseur après la version 1) ;
  - quota de soif : 4, 5, 5, 6, 6, 7, 7, 8, 8, 9 (le dîner 10 est le Grand Dîner, voir B12).
- **Ce qui évite la répétition :** chaque dîner a des invités différents. La 2e demeure ajoute un miroir (un invité qui le regarde voit que vous n'avez pas de reflet). La 3e a une table ronde : tout le monde voit presque tout le monde.

## 5. Les contrôles et la plateforme (Plateforme)
- **Les gestes :**
  - Toucher un invité : le sélectionne, affiche sa fiche courte et met en évidence ses regards.
  - Toucher un emplacement autour de la table : prévisualise le déplacement. Toucher « Confirmer » l'exécute.
  - Barre d'actions en bas : Mordre, Sujet, Vin, Incident, Attendre. Quand l'hôte est assis en H0, « Feindre de manger » prend la place d'« Attendre » (c'est le seul endroit où il sert). La barre garde donc toujours 5 boutons. Chaque bouton mesure au moins 48 px (B13).
  - « Annuler » : change le déplacement avant de confirmer.
- **Doigts nécessaires :** 1.
- **Le doigt ne cache rien :** toute action passe par une prévisualisation (les flèches de regard se recalculent), puis par un bouton « Confirmer » placé en bas. La table reste entièrement visible pendant la confirmation.
- **Session :** un dîner dure 5 à 7 min. La partie est sauvegardée au début de chaque service (4 par dîner). Si on quitte, on perd au maximum 2 min.
- **Lisibilité :**
  - Affiché en permanence : la table, une **carte de chaleur** des 10 positions de l'hôte (nombre d'yeux au prochain tour sur chacune), le compteur d'yeux sur la victime visée. Les flèches de regard s'affichent à la demande (B13). Aussi affichés : la jauge de soif, le vin restant, les incidents restants, le service en cours, la Méfiance de chaque invité (0 à 5 points au-dessus de sa tête) et sa pâleur (teinte du visage **et** 0 à 3 gouttes blanches sur la tête, pour les daltoniens). Les yeux incertains (regards tirés au hasard, B6) sont hachurés sur la carte de chaleur (« 1? »), et les liens entre invités (couple, amis) par de fins traits de couleur.
  - Dans la fiche invité : profession, traits, passions, aversion, perspicacité, liens avec les autres invités.

## 6. La rejouabilité (Rejouabilité et durée de vie)
- **D'une partie à l'autre :**
  - Les invités sont générés au hasard dans une grande base : 60 prénoms × 45 noms × 15 professions × 190 paires de traits × 8 sujets. Cela donne des millions de combinaisons.
  - Les liens entre invités (couple, rivaux, amis) changent à chaque dîner.
  - On choisit soi-même ses invités et ses améliorations.
  - Les invités qui reviennent se souviennent.
- **Ce qui reste entre deux saisons :** rien des achats. Chaque saison repart de zéro, mais finir une saison débloque une demeure, une difficulté ou un nouveau plat (voir B12).
- **Après la campagne :**
  - « Le Dîner du soir » : même graine pour tous les joueurs ce jour-là. Sans serveur : le jeu garde le meilleur score personnel et produit un code texte (graine + score) à partager avec ses amis. Le score est défini en B19.
  - Mode « Éternité » (après la sortie) : dîners sans fin avec un quota qui augmente.
  - 3 difficultés et 3 demeures.
- **Durée de vie :**
  - Campagne : 3 demeures × 1 saison réussie × environ 2 essais × 1 h ≈ 6 h.
  - Difficultés supérieures : 2 niveaux × 3 demeures × 1 h ≈ 6 h.
  - Total : environ 12 h avec les 3 demeures. La version 1 n'a que Paris (voir B20) : environ 4 h, plus 6 min par jour pour le dîner du soir.

## 7. Les règles qu'on oublie souvent (Zones floues)
- **Échec d'un dîner :**
  - Accusation (un invité atteint 5 de Méfiance) : le dîner s'arrête, la Rumeur monte de 4, aucune fiole n'est gagnée, et la dette de soif ajoutée est plafonnée à 1 gorgée (le comte se rattrape dans la nuit). Une accusation est donc grave mais récupérable : c'est la deuxième qui coûte la saison.
  - Mort d'un invité (on boit plus que son sang) : la saison est perdue. L'action demande une confirmation rouge avant.
- **Échec de la saison :** la Rumeur atteint 10 (les villageois arrivent avec des torches), ou la dette de soif dépasse 2 (frénésie).
- **Coût d'un échec :** au pire 10 min (un dîner). La saison continue tant que la Rumeur est sous 10.
- **Sauvegarde :** automatique au début de chaque service et entre les dîners. Dès la version web, elle passe par une couche `storage.ts` (Capacitor Preferences sur mobile, localStorage sur le web), avec un numéro de version et des fonctions de migration (B23). La partie peut être exportée et importée en code texte.
- **Ressource à zéro :** plus de vin ou d'incidents, on continue avec les sujets et le déplacement. Une jauge de soif non remplie n'est pas une défaite immédiate : elle devient une dette. Sans fioles, le menu par défaut est gratuit (des plats sans effet) : on peut toujours jouer.
- **Fins de saison :** si plusieurs conditions sont vraies, la priorité est : Torches > Frénésie > Cercle > Gentilhomme > Survie.
  - **Les Torches** (défaite) : la Rumeur atteint 10.
  - **La Frénésie** (défaite) : la dette de soif dépasse 2.
  - **Le Cercle** (fin secrète) : terminer la saison avec 2 complices (voir B17).
  - **Le Gentilhomme** (fin secrète) : 10 dîners sans évanouissement ni accusation.
  - **Survie** (fin par défaut) : 10 dîners terminés.

## 8. La réalisation (Faisabilité)
- **Qui fait le jeu :** une personne seule avec Claude Code. TypeScript, Vite, Phaser 3, puis Capacitor pour Android et iOS. Budget : 25 $ pour Google Play et 99 $ par an pour Apple.
- **Le prototype (étape 1) :** des formes grises, 6 invités, 1 service de 10 tours, les regards annoncés, le déplacement, la morsure, 3 sujets, la pâleur et la méfiance. Il doit prouver qu'on prend plaisir à lire les regards et à trouver une fenêtre, que le joueur prend au moins 3 décisions par minute, et qu'il réussit environ 9 services sur 10 en prenant au moins un risque par partie (cible unique, voir B21).
- **Les étapes suivantes, chacune seulement si la précédente fonctionne :**
  1. Prototype (voir ci-dessus).
  2. Un dîner complet (4 services, vin, incidents, générateur d'invités).
  3. La saison (invitations, Rumeur, retour des invités, améliorations).
  4. Le tutoriel.
  5. Les graphismes définitifs et le son.
  6. Les demeures 2 et 3.
  7. Le dîner du soir (sans serveur). Le mode Éternité et les demeures Bourgogne et Venise viennent seulement après la sortie.
- **Style graphique :** vue de dessus, aplats. Les invités sont des cercles (têtes) avec des accessoires superposés (chapeau, moustache, chignon, lunettes, plume, monocle), environ 30 petites pièces vectorielles. Palette bordeaux, noir, or et ivoire. La pâleur se voit à la teinte de la tête. Ambiance Belle Époque (1895), personnages tous inventés.
- **Modèle économique :** gratuit à télécharger, sans publicité. Gratuit pour tous : le tutoriel, une **Saison d'essai** complète et autonome de 3 dîners (qui se termine par un petit Grand Dîner, donc aucun blocage en pleine saison), et le Dîner du soir. Un achat unique de 3,99 € débloque les saisons complètes. Achat intégré, bouton « Restaurer mes achats » et migration des sauvegardes : voir B23. Le jeu sort en français **et en anglais** dès la version 1 (tous les textes dans `data/i18n/fr.json` et `en.json`). Une version PC (Steam) est possible plus tard avec la même base web.
- **Envergure de la version 1 :** réduite volontairement, voir B20.
- **Les risques et comment les tester tôt :**
  1. Lisibilité de 8 invités sur un téléphone. Tester dès le prototype sur un vrai téléphone avec 8 têtes grises.
  2. Le jeu pourrait se résoudre trop facilement. Tester 20 graines au hasard et mesurer le taux de victoire et le nombre de « fenêtres » par service.
  3. Des invités générés qui se ressemblent tous. Chaque trait doit changer une règle, pas seulement un chiffre. Vérifier avec 10 dîners tirés au hasard.

## 9. Le public (Attrait)
Pour les joueurs qui aiment Into the Breach, Hitman GO et les jeux de réflexion à règles riches, et qui veulent une infiltration où l'on prend le temps de penser chaque tour. Le thème « vampire mondain » et l'image d'une table où huit flèches de regard se croisent se comprennent sur une seule capture d'écran, et une mise à jour après la version 1 produira cette image toute seule en fin de dîner (B23).

## Auto-évaluation

| Critère | Poids | Note | Justification |
|---|---|---|---|
| Originalité | ×2 | 6 | Thème pris (Hunters Night), briques empruntées (Into the Breach, Hitman GO) ; propre : attention manipulée, méfiance contagieuse |
| Boucle de jeu | ×2 | 8 | Vision géométrique lisible, absence payée en regards, une part d'incertitude sur chaque tour |
| Cohérence | ×1,5 | 9 | Tout passe par les regards : vision en cônes, obstacles, absence, pâleur, contagion |
| Progression | ×1 | 7 | Une règle par dîner, mais seulement 3 demeures |
| Plateforme | ×1 | 7 | 1 doigt, mais 8 personnages à lire sur un petit écran |
| Rejouabilité | ×1 | 7 | Invités générés et qui reviennent, dîner du soir ; chasseur repoussé après la version 1 |
| Faisabilité | ×1 | 8 | Version 1 vraiment réduite (pas de chasseur, de gazette ni d'image à partager), visibilité précalculée |
| Attrait | ×0,5 | 8 | Fantasme fort, image claire |

Somme pondérée : 12 + 16 + 13,5 + 7 + 7 + 7 + 8 + 4 = 74,5, soit 7,5 selon cette grille. **Note retenue : 7/10** tant que le prototype n'a rien confirmé.

**Le point le plus fragile** : la lisibilité. Huit invités avec leurs flèches de regard sur un écran de téléphone pourraient devenir illisibles, et le joueur pourrait voir où chacun regarde sans comprendre pourquoi. Il faut le tester au prototype en gris, sur un vrai téléphone, avec les icônes de raison (B13), avant d'écrire la moindre ligne de contenu.

---

# PARTIE B — SPÉCIFICATION POUR CLAUDE CODE

## B1. Pile technique
- TypeScript (strict), Vite, Phaser 3 pour l'affichage, Vitest pour les tests.
- Plus tard : Capacitor pour Android et iOS.
- Écran de référence : portrait 390 × 844 points CSS, mis à l'échelle (`Phaser.Scale.FIT`).
- **Règle d'architecture :** toute la logique du jeu est dans `src/core/`, en TypeScript pur, sans Phaser. Elle est déterministe et testable. Phaser ne fait que lire l'état et envoyer des actions.

## B2. Arborescence
```
src/
  core/
    rng.ts          // RNG à graine (mulberry32) + hash(seed, ...nombres)
    types.ts        // tous les types ci-dessous
    generator.ts    // génération d'invités, de liens, d'invitations
    table.ts        // géométrie : places, positions de l'hôte, distances, lignes de vue
    gaze.ts         // calcul des regards (actuels et prévus)
    actions.ts      // validation et application des actions du joueur
    dinner.ts       // déroulement d'un dîner (tours, services, fin)
    season.ts       // saison : invitations, Rumeur, dette, améliorations, fins
    save.ts         // sérialisation JSON + code texte
  data/
    names.json
    professions.json
    traits.json
    topics.json
    upgrades.json
    barks.json
    tutorial.json
    manors.json
  ui/
    scenes/BootScene.ts
    scenes/MenuScene.ts
    scenes/InvitationScene.ts
    scenes/DinnerScene.ts
    scenes/SummaryScene.ts
    widgets/        // GuestToken, GazeArrow, ActionBar, GuestSheet, Gauges
tests/
  gaze.test.ts
  actions.test.ts
  generator.test.ts
  dinner.test.ts
```

## B3. Types principaux
```ts
type Topic = 'opera' | 'chasse' | 'politique' | 'ragots' | 'voyages' | 'sciences' | 'art' | 'affaires';

interface Guest {
  id: string;
  firstName: string; lastName: string; gender: 'F' | 'M';
  profession: string;          // id dans professions.json
  traits: string[];            // 2 ids dans traits.json (incompatibles exclus)
  role?: 'medecin' | 'abbe' | 'comtesse' | 'chasseur'; // version 1 : medecin, abbe
  interests: [Topic, Topic];
  aversion: Topic;             // différent des passions
  perspicacite: number;        // 1..5
  sang: number;                // 3..6 : gorgées avant évanouissement
  tolerance: number;           // 1..5 : verres avant ivresse
  bavardage: number;           // 1..5
  look: { head: number; hair: number; accessory: number; color: number }; // indices visuels
  memory: { mefiance: number; timesPale: number; dinnersAttended: number };
}

interface SeatState {
  guestId: string;
  gorgees: number;     // bues ce dîner
  verres: number;      // bus ce dîner
  mefiance: number;    // 0..5
  status: 'normal' | 'ivre' | 'endormi' | 'evanoui';
  statusTimer: number;
  topicState?: { topic: Topic; mode: 'engage' | 'ennuye'; ticksLeft: number; partner?: number };
  seenPaleLevels: Record<number, number>; // seat -> plus haut niveau de pâleur déjà remarqué
}

interface DinnerState {
  seed: number; tick: number; service: number; // service 0..3 (entrée, plat, dessert, digestif), 5 tours chacun
  manor: 'paris' | 'bourgogne' | 'venise';
  seats: SeatState[];            // index = numéro de place
  hostPos: number;               // index dans hostPositions
  hostMovedThisTick: boolean;
  hostGrise: number;             // tours restants où l'hôte ne se déplace que d'1 position
  deboutTours: number;           // tours d'affilée passés debout (B8, absence remarquée)
  globalBlindUsedThisService: boolean; // 1 aveuglement global par service (B7)
  soif: { quota: number; bu: number };
  vin: number;                   // verres restants (8)
  incidents: number;             // restants (2, débloqués au dîner 1)
  topicsUsed: Topic[];
  activeIncident?: { kind: string; target: number; ticksLeft: number };
  log: string[];
  outcome?: 'en_cours' | 'reussi' | 'accuse' | 'mort';
}
```

## B4. Géométrie de la table (demeure Paris)
- 8 places : gauche G1 à G4 (index 0 à 3, de haut en bas), droite D1 à D4 (index 4 à 7). G*i* fait face à D*i*.
- 10 positions pour l'hôte : `H0` en tête de table (haut, sa place), `B0..B3` derrière G1..G4, `H1` en bout de table (bas), `B4..B7` derrière D1..D4.
- L'hôte est adjacent à l'invité *i* s'il est derrière sa chaise (`B_i`).
- Se déplacer : au début de chaque tour, l'hôte peut se déplacer de 0 à 2 positions dans un sens ou dans l'autre sur l'anneau H0 → B0 → B1 → B2 → B3 → H1 → B7 → B6 → B5 → B4 → H0, **puis** faire une action (B7).
- Distance entre deux places : |rangée a − rangée b| + (1 si les côtés sont différents).
- Bourgogne : table identique, avec un miroir au mur côté droit. Un invité de gauche dont le regard « au hasard » tombe sur « miroir » voit l'hôte s'il est en B4..B7 : il ne voit pas de reflet, Méfiance +2.
- Venise (après la sortie) : table ronde, 9 chaises en cercle (8 invités + la chaise de l'hôte, qui est H0). 9 positions pour l'hôte, derrière chaque chaise. Distance = écart circulaire. « En face » = la place diamétralement opposée (la plus éloignée).
- **Voisins manquants :** G1 et D1 n'ont pas de voisin au-dessus, G4 et D4 pas de voisin au-dessous. Dans le regard au hasard (B6), le poids d'un voisin manquant passe à « assiette ».

## B4 bis. Vision géométrique

Les regards ne visent pas seulement une « cible » : chaque invité voit dans un **cône**, et la table a des **obstacles**. Toute la visibilité est **précalculée** une fois par demeure dans `table.ts` (tableau `vis[invité][cible][positionHôte]`), donc aucun calcul lourd en jeu.

- **Coordonnées (Paris) :** chaises de gauche en x = 0, de droite en x = 2, rangées y = 1 à 4. Positions de l'hôte : derrière les chaises de gauche en x = −1, de droite en x = 3 (même y), H0 en (1, 0), H1 en (1, 5).
- **Cône :** l'invité regarde vers sa cible. Il voit tout point dont l'angle avec cette direction est d'au plus 35° (50° si perspicacité 5) et qui est à une distance d'au plus 3,5 (2 pour un myope). Il ne voit jamais derrière lui.
- **Regard « assiette » :** portée 0,8. L'invité ne voit que son assiette, donc rien d'utile.
- **Obstacles (Paris) :** un surtout de table (bouquet) au centre, rectangle x 0,6 à 1,4 et y 2,3 à 2,7. Toute ligne de vue qui le traverse est coupée. Exemple : G2, en (0, 2), regarde D2. L'hôte derrière D3, en (3, 3), est dans son cône (18° d'écart, distance 3,2), mais la ligne de vue traverse le bouquet : G2 ne le voit pas.
- **Témoin :** un invité est témoin d'une morsure si la position de l'hôte est dans son cône et non masquée. La victime, sous le charme, ne compte pas.
- **Effet de la forme de table :**
  - Paris (longue) : on se cache derrière une rangée, le bouquet coupe les diagonales centrales, les bouts de table (H0, H1) sont vus de presque partout.
  - Bourgogne (après la version 1) : deux chandeliers au lieu du bouquet (plus d'obstacles, mais plus petits), plus le miroir.
  - Venise (après la version 1) : table ronde sans obstacle, mais cône réduit à 25° : chacun voit moins large, mais rien ne coupe les lignes.
- **Carte de chaleur :** le nombre d'yeux sur une position = le nombre d'invités dont le cône prévu la contient sans obstacle.

## B5. Déroulement d'un tour (ordre exact)
1. Le joueur choisit un déplacement (0 à 2 positions) et une action. L'interface affiche la **prévisualisation** : `gaze.predict(state, move, action)` calcule sur une copie de l'état.
2. Le joueur confirme. `actions.apply(state, move, action)` applique le déplacement puis les effets de l'action.
3. **Résolution des regards :** pour chaque invité, `gaze.current(state)`.
4. **Témoins :** si l'action était une morsure, chaque invité dont le cône contient la position de l'hôte sans obstacle devient témoin (B4 bis). La victime ne compte pas.
5. **Pâleur :** chaque invité dont le cône contient un invité pâle sans obstacle peut la remarquer (B8).
6. **Méfiance et accusation :** si un invité atteint Méfiance 5, `outcome = 'accuse'`.
7. **Minuteurs :** sujets, statuts et incidents perdent 1 tour.
8. **Absence :** debout (hors H0) : `deboutTours +1` ; assis sans manger : `deboutTours −1` (minimum 0) ; action « Feindre de manger » : `deboutTours = 0`. Voir B8.
9. `tick++`. Tous les 5 tours : fin de service, avec **contagion de la méfiance** (B8), puis nouveau service (sauvegarde, `globalBlindUsedThisService = false`). Après 20 tours, fin du dîner.

**Déterminisme :** tout tirage aléatoire d'un tour utilise `hash(seed, tick, seatIndex, salt)` et non un générateur avec état. La prévisualisation n'avance donc jamais le hasard, et le regard annoncé est exactement le regard qui aura lieu si rien ne change. Exception : les regards de la règle 10 ne sont tirés qu'au moment de confirmer (B6).

## B6. Règles de regard (la plus haute priorité gagne)
Pour chaque invité, la cible est un numéro de place, `'hote'`, `'assiette'`, `'miroir'`, `'centre'` ou `null` (yeux fermés).
1. Statut `endormi` ou `evanoui` : `null`.
2. Victime de la morsure en cours : `null` (elle est sous le charme et ne se souviendra de rien).
3. Incident ou plat actif : sa cible (`'centre'` pour un plat flambé ou une pièce montée, `'assiette'` pour les huîtres, `'hote'` pour un toast).
4. Un invité s'est évanoui **pendant les 2 derniers tours** : regarde l'évanoui (voir B7, Évanouissement).
4 bis. Un invité `hypocondriaque` pâle (niveau 2 ou plus) s'est plaint ce tour : ses voisins à distance 1 le regardent 1 tour.
5. `topicState.mode === 'engage'` : regarde son `partner`, l'invité engagé le plus proche (en cas d'égalité, celui d'en face, sinon celui d'au-dessus).
6. Trait `jaloux` et hôte adjacent à son conjoint : `'hote'`.
7. Trait `curieux` et l'hôte a bougé ce tour : `'hote'`.
8. Un voisin à distance 2 ou moins avec un bavardage effectif d'au moins 5 (ivre : +2) : le regarde. Si plusieurs, le plus bavard. Probabilité 50 %, tirée par hash. **Lassitude :** un invité ne regarde jamais le même bavard plus de 2 tours de suite (la table ne se fige pas).
9. Trait `gourmand` pendant les services 0 et 1 (entrée, plat) : `'assiette'` (60 %).
10. Regard au hasard, tiré par hash parmi : assiette 30, voisin du dessus 15, voisin du dessous 15, en face 15, hôte 15, autre 10 (pondérations). En Bourgogne, l'option « autre » devient « miroir » pour les places de gauche. Un invité `ennuye` triple le poids de « hôte » et d'« autre ».

**Part d'incertitude sur le tour en cours :** les regards produits par la règle 10 (hasard) ne sont pas annoncés exactement. L'interface montre **les 2 cibles les plus probables** avec leur probabilité (par exemple « voisin du dessus 60 %, hôte 40 % »), et la carte de chaleur les compte comme yeux incertains (« 1? », hachurés). Le tirage réel est fait au moment de confirmer, par hash de (graine, tour, invité), **uniquement entre les 2 cibles affichées**, avec les probabilités affichées (poids renormalisés) : il ne peut jamais tomber ailleurs. En cas d'égalité de poids pour la 2e cible, départager par hash(graine, tour, invité, 'tri'). « Annuler » ne permet pas de retirer au sort (B7). Tous les autres regards (règles 1 à 9) restent exacts.

**Raison affichée :** chaque regard prévu porte la règle qui l'a produit (sujet, incident, évanoui, trait, bavard, assiette, hasard). L'interface l'affiche par une petite icône au bout de la flèche (B13), pour que le joueur comprenne pourquoi, pas seulement où.

**Vision :**
- Un invité qui regarde l'hôte ne le voit que si l'hôte est dans sa portée et non masqué (B4 bis). La portée du myope est définie en B4 bis.
- Ivre : la perspicacité effective baisse de 2 (minimum 1).

## B7. Actions
Chaque tour = **un déplacement facultatif** (0 à 2 positions) **puis une action** parmi la liste. Le déplacement ne coûte rien de plus, mais il compte pour la règle `curieux` et pour l'absence (B8).

| Action | Coût | Condition | Effet |
|---|---|---|---|
| Mordre | 1 tour | hôte derrière la victime, victime pas `pieux` | `gorgees +1`, `soif.bu +1`. Bloqué si `gorgees + 1 > sang` (mort) sauf double confirmation rouge |
| Sujet | 1 tour | sujet pas encore utilisé, **depuis n'importe quelle position** (le comte parle fort) | voir B9 |
| Vin | 1 tour | hôte adjacent à l'invité, vin > 0 | `verres +1`, `vin -1`. Si `verres ≥ tolerance` : ivre. Si `verres ≥ tolerance + 2` : endormi jusqu'à la fin du service |
| Incident | 1 tour | incidents > 0, depuis n'importe quelle position | Plat flambé : tous regardent `'centre'` 1 tour (aveuglement global). Toast : **ce n'est pas une diversion** : tous regardent l'hôte 1 tour, boivent 1 verre, et leur Méfiance baisse de 1 (le comte charme la table). Utile pour calmer, dangereux pour mordre |
| Feindre de manger | 1 tour | hôte assis en H0 | `deboutTours = 0` (la table cesse de chercher l'hôte des yeux) |
| Attendre | 1 tour | aucune | rien |
| Annuler | 0 | avant de confirmer seulement | annule le déplacement choisi pour en prendre un autre. Une action confirmée est définitive. |

- Boire sur un invité ivre donne +1 gorgée bonus, mais l'hôte est « grisé » : au prochain tour, il ne peut se déplacer que d'1 position. La gorgée bonus compte aussi dans les `gorgees` de la victime (évanouissement et mort compris). La prévisualisation l'affiche.
- **Aveuglement global :** tout effet qui fait regarder la même cible à toute la table (Plat flambé, Huîtres, Caviar, Canard flambé, Pièce montée, Gramophone) est un aveuglement global. **Un seul par service**, tous effets confondus : les autres sont grisés dans l'interface jusqu'au service suivant.
- **Évanouissement** (règle tranchée) : si `gorgees === sang`, l'invité s'évanouit et reste inconscient jusqu'à la fin du service. Conséquences, et rien d'autre :
  - tous les invités regardent l'évanoui pendant **2 tours seulement** (B6, règle 4). Cela **compte comme l'aveuglement global du service** : si celui-ci est déjà utilisé, les invités ne le regardent qu'1 tour ;
  - tous les invités gagnent +1 de Méfiance, une seule fois ;
  - regarder l'évanoui **ne fait pas** remarquer sa pâleur en plus (le +1 ci-dessus le couvre) ;
  - Rumeur de fin de dîner +2, et −1 fiole.
  Faire s'évanouir quelqu'un exprès revient donc à payer +1 de Méfiance sur toute la table, 2 de Rumeur et 1 fiole pour 2 tours de diversion : possible en dernier recours, jamais rentable.

## B8. Méfiance
- **Témoin d'une morsure** (défini en B4 bis : hôte dans le cône, sans obstacle) : +3, ou accusation immédiate si perspicacité effective ≥ 4. L'abbé (et le chasseur, après la version 1) accusent toujours immédiatement.
- **Pâleur (3 niveaux) :** niveau 1 dès la 1re gorgée (légère), niveau 2 si `gorgees ≥ ceil(sang / 2)`, niveau 3 si `gorgees ≥ sang − 1`. Un invité dont le cône contient un invité pâle sans obstacle le remarque si sa perspicacité est au moins 5 au niveau 1, au moins 3 au niveau 2, au moins 2 au niveau 3. Le médecin remarque dès le niveau 1. Il n'existe donc aucune gorgée sans trace. Chaque niveau nouvellement remarqué donne +1, une seule fois par paire et par niveau, et **jamais plus de +1 par tour et par paire** (remarquer d'un coup une pâleur de niveau 3 donne +1, pas +3 ; les niveaux sautés sont considérés comme vus). Le conjoint de la victime gagne +2 au lieu de +1.
- **Miroir (Bourgogne) :** +2.
- **Absence remarquée (coût en regards, pas de jauge) :** plus l'hôte reste debout longtemps, plus la table le cherche des yeux. Dans le regard au hasard (B6, règle 10), le poids « hôte » vaut 15 + 10 × `deboutTours` (maximum 65). Il n'y a pas de pénalité de Méfiance directe : le prix de l'absence, ce sont des yeux en plus sur la carte de chaleur. On revient s'asseoir et on feint de manger pour remettre ce poids à 15.
- **Être vu derrière une chaise sans mordre** ne coûte rien : le comte fait le tour de sa table, c'est normal. Le danger est seulement d'y être vu **en mordant**.
- **Méfiance contagieuse :** à la fin de chaque service, chaque invité à Méfiance 3 ou plus chuchote à ses proches (conjoint, ami) placés à distance 2 ou moins : ils gagnent +1 chacun, une fois par service et par paire.
- **Méfiance 5 :** accusation, fin du dîner (6 pour un invité `sceptique`).

## B9. Sujets de conversation
Au lancement d'un sujet T, chaque invité réagit selon son lien avec T :
- **Passionné** (T fait partie de ses passions) : `engage` pendant 3 tours. Son partenaire est l'invité engagé le plus proche. S'il est seul, il regarde l'hôte (il lui parle !).
- **Aversion** (T est son aversion) : `ennuye` pendant 3 tours (voir B6, règle 10).
- **Les autres :** si un invité engagé est à distance 2 ou moins, ils l'écoutent (le regardent) 2 tours, avec 50 % de chances (hash). Sinon, rien.
- Chaque sujet ne sert qu'une fois par dîner.
- Trait `sourd` : ignore les sujets.
- Trait `mondain` : quand il est engagé, tous ses voisins à distance 1 le regardent.

## B10. Génération des invités (`generator.ts`)
Entrée : `seed`, numéro du dîner, Rumeur, pool de la saison. Sortie : 12 invitations.

1. **Nouveaux invités :**
   - Prénom selon le genre (50/50), nom, profession au hasard (avec poids).
   - 2 traits au hasard, sans paires incompatibles (`traits.json` → `incompatible`).
   - Statistiques de base : perspicacité 1 à 5 (poids 15/25/30/20/10), sang 3 à 6 (poids 20/35/30/15), tolérance 1 à 5, bavardage 1 à 5.
   - Modificateurs de la profession puis des traits, bornés entre 1 et 5 (sang entre 2 et 7).
   - 2 passions différentes et 1 aversion différente.
2. **Rôles spéciaux :** à partir du dîner 4. La profession Médecin est elle-même un rôle : elle n'est jamais tirée avant le dîner 4.
   - Médecin et comtesse : 15 % chacun par invitation.
   - Abbé : 10 %.
   - Version 1 : médecin 15 %, abbé 10 %. La comtesse n'est pas tirée.
   - **Chasseur (couche de déduction, après la version 1) :** possible dès le dîner 2, au plus 1 parmi les 12 invitations. Probabilité selon la Rumeur : 10 % (0 à 2), 30 % (3 à 5), 60 % (6 et plus). Il est déguisé : sa fiche affiche une fausse profession. Pour le repérer **avant** de l'inviter :
     - chaque fiche d'invitation porte 1 détail ; le chasseur a toujours un vrai indice (canne à pommeau d'argent, « a voyagé dans les Carpates », refuse l'ail en sauce… liste de 10 dans `data/hunter_clues.json`), et 2 invités innocents par dîner portent un faux indice tiré de la même liste ;
     - entre deux dîners, la gazette publie une rumeur qui élimine un faux suspect ou précise un vrai indice (« l'homme à la canne n'a jamais quitté Paris ») ;
     - à table, il regarde l'hôte plus souvent (poids « hôte » ×4).
     Ne pas l'inviter est la victoire de déduction. L'inviter par erreur rend le dîner bien plus dangereux (il accuse dès qu'il voit une morsure).
3. **Invités qui reviennent :** à partir du dîner 2, 3 des 12 invitations viennent du pool. Leur Méfiance de départ est la moitié de leur `memory.mefiance` (arrondie au supérieur), ou la totalité avec le trait `rancunier`.
4. **Invités imposés :** 1 invitation par dîner est marquée « imposée ». La refuser fait monter la Rumeur de 1.
5. **Liens entre les 8 invités choisis** (tirés après le choix) : 1 couple (genres différents si possible, côte à côte ou face à face), 1 paire de rivaux (ne se regardent jamais au hasard), 1 paire d'amis (poids ×2 l'un vers l'autre).
6. **Plan de table :** automatique (couple face à face, rivaux éloignés), modifiable avec l'amélioration « Plan de table ».

**Tutoriel :** `tutorial.json` contient 4 invités fixes, une graine fixe et un script de 6 bulles d'aide (voir B14). Le générateur n'est pas utilisé.

## B11. Données de contenu (à mettre dans `data/`)

**Prénoms F (30) :** Adèle, Albertine, Alice, Augustine, Berthe, Blanche, Camille, Céleste, Clémence, Colette, Eugénie, Félicie, Georgette, Hortense, Irène, Joséphine, Juliette, Léonie, Louise, Lucie, Madeleine, Marguerite, Mathilde, Odette, Pauline, Rosalie, Simone, Suzanne, Valentine, Victoire.

**Prénoms M (30) :** Achille, Adrien, Alphonse, Anatole, Armand, Auguste, Baptiste, Célestin, Charles, Edmond, Émile, Ernest, Eugène, Félix, Gaston, Gustave, Henri, Honoré, Hippolyte, Isidore, Jules, Léon, Lucien, Marcel, Maurice, Octave, Philémon, Raoul, Théodore, Victor.

**Noms (45) :** Arnaud, Aubertin, Bastide, Belcourt, Bonnefoy, Chantereau, Clairval, Darnault, Delaroche, Delorme, Desmarets, Dufresne, Ferrand, Fontenay, Gauthier, Granval, Haudricourt, Jolivet, Lacombe, Lafargue, Lambertin, Lemoine, Marchetti, Montclar, Morvan, Noiret, Ollivier, Peyrac, Quentin, Rambert, Rochefort, Saint-Aubin, Sauvage, Tessier, Valmont, Vasseur, Verdier, Vernier, Villeneuve, Beauval, Corbin, Duvernay, Lestrange, Mirabel, Torcy. Ajouter « de » devant 20 % des noms pour les titrés.

**Professions (15) :**

| id | Nom affiché | Effet |
|---|---|---|
| medecin | Médecin | rôle médecin (remarque la pâleur dès la 1re gorgée), perspicacité +1 |
| notaire | Notaire | perspicacité +1, bavardage −1 |
| peintre | Peintre | remarque la pâleur avec perspicacité −1 requise |
| banquier | Banquier | passion forcée : affaires |
| cantatrice | Cantatrice / Ténor | trait mondain ajouté |
| officier | Officier | sang +1, passion forcée : chasse |
| poete | Poète | trait curieux ajouté |
| journaliste | Journaliste | en fin de dîner, si Méfiance ≥ 3 : Rumeur +1 en plus |
| rentier | Rentier / Rentière | bavardage +1 |
| explorateur | Explorateur / Exploratrice | passion forcée : voyages, sang +1 |
| pianiste | Pianiste | passion forcée : opéra |
| romancier | Romancier / Romancière | trait curieux ajouté |
| industriel | Industriel | passion forcée : affaires, perspicacité +1 |
| professeur | Professeur | passion forcée : sciences |
| couturier | Couturier / Couturière | remarque la pâleur avec perspicacité −1 requise |

**Traits (20)**, chacun change une règle :

| id | Effet |
|---|---|
| myope | portée de vue 2 au lieu de 3,5 (B4 bis) |
| bavard | bavardage +1 |
| gourmand | regarde son assiette pendant l'entrée et le plat (B6, règle 9) |
| jaloux | regarde l'hôte s'il est derrière son conjoint |
| curieux | regarde l'hôte quand il se déplace |
| timide | ne s'engage jamais dans un sujet, même sur ses passions (il écoute seulement) ; regard au hasard : poids « assiette » ×2 |
| distrait | sa cible change à chaque tour, même engagé (les règles 5 à 10 tirées à chaque tour) |
| romantique | si l'hôte lui sert du vin, ne regarde que l'hôte pendant 2 tours |
| mondain | attire les regards de ses voisins quand il parle (B9) |
| anemique | sang −1 |
| robuste | sang +1 |
| sceptique | accuse à Méfiance 6 au lieu de 5 |
| superstitieux | a de l'ail sur lui : le mordre rend l'hôte « grisé » pendant 2 tours |
| somnolent | s'endort 2 tours au début du dessert |
| rancunier | garde toute sa Méfiance d'un dîner à l'autre |
| sourd | ignore les sujets de conversation |
| pieux | porte une croix : on ne peut pas le mordre |
| ivrogne | tolérance +2, mais le mordre ivre donne +2 gorgées au lieu de +1 |
| observateur | perspicacité +2 |
| hypocondriaque | se plaint s'il est pâle : ses voisins le regardent 1 tour (B6, règle 4 bis) |

Paires incompatibles : myope + observateur, anémique + robuste, timide + mondain, bavard + timide, sourd + mondain.

**Sujets (8) :** Opéra, Chasse, Politique (fictive : « la réforme du tramway »), Ragots mondains, Voyages, Sciences, Art, Affaires.

**Améliorations (12)**, permanentes pour la saison, achetées à la Confrérie (voir B16) :

| id | Prix (fioles) | Effet |
|---|---|---|
| lustre | 7 | 1 fois par dîner : les 2 places choisies et les positions de l'hôte derrière elles sont hors de tout cône pendant 1 tour (intégré à `vis[]`) |
| majordome | 9 | +1 incident par dîner |
| poudre | 5 | 1 fois par dîner : la pâleur d'un invité baisse d'un niveau |
| gramophone | 6 | nouveau sujet « Musique » : tous les invités sauf les sourds regardent le gramophone 1 tour |
| grand_cru | 5 | chaque verre compte double pour l'ivresse |
| plan_de_table | 4 | échanger 2 invités avant le dîner |
| cave | 8 | action « Raccompagner à la cave » : 2 tours hors de la salle avec un invité, morsure sans témoin, mais son conjoint et ses amis gagnent +1 |
| paravent | 6 | bloque la ligne de vue sur le segment entre 2 places choisies avant le dîner (intégré à `vis[]`) |
| cape | 7 | déplacement jusqu'à 3 positions |
| sels | 4 | un évanouissement ne dure qu'1 tour |
| voile | 4 | le miroir de Bourgogne est voilé |
| reserve | 3 | +3 verres de vin par dîner |

**Répliques (barks.json)** : 3 à 5 phrases par événement, avec des variables. Exemples :
- pâleur remarquée : « {nom}, vous êtes blanc comme un linge ! »
- sujet engagé : « La chasse, parlons-en ! »
- ennui : « {sujet}… Quel ennui. »
- accusation : « Comte… pourquoi ne touchez-vous jamais à votre assiette ? »

## B12. Saison (`season.ts`)
- **Objectif de saison (pourquoi 10 dîners) :** l'histoire tient en une ligne. Le comte arrive à Paris pour la Saison mondaine et doit tenir jusqu'au **Grand Dîner** du préfet, qu'il donne lui-même au dîner 10. S'il le réussit, il est admis dans la bonne société et peut hiverner tranquille. Le Grand Dîner a des règles propres : quota 9, les 2 invités les plus méfiants du pool sont imposés, et, si la Rumeur est d'au moins 4, un invité `observateur` est garanti (un chasseur après la version 1). Une courte scène de 3 phrases ouvre les dîners 1, 5 et 10.
- **Démarrage :** graine de saison, demeure, difficulté, Rumeur = 0, dette = 0, pool = vide.
- **Pour chaque dîner *n* de 1 à 10 :**
  1. Générer 12 invitations et en choisir 8 (6 pour le dîner 1).
  2. Jouer le dîner.
  3. Calculer la fin du dîner :
     - Rumeur +1 par invité ayant une Méfiance ≥ 3, +2 par évanouissement, +4 en cas d'accusation.
     - Dette = max(0, quota − bu), qui s'ajoute au quota suivant. Après une accusation, cette dette est plafonnée à 1. Si la dette dépasse 2 : frénésie, défaite.
     - Fioles gagnées, et remboursement éventuel de la dette avec la réserve (voir B16).
     - Mettre à jour la mémoire des invités, et ajouter au pool ceux qui ne sont pas encore dedans.
  4. Proposer la transformation d'un invité éligible (voir B17).
  5. Boutique de la Confrérie, puis composition du menu du dîner suivant (voir B16).
- **Difficultés :**
  - Baron : Rumeur max 12, quota −1.
  - Comte : normal.
  - Prince des ténèbres : Rumeur max 8. Les invités de perspicacité 5 affichent « ? » pour leurs regards au hasard. Leur tirage se fait sur les 6 options, sans limite à 2 cibles.
- **Fin de saison :** selon les priorités de la partie A, section 7.

- **Entre deux saisons (profil) :** une nouvelle saison repart de zéro : fioles, plats, améliorations, complices, Rumeur et pool d'invités. Seul le **profil** est conservé, et il débloque du contenu :
  - Terminer une saison sans défaite à Paris débloque la Bourgogne. En Bourgogne, cela débloque Venise.
  - Terminer une saison sans défaite en difficulté Comte débloque Prince des ténèbres.
  - Fin « Le Gentilhomme » : débloque le plat **Consommé clair** (Plat, 3 fioles : les invités engagés dans un sujet le restent 1 tour de plus).
  - Fin « Le Cercle » : débloque le plat **Bordeaux millésimé** (Digestif, 3 fioles : ce service, les invités ivres ne parlent plus fort et n'attirent plus les regards).
  - Première fin « Les Torches » : débloque le plat **Soupe à l'oignon** (Entrée, 2 fioles : Méfiance −1 pour l'invité le plus méfiant).
  - Le profil garde aussi les statistiques (saisons jouées, fins vues, meilleur score au dîner du soir).

## B13. Interface du dîner (DinnerScene)
- **Haut (12 % de l'écran) :** service en cours (4 pastilles), jauge de soif « bu / quota », vin, incidents, Rumeur.
- **Centre (63 %) :** la table, vue de dessus. Têtes de 44 px de diamètre minimum. 0 à 5 points de Méfiance au-dessus de chaque tête. Pâleur montrée par la teinte **et** par 0 à 3 gouttes blanches (lisible par les daltoniens). Méfiance en points pleins, accusation proche (4) en point rouge **et** clignotant.
- **Carte de chaleur (affichage par défaut) :** chacune des 10 positions de l'hôte est colorée selon le nombre d'yeux qui la verront au prochain tour (0 = rien, 1 = jaune, 2 et plus = rouge), avec le chiffre. Les yeux incertains sont hachurés (« 1? »). C'est l'information principale de l'écran.
- **Flèches, à la demande :** toucher un invité affiche sa flèche actuelle (pleine), celle du prochain tour (pointillée) et **celle du tour d'après (pointillé clair)**. Si le regard du tour n+2 dépend du hasard (B6, règle 10), il s'affiche « ? » : le joueur sait qu'il ne sait pas. Un invité au regard incertain affiche 2 flèches pointillées vers ses 2 cibles possibles, avec le pourcentage sur chacune. Un bouton « Tous les regards » affiche toutes les flèches du prochain tour.
- **Pourquoi ce regard :** toucher une flèche ouvre une petite fiche qui donne la chaîne complète : la règle gagnante et les règles qu'elle a battues (« Engagé dans le sujet Chasse (règle 5), plus fort que : voisin bavard (règle 8), hasard (règle 10) »).
- **Liens :** couple = trait doré entre les deux têtes, amis = trait vert, rivaux = trait gris barré. Ce sont les chemins de la contagion (B8).
- **Bas (25 %) :** barre de 5 boutons de 48 px minimum (5 × 48 = 240 px, ce qui tient dans les 390 points de large avec les marges) : Mordre, Sujet, Vin, Incident, et un 5e bouton contextuel. Ce 5e bouton est « Feindre de manger » quand l'hôte est en H0, « Attendre » partout ailleurs. Dessous : « Confirmer » et « Annuler ».
- **Fiche invité :** panneau qu'on tire vers le haut. Elle ne cache jamais la place de l'invité.
- **Icônes de raison :** au bout de chaque flèche prévue, une icône de 16 px indique la cause (bulle = sujet, verre = bavard ivre, assiette, œil = trait, dé = hasard, étoile = incident).
- **Aperçu des sujets :** toucher « Sujet » n'ouvre pas 8 prévisualisations successives. Une seule vue montre une rangée de pastilles (les sujets restants) ; en glissant le doigt sur la rangée, la table colore en direct les invités engagés (vert) et ennuyés (orange), et affiche le nombre d'yeux sur chaque position de l'hôte. Le choix reste une décision, sans tester chaque option une par une.
- Toutes les zones tactiles font au moins 48 px.

## B14. Tutoriel (tutorial.json)
Dîner fixe, 4 invités, 3 services de 4 tours, quota 3.
1. **Regards :** « Les flèches montrent où chacun regarde. Les pointillés, où il regardera au prochain tour. » Action imposée : Attendre.
2. **Morsure :** « Placez-vous derrière Hortense. Personne ne regardera par ici au prochain tour. Mordez. »
3. **Sujets :** « Gaston va vous voir. Lancez “Chasse” : il se tournera vers Achille. »
4. **Vin :** « Un invité ivre voit mal… mais il parle fort, et ses voisins le regardent. »
5. **Pâleur :** « Hortense pâlit. Ceux qui la regardent finiront par se poser des questions. Buvez ailleurs. »
6. **Absence :** « Plus vous restez debout, plus vos invités vous cherchent des yeux. Revenez vous asseoir et feignez de manger. »

## B15. Étapes de développement et critères d'acceptation
1. **Cœur logique (sans interface)** : `rng`, `table`, `gaze`, `actions` et `dinner` avec 6 invités codés en dur. Tests :
   - même graine et mêmes actions donnent le même résultat ;
   - la prévisualisation est égale au résultat réel pour les règles 1 à 9 ; pour la règle 10, le résultat est toujours l'une des 2 cibles affichées ;
   - sur 1 000 tours au hasard, l'interface et le moteur annoncent les mêmes témoins ;
   - un témoin perspicace accuse.
2. **Prototype jouable en formes grises** : DinnerScene minimale, 1 service de 10 tours, 3 sujets. Doit tourner sur un téléphone via `vite --host`.
3. **Dîner complet** : 4 services, vin, incidents, pâleur, générateur d'invités, fiche invité. Test : 1 000 dîners simulés par un joueur automatique « moyen », sans plantage ; ce joueur réussit 85 à 92 % des dîners (cible unique, voir B21).
4. **Saison** : invitations, pool, Rumeur, dette, fioles, boutique, menu, complices, améliorations, fins, profil, sauvegarde. Tests d'économie, sur 200 saisons simulées par un joueur automatique qui achète au hasard parmi ce qu'il peut payer :
   - revenu moyen par saison gagnée entre 40 et 60 fioles, et aucune saison au-dessus de 80 ;
   - répartition des dépenses du joueur « au hasard » : plats 40 à 55 %, améliorations 30 à 45 %, gazette 8 à 18 % ;
   - le joueur « au hasard » achète en moyenne entre 2 et 3,5 améliorations par saison ;
   - en difficulté Comte, le joueur moyen qui achète au hasard gagne 55 à 70 % de ses saisons (B21) ;
   - **la table compte plus que la boutique :** ne jamais rien acheter fait perdre entre 10 et 25 points de victoires (assez pour que la boutique serve, pas assez pour qu'elle décide de la partie), et l'écart entre un joueur faible et un joueur fort qui achètent pareil est au moins deux fois plus grand ;
   - corrélation entre les fioles des 3 premiers dîners et celles des 7 suivants inférieure à 0,2 (pas d'effet boule de neige) ;
   - les saisons où le joueur dépense tout chaque fois ne gagnent pas plus de 15 % plus souvent que celles où il garde une réserve.
   Le fichier `tools/sim_economie.py` (voir B18) donne déjà ces mesures sur un modèle simplifié : le refaire en TypeScript avec le vrai moteur et comparer.
   Si un test d'économie échoue, ajuster d'abord les prix, puis les gains. Si un test de difficulté échoue, ajuster les quotas et la perspicacité, jamais les prix.
5. **Tutoriel.**
6. **Habillage** : accessoires vectoriels, palette, animations courtes (morsure 0,4 s, évanouissement), sons.
7. **Dîner du soir (sans serveur), anglais, Capacitor, sortie.** Après la sortie seulement : Bourgogne, Venise, mode Éternité, contenu hors version 1 (B20).

Chaque étape commence seulement si la précédente passe ses tests et si le prototype est jugé amusant.

## B16. Fioles de sang, boutique et menu

**Principe :** il n'y a qu'une monnaie, le sang. Ce qui est bu jusqu'au quota nourrit le comte. Ce qui est bu en plus est mis en fiole et sert à acheter. Boire plus rapporte donc plus, mais coûte en risque.

**Fioles gagnées en fin de dîner :**

| Condition | Fioles |
|---|---|
| Chaque gorgée bue au-delà du quota | +1 (maximum 4 par dîner : la Confrérie ne stocke pas plus) |
| Quota atteint (prime de la Confrérie) | +2 |
| Discrétion : aucun invité à Méfiance ≥ 3 en fin de dîner | +2 |
| Chaque invité imposé accepté | +1 |
| Chaque évanouissement (sang gâché) | −1 |
| Accusation | aucune fiole ce dîner |

Un dîner typique rapporte 4 à 8 fioles, soit environ 40 à 70 par saison réussie. La réserve ne descend jamais sous 0.

**Rembourser la soif :** si `bu < quota` à la fin d'un dîner, le jeu propose de combler l'écart avec la réserve, 1 fiole par gorgée manquante. Ce qui n'est pas comblé devient une dette (voir B12). Garder des fioles est donc une assurance.

**La Confrérie (boutique), entre deux dîners :**
- 3 plats tirés au hasard (graine de saison + numéro du dîner) dans le catalogue ci-dessous, chacun en 1 exemplaire.
- À partir du dîner 3 : 3 améliorations tirées au hasard parmi celles pas encore possédées (prix en B11).
- Toujours disponible : **« Le silence de la gazette »** : Rumeur −2. Prix 6 fioles, puis +2 à chaque achat dans la saison.
- Bouton « Renouveler l'étal » : 2 fioles, une fois par visite.
- Les plats achetés sont consommables (1 utilisation). On peut en garder au maximum 6 en réserve.

**Le menu :** avant chaque dîner, chaque service reçoit un plat. Par défaut, c'est un plat gratuit sans effet. Un plat acheté ne va que dans son service. Le catalogue compte 3 plats par service.

**Catalogue des plats (12 au départ, plus 3 à débloquer, voir B12) :**

| Service | Plat | Prix (fioles) | Effet |
|---|---|---|---|
| Entrée | Champagne | 2 | tous les invités +1 verre au début du service |
| Entrée | Huîtres | 3 | au 1er tour du service, tous regardent leur assiette (sauf les distraits) |
| Entrée | Velouté fortifiant | 3 | sang +1 pour 2 invités au choix pendant ce dîner |
| Plat | Caviar en garniture | 2 | au 1er tour du service, tous regardent leur assiette |
| Plat | Canard flambé | 2 | 1 incident « plat flambé » gratuit, à déclencher pendant ce service |
| Plat | Gibier en sauce | 2 | au début du service, les passionnés de Chasse s'engagent 3 tours sans consommer le sujet |
| Dessert | Plateau de fromages forts (servi avant le dessert) | 1 | les gourmands regardent leur assiette tout le service, mais tous les autres sont « ennuyés » 2 tours (risqué) |
| Dessert | Pièce montée | 3 | tous regardent le centre pendant 1 tour, à déclencher pendant ce service |
| Dessert | Baba au rhum | 2 | +1 verre pour tous |
| Digestif | Trou normand | 4 | Méfiance −1 pour tous, et +1 verre pour tous |
| Digestif | Tisane de pavot | 4 | l'invité qui a bu le plus de verres s'endort jusqu'à la fin du dîner |
| Digestif | Cigares au fumoir | 3 | perspicacité −1 pour tous pendant ce service (la fumée) |

**Règles d'affichage :** pendant le dîner, la pastille du service montre l'icône du plat prévu. Un plat « à déclencher » ajoute un bouton dans la barre d'actions pendant son service, et ce déclenchement coûte 1 tour. La jauge de soif montre en couleur différente les gorgées au-delà du quota (« + 2 fioles »).

**Types à ajouter :**
```ts
interface SeasonState {
  // ...existant
  fioles: number;
  inventory: string[];          // ids de plats achetés, 6 maximum
  upgrades: string[];
  gazetteBought: number;
  complices: string[];          // ids d'invités transformés, 2 maximum
}
interface Menu { services: [string, string, string, string] } // 'defaut' ou id de plat
```

## B17. Transformer un invité en complice

C'est la vraie récompense à long terme : faire grandir son « cercle ».

- **Invité éligible** (à partir du dîner 3) : il a assisté à au moins 2 dîners de la saison, il a été mordu jusqu'au niveau de pâleur 2 au moins une fois, sans jamais s'évanouir, et sa Méfiance actuelle est ≤ 1.
- **Coût :** 5 fioles et Rumeur +1 (il disparaît une semaine).
- **Limite :** 2 complices par saison.
- **Effets à table :** un complice peut être invité gratuitement. Il compte comme l'un des 8 invités, mais **il apporte 1 gorgée au début du dîner** (il a chassé pour vous : `soif.bu +1`). Il ne prive donc pas le comte de sang : avec 2 complices et un invité pieux au Grand Dîner, il reste 5 invités à mordre et 2 gorgées déjà acquises pour un quota de 9. De plus :
  - il ne regarde jamais l'hôte ni une morsure, et ne gagne jamais de Méfiance ;
  - on ne peut pas le mordre ;
  - une fois par dîner, l'action « Signe au complice » lui fait créer une diversion : tous ses voisins à distance 2 ou moins le regardent pendant 1 tour, sans coûter d'incident.
- **Risque :** un médecin ou un chasseur placé à distance 1 d'un complice le remarque (pas de reflet, peau froide) : Méfiance +1 par service passé à côté de lui.
- **Fin secrète supplémentaire, « Le Cercle »** (priorité entre Frénésie et Gentilhomme) : terminer la saison avec 2 complices.

## B18. Simulateur d'économie (fourni)

Le fichier `sim_economie.py`, à placer dans `tools/`, simule des saisons entières **sans** le vrai moteur de regards. Il modélise un dîner par un nombre de « fenêtres sûres » (environ 6 par dîner pour un joueur moyen, plus celles apportées par les plats et les améliorations) et par le risque des morsures prises hors fenêtre. Il sert à régler les prix, pas la difficulté du dîner.

Résultats avec les chiffres de ce document (version 3, 3 000 saisons par profil, difficulté Comte) :

| Profil | Victoire | Fioles par saison | Améliorations | Plats / améliorations / gazette |
|---|---|---|---|---|
| Moyen, prudent, achète au hasard | 70 % | 48 | 2,7 | 48 / 38 / 13 % |
| Moyen, gourmand opportuniste, au hasard | 61 % | 57 | 3,3 | 43 / 42 / 15 % |
| Moyen, prudent, achète malin | 70 % | 48 | 4,0 | 38 / 54 / 9 % |
| Fort, prudent, au hasard | 82 % | 50 | 3,1 | 47 / 40 / 13 % |
| Faible, prudent, au hasard | 34 % | 45 | 2,1 | 52 / 36 / 12 % |
| Moyen, prudent, n'achète rien | 48 % | 46 | 0 | — |

Ce que le modèle indique (à confirmer, voir plus bas) :
- La boutique pèse moins que la table : ne rien acheter coûte 22 points (70 % → 48 %), alors que passer de faible à fort en rapporte 48 (34 % → 82 %). C'est le but de la version 3 : effets des plats et améliorations divisés par deux, et déplacement + action à chaque tour.
- Le gourmand opportuniste gagne 9 fioles de plus pour 9 points de victoire en moins : un vrai choix.
- Plus de Frénésie surprise : la dette plafonnée à 1 après une accusation rend l'accusation récupérable.
- Pas d'effet boule de neige (corrélation début/fin de saison entre −0,19 et −0,01).

Limites, à ne pas oublier :
- Ce simulateur modélise un dîner par un nombre de « fenêtres sûres ». Il ne calcule pas les regards, l'évanouissement, la contagion ni l'absence et la vision en cônes règle par règle. Ses pourcentages règlent l'économie et donnent un ordre de grandeur, **ils ne prouvent pas que le jeu est équilibré**.
- La plupart des défaites viennent des Torches (Rumeur). Si le vrai jeu le confirme et que c'est frustrant, baisser la Rumeur par invité méfiant plutôt que les quotas.

## B19. Score de dîner

Sert au Dîner du soir et aux meilleurs scores personnels.

- **Score** = 10 × fioles gagnées ce dîner + 5 × invités à Méfiance 0 en fin de dîner + 3 × tours restants − 20 × évanouissements. Une accusation donne 0.
- **Clore le dîner :** au début de chaque service, si le quota est déjà atteint, un bouton « Clore le dîner » termine le dîner tout de suite. Les tours non joués comptent comme « tours restants ». Ça récompense le joueur efficace et raccourcit les sessions.
- Le Dîner du soir enregistre le meilleur score du jour en local et produit un code de partage `CONVIVIUM-AAAAMMJJ-score` (aucun serveur, donc aucune triche à gérer).

## B20. Envergure de la version 1

Tout le contenu de ce document n'est **pas** dans la version 1. La version 1 contient :
- **1 demeure :** Paris. Bourgogne et Venise viennent après la sortie.
- **12 traits :** myope, bavard, gourmand, jaloux, curieux, timide, mondain, anémique, robuste, sceptique, pieux, observateur. Les 8 autres plus tard.
- **2 rôles :** médecin, abbé. Le chasseur déguisé (avec ses indices et les rumeurs de la gazette) et la comtesse viennent après la version 1.
- **8 plats :** Champagne, Huîtres, Caviar en garniture, Canard flambé, Gibier en sauce, Pièce montée, Trou normand, Tisane de pavot. Les 4 autres et les 3 plats à débloquer plus tard (en version 1, le profil débloque seulement Prince des ténèbres).
- **8 améliorations :** lustre, majordome, poudre, plan de table, cave, paravent, sels, réserve.
- **Gardé :** complices, fioles, boutique, Grand Dîner, Dîner du soir sans serveur, français et anglais.
- **Retiré de la version 1 :** chasseur déguisé, indices d'invitation et rumeurs de la gazette, image de fin de dîner à partager, mode Éternité, classement en ligne, miroir, demeures Bourgogne et Venise.

Le générateur (B10) doit lire ces listes depuis les fichiers de données, avec un champ `"v1": true`, pour ajouter le reste sans toucher au code.

## B21. Cible de difficulté (unique)

Une seule cible, à laquelle tous les tests se rapportent :
- **Difficulté Comte, joueur moyen :** 55 à 70 % de saisons gagnées, soit environ 9 dîners réussis sur 10.
- **Baron :** 75 à 85 %. **Prince des ténèbres :** 30 à 45 %.
- Prototype (1 service) : le joueur réussit environ 9 fois sur 10. **Définition du risque :** la prévisualisation est exacte sauf pour les regards au hasard (« 1? »), donc le risque vient de ces regards et de l'horizon. Une partie « avec risque » contient au moins une morsure confirmée avec un œil incertain (« 1? ») sur la position de l'hôte, ou un déplacement engagé alors que le regard d'un invité au tour n+2 était « ? ». Le test mesure que ça arrive dans au moins 70 % des parties.
- Pour régler : d'abord les quotas, puis la perspicacité moyenne, puis la Rumeur par invité méfiant. Jamais les prix (ils règlent l'économie, pas la difficulté).

## B22. Budget de tours (dîner joué sur papier, quota 8)

Vérification que 20 tours suffisent, **en ignorant les regards** (c'est le cas le plus favorable). Anneau : H0 → B0 (G1) → B1 (G2) → B2 (G3) → B3 (G4) → H1 → B7 (D4) → B6 (D3) → B5 (D2) → B4 (D1) → H0. Colonne « Debout » : `deboutTours` (B8). Le poids « hôte » dans les regards au hasard vaut 15 + 10 × ce chiffre.

| Tour | Déplacement | Action | Gorgées | Debout |
|---|---|---|---|---|
| 1 | H0 → B0 | Sujet « Chasse » | 0 | 1 |
| 2 | — | Mordre G1 | 1 | 2 |
| 3 | → B1 | Mordre G2 | 2 | 3 |
| 4 | → B0 → H0 | Feindre de manger | 2 | 0 |
| 5 | → B4 | Mordre D1 | 3 | 1 |
| 6 | → B5 | Mordre D2 | 4 | 2 |
| 7 | → B6 | Mordre D3 | 5 | 3 |
| 8 | → B5 → B4 | Sujet | 5 | 4 |
| 9 | → H0 | Feindre de manger | 5 | 0 |
| 10 | — | Attendre (lire la table) | 5 | 0 |
| 11 | → B0 → B1 | Vin à G2 | 5 | 1 |
| 12 | → B2 | Mordre G3 | 6 | 2 |
| 13 | → B3 | Mordre G4 | 7 | 3 |
| 14 | → B2 → B1 | Incident | 7 | 4 |
| 15 | → B0 → H0 | Feindre de manger | 7 | 0 |
| 16 | → B4 → B5 | Sujet | 7 | 1 |
| 17 | → B6 → B7 | Mordre D4 | 8 | 2 |
| 18-20 | retour vers H0 | marge | 8 | — |

Conclusions :
- Avec **un déplacement et une action par tour**, le quota 8 est atteint au tour 17 avec 3 tours de marge, sans jamais rester plus de 4 tours debout (poids « hôte » au plus 55). Ce sont ces tours de marge que les regards vont consommer : c'est la tension voulue.
- Avec l'ancienne règle (se déplacer coûtait un tour entier), le même plan demandait environ 30 tours : c'est pour cela que la règle a changé.
- Quota 9 + 1 de dette = 10 gorgées est proche du maximum faisable : c'est le Grand Dîner, et c'est voulu qu'il soit serré.
- À refaire avec le vrai moteur au début de l'étape 3, avec les regards cette fois.

## B23. Technique mobile, achats et partage

- **Stockage :** `src/core/storage.ts` avec une interface unique (`get`, `set`). Sur mobile : Capacitor Preferences. Sur le web : localStorage. Toute sauvegarde porte `saveVersion`. Au chargement, les fonctions `migrations[n]` font passer une sauvegarde de la version n à n+1. Test : une sauvegarde de chaque version passée se charge sans perte.
- **Achat intégré :** un seul produit non consommable, « Saisons complètes », via un plugin d'achats Capacitor (par exemple RevenueCat). Bouton « Restaurer mes achats » dans les options. Le jeu reste jouable hors ligne : le déblocage est gardé en local et revérifié à la prochaine connexion.
- **Image de fin de dîner (après la version 1) :** à la fin de chaque dîner, le jeu dessine la « table aux 8 flèches » (dernier état des regards, pâleurs, score et code du Dîner du soir) dans une image 1080 × 1350, et propose de la partager avec le plugin Capacitor Share. C'est l'image marketing du jeu.
