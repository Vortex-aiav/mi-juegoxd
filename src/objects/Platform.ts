import * as Phaser from 'phaser';

export class Platform extends Phaser.Physics.Arcade.StaticGroup {
  constructor(scene: Phaser.Scene) {
    super(scene.physics.world, scene);
    // Puedes agregar métodos personalizados aquí si lo necesitas
  }
}
