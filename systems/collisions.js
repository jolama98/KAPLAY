export function setupCollisions(
  k,
  {
    spawnEnemy,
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
    setWeapon,
    setBulletSprite,
    setGameOver,
  },
) {
  // PLAYER COLLECTS POWERUP
  k.onCollide("player", "powerup", (player, item) => {
    console.log("Power-up collected!");

    k.destroy(item);
    setWeapon("double");

    setBulletSprite("powerup");
  });

  // BULLET HITS ENEMY
  k.onCollide("bullet", "enemy", (bullet, enemy) => {
    bullet.destroy();
    addScore(25);
    const explosionPosition = k.vec2(
      enemy.pos.x + ENEMY_SIZE / 2,
      enemy.pos.y + ENEMY_SIZE / 2,
    );

    createExplosion(k, explosionPosition);
    k.play("explosionSound");
    dropItem(k, enemy.pos, getScore());

    enemy.destroy();

    k.wait(1, () => {
      spawnEnemy();
    });
  });

  // PLAYER HITS ENEMY
  k.onCollide("player", "enemy", (player, enemy) => {
    flashPlayer();
    k.shake(50);

    playerHealth -= 25;
    setPlayerHealth(playerHealth);
    k.play("playerHit");

    playerHealthText.text = `Health: ${playerHealth}`;
    healthBar.width = playerHealth * 1.6;

    if (playerHealth <= 0) {
      createExplosion(k, player.pos);
      k.play("bigExplosionSound");
      setGameOver(); // Stops player controls
      player.destroy();
    }
  });
}
