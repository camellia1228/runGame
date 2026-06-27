export default class Generator {
    constructor(scene) {
        this.scene = scene;
        this.scene.time.delayedCall(2000, () => this.init(), null, this);
        this.pinos = 0;
    }

    init() {
        this.generateCloud();
        this.generateObstacle();
        this.generateCoin();
    }

    generateCloud() {
        new this.generateCloud(this.scene);
        this.scene.time.delayedCall(
            Phaser.Math.Between(2000, 3000),
            () => this.generateCloud(),
            null,
            this
        );
    }
}