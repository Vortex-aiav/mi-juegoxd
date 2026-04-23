import * as Phaser from 'phaser';

export class Snake extends Phaser.Physics.Arcade.Sprite {
  private speed: number;
  private direction: number;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'snake');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(0.25);
    this.setCollideWorldBounds(true);
    this.setBounce(1, 0);
    this.speed = Phaser.Math.Between(60, 120);
    this.direction = Phaser.Math.Between(0, 1) === 0 ? -1 : 1;
    this.setVelocityX(this.speed * this.direction);
  }

  update() {
    // Cambia de dirección si toca los bordes
    if (this.body.blocked.left || this.body.blocked.right) {
      this.setVelocityX(-this.body.velocity.x);
    }
  }
}
