// COLLISION SYSTEM

export function setupCollisions(
  k,
  {
    ENEMY_SIZE,
    playerHealthText,
    healthBar,
    flashPlayer,
    createExplosion,
    dropItem,
    spawnEnemy,
    getBulletSprite,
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

    playerHealthText.text = `Health: ${playerHealth - 25}`;
    healthBar.width = (playerHealth - 25) * 1.6;
    playerHealth -= 25;

    if (playerHealth < 1) {
      createExplosion(enemy.pos);
      k.play("explosionSound");
      player.destroy();
    }
  });
}
