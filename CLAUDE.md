# Convivium — règles de travail

Document de conception : `Convivium_GDD.md`. En cas de doute, la partie B fait foi.

## Avancement
- On avance **une seule étape de B15 à la fois**. On ne passe à l'étape suivante que quand l'utilisateur le demande.
- Si le document **se contredit**, ou si un choix non écrit **change vraiment le jeu** (difficulté, risque, lignes de vue), **poser la question** au lieu de deviner.
- Les détails mineurs non écrits : les trancher selon l'esprit du document, puis les **lister à la fin de l'étape** pour que l'utilisateur puisse corriger.

## Décisions déjà prises
- Prototype à 6 invités : places G1-G3 et D1-D3 ; G4 et D4 vides (= voisin manquant).
- Évanouissement : les 2 tours de regards vers l'évanoui commencent au tour **suivant** (pas de témoins créés par l'évanouissement).
- Invités qui « écoutent » un sujet : même priorité que la règle 5 (raison « sujet »).
- Regard au hasard, option « autre » : un autre invité tiré par hash (ni voisin, ni en face, ni rival), connu dès la prévisualisation.
- Visuels des invités : **invités complets** (vus de dessus, tournés vers la droite, `assets_bruts/invites_a` et `invites_b`, 24 looks) au lieu des têtes + accessoires de A8. On retourne le sprite pour le côté droit. Les accessoires générés servent d'icônes dans la fiche invité. Médecin = `invites_a` n° 11, abbé = n° 12.
- Images générées : dans `assets_bruts/` (prompts dans `docs/prompts_visuels.md`). Elles servent à l'étape 6 (habillage).

## Architecture
- Toute la logique du jeu va dans `src/core/`, en TypeScript pur, **sans Phaser**. Phaser (`src/ui/`) ne fait que lire l'état et envoyer des actions.
- Tout est **déterministe** : chaque tirage d'un tour passe par `hash(seed, tick, seatIndex, salt)` (B5), jamais par un générateur avec état.
- Toute logique est testée avec Vitest (`tests/`).

## Fin de chaque étape
1. Lancer les tests : `npm test` (et `npx tsc --noEmit`).
2. Faire un commit.
3. Montrer le résultat à l'utilisateur et expliquer en quelques lignes ce qui a été fait.

## Tester sur téléphone
Lancer `npm run dev -- --host` et donner à l'utilisateur l'adresse « Network » affichée par Vite (le téléphone doit être sur le même réseau Wi-Fi).
