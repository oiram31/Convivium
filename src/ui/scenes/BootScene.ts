import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  create(): void {
    this.add.text(195, 422, 'Convivium', { fontSize: '32px', color: '#e8dcc0' }).setOrigin(0.5);
  }
}
