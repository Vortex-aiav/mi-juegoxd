import * as Phaser from 'phaser';
import { Player } from './objects/Player';
import { Goal } from './objects/Goal';

export class GameScene extends Phaser.Scene {
    private player!: Player;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private platforms!: Phaser.Physics.Arcade.StaticGroup;
    private goal!: Goal;

    constructor() {
        super('GameScene');
    }

    preload() {
        // Carga un placeholder. Si no tienes la imagen, fallará, pero puedes usar un rectangulo
        this.load.image('ball', 'assets/player.png');
        this.load.image('platform', 'assets/platform.png');
        this.load.image('goal', 'assets/goal.png'); // Imagen para la meta
    }

    create() {
        // 1. Plataformas
        this.platforms = this.physics.add.staticGroup();
        // Suelo largo
        this.platforms.create(400, 580, 'platform').setScale(4, 0.5).refreshBody();
        // Plataformas flotantes
        this.platforms.create(600, 450, 'platform');
        this.platforms.create(200, 350, 'platform');
        this.platforms.create(400, 220, 'platform');

        // 2. Jugador estilo Mario
        this.player = new Player(this, 100, 500);
        this.physics.add.collider(this.player, this.platforms);

        // 3. Meta (Goal) al final del mapa
        this.goal = new Goal(this, 750, 520);
        this.goal.setScale(0.7);
        this.physics.add.overlap(this.player, this.goal, this.reachGoal, undefined, this);

        // 4. Inicializar controles
        this.cursors = this.input.keyboard!.createCursorKeys();
    }

    private reachGoal() {
        this.add.text(300, 200, '¡Ganaste!', { fontSize: '48px', color: '#fff', backgroundColor: '#000' });
        this.player.setVelocity(0, 0);
        (this.player.body as Phaser.Physics.Arcade.Body | null | undefined)?.setEnable(false);
    }

    update() {
        // Input Loop estilo Mario
        if (this.cursors.left.isDown) {
            this.player.moveLeft();
        } else if (this.cursors.right.isDown) {
            this.player.moveRight();
        } else {
            this.player.stop();
        }

        if (this.cursors.up.isDown) {
            this.player.jump();
        }
    }
}