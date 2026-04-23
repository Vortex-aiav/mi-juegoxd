import * as Phaser from 'phaser';

export class Mushroom extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'mushroom');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(0.15); // Mucho más pequeño
    this.setBounce(0.2);
    this.setCollideWorldBounds(true);
  }
}
