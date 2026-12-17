# Convivium — règles de travail

Document de conception : `Convivium_GDD.md`. En cas de doute, la partie B fait foi.

## Avancement
- On avance **une seule étape de B15 à la fois**. On ne passe à l'étape suivante que quand l'utilisateur le demande.
- Si une règle du document est ambiguë ou contradictoire, **poser la question** au lieu de deviner.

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
