import * as Phaser from 'phaser';

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number, texture: string = 'ball') {
    super(scene, x, y, texture);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setBounce(0.2);
  }

  jump() {
    if ((this.body as Phaser.Physics.Arcade.Body).blocked.down) {
      this.setVelocityY(-350);
    }
  }

  moveLeft() {
    this.setVelocityX(-200);
  }

  moveRight() {
    this.setVelocityX(200);
  }

  stop() {
    this.setVelocityX(0);
    return this;
  }
}
