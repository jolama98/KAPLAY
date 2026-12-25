export function setupCollisions(
  k,
  {
    spawnEnemy,
    player,
    createExplosion,
    dropItem,
    ENEMY_SIZE,
    playerHealth,
    addScore,
    getScore,
    setPlayerHealth,
    playerHealthText,
    healthBar,
    flashPlayer,
    activatePowerup,
    setGameOver,
    gameRoot,
    isGameOver,
    isPaused,
  },
) {
  let shieldActive = false;
  let shieldVisual = null;

  function activateShield() {
    shieldActive = true;

    if (shieldVisual) {
      shieldVisual.destroy();
    }

    shieldVisual = player.add([
      k.sprite("shield1"),
      k.pos(10, 8),
      k.anchor("center"),
      k.scale(1.5),
      k.opacity(0.75),
      k.z(2),
      "playerShield",
    ]);

    console.log("Shield activated!");
  }

  function removeShield() {
    shieldActive = false;

    if (shieldVisual) {
      shieldVisual.destroy();
      shieldVisual = null;
    }

    console.log("Shield absorbed a hit!");
  }

  // WEAPON POWER-UP
  k.onCollide("player", "powerup", (playerObject, item) => {
    if (isGameOver() || isPaused()) return;

    item.destroy();
    activatePowerup(5);
  });

  // HEALTH POWER-UP
  k.onCollide("player", "healthPowerup", (playerObject, item) => {
    if (isGameOver() || isPaused()) return;

    item.destroy();

    playerHealth = Math.min(player.maxHealth, playerHealth + 25);

    setPlayerHealth(playerHealth);

    playerHealthText.text = `Health: ${playerHealth}`;
    healthBar.width = (playerHealth / player.maxHealth) * 160;

    console.log("Health restored!");
  });

  // SHIELD POWER-UP
  k.onCollide("player", "shieldPowerup", (playerObject, item) => {
    if (isGameOver() || isPaused()) return;

    item.destroy();
    activateShield();
  });

  // BULLET HITS ENEMY
  k.onCollide("bullet", "enemy", (bullet, enemy) => {
    if (isGameOver() || isPaused()) return;

    bullet.destroy();
    addScore(enemy.points);

    const explosionPosition = k.vec2(
      enemy.pos.x + ENEMY_SIZE / 2,
      enemy.pos.y + ENEMY_SIZE / 2,
    );

    createExplosion(k, explosionPosition, gameRoot);
    k.play("explosionSound");

    dropItem(k, enemy.pos, getScore(), gameRoot);

    enemy.destroy();

    k.wait(1, () => {
      if (!isGameOver() && !isPaused()) spawnEnemy();
    });
  });

  // PLAYER HITS ENEMY
  k.onCollide("player", "enemy", (playerObject, enemy) => {
    if (isGameOver() || isPaused()) return;

    if (shieldActive) {
      removeShield();

      createExplosion(k, enemy.pos, gameRoot);
      enemy.destroy();

      return;
    }

    flashPlayer();
    k.shake(50);

    playerHealth = Math.max(0, playerHealth - 25);

    setPlayerHealth(playerHealth);

    k.play("playerHit");

    playerHealthText.text = `Health: ${playerHealth}`;
    healthBar.width = (playerHealth / player.maxHealth) * 160;

    if (playerHealth <= 0) {
      createExplosion(k, playerObject.pos, gameRoot);
      k.play("bigExplosionSound");

      setGameOver();
      playerObject.destroy();
    }
  });
}
