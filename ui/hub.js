export function createHUD(k, playerHealth) {
  // PLAYER HEALTH TEXT
  const playerHealthText = k.add([
    k.text(`Health: ${playerHealth}`, { size: 20 }),
    k.pos(20, 10),
    k.fixed(),
    k.color(0, 255, 0),
    k.z(100),
  ]);

  // HEALTH BAR BACKGROUND
  const healthBarBackground = k.add([
    k.rect(160, 14),
    k.pos(20, 50),
    k.color(70, 70, 70),
    k.fixed(),
    k.z(100),
  ]);

  // HEALTH BAR
  const healthBar = k.add([
    k.rect(160, 14),
    k.pos(20, 50),
    k.color(50, 220, 100),
    k.fixed(),
    k.z(101),
  ]);

  // SCORE
  const scoreText = k.add([
    k.text("Score: 0", { size: 20 }),
    k.pos(20, 80),
    k.fixed(),
    k.color(255, 255, 255),
    k.z(100),
  ]);

  // POWER-UP TIMER LABEL
  const powerupText = k.add([
    k.text("POWER-UP", { size: 14 }),
    k.pos(20, 115),
    k.fixed(),
    k.color(255, 220, 50),
    k.z(100),
  ]);

  // POWER-UP BAR BACKGROUND
  const powerupBarBackground = k.add([
    k.rect(160, 12),
    k.pos(20, 138),
    k.color(70, 70, 70),
    k.fixed(),
    k.z(100),
  ]);

  // POWER-UP BAR
  const powerupBar = k.add([
    k.rect(0, 12),
    k.pos(20, 138),
    k.color(255, 200, 30),
    k.fixed(),
    k.z(101),
  ]);

  return {
    playerHealthText,
    healthBar,
    scoreText,
    powerupText,
    powerupBar,
  };
}
