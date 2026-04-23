import * as Phaser from 'phaser';
import { Player } from '../objects/Player';
import { Goal } from '../objects/Goal';
import { Mushroom } from '../objects/Mushroom';
import { GAME_WIDTH, GAME_HEIGHT, WORLD_WIDTH, WORLD_HEIGHT } from '../constants';
import { Snake } from '../objects/Snake';

export class Game extends Phaser.Scene {
    private player!: Player;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private platforms!: Phaser.Physics.Arcade.StaticGroup;
    private goal!: Goal;
    private mushroom!: Mushroom;
    private snakes: Snake[] = [];

    preload() {
        this.load.image('mario', 'assets/mario.png');
        this.load.image('platform', 'assets/platform.png');
        this.load.image('goal', 'assets/goal.png');
        this.load.image('mushroom', 'assets/mushroom.png');
        this.load.image('snake', 'assets/snake.png');
        // Precarga de shaders (ejemplo básico)
        this.load.glsl('waveShader', 'assets/shaders/wave.glsl.js');
        // Puedes agregar más shaders aquí
    }

    create() {
        this.platforms = this.physics.add.staticGroup();
        // Suelo largo
        for (let x = 0; x < WORLD_WIDTH; x += 200) {
            this.platforms.create(x + 100, 580, 'platform').setScale(1, 0.5).refreshBody();
        }
        // Plataformas flotantes tipo Mario
        this.platforms.create(600, 450, 'platform');
        this.platforms.create(900, 350, 'platform');
        this.platforms.create(1200, 220, 'platform');
        this.platforms.create(1600, 400, 'platform');
        this.platforms.create(2000, 300, 'platform');
        this.platforms.create(2500, 200, 'platform');

        this.player = new Player(this, 100, 500, 'mario');
        this.physics.add.collider(this.player, this.platforms);


        this.goal = new Goal(this, WORLD_WIDTH - 100, 520);
        this.goal.setScale(0.7);
        this.physics.add.overlap(this.player, this.goal, this.reachGoal, undefined, this);

        // Honguito
        this.mushroom = new Mushroom(this, 400, 500);
        this.physics.add.collider(this.mushroom, this.platforms);
        this.physics.add.overlap(this.player, this.mushroom, this.collectMushroom, undefined, this);

        this.cursors = this.input.keyboard!.createCursorKeys();

        // Serpientes animadas
        const snakePositions = [700, 1300, 1800, 2200, 2700];
        for (const x of snakePositions) {
            const snake = new Snake(this, x, 540);
            this.snakes.push(snake);
            this.physics.add.collider(snake, this.platforms);
            this.physics.add.overlap(this.player, snake, this.hitSnake, undefined, this);
        }

        // Configuración de cámara para seguir al jugador
        this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    }

    private hitSnake(player: Player, snake: Snake) {
        this.add.text(player.x - 30, player.y - 40, '¡Cuidado, serpiente!', { fontSize: '24px', color: '#f00', backgroundColor: '#fff' });
        // Aquí puedes reiniciar el nivel, quitar vida, etc.
    }

    private collectMushroom() {
        this.mushroom.disableBody(true, true);
        this.add.text(350, 100, '¡Honguito!', { fontSize: '32px', color: '#ff0', backgroundColor: '#800' });
    }

    private reachGoal() {
        this.add.text(300, 200, '¡Ganaste!', { fontSize: '48px', color: '#fff', backgroundColor: '#000' });
        this.player.setVelocity(0, 0);
        (this.player.body as Phaser.Physics.Arcade.Body | null | undefined)?.setEnable(false);
    }

    update() {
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

        // Animar serpientes
        for (const snake of this.snakes) {
            snake.update();
        }
    }
}

