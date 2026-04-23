import * as Phaser from 'phaser';

export class Goal extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'goal');
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // Static
  }
}
