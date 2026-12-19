export function createGameState() {
  return {
    score: 0,
    playerHealth: 100,
    currentWeapon: "standard",
    bulletSprite: "bullet",
    gameOver: false,

    powerupTime: 0,
    maxPowerupTime: 0,
    powerupsCollected: 0,

    addScore(points) {
      this.score += points;
    },

    setHealth(value) {
      this.playerHealth = value;
    },

    activatePowerup(seconds = 5) {
      this.powerupsCollected++;

      this.currentWeapon = this.powerupsCollected >= 10 ? "triple" : "double";

      this.powerupTime += seconds;
      this.maxPowerupTime += seconds;
    },

    tickPowerup(deltaTime) {
      if (this.powerupTime <= 0) return;

      this.powerupTime = Math.max(0, this.powerupTime - deltaTime);

      if (this.powerupTime === 0) {
        this.currentWeapon = "standard";
        this.maxPowerupTime = 0;
      }
    },

    setGameOver() {
      this.gameOver = true;
    },

    reset() {
      this.score = 0;
      this.playerHealth = 100;
      this.currentWeapon = "standard";
      this.bulletSprite = "bullet";
      this.gameOver = false;

      this.powerupTime = 0;
      this.maxPowerupTime = 0;
      this.powerupsCollected = 0;
    },
  };
}
