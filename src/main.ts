import Phaser from 'phaser';
import { BootScene } from './ui/scenes/BootScene';
import { DinnerScene } from './ui/scenes/DinnerScene';

// Écran de référence portrait 390 × 844 (B1).
new Phaser.Game({
  type: Phaser.AUTO,
  backgroundColor: '#1a0d10',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 390, height: 844 },
  scene: [BootScene, DinnerScene],
});
