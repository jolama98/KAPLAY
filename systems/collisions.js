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
  // PLAYER COLLECTS POWERUP
  k.onCollide("player", "powerup", (player, item) => {
    if (isGameOver() || isPaused()) return;

    console.log("Double-shot power-up collected!");

    item.destroy();
    activatePowerup(5);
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
      if (!isGameOver() && !isPaused()) {
        spawnEnemy();
      }
    });
  });

  // PLAYER HITS ENEMY
  k.onCollide("player", "enemy", (playerObject, enemy) => {
    if (isGameOver() || isPaused()) return;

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
