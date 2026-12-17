import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  create(): void {
    // Le jeu est prêt : on fait disparaître l'écran de chargement d'index.html.
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hide');
      setTimeout(() => loader.remove(), 400);
    }
    this.scene.start('Dinner');
  }
}
