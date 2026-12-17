import Phaser from 'phaser';

/** Durée minimale d'affichage de l'écran de chargement, depuis l'ouverture de la page. */
const MIN_LOADER_MS = 2000;

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  create(): void {
    // Le jeu est prêt. L'écran de chargement d'index.html reste au moins 2 s
    // (sinon, depuis le cache, il disparaît avant qu'on le voie), puis s'efface.
    this.scene.start('Dinner');
    const loader = document.getElementById('loader');
    if (!loader) return;
    const wait = Math.max(0, MIN_LOADER_MS - performance.now());
    setTimeout(() => {
      loader.classList.add('hide');
      setTimeout(() => loader.remove(), 400);
    }, wait);
  }
}
