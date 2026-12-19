export function createGameState() {
  return {
    score: 0,
    playerHealth: 100,
    currentWeapon: "standard",
    bulletSprite: "bullet",
    gameOver: false,

    addScore(points) {
      this.score += points;
    },

    setHealth(value) {
      this.playerHealth = value;
    },

    setWeapon(weapon) {
      this.currentWeapon = weapon;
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
    },
  };
}
