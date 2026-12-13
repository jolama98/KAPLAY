export function setupCollisions(
  k,
  {
    spawnEnemy,
    createExplosion,
    dropItem,
    ENEMY_SIZE,
    playerHealth,
    setPlayerHealth,
    playerHealthText,
    healthBar,
    flashPlayer,
    setBulletSprite,
  },
) {
  // PLAYER COLLECTS POWERUP
  k.onCollide("player", "powerup", (player, item) => {
    console.log("Power-up collected!");

    k.destroy(item);

    setBulletSprite("powerup");
  });

  // BULLET HITS ENEMY
  k.onCollide("bullet", "enemy", (bullet, enemy) => {
    bullet.destroy();

    const explosionPosition = k.vec2(
      enemy.pos.x + ENEMY_SIZE / 2,
      enemy.pos.y + ENEMY_SIZE / 2,
    );

    createExplosion(explosionPosition);
    k.play("explosionSound");
    dropItem(enemy.pos);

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

    playerHealthText.text = `Health: ${playerHealth}`;
    healthBar.width = playerHealth * 1.6;

    if (playerHealth <= 0) {
      createExplosion(player.pos);
      k.play("explosionSound");
      player.destroy();
    }
  });
}
