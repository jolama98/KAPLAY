const SHIP_UNLOCKS = {
  ship2: 0,
  ship3: 2000,
  ship4: 5000,
};

export function createGameState() {
  return {
    score: 0,
    playerHealth: 50,
    currentWeapon: "standard",
    bulletSprite: "bullet",
    gameOver: false,

    selectedShip: "ship2",
    unlockedShips: ["ship2"],

    powerupTime: 0,
    maxPowerupTime: 0,
    powerupsCollected: 0,
    paused: false,
    addScore(points) {
      this.score += points;
      this.unlockShips();
    },

    unlockShips() {
      for (const [ship, requiredScore] of Object.entries(SHIP_UNLOCKS)) {
        if (this.score >= requiredScore && !this.unlockedShips.includes(ship)) {
          this.unlockedShips.push(ship);
          console.log(`${ship} unlocked!`);
        }
      }
    },

    selectShip(ship) {
      if (!this.unlockedShips.includes(ship)) return false;

      this.selectedShip = ship;
      return true;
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
      this.paused = false;
      this.score = 0;
      this.playerHealth = 50;
      this.currentWeapon = "standard";
      this.bulletSprite = "bullet";
      this.gameOver = false;
      this.powerupTime = 0;
      this.maxPowerupTime = 0;
      this.powerupsCollected = 0;

      // Keep selectedShip and unlockedShips.
    },
  };
}
